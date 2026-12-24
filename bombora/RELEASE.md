# BOMBORA v1.1.0

Finished 2026-12-23, branch `bombora-v1`. Live at https://zenif74.github.io/bombora/, published from this source with one command, see the [README](README.md#update-the-live-site).

A surfing game for a keyboard or an iPad's touch screen: eight waves in three minutes, or three in about a minute, with pumping, carving, airs and first-person barrels, on four quality tiers. `npm run verify` passes. It has been tuned for teenagers in class over seven rounds, all played by Claude and by bots. No person and no real iPad has tried it.

## New since v1.0.0

- **Touch.** Two thumbs play the whole game on an iPad.
- **A sunlit beach, a torn lip and a clearer screen** on every tier.
- **Riskier scoring.** Clean lips, late drops and deep barrels pay more, and falling in a barrel costs.
- **Learn to Surf.** Six lessons of a few seconds each from the title, with no grades and no effect on best scores.
- **Offline.** After one visit the game plays without a network. It can go on an iPad's Home Screen and starts full screen there.
- **Safari's engine is part of every check.** It found drop-downs nobody could read.
- **One command publishes,** and another fails when the live site is not this source.
- **Device report,** two taps from the title, to find out how it runs on a real iPad.

The details are in [docs/PLAYTEST.md](docs/PLAYTEST.md), rounds 5 to 7.

**Changed since v1.0.0:** friend codes give different waves, and best scores saved before 2026-12-23 were earned under easier scoring.

## Playtest rounds 1 to 3

Full notes and scores are in [docs/PLAYTEST.md](docs/PLAYTEST.md). The "Now" column was checked again on 2026-12-23, after round 4.

| | v1 | Now |
|---|---|---|
| Enter to standing on a wave | 5.6 s | 0.7 s |
| Time in a run when you cannot score, autopilot | 25% | 10% |
| The same, beginner bot | 52% | 17% |
| Beginner bot, sessions graded C | 51 of 60 | 0 of 60 |
| Onboarding | 63 words | 13 words |

**Round 1.** Steering was punished more than doing nothing, so held turns and falling behind were made forgiving. The first wave starts on the drop and the gaps are short. Every wipeout says why. The pump meter sits beside the rider and answers each press. One key prompt shows at a time. Added Class Mode (C), kinder grades with a goal, a share line with a copy key, rolling scores and more spray. Sound is off until M is pressed. Losing window focus pauses.

**Round 2.** The game's own exit prompt failed 98 times in 107. Fixed. The rider now shows through the lip as a dark shape. The title has a surfer on it, and the small text is larger.

**Round 3.** A player who followed every prompt got 7 barrels from 205 chances. The prompts now lead into the tube, and the same player gets all 205.

**Round 4.** See below.

**Still unknown:** frame rate on a real iPad, the sound mix by ear, how the controls and motion feel, and whether a real teenager wants another go.

## Playtest round 4

- **Airs are taught.** A player who only follows the prompts lands 77% to 99% of the airs the game offers in the three-minute session and 68% to 100% in Class Mode, depending on reaction time. Before, it was 41% to 88%. A failed launch now says why: too slow, not at the lip, or wrong angle.
- **Low-end devices do less work.** On low, a ride takes about the same processor time as in v1, and 30% less than before the fix. It had grown because the score and labels were redrawn every frame. The wake was also cut to a fraction of its script cost.
- **The 5.8 ms reading at 1440p was a busy computer,** not the game. Desktop is now judged at 1080p.
- **Friend's code.** Press F on the title, type four digits, ride the same waves. The code is on the results and in the share line.

## Performance

| Tier | Draw calls | Triangles | Texture memory | Frame time |
|---|---|---|---|---|
| High, RTX 3080, 1920×1080 | 18 of 150 | 195k of 400k | 47 of 256 MB | p95 0.5 ms, target 16.7 |
| High, RTX 3080, 2560×1440 | 18 of 150 | 195k of 400k | 79 of 256 MB | p95 0.5 ms, target 16.7. An earlier 5.8 was a busy computer |
| Mid | 13 of 100 | 79k of 200k | 21 of 128 MB | not measured on hardware |
| Low, RTX 3080 | 12 of 60 | 39k of 80k | 13 of 48 MB | 33.3 ms, capped at 30 fps |
| Potato | 12 of 40 | 26k of 40k | 7 of 32 MB | not measured on hardware |

JavaScript is 193 kB gzipped and there are no asset files. The method and its limits are in [docs/PERF.md](docs/PERF.md).

## Screenshots

Seed 4, autopilot riding. The titles were taken again in round 7, the rest after round 6.

| Scene | High | High | Low | Low |
|---|---|---|---|---|
| title | [1280x800](docs/screenshots/high-1280x800-title.jpg) | [1024x768](docs/screenshots/high-1024x768-title.jpg) | [1280x800](docs/screenshots/low-1280x800-title.jpg) | [1024x768](docs/screenshots/low-1024x768-title.jpg) |
| ride | [1280x800](docs/screenshots/high-1280x800-ride.jpg) | [1024x768](docs/screenshots/high-1024x768-ride.jpg) | [1280x800](docs/screenshots/low-1280x800-ride.jpg) | [1024x768](docs/screenshots/low-1024x768-ride.jpg) |
| barrel | [1280x800](docs/screenshots/high-1280x800-barrel.jpg) | [1024x768](docs/screenshots/high-1024x768-barrel.jpg) | [1280x800](docs/screenshots/low-1280x800-barrel.jpg) | [1024x768](docs/screenshots/low-1024x768-barrel.jpg) |
| air | [1280x800](docs/screenshots/high-1280x800-air.jpg) | [1024x768](docs/screenshots/high-1024x768-air.jpg) | [1280x800](docs/screenshots/low-1280x800-air.jpg) | [1024x768](docs/screenshots/low-1024x768-air.jpg) |
| wipeout | [1280x800](docs/screenshots/high-1280x800-wipeout.jpg) | [1024x768](docs/screenshots/high-1024x768-wipeout.jpg) | [1280x800](docs/screenshots/low-1280x800-wipeout.jpg) | [1024x768](docs/screenshots/low-1024x768-wipeout.jpg) |
| results | [1280x800](docs/screenshots/high-1280x800-results.jpg) | [1024x768](docs/screenshots/high-1024x768-results.jpg) | [1280x800](docs/screenshots/low-1280x800-results.jpg) | [1024x768](docs/screenshots/low-1024x768-results.jpg) |

## Known limitations

- No test on a real iPad or in Safari itself, only in Safari's engine on Linux. The low tier is chosen correctly in an emulated iPad context and is well inside its budgets, but 30 fps on the device is unproven. The checklist is in the [README](README.md).
- The sound mix has not been judged by ear. Tests cover only that audio starts, pauses and raises no errors.
- Difficulty, lessons and grades were tuned with bots, not with players.
- In the three-minute session the first air takes 30 to 65 s for a player who only follows the prompts. In Class Mode it takes about 9 s.
- A bot that follows every prompt ends most three-minute sessions with an S, so that grade may be too easy.
- On low, the line where the lip lands can look like a smooth grey ridge up close.
- `?webgpu=1` is accepted but does nothing, and there is no planar reflection on high. Both were optional and were cut.

## Next steps

1. Watch five teenagers play Class Mode once each, without helping.
2. Run the iPad checklist on a school iPad.
3. Decide with those players in mind whether an S is too easy.

## Verification output

2026-12-23, round 7. e2e runs in Chromium and in WebKit.

```text


=== typecheck ===


=== build ===
vite v8.4.5 building client environment for production...
transforming...
✓ 67 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   1.49 kB │ gzip:   0.74 kB
dist/assets/index-B5kC-6KN.css   18.81 kB │ gzip:   5.18 kB
dist/assets/index-CNI11GF_.js   710.08 kB │ gzip: 193.20 kB

✓ built in 154ms

=== unit tests ===
RUN  v5.1.2


 Test Files  6 passed (6)
      Tests  103 passed (103)
   Start at  19:06:14
   Duration  4.56s (tests 96%, transform 2%, import 2%)

=== safari audit ===
Nothing in 3 shipped files is newer than Safari 15.4.

=== e2e ===
Running 98 tests using 1 worker

  ✓   1 [chromium] › tests/e2e/game.spec.ts:7:1 › plays from the title to a wipeout, results and a restart on the keyboard alone (1.4s)
  ✓   2 [chromium] › tests/e2e/game.spec.ts:54:1 › reaches air and barrel through the shared input state (623ms)
  ✓   3 [chromium] › tests/e2e/game.spec.ts:65:1 › keeps score and best across a reload, and repeats the daily seed (2.4s)
  ✓   4 [chromium] › tests/e2e/game.spec.ts:87:1 › says so when eight waves are done before the clock (1.3s)
  ✓   5 [chromium] › tests/e2e/game.spec.ts:100:1 › plays Class Mode in a minute: one key to start, one key to go again (915ms)
  ✓   6 [chromium] › tests/e2e/game.spec.ts:125:1 › rides a friend's waves from a four-digit code, on the keyboard alone (1.2s)
  ✓   7 [chromium] › tests/e2e/game.spec.ts:175:1 › recovers from a lost context and resumes the ride (1.4s)
  ✓   8 [chromium] › tests/e2e/game.spec.ts:197:1 › pauses when hidden, resumes cleanly, and unlocks audio on the first key (1.8s)
  ✓   9 [chromium] › tests/e2e/game.spec.ts:222:1 › is silent until asked, and pauses when the window loses focus (1.6s)
  ✓  10 [chromium] › tests/e2e/game.spec.ts:247:1 › pauses, opens settings and overrides quality from the keyboard (2.0s)
  ✓  11 [chromium] › tests/e2e/game.spec.ts:264:1 › asks for landscape and holds the game in portrait (553ms)
  ✓  12 [chromium] › tests/e2e/game.spec.ts:283:3 › automatic quality › guesses low on an iPad 9 (1.3s)
  ✓  13 [chromium] › tests/e2e/game.spec.ts:289:3 › automatic quality › guesses high on a desktop (1.4s)
  ✓  14 [chromium] › tests/e2e/game.spec.ts:296:1 › rides for 30 seconds in real time on low without losing the context (30.9s)
  ✓  15 [chromium] › tests/e2e/lessons.spec.ts:7:1 › a new player goes from the title through all six lessons on the keyboard, in under three minutes and without a score (9.1s)
  ✓  16 [chromium] › tests/e2e/lessons.spec.ts:39:1 › a missed lesson says what to change, can be tried again or left, and the first visit can start with one (946ms)
  ✓  17 [chromium] › tests/e2e/lessons.spec.ts:69:1 › the device report is two taps away, measures a ride, and leaves nothing behind (11.2s)
  ✓  18 [chromium-touch] › tests/e2e/offline.spec.ts:48:1 › plays a whole Class Mode run after a reload without a network (3.4s)
  ✓  19 [chromium-touch] › tests/e2e/offline.spec.ts:64:1 › starts from the saved copy when the network hangs (4.4s)
  ✓  20 [chromium-touch] › tests/e2e/offline.spec.ts:72:1 › shows a new version on the next visit, and forgets the old one (3.1s)
  ✓  21 [chromium-touch] › tests/e2e/offline.spec.ts:85:1 › leaves the hub, the other game and their caches alone (819ms)
  ✓  22 [chromium-touch] › tests/e2e/offline.spec.ts:107:1 › can be added to a Home Screen, inside its own folder (1.4s)
  ✓  23 [chromium-touch] › tests/e2e/touch.spec.ts:11:1 › plays with thumbs alone: menu, how-to, a paddled wave, steering, pause and retry (2.5s)
  ✓  24 [chromium-touch] › tests/e2e/touch.spec.ts:60:1 › grabs, spins and flips in the air, and a pump held at the lip does not flip (994ms)
  ✓  25 [chromium-touch] › tests/e2e/touch.spec.ts:78:1 › lets go of a button when the pointer slides off the pad, and when the system takes the touch away (1.2s)
  ✓  26 [chromium-touch] › tests/e2e/touch.spec.ts:98:1 › starts Class Mode and a friend's waves from the number pad, and turns sound on (2.6s)
  ✓  27 [chromium-touch] › tests/e2e/touch.spec.ts:122:1 › shares the game with a keyboard: keys hide the buttons, a finger brings them back (932ms)
  ✓  28 [chromium-touch] › tests/e2e/touch.spec.ts:141:1 › refuses zoom, scroll, selection and pull to refresh (1.3s)
  ✓  29 [chromium-touch] › tests/e2e/touch.spec.ts:181:3 › keeps the buttons big, on screen and off the readouts at 1024x768 (808ms)
  ✓  30 [chromium-touch] › tests/e2e/touch.spec.ts:181:3 › keeps the buttons big, on screen and off the readouts at 1080x810 (761ms)
  ✓  31 [chromium-touch] › tests/e2e/touch.spec.ts:181:3 › keeps the buttons big, on screen and off the readouts at 1180x820 (658ms)
  ✓  32 [chromium-touch] › tests/e2e/touch.spec.ts:181:3 › keeps the buttons big, on screen and off the readouts at 844x390 (643ms)
  ✓  33 [chromium-touch] › tests/e2e/touch.spec.ts:200:1 › teaches all six lessons to two thumbs (19.5s)
  ✓  34 [webkit-ipad] › tests/e2e/game.spec.ts:7:1 › plays from the title to a wipeout, results and a restart on the keyboard alone (1.1s)
  ✓  35 [webkit-ipad] › tests/e2e/game.spec.ts:54:1 › reaches air and barrel through the shared input state (562ms)
  ✓  36 [webkit-ipad] › tests/e2e/game.spec.ts:65:1 › keeps score and best across a reload, and repeats the daily seed (1.6s)
  ✓  37 [webkit-ipad] › tests/e2e/game.spec.ts:87:1 › says so when eight waves are done before the clock (1.1s)
  ✓  38 [webkit-ipad] › tests/e2e/game.spec.ts:100:1 › plays Class Mode in a minute: one key to start, one key to go again (723ms)
  ✓  39 [webkit-ipad] › tests/e2e/game.spec.ts:125:1 › rides a friend's waves from a four-digit code, on the keyboard alone (957ms)
  ✓  40 [webkit-ipad] › tests/e2e/game.spec.ts:175:1 › recovers from a lost context and resumes the ride (1.2s)
  ✓  41 [webkit-ipad] › tests/e2e/game.spec.ts:197:1 › pauses when hidden, resumes cleanly, and unlocks audio on the first key (1.7s)
  ✓  42 [webkit-ipad] › tests/e2e/game.spec.ts:222:1 › is silent until asked, and pauses when the window loses focus (1.6s)
  ✓  43 [webkit-ipad] › tests/e2e/game.spec.ts:247:1 › pauses, opens settings and overrides quality from the keyboard (1.6s)
  ✓  44 [webkit-ipad] › tests/e2e/game.spec.ts:264:1 › asks for landscape and holds the game in portrait (520ms)
  ✓  45 [webkit-ipad] › tests/e2e/game.spec.ts:283:3 › automatic quality › guesses low on an iPad 9 (622ms)
  ✓  46 [webkit-ipad] › tests/e2e/game.spec.ts:289:3 › automatic quality › guesses high on a desktop (1.4s)
  ✓  47 [webkit-ipad] › tests/e2e/game.spec.ts:296:1 › rides for 30 seconds in real time on low without losing the context (30.8s)
  ✓  48 [webkit-ipad] › tests/e2e/lessons.spec.ts:7:1 › a new player goes from the title through all six lessons on the keyboard, in under three minutes and without a score (1.8s)
  ✓  49 [webkit-ipad] › tests/e2e/lessons.spec.ts:39:1 › a missed lesson says what to change, can be tried again or left, and the first visit can start with one (770ms)
  ✓  50 [webkit-ipad] › tests/e2e/lessons.spec.ts:69:1 › the device report is two taps away, measures a ride, and leaves nothing behind (11.1s)
  ✓  51 [webkit-ipad] › tests/e2e/offline.spec.ts:48:1 › plays a whole Class Mode run after a reload without a network (1.5s)
  ✓  52 [webkit-ipad] › tests/e2e/offline.spec.ts:64:1 › starts from the saved copy when the network hangs (3.9s)
  ✓  53 [webkit-ipad] › tests/e2e/offline.spec.ts:72:1 › shows a new version on the next visit, and forgets the old one (1.2s)
  ✓  54 [webkit-ipad] › tests/e2e/offline.spec.ts:85:1 › leaves the hub, the other game and their caches alone (1.0s)
  ✓  55 [webkit-ipad] › tests/e2e/offline.spec.ts:107:1 › can be added to a Home Screen, inside its own folder (653ms)
  ✓  56 [webkit-ipad] › tests/e2e/touch.spec.ts:11:1 › plays with thumbs alone: menu, how-to, a paddled wave, steering, pause and retry (1.2s)
  ✓  57 [webkit-ipad] › tests/e2e/touch.spec.ts:60:1 › grabs, spins and flips in the air, and a pump held at the lip does not flip (593ms)
  ✓  58 [webkit-ipad] › tests/e2e/touch.spec.ts:78:1 › lets go of a button when the pointer slides off the pad, and when the system takes the touch away (604ms)
  ✓  59 [webkit-ipad] › tests/e2e/touch.spec.ts:98:1 › starts Class Mode and a friend's waves from the number pad, and turns sound on (1.3s)
  ✓  60 [webkit-ipad] › tests/e2e/touch.spec.ts:122:1 › shares the game with a keyboard: keys hide the buttons, a finger brings them back (558ms)
  ✓  61 [webkit-ipad] › tests/e2e/touch.spec.ts:141:1 › refuses zoom, scroll, selection and pull to refresh (579ms)
  ✓  62 [webkit-ipad] › tests/e2e/touch.spec.ts:181:3 › keeps the buttons big, on screen and off the readouts at 1024x768 (604ms)
  ✓  63 [webkit-ipad] › tests/e2e/touch.spec.ts:181:3 › keeps the buttons big, on screen and off the readouts at 1080x810 (600ms)
  ✓  64 [webkit-ipad] › tests/e2e/touch.spec.ts:181:3 › keeps the buttons big, on screen and off the readouts at 1180x820 (603ms)
  ✓  65 [webkit-ipad] › tests/e2e/touch.spec.ts:181:3 › keeps the buttons big, on screen and off the readouts at 844x390 (587ms)
  ✓  66 [webkit-ipad] › tests/e2e/touch.spec.ts:200:1 › teaches all six lessons to two thumbs (2.3s)
  ✓  67 [webkit-ipad-large] › tests/e2e/game.spec.ts:7:1 › plays from the title to a wipeout, results and a restart on the keyboard alone (1.0s)
  ✓  68 [webkit-ipad-large] › tests/e2e/game.spec.ts:54:1 › reaches air and barrel through the shared input state (556ms)
  ✓  69 [webkit-ipad-large] › tests/e2e/game.spec.ts:65:1 › keeps score and best across a reload, and repeats the daily seed (1.5s)
  ✓  70 [webkit-ipad-large] › tests/e2e/game.spec.ts:87:1 › says so when eight waves are done before the clock (1.1s)
  ✓  71 [webkit-ipad-large] › tests/e2e/game.spec.ts:100:1 › plays Class Mode in a minute: one key to start, one key to go again (712ms)
  ✓  72 [webkit-ipad-large] › tests/e2e/game.spec.ts:125:1 › rides a friend's waves from a four-digit code, on the keyboard alone (903ms)
  ✓  73 [webkit-ipad-large] › tests/e2e/game.spec.ts:175:1 › recovers from a lost context and resumes the ride (1.2s)
  ✓  74 [webkit-ipad-large] › tests/e2e/game.spec.ts:197:1 › pauses when hidden, resumes cleanly, and unlocks audio on the first key (1.7s)
  ✓  75 [webkit-ipad-large] › tests/e2e/game.spec.ts:222:1 › is silent until asked, and pauses when the window loses focus (1.6s)
  ✓  76 [webkit-ipad-large] › tests/e2e/game.spec.ts:247:1 › pauses, opens settings and overrides quality from the keyboard (957ms)
  ✓  77 [webkit-ipad-large] › tests/e2e/game.spec.ts:264:1 › asks for landscape and holds the game in portrait (540ms)
  ✓  78 [webkit-ipad-large] › tests/e2e/game.spec.ts:283:3 › automatic quality › guesses low on an iPad 9 (610ms)
  ✓  79 [webkit-ipad-large] › tests/e2e/game.spec.ts:289:3 › automatic quality › guesses high on a desktop (912ms)
  ✓  80 [webkit-ipad-large] › tests/e2e/lessons.spec.ts:7:1 › a new player goes from the title through all six lessons on the keyboard, in under three minutes and without a score (1.8s)
  ✓  81 [webkit-ipad-large] › tests/e2e/lessons.spec.ts:39:1 › a missed lesson says what to change, can be tried again or left, and the first visit can start with one (780ms)
  ✓  82 [webkit-ipad-large] › tests/e2e/lessons.spec.ts:69:1 › the device report is two taps away, measures a ride, and leaves nothing behind (11.1s)
  ✓  83 [webkit-ipad-large] › tests/e2e/offline.spec.ts:48:1 › plays a whole Class Mode run after a reload without a network (1.5s)
  ✓  84 [webkit-ipad-large] › tests/e2e/offline.spec.ts:64:1 › starts from the saved copy when the network hangs (3.8s)
  ✓  85 [webkit-ipad-large] › tests/e2e/offline.spec.ts:72:1 › shows a new version on the next visit, and forgets the old one (1.0s)
  ✓  86 [webkit-ipad-large] › tests/e2e/offline.spec.ts:85:1 › leaves the hub, the other game and their caches alone (1.1s)
  ✓  87 [webkit-ipad-large] › tests/e2e/offline.spec.ts:107:1 › can be added to a Home Screen, inside its own folder (661ms)
  ✓  88 [webkit-ipad-large] › tests/e2e/touch.spec.ts:11:1 › plays with thumbs alone: menu, how-to, a paddled wave, steering, pause and retry (1.2s)
  ✓  89 [webkit-ipad-large] › tests/e2e/touch.spec.ts:60:1 › grabs, spins and flips in the air, and a pump held at the lip does not flip (583ms)
  ✓  90 [webkit-ipad-large] › tests/e2e/touch.spec.ts:78:1 › lets go of a button when the pointer slides off the pad, and when the system takes the touch away (632ms)
  ✓  91 [webkit-ipad-large] › tests/e2e/touch.spec.ts:98:1 › starts Class Mode and a friend's waves from the number pad, and turns sound on (1.3s)
  ✓  92 [webkit-ipad-large] › tests/e2e/touch.spec.ts:122:1 › shares the game with a keyboard: keys hide the buttons, a finger brings them back (565ms)
  ✓  93 [webkit-ipad-large] › tests/e2e/touch.spec.ts:141:1 › refuses zoom, scroll, selection and pull to refresh (576ms)
  ✓  94 [webkit-ipad-large] › tests/e2e/touch.spec.ts:181:3 › keeps the buttons big, on screen and off the readouts at 1024x768 (603ms)
  ✓  95 [webkit-ipad-large] › tests/e2e/touch.spec.ts:181:3 › keeps the buttons big, on screen and off the readouts at 1080x810 (626ms)
  ✓  96 [webkit-ipad-large] › tests/e2e/touch.spec.ts:181:3 › keeps the buttons big, on screen and off the readouts at 1180x820 (604ms)
  ✓  97 [webkit-ipad-large] › tests/e2e/touch.spec.ts:181:3 › keeps the buttons big, on screen and off the readouts at 844x390 (584ms)
  ✓  98 [webkit-ipad-large] › tests/e2e/touch.spec.ts:200:1 › teaches all six lessons to two thumbs (2.9s)

  98 passed (4.0m)

=== hud audit ===
Share of moments, 70 simulated seconds. The middle is the central 40% by 50% of the screen.
┌─────────┬──────────────────┬──────────────────┬───────────────────┬─────────────────┬────────────┐
│ (index) │ screen           │ covers the rider │ covers each other │ middle filled % │ at worst % │
├─────────┼──────────────────┼──────────────────┼───────────────────┼─────────────────┼────────────┤
│ 0       │ '1024x768'       │ 'callouts 0.6%'  │ '-'               │ 2.9             │ 11.8       │
│ 1       │ '1024x768 touch' │ 'callouts 0.9%'  │ '-'               │ 2.9             │ 11.8       │
│ 2       │ '1080x810 touch' │ '-'              │ '-'               │ 2.5             │ 9.9        │
│ 3       │ '1920x1080'      │ '-'              │ '-'               │ 0.7             │ 2.1        │
│ 4       │ '844x390 touch'  │ '-'              │ '-'               │ 7.1             │ 22.3       │
└─────────┴──────────────────┴──────────────────┴───────────────────┴─────────────────┴────────────┘
How far the rider stands out from what is behind (OKLab, hue counted double).
┌─────────┬──────────┬─────────┬──────────────────┬─────────────┬─────────┐
│ (index) │ tier     │ moments │ typical distance │ worst tenth │ faint % │
├─────────┼──────────┼─────────┼──────────────────┼─────────────┼─────────┤
│ 0       │ 'high'   │ 34      │ 0.297            │ 0.23        │ 2.9     │
│ 1       │ 'low'    │ 34      │ 0.321            │ 0.278       │ 0       │
│ 2       │ 'mid'    │ 34      │ 0.295            │ 0.251       │ 2.9     │
│ 3       │ 'potato' │ 34      │ 0.269            │ 0.22        │ 0       │
└─────────┴──────────┴─────────┴──────────────────┴─────────────┴─────────┘

=== perf budget ===
renderer: ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)
┌─────────┬──────────┬───────────────┬────────────┬────────┬────────┬────────┬──────────┬───────────────┬────────────┬────────┐
│ (index) │ tier     │ thumb buttons │ buffer     │ frames │ avg ms │ p95 ms │ calls    │ tris          │ tex MB     │ budget │
├─────────┼──────────┼───────────────┼────────────┼────────┼────────┼────────┼──────────┼───────────────┼────────────┼────────┤
│ 0       │ 'low'    │ 6             │ '702x526'  │ 145    │ 68.3   │ 83.3   │ '13/60'  │ '42.6k/80k'   │ '13.0/48'  │ 'pass' │
│ 1       │ 'high'   │ 0             │ '1280x800' │ 19     │ 393.8  │ 400.1  │ '19/150' │ '201.7k/400k' │ '25.9/256' │ 'pass' │
│ 2       │ 'mid'    │ 6             │ '1180x820' │ 11     │ 243.9  │ 266.7  │ '14/100' │ '84.8k/200k'  │ '20.8/128' │ 'pass' │
│ 3       │ 'potato' │ 6             │ '512x384'  │ 112    │ 35.1   │ 50     │ '13/40'  │ '28.6k/40k'   │ '7.1/32'   │ 'pass' │
└─────────┴──────────┴───────────────┴────────────┴────────┴────────┴────────┴──────────┴───────────────┴────────────┴────────┘
Software rendering: frame times are not representative. Only the budgets are asserted.

=== summary ===
┌─────────┬────────────────┬────────┬─────────┐
│ (index) │ step           │ result │ seconds │
├─────────┼────────────────┼────────┼─────────┤
│ 0       │ 'typecheck'    │ 'pass' │ '0.6'   │
│ 1       │ 'build'        │ 'pass' │ '0.8'   │
│ 2       │ 'unit tests'   │ 'pass' │ '5.3'   │
│ 3       │ 'safari audit' │ 'pass' │ '1.0'   │
│ 4       │ 'e2e'          │ 'pass' │ '243.6' │
│ 5       │ 'hud audit'    │ 'pass' │ '52.9'  │
│ 6       │ 'perf budget'  │ 'pass' │ '45.0'  │
└─────────┴────────────────┴────────┴─────────┘
verify: PASS
```

## Publishing

1. `npm run verify` passes on the commit to publish.
2. `npm run publish -- --push`, then `npm run check:live -- --wait 600`.
3. Open the live page on the iPad. An open page shows the new version at the next visit.
4. To go back, revert that one commit in the site repository. The saved copies on the iPads follow on their next visit with a network.
