import { keys, load, remove, save } from "../core/store.ts";
import type { GameRecord, Review } from "./review.ts";
import { findInsight, matches, type Insight, type LoggedMistake } from "./patterns.ts";

/** Finished games, their reviews and the mistakes found in them. Old entries make room for new ones. */
const GAMES = 40, MISTAKES = 160;

export const games = () => load<GameRecord[]>("games", []);
export const gameById = (id: string) => games().find((g) => g.id === id) ?? null;
export const reviewOf = (id: string) => load<Review | null>(`review:${id}`, null);
export const mistakeLog = () => load<LoggedMistake[]>("mistakes", []);
export const insight = () => load<Insight | null>("insight", null);

export function addGame(g: GameRecord) {
  // Two moves each is not a game to learn from.
  if (g.moves.length < 4 || gameById(g.id)) return;
  const all = [...games(), g].slice(-GAMES), kept = new Set(all.map((x) => x.id));
  save("games", all);
  for (const k of keys("review:")) if (!kept.has(k.slice(7))) remove(k);
}

export function addReview(r: Review) {
  const known = games(), g = known.find((x) => x.id === r.gameId);
  save(`review:${r.gameId}`, r);
  if (!g) return;
  const log = [...mistakeLog().filter((m) => m.gameId !== r.gameId), ...r.mistakes.map((m) => ({ ...m, gameId: r.gameId, at: g.at }))].sort((a, b) => a.at - b.at).slice(-MISTAKES);
  save("mistakes", log);
  save("insight", findInsight(log, known.filter((x) => reviewOf(x.id)).map((x) => x.id)));
}

/** Positions from the player's own games to try again: the focus weakness first, then the costliest of the rest. */
export function practicePositions(focus: string | null, limit = 10): LoggedMistake[] {
  const done = new Set(load<string[]>("practised", []));
  const seen = new Set<string>();
  const order = (m: LoggedMistake) => (done.has(m.fen) ? -1000 : 0) + (focus && matches(m.key, focus) ? 200 : 0) + m.loss;
  // Opening habits and slow drifts have no single right answer, so they make poor puzzles.
  return mistakeLog().filter((m) => m.loss >= 12 && m.key !== "drift" && !seen.has(m.fen) && seen.add(m.fen)).sort((a, b) => order(b) - order(a)).slice(0, limit);
}
export function markPractised(fen: string) { save("practised", [...new Set([...load<string[]>("practised", []), fen])].slice(-200)); }
