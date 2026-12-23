# Decisions

All dated 2026-12-22, except the last.

| Decision | Alternatives | Why |
|---|---|---|
| Git repository created here, on branch `bombora-v1` | Wait for a worktree | The folder was empty and not a repository. No `main` exists, so none was touched |
| `tsx` runs the tools | Node's own TypeScript support | The system Node 22 is built without it |
| `src/game` is free of three.js | Game objects that own meshes | Whole sessions run in Node, so tuning and unit tests take seconds |
| World drawn in the wave's frame, water scrolls past | Move everything along the beach | Numbers stay small and the best mesh density stays at the crest |
| One wave mesh including the tube interior | Separate inner tube mesh, as the brief suggested | No seam, no z-fighting, one draw call |
| Rideable face is 1.35 × the quoted height | Equal heights | Surfers quote less than the face, and 1.2 m needs room to turn |
| The next wave comes about 4 s after a ride ends (changed below) | 15 to 40 s of waiting | Eight waves must fit in three minutes. Counting the ride, arrivals are still 15 to 40 s apart |
| No wave starts after 3:00, but a ride in progress may finish | Hard stop | Cutting the last set wave short feels like a bug. Sessions end by about 3:05 |
| Barrel zone only on waves above 1.55 m; the last wave is always hollow, 3.5 m, 25 s | Barrels on any wave | Small tubes put the camera through the lip |
| Holding R gives up the current wave and keeps its score | Restart the session | The brief says back to paddle-out |
| Constants in `config/scoring.ts`, rules in `game/scoring.ts` | One file | The brief names both |
| MSAA canvas on low and potato, FXAA on mid and high | FXAA everywhere | MSAA is cheap on tile GPUs and keeps low at one pass |
| ACES and FXAA share one pass | Two passes | Saves a full-screen target |
| iPad with 8 or more cores gets mid, otherwise low | Model lookup | Safari hides the model, and M-series iPads report 8 or more |
| The startup benchmark can only lower the tier | Let it raise too | A short test on a cool device flatters it |
| Render scale also rises when p95 sits on target | Only below 80% of target, as in the brief | With vsync a frame never measures shorter than the refresh, so scale would never recover |
| Slow motion is 0.3 s for airs over 0.5 s, 0.4 s for airs over 1.1 s | One value | The brief gives both numbers |
| Frame time is clamped to 1/30 s | Catch up with more steps | From the brief. Below 30 fps the game slows slightly and never jumps |
| Code-built skinned figure | CC0 rig | No download or license question, and it poses straight from physics |
| Blob shadow in the water shader | Decal mesh | Follows the curved face without z-fighting |
| Lambert rider on low and potato | Standard everywhere | Cheaper, and the difference is hard to see at that size |
| Assist and `?autoplay=1` scores are not saved | Save everything | The best score should be the player's |
| The water clock restarts with each session | Let it run from page load | The time spent on the title changed the ripples, and so the score, for the same seed |
| URL parameters are never saved | Save them | A test link should not change someone's settings |
| Screenshots are JPEG | PNG | 2 MB instead of 18 MB |
| Extra files: `render/world.ts`, `uniforms.ts`, `noise.ts`, `ui/dom.ts`, `core/mathx.ts` | Stay on the suggested tree | Shared code needed a place |
| Difficulty and grades are set from a beginner bot, not the autopilot | Keep tuning to the autopilot | The autopilot never makes a new player's mistakes. See `docs/PLAYTEST.md` |
| Wave one starts on the drop | Paddle first | A new player was standing after 5.6 s, now 0.7 s. Paddling and taking off still open every later wave |
| Gaps shortened: next wave opens in 1 to 2 s, a wipeout costs 1.3 s | 4 s and 3 s | Dead air was 25% of a run on autopilot, now about 10% |
| Held turns settle at a steep climb or drop | Let the board spin | A held key turned new players back into the break |
| The wave pushes a rider who falls behind | Leave them to be caught | Steering was punished more than doing nothing |
| D always exits over the top once the prompt is up | Physics decides | Following the prompt worked on 9 of 107 waves |
| Class Mode is extra: three waves, own best score, same scoring | Shorten the main session | The three-minute session is the better game with more time |
| No countdown in Class Mode, only the wave number | A 60 s clock | No pressure timers. Waves are sized so it ends in about a minute |
| Class Mode uses the day's waves | Random waves | People at one table can compare scores |
| Muted until M is pressed, for new saves only | Sound on | Classrooms. Existing saves keep their setting |
| Losing window focus pauses | Only pause when hidden | A glance at another window cost a wave |
| Share line is a sentence, random seeds have at most four digits | `BOMBORA\|seed\|score\|grade` | It can be said across a table |
| The hidden rider is drawn as a dark shape | Move the camera, or fade the lip | The camera would lose the line ahead, and a faded lip would lose the best-looking part |
| Low has 420 particles, was 160; potato 160, was 80 | Keep them | Still one draw call, and far inside the budget |
| A friend's code starts in Class Mode, C switches | Put the mode in the code, or ask | The digits stay four, and the share line says the mode |
| Daily seeds have four digits, were six | A longer code for the daily | One kind of code to type. The daily waves changed once, on 2026-12-22 |
| HUD text changes at most ten times a second | Every frame | It was the largest extra cost on low. The owner's rule: low-end school iPads come first |
| The wake lies on the slope of the breaking wave, without the chop | The exact slope | It moves the wake by 4 mm at most and removes most of the wave maths on low |
| Desktop speed is judged at 1080p | 1440p | That is the owner's monitor |
| The coach sets up one air on every wave, also for a player who knows the basics | Go quiet for good after a few pumps | Nobody was told to go up, so airs were rare. After the air it is quiet again |
| Space can be held on the way up and launches at the lip | Only a press at the lip counts | At 0.35 to 0.6 s of reading time, a press at the lip comes too late |
| An air still needs 22 km/h | 18 km/h | It gave slow readers more airs, but a unit test guards the rule and the target was met without it |
| The live site is a built copy in another repository, with a copy of these documents, updated by hand (2026-12-23) | Publish the source, or automate it | Nobody has decided to publish the source. The steps are in the README |

## Cut

- **WebGPU experiment.** `?webgpu=1` is accepted and ignored. It would mean a second set of shaders.
- **Planar reflection on high.** The sky cube and sun path already sell the water.
