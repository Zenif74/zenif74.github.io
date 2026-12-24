/*
 * Keeps the game playable without a network. The build fills in the two names in percent signs (tools/build-id.ts).
 * One cache per build, filled whole or not at all, so an old page never meets a new script. This worker lives in the game's
 * own folder and answers only for the files listed here: the hub, Port Valor and the documents never pass through a cache.
 */
const BUILD = '1.1.0+ccc24c8197c0';
const FILES = ["apple-touch-icon.png","assets/index-B5kC-6KN.css","assets/index-CNI11GF_.js","icon-192.png","icon-512.png","./","manifest.webmanifest"];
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

self.addEventListener('install', (e) => { e.waitUntil(fill().then(() => self.skipWaiting())); });

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    // Caches belong to the whole address, which other games share. Only our own old ones go.
    for (const k of await caches.keys()) if (k.startsWith('bombora-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

const saved = (url) => caches.open(CACHE).then((c) => c.match(url));

/** The network first, so a new version shows on the next visit. The saved page when there is no answer, a broken one, or a slow one. */
async function page(request) {
  const copy = await saved(HOME);
  const net = fetch(request.url, { cache: 'no-cache', credentials: 'same-origin' });
  if (!copy) return net;
  const slow = new Promise((done) => { setTimeout(done, PATIENCE, null); });
  const r = await Promise.race([net, slow]).catch(() => null);
  return r && r.status < 500 ? r : copy;
}

self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET') return;
  const url = request.url.split(/[?#]/)[0];
  if (request.mode === 'navigate') { if (url === HOME || url === `${HOME}index.html`) e.respondWith(page(request)); return; }
  if (OURS.has(url)) e.respondWith(saved(url).then((r) => r ?? fetch(request)));
});
