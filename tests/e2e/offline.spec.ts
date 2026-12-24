import { cpSync, mkdtempSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';
import { expect, ready, skipIntro, state, test, type Page } from './base.ts';

/** A small copy of the real site: a hub, another game, and this build in /bombora/. It can hang or be switched off, like school Wi-Fi. */
class Site {
  readonly dir = mkdtempSync(join(tmpdir(), 'bombora-site-'));
  hang = false;
  /** Only the visit hangs. The worker and the files it saves arrive. */
  slowPage = false;
  private server: Server | null = null;
  private port = 0;
  get url(): string { return `http://127.0.0.1:${this.port}/`; }
  constructor() {
    cpSync('dist', join(this.dir, 'bombora'), { recursive: true });
    writeFileSync(join(this.dir, 'index.html'), '<title>Hub</title><h1>The hub</h1><a href="bombora/">BOMBORA</a>');
    mkdirSync(join(this.dir, 'port-valor')); writeFileSync(join(this.dir, 'port-valor/index.html'), '<title>Port Valor</title><h1>Another game</h1>');
  }
  async on(): Promise<void> {
    const type: Record<string, string> = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
    this.server = createServer((q, r) => {
      const path = decodeURI((q.url ?? '/').split('?')[0]!);
      // The visit has parameters in its address. The worker, saving the new version, asks without them.
      if (this.hang || (this.slowPage && q.url!.startsWith('/bombora/?'))) return;
      const file = join(this.dir, path.endsWith('/') ? `${path}index.html` : path);
      try { statSync(file); r.writeHead(200, { 'content-type': type[extname(file)] ?? 'text/plain', 'cache-control': 'max-age=600' }); r.end(readFileSync(file)); } catch { r.writeHead(404); r.end(); }
    });
    await new Promise<void>((done) => this.server!.listen(this.port, '127.0.0.1', done));
    this.port = (this.server.address() as AddressInfo).port;
  }
  async off(): Promise<void> { const s = this.server; this.server = null; if (s) { s.closeAllConnections(); await new Promise((done) => s.close(done)); } }
}

let site: Site;
test.beforeEach(async () => { site = new Site(); await site.on(); });
test.afterEach(async () => { await site.off(); rmSync(site.dir, { recursive: true, force: true }); });

// Asked with `expect.poll`: `waitForFunction` takes the promise of an async question for a yes.
const visit = async (page: Page): Promise<void> => {
  await skipIntro(page);
  await page.goto(`${site.url}bombora/?quality=potato&seed=3`);
  await ready(page);
  await expect.poll(() => page.evaluate(async () => (await navigator.serviceWorker.getRegistration())?.active?.state === 'activated' && navigator.serviceWorker.controller !== null)).toBe(true);
};
/** With the network off, WebKit itself reports each request that found no server. Those lines are the test's own doing; any other still fails it. */
const forgive = (log: string[]): void => { const rest = log.filter((l) => !/^error: Failed to load resource: (Could not connect|net::ERR_CONNECTION_REFUSED)/.test(l)); log.splice(0, log.length, ...rest); };
/** Counts how often the page is loaded, in the browser itself. */
const countLoads = (page: Page) => page.addInitScript(() => { sessionStorage.setItem('loads', String(Number(sessionStorage.getItem('loads') ?? 0) + 1)); });
const loads = (page: Page) => page.evaluate(() => Number(sessionStorage.getItem('loads')));
/** Puts another version online, the way a deploy does: the script has a new name, and the old one is gone. */
const release = (from: string, to: string): void => {
  const at = join(site.dir, 'bombora'), old = readdirSync(join(at, 'assets')).find((f) => f.endsWith('.js'))!, script = `${old.replace(/(-n\d+)?\.js$/, '')}-n${++releases}.js`;
  renameSync(join(at, 'assets', old), join(at, 'assets', script));
  for (const f of ['index.html', 'sw.js']) writeFileSync(join(at, f), readFileSync(join(at, f), 'utf8').replaceAll(from, to).replaceAll(old, script));
};
let releases = 0;
const build = (page: Page) => page.locator('meta[name=bombora-build]').getAttribute('content');

test('plays a whole Class Mode run after a reload without a network', async ({ page, log }) => {
  await visit(page);
  await site.off();
  await page.reload();
  await ready(page);
  await page.getByRole('button', { name: /Class Mode/ }).click();
  await expect(page.getByText('Wave 1 of 3')).toBeVisible();
  expect(await page.evaluate(() => { const d = window.__surf.debug; d.freeze(true); d.autoplay(true); return d.advance(65, 'RESULTS'); })).toBe('RESULTS');
  await expect(page.locator('.waves li')).toHaveCount(3);
  await expect(page.locator('.share code')).toContainText('Class');
  // And from the address a Home Screen icon opens, which has no parameters.
  await page.goto(`${site.url}bombora/`); await ready(page);
  expect(await state(page)).toBe('TITLE');
  forgive(log);
});

test('starts from the saved copy when the network hangs', async ({ page }) => {
  await visit(page);
  site.hang = true;
  const t = Date.now(); await page.reload(); await ready(page);
  expect(Date.now() - t).toBeLessThan(9000);
  await expect(page.getByRole('button', { name: /Class Mode/ })).toBeVisible();
});

test('shows a new version on the next visit, and forgets the old one', async ({ page, log }) => {
  await visit(page);
  const old = (await build(page))!, next = `${old}-next`;
  release(old, next);
  await page.reload(); await ready(page);
  expect(await build(page)).toBe(next);
  await expect.poll(() => page.evaluate(() => caches.keys())).toEqual([`bombora-${next}`]);
  await site.off();
  await page.reload(); await ready(page);
  expect(await build(page)).toBe(next);
  forgive(log);
});

test('a first visit loads the page once, although the worker takes it over', async ({ page }) => {
  await countLoads(page);
  await visit(page);
  await page.waitForTimeout(1000);
  expect(await loads(page)).toBe(1);
  // And a visit that finds nothing new is one load too.
  await page.reload(); await ready(page); await page.waitForTimeout(1000);
  expect(await loads(page)).toBe(2);
});

for (const riding of [false, true]) test(`an update that arrives behind a slow page ${riding ? 'waits while somebody is riding' : 'is shown by one reload on the title'}`, async ({ page }) => {
  await countLoads(page);
  await visit(page);
  const old = (await build(page))!, next = `${old}-next`, before = await loads(page);
  release(old, next);
  site.slowPage = true;
  await page.goto(`${site.url}bombora/?quality=potato&seed=4${riding ? '&skipTitle=1' : ''}`); await ready(page);
  await expect.poll(() => page.evaluate(() => caches.keys()).catch(() => [])).toContain(`bombora-${next}`);
  // The saved page plays on, or gives way once. Its script is gone from the site, so it can only have come from the copy.
  if (!riding) await expect.poll(() => build(page).catch(() => ''), { timeout: 12_000 }).toBe(next);
  await page.waitForTimeout(1500); await ready(page);
  expect(await build(page)).toBe(riding ? old : next);
  expect(await loads(page)).toBe(before + (riding ? 1 : 2));
  site.slowPage = false;
  if (riding) { await page.reload(); await ready(page); expect(await build(page)).toBe(next); }
  await expect.poll(() => page.evaluate(() => caches.keys())).toEqual([`bombora-${next}`]);
});

test('the worker file is always asked for again, and carries its own list of files', async ({ page }) => {
  await visit(page);
  expect(await page.evaluate(async () => (await navigator.serviceWorker.getRegistration())!.updateViaCache)).toBe('none');
  const sw = readFileSync('dist/sw.js', 'utf8');
  expect(sw).not.toContain('importScripts'); expect(sw).not.toMatch(/%[A-Z]+%/);
  for (const f of ['./', 'manifest.webmanifest', 'apple-touch-icon.png']) expect(sw).toContain(`"${f}"`);
});

test('says what to do when the network and the saved copy are both gone, and saves itself again later', async ({ page, log }) => {
  await visit(page);
  const empty = () => page.evaluate(async () => { for (const k of await caches.keys()) await caches.delete(k); });
  await empty();
  await site.off();
  await page.reload();
  await expect(page.getByRole('heading', { name: /No network, and no saved game/ })).toBeVisible();
  await site.on();
  await page.getByRole('link', { name: 'Try again' }).click(); await ready(page);
  // The worker is the same one as before, so nothing is installed. It must notice the empty cache by itself.
  await expect.poll(() => page.evaluate(async () => { const k = await caches.keys(); return k.length === 1 ? (await (await caches.open(k[0]!)).keys()).length : 0; })).toBeGreaterThanOrEqual(6);
  await site.off(); await page.reload(); await ready(page);
  expect(await state(page)).toBe('TITLE');
  const rest = log.filter((l) => !/503|Failed to load resource/.test(l)); log.splice(0, log.length, ...rest);
});

test('?sw-reset gets a player out of a broken copy, leaves other games alone, and removes nothing without a network', async ({ page, log }) => {
  await page.goto(site.url);
  await page.evaluate(async () => { await caches.open('pv-theirs'); });
  await visit(page);
  const ours = () => page.evaluate(async () => (await caches.keys()).filter((k) => k.startsWith('bombora-')).length);
  // The worst case: the saved script is damaged, so the game's own code cannot help.
  await page.evaluate(async () => {
    const c = await caches.open((await caches.keys()).find((k) => k.startsWith('bombora-'))!);
    for (const r of await c.keys()) if (/assets\/.*\.js$/.test(r.url)) await c.put(r, new Response('// damaged', { headers: { 'content-type': 'text/javascript' } }));
  });
  await page.reload();
  await page.waitForTimeout(500);
  expect(await page.evaluate(() => '__surf' in window)).toBe(false);
  await site.off();
  await page.goto(`${site.url}bombora/?sw-reset`);
  await expect(page.getByText('nothing was removed')).toBeVisible();
  expect(await ours()).toBe(1);
  await site.on();
  await page.goto(`${site.url}bombora/?sw-reset`);
  await page.waitForURL(`${site.url}bombora/`); await ready(page);
  expect(await state(page)).toBe('TITLE');
  expect(await page.evaluate(() => caches.keys())).toContain('pv-theirs');
  // Saved afresh, and good without a network.
  await expect.poll(async () => await ours() === 1 && await page.evaluate(() => navigator.serviceWorker.controller !== null)).toBe(true);
  await page.reload(); await ready(page); await site.off(); await page.reload(); await ready(page);
  forgive(log);
});

test('leaves the hub, the other game and their caches alone', async ({ page, context }) => {
  await page.goto(site.url);
  await page.evaluate(async () => { const c = await caches.open('port-valor-v1'); await c.put('/port-valor/save', new Response('theirs')); });
  await visit(page);
  const seen = await page.evaluate(async () => {
    const names = await caches.keys(), ours = names.filter((n) => n.startsWith('bombora-')), urls: string[] = [];
    for (const n of ours) for (const r of await (await caches.open(n)).keys()) urls.push(new URL(r.url).pathname);
    return { names: names.length, ours: ours.length, urls, scopes: (await navigator.serviceWorker.getRegistrations()).map((r) => new URL(r.scope).pathname) };
  });
  expect(seen.names).toBe(2); expect(seen.ours).toBe(1); expect(seen.scopes).toEqual(['/bombora/']);
  expect(seen.urls.length).toBeGreaterThanOrEqual(6);
  for (const u of seen.urls) expect(u).toMatch(/^\/bombora\//);
  for (const [path, title] of [['', 'The hub'], ['port-valor/', 'Another game']] as const) {
    const other = await context.newPage();
    const r = await other.goto(site.url + path);
    expect(r!.fromServiceWorker()).toBe(false);
    await expect(other.getByRole('heading')).toHaveText(title);
    expect(await other.evaluate(() => navigator.serviceWorker.controller)).toBeNull();
    await other.close();
  }
});

test('can be added to a Home Screen, inside its own folder', async ({ page, request }) => {
  await page.goto(`${site.url}bombora/`); await ready(page);
  const href = (await page.locator('link[rel=manifest]').getAttribute('href'))!, at = new URL(href, page.url()).href;
  const m = await (await request.get(at)).json() as { start_url: string; scope: string; display: string; orientation: string; theme_color: string; icons: { src: string; sizes: string }[] };
  expect(new URL(m.start_url, at).pathname).toBe('/bombora/'); expect(new URL(m.scope, at).pathname).toBe('/bombora/');
  expect([m.display, m.orientation]).toEqual(['standalone', 'landscape']);
  expect(m.theme_color).toBe(await page.locator('meta[name=theme-color]').getAttribute('content'));
  const sizes = await page.evaluate(async (list) => Promise.all(list.map(async (src) => { const i = new Image(); i.src = src; await i.decode(); return i.naturalWidth; })),
    [...m.icons.map((i) => new URL(i.src, at).href), new URL((await page.locator('link[rel=apple-touch-icon]').getAttribute('href'))!, page.url()).href]);
  expect(sizes).toEqual([...m.icons.map((i) => Number(i.sizes.split('x')[0])), 180]);
  await expect(page.locator('meta[name=apple-mobile-web-app-capable]')).toHaveAttribute('content', 'yes');
});

const SAVED = JSON.stringify({ version: 1, onboarded: true, classBest: 41000, classGrade: 'A' });
const card = (page: Page) => page.getByText('Add to Home Screen');
test.describe('the Home Screen card', () => {
  test('shows in Safari to a player who has finished a ride, and stays away when told', async ({ page, browserName }) => {
    test.skip(browserName !== 'webkit', 'only Safari has it');
    await page.goto(`${site.url}bombora/`); await ready(page);
    await expect(card(page)).toHaveCount(0);
    await page.evaluate((s) => localStorage.setItem('bombora.save', s), SAVED);
    await page.reload(); await ready(page);
    await expect(card(page)).toBeVisible();
    await page.getByRole('button', { name: 'Not now' }).click();
    await expect(card(page)).toHaveCount(0);
    await page.reload(); await ready(page);
    await expect(card(page)).toHaveCount(0);
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem('bombora.save')!).classBest)).toBe(41000);
  });
  for (const [name, userAgent] of [
    ['a page inside another app', 'Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Safari/604.1'],
    ['Chrome on an iPad', 'Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/126.0.0.0 Mobile/15E148 Safari/604.1'],
  ] as const) test.describe(name, () => {
    test.use({ userAgent });
    test('never sees it', async ({ page }) => {
      await page.addInitScript((s) => localStorage.setItem('bombora.save', s), SAVED);
      await page.goto(`${site.url}bombora/`); await ready(page);
      await expect(page.getByRole('button', { name: /Paddle out/ })).toBeVisible();
      await expect(card(page)).toHaveCount(0);
    });
  });
});
