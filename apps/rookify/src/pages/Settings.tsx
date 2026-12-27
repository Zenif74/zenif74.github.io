import { useState } from "preact/hooks";
import { isRelayUrl, savedRelay, saveRelay, type Relay } from "../net/config.ts";
import { setTheme, useTheme } from "../ui/theme.ts";
import { eraseAll } from "../core/store.ts";
import { Confirm } from "../ui/Confirm.tsx";

export default function Settings() {
  const [r, setR] = useState(() => savedRelay() ?? ({ urls: "", username: "", credential: "" } as Relay)), [note, setNote] = useState(""), [erased, setErased] = useState(false), theme = useTheme();
  const props = (key: keyof Relay, hint = "") => ({ value: r[key], placeholder: hint, autocomplete: "off", autocapitalize: "off" as const, spellcheck: false, onInput: (e: { currentTarget: HTMLInputElement }) => { setR({ ...r, [key]: e.currentTarget.value.trim() }); setNote(""); } });
  const store = () => {
    if (!r.urls) { saveRelay(null); setNote("Relay removed."); }
    else if (!isRelayUrl(r.urls)) setNote("The address should look like turn:relay.example.com:443");
    else { saveRelay(r); setNote("Relay saved. It is used the next time you open a room."); }
  };
  return (
    <main class="setup">
      <h1>Settings</h1>
      <fieldset class="colors">
        <legend>Appearance</legend>
        {([["dark", "Dark"], ["light", "Light"], ["auto", "Match my device"]] as const).map(([v, name]) => <label key={v}><input type="radio" name="theme" checked={theme.choice === v} onChange={() => setTheme(v)} /><span>{name}</span></label>)}
      </fieldset>
      <h2>Your own relay</h2>
      <p>You probably do not need this. Friend games run directly between two browsers, and when a network blocks that, they switch to a backup connection on their own. If that is blocked too, a relay of your own (TURN server) can help. It is enough when one of you adds it.</p>
      <form onSubmit={(e) => { e.preventDefault(); store(); }}>
        <label class="field"><span>Relay address</span><input {...props("urls", "turn:relay.example.com:443")} /></label>
        <label class="field"><span>User name</span><input {...props("username")} /></label>
        <label class="field"><span>Password</span><input type="password" {...props("credential")} /></label>
        <div class="row"><button type="submit">Save relay</button><span role="status">{note}</span></div>
      </form>
      <h2>Your data</h2>
      <p>Games, reviews and puzzles are kept in this browser only. There is no account and no copy elsewhere. In a friend game your two browsers talk directly, so each can see the other's network address. The backup connection passes encrypted moves through public relays. They see your network address, but not the moves or the room code.</p>
      {erased ? <p role="status">Everything is erased.</p> : <Confirm label="Erase my data" sure="Yes, erase it all" keep="Keep it" onYes={() => { eraseAll(); setErased(true); setR({ urls: "", username: "", credential: "" }); }} />}
      <h2>Built with</h2>
      <ul class="credits">
        <li><a href="https://github.com/kibitzo/lightsquare">Lightsquare</a>, the board (MIT)</li>
        <li><a href="https://github.com/jhlywa/chess.js">chess.js 1.4</a>, the rules (BSD-2-Clause)</li>
        <li><a href="https://github.com/nmrugg/stockfish.js/tree/v19.0.2">Stockfish.js 19</a>, the engine, unchanged (<a href="./engine/LICENSE.txt">GPL-3.0</a>, source at the link)</li>
        <li><a href="https://peerjs.com">PeerJS</a>, friend games (MIT)</li>
        <li>Chess pieces by Colin M.L. Burnett (<a href="./licenses/pieces.txt">BSD</a>)</li>
        <li>Gabarito and Atkinson Hyperlegible Next, the lettering (<a href="./licenses/fonts.txt">OFL</a>)</li>
      </ul>
    </main>
  );
}
