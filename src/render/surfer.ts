import * as THREE from 'three';
import type { TierConfig } from '../config/quality.ts';
import { clamp, lerp, smoothstep } from '../core/mathx.ts';
import type { GameState } from '../game/state.ts';
import type { SurferState } from '../game/surfer.ts';
import type { Palette } from '../config/places.ts';
import { SUN_DIR } from './uniforms.ts';

/**
 * The rider is one skinned mesh made of tapered limbs. Joint positions are solved every frame with two-bone IK
 * in board space (x = nose, y = deck up, z = toe side), then written straight into the bones.
 */
const enum B { Hips, Chest, Neck, Head, ArmL, ArmR, ForeL, ForeR, HandL, HandR, ThighL, ThighR, ShinL, ShinR, FootL, FootR, Count }

/** A coral top over dark shorts. Coral is the one colour that neither the water, the foam nor the sky has. */
const SUIT = new THREE.Color(0x14181d), PANEL = new THREE.Color(0xf2503c), SKIN = new THREE.Color(0xa9714e), HAIR = new THREE.Color(0x2a1c12);

interface Ring { y: number; rx: number; rz: number; z?: number }
class BodyBuilder {
  pos: number[] = []; nrm: number[] = []; col: number[] = []; si: number[] = []; sw: number[] = []; idx: number[] = [];
  private sides: number;
  constructor(sides: number) { this.sides = sides; }
  /** Loft rings along a bone's Y axis and close both ends. */
  limb(bone: number, rings: Ring[], color: THREE.Color, blend?: { bone: number; from: number; to: number; offset: number }): void {
    const base = this.pos.length / 3, S = this.sides;
    for (let i = 0; i < rings.length; i++) {
      const r = rings[i]!, p = rings[Math.max(0, i - 1)]!, q = rings[Math.min(rings.length - 1, i + 1)]!;
      const slope = ((p.rx + p.rz) - (q.rx + q.rz)) / 2 / Math.max(1e-3, q.y - p.y);
      for (let j = 0; j < S; j++) {
        const a = (j / S) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
        this.pos.push(c * r.rx, r.y, s * r.rz + (r.z ?? 0));
        const n = new THREE.Vector3(c / Math.max(r.rx, 1e-3), 0, s / Math.max(r.rz, 1e-3)).normalize();
        n.y = clamp(slope, -4, 4); n.normalize();
        this.nrm.push(n.x, n.y, n.z);
        this.col.push(color.r, color.g, color.b);
        const w = blend ? smoothstep(blend.from, blend.to, r.y) : 0;
        this.si.push(bone, blend ? blend.bone : 0, 0, 0);
        this.sw.push(1 - w, w, 0, 0);
      }
    }
    for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < S; j++) {
      const a = base + i * S + j, b = base + i * S + ((j + 1) % S);
      this.idx.push(a, a + S, b, b, a + S, b + S);
    }
  }
  /** Ellipsoid or capsule between y0 and y1 with radii r0 and r1. */
  capsule(bone: number, y0: number, y1: number, r0: number, r1: number, color: THREE.Color, flat = 1, bulge = 0): void {
    const rings: Ring[] = [];
    for (let i = 0; i <= 3; i++) { const a = (i / 3) * Math.PI / 2, r = r0 * Math.sin(a) + 1e-3; rings.push({ y: y0 - r0 * Math.cos(a), rx: r, rz: r * flat }); }
    for (const t of [0.3, 0.65]) { const r = lerp(r0, r1, t) * (1 + bulge * Math.sin(t * Math.PI)); rings.push({ y: lerp(y0, y1, t), rx: r, rz: r * flat }); }
    for (let i = 3; i >= 0; i--) { const a = (i / 3) * Math.PI / 2, r = r1 * Math.sin(a) + 1e-3; rings.push({ y: y1 + r1 * Math.cos(a), rx: r, rz: r * flat }); }
    this.limb(bone, rings, color);
  }
  build(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nrm, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(this.si, 4));
    g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(this.sw, 4));
    g.setIndex(this.idx);
    return g;
  }
}

const L = { torso: 0.27, chest: 0.27, neck: 0.10, arm: 0.28, fore: 0.25, thigh: 0.43, shin: 0.42, foot: 0.2 };

function buildBody(sides: number): THREE.BufferGeometry {
  const b = new BodyBuilder(sides);
  b.limb(B.Hips, [
    { y: -0.15, rx: 0.02, rz: 0.02 }, { y: -0.13, rx: 0.10, rz: 0.08 }, { y: -0.06, rx: 0.155, rz: 0.118 }, { y: 0.02, rx: 0.16, rz: 0.118, z: -0.008 },
    { y: 0.11, rx: 0.138, rz: 0.10 }, { y: 0.20, rx: 0.134, rz: 0.098 }, { y: 0.27, rx: 0.150, rz: 0.108 },
    { y: 0.36, rx: 0.172, rz: 0.12, z: 0.006 }, { y: 0.45, rx: 0.178, rz: 0.115, z: 0.004 }, { y: 0.51, rx: 0.145, rz: 0.088 },
    { y: 0.555, rx: 0.075, rz: 0.06 }, { y: 0.575, rx: 0.02, rz: 0.02 },
  ], PANEL, { bone: B.Chest, from: 0.14, to: 0.34, offset: 0 });
  b.capsule(B.Neck, 0, 0.09, 0.056, 0.052, SKIN);
  b.limb(B.Head, [
    { y: -0.035, rx: 0.02, rz: 0.03, z: 0.02 }, { y: -0.02, rx: 0.052, rz: 0.062, z: 0.022 }, { y: 0.03, rx: 0.068, rz: 0.085, z: 0.012 },
    { y: 0.08, rx: 0.074, rz: 0.093, z: 0.004 },
  ], SKIN);
  b.limb(B.Head, [
    { y: 0.03, rx: 0.074, rz: 0.075, z: -0.026 }, { y: 0.085, rx: 0.083, rz: 0.099, z: -0.008 }, { y: 0.14, rx: 0.08, rz: 0.097, z: -0.008 },
    { y: 0.185, rx: 0.056, rz: 0.07, z: -0.01 }, { y: 0.203, rx: 0.02, rz: 0.03, z: -0.012 },
  ], HAIR);
  for (const s of [0, 1]) {
    b.capsule(B.ArmL + s, 0, L.arm, 0.064, 0.044, PANEL, 1, 0.08);
    b.capsule(B.ForeL + s, 0, L.fore, 0.044, 0.031, SKIN, 1, 0.12);
    b.capsule(B.HandL + s, 0.03, 0.12, 0.034, 0.024, SKIN, 0.55);
    b.capsule(B.ThighL + s, 0, L.thigh, 0.094, 0.057, SUIT, 1, 0.08);
    b.capsule(B.ShinL + s, 0, L.shin, 0.056, 0.038, SKIN, 1, 0.22);
    b.capsule(B.FootL + s, -0.02, L.foot - 0.04, 0.042, 0.034, SKIN, 0.75);
  }
  return b.build();
}

function buildBoard(nx: number, nz: number): THREE.BufferGeometry {
  const pos: number[] = [], col: number[] = [], idx: number[] = [];
  const len = 1.86, half = 0.245, thick = 0.031;
  const white = new THREE.Color(0xe9e3d4), stripe = new THREE.Color(0xb4442a), dark = new THREE.Color(0x202428);
  for (const side of [1, -1]) {
    const base = pos.length / 3;
    for (let i = 0; i <= nx; i++) {
      const u = i / nx, x = (u - 0.5) * len;
      // Outline: pointed nose, widest just behind the middle, narrow squash tail.
      const nose = Math.pow(clamp((1 - u) / 0.62, 0, 1), 0.62), tail = lerp(0.52, 1, Math.pow(clamp(u / 0.42, 0, 1), 0.7));
      const w = half * Math.min(nose, 1) * tail;
      const rocker = 0.13 * Math.pow(clamp((u - 0.52) / 0.48, 0, 1), 2.4) + 0.035 * Math.pow(clamp((0.35 - u) / 0.35, 0, 1), 2);
      const t = thick * (0.35 + 0.65 * Math.sin(Math.PI * clamp(u * 0.92 + 0.06, 0, 1)));
      for (let j = 0; j <= nz; j++) {
        const v = (j / nz) * 2 - 1;
        const crown = Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(v), 3.2)));
        pos.push(x, rocker + side * t * crown * (side > 0 ? 1 : 0.9), v * w);
        const c = side > 0 && Math.abs(v + 0.32) < 0.13 && u > 0.05 ? stripe : white;
        col.push(c.r, c.g, c.b);
      }
    }
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
      const a = base + i * (nz + 1) + j, b = a + nz + 1;
      if (side > 0) idx.push(a, a + 1, b, b, a + 1, b + 1); else idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  for (const [fx, fz] of [[-0.62, 0.13], [-0.62, -0.13], [-0.78, 0]] as const) {
    for (const s of [0.004, -0.004]) {
      const base = pos.length / 3;
      pos.push(fx + 0.07, -0.01, fz + s, fx - 0.05, -0.01, fz + s, fx - 0.09, -0.13, fz + s, fx - 0.045, -0.12, fz + s);
      for (let k = 0; k < 4; k++) col.push(dark.r, dark.g, dark.b);
      if (s > 0) idx.push(base, base + 1, base + 2, base, base + 2, base + 3); else idx.push(base, base + 2, base + 1, base, base + 3, base + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/**
 * A dark shape drawn only where water hides the rider, so a player caught behind the lip still sees the board to steer.
 * Depth is pulled 0.9 m toward the camera, which keeps feet and rails that dip into the surface out of it.
 */
function makeShadow(): THREE.Material {
  const m = new THREE.MeshBasicMaterial({ color: 0x03161b, transparent: true, opacity: 0.72, depthWrite: false, depthFunc: THREE.GreaterDepth });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
      vec4 nearer = projectionMatrix * vec4(mvPosition.xyz * (1.0 - 0.9 / max(length(mvPosition.xyz), 1.8)), 1.0);
      gl_Position.z = nearer.z / nearer.w * gl_Position.w;`);
  };
  return m;
}

const UP = new THREE.Vector3(0, 1, 0);
const v = (x = 0, y = 0, z = 0): THREE.Vector3 => new THREE.Vector3(x, y, z);

/** Joint targets in board space. */
interface Pose { pelvis: THREE.Vector3; spine: THREE.Vector3; face: THREE.Vector3; look: THREE.Vector3; hands: [THREE.Vector3, THREE.Vector3]; feet: [THREE.Vector3, THREE.Vector3]; knee: THREE.Vector3 }
const makePose = (): Pose => ({ pelvis: v(), spine: v(0, 1, 0), face: v(0, 0, 1), look: v(1, 0, 0), hands: [v(), v()], feet: [v(), v()], knee: v() });

export class SurferView {
  readonly group = new THREE.Group();
  readonly board: THREE.Mesh;
  private body: THREE.SkinnedMesh;
  private bodyRoot = new THREE.Group();
  private bones: THREE.Bone[] = [];
  private mats: THREE.Material[] = [];
  private lights: THREE.Light[] = [];
  private stand = makePose();
  private prone = makePose();
  private pose = makePose();
  private proneMix = 1;
  private lean = 0;
  private squash = 0;
  private a = v(); private b = v(); private c = v(); private d = v(); private e = v(); private f = v();
  private x = v(); private y = v(); private z = v();
  private m = new THREE.Matrix4();
  private up = v(0, 1, 0); private fwd = v(1, 0, 0);
  private q = new THREE.Quaternion(); private q2 = new THREE.Quaternion();
  private hinge = v(); private right = v(); private top = v();
  /** Head position in world space, for the barrel camera. */
  readonly head = v();

  constructor(cfg: TierConfig) {
    const mk = (rough: number): THREE.Material => cfg.pbr
      ? new THREE.MeshStandardMaterial({ vertexColors: true, roughness: rough, metalness: 0 })
      : new THREE.MeshLambertMaterial({ vertexColors: true });
    const boardMat = mk(0.28), bodyMat = mk(0.52);
    this.mats.push(boardMat, bodyMat);
    const hi = cfg.pbr;
    this.board = new THREE.Mesh(buildBoard(hi ? 36 : 18, hi ? 12 : 6), boardMat);
    this.body = new THREE.SkinnedMesh(buildBody(hi ? 14 : 8), bodyMat);
    for (let i = 0; i < B.Count; i++) {
      const bone = new THREE.Bone(); bone.matrixAutoUpdate = false;
      this.bones.push(bone); this.bodyRoot.add(bone);
    }
    this.body.bind(new THREE.Skeleton(this.bones, this.bones.map(() => new THREE.Matrix4())), new THREE.Matrix4());
    this.body.frustumCulled = false; this.board.frustumCulled = false;
    const shadow = makeShadow();
    this.mats.push(shadow);
    const bodyShadow = new THREE.SkinnedMesh(this.body.geometry, shadow), boardShadow = new THREE.Mesh(this.board.geometry, shadow);
    bodyShadow.bind(this.body.skeleton, new THREE.Matrix4());
    for (const n of [bodyShadow, boardShadow]) { n.frustumCulled = false; n.renderOrder = 12; }
    this.board.add(boardShadow);
    this.bodyRoot.add(this.body, bodyShadow);
    this.group.add(this.board, this.bodyRoot);
    const sun = new THREE.DirectionalLight(new THREE.Color(1, 0.82, 0.60), 4.2);
    sun.position.copy(SUN_DIR).multiplyScalar(50);
    // The sun sits ahead of the rider, so the side the camera sees is lit mostly by the sky and the water.
    const sky = new THREE.HemisphereLight(new THREE.Color(0.62, 0.70, 0.85), new THREE.Color(0.10, 0.26, 0.27), 2.6);
    const fill = new THREE.DirectionalLight(new THREE.Color(1, 0.86, 0.74), 0.9);
    fill.position.set(-20, 16, -26);
    this.lights.push(sun, sky, fill);
  }

  /** Sun and sky of the place, a little stronger than on the scenery, since the rider must stand out everywhere. */
  setLight(p: Palette): void {
    const [sun, sky, fill] = this.lights as [THREE.DirectionalLight, THREE.HemisphereLight, THREE.DirectionalLight];
    sun.color.setRGB(p.propSun[0] * 0.7, p.propSun[1] * 0.7, p.propSun[2] * 0.7).addScalar(0.06);
    sky.color.setRGB(p.propAmbient[0] * 1.3 + 0.1, p.propAmbient[1] * 1.3 + 0.13, p.propAmbient[2] * 1.3 + 0.13);
    sky.groundColor.setRGB(p.teal[0] + 0.09, p.teal[1] * 0.7 + 0.08, p.teal[2] * 0.7 + 0.08);
    fill.color.setRGB(1, 0.86, 0.80); fill.intensity = p.night > 0.9 ? 1.7 : 0.9;
  }

  addLights(scene: THREE.Scene): void { for (const l of this.lights) scene.add(l); }

  private standing(s: SurferState, t: number, tuck: number, air: number): Pose {
    const p = this.stand;
    const cr = clamp(s.crouch, 0, 1);
    const breathe = Math.sin(t * 2.1) * 0.008;
    const h = lerp(0.83, 0.47, cr) - this.squash * 0.07 + breathe;
    p.pelvis.set(lerp(-0.06, -0.12, cr), h, lerp(-0.03, -0.10, cr));
    p.spine.set(lerp(0.14, 0.42, cr), 1, lerp(0.22, 0.66, cr)).normalize();
    p.face.set(0.42, 0, 1).normalize();
    p.look.set(1, -0.05, lerp(0.25, 0.1, cr)).normalize();
    p.feet[0].set(0.36, 0.075, -0.02); p.feet[1].set(-0.44, 0.075, 0.0);
    const bal = Math.sin(t * 1.7) * 0.03, w = this.lean;
    // Lead arm points down the line, trailing arm counterbalances the rail.
    p.hands[0].set(0.66, h + 0.30 - cr * 0.02 - w * 0.12 + bal, 0.16 + w * 0.10);
    p.hands[1].set(-0.62, h + 0.42 + w * 0.16 - bal, -0.18 - w * 0.12);
    if (tuck > 0) {
      p.hands[0].lerp(this.a.set(0.62, 0.46, 0.22), tuck);
      p.hands[1].lerp(this.a.set(-0.34, 0.40, 0.40), tuck);
    }
    if (air > 0) p.hands[1].lerp(this.a.set(-0.05, 0.08, 0.26), air);
    p.knee.set(0.45, 0, 1);
    return p;
  }

  private lying(t: number, stroke: number): Pose {
    const p = this.prone;
    p.pelvis.set(-0.30, 0.15, 0);
    p.spine.set(1, 0.26, 0).normalize();
    p.face.set(0, -1, 0);
    p.look.set(1, 0.18, 0).normalize();
    p.feet[0].set(-1.13, 0.13, 0.10); p.feet[1].set(-1.13, 0.13, -0.10);
    const ph = t * lerp(2.2, 6.4, stroke);
    for (const k of [0, 1] as const) {
      const a = ph + k * Math.PI, side = k === 0 ? -1 : 1;
      p.hands[k].set(0.42 + Math.cos(a) * 0.42, 0.10 + Math.max(-0.22, Math.sin(a) * 0.26), side * (0.34 + 0.05 * Math.sin(a)));
    }
    p.knee.set(0, -1, 0);
    return p;
  }

  private setBone(i: number, from: THREE.Vector3, to: THREE.Vector3, hint: THREE.Vector3): void {
    this.y.subVectors(to, from).normalize();
    this.x.crossVectors(this.y, hint);
    if (this.x.lengthSq() < 1e-5) this.x.set(1, 0, 0);
    this.x.normalize();
    this.z.crossVectors(this.x, this.y);
    this.bones[i]!.matrix.makeBasis(this.x, this.y, this.z).setPosition(from);
  }

  /** Two-bone IK. Writes the middle joint to `mid` and pulls `end` into reach. */
  private ik(root: THREE.Vector3, end: THREE.Vector3, pole: THREE.Vector3, l1: number, l2: number, mid: THREE.Vector3): void {
    this.hinge.subVectors(end, root);
    let d = this.hinge.length();
    const max = (l1 + l2) * 0.995;
    if (d > max) { end.copy(root).addScaledVector(this.hinge, max / d); d = max; }
    this.hinge.normalize();
    const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
    this.f.copy(pole).addScaledVector(this.hinge, -pole.dot(this.hinge)).normalize();
    mid.copy(root).addScaledVector(this.hinge, a).addScaledVector(this.f, h);
  }

  private solve(p: Pose): void {
    const { a, b, c, d, e } = this;
    a.copy(p.pelvis);
    b.copy(p.pelvis).addScaledVector(p.spine, L.torso);
    this.setBone(B.Hips, a, b, p.face);
    // Chest shares the hips' origin so the torso skin can blend between them.
    this.setBone(B.Chest, a, b, c.copy(p.face).lerp(p.look, 0.25).normalize());
    const right = this.right.setFromMatrixColumn(this.bones[B.Chest]!.matrix, 0);
    const top = this.top.copy(p.pelvis).addScaledVector(p.spine, L.torso + L.chest);
    this.setBone(B.Neck, top, d.copy(top).addScaledVector(p.spine, L.neck).addScaledVector(p.look, 0.02), p.look);
    this.setBone(B.Head, d, e.copy(d).addScaledVector(this.a.set(0, 1, 0), 0.2).addScaledVector(p.look, 0.02), p.look);
    this.head.copy(d);
    for (const k of [0, 1] as const) {
      const s = k === 0 ? 1 : -1;
      a.copy(top).addScaledVector(p.spine, -0.045).addScaledVector(right, s * 0.175);
      e.copy(p.hands[k]);
      this.ik(a, e, b.set(0, -1, -0.25), L.arm, L.fore, c);
      this.setBone(B.ArmL + k, a, c, p.face);
      this.setBone(B.ForeL + k, c, e, p.face);
      d.subVectors(e, c).normalize();
      this.setBone(B.HandL + k, e, b.copy(e).add(d), p.face);
      a.copy(p.pelvis).addScaledVector(p.spine, -0.05).addScaledVector(right, s * 0.09);
      e.copy(p.feet[k]);
      b.copy(p.knee); b.x += s * 0.45;
      this.ik(a, e, b, L.thigh, L.shin, c);
      this.setBone(B.ThighL + k, a, c, p.face);
      this.setBone(B.ShinL + k, c, e, p.face);
      if (this.proneMix < 0.5) { a.copy(e); a.y -= 0.02; a.z -= 0.05; b.copy(a); b.z += 1; b.x += k === 0 ? 0.35 : 0.1; this.setBone(B.FootL + k, a, b, UP); }
      else { b.copy(e); b.x -= 1; b.y -= 0.2; this.setBone(B.FootL + k, e, b, this.up); }
    }
  }

  /** Skip the pose blend on a camera cut. */
  snap(prone: boolean): void { this.proneMix = prone ? 1 : 0; this.lean = this.squash = 0; }

  update(s: SurferState, state: GameState, normal: { x: number; y: number; z: number }, t: number, dt: number, reduced: boolean): void {
    const prone = state === 'PADDLE';
    this.proneMix = clamp(this.proneMix + (prone ? 1 : -1) * dt * (state === 'TAKEOFF' || prone ? 2.6 : 8), 0, 1);
    this.lean += (s.rail - this.lean) * (1 - Math.exp(-9 * dt));
    this.squash += (s.pumpFx - this.squash) * (1 - Math.exp(-16 * dt));
    const k = smoothstep(0, 1, this.proneMix);
    const wipe = state === 'WIPEOUT', air = state === 'AIR';
    const tuck = state === 'BARREL' ? 1 : 0;
    const A = this.standing(s, t, tuck, s.grab ? 1 : 0), Bp = this.lying(t, clamp((s.speed - 0.6) / 1.6, 0, 1));
    const p = this.pose;
    p.pelvis.lerpVectors(A.pelvis, Bp.pelvis, k);
    // Pop-up: the hips rise through the middle of the move so the legs can come under.
    p.pelvis.y += Math.sin(k * Math.PI) * 0.16;
    p.spine.lerpVectors(A.spine, Bp.spine, k).normalize();
    p.face.lerpVectors(A.face, Bp.face, k).normalize();
    p.look.lerpVectors(A.look, Bp.look, k).normalize();
    p.knee.lerpVectors(A.knee, Bp.knee, k);
    for (const i of [0, 1] as const) { p.hands[i].lerpVectors(A.hands[i], Bp.hands[i], k); p.feet[i].lerpVectors(A.feet[i], Bp.feet[i], k); }
    if (wipe) {
      const f = s.poseTime * 9;
      p.pelvis.set(-0.1, 0.55, 0.2);
      p.hands[0].set(0.45 + Math.sin(f) * 0.2, 1.05 + Math.cos(f) * 0.25, 0.4); p.hands[1].set(-0.55, 0.95 + Math.sin(f * 1.1) * 0.3, 0.1);
      p.feet[0].set(0.4, 0.0 + Math.sin(f * 0.8) * 0.15, 0.35); p.feet[1].set(-0.5, 0.12 + Math.cos(f * 0.9) * 0.15, 0.1);
    }

    // Board orientation: heading over the surface, eased away from the full wall angle so the rider stays readable.
    this.up.set(normal.x, normal.y, normal.z);
    if (air || wipe) this.up.set(0, 1, -0.25);
    else this.up.y += 0.10;
    this.up.normalize();
    const yaw = air || wipe ? s.airYaw : s.heading - (prone ? 0 : 0.10);
    this.fwd.set(Math.cos(yaw), 0, Math.sin(yaw));
    this.fwd.addScaledVector(this.up, -this.fwd.dot(this.up)).normalize();
    this.z.crossVectors(this.fwd, this.up).normalize();
    this.m.makeBasis(this.fwd, this.up, this.z);
    this.q.setFromRotationMatrix(this.m);
    // Rail: positive rail turns up the face, so tip toward the wave.
    const bank = (air || wipe ? s.airRoll : this.lean * 0.52);
    this.q.multiply(this.q2.setFromAxisAngle(this.a.set(1, 0, 0), bank));
    // Nose up a touch at speed and while climbing out of the lip.
    const pitch = air ? clamp(s.vy * 0.07, -0.35, 0.45) : prone ? 0.05 : 0.03 + s.pumpFx * 0.05;
    this.q.multiply(this.q2.setFromAxisAngle(this.a.set(0, 0, 1), pitch));
    this.group.quaternion.copy(this.q);
    this.group.position.set(s.x, s.y, s.z).addScaledVector(this.up, wipe ? 0.1 : 0.07);

    // The body leans into the turn a little more than the board and stays closer to upright on a steep face.
    this.bodyRoot.rotation.set(air || wipe ? 0 : this.lean * 0.24, 0, 0);
    const tilt = Math.atan2(-this.up.z, this.up.y);
    if (!air && !wipe && !prone) this.bodyRoot.rotation.x += tilt * 0.40 * (1 - k);
    if (wipe) { this.board.position.set(0.3, -0.25 * Math.min(1, s.poseTime * 2), -0.9 * Math.min(1, s.poseTime * 1.6)); this.board.rotation.set(s.poseTime * (reduced ? 0.6 : 2.6), 0.6 * s.poseTime, 0); }
    else { this.board.position.set(0, 0, 0); this.board.rotation.set(0, 0, 0); }
    this.solve(p);
    this.group.updateMatrixWorld(true);
    this.head.applyMatrix4(this.bodyRoot.matrixWorld);
  }

  dispose(): void {
    this.board.geometry.dispose(); this.body.geometry.dispose(); this.body.skeleton.dispose();
    for (const m of this.mats) m.dispose();
    for (const l of this.lights) l.dispose();
  }
}
