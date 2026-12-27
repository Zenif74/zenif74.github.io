import type { Color } from "chess.js";
import { boardResult, isUci, other, play, replay, type Result } from "../core/rules.ts";

/**
 * The rules of a room, without any network. The host's copy of the state is the only true one. Guests ask, the host checks
 * the request against chess.js and answers with the whole state, which is small enough to send every time.
 */
export interface RoomState {
  code: string; id: string; game: number; host: Color; moves: string[];
  result: Result | null; draw: Color | null; rematch: Color | null;
}
export type Action =
  | { t: "move"; game: number; ply: number; uci: string }
  | { t: "resign" | "draw" | "draw-no" | "rematch"; game: number };

/**
 * Any message can arrive twice, late or never. So each request has a number that the host repeats in `ack`, each state has
 * a rising `seq`, and a ping says which state its sender has. Whoever notices a gap asks again.
 */
export type ToHost = { t: "hello"; seat: string } | { t: "do"; n: number; action: Action } | { t: "ping"; seq: number };
export type ToGuest = { t: "state"; seq: number; ack: number; state: RoomState } | { t: "full" } | { t: "ping"; seq: number };

export const newRoom = (code: string, host: Color): RoomState => ({ code, id: `${code}-1`, game: 1, host, moves: [], result: null, draw: null, rematch: null });

/** Returns the next state, or null when the request is not allowed. It never changes the state it is given. */
export function apply(state: RoomState, by: Color, action: Action): RoomState | null {
  if (action.game !== state.game) return null;
  if (action.t === "rematch") {
    if (!state.result) return null;
    if (state.rematch !== other(by)) return { ...state, rematch: by };
    const game = state.game + 1;
    return { ...newRoom(state.code, other(state.host)), game, id: `${state.code}-${game}` };
  }
  if (state.result) return null;
  switch (action.t) {
    case "move": {
      if (action.ply !== state.moves.length) return null;
      const chess = replay(state.moves);
      if (!chess || chess.turn() !== by || !play(chess, action.uci)) return null;
      // Moving on is an answer to a draw offer from the other side. One's own offer stays open.
      return { ...state, moves: [...state.moves, action.uci], result: boardResult(chess), draw: state.draw === by ? by : null };
    }
    case "resign": return { ...state, result: { winner: other(by), reason: "resign" }, draw: null };
    case "draw":
      if (state.draw === other(by)) return { ...state, result: { winner: null, reason: "agreement" }, draw: null };
      return state.draw === by ? null : { ...state, draw: by };
    case "draw-no": return state.draw === other(by) ? { ...state, draw: null } : null;
  }
}

// What arrives over the wire was written by someone else's browser: nothing is used before it has been looked at.
type Bag = Record<string, unknown>;
const bag = (x: unknown): Bag | null => (typeof x === "object" && x !== null && !Array.isArray(x) ? (x as Bag) : null);
const isColor = (x: unknown): x is Color => x === "w" || x === "b";
const isCount = (x: unknown): x is number => Number.isInteger(x) && (x as number) >= 0 && (x as number) < 10_000;
const REASONS = ["checkmate", "stalemate", "repetition", "fifty", "material", "resign", "agreement"];

const isNumber = (x: unknown): x is number => Number.isSafeInteger(x) && (x as number) >= 0;

export function readAction(x: unknown): Action | null {
  const o = bag(x);
  if (!o || !isCount(o.game)) return null;
  if (o.t === "move") return isCount(o.ply) && isUci(o.uci) ? { t: "move", game: o.game, ply: o.ply, uci: o.uci } : null;
  return o.t === "resign" || o.t === "draw" || o.t === "draw-no" || o.t === "rematch" ? { t: o.t, game: o.game } : null;
}
export function readToHost(x: unknown): ToHost | null {
  const o = bag(x);
  if (o?.t === "ping") return isNumber(o.seq) ? { t: "ping", seq: o.seq } : null;
  if (o?.t === "hello") return typeof o.seat === "string" && /^[a-z0-9]{16}$/.test(o.seat) ? { t: "hello", seat: o.seat } : null;
  const action = o?.t === "do" && isNumber(o.n) ? readAction(o.action) : null;
  return action && { t: "do", n: o!.n as number, action };
}
export function readState(x: unknown): RoomState | null {
  const o = bag(x);
  if (!o || typeof o.code !== "string" || !isCode(o.code) || !isCount(o.game) || !isColor(o.host) || !Array.isArray(o.moves) || o.moves.length > 2000 || !o.moves.every(isUci)) return null;
  const r = bag(o.result), result = r && (r.winner === null || isColor(r.winner)) && REASONS.includes(r.reason as string) ? (r as unknown as Result) : null;
  if (o.result !== null && !result) return null;
  // The guest's own chess.js has the last word on whether the moves could have been played.
  if (!replay(o.moves as string[])) return null;
  return { code: o.code, id: `${o.code}-${o.game}`, game: o.game, host: o.host, moves: o.moves as string[], result, draw: isColor(o.draw) ? o.draw : null, rematch: isColor(o.rematch) ? o.rematch : null };
}
export function readToGuest(x: unknown): ToGuest | null {
  const o = bag(x);
  if (o?.t === "full") return { t: "full" };
  if (o?.t === "ping") return isNumber(o.seq) ? { t: "ping", seq: o.seq } : null;
  const state = o?.t === "state" && isNumber(o.seq) && isNumber(o.ack) ? readState(o.state) : null;
  return state && { t: "state", seq: o!.seq as number, ack: o!.ack as number, state };
}

/** No 0, O, 1, I or L: a code is often read aloud. */
export const CODE_LETTERS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
export const isCode = (s: string) => /^[A-HJKMNP-Z2-9]{6}$/.test(s);
/** Finds the code in what someone typed or pasted: the code itself, with spaces or dashes, or the whole link. */
export function findCode(text: string): string | null {
  const code = (/\/friend\/([^/?#\s]+)/.exec(text)?.[1] ?? text).replace(/[\s-]/g, "").toUpperCase();
  return isCode(code) ? code : null;
}

/** On a relay everyone in the room hears everything, so a message there says who it is from or for. */
export type Envelope = { r: "g"; sid: string; seat: string; m: unknown } | { r: "h"; to: string; m: unknown };
export function readEnvelope(x: unknown): Envelope | null {
  const o = bag(x), id = (s: unknown): s is string => typeof s === "string" && /^[a-z0-9]{16}$/.test(s);
  if (o?.r === "g") return id(o.sid) && id(o.seat) ? { r: "g", sid: o.sid, seat: o.seat, m: o.m } : null;
  return o?.r === "h" && id(o.to) ? { r: "h", to: o.to, m: o.m } : null;
}
