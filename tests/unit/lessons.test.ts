import { describe, expect, it } from 'vitest';
import { CLASS_MODE } from '../../src/config/title.ts';
import { Save, type StorageLike } from '../../src/core/save.ts';
import { LESSON_SEEDS, LESSONS, type LessonId } from '../../src/game/lessons.ts';
import { sessionGrade } from '../../src/game/scoring.ts';
import { Session } from '../../src/game/session.ts';
import type { Mode } from '../../src/game/wave.ts';
import { PromptFollower } from '../../tools/beginner.ts';

const seeds = Array.from({ length: LESSON_SEEDS }, (_, i) => i + 1);
/** Rides one lesson to its end. No bot means hands off. */
const ride = (id: LessonId, seed: number, lag: number | null, s = new Session()): Session => {
  const bot = lag === null ? null : new PromptFollower(lag);
  s.startLesson(id, seed);
  for (let n = 0; n < 60 * 60 && s.state !== 'RESULTS'; n++) { s.events.length = 0; bot?.update(s); s.step(); }
  return s;
};
const run = (seed: number, mode: Mode, s = new Session()): unknown => {
  const bot = new PromptFollower(0.35);
  s.start(seed, mode);
  while (s.state !== 'RESULTS') { s.events.length = 0; bot.update(s); s.step(); }
  return { total: s.total, grade: sessionGrade(s.total, s.mode), time: s.time, waves: s.results.map((r) => r.score), air: s.biggestAir, barrel: s.longestBarrel };
};

describe('lessons', () => {
  it('has twelve waves to serve', () => { expect(seeds).toHaveLength(12); });

  // Reaction times of a quick, a normal and a slow reader, s.
  for (const l of LESSONS) it(`${l.name}: following the prompts passes on every wave, in time`, () => {
    for (const lag of [0.2, 0.35, 0.6]) for (const seed of seeds) {
      const s = ride(l.id, seed, lag);
      expect(s.lesson!.passed, `seed ${seed}, ${lag} s`).toBe(true);
      expect(s.time, `seed ${seed}, ${lag} s`).toBeLessThanOrEqual(l.limit + 1);
    }
  });

  it('cannot be passed with hands off', () => {
    for (const l of LESSONS) for (const seed of seeds) {
      const s = ride(l.id, seed, null);
      expect(s.lesson!.passed, `${l.id} ${seed}`).toBe(false);
      expect(s.time).toBeCloseTo(l.limit, 1);
    }
  });

  it('lasts 25 seconds at most, and all six fit in three minutes even when every one is missed', () => {
    for (const l of LESSONS) { expect(l.limit).toBeGreaterThanOrEqual(15); expect(l.limit).toBeLessThanOrEqual(25); }
    expect(LESSONS.reduce((a, l) => a + l.limit, 0)).toBeLessThanOrEqual(150);
  });

  it('changes nothing in the main modes: the same waves give the same ride and grade before and after', () => {
    const used = new Session();
    for (const mode of ['class', 'full'] as const) for (const seed of [3, 4242]) {
      const before = run(seed, mode, used);
      for (const l of LESSONS) ride(l.id, seed % 12, 0.35, used);
      expect(run(seed, mode, used)).toEqual(before);
      expect(run(seed, mode)).toEqual(before);
      expect(used.lesson).toBeNull();
    }
  });

  it('leaves a tick in the save, and every score alone', () => {
    const store = new Map<string, string>(), like: StorageLike = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => void store.set(k, v) };
    const save = new Save(like);
    save.record(45000, 'A', 7, '2026-12-23', 'class'); save.record(90000, 'S', 8, null);
    const { lessons: _, ...before } = structuredClone(save.data);
    for (const l of LESSONS) { save.passed(l.id); save.passed(l.id); }
    const { lessons, ...after } = new Save(like).data;
    expect(after).toEqual(before);
    expect(lessons).toEqual(LESSONS.map((l) => l.id));
  });

  it('reads an old or damaged save', () => {
    for (const [lessons, want] of [[undefined, []], ['pump', []], [['pump', 5, 'nope', 'exit'], ['pump', 'exit']]] as const) {
      expect(new Save({ getItem: () => JSON.stringify({ version: 1, lessons }), setItem: () => {} }).data.lessons).toEqual(want);
    }
  });

  it('says what to do in a few words, without naming a key that touch players do not have', () => {
    for (const l of LESSONS) for (const t of [l.goal, l.pass, l.miss]) {
      expect(t.split(' ').length, t).toBeLessThanOrEqual(12);
      expect(t.replace(/^A /, ""), t).not.toMatch(/\b(Shift|Space|Enter|key|[WASDQE])\b/);
      expect(t).not.toContain(CLASS_MODE);
    }
  });
});
