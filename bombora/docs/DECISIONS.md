# Decisions

In the order they were made. Those up to the row about the live site are from 2026-12-22, that row and those after it from 2026-12-23, and those marked round 8 from 2026-12-24. A later row wins over an earlier one.

| Decision | Alternatives | Why |
|---|---|---|
| Git repository created here, on branch `bombora-v1` | Wait for a worktree | The folder was empty and not a repository. No `main` exists, so none was touched |
| `tsx` runs the tools | Node's own TypeScript support | The system Node 22 is built without it |
| `src/game` is free of three.js | Game objects that own meshes | Whole sessions run in Node, so tuning and unit tests take seconds |
| World drawn in the wave's frame, water scrolls past | Move everything along the beach | Numbers stay small and the best mesh density stays at the crest |
| One wave mesh including the tube interior | Separate inner tube mesh, as the brief suggested | No seam, no z-fighting, one draw call |
| Rideable face is 1.35 × the quoted height | Equal heights | Surfers quote less than the face, and 1.2 m needs room to turn |
| The next wave comes about 4 s after a ride ends (changed below) | 15 to 40 s of waiting | Eight waves must fit in three minutes. Counting the ride, arrivals are still 15 to 40 s apart |
| No wave starts after 3:00, but a ride in progress may finish | Hard stop | Cutting the last set wave short feels like a bug. Sessions end by about 3:05 |
| Barrel zone only on waves above 1.55 m; the last wave is always hollow, 3.5 m, 25 s | Barrels on any wave | Small tubes put the camera through the lip |
| Holding R gives up the current wave and keeps its score | Restart the session | The brief says back to paddle-out |
| Constants in `config/scoring.ts`, rules in `game/scoring.ts` | One file | The brief names both |
| MSAA canvas on low and potato, FXAA on mid and high | FXAA everywhere | MSAA is cheap on tile GPUs and keeps low at one pass |
| ACES and FXAA share one pass | Two passes | Saves a full-screen target |
| iPad with 8 or more cores gets mid, otherwise low | Model lookup | Safari hides the model, and M-series iPads report 8 or more |
| The startup benchmark can only lower the tier | Let it raise too | A short test on a cool device flatters it |
| Render scale also rises when p95 sits on target | Only below 80% of target, as in the brief | With vsync a frame never measures shorter than the refresh, so scale would never recover |
| Slow motion is 0.3 s for airs over 0.5 s, 0.4 s for airs over 1.1 s | One value | The brief gives both numbers |
| Frame time is clamped to 1/30 s | Catch up with more steps | From the brief. Below 30 fps the game slows slightly and never jumps |
| Code-built skinned figure | CC0 rig | No download or license question, and it poses straight from physics |
| Blob shadow in the water shader | Decal mesh | Follows the curved face without z-fighting |
| Lambert rider on low and potato | Standard everywhere | Cheaper, and the difference is hard to see at that size |
| Assist and `?autoplay=1` scores are not saved | Save everything | The best score should be the player's |
| The water clock restarts with each session | Let it run from page load | The time spent on the title changed the ripples, and so the score, for the same seed |
| URL parameters are never saved | Save them | A test link should not change someone's settings |
| Screenshots are JPEG | PNG | 2 MB instead of 18 MB |
| Extra files: `render/world.ts`, `uniforms.ts`, `noise.ts`, `ui/dom.ts`, `core/mathx.ts` | Stay on the suggested tree | Shared code needed a place |
| Difficulty and grades are set from a beginner bot, not the autopilot | Keep tuning to the autopilot | The autopilot never makes a new player's mistakes. See `docs/PLAYTEST.md` |
| Wave one starts on the drop | Paddle first | A new player was standing after 5.6 s, now 0.7 s. Paddling and taking off still open every later wave |
| Gaps shortened: next wave opens in 1 to 2 s, a wipeout costs 1.3 s | 4 s and 3 s | Dead air was 25% of a run on autopilot, now about 10% |
| Held turns settle at a steep climb or drop | Let the board spin | A held key turned new players back into the break |
| The wave pushes a rider who falls behind | Leave them to be caught | Steering was punished more than doing nothing |
| D always exits over the top once the prompt is up | Physics decides | Following the prompt worked on 9 of 107 waves |
| Class Mode is extra: three waves, own best score, same scoring | Shorten the main session | The three-minute session is the better game with more time |
| No countdown in Class Mode, only the wave number | A 60 s clock | No pressure timers. Waves are sized so it ends in about a minute |
| Class Mode uses the day's waves | Random waves | People at one table can compare scores |
| Muted until M is pressed, for new saves only | Sound on | Classrooms. Existing saves keep their setting |
| Losing window focus pauses | Only pause when hidden | A glance at another window cost a wave |
| Share line is a sentence, random seeds have at most four digits | `BOMBORA\|seed\|score\|grade` | It can be said across a table |
| The hidden rider is drawn as a dark shape | Move the camera, or fade the lip | The camera would lose the line ahead, and a faded lip would lose the best-looking part |
| Low has 420 particles, was 160; potato 160, was 80 (low has 520 since round 5) | Keep them | Still one draw call, and far inside the budget |
| A friend's code starts in Class Mode, C switches | Put the mode in the code, or ask | The digits stay four, and the share line says the mode |
| Daily seeds have four digits, were six | A longer code for the daily | One kind of code to type. The daily waves changed once, on 2026-12-22 |
| HUD text changes at most ten times a second | Every frame | It was the largest extra cost on low. The owner's rule: low-end school iPads come first |
| The wake lies on the slope of the breaking wave, without the chop | The exact slope | It moves the wake by 4 mm at most and removes most of the wave maths on low |
| Desktop speed is judged at 1080p | 1440p | That is the owner's monitor |
| The coach sets up one air on every wave, also for a player who knows the basics | Go quiet for good after a few pumps | Nobody was told to go up, so airs were rare. After the air it is quiet again |
| Space can be held on the way up and launches at the lip | Only a press at the lip counts | At 0.35 to 0.6 s of reading time, a press at the lip comes too late |
| An air still needs 22 km/h | 18 km/h | It gave slow readers more airs, but a unit test guards the rule and the target was met without it |
| The live site is a built copy in another repository, with a copy of these documents, updated by hand (2026-12-23) | Publish the source, or automate it | Nobody has decided to publish the source. The steps are in the README |
| Touch buttons, not a joystick or tilt | A virtual stick | Riding is up or down, not a direction. Two buttons can be found without looking |
| Touch writes to the same `InputState` as the keys | A separate path | One set of rules and tests, and both can be used at once |
| The last thing used decides between buttons and key prompts | Ask, or detect the iPad | Many school iPads have a keyboard case. Settings can override it |
| Buttons say Flip, Spin, Grab, Paddle and Stand up when that is what they do | More buttons | Six are already the most a thumb can find |
| Our own number pad for codes | A number field | The iPad keyboard would cover half the game and hold the focus |
| Zoom is blocked for the whole page | Only during play | A pinch on the title would still be there in the ride. Text is 14 px or larger |
| A key or tap shorter than a frame counts for one step | Read only what is down now | At 30 fps a quick tap could fall between two frames |
| Waves are faster and all have barrels; the first starts with extra speed | Keep the slow build-up | First air 45 s to 4 s, first barrel 43 s to 13 s for a player who follows the prompts. Wave codes now give different waves than before |
| Barrel pays by depth, and Flow no longer doubles it | ×3 flat | A flat rate made the barrel most of every score, whatever the player did |
| A new kind of move adds 0.4 to the combo, a repeated one 0.1 | 0.25 for all | Repeating one carve should not be the best plan |
| Grade limits come from stand-in players, nine since round 6, in `tools/pacing.ts` | Tune by hand | An S should need what no prompt teaches. `tools/ace.ts` plays that way |
| Miami-style beach with invented buildings | The dark headland | The owner's direction. The rule against real places still holds, so the spot is called Bombora Beach |
| The beach nears by wave time alone | Move it with the rider | It is a pure function, so nothing drifts, and the reset hides in the cut between waves |
| The torn lip is a second small mesh | More foam in the wave shader | Tried in round 4, change 20: more or less foam on a smooth edge is still a smooth edge |
| Falling in the barrel takes back 60% of its points (round 6) | Keep them | A slow-handed bot that got caught in the barrel on most waves scored more than a quick one that got out. Risk needs a cost |
| S at 135,000 and 100,000, A at 75,000 and 40,000 | The round 5 lines | A new stand-in for a good but imperfect player, `tools/skilled.ts`, gets an S in about one run in four or five. Over half of the quicker beginner bots got an A in three minutes, now about four in ten |
| The first wave forgives longer, with the same rules | An easier wave | Falls in the first 30 s dropped by a third, and nothing has to be unlearned on wave two |
| One big and one small callout, each replacing the last | A stack of three | The stack covered the sky beside the rider for most of a combo |
| Dark plates behind every readout | Text shadows and a top gradient | A shadow cannot promise contrast over white foam. A test checks the plate |
| Muted means no sound engine at all | A silent one | A muted class was still paying for the synthesis |
| Built for Safari 15.4 and up | ES2022 only | iPads that stop at iPadOS 15 could not have parsed the bundle, and schools still have them |
| Touches that start within 28 px of the side are refused | Leave them | Safari uses them to swipe to another page, and Climb and Drop sit there |
| The beach starts at 150 m, not 175, and stops at 88 m, not 80 | Never reset it | The step back at the cut is 1.7 times, not 2.2, and the shore is easier to read at the start |
| Potato has its own soft tone curve | None | Bright sky and foam clipped to flat white |
| One command publishes, `npm run publish -- --push`, from the owner's computer (round 7) | Copying by hand, or a push to GitHub that deploys on its own | The copy was four manual steps, and the site stayed two versions behind. Publishing from GitHub needs the source there, which the owner has not asked for |
| `npm run publish` stops before the push unless told | Push every time | Going online should be a word somebody typed |
| `.github/workflows/publish.yml` exists and does the same steps, but has never run | No workflow, or `actions/deploy-pages` | It waits for the source to be on GitHub. `deploy-pages` replaces the whole site of the repository it runs in, so from here it cannot reach the hub's site, and there it would need the hub in the same build. A push to the site's own branch leaves the hub alone |
| A build is named by a hash of its files | The commit, or the date | Two builds of the same source get the same name, so the live copy can be compared with the source. A change to the documents does not rename the game |
| The browser suite also runs in Playwright's WebKit, at two iPad sizes (round 7) | Chromium only | It found unreadable drop-downs on its first day. It is an engine check and never a claim about speed |
| Engine differences found: WebKit draws its own box around a `select` unless `appearance: none`; it has no clipboard permission, a key press or tap is enough; Playwright's build reports 0 touch points and takes one finger from outside | Work around them in the game | Only the first is the game's to fix. The rest live in `tests/e2e/base.ts` and `hand.ts` |
| Too-new syntax is found by compiling the bundle for Safari 15.4 and for the newest browsers and comparing | A list of forbidden operators | The compiler knows the list, and the check proves on samples that it can fail |
| The page comes from the network first, everything else from the saved copy (round 7) | The saved copy first | A new version shows on the next visit, and a classroom never plays two versions. The other files have a hash in the name or belong to one build |
| After 3 s without an answer the saved page starts | Wait for the browser to give up | School Wi-Fi hangs more often than it fails, and a browser waits a minute or more |
| One cache per build, filled whole or not at all | Add files as they are used | An old page never meets a new script |
| The worker answers only for the game's own listed files | Everything under `/bombora/` | The hub, Port Valor and the documents must never come from a cache |
| The page asks for a new version on every visit | Leave it to the browser | Chromium put it off when the page came back quickly |
| Lessons end as soon as the skill is shown, within a limit of 20 or 25 s (round 7) | Every lesson 15 to 25 s long | A pass usually takes 4 to 13 s. Waiting for a clock after success teaches nothing |
| A lesson serves one of 12 waves, and the unit test rides all 12 | Any seed | Every wave a player can get is one that can be passed |
| The time limit is not shown | A countdown | It is a safety net, not the challenge |
| A lesson ends with a tick, saved in the browser, and no number | Stars or points | The brief asked for no grades. The tick says which one is next |
| The first-visit screen offers a lesson as its second button | Start new players in a lesson | It never stands between a player and the main game |
| L opens the lessons from the title | Another key, or no key | It was free, and no binding changed |
| A session that ends early says how many seconds were left (round 7) | Longer waves, or a ninth one | The waves are tuned. The surprise was the problem, not the length |
| The device report is a new screen behind Learn to Surf, and it measures a ride (round 7) | A line on the title | The brief took one for granted, but the game only had the P overlay, which needs a keyboard. The frame rate on a school iPad is the biggest open question, and this lets anyone answer it |
| Pausing, leaving or losing the graphics during a report calls it off | Carry on after the pause | A number from half a ride would mislead, and a ride that a bot began must not become the player's |
| The source lives in the site's repository, on its own branch `bombora-v1`, and the site on `master` (round 8) | A repository of its own, which builds and pushes into the site; or the source in a folder on `master` | A second repository can only write to the site with a key that a person has to make, store and renew. One repository needs none. A branch keeps the source off the web pages and lets the work go on in the same folder and branch as before |
| `master` keeps the built game, and only `master` deploys | Build and deploy straight from the game branch | The `github-pages` environment allows `master` alone, and stays that way. Each deploy is the whole site from one clean checkout, so the hub is always in it, and going back is one `git revert` |
| Port Valor is checked but never copied | Put it in the same build | It has its own repository and its own Pages site, which GitHub serves at `/port-valor/`. The deploy stops if a folder with that name ever appears here |
| The published source starts with one commit | Publish all 44 earlier ones | Older versions of the documents had a name and a folder path of the owner's in them, and 66 MB of playtest pictures. The full history stays on the owner's computer under the tag `history-before-github` |
| Playtest recordings, `artifacts/`, are no longer in git | Keep committing them | They are evidence for one day, large, and can be made again. The pictures the documents show are in `docs/screenshots` |
| The link check is part of the site, `tools/check-site.mjs` on `master` | A tool of the game | It is about every game, and both workflows run it. It proves on a small broken site that it can fail |
| A new version may load the title again, once, and never a ride (round 8) | Reload whenever a new worker takes over | On a first visit the worker takes over too, and a reload there would be a flicker for nothing. The worker says which build it is, so only a page that is really older reloads |
| Older copies are deleted when a page of the new build says it has loaded | Delete them when the new worker starts | On a slow network a page can start from the old copy and ask for its old script a moment later. A test caught it as a blank screen |
| The page for "no network and no copy" is inside the worker file | A cached file | It is needed exactly when the cache is empty |
| `?sw-reset` checks the network before it removes anything | Remove at once | Offline it would take away the only copy that works |
| The Home Screen card asks for a real Safari: an iPad or iPhone, `Version/`, and none of Chrome, Firefox, Edge or the Google app | Show it to every iPad | The others cannot add an icon that opens on its own, or hide it well. Inside Teams or Classroom there is no Share button to point at |
| The card comes after the first finished ride and goes for good when closed | On the first visit | Nobody wants an icon for a game they have not played |
| The ghost for Pocket and Barrel is on the position bar, not in the water (round 8) | A ghost rider on the wave | The pocket and the barrel are behind the rider, where the camera does not look. A ghost would ride out of the picture. It costs no draw call either |
| Pocket starts 14 m from the foam, not 20 | An easier goal | The lesson is about staying there. It is still outside the pocket, so doing nothing never passes |
| The Slow prompt in Pocket ends about a second early | Prompt until the rider is there | A player lets go late, and then sits in the foam |
| The clumsy bot stays as it was, and a second one heeds the coach after a full second | Make the clumsy bot better at tucking | It decides on the tuck by a coin toss before it sees anything, so no lesson can move it. Changing it would only have made the number better |
| Pacing is `degraded` when over 5% of frames are late, or one wait lasts four frames (round 8) | Judge by the average or p95 | 294 frames with four waits of 180 ms average 28 fps with a p95 under 34 ms, and anybody would see them |
| A frame is late from 1.5 times the target, less 1 ms | Exactly 1.5 times | One missed refresh at 30 fps on a 60 Hz screen is exactly 1.5 times, and rounding would hide half of them |
| On an iPad or iPhone an uneven report lowers the render scale one step and rides again, and the line tells both | Report the first ride only | The owner asked for it, and it shows in one visit whether pixels are the trouble. The lower scale lasts for the visit, and the game raises it again when there is room |
| The report also counts how many frames the graphics chip is behind | Only time the frames | It tells too many pixels from too much work, and those need different changes. It runs only during a report |
| The torn lip has a switch in the tier table, on everywhere | Leave it fixed | It is one of the changes the tuning table may ask for. Nothing uses it yet |
| The session line has no name, date or wave code (round 8) | Everything that might help | It will be written down about students. The sheet says player A or B |
| The last 30 session lines stay in the browser's saved data | Send them somewhere | No backend and no accounts. A teacher copies them from the settings |
| The assist and the autopilot leave no session line | Mark them | The kit is about people |
| `npm run doctor` prints what to type and changes nothing (round 8) | Install the missing libraries itself | It would write into Playwright's folder or ask for administrator rights, and both are for a person to decide |
| The device report is in the settings from the title, and not from a paused ride | Everywhere | It starts a ride of its own and would throw the paused one away |
| Launching needs one key and any upward line (round 9) | Teach the old timing better | A real player called it really hard to do. Speed and height now decide how high it goes, not whether it goes |
| A barrel on every wave, and Tuck brings the rider to it | Barrels on hollow waves only | The same player wanted this move emphasised more. It cannot be, on waves that have none |
| Inside the barrel the camera sits close behind the rider | First person, as before | The player should see themselves under the wave. The old view showed an empty tube |
| Five invented places with their own light, water, crowd and skyline, in one mesh and one instanced sheet of cards | Five scenes with their own materials | Two draw calls everywhere, and nothing to load on arrival. A place takes 5 to 35 ms to build, hidden behind the cut between waves |
| Places come from a shuffled bag | A random pick each time | A random pick repeats itself. The bag shows all five before any comes back |
| The order is random even with a wave code | Tie it to the code | The code decides the waves and so the score. The beach is only a backdrop |
| The wave stays the same in all places | Different physics per beach | Lessons, grades and friends' codes keep their meaning |
| The beach is 90 to 52 m away, before 150 to 88 m | Bigger props far away | Faces and waving arms have to be seen |
| The camera looks a little toward the shore, and more in the air | Straight down the line | The crowd is the backdrop of the trick |
| Crowd noise follows the same number as the jumping | Separate cues | One value, `env.cheer`, cannot disagree with itself |
| A drawn typeface of 79 letters, 7.4 kB, for names, numbers and buttons | A free font | No download and no license, and it matches the logo. Sentences stay in the rounded face of the device, which reads better when small |
| Buttons are surfboards, callouts are stickers, and two colours change per beach | One neutral style | It was called basic, and rightly |
| Movement in the interface uses transform and opacity only. On potato the logo and mascot stand still | Animate everything | Those two properties do not lay out the page again |
| Violet plates at 87% | The old teal-black | They go with all five beaches, and coral text stays at 4.5:1 over white foam |
| The coach asks for depth in the barrel, from the second barrel on, and stops after two deep ones (round 10) | Leave it to the plate, "Deeper pays more" | Nothing on screen tied S or Slow to depth, and the same barrel paid 7,401 or 24,651. The first barrel stays one thing to learn |
| It asks for 35% depth, with time to spare before the tube shuts | 50% or 70% | At 0.8 s of reading time 50% ended one barrel in six in a fall, 35% none in 120 |
| Prompts in the barrel name Tuck too, and Tuck's own prompt stays up while all is well | One control per prompt, gone once obeyed | A bot that holds only what it reads let go of Shift, and at 0.7 s fell in every barrel. Now it rides out of them even at 1.1 s |
| The copied score carries a link with the waves and the score to beat. The line on screen does not | A server with scores | A link needs no account and sends nothing. Anybody can edit the number, so it is a dare and not a record |
| One line of advice on the results, from what went wrong most | A list | One thing can be kept in mind for a minute |
| The choices on the results stick to the bottom, and a phone held upright sees only the request to turn it | Scroll | On a phone Go and Go again were below the fold, and the upright title had buttons that did nothing |
| Three kinds of wave that move or double the barrel, one wave in two, never the first (round 11) | New sizes or speeds, or a kind on every wave | The order of moves was the same on every wave, and size does not change it. With more kinds slow players fell more and the ace lost the S |
| Links carry `set=2`, and one without it opens the waves from before kinds | Let old links change | A dare with a score to beat is only fair on the waves it was ridden on |
| The coach asks for no launch in the last 2.2 s before the closeout | Keep asking | A slow reader came down in the closeout, after doing what the screen said. Anybody can still launch |
| The word over the Flow bar changes, and only a full bar gets a callout | A callout for each change | Callouts are for moves. The bar is where a player looks to see what it did |
| S at 145,000 and A at 66,000 in the long session (round 11) | Leave 150,000 and 72,000 | Waves with a kind have room for fewer airs. Grades stay about where they were |

## Cut

- **WebGPU experiment.** `?webgpu=1` is accepted and ignored. It would mean a second set of shaders.
- **Planar reflection on high.** The sky cube and sun path already sell the water.
