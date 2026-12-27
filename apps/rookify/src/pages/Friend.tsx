import type { Color } from "chess.js";
import { Chess } from "chess.js";
import type { ComponentChildren } from "preact";
import { useEffect, useMemo, useRef, useState } from "preact/hooks";
import { Board } from "../ui/Board.tsx";
import { MoveList } from "../ui/MoveList.tsx";
import { RookySays } from "../ui/Rooky.tsx";
import { Confirm } from "../ui/Confirm.tsx";
import { AfterGame } from "../ui/AfterGame.tsx";
import { ColorPick, type ColorChoice } from "../ui/ColorPick.tsx";
import { go } from "../ui/router.ts";
import { other, replay, resultText } from "../core/rules.ts";
import { createRoom, enterRoom, type Link, type Room, type View } from "../net/room.ts";
import { findCode, type Action } from "../net/protocol.ts";
import type { GameRecord } from "../coach/review.ts";
import { addGame } from "../coach/log.ts";
import { afterGame } from "../coach/voice.ts";

export default function Friend({ code }: { code: string | undefined }) {
  const found = code ? findCode(code) : null;
  if (found) return <Table key={found} code={found} />;
  return <Lobby wrong={Boolean(code)} />;
}

function Lobby({ wrong }: { wrong: boolean }) {
  const [color, setColor] = useState<ColorChoice>("w"), [text, setText] = useState(""), [bad, setBad] = useState(wrong);
  const create = () => { const c: Color = color === "any" ? (Math.random() < 0.5 ? "w" : "b") : color; go(`friend/${createRoom(c)}`); };
  const join = () => { const c = findCode(text); if (c) go(`friend/${c}`); else setBad(true); };
  return (
    <main class="setup">
      <h1>Play a friend</h1>
      <form onSubmit={(e) => { e.preventDefault(); create(); }}>
        <ColorPick value={color} onChange={setColor} />
        <button type="submit" class="big">Open a room</button>
      </form>
      <form class="join" onSubmit={(e) => { e.preventDefault(); join(); }}>
        <label for="code">Got a code from a friend?</label>
        <div class="row">
          <input id="code" value={text} onInput={(e) => { setText(e.currentTarget.value); setBad(false); }} placeholder="ABC 234" autocomplete="off" autocapitalize="characters" spellcheck={false} aria-invalid={bad} aria-describedby={bad ? "code-bad" : undefined} />
          <button type="submit">Join room</button>
        </div>
        {bad && <p id="code-bad" class="bad" role="alert">A room code has 6 letters and numbers. Check it with your friend.</p>}
      </form>
    </main>
  );
}

function Table({ code }: { code: string }) {
  const [view, setView] = useState<View | null>(null), room = useRef<Room | null>(null);
  useEffect(() => {
    let gone = false;
    void enterRoom(code, (v) => { if (!gone) setView(v); }).then((r) => { if (gone) r.close(); else room.current = r; });
    return () => { gone = true; room.current?.close(); room.current = null; };
  }, []);
  const state = view?.state ?? null, me = view?.me ?? null, link = view?.link ?? "starting";
  const chess = useMemo(() => (state && replay(state.moves)) ?? new Chess(), [state?.id, state?.moves]);
  const result = state?.result ?? null, live = link === "live";
  const record = useMemo<GameRecord | null>(() => (result && me && state ? { id: state.id, at: Date.now(), mode: "friend", me, opponent: "a friend", moves: state.moves, result } : null), [state?.id, Boolean(result), me]);
  const words = useMemo(() => record && afterGame(record.result.winner === null ? null : record.result.winner === me), [record]);
  useEffect(() => { if (record) addGame(record); }, [record]);

  const act = (a: { t: Exclude<Action["t"], "move"> }) => { if (state) room.current?.act({ ...a, game: state.game }); };
  const move = (uci: string) => { if (state) room.current?.act({ t: "move", game: state.game, ply: state.moves.length, uci }); };
  // Before the first hello nobody is there to play against, except in a game that is already under way.
  if (!state || !me || (view?.role === "host" && !state.moves.length && state.game === 1 && link !== "live" && link !== "away")) {
    return (
      <main class="setup">
        <h1>{view?.role === "host" ? "Your room is open" : "Joining your friend"}</h1>
        {view?.role === "host" && <Invite code={code} me={state!.host} />}
        <LinkNote link={link} role={view?.role ?? "guest"} code={code} retry={() => room.current?.retry()} />
        <p><a href="#/friend">{view?.role === "host" ? "Close this room" : "Back to friend games"}</a></p>
      </main>
    );
  }
  const mine = chess.turn() === me, offered = state.draw === other(me);
  // The host may move while the guest is away: the state waits here. A guest needs the host to check the move.
  const mayMove = !result && (live || view!.role === "host");
  return (
    <main class="game">
      <section class="table">
        <p class="player"><strong>Your friend</strong> <span class={live ? "on" : "off"}>{live ? "here" : "not connected"}</span></p>
        <Board fen={chess.fen()} view={me} mover={mayMove ? me : null} last={state.moves.at(-1) ?? null} label="Game against your friend" onMove={move} />
        <p class="player"><strong>You</strong> <span>{result ? resultText(result, me) : mine ? (chess.inCheck() ? "You are in check" : "Your move") : "Your friend is thinking"}</span></p>
      </section>
      <section class="side">
        {!live && <LinkNote link={link} role={view!.role} code={code} retry={() => room.current?.retry()} />}
        {words && <RookySays mood={words.mood}><p>{words.text}</p></RookySays>}
        {!result && offered && <div class="notice" role="alert"><p>Your friend offers a draw.</p><div class="row"><button type="button" onClick={() => act({ t: "draw" })}>Accept draw</button><button type="button" class="plain" onClick={() => act({ t: "draw-no" })}>Decline</button></div></div>}
        {result && <div class="row">
          <button type="button" disabled={!live || state.rematch === me} onClick={() => act({ t: "rematch" })}>{state.rematch === other(me) ? "Accept rematch" : state.rematch === me ? "Waiting for your friend" : "Offer rematch"}</button>
          {state.rematch === other(me) && <span role="status">Your friend wants a rematch.</span>}
        </div>}
        {record && <AfterGame key={record.id} record={record} />}
        <MoveList moves={state.moves} />
        {!result && <div class="row">
          <button type="button" class="plain" disabled={!live || state.draw === me} onClick={() => act({ t: "draw" })}>{state.draw === me ? "Draw offered" : "Offer draw"}</button>
          <Confirm label="Resign" sure="Yes, resign" disabled={!live} onYes={() => act({ t: "resign" })} />
        </div>}
        <p class="quiet">Room {code.slice(0, 3)} {code.slice(3)}. You can close this page and come back to the same seat.</p>
      </section>
    </main>
  );
}

function Invite({ code, me }: { code: string; me: Color }) {
  const url = `${location.origin}${location.pathname}#/friend/${code}`, [done, setDone] = useState("");
  const copy = async () => { try { await navigator.clipboard.writeText(url); setDone("Link copied"); } catch { setDone("Select the link and copy it"); } };
  const share = async () => { try { await navigator.share({ title: "Play chess with me on Rookify", url }); } catch { /* The player closed the share sheet. */ } };
  return (
    <div class="invite">
      <p>Send your friend the link or read them the code. You play {me === "w" ? "White" : "Black"}.</p>
      <p class="code" aria-label={`Room code ${code.split("").join(" ")}`}>{code.slice(0, 3)} {code.slice(3)}</p>
      <input readOnly value={url} aria-label="Link to this room" onFocus={(e) => e.currentTarget.select()} />
      <div class="row"><button type="button" class="big" onClick={copy}>Copy link</button>{"share" in navigator && <button type="button" class="plain" onClick={share}>Share</button>}<span role="status">{done}</span></div>
    </div>
  );
}

function LinkNote({ link, role, code, retry }: { link: Link; role: "host" | "guest"; code: string; retry: () => void }) {
  const again = <button type="button" onClick={retry}>Try again</button>;
  const wait = (text: string): ComponentChildren => <p class="wait" role="status">{text}</p>;
  switch (link) {
    case "live": return null;
    case "starting": return wait("Opening the connection");
    case "waiting": return wait("Waiting for your friend. Keep this page open.");
    case "joining": return wait(`Calling room ${code}`);
    case "away": return <div class="notice" role="status"><p>{role === "host" ? "Your friend lost the connection. The game is saved, and they can come back with the same link." : "The connection dropped. The game is saved and we keep trying to reach your friend. Their page has to be open."}</p>{again}</div>;
    case "missing": return <div class="notice" role="status"><p>Nobody has room {code} open right now. Ask your friend to open their Rookify page and leave it on screen. We keep trying.</p>{again}</div>;
    case "offline": return <div class="notice" role="alert"><p>We cannot reach any of the services that connect players. Check your internet connection. If other websites work, this network blocks them, and a phone hotspot usually helps.</p>{again}</div>;
    case "full": return <div class="notice" role="alert"><p>Someone else already has the second seat in this room. Ask your friend for a new link.</p></div>;
    case "invalid": return <div class="notice" role="alert"><p>Your friend's page sent a game that breaks the rules, so we stopped. Reload both pages, or open a new room.</p></div>;
    case "unsupported": return <div class="notice" role="alert"><p>This browser cannot connect directly to another player, and our backup connection is out of reach. Check your internet connection, or open the link in Safari or Chrome.</p></div>;
    case "blocked": return (
      <div class="notice" role="alert">
        <h2>This network blocks friend games</h2>
        <p>You and your friend found each other, but one of your networks does not allow a direct connection, and our backup connection is out of reach too.</p>
        <ul><li>Switch one of you to a phone hotspot or home Wi-Fi.</li><li>Turn off a VPN if you use one.</li><li>Or <a href="#/settings">add a relay server</a> of your own.</li></ul>
        {again} <a class="button plain" href="#/computer">Play the computer</a>
      </div>
    );
  }
}
