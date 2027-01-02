# Status

**v1.3.0: four playtest rounds, the touch, beach and scoring upgrade (round 5), a clarity and Safari pass (round 6), publishing, offline play and lessons (round 7), and a deploy on every push, a sturdier offline copy, a kit for the first real players (round 8), and five beaches, an easier launch, a barrel on every wave and a new look (round 9), a barrel that teaches depth, phone screens and a challenge link (round 10), and waves that differ and a Flow bar that talks (round 11).** Updated 2027-01-01. What changed and why is in [PLAYTEST.md](PLAYTEST.md).

The live copy at https://zenif74.github.io/bombora/ is built from this source on every push to `bombora-v1`, and the push fails if the live files differ. `npm run check:live` says the same from here.

## Works

- Five beaches that take turns in a random order: Flamingo Beach, Neon Strip, Volcano Cove, Carnival Pier and Penguin Point. Each is laid out anew on every visit. A new one comes with every wave in Class Mode, with every second wave in the long session, and on every restart. N or "Next beach" on the title changes it by hand
- A crowd that sees the rider: fans, lifeguards, dancers and penguins stand idle while nothing happens, and jump and shout for an air, a clean lip or a barrel
- One key launches from anywhere on the face, and a harder climb goes higher
- Every wave has a barrel. "Hold! Barrel opening" calls it, holding Tuck gets the rider in, and inside a large plate counts seconds, points and depth
- Three kinds of wave besides the plain one: an early barrel, a late one, and two in one wave. Each long session has all three, each Class Mode one
- Flow says what it does: what a move added, when it is full and what that pays, and when a fall empties it
- A look of its own: a drawn alphabet, logo, mascot, icons and buttons, all made by code in this repository
- Playable on a touch screen alone: thumb buttons, touch prompts, a number pad for codes, pause and sound buttons, and no accidental zoom or scroll
- Full keyboard run: title, drop in, carve, pump, air, barrel, clean exit or wipeout, results, restart
- Three minutes and eight waves with Enter, or Class Mode with C: three waves in about 60 seconds
- Learn to Surf: six short lessons from the title with L, one skill each, no grades and no scores. All six fit in three minutes
- A device report, two taps from the title: a measured ten-second ride and one line to copy, with a verdict on how even the frames were. Nothing is sent
- One key to start and one to restart. The first visit shows one extra screen of 13 words
- Playable with the sound off, which is how a new save starts
- First air after about 4 s and first barrel after about 10 s for a player who follows the prompts
- A clear middle of the screen: on iPad sizes the HUD covers the rider in under 1% of moments, and no readout covers another (`npm run hud:audit`)
- Points for risk, and a cost for falling in the barrel: clean lips, late drops, depth in the barrel, barrel exits, close calls, and mixing moves
- One prompt at a time, pump timing beside the rider, a reason for every wipeout and every failed launch
- Grades with the points to the next one, a share line with a copy key, daily seed, saved bests for both modes
- A friend's four-digit wave code from the title with F, shown again on the results, with the best score on it
- A link in the copied score that opens the same waves with the score to beat, and results that say who won
- One piece of advice on the results, from what went wrong most in that run
- Prompts for depth in the barrel, from the second barrel on, with a warning before it shuts
- Four quality tiers with automatic choice, manual override and dynamic resolution
- Plays without a network after one visit, and can go on an iPad's Home Screen. A new version replaces the saved one on the next visit
- Pause when the tab is hidden or the window loses focus, recovery from a lost graphics context, landscape prompt, audio unlock on first input
- For a playtest: a session line to copy from the results, and the last 30 in the settings. They stay on the device
- Settings, reduced motion, optional autopilot assist, procedural audio

## Unproven

- **Frame rate on a real iPad, and Safari at all.** The browser suite passes in Playwright's WebKit, which is Safari's engine and not Safari. Budgets pass in software rendering, and on a desktop low does about the same work per frame as v1. Checklist in the README.
- **Touch on real glass.** Tested with emulated fingers in Chromium and WebKit. Thumb reach, button size, edge swipes and how Safari handles the gestures need a real iPad.
- **Offline from a real Home Screen.** It works in Safari's engine on a desktop, updates and damaged copies included. The icon, full screen, a start with Wi-Fi off and how long iPadOS keeps the copy need a real iPad. Five steps in the [README](../README.md#ipad-home-screen-checklist).
- **The sound mix.** Tests check starting, pausing and errors. Nobody has listened to it, the new crowd included.
- **How a real teenager reacts.** Difficulty, grades, lessons and prompts were tuned with an autopilot, a beginner bot, a bot that follows the prompts and a bot that takes risks. None of them gets bored, distracted or annoyed.
- **How the controls feel.** Software rendering cannot show input delay.
- **How the motion looks.** Landing punch, score pops and prompts were judged from still frames and code.

## Known issues

- A four-digit code written down before round 11 gives its waves in the new order when typed. A link shared before then still opens the old ones.
- Wave codes from before 2026-12-25 give different waves now, because every wave has a barrel. Bests saved before then were earned under the old scoring.
- Pumping while tucked takes a second finger, or a quick hop off Tuck. The game allows 0.6 s without it, and now says so.
- A slow reader, 0.6 s, gets the first air at about 12 s, not 4 s.
- The clumsy bot that reads nothing still passes Barrel first time on 7 of 12 waves, because it never tucks on the other five. One that heeds the coach passes all 12.
- Eight waves without a fall take about two and a half minutes, so a clean session ends before its clock does. The results now say how many seconds were left.
- On a phone-sized screen the results are taller than the screen, so Go again is below the fold until the player scrolls.
- On the way into and out of the barrel the lip crosses the lens for about a fifth of a second, and only a dark shape of the rider shows.
- `?webgpu=1` does nothing. See Decisions.

## Next

1. Open Device report on a school iPad, twice, and look the second line up in [IPAD_TUNING.md](IPAD_TUNING.md). It names one change.
2. Run the [playtest kit](PLAYTEST_KIT.md) with three pairs, ten minutes each, and paste their session lines into the playtest notes.
3. Fix the first moment where at least half of them got stuck, before anything else.

The rest of the iPad checklist is in the [README](../README.md#manual-ipad-checklist).

## Run

```bash
npm ci
npm run dev
```

Environment used: Linux, Node 22.22.1, npm 9.2.0, Playwright 1.66.1. Nothing was installed for the playtest and no dependency was added.

There are no TODO comments in the code.
