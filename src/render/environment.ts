import * as THREE from 'three';
import type { Tier } from '../config/quality.ts';
import { Rng } from '../core/rng.ts';
import { WAVE_CELERITY, type WaveState } from '../game/wave.ts';
import vert from '../shaders/coast.vert.glsl?raw';
import frag from '../shaders/coast.frag.glsl?raw';
import { SUN_DIR, withSky, type SharedUniforms } from './uniforms.ts';

type RGB = readonly [number, number, number];
/** How a vertex is placed: a prop at its own spot along the shore, a strip that follows the camera, or the far skyline. */
const PROP = 0, STRIP = 1, FAR = 2;

/** Metres of shore before the props repeat. Longer than a player rides in one wave, and hidden by haze at the far end. */
const PERIOD = 2400;
/** Shoreline distance from the crest as a wave starts, and the nearest it comes. */
const SHORE_FAR = 150, SHORE_NEAR = 88;

/**
 * z of the shoreline in the wave's frame. The wave really runs toward the beach, so the beach comes closer through a ride
 * and is far away again for the next one, behind the cut between waves. It slows before the end so that it never arrives.
 */
export function shoreZ(w: WaveState): number {
  const run = Math.max(0, w.t - 0.25) * WAVE_CELERITY, room = SHORE_FAR - SHORE_NEAR;
  return -(SHORE_FAR - room * (1 - Math.exp(-run / room)));
}

/** Height of the promenade. A little above life, so that the sand shows from a camera two metres above the sea. */
const GROUND = 6.5;
/** Height of the sand at a distance behind the shoreline. */
const sand = (z: number): number => 1.1 + ((-z - 11) / 49) * (GROUND - 1.9);

/** Pastel plaster, sunlit. Linear colour. */
const DECO: readonly RGB[] = [[0.86, 0.42, 0.40], [0.88, 0.62, 0.30], [0.36, 0.70, 0.62], [0.90, 0.80, 0.62], [0.80, 0.48, 0.60], [0.50, 0.68, 0.84], [0.92, 0.88, 0.80]];
const TOWER: readonly RGB[] = [[0.96, 0.94, 0.90], [0.94, 0.86, 0.78], [0.84, 0.92, 0.92], [0.96, 0.84, 0.80]];
/** Window strength that means a tower with a balcony round every floor. */
const BALCONY = 2;
const BRIGHT: readonly RGB[] = [[0.95, 0.20, 0.22], [0.98, 0.62, 0.08], [0.04, 0.56, 0.62], [0.92, 0.24, 0.50], [0.94, 0.90, 0.82]];

/** Collects triangles for one mesh. Sunlight is baked into the colours, since neither sun nor props ever turn. */
class Builder {
  pos: number[] = []; tint: number[] = []; base: number[] = []; wall: number[] = []; idx: number[] = [];
  x = 0; mode = PROP; phase = 0;

  private vertex(x: number, y: number, z: number, c: RGB, k: RGB, sway: number, u: number, v: number, windows: number): void {
    this.pos.push(x, y, z); this.tint.push(c[0] * k[0], c[1] * k[1], c[2] * k[2]);
    this.base.push(this.x, this.mode, sway, this.phase); this.wall.push(u, v, windows);
  }
  /** Sun plus sky for a face with this normal. */
  private light(nx: number, ny: number, nz: number): RGB {
    const l = Math.hypot(nx, ny, nz) || 1, d = Math.max(0, (nx * SUN_DIR.x + ny * SUN_DIR.y + nz * SUN_DIR.z) / l), up = 0.5 + (0.5 * ny) / l;
    return [0.36 + 0.10 * up + 1.35 * d, 0.36 + 0.14 * up + 1.02 * d, 0.46 + 0.18 * up + 0.66 * d];
  }
  /** Four corners in order round the face. */
  quad(p: readonly (readonly [number, number, number])[], c: RGB, n: readonly [number, number, number], sway: readonly number[] = [0, 0, 0, 0], uv: readonly number[] = [0, 0, 0, 0, 0, 0, 0, 0], windows = 0): void {
    const i = this.pos.length / 3, k = this.light(n[0], n[1], n[2]);
    for (let j = 0; j < 4; j++) { const q = p[j]!; this.vertex(q[0], q[1], q[2], c, k, sway[j]!, uv[j * 2]!, uv[j * 2 + 1]!, windows); }
    this.idx.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  /**
   * A shadow lying on the sand, away from the sun. It is what makes a prop stand on the beach and not hover over it.
   * Lifted a hand's width, which is all the depth buffer can tell apart from here.
   */
  shadow(x: number, z: number, wide: number, tall: number): void {
    const run = Math.min(9, tall / Math.tan(Math.asin(SUN_DIR.y))) / Math.hypot(SUN_DIR.x, SUN_DIR.z), dx = -SUN_DIR.x * run, dz = -SUN_DIR.z * run, h = wide / 2;
    const y0 = sand(z) + 0.2, y1 = sand(z + dz) + 0.2, i = this.pos.length / 3, c: RGB = [0.50, 0.40, 0.36], one: RGB = [1, 1, 1];
    // Wide along x and z both, so that a long shadow running down the beach still has a width.
    for (const [px, y, pz] of [[x - h, y0, z + h], [x + h, y0, z - h], [x + h + dx, y1, z - h + dz], [x - h + dx, y1, z + h + dz]] as const) this.vertex(px, y, pz, c, one, 0, 0, 0, 0);
    this.idx.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  /** The faces a rider can see: toward the camera, toward the sea, and the roof. */
  box(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, c: RGB, windows = 0): void {
    const w = x1 - x0, d = z1 - z0;
    this.quad([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], c, [0, 0, 1], undefined, [0, y0, w, y0, w, y1, 0, y1], windows);
    this.quad([[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], c, [-1, 0, 0], undefined, [0, y0, d, y0, d, y1, 0, y1], windows);
    this.quad([[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]], c, [0, 1, 0]);
  }
}

function palm(b: Builder, rng: Rng, x: number, z: number, ground: number, h: number): void {
  const lean = rng.range(-2.4, 2.4), trunk: RGB = [0.30, 0.20, 0.13];
  b.phase = rng.range(0, 6.28);
  const at = (k: number): number => x + lean * k * k, crown = x + lean;
  for (let i = 0; i < 2; i++) {
    const a = i / 2, c = (i + 1) / 2, ra = 0.34 - 0.12 * a, rc = 0.34 - 0.12 * c;
    b.quad([[at(a) - ra, ground + h * a, z], [at(a) + ra, ground + h * a, z], [at(c) + rc, ground + h * c, z], [at(c) - rc, ground + h * c, z]], trunk, [-0.5, 0, 1], [a * a, a * a, c * c, c * c]);
  }
  const n = 9, top = ground + h, spin = rng.range(0, 6);
  for (let i = 0; i < n; i++) {
    const a = spin + (i / n) * Math.PI * 2, cx = Math.cos(a), cz = Math.sin(a), l = rng.range(4.4, 6), wd = 0.8, up = rng.range(0.5, 1.5);
    const green: RGB = i % 3 === 0 ? [0.16, 0.34, 0.09] : [0.07, 0.23, 0.08];
    const m: [number, number, number] = [crown + cx * l * 0.55, top + up, z + cz * l * 0.55], tip: [number, number, number] = [crown + cx * l, top - rng.range(0.9, 2.2), z + cz * l];
    const sx = -cz * wd, sz = cx * wd;
    // Up from the crown, then drooping: two pieces, each a leaf that is widest in the middle.
    b.quad([[crown, top, z], [m[0] + sx, m[1] - 0.35, m[2] + sz], m, [m[0] - sx, m[1] - 0.35, m[2] - sz]], green, [cx, 1.4, cz], [1, 1.25, 1.25, 1.25]);
    b.quad([m, [m[0] + sx, m[1] - 0.35, m[2] + sz], tip, [m[0] - sx, m[1] - 0.35, m[2] - sz]], green, [cx, 0.8, cz], [1.25, 1.25, 1.7, 1.25]);
  }
  b.phase = 0;
}

/** Palms grow in groups of three: a tall one and two shorter ones leaning out. A group reads as palms from much further off than one does. */
function grove(b: Builder, rng: Rng, z: number, onSand: boolean): void {
  const tall = rng.range(15, 20);
  for (const [i, k] of [1, 0.78, 0.6].entries()) {
    const x = i === 0 ? 0 : (i === 1 ? -1 : 1) * rng.range(3, 5.5), at = z + rng.range(-2.5, 2.5), ground = onSand ? sand(at) : GROUND;
    palm(b, rng, x, at, ground, tall * k);
    if (onSand) b.shadow(x, at, 1.6, 4);
  }
}

/** A stepped beachfront hotel with a tall fin, the shape that says Art Deco from half a kilometre away. */
function hotel(b: Builder, rng: Rng, z: number): void {
  const w = rng.range(24, 44), h = rng.range(13, 30), d = 22, c = DECO[rng.int(0, DECO.length - 1)]!, trim: RGB = [0.95, 0.90, 0.82], g = GROUND;
  b.box(-w / 2, w / 2, g, g + h * 0.78, z - d, z, c, 1);
  b.box(-w * 0.34, w * 0.34, g + h * 0.78, g + h, z - d, z - 2, c, 1);
  b.box(-w / 2 - 0.4, w / 2 + 0.4, g + h * 0.78, g + h * 0.78 + 0.9, z - d, z + 0.5, trim);
  const f = rng.next() < 0.5 ? 0 : rng.range(-0.3, 0.3) * w;
  b.box(f - 1.8, f + 1.8, g, g + h * 1.28, z - 3, z + 1.4, trim);
}

function tower(b: Builder, rng: Rng, z: number): void {
  const w = rng.range(20, 34), h = rng.range(48, 118), c = TOWER[rng.int(0, TOWER.length - 1)]!, step = rng.next();
  b.box(-w / 2, w / 2, GROUND, h, z - 24, z, c, BALCONY);
  if (step > 0.4) b.box(-w * 0.3, w * 0.3, h, h + rng.range(6, 16), z - 20, z - 4, c, BALCONY);
}

function lifeguard(b: Builder, rng: Rng, z: number): void {
  const y = sand(z), i = rng.int(0, BRIGHT.length - 2), c = BRIGHT[i]!, d = BRIGHT[(i + 2) % 4]!, white: RGB = [0.95, 0.92, 0.86];
  b.shadow(0, z - 1.5, 5, 4);
  for (const [x, zz] of [[-1.9, 0], [1.9, 0], [-1.9, -3], [1.9, -3]] as const) b.box(x - 0.17, x + 0.17, y - 1, y + 2.2, z + zz - 0.17, z + zz + 0.17, white);
  b.box(-3.1, 3.1, y + 2.2, y + 2.5, z - 3.8, z + 1.4, white);
  b.box(-2, 2, y + 2.5, y + 5, z - 3.4, z - 0.2, c);
  b.box(-1.2, 1.2, y + 3.3, y + 4.4, z - 0.3, z - 0.1, [0.10, 0.20, 0.24]);
  // Hip roof with a wide brim, then the flag.
  const r = y + 5, o = 2.9;
  b.quad([[-o, r, z + 0.8], [o, r, z + 0.8], [0.6, r + 1.5, z - 1.8], [-0.6, r + 1.5, z - 1.8]], d, [0, 1, 0.8]);
  b.quad([[-o, r, z - 4.4], [-o, r, z + 0.8], [-0.6, r + 1.5, z - 1.8], [-0.6, r + 1.5, z - 1.8]], d, [-0.8, 1, 0]);
  b.box(2.55, 2.67, r - 2.5, r + 4, z + 0.5, z + 0.62, white);
  b.phase = 1;
  b.quad([[2.67, r + 2.7, z + 0.56], [4.9, r + 2.8, z + 0.56], [4.9, r + 3.9, z + 0.56], [2.67, r + 4, z + 0.56]], [0.95, 0.24, 0.16], [0, 0.4, 1], [0, 1.2, 1.2, 0]);
  b.phase = 0;
}

function umbrella(b: Builder, rng: Rng, z: number, ground: number): void {
  const c = BRIGHT[rng.int(0, BRIGHT.length - 1)]!, x = 0, r = 1.7, y = ground + 2.1, top = y + 0.75;
  b.shadow(-1.2, z - 0.4, 2.6, 1);
  for (let i = 0; i < 3; i++) {
    const a = Math.PI * (0.25 + i * 0.5), e = a + Math.PI / 2;
    b.quad([[x + Math.cos(a) * r, y, z + Math.sin(a) * r], [x + Math.cos(e) * r, y, z + Math.sin(e) * r], [x, top, z], [x, top, z]], i === 1 ? BRIGHT[4]! : c, [Math.cos(a + 0.8), 1, Math.sin(a + 0.8)]);
  }
}

function pier(b: Builder): void {
  const wood: RGB = [0.42, 0.29, 0.19], deck = GROUND + 0.6;
  // The shade under the deck, down the sand to the water.
  b.quad([[-7, sand(-11) + 0.2, -11], [1, sand(-11) + 0.2, -11], [1, sand(-58) + 0.2, -58], [-7, sand(-58) + 0.2, -58]], [0.34, 0.26, 0.20], [0, 1, 0]);
  b.box(-3.5, 3.5, deck, deck + 0.7, -64, 34, wood);
  b.box(-3.6, -3.4, deck + 0.7, deck + 1.7, -64, 34, [0.80, 0.74, 0.64]);
  for (let z = -46; z <= 34; z += 10) for (const x of [-3, 2.6]) b.box(x, x + 0.5, -2, deck, z - 0.5, z, [0.26, 0.19, 0.13]);
  b.box(-6, 6, deck, deck + 0.7, 22, 34, wood);
  b.box(-3.4, 3.4, deck + 0.7, deck + 4.2, 24, 31, [0.92, 0.84, 0.70]);
  b.quad([[-4.4, deck + 4.2, 32], [4.4, deck + 4.2, 32], [1, deck + 6.6, 27.5], [-1, deck + 6.6, 27.5]], [0.80, 0.26, 0.18], [0, 1, 0.6]);
  b.quad([[-4.4, deck + 4.2, 23], [-4.4, deck + 4.2, 32], [-1, deck + 6.6, 27.5], [-1, deck + 6.6, 27.5]], [0.80, 0.26, 0.18], [-0.6, 1, 0]);
}

/**
 * A sunlit Miami shore on the landward side: surf line, sand, boardwalk, palms, lifeguard towers, a pier, pastel hotels,
 * beachfront towers, and a hazy skyline behind. One mesh, one draw call, no textures.
 *
 * Props have a fixed place along the shore (x never moves in the wave's frame), so they pass by as the rider travels.
 * shoreZ() brings the whole beach closer at the speed of the wave.
 */
export class Environment {
  readonly mesh: THREE.Mesh;
  private mat: THREE.ShaderMaterial;
  private shore = { value: -SHORE_FAR };
  private time = { value: 0 };

  constructor(u: SharedUniforms, tier: Tier) {
    const b = new Builder(), rng = new Rng(305), few = tier === 'potato' ? 0.55 : tier === 'low' ? 0.8 : 1;
    const spread = (count: number, make: (i: number) => void, jitter = 0.35): void => {
      const n = Math.max(1, Math.round(count * few));
      for (let i = 0; i < n; i++) { b.x = ((i + 0.5 + rng.range(-jitter, jitter)) / n) * PERIOD; make(i); }
      b.x = 0;
    };
    this.strips(b);
    b.mode = PROP;
    spread(42, () => hotel(b, rng, -88 - rng.range(0, 14)), 0.12);
    spread(34, () => tower(b, rng, -165 - rng.range(0, 150)));
    spread(32, () => grove(b, rng, -rng.range(62, 77), false));
    spread(9, () => grove(b, rng, -rng.range(32, 52), true));
    spread(8, () => lifeguard(b, rng, -21));
    spread(70, () => { const z = -rng.range(20, 50); umbrella(b, rng, z, sand(z)); });
    b.x = 640; pier(b); b.x = 0;
    this.skyline(b, rng);

    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(b.pos, 3));
    g.setAttribute('aTint', new THREE.Float32BufferAttribute(b.tint, 3));
    g.setAttribute('aBase', new THREE.Float32BufferAttribute(b.base, 4));
    g.setAttribute('aWall', new THREE.Float32BufferAttribute(b.wall, 3));
    g.setIndex(b.idx);
    this.mat = new THREE.ShaderMaterial({
      vertexShader: vert, fragmentShader: withSky(frag), defines: { PERIOD: PERIOD.toFixed(1) },
      uniforms: { uSun: u.uSun, uShore: this.shore, uTime: this.time }, side: THREE.DoubleSide,
    });
    this.mesh = new THREE.Mesh(g, this.mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 8;
  }

  /** Sand, surf and boardwalk look the same all the way along, so they follow the camera and never need to repeat. */
  private strips(b: Builder): void {
    b.mode = STRIP;
    const xs = [-500, -200, -80, 0, 60, 120, 190, 270, 360, 470, 600, 780, 1000, 1400, 2000, 3200, 6500];
    const rows: ReadonlyArray<readonly [number, number, number, number, RGB, number]> = [
      // z0, y0, z1, y1, colour, swash
      [6, 0.02, -3, 0.5, [1.0, 1.0, 0.98], 1], // the last of the surf
      [-3, 0.48, -11, 1.1, [0.58, 0.47, 0.34], 0.6], // wet sand
      [-11, 1.1, -60, GROUND - 0.8, [0.93, 0.78, 0.55], 0],
      [-60, GROUND - 0.8, -60.2, GROUND + 0.6, [0.95, 0.80, 0.70], 0], // sea wall
      [-60.2, GROUND + 0.6, -72, GROUND + 0.6, [0.60, 0.40, 0.28], 0], // boardwalk
      [-72, GROUND, -86, GROUND + 0.6, [0.16, 0.36, 0.14], 0], // planting
      [-86, GROUND, -420, GROUND, [0.44, 0.42, 0.38], 0],
    ];
    for (const [z0, y0, z1, y1, c, swash] of rows) for (let i = 0; i < xs.length - 1; i++) {
      const a = xs[i]!, e = xs[i + 1]!, n = [0, Math.abs(z0 - z1), y1 - y0] as const;
      const back = swash === 1 ? 0.6 : 0;
      b.quad([[a, y0, z0], [e, y0, z0], [e, y1, z1], [a, y1, z1]], c, n, [swash, swash, back, back]);
    }
  }

  /** Downtown, several kilometres off. Too far to show parallax, so it keeps its distance from the camera. */
  private skyline(b: Builder, rng: Rng): void {
    b.mode = FAR;
    const D = Math.PI / 180;
    for (let i = 0; i < 46; i++) {
      const a = -(4 + 62 * ((i + rng.next()) / 46)) * D, r = 3600 + rng.range(0, 700), cluster = 0.35 + 0.65 * Math.exp(-Math.pow((a / D + 24) / 13, 2));
      const h = rng.range(90, 330) * cluster, w = rng.range(34, 70), x = Math.cos(a) * r, z = Math.sin(a) * r;
      const c: RGB = [0.50, 0.55, 0.66], k = Math.sin(a) * w, q = Math.cos(a) * w;
      b.quad([[x + k, 0, z - q], [x - k, 0, z + q], [x - k, h, z + q], [x + k, h, z - q]], c, [-0.2, 0, 1]);
      if (rng.next() < 0.3) b.quad([[x + k * 0.1, h, z - q * 0.1], [x - k * 0.1, h, z + q * 0.1], [x - k * 0.02, h * 1.3, z + q * 0.02], [x + k * 0.02, h * 1.3, z - q * 0.02]], c, [-0.2, 0, 1]);
    }
  }

  update(w: WaveState, time: number): void { this.shore.value = shoreZ(w); this.time.value = time; }
  dispose(): void { this.mesh.geometry.dispose(); this.mat.dispose(); }
}
