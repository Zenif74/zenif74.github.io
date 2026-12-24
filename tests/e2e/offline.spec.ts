import { cpSync, mkdtempSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';
import { expect, ready, skipIntro, state, test, type Page } from './base.ts';

/** A small copy of the real site: a hub, another game, and this build in /bombora/. It can hang or be switched off, like school Wi-Fi. */
class Site {
  readonly dir = mkdtempSync(join(tmpdir(), 'bombora-site-'));
  hang = false;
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
      if (this.hang) return;
      const path = decodeURI((q.url ?? '/').split('?')[0]!), file = join(this.dir, path.endsWith('/') ? `${path}index.html` : path);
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
  for (const f of ['index.html', 'sw.js']) { const p = join(site.dir, 'bombora', f); writeFileSync(p, readFileSync(p, 'utf8').replaceAll(old, next)); }
  await page.reload(); await ready(page);
  expect(await build(page)).toBe(next);
  await expect.poll(() => page.evaluate(() => caches.keys())).toEqual([`bombora-${next}`]);
  await site.off();
  await page.reload(); await ready(page);
  expect(await build(page)).toBe(next);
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
