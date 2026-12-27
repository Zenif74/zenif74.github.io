import { Chess } from "chess.js";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { exchange, motifOf } from "../src/coach/motifs.ts";
import { reviewGame, type GameRecord } from "../src/coach/review.ts";
import { findInsight, type LoggedMistake } from "../src/coach/patterns.ts";
// @ts-expect-error a plain script without types
import { startEngine } from "../scripts/uci-node.mjs";

describe("motifs", () => {
  it("counts a trade to its end", () => {
    expect(exchange(new Chess("4k3/8/8/3n4/8/8/8/3RK3 w - - 0 1"), "d5")).toBe(3);
    expect(exchange(new Chess("4k3/8/4p3/3n4/8/8/8/3RK3 w - - 0 1"), "d5")).toBe(0);
  });
  it.each([
    ["a mate", "6k1/5ppp/8/8/8/8/8/R3K3 w - - 0 1", ["a1a8"], "mate"],
    ["a free piece", "4k3/8/8/3n4/8/8/8/3RK3 w - - 0 1", ["d1d5", "e8e7"], "free"],
    ["a knight fork", "r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1", ["d5c7", "e8d7", "c7a8", "d7c8"], "fork"],
    ["a skewer", "7r/8/8/3k4/8/8/6P1/1B4K1 w - - 0 1", ["b1e4", "d5e4", "g1f1"], null],
    ["a quiet move", "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", ["e2e4", "e7e5"], null],
  ])("knows %s", (_n, fen, pv, kind) => { expect(motifOf(fen, pv)?.kind ?? null).toBe(kind); });
});

describe("insight", () => {
  const m = (gameId: string, key: string): LoggedMistake => ({ gameId, key, at: 0, ply: 20, fen: "", best: "", accept: [], san: "", loss: 30 });
  it("names the wing only when the wing is the pattern", () => {
    expect(findInsight([m("1", "hung:n:queenside"), m("2", "hung:n:queenside"), m("3", "walked-into-fork")], ["1", "2", "3"])).toMatchObject({ key: "hung:n:queenside", games: 2, sure: true });
    expect(findInsight([m("1", "hung:n:queenside"), m("2", "hung:n:kingside")], ["1", "2"])!.key).toBe("hung:n");
  });
  it("does not call one bad game a habit", () => {
    const one = findInsight([m("1", "missed-fork"), m("1", "missed-fork")], ["1"])!;
    expect(one.sure).toBe(false); expect(one.text).toContain("first clue");
    expect(findInsight([], ["1"])).toBeNull();
  });
});

describe("a review with the real engine", () => {
  let engine: { search: Parameters<typeof reviewGame>[1]; quit(): void };
  beforeAll(async () => { engine = await startEngine(); });
  afterAll(() => engine.quit());
  const game = (sans: string[], me: "w" | "b"): GameRecord => {
    const c = new Chess(); for (const s of sans) c.move(s);
    return { id: "t", at: 0, mode: "computer", me, opponent: "x", moves: c.history({ verbose: true }).map((m) => m.lan), result: { winner: null, reason: "resign" } };
  };
  it("finds the move that allowed the scholar's mate", async () => {
    const r = await reviewGame(game(["e4", "e5", "Bc4", "Nc6", "Qh5", "Nf6", "Qxf7#"], "b"), engine.search);
    expect(r.highlights.map((h) => h.kind)).toEqual(["best", "blunder", "missed"]);
    expect(r.highlights[1]).toMatchObject({ ply: 5, played: "g8f6" }); expect(r.highlights[1]!.text).toContain("checkmate on the very next move");
    expect(r.grades[5]).toBe("blunder"); expect(r.mistakes.map((m) => m.key)).toContain("allowed-mate"); expect(r.chances).toHaveLength(8);
  });
  it("sees the mate from the winner's side", async () => {
    const r = await reviewGame(game(["e4", "e5", "Bc4", "Nc6", "Qh5", "Nf6", "Qxf7#"], "w"), engine.search);
    expect(r.highlights[0]).toMatchObject({ ply: 6 }); expect(r.highlights[1]!.ply).toBeNull(); expect(r.accuracy).toBeGreaterThan(80);
  });
  it("sees a hanging queen", async () => {
    const r = await reviewGame(game(["e4", "d5", "exd5", "Qxd5", "Nc3", "Qe5+", "Be2", "Qg5", "Nf3", "Qxg2", "Rg1", "Qxf3", "Bxf3", "Nf6"], "b"), engine.search);
    expect(r.highlights[1]!.text).toMatch(/queen/); expect(r.mistakes.some((m) => m.key.startsWith("hung:q"))).toBe(true);
    for (const h of r.highlights) expect(h.text).toMatch(/^[A-Z].*\.$/);
  });
});
