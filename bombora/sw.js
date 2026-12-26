/*
 * Keeps the game playable without a network. The build fills in the two names in percent signs (tools/build-id.ts).
 * One cache per build, filled whole or not at all, so an old page never meets a new script. This worker lives in the game's
 * own folder and answers only for the files listed here: the hub, Port Valor and the documents never pass through a cache.
 */
const BUILD = '1.2.0+83f142c3df5f';
const FILES = ["apple-touch-icon.png","assets/bombora-CAZm4IFv.woff","assets/crowd-DEA4StD0.png","assets/index-DMb86gG_.js","assets/index-DbQSKxr8.css","icon-192.png","icon-512.png","./","manifest.webmanifest"];
const CACHE = `bombora-${BUILD}`;
const HOME = new URL('./', self.location.href).href;
const OURS = new Set(FILES.map((f) => new URL(f, HOME).href));
/** On Wi-Fi that hangs instead of failing, the saved copy starts after this many ms. */
const PATIENCE = 3000;

async function fill() {
  const cache = await caches.open(CACHE);
  await Promise.all(FILES.map(async (f) => {
    // Names with a hash never change. The others are asked for again, past any older copy.
    const r = await fetch(new URL(f, HOME), { cache: f.startsWith('assets/') ? 'default' : 'no-cache' });
    if (!r.ok) throw new Error(`${f}: ${r.status}`);
    // While a new version is going online, the page and this worker can come from different builds. Then try again next time.
    if (f === './' && !(await r.clone().text()).includes(BUILD)) throw new Error('page and worker differ');
    await cache.put(new URL(f, HOME), r);
  }));
}

/** iPadOS may empty a cache and leave the worker, and then nothing would fill it again. Asked on every visit from the network. */
const whole = () => caches.open(CACHE).then((c) => c.keys()).then((k) => k.length >= FILES.length);
const heal = () => whole().then((ok) => (ok ? undefined : fill())).catch(() => {});

/** Shown when there is neither a network nor a whole saved copy. It lives in this file, so it needs no cache. */
const NOTHING = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>BOMBORA is offline</title>
<style>html{height:100%;background:#1a0838;color:#f3ece0;font:18px/1.5 system-ui,sans-serif}body{min-height:100%;margin:0;display:grid;place-content:center;justify-items:start;padding:24px;box-sizing:border-box}h1{margin:0;font-size:32px}p{max-width:30em;margin:12px 0 24px}a{padding:14px 22px;border-radius:8px;background:#ffb169;color:#1a0d04;font-weight:700;text-decoration:none}</style>
<h1>No network, and no saved game</h1><p>This device has not kept its copy of BOMBORA. Connect to Wi-Fi and open the game once. After that it plays without a network again.</p><a href="./">Try again</a></html>`;
const nothing = () => new Response(NOTHING, { status: 503, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });

self.addEventListener('install', (e) => { e.waitUntil(fill().then(() => self.skipWaiting())); });

self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });

/**
 * A page says which build it is once it has loaded. Only when that is this build do the older copies go. A page that a slow
 * network made start from the old copy may still be waiting for the old script when this worker takes over.
 * Caches belong to the whole address, which other games share, so only our own are touched.
 */
self.addEventListener('message', (e) => {
  if (e.data !== BUILD) { e.source?.postMessage({ newer: BUILD }); return; }
  if (self.registration.installing || self.registration.waiting) return;
  e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((k) => k.startsWith('bombora-') && k !== CACHE).map((k) => caches.delete(k)))));
});

const saved = (url) => caches.open(CACHE).then((c) => c.match(url));
/** From this build's copy, or for a script that has gone from the site, from the copy before it. */
const file = async (url) => {
  const hit = await saved(url);
  if (hit || !url.startsWith(`${HOME}assets/`)) return hit;
  for (const k of await caches.keys()) if (k.startsWith('bombora-') && k !== CACHE) { const old = await (await caches.open(k)).match(url); if (old) return old; }
  return undefined;
};

/** The network first, so a new version shows on the next visit. The saved page when there is no answer, a broken one, or a slow one. */
async function page(event) {
  // A page without its script is a blank screen, so half a copy counts as none.
  const copy = await whole().then((ok) => (ok ? saved(HOME) : null)).catch(() => null);
  // Given up after the wait: a request that hangs would keep this worker busy, and hold back the one that replaces it.
  const late = new AbortController();
  const net = fetch(event.request.url, { cache: 'no-cache', credentials: 'same-origin', signal: late.signal });
  event.waitUntil(net.then((r) => (r.ok ? heal() : undefined)).catch(() => {}));
  if (!copy) return net.catch(nothing);
  const slow = new Promise((done) => { setTimeout(done, PATIENCE, null); });
  const r = await Promise.race([net, slow]).catch(() => null);
  if (r && r.status < 500) return r;
  late.abort();
  return copy;
}

self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET') return;
  const url = request.url.split(/[?#]/)[0];
  if (request.mode === 'navigate') { if (url === HOME || url === `${HOME}index.html`) e.respondWith(page(e)); return; }
  if (OURS.has(url) || url.startsWith(`${HOME}assets/`)) e.respondWith(file(url).then((r) => r ?? fetch(request)));
});
