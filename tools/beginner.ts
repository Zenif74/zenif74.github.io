import { SESSION_GRADES } from '../src/config/scoring.ts';
import { Rng } from '../src/core/rng.ts';
import { sessionGrade } from '../src/game/scoring.ts';
import type { SimEvent } from '../src/game/state.ts';
import { Session, STEP } from '../src/game/session.ts';

/**
 * A stand-in for a new player. It sees the game about 0.35 s late, holds each turn for a random time, pumps when it
 * thinks the board is low, mashes Space near the lip and sometimes remembers Shift. It is a model, not a person.
 */
export class Beginner {
  private rng: Rng;
  private seen: { face: number; tube: boolean; open: boolean }[] = [];
  private turn = 0; private turnLeft = 0; private pump = 0; private pumpWait = 0; private jump = 0;
  private late = 0; private tuck = false; private lag: number;
  private asked = 0; private obey: boolean;
  private told = 0; private heeds: boolean;
  /**
   * `obey`: also does what the exit prompt says, once it has had time to read it.
   * `heeds`: a player in a lesson. When the coach has said Slow down or Tuck for a whole second, it does that, as well as
   * everything clumsy it did before. Without it the bot reads nothing, so better words cannot help it.
   */
  constructor(seed: number, lag = 0.35, obey = false, heeds = false) { this.rng = new Rng(seed * 7919 + 13); this.lag = Math.round(lag / STEP); this.obey = obey; this.heeds = heeds; this.tuck = this.rng.next() < 0.5; }

  update(s: Session): void {
    const i = s.input, r = this.rng, p = s.surfer;
    i.left = i.right = i.pump = i.stall = i.jump = i.tuck = i.spinLeft = i.spinRight = i.reset = false;
    this.seen.push({ face: p.face, tube: s.wave.hollow > 0.6 && s.state !== 'PADDLE', open: s.takeoffOpen });
    if (this.seen.length > this.lag) this.seen.shift();
    const v = this.seen[0]!;
    if (s.state === 'PADDLE') {
      i.pump = true;
      // Half a second of doubt between the prompt and the key.
      this.late = v.open ? this.late + STEP : 0;
      i.jump = this.late > 0.15;
      this.tuck = r.next() < 0.5;
      return;
    }
    this.turnLeft -= STEP;
    if (this.turnLeft <= 0) {
      const u = r.next();
      this.turn = v.face > 0.75 ? (u < 0.7 ? 1 : 0) : v.face < 0.3 ? (u < 0.7 ? -1 : 0) : u < 0.35 ? 1 : u < 0.7 ? -1 : 0;
      this.turnLeft = r.range(0.25, 0.9);
    }
    i.right = this.turn > 0; i.left = this.turn < 0;
    this.pumpWait -= STEP; this.pump -= STEP;
    if (this.pumpWait <= 0 && (v.face > 0.55 || r.next() < 0.004)) { this.pump = 0.15; this.pumpWait = r.range(0.5, 1.4); }
    i.pump = this.pump > 0;
    this.jump -= STEP;
    if (v.face < 0.22 && this.jump < -1 && r.next() < 0.08) this.jump = 0.12;
    i.jump = this.jump > 0;
    i.tuck = v.tube && this.tuck;
    this.asked = s.cue === 'exit' ? this.asked + 1 : 0;
    if (this.heeds) {
      const c = s.cue;
      this.told = c === 'tuck' || c === 'slow' || c === 'fallBack' ? this.told + STEP : 0;
      if (this.told > 1) { if (c === 'tuck') this.tuck = i.tuck = true; else i.stall = true; }
    }
    if (this.obey && this.asked > this.lag) { i.left = i.jump = i.pump = false; i.right = true; }
  }
}

export interface BotRun { seed: number; total: number; grade: string; wall: number; firstScore: number; wipeouts: number; waves: number[]; waveGrades: string; quiet: number; rides: number[] }

/** Plays whole sessions in Node. `prepare` starts the session, so the caller picks the mode. */
export function playBeginner(seed: number, prepare: (s: Session) => void, lag = 0.35, onEvent?: (e: SimEvent) => void, obey = false): BotRun {
  const s = new Session(), bot = new Beginner(seed, lag, obey);
  prepare(s);
  let wall = 0, firstScore = -1, wipeouts = 0, quiet = 0, up = -1;
  const rides: number[] = [];
  for (let n = 0; n < 60 * 600 && s.state !== 'RESULTS'; n++) {
    const wave = s.waveIndex;
    bot.update(s); s.step();
    if (s.state === 'TAKEOFF' && up < 0) up = s.time;
    if (up >= 0 && (s.state === 'WIPEOUT' || s.waveIndex !== wave || s.results.length === s.waves.length)) { rides.push(s.time - up); up = -1; }
    const dt = STEP / s.timeScale; wall += dt;
    for (const e of s.events) { onEvent?.(e); if (e.points > 0 && firstScore < 0) firstScore = wall; if (e.type === 'WIPEOUT') wipeouts++; }
    s.events.length = 0;
    if (s.state === 'PADDLE' || s.state === 'WIPEOUT' || s.ending >= 0) quiet += dt;
  }
  return { seed, total: s.total, grade: sessionGrade(s.total, s.mode), wall, firstScore, wipeouts, waves: s.results.map((r) => r.score), waveGrades: s.results.map((r) => r.grade).join(''), quiet: quiet / wall, rides };
}

export const median = (v: number[]): number => [...v].sort((a, b) => a - b)[Math.floor(v.length / 2)] ?? 0;
export function summarize(runs: BotRun[]): Record<string, unknown> {
  const grades: Record<string, number> = {};
  for (const [g] of SESSION_GRADES) grades[g] = runs.filter((r) => r.grade === g).length;
  const t = runs.map((r) => r.total).sort((a, b) => a - b), q = (p: number): number => t[Math.floor((t.length - 1) * p)]!;
  return {
    runs: runs.length, p10: q(0.1), median: q(0.5), p90: q(0.9), grades,
    firstScore: +median(runs.map((r) => r.firstScore)).toFixed(1), wipeouts: median(runs.map((r) => r.wipeouts)),
    rideSeconds: +median(runs.flatMap((r) => r.rides)).toFixed(1),
    deadAir: +median(runs.map((r) => r.quiet)).toFixed(3), seconds: +median(runs.map((r) => r.wall)).toFixed(1),
  };
}

/** Of the waves where the exit prompt came up, the share that a player who follows it leaves cleanly. */
export function exitRate(prepare: (s: Session, seed: number) => void, runs = 30): number {
  let asked = 0, clean = 0;
  for (let seed = 1; seed <= runs; seed++) {
    const s = new Session(), bot = new Beginner(seed, 0.35, true);
    prepare(s, seed);
    for (let n = 0, up = -1; n < 60 * 600 && s.state !== 'RESULTS'; n++) {
      if (s.cue === 'exit' && up !== s.waveIndex) { up = s.waveIndex; asked++; }
      const wave = s.waveIndex;
      s.events.length = 0; bot.update(s); s.step();
      if (up === wave && s.events.some((e) => e.type === 'CLEAN EXIT')) clean++;
    }
  }
  return +(clean / asked).toFixed(2);
}

export interface PromptRun {
  runs: number; median: number; grades: Record<string, number>; barrels: number; hollowWaves: number;
  /** Airs landed, launch prompts shown, how many of those ended in a landed air, and waves with at least one. */
  airs: number; launchPrompts: number; promptedAirs: number; airWaves: number; wipeouts: number; waves: number;
}

/** Writes the keys the prompts asked for `lag` seconds ago, and nothing else. */
export class PromptFollower {
  private cues: Session['cue'][] = [];
  private n = 0;
  private lag: number;
  constructor(lag: number) { this.lag = lag; }
  update(s: Session): void {
    this.cues.push(s.cue);
    const c = this.cues.length > this.lag / STEP ? this.cues.shift() : null, i = s.input;
    i.left = c === 'drop' || c === 'barrelDown'; i.right = c === 'climb' || c === 'exit' || c === 'barrelUp';
    i.pump = c === 'paddle' || ((c === 'pump' || c === 'run') && this.n++ % 30 < 8);
    i.jump = c === 'takeoff' || c === 'launch'; i.stall = c === 'slow' || c === 'fallBack' || c === 'deeper'; i.tuck = c === 'tuck' || s.state === 'BARREL';
  }
}

/**
 * Presses only what the prompt says, about `lag` seconds late. Shows whether the prompts alone teach the game.
 * With `spread`, each session reacts at its own speed, up to that much faster or slower.
 */
export function playPrompts(prepare: (s: Session, seed: number) => void, lag = 0.35, runs = 40, spread = 0): PromptRun {
  const grades: Record<string, number> = {}, totals: number[] = [];
  const out: PromptRun = { runs, median: 0, grades, barrels: 0, hollowWaves: 0, airs: 0, launchPrompts: 0, promptedAirs: 0, airWaves: 0, wipeouts: 0, waves: 0 };
  for (let seed = 1; seed <= runs; seed++) {
    const s = new Session(), bot = new PromptFollower(lag + spread * (((seed * 7) % runs) / Math.max(1, runs - 1) * 2 - 1));
    prepare(s, seed);
    out.hollowWaves += s.waves.filter((w) => w.barrel > 0).length; out.waves += s.waves.length;
    // A prompt that blinks off and on within a second and a half is one prompt to a person.
    let asked = -1, flew = -1;
    for (let n = 0; n < 60 * 600 && s.state !== 'RESULTS'; n++) {
      if (s.cue === 'launch' && asked < 0) { asked = n; out.launchPrompts++; }
      const wave = s.waveIndex;
      bot.update(s); s.events.length = 0; s.step();
      for (const e of s.events) {
        if (e.type === 'BARREL') out.barrels++; else if (e.type === 'WIPEOUT') out.wipeouts++;
        else if (e.type === 'AIR') {
          out.airs++;
          if (flew !== wave) { flew = wave; out.airWaves++; }
          if (asked >= 0) { out.promptedAirs++; asked = -1; }
        }
      }
      if (s.waveIndex !== wave || s.state === 'WIPEOUT' || (s.state === 'RIDE' && n - asked > 90)) asked = -1;
    }
    totals.push(s.total); const g = sessionGrade(s.total, s.mode); grades[g] = (grades[g] ?? 0) + 1;
  }
  out.median = median(totals);
  return out;
}

/** The prompt follower's keys up to its first landed air, and the steps where the prompt, the launch and the landing are on screen. */
export function recordFirstAir(prepare: (s: Session) => void, lag = 0.35): { keys: Session['input'][]; marks: [number, string][] } {
  const s = new Session(), bot = new PromptFollower(lag), keys: Session['input'][] = [];
  prepare(s);
  let asked = 0, flew = 0;
  for (let n = 0; n < 60 * 200 && s.state !== 'RESULTS'; n++) {
    if (s.cue === 'launch' && n - asked > 90) asked = n;
    const before = s.state;
    bot.update(s); keys.push({ ...s.input }); s.events.length = 0; s.step();
    if (before !== 'AIR' && s.state === 'AIR') flew = n;
    if (s.events.some((e) => e.type === 'AIR')) return { keys, marks: [[asked + 12, 'air-prompt'], [flew + 30, 'air-up'], [n + 10, 'air-landed']] };
  }
  return { keys, marks: [] };
}

/** The keys the bot holds on every step, so the page can replay a run, and the steps worth a look. */
export function recordBeginner(seed: number, prepare: (s: Session) => void): { keys: Session['input'][]; behind: number[]; exits: number[] } {
  const s = new Session(), bot = new Beginner(seed, 0.35, true);
  prepare(s);
  const keys: Session['input'][] = [], behind: number[] = [], exits: number[] = [];
  for (let n = 0; n < 60 * 200 && s.state !== 'RESULTS'; n++) {
    bot.update(s); keys.push({ ...s.input });
    s.events.length = 0; s.step();
    if (s.state === 'RIDE' && s.surfer.r < -0.5 && s.surfer.face > 0.2 && n - (behind.at(-1) ?? -600) > 300) behind.push(n + 1);
    if (s.events.some((e) => e.type === 'CLEAN EXIT')) exits.push(n + 8);
  }
  return { keys, behind, exits };
}
