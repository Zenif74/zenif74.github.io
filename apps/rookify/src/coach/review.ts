import { Chess, type Color, type Move, type PieceSymbol } from "chess.js";
import { isUci, moveNumber, PIECE_NAME, PIECE_VALUE, play } from "../core/rules.ts";
import { winChance, type Line } from "../core/uci.ts";
import type { Found, Search } from "../core/engine.ts";
import { doing, exchange, loose, motifOf, type Motif } from "./motifs.ts";

export interface GameRecord {
  id: string; at: number; mode: "computer" | "friend"; me: Color; opponent: string;
  moves: string[]; result: { winner: Color | null; reason: string };
}

export type Grade = "brilliant" | "great" | "best" | "good" | "slip" | "mistake" | "blunder";

/** One of the player's own moves, judged. Chances are 0 to 100, from the player's side. */
export interface Judged {
  ply: number; fen: string; san: string; uci: string; piece: PieceSymbol;
  bestSan: string; best: string; pv: string[]; reply: string[];
  before: number; after: number; loss: number;
  /** How much worse the second-best move was. */
  margin: number;
  /** Moves nearly as good as the best one: a puzzle made from this position accepts them too. */
  accept: string[];
  grade: Grade; motif: Motif | null; punish: Motif | null;
}

/** A recurring kind of error. `key` is what gets counted across games. */
export interface Mistake { key: string; ply: number; fen: string; best: string; accept: string[]; san: string; loss: number }

export interface Highlight { kind: "best" | "blunder" | "missed"; ply: number | null; title: string; text: string; fen?: string; played?: string; better?: string }
export interface Review {
  gameId: string; accuracy: number; highlights: Highlight[]; grades: Record<number, Grade>; mistakes: Mistake[];
  /** White's chance after each ply, for the graph. */
  chances: number[];
}

export type Ask = (s: Search) => Promise<Found>;
const DEPTH = 12, TIME = 260;

const line = (l: Line | undefined, chess: Chess) => {
  if (l) return l;
  // A finished game: the engine has nothing to say, the rules do. Scores are for the side to move.
  return { uci: "", pv: [], cp: chess.isCheckmate() ? -10_000 : 0, mate: null, depth: 0 } satisfies Line;
};

export function gradeOf(j: { loss: number; isBest: boolean; margin: number; after: number; sacrifice: boolean; easy: boolean }): Grade {
  if (j.isBest || j.loss < 1) {
    if (j.isBest && j.sacrifice && j.after >= 50 && j.margin >= 8) return "brilliant";
    if (j.isBest && !j.easy && j.margin >= 15) return "great";
    return j.isBest ? "best" : "good";
  }
  return j.loss < 6 ? "good" : j.loss < 12 ? "slip" : j.loss < 22 ? "mistake" : "blunder";
}

/** Did this move leave something the opponent can take at a profit, on purpose? */
function isSacrifice(after: Chess, move: Move): boolean {
  const given = exchange(after, move.to) - (move.captured ? PIECE_VALUE[move.captured] : 0);
  return move.piece !== "p" && move.piece !== "k" && given >= 2;
}

export function judgeMove(fen: string, uci: string, ply: number, before: Found, afterFound: Found | null, takenOn: string | null = null): Judged {
  const chess = new Chess(fen), legal = chess.moves().length;
  const top = before.lines[0]!, bestSan = play(chess, top.uci)!.san;
  chess.undo();
  const move = play(chess, uci)!;
  const answer = line(afterFound?.lines[0], chess);
  const was = winChance(top.cp), isBest = uci === top.uci;
  // Two searches of the same line never agree to the point: a best move costs nothing, whatever they say.
  const now = isBest ? Math.max(was, winChance(-answer.cp)) : winChance(-answer.cp), loss = isBest ? 0 : Math.max(0, was - now);
  const second = before.lines[1], margin = second ? was - winChance(second.cp) : 0;
  const recapture = takenOn === move.to;
  const motif = motifOf(fen, top.pv, top.mate);
  return {
    ply, fen, san: move.san, uci, piece: move.piece, bestSan, best: top.uci, pv: top.pv, reply: answer.pv,
    before: was, after: now, loss, margin,
    accept: before.lines.filter((l) => was - winChance(l.cp) < 4 && (top.mate === null || l.mate !== null)).map((l) => l.uci),
    grade: gradeOf({ loss, isBest, margin, after: now, sacrifice: isSacrifice(chess, move), easy: legal < 3 || recapture || (motif?.kind === "free" && motif.gain >= 3) }),
    motif, punish: answer.pv.length ? motifOf(chess.fen(), answer.pv, answer.mate) : null,
  };
}

const wing = (square: string) => ("abcd".includes(square[0]!) ? "queenside" : "kingside");

/** Names the kinds of error in a set of judged moves, plus the opening habits that no single move shows. */
export function findMistakes(judged: readonly Judged[], record: Pick<GameRecord, "moves" | "me">): Mistake[] {
  const out: Mistake[] = [];
  const add = (key: string, j: Judged) => out.push({ key, ply: j.ply, fen: j.fen, best: j.best, accept: j.accept, san: j.san, loss: Math.round(j.loss) });
  for (const j of judged) {
    if (j.loss < 12) continue;
    const { punish, motif } = j;
    if (punish?.kind === "mate" && j.after < 10) add(punish.inMoves <= 3 ? "allowed-mate" : "king-danger", j);
    else if (punish?.kind === "free" && punish.piece !== "p") add(`hung:${punish.piece}:${wing(punish.square)}`, j);
    else if (punish?.kind === "fork") add("walked-into-fork", j);
    else if (punish?.kind === "pin" || punish?.kind === "skewer") add("lined-up", j);
    else if (motif?.kind === "mate") add("missed-mate", j);
    else if (motif?.kind === "free") add("missed-free", j);
    else if (motif?.kind === "fork") add("missed-fork", j);
    else if (motif) add("missed-tactic", j);
    else if (punish) add("missed-threat", j);
    else add("drift", j);
  }
  out.push(...openingHabits(judged, record));
  return out;
}

function openingHabits(judged: readonly Judged[], { moves, me }: Pick<GameRecord, "moves" | "me">): Mistake[] {
  const chess = new Chess(), moved = new Set<string>(), out: Mistake[] = [];
  let castled = false, repeats = 0, mine = 0;
  const minors = () => (me === "w" ? ["b1", "c1", "f1", "g1"] : ["b8", "c8", "f8", "g8"]).filter((s) => { const p = chess.get(s as "b1"); return p?.color === me && "nb".includes(p.type); }).length;
  for (const [ply, uci] of moves.entries()) {
    const isMine = chess.turn() === me;
    const attacked = isMine && loose(chess, uci.slice(0, 2) as "a1", me) > 0, checked = chess.inCheck(), home = minors();
    const m = play(chess, uci);
    if (!m) break;
    if (!isMine) continue;
    mine++;
    castled ||= m.isKingsideCastle() || m.isQueensideCastle();
    const j = judged.find((x) => x.ply === ply);
    const note = (key: string) => { if (j) out.push({ key, ply, fen: j.fen, best: j.best, accept: j.accept, san: j.san, loss: Math.round(j.loss) }); };
    // Only a habit that cost something: plenty of good openings move a knight twice.
    const cost = (j?.loss ?? 0) >= 2.5;
    if (mine <= 9 && cost && !m.captured && !attacked && !checked && home >= 2) {
      if (m.piece === "q" && mine <= 5 && home >= 3) note("early-queen");
      else if ("nbrq".includes(m.piece) && moved.has(m.from) && ++repeats === 1) note("same-piece-twice");
    }
    moved.delete(m.from); moved.add(m.to);
    if (mine === 13 && !castled && chess.moves().length && !chess.isGameOver() && chess.board().flat().filter((p) => p?.type === "q").length === 2) note("late-castling");
  }
  return out;
}

const cap = (s: string) => s[0]!.toUpperCase() + s.slice(1);
const on = (ply: number) => `on move ${moveNumber(ply)}`;

function praise(j: Judged): string {
  if (j.san.includes("#")) return `${j.san} ${on(j.ply)} was checkmate, and nothing beats that.`;
  if (j.motif) return `${j.san} ${on(j.ply)} ${past(doing(j.motif))}, and you saw it.`;
  if (j.margin >= 15) return `${j.san} ${on(j.ply)} was the only move that kept your position together.`;
  if (j.grade === "best" || j.grade === "great" || j.grade === "brilliant") return `${j.san} ${on(j.ply)} was exactly what the engine would have played.`;
  return `${j.san} ${on(j.ply)} was your steadiest move of the game.`;
}
const past = (s: string) => s.replace(/^is /, "was ").replace(/^wins/, "won").replace(/^forks/, "forked").replace(/^forces/, "forced").replace(/^uncovers/, "uncovered").replace(/^pins/, "pinned").replace(/^skewers/, "skewered").replace(/^turns/, "turned").replace("less than it is worth", "less than it was worth");

function regret(j: Judged): string {
  const p = j.punish, start = `${j.san} ${on(j.ply)}`;
  if (p?.kind === "mate") return p.inMoves === 1 ? `${start} allowed checkmate on the very next move; ${j.bestSan} kept your king safe.` : `${start} let your opponent force checkmate in ${p.inMoves}; ${j.bestSan} was the way out.`;
  if (p?.kind === "free") return `${start} left your ${PIECE_NAME[p.piece]} on ${p.square} to be taken; ${j.bestSan} was better.`;
  if (p?.kind === "fork") return `${start} walked into a fork of your ${PIECE_NAME[p.targets[0]!.piece]} and ${PIECE_NAME[p.targets[1]!.piece]}; ${j.bestSan} avoided it.`;
  if (p?.kind === "pin" || p?.kind === "skewer") return `${start} lined up your ${PIECE_NAME[p.front]} and ${PIECE_NAME[p.back]} for one attack; ${j.bestSan} avoided it.`;
  if (p) return `${start} gave your opponent a move that ${doing(p)}; ${j.bestSan} was better.`;
  if (j.motif) return `${start} passed up ${j.bestSan}, which ${doing(j.motif)}.`;
  return `${start} let much of your position slip away; ${j.bestSan} held on to it.`;
}

/** The three cards. When a game has no blunder or no missed tactic, the card says that and invents nothing. */
export function highlightsOf(judged: readonly Judged[]): Highlight[] {
  const out: Highlight[] = [], opening = 6;
  const rank: Record<Grade, number> = { brilliant: 60, great: 40, best: 10, good: 0, slip: -50, mistake: -90, blunder: -120 };
  const worth = (j: Judged) => rank[j.grade] + Math.min(j.margin, 40) + (j.motif && j.uci === j.best ? 12 : 0) + (j.san.includes("#") ? 80 : 0) - (j.ply < opening ? 25 : 0);
  const best = [...judged].filter((j) => j.loss < 6).sort((a, b) => worth(b) - worth(a))[0];
  out.push(best
    ? { kind: "best", ply: best.ply, title: "Best move", text: praise(best), fen: best.fen, played: best.uci }
    : { kind: "best", ply: null, title: "Best move", text: "No move stood out this time, so there is plenty to find in the next game." });

  const worst = [...judged].sort((a, b) => b.loss - a.loss)[0];
  const real = worst && worst.loss >= 6;
  out.push(real
    ? { kind: "blunder", ply: worst.ply, title: "Biggest blunder", text: regret(worst), fen: worst.fen, played: worst.uci, better: worst.best }
    : { kind: "blunder", ply: null, title: "Biggest blunder", text: "You did not blunder: none of your moves gave away more than a little." });

  const tactics = judged.filter((j) => j.uci !== j.best && j.motif && j.loss >= 5 && !j.accept.includes(j.uci)).sort((a, b) => b.loss - a.loss);
  // A different moment teaches more than the blunder told twice.
  const missed = tactics.find((j) => j !== worst) ?? tactics[0];
  out.push(missed
    ? { kind: "missed", ply: missed.ply, title: "Missed tactic", text: `${cap(on(missed.ply))} you had ${missed.bestSan}, which ${doing(missed.motif!)}.`, fen: missed.fen, played: missed.uci, better: missed.best }
    : { kind: "missed", ply: null, title: "Missed tactic", text: "You did not walk past any tactic that the engine could find." });
  return out;
}

/** The whole game, looked at with the engine. Every search runs in the worker; between them the page is free. */
export async function reviewGame(record: GameRecord, ask: Ask, progress?: (done: number, total: number) => void): Promise<Review> {
  const chess = new Chess(), fens = [chess.fen()], played: string[] = [], takes: (string | null)[] = [];
  for (const m of record.moves) {
    const done = isUci(m) ? play(chess, m) : null;
    if (!done) break;
    played.push(m); fens.push(chess.fen()); takes.push(done.captured ? done.to : null);
  }
  const found: (Found | null)[] = [];
  for (const [i, fen] of fens.entries()) {
    const over = i === played.length && new Chess(fen).isGameOver();
    const mine = (i % 2 === 0) === (record.me === "w") && i < played.length;
    found.push(over ? null : await ask({ fen, depth: DEPTH, movetime: TIME, lines: mine ? 3 : 1 }));
    progress?.(i + 1, fens.length);
  }
  const judged: Judged[] = [];
  for (const [ply, uci] of played.entries()) if ((ply % 2 === 0) === (record.me === "w") && found[ply]?.lines[0]) judged.push(judgeMove(fens[ply]!, uci, ply, found[ply]!, found[ply + 1]!, takes[ply - 1]));
  const chances = found.map((f, i) => {
    const c = new Chess(fens[i]!), v = winChance(line(f?.lines[0], c).cp);
    return Math.round(c.turn() === "w" ? v : 100 - v);
  });
  const each = judged.map((j) => Math.max(0, Math.min(100, 103.1668 * Math.exp(-0.04354 * j.loss) - 3.1669)));
  return {
    gameId: record.id, accuracy: each.length ? Math.round(each.reduce((a, b) => a + b, 0) / each.length) : 100,
    highlights: highlightsOf(judged), grades: Object.fromEntries(judged.map((j) => [j.ply, j.grade])), mistakes: findMistakes(judged, record), chances,
  };
}
