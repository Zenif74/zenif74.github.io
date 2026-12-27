import { Chess } from "chess.js";
import { useEffect, useMemo, useRef } from "preact/hooks";
import { play } from "../core/rules.ts";
import type { Grade } from "../coach/review.ts";

export const GRADE: Record<Grade, { sign: string; name: string }> = {
  brilliant: { sign: "!!", name: "brilliant" }, great: { sign: "!", name: "great find" }, best: { sign: "", name: "best move" }, good: { sign: "", name: "good" },
  slip: { sign: "?!", name: "slip" }, mistake: { sign: "?", name: "mistake" }, blunder: { sign: "??", name: "blunder" },
};

/** The moves as on a paper scoresheet. With `onPick`, each one is a button that shows its position. */
export function MoveList({ moves, at, grades, onPick }: { moves: readonly string[]; at?: number; grades?: Record<number, Grade>; onPick?: (ply: number) => void }) {
  const sans = useMemo(() => { const c = new Chess(); return moves.map((m) => play(c, m)?.san ?? "?"); }, [moves]);
  const box = useRef<HTMLOListElement>(null);
  const now = at ?? moves.length;
  useEffect(() => {
    const el = box.current, cell = el?.querySelector<HTMLElement>(".now");
    if (!el) return;
    // Scrolls the sheet only. scrollIntoView would move the whole page away from the board.
    if (!cell) el.scrollTop = 0;
    else if (cell.offsetTop < el.scrollTop || cell.offsetTop + cell.offsetHeight > el.scrollTop + el.clientHeight) el.scrollTop = cell.offsetTop - el.clientHeight / 2;
  }, [now, moves.length]);
  const cell = (ply: number) => {
    const san = sans[ply];
    if (san === undefined) return <span class="ply" />;
    const g = grades?.[ply], cls = `ply${ply === now - 1 ? " now" : ""}${g ? ` g-${g}` : ""}`, text = <>{san}{g && GRADE[g].sign && <b title={GRADE[g].name}>{GRADE[g].sign}</b>}</>;
    return onPick ? <button type="button" class={cls} onClick={() => onPick(ply + 1)} aria-current={ply === now - 1 ? "step" : undefined}>{text}</button> : <span class={cls}>{text}</span>;
  };
  return (
    <ol class="sheet" ref={box} aria-label="Moves" tabIndex={0}>
      {moves.length === 0 && <li class="none">Moves will be written here.</li>}
      {Array.from({ length: Math.ceil(moves.length / 2) }, (_, i) => <li key={i}><span class="no">{i + 1}</span>{cell(i * 2)}{cell(i * 2 + 1)}</li>)}
    </ol>
  );
}
