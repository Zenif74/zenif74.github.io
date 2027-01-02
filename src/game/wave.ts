import { clamp, lerp, smoothstep } from '../core/mathx.ts';
import { Rng } from '../core/rng.ts';

/**
 * Coordinates: x runs along the shore in the direction of the peel, y is up, and z runs out to sea.
 * The frame moves with the wave, so the crest stays near z = 0 and the face falls away toward -z.
 * Everything here is mirrored in src/shaders/wave.glsl. Change both together.
 */

export interface WaveSpec {
  index: number;
  /** Quoted wave height in metres, shown on the HUD. The rideable face is FACE_SCALE times this. */
  height: number;
  /** Peel speed along the shore, m/s. */
  peel: number;
  /** Seconds from takeoff to the end of the closeout. */
  duration: number;
  /** 0..1, how hollow the barrel section gets. 0 means the section never opens. */
  barrel: number;
  /** Progress 0..1 at which the barrel begins to open. */
  open: number;
  /** How long the barrel stays before it begins to close, if not BARREL_HOLD, and where a second one begins to open. */
  hold?: number;
  again?: number;
  last: boolean;
  /** What is unusual about this wave, for the line that announces it. */
  kind?: WaveKind;
}

/** Waves that ask for something else than an air, a barrel and an exit, in that order. */
export type WaveKind = 'early' | 'late' | 'double';
/** Where the barrels of each kind open. Chosen so that a player who reads slowly still gets in, out and off the wave. */
const KINDS: Readonly<Record<WaveKind, Pick<WaveSpec, 'open' | 'hold' | 'again'>>> = {
  early: { open: 0.13 }, late: { open: 0.4 }, double: { open: 0.16, hold: 0.18, again: 0.46 },
};
/** Waves of set 1 all had the same order. Links from then still ask for them. */
export const WAVE_SET = 2;

/** Where the barrel opens on most waves, and on the first, which leaves room for an air before it. */
const OPEN = 0.3, OPEN_FIRST = 0.44;
/** How long the barrel section lasts, as a share of the wave, and when in it the tube begins to close. */
export const BARREL_SPAN = 0.34;
export const BARREL_HOLD = 0.27;
const SHUT_TIME = BARREL_SPAN - BARREL_HOLD;
type Tubes = Pick<WaveSpec, 'open' | 'hold' | 'again'>;
/** Where the barrel that is open, or comes next, begins to open, and where it begins to close. */
export const tubeOpens = (w: Tubes, p: number): number => w.again !== undefined && p > w.open + (w.hold ?? BARREL_HOLD) + SHUT_TIME ? w.again : w.open;
export const tubeCloses = (w: Tubes, p: number): number => tubeOpens(w, p) + (w.hold ?? BARREL_HOLD);
/** The game calls the barrel this much of a wave before it opens. */
const CALL_AHEAD = 0.05;

export const FACE_SCALE = 1.35;
export const WAVE_COUNT = 8;
/** Speed at which the wave form moves over the water, m/s. */
export const WAVE_CELERITY = 7;
export const SECTIONS = { takeoff: 0.1, pocket: 0.35, barrel: 0.55, shoulder: 0.85 } as const;
export type Section = 'Takeoff' | 'Pocket' | 'Barrel' | 'Shoulder' | 'Closeout';

export function sectionAt(p: number): Section {
  if (p < SECTIONS.takeoff) return 'Takeoff';
  if (p < SECTIONS.pocket) return 'Pocket';
  if (p < SECTIONS.barrel) return 'Barrel';
  if (p < SECTIONS.shoulder) return 'Shoulder';
  return 'Closeout';
}

export type Mode = 'full' | 'class';

/** Class Mode: three waves that fit in a minute. Every one opens a barrel, and the first leaves time for an air before it. */
function makeClassWaves(seed: number): WaveSpec[] {
  const rng = new Rng(seed ^ 0xc1a55);
  return ([[1.75, 5.7, 18.5, 0.75], [2.2, 6.2, 17.5, 0.85], [3.2, 7.2, 19.5, 1]] as const).map(([height, peel, duration, barrel], index) => ({
    index, height: height + rng.range(-0.1, 0.15), peel: peel + rng.range(-0.2, 0.3), duration, barrel, open: index === 0 ? OPEN_FIRST : OPEN, last: index === 2,
  }));
}

/**
 * Gives one wave in every two an order of its own, and leaves the other as it was: three plain ones are what a top grade
 * is made of. Sizes and speeds stay, and so do the first wave, which teaches, and the last of the long session.
 */
function vary(waves: WaveSpec[], seed: number): WaveSpec[] {
  const rng = new Rng(seed ^ 0x7a11e5), bag: WaveKind[] = ['early', 'late', 'double'];
  for (let i = 1; i + 1 < waves.length; i += 2) {
    const at = i + rng.int(0, 1);
    // Right after the first wave, whose barrel is late too, only an early one is news, and two barrels are too much.
    const kind = bag.splice(at === 1 ? 0 : rng.int(0, bag.length - 1), 1)[0]!;
    Object.assign(waves[at]!, KINDS[kind], { kind });
  }
  return waves;
}

/** `set` 1 gives the waves from before kinds, for links shared then. */
export function makeWaves(seed: number, mode: Mode = 'full', set = WAVE_SET): WaveSpec[] {
  const waves = mode === 'class' ? makeClassWaves(seed) : makeLongWaves(seed);
  return set === 1 ? waves : vary(waves, seed);
}

function makeLongWaves(seed: number): WaveSpec[] {
  const rng = new Rng(seed ^ 0x5eaf00d);
  const out: WaveSpec[] = [];
  for (let i = 0; i < WAVE_COUNT; i++) {
    const p = i / (WAVE_COUNT - 1);
    const last = i === WAVE_COUNT - 1;
    // Big enough from the first wave for an air and a barrel. A small slow opener left nothing to do for half a minute.
    const height = last ? 3.5 : clamp(1.75 + 1.45 * p + rng.range(-0.1, 0.2), 1.65, 3.3);
    const peel = clamp(5.6 + 2.2 * p + rng.range(-0.2, 0.35), 5.4, 9);
    // Every wave has a barrel: it is what a ride builds up to.
    const barrel = last ? 1 : clamp(0.65 + (height - 1.5) * 0.25, 0, 1);
    out.push({ index: i, height, peel, duration: last ? 25 : i === 0 ? 19.5 : rng.range(16.5, 19), barrel, open: i === 0 ? OPEN_FIRST : OPEN, last });
  }
  return out;
}

/** Live wave state. Every surface function is a pure function of this and (x, z, t). */
export interface WaveState {
  /** Current face height, m. */
  h: number;
  /** Breaking point along the shore, m. */
  sb: number;
  /** Extra distance the lip throws ahead of the breaking point, m. */
  lead: number;
  /** 0..1 hollowness now. */
  hollow: number;
  /** The barrel is about to open or opening, so a tuck now drops back into it. */
  calling: boolean;
  /** z of the crest at the breaking point. Positive while the wave is still approaching. */
  z0: number;
  /** Seconds since takeoff opened (negative while approaching). */
  t: number;
  /** 0..1 progress down the point. */
  p: number;
  /** x where this wave's takeoff happens. Waves run on down the beach, so it grows over a session. */
  x0: number;
  /** How far the wave form has travelled over the water, m. Chop and foam scroll by this. */
  flow: number;
}

export const newWaveState = (): WaveState => ({ h: 1.6, sb: -9, lead: 0, hollow: 0, calling: false, z0: 40, t: -9, p: 0, x0: 0, flow: 0 });

export const TAKEOFF_LEAD = 9;

/** Breaking point: s_b(t) = c * t, plus a surge in the closeout section. Continuous in t. */
export function breakPoint(w: WaveSpec, t: number): number {
  const tc = w.duration * SECTIONS.shoulder;
  const over = Math.max(0, t - tc);
  return w.peel * t - TAKEOFF_LEAD + 5.5 * over * over;
}

export function evalWave(w: WaveSpec, t: number, approachSpeed: number, out: WaveState): WaveState {
  const p = clamp(t / w.duration, 0, 1);
  const grow = smoothstep(-6, 0.5, t);
  const fade = 1 - 0.7 * smoothstep(w.duration, w.duration + 5, t);
  out.t = t;
  out.p = p;
  out.h = w.height * FACE_SCALE * lerp(0.55, 1, grow) * fade;
  out.sb = out.x0 + breakPoint(w, t);
  const open = tubeOpens(w, p), close = tubeCloses(w, p);
  const inBarrel = smoothstep(open, open + 0.1, p) * (1 - smoothstep(close, close + SHUT_TIME, p));
  out.calling = w.barrel > 0 && p > open - CALL_AHEAD && p < close - 0.05;
  out.hollow = clamp(0.25 + 0.75 * w.barrel * inBarrel, 0, 1);
  out.lead = 10 * inBarrel * (w.barrel > 0 ? 1 : 0);
  out.z0 = t < 0 ? -t * approachSpeed : 0;
  return out;
}

/** Gerstner chop. x, z are in the wave frame; each row is [dirX, dirZ, amplitude, wavelength]. */
export const CHOP: ReadonlyArray<readonly [number, number, number, number]> = [
  [0.1, -0.995, 0.16, 46],
  [-0.42, -0.907, 0.075, 21],
  [0.55, -0.835, 0.04, 11.5],
  [-0.8, -0.6, 0.022, 6.3],
  [0.24, -0.97, 0.012, 3.7],
  [0.86, -0.51, 0.008, 2.3],
  [-0.62, -0.785, 0.005, 1.55],
  [0.97, 0.24, 0.0035, 1.05],
];
/** Waves that physics samples. The rest are too small to feel and vary by tier. */
export const PHYSICS_CHOP = 4;
const STEEP = 0.75;

const TAU = Math.PI * 2;
const G = 9.81;
const chopK = CHOP.map((c) => TAU / c[3]);
const chopW = chopK.map((k) => Math.sqrt(G * k));

const disp = { x: 0, y: 0, z: 0 };
function chopAt(x: number, z: number, t: number, flow: number): void {
  let dx = 0, dy = 0, dz = 0;
  const zw = z - flow;
  for (let i = 0; i < PHYSICS_CHOP; i++) {
    const c = CHOP[i]!;
    const ph = chopK[i]! * (c[0] * x + c[1] * zw) - chopW[i]! * t;
    const co = Math.cos(ph);
    dx += c[0] * c[2] * STEEP * co;
    dz += c[1] * c[2] * STEEP * co;
    dy += c[2] * Math.sin(ph);
  }
  disp.x = dx; disp.y = dy; disp.z = dz;
}

/** Height of the Gerstner chop at a world position, inverting the horizontal displacement. */
export function chopHeight(x: number, z: number, t: number, flow: number): number {
  let px = x, pz = z;
  for (let i = 0; i < 3; i++) { chopAt(px, pz, t, flow); px = x - disp.x; pz = z - disp.z; }
  chopAt(px, pz, t, flow);
  return disp.y;
}

/** z of the crest at distance r ahead of the breaking point. The shoulder bends out to sea. */
export const crestZ = (r: number, w: WaveState): number => {
  const q = clamp(r, 0, 90);
  return w.z0 + 0.0022 * q * q;
};
/** 0 = open face, 1 = lip fully thrown. */
export const curlAt = (r: number, w: WaveState): number => 1 - smoothstep(-2.5 + w.lead, 5 + w.lead, r);
/** 0 = standing wave, 1 = whitewater. */
export const collapseAt = (r: number, w: WaveState): number =>
  1 - smoothstep(lerp(-11, -17, w.hollow) + w.lead * 0.5, lerp(-3.5, -8, w.hollow) + w.lead * 0.5, r);
export const steepAt = (r: number): number => 1 - smoothstep(5, 46, r);
export const envelopeAt = (r: number): number =>
  lerp(1, 0.3, smoothstep(12, 95, r)) * (1 - smoothstep(110, 195, r)) * smoothstep(-74, -40, r);
export const faceWidth = (r: number, w: WaveState): number =>
  w.h * lerp(3.4, lerp(1.95, 1.3, w.hollow), steepAt(r));

const HOLLOW_NORM = 1 / (1 - Math.sqrt(1 - 0.992 * 0.992));

/** The breaking swell on its own: one height per (x, z). The thrown lip is extra geometry. */
export function swellHeight(x: number, z: number, w: WaveState): number {
  const r = x - w.sb;
  const s = steepAt(r);
  const H = w.h * envelopeAt(r);
  const d = crestZ(r, w) - z; // positive on the face, negative behind the crest
  const wf = faceWidth(r, w);
  let f: number;
  if (d >= 0) {
    const a = Math.min(d / wf, 1);
    const c = Math.cos(a * Math.PI * 0.5);
    const e = (1 - a) * 0.992;
    f = lerp(c * c, (1 - Math.sqrt(1 - e * e)) * HOLLOW_NORM, s * lerp(0.62, 0.96, w.hollow));
  } else {
    const b = d / (w.h * 2.0);
    f = Math.exp(-b * b);
  }
  const tr = (d - wf * 1.1) / (wf * 0.75);
  const y = H * f - 0.1 * H * s * Math.exp(-tr * tr);
  const k = collapseAt(r, w);
  if (k <= 0) return y;
  const m = (d - w.h * 0.55) / (w.h * 1.0 + 1.3);
  const mound = H * 0.5 * lerp(1, 0.4, 1 - smoothstep(-60, -14, r)) * Math.exp(-m * m);
  return lerp(y, mound, k);
}

/** Water surface height. Pure function of position, time and the wave state. */
export function waveHeight(x: number, z: number, t: number, w: WaveState): number {
  return swellHeight(x, z, w) + chopHeight(x, z, t, w.flow);
}

export interface Vec3Like { x: number; y: number; z: number }

/** Upward unit normal of the water surface. */
export function waveNormal(x: number, z: number, t: number, w: WaveState, out: Vec3Like): Vec3Like {
  const e = 0.08;
  const gx = (waveHeight(x + e, z, t, w) - waveHeight(x - e, z, t, w)) / (2 * e);
  const gz = (waveHeight(x, z + e, t, w) - waveHeight(x, z - e, t, w)) / (2 * e);
  const il = 1 / Math.hypot(gx, 1, gz);
  out.x = -gx * il; out.y = il; out.z = -gz * il;
  return out;
}

/** Normal of the breaking swell without the chop. Five times cheaper than waveNormal, for things drawn just above the water. */
export function swellNormal(x: number, z: number, w: WaveState, out: Vec3Like): Vec3Like {
  const e = 0.08;
  const gx = (swellHeight(x + e, z, w) - swellHeight(x - e, z, w)) / (2 * e);
  const gz = (swellHeight(x, z + e, w) - swellHeight(x, z - e, w)) / (2 * e);
  const il = 1 / Math.hypot(gx, 1, gz);
  out.x = -gx * il; out.y = il; out.z = -gz * il;
  return out;
}

export type Zone = 'whitewater' | 'barrel' | 'pocket' | 'shoulder' | 'flat';

export function zoneAt(r: number, w: WaveState): Zone {
  if (collapseAt(r, w) > 0.5) return 'whitewater';
  if (w.hollow > 0.6 && curlAt(r, w) > 0.72) return 'barrel';
  if (r < 14) return 'pocket';
  if (r < 34) return 'shoulder';
  return 'flat';
}

/** The stretch the position bar calls the pocket: just ahead of the lip, where the wave pushes hardest. */
export const inPocket = (r: number, w: WaveState): boolean => { const q = r - w.lead * 0.8; return q >= 3 && q < 14; };

/** How hard the wave drives the board at distance r ahead of the breaking point, 0..1. */
export const powerAt = (r: number): number => 1 - 0.8 * smoothstep(9, 34, r);
