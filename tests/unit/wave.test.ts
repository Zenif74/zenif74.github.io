import { describe, expect, it } from 'vitest';
import {
  breakPoint, collapseAt, crestZ, curlAt, evalWave, faceWidth, FACE_SCALE, makeWaves, newWaveState, sectionAt, swellHeight,
  waveHeight, waveNormal, WAVE_COUNT, zoneAt,
} from '../../src/game/wave.ts';

const spec = makeWaves(1)[7]!;
const at = (t: number) => { const w = evalWave(spec, t, 4.2, newWaveState()); w.flow = 7 * t; return w; };

describe('wave set', () => {
  it('is deterministic for a seed and different between seeds', () => {
    expect(makeWaves(42)).toEqual(makeWaves(42));
    expect(makeWaves(42)).not.toEqual(makeWaves(43));
  });
  it('ramps from small to a longer, hollow last wave inside the design limits', () => {
    for (let seed = 0; seed < 60; seed++) {
      const w = makeWaves(seed);
      expect(w).toHaveLength(WAVE_COUNT);
      for (const x of w) {
        expect(x.height).toBeGreaterThanOrEqual(1.2); expect(x.height).toBeLessThanOrEqual(3.5);
        expect(x.peel).toBeGreaterThanOrEqual(4); expect(x.peel).toBeLessThanOrEqual(9);
      }
      expect(w[7]!.height).toBe(3.5);
      expect(w[7]!.barrel).toBe(1);
      expect(w[7]!.duration).toBeGreaterThan(Math.max(...w.slice(0, 7).map((x) => x.duration)));
    }
  });
});

describe('wave surface', () => {
  it('is a pure function of its inputs', () => {
    const w = at(6);
    const a = waveHeight(w.sb + 5, -1.2, 6, w);
    waveHeight(999, 3, 77, w);
    expect(waveHeight(w.sb + 5, -1.2, 6, w)).toBe(a);
  });
  it('has no jumps in space', () => {
    for (const t of [-3, 0, 6, 11, 18, 23]) {
      const w = at(t), e = 0.004;
      for (let r = -72; r < 195; r += 1.7) for (let z = -24; z < 40; z += 0.37) {
        const x = w.sb + r, h = waveHeight(x, z, t, w);
        expect(Number.isFinite(h)).toBe(true);
        expect(Math.abs(waveHeight(x + e, z, t, w) - h)).toBeLessThan(0.05);
        expect(Math.abs(waveHeight(x, z + e, t, w) - h)).toBeLessThan(0.09);
      }
    }
  });
  it('has no jumps in time', () => {
    for (let t = -4; t < 27; t += 1 / 60) {
      const a = at(t), b = at(t + 1 / 60);
      expect(Math.abs(b.sb - a.sb)).toBeLessThan(1.4);
      expect(Math.abs(b.h - a.h)).toBeLessThan(0.08);
      expect(Math.abs(b.z0 - a.z0)).toBeLessThan(0.1);
    }
  });
  it('stands up at the crest and lies flat in front', () => {
    const w = at(9), x = w.sb + 6, c = crestZ(6, w);
    expect(swellHeight(x, c, w)).toBeGreaterThan(0.85 * spec.height * FACE_SCALE);
    expect(Math.abs(swellHeight(x, c - faceWidth(6, w) * 3.5, w))).toBeLessThan(0.1);
  });
  it('has unit normals that point up and lean toward the beach on the face', () => {
    const w = at(9), n = waveNormal(w.sb + 8, crestZ(8, w) - faceWidth(8, w) * 0.4, 9, w, { x: 0, y: 0, z: 0 });
    expect(Math.hypot(n.x, n.y, n.z)).toBeCloseTo(1, 6);
    expect(n.y).toBeGreaterThan(0);
    expect(n.z).toBeLessThan(-0.2);
  });
});

describe('zones and sections', () => {
  it('orders whitewater, pocket, shoulder and flat away from the break', () => {
    const w = at(3);
    expect(zoneAt(-20, w)).toBe('whitewater');
    expect(zoneAt(8, w)).toBe('pocket');
    expect(zoneAt(25, w)).toBe('shoulder');
    expect(zoneAt(60, w)).toBe('flat');
    expect(curlAt(-10, w)).toBe(1); expect(curlAt(30, w)).toBe(0);
    expect(collapseAt(-40, w)).toBe(1); expect(collapseAt(10, w)).toBe(0);
  });
  it('opens the barrel only in the barrel section', () => {
    expect(zoneAt(4, at(0.45 * spec.duration))).toBe('barrel');
    expect(zoneAt(4, at(0.15 * spec.duration))).toBe('pocket');
  });
  it('names the sections by progress', () => {
    expect([0.05, 0.2, 0.45, 0.7, 0.9].map(sectionAt)).toEqual(['Takeoff', 'Pocket', 'Barrel', 'Shoulder', 'Closeout']);
  });
  it('peels at c * t until the closeout, then surges', () => {
    expect(breakPoint(spec, 10) - breakPoint(spec, 5)).toBeCloseTo(spec.peel * 5, 6);
    expect(breakPoint(spec, 25) - breakPoint(spec, 24)).toBeGreaterThan(spec.peel * 2);
  });
});
