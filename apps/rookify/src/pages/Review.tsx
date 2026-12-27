import { useEffect, useMemo, useState } from "preact/hooks";
import { Board } from "../ui/Board.tsx";
import { GRADE, MoveList } from "../ui/MoveList.tsx";
import { Highlights, ReviewState } from "../ui/ReviewCards.tsx";
import { useReview } from "../ui/useReview.ts";
import { gameById } from "../coach/log.ts";
import { replay, resultText, START_FEN, type EndReason } from "../core/rules.ts";
import type { Highlight } from "../coach/review.ts";

export default function Review({ id }: { id: string }) {
  const [game] = useState(() => gameById(id)), r = useReview(game), [at, setAt] = useState(game?.moves.length ?? 0), [shown, setShown] = useState<Highlight | null>(null);
  const n = game?.moves.length ?? 0;
  const step = (to: number) => { setShown(null); setAt(Math.max(0, Math.min(n, to))); };
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && (e.target.closest(".ls-board") || /^(INPUT|TEXTAREA)$/.test(e.target.tagName))) return;
      if (e.key === "ArrowLeft") step(at - 1); else if (e.key === "ArrowRight") step(at + 1); else return;
      e.preventDefault();
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [at]);
  const fen = useMemo(() => (game && at ? replay(game.moves.slice(0, at))!.fen() : START_FEN), [at]);
  const arrows = useMemo(() => {
    if (!shown?.played) return [];
    const arrow = (uci: string, name: string) => ({ from: uci.slice(0, 2), to: uci.slice(2, 4), name });
    return [...(shown.better ? [arrow(shown.better, "good")] : []), arrow(shown.played, shown.better ? "bad" : "good")];
  }, [shown]);
  if (!game) return <main class="setup"><h1>This game is gone</h1><p>Rookify keeps your last 40 games, in this browser only.</p><a class="button" href="#/">Back to the start</a></main>;
  const { review } = r, grade = review?.grades[at - 1];
  return (
    <main class="game">
      <section class="table">
        <p class="player"><strong>Against {game.opponent}</strong> <span>{resultText({ winner: game.result.winner, reason: game.result.reason as EndReason }, game.me)}</span></p>
        <Board fen={fen} view={game.me} last={at ? game.moves[at - 1]! : null} arrows={arrows} label="Review board" />
        {review && <Chances values={review.chances} me={game.me} at={at} />}
        <div class="row steps-row">
          <button type="button" class="plain" onClick={() => step(0)} disabled={at === 0}>Start</button>
          <button type="button" class="plain" onClick={() => step(at - 1)} disabled={at === 0}>Back</button>
          <button type="button" class="plain" onClick={() => step(at + 1)} disabled={at === n}>Next</button>
          <button type="button" class="plain" onClick={() => step(n)} disabled={at === n}>End</button>
        </div>
      </section>
      <section class="side">
        <h1>What Rooky noticed</h1>
        {review ? <>
          <Highlights review={review} chosen={shown?.ply ?? null} onPick={(h) => { setShown(h); setAt(h.ply!); if (innerWidth < 900) scrollTo(0, 0); }} />
          {shown?.better && <p class="key"><i class="good" />Better move <i class="bad" />Your move</p>}
          <p class="quiet">Your accuracy was {review.accuracy} out of 100.{grade && !shown ? ` The move on the board: ${GRADE[grade].name}.` : ""}</p>
        </> : game.moves.length < 4 ? null : <ReviewState {...r} />}
        <MoveList moves={game.moves} at={at} {...(review && { grades: review.grades })} onPick={step} />
        <div class="row"><a class="button" href="#/practice">Practise</a><a class="button plain" href="#/computer">Play again</a></div>
      </section>
    </main>
  );
}

/** The player's chances through the game. The picture repeats what the moves say, so a screen reader gets one sentence. */
function Chances({ values, me, at }: { values: number[]; me: "w" | "b"; at: number }) {
  const mine = me === "w" ? values : values.map((v) => 100 - v), w = Math.max(1, mine.length - 1);
  const line = mine.map((v, i) => `${i ? "L" : "M"}${((i / w) * 300).toFixed(1)} ${(40 - v * 0.4).toFixed(1)}`).join("");
  return (
    <figure class="chances">
      <svg viewBox="0 0 300 40" preserveAspectRatio="none" role="img" aria-label={`Your chance to win here is about ${mine[at] ?? 50} percent`}>
        <path class="area" d={`${line}L300 40L0 40Z`} /><path class="half" d="M0 20H300" /><path class="now" d={`M${(at / w) * 300} 0V40`} />
      </svg>
      <figcaption>Your chances: {mine[at] ?? 50}%</figcaption>
    </figure>
  );
}
