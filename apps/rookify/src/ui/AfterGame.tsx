import type { GameRecord } from "../coach/review.ts";
import { Highlights, ReviewState } from "./ReviewCards.tsx";
import { useReview } from "./useReview.ts";

/** The review starts by itself when a game ends, next to the final position. */
export function AfterGame({ record }: { record: GameRecord }) {
  const r = useReview(record);
  if (record.moves.length < 4) return <p class="quiet">That was too short to review. Play a few more moves next time.</p>;
  return r.review ? <div class="after"><Highlights review={r.review} /><a class="button" href={`#/review/${record.id}`}>Go through the game</a></div> : <ReviewState {...r} />;
}
