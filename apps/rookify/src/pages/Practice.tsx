import { useEffect, useState } from "preact/hooks";
import { PuzzleBoard } from "../ui/PuzzleBoard.tsx";
import { bundled, byTheme, markSolved, type Puzzle } from "../core/puzzles.ts";
import { insight, markPractised, practicePositions } from "../coach/log.ts";
import { describe } from "../coach/patterns.ts";

type Item = Puzzle & { mine: boolean; intro?: string };
const SET = 8;

async function makeSet(): Promise<Item[]> {
  const focus = insight(), theme = focus ? describe(focus.key).theme : "any";
  // At most five of your own positions, so that a set never repeats one bad game.
  const own = practicePositions(focus?.key ?? null, 5).map((m): Item => ({ fen: m.fen, moves: [m.best], accept: m.accept, theme: "own", mine: true, intro: `From your own game, where you played ${m.san}.` }));
  const list = await bundled(), rest = byTheme(list, theme, SET - own.length), more = byTheme(list, "any", SET);
  return [...own, ...[...new Set([...rest, ...more])].slice(0, SET - own.length).map((p): Item => ({ ...p, mine: false }))];
}

export default function Practice() {
  const [set, setSet] = useState<Item[] | null>(null), [at, setAt] = useState(0), [clean, setClean] = useState(0), [failed, setFailed] = useState(false), [focus] = useState(insight);
  const fresh = () => { setSet(null); setAt(0); setClean(0); setFailed(false); makeSet().then(setSet, () => setFailed(true)); };
  useEffect(fresh, []);
  const item = set?.[at];
  return (
    <main class="practice">
      <h1>{focus ? "Practise your weak spot" : "Practice"}</h1>
      <p class="lead">{focus ? focus.tip : "Play a game and this page fills with positions of your own. Until then, here are some of ours."}</p>
      {failed && <div class="notice"><p>The puzzles did not load.</p><button type="button" onClick={fresh}>Try again</button></div>}
      {set && <ol class="steps" aria-label={`Puzzle ${Math.min(at + 1, set.length)} of ${set.length}`}>{set.map((p, i) => <li key={p.fen} class={i < at ? "done" : i === at ? "now" : ""} />)}</ol>}
      {item && set ? (
        <PuzzleBoard key={at} puzzle={item} intro={item.intro} solved={(c) => { if (c) setClean((n) => n + 1); if (item.mine) markPractised(item.fen); else markSolved(item.fen); }}>
          <button type="button" onClick={() => setAt(at + 1)}>{at + 1 < set.length ? "Next puzzle" : "Finish"}</button>
        </PuzzleBoard>
      ) : set ? <div class="notice"><h2>Set finished</h2><p>You solved {clean} of {set.length} at the first try.</p><div class="row"><button type="button" onClick={fresh}>Another set</button><a class="button plain" href="#/computer">Try it in a game</a></div></div>
        : !failed && <div class="board empty" />}
    </main>
  );
}
