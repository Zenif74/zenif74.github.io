# BOMBORA

Browser surfing game for a keyboard or an iPad touch screen. Vite 8, TypeScript 7, three.js 0.188 (`WebGLRenderer`, WebGL2). No framework, no physics engine, no external assets. Versions are pinned.

## Commands

- `npm run dev`, `npm run build`, `npm run preview` (port 4173)
- `npm run verify`: everything below, with a summary table. Run it before every commit that changes behaviour
- `npm run typecheck`, `npm test`, `npm run test:e2e`, `npm run perf:headless`
- `npm run playtest -- --round N [--mode class]`: autopilot, scripted keys, no input and beginner bot, into `artifacts/playtest/`. Findings go in `docs/PLAYTEST.md`
- `npx tsx tools/air-check.ts`: how often a launch flies, by speed and place on the face
- `npx tsx tools/font.ts`, `tools/art.ts`, `tools/icons.ts`: draw the typeface, the crowd sheet and the Home Screen icons again after a change
- `npm run pacing`: 60 seeds with stand-in players, no browser. Run it after any change to waves, physics or scoring
- `npm run hud:audit`: how often the HUD covers the rider or itself, and how far the rider stands out, per screen size and tier. Part of verify
- `npm run screenshots`: regenerate, then look at the images
- `npm run safari:audit`: no syntax or interface newer than Safari 15.4 in `dist/`. The e2e suite also runs in WebKit as an iPad (`--project webkit-ipad`). Both part of verify
- A push to `bombora-v1` deploys: `.github/workflows/publish.yml` builds, commits `bombora/` to `master` and checks the live files. `npm run publish` does it by hand, `-- --push` puts it online, `npm run check:live` compares the live site with this source, `npm run check:site` follows every link of the site
- `npm run doctor`: whether the browsers can start here. Run it after any Playwright update
- `npm run perf:gpu`: the only script that may use the real GPU, under 60 s. With `-- --scenes`, processor and frame time by scene, for one or more builds

E2E, perf and screenshots serve `dist/`, so build first. One Playwright browser at a time.

## Budgets (peak, enforced by perf:headless)

| Tier | Calls | Triangles | Texture MB | FPS |
|---|---|---|---|---|
| high | 150 | 400k | 256 | 60 |
| mid | 100 | 200k | 128 | 60 |
| low | 60 | 80k | 48 | 30 |
| potato | 40 | 40k | 32 | 30 |

JS under 1.5 MB gzipped.

## Rules

- `src/game` never imports three.js. It is deterministic at a fixed 60 Hz and runs in Node.
- `src/game/wave.ts` and `src/shaders/wave.glsl` are the same surface written twice. Change both together.
- World frame: crest near z = 0, +x is down the line, +z is out to sea. The camera and rider stay near the crest and the water scrolls by `wave.flow`.
- `InputState` is the only input to physics. Keys, touch buttons and the autopilot all write to it, with no other access.
- Readouts sit on `--plate`. Nothing goes in the middle of the screen except the pump meter.
- Every prompt exists twice, for keys and for thumbs. A changed lesson must still pass on all 12 waves in `tests/unit/lessons.test.ts`. Key names in button labels go in brackets, and touch mode hides them.
- `src/shaders/profile.glsl` is shared by the wave sheet and its torn lip. The joints in `breakingWave.ts` repeat its numbers.
- `?place=neon` holds one beach. A new place needs a palette, a layout and people in it on every tier, or `tests/unit/places.test.ts` fails.
- Use `event.code`. Keys are defined in `src/config/controls.ts`.
- No allocation per frame: use scratch vectors and pooled particles.
- Everything made on the GPU is disposed when quality changes or the context is lost.
- Low and potato: one render pass, no post, no `backdrop-filter`.
- URL parameters never write to the save. `quality.ts` owns tiers and dynamic resolution.
- GLSL files are imported with `?raw`; the `OUTPUT` line is replaced by `output.glsl`.
- No console output without `?debug=1`. The e2e tests fail on any console warning.
- No TODO without a line in `docs/STATUS.md`. Record choices in `docs/DECISIONS.md`.
- This branch is public. No names, email addresses or local paths in files or commits. Never push the tag `history-before-github`.
- A setting changed for an iPad follows a row of `docs/IPAD_TUNING.md`, and its "Now" column changes with it.
- No real brands, people or surf spots. No unlicensed assets.

## File map

- `src/main.ts`: the `Game` class. Boot, flow, frame, lifecycle, `window.__surf` test hooks
- `src/config/`: title, controls, quality tiers, scoring constants, the five places with their palettes and the shuffled `Tour`
- `src/core/`: loop, input, audio, frame pacing, save, device detection, renderer, rng, math
- `src/game/`: session state machine, lessons (which only watch the session), wave, physics, surfer, scoring, camera, autopilot
- `src/render/`: world, ocean, breaking wave with its torn lip, foam, sky, surfer, environment (the beach and its crowd), post, noise. `scenery/` builds the places: `builder.ts`, `props.ts`, `layout.ts`
- `src/shaders/`: GLSL
- `src/sw.js`, `src/core/offline.ts`: the offline copy. `tools/build-id.ts` writes the file list and build name into it. Only listed files of `/bombora/` are ever cached
- `public/`: manifest and icons, drawn by `tools/icons.ts`
- `src/assets/`: the typeface and the crowd sheet, both made by our own tools
- `src/ui/`: `art.ts` (logo, mascot, icons), HUD, menus, settings, onboarding, touch controls, styles
- `tests/unit`, `tests/e2e` (`base.ts` fixtures, `hand.ts` fingers, `prompts.ts` a player who does what the screen says)
- `tools/`: verify, perf report, doctor, screenshots, playtest harness, beginner bot, ace bot, skilled bot, HUD audit, pacing, shared browser helper
- `docs/`: status, playtest, playtest kit, iPad tuning, decisions, perf, controls, art direction, plan
