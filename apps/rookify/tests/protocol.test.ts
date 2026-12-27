import { describe, expect, it } from "vitest";
import { apply, findCode, isCode, newRoom, readState, readToGuest, readToHost, type Action, type RoomState } from "../src/net/protocol.ts";

const mv = (s: RoomState, uci: string): Action => ({ t: "move", game: s.game, ply: s.moves.length, uci });
const run = (s: RoomState, moves: string[]) => moves.reduce((st, m, i) => apply(st, i % 2 ? "b" : "w", mv(st, m))!, s);

describe("the host's rules", () => {
  const s = newRoom("ABC234", "w");
  it("refuses illegal moves, moves out of turn, stale and repeated ones", () => {
    expect(apply(s, "w", mv(s, "e2e5"))).toBeNull();
    expect(apply(s, "b", mv(s, "e7e5"))).toBeNull();
    const one = apply(s, "w", mv(s, "e2e4"))!;
    expect(one.moves).toEqual(["e2e4"]); expect(s.moves).toEqual([]);
    expect(apply(one, "w", mv(s, "e2e4"))).toBeNull();
    expect(apply(one, "b", { t: "move", game: 9, ply: 1, uci: "e7e5" })).toBeNull();
  });
  it("ends the game on checkmate and takes nothing more", () => {
    const end = run(s, ["f2f3", "e7e5", "g2g4", "d8h4"]);
    expect(end.result).toEqual({ winner: "b", reason: "checkmate" });
    expect(apply(end, "w", mv(end, "a2a3"))).toBeNull(); expect(apply(end, "w", { t: "resign", game: 1 })).toBeNull();
  });
  it("needs both players for a draw and for a rematch", () => {
    const offer = apply(s, "w", { t: "draw", game: 1 })!;
    expect(apply(offer, "w", { t: "draw", game: 1 })).toBeNull();
    expect(apply(offer, "b", { t: "draw-no", game: 1 })!.draw).toBeNull();
    const drawn = apply(offer, "b", { t: "draw", game: 1 })!;
    expect(drawn.result).toEqual({ winner: null, reason: "agreement" });
    const asked = apply(drawn, "w", { t: "rematch", game: 1 })!;
    expect(asked.game).toBe(1); expect(apply(asked, "w", { t: "rematch", game: 1 })!.game).toBe(1);
    expect(apply(asked, "b", { t: "rematch", game: 1 })).toMatchObject({ game: 2, id: "ABC234-2", host: "b", moves: [], result: null });
  });
  it("drops a draw offer when the other side plays on", () => {
    const one = apply(apply(s, "w", { t: "draw", game: 1 })!, "w", mv(s, "e2e4"))!;
    expect(one.draw).toBe("w"); expect(apply(one, "b", mv(one, "e7e5"))!.draw).toBeNull();
  });
});

describe("messages from the other browser", () => {
  it("are thrown away unless they have the right shape", () => {
    for (const x of [null, 1, "hello", [], {}, { t: "hello", seat: "x" }, { t: "do", n: 1, action: { t: "move", game: 1, ply: 0, uci: "e2e4; drop" } }, { t: "do", n: 1, action: { t: "resign", game: -1 } }, { t: "do", action: { t: "resign", game: 1 } }, { t: "ping" }]) expect(readToHost(x)).toBeNull();
    expect(readToHost({ t: "do", n: 4, action: { t: "move", game: 1, ply: 0, uci: "e2e4", extra: 1 } })).toEqual({ t: "do", n: 4, action: { t: "move", game: 1, ply: 0, uci: "e2e4" } });
    expect(readToGuest({ t: "state", seq: 1, ack: 0, state: { ...newRoom("ABC234", "w"), moves: ["e2e5"] } })).toBeNull();
    const good = run(newRoom("ABC234", "b"), ["e2e4", "c7c5"]);
    expect(readState(JSON.parse(JSON.stringify(good)))).toEqual(good);
  });
});

it("finds a room code in whatever was pasted", () => {
  for (const t of ["ABC234", "abc 234", " abc-234 ", "https://zenif74.github.io/rookify/#/friend/ABC234", "Play me: https://x.y/#/friend/abc234 now"]) expect(findCode(t)).toBe("ABC234");
  for (const t of ["", "ABC23", "ABC2345", "ABC10O", "https://example.com/"]) expect(findCode(t)).toBeNull();
  expect(isCode("ABCDEF")).toBe(true);
});
