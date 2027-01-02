import { CLASS_GRADES, SCORING as S, SESSION_GRADES } from '../config/scoring.ts';
import { clamp } from '../core/mathx.ts';
import type { Mode } from './wave.ts';

export type Maneuver = 'carve' | 'cutback' | 'snap' | 'floater' | 'air' | 'cleanExit' | 'lateDrop' | 'barrelExit' | 'closeCall';
export type Grade = 'S' | 'A' | 'B' | 'C';

export interface WaveScore {
  score: number;
  distance: number;
  topSpeed: number;
  barrelTime: number;
  airTime: number;
  cleanExit: boolean;
  variety: number;
  grade: Grade;
}

export const speedBonus = (topSpeed: number): number =>
  Math.round(S.speedBonusMax * clamp((topSpeed - S.speedBonusFloor) / (S.speedBonusCeil - S.speedBonusFloor), 0, 1));

export const halfTurns = (rotationDeg: number): number => Math.floor((Math.abs(rotationDeg) + 30) / 180);
export const flips = (rollDeg: number): number => Math.floor((Math.abs(rollDeg) + 40) / 360);
export const airPoints = (rotationDeg: number, grab: boolean, rollDeg = 0, cleanLip = false): number =>
  Math.round((S.air + S.airPer180 * halfTurns(rotationDeg) + S.airFlip * flips(rollDeg) + (grab ? S.airGrab : 0)) * (cleanLip ? S.cleanLip : 1));

/** A later drop is worth more. face is the height on the wave, where 0 is the crest. */
export const lateDropPoints = (face: number): number =>
  Math.round((S.lateDrop + (S.lateDropMax - S.lateDrop) * clamp((0.36 - face) / 0.4, 0, 1)) / 50) * 50;

export function lineGrade(score: number, variety: number, cleanExit: boolean): Grade {
  const v = score + variety * 600 + (cleanExit ? 1500 : 0);
  return v >= 42000 ? 'S' : v >= 18000 ? 'A' : v >= 5000 ? 'B' : 'C';
}

export const bestTotal = (scores: readonly number[]): number =>
  [...scores].sort((a, b) => b - a).slice(0, S.bestWaves).reduce((a, b) => a + b, 0);

/** bestTotal for the live HUD: no allocation, called every frame. */
export function liveTotal(done: readonly WaveScore[], live: number): number {
  let a = live, b = 0, c = 0;
  for (let i = 0; i < done.length; i++) {
    const s = done[i]!.score;
    if (s > a) { c = b; b = a; a = s; } else if (s > b) { c = b; b = s; } else if (s > c) c = s;
  }
  return a + b + c;
}

export function sessionGrade(total: number, mode: Mode = 'full'): Grade {
  for (const [g, min] of mode === 'class' ? CLASS_GRADES : SESSION_GRADES) if (total >= min) return g as Grade;
  return 'C';
}

export interface NextGrade { grade: Grade; missing: number; progress: number }
/** The grade above this score, how far away it is, and how much of the step is done. Null at the top. */
export function nextGrade(total: number, mode: Mode = 'full'): NextGrade | null {
  const table = mode === 'class' ? CLASS_GRADES : SESSION_GRADES;
  for (let i = table.length - 2; i >= 0; i--) {
    const [g, min] = table[i]!, from = table[i + 1]![1];
    if (total < min) return { grade: g as Grade, missing: Math.ceil(min - total), progress: clamp((total - from) / (min - from), 0, 1) };
  }
  return null;
}

/** Tracks one wave's score, the combo and the flow meter. Flow carries over between waves. */
export class ScoreKeeper {
  score = 0;
  combo = 1;
  comboTimer = 0;
  flow = 0;
  pocketTimer = 0;
  /** The bar has just filled, whatever filled it. The session says so and sets it back. */
  filled = false;
  distance = 0;
  topSpeed = 0;
  barrelTime = 0;
  longestBarrel = 0;
  airTime = 0;
  cleanExit = false;
  /** Points from the barrel being ridden now, still to be brought out. */
  private inBarrel = 0;
  private kinds = new Set<Maneuver | 'barrel'>();
  private lastKind: Maneuver | null = null;

  resetSession(): void { this.flow = 0; this.filled = false; this.pocketTimer = 0; this.longestBarrel = 0; this.resetWave(); }

  resetWave(): void {
    this.score = 0; this.combo = 1; this.comboTimer = 0; this.distance = 0; this.topSpeed = 0;
    this.barrelTime = 0; this.airTime = 0; this.cleanExit = false; this.kinds.clear(); this.lastKind = null; this.inBarrel = 0;
  }

  get multiplier(): number { return this.combo * (this.pocketTimer > 0 ? S.pocketMultiplier : 1); }
  get variety(): number { return this.kinds.size; }

  /** Award a maneuver and extend the combo. Returns the points given. */
  maneuver(kind: Maneuver, base: number): number {
    // Mixing moves builds the chain four times as fast as repeating one.
    const step = kind === this.lastKind ? S.comboRepeat : S.comboStep;
    this.combo = this.comboTimer > 0 ? Math.min(S.comboMax, Math.round((this.combo + step) * 100) / 100) : 1;
    this.lastKind = kind;
    this.comboTimer = S.comboWindow;
    const pts = Math.round(base * this.multiplier);
    this.score += pts;
    this.kinds.add(kind);
    this.addFlow(S.flowPerManeuver + (kind === 'lateDrop' || kind === 'barrelExit' || kind === 'closeCall' ? S.flowPerRisk : 0));
    return pts;
  }

  /** Points that neither build the combo nor count as a maneuver. */
  bonus(base: number): number {
    const pts = Math.round(base * this.multiplier);
    this.score += pts;
    return pts;
  }

  addFlow(n: number): void {
    if (this.pocketTimer > 0) return;
    this.flow = clamp(this.flow + n, 0, S.flowMax);
    if (this.flow >= S.flowMax) { this.pocketTimer = S.pocketDuration; this.flow = 0; this.filled = true; }
  }

  ride(meters: number, speed: number): void {
    const m = Math.max(0, meters);
    this.distance += m;
    this.score += m * S.distancePerMeter;
    if (speed > this.topSpeed) this.topSpeed = speed;
  }

  /** Pays by depth and combo. Flow does not double it, or one full meter would be worth more than a session. depth: 0 at the mouth of the tube, 1 next to the foam. */
  barrel(dt: number, depth: number): void {
    this.barrelTime += dt;
    if (this.barrelTime > this.longestBarrel) this.longestBarrel = this.barrelTime;
    const pts = S.barrelPerSecond * S.barrelMultiplier * (S.barrelShallow + (S.barrelDeep - S.barrelShallow) * depth) * this.combo * dt;
    this.score += pts; this.inBarrel += pts;
    this.comboTimer = S.comboWindow;
    this.kinds.add('barrel');
  }

  /** Points the barrel being ridden has made so far. */
  get barrelPoints(): number { return this.inBarrel; }
  /** Out of the tube. What it paid is safe. */
  keepBarrel(): void { this.inBarrel = 0; }
  /** Fell inside the tube. Returns the points that went with it. */
  loseBarrel(): number {
    const lost = Math.round(this.inBarrel * S.barrelLoss);
    this.score -= lost; this.inBarrel = 0;
    return lost;
  }

  tick(dt: number, stalled: boolean): void {
    if (this.comboTimer > 0) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) { this.comboTimer = 0; this.combo = 1; }
    }
    if (this.pocketTimer > 0) this.pocketTimer = Math.max(0, this.pocketTimer - dt);
    if (stalled) this.flow = Math.max(0, this.flow - S.flowStallDrain * dt);
  }

  wipeout(): void { this.combo = 1; this.comboTimer = 0; this.pocketTimer = 0; this.flow = 0; }

  finish(): WaveScore {
    this.score += speedBonus(this.topSpeed);
    const score = Math.round(this.score);
    return {
      score, distance: Math.round(this.distance), topSpeed: this.topSpeed, barrelTime: this.barrelTime,
      airTime: this.airTime, cleanExit: this.cleanExit, variety: this.variety,
      grade: lineGrade(score, this.variety, this.cleanExit),
    };
  }
}
