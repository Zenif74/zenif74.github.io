# Overtide progress

Version 1.0.0, 2 January 2027. Current phase: final verification done, published. No failing tests.

## Done

One arena (Lock Seven), two crews, two kinds of gear, three bots with three difficulty levels, touch and keyboard/mouse input, three-minute matches with results and rematch, settings and accessibility options, adaptive quality, diagnostics and benchmark, 1v1 multiplayer with bot fallback, recovery from a lost graphics context, test API, name and brand.

## Test results

Browser: headless Chromium 159 on Linux with software graphics. "Touch" means emulated touch. Nothing here was run on an iPad or in Safari.

| Suite | Result | What it covers |
| --- | --- | --- |
| `qa/single.mjs` | Passed, 91 of 91 | Menu, one-click start, mouse and keyboard, no pointer lock, multi-touch, hit areas, orientation, rules, settings, offline from a server and from a file, 7 matches in a row, lost context, hidden page, test mode, no WebGL |
| `qa/multi.mjs` | Passed, 32 of 32 | Two browsers on one computer through a local signaling server: playing, and separately failures and bot fallback |
| `qa/adapt.mjs` | Passed, 3 of 3 | Quality steps 1, 0.75, 0.6, with normal game speed |
| `qa/fullmatch.mjs touch`, `mouse` | Passed, 3 of 3 each | A whole real-time match with real browser input, then Play again |
| Live site | Passed | The published file is byte for byte the tested one. Menu, mouse match, emulated touch match, the library page, no console errors from the game, no outside requests in a bot match |
| Live 1v1 | Passed | Two browsers on one computer opened the live page, met through the public PeerJS server with the published settings, started a match and saw each other move |

After a last change to the tops of low walls, everything ran again except settings, no-lock, `adapt.mjs`, the two whole matches and the slowed benchmark, which that change does not touch.

## Benchmark

Arena Lock Seven, 3 bots, seed 4242, fixed camera path, 5 s warm-up, 60 s measured, 1024 x 768, pixel ratio 1, low profile. Run `node qa/perf.mjs`, `node qa/perf.mjs 6` for a 6 times slower processor, or Settings, Run benchmark on a device.

| | Software graphics on a server | Same, processor slowed 6 times |
| --- | --- | --- |
| Average fps | 53.4 (53 to 57 over three runs) | 29.8 (26.5 before the even 30 fps pacing was added) |
| Frame time, p50 / p95 | 16.7 / 33.3 ms | 33.3 / 33.4 ms (33.4 / 50 before) |
| Render scale | 1 | 1 |
| Draw calls, average / most | 18 / 36 (limit 150) | same scene |
| Triangles, average / most | 8,000 / 10,250 (limit 80,000) | same scene |

These numbers do not predict an iPad. The draw call and triangle budgets do carry over, because every device draws the same scene.

## Definition of done

| # | Requirement | Result | Evidence or what is missing |
| --- | --- | --- | --- |
| 1 | Menu without errors | Passed | `single.mjs` desktop, touch, offline |
| 2 | Whole bot match with touch | Passed | `fullmatch.mjs touch`, emulated touch |
| 3 | Whole bot match with keyboard and mouse | Passed | `fullmatch.mjs mouse` |
| 4 | Single-player needs no outside requests | Passed | One request, network cut |
| 5 | Results, restart, return to menu | Passed | `single.mjs` rules, stability |
| 6 | New players understand the controls quickly | Unverified | Built-in hints and a guide exist. No new player has tried them |
| 7 | Clear, consistent feedback | Passed | Checked events and screenshots. Sound was not listened to |
| 8 | Characters readable | Passed | Screenshots, also in gray |
| 9 | Toon lighting visible | Passed | Screenshots |
| 10 | Recognizable original identity | Passed | Separate reviewer named the tide gauge, crew shapes and lock setting |
| 11 | Readable at 1024 x 768 | Passed | Screenshots |
| 12 | Pause or leave freely | Passed | `single.mjs` desktop, touch |
| 13 | Rendering budgets measured | Passed | Table above |
| 14 | No growth over repeated matches | Passed | 7 matches, all counts flat |
| 15 | Lost graphics context handled | Passed | `WEBGL_lose_context` |
| 16 | Test mode restricted | Passed | No test API without `?test=1` |
| 17 | 1v1 works and stays in sync | Passed | Two browsers on one computer, with a local signaling server and with the public one |
| 18 | Failure and bot fallback | Passed | `multi.mjs fail` |
| 19 | Multiplayer needs documented | Passed | README, top of `index.html` |
| 20 | All files included | Passed | This folder |
| 21 | Launch instructions accurate | Passed | Served and opened from a file in Chromium |
| 22 | Limits documented | Passed | Below |
| 23 | Open iPad items listed | Passed | Below |

## Known limits

- 1v1 between two separate devices or networks, TURN and school networks are Unverified. The public PeerJS server worked on 2 January 2027, but nobody guarantees it.
- The 1v1 host decides hits and score, so a host who edits their own copy could cheat. A room code is a convenience, not a password.
- Reloading the page needs the network again: there is no offline cache. Once loaded, bot matches need nothing.
- Phones in portrait show a "turn your device" message.
- No trademark check was done on the name. A font called Overtide exists.

## To check on a real iPad (6th generation)

| Check | Why it could not be tested here | How |
| --- | --- | --- |
| 25 to 30 fps and even pacing | Needs the A10 graphics chip | Settings, Run benchmark, after 10 minutes of play |
| Move, look and fire at once | Emulated touch is not Safari touch | Hold all three for a minute |
| Thumb comfort | Needs hands | One whole match, holding the iPad |
| Memory | 2 GB and Safari's own limits | Five matches in a row, no reload |
| Return from background | Safari may drop the graphics context | Home button for a minute, then return |
| Sound after the first tap, silent switch | Safari audio rules | Listen |
| School network | Needs that network | Host and join on two iPads |
