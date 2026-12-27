import { Chess } from "chess.js";
import { useEffect, useMemo, useState } from "preact/hooks";
import { Board } from "./Board.tsx";
import { RookySays } from "./Rooky.tsx";
import type { Puzzle } from "../core/puzzles.ts";
import { play } from "../core/rules.ts";
import { pick, PUZZLE_ON, PUZZLE_RIGHT, PUZZLE_WRONG, type Say } from "../coach/voice.ts";
import type { ComponentChildren } from "preact";

const goal = (p: Puzzle, white: boolean) => {
  const who = white ? "White" : "Black", n = (p.moves.length + 1) / 2;
  return p.theme === "mate" ? `${who} to move. Checkmate in ${n}.` : `${who} to move. Find the ${n > 1 ? "winning moves" : "best move"}.`;
};

/** One board, one objective, and an answer after every move. `children` is what to offer once it is solved. */
export function PuzzleBoard({ puzzle, solved, intro, children }: { puzzle: Puzzle; solved?: (clean: boolean) => void; intro?: string | undefined; children?: ComponentChildren }) {
  const [line, setLine] = useState<string[]>([]), [state, setState] = useState<"solve" | "busy" | "done">("solve"), [helped, setHelped] = useState(false), [hint, setHint] = useState(0);
  const start = useMemo(() => new Chess(puzzle.fen).turn(), [puzzle]);
  const [say, setSay] = useState<Say>({ mood: "think", text: "" });
  const chess = useMemo(() => { const c = new Chess(puzzle.fen); for (const m of line) play(c, m); return c; }, [puzzle, line]);
  const next = puzzle.moves[line.length];

  // The reply, or the board put back after a wrong try, comes a moment later so that the eye can follow.
  useEffect(() => {
    if (state !== "busy") return;
    const right = line.at(-1) === puzzle.moves[line.length - 1];
    const t = setTimeout(() => { setLine(right && next ? [...line, next] : line.slice(0, -1)); setState("solve"); }, right ? 550 : 800);
    return () => clearTimeout(t);
  }, [state, line]);

  const finish = (to: string[], clean: boolean) => { setLine(to); setState("done"); solved?.(clean); };
  const move = (uci: string) => {
    if (state !== "solve") return;
    const c = new Chess(chess.fen());
    if (!play(c, uci)) return;
    const to = [...line, uci], other = c.isCheckmate() || (line.length === 0 && puzzle.accept?.includes(uci));
    setHint(0);
    if (uci === next && to.length < puzzle.moves.length && !c.isCheckmate()) { setSay({ mood: "happy", text: pick("on", PUZZLE_ON) }); setLine(to); setState("busy"); }
    else if (uci === next || other) { setSay({ mood: "cheer", text: pick("right", PUZZLE_RIGHT) }); finish(to, !helped); }
    else { setSay({ mood: "ouch", text: pick("wrong", PUZZLE_WRONG) }); setHelped(true); setLine(to); setState("busy"); }
  };
  const help = () => {
    if (!next) return;
    setHelped(true);
    if (hint === 0) { setHint(1); setSay({ mood: "think", text: "It starts with this piece." }); }
    else { setHint(2); setSay({ mood: "calm", text: "This is the move. Play it and see why." }); }
  };
  const marks = useMemo(() => (hint === 1 && next ? [{ square: next.slice(0, 2), name: "hint" }] : []), [hint, next]);
  const arrows = useMemo(() => (hint === 2 && next ? [{ from: next.slice(0, 2), to: next.slice(2, 4), name: "good" }] : []), [hint, next]);
  return (
    <div class="puzzle">
      <Board fen={chess.fen()} view={start} mover={state === "solve" ? start : null} last={line.at(-1) ?? null} marks={marks} arrows={arrows} label="Puzzle board" onMove={move} />
      <div class="puzzle-foot">
        <RookySays mood={say.mood} size={56} live><p>{intro && !say.text && <>{intro} </>}{say.text || goal(puzzle, start === "w")}</p></RookySays>
        <div class="row">{state === "done" ? children : <button type="button" class="plain" onClick={help} disabled={state !== "solve" || hint === 2}>{hint ? "Show the move" : "Give me a hint"}</button>}</div>
      </div>
    </div>
  );
}
