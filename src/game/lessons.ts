import { clamp } from '../core/mathx.ts';
import { Rng } from '../core/rng.ts';
import type { Session } from './session.ts';
import type { Cue } from './state.ts';
import { inPocket, type WaveSpec } from './wave.ts';

export type LessonId = 'pump' | 'carve' | 'pocket' | 'launch' | 'barrel' | 'exit';

export interface Lesson {
  id: LessonId;
  name: string;
  /** What to do, on screen for the whole lesson. */
  goal: string;
  /** Seconds before the lesson ends without a pass. A fall starts the wave again and the time runs on. */
  limit: number;
  /** How much of the goal makes a pass, and its unit: a count, or seconds in a row. */
  need: number;
  unit: 'times' | 'seconds';
  wave: Pick<WaveSpec, 'height' | 'peel' | 'duration' | 'barrel' | 'open'>;
  /** Where the ride starts, m ahead of the break. The game's own waves start at 9. */
  start?: number;
  /** One line for a pass and one for a miss, which says what to change. */
  pass: string;
  miss: string;
}

/** One skill each. The rules, prompts and points are the game's own; only the wave is picked so that the skill comes up soon. */
export const LESSONS: readonly Lesson[] = [
  { id: 'pump', name: 'Pump', goal: 'Three pumps in a row', limit: 25, need: 3, unit: 'times',
    wave: { height: 2.6, peel: 5, duration: 26, barrel: 0, open: 0.3 }, pass: 'Every pump adds speed.', miss: 'Pump only when the meter lights up, low on the wave.' },
  { id: 'carve', name: 'Carve', goal: 'Hold a turn for one second', limit: 20, need: 1, unit: 'seconds',
    wave: { height: 1.9, peel: 5.8, duration: 26, barrel: 0, open: 0.3 }, pass: 'Longer turns score more.', miss: 'Hold the turn. Do not tap it.' },
  { id: 'pocket', name: 'Pocket', goal: 'Three seconds in the pocket', limit: 20, need: 3, unit: 'seconds', start: 20,
    wave: { height: 1.9, peel: 5.8, duration: 26, barrel: 0, open: 0.3 }, pass: 'The wave pushes hardest here.', miss: 'Slow down until the arrow at the top is under Pocket.' },
  { id: 'launch', name: 'Launch', goal: 'Land one air', limit: 20, need: 1, unit: 'times',
    wave: { height: 1.9, peel: 5.8, duration: 26, barrel: 0, open: 0.3 }, pass: 'Spin or grab next time for more points.', miss: 'Pump, climb, then launch at the top.' },
  { id: 'barrel', name: 'Barrel', goal: 'Get in the barrel and out again', limit: 25, need: 1, unit: 'times',
    wave: { height: 2, peel: 5.8, duration: 17, barrel: 0.8, open: 0.18 }, pass: 'Deeper pays more, and shuts sooner.', miss: 'Slow down as it opens, then hold the tuck.' },
  { id: 'exit', name: 'Exit', goal: 'Ride off over the top', limit: 25, need: 1, unit: 'times',
    wave: { height: 1.9, peel: 5.8, duration: 11, barrel: 0, open: 0.3 }, pass: 'A clean exit keeps your score safe.', miss: 'Hold the climb when the prompt says exit.' },
];
export const lessonAt = (id: LessonId): Lesson => LESSONS.find((l) => l.id === id)!;

/** Waves a lesson can serve. Few enough that the tests ride every one of them. */
export const LESSON_SEEDS = 12;
/** Seconds of ride left after a pass, so the last move is seen. */
const SAVOUR = 0.9;

/** A lesson being ridden: counts what the simulation says happened. It never changes the ride. */
export class LessonRun {
  readonly lesson: Lesson;
  readonly spec: WaveSpec;
  /** How much of `need` is done, for the display. */
  done = 0;
  passed = false;
  private after = 0;
  private turn = 0;
  private since = 9;
  private up = false;

  constructor(id: LessonId, seed: number) {
    this.lesson = lessonAt(id);
    const r = new Rng(seed ^ 0x1e550), w = this.lesson.wave;
    this.spec = { ...w, index: 0, height: w.height + r.range(-0.08, 0.12), peel: w.peel + r.range(-0.2, 0.2), last: false };
  }

  /** True when the lesson is over. Called once per step; that step's events start at `from`. */
  watch(s: Session, dt: number, from: number): boolean {
    if (this.passed) { this.after += dt; return this.after >= SAVOUR; }
    const riding = s.state === 'RIDE', happened = (type: string): boolean => s.events.some((e, i) => i >= from && e.type === type);
    switch (this.lesson.id) {
      case 'pump':
        // A second press right after a good one is a habit, not a miss.
        this.since += dt;
        if (s.state === 'WIPEOUT' || (this.since > 1 && (happened('EARLY') || happened('LATE') || happened('TOO HIGH')))) this.done = 0;
        if (happened('PUMP')) { this.done++; this.since = 0; }
        break;
      case 'carve': {
        const side = riding && Math.abs(s.surfer.rail) > 0.25 && s.surfer.face > 0 && s.surfer.face < 1.2 ? Math.sign(s.surfer.rail) : 0;
        this.done = side !== 0 && side === this.turn ? this.done + dt : 0;
        this.turn = side;
        break;
      }
      case 'pocket': this.done = riding && inPocket(s.surfer.r, s.wave) ? this.done + dt : 0; break;
      case 'launch': if (happened('AIR')) this.done = 1; break;
      case 'barrel': if (happened('BARREL EXIT')) this.done = 1; break;
      case 'exit': if (happened('CLEAN EXIT')) this.done = 1; break;
    }
    this.done = clamp(this.done, 0, this.lesson.need);
    this.passed = this.done >= this.lesson.need - 1e-6;
    return !this.passed && s.time >= this.lesson.limit;
  }

  /** The prompt for this lesson: what the coach would say on any wave, minus what belongs to another skill. */
  cue(s: Session, coach: Cue | null): Cue | null {
    if (s.state !== 'RIDE' || this.passed) return coach;
    const { face, heading: h } = s.surfer;
    switch (this.lesson.id) {
      // Stay low and tip in gently, so the board crosses the pump zone slowly enough for a slow reader.
      case 'pump': return s.pumpCooled && face < 1.05 && face > (h < -0.1 ? 0.5 : 0.6) ? 'pump' : face < 0.6 && h > -0.1 ? 'drop' : face > 1.25 && h < 0 ? 'climb' : null;
      // One long turn up, then one long turn down.
      case 'carve':
        if (face > 0.8) this.up = true; else if (face < 0.12) this.up = false;
        return this.up ? 'climb' : 'drop';
      case 'pocket': return s.surfer.r > 13 ? 'fallBack' : s.surfer.r < 5 ? 'run' : null;
      case 'exit': return coach === 'launch' ? null : coach;
      default: return coach;
    }
  }
}
