# BOMBORA v1.3.0

Updated 2027-01-01, branch `bombora-v1`. Live at https://zenif74.github.io/bombora/, deployed from this source on every push, see the [README](README.md#update-the-live-site).

A surfing game for a keyboard or an iPad's touch screen: eight waves in three minutes, or three in about a minute, with pumping, carving, airs and barrels on five beaches, on four quality tiers. `npm run verify` passes. It has been tuned for teenagers in class over eleven rounds. One real player has tried it, on an iPad, before round 9. The rest was played by Claude and by bots.

## New in round 11

- **Waves differ.** An early barrel, a late one, or two in one wave. One wave in two has a kind, and a card names it on the way out.
- **Flow talks.** It says what a move added, when it is full and what that pays, and when a fall empties it. The message for a full bar had never shown, because of a bug.
- **Fair prompts.** The coach no longer asks for a launch that comes down in the closeout.

Wave codes give a new order, sizes as before. Links shared earlier still open the old waves. In the long session an S now takes 145,000 and an A 66,000. Physics and points are unchanged.

## New in round 10

After a cold playtest of the live game, before reading any notes.

- **The barrel teaches depth.** From the second barrel the prompt says to hold Shift and S, or Tuck and Slow, the plate shows what the depth pays, and a warning comes before the tube shuts. Tuck's prompt stays up inside, so a slow reader no longer lets go.
- **Phones.** Everything on the title, Go, and Go again, Copy score and Title on the results can be reached without a scroll. Held upright, the phone asks to be turned.
- **A challenge link.** Copy score now copies a link to the same waves with the score to beat.
- **Next time.** The results end with one piece of advice from the run.
- **The sound switch is on the title** for everybody. It still starts off.

Physics, scoring, waves, bests and grades are unchanged. Following the prompts scores a little more, because they now ask for depth.

## New in round 9

After the first comments of a real player, on an iPad.

- **Five beaches in a random order,** each laid out anew every time: Flamingo Beach, Neon Strip, Volcano Cove, Carnival Pier, Penguin Point.
- **A crowd.** Fans, lifeguards, dancers and penguins watch from the sand, the pier and the water, and go wild for an air or a barrel.
- **Launching is easy.** One key from anywhere on the face while climbing. Speed decides how high.
- **A barrel on every wave.** Hold Tuck when it is called. The rider crouches under the lip in full view, with seconds, points and depth on a large plate.
- **A new look.** Drawn letters, a logo that rides a swell, surfboard buttons, stickers for big moves, a mascot, and colours that change with the beach.

Wave codes give different waves than before, and grades were set again for the new physics.

## New in round 8

- **A push deploys.** GitHub builds the game from a clean checkout, checks every link of the site, deploys, and compares the live files with the source. No key, no secret.
- **A sturdier offline copy.** An update on a slow network can no longer end in a blank screen. The title loads a new version once and never during a ride. `?sw-reset` cures a broken copy, and without any copy a page says what to do.
- **Add to Home Screen** is shown on the title in real Safari, after the first ride.
- **Pocket and Barrel** show the place to be, and say what was off.
- **The device report judges the pacing,** and [docs/IPAD_TUNING.md](docs/IPAD_TUNING.md) turns its line into one change.
- **A playtest kit:** [ten minutes for two students](docs/PLAYTEST_KIT.md), with a session line to copy.

Physics, scoring, bests and grades are unchanged: `npm run pacing` prints the same tables as in round 7.

## New since v1.0.0

- **Touch.** Two thumbs play the whole game on an iPad.
- **A sunlit beach, a torn lip and a clearer screen** on every tier.
- **Riskier scoring.** Clean lips, late drops and deep barrels pay more, and falling in a barrel costs.
- **Learn to Surf.** Six lessons of a few seconds each from the title, with no grades and no effect on best scores.
- **Offline.** After one visit the game plays without a network. It can go on an iPad's Home Screen and starts full screen there.
- **Safari's engine is part of every check.** It found drop-downs nobody could read.
- **One command publishes,** and another fails when the live site is not this source.
- **Device report,** two taps from the title, to find out how it runs on a real iPad.

The details are in [docs/PLAYTEST.md](docs/PLAYTEST.md), rounds 5 to 11.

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

JavaScript is 196 kB gzipped and there are no asset files. The method and its limits are in [docs/PERF.md](docs/PERF.md).

## Screenshots

Seed 4, autopilot riding. The titles are from round 7, the results from round 8, the rest from round 6.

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

1. Make a device report on a school iPad and look it up in [docs/IPAD_TUNING.md](docs/IPAD_TUNING.md).
2. Run the [playtest kit](docs/PLAYTEST_KIT.md) with three pairs.
3. Fix the first moment where at least half of them got stuck.

## Verification output

2026-12-24, round 8, with the list of browser tests shortened. e2e runs in Chromium and in WebKit.

```text
=== typecheck ===


=== build ===
vite v8.4.5 building client environment for production...
transforming...
✓ 69 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   3.23 kB │ gzip:   1.52 kB
dist/assets/index-Bmzbb3m7.css   20.15 kB │ gzip:   5.49 kB
dist/assets/index-CYvJuNMT.js   717.71 kB │ gzip: 195.96 kB

✓ built in 150ms

=== unit tests ===
RUN  v5.1.2


 Test Files  6 passed (6)
      Tests  122 passed (122)
   Start at  18:41:41
   Duration  4.74s (tests 90%, transform 7%, import 2%)

=== safari audit ===
Nothing in 3 shipped files is newer than Safari 15.4.

=== doctor ===
ok      Node 22.22.1, needs 20.19 or newer
ok      chromium 161.0.8219.4 starts and draws WebGL2
ok      webkit 27.2 starts and draws WebGL2
doctor: ready for npm run verify

=== e2e ===
Running 140 tests using 1 worker

  ✓    1 [chromium] › tests/e2e/game.spec.ts:7:1 › plays from the title to a wipeout, results and a restart on the keyboard alone (1.5s)
  ✓    2 [chromium] › tests/e2e/game.spec.ts:54:1 › reaches air and barrel through the shared input state (685ms)
  ✓    3 [chromium] › tests/e2e/game.spec.ts:65:1 › keeps score and best across a reload, and repeats the daily seed (2.3s)
...
  ✓  136 [webkit-ipad-large] › tests/e2e/touch.spec.ts:193:3 › keeps the buttons big, on screen and off the readouts at 1024x768 (592ms)
  ✓  137 [webkit-ipad-large] › tests/e2e/touch.spec.ts:193:3 › keeps the buttons big, on screen and off the readouts at 1080x810 (609ms)
  ✓  138 [webkit-ipad-large] › tests/e2e/touch.spec.ts:193:3 › keeps the buttons big, on screen and off the readouts at 1180x820 (619ms)
  ✓  139 [webkit-ipad-large] › tests/e2e/touch.spec.ts:193:3 › keeps the buttons big, on screen and off the readouts at 844x390 (590ms)
  ✓  140 [webkit-ipad-large] › tests/e2e/touch.spec.ts:212:1 › teaches all six lessons to two thumbs (2.5s)

  1 skipped
  139 passed (6.4m)

=== hud audit ===
Share of moments, 70 simulated seconds. The middle is the central 40% by 50% of the screen.
┌─────────┬──────────────────┬──────────────────┬───────────────────┬─────────────────┬────────────┐
│ (index) │ screen           │ covers the rider │ covers each other │ middle filled % │ at worst % │
├─────────┼──────────────────┼──────────────────┼───────────────────┼─────────────────┼────────────┤
│ 0       │ '1024x768'       │ 'callouts 0.9%'  │ '-'               │ 2.9             │ 11.8       │
│ 1       │ '1024x768 touch' │ 'callouts 0.9%'  │ '-'               │ 2.9             │ 11.8       │
│ 2       │ '1080x810 touch' │ '-'              │ '-'               │ 2.5             │ 9.9        │
│ 3       │ '1920x1080'      │ '-'              │ '-'               │ 0.7             │ 2.1        │
│ 4       │ '844x390 touch'  │ '-'              │ '-'               │ 7.7             │ 25.3       │
└─────────┴──────────────────┴──────────────────┴───────────────────┴─────────────────┴────────────┘
How far the rider stands out from what is behind (OKLab, hue counted double).
┌─────────┬──────────┬─────────┬──────────────────┬─────────────┬─────────┐
│ (index) │ tier     │ moments │ typical distance │ worst tenth │ faint % │
├─────────┼──────────┼─────────┼──────────────────┼─────────────┼─────────┤
│ 0       │ 'high'   │ 34      │ 0.296            │ 0.233       │ 2.9     │
│ 1       │ 'low'    │ 34      │ 0.323            │ 0.279       │ 0       │
│ 2       │ 'mid'    │ 34      │ 0.295            │ 0.248       │ 2.9     │
│ 3       │ 'potato' │ 34      │ 0.266            │ 0.229       │ 2.9     │
└─────────┴──────────┴─────────┴──────────────────┴─────────────┴─────────┘

=== perf budget ===
renderer: ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)
┌─────────┬──────────┬───────────────┬────────────┬────────┬────────┬────────┬──────────┬───────────────┬────────────┬────────┐
│ (index) │ tier     │ thumb buttons │ buffer     │ frames │ avg ms │ p95 ms │ calls    │ tris          │ tex MB     │ budget │
├─────────┼──────────┼───────────────┼────────────┼────────┼────────┼────────┼──────────┼───────────────┼────────────┼────────┤
│ 0       │ 'low'    │ 6             │ '702x526'  │ 156    │ 63.6   │ 66.7   │ '13/60'  │ '42.6k/80k'   │ '13.0/48'  │ 'pass' │
│ 1       │ 'high'   │ 0             │ '1280x800' │ 19     │ 391.2  │ 400.1  │ '19/150' │ '201.7k/400k' │ '25.9/256' │ 'pass' │
│ 2       │ 'mid'    │ 6             │ '1180x820' │ 11     │ 231.8  │ 233.4  │ '14/100' │ '84.8k/200k'  │ '20.8/128' │ 'pass' │
│ 3       │ 'potato' │ 6             │ '512x384'  │ 118    │ 33.3   │ 33.4   │ '13/40'  │ '28.6k/40k'   │ '7.1/32'   │ 'pass' │
└─────────┴──────────┴───────────────┴────────────┴────────┴────────┴────────┴──────────┴───────────────┴────────────┴────────┘
Software rendering: frame times are not representative. Only the budgets are asserted.

=== summary ===
┌─────────┬────────────────┬────────┬─────────┐
│ (index) │ step           │ result │ seconds │
├─────────┼────────────────┼────────┼─────────┤
│ 0       │ 'typecheck'    │ 'pass' │ '0.6'   │
│ 1       │ 'build'        │ 'pass' │ '0.8'   │
│ 2       │ 'unit tests'   │ 'pass' │ '5.5'   │
│ 3       │ 'safari audit' │ 'pass' │ '1.0'   │
│ 4       │ 'doctor'       │ 'pass' │ '2.0'   │
│ 5       │ 'e2e'          │ 'pass' │ '385.4' │
│ 6       │ 'hud audit'    │ 'pass' │ '45.4'  │
│ 7       │ 'perf budget'  │ 'pass' │ '43.8'  │
└─────────┴────────────────┴────────┴─────────┘
verify: PASS
```

## Publishing

1. `npm run verify` passes on the commit to publish.
2. `git push`. The Actions tab of the repository shows the deploy, and a red cross on the commit means that the live site did not change or does not match.
3. Open the live page on the iPad. An open page shows the new version at the next visit.
4. To go back, revert the commit here and push. The saved copies on the iPads follow on their next visit with a network.
