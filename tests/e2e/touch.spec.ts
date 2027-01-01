import { expect, info, ready, skipIntro, state, test, type Page } from './base.ts';
import { Hand } from './hand.ts';
import { rideByPrompts, settle } from './prompts.ts';

/** An iPad-sized touch screen without a keyboard. The screen comes from the project in playwright.config.ts. */
const freeze = (p: Page) => p.evaluate(() => window.__surf.debug.freeze(true));
const advance = (p: Page, s: number, until?: string) => p.evaluate(([s, u]) => {
  const r = window.__surf.debug.advance(s as number, u as never); window.__surf.debug.render(); return r;
}, [s, until] as const);

test('plays with thumbs alone: menu, how-to, a paddled wave, steering, pause and retry', async ({ page }) => {
  await page.goto('?quality=potato&seed=1');
  await ready(page);
  await expect(page.locator('html')).toHaveAttribute('data-input', 'touch');
  await expect(page.locator('.touch')).toBeHidden();
  // No key names anywhere a finger is the only input.
  expect(await page.locator('.menu').innerText()).not.toMatch(/\((Enter|C|F|Esc)\)|Enter:/);
  await page.getByRole('button', { name: /Paddle out/ }).tap();
  await expect(page.getByText('Left thumb steers')).toBeVisible();
  await page.getByRole('button', { name: /Go/ }).tap();
  await freeze(page);
  await expect(page.locator('.tb')).toHaveCount(6);
  await expect(page.locator('.tb.pump')).toBeVisible();
  expect(await advance(page, 1, 'RIDE')).toBe('RIDE');

  const h = await Hand.on(page);
  // Up, then without lifting the thumb, down. A second thumb pumps meanwhile. The touch lands beside the button.
  const h0 = (await info(page)).heading;
  await h.press(1, 'climb', 60); await advance(page, 0.25);
  const h1 = (await info(page)).heading; expect(h1).toBeGreaterThan(h0 + 0.2);
  await h.press(2, 'pump'); await expect(page.locator('.tb.down')).toHaveCount(2);
  await h.slide(1, 'drop'); await advance(page, 0.25);
  expect((await info(page)).heading).toBeLessThan(h1);
  await h.lift(1); await h.lift(2);
  await expect(page.locator('.tb.down')).toHaveCount(0);

  // Give up the wave from the pause menu, then catch the next one.
  await page.getByRole('button', { name: 'Pause' }).tap();
  expect(await state(page)).toBe('PAUSED');
  await expect(page.locator('.touch')).toBeHidden();
  await page.getByRole('button', { name: /Next wave/ }).tap();
  expect(await state(page)).toBe('PADDLE');
  await advance(page, 0.1);
  await expect(page.locator('.tb.pump')).toHaveText('Paddle'); await expect(page.locator('.tb.launch')).toHaveText('Stand up');
  await h.press(1, 'pump');
  for (let i = 0; i < 80 && !(await info(page)).takeoffOpen; i++) await advance(page, 0.1);
  await expect(page.locator('.tb.launch')).toHaveClass(/now/);
  await expect(page.locator('.cue')).toContainText('Stand up');
  await h.press(2, 'launch'); await advance(page, 0.05);
  expect(await state(page)).toBe('TAKEOFF');
  await h.lift(1); await h.lift(2);

  await page.evaluate(() => window.__surf.debug.autoplay(true));
  expect(await advance(page, 300, 'RESULTS')).toBe('RESULTS');
  await expect(page.locator('.touch')).toBeHidden();
  await page.getByRole('button', { name: /Go again/ }).tap();
  expect(await state(page)).toBe('TAKEOFF');
});

test('grabs, spins and flips in the air, and a pump held at the lip does not flip', async ({ page }) => {
  await skipIntro(page);
  await page.goto('?quality=potato&seed=1');
  await ready(page);
  await page.evaluate(() => { const d = window.__surf.debug; d.freeze(true); d.autoplay(true); window.__surf.startRun(1); });
  const h = await Hand.on(page);
  await h.press(1, 'pump');
  expect(await advance(page, 60, 'AIR')).toBe('AIR');
  await expect(page.locator('.tb.pump')).toHaveText('Flip'); await expect(page.locator('.tb.tuck')).toHaveText('Grab');
  const input = () => page.evaluate(() => new Promise<{ spinRight: boolean; tuck: boolean; right: boolean }>((done) => {
    const d = window.__surf.debug; d.autoplay(false); d.onStep((s) => { d.onStep(null); done({ spinRight: s.input.spinRight, tuck: s.input.tuck, right: s.input.right }); }); d.advance(1 / 60);
  }));
  expect(await input()).toEqual({ spinRight: false, tuck: false, right: false });
  await h.lift(1); await h.press(1, 'pump'); await h.press(2, 'tuck'); await h.press(3, 'climb');
  expect(await input()).toEqual({ spinRight: true, tuck: true, right: true });
  await h.lift(1); await h.lift(2); await h.lift(3);
});

test('tells a thumb that is still on Tuck to let go before it pumps', async ({ page }) => {
  await skipIntro(page); await page.goto('?quality=potato&seed=1'); await ready(page);
  await page.getByRole('button', { name: /Class Mode/ }).tap(); await freeze(page); await advance(page, 1, 'RIDE');
  const asked = () => page.evaluate(() => { const d = window.__surf.debug; for (let i = 0; i < 200 && d.info().cue !== 'pump'; i++) d.advance(0.05); d.render(); return d.info().cue; });
  const cue = page.locator('.cue'), h = await Hand.on(page);
  expect(await asked()).toBe('pump'); await expect(cue).toContainText('Now');
  await h.press(1, 'tuck'); await advance(page, 1 / 60); expect(await asked()).toBe('pump');
  await expect(cue).toContainText('Let go of Tuck first'); await expect(cue).toContainText('Pump');
  await h.lift(1); await advance(page, 1 / 60); expect(await asked()).toBe('pump');
  await expect(cue).not.toContainText('Let go');
});

test('lets go of a button when the pointer slides off the pad, and when the system takes the touch away', async ({ page }) => {
  await skipIntro(page);
  await page.goto('?quality=potato&seed=1');
  await ready(page);
  await page.getByRole('button', { name: /Class Mode/ }).tap();
  await freeze(page); await advance(page, 1.5, 'RIDE');
  const b = (await page.locator('.tb.climb').boundingBox())!, x = b.x + b.width / 2, y = b.y + b.height / 2, down = page.locator('.tb.down');
  // A real pointer, so the browser's own capture is what brings the release back to the pad.
  await page.mouse.move(x, y); await page.mouse.down(); await expect(down).toHaveCount(1);
  await page.mouse.move(500, 200, { steps: 4 }); await expect(down).toHaveCount(1);
  await page.mouse.up(); await expect(down).toHaveCount(0);
  // Safari cancels a touch when a system gesture wins.
  const h = await Hand.on(page);
  await h.press(1, 'climb'); await expect(down).toHaveCount(1);
  await h.cancel(1); await expect(down).toHaveCount(0);
  // The press itself still counts for one step. After that nothing is held.
  await advance(page, 1 / 60);
  expect(await page.evaluate(() => new Promise<boolean>((done) => { const d = window.__surf.debug; d.onStep((s) => { d.onStep(null); done(s.input.right); }); d.advance(1 / 60); }))).toBe(false);
});

test('starts Class Mode and a friend\'s waves from the number pad, and turns sound on', async ({ page }) => {
  await skipIntro(page);
  await page.goto('?quality=potato');
  await ready(page);
  await page.getByRole('button', { name: 'Sound: off' }).tap();
  await expect(page.getByRole('button', { name: 'Sound: on' })).toBeVisible();
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('bombora.save')!).settings.muted)).toBe(false);
  await page.waitForFunction(() => window.__surf.debug.info().audio === 'running');
  await page.getByRole('button', { name: /Friend's code/ }).tap();
  for (const d of ['0', '4', '9']) await page.locator('.numpad').getByRole('button', { name: d, exact: true }).tap();
  await page.getByRole('button', { name: 'Delete' }).tap();
  for (const d of ['7', '3']) await page.locator('.numpad').getByRole('button', { name: d, exact: true }).tap();
  await expect(page.locator('.digits')).toHaveText('0473');
  // Nothing took focus that would bring up the on-screen keyboard.
  expect(await page.evaluate(() => document.activeElement?.tagName)).not.toBe('INPUT');
  await page.getByRole('button', { name: /Class Mode/ }).tap();
  await expect(page.getByRole('button', { name: /Three minutes/ })).toBeVisible();
  await page.getByRole('button', { name: /Three minutes/ }).tap();
  await page.getByRole('button', { name: /Ride these waves/ }).tap();
  await expect(page.getByText('Wave 1 of 3')).toBeVisible();
  await page.evaluate(() => { const d = window.__surf.debug; d.freeze(true); d.autoplay(true); d.advance(65, 'RESULTS'); });
  await expect(page.locator('.wave-code b')).toHaveText('0473');
});

test('shares the game with a keyboard: keys hide the buttons, a finger brings them back', async ({ page }) => {
  await skipIntro(page);
  await page.goto('?quality=potato&seed=1');
  await ready(page);
  await page.keyboard.press('Enter');
  await freeze(page); await advance(page, 1.5, 'RIDE');
  await expect(page.locator('html')).toHaveAttribute('data-input', 'keys');
  await expect(page.locator('.touch')).toBeHidden();
  await expect(page.locator('.cue kbd')).toHaveText(/^(W|A|D|S|Space|Shift)$/);
  await page.touchscreen.tap(540, 300);
  await expect(page.locator('.touch')).toBeVisible();
  await advance(page, 0.1);
  await expect(page.locator('.cue kbd')).toHaveText(/^(Pump|Drop|Climb|Launch|Slow|Tuck)$/);
  const h = await Hand.on(page), h0 = (await info(page)).heading;
  // Keys and thumbs reach the same input state, so both work at the same time.
  await h.press(1, 'climb'); await advance(page, 0.2); expect((await info(page)).heading).toBeGreaterThan(h0);
  await h.lift(1);
});

test('refuses zoom, scroll, selection and pull to refresh', async ({ page }) => {
  await skipIntro(page);
  await page.goto('?quality=potato&seed=1');
  await ready(page);
  const r = await page.evaluate(() => {
    const refused = (type: string, target: Element, touches = 1): boolean => {
      const e = new Event(type, { bubbles: true, cancelable: true });
      Object.defineProperty(e, 'touches', { value: { length: touches } });
      return !target.dispatchEvent(e);
    };
    const view = document.getElementById('view')!, css = getComputedStyle(document.body);
    return {
      events: ['gesturestart', 'gesturechange', 'touchmove', 'dblclick', 'contextmenu'].map((t) => refused(t, view)),
      css: [css.touchAction, css.overscrollBehaviorY, css.userSelect], viewport: document.querySelector('meta[name=viewport]')!.getAttribute('content'),
    };
  });
  expect(r.events).toEqual([true, true, true, true, true]);
  expect(r.css).toEqual(['none', 'none', 'none']);
  expect(r.viewport).toContain('user-scalable=no');
  // Safari's swipe between pages starts at the side of the screen. The rest of the picture still takes a tap.
  const edge = await page.evaluate(() => [4, 540, window.innerWidth - 4].map((x) => {
    const e = new Event('touchstart', { bubbles: true, cancelable: true }); Object.defineProperty(e, 'touches', { value: [{ clientX: x }] });
    return !document.getElementById('view')!.dispatchEvent(e);
  }));
  expect(edge).toEqual([true, false, true]);
  // A panel taller than the screen can still scroll with one finger, but not zoom with two.
  await page.getByRole('button', { name: /Settings/ }).tap();
  const panel = await page.evaluate(() => [1, 2].map((n) => {
    const e = new Event('touchmove', { bubbles: true, cancelable: true }); Object.defineProperty(e, 'touches', { value: { length: n } });
    return !document.querySelector('.panel h2')!.dispatchEvent(e);
  }));
  expect(panel).toEqual([false, true]);
  await expect(page.locator('.keys')).toContainText('Left thumb');
  // WebKit draws its own white box around a select unless told not to, and our light text vanished on it.
  expect(await page.locator('.row select').evaluateAll((all) => all.map((e) => { const c = getComputedStyle(e); return [c.appearance, c.backgroundColor]; }))).toEqual(Array(3).fill(['none', 'rgb(29, 10, 63)']));
  // Everything in a menu is at least as tall as Apple asks for, 44 px.
  for (const b of await page.locator('.panel button:visible, .panel .row:visible').all()) expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(44);
});

for (const [width, height] of [[1024, 768], [1080, 810], [1180, 820], [844, 390]] as const) {
  test(`keeps the buttons big, on screen and off the readouts at ${width}x${height}`, async ({ page }) => {
    await skipIntro(page);
    await page.setViewportSize({ width, height });
    await page.goto('?quality=potato&seed=1');
    await ready(page);
    await page.evaluate(() => { const d = window.__surf.debug; d.freeze(true); d.autoplay(true); window.__surf.startRun(1); d.advance(2); d.render(); });
    const box = async (s: string) => (await page.locator(s).first().boundingBox())!;
    const keep = await Promise.all(['.speedo', '.combo', '.hud-tl', '.hud-tr', '.hud-bar'].map(box));
    for (const b of ['climb', 'drop', 'slow', 'pump', 'launch', 'tuck']) {
      const r = await box(`.tb.${b}`);
      expect(r.width).toBeGreaterThanOrEqual(44); expect(r.x).toBeGreaterThanOrEqual(0); expect(r.y).toBeGreaterThanOrEqual(0);
      expect(r.x + r.width).toBeLessThanOrEqual(width); expect(r.y + r.height).toBeLessThanOrEqual(height);
      // The middle 45% of the screen belongs to the wave.
      expect(r.x + r.width < width * 0.275 || r.x > width * 0.725).toBe(true);
      for (const k of keep) expect(r.x < k.x + k.width && r.x + r.width > k.x && r.y < k.y + k.height && r.y + r.height > k.y).toBe(false);
    }
  });
}

for (const [width, height] of [[667, 375], [844, 340]] as const) {
  test(`starts and restarts without a scroll on a phone at ${width}x${height}`, async ({ page }) => {
    // Upright first: the whole screen asks to be turned, and no button under it can be tapped.
    await page.setViewportSize({ width: height, height: width });
    await page.goto('?quality=potato&seed=1'); await ready(page);
    const top = (x: number, y: number) => page.evaluate(([x, y]) => document.elementFromPoint(x!, y!)?.closest('.cover, .menu')?.className ?? '', [x, y]);
    await expect(page.getByText('Turn to landscape')).toBeVisible();
    for (const y of [0.2, 0.5, 0.8]) expect(await top(height / 2, width * y)).toContain('cover');
    await page.setViewportSize({ width, height });
    await expect(page.getByText('Turn to landscape')).toBeHidden();
    const reach = async (name: RegExp) => {
      const b = page.getByRole('button', { name });
      await expect(b).toBeInViewport({ ratio: 1 });
      const r = (await b.boundingBox())!; expect(r.x).toBeGreaterThanOrEqual(0); expect(r.x + r.width).toBeLessThanOrEqual(width);
      // In view is not enough: nothing may lie on top of it, and no panel may cut it off.
      expect(await b.evaluate((e) => { const q = e.getBoundingClientRect(); return e.contains(document.elementFromPoint(q.x + q.width / 2, q.y + q.height / 2)); })).toBe(true);
      return b;
    };
    for (const n of [/Class Mode/, /Learn to Surf/, /Daily seed/, /Friend's code/, /Settings/, /Sound/]) await reach(n);
    await (await reach(/Paddle out/)).tap();
    await (await reach(/^Go/)).tap();
    await page.evaluate(() => { const d = window.__surf.debug; d.freeze(true); d.autoplay(true); d.advance(300, 'RESULTS'); d.render(); });
    await expect(page.locator('.waves li')).toHaveCount(8);
    await expect(page.locator('.tip')).toBeInViewport({ ratio: 1 });
    for (const n of [/Copy score/, /Title/]) await reach(n);
    await (await reach(/Go again/)).tap();
    expect(await state(page)).not.toBe('RESULTS');
  });
}

test('teaches all six lessons to two thumbs', async ({ page }) => {
  await skipIntro(page);
  await page.goto('?quality=potato'); await ready(page);
  await page.getByRole('button', { name: 'Learn to Surf' }).tap();
  expect(await page.locator('.menu').innerText()).not.toMatch(/\((\d|Esc|Enter|R)\)/);
  for (const b of await page.locator('.menu button').all()) expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await page.locator('.lesson-list button').first().tap();
  for (const name of ['Pump', 'Carve', 'Pocket', 'Launch', 'Barrel', 'Exit']) {
    await settle(page);
    await rideByPrompts(page, 'thumbs');
    await expect(page.getByRole('heading', { name: `${name}: got it` })).toBeVisible();
    expect(await page.locator('.menu').innerText()).not.toMatch(/\((Enter|R)\)/);
    await expect(page.locator('.touch')).toBeHidden();
    await page.locator('.menu button.primary').tap();
  }
  // The last one leads into the real thing.
  await settle(page);
  await expect(page.locator('.hud-tl')).toContainText('Wave 1 of 3');
});
