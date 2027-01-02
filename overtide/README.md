# Overtide

Win before the water does. An original first-person 3D arena game for iPads and computers: three-minute matches against bots, offline, or 1v1 with a room code.

- **Play:** https://zenif74.github.io/overtide/
- **Play a copy:** open `index.html` in a desktop browser, or run `python3 -m http.server 8080` in this folder and open http://localhost:8080/. An iPad needs a web address, because the Files app only previews HTML.
- **Change it:** edit `src/`, then run `node tools/build.mjs`. That joins `src/` and `vendor/` into `index.html`, the only file players load. No packages are needed for that.
- **Multiplayer settings:** the `NETWORK_CONFIG` block near the top of `index.html` (source: `src/00-network-config.js`).

## Multiplayer for a class

1. Player 1 presses Host room and reads out the 5-character code. Player 2 presses Join room and types it. Player 1 presses Start match.
2. **Signaling** introduces the two devices. The default is the free public PeerJS server, which can be slow or down. To run your own: `npx peerjs --port 9000 --path /overtide`, then set `host`, `port`, `path` and `secure`.
3. **HTTPS.** When the game page is on https, the signaling server must be too (`secure: true`).
4. **ICE** is the list of helpers the devices use to find a route to each other (`iceServers`). A STUN server tells each device its public address.
5. **TURN** relays the whole match when the network blocks direct connections, as many school networks do. None is included, because it costs money and needs a login. Ask the network team for one, then add `{ urls: 'turn:…', username: '…', credential: '…' }` to `iceServers`. Everyone who opens the page can read that login, so use short-lived ones.
6. **Firewall.** Allow https/wss to the signaling host, UDP 19302 to the STUN host, and the TURN server's ports (usually 3478 UDP and TCP, or 5349 TLS). Devices on the same Wi-Fi also need "client isolation" off, or a TURN server.

If a connection fails, the game says so within five seconds and offers a bot match.

## Documents

[Architecture](ARCHITECTURE.md), [test results and known limits](PROGRESS.md), [name and brand](BRAND.md), [libraries and licenses](vendor/README.md). Tests are in `qa/`: `node qa/single.mjs`, `node qa/multi.mjs`, `node qa/perf.mjs`, `node qa/adapt.mjs`, `node qa/fullmatch.mjs touch`. They need Playwright, and `multi.mjs` also needs the `peer` package.
