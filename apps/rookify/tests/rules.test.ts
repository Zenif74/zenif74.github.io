import { Chess } from "chess.js";
import { describe, expect, it } from "vitest";
import { boardResult, play, replay, resultText, targetsOf } from "../src/core/rules.ts";
import { parseInfo, winChance } from "../src/core/uci.ts";
import { LEVELS, pickMove } from "../src/core/levels.ts";
import { dailyOf, streakOf } from "../src/core/puzzles.ts";

describe("rules", () => {
  it("plays legal moves only, and changes nothing otherwise", () => {
    const c = new Chess();
    expect(play(c, "e2e5")).toBeNull(); expect(play(c, "nonsense")).toBeNull(); expect(c.history()).toEqual([]);
    expect(play(c, "e2e4")?.san).toBe("e4");
  });
  it("wants a piece for a promotion, and only there", () => {
    const fen = "8/P6k/8/8/8/8/8/K7 w - - 0 1";
    expect(play(new Chess(fen), "a7a8")).toBeNull();
    expect(play(new Chess(fen), "a7a8n")?.san).toBe("a8=N");
    expect(play(new Chess(), "e2e4q")).toBeNull();
    expect(targetsOf(new Chess(fen)).get("a7")).toEqual(["a8"]);
  });
  it("sees every way a game ends by itself", () => {
    expect(boardResult(replay(["f2f3", "e7e5", "g2g4", "d8h4"])!)).toEqual({ winner: "b", reason: "checkmate" });
    expect(boardResult(new Chess("7k/5Q2/6K1/8/8/8/8/8 b - - 0 1"))?.reason).toBe("stalemate");
    expect(boardResult(new Chess("7k/8/6K1/8/8/8/8/8 b - - 0 1"))?.reason).toBe("material");
    const back = ["g1f3", "g8f6", "f3g1", "f6g8"];
    expect(boardResult(replay([...back, ...back])!)?.reason).toBe("repetition");
    expect(boardResult(new Chess())).toBeNull();
    expect(resultText({ winner: "b", reason: "resign" }, "w")).toBe("You lose by resignation");
  });
});

describe("engine text", () => {
  it("reads scores, mates and lines", () => {
    expect(parseInfo("info depth 9 seldepth 13 multipv 2 score cp -36 nodes 1 nps 1 hashfull 8 time 55 pv c7c5 g1f3")).toEqual({ rank: 2, line: { uci: "c7c5", pv: ["c7c5", "g1f3"], cp: -36, mate: null, depth: 9 } });
    const mate = (n: number) => parseInfo(`info depth 9 multipv 1 score mate ${n} pv a1a2`)!.line.cp;
    expect(mate(1)).toBeGreaterThan(mate(3)); expect(mate(-1)).toBeLessThan(mate(-3));
    expect(parseInfo("info depth 9 score cp 20 lowerbound pv a1a2")).toBeNull();
  });
  it("turns scores into chances", () => { expect(winChance(0)).toBe(50); expect(winChance(9999)).toBeGreaterThan(99); expect(winChance(-300)).toBeCloseTo(100 - winChance(300)); });
  it("lets gentle levels choose worse moves more often", () => {
    const lines = [0, -80, -200].map((cp, i) => ({ uci: `m${i}`, pv: [], cp, mate: null, depth: 1 }));
    let seed = 7; const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const best = (i: number) => Array.from({ length: 2000 }, () => pickMove(lines, LEVELS[i]!.sample!, random)).filter((m) => m === "m0").length / 2000;
    const weak = best(0), firm = best(1);
    expect(weak).toBeGreaterThan(0.35); expect(firm).toBeGreaterThan(weak + 0.05); expect(firm).toBeLessThan(0.95);
  });
});

describe("daily puzzle", () => {
  it("counts days in a row, and today does not break the run", () => {
    const now = new Date(2026, 2, 1);
    expect(streakOf(["2026-02-27", "2026-02-28"], now)).toBe(2);
    expect(streakOf(["2026-02-28", "2026-03-01"], now)).toBe(2);
    expect(streakOf(["2026-02-27"], now)).toBe(0);
  });
  it("always has one", () => { const l = ["a", "b", "c"].map((fen) => ({ fen, moves: [], theme: "any" })); expect(dailyOf(l, 4).fen).toBe("b"); });
});
