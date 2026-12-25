import { readFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { crowdSheet, SHEET } from './crowd-art.ts';

/** Draws every picture the game loads, from code. Run it after changing a drawing: npx tsx tools/art.ts (after tools/font.ts). */
const font = readFileSync('src/assets/bombora.woff').toString('base64');
const browser = await chromium.launch(), page = await browser.newPage();
const draw = async (svg: string, size: number, path: string, clear = false): Promise<void> => {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<body style="margin:0">${svg}</body>`);
  await page.evaluate(() => document.fonts.load('40px Bombora').then(() => document.fonts.ready));
  await page.screenshot({ path, omitBackground: clear });
};
await draw(crowdSheet(font), SHEET, 'src/assets/crowd.png', true);
await browser.close();
