import type { RGB } from '../../config/places.ts';
import { BALCONY, BULBS, FLOAT, FLOW, FOAM, GLOW, GROUND, LAGOON, MANGO, PARTY, PINK, PLAIN, RED, WHEEL, WHO, WINDOWS, ART, NEON, STILL, hex, mul, sand, type Builder, type P3 } from './builder.ts';

const WOOD = hex('#a8794e'), DARK_WOOD = hex('#6d4a30');

export function palm(b: Builder, x: number, z: number, ground: number, h: number, lights = false): void {
  const { rng } = b, lean = rng.range(-2.4, 2.4), trunk: RGB = [0.30, 0.20, 0.13];
  b.phase = rng.range(0, 6.28);
  const at = (k: number): number => x + lean * k * k, crown = x + lean;
  for (let i = 0; i < 2; i++) {
    const a = i / 2, c = (i + 1) / 2, ra = 0.36 - 0.12 * a, rc = 0.36 - 0.12 * c;
    b.quad([[at(a) - ra, ground + h * a, z], [at(a) + ra, ground + h * a, z], [at(c) + rc, ground + h * c, z], [at(c) - rc, ground + h * c, z]], trunk, [-0.5, 0, 1], [a * a, a * a, c * c, c * c]);
  }
  if (lights) for (let i = 1; i < 6; i++) { const k = i / 6.5; b.quad([[at(k) - 0.5, ground + h * k, z + 0.1], [at(k) + 0.5, ground + h * k + 0.4, z + 0.1], [at(k) + 0.5, ground + h * k + 0.8, z + 0.1], [at(k) - 0.5, ground + h * k + 0.4, z + 0.1]], i % 2 ? PINK : LAGOON, [0, 0, 1], undefined, undefined, GLOW); }
  const n = 9, top = ground + h, spin = rng.range(0, 6);
  for (let i = 0; i < n; i++) {
    const a = spin + (i / n) * Math.PI * 2, cx = Math.cos(a), cz = Math.sin(a), l = rng.range(4.4, 6), wd = 0.8, up = rng.range(0.5, 1.5);
    const green: RGB = i % 3 === 0 ? [0.20, 0.44, 0.09] : [0.07, 0.29, 0.09];
    const m: P3 = [crown + cx * l * 0.55, top + up, z + cz * l * 0.55], tip: P3 = [crown + cx * l, top - rng.range(0.9, 2.2), z + cz * l], sx = -cz * wd, sz = cx * wd;
    // Up from the crown, then drooping: two pieces, each a leaf that is widest in the middle.
    b.quad([[crown, top, z], [m[0] + sx, m[1] - 0.35, m[2] + sz], m, [m[0] - sx, m[1] - 0.35, m[2] - sz]], green, [cx, 1.4, cz], [1, 1.25, 1.25, 1.25]);
    b.quad([m, [m[0] + sx, m[1] - 0.35, m[2] + sz], tip, [m[0] - sx, m[1] - 0.35, m[2] - sz]], green, [cx, 0.8, cz], [1.25, 1.25, 1.7, 1.25]);
  }
  b.phase = 0;
}

/** Palms grow in groups of three: a tall one and two shorter ones leaning out. A group reads as palms from much further off than one does. */
export function grove(b: Builder, z: number, onSand: boolean, lights = false): void {
  const { rng } = b, tall = rng.range(15, 20);
  for (const [i, k] of [1, 0.78, 0.6].entries()) {
    const x = i === 0 ? 0 : (i === 1 ? -1 : 1) * rng.range(3, 5.5), at = z + rng.range(-2.5, 2.5);
    palm(b, x, at, onSand ? sand(at) : GROUND, tall * k, lights);
    if (onSand) b.shadow(x, at, 1.6, 4);
  }
}

const DECO: readonly RGB[] = ['#ff8f86', '#ffc36b', '#6fdccb', '#ffe3b0', '#ff9fc4', '#8fd0f5', '#fff3dc', '#c9a2f0'].map(hex);
const TOWER: readonly RGB[] = ['#fdf8f0', '#fde8d4', '#dcf5f5', '#ffdcd4'].map(hex);

/** A stepped beachfront hotel with a tall fin, the shape that says Art Deco from half a kilometre away. After dark its edges are neon tube. */
export function hotel(b: Builder, z: number, neon = false): void {
  const { rng } = b, w = rng.range(24, 44), h = rng.range(13, 30), d = 22, c = b.pick(DECO), trim: RGB = [0.95, 0.90, 0.82], g = GROUND, n = b.pick(PARTY), n2 = b.pick(PARTY), made = neon ? GLOW : PLAIN;
  b.box(-w / 2, w / 2, g, g + h * 0.78, z - d, z, c, WINDOWS);
  b.box(-w * 0.34, w * 0.34, g + h * 0.78, g + h, z - d, z - 2, c, WINDOWS);
  b.box(-w / 2 - 0.4, w / 2 + 0.4, g + h * 0.78, g + h * 0.78 + 0.9, z - d, z + 0.5, neon ? n : trim, made);
  const f = rng.next() < 0.5 ? 0 : rng.range(-0.3, 0.3) * w;
  b.box(f - 1.8, f + 1.8, g, g + h * 1.28, z - 3, z + 1.4, trim);
  if (neon) {
    b.box(f - 2.1, f - 1.7, g + 3, g + h * 1.3, z + 1, z + 1.8, n2, GLOW); b.box(f + 1.7, f + 2.1, g + 3, g + h * 1.3, z + 1, z + 1.8, n2, GLOW);
    b.box(-w / 2 - 0.3, w / 2 + 0.3, g + 4.2, g + 4.9, z, z + 0.6, n2, GLOW);
    if (rng.next() < 0.6) b.card(-w * 0.28, g + h * 0.86, z + 2.5, h * 0.6, h * 0.6, rng.next() < 0.5 ? ART.flamingo : ART.palm, NEON);
  } else b.box(-w / 2 - 0.2, w / 2 + 0.2, g + 3.6, g + 4.3, z, z + 2.2, b.pick(PARTY));
}

export function tower(b: Builder, z: number, neon = false): void {
  const { rng } = b, w = rng.range(20, 34), h = rng.range(48, 118), c = b.pick(TOWER), step = rng.next();
  b.box(-w / 2, w / 2, GROUND, h, z - 24, z, c, BALCONY);
  if (step > 0.4) b.box(-w * 0.3, w * 0.3, h, h + rng.range(6, 16), z - 20, z - 4, c, BALCONY);
  if (neon) b.box(-w / 2 - 0.5, w / 2 + 0.5, h - 1, h + 0.8, z - 24, z + 0.6, b.pick(PARTY), GLOW);
}

/** A lifeguard on the deck waves the rider through. */
export function lifeguard(b: Builder, z: number, c = b.pick(PARTY), d = b.pick(PARTY), glow = false): void {
  const y = sand(z);
  b.shadow(0, z - 1.5, 5, 4);
  for (const [x, zz] of [[-1.9, 0], [1.9, 0], [-1.9, -3], [1.9, -3]] as const) b.box(x - 0.17, x + 0.17, y - 1, y + 2.2, z + zz - 0.17, z + zz + 0.17, FOAM);
  b.box(-3.6, 3.6, y + 2.2, y + 2.5, z - 3.8, z + 2.2, FOAM);
  // Stripes, a window and a brim.
  for (let i = 0; i < 4; i++) b.box(-2 + i, -1 + i, y + 2.5, y + 5, z - 3.4, z - 0.2, i % 2 ? FOAM : c);
  b.box(-1.2, 1.2, y + 3.3, y + 4.4, z - 0.3, z - 0.1, glow ? MANGO : [0.10, 0.20, 0.24], glow ? GLOW : PLAIN);
  const r = y + 5, o = 2.9;
  b.quad([[-o, r, z + 0.8], [o, r, z + 0.8], [0.6, r + 1.5, z - 1.8], [-0.6, r + 1.5, z - 1.8]], d, [0, 1, 0.8]);
  b.quad([[-o, r, z - 4.4], [-o, r, z + 0.8], [-0.6, r + 1.5, z - 1.8], [-0.6, r + 1.5, z - 1.8]], d, [-0.8, 1, 0]);
  // The ramp down to the sand.
  b.quad([[3.4, y + 2.4, z - 1], [3.4, y + 2.4, z + 0.8], [8, sand(z) + 0.1, z + 0.8], [8, sand(z) + 0.1, z - 1]], FOAM, [0.4, 1, 0]);
  b.box(2.9, 3.05, r - 2.5, r + 4, z + 0.5, z + 0.65, FOAM);
  b.phase = 1;
  b.quad([[3.05, r + 2.3, z + 0.56], [5.9, r + 2.4, z + 0.56], [5.9, r + 3.9, z + 0.56], [3.05, r + 4, z + 0.56]], RED, [0, 0.4, 1], [0, 1.2, 1.2, 0]);
  b.phase = 0;
  b.fan(WHO.guard, -2.4, y + 2.5, z + 1.4, 3.1);
  if (b.rng.next() < 0.6) b.fan(b.rng.next() < 0.5 ? WHO.finger : WHO.girl, 1.6, y + 2.5, z + 1.5, 2.9);
}

export function umbrella(b: Builder, z: number, ground: number): void {
  const c = b.pick(PARTY), r = b.rng.range(1.8, 2.4), y = ground + 2.1, top = y + 0.85, lean = b.rng.range(-0.3, 0.3);
  b.shadow(-1.2, z - 0.4, 2.8, 1);
  for (let i = 0; i < 6; i++) {
    const a = Math.PI * (0.1 + i / 3), e = a + Math.PI / 3;
    if (Math.sin(a + 0.5) < -0.4 && Math.cos(a + 0.5) > 0) continue;
    b.tri([Math.cos(a) * r, y + Math.cos(a) * lean, z + Math.sin(a) * r], [Math.cos(e) * r, y + Math.cos(e) * lean, z + Math.sin(e) * r], [0, top, z], i % 2 ? FOAM : c, [Math.cos(a + 0.5), 1, Math.sin(a + 0.5)]);
  }
  b.box(-0.06, 0.06, ground, y + 0.4, z - 0.06, z + 0.06, FOAM);
  // A towel in front of it.
  const t = b.pick(PARTY), g = ground + 0.18;
  b.quad([[1, g, z - 0.4], [2.2, g, z - 0.4], [2.2, g, z + 2], [1, g, z + 2]], t, [0, 1, 0]);
}

/** The stage: a striped arch, speakers, a banner and somebody at the decks. */
export function stage(b: Builder, z: number, night: boolean): void {
  const y = sand(z), made = night ? GLOW : PLAIN;
  b.box(-11, 11, y - 1, y + 2, z - 9, z, hex('#2b1055'));
  b.box(-11.2, 11.2, y + 1.6, y + 2.2, z, z + 0.3, MANGO, made);
  for (let i = 0; i < 9; i++) {
    const a = Math.PI * (i / 9), e = Math.PI * ((i + 1) / 9), r = 11.5, c = PARTY[i % PARTY.length]!;
    b.quad([[Math.cos(a) * r, y + 2 + Math.sin(a) * r * 0.95, z], [Math.cos(e) * r, y + 2 + Math.sin(e) * r * 0.95, z], [Math.cos(e) * (r - 2.6), y + 2 + Math.sin(e) * (r - 2.6) * 0.95, z - 3], [Math.cos(a) * (r - 2.6), y + 2 + Math.sin(a) * (r - 2.6) * 0.95, z - 3]], c, [0, 0.4, 1], undefined, undefined, made);
    b.quad([[Math.cos(a) * 8.9, y + 2 + Math.sin(a) * 8.4, z - 3], [Math.cos(e) * 8.9, y + 2 + Math.sin(e) * 8.4, z - 3], [0, y + 2, z - 9], [0, y + 2, z - 9]], hex(i % 2 ? '#3a1a78' : '#54249c'), [0, 0, 1]);
  }
  for (const x of [-14, 12]) { b.box(x, x + 2.6, y, y + 7, z - 3, z, hex('#1a1230')); b.box(x + 0.4, x + 2.2, y + 1, y + 3, z, z + 0.1, PINK, made); b.box(x + 0.4, x + 2.2, y + 4, y + 6, z, z + 0.1, LAGOON, made); }
  b.box(-2.4, 2.4, y + 2, y + 3.4, z - 3.4, z - 2, LAGOON, made);
  b.fan(WHO.dj, 0, y + 2.6, z - 3.6, 3.8); b.fan(night ? WHO.rave : WHO.girl, -5, y + 2, z - 2, 3.4); b.fan(night ? WHO.rave : WHO.heart, 5, y + 2, z - 2, 3.4);
  b.card(0, y + 13.6, z - 1, 26, 3.2, night ? ART.night : ART.jam);
}

export function truck(b: Builder, z: number, night: boolean): void {
  const c = b.pick(PARTY), d = b.pick(PARTY), y = z < -60 ? GROUND + 0.6 : sand(z);
  b.box(-4, 3, y + 0.8, y + 4, z - 2.4, z, c); b.box(3, 4.6, y + 0.8, y + 2.8, z - 2.4, z, FOAM);
  b.box(-3, 1.6, y + 2, y + 3.4, z, z + 0.1, night ? MANGO : hex('#3a2030'), night ? GLOW : PLAIN);
  for (let i = 0; i < 6; i++) b.quad([[-3.2 + i * 0.85, y + 3.6, z], [-2.35 + i * 0.85, y + 3.6, z], [-2.35 + i * 0.85, y + 3.2, z + 1.5], [-3.2 + i * 0.85, y + 3.2, z + 1.5]], i % 2 ? FOAM : d, [0, 1, 0.5]);
  b.box(-4, 4.6, y, y + 0.8, z - 2.2, z - 0.2, hex('#221a30'));
}

export function volleyball(b: Builder, z: number): void {
  const y = sand(z);
  for (const x of [-5, 5]) b.box(x - 0.1, x + 0.1, y, y + 3.4, z - 0.1, z + 0.1, MANGO);
  b.box(-5, 5, y + 3, y + 3.3, z, z + 0.05, FOAM); b.box(-5, 5, y + 1.7, y + 1.85, z, z + 0.05, FOAM);
  b.ball(1.5, y + 5, z, 0.55, 0.55, [FOAM, MANGO], 6, 3);
  for (const [i, w] of [WHO.girl, WHO.cap, WHO.finger, WHO.heart].entries()) b.fan(w, -3.5 + i * 2.4, y, z + (i % 2 ? 2 : -2.4), 2.9);
}

/** A string of flags or bulbs along the promenade. */
export function garland(b: Builder, z: number, bulbs: boolean): void {
  const y = GROUND + 0.6;
  for (const x of [-10, 10]) b.box(x - 0.12, x + 0.12, y, y + 6.4, z, z + 0.24, FOAM);
  b.string([-10, y + 6.2, z + 0.2], [10, y + 6.2, z + 0.2], 16, 0.35, bulbs ? 0.34 : 0.5, bulbs ? BULBS : PLAIN);
}

/** A pier from the promenade out over the water. */
export function pier(b: Builder, end: number, half: number, c: RGB = WOOD): void {
  const deck = GROUND + 0.6;
  // The shade under the deck, down the sand to the water.
  b.quad([[-half - 4, sand(-11) + 0.2, -11], [half - 3, sand(-11) + 0.2, -11], [half - 3, sand(-58) + 0.2, -58], [-half - 4, sand(-58) + 0.2, -58]], b.dark, [0, 1, 0]);
  b.box(-half, half, deck, deck + 0.7, -64, end, c);
  b.box(-half - 0.1, -half + 0.1, deck + 0.7, deck + 1.7, -64, end, FOAM);
  for (let z = -46; z <= end; z += 9) for (const x of [-half + 0.4, half - 0.9]) b.box(x, x + 0.6, -2, deck, z - 0.6, z, DARK_WOOD);
}

// --- on the water ---------------------------------------------------------------------------------

/** A party boat with a crew that has the best view of all. */
export function boat(b: Builder, z: number, crew: readonly number[], night = false): void {
  b.mode = FLOAT;
  const c = b.pick(PARTY), d = b.pick(PARTY), l = 5;
  b.quad([[-l, -0.4, z + 1.5], [l * 0.7, -0.4, z + 1.5], [l, 1.5, z + 1.7], [-l, 1.2, z + 1.8]], c, [0, -0.1, 1]);
  b.quad([[-l, -0.4, z - 1.4], [-l, -0.4, z + 1.5], [-l, 1.2, z + 1.8], [-l, 1.2, z - 1.8]], c, [-1, 0, 0]);
  b.quad([[-l, 0.9, z + 1.83], [l * 0.95, 1.15, z + 1.83], [l, 1.5, z + 1.83], [-l, 1.2, z + 1.83]], FOAM, [0, 0, 1]);
  b.quad([[-l, 1.2, z + 1.8], [l, 1.5, z + 1.7], [l, 1.5, z - 1.7], [-l, 1.2, z - 1.8]], hex('#e8c79a'), [0, 1, 0]);
  // A striped sunshade on four poles.
  for (const x of [-3, 1.6]) for (const zz of [-1.4, 1.4]) b.box(x - 0.06, x + 0.06, 1.2, 4.5, z + zz - 0.06, z + zz + 0.06, FOAM);
  for (let i = 0; i < 5; i++) b.box(-3.4 + i * 1.08, -2.32 + i * 1.08, 4.5, 4.72, z - 1.8, z + 1.8, i % 2 ? FOAM : d, night ? GLOW : PLAIN);
  b.string([-4.8, 4.4, z + 1.9], [3.6, 4.4, z + 1.9], 9, 0.2, 0.28, night ? BULBS : PLAIN);
  crew.forEach((w, i) => b.fan(w, -4 + i * (7.4 / crew.length), 1.3, z + (i % 2 ? 1 : 1.5), 2.6));
}

export function jetski(b: Builder, z: number, who: number, c = RED): void {
  b.mode = FLOAT;
  b.quad([[-1.6, -0.2, z + 0.6], [1.2, -0.2, z + 0.6], [2, 0.8, z + 0.2], [-1.6, 0.6, z + 0.6]], c, [0, 0, 1]);
  b.quad([[-1.6, -0.2, z - 0.6], [-1.6, -0.2, z + 0.6], [-1.6, 0.6, z + 0.6], [-1.6, 0.6, z - 0.6]], FOAM, [-1, 0, 0]);
  b.quad([[-1.6, 0.6, z + 0.6], [2, 0.8, z + 0.2], [2, 0.8, z - 0.2], [-1.6, 0.6, z - 0.6]], FOAM, [0, 1, 0]);
  b.box(0.5, 0.8, 0.6, 1.5, z - 0.5, z + 0.5, c);
  b.fan(who, -0.4, 0.5, z + 0.3, 2.5);
}

export function floatie(b: Builder, z: number, who: number, big: number): void {
  b.mode = FLOAT;
  b.card(0, -0.3, z, big, big, ART.floatie, STILL);
  b.fan(who, -big * 0.06, big * 0.1, z - 0.3, 2.2);
}

export function buoy(b: Builder, z: number, glow: boolean): void {
  b.mode = FLOAT;
  b.drum(0, z, -0.4, 1, 0.9, 0.7, [RED, FOAM], 6); b.drum(0, z, 1, 3, 0.35, 0.1, [FOAM, RED], 5);
  b.box(-0.25, 0.25, 3, 3.5, z - 0.25, z + 0.25, MANGO, glow ? GLOW : PLAIN);
}

export function canoe(b: Builder, z: number, crew: number): void {
  b.mode = FLOAT;
  const c = b.pick(PARTY);
  b.quad([[-6, 0.9, z + 0.7], [-4.6, -0.3, z + 0.6], [4.6, -0.3, z + 0.6], [6, 0.9, z + 0.7]], c, [0, 0, 1]);
  b.quad([[-6, 0.9, z + 0.7], [6, 0.9, z + 0.7], [6, 0.9, z - 0.7], [-6, 0.9, z - 0.7]], WOOD, [0, 1, 0]);
  b.quad([[-5, 0.55, z + 0.74], [5, 0.55, z + 0.74], [5.6, 0.85, z + 0.74], [-5.6, 0.85, z + 0.74]], FOAM, [0, 0, 1]);
  b.box(-3.4, 3.4, 0.1, 0.45, z + 3, z + 3.4, FOAM);
  for (const x of [-2.2, 2]) b.box(x, x + 0.2, 0.7, 0.9, z, z + 3.2, WOOD);
  for (let i = 0; i < crew; i++) b.fan(i % 2 ? WHO.flower : WHO.finger, -3.6 + i * 2.4, 0.4, z + 0.3, 2.3);
}

export function iceberg(b: Builder, z: number, r: number, h: number, crew: readonly number[]): void {
  b.mode = FLOAT;
  const ice = [hex('#f4fbff'), hex('#cdeafb'), hex('#e2f4ff')], deep = [hex('#7fc8ee'), hex('#9ad8f4')];
  b.drum(0, z, -0.6, 0.6, r * 1.06, r, deep, 7);
  b.drum(0, z, 0.6, 1.3, r, r * 0.9, ice, 7);
  b.quad([[-r, 1.3, z + r * 0.7], [r * 0.9, 1.3, z + r * 0.7], [r * 0.7, 1.3, z - r * 0.7], [-r * 0.7, 1.3, z - r * 0.7]], ice[0]!, [0, 1, 0]);
  if (h > 2) b.drum(r * 0.35, z - r * 0.3, 1.2, h, r * 0.55, 0, ice, 5);
  crew.forEach((w, i) => b.fan(w, -r * 0.7 + i * (r * 1.2 / crew.length), 1.2, z + r * 0.4, 2.5));
}

// --- the big things -------------------------------------------------------------------------------

/** A wheel that turns, with cabins in every colour and running lights. */
export function bigWheel(b: Builder, z: number, r: number, foot: number): void {
  const hub = foot + r + 4, n = 28, flat: P3 = [-0.8, 0.1, 0.6], turn = [0.12, 0.12, 0.12, 0.12] as const;
  b.mode = WHEEL;
  const at: P3 = [0, hub, z], all = [at, at, at, at];
  const ring = (r0: number, r1: number, c: (i: number) => RGB, made: number): void => {
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, e = ((i + 1) / n) * Math.PI * 2; b.quad(all, c(i), flat, turn, [r0, a, r1, a, r1, e, r0, e], made); }
  };
  ring(r - 0.5, r + 0.5, () => FOAM, PLAIN); ring(r * 0.72, r * 0.75, () => PINK, PLAIN); ring(r + 0.5, r + 1, (i) => PARTY[i % PARTY.length]!, GLOW);
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2, c = PARTY[i % PARTY.length]!, s = 0.03;
    b.quad(all, FOAM, flat, turn, [0, a, r, a - s * 0.4, r, a + s * 0.4, 0, a + s]);
    // A cabin: six sides round a point on the rim.
    for (const [q, w, col] of [[0, 1.9, c], [1, 0.9, FOAM]] as const) {
      const p: number[] = [];
      for (const k of [0.2, 1.77, 3.34, 4.91]) { const x = Math.cos(a) * r + Math.cos(k + a) * w, y = Math.sin(a) * r + Math.sin(k + a) * w; p.push(Math.hypot(x, y), Math.atan2(y, x)); }
      // The turn at the back of the circle would otherwise be taken the long way round.
      for (let j = 3; j < 8; j += 2) { while (p[j]! - p[1]! > Math.PI) p[j]! -= Math.PI * 2; while (p[j]! - p[1]! < -Math.PI) p[j]! += Math.PI * 2; }
      b.quad(all, col, [flat[0], flat[1] + q * 0.2, flat[2]], turn, p);
    }
  }
  b.mode = 0;
  for (const s of [-1, 1]) for (const o of [-1.6, 1.6]) b.quad([[o - 0.5, hub, z + o], [o + 0.5, hub, z + o], [s * r * 0.34 + 0.6 + o, foot, z + s * r * 0.42 + o], [s * r * 0.34 - 0.6 + o, foot, z + s * r * 0.42 + o]], FOAM, [-0.7, 0, 0.7]);
}

/** A striped tent with a flag on top. */
export function tent(b: Builder, z: number, y: number, r: number, h: number, c: RGB): void {
  b.drum(0, z, y, y + h * 0.4, r, r, [c, FOAM], 12); b.drum(0, z, y + h * 0.4, y + h, r * 1.18, 0, [FOAM, c], 12);
  b.box(-0.1, 0.1, y + h, y + h + 2.4, z - 0.1, z + 0.1, FOAM);
  b.tri([0.1, y + h + 2.4, z], [0.1, y + h + 1.2, z], [2.4, y + h + 1.8, z], b.pick(PARTY), [0, 0, 1]);
}

/** A coaster: a ribbon of track over a forest of legs. */
export function coaster(b: Builder, z: number, c: RGB, long: number): void {
  const n = 44, y = (k: number): number => GROUND + 6 + 26 * Math.pow(Math.abs(Math.sin(k * Math.PI * 2.5 + 0.5)), 1.6) * (1 - k * 0.45), side = (k: number): number => z + Math.sin(k * 9) * 5;
  for (let i = 0; i < n; i++) {
    const a = i / n, e = (i + 1) / n, x0 = (a - 0.5) * long, x1 = (e - 0.5) * long;
    b.quad([[x0, y(a), side(a) + 1], [x1, y(e), side(e) + 1], [x1, y(e) + 0.9, side(e) - 1], [x0, y(a) + 0.9, side(a) - 1]], c, [0, 1, 0.8]);
    b.quad([[x0, y(a) + 1, side(a) + 1.1], [x1, y(e) + 1, side(e) + 1.1], [x1, y(e) + 1.5, side(e) + 1.1], [x0, y(a) + 1.5, side(a) + 1.1]], MANGO, [0, 0, 1], undefined, [i * 0.5, 0, i * 0.5 + 0.5, 0, i * 0.5 + 0.5, 0, i * 0.5, 0], BULBS);
    if (i % 2 === 0) b.box(x0 - 0.25, x0 + 0.25, GROUND, y(a), side(a) - 0.3, side(a) + 0.3, FOAM);
  }
}

export function hut(b: Builder, z: number, y: number, torches: boolean): void {
  const w = b.rng.range(3, 4.6), h = 3.2, thatch = hex('#c9a052'), wall = hex('#8d5f38');
  for (const x of [-w + 0.4, w - 0.7]) b.box(x, x + 0.4, y - 2, y + 1.6, z - 1, z - 0.6, DARK_WOOD);
  b.box(-w, w, y + 1.4, y + 1.4 + h, z - 5, z, wall); b.box(-w * 0.3, w * 0.3, y + 1.6, y + 1.2 + h, z, z + 0.1, MANGO, GLOW);
  b.quad([[-w - 1.2, y + 1 + h, z + 1.4], [w + 1.2, y + 1 + h, z + 1.4], [w * 0.4, y + 5 + h, z - 2.5], [-w * 0.4, y + 5 + h, z - 2.5]], thatch, [0, 1, 1]);
  b.quad([[-w - 1.2, y + 1 + h, z - 6], [-w - 1.2, y + 1 + h, z + 1.4], [-w * 0.4, y + 5 + h, z - 2.5], [-w * 0.4, y + 5 + h, z - 2.5]], mul(thatch, 0.8), [-1, 0.8, 0]);
  if (torches) for (const x of [-w - 2.4, w + 2.4]) torch(b, x, y, z + 2);
}

export function torch(b: Builder, x: number, y: number, z: number): void {
  b.box(x - 0.1, x + 0.1, y, y + 3.4, z - 0.1, z + 0.1, DARK_WOOD);
  b.phase = b.rng.range(0, 6);
  b.quad([[x - 0.5, y + 3.4, z], [x + 0.5, y + 3.4, z], [x + 0.25, y + 4.3, z], [x, y + 5.2, z]], hex('#ff8a1f'), [0, 0, 1], [0, 0, 1, 1.6], undefined, GLOW);
  b.quad([[x - 0.25, y + 3.4, z + 0.05], [x + 0.25, y + 3.4, z + 0.05], [x + 0.12, y + 4, z + 0.05], [x, y + 4.4, z + 0.05]], hex('#ffe36b'), [0, 0, 1], [0, 0, 1, 1.4], undefined, GLOW);
  b.phase = 0;
}

/** A green ridge, or a snowy one: a low cone with broken sides. */
export function hill(b: Builder, z: number, r: number, h: number, cols: readonly RGB[], cap?: readonly RGB[]): void {
  const k = cap ? 0.58 : 1, sides = 9;
  b.drum(0, z, GROUND - 3, GROUND + h * k, r, cap ? r * (1 - k) * 0.95 : 0, cols, sides);
  if (cap) b.drum(0, z, GROUND + h * k, GROUND + h, r * (1 - k) * 1.02, 0, cap, sides);
}

/** A cliff with a fall of water down to the sand. */
export function waterfall(b: Builder, z: number, h: number): void {
  const rock = hex('#5d5148'), moss = hex('#3f8a35');
  b.drum(-17, z - 12, 2, GROUND + h * 0.9, 17, 12, [rock, mul(rock, 0.8)], 8); b.drum(17, z - 12, 2, GROUND + h, 18, 12, [mul(rock, 0.9), rock], 8);
  b.box(-10, 10, 2, GROUND + h * 0.86, z - 20, z - 9, mul(rock, 0.7));
  b.drum(-17, z - 12, GROUND + h * 0.9, GROUND + h * 1.1, 13, 6, [moss, mul(moss, 0.7)], 8); b.drum(17, z - 12, GROUND + h, GROUND + h * 1.2, 13, 6, [moss, mul(moss, 0.7)], 8);
  const top = GROUND + h * 0.88;
  b.quad([[-6, 4, z - 3], [6, 4, z - 3], [5, top, z - 9], [-5, top, z - 9]], hex('#dff6ff'), [0, 0, 1], undefined, [0, 0, 12, 0, 12, top, 0, top], FLOW);
}

export function igloo(b: Builder, z: number): void {
  const y = sand(z), r = b.rng.range(3, 4.2), a = hex('#f2faff'), c = hex('#cfe8f8');
  b.drum(0, z, y, y + r * 0.5, r, r * 0.88, [a, c], 9); b.drum(0, z, y + r * 0.5, y + r * 0.85, r * 0.88, r * 0.52, [c, a], 9); b.drum(0, z, y + r * 0.85, y + r, r * 0.52, 0, [a, c], 9);
  b.box(-r - 1.4, -r + 0.6, y, y + 1.7, z - 0.9, z + 0.9, c); b.box(-r - 1.45, -r - 1.4, y, y + 1.3, z - 0.6, z + 0.6, MANGO, GLOW);
}

export function lighthouse(b: Builder, z: number, y: number, h: number): void {
  for (let i = 0; i < 6; i++) b.drum(0, z, y + (h * i) / 6, y + (h * (i + 1)) / 6, 3.4 - i * 0.22, 3.18 - i * 0.22, [i % 2 ? FOAM : RED], 9);
  b.drum(0, z, y + h, y + h + 2.6, 1.8, 1.8, [MANGO], 8, GLOW); b.drum(0, z, y + h + 2.6, y + h + 4.6, 2.6, 0, [RED], 8);
}
