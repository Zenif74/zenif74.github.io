import * as THREE from 'three';
import { Rng } from '../core/rng.ts';

/** One tiling RGBA texture for everything: rg = slope, b = soft noise, a = foam lace. */
export function makeNoiseTexture(size: number, anisotropy: number): THREE.DataTexture {
  const rng = new Rng(90210);
  const n = size * size;
  const height = new Float32Array(n), gradX = new Float32Array(n), gradY = new Float32Array(n);
  const soft = new Float32Array(n);
  const addOctave = (out: Float32Array, cells: number, amp: number): void => {
    const g = new Float32Array(cells * cells);
    for (let i = 0; i < g.length; i++) g[i] = rng.next();
    const k = cells / size;
    // Offset each octave so their lattice lines never pile up on the tile edge.
    const ox = Math.floor(rng.next() * size), oy = Math.floor(rng.next() * size);
    for (let y = 0; y < size; y++) {
      const fy = ((y + oy) % size) * k, y0 = Math.floor(fy), ty = fy - y0, sy = ty * ty * (3 - 2 * ty);
      const r0 = (y0 % cells) * cells, r1 = ((y0 + 1) % cells) * cells;
      for (let x = 0; x < size; x++) {
        const fx = ((x + ox) % size) * k, x0 = Math.floor(fx), tx = fx - x0, sx = tx * tx * (3 - 2 * tx);
        const c0 = x0 % cells, c1 = (x0 + 1) % cells;
        const a = g[r0 + c0]! + (g[r0 + c1]! - g[r0 + c0]!) * sx;
        const b = g[r1 + c0]! + (g[r1 + c1]! - g[r1 + c0]!) * sx;
        out[y * size + x]! += (a + (b - a) * sy - 0.5) * amp;
      }
    }
  };
  // Ripples: random plane waves with whole-number frequencies, so height and slope tile exactly.
  const WAVES = 72, TAU = Math.PI * 2;
  const row = new Float32Array(size * 2), rms = [0, 0];
  for (let i = 0; i < WAVES; i++) {
    const f = 3 * Math.pow(size / 9 / 3, Math.pow((i + 0.5) / WAVES, 0.85));
    // Loosely aligned with the wind, never fully regular.
    const dir = Math.PI / 2 + (rng.next() + rng.next() - 1) * 1.75;
    const kx = Math.round(Math.cos(dir) * f), ky = Math.round(Math.sin(dir) * f), k = Math.hypot(kx, ky);
    if (k === 0) continue;
    const amp = Math.pow(k, -1.22) * (0.6 + 0.8 * rng.next()), ph = rng.next() * TAU;
    for (let x = 0; x < size; x++) { const a = (kx * x * TAU) / size + ph; row[x * 2] = Math.sin(a); row[x * 2 + 1] = Math.cos(a); }
    for (let y = 0; y < size; y++) {
      const b = (ky * y * TAU) / size, sb = Math.sin(b), cb = Math.cos(b), o = y * size;
      for (let x = 0; x < size; x++) {
        const sa = row[x * 2]!, ca = row[x * 2 + 1]!, co = (ca * cb - sa * sb) * amp;
        height[o + x]! += (sa * cb + ca * sb) * amp;
        gradX[o + x]! += co * kx; gradY[o + x]! += co * ky;
      }
    }
  }
  for (let i = 0; i < n; i++) { rms[0]! += gradX[i]! ** 2; rms[1]! += gradY[i]! ** 2; }
  for (const [c, a] of [[4, 1], [9, 0.55], [18, 0.3], [37, 0.16], [71, 0.08]] as const) addOctave(soft, c, a);

  // Worley distance, tiled. Thin bright walls between cells look like foam lace.
  const lace = new Float32Array(n);
  const addCells = (cells: number, amp: number): void => {
    const px = new Float32Array(cells * cells), py = new Float32Array(cells * cells);
    for (let i = 0; i < px.length; i++) { px[i] = rng.next(); py[i] = rng.next(); }
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const i = y * size + x;
      const u = (x / size) * cells + soft[i]! * 1.1, v = (y / size) * cells + height[i]! * 0.7;
      const cx = Math.floor(u), cy = Math.floor(v);
      let d1 = 9, d2 = 9;
      for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) {
        const gx = cx + ox, gy = cy + oy;
        const j = (((gy % cells) + cells) % cells) * cells + (((gx % cells) + cells) % cells);
        const dx = gx + px[j]! - u, dy = gy + py[j]! - v, d = dx * dx + dy * dy;
        if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d;
      }
      const wall = 1 - Math.min(1, (Math.sqrt(d2) - Math.sqrt(d1)) * 2.3);
      lace[i]! += wall * wall * amp;
    }
  };
  addCells(9, 0.5); addCells(21, 0.33); addCells(43, 0.17);

  const data = new Uint8Array(n * 4);
  let lo = Infinity, hi = -Infinity;
  for (let i = 0; i < n; i++) { const s = soft[i]!; if (s < lo) lo = s; if (s > hi) hi = s; }
  const gain = 0.17 / Math.sqrt((rms[0]! + rms[1]!) / (2 * n));
  const byte = (f: number): number => Math.max(0, Math.min(255, Math.round(f * 255)));
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = y * size + x;
    data[i * 4] = byte(0.5 + gradX[i]! * gain);
    data[i * 4 + 1] = byte(0.5 + gradY[i]! * gain);
    data[i * 4 + 2] = byte((soft[i]! - lo) / (hi - lo));
    data[i * 4 + 3] = byte(Math.min(1, lace[i]! * 1.15));
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}
