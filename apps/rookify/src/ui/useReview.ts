import { useCallback, useEffect, useState } from "preact/hooks";
import { engine, Cancelled, type Found, type Search } from "../core/engine.ts";
import { reviewGame, type GameRecord, type Review } from "../coach/review.ts";
import { addReview, reviewOf } from "../coach/log.ts";

// A review that is left half way and opened again goes on from what was already worked out.
const known = new Map<string, Found>();
let knownFor = "";

export function useReview(record: GameRecord | null) {
  const [review, set] = useState<Review | null>(() => record && reviewOf(record.id));
  const [progress, setProgress] = useState(0), [failed, setFailed] = useState(false), [run, setRun] = useState(0);
  useEffect(() => {
    if (!record) return;
    const old = reviewOf(record.id);
    set(old);
    if (old) return;
    const stop = new AbortController();
    if (knownFor !== record.id) { known.clear(); knownFor = record.id; }
    const ask = async (s: Search) => {
      const key = `${s.lines} ${s.fen}`, had = known.get(key);
      if (stop.signal.aborted) throw new Cancelled();
      if (had) return had;
      const f = await engine().search(s, stop.signal);
      known.set(key, f);
      return f;
    };
    setFailed(false); setProgress(0);
    reviewGame(record, ask, (done, total) => setProgress(done / total))
      .then((r) => { addReview(r); set(r); })
      .catch((e: unknown) => { if (!(e instanceof Cancelled)) setFailed(true); });
    return () => stop.abort();
  }, [record?.id, run]);
  const again = useCallback(() => setRun((n) => n + 1), []);
  return { review, progress, failed, again };
}
