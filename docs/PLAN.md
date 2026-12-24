# BOMBORA: build plan

This is the original plan, kept as a record. One detail changed: the soft shadow under the board is drawn on every tier. For the current state see [STATUS.md](STATUS.md).

## Milestones

- [x] **M0** scaffold: Vite, TypeScript, Three.js, canvas, loop, quality detection, stats overlay, Playwright, `npm run verify`
- [x] **M1** sky, ocean, camera, input, board on flat water
- [x] **M2** wave model, breaking wave, takeoff, ride, carve, pump, wipeout, scoring
- [x] **M3** airs, barrel cam, combo and flow, session and results, HUD, audio, autopilot
- [x] **M4** visual pass: foam, glitter, environment, surfer animation, camera, high-tier post, screenshots
- [x] **M5** low-tier optimisation, dynamic resolution, iPad simulation, context loss, visibility, memory
- [x] **M6** menus, settings, onboarding, accessibility, docs, final verify, `RELEASE.md`

## Budgets

| Tier | Target | FPS | Render scale | DPR cap | Draw calls | Triangles | Texture MB | Post | Shadows |
|---|---|---|---|---|---|---|---|---|---|
| High | RTX 3080 desktop | 60-120 | 1.0 | 2 | <150 | <400k | <256 | ACES + FXAA + bloom | blob |
| Mid | iPad Air M1, laptop iGPU | 60 | 0.75-1.0 | 1.5 | <100 | <200k | <128 | ACES + FXAA | none |
| Low | iPad 9 (A13, 3 GB) | 30 | 0.5-0.65 | 1.5 | <60 | <80k | <48 | ACES only | none |
| Potato | older iPad | 30 | 0.4-0.5 | 1.5 | <40 | <40k | <32 | none | none |

JS < 1.5 MB gzipped. Assets < 8 MB low, < 25 MB high.

## Approach

1. The simulation (`src/game`) has no Three.js dependency. It runs in Node, so whole sessions can be simulated in unit tests and tuned without a browser.
2. One analytic wave surface is written twice, in TypeScript for physics and in GLSL for rendering, with the same constants. The ocean grid, hero wave and board all sample it, so they agree.
3. The world is drawn in the frame of the wave. The crest stays near z = 0 and the water streams past it.
4. Every milestone ends with `npm run verify` and a commit.
