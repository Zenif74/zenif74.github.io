# Status

**v1.0.0 plus four playtest rounds.** Updated 2026-12-23. What changed and why is in [PLAYTEST.md](PLAYTEST.md).

Live at https://zenif74.github.io/bombora/, running this version. The live copy is updated by hand: the steps are in the [README](../README.md#update-the-live-site).

## Works

- Full keyboard run: title, drop in, carve, pump, air, barrel, clean exit or wipeout, results, restart
- Three minutes and eight waves with Enter, or Class Mode with C: three waves in about 60 seconds
- One key to start and one to restart. The first visit shows one extra screen of 13 words
- Playable with the sound off, which is how a new save starts
- One key prompt at a time, pump timing beside the rider, a reason for every wipeout and every failed launch
- Grades with the points to the next one, a share line with a copy key, daily seed, saved bests for both modes
- A friend's four-digit wave code from the title with F, shown again on the results, with the best score on it
- Four quality tiers with automatic choice, manual override and dynamic resolution
- Pause when the tab is hidden or the window loses focus, recovery from a lost graphics context, landscape prompt, audio unlock on first input
- Settings, reduced motion, optional autopilot assist, procedural audio

## Unproven

- **Frame rate on a real iPad, and Safari at all.** Budgets pass in software rendering, and on a desktop low does about the same work per frame as v1. Checklist in the README.
- **The sound mix.** Tests check starting, pausing and errors. Nobody has listened to it.
- **How a real teenager reacts.** Difficulty, grades and prompts were tuned with an autopilot, a beginner bot and a bot that follows the prompts. None of them gets bored, distracted or annoyed.
- **How the controls feel.** Software rendering cannot show input delay.
- **How the motion looks.** Landing punch, score pops and prompts were judged from still frames and code.

## Known issues

- At low quality, the line where the lip lands can look like a smooth grey ridge, and like folded paper from very close.
- In the three-minute session the first air takes 30 to 65 s for a player who only follows the prompts, because the first waves are slow. In Class Mode it takes about 9 s.
- A bot that follows every prompt now ends most three-minute sessions with an S. The grade may be too easy.
- The live site does not update itself when the game changes.
- `?webgpu=1` does nothing. See Decisions.

## Next

1. Watch five teenagers play Class Mode once each, without helping. Note the first thing each one says and whether they press Enter again.
2. Run the iPad checklist on a school iPad.
3. Decide with those players in mind whether an S is too easy.

## Run

```bash
npm ci
npm run dev
```

Environment used: Linux, Node 22.22.1, npm 9.2.0, Playwright 1.66.1. Nothing was installed for the playtest and no dependency was added.

There are no TODO comments in the code.
