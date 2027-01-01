# BOMBORA: A Surfing Simulator

A 3D surfing game for the browser, played on a keyboard or with two thumbs on an iPad. Five beaches full of people, one board, eight waves in three minutes, best three count. It looks its best on a desktop GPU and steps down to a 30 fps tier for an iPad 9.

![Riding](docs/screenshots/high-1280x800-ride.jpg)

## Play

Play it online at **https://zenif74.github.io/bombora/**.

To run it from the source you need Node 20.19 or newer and a WebGL2 browser.

```bash
npm ci
npm run dev
```

Or the production build, on port 4173:

```bash
npm run build && npm run preview
```

Press Enter for three minutes, or C for Class Mode: three waves in about 60 seconds. You start on the wave. Pump with W low on the face, drop with A, climb with D, and hold Shift when the barrel opens. The game shows the next key as you ride. Press F on the title to type a friend's four-digit wave code. Inside the barrel, hold Shift and S to go deeper for more points. Copy score on the results copies a link to the same waves for a friend. Sound is off until you press M.

New to it? Press L, or tap **Learn to Surf**, for six lessons of a few seconds each: pump, carve, pocket, launch, barrel, exit. They have no grades and never touch your best scores.

On a touch screen the same actions are buttons: Climb, Drop and Slow under the left thumb, Pump, Launch and Tuck under the right. Tap Friend's code for a number pad. A keyboard and the buttons work together, and the screen shows whichever you used last. Full list in [docs/CONTROLS.md](docs/CONTROLS.md).

### iPad Home Screen checklist

1. Open the address above in **Safari**. In Teams, Classroom or Chrome the page plays, but it cannot be added from there.
2. Wait for the title, tap Share, then **Add to Home Screen**, then Add.
3. Still on Wi-Fi, open the game **from the new icon** once and wait for the title. The icon keeps its own copy.
4. Turn Wi-Fi off, close the game, open it from the icon again: it should start full screen and play.
5. If it ever starts broken: in Safari, open `https://zenif74.github.io/bombora/?sw-reset` on Wi-Fi. It fetches a fresh copy and keeps the scores. For the icon, delete it and add it again, which starts its scores over.

Do step 3 again after a holiday, because iPadOS may clear what a site has saved.

Everything in `dist/` is static, so any file host can serve it. There is no backend, and nothing is fetched at runtime apart from the game's own files.

## Try it with students

[docs/PLAYTEST_KIT.md](docs/PLAYTEST_KIT.md) is a ten-minute test for a pair: one plays, one watches, then they swap. It has the sheet to fill in and the one question to ask. The results screen has **Copy session line** for the numbers. No accounts, and nothing is sent.

## Update the live site

Push to the branch `bombora-v1`. That is all:

```bash
git push
```

This source and the site share one repository, [Zenif74/zenif74.github.io](https://github.com/Zenif74/zenif74.github.io). The branch `bombora-v1` holds the source. The branch `master` holds the site: the hub, and the built game with these documents in `bombora/`. Never edit that folder. [publish.yml](https://github.com/Zenif74/zenif74.github.io/blob/bombora-v1/.github/workflows/publish.yml) runs on each push:

1. It types, tests and builds from a clean checkout, puts the result in `bombora/`, and follows every link of the hub, Port Valor and BOMBORA. A dead link or one that starts with a slash stops it.
2. It commits `bombora/` to `master` and starts [pages.yml](https://github.com/Zenif74/zenif74.github.io/blob/master/.github/workflows/pages.yml), which deploys the whole site through the `github-pages` environment.
3. It builds the source again and fails unless every live file is the same.

There is no key and no secret, because a workflow may write to its own repository. Port Valor is a separate repository with its own Pages site, so no deploy here can remove it. A failed run shows as a red cross on the commit and in the [Actions tab](https://github.com/Zenif74/zenif74.github.io/actions), and the live site keeps the last good version.

Settings this depends on, all made once: in the repository's Settings, Pages, the source is **GitHub Actions**. The `github-pages` environment allows the branch `master`.

Without GitHub's computers, from this folder and with the site cloned in `~/site` (or `--site <folder>`):

```bash
npm run publish -- --push
```

```bash
npm run check:live -- --wait 600
```

The first builds, checks, commits and pushes the site. Without `--push` it stops after the commit. The second fails unless the live site is this source. `VERSION` and a tag in `index.html` name the build, from its contents.

## Commands

| Command | What it does |
|---|---|
| `npm run verify` | Typecheck, unit tests, build, Safari audit, doctor, e2e in Chromium and WebKit, HUD audit, headless perf budgets. Summary table, non-zero exit on failure |
| `npm run doctor` | Can this computer run the browser checks? Names what is missing after a Playwright update and prints what to type. Changes nothing |
| `npm run typecheck` / `test` / `build` / `test:e2e` | The single steps |
| `npm run playtest -- --round N` | Plays the game four ways and writes frames and traces to `artifacts/playtest/round-N` (needs a build). Add `--mode class` for Class Mode, `--touch` for an autopilot pass with the thumb buttons on screen |
| `npm run hud:audit` | How often the HUD covers the rider or itself, and how far the rider stands out, by screen size and tier (needs a build) |
| `npm run screenshots` | Regenerates the 34 images in `docs/screenshots` (needs a build) |
| `npm run pacing` | Rides 60 seeds with nine stand-in players and prints scores, grades and the time to the first air and barrel. No browser |
| `npm run safari:audit` | Fails when a shipped file needs more than Safari 15.4 (needs a build) |
| `npm run publish` | Builds and copies the game into the site repository, by hand. `-- --push` puts it online |
| `npm run check:site` | Follows every link and file reference of the hub and each game. Fails on a dead one, or one that starts with a slash |
| `npm run check:live` | Fails when the live site is not what this source builds |
| `npm run perf:headless` | Budget check on software rendering (needs a build) |
| `npm run perf:gpu` | Frame times on the real GPU, about 30 s (needs a build). Add `-- --scenes` for processor and frame time by scene, and `--touch` with it to show the thumb buttons on low |

The browser steps use Playwright's Chromium, and the e2e step also its WebKit. On a new machine run `npx playwright install chromium webkit` once. On Linux, WebKit may also ask for `sudo npx playwright install-deps webkit`. Without administrator rights the missing libraries can be put into Playwright's own folder, which is how the computer that made this is set up: `libavif16`, `libgav1-2`, `libmanette-0.2-0`, `libevent-2.1-7t64` and `libhidapi-hidraw0` went into `~/.cache/ms-playwright/webkit-2413/minibrowser-wpe/sys/lib`. An update of Playwright brings a new folder without them. Then `npm run doctor` says so and prints the commands. `npm run test:e2e -- --project webkit-ipad` runs only that part.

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
| `sw-reset` | Removes the saved offline copy, fetches a new one and keeps the scores. For a copy that no longer starts |
| `webgpu=1` | Accepted and ignored. The game always uses WebGL2 |

## Manual iPad checklist

The iPad path has been tested only in an emulated context, so run this on the device before calling it iPad ready. Serve the build on your network with `npm run preview -- --host` and open the address it prints.

- [ ] Open the page on an iPad 9 in Safari, in landscape
- [ ] Without a keyboard: tap Paddle out. The game starts, silent, with buttons in both corners. Tap the speaker: sound comes on
- [ ] Ride a full wave with two thumbs: Climb and Pump at the same time, slide from Climb to Drop, hold Tuck in a barrel
- [ ] Try to zoom with a pinch and a double tap, and to pull the page down: nothing moves
- [ ] Put a thumb on Climb and slide in from the left edge of the glass: Safari does not go back a page
- [ ] Hold a button for three seconds: no magnifier and no text selection
- [ ] Tap Settings, change something, tap back: no button stays lit
- [ ] Turn the iPad upright: the game pauses and asks for landscape. Turn it back: it is still paused, not lost
- [ ] With the side switch or Control Center on silent, tap the speaker: note whether you hear sound
- [ ] If the school has an iPad on iPadOS 15, open the page there too: it should reach the title
- [ ] Tap Friend's code and enter four digits: the iPad's own keyboard stays away
- [ ] Connect a keyboard and press any game key: the buttons go away. Touch the screen: they come back
- [ ] Tap Learn to Surf or Settings, then Device report. After ten seconds, copy the line it shows and keep it: it says the frame rate, how even it was, the quality and the Safari version. [docs/IPAD_TUNING.md](docs/IPAD_TUNING.md) turns it into one change
- [ ] Press P: the overlay says `low`
- [ ] The five steps of the [Home Screen checklist](#ipad-home-screen-checklist), then a Class Mode run with Wi-Fi off
- [ ] Play a full 3 minutes: p95 stays near 33 ms (30 fps)
- [ ] Switch to another app and return: the game is paused. Keep surfing resumes it, with sound if it was on
- [ ] No crash, reload or black screen during the session
- [ ] Repeat once in Low Power Mode: the render scale drops instead of the game stuttering

## Documents

[Status](docs/STATUS.md) · [Playtest](docs/PLAYTEST.md) · [Playtest kit](docs/PLAYTEST_KIT.md) · [Decisions](docs/DECISIONS.md) · [Performance](docs/PERF.md) · [iPad tuning](docs/IPAD_TUNING.md) · [Controls](docs/CONTROLS.md) · [Art direction](docs/ART_DIRECTION.md) · [Release](RELEASE.md) · [Credits](CREDITS.md)
