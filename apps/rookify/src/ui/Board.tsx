import { useEffect, useLayoutEffect, useMemo, useRef } from "preact/hooks";
import { lightsquare, type Board as LsBoard, type SquareMark } from "@kibitzo/lightsquare";
import { promotion, type Promotion } from "@kibitzo/lightsquare/promotion";
import { shapes, type Arrow, type Shapes } from "@kibitzo/lightsquare/shapes";
import { a11y } from "@kibitzo/lightsquare/a11y";
import "@kibitzo/lightsquare/lightsquare.css";
import "@kibitzo/lightsquare/pieces/cburnett.css";
import { Chess, type Color } from "chess.js";
import { kingInCheck, side, targetsOf } from "../core/rules.ts";

export interface BoardProps {
  fen: string;
  view: Color;
  /** Whose pieces may be moved now. */
  mover?: Color | null;
  last?: string | null;
  arrows?: Arrow[];
  marks?: SquareMark[];
  label?: string;
  /** Slide pieces to a new position. Off for a jump to another game. */
  slide?: boolean;
  onMove?: (uci: string) => void;
}

/**
 * Lightsquare with the rules of chess behind it. A move is one style change per piece: the browser slides it with a CSS
 * transition, and no script of ours runs meanwhile.
 */
export function Board({ fen, view, mover = null, last, arrows, marks, label = "Chess board", slide = true, onMove }: BoardProps) {
  const host = useRef<HTMLDivElement>(null), board = useRef<LsBoard | null>(null), draw = useRef<Shapes | null>(null), picker = useRef<Promotion | null>(null);
  const act = useRef(onMove);
  act.current = onMove;
  const options = useMemo(() => {
    const chess = new Chess(fen), can = mover !== null && chess.turn() === mover && !chess.isGameOver();
    return {
      position: fen, orientation: side(view), check: kingInCheck(chess), movable: can ? side(mover) : ("none" as const), targets: can ? targetsOf(chess) : null,
      lastMove: last ? ([last.slice(0, 2), last.slice(2, 4)] as [string, string]) : null, marks: marks ?? null,
    };
  }, [fen, view, mover, last, marks]);
  const now = useRef(options);
  now.current = options;

  useLayoutEffect(() => {
    const b = (board.current = lightsquare(host.current!, {
      ...now.current,
      async onMove({ from, to, piece }) {
        const from8 = piece[1] === "p" && (to[1] === "8" || to[1] === "1"), shown = now.current;
        const promo = from8 ? await picker.current!.ask(to, piece[0] === "w" ? "white" : "black") : "";
        if (promo === null || now.current.position !== shown.position) return b.set(now.current);
        act.current?.(from + to + promo);
        // The page answers with a new position. When it refuses the move, the piece goes back.
        queueMicrotask(() => requestAnimationFrame(() => { if (board.current === b && now.current.position === shown.position) b.set(now.current); }));
      },
    }));
    picker.current = b.use(promotion());
    draw.current = b.use(shapes({ draw: true }));
    b.use(a11y({ label }));
    return () => { b.destroy(); board.current = null; };
  }, []);
  useLayoutEffect(() => { picker.current?.cancel(); board.current?.set(options, { animate: slide }); }, [options]);
  useEffect(() => { draw.current?.clear(); draw.current?.set({ arrows: arrows ?? [] }); }, [arrows, fen]);
  return <div class="board"><div ref={host} /></div>;
}
