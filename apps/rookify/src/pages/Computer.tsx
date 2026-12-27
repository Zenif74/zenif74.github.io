import { Chess, type Color } from "chess.js";
import { useEffect, useMemo, useRef, useState } from "preact/hooks";
import { Board } from "../ui/Board.tsx";
import { MoveList } from "../ui/MoveList.tsx";
import { RookySays } from "../ui/Rooky.tsx";
import { Confirm } from "../ui/Confirm.tsx";
import { AfterGame } from "../ui/AfterGame.tsx";
import { ColorPick, type ColorChoice } from "../ui/ColorPick.tsx";
import { LEVELS, levelById } from "../core/levels.ts";
import { boardResult, moveNumber, other, play, replay, resultText, type Result } from "../core/rules.ts";
import { Cancelled, engine, type Found } from "../core/engine.ts";
import { load, randomId, save } from "../core/store.ts";
import { judgeMove, type GameRecord, type Judged } from "../coach/review.ts";
import { addGame } from "../coach/log.ts";
import { afterGame, HELLO, pick, react, type Say } from "../coach/voice.ts";

interface Saved { id: string; at: number; level: string; me: Color; moves: string[]; result: Result | null; coach: boolean }
const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));

export default function Computer() {
  const [game, setGame] = useState<Saved | null>(() => {
    const g = load<Saved | null>("computer", null);
    return g && replay(g.moves) ? g : null;
  });
  useEffect(() => { save("computer", game); }, [game]);
  return game ? <Play key={game.id} game={game} change={setGame} /> : <Setup start={setGame} />;
}

function Setup({ start }: { start: (g: Saved) => void }) {
  const [level, setLevel] = useState(() => load("level", "800")), [color, setColor] = useState<ColorChoice>("w"), [coach, setCoach] = useState(() => load("coach", true));
  const go = () => {
    save("level", level); save("coach", coach);
    start({ id: randomId(12), at: Date.now(), level, me: color === "any" ? (Math.random() < 0.5 ? "w" : "b") : color, moves: [], result: null, coach });
  };
  // Fetched while the player is still choosing. This page is only open because someone wants an engine game.
  useEffect(() => { engine().start().catch(() => { /* Reported when it is needed. */ }); }, []);
  return (
    <main class="setup">
      <h1>Play the computer</h1>
      <form onSubmit={(e) => { e.preventDefault(); go(); }}>
        <fieldset class="levels">
          <legend>How strong?</legend>
          {LEVELS.map((l, i) => (
            <label key={l.id}>
              <input type="radio" name="level" value={l.id} checked={level === l.id} onChange={() => setLevel(l.id)} />
              <span class="rating">{l.rating}</span><span><strong>{l.name}</strong><small>{l.about}</small></span><span class="power" aria-hidden="true">{LEVELS.map((_, n) => <i key={n} class={n <= i ? "on" : ""} />)}</span>
            </label>
          ))}
        </fieldset>
        <ColorPick value={color} onChange={setColor} />
        <label class="check"><input type="checkbox" checked={coach} onChange={(e) => setCoach(e.currentTarget.checked)} /><span>Rooky may comment while I play</span></label>
        <button type="submit" class="big">Start game</button>
      </form>
    </main>
  );
}

function Play({ game, change }: { game: Saved; change: (g: Saved | null | ((g: Saved | null) => Saved | null)) => void }) {
  const { me, moves, result, coach } = game, level = levelById(game.level);
  const chess = useMemo(() => replay(moves) ?? new Chess(), [moves]);
  const [say, setSay] = useState<Say>(() => ({ mood: "calm", text: pick("hello", HELLO) }));
  const [slip, setSlip] = useState<Judged | null>(null), [looking, setLooking] = useState(false), [thinking, setThinking] = useState(false), [error, setError] = useState(false), [run, setRun] = useState(0);
  const eve = useRef<{ ply: number; found: Promise<Found | null> } | null>(null), streak = useRef(0), alive = useRef(new AbortController());
  const mine = chess.turn() === me;

  useEffect(() => { alive.current = new AbortController(); return () => alive.current.abort(); }, []);

  useEffect(() => {
    if (result) return;
    const quit = new AbortController(), ply = moves.length;
    if (mine) {
      // While the player thinks, the engine takes one short look, so that Rooky can judge the move as soon as it is made.
      if (coach && eve.current?.ply !== ply) eve.current = { ply, found: engine().search({ moves, depth: 11, movetime: 220, lines: 3 }, alive.current.signal).catch(() => null) };
      return;
    }
    setThinking(true); setError(false);
    (async () => {
      const began = performance.now(), before = eve.current?.ply === ply - 1 ? await eve.current.found : null;
      if (coach && before?.lines.length) {
        const after = await engine().search({ moves, depth: 11, movetime: 220 }, quit.signal);
        const j = judgeMove(replay(moves.slice(0, -1))!.fen(), moves.at(-1)!, ply - 1, before, after);
        streak.current = j.loss < 6 ? streak.current + 1 : 0;
        const s = react(j.grade, j.punish, streak.current);
        setSlip(j.grade === "blunder" || j.grade === "mistake" ? j : null);
        if (s) setSay(s); else if (ply > 2) setSay({ mood: "calm", text: "" });
      }
      const uci = await engine().reply(level, moves, quit.signal);
      await pause(Math.max(0, 550 - (performance.now() - began)));
      if (quit.signal.aborted) return;
      const next = replay(moves)!;
      if (!play(next, uci)) throw new Error("illegal reply");
      setThinking(false);
      change((g) => g && { ...g, moves: [...moves, uci], result: boardResult(next) });
    })().catch((e: unknown) => { if (!(e instanceof Cancelled) && !quit.signal.aborted) { setThinking(false); setError(true); } });
    return () => { quit.abort(); setThinking(false); };
  }, [moves, result, run]);

  const record = useMemo<GameRecord | null>(() => result && { id: game.id, at: game.at, mode: "computer", me, opponent: `${level.name} (${level.rating})`, moves, result }, [result]);
  useEffect(() => { if (record) { addGame(record); setLooking(false); setSlip(null); setSay(afterGame(record.result.winner === null ? null : record.result.winner === me)); } }, [record]);

  const move = (uci: string) => {
    const next = replay(moves)!;
    if (result || looking || !mine || !play(next, uci)) return;
    setSlip(null);
    change({ ...game, moves: [...moves, uci], result: boardResult(next) });
  };
  // Back to the player's own last decision, whoever has moved since.
  const back = (to = moves.length - (mine ? 2 : 1)) => { if (to < 0) return; setLooking(false); setSlip(null); eve.current = null; streak.current = 0; setSay({ mood: "happy", text: pick("back", ["Good idea. Same position, fresh eyes.", "No shame in a second look."]) }); change({ ...game, moves: moves.slice(0, to) }); };
  const canBack = !result && moves.length >= (mine ? 2 : 1) && moves.length > (me === "w" ? 0 : 1);
  const arrows = useMemo(() => (looking && slip ? [{ from: slip.best.slice(0, 2), to: slip.best.slice(2, 4), name: "good" }] : []), [looking, slip]);

  return (
    <main class="game">
      <section class="table">
        <p class="player"><strong>{level.name}</strong> <span>about {level.rating}</span>{thinking && <span class="thinking" role="status">Thinking<i /><i /><i /></span>}</p>
        <Board fen={looking && slip ? slip.fen : chess.fen()} view={me} mover={!result && !looking ? me : null} last={looking ? null : (moves.at(-1) ?? null)} arrows={arrows} label={`Game against ${level.name}`} onMove={move} />
        <p class="player"><strong>You</strong> <span>{result ? resultText(result, me) : looking ? "A look back" : mine ? (chess.inCheck() ? "You are in check" : "Your move") : ""}</span></p>
      </section>
      <section class="side">
        {looking && slip ? (
          <RookySays mood="think" live><p>{slip.bestSan} was the idea on move {moveNumber(slip.ply)}, instead of {slip.san}.</p><div class="row"><button type="button" onClick={() => back(slip.ply)}>Try it again</button><button type="button" class="plain" onClick={() => setLooking(false)}>Keep my move</button></div></RookySays>
        ) : (coach || result) && say.text ? (
          <RookySays mood={say.mood} live><p>{say.text}</p>{slip && <div class="row"><button type="button" onClick={() => setLooking(true)}>Show me</button></div>}</RookySays>
        ) : coach ? <RookySays mood="calm"><p class="quiet">Watching quietly.</p></RookySays> : null}
        {error && <div class="notice" role="alert"><p>The engine did not answer. It needs to download once, so check your connection.</p><button type="button" onClick={() => setRun((n) => n + 1)}>Try again</button></div>}
        {record && <AfterGame record={record} />}
        <MoveList moves={moves} />
        <div class="row">
          {result ? <button type="button" onClick={() => change(null)}>New game</button> : <>
            <button type="button" class="plain" disabled={!canBack} onClick={() => back()}>Take back</button>
            {moves.length ? <Confirm label="Resign" sure="Yes, resign" onYes={() => change({ ...game, result: { winner: other(me), reason: "resign" } })} /> : <button type="button" class="plain" onClick={() => change(null)}>Change level</button>}
          </>}
        </div>
      </section>
    </main>
  );
}
