import { Chess, type Color, type Move, type PieceSymbol, type Square } from "chess.js";
import { other, PIECE_NAME, PIECE_VALUE, play } from "../core/rules.ts";

/**
 * What a move does, in terms a player knows: takes something for free, forks, pins, mates. Only the rules and piece
 * values are used here; whether a move is good is the engine's business.
 */
export type Motif =
  | { kind: "mate"; inMoves: number }
  | { kind: "free"; piece: PieceSymbol; square: Square; gain: number }
  | { kind: "fork"; by: PieceSymbol; targets: { piece: PieceSymbol; square: Square }[] }
  | { kind: "discovery"; piece: PieceSymbol; square: Square }
  | { kind: "pin" | "skewer"; front: PieceSymbol; back: PieceSymbol; square: Square }
  | { kind: "promotion" }
  | { kind: "material"; gain: number };

const LETTERS = "abcdefgh";
const at = (file: number, rank: number) => (LETTERS[file]! + (rank + 1)) as Square;
const pieces = (chess: Chess, color: Color) => chess.board().flat().filter((p) => p !== null && p.color === color) as { square: Square; type: PieceSymbol; color: Color }[];

/** What the side to move wins, at best, by capturing on a square and trading there until someone stops. */
export function exchange(chess: Chess, square: Square): number {
  let best = 0;
  const takes = chess.moves({ verbose: true }).filter((m) => m.to === square && m.captured);
  if (!takes.length) return 0;
  // The cheapest attacker first is always right, and keeps this small.
  const m = takes.reduce((a, b) => (PIECE_VALUE[b.piece] < PIECE_VALUE[a.piece] ? b : a));
  chess.move(m);
  best = Math.max(0, PIECE_VALUE[m.captured!] - exchange(chess, square));
  chess.undo();
  return best;
}

/** What the opponent of `color` could win at once on this square. */
export function loose(chess: Chess, square: Square, color: Color): number {
  if (chess.turn() !== color) return exchange(chess, square);
  if (chess.inCheck()) return 0;
  const copy = new Chess(chess.fen());
  return copy.setTurn(other(color)) ? exchange(copy, square) : 0;
}

export const balance = (chess: Chess, color: Color) =>
  chess.board().flat().reduce((n, p) => (p && p.type !== "k" ? n + (p.color === color ? 1 : -1) * PIECE_VALUE[p.type] : n), 0);

/** Material won along a line of moves, ending where the captures end. */
export function gainAlong(fen: string, pv: readonly string[], plies = 6): number {
  const chess = new Chess(fen), me = chess.turn(), before = balance(chess, me);
  let settled = before;
  for (const [i, m] of pv.slice(0, plies + 4).entries()) {
    const done = play(chess, m);
    if (!done) break;
    if (i >= plies && !done.captured) break;
    // Count only after the opponent has had the chance to take back.
    if (i % 2 === 1 || chess.isGameOver()) settled = balance(chess, me);
  }
  return settled - before;
}

function forkOf(after: Chess, move: Move): Motif | null {
  const me = move.color, foe = other(me);
  if (exchange(after, move.to) > 0) return null;
  const now = move.promotion ?? move.piece;
  const targets = pieces(after, foe).filter((p) =>
    p.type !== "p" && after.attackers(p.square, me).includes(move.to) && (PIECE_VALUE[p.type] > PIECE_VALUE[now] || loose(after, p.square, foe) > 0 || p.type === "k"));
  if (targets.length < 2) return null;
  targets.sort((a, b) => PIECE_VALUE[b.type] - PIECE_VALUE[a.type]);
  return { kind: "fork", by: now, targets: targets.slice(0, 2).map((t) => ({ piece: t.type, square: t.square })) };
}

function lineOf(after: Chess, move: Move): Motif | null {
  const now = move.promotion ?? move.piece;
  if (!"brq".includes(now) || exchange(after, move.to) > 0) return null;
  const file = LETTERS.indexOf(move.to[0]!), rank = Number(move.to[1]) - 1;
  const steps = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]].filter(([x, y]) => now === "q" || (now === "r") === (x === 0 || y === 0));
  for (const [dx, dy] of steps) {
    const seen: { type: PieceSymbol; color: Color; square: Square }[] = [];
    for (let f = file + dx!, r = rank + dy!; f >= 0 && f < 8 && r >= 0 && r < 8 && seen.length < 2; f += dx!, r += dy!) {
      const p = after.get(at(f, r));
      if (p) seen.push({ ...p, square: at(f, r) });
    }
    const [front, back] = seen;
    if (!front || !back || front.color === move.color || back.color === move.color || front.type === "p" || back.type === "p") continue;
    if (PIECE_VALUE[back.type] > PIECE_VALUE[front.type] && PIECE_VALUE[back.type] > PIECE_VALUE[now]) return { kind: "pin", front: front.type, back: back.type, square: front.square };
    if (PIECE_VALUE[front.type] > PIECE_VALUE[back.type] && PIECE_VALUE[front.type] > PIECE_VALUE[now]) return { kind: "skewer", front: front.type, back: back.type, square: front.square };
  }
  return null;
}

function discoveryOf(before: Chess, after: Chess, move: Move): Motif | null {
  const me = move.color, foe = other(me);
  for (const p of pieces(after, foe).sort((a, b) => PIECE_VALUE[b.type] - PIECE_VALUE[a.type])) {
    if (p.type === "p") continue;
    const old = before.attackers(p.square, me);
    const fresh = after.attackers(p.square, me).find((s) => s !== move.to && !old.includes(s) && "brq".includes(after.get(s)!.type));
    if (fresh && (p.type === "k" || PIECE_VALUE[p.type] > PIECE_VALUE[after.get(fresh)!.type] || loose(after, p.square, foe) > 0)) return { kind: "discovery", piece: p.type, square: p.square };
  }
  return null;
}

/** The main idea of a move, or null when it is a quiet one. `pv` starts with the move; `mate` is the engine's count, if any. */
export function motifOf(fen: string, pv: readonly string[], mate: number | null = null): Motif | null {
  const before = new Chess(fen), after = new Chess(fen), move = pv[0] ? play(after, pv[0]) : null;
  if (!move) return null;
  if (after.isCheckmate()) return { kind: "mate", inMoves: 1 };
  if (mate !== null && mate > 0) return { kind: "mate", inMoves: mate };
  const gain = gainAlong(fen, pv);
  if (move.captured) {
    const won = PIECE_VALUE[move.captured] - exchange(after, move.to);
    if (won > 0 && gain >= Math.min(won, 2)) return { kind: "free", piece: move.captured, square: move.isEnPassant() ? ((move.to[0]! + move.from[1]!) as Square) : move.to, gain: won };
  }
  if (gain < 1) return null;
  if (move.promotion) return { kind: "promotion" };
  return forkOf(after, move) ?? discoveryOf(before, after, move) ?? lineOf(after, move) ?? (gain >= 2 ? { kind: "material", gain } : null);
}

const a = (p: PieceSymbol) => `a ${PIECE_NAME[p]}`;
const the = (p: PieceSymbol) => `the ${PIECE_NAME[p]}`;

/** Finishes the sentence "Nf7 …" or "it …". */
export function doing(m: Motif): string {
  switch (m.kind) {
    case "mate": return m.inMoves === 1 ? "is checkmate" : `forces checkmate in ${m.inMoves}`;
    case "free": return m.gain >= PIECE_VALUE[m.piece] ? `wins ${a(m.piece)} on ${m.square} for nothing` : `wins ${the(m.piece)} on ${m.square} for less than it is worth`;
    case "fork": return `forks ${the(m.targets[0]!.piece)} on ${m.targets[0]!.square} and ${the(m.targets[1]!.piece)} on ${m.targets[1]!.square}`;
    case "discovery": return `uncovers an attack on ${the(m.piece)} on ${m.square}`;
    case "pin": return `pins ${the(m.front)} on ${m.square} to ${the(m.back)} behind it`;
    case "skewer": return `skewers ${the(m.front)} on ${m.square}, with ${the(m.back)} standing behind it`;
    case "promotion": return "turns a pawn into a new piece";
    case "material": return m.gain >= 5 ? "wins a lot of material by force" : m.gain >= 3 ? "wins a piece by force" : "wins material by force";
  }
}
