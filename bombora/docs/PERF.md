# Performance

Measured again on 2026-12-23, after playtest round 4, with `npm run perf:headless` and `npm run perf:gpu`, seed 1, autopilot riding, on a quiet computer. Calls, triangles and texture memory are the peak over a whole session, including barrels, airs and wipeouts. Texture memory is calculated from sizes and formats, and includes render targets and the canvas.

## Real GPU: RTX 3080, headless Chromium

| Tier | Resolution | Calls | Triangles | Texture MB | Avg ms | p95 ms | Notes |
|---|---|---|---|---|---|---|---|
| high | 1920×1080 | 18 / 150 | 194.8k / 400k | 46.9 / 256 | 0.4 | 0.5 | vsync off |
| high | 2560×1440 | 18 / 150 | 194.8k / 400k | 79.2 / 256 | 0.6 | 0.5 | vsync off. Round 3 noted a p95 of 5.8 once. It only came back with every processor core busy, see below |
| low, 1× screen | 702×526 | 12 / 60 | 38.5k / 80k | 13.0 / 48 | 31.3 | 35.7 | vsync off, 30 fps cap. The timer is uneven in this mode |
| low, 2× screen like an iPad | 1053×789 | 12 / 60 | 38.5k / 80k | 28.9 / 48 | 33.3 | 33.4 | normal vsync, 30 fps cap, 10 s with `?bench=1` |

The times are intervals between animation frames, not GPU timer readings. With vsync off the browser may queue frames, so read the high-tier rows as "far inside 16.7 ms", not as an exact GPU cost.

Automatic quality picked `high` on this machine, with a startup benchmark of 1.95 ms.

### By scene, round 4

`npm run perf:gpu -- --scenes`, 1.5 s per scene. Low is the mean of two runs, high is one run. Processor time covers the page, the browser and its GPU process. "Before" is round 4 before its two speed fixes.

| Scene | Low, 1080×810 at 2x, processor ms per frame: v1 / before / now | High, 1920×1080, p95 ms: v1 / before / now |
|---|---|---|
| Title | 2.5 / 2.8 / 2.2 | 0.7 / 0.7 / 0.4 |
| Ride | 3.4 / 5.1 / 3.6 | 0.7 / 0.9 / 0.5 |
| Barrel | 3.2 / 4.4 / 2.8 | 0.7 / 1.0 / 0.4 |
| Air | 2.7 / 3.6 / 2.2 | 0.7 / 0.7 / 0.4 |
| Wipeout | 2.9 / 2.9 / 2.4 | 0.7 / 0.7 / 0.4 |
| Results | 2.1 / 2.6 / 2.1 | 0.7 / 0.7 / 0.4 |

One low run differs from the next by up to about 0.7 ms, so a ride now costs about the same as in v1, and the other scenes the same or a little less.

Two things were fixed. The HUD was redrawn every frame: change 4 put a moving meter in it and change 9 a number that changed on every frame. Now moving parts have their own layers, the score changes ten times a second, the labels three times, and low has tighter text shadows. And the wake took over half of the game's script time on low. It now uses the slope of the breaking wave without the chop, and the wave function behind it went from 0.49 to 0.11 ms per drawn frame. The rider shape behind the lip (change 12) costs about 0.03 ms on desktop and stays.

The measurements made during round 4 are in [PLAYTEST.md](PLAYTEST.md), sections 17 and 19.

With every core busy, p95 at 1440p was 4.4 to 5.2 ms for v1 and 5.6 to 7.1 ms for round 3. On a quiet machine it was 0.8 to 0.9 and 0.9 to 1.0 ms. These are from round 4, before the wake fix.

## Budget check: software rendering

| Tier | Context | Resolution | Calls | Triangles | Texture MB | Avg ms | p95 ms |
|---|---|---|---|---|---|---|---|
| high | 1280×800 | 1280×800 | 18 / 150 | 194.8k / 400k | 25.9 / 256 | 388 | 400 |
| mid | 1180×820 | 1180×820 | 13 / 100 | 78.8k / 200k | 20.8 / 128 | 228 | 250 |
| low | 1080×810 | 702×526 | 12 / 60 | 38.5k / 80k | 13.0 / 48 | 62 | 67 |
| potato | 1024×768 | 512×384 | 12 / 40 | 26.4k / 40k | 7.1 / 32 | 33 | 33 |

These run on the CPU, so the times say nothing about a real device. Only the budgets are asserted.

## Not measured

No iPad, and no integrated GPU. The low tier is well inside its budgets, but 30 fps on an iPad 9 is an expectation until the checklist in the README is run.

## What keeps it cheap

- About 12 to 18 draw calls: one mesh each for sea, wave, sky, land, rider and board, two for the rider's shape behind water, and pooled particles.
- Low and potato draw straight to the canvas in one pass.
- HUD parts that move have their own layer and move by transform. HUD text changes at most ten times a second.
- Dynamic resolution follows p95 frame time, not the average.
- The 30 fps cap skips renders. The simulation always steps at 60 Hz.
- JavaScript is about 671 kB, 180 kB gzipped. There are no asset files.
