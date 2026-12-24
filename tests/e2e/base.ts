import { expect, test as base, type Page } from '@playwright/test';
import { watch } from '../../tools/browser.ts';

/**
 * Every test fails on a console error, a warning or an uncaught rejection.
 * In WebKit the page also hears what a real iPad says about itself: Playwright's build on Linux has a touch screen but
 * reports no touch points, and names the computer it runs on.
 */
export const test = base.extend<{ log: string[]; persona: void }>({
  persona: [async ({ context, browserName }, use) => {
    if (browserName === 'webkit') await context.addInitScript(() => {
      for (const [k, v] of [['platform', 'MacIntel'], ['maxTouchPoints', 5], ['hardwareConcurrency', 6]] as const) Object.defineProperty(navigator, k, { configurable: true, get: () => v });
    });
    await use();
  }, { auto: true }],
  log: [async ({ page }, use) => { const log = watch(page); await use(log); expect(log).toEqual([]); }, { auto: true }],
});
export { expect, type Page };

export const ready = (p: Page) => p.waitForFunction(() => window.__surf && window.__surf.getState() !== 'LOADING');
export const skipIntro = (p: Page) => p.addInitScript(() => { if (!localStorage.getItem('bombora.save')) localStorage.setItem('bombora.save', JSON.stringify({ version: 1, onboarded: true })); });
export const state = (p: Page) => p.evaluate(() => window.__surf.getState());
export const score = (p: Page) => p.evaluate(() => window.__surf.getScore());
export const info = (p: Page) => p.evaluate(() => window.__surf.debug.info());
