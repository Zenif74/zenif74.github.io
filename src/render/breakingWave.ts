import * as THREE from 'three';
import type { TierConfig } from '../config/quality.ts';
import vert from '../shaders/breaking.vert.glsl?raw';
import frag from '../shaders/water.frag.glsl?raw';
import fringeVert from '../shaders/fringe.vert.glsl?raw';
import fringeFrag from '../shaders/fringe.frag.glsl?raw';
import { waterDefines, withBoth, withProfile, withSky, type SharedUniforms } from './uniforms.ts';

/** Where the parts of the cross-section meet. The same numbers as in profile.glsl; the tip of the lip is halfway along the second part. */
const JOINTS = [0, 0.20, 0.37, 0.54, 0.86, 1] as const;

/**
 * Rows of the cross-section, spread evenly but always with one on each joint. Without that, a coarse sheet steps over
 * the tip of the lip and draws it as a flat fold.
 */
export function profileRows(nv: number): Float32Array {
  const out = new Float32Array(nv + 1);
  const at = JOINTS.map((v) => Math.round(v * nv));
  for (let s = 0; s < JOINTS.length - 1; s++) {
    const a = at[s]!, b = at[s + 1]!;
    for (let j = a; j <= b; j++) out[j] = JOINTS[s]! + ((JOINTS[s + 1]! - JOINTS[s]!) * (j - a)) / Math.max(1, b - a);
  }
  return out;
}

/** Share of the sheet's columns where the lip can be thrown. */
const FRINGE_FROM = 0.05, FRINGE_TO = 0.66, FRINGE_ROWS = 5;

/** The hero wave: a swept sheet whose cross-section unfolds into a thrown lip and a tube, and the torn edge of that lip. */
export class BreakingWave {
  readonly mesh: THREE.Mesh;
  readonly fringe: THREE.Mesh;
  private mat: THREE.ShaderMaterial;
  private fringeMat: THREE.ShaderMaterial;
  private time = { value: 0 };

  constructor(cfg: TierConfig, u: SharedUniforms) {
    const nx = cfg.heroX, rows = profileRows(cfg.heroV);
    this.mat = new THREE.ShaderMaterial({
      vertexShader: withProfile(vert), fragmentShader: withBoth(frag), defines: waterDefines(cfg),
      uniforms: { ...u }, side: THREE.DoubleSide,
    });
    this.mesh = new THREE.Mesh(BreakingWave.sheet(0, nx, nx, rows), this.mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 4;

    // The same columns as the sheet, so the two never drift apart between vertices.
    const across = new Float32Array(FRINGE_ROWS + 1).map((_, i) => i / FRINGE_ROWS);
    this.fringeMat = new THREE.ShaderMaterial({
      vertexShader: withProfile(fringeVert), fragmentShader: withSky(fringeFrag), defines: { CHOP_N: cfg.chop },
      uniforms: { ...u, uTime: this.time }, side: THREE.DoubleSide, transparent: true, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4,
    });
    this.fringe = new THREE.Mesh(BreakingWave.sheet(Math.floor(nx * FRINGE_FROM), Math.ceil(nx * FRINGE_TO), nx, across), this.fringeMat);
    this.fringe.frustumCulled = false;
    this.fringe.renderOrder = 14;
  }

  /** Columns from..to out of nx, one row for each value in `rows`. */
  private static sheet(from: number, to: number, nx: number, rows: Float32Array): THREE.BufferGeometry {
    const cols = to - from, nv = rows.length - 1;
    const grid = new Float32Array((cols + 1) * (nv + 1) * 2);
    let k = 0;
    for (let i = from; i <= to; i++) for (let j = 0; j <= nv; j++) { grid[k++] = i / nx; grid[k++] = rows[j]!; }
    const idx = new Uint32Array(cols * nv * 6);
    k = 0;
    for (let i = 0; i < cols; i++) for (let j = 0; j < nv; j++) {
      const a = i * (nv + 1) + j, b = a + nv + 1;
      idx[k++] = a; idx[k++] = b; idx[k++] = a + 1; idx[k++] = b; idx[k++] = b + 1; idx[k++] = a + 1;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((cols + 1) * (nv + 1) * 3), 3));
    g.setAttribute('aGrid', new THREE.BufferAttribute(grid, 2));
    g.setIndex(new THREE.BufferAttribute(idx, 1));
    return g;
  }

  update(time: number): void { this.time.value = time; }
  dispose(): void { this.mesh.geometry.dispose(); this.mat.dispose(); this.fringe.geometry.dispose(); this.fringeMat.dispose(); }
}
