import { mascot } from '../src/ui/art.ts';
import { chromium } from '@playwright/test';

/** Draws the Home Screen icons into public/. Run once after changing the picture: npx tsx tools/icons.ts */
const svg = (size: number): string => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" width="${size}" height="${size}" style="display:block">
<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff4f7b"/><stop offset="1" stop-color="#ffb21e"/></linearGradient></defs>
<rect width="180" height="180" fill="url(#s)"/><circle cx="126" cy="52" r="20" fill="#fff8ec"/>
<path d="M0 150q22-14 45 0t45 0 45 0 45 0v30H0z" fill="#2b1055"/>${mascot('cheer').replace('<svg ', '<svg x="27" y="38" width="128" height="111" ')}</svg>`;

const browser = await chromium.launch();
const page = await browser.newPage();
for (const [name, size] of [['icon-192', 192], ['icon-512', 512], ['apple-touch-icon', 180]] as const) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<body style="margin:0">${svg(size)}</body>`);
  await page.screenshot({ path: `public/${name}.png` });
}
await browser.close();
