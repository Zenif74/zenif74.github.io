/** Reading what the engine says. No worker in here, so Node can test it. */
export interface Line { uci: string; pv: string[]; cp: number; mate: number | null; depth: number }

export const MATE = 10_000;
/** A mate counts as a very large score, larger the sooner it comes. */
export const scoreOf = (kind: string, n: number) => (kind === "cp" ? Math.max(-MATE / 2, Math.min(MATE / 2, n)) : n > 0 ? MATE - n : -MATE - n);

export function parseInfo(text: string): { rank: number; line: Line } | null {
  if (!text.startsWith("info ") || / (upper|lower)bound/.test(text)) return null;
  const m = / depth (\d+).*? score (cp|mate) (-?\d+).* pv (.+)$/.exec(text);
  if (!m) return null;
  const pv = m[4]!.trim().split(/\s+/), n = Number(m[3]);
  return {
    rank: Number(/ multipv (\d+)/.exec(text)?.[1] ?? 1),
    line: { uci: pv[0]!, pv, cp: scoreOf(m[2]!, n), mate: m[2] === "mate" ? n : null, depth: Number(m[1]) },
  };
}

/** Chance to win for the side to move, 0 to 100, from centipawns: the curve Lichess fitted to real games. */
export const winChance = (cp: number) => 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * Math.max(-1500, Math.min(1500, cp)))) - 1);
