import { Rng } from '../src/core/rng.ts';
import { Session } from '../src/game/session.ts';

/**
 * How often a person who wants an air gets one. Not a bot that plays well: it rides hands off for a moment, sometimes pumps,
 * then holds Climb and presses Launch somewhere near the top, early or late, as a tap or a hold.
 * Usage: npx tsx tools/air-check.ts
 */
interface Row { tries: number; flew: number; landed: number; slow: number; other: number; lip: number[]; hang: number[] }
const med = (v: number[]): number => [...v].sort((a, b) => a - b)[Math.floor(v.length / 2)] ?? NaN;

export function airs(pump: boolean, hold: boolean, climb: boolean, runs = 400): Row {
  const out: Row = { tries: 0, flew: 0, landed: 0, slow: 0, other: 0, lip: [], hang: [] };
  for (let seed = 1; seed <= runs; seed++) {
    const r = new Rng(seed * 977), s = new Session(), i = s.input;
    s.start(seed, seed % 2 ? 'class' : 'full');
    // Any of the first three waves, at a moment before the barrel or after it.
    const wave = r.int(0, 2);
    for (let n = 0; n < 9000 && !(s.waveIndex === wave && s.state === 'RIDE'); n++) {
      if (s.waveIndex < wave) s.skipWave();
      i.jump = s.state === 'PADDLE' && s.takeoffOpen; s.step();
    }
    i.jump = false;
    const wait = r.range(0.2, 3) * 60, at = r.range(0.08, 0.5), press = hold ? 60 : r.range(5, 14);
    for (let n = 0; n < wait && s.state === 'RIDE'; n++) s.step();
    if (pump) {
      for (let n = 0; n < 90 && s.state === 'RIDE' && !s.pumpReady; n++) { i.left = true; s.step(); }
      i.left = false; i.pump = true; for (let n = 0; n < 8; n++) s.step(); i.pump = false;
    }
    if (s.state !== 'RIDE' || s.wave.p > 0.7) continue;
    out.tries++; s.events.length = 0;
    let down = 0, lip = NaN;
    for (let n = 0; n < 240 && (s.state === 'RIDE' || s.state === 'AIR'); n++) {
      i.right = climb && s.state === 'RIDE';
      if (down === 0 && (s.surfer.face < at || !climb)) down = 1;
      i.jump = down > 0 && down++ < press;
      if (Number.isNaN(lip) && s.surfer.face < 0.24) { lip = s.surfer.speed; out.lip.push(lip); }
      const before = s.state; s.step();
      if (before === 'RIDE' && (s.state as string) === 'AIR') { out.flew++; out.hang.push((s.surfer.vy * 2) / 8.2); }
      if (s.events.some((e) => e.type === 'AIR')) { out.landed++; break; }
      if (s.events.some((e) => e.type === 'TOO SLOW')) { out.slow++; break; }
      if (s.events.some((e) => e.type === 'WRONG ANGLE' || e.type === 'NOT AT THE LIP')) { out.other++; break; }
    }
  }
  return out;
}

if (process.argv[1]?.endsWith('air-check.ts')) report();

function report(): void {
  const pct = (n: number, of: number): string => `${Math.round((n / of) * 100)}%`;
  console.table(([[true, false, true], [false, false, true], [true, true, true], [false, true, true], [true, true, false], [false, true, false]] as const).map(([pump, hold, climb]) => {
  const a = airs(pump, hold, climb);
  return { pump, press: hold ? 'hold' : 'tap', 'climb held': climb, tries: a.tries, flew: pct(a.flew, a.tries), landed: pct(a.landed, a.tries), 'too slow': pct(a.slow, a.tries), 'other miss': pct(a.other, a.tries), 'speed at lip km/h': Math.round(med(a.lip) * 3.6), 'hang s': +med(a.hang).toFixed(2) };
}));
}
