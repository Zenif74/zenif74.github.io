import { afterEach, describe, expect, it, vi } from 'vitest';
import { Loop } from '../../src/core/loop.ts';

/** Drives the loop from a fake display and returns the rendered frame times. */
function run(hz: number, cap: number, jitter = 0): { ms: number[]; dt: number[] } {
  let next: FrameRequestCallback | null = null;
  vi.stubGlobal('requestAnimationFrame', (f: FrameRequestCallback) => { next = f; return 1; });
  vi.stubGlobal('cancelAnimationFrame', () => { next = null; });
  const ms: number[] = [], dt: number[] = [];
  const loop = new Loop((d, m) => { dt.push(d); ms.push(m); });
  loop.fpsCap = cap;
  loop.start();
  for (let i = 0; i < hz * 4; i++) { const f = next!; next = null; f((i * 1000) / hz + (i % 2 ? jitter : -jitter)); }
  loop.stop();
  expect(next).toBeNull();
  return { ms, dt };
}

describe('loop', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('holds 30 fps on 60, 90 and 120 Hz displays, also with uneven frames', () => {
    for (const hz of [60, 90, 120]) for (const jitter of [0, 1]) {
      const { ms } = run(hz, 30, jitter);
      expect(ms.reduce((a, b) => a + b, 0) / ms.length).toBeCloseTo(1000 / 30, 0);
    }
  });

  it('renders every frame without a cap and never passes on more than 1/30 s', () => {
    expect(run(60, 0).ms.length).toBe(239);
    expect(Math.max(...run(10, 0).dt)).toBeCloseTo(1 / 30, 6);
  });
});
