import { expect, info, ready, score, skipIntro, state, test, type Page } from './base.ts';

const playing = ['TAKEOFF', 'RIDE'];
/** Step the simulation without waiting for software rendering. Real key state still drives it. */
const advance = (p: Page, s: number, until?: string) => p.evaluate(([s, u]) => window.__surf.debug.advance(s as number, u as never), [s, until] as const);

test('plays from the title to a wipeout, results and a restart on the keyboard alone', async ({ page }) => {
  await page.goto('?quality=potato&seed=1');
  await ready(page);
  expect(await state(page)).toBe('TITLE');
  await page.keyboard.press('Enter');
  await expect(page.getByText('Pump low on the wave')).toBeVisible();
  await page.keyboard.press('Enter');
  // The first wave starts on the drop, with points already on the board.
  await page.evaluate(() => window.__surf.debug.freeze(true));
  expect(['TAKEOFF', 'RIDE']).toContain(await state(page));
  expect(await advance(page, 1, 'RIDE')).toBe('RIDE');
  expect(await score(page)).toBeGreaterThan(0);

  // Give the wave up, then catch the next one by hand.
  await page.keyboard.down('KeyR'); expect(await advance(page, 2, 'PADDLE')).toBe('PADDLE'); await page.keyboard.up('KeyR');
  await page.keyboard.down('KeyW');
  for (let i = 0; i < 80 && !(await info(page)).takeoffOpen; i++) await advance(page, 0.1);
  expect((await info(page)).takeoffOpen).toBe(true);
  await page.keyboard.up('KeyW');
  await page.keyboard.down('Space');
  await advance(page, 0.05);
  expect(await state(page)).toBe('TAKEOFF');
  await page.keyboard.up('Space');
  expect(await advance(page, 2, 'RIDE')).toBe('RIDE');
  await page.keyboard.down('KeyW'); await advance(page, 0.4); await page.keyboard.up('KeyW');
  expect(await score(page)).toBeGreaterThan(0);

  const h0 = (await info(page)).heading;
  await page.keyboard.down('KeyD'); await advance(page, 0.25);
  expect((await info(page)).heading).toBeGreaterThan(h0 + 0.2);
  await page.keyboard.up('KeyD');

  await page.keyboard.down('KeyS');
  expect(await advance(page, 25, 'WIPEOUT')).toBe('WIPEOUT');
  await page.keyboard.up('KeyS');
  expect(await advance(page, 4, 'PADDLE')).toBe('PADDLE');

  // Let the autopilot finish the session, then restart from the results screen.
  await page.evaluate(() => window.__surf.debug.autoplay(true));
  expect(await advance(page, 300, 'RESULTS')).toBe('RESULTS');
  await expect(page.getByText('New personal best')).toBeVisible();
  await expect(page.locator('.share code')).toHaveText(/^BOMBORA: [\d,]+, [SABC], 3 minutes, [A-Z][a-z]{2} \d+, code 0001\. Beat that\.$/);
  await page.evaluate(() => window.__surf.debug.autoplay(false));
  await page.keyboard.press('Enter');
  expect(await state(page)).toBe('TAKEOFF');
});

test('reaches air and barrel through the shared input state', async ({ page }) => {
  await skipIntro(page);
  await page.goto('?quality=potato&seed=1');
  await ready(page);
  const seen = await page.evaluate(() => {
    const d = window.__surf.debug; d.freeze(true); d.autoplay(true); window.__surf.startRun(1);
    return [d.advance(120, 'AIR'), d.advance(180, 'BARREL')].map((s) => { d.render(); return s; });
  });
  expect(seen).toEqual(['AIR', 'BARREL']);
});

test('keeps score and best across a reload, and repeats the daily seed', async ({ page }) => {
  await skipIntro(page);
  await page.goto('?quality=potato');
  await ready(page);
  const run = () => page.evaluate(() => {
    const d = window.__surf.debug; d.freeze(true); d.autoplay(true); d.advance(300, 'RESULTS');
    return { score: window.__surf.getScore(), share: document.querySelector('.share code')!.textContent! };
  });
  // Past Class Mode and Learn to Surf.
  for (let i = 0; i < 3; i++) await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  expect(playing).toContain(await state(page));
  const a = await run();
  await page.reload(); await ready(page);
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('bombora.save')!));
  expect(saved.best).toBe(a.score);
  expect(Object.values(saved.daily)).toEqual([a.score]);
  await expect(page.getByRole('button', { name: /Daily seed, best/ })).toBeVisible();
  await page.getByRole('button', { name: /Daily seed/ }).click();
  expect(await run()).toEqual(a);
});

test('says so when eight waves are done before the clock', async ({ page }) => {
  await skipIntro(page);
  await page.goto('?quality=potato'); await ready(page);
  await page.evaluate(() => { const d = window.__surf.debug; d.freeze(true); d.autoplay(true); window.__surf.startRun(4); d.advance(300, 'RESULTS'); });
  const spare = Math.floor(180 - (await info(page)).time);
  expect(spare).toBeGreaterThan(5);
  await expect(page.locator('.early')).toHaveText(`All 8 waves done, ${spare} s to spare`);
  // Class Mode has no clock to beat.
  await page.evaluate(() => { window.__surf.startRun(4, 'class'); window.__surf.debug.advance(300, 'RESULTS'); });
  await expect(page.locator('.results-panel')).toBeVisible();
  await expect(page.locator('.early')).toHaveCount(0);
});

test('plays Class Mode in a minute: one key to start, one key to go again', async ({ page, browserName }) => {
  await skipIntro(page);
  await page.goto('?quality=potato&seed=3&mute=1');
  await ready(page);
  await page.evaluate(() => window.__surf.debug.autoplay(true));
  await page.keyboard.press('KeyC');
  expect(playing).toContain(await state(page));
  await expect(page.getByText('Wave 1 of 3')).toBeVisible();
  await page.evaluate(() => window.__surf.debug.freeze(true));
  expect(await advance(page, 65, 'RESULTS')).toBe('RESULTS');
  expect((await info(page)).time).toBeLessThan(61);
  await expect(page.locator('.waves li')).toHaveCount(3);
  await expect(page.locator('.next')).toContainText(/more for|Top grade/);
  // WebKit has no permission to grant: a key press is enough to copy, and reading back always asks the person.
  if (browserName === 'chromium') await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.keyboard.press('KeyC');
  await expect(page.getByRole('button', { name: 'Copied' })).toBeVisible();
  if (browserName === 'chromium') expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(`${await page.locator('.share code').textContent()} ${new URL('./', page.url()).href}?code=${await page.locator('.wave-code b').textContent()}&mode=class&beat=${await page.evaluate(() => window.__surf.getScore())}&set=2`);
  await page.keyboard.press('Enter');
  expect(await state(page)).toBe('TAKEOFF');
  await expect(page.getByText('Class Mode', { exact: false }).first()).toBeAttached();
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('bombora.save')!));
  expect(saved.best).toBe(0);
});

test('rides a friend\'s waves from a four-digit code, on the keyboard alone', async ({ page }) => {
  await skipIntro(page);
  await page.goto('?quality=potato');
  await ready(page);
  await page.keyboard.press('KeyF');
  await expect(page.locator('.digits span.next')).toHaveCount(1);
  // Enter does nothing until the code is whole, and Backspace takes a digit back.
  await page.keyboard.press('Digit0'); await page.keyboard.press('Digit4'); await page.keyboard.press('Digit9');
  await page.keyboard.press('Enter');
  expect(await state(page)).toBe('TITLE');
  await page.keyboard.press('Backspace');
  await page.keyboard.press('Numpad7'); await page.keyboard.press('Digit3'); await page.keyboard.press('Digit8');
  await expect(page.locator('.digits')).toHaveText('0473');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: /Paddle out/ })).toBeVisible();

  const ride = async (): Promise<{ score: number; share: string; code: string }> => {
    await page.keyboard.press('Enter');
    expect(playing).toContain(await state(page));
    return page.evaluate(() => {
      const d = window.__surf.debug; d.freeze(true); d.autoplay(true); d.advance(300, 'RESULTS'); d.autoplay(false);
      return { score: window.__surf.getScore(), share: document.querySelector('.share code')!.textContent!, code: document.querySelector('.wave-code b')!.textContent! };
    });
  };
  await page.keyboard.press('KeyF');
  for (const d of '0473') await page.keyboard.press(`Digit${d}`);
  const a = await ride();
  expect(a.code).toBe('0473');
  expect(a.share).toMatch(/^BOMBORA: [\d,]+, [SABC], Class, (Daily|[A-Z][a-z]{2} \d+), code 0473\. Beat that\.$/);
  expect(a.share.length).toBeLessThan(80);
  // Go again keeps the friend's waves. The autopilot carries its rhythm over, so only the code is compared.
  expect((await ride()).code).toBe(a.code);

  await page.keyboard.press('KeyR');
  await page.keyboard.press('KeyF');
  for (const d of '0473') await page.keyboard.press(`Digit${d}`);
  await expect(page.getByText(/Your best on 0473: [\d,]+/)).toBeVisible();
  await page.keyboard.press('KeyC');
  await expect(page.getByRole('button', { name: /Three minutes/ })).toBeVisible();
  await page.evaluate(() => window.__surf.debug.freeze(false));
  await page.keyboard.press('Enter');
  await expect(page.getByText('Wave 1 of 8')).toBeVisible();
  // No text field is left holding the keys.
  await page.evaluate(() => window.__surf.debug.freeze(true));
  await advance(page, 1);
  const h = (await info(page)).heading;
  await page.keyboard.down('KeyD'); await advance(page, 0.4); await page.keyboard.up('KeyD');
  expect((await info(page)).heading).toBeGreaterThan(h);
});

test('recovers from a lost context and resumes the ride', async ({ page }) => {
  await skipIntro(page);
  await page.goto('?quality=potato&seed=1');
  await ready(page);
  await page.evaluate(() => { window.__surf.debug.autoplay(true); window.__surf.startRun(1); window.__surf.debug.advance(9); });
  const before = await info(page);
  await page.evaluate(() => window.__surf.debug.loseContext());
  await expect(page.getByText('Graphics paused')).toBeVisible();
  expect(await state(page)).toBe('PAUSED');
  await page.evaluate(() => window.__surf.debug.restoreContext());
  await expect(page.getByText('Graphics paused')).toBeHidden();
  await page.waitForFunction((t) => window.__surf.debug.info().time > t + 0.3, before.time);
  const px = await page.evaluate(() => {
    window.__surf.debug.render();
    const c = document.createElement('canvas'); c.width = 16; c.height = 16;
    const g = c.getContext('2d')!; g.drawImage(document.getElementById('view') as HTMLCanvasElement, 0, 0, 16, 16);
    return [...g.getImageData(0, 0, 16, 16).data].filter((_, i) => i % 4 !== 3);
  });
  expect(Math.max(...px) - Math.min(...px)).toBeGreaterThan(60);
  expect((await page.evaluate(() => window.__surf.debug.report())).calls).toBeGreaterThan(5);
});

test('pauses when hidden, resumes cleanly, and unlocks audio on the first key', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('bombora.save', JSON.stringify({ version: 1, onboarded: true, settings: { muted: false } })));
  await page.goto('?quality=potato&seed=1');
  await ready(page);
  expect((await info(page)).audio).toBe('none');
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => window.__surf.debug.info().audio === 'running');
  await page.waitForFunction(() => window.__surf.debug.info().time > 0.3);
  const hide = (h: boolean) => page.evaluate((h) => {
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => h });
    document.dispatchEvent(new Event('visibilitychange'));
  }, h);
  await hide(true);
  const a = await info(page);
  expect(a.state).toBe('PAUSED'); expect(a.running).toBe(false);
  await page.waitForFunction(() => window.__surf.debug.info().audio === 'suspended');
  await page.waitForTimeout(700);
  await hide(false);
  expect((await info(page)).time).toBe(a.time);
  await page.keyboard.press('Enter');
  expect(playing).toContain(await state(page));
  await page.waitForFunction((t) => window.__surf.debug.info().time > t, a.time);
  expect((await info(page)).time - a.time).toBeLessThan(0.7);
});

test('goes on to the next beach from the title, and dresses the page in its colours', async ({ page }) => {
  await skipIntro(page);
  await page.goto('?quality=potato&seed=1&place=flamingo');
  await ready(page);
  const name = page.locator('.place-chip b'), accent = () => page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--accent').trim());
  await expect(name).toHaveText('Flamingo Beach');
  const before = await accent();
  await page.keyboard.press('KeyN'); await expect(name).not.toHaveText('Flamingo Beach');
  expect(await accent()).not.toBe(before);
  const second = await name.textContent();
  await page.getByRole('button', { name: 'Next beach' }).click(); await expect(name).not.toHaveText(second!);
  // Enter still starts the ride there, and the first seconds say where that is.
  const third = await name.textContent();
  await page.getByRole('button', { name: 'Paddle out' }).click();
  await expect(page.locator('.postcard b')).toHaveText(third!);
});

test('is silent until asked, and pauses when the window loses focus', async ({ page }) => {
  await skipIntro(page);
  await page.goto('?quality=potato&seed=1');
  await ready(page);
  const muted = () => page.evaluate(() => JSON.parse(localStorage.getItem('bombora.save')!).settings?.muted);
  // Muted, not even the first key builds the sound engine, so a silent class pays nothing for it.
  await page.keyboard.press('ArrowUp'); expect((await info(page)).audio).toBe('none');
  await page.keyboard.press('KeyM');
  await expect(page.getByText('Sound on', { exact: true })).toBeVisible();
  expect(await muted()).toBe(false);
  await page.waitForFunction(() => window.__surf.debug.info().audio === 'running');
  await page.keyboard.press('KeyM'); expect(await muted()).toBe(true);
  await page.waitForFunction(() => window.__surf.debug.info().audio === 'suspended');
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => window.__surf.debug.info().time > 0.5);
  await page.evaluate(() => window.dispatchEvent(new Event('blur')));
  const a = await info(page), points = await score(page);
  expect(a.state).toBe('PAUSED'); expect(points).toBeGreaterThan(0);
  await page.waitForTimeout(400);
  expect((await info(page)).time).toBe(a.time);
  await page.keyboard.press('Enter');
  expect(playing).toContain(await state(page));
  expect(await score(page)).toBeGreaterThanOrEqual(points);
});

test('pauses, opens settings and overrides quality from the keyboard', async ({ page }) => {
  await skipIntro(page);
  await page.goto('?seed=1&quality=low');
  await ready(page);
  await page.keyboard.press('Enter');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('heading', { name: 'Paused' })).toBeVisible();
  await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible();
  await page.evaluate(() => window.__surf.setQuality('mid'));
  expect((await page.evaluate(() => window.__surf.getQuality())).tier).toBe('mid');
  await page.evaluate(() => window.__surf.setQuality('potato'));
  expect((await page.evaluate(() => window.__surf.getQuality())).tier).toBe('potato');
  await page.keyboard.press('Escape'); await page.keyboard.press('Escape');
  expect(playing).toContain(await state(page));
});

test('opens a challenge link on the friend\'s waves and says who won', async ({ page }) => {
  await skipIntro(page);
  await page.goto('?quality=potato&code=0473&mode=class&beat=500');
  await ready(page);
  await expect(page.locator('.digits')).toHaveText('0473');
  await expect(page.getByText('Your friend scored 500 here. Beat it')).toBeVisible();
  await page.keyboard.press('Enter');
  expect(playing).toContain(await state(page));
  await page.evaluate(() => { const d = window.__surf.debug; d.freeze(true); d.autoplay(true); });
  expect(await advance(page, 65, 'RESULTS')).toBe('RESULTS');
  await expect(page.locator('.wave-code b')).toHaveText('0473');
  await expect(page.locator('.res-head h2')).toHaveText(/^You beat your friend by [\d,]+$/);
  await expect(page.locator('.tip')).toHaveText(/^Next time: .+\.$/);
  // A link that makes no sense is an ordinary visit.
  await page.goto('?quality=potato&code=12x4&beat=%3Cb%3E'); await ready(page);
  await expect(page.getByRole('button', { name: /Paddle out/ })).toBeVisible();
});

test('a link from before waves had kinds brings the old waves, a new link the new ones, and a full Flow bar is said', async ({ page }) => {
  await skipIntro(page);
  const ride = async (query: string): Promise<{ kinds: string[]; said: string[] }> => {
    await page.goto(`?quality=potato&code=0002&mode=class&beat=500${query}`); await ready(page);
    await page.evaluate(() => {
      const w = window as unknown as { seen: { kinds: string[]; said: string[] } }; w.seen = { kinds: [], said: [] };
      const d = window.__surf.debug; d.freeze(true); d.autoplay(true);
      d.onStep((s) => {
        if (s.playing) w.seen.kinds[s.waveIndex] = s.spec.kind ?? 'plain';
        for (const e of s.events) if (e.type === 'FLOW FULL') w.seen.said.push(e.type);
      });
    });
    await page.keyboard.press('Enter');
    expect(await advance(page, 65, 'RESULTS')).toBe('RESULTS');
    return page.evaluate(() => (window as unknown as { seen: { kinds: string[]; said: string[] } }).seen);
  };
  const old = await ride(''), now = await ride('&set=2');
  expect(old.kinds).toEqual(['plain', 'plain', 'plain']);
  expect(now.kinds.filter((k) => k !== 'plain')).toHaveLength(1);
  expect(now.said.length).toBeGreaterThan(0);
});

test('shows on the title that the sound is off, and M changes it there', async ({ page }) => {
  await skipIntro(page);
  await page.goto('?quality=potato'); await ready(page);
  await expect(page.getByRole('button', { name: 'Sound: off' })).toBeVisible();
  await page.keyboard.press('KeyM');
  await expect(page.getByRole('button', { name: 'Sound: on' })).toBeVisible();
});

test('asks for landscape and holds the game in portrait', async ({ page }) => {
  await skipIntro(page);
  await page.goto('?quality=potato&seed=1');
  await ready(page);
  await page.keyboard.press('Enter');
  await page.setViewportSize({ width: 500, height: 800 });
  await expect(page.getByText('Turn to landscape')).toBeVisible();
  expect(await state(page)).toBe('PAUSED');
  await page.setViewportSize({ width: 800, height: 500 });
  await expect(page.getByText('Turn to landscape')).toBeHidden();
});

test.describe('automatic quality', () => {
  const pose = (page: Page, n: { platform: string; touch: number; cores: number }) => page.addInitScript((n) => {
    for (const [k, v] of [['platform', n.platform], ['maxTouchPoints', n.touch], ['hardwareConcurrency', n.cores]] as const) Object.defineProperty(navigator, k, { get: () => v });
    // SwiftShader reports 8192. Both real targets report at least this much.
    const get = WebGL2RenderingContext.prototype.getParameter;
    WebGL2RenderingContext.prototype.getParameter = function (p: number) { return p === this.MAX_TEXTURE_SIZE ? 16384 : get.call(this, p); };
  }, n);
  test('guesses low on an iPad 9', async ({ page }) => {
    await pose(page, { platform: 'MacIntel', touch: 5, cores: 4 });
    const t0 = Date.now(); await page.goto('?quality=auto'); await ready(page);
    const q = await page.evaluate(() => window.__surf.getQuality());
    expect(q.guess).toBe('low'); expect(['low', 'potato']).toContain(q.tier); expect(Date.now() - t0).toBeLessThan(8000);
  });
  test('guesses high on a desktop', async ({ page }) => {
    await pose(page, { platform: 'Linux x86_64', touch: 0, cores: 12 });
    await page.goto('?quality=auto'); await ready(page);
    expect((await page.evaluate(() => window.__surf.getQuality())).guess).toBe('high');
  });
});

test('rides for 30 seconds in real time on low without losing the context', async ({ page }) => {
  await page.goto('?quality=low&autoplay=1&seed=1');
  await ready(page);
  await page.waitForTimeout(30_000);
  expect(await score(page)).toBeGreaterThan(0);
  expect((await info(page)).running).toBe(true);
  await expect(page.getByText('Graphics paused')).toBeHidden();
});

test('the session line can be copied from the results, and the last ones from the settings', async ({ page, browserName }) => {
  if (browserName === 'chromium') await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await skipIntro(page); await page.goto('?quality=potato&seed=4'); await ready(page);
  const ride = (): Promise<string> => page.evaluate(() => { const d = window.__surf.debug; d.freeze(true); window.__surf.startRun(4, 'class'); return d.advance(65, 'RESULTS'); });
  const kept = (): Promise<string[]> => page.evaluate(() => JSON.parse(localStorage.getItem('bombora.save')!).sessions);
  // Nobody touches the board, so everything after the falls is "none".
  const line = /^BOMBORA session: Class, waves \d, grade C, falls [1-9]\d*, first air none, first barrel none, time \d+ s$/;
  expect(await ride()).toBe('RESULTS');
  const share = await page.locator('.share code').textContent();
  await page.getByRole('button', { name: 'Copy session line' }).click();
  await expect(page.getByRole('button', { name: 'Copied', exact: true })).toHaveCount(1);
  expect((await kept())[0]).toMatch(line); expect(await page.locator('.share code').textContent()).toBe(share);
  if (browserName === 'chromium') expect(await page.evaluate(() => navigator.clipboard.readText())).toBe((await kept())[0]);
  await ride(); expect(await kept()).toHaveLength(2);
  // The autopilot is nobody's session.
  await page.goto('?quality=potato&autoplay=1'); await ready(page);
  expect(await ride()).toBe('RESULTS'); expect(await kept()).toHaveLength(2);
  await page.goto('?quality=potato'); await ready(page); await page.getByRole('button', { name: /Settings/ }).click();
  await expect(page.getByText('Last 2 sessions, for a playtest')).toBeVisible();
  await page.getByRole('button', { name: 'Copy the lines' }).click(); await expect(page.getByRole('button', { name: 'Copied', exact: true })).toBeVisible();
  if (browserName === 'chromium') expect(await page.evaluate(() => navigator.clipboard.readText())).toBe((await kept()).join('\n'));
});
