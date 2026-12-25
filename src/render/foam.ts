import * as THREE from 'three';
import type { TierConfig } from '../config/quality.ts';
import { Rng } from '../core/rng.ts';
import { swellNormal, waveHeight, type WaveState } from '../game/wave.ts';
import sprayVert from '../shaders/spray.vert.glsl?raw';
import sprayFrag from '../shaders/spray.frag.glsl?raw';
import dropVert from '../shaders/droplets.vert.glsl?raw';
import trailVert from '../shaders/trail.vert.glsl?raw';
import trailFrag from '../shaders/trail.frag.glsl?raw';
import { skyUniforms, withSky, withWave, type SharedUniforms } from './uniforms.ts';

const TRAIL = 56;

/** Whitewater, wind-blown mist, rail spray and the board's wake. Everything is pooled. */
export class Foam {
  readonly group = new THREE.Group();
  private px = { value: 600 };
  private maxPx = { value: 200 };
  private flow = { value: 0 };
  private disposables: Array<{ dispose(): void }> = [];

  private n: number;
  private head = 0;
  private pos: Float32Array;
  private data: Float32Array;
  private vel: Float32Array;
  private life: Float32Array;
  private span: Float32Array;
  private drops: THREE.Points;

  private trail: THREE.Mesh;
  private tPos = new Float32Array(TRAIL * 2 * 3);
  private tData = new Float32Array(TRAIL * 2 * 2);
  private tx = new Float32Array(TRAIL);
  private tz = new Float32Array(TRAIL);
  private ta = new Float32Array(TRAIL);
  private tAlpha = 0;
  private tw = new Float32Array(TRAIL);
  private tHead = 0;
  private tTimer = 0;
  private nrm = { x: 0, y: 1, z: 0 };

  constructor(cfg: TierConfig, u: SharedUniforms) {
    this.maxPx.value = cfg.post === 'none' ? 110 : 420;
    this.group.add(this.sprayPoints(cfg, u, cfg.puffs, false));
    this.group.add(this.sprayPoints(cfg, u, cfg.mist, true));

    this.n = cfg.particles;
    this.pos = new Float32Array(this.n * 3);
    this.data = new Float32Array(this.n * 4);
    this.vel = new Float32Array(this.n * 3);
    this.life = new Float32Array(this.n);
    this.span = new Float32Array(this.n).fill(1);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aData', new THREE.BufferAttribute(this.data, 4).setUsage(THREE.DynamicDrawUsage));
    const m = new THREE.ShaderMaterial({
      vertexShader: dropVert, fragmentShader: withSky(sprayFrag), defines: { DROPLETS: 1 },
      uniforms: { ...skyUniforms(u), uPx: this.px, uNoise: u.uNoise }, transparent: true, depthWrite: false,
    });
    this.drops = new THREE.Points(g, m);
    this.drops.frustumCulled = false; this.drops.renderOrder = 22;
    this.group.add(this.drops);

    const tg = new THREE.BufferGeometry();
    tg.setAttribute('position', new THREE.BufferAttribute(this.tPos, 3).setUsage(THREE.DynamicDrawUsage));
    tg.setAttribute('aTrail', new THREE.BufferAttribute(this.tData, 2).setUsage(THREE.DynamicDrawUsage));
    const idx = new Uint16Array((TRAIL - 1) * 6);
    for (let i = 0; i < TRAIL - 1; i++) {
      const a = i * 2;
      idx.set([a, a + 1, a + 2, a + 1, a + 3, a + 2], i * 6);
    }
    tg.setIndex(new THREE.BufferAttribute(idx, 1));
    const tm = new THREE.ShaderMaterial({
      vertexShader: trailVert, fragmentShader: withSky(trailFrag),
      uniforms: { ...skyUniforms(u), uNoise: u.uNoise, uFlow: this.flow }, transparent: true, depthWrite: false,
      side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4,
    });
    this.trail = new THREE.Mesh(tg, tm);
    this.trail.frustumCulled = false; this.trail.renderOrder = 15;
    this.group.add(this.trail);
    this.disposables.push(g, m, tg, tm);
  }

  private sprayPoints(cfg: TierConfig, u: SharedUniforms, count: number, mist: boolean): THREE.Points {
    const rng = new Rng(mist ? 77 : 33);
    const seed = new Float32Array(count * 4);
    for (let i = 0; i < seed.length; i++) seed[i] = rng.next();
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 4));
    const defines: Record<string, number> = { CHOP_N: cfg.chop };
    if (mist) defines['MIST'] = 1;
    const m = new THREE.ShaderMaterial({
      vertexShader: withWave(sprayVert), fragmentShader: withSky(sprayFrag), defines,
      uniforms: { ...u, uPx: this.px, uMaxPx: this.maxPx }, transparent: true, depthWrite: false,
    });
    const p = new THREE.Points(g, m);
    p.frustumCulled = false; p.renderOrder = mist ? 21 : 20;
    this.disposables.push(g, m);
    return p;
  }

  /** Pixels covered by one metre at one metre away. */
  setPixelScale(heightPx: number, fovDeg: number): void {
    this.px.value = heightPx / (2 * Math.tan((fovDeg * Math.PI) / 360));
  }

  emit(x: number, y: number, z: number, vx: number, vy: number, vz: number, size: number, alpha: number, span: number): void {
    const i = this.head;
    this.head = (i + 1) % this.n;
    this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z;
    this.vel[i * 3] = vx; this.vel[i * 3 + 1] = vy; this.vel[i * 3 + 2] = vz;
    this.life[i] = span; this.span[i] = span;
    this.data[i * 4] = size; this.data[i * 4 + 1] = alpha; this.data[i * 4 + 2] = i * 2.4; this.data[i * 4 + 3] = alpha;
  }

  splash(x: number, y: number, z: number, power: number): void {
    const n = Math.min(this.n, Math.round(70 * power));
    for (let i = 0; i < n; i++) {
      const a = i * 2.399, s = 0.4 + ((i * 37) % 100) / 55, d = ((i * 53) % 100) / 90;
      this.emit(x + Math.cos(a) * d, y + 0.1, z + Math.sin(a) * d, Math.cos(a) * s * 1.5 * power + 1, (2.4 - s) * 2.3 * power, Math.sin(a) * s * 1.5 * power,
        0.14 + ((i * 29) % 50) / 160, 0.6, 0.6 + d * 0.6);
    }
  }

  clearTrail(): void { this.ta.fill(0); this.tAlpha = 0; this.life.fill(0); for (let i = 0; i < this.n; i++) this.data[i * 4 + 1] = 0; }

  /** Advance spray and wake. trailAlpha 0 stops laying new wake. */
  update(dt: number, w: WaveState, time: number, flowRate: number, bx: number, bz: number, trailAlpha: number): void {
    this.flow.value = w.flow;
    for (let i = 0; i < this.n; i++) {
      if (this.life[i]! <= 0) continue;
      const k = i * 3;
      this.life[i]! -= dt;
      this.vel[k + 1]! -= 9.8 * dt;
      this.vel[k + 2]! += (flowRate * 0.25 - this.vel[k + 2]! * 0.6) * dt;
      this.pos[k]! += this.vel[k]! * dt; this.pos[k + 1]! += this.vel[k + 1]! * dt; this.pos[k + 2]! += this.vel[k + 2]! * dt;
      const f = Math.max(0, this.life[i]! / this.span[i]!);
      this.data[i * 4]! *= 1 + dt * 1.6;
      this.data[i * 4 + 1] = this.data[i * 4 + 3]! * f;
    }
    this.drops.geometry.attributes['position']!.needsUpdate = true;
    this.drops.geometry.attributes['aData']!.needsUpdate = true;

    this.tTimer += dt;
    if (this.tTimer > 0.045) {
      this.tTimer = 0;
      this.tHead = (this.tHead + 1) % TRAIL;
    }
    const h = this.tHead;
    // Ease in and out over a few segments: leaving the water must not cut the wake square.
    this.tAlpha += (trailAlpha - this.tAlpha) * Math.min(1, dt * 9);
    this.tx[h] = bx; this.tz[h] = bz; this.ta[h] = this.tAlpha; this.tw[h] = 0.10;
    for (let j = 0; j < TRAIL; j++) {
      const i = (h - j + TRAIL * 2) % TRAIL;
      if (j > 0) {
        this.ta[i]! *= Math.exp(-dt * 1.25);
        this.tw[i]! += dt * 0.42;
        this.tz[i]! += flowRate * 0.34 * dt;
      }
      const ni = j === 0 ? (h - 1 + TRAIL) % TRAIL : (i + 1) % TRAIL;
      let dx = this.tx[ni]! - this.tx[i]!, dz = this.tz[ni]! - this.tz[i]!;
      if (j === 0) { dx = -dx; dz = -dz; }
      const l = Math.hypot(dx, dz) || 1;
      dx /= l; dz /= l;
      const broken = l > 3 || (j > 0 && this.ta[i]! < 0.01);
      for (let s = 0; s < 2; s++) {
        const side = s === 0 ? -1 : 1, o = (j * 2 + s) * 3;
        const x = this.tx[i]! - dz * side * this.tw[i]!, z = this.tz[i]! + dx * side * this.tw[i]!;
        swellNormal(x, z, w, this.nrm);
        const y = waveHeight(x, z, time, w);
        this.tPos[o] = x + this.nrm.x * 0.05; this.tPos[o + 1] = y + this.nrm.y * 0.05; this.tPos[o + 2] = z + this.nrm.z * 0.05;
        this.tData[(j * 2 + s) * 2] = side;
        this.tData[(j * 2 + s) * 2 + 1] = broken || j === TRAIL - 1 ? 0 : this.ta[i]!;
      }
    }
    this.trail.geometry.attributes['position']!.needsUpdate = true;
    this.trail.geometry.attributes['aTrail']!.needsUpdate = true;
  }

  dispose(): void { for (const d of this.disposables) d.dispose(); }
}
