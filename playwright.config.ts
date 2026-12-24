import { defineConfig } from '@playwright/test';
import { SOFTWARE_ARGS, WEBKIT_ENV } from './tools/browser.ts';

const PORT = 4173;
const finger = { hasTouch: true, isMobile: true };
const ipad = { ...finger, browserName: 'webkit' as const, deviceScaleFactor: 2, launchOptions: { env: WEBKIT_ENV } };
export default defineConfig({
  testDir: 'tests/e2e',
  workers: 1,
  fullyParallel: false,
  timeout: 90_000,
  retries: 0,
  reporter: [['list']],
  use: { baseURL: `http://127.0.0.1:${PORT}/`, actionTimeout: 15_000 },
  projects: [
    { name: 'chromium', testMatch: ['game.spec.ts', 'lessons.spec.ts'], use: { viewport: { width: 800, height: 500 }, launchOptions: { args: SOFTWARE_ARGS } } },
    { name: 'chromium-touch', testMatch: ['touch.spec.ts', 'offline.spec.ts'], use: { viewport: { width: 1080, height: 810 }, ...finger, launchOptions: { args: SOFTWARE_ARGS } } },
    // Safari's engine at the two iPad sizes. It checks behaviour, not speed: this is not the iPad's Safari and not its GPU.
    { name: 'webkit-ipad', use: { ...ipad, viewport: { width: 1024, height: 768 } } },
    { name: 'webkit-ipad-large', grepInvert: /30 seconds in real time/, use: { ...ipad, viewport: { width: 1180, height: 820 } } },
  ],
  webServer: { command: `npx vite preview --host 127.0.0.1 --port ${PORT} --strictPort`, port: PORT, reuseExistingServer: false },
});
