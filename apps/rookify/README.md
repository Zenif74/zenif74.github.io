# Rookify

Chess practice in the browser: play the computer, play a friend with a link, and let Rooky, a rook with opinions, show you what to work on. It is a static site. There is no account, no server of ours and no database.

Live at https://zenif74.github.io/rookify/.

## Run it

```bash
npm ci
npm run dev          # http://localhost:5173/rookify/
npm run typecheck
npm test             # unit tests, some of them with the real engine
npm run build        # dist/, and it fails when the first load passes 200 kB of script
npm run e2e          # real games in Chromium, needs a build first
npm run puzzles      # finds more bundled puzzles (optional: seconds, workers)
node scripts/match.mjs 800 1200   # plays two levels against each other
```

Node 22.18 or newer.

## Where it is served from

One setting decides it: `BASE_PATH`, read in `vite.config.ts`.

| Address | Build |
| --- | --- |
| `zenif74.github.io/rookify/` | `npm run build` (the default is `/rookify/`) |
| the root of a site | `BASE_PATH=/ npm run build` |

`zenif74.github.io` is the game hub, so Rookify lives in a folder of it. On each push to `master`, the hub's workflow, `.github/workflows/pages.yml`, builds this folder, puts the result at `/rookify/` and deploys the whole site. `.github/workflows/rookify.yml` checks pull requests.

To move Rookify to a repository of its own named `rookify`, copy this folder to it, put [docs/standalone-pages.yml](docs/standalone-pages.yml) at `.github/workflows/pages.yml`, and set Settings, Pages, Source to GitHub Actions. The address stays the same. Remove `apps/rookify/` and its build step from the hub at the same time.

## How it is put together

| Folder | What is in it |
| --- | --- |
| `src/core` | Rules (chess.js), the Stockfish worker, levels, puzzles, storage |
| `src/coach` | The review, the motifs it can name, mistake patterns, Rooky's voice |
| `src/net` | Rooms: `protocol.ts` has the rules and no network, `room.ts` keeps two players together over PeerJS and `relay.ts` |
| `src/ui`, `src/pages` | Preact components, with the Lightsquare board in `ui/Board.tsx` |
| `scripts` | Copies the engine, checks the size, mines puzzles |

**The game loop.** A game is a list of moves. chess.js replays the list and is asked for everything else. Lightsquare gets a position and the legal targets, and reports what the player did.

**The computer.** 1600 and 2000 use Stockfish's own strength limit. That starts at 1320, so 800 and 1200 look only a few moves ahead and choose among several candidates with human-like noise. The numbers are a guide, not a measured rating.

**The review.** The engine looks at every position for up to a quarter of a second. Moves are graded by how much of the player's chance to win they gave away. The three cards name the best move, the biggest blunder and one missed tactic, and when a game had no blunder or no missed tactic, the card says so. Each mistake gets a kind, such as "knight left hanging on the queenside". The kind that turns up in the most recent games becomes the insight on the home screen, and its positions become puzzles.

**The bundled puzzles** are original. Stockfish played loose games against itself, and a position was kept when exactly one move won, checked again at depth 16.

## Friend games

The player who opens the room is the host. The host's browser keeps the only true state and checks every request with chess.js: illegal moves, moves out of turn and repeated messages are refused. The guest checks what it receives as well.

- **Direct connection.** PeerJS Cloud introduces the two browsers. After that the moves go over a direct WebRTC channel.
- **Backup connection.** Many school, office and hotel networks block that. So the same room is also open on six public Nostr relays, reached as ordinary encrypted web traffic (WebSocket on port 443). If the direct connection fails or drops, the game goes on there without anyone doing anything, and the room code stays the same. Every message goes to all six, so one working relay is enough. The messages are of a kind that relays pass on and do not store.
- **Privacy.** The relays see an address made from the room code and encrypted content, not the code or the moves. They do see the players' network addresses, as any website does.
- **Seats.** Each side keeps its seat in its own browser, so a refresh, a sleeping iPad or lost Wi-Fi leads back to the same game. A third visitor is told that the room is full. The host's page has to be open for the game to go on.
- **Limits of trust.** This is for friends. A host who rewrites the page's code can cheat, because there is no referee outside the two browsers.

**Networks that block the relays too.** Rookify says so and suggests a hotspot. You can also add a TURN relay of your own:

- for one device, on the Settings page;
- for everyone, in `public/config.json`:

```json
{ "peerServer": null, "relays": null, "iceServers": [{ "urls": "turn:relay.example.com:443?transport=tcp", "username": "name", "credential": "password" }] }
```

That file is public, and so is any password in it. Use one that you can replace. `peerServer` takes `{ "host", "port", "path", "secure" }` for a PeerJS server of your own. `relays` takes a list of `wss://` addresses to use instead of the built-in one (`src/net/relay.ts`), and `[]` turns the backup off. The relays are run by volunteers and can disappear; `node scripts/probe-relays.mjs` shows which ones still carry a game, and `LIVE=1 npx playwright test e2e/live.spec.ts` plays one over the real services.

## Performance and compatibility notes

The target is an older iPad in Safari with Low Power Mode on.

| Choice | What it protects |
| --- | --- |
| **Lightsquare moves pieces with a CSS transition** | A move is one style change. The browser does the slide, and no script runs for each frame. Low Power Mode slows script-driven animation, and there is none here. |
| **No canvas** | The board is a few dozen elements and one SVG for the squares. Nothing is redrawn while the board is at rest, and the pieces stay sharp at any size. |
| **Stockfish 19 lite, single-threaded** | The threaded builds need `SharedArrayBuffer`, which needs headers that GitHub Pages cannot send. This build needs none, and runs on iOS 16 and later. |
| **The engine is in a Web Worker** | The page stays responsive while the engine thinks. A test measures it: no gap on the main thread may reach 150 ms during a reply. |
| **Short searches** | At most 0.9 seconds for a move and 0.26 seconds for a position in a review, so the processor can rest. |
| **Lazy loading** | The first screen needs about 89 kB of script (33 kB gzipped). The engine (1.8 MB) is fetched on the Computer page or for a review, PeerJS on the Friend page, the coach with the review. The build fails above 200 kB. |
| **Preact in place of React** | The same components for a fraction of the script to download and parse. |
| **Reduced motion** | On iOS, Low Power Mode can also ask for reduced motion. Pieces then appear on their squares at once. Nothing in the game waits for an animation to end, so it plays the same when Safari skips one. |
| **Dark by default** | A dark page is easier on the eyes at night. The theme is a set of CSS variables, applied before the first paint, so nothing flashes and nothing is downloaded twice. The sun and moon button switches it, and Settings can follow the device. |
| **Few GPU layers** | No blur, no filters and no `will-change` in our styles. Lightsquare gives a layer to the squares and to the piece being dragged. |
| **A sleeping page** | iOS can stop a worker or a connection in the background. The engine has a watchdog and starts again, and a room reconnects when the page is shown. |
| **Safe storage** | If Safari refuses to save, for example with a full disk, the game goes on without saving. |

Browsers: Safari 16 and later (the lowest that Stockfish.js names), and current Chrome, Edge and Firefox.

**Tested** with Playwright in Chromium, at iPad and phone sizes and with reduced motion. It has not been tested in Safari on a real iPad.

## Credits

Lightsquare (MIT), chess.js (BSD-2-Clause), PeerJS (MIT), Preact (MIT). Chess pieces by Colin M.L. Burnett (BSD). Gabarito and Atkinson Hyperlegible Next (OFL).

Stockfish.js 19.0.2 (GPL-3.0) is copied unchanged from npm at build time and runs as a separate program in a worker. Its licence is served beside it, and its source is at https://github.com/nmrugg/stockfish.js/tree/v19.0.2.
