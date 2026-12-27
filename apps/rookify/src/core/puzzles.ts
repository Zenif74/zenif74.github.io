import { dayNumber, load, save, today } from "./store.ts";

export interface Puzzle { fen: string; /** The solver's moves and the replies, in turn. */ moves: string[]; theme: string; /** Other first moves that are as good. */ accept?: string[] }

let all: Promise<Puzzle[]> | null = null;
export const bundled = () => (all ??= import("../data/puzzles.json").then((m) => m.default as Puzzle[]).catch((e: unknown) => { all = null; throw e; }));

export const dailyOf = (list: readonly Puzzle[], day = dayNumber()) => list[((day % list.length) + list.length) % list.length]!;

/** Days in a row with a solved daily puzzle. Today only counts once it is solved, and does not break the run before. */
export function streakOf(solved: readonly string[], now = new Date()): number {
  const has = new Set(solved), d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!has.has(today(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (has.has(today(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
export const solvedDays = () => load<string[]>("daily", []);
export function markDaily() { const t = today(), days = solvedDays(); if (!days.includes(t)) save("daily", [...days, t].slice(-400)); }

/** Bundled puzzles for a weakness, the ones not solved yet first. */
export function byTheme(list: readonly Puzzle[], theme: string, limit: number): Puzzle[] {
  const done = new Set(load<string[]>("solved", []));
  const fits = theme === "any" ? list : list.filter((p) => p.theme === theme);
  return [...fits].sort((a, b) => Number(done.has(a.fen)) - Number(done.has(b.fen))).slice(0, limit);
}
export function markSolved(fen: string) { save("solved", [...new Set([...load<string[]>("solved", []), fen])].slice(-400)); }
