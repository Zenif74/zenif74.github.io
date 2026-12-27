import { Chess } from "chess.js";
import { expect, it } from "vitest";
import list from "../src/data/puzzles.json";
import { play } from "../src/core/rules.ts";

it("every bundled puzzle can be played to its end", () => {
  expect(new Set(list.map((p) => p.fen)).size).toBe(list.length);
  for (const p of list) {
    const c = new Chess(p.fen);
    expect(p.moves.length % 2, p.fen).toBe(1);
    for (const m of p.moves) expect(play(c, m), `${p.fen} ${m}`).not.toBeNull();
    if (p.theme === "mate") expect(c.isCheckmate(), p.fen).toBe(true);
  }
});
it("has enough of each kind to practise", () => {
  for (const t of ["mate", "fork", "free", "line", "any"]) expect(list.filter((p) => p.theme === t).length, t).toBeGreaterThanOrEqual(3);
});
