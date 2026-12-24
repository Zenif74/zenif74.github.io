/** This build is saved, so the next visit works without a network. */
export async function hasOfflineCopy(build: string): Promise<boolean> {
  try { return 'caches' in window && navigator.serviceWorker?.controller != null && await caches.has(`bombora-${build}`); } catch { return false; }
}

/**
 * Saves the game for the next visit without a network. Waits until the page has loaded, so it never competes with the
 * first frame, and asks for a new version on every visit, because a browser may put that off. Only a built page on https
 * or localhost does this, and a browser that refuses plays on without it.
 */
export function saveForOffline(): void {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
  const go = (): void => { navigator.serviceWorker.register('./sw.js', { scope: './' }).then((r) => r.update()).catch(() => {}); };
  if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true });
}
