/** Mulberry32: small, fast, deterministic across engines. */
export class Rng {
  private s: number;
  constructor(seed: number) { this.s = seed >>> 0; }
  next(): number {
    this.s = (this.s + 0x6d2b79f5) >>> 0;
    let t = this.s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  range(a: number, b: number): number { return a + (b - a) * this.next(); }
  int(a: number, b: number): number { return Math.floor(this.range(a, b + 1)); }
}

export function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Local calendar date as YYYY-MM-DD. */
export function dateKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Every seed the game picks fits in four digits, so any set of waves can be said and typed as a code. */
export const SEEDS = 10000;
export const waveCode = (seed: number): string => String(seed).padStart(4, '0');

export function dailySeed(d: Date): number { return hashString(`bombora-daily-${dateKey(d)}`) % SEEDS; }

/** Accepts an integer or any text (hashed). Returns null when absent. */
export function parseSeed(raw: string | null): number | null {
  if (raw === null || raw === '') return null;
  return /^\d{1,9}$/.test(raw) ? Number(raw) : hashString(raw) % SEEDS;
}
