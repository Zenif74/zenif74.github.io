import { beforeAll, describe, expect, it } from 'vitest';
import { sessionLine } from '../../src/ui/menu.ts';
import { Autopilot } from '../../src/game/autopilot.ts';
import { canLaunch, landingErrors, launch, newRideMemory, PHYS } from '../../src/game/physics.ts';
import { playBeginner } from '../../tools/beginner.ts';
import { sessionGrade } from '../../src/game/scoring.ts';
import { SCORING } from '../../src/config/scoring.ts';
import { flowWord } from '../../src/ui/hud.ts';
import { adviceFor } from '../../src/game/advice.ts';
import { COACH_DEPTH, Session, SESSION_SECONDS } from '../../src/game/session.ts';
import type { GameState } from '../../src/game/state.ts';
import { newSurfer } from '../../src/game/surfer.ts';
import { crestZ, faceWidth, newWaveState } from '../../src/game/wave.ts';
import { playPrompts, PromptFollower } from '../../tools/beginner.ts';
import { Ace } from '../../tools/ace.ts';
import { airs } from '../../tools/air-check.ts';

function play(seed: number) {
  const s = new Session(), a = new Autopilot(), seen = new Set<GameState>(), calls = new Set<string>();
  s.start(seed);
  for (let i = 0; i < 60 * 400 && s.state !== 'RESULTS'; i++) {
    a.update(s, s.input); s.step(); seen.add(s.state);
    for (const e of s.events) calls.add(e.type);
    s.events.length = 0;
    if (!Number.isFinite(s.surfer.x + s.surfer.y + s.surfer.z + s.surfer.speed + s.total)) throw new Error('non-finite state');
  }
  return { s, seen, calls };
}
const until = (s: Session, st: GameState, sec = 30): void => { for (let i = 0; i < sec * 60 && s.state !== st; i++) s.step(); };

describe('autopilot sessions', () => {
  let runs: ReturnType<typeof play>[];
  beforeAll(() => { runs = [1, 2, 3, 4, 5, 6, 7, 8].map(play); });
  it('scores more than 5,000 on every seed', () => { for (const r of runs) expect(r.s.total).toBeGreaterThan(5000); });
  it('finishes inside the session limit', () => {
    for (const r of runs) { expect(r.s.state).toBe('RESULTS'); expect(r.s.time).toBeLessThan(SESSION_SECONDS + 30); expect(r.s.results.length).toBeLessThanOrEqual(8); }
  });
  it('reaches every riding state through normal input', () => {
    const all = new Set(runs.flatMap((r) => [...r.seen]));
    for (const st of ['PADDLE', 'TAKEOFF', 'RIDE', 'AIR', 'BARREL', 'RESULTS'] as const) expect(all.has(st)).toBe(true);
  });
  it('lands the main maneuvers', () => {
    const all = new Set(runs.flatMap((r) => [...r.calls]));
    for (const c of ['PUMP', 'CARVE', 'SNAP', 'AIR', 'BARREL', 'CLEAN EXIT']) expect(all.has(c)).toBe(true);
  });
  it('is deterministic', () => {
    const again = play(1);
    expect(again.s.results).toEqual(runs[0]!.s.results);
  });
  it('rides the same whether or not time was spent on the title or an earlier run', () => {
    const s = new Session(), bot = new Autopilot();
    s.toTitle();
    for (let i = 0; i < 137; i++) s.step();
    for (const steps of [1500, Infinity]) {
      s.start(1);
      for (let i = 0; i < steps && s.state !== 'RESULTS'; i++) { bot.update(s, s.input); s.step(); }
    }
    expect(s.results).toEqual(runs[0]!.s.results);
  });
});

describe('session rules', () => {
  const second = (seed = 1): Session => { const s = new Session(); s.start(seed); s.input.reset = true; until(s, 'PADDLE', 3); s.input.reset = false; return s; };
  it('starts on the first wave, standing within a second and with points on the board', () => {
    const s = new Session(); s.start(1);
    expect(s.state).toBe('TAKEOFF'); expect(s.total).toBeGreaterThan(0);
    until(s, 'RIDE'); expect(s.time).toBeLessThan(1);
  });
  it('needs Space to catch a later wave, and lets it pass otherwise', () => {
    const s = second(); expect(s.waveIndex).toBe(1);
    for (let i = 0; i < 60 * 12 && s.waveIndex === 1; i++) s.step();
    expect(s.waveIndex).toBe(2);
    expect(s.results[1]!.score).toBe(0);
  });
  it('opens the takeoff within two seconds of a paddle-out', () => {
    const s = second(3), t = s.time; for (let i = 0; i < 300 && !s.takeoffOpen; i++) s.step();
    expect(s.time - t).toBeLessThan(2);
  });
  it('wipes out a rider who never moves, then offers the next wave', () => {
    const s = new Session(); s.start(1);
    s.input.jump = true; until(s, 'RIDE'); s.input.jump = false; s.input.stall = true;
    until(s, 'WIPEOUT'); expect(s.state).toBe('WIPEOUT');
    expect(s.events.at(-1)).toMatchObject({ type: 'WIPEOUT', cause: 'caught' });
    expect(s.score.combo).toBe(1);
    until(s, 'PADDLE', 3); expect(s.state).toBe('PADDLE');
  });
  it('freezes while paused and resumes where it was', () => {
    const s = new Session(); s.start(1); for (let i = 0; i < 60; i++) s.step();
    const t = s.time; s.pause(); for (let i = 0; i < 60; i++) s.step();
    expect(s.time).toBe(t); s.resume(); expect(s.state).toBe('RIDE');
  });
  it('returns to the paddle-out after holding reset for a second', () => {
    const s = new Session(); s.start(1); s.input.jump = true; until(s, 'RIDE');
    s.input.reset = true; for (let i = 0; i < 50; i++) s.step(); expect(s.state).toBe('RIDE');
    for (let i = 0; i < 14; i++) s.step(); expect(s.state).toBe('PADDLE');
  });
  it('rewards a pump at the bottom and punishes one at the top', () => {
    const run = (face: 'low' | 'high') => {
      const s = new Session(); s.start(1); s.input.jump = true; until(s, 'RIDE'); s.input.jump = false;
      s.input[face === 'low' ? 'left' : 'right'] = true;
      for (let i = 0; i < 200 && (face === 'low' ? s.surfer.face < 0.72 : s.surfer.face > 0.25); i++) s.step();
      const v = s.surfer.speed; s.input.pump = true; s.step(); return s.surfer.speed - v;
    };
    expect(run('low')).toBeGreaterThan(0.5);
    expect(run('high')).toBeLessThan(-0.3);
  });
});

describe('what the player is told', () => {
  const press = (face: number, heading: number): string => {
    const s = new Session(); s.start(1); until(s, 'RIDE'); s.events.length = 0;
    const w = s.wave; s.surfer.z = crestZ(s.surfer.r, w) - face * faceWidth(s.surfer.r, w); s.surfer.heading = heading; s.surfer.speed = 3;
    s.input.pump = true; for (let i = 0; i < 20 && s.events.length === 0; i++) s.step();
    return s.events[0]?.type ?? '';
  };
  it('answers every pump press: good, early, late or too high', () => {
    expect(press(0.8, -0.2)).toBe('PUMP');
    expect(press(0.42, -0.1)).toBe('EARLY');
    expect(press(0.55, 0.6)).toBe('LATE');
    expect(press(0.15, 0)).toBe('TOO HIGH');
  });
  it('always shows a new player what to press on the first wave, until the basics are done', () => {
    const s = new Session(); s.start(1); until(s, 'RIDE');
    const seen = new Set<string | null>();
    for (let i = 0; i < 60 * 25 && s.state === 'RIDE'; i++) { seen.add(s.cue); s.step(); }
    expect(seen.has(null)).toBe(false); expect(seen).toContain('drop'); expect(seen).toContain('exit');
  });
  it('warns before the foam arrives', () => {
    const s = new Session(); s.start(1); until(s, 'RIDE'); s.input.stall = true;
    let first = -1; for (let i = 0; i < 60 * 25 && s.state === 'RIDE'; i++) { s.step(); if (first < 0 && s.threat > 0.45) first = s.time; }
    expect(s.state).toBe('WIPEOUT'); expect(s.time - first).toBeGreaterThan(1);
  });
});

describe('Class Mode', () => {
  it('is three waves in about a minute of wall time, with barrels in the last two', () => {
    for (let seed = 1; seed <= 12; seed++) {
      const s = new Session(), bot = new Autopilot(); let wall = 0;
      s.start(seed, 'class');
      expect(s.waves).toHaveLength(3); expect(s.waves[1]!.barrel).toBeGreaterThan(0); expect(s.waves[2]!.barrel).toBeGreaterThan(0);
      while (s.state !== 'RESULTS' && wall < 90) { bot.update(s, s.input); s.step(); wall += 1 / 60 / s.timeScale; }
      expect(s.results).toHaveLength(3); expect(wall).toBeLessThan(62);
    }
  });
});

describe('the exit prompt', () => {
  it('works for someone who only does what it says', () => {
    let asked = 0, clean = 0;
    for (let seed = 1; seed <= 12; seed++) {
      const s = new Session(); s.start(seed);
      let wave = 0;
      for (let i = 0; i < 60 * 200 && s.waveIndex < 3; i++) {
        s.input.jump = s.state === 'PADDLE' && s.takeoffOpen;
        const cue = s.cue === 'exit';
        s.input.right = cue;
        if (cue && s.waveIndex + 1 !== wave) { wave = s.waveIndex + 1; asked++; }
        s.events.length = 0; s.step();
        if (s.events.some((e) => e.type === 'CLEAN EXIT')) clean++;
      }
    }
    expect(asked).toBeGreaterThan(20);
    expect(clean / asked).toBeGreaterThan(0.9);
  });
});

describe('the prompts', () => {
  it('alone are enough for a barrel on nearly every hollow wave, and never a C', () => {
    for (const mode of ['full', 'class'] as const) for (const lag of [0.35, 0.6]) {
      const r = playPrompts((s, seed) => { s.start(seed, mode); }, lag, 12) as { barrels: number; hollowWaves: number; grades: Record<string, number>; wipeouts: number; waves: number };
      expect(r.barrels / r.hollowWaves).toBeGreaterThan(0.85);
      expect(r.grades['C'] ?? 0).toBe(0);
      expect(r.wipeouts / r.waves).toBeLessThan(0.25);
    }
  });
});

describe('airs', () => {
  // Each session reacts at its own speed inside the window, so this is about the prompt and not one lucky delay.
  for (const mode of ['full', 'class'] as const) for (const lag of [0.35, 0.6]) {
    it(`are taught by the prompts alone: ${mode}, about ${lag} s to react`, () => {
      const r = playPrompts((s, seed) => { s.start(seed, mode); }, lag, 12, 0.08);
      expect(r.launchPrompts).toBeGreaterThanOrEqual(r.waves * 0.75);
      expect(r.promptedAirs / r.launchPrompts).toBeGreaterThanOrEqual(0.6);
      // A prompt nobody sees would pass the line above, so most waves must have an air too.
      expect(r.airWaves / r.waves).toBeGreaterThan(0.5);
    });
  }
  it('say what went wrong when Space does not launch', () => {
    const reason = (face: number, speed: number, heading: number, down = false): string | undefined => {
      const s = new Session(); s.start(1);
      while (s.state !== 'RIDE') s.step();
      const p = s.surfer, k = s.input;
      Object.assign(p, { z: crestZ(p.r, s.wave) - face * faceWidth(p.r, s.wave), speed, heading });
      k.left = down; k.jump = true; s.step(); k.jump = false;
      s.events.length = 0;
      for (let n = 0; n < 60; n++) s.step();
      return s.events.map((e) => e.type).find((t) => t === 'TOO SLOW' || t === 'NOT AT THE LIP' || t === 'WRONG ANGLE' || t === 'AIR') ?? s.state;
    };
    expect(reason(0.9, 7, 0)).toBe('NOT AT THE LIP');
    // Steering down while asking for a launch.
    expect(reason(0.15, 8, 0, true)).toBe('WRONG ANGLE');
    // A slow board, or one that points along the wave, is lifted into the air all the same.
    expect(reason(0.12, 4, 0.8)).toBe('AIR'); expect(reason(0.15, 8, 0)).toBe('AIR');
  });
  // A player on an iPad: "I don't have enough speed for it". Before round 9 these were 20, 0, 22 and 0 in a hundred.
  it('come to anybody who climbs and presses Launch, without a pump, as a tap or a hold', () => {
    for (const pump of [true, false]) for (const hold of [true, false]) for (const climb of hold ? [true, false] : [true]) {
      const a = airs(pump, hold, climb, 60);
      expect(a.tries).toBeGreaterThan(50); expect(a.landed / a.tries, `pump ${pump}, hold ${hold}, climb ${climb}`).toBeGreaterThan(0.95);
    }
  });
  it('go higher with more speed', () => {
    const up = (speed: number): number => { const s = newSurfer(); Object.assign(s, { speed, heading: 0.9 }); launch(s); return s.vy; };
    expect(up(9)).toBeGreaterThan(up(6) * 1.2);
  });
});

describe('close calls', () => {
  it('pays a rider who lets the foam catch up and then gets away, once', () => {
    const s = new Session(); s.start(1); until(s, 'RIDE'); s.input.stall = true;
    for (let i = 0; i < 1200 && s.threat < 0.75; i++) s.step();
    s.input.stall = false; s.surfer.speed = 12; s.events.length = 0;
    for (let i = 0; i < 180; i++) s.step();
    expect(s.events.filter((e) => e.type === 'CLOSE CALL')).toHaveLength(1);
  });
});

describe('risk and reward', () => {
  const total = (bot: { update(s: Session): void }, seed: number, mode: 'full' | 'class'): string => {
    const s = new Session(); s.start(seed, mode); while (s.state !== 'RESULTS') { bot.update(s); s.step(); } return sessionGrade(s.total, mode);
  };
  it('keeps the top grade for risk: rarely for the prompts alone, nearly always for late drops, clean lips and deep barrels', () => {
    for (const mode of ['full', 'class'] as const) {
      let follower = 0, ace = 0;
      for (let seed = 1; seed <= 16; seed++) {
        if (total(new PromptFollower(0.35), seed, mode) === 'S') follower++;
        if (total(new Ace(), seed, mode) === 'S') ace++;
      }
      expect(follower).toBeLessThanOrEqual(3); expect(ace).toBeGreaterThanOrEqual(14);
    }
  });
  it('gives an air and a barrel in the first fifteen seconds to a player who follows the prompts', () => {
    for (const mode of ['full', 'class'] as const) {
      const first = { AIR: [] as number[], BARREL: [] as number[] };
      for (let seed = 1; seed <= 15; seed++) {
        const s = new Session(), bot = new PromptFollower(0.35), seen = new Set<string>(); s.start(seed, mode);
        while (s.time < 60 && seen.size < 2) { s.events.length = 0; bot.update(s); s.step(); for (const e of s.events) if ((e.type === 'AIR' || e.type === 'BARREL') && !seen.has(e.type)) { seen.add(e.type); first[e.type].push(s.time); } }
      }
      for (const t of Object.values(first)) expect(t.sort((a, b) => a - b)[12]).toBeLessThan(15);
    }
  });
  it('pays a press at the lip more than one held on the way up', () => {
    const air = (held: number): { clean: boolean; points: number } => {
      const s = new Session(); s.start(1); until(s, 'RIDE');
      const p = s.surfer; Object.assign(p, { z: crestZ(p.r, s.wave) - 0.2 * faceWidth(p.r, s.wave), speed: 9, heading: 0.8 });
      // Too early is a press the board carries up; at the lip is one it uses at once.
      if (held > 0) { p.z = crestZ(p.r, s.wave) - 0.45 * faceWidth(p.r, s.wave); }
      s.events.length = 0; s.input.jump = true; const seen: string[] = []; let points = 0;
      for (let n = 0; n < 300 && points === 0; n++) { s.step(); for (const e of s.events) { seen.push(e.type); if (e.type === 'AIR') points = e.points; } s.events.length = 0; }
      return { clean: seen.includes('CLEAN LIP'), points };
    };
    const good = air(0), early = air(1);
    expect(good.clean).toBe(true); expect(early.clean).toBe(false); expect(early.points).toBeGreaterThan(0);
    expect(good.points).toBeGreaterThan(early.points * 1.5);
  });
});

describe('grades', () => {
  it('gives a clumsy first run at least a B most of the time, and the autopilot at least an A', () => {
    for (const mode of ['full', 'class'] as const) {
      const g = Array.from({ length: 20 }, (_, i) => playBeginner(i + 1, (s) => s.start(i + 1, mode), 0.6).grade);
      expect(g.filter((x) => x !== 'C').length).toBeGreaterThanOrEqual(15); expect(g.filter((x) => x === 'S').length).toBeLessThan(5);
      const s = new Session(), bot = new Autopilot(); s.start(2, mode); while (s.state !== 'RESULTS') { bot.update(s, s.input); s.step(); }
      expect(['A', 'S']).toContain(sessionGrade(s.total, mode));
    }
  });
});

describe('wipeout causes', () => {
  it('gives a reason for every wipeout, and clumsy riding meets most of them', () => {
    const seen = new Set<string | undefined>();
    for (let seed = 1; seed <= 25; seed++) playBeginner(seed, (s) => s.start(seed), 0.35, (e) => { if (e.type === 'WIPEOUT') seen.add(e.cause); });
    expect(seen.has(undefined)).toBe(false);
    for (const c of ['caught', 'closeout', 'lip', 'landing', 'wall']) expect(seen).toContain(c);
  });
});

describe('forgiveness for a new player', () => {
  const riding = (): Session => { const s = new Session(); s.start(3); s.waveIndex = 1; s.input.jump = true; until(s, 'RIDE'); s.input.jump = false; return s; };
  it('holding either turn key drives along the wave instead of spinning back into the break', () => {
    for (const key of ['left', 'right'] as const) {
      const s = riding(); s.input[key] = true;
      for (let i = 0; i < 180; i++) { s.step(); expect(Math.abs(s.surfer.heading)).toBeLessThan(1.7); }
      expect(s.state).toBe('RIDE'); expect(s.ending).toBe(-1);
    }
  });
  it('levels a board that is still turning when it comes down', () => {
    let landed = 0;
    for (let seed = 1; seed <= 6; seed++) {
      const s = riding(); s.surfer.speed = 9; s.surfer.face = 0.1; s.surfer.heading = 0.8; s.surfer.z = -0.2; s.input.jump = true;
      for (let i = 0; i < 40 && s.state !== 'AIR'; i++) { s.input.right = true; s.step(); if (i % 4 === 0) s.input.jump = !s.input.jump; }
      if (s.state !== 'AIR') continue;
      s.input.right = false; s.input.left = true;
      for (let i = 0; i < 240 && s.state === 'AIR'; i++) s.step();
      expect(s.state).toBe('RIDE'); landed++;
    }
    expect(landed).toBeGreaterThan(0);
  });
  it('lets a clumsy rider stay on most waves for longer than eight seconds', () => {
    const runs = Array.from({ length: 12 }, (_, i) => playBeginner(i + 1, (s) => s.start(i + 1)));
    const rides = runs.flatMap((r) => r.rides).sort((a, b) => a - b);
    expect(rides[Math.floor(rides.length / 2)]).toBeGreaterThan(8);
  });
});

describe('air rules', () => {
  it('needs speed, height on the face and an upward heading', () => {
    const s = newSurfer(), m = newRideMemory(), w = newWaveState();
    Object.assign(s, { speed: 8, face: 0.1, heading: 0.9, r: 9 }); m.jumpBuffer = 0;
    expect(canLaunch(s, m, w)).toBe(true);
    expect(canLaunch({ ...s, speed: 5 }, m, w)).toBe(true);
    expect(canLaunch({ ...s, speed: PHYS.airMinSpeed - 0.1 }, m, w)).toBe(false);
    expect(canLaunch({ ...s, face: 0.6 }, m, w)).toBe(false);
    expect(canLaunch({ ...s, heading: 0 }, m, w)).toBe(false);
  });
  it('measures landing error to the nearest half turn of yaw and full turn of roll', () => {
    expect(landingErrors(Math.PI, 0).yaw).toBeCloseTo(0);
    expect(landingErrors(0.3, Math.PI * 2 + 0.2).roll).toBeCloseTo(0.2);
    expect(landingErrors(0.5, 0).yaw).toBeGreaterThan(PHYS.landYaw);
  });
});

describe('maneuvers the autopilot does not use', () => {
  const ride = (): Session => { const s = new Session(); s.start(4); s.waveIndex = 5; s.input.jump = true; until(s, 'RIDE'); s.input.jump = false; s.events.length = 0; return s; };
  it('scores a cutback for turning back toward the break and recovering', () => {
    const s = ride();
    s.input.right = true; for (let i = 0; i < 120 && s.surfer.face > 0.45; i++) s.step(); s.input.right = false;
    s.input.left = true; for (let i = 0; i < 120 && s.surfer.heading > -1.95; i++) s.step(); s.input.left = false;
    s.input.right = true; for (let i = 0; i < 120 && s.surfer.heading < -0.6; i++) s.step();
    expect(s.events.map((e) => e.type)).toContain('CUTBACK');
  });
  it('scores a floater for riding along a breaking lip and dropping back in', () => {
    const s = ride(), hold = (deg: number, frames: number, stop = () => false): void => {
      for (let i = 0; i < frames && !stop(); i++) { s.input.right = s.surfer.heading < deg - 0.1; s.input.left = s.surfer.heading > deg + 0.1; s.step(); }
    };
    s.input.stall = true; hold(0, 400, () => s.surfer.r < 6); s.input.stall = false;
    hold(-0.4, 120, () => s.surfer.face > 0.85); s.input.pump = true; s.step(); s.input.pump = false;
    hold(0.85, 150, () => s.surfer.face < 0.06);
    hold(0.3, 36); hold(-0.8, 60);
    expect(s.events.map((e) => e.type)).toContain('FLOATER');
  });
});

describe('the coach and the deep barrel', () => {
  // Reads the prompt late and does only that. Shows what the words alone do to a barrel.
  const obey = (seed: number, lag: number): { s: Session; asked: number[]; depth: number[]; falls: string[] } => {
    const s = new Session(), bot = new PromptFollower(lag), asked: number[] = [], depth: number[] = [], falls: string[] = []; s.start(seed, 'class');
    while (s.state !== 'RESULTS') {
      if (s.cue === 'deeper') asked.push(s.waveIndex);
      if (s.state === 'BARREL') depth[s.waveIndex] = Math.max(depth[s.waveIndex] ?? 0, s.depth);
      bot.update(s); s.events.length = 0; s.step();
      for (const e of s.events) if (e.cause) falls.push(e.cause);
    }
    return { s, asked, depth, falls };
  };
  it('asks for depth only after a barrel was ridden out, and whoever obeys gets deeper and still gets out', () => {
    for (const lag of [0.2, 0.35, 0.6, 0.8]) for (let seed = 1; seed <= 12; seed++) {
      const r = obey(seed, lag);
      expect(r.asked).not.toContain(0); expect(r.asked).toContain(1);
      expect(r.depth[1]!).toBeGreaterThan(COACH_DEPTH);
      for (const c of ['shut', 'wall', 'stoodUp']) expect(r.falls).not.toContain(c);
    }
  }, 30_000);
  it('tells a player who still holds Slow to let go before the tube closes', () => {
    const s = new Session(), bot = new PromptFollower(0.35), said: (string | null)[] = []; s.start(3, 'class');
    while (s.waveIndex === 0) { bot.update(s); if (s.state === 'BARREL') { s.input.stall = true; said.push(s.cue); } s.step(); }
    expect(said).toContain('ease'); expect(said).not.toContain('deeper');
  });
  it('gives the one piece of advice that fits the run', () => {
    const s = new Session(); s.start(4, 'class');
    while (s.state !== 'RESULTS') s.step();
    expect(adviceFor(s)).toBe('missed');
    const good = obey(4, 0.35).s; expect(good.falls).toBe(0); expect(['shallow', 'spin']).toContain(adviceFor(good));
    good.causes.stoodUp = 2; expect(adviceFor(good)).toBe('stoodUp');
    good.start(5, 'class'); expect(good.causes).toEqual({}); expect([good.missed, good.deepest]).toEqual([0, 0]);
  });
});

describe('waves that go in another order', () => {
  const orders = (lag: number): { kinds: Record<string, Record<string, number>>; falls: number; waves: number } => {
    const kinds: Record<string, Record<string, number>> = {}; let falls = 0, waves = 0;
    for (let seed = 1; seed <= 20; seed++) {
      const s = new Session(), bot = new PromptFollower(lag); let order = ''; s.start(seed);
      while (s.state !== 'RESULTS') {
        const at = s.waveIndex, kind = s.spec.kind ?? 'plain';
        bot.update(s); s.events.length = 0; s.step();
        for (const e of s.events) { if (e.type === 'AIR') order += 'A'; if (e.type === 'BARREL') order += 'B'; if (e.cause) falls++; }
        if (s.waveIndex !== at || (s.state as GameState) === 'RESULTS') { if (at > 0 && at < 7) { const k = (kinds[kind] ??= {}); k[order] = (k[order] ?? 0) + 1; } waves++; order = ''; }
      }
    }
    return { kinds, falls, waves };
  };
  it('make the prompts ask for different things, and whoever obeys late still rides them', () => {
    for (const lag of [0.35, 0.6, 0.8]) {
      const { kinds, falls, waves } = orders(lag), share = (kind: string, ok: (o: string) => boolean): number => {
        const all = Object.entries(kinds[kind]!); return all.filter(([o]) => ok(o)).reduce((n, [, c]) => n + c, 0) / all.reduce((n, [, c]) => n + c, 0);
      };
      expect(share('plain', (o) => o.startsWith('AB')), `plain at ${lag}`).toBeGreaterThan(0.9);
      expect(share('early', (o) => /^A?BA/.test(o)), `early at ${lag}`).toBeGreaterThan(0.9);
      expect(share('late', (o) => /^A+B/.test(o)), `late at ${lag}`).toBeGreaterThan(0.9);
      expect(share('double', (o) => o.split('B').length === 3), `double at ${lag}`).toBeGreaterThan(0.9);
      expect(falls / waves, `falls at ${lag}`).toBeLessThan(0.05);
    }
  }, 30_000);
});

describe('Flow, said as it happens', () => {
  const riding = (): Session => { const s = new Session(); s.start(3); until(s, 'RIDE'); s.events.length = 0; return s; };
  const foam = (s: Session) => { s.input.stall = true; until(s, 'WIPEOUT'); return s.events.find((e) => e.type === 'WIPEOUT')!; };
  it('names a full bar, and the multiplier it gives', () => {
    const s = riding(), x = s.score.multiplier; s.score.addFlow(SCORING.flowMax); s.step();
    expect(s.events.map((e) => e.type)).toContain('FLOW FULL'); expect(s.score.multiplier).toBe(x * SCORING.pocketMultiplier);
    // Until round 11 the call was wired to a gain of nothing, and never came.
    for (const mode of ['class', 'full'] as const) {
      const run = new Session(), bot = new Autopilot(); let full = 0, said = 0, was = 0; run.start(4, mode);
      while (run.state !== 'RESULTS') {
        bot.update(run, run.input); run.events.length = 0; run.step();
        if (run.score.pocketTimer > was) full++;
        was = run.score.pocketTimer; said += run.events.filter((e) => e.type === 'FLOW FULL').length;
      }
      expect(full).toBeGreaterThan(0); expect(said).toBe(full);
    }
    expect(flowWord(s.score.pocketTimer > 0, false, 0)).toBe('Moves ×2');
  });
  it('says a fall emptied it only when there was something in it', () => {
    const empty = foam(riding()); expect(empty.flowLost).toBeUndefined();
    const s = riding(); s.score.flow = 60; const e = foam(s);
    expect(e.flowLost).toBe(true); expect(s.score.flow).toBe(0);
  });
  it('keeps the bar from one wave to the next', () => {
    const s = riding(); s.score.flow = 60; s.skipWave(); expect(s.waveIndex).toBe(1); expect(s.score.flow).toBe(60);
  });
  it('has a word for each thing that happens, and the bar its name back afterwards', () => {
    expect([flowWord(false, false, 0), flowWord(false, false, 20), flowWord(false, true, 0), flowWord(true, true, 6)]).toEqual(['Flow', 'Flow +20', 'Flow lost', 'Moves ×2']);
  });
});

describe('session line for a playtest', () => {
  const ride = (seed: number, hands: boolean): Session => {
    const s = new Session(), bot = new Autopilot(); s.start(seed, 'class');
    while (s.state !== 'RESULTS') { if (hands) bot.update(s, s.input); s.step(); }
    return s;
  };
  it('is one line with everything the sheet asks for, and nothing about who or where', () => {
    const s = ride(4, true), line = sessionLine(s);
    expect(line).toMatch(/^BOMBORA session: Class, waves \d+, grade [SABC], falls 0, first air \d+ s, first barrel \d+ s, time \d+ s$/);
    expect(line).toContain(`waves ${s.results.length},`); expect(line.length).toBeLessThan(120);
  });
  it('says none for what never happened, and counts the falls', () => {
    const s = ride(4, false);
    expect(s.falls).toBeGreaterThan(0); expect(sessionLine(s)).toContain(`falls ${s.falls}, first air none, first barrel none`);
  });
  it('starts from nothing every session', () => {
    const s = ride(4, true); expect(s.firstAir).toBeGreaterThan(0);
    s.start(5, 'class'); expect([s.falls, s.firstAir, s.firstBarrel]).toEqual([0, -1, -1]);
  });
});
