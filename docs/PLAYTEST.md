# Playtest

Audience: school teenagers, 14 to 17, on a laptop or an iPad, with a keyboard or by touch, in a classroom, sound off, about a minute at a time.

The playtester is Claude, reading screenshots, traces and code. Nobody under 18, and no person at all, has played these rounds. Scores out of 5 are one reviewer's judgment, with the evidence next to them. Software rendering was used, so nothing here is a claim about frame rate or input latency.

## How a round works

`npm run build && npm run playtest -- --round N` writes `artifacts/playtest/round-N/`:

- **Autopilot pass**, high at 1280×800 and low at 1024×768: a whole session, a 10 Hz `trace.json`, and screenshots at fixed times, on the first of each event type, and on results.
- **Human pass**, same tiers: real key presses through the browser. Hold W 400 ms, hold A 600 ms, Space at the lip, Shift in the pocket, then a deliberate wipeout.
- **Touch**, with `--touch` (round 6): the browser is a touch screen, and the autopilot pass starts with a tap, so the thumb buttons are on screen. The other passes still press keys, which hides them. Written to `round-N-touch`.
- **Idle pass**: 20 s on the title with no input, then 20 s after pressing Enter with no input.
- **Beginner bot**, in Node over many seeds: reacts late, holds keys too long, presses pump off the beat. It is a model of a new player, not a person.

Times are wall time. Slow motion counts at the speed the player sees it.

**Dead air** is time in a run when the player cannot score: paddling, wiping out, and the wait after a clean exit.

Each frame is scored 1 to 5 for readability (R), juice (J), clarity of goal (G) and "would I press Enter again" (E).

### Template

Session summary · What I liked · What I disliked · First 10 seconds · Doing nothing · Numbers that matter · Changes, with hypothesis and result · Hypotheses for the next round

## Round 0: assumptions

Written from the code and documents, before running anything. Round 1 says which were right.

| # | I expect | Because |
|---|---|---|
| 1 | About 5 s of nothing after Enter | The first wave starts at t = -5 and takeoff opens at about -1.2 |
| 2 | A wipeout costs about 3 s, not the 1.8 s in the code | The simulation runs at 0.6 speed during it, then the next wave needs 4 s more |
| 3 | Dead air is over 25% of a run | Eight waves, each with 4 to 5 s of approach plus an exit or a wipeout |
| 4 | A player who does nothing never rides | A missed wave is followed by another wave to miss |
| 5 | The pump meter is too small and too far from the rider to use | 10 px wide, at the bottom, and it shows position but not early or late |
| 6 | A wipeout does not say why | One callout, five different causes |
| 7 | A beginner gets C for the session, and probably for every wave | B needs 16,000 from three waves and a carve is worth 100 |
| 8 | The first wave is the dullest | It is the smallest and slowest and never has a barrel |
| 9 | The onboarding text is not read | Three cards with about 20 words each |
| 10 | The share string cannot be read aloud | `BOMBORA\|17\|52340\|A` |
| 11 | Low looks flat, with too little spray to feel fast | 160 particles against 900 on high, and only 13 of its 48 MB are used |
| 12 | Losing focus without hiding the tab does not pause | `blur` clears the keys but only `visibilitychange` pauses |

## Round 1: v1 as built

The game was not changed. Only a recording hook (`debug.onStep`) was added. Files: `artifacts/playtest/round-1`. Seed 4.

### Session summary

| | Autopilot, high and low | Beginner bot, 60 seeds, median |
|---|---|---|
| Score and grade | 46,295, A | 8,443, C. 51 of 60 sessions are a C |
| Best wave | 23,472 | |
| Top speed | 41 km/h | |
| Longest barrel, biggest air | 5.3 s, 1.6 s | |
| Wipeouts | 5 of 8 waves | 7 of 8 waves |
| First score event | 7.0 s | 7.1 s |
| First pump, air, barrel | 6.3 s, 57.6 s, 73.4 s | |
| Dead air | 25% (17% paddling, 8% wiping out) | 52% |
| Scoring events per 10 s | 7.7 | |
| Longest stretch with no event | 9.8 s | |

High and low play identically, because the simulation is the same.

### The finding that matters most

**Steering is worse than not steering.** The same 480 waves were ridden three ways:

| Rider | Median time on the wave before a wipeout |
|---|---|
| Presses Space, then nothing | 18.1 s, all the way to the closeout |
| Autopilot | 16.9 s |
| Beginner bot, who steers and pumps | **6.5 s** |

310 of the bot's 403 wipeouts are the whitewater catching it from behind. Each turn costs speed, the break never slows, and nothing on screen says it is coming. The scripted key presses show the same thing: one drop and one climb, and the rider goes from 20 km/h to 6 and disappears behind the lip (`human-low-08-at-the-lip.jpg`), then wipes out 5 seconds after standing up. A 15-year-old will read that as "this game is broken".

### What I liked

| Observation | Frame | Why it works for this audience |
|---|---|---|
| The barrel fills the screen and has a bright exit to aim at | `low-e-barrel.jpg` | It is the clip they would show a friend, and low keeps it |
| Water, light and wake hold up on low | `low-t030.jpg` | It does not look like a school-computer game |
| Air and Clean Exit callouts are big, with points | `high-e-air.jpg` | An instant "I did that" |
| The rider's black shape reads against green water | `high-t120.jpg` | You always know which way you are pointing |
| Enter from results starts a run at once | `low-results.jpg` | No menu in the way |

### What I disliked

| Observation | Frame | Why it fails |
|---|---|---|
| Nothing to do for the first 5.5 s of every run | `low-t000.jpg` to `low-t005.jpg` | The player decides in 10 s, and more than half of it is lying on a board |
| The rider stands on the board, then drops flat, at the start of each wave | `low-t000.jpg`, `high-e-reset.jpg` | Looks like a bug, eight times a session |
| WIPEOUT, with no reason | `human-high-10-after-air.jpg` | They cannot learn from it, so it is unfair |
| The wipeout takes 3.0 s, then 4 s more before standing | trace, 5 of 5 | The code says 1.8 s, but it runs in slow motion |
| The total does not move for whole waves | 33,845 in both `high-t120.jpg` and `high-t150.jpg` | Only the best three count, so later waves score "nothing" on screen for 30 s |
| The pump meter is 10 px wide, at the bottom, away from the rider | `high-e-pump.jpg` | You cannot watch it and the wave. Pressing too early (15% of the bot's presses) gives no reaction at all |
| The break is behind the camera while you ride | `low-t030.jpg` | The one danger is off screen, and the only sign is a 12 px label |
| Small cream callouts on a cream sky | `high-e-snap.jpg` | A 500-point move is hard to notice |
| The on-screen hint is empty while riding | `human-low-07-after-W-400ms.jpg` | The HUD says what happened, never what to do next |
| Three cards of about 20 words each | `idle-low-onboarding.jpg` | They will not read it |
| `BOMBORA\|4\|46295\|A` | `low-results.jpg` | Nobody can say that out loud |

### Frame scores

| Frame | R | J | G | E | Evidence |
|---|---|---|---|---|---|
| `low-t001` paddling | 3 | 1 | 2 | 1 | Clear picture, and nothing to do but hold W |
| `low-t005` take off | 4 | 2 | 4 | 3 | The one frame that says which key to press |
| `low-t010` carving | 3 | 3 | 2 | 3 | Good wake. Small callout, no next step |
| `low-t030` climbing | 3 | 3 | 2 | 3 | Cannot tell where the wave is breaking |
| `high-e-pump` | 3 | 2 | 2 | 3 | Rider washed out by the glare, meter easy to miss |
| `high-e-air` | 4 | 4 | 4 | 5 | Big number, spray, clear landing |
| `low-e-barrel` | 5 | 5 | 4 | 5 | The best moment in the game |
| `human-low-08` at the lip | 1 | 2 | 1 | 1 | The rider is hidden behind the lip at 6 km/h |
| `human-low-11` wipeout | 2 | 2 | 1 | 1 | Rider under water, no reason given |
| `low-results` | 4 | 3 | 3 | 3 | Clean, but no hint of how close the next grade is |
| `idle-low-title-20` | 4 | 2 | 4 | 3 | Handsome, and identical to 1 s |

### First 10 seconds

Enter, a wall of text, Enter, 5 s of paddling, a prompt, and one or two seconds of riding. The first points arrive at 7 s for a player who does everything right.

### Doing nothing

The title is the same picture at 1 s and at 20 s. After Enter, a wave passes under the board every 6 s with "Missed it", forever. The player never stands up.

### Numbers that matter

| | Value |
|---|---|
| Enter to standing | 5.6 s |
| Gap between waves, reset to standing | 3.4 to 4.4 s |
| Wipeout to reset | 3.0 s |
| Results to standing | 5.6 s |
| Onboarding | 1 screen, 63 words |
| Grades | B 16,000, A 36,000, S 58,000. The autopilot gets an A and never an S. The bot gets a C 85% of the time |

### Round 0 against round 1

Right: 1, 2, 3, 4, 5, 6, 7 (the session grade; single waves split between B and C), 9, 10, 12. Right but smaller than expected: 11, since low looks good and only lacks spray. Wrong: 8, because wave one is dull for its paddle-out, not for its size. Missed: steering is punished, the total freezes, and the rider stands up and lies down.

### Changes, ranked

| # | Finding | Hypothesis |
|---|---|---|
| 1 | Steering is punished | If the wave pushes a rider who falls back, and turns cost less, the bot's rides reach 10 s and carving beats doing nothing |
| 2 | Slow start and gaps | Starting wave one on the drop, and shortening gaps and wipeouts, gets standing under 1 s and dead air near 10% |
| 3 | Unexplained wipeouts | One line with the cause and the fix makes a wipeout a lesson |
| 4 | Invisible pump timing | A large meter beside the rider, with early, late and too high called out, lets a muted player learn the beat |
| 5 | No next step, danger off screen | One key prompt at a time, and a warning when the foam is close |
| 6 | Three minutes is too long for class | Class Mode: three waves in 60 s, from one key |
| 7 | Harsh grades | Thresholds set from the beginner bot, plus a bar to the next grade |
| 8 | Reading | Three cards of five words or fewer, a share line you can say, one key to copy |
| 9 | Weak feedback | A ticking wave score, bigger callouts, close calls, more spray on low |
| 10 | Sound and focus | Muted until asked for. Pause when the window loses focus |

### What was done

Before frames are the round 1 files above. After frames are `after-NN-*.jpg` in the same folder. Bot numbers are medians.

**1. Steering is punished.** The trace showed why: a held key kept turning the board until it pointed back into the break, and a long climb went over the back and ended the ride. Now a held turn settles at a steep climb or drop, the wave pushes a rider who falls behind, the back is closed until the last third of the wave, a falling board squares itself up near the water, and the barrel forgives a late Shift for 1.3 s.
Before `human-low-08-at-the-lip.jpg`, after `after-01-at-the-lip.jpg` and `after-01-chased.jpg`: the same keys now leave the rider on the face with the lip breaking just behind, which is also the most exciting frame so far.
Bot ride 6.3 s to 14.7 s, score 8,443 to about 39,000. The autopilot moved from about 50,000 to 57,000, so skill still wins. Frame score 1/2/1/1 to 4/4/3/4. **Kept.**

**2. Slow start and gaps.** Wave one now starts on the drop, with 100 points for dropping in. Later waves open for takeoff about half a second after the reset. A wipeout takes 1.3 s of wall time instead of 3.0, and a clean exit 0.7 s instead of 1.1. The rider no longer stands up and lies down at a reset.
Before `low-t001.jpg`, `high-e-reset.jpg`, after `after-02-one-second.jpg`, `after-02-reset.jpg`. A player who does nothing is now riding (`after-02-doing-nothing.jpg`).
Autopilot dead air 25% to 10.6%, bot 52% to 17%. Enter to standing 5.6 s to 0.7 s. First score 7.0 s to 0. Events per 10 s 7.7 to 9.9. Frame score 3/1/2/1 to 4/3/2/4. **Kept.**

**3. Unexplained wipeouts.** Every wipeout now names its cause and one fix in five words or so: Caught by the foam, Closed out, Lip on the head, Bad landing, Too slow, Hit the barrel wall, The barrel shut, Stood up in the barrel. A unit test fails if any wipeout has no reason.
Before `human-high-10-after-air.jpg`, after `after-03-wipeout-cause.jpg`. Frame score 2/2/1/1 to 5/3/4/3. **Kept.**

**4 and 5. Invisible pump timing, no next step.** One commit, because both live in the same part of the HUD. The meter is twice as wide, stands beside the rider and lights up when W will work. Every press gets an answer next to it: Pump!, Too early, Too late or Too high. Below the rider, one key and two or three words say what to do next. Drop, pump and climb prompts stop after 4 pumps and 3 climbs. Launch, barrel, foam and exit prompts stay. The screen edge glows red as the foam gets close. The first zone on the top bar is now called Foam.
Before `human-low-07-after-W-400ms.jpg`, `idle-low-play-12.jpg`, after `after-04-pump-now.jpg`, `after-04-pump-hit.jpg`, `after-05-doing-nothing.jpg`. All of it works muted. Frame score 3/2/2/3 to 5/4/5/4. **Kept.**

**6. Three minutes is too long for class.** C on the title starts Class Mode: three waves, about 58 s of wall time on autopilot, 44 s for the bot. All three count, the last two open a barrel, and it has its own best score. The waves are the same for everyone on the same day, so two people at one desk can compare scores. There is no countdown, only "Wave 1 of 3". Enter on the results repeats the same mode. The three-minute session is still what Enter starts.
Before `idle-low-title-01.jpg`, after `after-06-title.jpg`, `after-06-class-ride.jpg`, `after-06-class-results.jpg`. Bot median 18,301, autopilot about 41,000. **Kept.** (The after frames were taken with slightly slower waves than the final ones.)

**7. Harsh grades.** Thresholds now come from the beginner bot, not the autopilot. Three-minute session: B 12,000, A 30,000, S 55,000. Class Mode: B 6,000, A 17,000, S 36,000. The HUD shows the current grade and the points to the next one, and the results show it as a bar.
Bot with 0.35 s reactions: C 85% of the time before, never now (B 19, A 34, S 7 of 60). A slower bot, 0.6 s: C 2, B 34, A 24. The autopilot sits on the A to S line. Before `low-results.jpg`, after `after-07-goal.jpg`, `after-08-results.jpg`. Frame score 4/3/3/3 to 5/4/5/5. **Kept.**

**8. Reading.** Same commit as 7, because both rebuild the results screen. Onboarding is 13 words in three panels, pump first with a moving meter, one key to leave, shown once. The share line reads `BOMBORA: 45,042, grade S, Class Mode Dec 22. Beat that.` and C copies it. A run on other waves gives their code instead, now at most four digits.
Before `idle-low-onboarding.jpg`, after `after-08-onboarding.jpg`. Frame score 3/1/2/2 to 5/3/5/4. **Kept.**

**9. Weak feedback.** The total now rolls up, and jumps in size on a big gain. "+4,156 this wave" ticks under the combo, because the total stands still while the current wave is below the best three. Callouts are a third larger, on a dark plate, and pop in. The combo pops when it rises and turns orange from ×2. Escaping the foam after it was nearly on you is a Close call, worth 200: about one per bot session, in 29 of 40. Landing an air throws more water and jumps the field of view by 7 degrees, a good pump by 2.5. Both are off with reduced motion. Low has 420 particles instead of 160, still 1 draw call.
Before `low-t030.jpg`, `low-e-air.jpg`, after `after-09-score.jpg`, `after-09-air.jpg`, `after-09-clean-exit.jpg`. Frame score 3/2/3/3 to 4/4/4/4. The movement itself cannot be judged from stills. **Kept.**

**10. Sound and focus.** A new save starts muted, and the title names M as the sound key. A short "Sound on" or "Sound off" confirms it. An existing save keeps its setting. Losing window focus now pauses, so a glance at another window does not cost a wave, and Enter resumes at the same score. A browser test covers both.
After `after-10-title.jpg`. Frame score unchanged. **Kept**, because a loud first key press could end the game for a whole class.

## Round 2: after ten changes

Files: `round-2` and `round-2-class`. Seed 4. The session ends at 164 s, so there is no 180 s frame.

### Session summary

| | Autopilot | Round 1 | Class Mode, autopilot | Beginner bot | Round 1 |
|---|---|---|---|---|---|
| Score and grade | 54,661, A, 339 short of an S | 46,295, A | 45,042, S | 35,906, A | 8,443, C |
| Best wave | 23,865 | 23,472 | 18,266 | | |
| Top speed | 44 km/h | 41 | 43 | | |
| Longest barrel, biggest air | 5.1 s, 1.6 s | 5.3 s, 1.6 s | 4.1 s, 1.6 s | | |
| Wipeouts | 5 of 8 | 5 of 8 | 2 of 3 | 8 of 8 | 7 of 8 |
| First score, pump | 0 s, 0.7 s | 7.0 s, 6.3 s | the same | 0 s | 7.1 s |
| First air, barrel | 43 s, 63 s | 58 s, 73 s | 6.5 s, 24 s | | |
| Dead air | 10.6% | 25% | 9.5% | 17% | 52% |
| Scoring events per 10 s | 9.9 | 7.7 | 10.3 | | |
| Longest stretch with no event | 5.2 s | 9.8 s | 4.1 s | | |

### The finding that matters most

**The game's own exit prompt did not work.** "D, Hold to exit over the top" shows for the last fifth of every wave. A bot that does exactly that got out cleanly on 9 of 107 waves. The board stuck on the lip and rode there until the wave closed on it. That is why the bot wiped out on all eight waves in round 2, while the score looked healthy. Following the instructions and being punished is worse than having no instructions. In v1 the same bot reached that part of a wave on 2 of 240 waves, and got out on neither, so nobody got far enough to notice.

The harness missed it because the autopilot never needs the prompt and the bot ignored it. The bot can now follow it, and its keys are replayed in the page, so its view gets screenshots too (`bot-low-*.jpg`).

### What I liked

| Observation | Frame | Why it works for this audience |
|---|---|---|
| Standing on a wave within a second, with one key to press | `human-low-03-first-second.jpg` | The hook is before the first glance away |
| "Pump!" next to the rider | `low-t060.jpg` | The lesson and the reward are in the same place |
| "Grade B, 3,593 to A" | `low-e-air.jpg` | There is always something nearly reached |
| The wipeout card | `low-e-wipeout.jpg` | One cause, one fix, then back in 1.3 s |
| The third Class Mode wave opens a big barrel at 45 s | `high-t045.jpg` in the class folder | A minute ends on the best thing in the game |

### What I disliked

| Observation | Frame | Why it fails |
|---|---|---|
| The exit prompt, above | `low-e-wipeout.jpg` | Punished for doing as told |
| The rider vanishes behind the lip | `low-t090.jpg`, `before-12-behind-lip.jpg` | The bot spends about 20% of its ride there, steering a rider it cannot see |
| The title is still, and never says Enter on the button | `idle-low-title-01.jpg`, `idle-low-title-20.jpg` | The same picture for 20 s, and no surfer in a surfing game |
| Wave number, wave score and the title's key help are 14 px and grey | `low-t010.jpg` | Unreadable at arm's length on an iPad |
| "Too high" stays on screen after the wipeout | `low-e-wipeout.jpg` | Two messages, and the small one is wrong by then |

### Frame scores

| Frame | R | J | G | E | Evidence |
|---|---|---|---|---|---|
| `low-t001` | 4 | 3 | 5 | 4 | Riding, with one key shown |
| `low-t010` | 4 | 4 | 4 | 4 | Combo and goal are clear, wave line is not |
| `low-t030` | 4 | 4 | 4 | 4 | Points pop, and the wave score ticks |
| `low-e-air` | 5 | 4 | 4 | 5 | Large callout on a plate |
| `low-t090` | 1 | 4 | 2 | 3 | 2,000 points, and no rider to be seen |
| `low-e-barrel` | 5 | 5 | 4 | 5 | Still the best moment |
| `low-e-wipeout` | 4 | 3 | 3 | 4 | Clear card, stray tag, advice that did not work |
| `human-low-08` at the lip | 4 | 3 | 4 | 4 | The rider is in view and still riding. Was 1/2/1/1 |
| `low-results` | 5 | 4 | 5 | 5 | 339 more for an S |
| `idle-low-title-20` | 3 | 2 | 3 | 3 | Handsome, still, key help hard to read |

### First 10 seconds

Enter, thirteen words, Enter, and the rider is up with "W, Pump now" under them. The autopilot has 1,576 points at 5 s.

### Doing nothing

The title does not change in 20 s. After Enter, the rider rides wave one to its end without a key pressed, with "A, Drop down" on screen, then the closeout card says what to do and wave two arrives.

### Numbers that matter

| | Round 1 | Round 2 |
|---|---|---|
| Enter to standing | 5.6 s | 0.7 s |
| Gap between waves, reset to standing | 3.4 to 4.4 s | 1.1 to 2.1 s |
| Wipeout to reset | 3.0 s | 1.3 s |
| Results to standing | 5.6 s | 0.7 s |
| Onboarding | 63 words | 13 words |
| Bot grades, of 60 | 51 C | 17 B, 36 A, 7 S |
| Exit prompt works | not measured | 8% |

### Hypotheses for round 3

| # | Finding | Hypothesis |
|---|---|---|
| 11 | The exit prompt fails | If holding D at the lip always goes over the back once the prompt is up, it works over 90% of the time |
| 12 | Rider hidden behind the lip | A dark shape through the water keeps the rider readable there, for two draw calls |
| 13 | Still title | A surfer working the wave behind the menu, and Enter on the button, tells a bystander what this is and how to start |
| 14 | Small grey text, stray tag | 17 px and full contrast for anything the player needs, and nothing left over from the last wave |

### What was done

**11. The exit prompt.** Once the prompt is up, D at the lip takes the board over the back, curl or no curl. A slow climb out still counts as clean above 5 km/h instead of 9. A unit test plays 12 seeds and fails if following the prompt works less than 90% of the time.
Bot that follows it: 9 of 107 before, 104 of 107 after. Before `low-e-wipeout.jpg`, after `after-11-exit.jpg`. Frame score 4/3/3/4 to 5/4/5/5. **Kept.**

**12. Rider hidden behind the lip.** Where water covers the rider, a dark shape shows through it. It is the same mesh drawn once more, only where it is hidden, so nothing changes in the open. Two more draw calls, on every tier.
Before `before-12-behind-lip.jpg`, after `after-12-behind-lip.jpg`: the same seed, keys and moment. Frame score 1/4/2/3 to 4/4/4/4. **Kept.**

**13. Still title.** A surfer now works an open wave beside the menu, and the first button says Paddle out (Enter). The first two camera positions were reverted: one put the rider behind the lip, the other showed the lip so close that low quality looked like folded paper.
Before `idle-low-title-20.jpg`, after `after-13-title.jpg`. Frame score 3/2/3/3 to 5/4/5/4. **Kept.** The title no longer shows the wave breaking, which is a loss, and the first ride shows it within ten seconds.

**14. Small grey text, stray tag.** Wave number, wave score, grade and the title's key help are 17 px, bold and full contrast. The pump tag disappears when the ride ends.
Before `low-t010.jpg`, `low-e-wipeout.jpg`, after `after-14-hud.jpg`, `after-14-wipeout.jpg`. Frame score 4/4/4/4 to 5/4/5/4. **Kept.**

## Round 3: after fourteen changes

Files: `round-3` and `round-3-class`. The frames and the table were taken after change 15 below, which came from a new test at the start of this round. The autopilot ignores prompts, so only the prompt rows depend on that change.

### Session summary

| | Autopilot | Class Mode, autopilot | Beginner bot | Class Mode, bot |
|---|---|---|---|---|
| Score and grade | 59,227, S | 41,245, S | 32,259, A | 18,235, A |
| Best wave | 23,215 | 15,619 | | |
| Top speed | 44 km/h | 43 km/h | | |
| Longest barrel, biggest air | 5.2 s, 1.6 s | 4.1 s, 1.5 s | | |
| Wipeouts | 4 of 8 | 2 of 3 | 7 of 8 | 3 of 3 |
| First score, pump, air, barrel | 0, 0.7, 43, 63 s | 0, 0.7, 6.5, 24 s | 0 s, first score | the same |
| Dead air | 10.1% | 9.6% | 17% | 15% |
| Scoring events per 10 s | 10.2 | 10.0 | | |
| Longest stretch with no event | 5.2 s | 4.3 s | | |

Dead air on autopilot is a hair over the 10% goal in the three-minute session and under it in Class Mode. A new player still loses about 16%, nearly all of it to wipeouts.

### The finding that matters most

**Following the prompts did not lead to the barrel.** After the exit prompt, every other prompt deserved the same test, so a third bot presses only what the screen says, 0.35 s late. It got 7 barrels on 205 hollow waves. The prompt said to hold Shift, but the tube opens behind a rider in trim and Shift speeds the board up. The best moment in the game was hidden behind something no one was told. The same bot was also left with no advice once it had pumped four times and climbed three times, so slow readers finished with a C 29 times in 40.

### What I liked

| Observation | Frame | Why it works for this audience |
|---|---|---|
| The rider stays readable behind the lip | `bot-low-behind-lip-1.jpg` | The scariest place on the wave is now playable |
| Clean Exit +3,250 for doing what the prompt says | `bot-low-clean-exit-1.jpg` | Every wave can end on a win |
| "Pump! Foam behind you" with the edge glowing red | `bot-low-t030.jpg` | Tension with a way out |
| The surfer on the title | `idle-low-title-05.jpg` | You know what it is from across a room |

### What I disliked

| Observation | Frame | Why it matters |
|---|---|---|
| Doing nothing scores 188 points in 20 s and one long hint | `idle-low-play-05.jpg` | Fine for a first look. "Drop down" for 15 s will not hold anyone |
| The lip edge is a smooth ridge on low | `bot-low-behind-lip-4.jpg` | Known since v1, and seen more often now that players survive near it |
| Airs are rare for a player who only follows prompts: 6 in 320 waves | trace | 22 km/h at the lip needs a pump just before |

### Frame scores

| Frame | R | J | G | E | Evidence |
|---|---|---|---|---|---|
| `low-t002` | 4 | 3 | 5 | 4 | One key shown |
| `low-t090` | 5 | 5 | 4 | 5 | Air +2,250, spray, rider in full view |
| `low-t150` barrel exit | 5 | 5 | 4 | 5 | 2,372 to an S on the last wave |
| `bot-low-behind-lip-1` | 4 | 4 | 5 | 4 | Shape through the water, one key |
| `bot-low-t030` | 5 | 4 | 5 | 5 | Danger and answer together |
| `idle-low-title-05` | 5 | 4 | 5 | 4 | Surfer, and Enter on the button |
| `idle-low-play-05` | 5 | 2 | 4 | 3 | Clear, but nothing happens until they press |
| `low-results` | 5 | 4 | 5 | 5 | Go again is one key |

### First 10 seconds, and doing nothing

The first 10 seconds are as in round 2. With no input, the title shows a moving surfer from the first frame and Enter is on the button. After Enter the rider rides, with one key prompt on screen from the first second.

### Numbers that matter

| | Round 1 | Round 2 | Round 3 |
|---|---|---|---|
| Autopilot dead air | 25% | 10.6% | 10.1% |
| Beginner bot, median score | 8,443 | 35,906 | 32,259 |
| Beginner bot, C grades of 60 | 51 | 0 | 1 |
| Exit prompt works | not measured | 8% | 96% |
| Barrels for a prompt follower | not measured | 7 of 205 | 205 of 205 |
| Prompt follower, median score | not measured | 13,514 | 25,200 |

The bot's median fell between rounds 2 and 3 because waves that used to run into a closeout now can end earlier with an exit. Grades hardly moved.

### What was done

**15. Teaching the barrel.** As a hollow section starts, the prompt is "S, Slow down, barrel behind". Shift comes up only when the tube is over the rider. If nothing has scored for 3 s, the drop, pump and climb prompts come back. A unit test fails if following the prompts misses more than 15% of barrels or ever ends in a C, in both modes and at two reaction speeds.
Barrels 7 of 205 to 205 of 205. Session grades at 0.35 s, 24 B and 16 C to 6 A and 34 B; at 0.6 s, 1 A, 10 B, 29 C to 1 S, 15 A, 24 B. Class Mode ends in an A 39 times in 40. After frames `after-15-slow.jpg`, `after-15-tuck.jpg`, `after-15-barrel.jpg`. Frame score 4/3/2/3 to 5/5/5/5. **Kept.**

### Where this stops

The round 3 frames gave no other finding of that size. What is left needs people or hardware: see Unproven in [STATUS.md](STATUS.md). The bots cannot say whether any of this is fun.

## Round 4: three gaps left by round 3

Files: `artifacts/playtest/round-4`. Asked for by the owner: teach airs, find the 1440p frame-time jump, let players share waves by code.

### Round 4: hypotheses

| Gap | What round 3 showed | Hypothesis | Counts as closed when |
|---|---|---|---|
| 1. Airs | A bot that follows every prompt landed 6 airs in 320 waves | The launch prompt comes up at the lip, when a player 0.35 s late has already lost the speed. If it comes on the way up, and Space can be held, following it works | At least 60% of launch prompts and 60% of waves end in a landed air, over 12 seeds, both modes, delays around 0.35 s and 0.6 s |
| 2. 1440p frame time, later changed to 1080p and low-end iPads first | p95 went from 1.0 ms in v1 to 5.8 ms, one run each | One of: the shape behind the lip (12), low-tier particles (9), the title scene (13), the landing camera punch (9). Or noise: neither number was repeated | The cause is one named change, shown by repeated runs, and fixed or written down |
| 3. Friend's code | The share line has a code nobody can type in | Four digits on the title turn a score into a challenge | F, four digits, Enter starts the same waves, and the results show the code |

### 16. Teaching airs

**What was wrong.** The launch prompt came up at the lip, with the board already slowing down, so anyone who needed 0.35 s to read it was too late. After the first few pumps the coach also went quiet for good, and the rider sat in trim with no reason to go up.

**What changed**

- The prompt "Space, Launch" opens halfway up a climb that will still have 22 km/h at the lip, and stays until the board leaves the lip or turns away. A person sees it for 0.4 to 0.6 s.
- Space can be held on the way up. It points the board at the lip and launches there, so one key finishes the move. A tap at the lip works as before.
- Until a wave has had its air, the coach keeps saying pump, climb, launch, also to a player who knows the basics. After that it goes quiet again.
- The pump prompt leads by 0.2 s on the way down.
- A press of Space that comes to nothing gives one reason and one word: "TOO SLOW, Pump", "NOT AT THE LIP, Climb", "WRONG ANGLE, Climb".

The speed an air needs did not change. Lowering it to 18 km/h gave more airs for slow readers, but it would have meant rewriting a test that guards the rule, so it was dropped.

**Result.** Prompt follower, 60 seeds, each session up to 0.08 s faster or slower than the delay shown. "Prompts" counts launch prompts that ended in a landed air. "Waves" counts waves with at least one air.

| | Prompts, before | Prompts, now | Waves, before | Waves, now |
|---|---|---|---|---|
| Three minutes, 0.35 s | 41% | 99% | 5% | 74% |
| Three minutes, 0.6 s | 88% | 77% | 48% | 59% |
| Class Mode, 0.35 s | 61% | 100% | 45% | 100% |
| Class Mode, 0.6 s | 56% | 68% | 56% | 73% |

Round 3 counted 6 airs in 320 waves with a delay of exactly 0.35 s in the three-minute session. The test in `session.test.ts` plays 12 seeds in both modes at both delays and fails below 60% of prompts, or if half the waves or more have no air.

Slow readers in the three-minute session land a smaller share of prompts than before, 77% against 88%, because the prompt now also comes up on harder waves. They still get an air on more waves.

**Side effects.** The beginner bot does not read prompts, and its grades hardly moved. A player who follows every prompt now ends most three-minute sessions with an S. The thresholds were left alone, because the wave codes depend on everyone sharing them, but S may turn out too easy.

**Frames.** Class Mode, seed 1, first air of the prompt follower: `before-16-*` and `after-16-*`. Before, the prompt is up for a moment at the top of the face. After, it is up while the board is still climbing. In the three-minute session the first air still takes 30 to 65 s, because the first small waves rarely give 22 km/h at the lip. In Class Mode it takes about 9 s.

### 17. Frame time: the spike, and the real cost under it

The owner corrected the target part way through: the desktop monitor is 1080p, and low-end school iPads matter most. So the low tier came first and desktop was measured at 1080p.

**The 5.8 ms spike was not the game.** The same round 3 build gives 1.0 ms at 1440p in repeated runs on a quiet computer. With every processor core kept busy by something else it gives 5.6 to 7.1 ms, and v1 gives 4.4 to 5.2 ms. It was one reading, most likely taken while the computer was busy.

**Under it was a real cost, and it was worse on low.** Processor time per drawn frame shows how much work a build does. Load inflates it too, so builds took turns in the same run and only numbers from one run are compared.

| Low tier, ride, 1080x810 at 2x, processor ms per frame | |
|---|---|
| v1 | 4.3 |
| After change 8 | 5.3 |
| After change 9 | 6.0 |
| Round 4 before the fix | 5.7 |
| Round 4 after the fix | 4.2 |

The after-8 and after-9 rows come from an earlier, noisier run in which v1 gave 4.2 and round 4 gave 6.2.

| Suspect | Finding |
|---|---|
| Pump meter and prompts (4) | **First cause.** The meter follows the rider inside one big HUD layer, so the browser redrew parts of the HUD on every frame |
| Rolling score (9) | **Second cause.** The number changed on every frame, with three wide blurs behind the text |
| Low-tier particles (9) | Not measured on their own. Hiding the HUD alone removed about half of the frame's processor time |
| Rider shape through the lip (12) | About 0.03 ms of script on desktop. Hiding it when nothing covers the rider saved nothing that could be measured, so that change was reverted |
| Title surfer (13), camera punch (9) | No difference in the title and air scenes |

**What changed.** What moves every frame has its own layer and moves by transform. The score rolls ten times a second, the labels around it change three times a second. On low and potato the text has two tight shadows instead of three wide ones. Pieces of HUD redrawn per frame on low: v1 2.0, before 4.5, now 1.6.

**By scene**, one run each. Ride and barrel own the slowest frames in both tiers.

| | Low, processor ms: v1, before, now | High 1080p, p95 ms: v1, before, now |
|---|---|---|
| Title | 3.5, 3.7, 3.5 | 0.7, 0.8, 0.8 |
| Ride | 4.2, 6.4, 5.0 | 0.8, 0.9, 0.9 |
| Barrel | 3.3, 5.5, 4.8 | 0.8, 1.4, 0.8 |
| Air | 2.6, 4.6, 2.9 | 0.7, 0.8, 0.8 |
| Wipeout | 2.6, 4.0, 3.0 | 0.8, 0.8, 0.8 |
| Results | 2.2, 3.1, 2.9 | 0.8, 0.9, 0.8 |

These are times on a fast desktop. They show which build does less work, not what frame rate an iPad reaches. Safari also draws text differently from Chrome, so the gain there is likely but not proven.

Frames `before-17-low-hud.jpg` and `after-17-low-hud.jpg`: same layout, slightly crisper text. **Kept.**

### 18. Friend's code

**What was wrong.** The share line named waves nobody could type in, and the daily waves had a six-digit number.

**What changed**

- F on the title opens four boxes. Type the digits, press Enter, ride. Backspace takes a digit back and Esc goes back. Keys are read by position and there is no text field, so nothing holds on to WASD.
- A code starts in Class Mode, because that is what a class shares. C switches to three minutes. The share line says which one it was.
- The results show the code in large digits with the best score on it so far. Go again keeps a friend's waves.
- The share line is now `BOMBORA: 45,042, S, Class, Dec 22, code 0473. Beat that.` For the day's waves it says Daily instead of the date.
- Every seed the game picks now has at most four digits, the daily one too. The best score is kept for the last 100 codes played, for each mode.
- One more button made the title too tall for a small laptop window, so the big name shrinks with the height.

The new browser test caught a style clash that broke the layout of the code screen, before any frame was looked at.

Frames, low tier: `before-18-title.jpg`, `before-18-results.jpg`, `after-18-title.jpg`, `after-18-code-typing.jpg`, `after-18-code-ready.jpg`, `after-18-results.jpg`. **Kept.**

### 19. The wake was the dearest piece of script

A profile of a ride on low showed one function taking more than half of the game's own script time: the height of the small chop, 0.49 of about 0.9 ms per drawn frame. The wake behind the board asked for the exact slope of the water at both edges of every piece, five wave sums a point, only to lift the wake 5 cm off the surface.

It now takes the slope from the breaking wave without the chop. The lift moves by 1.3 mm on average and 3.7 mm at most. That function is down to 0.11 ms per drawn frame.

| Low tier, one run each, processor ms per frame | v1 | Before | Now |
|---|---|---|---|
| Title | 3.1 | 3.1 | 2.7 |
| Ride | 4.2 | 4.2 | 3.9 |
| Barrel | 3.5 | 3.7 | 3.1 |
| Air | 3.1 | 2.9 | 2.4 |
| Wipeout | 2.6 | 2.4 | 2.7 |
| Results | 2.2 | 2.6 | 2.2 |

The machine was quieter here than in section 17, so compare columns, not sections. Wipeout is within the noise of one run. **Kept.**

### 20. Lip edge on low, tried and reverted

The edge asks for so much foam that the pattern fills in. Asking for less, 0.68 instead of 0.95, was meant to let the pattern show. In all three frames compared the edge became a smooth folded sheet instead, with a hard line down its middle. Juice for the edge went from 3 to 2. **Reverted.** The next idea is to change how the pattern is laid along the lip, which is a bigger change.

Frames: `tried-20-low-lip-edge.jpg`, before on the left.

## Round 4 summary

| Gap | Result |
|---|---|
| Airs | A player who follows the prompts lands 77% to 99% of the airs offered in three minutes, 68% to 100% in Class Mode |
| Frame time | The 5.8 ms was a busy computer. The real cost was the HUD on low, from changes 4 and 9. Low now does no more work than v1 |
| Friend's code | F, four digits, Enter. On the results and in the share line |
| Lip edge | One try, worse, reverted |

Dead air was left alone. Still for a person: a real iPad, the sound by ear, a real teenager, and how the keys feel. The top grade may be too easy now that prompts lead to both barrels and airs.

# Round 5: touch, risk and a beach

2026-12-23. The owner asked for four things: play on an iPad without a keyboard, faster and riskier play with an S that is earned, a sunlit Miami beach, and a better lip on low. Numbers are from `npm run pacing`, 60 seeds per player, the round 4 build against this one. The stand-ins: *prompts* does what the prompt says after a reading delay, *beginner* also makes mistakes, *autopilot* rides cleanly, *ace* takes risks.

## Three minutes

| Player | Median score | S / A / B / C | First air, s | First barrel, s |
|---|---|---|---|---|
| Autopilot | 58,821 → 124,533 | 46/14/0/0 → 7/53/0/0 | 24.2 → 6.9 | 43.2 → 10.7 |
| Prompts, 0.35 s | 66,261 → 103,329 | 44/16/0/0 → 1/59/0/0 | 44.9 → 4.1 | 43.0 → 12.5 |
| Prompts, 0.6 s | 59,219 → 109,936 | 40/20/0/0 → 1/59/0/0 | 47.9 → 11.9 | 44.4 → 12.5 |
| Beginner, 0.35 s | 35,486 → 66,367 | 7/35/18/0 → 0/35/25/0 | 28.6 → 10.2 | 62.8 → 22.6 |
| Beginner, 0.6 s | 28,441 → 45,185 | 4/25/31/0 → 0/13/47/0 | 29.4 → 11.2 | 61.3 → 26.5 |
| Ace (new) | 168,638 | 59/1/0/0 | 4.2 | 11.0 |
| No input | C, 60 of 60, both | | | |

## Class Mode

| Player | Median score | S / A / B / C | First air, s | First barrel, s |
|---|---|---|---|---|
| Autopilot | 42,610 → 95,261 | 58/2/0/0 → 0/60/0/0 | 6.6 → 6.9 | 24.4 → 10.2 |
| Prompts, 0.35 s | 37,217 → 62,595 | 37/23/0/0 → 0/60/0/0 | 10.2 → 4.1 | 25.8 → 12.4 |
| Prompts, 0.6 s | 31,175 → 55,743 | 12/47/1/0 → 0/56/4/0 | 11.9 → 12.0 | 25.3 → 12.3 |
| Beginner, 0.35 s | 22,206 → 34,914 | 12/32/16/0 → 1/30/28/1 | 10.5 → 9.9 | 36.7 → 20.3 |
| Beginner, 0.6 s | 17,816 → 28,594 | 2/30/27/1 → 0/21/38/1 | 10.8 with the new build | 18.6 with the new build |
| Ace (new) | 119,818 | 60/0/0/0 | 4.2 | 10.4 |

Beginners fall slightly more: 0.68 falls per wave against 0.61 in three minutes, 0.65 against 0.56 in Class Mode (0.35 s). The waves are faster. More than one beginner in ten never gets a barrel in Class Mode.

The first try at scoring let every prompt follower reach an S, because the barrel was multiplied by combo and by Flow. It now takes combo only and pays by depth.

## Seen and fixed in the frames

- The barrel exit callout covered the rider in the air. Callouts moved left of center, and notes go under the text.
- The first box on the code screen sat lower than the others. It shared a class name with the results bar.
- Bright sky clipped to white on potato. It has its own soft tone curve now.
- The low lip was a smooth folded ridge. The coarse mesh stepped over the tip of the lip. It now always has a row there, and a torn curtain covers the edge.

Not tested by a person, on a real iPad, or in Safari.

# Round 6: a clearer screen, a cost for risk, and Safari

2026-12-23. Files: `artifacts/playtest/round-6`, `round-6-touch` and `round-6-class-touch`. The touch autopilot passes start with a tap and ride with the thumb buttons on screen, which no earlier playtest did. The touch idle pass started with a key, so its buttons were hidden. Still no person and no iPad.

## What was wrong

1. **Callouts piled up.** Three at a time, up to 42 px high, beside the rider. "Take off" repeated what the prompt said.
2. **Text relied on shadows,** which is not enough over white foam.
3. **Falling in the barrel was free.** The skilled bot with slow hands was caught in it on most waves and got more S grades (40 of 60) than the quick one (12 of 60).
4. **The first 30 seconds knocked beginners down about once.** Mostly the barrel wall and the lip.
5. **The shoreline got lost** in sand-coloured reflections, props had no shadow, and the towers looked like offices.

## The HUD, measured

`npm run hud:audit`, 70 simulated seconds on autopilot, five looks a second. The middle is the central 40% by 50% of the screen.

| Screen | Callouts on the rider | Middle filled, average | Middle filled, worst |
|---|---|---|---|
| 1024×768 touch | 3.1% to 0.6% | 9.4% to 2.9% | 43.8% to 11.8% |
| 1080×810 touch | 2.9% to 0% | 8.2% to 2.5% | 39.7% to 9.9% |
| 1920×1080 keys | 0% to 0% | 2.9% to 0.7% | 18.1% to 2.1% |
| 844×390 touch | 19.7% to 0% | 36.6% to 7.2% | 104% to 22.3% |

The rider's new coral top did **not** raise the measured difference from the background. The black suit was already far from it in brightness. It was kept because it differs in hue as well, which is a judgment by eye.

## Grades, 60 runs each, S/A/B/C

Both columns use the same bots, so "before" is not the round 5 table for the ace.

| Player | 3 minutes, before | 3 minutes, now | Class Mode, before | Class Mode, now |
|---|---|---|---|---|
| Ace, no mistakes | 60/0/0/0 | 60/0/0/0 | 60/0/0/0 | 60/0/0/0 |
| Skilled, quick hands | 12/48/0/0 | 12/47/1/0 | 7/53/0/0 | 17/43/0/0 |
| Skilled, slow hands | 40/20/0/0 | 8/40/12/0 | 28/32/0/0 | 10/48/2/0 |
| Follows the prompts, 0.35 s | 1/59/0/0 | 1/59/0/0 | 0/60/0/0 | 0/55/5/0 |
| Beginner, 0.35 s | 0/35/25/0 | 0/23/37/0 | 1/30/28/1 | 2/25/32/1 |
| Beginner, 0.6 s | 0/13/47/0 | 0/6/53/1 | 0/21/38/1 | 0/14/45/1 |

| First 30 seconds, beginner | 0.35 s, 3 min | 0.35 s, Class | 0.6 s, 3 min | 0.6 s, Class |
|---|---|---|---|---|
| Falls, before to now | 0.97 to 0.62 | 1.10 to 0.67 | 1.10 to 0.75 | 1.10 to 0.78 |

First air and first barrel hardly moved: 4 s and 12.5 s for a prompt follower, about 10 s and 23 s for the quicker beginner. More than one beginner in ten still never gets a barrel in Class Mode.

## Safari audit, from code and emulation

Fixed: the bundle no longer needs a browser newer than Safari 15.4; side swipes are refused; no lit button after a tap; menu rows at least 44 px; no sound engine while muted. Already right: pinch, double tap, selection, pull to refresh, pause on blur and hide, sound only after a tap, landscape prompt.

# Round 7: publish, Safari's engine, offline, and lessons

2026-12-23. Asked for by the owner: put the current game online from source, run the suite in WebKit as an iPad, make it survive bad Wi-Fi, and add a way to learn one skill at a time. Still no person and no real iPad.

## Hypotheses

Written before any work.

| # | Area | I expect | Because | Counts as closed when | Result |
|---|---|---|---|---|---|
| 1 | Publish | The live copy went stale because copying was four manual steps, not because anything is broken | The README steps work but nothing notices when they are skipped | One command builds, copies and commits, and `npm run check:live` fails on an old copy | Held |
| 2 | Publish | Two builds of the same source are byte for byte the same | No dates or random names go into the bundle | The same version string from two builds in different folders | Held |
| 3 | Safari | Few game bugs, more test bugs: the touch tests drive Chromium directly | Round 6 fixed what could be found by reading | The whole suite passes in WebKit at 1024×768 and 1180×820 | Held: one game bug, three test problems |
| 4 | Safari | Sound and the clipboard behave differently | Safari ties both to a tap | Each difference is in DECISIONS.md | Held for the clipboard, not for sound |
| 5 | Offline | One visit is enough to play offline, because the whole game is six or seven small files | No assets are fetched during play | A reload without a network rides a whole Class Mode run | Held |
| 6 | Offline | The risk is an old copy that will not go away, not a missing one | Caches outlive releases | A new build replaces the old one on the next online load, and only `/bombora/` is ever cached | Held. It took one fix |
| 7 | Lessons | Pump, carve and launch can be done on the first wave as it is. Barrel, pocket and exit need the wave to start later | The tube opens at 46% of the first wave, the exit prompt at 78% | A bot that follows the prompts passes all six on 12 seeds, inside the time limit | Held in part: Pump needed its own wave too |
| 8 | Lessons | The coach talks about too many things for a lesson | It was written for a whole wave | Each lesson shows prompts for its own skill first | Hel| Held. With the start closer and Slow named, the unchanged bot goes from 8 to 12 of 12 |

## Publish

- The site was two rounds behind because nothing noticed. Now one command builds, copies the game and its documents, commits and pushes, and `npm run check:live` compares every live file with a fresh build. Hypothesis 1 held.
- Two builds in different folders gave the same name, so a build can be named by its contents. Hypothesis 2 held.
- The hub said "You need a keyboard" and showed the old headland. It now says keyboard or two thumbs, with a frame of the current game.
- The check failed against the old site before the first publish and passed after it.

## Safari's engine

`webkit-ipad` runs the whole browser suite at 1024×768 and `webkit-ipad-large` at 1180×820, both with touch and a 2x screen. The large one leaves out the 30-second ride, which does not depend on size. This is Playwright's WebKit 27.2 on Linux. It is Safari's engine, not Safari, not iPadOS and not an Apple GPU, so it says nothing about frame rate.

| Seen in WebKit | Game or test | What was done |
|---|---|---|
| **Settings: the three drop-downs were white boxes with white text.** Quality, reduced motion and touch buttons could not be read | Game | They no longer use the system look. A test checks it in both engines |
| No permission for the clipboard exists. Copy works from the key press alone | Test | Reading back is checked in Chromium only |
| Playwright's WebKit reports no touch points, so the game started with keys | Test | The test page says what a real iPad says: 5 touch points, `MacIntel` |
| Several fingers at once cannot be sent from outside the page | Test | The same events are made in the page, touch event first, then pointer event |

Everything else passed as it was: thumb-only and keyboard runs, the number pad, pause, resume, a lost graphics context, the portrait prompt, sound after a tap, saves, and refusing zoom and swipes. New in both engines: a button lets go when the pointer slides off the pad, and when the system cancels the touch. The title, ride, barrel, air and results frames look the same in both engines.

Hypothesis 3 held: one game bug, three test problems. It was found by looking at the pictures, not by a failing test. Hypothesis 4 held for the clipboard and not for sound.

`npm run safari:audit` reads the shipped files and fails on syntax newer than Safari 15.4, or on an interface Safari lacks that is used without a check. The game uses none. `??=` is allowed: Safari has had it since 14.

## Offline

The game keeps a copy of itself after the first visit: the page, one script, one style sheet, the icons and the manifest, about 0.7 MB. The tests run against a small copy of the real site, with a hub page and a second game beside `/bombora/`, in both engines.

| Case | Result |
|---|---|
| Load once, server gone, reload | The title comes up and a whole Class Mode run plays to the results. The address a Home Screen icon opens works too |
| The network accepts the call and never answers | The saved copy starts after 3 s |
| A new build goes online | The next visit shows it, and the old copy is deleted |
| The hub and the other game | Never come from the cache and are not controlled by it. A cache belonging to another game is left alone |

Two things went wrong on the way. Chromium did not look for a new version when the page came back within seconds, so an online player got the new game and an offline one the old. The page now asks on every visit. And my own test had passed for the wrong reason: Playwright takes the promise of an async question for a yes. It now waits for the real answer.

Hypothesis 5 held: one visit is enough. Hypothesis 6 held: the old copy was the trouble, not a missing one.

Not known: what a real iPad does. Safari deletes what a site has stored after seven days of use without a visit, and a game on the Home Screen counts its own days.

## Learn to Surf

Six lessons, one skill each, on a wave picked so the skill comes up within seconds. The physics, the prompts and the points are the game's own. A lesson watches what the simulation reports and never changes the ride. A fall starts the wave again and the time runs on.

![The title before and after](screenshots/round7-title-before-after.jpg)

| Lesson | Goal | Ends after | Follows prompts, 0.2 / 0.35 / 0.6 s | Clumsy beginner bot, passed first time |
|---|---|---|---|---|
| [Pump](screenshots/touch-1080x810-lesson-pump.jpg) | Three pumps in a row | 25 s | 12 of 12 each, 4 to 9 s | 11 of 12 |
| [Carve](screenshots/touch-1080x810-lesson-carve.jpg) | Hold a turn for one second | 20 s | 12 of 12 each, 4 to 5 s | 12 of 12 |
| [Pocket](screenshots/touch-1080x810-lesson-pocket.jpg) | Three seconds in the pocket | 20 s | 12 of 12 each, 8 to 9 s | 8 of 12 |
| [Launch](screenshots/touch-1080x810-lesson-launch.jpg) | Land one air | 20 s | 12 of 12 each, 4 to 13 s | 12 of 12 |
| [Barrel](screenshots/touch-1080x810-lesson-barrel.jpg) | Get in the barrel and out again | 25 s | 12 of 12 each, 8 s | 7 of 12 |
| [Exit](screenshots/touch-1080x810-lesson-exit.jpg) | Ride off over the top | 25 s | 12 of 12 each, 9 to 11 s | 12 of 12 |

- With the hands off, no lesson can be passed on any wave.
- Following the prompts, all six take about 45 seconds of riding. Missing every one takes 135. Both leave room for the panels inside three minutes.
- The game serves only the 12 waves the unit test rides, so a player never meets one that nobody has tried.
- A browser test reads the prompt on the screen and answers with real keys, and another with two thumbs, from the title through all six, in Chromium and in WebKit. Bests, grades, codes and the last score are the same afterwards.
- `npm run pacing`, 60 seeds with nine stand-in players, prints the same numbers as before the lessons, line for line.

What had to change on the way:

- **Pump was too hard for a slow reader.** At 0.6 s it passed on 8 of 12 waves. A taller, slower wave gives more time in the pump zone, and now all 12 pass, also at 0.7 s.
- **The prompts said too much.** In Pump, Carve and Pocket the lesson picks the prompt for its own skill. Pocket needed a new one: slow down, let the wave catch up.
- **An iPad with Safari's bars showing** has about 690 px of height, and one more row pushed the name off the top of the title. The name is now smaller there.

- **The last pump moved the choice.** W moves up in menus, so a player still pumping when the panel opened left "Next" for another choice. Riding keys now do nothing for the first half second after a ride, on the results too.

Hypothesis 7 held in part: Launch, Pump and Carve worked early on the first wave's shape, and Pump still needed its own wave. Hypothesis 8 held.

## Extras

- **Time to spare.** A session that ends before its clock now says so on the results: "All 8 waves done, 24 s to spare". The waves are unchanged.
- **Device report.** Learn to Surf, then Device report: the autopilot rides for ten seconds and the screen shows one line with the frame rate, slowest frames, quality, screen size, browser and whether the offline copy is ready. It stays on the device until somebody copies it. Escape or a pause calls it off, and it never leaves a score.

# Round 8: a push that deploys, the Home Screen, and lessons that say what is off

2026-12-24. Asked for by the owner: deploy on every push, harden the offline copy for an iPad's Home Screen, get a clumsy player through Pocket and Barrel, and prepare for the first numbers from a real iPad. Still no person and no real iPad.

## Hypotheses

Written before any work.

| # | Area | I expect | Because | Counts as closed when | Result |
|---|---|---|---|---|---|
| 1 | Publish | Deploying BOMBORA cannot drop Port Valor, whatever the layout | Port Valor is its own repository with its own Pages site, not a folder of the hub | Every live file of Port Valor and the hub is the same before and after a deploy | Held. 96 of 97 live files were the same after the first deploy, and the other is the hub's one new line |
| 2 | Publish | No key is needed | A workflow may write to its own repository, so source and site can share one | A push to `bombora-v1` changes the live page with no secret set | Held. The publish run had no secret and the site changed |
| 3 | Publish | GitHub's computers build the same bytes as this one | Round 7 got the same name from two folders here | `check:live` passes there and here | Held. Same build name and same bytes |
| 4 | Publish | A check of every link finds something | Nobody has followed them all | Every dead link is fixed or explained | Held. Five dead links, all from the documents to recordings that were never online. They are plain text now |
| 5 | iOS offline | The first visit does not reload today, but nothing guards it | No code listens for `controllerchange` | A test counts page loads on a first visit and after an update | Held, and the update path had a worse fault: see below |
| 6 | iOS offline | A broken saved copy has no way out except clearing the browser | There is no switch that removes the worker | `?sw-reset` brings back a clean page from a damaged cache, in WebKit | Held. The test damages the script in the cache and `?sw-reset` brings the game back |
| 7 | iOS offline | The biggest hole is a cache that iPadOS has emptied while the worker is still there | Then the worker has no page to give and the network has none either | An offline visit with an empty cache shows a page that says what to do | Held. The game now says so on a page of its own, and fills the cache again on the next visit with a network |
| 8 | Lessons | Pocket is missed because the bot sits too far out, not because it falls | It never uses Slow, and it had no falls | The coach names it, and the lesson starts closer | |
| 9 | Lessons | Barrel is missed because the tuck is never held | The bot decides on the tuck by a coin | Told so, the bot passes. A bot that reads nothing cannot | Held. The bot that reads nothing stays at 7, which is its ceiling |
| 10 | Pacing | Average and p95 can both look fine while the ride stutters | One long gap in twenty hides under p95 | The report shows the share of late frames and the longest gap, and a test with made-up stutter turns the verdict | Held. A browser test adds a stutter to every twentieth frame and the verdict turns, in both engines |

## Offline from a Home Screen

What the tests found that reading the code had not:

- **A slow school network could end in a blank screen.** A visit during an update started from the old copy, the new worker threw that copy away, and the old page then asked for a script that was gone. Older copies now stay until a page of the new build says it has loaded.
- **A request that hung kept the old version alive.** The worker waited for it, and the new worker waited for the worker. It now gives up after three seconds.
- **Safari's engine can leave a page with the old worker** after the new one has taken over. The page now asks the active one.

New: a page that says what to do when there is neither a network nor a copy, a cache that fills itself again, `?sw-reset`, a card on the title that shows how to add the game to the Home Screen, and names for Chrome, Firefox, Edge and "inside another app" in the device report.

Checked in Playwright's WebKit as an iPad, and in Chromium with touch: a first visit loads once; the game opens and plays with the network off; an update takes effect with one reload on the title and none during a ride; an emptied cache shows the page and heals; a damaged copy is cured by `?sw-reset`, which does nothing while offline; the card shows in Safari only.

**What this cannot prove.** Playwright's WebKit is Safari's engine on Linux, without iPadOS around it. It cannot open a game from a Home Screen icon, so full screen, the icon's own storage and a start in flight mode are untested. It cannot show how long iPadOS keeps a copy, or when it empties one. A page inside another app is recognised by its name for itself, and one of the ways apps show pages, Safari's own in-app view, may call itself plain Safari and get the card. The five steps in the [README](../README.md#ipad-home-screen-checklist) answer all of that in two minutes on one iPad.

## Pocket and Barrel for a clumsy player

![Before and after: the first two seconds, a prompt when something is off, and the panel after a miss](screenshots/round8-lessons-before-after.jpg)

Each lesson keeps its tick between visits and can be ridden again from the list, as before. New: "Clear the ticks" in the settings, and three things for the two lessons that a clumsy player missed.

- For the first two seconds a ring shows the place to be on the position bar, and a faint arrow slides there and back.
- The prompt says what is off, not only which key: too far out on the shoulder, too close to the foam, no tuck.
- The panel after a miss names the fault that cost the most time, not a general tip.

First tries passed, on the 12 waves that the lessons use:

| Player | Pocket, before and now | Barrel, before and now |
|---|---|---|
| Clumsy, reads nothing, 0.35 s | 8, **12** | 7, 7 |
| Clumsy, reads nothing, 0.6 s | 6, **10** | 7, 7 |
| Clumsy, does what the coach has said for a second, 0.35 s | 8, **11** | 12, 12 |
| The same, 0.6 s | 8, **12** | 12, 12 |
| Follows the prompts, 0.2, 0.35 and 0.6 s | 12, 12 | 12, 12 |
| Hands off | 0, 0 | 0, 0 |

**Barrel, plainly.** The target was 9 of 12. The clumsy bot of the earlier rounds does not reach it and cannot: it tosses a coin for the tuck and never holds it on five of these waves. The bot that heeds the coach reaches 12, and it did so with the old words too. So the lesson can be passed by a clumsy player who listens, and these numbers do not show that the new words teach the barrel better. Only a person can show that.

`npm run pacing`, 60 seeds with nine stand-in players in both modes, prints the same tables as before the change, byte for byte. Scores, bests and grades have not moved.

## Ready for the first real iPad

The device report now has p50, p95, the share of late frames, the longest wait, how far the graphics chip is behind, and one word: `pacing ok` or `pacing degraded`. On an iPad an uneven ride is measured a second time at one step less render scale, and the line says so.

[IPAD_TUNING.md](IPAD_TUNING.md) turns that line into one change in one file. Its rows come from what each setting costs on paper. No row has been tried on an iPad, and no setting or budget was lowered in advance.

## Ready for the first real players

[PLAYTEST_KIT.md](PLAYTEST_KIT.md) is ten minutes for two students: one plays, one watches, one question, and one rule, do not explain the game. **Copy session line** on the results gives the numbers for the sheet, and the settings keep the last 30:

```text
BOMBORA session: Class, waves 3, grade B, falls 2, first air 14 s, first barrel none, time 58 s
```

## Round 8 extras

- **The pump word on a phone.** Good, early, late and too high now show at 844x390 as well, in smaller letters and below the meter. Above it, where iPads have it, the word lay on a callout in 3.1% of moments and on the prompt in 1.1%. Below it, on nothing.
- **Tuck and Pump share a thumb.** When the prompt asks for a pump while Tuck is held, it now says "Let go of Tuck first", and a barrel that shut says "Hop from Tuck to Pump sooner". The buttons, the timing and the physics are the same.
- **Device report in the settings** too, so it is two taps from the title either way.
- **`npm run doctor`** says whether this computer can run the browser checks. It was tried on a copy of Playwright's folder with the hand-placed libraries taken out, and on one with the wrong version, and named both.

## A test that lifted the wrong finger

The Barrel lesson failed once in the browser with two thumbs: "You stood up inside", although the test player held Tuck. The game was right. When one of two fingers lifts, Chromium wants the list of fingers that lift, and the test passed the ones that stay. So letting go of Drop let go of Tuck. It had gone unseen because it takes a wave that needs steering inside the barrel. With the fix, the lesson passes on all 12 waves with thumbs.

# Round 9: the first real player

The first comments of a real person, after playing on an iPad. In short: it plays well, and the lessons are useful. Launching off the top is really hard, "like I don't have enough speed". Going under the wave should be emphasised more. The beach was meant to be big, crowded and loud, with people who see you. There should be several maps that rotate at random. The interface feels basic.

## What was wrong

| Comment | Cause | Change |
|---|---|---|
| Not enough speed to launch | A launch needed a speed and a place at the lip that a new player seldom had together | Launch works anywhere on the face while climbing. The board is carried to the lip, and speed decides the height |
| Tuck is not special | Most waves had no barrel, the camera left the rider out of the picture, and the display stayed the same | A barrel on every wave, a call before it, Tuck brings the rider in, the camera sits close behind, and a large plate counts |
| Mostly just ocean | The beach was 150 to 88 m away and nearly empty | 90 to 52 m away, the camera turned toward it, and 16 kinds of fans in five places |
| One map | There was one | Five, in a shuffled order, laid out anew each time |
| Basic interface | System font, grey plates, flat buttons | Drawn letters, logo, mascot, surfboard buttons, stickers, colours per beach |

## Launching, measured

`npx tsx tools/air-check.ts`: 400 tries each for six ways to try it, with and without a pump first, tapped or held, climbing or only pressing Launch. All 2,400 flew and landed.

## Pacing, 60 seeds

First air: 4 to 7 s in the median for every stand-in player who steers. First barrel: about 10 s for those who follow the prompts, 19 to 25 s for the clumsy one. In Class Mode more than one clumsy run in ten still sees no barrel. Doing nothing still earns a C.

## Seen in pictures

- The rider vanished behind the lip going in and coming out. The camera now goes in just before the lip closes, and does not go back in for 1.2 s after leaving.
- Coral text on the new violet plates was at 4.2:1. The plates are darker now, and the test checks that colour too.
- "Next beach" could show the same beach again when the address held one.

## Not tested

Nobody has played this round yet. Whether the crowd distracts from the prompts, and how five beaches run on a school iPad, need a real one.

# Round 10: a cold playtest

Claude played the live game as a teenager with no instructions, and read the earlier notes and the source only after writing down what it found. Real key presses and emulated touches, on a desktop graphics card at 60 frames a second. No person played.

## What was found, and what changed

| Found | Evidence | Change |
|---|---|---|
| The biggest source of points is a secret | The same barrel paid 7,401 with Shift and 24,651 with Shift and S. "Deeper pays more" never said how | A prompt from the second barrel on, a live rate on the plate, and a warning before the tube shuts |
| A slow reader falls in every barrel | The prompt went away as soon as it was obeyed, and the others named one key, so Shift came up | Tuck's prompt stays up, and the others say "Shift + D" |
| A phone hides the buttons that start a ride | At 667x375 Go was below the fold, at 844x390 Go again was. Upright, the title's buttons did nothing | Everything in view, and upright only the request to turn |
| A shared score goes nowhere | The copied line had no address | A link to the same waves with the score to beat |
| The results say how far, not how | "46,864 more for an A" and no advice | One line, from what went wrong most in the run |
| Nobody learns there is sound | The title only said "M" in small print | A switch on the title. The sound still starts off |

## Slow readers, measured

One run of Class Mode each, or two, on the same waves, by a bot that holds the keys on the prompt and nothing else, in the real browser.

| Reading time | Before | After |
|---|---|---|
| 0.35 s | 62,670 | 84,048 |
| 0.7 s | 12,667, fell in every barrel | 76,549, no fall |
| 0.9 s | 8,136, fell in every barrel | 55,152 and 54,251, no fall |
| 1.1 s | not played | 52,271, no fall |

One run is one run. In Node, twelve seeds at each of four reading times up to 0.8 s: nobody who does what the prompt says falls inside a barrel.

## Not changed, and worth a look

- Flow fills and empties without a word about why.
- From the second wave on, every wave asks for the same air, barrel and exit.
- Whether two controls in one prompt are too much for a beginner needs a real one.

# Round 11: waves that differ, and a Flow bar that talks

The two things round 10 left open, and one found on the way. Played by stand-in players in Node and in the browser, and in real time at 60 frames a second by a script that reads the prompt on the screen and presses real keys or emulated thumbs. No person played.

## What was found, and what changed

| Found | Evidence | Change |
|---|---|---|
| Every wave is the same ride | A player who follows the prompts did air, barrel, air on 151 of 151 finished waves | Three new kinds of wave: an early barrel, a late one, and two in one wave. One wave in two has a kind |
| Flow is silent, and its one message never showed | IN THE POCKET was in none of the recorded rounds: the code that filled the bar threw the answer away. It was also named after a part of the wave | FLOW FULL says "Moves score ×2 for 8 s". The bar says "Flow +20" after a move, "Moves ×2" while full and "Flow lost" after a fall that empties it |
| The coach asks for a launch that lands in the closeout | On the old waves a prompt follower at 0.35 s fell 19 times in 320 waves, nearly all at the end. Kinds made it worse: 40 to 47 falls in 60 runs at 0.55 to 0.8 s | No launch prompt in the last 2.2 s before the closeout. 0 to 3 falls in 60 runs |

## The kinds

| Kind | Barrel opens at | What it asks |
|---|---|---|
| Plain | 30% of the wave, 44% on the first | Air, barrel, air, as before |
| Early | 13% | Straight into the barrel, airs after |
| Late | 40% | Airs first |
| Double | 16% and 46%, each shorter | Out of one and into the next |

The first wave is always plain. In the long session so is the last, and each kind comes once. In Class Mode wave two or three has a kind. A card names it on the way out, and the name stays at the top left. Sizes, speeds and lengths are as before. The same code always gives the same order. Links shared before this round still open the old waves, and bests on old and new waves are kept apart.

## Pacing, 60 seeds: median, S/A/B/C, falls for each wave

| Player | 3 minutes, before | 3 minutes, now | Class, before | Class, now |
|---|---|---|---|---|
| Ace | 179,121, 60/0/0/0 | 161,219, 56/4/0/0 | 148,745, 60/0/0/0 | 132,775, 60/0/0/0 |
| Skilled, 0.15 s | 126,655, 8/52/0/0, .10 | 136,666, 20/40/0/0, .09 | 102,127, 8/52/0/0, .03 | 96,536, 4/56/0/0, .03 |
| Skilled, 0.25 s | 122,544, 11/47/2/0, .55 | 116,876, 8/52/0/0, .49 | 88,962, 10/47/3/0, .42 | 89,184, 4/51/5/0, .32 |
| Autopilot | 131,596, 1/59/0/0 | 129,809, 0/60/0/0 | 94,831, 0/60/0/0 | 91,409, 0/60/0/0 |
| Prompts, 0.35 s | 104,357, 0/60/0/0, .06 | 111,341, 0/60/0/0, 0 | 79,077, 0/60/0/0 | 72,163, 0/60/0/0 |
| Prompts, 0.6 s | 79,057, 0/60/0/0 | 76,788, 0/58/2/0 | 75,996, 0/60/0/0 | 63,779, 0/60/0/0 |
| Beginner, 0.35 s | 100,835, 11/37/12/0, .51 | 104,380, 5/49/6/0, .55 | 60,316, 2/33/25/0, .44 | 54,113, 1/29/30/0, .46 |
| Beginner, 0.6 s | 73,683, 0/34/26/0, .64 | 76,884, 1/38/20/1, .65 | 45,873, 0/18/42/0, .49 | 42,582, 0/14/46/0, .51 |

The long session's S went from 150,000 to 145,000 and its A from 72,000 to 66,000, to keep grades about where they were. Class Mode's stay. Scores in Class Mode are 3 to 16% lower for most, because a wave with a kind has room for fewer airs, and the last launch is no longer asked for.

## In the browser

- Class Mode in real time, prompts only: with keys at 0.4 s, 88,123, 67,654 and 98,109. With thumbs at 0.45 s, 78,581, 64,441 and 79,607, one of them on a phone-sized screen. All three kinds came up. No fall, no message in the console.
- First air, first barrel and the longest wait are as in round 10.

## Tried and dropped

- A late barrel at 44%, and kinds on any wave: slow prompt followers fell on two early waves in three, and the ace's S rate went from 60 to 38 in 60.
- A longer hold for early barrels: the slower skilled player fell on 83% of waves.
- A word when stalling drains Flow: it happens for a fraction of a second in a run.

## Open

- Whether a teenager notices the kinds, and reads the card in time, needs one.
- Class Mode can only show one kind in a run.

## Checks

Every step of `npm run verify` passed, run as separate parts side by side. On the way five runs broke for reasons outside the game: two waits that were too short on a busy computer, and three crashed processes. Each passed alone, on the same build.
