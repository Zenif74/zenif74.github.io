import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { chromium, webkit, type BrowserType } from '@playwright/test';
import { SOFTWARE_ARGS, WEBKIT_ENV } from './browser.ts';

/**
 * Can this computer run the browser checks? A Playwright update brings its own browsers in a new folder, and WebKit on
 * Linux then misses system libraries that were put into the old one by hand. This says which, and prints what to type.
 * It changes nothing. Usage: npm run doctor. Exits 1 when something is missing.
 */
/** Where Debian and Ubuntu keep the libraries that WebKit has missed here. */
const PACKAGE: Readonly<Record<string, string>> = {
  'libavif.so': 'libavif16', 'libgav1.so': 'libgav1-2', 'libmanette-0.2.so': 'libmanette-0.2-0', 'libevent-2.1.so': 'libevent-2.1-7t64', 'libhidapi-hidraw.so': 'libhidapi-hidraw0',
};
let bad = false;
const say = (ok: boolean, what: string, fix = ''): void => { console.log(`${ok ? 'ok     ' : 'MISSING'} ${what}`); if (!ok) { bad = true; if (fix) console.log(fix); } };

const [major, minor] = process.versions.node.split('.').map(Number) as [number, number];
say(major > 20 || (major === 20 && minor >= 19), `Node ${process.versions.node}, needs 20.19 or newer`);

/** Libraries that the headless WebKit asks for and nobody has, by the loader's own list. */
function lost(folder: string): string[] {
  const base = join(folder, 'minibrowser-wpe'), path = [join(base, 'lib'), join(base, 'sys/lib')].join(':'), out = new Set<string>();
  const bins = existsSync(join(base, 'bin')) ? readdirSync(join(base, 'bin')).map((f) => join(base, 'bin', f)) : [];
  const libs = ['lib', 'sys/lib'].map((d) => join(base, d)).filter(existsSync).flatMap((d) => readdirSync(d).filter((f) => /\.so(\.|$)/.test(f)).map((f) => join(d, f)));
  for (const file of [...bins, ...libs]) {
    try {
      const text = execFileSync('ldd', [file], { env: { ...process.env, LD_LIBRARY_PATH: path }, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
      for (const m of text.matchAll(/^\s*(\S+) => not found/gm)) out.add(m[1]!);
    } catch { /* a script, not a program */ }
  }
  return [...out];
}

async function starts(type: BrowserType, name: string): Promise<void> {
  const exe = type.executablePath();
  if (!existsSync(exe)) { say(false, `${name}: Playwright expects ${exe}`, `        npx playwright install ${name}`); return; }
  if (name === 'webkit' && process.platform === 'linux') {
    const folder = dirname(exe), missing = lost(folder);
    if (missing.length) {
      const packages = missing.map((m) => Object.entries(PACKAGE).find(([k]) => m.startsWith(k))?.[1] ?? `<the package with ${m}>`);
      say(false, `webkit: ${missing.join(', ')}`, `        With administrator rights:\n          sudo npx playwright install-deps webkit\n        Without, in an empty folder:\n          apt-get download ${packages.join(' ')}\n          for d in *.deb; do dpkg -x "$d" x; done\n          cp -P x/usr/lib/x86_64-linux-gnu/*.so* "${join(folder, 'minibrowser-wpe/sys/lib')}/"\n        Then run npm run doctor again: a library may need another one.`);
      return;
    }
  }
  try {
    const browser = await type.launch(name === 'webkit' ? { env: WEBKIT_ENV } : { args: SOFTWARE_ARGS }), page = await browser.newPage();
    const gl = await page.evaluate(() => document.createElement('canvas').getContext('webgl2') !== null);
    say(gl, `${name} ${browser.version()} starts${gl ? ' and draws WebGL2' : ', but has no WebGL2, which the game needs'}`);
    await browser.close();
  } catch (e) { say(false, `${name} does not start: ${String(e).split('\n')[0]}`); }
}
await starts(chromium, 'chromium');
await starts(webkit, 'webkit');
console.log(bad ? 'doctor: something is missing' : 'doctor: ready for npm run verify');
process.exit(bad ? 1 : 0);
