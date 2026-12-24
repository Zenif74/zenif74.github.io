import { chromium } from '@playwright/test';

/** Draws the Home Screen icons into public/. Run once after changing the picture: npx tsx tools/icons.ts */
const svg = (size: number): string => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="${size}" height="${size}" style="display:block">
<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b2a31"/><stop offset="1" stop-color="#0b1e24"/></linearGradient></defs>
<rect width="32" height="32" fill="url(#s)"/><circle cx="10" cy="10.5" r="2.6" fill="#ffb36b"/>
<g transform="translate(16 16) scale(.72) translate(-16 -16.6)"><path d="M3 24c6 0 9-3 11-8s6-8 11-7c3 1 4 4 2 6-1-2-4-2-5 0-2 4 2 9 7 9z" fill="#f3ece0"/></g></svg>`;

const browser = await chromium.launch();
const page = await browser.newPage();
for (const [name, size] of [['icon-192', 192], ['icon-512', 512], ['apple-touch-icon', 180]] as const) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<body style="margin:0">${svg(size)}</body>`);
  await page.screenshot({ path: `public/${name}.png` });
}
await browser.close();
