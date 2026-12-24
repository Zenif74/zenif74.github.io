import { existsSync } from 'node:fs';
import { chromium, type Browser, type Page } from '@playwright/test';
import { build, preview, type PreviewServer } from 'vite';

/** Software GL, so tests never compete with the desktop for the GPU. */
export const SOFTWARE_ARGS = ['--disable-gpu', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
/** The same for WebKit on Linux, which draws through Mesa. */
export const WEBKIT_ENV = { ...process.env, LIBGL_ALWAYS_SOFTWARE: '1' } as Record<string, string>;
export const GPU_ARGS = ['--use-angle=gl', '--enable-gpu', '--ignore-gpu-blocklist', '--disable-gpu-vsync', '--disable-frame-rate-limit'];

export async function serve(port: number): Promise<{ url: string; server: PreviewServer }> {
  if (!existsSync('dist/index.html')) await build({ logLevel: 'error' });
  const server = await preview({ preview: { port, strictPort: true, host: '127.0.0.1' }, logLevel: 'error' });
  return { url: `http://127.0.0.1:${port}/`, server };
}

export const launch = (gpu = false): Promise<Browser> => chromium.launch({ headless: true, args: gpu ? GPU_ARGS : SOFTWARE_ARGS });

/** Collects console errors, warnings and uncaught errors. */
export function watch(page: Page): string[] {
  const out: string[] = [];
  page.on('console', (m) => {
    // SwiftShader reports slow readbacks as GL performance messages; they come from the test driver, not the game.
    if ((m.type() === 'error' || m.type() === 'warning') && !/GPU stall due to ReadPixels|GL Driver Message/.test(m.text())) out.push(`${m.type()}: ${m.text()}`);
  });
  page.on('pageerror', (e) => out.push(`pageerror: ${e.message}`));
  return out;
}
