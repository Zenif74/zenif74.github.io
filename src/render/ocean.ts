import * as THREE from 'three';
import type { TierConfig } from '../config/quality.ts';
import vert from '../shaders/ocean.vert.glsl?raw';
import frag from '../shaders/water.frag.glsl?raw';
import { waterDefines, withBoth, withWave, type SharedUniforms } from './uniforms.ts';

/** Polar grid: rings grow with distance, so detail follows the camera out to the horizon. */
function radialGrid(rings: number, spokes: number): THREE.BufferGeometry {
  const pos = new Float32Array((rings * spokes + 1) * 3);
  const idx = new Uint32Array(spokes * 3 + (rings - 1) * spokes * 6);
  const R0 = 0.6, R1 = 7000;
  for (let i = 0; i < rings; i++) {
    const t = i / (rings - 1);
    const r = R0 * Math.pow(R1 / R0, t * (0.72 + 0.28 * t));
    for (let j = 0; j < spokes; j++) {
      const a = ((j + (i % 2) * 0.5) / spokes) * Math.PI * 2;
      const k = (1 + i * spokes + j) * 3;
      pos[k] = Math.cos(a) * r; pos[k + 2] = Math.sin(a) * r;
    }
  }
  let n = 0;
  for (let j = 0; j < spokes; j++) { idx[n++] = 0; idx[n++] = 1 + ((j + 1) % spokes); idx[n++] = 1 + j; }
  for (let i = 0; i < rings - 1; i++) for (let j = 0; j < spokes; j++) {
    const a = 1 + i * spokes + j, b = 1 + i * spokes + ((j + 1) % spokes);
    const c = a + spokes, d = b + spokes;
    if (i % 2 === 0) { idx[n++] = a; idx[n++] = b; idx[n++] = c; idx[n++] = b; idx[n++] = d; idx[n++] = c; }
    else { idx[n++] = a; idx[n++] = d; idx[n++] = c; idx[n++] = a; idx[n++] = b; idx[n++] = d; }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  return g;
}

export class Ocean {
  readonly mesh: THREE.Mesh;
  private mat: THREE.ShaderMaterial;
  private center = { value: new THREE.Vector2() };

  constructor(cfg: TierConfig, u: SharedUniforms) {
    this.mat = new THREE.ShaderMaterial({
      vertexShader: withWave(vert), fragmentShader: withBoth(frag), defines: waterDefines(cfg),
      uniforms: { ...u, uCenter: this.center },
    });
    this.mesh = new THREE.Mesh(radialGrid(cfg.oceanRings, cfg.oceanSpokes), this.mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 5;
  }
  update(cam: THREE.Vector3): void { this.center.value.set(cam.x, cam.z); }
  dispose(): void { this.mesh.geometry.dispose(); this.mat.dispose(); }
}
