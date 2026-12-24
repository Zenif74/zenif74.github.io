# Status

**v1.1.0: four playtest rounds, the touch, beach and scoring upgrade (round 5), a clarity and Safari pass (round 6), and publishing, offline play and lessons (round 7).** Updated 2026-12-23. What changed and why is in [PLAYTEST.md](PLAYTEST.md).

The live copy at https://zenif74.github.io/bombora/ is built from this source on every push to `bombora-v1`, and the push fails if the live files differ. `npm run check:live` says the same from here.

## Works

- Playable on a touch screen alone: thumb buttons, touch prompts, a number pad for codes, pause and sound buttons, and no accidental zoom or scroll
- Full keyboard run: title, drop in, carve, pump, air, barrel, clean exit or wipeout, results, restart
- Three minutes and eight waves with Enter, or Class Mode with C: three waves in about 60 seconds
- Learn to Surf: six short lessons from the title with L, one skill each, no grades and no scores. All six fit in three minutes
- A device report, two taps from the title: a measured ten-second ride and one line to copy, with a verdict on how even the frames were. Nothing is sent
- One key to start and one to restart. The first visit shows one extra screen of 13 words
- Playable with the sound off, which is how a new save starts
- First air after about 4 s and first barrel after about 13 s for a player who follows the prompts
- A clear middle of the screen: on iPad sizes the HUD covers the rider in under 1% of moments, and no readout covers another (`npm run hud:audit`)
- Points for risk, and a cost for falling in the barrel: clean lips, late drops, depth in the barrel, barrel exits, close calls, and mixing moves
- One prompt at a time, pump timing beside the rider, a reason for every wipeout and every failed launch
- Grades with the points to the next one, a share line with a copy key, daily seed, saved bests for both modes
- A friend's four-digit wave code from the title with F, shown again on the results, with the best score on it
- Four quality tiers with automatic choice, manual override and dynamic resolution
- Plays without a network after one visit, and can go on an iPad's Home Screen. A new version replaces the saved one on the next visit
- Pause when the tab is hidden or the window loses focus, recovery from a lost graphics context, landscape prompt, audio unlock on first input
- Settings, reduced motion, optional autopilot assist, procedural audio

## Unproven

- **Frame rate on a real iPad, and Safari at all.** The browser suite passes in Playwright's WebKit, which is Safari's engine and not Safari. Budgets pass in software rendering, and on a desktop low does about the same work per frame as v1. Checklist in the README.
- **Touch on real glass.** Tested with emulated fingers in Chromium and WebKit. Thumb reach, button size, edge swipes and how Safari handles the gestures need a real iPad.
- **Offline from a real Home Screen.** It works in Safari's engine on a desktop, updates and damaged copies included. The icon, full screen, a start with Wi-Fi off and how long iPadOS keeps the copy need a real iPad. Five steps in the [README](../README.md#ipad-home-screen-checklist).
- **The sound mix.** Tests check starting, pausing and errors. Nobody has listened to it.
- **How a real teenager reacts.** Difficulty, grades, lessons and prompts were tuned with an autopilot, a beginner bot, a bot that follows the prompts and a bot that takes risks. None of them gets bored, distracted or annoyed.
- **How the controls feel.** Software rendering cannot show input delay.
- **How the motion looks.** Landing punch, score pops and prompts were judged from still frames and code.

## Known issues

- Wave codes from before 2026-12-23 give different waves now. Bests saved in a browser before then were earned under the old scoring.
- Pumping while tucked takes a second finger, or a quick hop off Tuck. The game allows 0.6 s without it.
- A slow reader, 0.6 s, gets the first air at about 12 s, not 4 s.
- Eight waves without a fall take about two and a half minutes, so a clean session ends before its clock does. The results now say how many seconds were left.
- On a phone-sized screen the pump meter shows colours without its word. iPads and desktops have both.
- The rider is hard to see behind the lip, where only a dark shape shows. That is about 3% of measured moments on high and mid.
- `?webgpu=1` does nothing. See Decisions.

## Next

1. Open Device report on a school iPad, twice, and look the second line up in [IPAD_TUNING.md](IPAD_TUNING.md). It names one change.
2. Watch five teenagers: one Class Mode run each, then one lesson. Pocket and Barrel are the lessons a clumsy player misses first.
3. Add one more prompt at the end of a missed Pocket or Barrel, once it is clear what real players do wrong there.

The rest of the iPad checklist is in the [README](../README.md#manual-ipad-checklist).

## Run

```bash
npm ci
npm run dev
```

Environment used: Linux, Node 22.22.1, npm 9.2.0, Playwright 1.66.1. Nothing was installed for the playtest and no dependency was added.

There are no TODO comments in the code.
