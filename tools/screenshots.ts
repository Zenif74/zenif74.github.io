import { mkdirSync } from 'node:fs';
import type { LessonId } from '../src/game/lessons.ts';
import { rideByPrompts, settle } from '../tests/e2e/prompts.ts';
import { launch, serve, watch } from './browser.ts';

const OUT = 'docs/screenshots';
mkdirSync(OUT, { recursive: true });
const { url, server } = await serve(4175);
const browser = await launch();
const problems: string[] = [];
try {
  for (const quality of ['high', 'low'] as const) for (const [w, h] of [[1280, 800], [1024, 768]] as const) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    const log = watch(page);
    await page.addInitScript(() => localStorage.setItem('bombora.save', JSON.stringify({ version: 1, onboarded: true })));
    await page.goto(`${url}?quality=${quality}&seed=4`);
    await page.waitForFunction(() => window.__surf?.getState() === 'TITLE');
    const shot = async (name: string): Promise<void> => {
      // Let the CSS fade between waves finish before capturing.
      await page.waitForTimeout(600);
      // Playwright pauses CSS animations here, so callouts are captured as they are.
      await page.screenshot({ path: `${OUT}/${quality}-${w}x${h}-${name}.jpg` });
    };
    const go = (wave: number, until: string, extra: number): Promise<void> => page.evaluate(([wave, until, extra]) => {
      const d = window.__surf.debug;
      while (d.info().wave < (wave as number)) d.advance(0.5);
      d.advance(300, until as never); d.advance(extra as number); d.render();
    }, [wave, until, extra] as const);
    await page.evaluate(() => { const d = window.__surf.debug; d.freeze(true); d.advance(2); d.render(); });
    await shot('title');
    await page.evaluate(() => { window.__surf.debug.autoplay(true); window.__surf.startRun(4); });
    await go(3, 'RIDE', 2.6); await shot('ride');
    await go(3, 'BARREL', 1.6); await shot('barrel');
    await go(4, 'AIR', 0.6); await shot('air');
    // The autopilot no longer falls on this seed, so stall into the foam by hand.
    await go(5, 'RIDE', 0.5);
    await page.evaluate(() => window.__surf.debug.autoplay(false)); await page.keyboard.down('KeyS');
    await go(5, 'WIPEOUT', 0.12); await shot('wipeout');
    await page.keyboard.up('KeyS'); await page.evaluate(() => window.__surf.debug.autoplay(true));
    await go(5, 'RESULTS', 0.1); await shot('results');
    problems.push(...log);
    await page.close();
  }
  // The same game under a finger, at the size of a school iPad.
  const page = await browser.newPage({ viewport: { width: 1080, height: 810 }, hasTouch: true, isMobile: true });
  const log = watch(page);
  await page.addInitScript(() => localStorage.setItem('bombora.save', JSON.stringify({ version: 1, onboarded: true })));
  await page.goto(`${url}?quality=low&seed=4`);
  await page.waitForFunction(() => window.__surf?.getState() === 'TITLE');
  await page.evaluate(() => { const d = window.__surf.debug; d.freeze(true); d.advance(2); d.render(); });
  await page.getByRole('button', { name: /Friend's code/ }).tap();
  await page.waitForTimeout(300); await page.screenshot({ path: `${OUT}/touch-1080x810-code.jpg` });
  await page.evaluate(() => { const d = window.__surf.debug; d.autoplay(true); window.__surf.startRun(4); d.advance(300, 'RIDE'); d.advance(1); d.render(); });
  await page.waitForTimeout(600); await page.screenshot({ path: `${OUT}/touch-1080x810-ride.jpg` });
  // Learn to Surf: the title row, the list, and each lesson at the moment it is about.
  await page.reload(); await page.waitForFunction(() => window.__surf?.getState() === 'TITLE');
  await page.evaluate(() => { const d = window.__surf.debug; d.freeze(true); d.advance(2); d.render(); });
  await page.waitForTimeout(600); await page.screenshot({ path: `${OUT}/touch-1080x810-title.jpg` });
  await page.getByRole('button', { name: 'Learn to Surf' }).tap();
  await page.waitForTimeout(100); await page.screenshot({ path: `${OUT}/touch-1080x810-lessons.jpg` });
  let inside = 0;
  const moments = {
    pump: (i) => i.cue === 'pump' && i.time > 2, carve: (i) => i.time > 1.3, pocket: (i) => i.time > 5.6,
    launch: (i) => i.state === 'AIR', barrel: (i) => i.state === 'BARREL' && ++inside > 8, exit: (i) => i.cue === 'exit',
  } satisfies Record<string, Parameters<typeof rideByPrompts>[2]>;
  for (const [id, at] of Object.entries(moments) as [LessonId, (typeof moments)[LessonId]][]) {
    await page.evaluate((id) => window.__surf.startLesson(id, 3), id);
    await settle(page); await rideByPrompts(page, 'thumbs', at);
    await page.evaluate((s) => { const d = window.__surf.debug; d.advance(s); d.render(); }, id === 'launch' || id === 'exit' ? 0.3 : 0.02);
    await page.waitForTimeout(300); await page.screenshot({ path: `${OUT}/touch-1080x810-lesson-${id}.jpg` });
  }
  problems.push(...log);
} finally { await browser.close(); await server.close(); }
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`34 screenshots written to ${OUT}`);
