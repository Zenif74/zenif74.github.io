import { TIER, type Tier } from '../src/config/quality.ts';
import type { BenchReport } from '../src/main.ts';
import { launch, serve, watch } from './browser.ts';

const gpu = process.argv.includes('--gpu');
// `npm run perf:gpu -- --scenes` compares scenes and builds instead of checking budgets.
if (gpu && process.argv.includes('--scenes')) { await import('./perf-scenes.ts'); process.exit(0); }
const plan: Array<{ tier: Tier; w: number; h: number; seconds: number; touch?: boolean }> = gpu
  ? [{ tier: 'high', w: 1920, h: 1080, seconds: 8 }, { tier: 'high', w: 2560, h: 1440, seconds: 6 }, { tier: 'low', w: 1080, h: 810, seconds: 4, touch: true }]
  : [{ tier: 'low', w: 1080, h: 810, seconds: 10, touch: true }, { tier: 'high', w: 1280, h: 800, seconds: 8 }, { tier: 'mid', w: 1180, h: 820, seconds: 3, touch: true }, { tier: 'potato', w: 1024, h: 768, seconds: 4, touch: true }];

const { url, server } = await serve(4174);
const browser = await launch(gpu);
let failed = false;
const rows: Record<string, unknown>[] = [];
try {
  for (const p of plan) {
    const page = await browser.newPage({ viewport: { width: p.w, height: p.h }, hasTouch: !!p.touch, isMobile: !!p.touch });
    const log = watch(page);
    await page.goto(`${url}?quality=${p.tier}&seed=1&skipTitle=1&autoplay=1&mute=1`);
    await page.waitForFunction(() => window.__surf?.getState() !== 'LOADING');
    // A tablet tier is only measured honestly with its thumb buttons on screen.
    const buttons = await page.locator('.touch.on .tb:visible').count();
    const r: BenchReport = await page.evaluate((s) => window.__surf.debug.bench(s), p.seconds);
    // The timed part covers one wave. Sample the rest of the session too, so barrels, airs and wipeouts count.
    const peak = await page.evaluate(() => {
      const d = window.__surf.debug; d.freeze(true);
      let calls = 0, triangles = 0, textureMB = 0;
      for (const until of ['BARREL', 'RIDE', 'AIR', 'RIDE', 'WIPEOUT', 'PADDLE', 'BARREL', 'RESULTS'] as const) {
        d.advance(until === 'RESULTS' ? 300 : 60, until); d.advance(0.3); d.render();
        const q = d.report(); calls = Math.max(calls, q.calls); triangles = Math.max(triangles, q.triangles); textureMB = Math.max(textureMB, q.textureMB);
      }
      return { calls, triangles, textureMB };
    });
    const calls = Math.max(r.calls, peak.calls), tris = Math.max(r.triangles, peak.triangles), tex = Math.max(r.textureMB, peak.textureMB), b = TIER[p.tier].budget;
    const ok = calls > 0 && calls < b.calls && tris < b.triangles && tex < b.textureMB && log.length === 0 && buttons === (p.touch ? 6 : 0);
    if (!ok) failed = true;
    rows.push({ tier: p.tier, 'thumb buttons': buttons, buffer: `${r.width}x${r.height}`, frames: r.frames, 'avg ms': +r.avgMs.toFixed(1), 'p95 ms': +r.p95Ms.toFixed(1), calls: `${calls}/${b.calls}`, tris: `${(tris / 1000).toFixed(1)}k/${b.triangles / 1000}k`, 'tex MB': `${tex.toFixed(1)}/${b.textureMB}`, budget: ok ? 'pass' : 'FAIL' });
    if (rows.length === 1) console.log(`renderer: ${r.renderer}`);
    if (log.length) console.log(log.join('\n'));
    await page.close();
  }
  if (gpu) {
    const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
    await page.goto(`${url}?quality=auto`);
    await page.waitForFunction(() => window.__surf?.getState() === 'TITLE');
    const q = await page.evaluate(() => window.__surf.getQuality());
    console.log(`auto quality on this machine: ${q.tier} (guess ${q.guess}, benchmark ${q.benchMs.toFixed(2)} ms)`);
    if (q.tier !== 'high') failed = true;
  }
} finally { await browser.close(); await server.close(); }
console.table(rows);
if (!gpu) console.log('Software rendering: frame times are not representative. Only the budgets are asserted.');
process.exit(failed ? 1 : 0);
