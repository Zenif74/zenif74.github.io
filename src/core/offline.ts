/** This build is saved, every file of it, so the next visit works without a network. */
export async function hasOfflineCopy(build: string): Promise<boolean> {
  try {
    const name = `bombora-${build}`;
    if (!('caches' in window) || navigator.serviceWorker?.controller == null || !(await caches.has(name))) return false;
    // The page, its script and its style sheet at least. The worker itself counts them all.
    return (await (await caches.open(name)).keys()).length >= 3;
  } catch { return false; }
}

/** `?sw-reset` was asked for: the script at the top of index.html is removing the saved copy, and the game stays out of the way. */
export const resetting = (search: string): boolean => new URLSearchParams(search).has('sw-reset');

/** Set in this tab once it has loaded again for a build, so that it never does so twice. */
const TURNED = 'bombora.turned';

/**
 * Saves the game for the next visit without a network. Waits until the page has loaded, so it never competes with the
 * first frame, and asks for a new version on every visit, because a browser may put that off. Only a built page on https
 * or localhost does this, and a browser that refuses plays on without it.
 *
 * On a first visit the new worker takes the page over at once, and that must not reload anything: there was no worker
 * before, so nothing is out of date. Later, a slow network can make a visit start from the old copy while the new one is
 * on its way. Then the worker answers that it is newer, and the page loads again, once, and only while `idle` says that
 * nobody is playing. Otherwise the next visit shows the new version.
 */
export function saveForOffline(build: string, idle: () => boolean): void {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
  const sw = navigator.serviceWorker, returning = sw.controller !== null;
  /**
   * Tells the worker which build this page is. It throws older copies away, or answers that it is the newer one. The active
   * worker is asked, not the page's controller: Safari's engine leaves a page with the old one when the new one took over
   * while the page was still on its way.
   */
  const tell = (): void => { sw.getRegistration('./').then((r) => r?.active?.postMessage(build)).catch(() => {}); };
  sw.addEventListener('controllerchange', tell);
  sw.addEventListener('message', (e: MessageEvent<{ newer?: string } | null>) => {
    const newer = e.data?.newer;
    if (!returning || !newer || !idle()) return;
    try { if (sessionStorage.getItem(TURNED) === newer) return; sessionStorage.setItem(TURNED, newer); } catch { return; }
    location.reload();
  });
  // 'none': neither the worker nor anything it imports is ever taken from the browser's own cache.
  const go = (): void => { tell(); sw.register('./sw.js', { scope: './', updateViaCache: 'none' }).then((r) => r.update()).then(tell).catch(() => {}); };
  if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true });
}
