import { Chess, type Color, type Move, type PieceSymbol, type Square } from "chess.js";

export type { Color, PieceSymbol, Square };
export type Side = "white" | "black";

export const START_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
export const side = (c: Color): Side => (c === "w" ? "white" : "black");
export const other = (c: Color): Color => (c === "w" ? "b" : "w");

const UCI = /^[a-h][1-8][a-h][1-8][qrbn]?$/;
export const isUci = (s: unknown): s is string => typeof s === "string" && UCI.test(s);
export const uciOf = (m: { from: string; to: string; promotion?: string }) => m.from + m.to + (m.promotion ?? "");

/** Plays a move given as "e2e4" or "e7e8q". Returns null, and changes nothing, when the rules forbid it. */
export function play(chess: Chess, uci: string): Move | null {
  if (!isUci(uci)) return null;
  const from = uci.slice(0, 2) as Square, to = uci.slice(2, 4) as Square, promotion = uci[4];
  const legal = chess.moves({ verbose: true, square: from }).some((m) => m.to === to && m.promotion === promotion);
  return legal ? chess.move({ from, to, promotion }) : null;
}

/** The game after a list of moves, or null when one of them is illegal. */
export function replay(moves: readonly string[], fen?: string): Chess | null {
  const chess = new Chess(fen);
  for (const m of moves) if (!play(chess, m)) return null;
  return chess;
}

export function targetsOf(chess: Chess): Map<string, string[]> {
  const out = new Map<string, string[]>();
  for (const { from, to } of chess.moves({ verbose: true })) {
    const list = out.get(from);
    if (!list) out.set(from, [to]);
    else if (!list.includes(to)) list.push(to);
  }
  return out;
}

export function kingInCheck(chess: Chess): Square | null {
  return chess.inCheck() ? (chess.findPiece({ type: "k", color: chess.turn() })[0] ?? null) : null;
}

export type EndReason = "checkmate" | "stalemate" | "repetition" | "fifty" | "material" | "resign" | "agreement";
export interface Result { winner: Color | null; reason: EndReason }

/** How the board itself ended the game, or null while it goes on. */
export function boardResult(chess: Chess): Result | null {
  if (chess.isCheckmate()) return { winner: other(chess.turn()), reason: "checkmate" };
  if (chess.isStalemate()) return { winner: null, reason: "stalemate" };
  if (chess.isInsufficientMaterial()) return { winner: null, reason: "material" };
  if (chess.isThreefoldRepetition()) return { winner: null, reason: "repetition" };
  if (chess.isDrawByFiftyMoves()) return { winner: null, reason: "fifty" };
  return null;
}

const REASON: Record<EndReason, string> = {
  checkmate: "by checkmate", resign: "by resignation", stalemate: "by stalemate", repetition: "by threefold repetition",
  fifty: "by the fifty-move rule", material: "because neither side can checkmate", agreement: "by agreement",
};
export function resultText(r: Result, me?: Color): string {
  if (!r.winner) return `Draw ${REASON[r.reason]}`;
  const who = me ? (r.winner === me ? "You win" : "You lose") : r.winner === "w" ? "White wins" : "Black wins";
  return `${who} ${REASON[r.reason]}`;
}

export const PIECE_NAME: Record<PieceSymbol, string> = { p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen", k: "king" };
export const PIECE_VALUE: Record<PieceSymbol, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };
export const moveNumber = (ply: number) => Math.floor(ply / 2) + 1;
