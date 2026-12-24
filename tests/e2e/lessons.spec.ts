import { expect, ready, skipIntro, state, test, type Page } from './base.ts';
import { rideByPrompts, settle } from './prompts.ts';

const NAMES = ['Pump', 'Carve', 'Pocket', 'Launch', 'Barrel', 'Exit'];
const saved = (p: Page) => p.evaluate(() => JSON.parse(localStorage.getItem('bombora.save')!) as Record<string, unknown>);

test('a new player goes from the title through all six lessons on the keyboard, in under three minutes and without a score', async ({ page }) => {
  await page.addInitScript(() => { if (!localStorage.getItem('bombora.save')) localStorage.setItem('bombora.save', JSON.stringify({ version: 1, onboarded: true, classBest: 12000, classGrade: 'B', best: 34000, bestGrade: 'B', codes: { 'class-0001': 12000 } })); });
  await page.goto('?quality=potato'); await ready(page);
  // The row sits right under Class Mode.
  const rows = await page.locator('.title .nav button').allInnerTexts(), at = rows.findIndex((r) => r.startsWith('Class Mode'));
  expect(rows[at + 1]).toMatch(/^Learn to Surf/);
  await page.keyboard.press('KeyL');
  await expect(page.locator('.lesson-list button')).toHaveCount(6);
  await page.keyboard.press('Enter');
  let ridden = 0;
  for (const [i, name] of NAMES.entries()) {
    await settle(page);
    await expect(page.locator('.hud-tl .hud-small')).toBeVisible();
    await expect(page.locator('.hud-tr')).toBeHidden(); await expect(page.locator('.earned')).toBeHidden();
    ridden += await rideByPrompts(page, 'keys');
    await expect(page.getByRole('heading', { name: `${name}: got it` })).toBeVisible();
    await expect(page.locator('.grade, .res-total, .share')).toHaveCount(0);
    if (i < 5) { await expect(page.locator('button.primary')).toHaveText(`Next: ${NAMES[i + 1]} (Enter)`); await page.keyboard.press('Enter'); }
  }
  // Six panels to read, at five seconds each, still leave time.
  expect(ridden).toBeLessThan(150);
  await page.keyboard.press('KeyR');
  await expect(page.locator('.lesson-list .tick')).toHaveCount(6);
  expect(await saved(page)).toMatchObject({ classBest: 12000, classGrade: 'B', best: 34000, bestGrade: 'B', codes: { 'class-0001': 12000 }, daily: {}, lastScore: 0, lessons: ['pump', 'carve', 'pocket', 'launch', 'barrel', 'exit'] });
  await page.keyboard.press('Escape');
  expect(await state(page)).toBe('TITLE');
  await expect(page.getByRole('button', { name: /Class Mode/ })).toContainText('best 12,000');
  // And the main mode still counts.
  await page.keyboard.press('KeyC'); await settle(page);
  await expect(page.locator('.hud-tr')).toBeVisible(); await expect(page.locator('.hud-tl')).toContainText('Wave 1 of 3');
});

test('a missed lesson says what to change, can be tried again or left, and the first visit can start with one', async ({ page }) => {
  await page.goto('?quality=potato'); await ready(page);
  await page.keyboard.press('Enter');
  await page.getByRole('button', { name: /Try one lesson first/ }).click();
  await settle(page);
  await expect(page.locator('.hud-tl')).toContainText('Three pumps in a row');
  expect(await page.evaluate(() => window.__surf.debug.advance(40, 'RESULTS'))).toBe('RESULTS');
  await expect(page.getByRole('heading', { name: 'Pump: not yet' })).toBeVisible();
  // A player still pumping must not leave the first choice.
  await page.evaluate(() => { window.__surf.startLesson('pump', 1); window.__surf.debug.advance(40, 'RESULTS'); for (const code of ['KeyW', 'Space', 'KeyW']) document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', { code, bubbles: true, cancelable: true })); });
  await expect(page.locator('button.primary')).toBeFocused();
  await expect(page.locator('.feedback')).toHaveText('Pump only when the meter lights up, low on the wave.');
  await page.keyboard.press('Enter');
  expect(await state(page)).toBe('TAKEOFF');
  // Pause knows it is a lesson.
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: /Next wave/ })).toHaveCount(0);
  await page.getByRole('button', { name: 'All lessons' }).click();
  await expect(page.locator('.lesson-list .tick')).toHaveCount(0);
  // A digit picks a lesson. Escape goes back one step at a time.
  await page.keyboard.press('Digit5'); await settle(page);
  await expect(page.locator('.hud-tl')).toContainText('Get in the barrel');
  await page.keyboard.press('Escape'); await page.getByRole('button', { name: 'All lessons' }).click();
  await page.keyboard.press('Escape');
  expect(await state(page)).toBe('TITLE');
  // The first-visit screen has done its work.
  await page.keyboard.press('KeyC');
  expect(await state(page)).toBe('TAKEOFF');
});

test('Pocket points at the place to be, says what is off, and the ticks can be cleared in the settings', async ({ page }) => {
  await page.addInitScript(() => { if (!localStorage.getItem('bombora.save')) localStorage.setItem('bombora.save', JSON.stringify({ version: 1, onboarded: true, classBest: 12000, classGrade: 'B', lessons: ['pump', 'pocket'] })); });
  await page.goto('?quality=potato'); await ready(page);
  // The tag needs an iPad's height. On a shorter screen only the ring and the ghost arrow show.
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.evaluate(() => window.__surf.startLesson('pocket', 3)); await settle(page);
  await page.evaluate(() => { const d = window.__surf.debug; d.advance(0.6); d.render(); });
  await expect(page.locator('.zone.aim')).toHaveText('Pocket'); await expect(page.getByText('Arrow here')).toBeVisible();
  await page.evaluate(() => { const d = window.__surf.debug; for (let i = 0; i < 80 && d.info().cue !== 'fallBack'; i++) d.advance(0.1); d.render(); });
  await expect(page.locator('.cue')).toContainText('Too far out on the shoulder');
  await page.evaluate(() => { const d = window.__surf.debug; d.advance(2); d.render(); });
  await expect(page.locator('.zone.aim')).toHaveCount(0); await expect(page.getByText('Arrow here')).toBeHidden();
  // The ride after a lesson has the game's own words again.
  await page.evaluate(() => window.__surf.startRun(3, 'class')); await settle(page);
  await expect(page.locator('.zone.aim')).toHaveCount(0);
  await page.keyboard.press('Escape'); await page.getByRole('button', { name: 'Settings and controls' }).click();
  await page.getByRole('button', { name: 'Clear the ticks' }).click();
  await expect(page.getByRole('button', { name: 'Cleared' })).toBeDisabled();
  expect(await saved(page)).toMatchObject({ lessons: [], classBest: 12000, classGrade: 'B' });
});

test('the device report is two taps away, measures a ride, and leaves nothing behind', async ({ page }) => {
  await skipIntro(page);
  await page.goto('?quality=potato'); await ready(page);
  const open = async (): Promise<void> => { await page.getByRole('button', { name: /Learn to Surf/ }).click(); await page.getByRole('button', { name: 'Device report' }).click(); };
  // Called off half way: back to the lessons, and the next game is the player's own.
  await open();
  expect(await state(page)).not.toBe('TITLE');
  await page.keyboard.press('Escape');
  await expect(page.locator('.lesson-list')).toBeVisible();
  await page.keyboard.press('Escape');
  await open();
  await expect(page.getByRole('heading', { name: 'Device report' })).toBeVisible({ timeout: 25_000 });
  const line = await page.locator('.share code').innerText();
  expect(line).toMatch(/^BOMBORA 1\.\d+\.\d+\+[0-9a-f]{12}, .*, potato quality, \d+ fps, slowest frames [\d.]+ ms, measured 10 s, screen \d+x\d+ @\d/);
  await page.keyboard.press('KeyC');
  await expect(page.getByRole('button', { name: /Copied|Copy|Press|Hold/ })).toBeVisible();
  await page.keyboard.press('Escape'); await page.keyboard.press('Escape');
  expect((await saved(page))['lastScore'] ?? 0).toBe(0);
  await page.keyboard.press('KeyC'); await settle(page);
  // Hands off, so the board is not steered.
  expect(await page.evaluate(() => { let n = 0; const d = window.__surf.debug; d.onStep((s) => { if (s.input.left || s.input.right || s.input.pump || s.input.jump) n++; }); d.advance(3); d.onStep(null); return n; })).toBe(0);
});
