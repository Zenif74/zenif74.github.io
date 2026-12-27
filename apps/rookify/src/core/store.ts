/**
 * Everything Rookify remembers, kept in this browser only. The hub's other games share the same origin, so each key has a
 * prefix. Safari in private mode, or a full disk, can refuse a write: the app then plays on without saving.
 */
const PREFIX = "rookify:";

export function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw === null ? fallback : (JSON.parse(raw) as T);
  } catch { return fallback; }
}
export function save(key: string, value: unknown): boolean {
  try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); return true; } catch { return false; }
}
export function remove(key: string) { try { localStorage.removeItem(PREFIX + key); } catch { /* nothing to remove */ } }
export function keys(start: string): string[] {
  try {
    return Object.keys(localStorage).filter((k) => k.startsWith(PREFIX + start)).map((k) => k.slice(PREFIX.length));
  } catch { return []; }
}
export function eraseAll() { for (const k of keys("")) remove(k); }

export function randomId(length: number, alphabet = "abcdefghijkmnpqrstuvwxyz23456789"): string {
  // 256 is not a multiple of every alphabet's length, so bytes past the last full round are drawn again.
  const out: string[] = [], top = 256 - (256 % alphabet.length);
  while (out.length < length) for (const b of crypto.getRandomValues(new Uint8Array(length))) if (b < top && out.length < length) out.push(alphabet[b % alphabet.length]!);
  return out.join("");
}

export const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
/** Days since 1970 for a local calendar date, so the daily puzzle changes at midnight where the player is. */
export const dayNumber = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86_400_000);
