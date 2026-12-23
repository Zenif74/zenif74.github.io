# BOMBORA v1.0.0

Finished 2026-12-22, branch `bombora-v1`. Live at https://zenif74.github.io/bombora/ since the same day. The live copy is updated by hand, see the [README](README.md#update-the-live-site).

> **After this release (2026-12-23):** touch controls for iPad, faster and riskier scoring, a sunlit beach and a torn lip on every tier. See [docs/PLAYTEST.md](docs/PLAYTEST.md), round 5, and [docs/STATUS.md](docs/STATUS.md). Round 6 followed the same day: a clearer screen, a better grounded beach, a cost for falling in the barrel and fixes for Safari. The live copy has none of it yet, see [Before publishing](#before-publishing). Everything below describes the version that is live, except the screenshots and the section on publishing.

A complete keyboard-only surfing game: eight waves in three minutes, or three in about a minute, with pumping, carving, airs and first-person barrels, on four quality tiers. `npm run verify` passes. It has been tuned for teenagers in class over four playtest rounds, all played by Claude and by bots. No person and no real iPad has tried it.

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

JavaScript is 180 kB gzipped and there are no asset files. The method and its limits are in [docs/PERF.md](docs/PERF.md).

## Screenshots

Seed 4, autopilot riding. These images were regenerated after round 6, so they show the new version, not the live one.

| Scene | High | High | Low | Low |
|---|---|---|---|---|
| title | [1280x800](docs/screenshots/high-1280x800-title.jpg) | [1024x768](docs/screenshots/high-1024x768-title.jpg) | [1280x800](docs/screenshots/low-1280x800-title.jpg) | [1024x768](docs/screenshots/low-1024x768-title.jpg) |
| ride | [1280x800](docs/screenshots/high-1280x800-ride.jpg) | [1024x768](docs/screenshots/high-1024x768-ride.jpg) | [1280x800](docs/screenshots/low-1280x800-ride.jpg) | [1024x768](docs/screenshots/low-1024x768-ride.jpg) |
| barrel | [1280x800](docs/screenshots/high-1280x800-barrel.jpg) | [1024x768](docs/screenshots/high-1024x768-barrel.jpg) | [1280x800](docs/screenshots/low-1280x800-barrel.jpg) | [1024x768](docs/screenshots/low-1024x768-barrel.jpg) |
| air | [1280x800](docs/screenshots/high-1280x800-air.jpg) | [1024x768](docs/screenshots/high-1024x768-air.jpg) | [1280x800](docs/screenshots/low-1280x800-air.jpg) | [1024x768](docs/screenshots/low-1024x768-air.jpg) |
| wipeout | [1280x800](docs/screenshots/high-1280x800-wipeout.jpg) | [1024x768](docs/screenshots/high-1024x768-wipeout.jpg) | [1280x800](docs/screenshots/low-1280x800-wipeout.jpg) | [1024x768](docs/screenshots/low-1024x768-wipeout.jpg) |
| results | [1280x800](docs/screenshots/high-1280x800-results.jpg) | [1024x768](docs/screenshots/high-1024x768-results.jpg) | [1280x800](docs/screenshots/low-1280x800-results.jpg) | [1024x768](docs/screenshots/low-1024x768-results.jpg) |

## Known limitations

- No test on a real iPad or in Safari. The low tier is chosen correctly in an emulated iPad context and is well inside its budgets, but 30 fps on the device is unproven. The checklist is in the [README](README.md).
- The sound mix has not been judged by ear. Tests cover only that audio starts, pauses and raises no errors.
- Difficulty and grades were tuned with bots, not with players.
- In the three-minute session the first air takes 30 to 65 s for a player who only follows the prompts. In Class Mode it takes about 9 s.
- A bot that follows every prompt ends most three-minute sessions with an S, so that grade may be too easy.
- On low, the line where the lip lands can look like a smooth grey ridge up close.
- `?webgpu=1` is accepted but does nothing, and there is no planar reflection on high. Both were optional and were cut.

## Next steps

1. Watch five teenagers play Class Mode once each, without helping.
2. Run the iPad checklist on a school iPad.
3. Decide with those players in mind whether an S is too easy.

## Verification output

2026-12-23.

```text
=== typecheck ===


=== build ===
vite v8.4.5 building client environment for production...
transforming...
✓ 55 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.95 kB │ gzip:   0.57 kB
dist/assets/index-CEtFa6T_.css   12.44 kB │ gzip:   3.69 kB
dist/assets/index-DxL9bDKy.js   670.64 kB │ gzip: 180.30 kB

✓ built in 139ms

=== unit tests ===
RUN  v5.1.2


 Test Files  4 passed (4)
      Tests  72 passed (72)
   Start at  12:03:09
   Duration  3.40s (tests 97%, import 1%, transform 1%)

=== e2e ===
Running 13 tests using 1 worker

  ✓   1 tests/e2e/game.spec.ts:17:1 › plays from the title to a wipeout, results and a restart on the keyboard alone (1.5s)
  ✓   2 tests/e2e/game.spec.ts:64:1 › reaches air and barrel through the shared input state (689ms)
  ✓   3 tests/e2e/game.spec.ts:75:1 › keeps score and best across a reload, and repeats the daily seed (2.3s)
  ✓   4 tests/e2e/game.spec.ts:96:1 › plays Class Mode in a minute: one key to start, one key to go again (977ms)
  ✓   5 tests/e2e/game.spec.ts:120:1 › rides a friend's waves from a four-digit code, on the keyboard alone (1.3s)
  ✓   6 tests/e2e/game.spec.ts:170:1 › recovers from a lost context and resumes the ride (1.3s)
  ✓   7 tests/e2e/game.spec.ts:192:1 › pauses when hidden, resumes cleanly, and unlocks audio on the first key (1.7s)
  ✓   8 tests/e2e/game.spec.ts:217:1 › is silent until asked, and pauses when the window loses focus (1.5s)
  ✓   9 tests/e2e/game.spec.ts:238:1 › pauses, opens settings and overrides quality from the keyboard (2.0s)
  ✓  10 tests/e2e/game.spec.ts:255:1 › asks for landscape and holds the game in portrait (545ms)
  ✓  11 tests/e2e/game.spec.ts:274:3 › automatic quality › guesses low on an iPad 9 (1.3s)
  ✓  12 tests/e2e/game.spec.ts:280:3 › automatic quality › guesses high on a desktop (1.3s)
  ✓  13 tests/e2e/game.spec.ts:287:1 › rides for 30 seconds in real time on low without losing the context (30.8s)

  13 passed (49.0s)

=== perf budget ===
renderer: ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)
┌─────────┬──────────┬────────────┬────────┬────────┬────────┬──────────┬───────────────┬────────────┬────────┐
│ (index) │ tier     │ buffer     │ frames │ avg ms │ p95 ms │ calls    │ tris          │ tex MB     │ budget │
├─────────┼──────────┼────────────┼────────┼────────┼────────┼──────────┼───────────────┼────────────┼────────┤
│ 0       │ 'low'    │ '702x526'  │ 173    │ 57.3   │ 66.7   │ '12/60'  │ '38.5k/80k'   │ '13.0/48'  │ 'pass' │
│ 1       │ 'high'   │ '1280x800' │ 26     │ 367.9  │ 383.3  │ '18/150' │ '194.8k/400k' │ '25.9/256' │ 'pass' │
│ 2       │ 'mid'    │ '1180x820' │ 12     │ 220.8  │ 266.8  │ '13/100' │ '78.8k/200k'  │ '20.8/128' │ 'pass' │
│ 3       │ 'potato' │ '512x384'  │ 88     │ 33.3   │ 33.4   │ '12/40'  │ '26.4k/40k'   │ '7.1/32'   │ 'pass' │
└─────────┴──────────┴────────────┴────────┴────────┴────────┴──────────┴───────────────┴────────────┴────────┘
Software rendering: frame times are not representative. Only the budgets are asserted.

=== summary ===
┌─────────┬───────────────┬────────┬─────────┐
│ (index) │ step          │ result │ seconds │
├─────────┼───────────────┼────────┼─────────┤
│ 0       │ 'typecheck'   │ 'pass' │ '0.6'   │
│ 1       │ 'build'       │ 'pass' │ '0.7'   │
│ 2       │ 'unit tests'  │ 'pass' │ '4.1'   │
│ 3       │ 'e2e'         │ 'pass' │ '50.2'  │
│ 4       │ 'perf budget' │ 'pass' │ '42.3'  │
└─────────┴───────────────┴────────┴─────────┘
verify: PASS
```

## Before publishing

1. `npm run verify` passes on the commit to publish.
2. The iPad checklist in the [README](README.md#manual-ipad-checklist) is done on one school iPad, at least the first eleven lines. `npm run preview -- --host` serves the build to it over the local network, so this does not need the live site.
3. Decide on the side effects: friend codes give different waves than the live version, and best scores saved before the update were earned under easier scoring.
4. Copy the build and the documents by the steps in the [README](README.md#update-the-live-site).
5. Open the live page in a private window and on the iPad. Reload once, so an old copy is not what you see. Play one Class Mode run.
6. To go back, revert that one commit in the site repository.
