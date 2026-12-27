import type { Line } from "./uci.ts";

/**
 * Four strengths. Stockfish's own limiter starts at 1320, so the two gentle levels look a few moves ahead, list several
 * candidate moves, and then pick one with human-like noise. The numbers are a guide, not a measured rating.
 * scripts/match.mjs plays two levels against each other: run it after a change here.
 */
export interface Level {
  id: string; name: string; rating: number; about: string;
  depth?: number; movetime: number; elo?: number;
  /** Candidate moves to choose from, how loosely to choose, and how often attention slips altogether. */
  sample?: { lines: number; spread: number; slip: number };
}
export const LEVELS: Level[] = [
  { id: "800", name: "Pawn pusher", rating: 800, about: "Misses simple threats", depth: 2, movetime: 300, sample: { lines: 10, spread: 140, slip: 0.16 } },
  { id: "1200", name: "Club regular", rating: 1200, about: "Punishes loose pieces", depth: 3, movetime: 400, sample: { lines: 8, spread: 90, slip: 0.06 } },
  { id: "1600", name: "Weekend shark", rating: 1600, about: "Finds most tactics", movetime: 500, elo: 1600 },
  { id: "2000", name: "The Candidate", rating: 2000, about: "Rarely lets you back in", movetime: 900, elo: 2000 },
];
export const levelById = (id: string) => LEVELS.find((l) => l.id === id) ?? LEVELS[0]!;

/** Chooses among the engine's candidates. `random` is passed in so a test can repeat it. */
export function pickMove(lines: readonly Line[], sample: NonNullable<Level["sample"]>, random: () => number = Math.random): string {
  const best = lines[0]!;
  if (best.mate === 1 && random() > sample.slip) return best.uci;
  if (random() < sample.slip) return lines[Math.floor(random() * lines.length)]!.uci;
  const weights = lines.map((l) => Math.exp((l.cp - best.cp) / sample.spread));
  let at = random() * weights.reduce((a, b) => a + b, 0);
  for (const [i, w] of weights.entries()) if ((at -= w) <= 0) return lines[i]!.uci;
  return best.uci;
}
