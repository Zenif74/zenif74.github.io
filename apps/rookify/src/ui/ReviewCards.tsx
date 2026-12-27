import { Icon } from "./Icon.tsx";
import type { Highlight, Review } from "../coach/review.ts";
import type { useReview } from "./useReview.ts";

export function Highlights({ review, chosen, onPick }: { review: Review; chosen?: number | null; onPick?: (h: Highlight) => void }) {
  return (
    <ul class="slips">
      {review.highlights.map((h) => (
        <li key={h.kind} class={`slip ${h.kind}${chosen != null && chosen === h.ply ? " chosen" : ""}`}>
          <h3><Icon name={h.kind === "best" ? "star" : h.kind === "blunder" ? "crack" : "eye"} size={20} />{h.title}</h3>
          <p>{h.text}</p>
          {onPick && h.ply !== null && <button type="button" class="link" onClick={() => onPick(h)}>Show on the board</button>}
        </li>
      ))}
    </ul>
  );
}

export function ReviewState({ progress, failed, again }: Pick<ReturnType<typeof useReview>, "progress" | "failed" | "again">) {
  if (failed) return <div class="notice"><p>The engine did not load, so this game has no review yet. Check your connection and try again.</p><button type="button" onClick={again}>Try again</button></div>;
  return <div class="working"><label for="review-progress">Rooky is reading your game</label><progress id="review-progress" value={progress} max={1} /></div>;
}
