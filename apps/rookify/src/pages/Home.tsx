import { useEffect, useState } from "preact/hooks";
import { Icon } from "../ui/Icon.tsx";
import { RookySays } from "../ui/Rooky.tsx";
import { PuzzleBoard } from "../ui/PuzzleBoard.tsx";
import { bundled, dailyOf, markDaily, solvedDays, streakOf, type Puzzle } from "../core/puzzles.ts";
import { load, today } from "../core/store.ts";
import type { Insight } from "../coach/patterns.ts";
import type { GameRecord } from "../coach/review.ts";
import { openRoom } from "../net/rooms.ts";

export function Home() {
  const [puzzle, setPuzzle] = useState<Puzzle | null>(null), [failed, setFailed] = useState(false), [days, setDays] = useState(solvedDays);
  const [focus] = useState(() => load<Insight | null>("insight", null)), [games] = useState(() => load<GameRecord[]>("games", []).slice(-4).reverse());
  const [running] = useState(() => { const g = load<{ moves: string[]; result: unknown } | null>("computer", null); return Boolean(g?.moves.length && !g.result); }), [room] = useState(openRoom);
  const fetchPuzzle = () => { setFailed(false); bundled().then((l) => setPuzzle(dailyOf(l)), () => setFailed(true)); };
  useEffect(fetchPuzzle, []);
  const streak = streakOf(days), done = days.includes(today());
  return (
    <main class="home">
      <section class="desk">
        <RookySays mood={focus ? "think" : "happy"} size={96}>
          {focus ? <><h2>{focus.title}</h2><p>{focus.text}</p><p class="tip">{focus.tip}</p><a class="button" href="#/practice">Practise this</a></>
            : <><h2>Hi, I am Rooky.</h2><p>Play a game and I will tell you what went well, what did not, and what to work on next.</p></>}
        </RookySays>
        <nav class="ways" aria-label="Ways to play">
          <a href="#/computer"><Icon name="computer" size={30} /><strong>{running ? "Continue your game" : "Play the computer"}</strong><span>{running ? "The computer is waiting" : "Four strengths, from gentle to sharp"}</span></a>
          <a href={room ? `#/friend/${room}` : "#/friend"}><Icon name="friend" size={30} /><strong>{room ? "Back to your friend" : "Play a friend"}</strong><span>{room ? `Your game in room ${room} is still open` : "Send a link, no account needed"}</span></a>
        </nav>
        {games.length > 0 && <div class="past"><h2>Your last games</h2><ul>{games.map((g) => (
          <li key={g.id}><a href={`#/review/${g.id}`}><strong>{g.result.winner === null ? "Draw" : g.result.winner === g.me ? "Win" : "Loss"}</strong> against {g.opponent}<span>{new Date(g.at).toLocaleDateString(undefined, { day: "numeric", month: "short" })}</span></a></li>
        ))}</ul></div>}
      </section>
      <section class="daily" aria-labelledby="daily">
        <div class="daily-head"><h2 id="daily">Puzzle of the day</h2>{streak > 0 && <p class="streak">{streak === 1 ? "1 day solved" : `${streak} days in a row`}</p>}</div>
        {puzzle ? <PuzzleBoard key={puzzle.fen} puzzle={puzzle} intro={done ? "You solved this one today." : undefined} solved={() => { markDaily(); setDays(solvedDays()); }}><a class="button" href="#/practice">More puzzles</a></PuzzleBoard>
          : failed ? <div class="notice"><p>The puzzle did not load.</p><button type="button" onClick={fetchPuzzle}>Try again</button></div> : <div class="board empty" />}
      </section>
    </main>
  );
}
