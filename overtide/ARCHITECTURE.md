# Overtide architecture

- **Files.** `index.html` is the whole game. It is joined by `tools/build.mjs` from `src/` (numbered sections) and `vendor/` (Three.js r170 subset, PeerJS 1.5.5). Nobody needs the build to play.
- **Rendering.** One `WebGLRenderer` (WebGL 2), one scene, one pass. The arena is a few merged meshes with vertex colors. One small toon shader (three light bands, rim on characters) has four variants: arena, floor, body, gear. Sun shadows, contact darkening and floor paint are baked at start into one 1024 px texture. No shadow maps, no post-processing.
- **Game states.** `App.state` is menu or playing, with an overlay for paused and results. `Game` holds the rules and announces events on `Bus`. Effects, sound, HUD and network listen.
- **Time.** One `requestAnimationFrame` loop. Rules run in fixed 1/60 s steps, at most 7 per frame. Drawing interpolates between steps.
- **Input.** Touch (Pointer Events, one job per finger), mouse, keyboard and the test API all become `press`, `steer` and `turn`, then one command per step. The last real input source picks the HUD.
- **Collision.** Every solid is an AABB. Players are boxes moved one axis at a time with step-up. Ramps are 12 thin steps. Shots are ray tests against the same boxes.
- **Bots.** Patrol, investigate, engage, respawn. A 1 m grid made from the colliders feeds A*. Sight checks run about 6 times a second, with a view cone, reaction time and aim error. Bots use the same commands as players.
- **Networking.** PeerJS data channel, 1v1, host-authoritative health, score, clock and spawns. Movement at 20 Hz with 100 ms interpolation. The host checks speed, walls, cadence, charge and line of sight, and rewinds up to 300 ms for the guest's shots. Nothing connects until Host or Join is pressed.
- **Performance.** Low profile by default on Apple touch devices: pixel ratio 1, no antialiasing. If frames stay slow for 2 s: fewer particles and no clouds, then render scale 0.75, then 0.6. If a low-profile device sits between 31 and 50 fps, it draws an even 30.
- **Tests.** `?test=1` adds `window.__game`. Suites are in `qa/`.
