import { writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { glyphs, PEN, type Pt, type Stroke } from './letters.ts';

/**
 * Builds the game's own font from the skeletons in letters.ts: `npx tsx tools/font.ts` writes src/assets/bombora.woff.
 * Every stroke becomes one outline. Outlines run the same way round, so where they overlap the letter stays solid.
 */
const SKEW = 0.07, UP = 780, DOWN = -220;

/** The outline of a fat stroke: along one side, round the end, back along the other. A closed one gives a rim and a hole. */
function outline({ pts, closed }: Stroke): Pt[][] {
  const k = PEN.x / PEN.y, R = PEN.x, v = pts.map(([x, y]) => [x, y * k] as const), n = v.length, out: Pt[][] = [];
  const back = (q: Pt[]): Pt[] => q.map(([x, y]) => [Math.round(x + (y / k) * SKEW), Math.round(y / k)] as const);
  if (n === 1) { const [x, y] = v[0]!; return [back(Array.from({ length: 20 }, (_, i) => { const a = (-i / 20) * Math.PI * 2; return [x + R * 1.06 * Math.cos(a), y + R * 1.06 * Math.sin(a)] as const; }))]; }
  const dir = (i: number): Pt => {
    const a = v[closed ? (i - 1 + n) % n : Math.max(0, i - 1)]!, b = v[closed ? (i + 1) % n : Math.min(n - 1, i + 1)]!, l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
  };
  const side = (i: number, s: number): Pt => { const d = dir(i), q = v[i]!; return [q[0] - d[1] * R * s, q[1] + d[0] * R * s]; };
  const all = v.map((_, i) => i), left = all.map((i) => side(i, 1)), right = all.map((i) => side(i, -1));
  // Rings are drawn counter-clockwise: the right side is the rim. TrueType fills what runs clockwise.
  if (closed) return [back(right.reverse()), back(left)];
  const cap = (i: number, s: number): Pt[] => { const d = dir(i), a0 = Math.atan2(d[0] * s, -d[1] * s); return [1, 2, 3, 4, 5, 6, 7].map((j) => { const a = a0 - (j / 8) * Math.PI; return [v[i]![0] + R * Math.cos(a), v[i]![1] + R * Math.sin(a)] as const; }); };
  out.push(back([...left, ...cap(n - 1, 1), ...right.reverse(), ...cap(0, -1)]));
  return out;
}

const u16 = (...v: number[]): Buffer => { const b = Buffer.alloc(v.length * 2); v.forEach((x, i) => b.writeUInt16BE(x & 0xffff, i * 2)); return b; };
const u32 = (...v: number[]): Buffer => { const b = Buffer.alloc(v.length * 4); v.forEach((x, i) => b.writeUInt32BE(x >>> 0, i * 4)); return b; };
const pad = (b: Buffer): Buffer => (b.length % 4 ? Buffer.concat([b, Buffer.alloc(4 - (b.length % 4))]) : b);

interface Shape { data: Buffer; advance: number; lsb: number; box: [number, number, number, number]; points: number; contours: number }
function shape(contours: Pt[][], advance: number): Shape {
  const pts = contours.flat();
  if (!pts.length) return { data: Buffer.alloc(0), advance, lsb: 0, box: [0, 0, 0, 0], points: 0, contours: 0 };
  const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]), box: Shape['box'] = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  let end = -1;
  const ends = contours.map((c) => (end += c.length)), flags: number[] = [], dx: Buffer[] = [], dy: Buffer[] = [];
  let px = 0, py = 0;
  pts.forEach(([x, y], i) => {
    // On the curve, and for the first point: these outlines overlap on purpose.
    let f = 1 | (i === 0 ? 0x40 : 0);
    const a = x - px, b = y - py; px = x; py = y;
    if (a === 0) f |= 16; else if (Math.abs(a) < 256) { f |= 2 | (a > 0 ? 16 : 0); dx.push(Buffer.from([Math.abs(a)])); } else dx.push(u16(a));
    if (b === 0) f |= 32; else if (Math.abs(b) < 256) { f |= 4 | (b > 0 ? 32 : 0); dy.push(Buffer.from([Math.abs(b)])); } else dy.push(u16(b));
    flags.push(f);
  });
  return { data: pad(Buffer.concat([u16(contours.length, ...box), u16(...ends), u16(0), Buffer.from(flags), ...dx, ...dy])), advance, lsb: box[0], box, points: pts.length, contours: contours.length };
}

const set = glyphs(), chars = Object.keys(set).sort((a, b) => a.codePointAt(0)! - b.codePointAt(0)!);
const GAP = 46;
const shapes: Shape[] = [shape([[[60, 0], [60, 700], [440, 700], [440, 0]]], 500), ...chars.map((c) => {
  const g = set[c]!;
  return shape(g.strokes.flatMap(outline).map((q) => q.map(([x, y]) => [x + GAP / 2, y] as const)), g.width + GAP);
})];

const cmap = ((): Buffer => {
  const segs = chars.map((c, i) => ({ code: c.codePointAt(0)!, delta: i + 1 - c.codePointAt(0)! })), n = segs.length + 1, e = Math.floor(Math.log2(n)), range = 2 ** e * 2;
  const body = Buffer.concat([u16(n * 2, range, e, n * 2 - range), u16(...segs.map((s) => s.code), 0xffff), u16(0), u16(...segs.map((s) => s.code), 0xffff), u16(...segs.map((s) => s.delta), 1), u16(...Array(n).fill(0))]);
  return Buffer.concat([u16(0, 1), u16(3, 1), u32(12), u16(4, body.length + 6, 0), body]);
})();
const real = shapes.filter((s) => s.points), maxAdv = Math.max(...shapes.map((s) => s.advance));
const min = (i: number): number => Math.min(...real.map((s) => s.box[i]!)), max = (i: number): number => Math.max(...real.map((s) => s.box[i]!));
let at = 0;
const loca = u32(...shapes.map((s) => { const o = at; at += s.data.length; return o; }), at);
const name = ((): Buffer => {
  const rows = [[1, 'Bombora'], [2, 'Regular'], [3, 'Bombora 1'], [4, 'Bombora'], [5, 'Version 1.0'], [6, 'Bombora']] as const, text = rows.map(([, t]) => u16(...[...t].map((c) => c.charCodeAt(0))));
  let o = 0;
  return Buffer.concat([u16(0, rows.length, 6 + rows.length * 12), ...rows.map(([id], i) => { const r = u16(3, 1, 0x409, id, text[i]!.length, o); o += text[i]!.length; return r; }), ...text]);
})();
const tables: Record<string, Buffer> = {
  'OS/2': Buffer.concat([u16(4, 560, 800, 5, 0, 650, 600, 0, 75, 650, 600, 0, 350, 60, 300, 0), Buffer.alloc(10), u32(1, 0, 0, 0), Buffer.from('BOMB'), u16(0x40, 32, 0x2212, UP, DOWN, 0, UP, -DOWN), u32(1, 0), u16(515, 700, 0, 32, 1)]),
  cmap, glyf: Buffer.concat(shapes.map((s) => s.data)),
  head: Buffer.concat([u32(0x10000, 0x10000, 0, 0x5f0f3cf5), u16(3, 1000), u32(0, 0, 0, 0), u16(min(0), min(1), max(2), max(3), 0, 8, 2, 1, 0)]),
  hhea: Buffer.concat([u32(0x10000), u16(UP, DOWN, 0, maxAdv, min(0), Math.min(...real.map((s) => s.advance - s.box[2])), max(2), 1, 0, 0, 0, 0, 0, 0, 0, shapes.length)]),
  hmtx: u16(...shapes.flatMap((s) => [s.advance, s.lsb])), loca,
  maxp: Buffer.concat([u32(0x10000), u16(shapes.length, Math.max(...shapes.map((s) => s.points)), Math.max(...shapes.map((s) => s.contours)), 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0)]),
  name, post: Buffer.concat([u32(0x30000, 0), u16(-100, 60), u32(0, 0, 0, 0, 0)]),
};

const sum = (b: Buffer): number => { let s = 0; const q = pad(b); for (let i = 0; i < q.length; i += 4) s = (s + q.readUInt32BE(i)) >>> 0; return s; };
const tags = Object.keys(tables).sort(), n = tags.length, e = Math.floor(Math.log2(n));
// The checksum of the whole font goes into head, worked out with its own place left at zero.
let off = 12 + n * 16;
const dir = Buffer.concat([u32(0x10000), u16(n, 2 ** e * 16, e, n * 16 - 2 ** e * 16), ...tags.map((t) => { const b = tables[t]!, r = Buffer.concat([Buffer.from(t.padEnd(4)), u32(sum(b), off, b.length)]); off += pad(b).length; return r; })]);
const total = (sum(dir) + tags.reduce((a, t) => a + sum(tables[t]!), 0)) >>> 0, headSum = sum(tables['head']!);
tables['head']!.writeUInt32BE((0xb1b0afba - total) >>> 0, 8);

let wo = 44 + n * 20;
const packed = tags.map((t) => { const raw = tables[t]!, z = deflateSync(raw, { level: 9 }); return { t, raw, body: z.length < raw.length ? z : raw }; });
const wdir = packed.map(({ t, raw, body }) => { const r = Buffer.concat([Buffer.from(t.padEnd(4)), u32(wo, body.length, raw.length, t === 'head' ? headSum : sum(raw))]); wo += pad(body).length; return r; });
const woff = Buffer.concat([Buffer.from('wOFF'), u32(0x10000, wo), u16(n, 0), u32(off), u16(1, 0), u32(0, 0, 0, 0, 0), ...wdir, ...packed.map((q) => pad(q.body))]);
writeFileSync('src/assets/bombora.woff', woff);
console.log(`src/assets/bombora.woff: ${chars.length} letters, ${(woff.length / 1024).toFixed(1)} kB`);
