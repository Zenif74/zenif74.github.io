import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import { Input } from '../../src/core/input.ts';
import { defaultSave, Save } from '../../src/core/save.ts';
import { emptyInput } from '../../src/game/state.ts';
import { newWaveState, type Mode } from '../../src/game/wave.ts';
import { sessionGrade } from '../../src/game/scoring.ts';
import { Session } from '../../src/game/session.ts';
import { Ace } from '../../tools/ace.ts';
import { median, PromptFollower } from '../../tools/beginner.ts';
import { Skilled } from '../../tools/skilled.ts';
import { CUES, gaugeSize, LET_GO, TOUCH_ADVICE, TOUCH_CUES } from '../../src/ui/hud.ts';
import { PANELS, TOUCH_PANELS } from '../../src/ui/onboarding.ts';
import { CUE_BUTTON, nearestSpot, startsWithTouch } from '../../src/ui/touch.ts';
import { profileRows } from '../../src/render/breakingWave.ts';
import { shoreZ } from '../../src/render/environment.ts';
import { TIER } from '../../src/config/quality.ts';

describe('touch input', () => {
  it('holds one action per finger and drives the same input state as the keys', () => {
    const i = new Input(), s = emptyInput();
    i.hold(1, 'right'); i.hold(2, 'pump'); i.writeTo(s);
    expect([s.right, s.pump, s.left]).toEqual([true, true, false]);
    // A slide from Climb to Drop is one finger changing its mind.
    i.hold(1, 'left'); i.writeTo(s);
    expect([s.right, s.left, s.pump]).toEqual([false, true, true]);
    i.hold(1, null); i.hold(2, null); i.writeTo(s);
    expect(s).toEqual(emptyInput());
  });
  it('counts a tap that starts and ends between two steps, once', () => {
    const i = new Input(), s = emptyInput();
    i.hold(1, 'jump'); i.hold(1, null); i.writeTo(s); expect(s.jump).toBe(true);
    i.writeTo(s); expect(s.jump).toBe(false);
    i.keydown({ code: 'Space' }); i.keyup({ code: 'Space' }); i.writeTo(s); expect(s.jump).toBe(true);
    i.hold(1, 'pump'); i.clear(); i.writeTo(s); expect(s.pump).toBe(false);
  });
  it('goes back to keys only for keys that do something', () => {
    const i = new Input(), mode = vi.fn(); i.onMode = mode;
    i.keydown({ code: 'KeyZ' }); expect(mode).not.toHaveBeenCalled();
    i.keydown({ code: 'KeyW' }); expect(mode).toHaveBeenCalledWith('keys');
  });
  it('gives a near miss to the nearest button and a tap in the open to none', () => {
    const spots = [{ x: 60, y: 100, r: 50 }, { x: 60, y: 220, r: 50 }, null];
    expect(nearestSpot(spots, 70, 110)).toBe(0);
    expect(nearestSpot(spots, 60, 165)).toBe(1);
    expect(nearestSpot(spots, 135, 100)).toBe(0);
    expect(nearestSpot(spots, 400, 100)).toBe(-1);
  });
  it('starts with buttons on a tablet, and with keys on a laptop that also has a touch screen', () => {
    expect(startsWithTouch(true, 5)).toBe(true); expect(startsWithTouch(false, 10)).toBe(false); expect(startsWithTouch(true, 0)).toBe(false);
  });
  it('words every prompt for thumbs, and names no key', () => {
    expect(Object.keys(TOUCH_CUES).sort()).toEqual(Object.keys(CUES).sort());
    expect(Object.keys(CUE_BUTTON).sort()).toEqual(Object.keys(CUES).sort());
    const text = [...Object.values(TOUCH_CUES).map((c) => c[0]), ...TOUCH_PANELS.flat(), LET_GO, ...Object.values(TOUCH_ADVICE)].join(' ');
    expect(text).not.toMatch(/\b(Space|Shift|Enter|Esc|[ADSW])\b/);
    expect(TOUCH_PANELS).toHaveLength(PANELS.length);
  });
  it('keeps the touch setting, and gives old saves the default', () => {
    const store = (v: string) => ({ getItem: () => v, setItem: () => {} });
    expect(new Save(store(JSON.stringify({ version: 1, settings: { muted: false } }))).data.settings.touch).toBe('auto');
    expect(new Save(store(JSON.stringify({ version: 1, settings: { touch: 'off' } }))).data.settings.touch).toBe('off');
    expect(defaultSave().settings.muted).toBe(true);
  });
});

describe('scene geometry', () => {
  it('puts a row of the breaking wave on every joint of its cross-section, on every tier', () => {
    for (const t of Object.values(TIER)) {
      const rows = [...profileRows(t.heroV)];
      expect(rows).toHaveLength(t.heroV + 1);
      for (const v of [0, 0.2, 0.37, 0.54, 0.86, 1]) expect(Math.min(...rows.map((r) => Math.abs(r - v)))).toBeLessThan(1e-6);
      for (let i = 1; i < rows.length; i++) expect(rows[i]!).toBeGreaterThan(rows[i - 1]!);
    }
  });
  it('brings the beach closer through a wave, never past the rider, and back for the next one', () => {
    const w = newWaveState(); let last = -Infinity;
    for (w.t = 0; w.t < 30; w.t += 0.5) { const z = shoreZ(w); expect(z).toBeGreaterThanOrEqual(last); expect(z).toBeLessThan(-50); last = z; }
    w.t = 0; expect(shoreZ(w)).toBeLessThan(-88);
    // The step back between waves stays under a factor of two, so the beach does not seem to jump.
    w.t = 30; const near = shoreZ(w); w.t = 0; expect(shoreZ(w) / near).toBeLessThan(1.8);
  });
});

describe('readouts over bright water', () => {
  it('keeps text at 4.5:1 or better on a plate over pure white foam', () => {
    const css = readFileSync('src/ui/styles.css', 'utf8');
    const [r, g, b, a] = /--plate: rgba\(([^)]+)\)/.exec(css)![1]!.split(',').map(Number) as [number, number, number, number];
    const lum = (c: number[]): number => { const [x, y, z] = c.map((v) => { const s = v / 255; return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; }) as [number, number, number]; return 0.2126 * x + 0.7152 * y + 0.0722 * z; };
    const plate = lum([r, g, b].map((v) => v * a + 255 * (1 - a)));
    // Cream text, the yellow used for points, and the coral of a fall.
    for (const text of [[255, 248, 236], [255, 178, 30], [255, 130, 113]]) expect((lum(text) + 0.05) / (plate + 0.05)).toBeGreaterThan(4.5);
  });
  it('sizes the pump meter with the screen and keeps it clear of the rider', () => {
    for (const h of [390, 768, 810, 1080, 1440]) { const g = gaugeSize(h); expect(g.height).toBeLessThan(h * 0.2); expect(g.gap).toBeGreaterThan(h * 0.12); }
  });
});

describe('grades', () => {
  // The full table is `npm run pacing`. This holds its order in place.
  it('pays quick hands more than slow ones, and gives an S for skill and not for following along', () => {
    const play = (make: (seed: number) => { update(s: Session): void }, mode: Mode): number[] => Array.from({ length: 14 }, (_, i) => {
      const s = new Session(), bot = make(i + 1); s.start(i + 1, mode);
      for (let n = 0; n < 60 * 400 && s.state !== 'RESULTS'; n++) { s.events.length = 0; bot.update(s); s.step(); }
      return s.total;
    }).sort((a, b) => a - b);
    for (const mode of ['full', 'class'] as const) {
      const ace = play(() => new Ace(), mode), quick = play((n) => new Skilled(n, 0.15), mode), slow = play((n) => new Skilled(n, 0.25), mode), told = play(() => new PromptFollower(0.35), mode);
      const S = (v: number[]): number => v.filter((t) => sessionGrade(t, mode) === 'S').length;
      expect(median(ace)).toBeGreaterThan(median(quick)); expect(median(quick)).toBeGreaterThan(median(slow));
      expect(S(ace)).toBeGreaterThanOrEqual(13); expect(S(told)).toBeLessThanOrEqual(2); expect(S(quick)).toBeLessThan(9);
    }
  }, 30000);
});
