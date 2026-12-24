import { Autopilot } from '../src/game/autopilot.ts';
import { sessionGrade } from '../src/game/scoring.ts';
import { Session, STEP } from '../src/game/session.ts';
import type { Mode } from '../src/game/wave.ts';
import { Ace } from './ace.ts';
import { Beginner, median, PromptFollower } from './beginner.ts';
import { Skilled } from './skilled.ts';

/**
 * How soon things happen, and what they are worth, for each stand-in player. Runs in Node in a few seconds.
 * Usage: npm run pacing [-- --runs 60]
 */
const at = process.argv.indexOf('--runs'), RUNS = at > 0 ? Number(process.argv[at + 1]) : 60;
const FIRST = ['PUMP', 'CARVE', 'AIR', 'BARREL'] as const;

interface Bot { update(s: Session): void }
const auto = (): Bot => { const a = new Autopilot(); return { update: (s) => a.update(s, s.input) }; };
const bots: Record<string, (seed: number) => Bot> = {
  'ace': () => new Ace(),
  'skilled 0.15 s': (seed) => new Skilled(seed, 0.15),
  'skilled 0.25 s': (seed) => new Skilled(seed, 0.25),
  'autopilot': auto,
  'prompts 0.35 s': () => new PromptFollower(0.35),
  'prompts 0.6 s': () => new PromptFollower(0.6),
  'beginner 0.35 s': (seed) => new Beginner(seed, 0.35, true),
  'beginner 0.6 s': (seed) => new Beginner(seed, 0.6, true),
  'no input': () => ({ update: () => {} }),
};

const q = (v: number[], p: number): number => [...v].sort((a, b) => a - b)[Math.floor((v.length - 1) * p)] ?? NaN;
for (const mode of ['full', 'class'] as Mode[]) {
  const rows: Record<string, unknown>[] = [];
  for (const [name, make] of Object.entries(bots)) {
    const first: Record<string, number[]> = { PUMP: [], CARVE: [], AIR: [], BARREL: [] };
    const totals: number[] = [], walls: number[] = [], rate: number[] = [], combo: number[] = [];
    const grades: Record<string, number> = { S: 0, A: 0, B: 0, C: 0 };
    const early: number[] = [], lull: number[] = [], causes: Record<string, number> = {};
    let earlyFalls = 0, airs = 0, wipeouts = 0, waves = 0;
    for (let seed = 1; seed <= RUNS; seed++) {
      const s = new Session(), bot = make(seed), seen = new Set<string>();
      s.start(seed, mode);
      let wall = 0, events = 0, top = 1, first30 = 0, quiet = 0, lastGood = 0;
      while (s.state !== 'RESULTS' && wall < 400) {
        s.events.length = 0; bot.update(s); s.step(); wall += STEP / s.timeScale;
        top = Math.max(top, s.score.combo);
        for (const e of s.events) {
          if (e.points > 0) events++;
          if (wall <= 30) {
            if (e.points > 0 || e.type === 'PUMP' || e.type === 'BARREL') { first30++; quiet = Math.max(quiet, wall - lastGood); lastGood = wall; }
            if (e.type === 'WIPEOUT') { earlyFalls++; causes[e.cause!] = (causes[e.cause!] ?? 0) + 1; }
          }
          if (e.type === 'AIR') airs++; else if (e.type === 'WIPEOUT') wipeouts++;
          if (e.type in first && !seen.has(e.type)) { seen.add(e.type); first[e.type]!.push(wall); }
        }
      }
      // A run without one counts as never, so a rare early air cannot flatter the median.
      for (const f of FIRST) if (!seen.has(f)) first[f]!.push(Infinity);
      early.push(first30); lull.push(Math.max(quiet, 30 - lastGood)); totals.push(s.total); walls.push(wall); rate.push((events / wall) * 10); combo.push(top); waves += s.results.length;
      grades[sessionGrade(s.total, mode)]!++;
    }
    if (process.argv.includes('--causes')) console.log(mode, name, causes);
    rows.push({
      player: name, p10: q(totals, 0.1), median: q(totals, 0.5), p90: q(totals, 0.9),
      'S/A/B/C': ['S', 'A', 'B', 'C'].map((g) => grades[g]).join('/'),
      ...Object.fromEntries(FIRST.map((f) => [`1st ${f.toLowerCase()}`, `${median(first[f]!).toFixed(1)} (${q(first[f]!, 0.9).toFixed(0)})`])),
      'events/10s': +median(rate).toFixed(1), 'airs/wave': +(airs / waves).toFixed(2), 'wipeouts/wave': +(wipeouts / waves).toFixed(2),
      'good/30s': median(early), 'lull 30s': `${median(lull).toFixed(1)} (${q(lull, 0.9).toFixed(0)})`, 'falls 30s': +(earlyFalls / RUNS).toFixed(2), combo: median(combo), 'wall s': Math.round(median(walls)),
    });
  }
  console.log(`\n${mode === 'class' ? 'Class Mode' : 'Three minutes'}, ${RUNS} seeds. First times are the median in seconds, with the 90th percentile in brackets.`);
  console.table(rows);
}
