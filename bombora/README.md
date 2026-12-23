# BOMBORA: A Surfing Simulator

> This is a copy of the game's documents for reading. The source code and the playtest frames they mention are not in this repository, so commands such as `npm run dev` do not work here.

A keyboard-only 3D surfing game for the browser. One point break, one board, eight waves in three minutes, best three count. It aims for a golden-hour ocean on a desktop GPU and steps down to a 30 fps tier for an iPad 9.

![Riding](docs/screenshots/high-1280x800-ride.jpg)

## Play

Play it online at **https://zenif74.github.io/bombora/**. You need a keyboard.

To run it from the source you need Node 20.19 or newer and a WebGL2 browser.

```bash
npm ci
npm run dev
```

Or the production build, on port 4173:

```bash
npm run build && npm run preview
```

Press Enter for three minutes, or C for Class Mode: three waves in about 60 seconds. You start on the wave. Pump with W low on the face, drop with A, climb with D, and hold Shift when the barrel opens. The game shows the next key as you ride. Press F on the title to type a friend's four-digit wave code. Sound is off until you press M. Full list in [docs/CONTROLS.md](docs/CONTROLS.md).

Everything in `dist/` is static, so any file host can serve it. There is no backend, and nothing is fetched at runtime apart from the game's own files.

## Update the live site

The live site is a built copy in the `bombora/` folder of [Zenif74/zenif74.github.io](https://github.com/Zenif74/zenif74.github.io/tree/master/bombora). It does not follow this repository, so update it by hand after a change to the game or these documents:

1. Run `npm run verify`, which also builds `dist/`.
2. In the site's `bombora/` folder, replace `index.html` and `assets/` with the contents of `dist/`. Keep `cover.jpg`.
3. Copy `README.md`, `RELEASE.md`, `CREDITS.md` and `docs/` over the ones there. The frames in `artifacts/` are not copied.
4. Commit and push the site repository. The page changes a minute or two later.

## Commands

| Command | What it does |
|---|---|
| `npm run verify` | Typecheck, unit tests, build, e2e, headless perf budgets. Summary table, non-zero exit on failure |
| `npm run typecheck` / `test` / `build` / `test:e2e` | The single steps |
| `npm run playtest -- --round N` | Plays the game four ways and writes frames and traces to `artifacts/playtest/round-N` (needs a build). Add `--mode class` for Class Mode |
| `npm run screenshots` | Regenerates the 24 images in `docs/screenshots` (needs a build) |
| `npm run perf:headless` | Budget check on software rendering (needs a build) |
| `npm run perf:gpu` | Frame times on the real GPU, about 30 s (needs a build). Add `-- --scenes` for processor and frame time by scene |

The browser steps use Playwright's Chromium. On a new machine run `npx playwright install chromium` once.

## URL parameters

| Parameter | Effect |
|---|---|
| `quality=auto\|high\|mid\|low\|potato` | Quality for this visit. Not saved |
| `seed=<number>` | Fixes the wave sequence |
| `skipTitle=1` | Starts in the water |
| `autoplay=1` | The autopilot rides. Its scores are not saved |
| `stats=1` | Performance overlay on (same as P) |
| `debug=1` | Overlay plus one console line about the quality choice |
| `bench=1` | Rides for 10 s and writes the result to `data-bench` on `<html>` |
| `mode=class` | Class Mode, with `skipTitle` or `autoplay` |
| `mute=1` | Starts muted. Not saved |
| `webgpu=1` | Accepted and ignored. The game always uses WebGL2 |

## Manual iPad checklist

The iPad path has been tested only in an emulated context, so run this on the device before calling it iPad ready. Serve the build on your network with `npm run preview -- --host` and open the address it prints.

- [ ] Open the page on an iPad 9 in Safari, in landscape
- [ ] Connect a keyboard
- [ ] Press Enter: the game starts, silent. Press M: sound comes on
- [ ] Press P: the overlay says `low`
- [ ] Play a full 3 minutes: p95 stays near 33 ms (30 fps)
- [ ] Switch to another app and return: the game is paused, and Esc resumes it with sound
- [ ] No crash, reload or black screen during the session
- [ ] Repeat once in Low Power Mode: the render scale drops instead of the game stuttering

## Documents

[Status](docs/STATUS.md) · [Playtest](docs/PLAYTEST.md) · [Decisions](docs/DECISIONS.md) · [Performance](docs/PERF.md) · [Controls](docs/CONTROLS.md) · [Art direction](docs/ART_DIRECTION.md) · [Release](RELEASE.md) · [Credits](CREDITS.md)
