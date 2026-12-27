import type { PieceSymbol } from "chess.js";
import { PIECE_NAME } from "../core/rules.ts";
import type { Mistake } from "./review.ts";

export interface LoggedMistake extends Mistake { gameId: string; at: number }
export interface Insight { key: string; title: string; text: string; tip: string; games: number; sure: boolean }

/** How a kind of error reads on the home screen, and the puzzle theme that trains it. */
export function describe(key: string): { title: string; habit: string; tip: string; theme: string } {
  const [kind, piece, wing] = key.split(":");
  if (kind === "hung") {
    const name = PIECE_NAME[piece as PieceSymbol], where = wing ? ` on the ${wing}` : "";
    return { title: `Your ${name}${where} needs a bodyguard`, habit: `you leave your ${name} hanging${where}`, tip: `Before you let go of a move, ask who is guarding your ${name}.`, theme: "free" };
  }
  const all: Record<string, { title: string; habit: string; tip: string; theme: string }> = {
    "allowed-mate": { title: "Your king wants a check-up", habit: "you allow a short checkmate", tip: "Look at every check your opponent has before you move.", theme: "mate" },
    "king-danger": { title: "Your king gets lonely", habit: "you let an attack on your king build up", tip: "Keep one or two pieces near your king when the queens are on.", theme: "mate" },
    "walked-into-fork": { title: "Forks keep finding you", habit: "you walk into forks", tip: "Check where enemy knights and pawns can land with two targets.", theme: "fork" },
    "lined-up": { title: "Your pieces stand in a queue", habit: "you line your pieces up for a pin or a skewer", tip: "Watch for two of your pieces on the same open line.", theme: "line" },
    "missed-mate": { title: "Checkmates are slipping by", habit: "you miss a checkmate that is there", tip: "When you attack a king, try every check first.", theme: "mate" },
    "missed-free": { title: "Free pieces go uncollected", habit: "you miss a piece you could take", tip: "Start each turn by looking for anything unguarded.", theme: "free" },
    "missed-fork": { title: "You walk past forks", habit: "you miss a chance to fork", tip: "Look for one move that hits two things.", theme: "fork" },
    "missed-tactic": { title: "Tactics are hiding from you", habit: "you miss a winning tactic", tip: "Checks, captures, threats: look at them in that order.", theme: "any" },
    "missed-threat": { title: "Threats sneak up on you", habit: "you overlook what your opponent threatens", tip: "After each enemy move, ask what it wants to do next.", theme: "any" },
    "same-piece-twice": { title: "One piece does all the work", habit: "you move the same piece twice in the opening", tip: "Give every knight and bishop one move before any gets a second.", theme: "any" },
    "early-queen": { title: "Your queen leaves home early", habit: "you bring your queen out before your other pieces", tip: "Knights and bishops first, queen later.", theme: "any" },
    "late-castling": { title: "Your king stays in the middle", habit: "you put off castling", tip: "Aim to castle within your first ten moves.", theme: "any" },
    drift: { title: "Quiet positions drift away", habit: "you lose ground when nothing is happening", tip: "With no tactic on the board, improve your worst-placed piece.", theme: "any" },
  };
  return all[kind!] ?? all["missed-tactic"]!;
}

/** The error worth working on: the one that turns up in the most games, with recent games counting for more. */
export function findInsight(log: readonly LoggedMistake[], gameOrder: readonly string[]): Insight | null {
  const recency = new Map([...gameOrder].reverse().map((id, ago) => [id, 0.88 ** ago]));
  const groups = new Map<string, { games: Set<string>; weight: number }>();
  for (const m of log) {
    const weight = recency.get(m.gameId);
    if (!weight) continue;
    // "Knight on the queenside" also counts as "knight": the wing is only named once it is a pattern by itself.
    const parts = m.key.split(":"), names = parts.length === 3 ? [m.key, `${parts[0]}:${parts[1]}`] : [m.key];
    for (const key of names) {
      const g = groups.get(key) ?? { games: new Set<string>(), weight: 0 };
      if (!g.games.has(m.gameId)) g.weight += weight * (key === "drift" ? 0.4 : key === "missed-threat" || key === "missed-tactic" ? 0.7 : 1) * (0.75 + Math.min(m.loss, 50) / 100);
      g.games.add(m.gameId);
      groups.set(key, g);
    }
  }
  const ranked = [...groups].sort(([ka, a], [kb, b]) => b.weight - a.weight || kb.length - ka.length);
  const top = ranked[0];
  if (!top) return null;
  // Prefer the precise wording when nearly all of a piece's cases are on one wing.
  const precise = ranked.find(([k, g]) => k.startsWith(`${top[0]}:`) && g.games.size >= 2 && g.weight >= top[1].weight * 0.7);
  const [key, group] = precise ?? top, d = describe(key), games = group.games.size, sure = games >= 2;
  return {
    key, games, sure, title: d.title, tip: d.tip,
    text: sure ? `In ${games} of your last ${gameOrder.length} games, ${d.habit}.` : `A first clue: ${d.habit}. Play another game and I can tell whether it is a habit.`,
  };
}

export const matches = (key: string, focus: string) => key === focus || key.startsWith(`${focus}:`) || key.split(":")[0] === focus.split(":")[0];
