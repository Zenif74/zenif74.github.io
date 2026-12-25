import type { Palette, RGB } from '../../config/places.ts';
import type { Rng } from '../../core/rng.ts';
import { SUN_DIR } from '../uniforms.ts';

export type P3 = readonly [number, number, number];
/**
 * How a vertex is placed. A prop stands at its own spot along the shore, a strip follows the camera, the far things keep their
 * distance, a float rides the water between the wave and the beach, a wheel turns about its hub, and a drifter flies along.
 */
export const PROP = 0, STRIP = 1, FAR = 2, FLOAT = 3, WHEEL = 4, DRIFT = 5;
/** What a face is made of, in the last number of aWall. */
export const PLAIN = 0, WINDOWS = 1, BALCONY = 2, GLOW = -1, BULBS = -2, FLOW = -3;

/** Metres of shore before it repeats. Longer than anybody rides in one wave, and hidden by haze at the far end. */
export const PERIOD = 1600;
/** The same for what floats in front of it. */
export const AFLOAT = 416;
/** Water is dealt out in berths this long. All that floats in one berth rocks together, so a crew stays on its deck. */
export const BERTH = 16;

/** Height of the promenade. A little above life, so that the sand shows from a camera two metres above the sea. */
export const GROUND = 6.5;
/** Height of the sand at a distance behind the shoreline. */
export const sand = (z: number): number => (z > -11 ? 0.5 + Math.max(0, -z - 3) * 0.075 : 1.1 + ((-Math.max(z, -60) - 11) / 49) * (GROUND - 1.9));

/** Linear colour from the hex a painter would write. */
export const hex = (h: string): RGB => [1, 3, 5].map((i) => Math.pow(parseInt(h.slice(i, i + 2), 16) / 255, 2.2)) as unknown as RGB;
export const mul = (c: RGB, k: number): RGB => [c[0] * k, c[1] * k, c[2] * k];
export const PINK = hex('#ff4f7b'), MANGO = hex('#ffb21e'), LAGOON = hex('#12c9c0'), GRAPE = hex('#7a3ff2'), FOAM = hex('#fff8ec'), RED = hex('#f23a30'), SKY = hex('#3aa0ff'), LIME = hex('#9be03a');
export const PARTY: readonly RGB[] = [PINK, MANGO, LAGOON, GRAPE, RED, SKY, LIME];

/** Everybody and everything that is a picture on a card. Turned into one more draw call by crowd.ts. */
export interface Card { x: number; y: number; z: number; mode: number; w: number; h: number; phase: number; kind: number; uv: readonly [number, number, number, number] }
export const FAN = 0, STILL = 1, FIREWORK = 2, NEON = 3, BIRD = 4;
/** People by what they do, in the order tools/crowd-art.ts draws them. */
export const WHO = { girl: 0, cap: 1, ten: 2, heart: 3, film: 4, kid: 5, finger: 6, ring: 7, guard: 8, dj: 9, rave: 10, flower: 11, scarf: 12, penguin: 13, penguin2: 14, seal: 15 } as const;
const cell = (x: number, y: number, w: number, h: number): Card['uv'] => [x / 1024, 1 - (y + h) / 1024, w / 1024, h / 1024];
export const ART = {
  jam: cell(0, 769, 512, 62), big: cell(512, 769, 512, 62), barrel: cell(0, 833, 512, 62), night: cell(512, 833, 512, 62),
  flamingo: cell(0, 896, 128, 128), palm: cell(128, 896, 128, 128), burst: cell(256, 896, 128, 128), burst2: cell(384, 896, 128, 128), balloons: cell(512, 896, 128, 128), floatie: cell(640, 896, 128, 128), gull: cell(768, 896, 128, 128),
} as const;

/** Collects triangles for one mesh, and cards. Sunlight is baked into the colours, since neither sun nor props ever turn. */
/** How crowded and built up a place is on each tier. */
export const FEW = { potato: 0.42, low: 0.7, mid: 1, high: 1.25 } as const;

export class Builder {
  pos: number[] = []; tint: number[] = []; base: number[] = []; wall: number[] = []; idx: number[] = [];
  cards: Card[] = [];
  x = 0; mode = PROP; phase = 0;
  /** A card is two. */
  get triangles(): number { return this.idx.length / 3 + this.cards.length * 2; }
  readonly rng: Rng;
  private sun: RGB;
  private amb: RGB;
  constructor(rng: Rng, look: Palette) { this.rng = rng; this.sun = look.propSun; this.amb = look.propAmbient; }

  pick<T>(v: readonly T[]): T { return v[this.rng.int(0, v.length - 1)]!; }

  private vertex(x: number, y: number, z: number, c: RGB, k: RGB, sway: number, u: number, v: number, made: number): void {
    this.pos.push(x, y, z); this.tint.push(c[0] * k[0], c[1] * k[1], c[2] * k[2]);
    this.base.push(this.x, this.mode, sway, this.phase); this.wall.push(u, v, made);
  }
  /** Sun plus sky for a face with this normal. */
  private light(nx: number, ny: number, nz: number): RGB {
    const l = Math.hypot(nx, ny, nz) || 1, d = Math.max(0, (nx * SUN_DIR.x + ny * SUN_DIR.y + nz * SUN_DIR.z) / l), up = 1.05 + (0.2 * ny) / l;
    return [this.amb[0] * up + this.sun[0] * d, this.amb[1] * up + this.sun[1] * d, this.amb[2] * up + this.sun[2] * d];
  }
  /** Four corners in order round the face. Something that glows takes no light from outside. */
  quad(p: readonly P3[], c: RGB, n: P3, sway: readonly number[] = [0, 0, 0, 0], uv: readonly number[] = [0, 0, 0, 0, 0, 0, 0, 0], made = PLAIN): void {
    const i = this.pos.length / 3, k: RGB = made < 0 ? [1.35, 1.35, 1.35] : this.light(n[0], n[1], n[2]);
    for (let j = 0; j < 4; j++) { const q = p[j]!; this.vertex(q[0], q[1], q[2], c, k, sway[j]!, uv[j * 2]!, uv[j * 2 + 1]!, made); }
    this.idx.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  tri(a: P3, b: P3, c: P3, col: RGB, n: P3, made = PLAIN): void {
    const i = this.pos.length / 3, k: RGB = made < 0 ? [1.35, 1.35, 1.35] : this.light(n[0], n[1], n[2]);
    for (const q of [a, b, c]) this.vertex(q[0], q[1], q[2], col, k, 0, 0, q[1], made);
    this.idx.push(i, i + 1, i + 2);
  }
  /**
   * A shadow lying on the sand, away from the sun. It is what makes a prop stand on the beach and not hover over it.
   * Lifted a hand's width, which is all the depth buffer can tell apart from here.
   */
  shadow(x: number, z: number, wide: number, tall: number): void {
    const run = Math.min(9, tall / Math.tan(Math.asin(SUN_DIR.y))) / Math.hypot(SUN_DIR.x, SUN_DIR.z), dx = -SUN_DIR.x * run, dz = -SUN_DIR.z * run, h = wide / 2;
    const y0 = sand(z) + 0.2, y1 = sand(z + dz) + 0.2, i = this.pos.length / 3, c: RGB = this.dark, one: RGB = [1, 1, 1];
    // Wide along x and z both, so that a long shadow running down the beach still has a width.
    for (const [px, y, pz] of [[x - h, y0, z + h], [x + h, y0, z - h], [x + h + dx, y1, z - h + dz], [x - h + dx, y1, z + h + dz]] as const) this.vertex(px, y, pz, c, one, 0, 0, 0, 0);
    this.idx.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  /** Colour of shade on this beach. */
  dark: RGB = [0.50, 0.40, 0.36];

  /** The faces a rider can see: toward the camera, toward the sea, and the roof. */
  box(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, c: RGB, made = PLAIN): void {
    const w = x1 - x0, d = z1 - z0;
    this.quad([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], c, [0, 0, 1], undefined, [0, y0, w, y0, w, y1, 0, y1], made);
    this.quad([[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], c, [-1, 0, 0], undefined, [0, y0, d, y0, d, y1, 0, y1], made);
    this.quad([[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]], c, [0, 1, 0], undefined, undefined, made < 0 ? made : PLAIN);
  }
  /** A ring of sides that can narrow: a drum, a cone, a roof, a rock. Colours take turns, which makes stripes. Only the seen half is built. */
  drum(cx: number, cz: number, y0: number, y1: number, r0: number, r1: number, cols: readonly RGB[], sides = 8, made = PLAIN): void {
    for (let i = 0; i < sides; i++) {
      const a = -0.35 + (i / sides) * Math.PI * 2, e = -0.35 + ((i + 1) / sides) * Math.PI * 2, m = (a + e) / 2;
      // Away from both the camera and the sea.
      if (Math.cos(m) > 0.35 && Math.sin(m) < 0.1) continue;
      const n: P3 = [Math.cos(m) * (y1 - y0), r0 - r1, Math.sin(m) * (y1 - y0)], ca = Math.cos(a), sa = Math.sin(a), ce = Math.cos(e), se = Math.sin(e), c = cols[i % cols.length]!;
      if (r1 < 0.01) this.tri([cx + ca * r0, y0, cz + sa * r0], [cx + ce * r0, y0, cz + se * r0], [cx, y1, cz], c, n, made);
      else this.quad([[cx + ca * r0, y0, cz + sa * r0], [cx + ce * r0, y0, cz + se * r0], [cx + ce * r1, y1, cz + se * r1], [cx + ca * r1, y1, cz + sa * r1]], c, n, undefined, [i * 2, y0, i * 2 + 2, y0, i * 2 + 2, y1, i * 2, y1], made);
    }
  }
  /** Something round, from a stack of drums. */
  ball(cx: number, cy: number, cz: number, rx: number, ry: number, cols: readonly RGB[], sides = 8, rows = 4): void {
    for (let j = 0; j < rows; j++) {
      const a = -Math.PI / 2 + (j / rows) * Math.PI, e = -Math.PI / 2 + ((j + 1) / rows) * Math.PI;
      this.drum(cx, cz, cy + Math.sin(a) * ry, cy + Math.sin(e) * ry, Math.max(0.02, Math.cos(a) * rx), j === rows - 1 ? 0 : Math.cos(e) * rx, cols, sides);
    }
  }
  /** Bulbs or flags on a line that sags between two points. */
  string(a: P3, b: P3, n: number, sag: number, size: number, made: number): void {
    for (let i = 0; i < n; i++) {
      const k = (i + 0.5) / n, x = a[0] + (b[0] - a[0]) * k, y = a[1] + (b[1] - a[1]) * k - sag * 4 * k * (1 - k), z = a[2] + (b[2] - a[2]) * k, c = PARTY[i % PARTY.length]!;
      if (made === BULBS) this.quad([[x - size, y, z - size], [x, y - size, z], [x + size, y, z + size], [x, y + size, z]], c, [-1, 0, 1], undefined, [i * 0.25, 0, i * 0.25, 0, i * 0.25, 0, i * 0.25, 0], BULBS);
      else this.tri([x - size, y, z - size], [x + size, y, z + size], [x, y - size * 2, z], c, [-0.6, 0.2, 0.8]);
    }
  }

  card(x: number, y: number, z: number, w: number, h: number, uv: Card['uv'], kind = STILL): void {
    this.cards.push({ x: this.x + x, y, z, mode: this.mode, w, h, phase: this.rng.range(0, 6.28), kind, uv });
  }
  /** One fan, a little larger than life so that a face can be seen from the wave. */
  fan(who: number, x: number, y: number, z: number, size = 2.9): void {
    const n = who * 2, h = size * this.rng.range(0.92, 1.08);
    this.card(x, y, z, h * (2 / 3), h, cell((n % 8) * 128, Math.floor(n / 8) * 192, 128, 192), FAN);
  }
}
