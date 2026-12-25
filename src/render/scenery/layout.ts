import type { Place, PlaceId, RGB } from '../../config/places.ts';
import type { Rng } from '../../core/rng.ts';
import {
  AFLOAT, ART, BERTH, BIRD, BULBS, DRIFT, FAR, FIREWORK, FLOAT, FLOW, FOAM, GLOW, GRAPE, GROUND, LAGOON, MANGO, PARTY, PERIOD, PINK, PLAIN, PROP, RED, STRIP, WHO, Builder, hex, mul, sand,
} from './builder.ts';
import {
  bigWheel, boat, buoy, canoe, coaster, floatie, garland, grove, hill, hotel, hut, iceberg, igloo, jetski, lifeguard, lighthouse, pier, stage, tent, torch, tower, truck, umbrella, volleyball, waterfall,
} from './props.ts';

/** What lies along the whole shore, from the water in: surf, wet sand, sand, sea wall, promenade, planting, ground behind. */
interface Ground { surf: RGB; wet: RGB; sand: RGB; wall: RGB; walk: RGB; plants: RGB; back: RGB; shade: RGB; litWall?: boolean }

const D = Math.PI / 180;

/** Sand, surf and promenade look the same all the way along, so they follow the camera and never need to repeat. */
function ground(b: Builder, g: Ground): void {
  b.dark = g.shade;
  b.mode = STRIP;
  const xs = [-400, -120, 0, 50, 110, 180, 270, 380, 520, 720, 1000, 1500, 2600, 6500];
  const rows: ReadonlyArray<readonly [number, number, number, number, RGB, number]> = [
    // z0, y0, z1, y1, colour, swash
    [6, 0.02, -3, 0.5, g.surf, 1], [-3, 0.48, -11, 1.1, g.wet, 0.6], [-11, 1.1, -60, GROUND - 0.8, g.sand, 0],
    [-60, GROUND - 0.8, -60.2, GROUND + 0.6, g.wall, 0], [-60.2, GROUND + 0.6, -72, GROUND + 0.6, g.walk, 0], [-72, GROUND, -86, GROUND + 0.6, g.plants, 0], [-86, GROUND, -420, GROUND, g.back, 0],
  ];
  for (const [z0, y0, z1, y1, c, swash] of rows) for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i]!, e = xs[i + 1]!, back = swash === 1 ? 0.6 : 0;
    b.quad([[a, y0, z0], [e, y0, z0], [e, y1, z1], [a, y1, z1]], c, [0, Math.abs(z0 - z1), y1 - y0], [swash, swash, back, back]);
  }
  if (g.litWall) for (let i = 1; i < 11; i++) b.quad([[xs[i]!, GROUND + 0.35, -59.9], [xs[i + 1]!, GROUND + 0.35, -59.9], [xs[i + 1]!, GROUND + 0.75, -59.9], [xs[i]!, GROUND + 0.75, -59.9]], PINK, [0, 0, 1], undefined, undefined, GLOW);
  b.mode = PROP;
}

/** Tall buildings several kilometres off. Too far to show parallax, so they keep their distance from the camera. */
function skyline(b: Builder, c: RGB, night: boolean): void {
  const { rng } = b;
  b.mode = FAR;
  for (let i = 0; i < 40; i++) {
    const a = -(4 + 62 * ((i + rng.next()) / 40)) * D, r = 3600 + rng.range(0, 700), cluster = 0.35 + 0.65 * Math.exp(-Math.pow((a / D + 24) / 13, 2));
    const h = rng.range(90, 330) * cluster, w = rng.range(34, 70), x = Math.cos(a) * r, z = Math.sin(a) * r, k = Math.sin(a) * w, q = Math.cos(a) * w;
    b.quad([[x + k, 0, z - q], [x - k, 0, z + q], [x - k, h, z + q], [x + k, h, z - q]], c, [-0.2, 0, 1]);
    if (night) for (let j = 0; j < 3; j++) { const y = h * rng.range(0.2, 0.95), s = rng.range(0.3, 0.9); b.quad([[x + k * s, y, z - q * s], [x - k * s, y, z + q * s], [x - k * s, y + 7, z + q * s], [x + k * s, y + 7, z - q * s]], b.pick([MANGO, PINK, LAGOON]), [0, 0, 1], undefined, undefined, GLOW); }
  }
  b.mode = PROP;
}

/** Peaks on the horizon. The camera is always at their feet. */
function peak(b: Builder, az: number, r: number, w: number, h: number, body: RGB, cap: RGB | null, lava = false): void {
  b.mode = FAR;
  const a = -az * D, cx = Math.cos(a) * r, cz = Math.sin(a) * r, ux = -Math.sin(a), uz = Math.cos(a), n = 9, top = cap ? 0.62 : 1, crater = lava ? 0.13 : 0.02;
  /** Snow and lava lie a little nearer than the rock, or the depth buffer could not tell them apart. */
  let k = 1;
  const at = (s: number, y: number): readonly [number, number, number] => [(cx + ux * s * w) * k, y * h * k, (cz + uz * s * w) * k];
  const edge = (y: number): number => crater + (1 - crater) * Math.pow(1 - y, 1.35);
  for (let i = 0; i < n; i++) {
    const s0 = -1 + (2 * i) / n, s1 = -1 + (2 * (i + 1)) / n, j = 0.78 + 0.3 * b.rng.next(), tone = 0.75 + 0.35 * ((i * 7) % 3) / 2;
    for (let r0 = 0; r0 < 3; r0++) {
      const y0 = (top * r0) / 3, y1 = (top * (r0 + 1)) / 3;
      b.quad([at(s0 * edge(y0), y0), at(s1 * edge(y0), y0), at(s1 * edge(y1), y1), at(s0 * edge(y1), y1)], mul(body, tone * j), [-0.4, 0.3, 0.8]);
    }
    k = 0.96;
    if (cap) b.quad([at(s0 * edge(top) * 1.03, top - (i % 2) * 0.09), at(s1 * edge(top) * 1.03, top - ((i + 1) % 2) * 0.09), at(s1 * 0.03, 1), at(s0 * 0.03, 1)], mul(cap, 0.8 + 0.25 * j), [-0.4, 0.3, 0.8]);
    else if (lava && (i === 2 || i === 4 || i === 5 || i === 7)) {
      const m = (s0 + s1) / 2, long = [0, 0, 0.35, 0, 0.72, 0.5, 0, 0.42][i]!, t = 0.03;
      // A stream that follows the slope down and widens at its foot.
      for (let q = 0; q < 4; q++) { const a0 = 1 - (long * q) / 4, a1 = 1 - (long * (q + 1)) / 4; b.quad([at(m * edge(a0) - t, a0), at(m * edge(a0) + t, a0), at(m * edge(a1) + t * 1.5, a1), at(m * edge(a1) - t * 1.5, a1)], hex(q < 2 ? '#ff9a2e' : '#ff4a1c'), [0, 0, 1], undefined, [0, a0 * 60, 2, a0 * 60, 2, a1 * 60, 0, a1 * 60], FLOW); }
    }
    k = 1;
  }
  if (lava) for (let i = 0; i < 9; i++) {
    // Smoke drawn as a leaning stack of puffs.
    const y = 1.02 + i * 0.075, s = 0.10 + i * 0.045, o = i * i * 0.012, c = mul(i < 2 ? hex('#ff9a5e') : hex('#a99bb0'), 1 - i * 0.03);
    for (let q = 0; q < 6; q++) { const a0 = (q / 6) * Math.PI * 2, a1 = ((q + 1) / 6) * Math.PI * 2; b.quad([at(o, y), at(o + Math.cos(a0) * s, y + Math.sin(a0) * s * 0.75), at(o + Math.cos(a1) * s, y + Math.sin(a1) * s * 0.75), at(o, y)], c, [-0.3, 0.5 + Math.sin(a0), 0.6]); }
  }
  b.mode = PROP;
}

/** An airship with a banner under it. */
function blimp(b: Builder, y: number, z: number, night: boolean, uv = ART.big): void {
  b.mode = DRIFT;
  const n = 7, r = (k: number): number => 7 * Math.sqrt(Math.max(0, 1 - Math.pow(k * 2 - 1, 2)));
  for (let j = 0; j < n; j++) for (let i = 0; i < 8; i++) {
    const k0 = j / n, k1 = (j + 1) / n, a = (i / 8) * Math.PI * 2, e = ((i + 1) / 8) * Math.PI * 2, x0 = -17 + k0 * 34, x1 = -17 + k1 * 34, c = i % 2 ? FOAM : PINK;
    b.quad([[x0, y + Math.sin(a) * r(k0), z + Math.cos(a) * r(k0)], [x1, y + Math.sin(a) * r(k1), z + Math.cos(a) * r(k1)], [x1, y + Math.sin(e) * r(k1), z + Math.cos(e) * r(k1)], [x0, y + Math.sin(e) * r(k0), z + Math.cos(e) * r(k0)]], c, [k0 - 0.5, Math.sin((a + e) / 2), Math.cos((a + e) / 2)], [7, 7, 7, 7]);
  }
  for (const s of [-1, 1]) b.quad([[-15, y, z], [-21, y + s * 7, z], [-18, y + s * 7, z], [-10, y + s * 3, z]], MANGO, [0, 0.4, 1], [7, 7, 7, 7]);
  b.box(-3, 4, y - 9, y - 6.8, z - 1, z + 1, night ? MANGO : GRAPE, night ? GLOW : PLAIN);
  // box() leaves the speed at rest, so the cabin is told to fly along.
  for (let i = b.base.length - 12 * 4; i < b.base.length; i += 4) b.base[i + 2] = 7;
  b.card(0, y - 17, z, 44, 5.4, uv);
  b.mode = PROP;
}

/** Lays out one visit. The random source decides where everything stands, so no two visits are alike. */
export function layOut(place: Place, rng: Rng, few: number): Builder {
  const b = new Builder(rng, place.look);
  const spread = (count: number, make: (i: number) => void, jitter = 0.35, off = 0): void => {
    const n = Math.max(1, Math.round(count * few));
    for (let i = 0; i < n; i++) { b.mode = PROP; b.x = ((i + 0.5 + off + rng.range(-jitter, jitter)) / n) * PERIOD; make(i); }
    b.x = 0;
  };
  /** Big things keep their number on every device, and stand in the first half and the second. */
  const landmark = (at: number, make: () => void): void => { b.mode = PROP; b.x = at * PERIOD; make(); b.x = 0; };
  /** Rows of people along the shore. They stand in knots with gaps between, the way a crowd does. */
  const crowd = (each: number, z0: number, z1: number, who: readonly number[], size = 2.9): void => {
    const phase = rng.range(0, 9);
    for (let x = rng.range(0, each); x < PERIOD; x += (each / few) * rng.range(0.5, 1.5)) {
      if (Math.sin(x * 0.045 + phase) + 0.6 * Math.sin(x * 0.017 + phase * 2) < -0.75) continue;
      const z = -rng.range(z0, z1);
      b.fan(b.pick(who), x, z < -60 ? GROUND + 0.6 : sand(z), z, size);
    }
  };
  /** One thing in each berth on the water, chosen at random, with some berths left empty for the view. */
  const afloat = (make: readonly (() => void)[], full: number): void => {
    const n = AFLOAT / BERTH, order = make.map((_, i) => i);
    let k = 0;
    for (let i = 0; i < n; i++) {
      if (rng.next() > full * (0.6 + 0.4 * few)) continue;
      // Deal them all before dealing any again, so that every visit meets every kind.
      if (k % order.length === 0) for (let j = order.length - 1; j > 0; j--) { const q = rng.int(0, j); [order[j], order[q]] = [order[q]!, order[j]!]; }
      b.mode = FLOAT; b.x = (i + 0.5) * BERTH; make[order[k++ % order.length]!]!();
    }
    b.mode = PROP; b.x = 0;
  };
  const near = (): number => -rng.range(25, 33), far = (): number => -rng.range(32, 44);
  const party = [WHO.girl, WHO.cap, WHO.ten, WHO.heart, WHO.film, WHO.kid, WHO.finger, WHO.ring] as const;
  const gulls = (n: number): void => spread(n, () => b.card(0, rng.range(14, 34), -rng.range(-30, 40), 4.4, 4.4, ART.gull, BIRD));

  const build: Record<PlaceId, () => void> = {
    flamingo: () => {
      ground(b, { surf: [1, 1, 0.98], wet: hex('#d9b083'), sand: hex('#ffe2a8'), wall: hex('#ff9fb4'), walk: hex('#ffc27a'), plants: hex('#4fa83c'), back: hex('#b9b0a2'), shade: hex('#c99a6c') });
      spread(27, () => hotel(b, -88 - rng.range(0, 10)), 0.12);
      spread(20, () => tower(b, -150 - rng.range(0, 130)));
      spread(20, () => grove(b, -rng.range(64, 77), false)); spread(9, () => grove(b, -rng.range(34, 52), true));
      spread(13, () => lifeguard(b, -17), 0.2); spread(100, () => { const z = -rng.range(18, 52); umbrella(b, z, sand(z)); });
      spread(12, () => truck(b, -64, false)); spread(7, () => volleyball(b, -rng.range(24, 32))); spread(16, () => garland(b, -61, false), 0.1);
      for (const at of [0.09, 0.42, 0.75]) landmark(at + rng.range(0, 0.08), () => stage(b, -rng.range(30, 34), false));
      landmark(0.26, () => { pier(b, 14, 4); for (let i = 0; i < 9; i++) b.fan(b.pick(party), -3.2, GROUND + 1.3, 13 - i * 3.4, 2.9); b.card(-4, GROUND + 5, 12, 18, 2.2, ART.barrel); });
      spread(18, () => b.card(rng.range(-3, 3), rng.range(9, 14), -rng.range(20, 60), 4.6, 4.6, ART.balloons)); gulls(16);
      crowd(2.1, 1, 6, party, 3); crowd(3, 8, 20, party); crowd(4.4, 22, 52, party); crowd(4, 62, 70, party);
      for (const at of [0.1, 0.55]) landmark(at, () => blimp(b, rng.range(40, 50), -rng.range(20, 50), false, at < 0.5 ? ART.big : ART.jam));
      afloat([
        () => boat(b, far(), [WHO.girl, WHO.finger, WHO.cap, WHO.ten]), () => boat(b, near() - 4, [WHO.heart, WHO.film, WHO.kid, WHO.dj]), () => jetski(b, near(), WHO.guard),
        () => floatie(b, near(), WHO.heart, 5.4), () => floatie(b, far(), WHO.girl, 6.2), () => buoy(b, -24, false), () => floatie(b, near(), WHO.ring, 4.6),
      ], 0.74);
      skyline(b, [0.40, 0.52, 0.68], false);
    },
    neon: () => {
      ground(b, { surf: hex('#ffd6f4'), wet: hex('#6a4a86'), sand: hex('#b58bb0'), wall: hex('#6a3c9a'), walk: hex('#8a5aa8'), plants: hex('#2c5a4a'), back: hex('#3a2f5a'), shade: hex('#3a2350'), litWall: true });
      spread(29, () => hotel(b, -88 - rng.range(0, 10), true), 0.12); spread(20, () => tower(b, -150 - rng.range(0, 130), true));
      spread(18, () => grove(b, -rng.range(64, 77), false, true)); spread(8, () => grove(b, -rng.range(34, 52), true, true));
      spread(9, () => lifeguard(b, -17, PINK, LAGOON, true), 0.2); spread(14, () => truck(b, -64, true)); spread(24, () => garland(b, -61, true), 0.1);
      spread(26, () => { const y = sand(-26); b.box(-0.1, 0.1, y, y + 6, -26, -25.8, FOAM); b.string([0, y + 5.8, -26], [30, y + 5.8, -26 - rng.range(-6, 6)], 14, 0.4, 0.36, BULBS); });
      for (const at of [0.06, 0.3, 0.55, 0.8]) landmark(at + rng.range(0, 0.08), () => stage(b, -rng.range(28, 33), true));
      spread(16, (i) => b.card(rng.range(-30, 30), rng.range(66, 120), -rng.range(110, 220), 74, 74, i % 2 ? ART.burst : ART.burst2, FIREWORK));
      const rave = [WHO.rave, WHO.rave, WHO.rave, WHO.dj, WHO.film, WHO.girl, WHO.heart, WHO.finger];
      crowd(2.1, 1, 6, rave, 3); crowd(2.8, 8, 22, rave); crowd(4, 24, 50, rave); crowd(4, 62, 70, rave);
      landmark(0.35, () => blimp(b, 46, -40, true, ART.night)); landmark(0.85, () => blimp(b, 42, -30, true, ART.big));
      afloat([
        () => boat(b, far(), [WHO.rave, WHO.dj, WHO.rave, WHO.girl], true), () => boat(b, near() - 4, [WHO.rave, WHO.heart, WHO.rave], true), () => jetski(b, near(), WHO.guard, PINK),
        () => buoy(b, -24, true), () => floatie(b, near(), WHO.rave, 5.4),
      ], 0.72);
      skyline(b, [0.10, 0.07, 0.26], true);
    },
    volcano: () => {
      const jungle = ['#3f9a2e', '#2f7f33', '#56b03a', '#2a6f3a'].map(hex);
      ground(b, { surf: [1, 1, 0.96], wet: hex('#6e5a4c'), sand: hex('#e8bd7c'), wall: hex('#6f8f3a'), walk: hex('#7fae3c'), plants: hex('#2f7f2c'), back: hex('#2f6f30'), shade: hex('#8a6a44') });
      peak(b, 27, 3000, 1250, 700, hex('#6a4a52'), null, true); peak(b, 52, 3300, 1300, 420, hex('#4a7a55'), null); peak(b, 9, 3600, 1100, 300, hex('#57866a'), null);
      spread(26, () => hill(b, -rng.range(130, 260), rng.range(50, 90), rng.range(30, 86), jungle)); spread(20, () => hill(b, -rng.range(92, 110), rng.range(16, 30), rng.range(12, 26), jungle));
      for (const at of [0.12, 0.45, 0.78]) landmark(at + rng.range(0, 0.1), () => waterfall(b, -84, rng.range(34, 46)));
      spread(52, () => grove(b, -rng.range(48, 80), false)); spread(20, () => grove(b, -rng.range(26, 46), true));
      spread(30, () => { const z = -rng.range(30, 46); hut(b, z, sand(z), true); }); spread(30, () => torch(b, 0, sand(-12), -12), 0.1);
      spread(5, () => lifeguard(b, -17, MANGO, hex('#3f9a2e')), 0.2); gulls(12);
      const isle = [WHO.flower, WHO.flower, WHO.flower, WHO.finger, WHO.kid, WHO.heart, WHO.girl, WHO.ten];
      crowd(2.4, 1, 6, isle, 3); crowd(3.4, 8, 22, isle); crowd(6, 24, 44, isle);
      afloat([() => canoe(b, near(), 3), () => canoe(b, far(), 4), () => canoe(b, near() - 3, 3), () => jetski(b, near(), WHO.guard, MANGO), () => floatie(b, near(), WHO.flower, 5), () => boat(b, far(), [WHO.flower, WHO.finger, WHO.flower])], 0.66);
    },
    carnival: () => {
      ground(b, { surf: hex('#ffe9dc'), wet: hex('#b88a80'), sand: hex('#f5c48e'), wall: hex('#c2607c'), walk: hex('#b87a58'), plants: hex('#6a4a72'), back: hex('#7a5a78'), shade: hex('#8a5a62'), litWall: true });
      for (const at of [0.1, 0.43, 0.76]) {
        landmark(at, () => { pier(b, 12, 9, hex('#b06a48')); bigWheel(b, -14, 26, GROUND + 1.3); for (let i = 0; i < 9; i++) b.fan(b.pick(party), -8.4, GROUND + 1.3, 11 - i * 2.6, 2.9); b.card(-9.5, GROUND + 6, 8, 20, 2.4, ART.jam); });
        landmark(at + 0.12, () => coaster(b, -94, rng.next() < 0.5 ? PINK : LAGOON, 150));
        landmark(at + 0.2, () => { const h = 62; b.box(-1.6, 1.6, GROUND, GROUND + h, -78, -75, GRAPE); for (let i = 0; i < 12; i++) b.quad([[-1.9, GROUND + 3 + i * 5, -74.8], [1.9, GROUND + 3 + i * 5, -74.8], [1.9, GROUND + 5 + i * 5, -74.8], [-1.9, GROUND + 5 + i * 5, -74.8]], PARTY[i % 7]!, [0, 0, 1], undefined, [i * 0.25, 0, i * 0.25, 0, i * 0.25, 0, i * 0.25, 0], BULBS); b.drum(0, -76, GROUND + h * 0.6, GROUND + h * 0.6 + 2.4, 5, 5, [MANGO, RED], 10); });
      }
      spread(26, () => { const z = -rng.range(66, 80); tent(b, z, GROUND + 0.6, rng.range(6, 11), rng.range(9, 17), b.pick(PARTY)); }); spread(34, () => { const z = -rng.range(26, 50); tent(b, z, sand(z), rng.range(2.4, 3.6), rng.range(4, 5.6), b.pick(PARTY)); });
      spread(12, () => hotel(b, -112, false), 0.2); spread(8, () => lifeguard(b, -17), 0.2); spread(34, () => garland(b, -61, true), 0.1); spread(26, () => b.card(rng.range(-3, 3), rng.range(9, 26), -rng.range(10, 60), 4.8, 4.8, ART.balloons));
      crowd(2.2, 1, 6, party, 3); crowd(3, 8, 22, party); crowd(4.6, 24, 50, party); crowd(3, 61, 66, party); gulls(12);
      landmark(0.3, () => blimp(b, 58, -60, false, ART.big));
      afloat([() => boat(b, far(), [WHO.kid, WHO.ten, WHO.cap, WHO.girl], true), () => floatie(b, near(), WHO.ring, 5), () => floatie(b, far(), WHO.girl, 6), () => jetski(b, near(), WHO.guard, GRAPE), () => buoy(b, -24, true)], 0.66);
      skyline(b, [0.42, 0.24, 0.46], true);
    },
    penguin: () => {
      const snow = ['#f2f9ff', '#d3e8f8', '#e6f3ff'].map(hex), rock = ['#6f86a8', '#5a7196', '#8197b8'].map(hex);
      ground(b, { surf: [1, 1, 1], wet: hex('#a8cfe6'), sand: hex('#eef7ff'), wall: hex('#a9d8f2'), walk: hex('#dcefff'), plants: hex('#c4def2'), back: hex('#dbeaf8'), shade: hex('#a9c4e2') });
      for (const [az, w, h] of [[8, 900, 420], [19, 1300, 760], [33, 1100, 560], [47, 1500, 880], [64, 1200, 520]] as const) peak(b, az, 3300, w, h, hex('#5d77a6'), hex('#f4faff'));
      spread(26, () => hill(b, -rng.range(130, 240), rng.range(40, 80), rng.range(36, 96), rock, snow));
      spread(34, () => b.drum(0, -rng.range(66, 84), GROUND - 1, GROUND + rng.range(6, 17), rng.range(9, 17), rng.range(5, 9), [hex('#bfe4f8'), hex('#e6f6ff'), hex('#8fcaec')], 7));
      spread(36, () => igloo(b, -rng.range(28, 52))); for (const at of [0.2, 0.7]) landmark(at + rng.range(0, 0.1), () => lighthouse(b, -56, GROUND - 1, 26));
      // Pines carry snow.
      spread(56, () => { const z = -rng.range(50, 74), h = rng.range(7, 13), y = z < -60 ? GROUND : sand(z); for (let i = 0; i < 3; i++) b.drum(0, z, y + h * (0.1 + i * 0.26), y + h * (0.5 + i * 0.25), h * (0.30 - i * 0.07), 0, [hex('#2f7a68'), hex('#dff2ff'), hex('#256656')], 7); });
      spread(6, () => lifeguard(b, -17, RED, LAGOON, true), 0.2); spread(20, () => garland(b, -60, true), 0.1);
      const locals = [WHO.penguin, WHO.penguin2, WHO.penguin, WHO.penguin2, WHO.penguin, WHO.scarf, WHO.seal];
      crowd(2, 1, 6, locals, 2.7); crowd(2.6, 8, 22, locals, 2.6); crowd(4.4, 24, 50, locals, 2.6);
      landmark(0.4, () => blimp(b, 46, -40, true, ART.big)); gulls(10);
      afloat([
        () => iceberg(b, near() - 2, rng.range(3.4, 5), 0, [WHO.penguin, WHO.penguin2, WHO.penguin]), () => iceberg(b, far(), rng.range(5, 7), rng.range(6, 11), [WHO.penguin, WHO.seal, WHO.penguin2]), () => iceberg(b, near(), 3, 0, [WHO.seal]),
        () => iceberg(b, far(), 6, 7, [WHO.penguin2, WHO.scarf, WHO.penguin]), () => jetski(b, near(), WHO.penguin2, LAGOON), () => boat(b, far(), [WHO.scarf, WHO.penguin, WHO.scarf], true),
      ], 0.74);
    },
  };
  build[place.id]();
  return b;
}
