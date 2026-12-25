import * as THREE from 'three';
import { PLACES } from '../config/places.ts';
import { TIER, type Tier, type TierConfig } from '../config/quality.ts';
import { clamp, damp, lerp, wrapAngle } from '../core/mathx.ts';
import type { Session } from '../game/session.ts';
import { CameraRig } from '../game/camera.ts';
import type { Callout } from '../game/state.ts';
import { copySurfer, newSurfer } from '../game/surfer.ts';
import { waveHeight, waveNormal, WAVE_CELERITY } from '../game/wave.ts';
import { BreakingWave } from './breakingWave.ts';
import { Environment, shoreZ } from './environment.ts';
import { Foam } from './foam.ts';
import { makeNoiseTexture } from './noise.ts';
import { Ocean } from './ocean.ts';
import { Post } from './post.ts';
import { Sky } from './sky.ts';
import { SurferView } from './surfer.ts';
import { makeShared, setPalette, updateShared, type SharedUniforms } from './uniforms.ts';

/** What the people on the beach came for, in seconds of noise. */
const ROAR: Partial<Record<Callout, number>> = { AIR: 3.2, 'BARREL EXIT': 3.6, BARREL: 2, 'CLEAN LIP': 1.8, 'LATE DROP': 1.6, SNAP: 1, CUTBACK: 1, 'IN THE POCKET': 1.4, 'CLOSE CALL': 1.2, 'DROP IN': 1.4 };

/** Everything drawn. Rebuilt from scratch on a quality change or a restored context. */
export class World {
  readonly tier: Tier;
  readonly cfg: TierConfig;
  readonly camera = new THREE.PerspectiveCamera(55, 1, 0.12, 9000);
  readonly rig: CameraRig;
  private scene = new THREE.Scene();
  private noise: THREE.DataTexture;
  private u: SharedUniforms;
  private sky: Sky;
  private ocean: Ocean;
  private hero: BreakingWave;
  private env: Environment;
  private foam: Foam;
  private surfer: SurferView;
  private post: Post | null;
  private cur = newSurfer();
  /** Where the rider is on screen, 0..1 from the top left. */
  readonly rider = { x: 0.5, y: 0.5, top: 0.4, bottom: 0.6, tube: false };
  /** Off only while a tool compares a frame with and without the rider. */
  showRider = true;
  private point = new THREE.Vector3();
  private normal = { x: 0, y: 1, z: 0 };
  private size = new THREE.Vector2();
  private cuts = -1;
  private lastState = '';
  private sprayAcc = 0;
  /** Seconds the crowd still has something to shout about. */
  private roar = 0;

  constructor(renderer: THREE.WebGLRenderer, tier: Tier, rig: CameraRig, place = 0, seed = 1) {
    this.tier = tier;
    this.rig = rig;
    const cfg = (this.cfg = TIER[tier]);
    this.noise = makeNoiseTexture(cfg.noiseSize, cfg.anisotropy);
    this.u = makeShared(cfg, this.noise);
    this.sky = new Sky(cfg, this.u);
    this.ocean = new Ocean(cfg, this.u);
    this.hero = new BreakingWave(cfg, this.u);
    this.env = new Environment(this.u, tier, cfg.anisotropy);
    this.foam = new Foam(cfg, this.u);
    this.surfer = new SurferView(cfg);
    this.surfer.addLights(this.scene);
    this.scene.add(this.surfer.group, this.hero.mesh, this.hero.fringe, this.ocean.mesh, this.env.group, this.sky.mesh, this.foam.group);
    this.hero.fringe.visible = cfg.tornLip;
    this.post = cfg.post === 'none' ? null : new Post(cfg);
    this.arrive(renderer, place, seed);
  }

  /** Move to another beach. The seed decides how it is laid out this time. */
  arrive(renderer: THREE.WebGLRenderer, place: number, seed: number): void {
    const p = PLACES[place]!;
    setPalette(this.u, p.look);
    this.surfer.setLight(p.look);
    this.env.arrive(place, seed);
    this.sky.bakeEnvironment(renderer, this.cfg, this.u);
  }

  setSize(renderer: THREE.WebGLRenderer): void {
    renderer.getDrawingBufferSize(this.size);
    this.post?.setSize(this.size.x, this.size.y);
  }

  /** Answer a move with the camera and the water. The rig ignores all of it under reduced motion. */
  event(type: Callout, combo: number): void {
    this.roar = Math.max(this.roar, ROAR[type] ?? 0);
    const more = Math.min(1.5, 0.8 + combo * 0.175), side = -Math.sign(this.cur.rail || 1);
    switch (type) {
      case 'CLEAN LIP': this.throwWater(0.9); this.rig.punch(8); break;
      case 'BARREL EXIT': this.throwWater(2.4); this.rig.punch(15); this.rig.bump(0.45); break;
      case 'LATE DROP': this.throwWater(0.7); this.rig.punch(10); this.rig.bump(0.35); break;
      case 'SNAP': case 'CUTBACK': this.throwWater(0.8 * more); this.rig.punch(4 * more); this.rig.lean(side * 0.075 * more); break;
      case 'CARVE': this.throwWater(0.3 * more); this.rig.lean(side * 0.03 * more); break;
      case 'CLOSE CALL': case 'FLOATER': this.rig.punch(6); this.rig.lean(side * 0.04); break;
      case 'IN THE POCKET': this.rig.punch(9); break;
      case 'BARREL': this.rig.punch(12); break;
      default: break;
    }
  }
  /** How loud the beach is, 0..1, for the sound. */
  get cheer(): number { return this.env.cheer.value; }
  /** Spray off the board, less of it where there are fewer particles to go round. */
  private throwWater(power: number): void {
    const c = this.cur;
    this.foam.splash(c.x, c.y, c.z, power * Math.min(1, 0.4 + this.cfg.particles / 1000));
  }

  update(s: Session, alpha: number, dt: number, reduced: boolean): void {
    const c = this.cur, a = s.prev, b = s.surfer;
    copySurfer(b, c);
    if (s.cuts !== this.cuts) { this.cuts = s.cuts; this.rig.snap(); this.foam.clearTrail(); this.surfer.snap(s.state === 'PADDLE' || s.state === 'TAKEOFF'); }
    else {
      c.x = lerp(a.x, b.x, alpha); c.y = lerp(a.y, b.y, alpha); c.z = lerp(a.z, b.z, alpha);
      c.heading = a.heading + wrapAngle(b.heading - a.heading) * alpha;
      c.airYaw = Math.abs(b.airYaw - a.airYaw) < 1 ? lerp(a.airYaw, b.airYaw, alpha) : b.airYaw;
      c.airRoll = Math.abs(b.airRoll - a.airRoll) < 1 ? lerp(a.airRoll, b.airRoll, alpha) : b.airRoll;
    }
    const t = s.clock, w = s.wave;
    updateShared(this.u, w, t, shoreZ(w));
    const state = s.state === 'PAUSED' ? 'RIDE' : s.state;
    waveNormal(c.x, c.z, t, w, this.normal);
    this.surfer.update(c, state, this.normal, t, dt, reduced);
    this.rig.rush = s.score.pocketTimer > 0 ? 1 : 0;
    this.rig.update(this.camera, c, w, state, this.surfer.head, t, dt, reduced, this.size.x / Math.max(1, this.size.y));

    this.surfer.group.visible = this.showRider;
    this.point.set(c.x, c.y + 0.9, c.z).project(this.camera);
    this.rider.x = this.point.x * 0.5 + 0.5; this.rider.y = 0.5 - this.point.y * 0.5; this.rider.tube = this.rig.tube > 0.3;
    this.point.set(c.x, c.y + 1.9, c.z).project(this.camera); this.rider.top = 0.5 - this.point.y * 0.5;
    this.point.set(c.x, c.y - 0.1, c.z).project(this.camera); this.rider.bottom = 0.5 - this.point.y * 0.5;
    const airborne = state === 'AIR' || state === 'WIPEOUT';
    const ground = waveHeight(c.x, c.z, t, w);
    this.u.uSurfer.value.set(c.x, ground, c.z, 0.62 * clamp(1 - (c.y - ground) * 0.5, 0, 1));
    this.u.uTubeCam.value = this.rig.tube;

    if (state !== this.lastState) {
      if (state === 'WIPEOUT') { this.foam.splash(c.x, ground, c.z, 1.5); this.rig.bump(0.9); }
      if (this.lastState === 'AIR' && state === 'RIDE') { this.foam.splash(c.x, ground, c.z, 1.2); this.rig.bump(0.5); this.rig.punch(7); }
      this.lastState = state;
    }
    if (c.pumpFx > 0.9 && state === 'RIDE') this.rig.punch(2.5);
    if (dt > 0) {
      this.railSpray(c, state, dt, ground);
      const riding = state === 'RIDE' || state === 'TAKEOFF' || state === 'BARREL' || state === 'TITLE' || state === 'RESULTS';
      const flow = w.t > 0 ? WAVE_CELERITY : 1.4;
      this.foam.update(dt, w, t, flow, c.x - Math.cos(c.heading) * 0.8, c.z - Math.sin(c.heading) * 0.8,
        riding ? clamp(0.35 + c.speed * 0.05 + Math.abs(c.rail) * 0.3, 0, 0.95) : airborne ? 0 : 0.12);
    }
    this.foam.setPixelScale(this.size.y, this.camera.fov);
    this.ocean.update(this.camera.position);
    this.hero.update(t);
    this.roar = Math.max(0, this.roar - dt);
    const loud = state === 'AIR' || state === 'BARREL' || this.roar > 0 ? 1 : state === 'TITLE' || state === 'RESULTS' ? 0.6 : 0.12;
    this.env.cheer.value = damp(this.env.cheer.value, loud, loud > this.env.cheer.value ? 7 : 1.6, dt);
    this.env.update(w, t);
    this.sky.update(t);
  }

  private railSpray(c: typeof this.cur, state: string, dt: number, ground: number): void {
    if (state !== 'RIDE' && state !== 'TITLE' && state !== 'TAKEOFF' && state !== 'RESULTS') return;
    const load = Math.abs(c.rail);
    const rate = (14 + load * load * 230 + c.pumpFx * 90) * clamp(c.speed / 8, 0, 1.4) * (this.cfg.particles / 500);
    this.sprayAcc = Math.min(this.sprayAcc + rate * dt, 12);
    const ch = Math.cos(c.heading), sh = Math.sin(c.heading), side = -Math.sign(c.rail || 1);
    while (this.sprayAcc >= 1) {
      this.sprayAcc -= 1;
      const r1 = Math.random(), r2 = Math.random(), r3 = Math.random();
      const along = -0.75 + r1 * 0.7;
      // Thrown off the outside of the turn, up and behind the tail.
      const out = (0.8 + r2 * 2.6) * load + 0.3;
      this.foam.emit(
        c.x + ch * along, ground + 0.08, c.z + sh * along,
        ch * c.speed * (0.45 + 0.3 * r3) - sh * side * out, 0.7 + r3 * 2.7 * (0.3 + load), sh * c.speed * 0.4 + ch * side * out,
        0.05 + r2 * 0.15, 0.55 + 0.40 * load, 0.35 + r1 * 0.45,
      );
    }
  }

  render(renderer: THREE.WebGLRenderer): void {
    renderer.info.reset();
    if (this.post) {
      this.post.vignette.value = lerp(0.16, 0.5, this.rig.tube);
      this.post.render(renderer, this.scene, this.camera);
    } else renderer.render(this.scene, this.camera);
  }

  /** Bytes held by textures and render targets, including the canvas back buffer. */
  textureMB(antialias: boolean): number {
    const px = this.size.x * this.size.y;
    let n = this.noise.image.width * this.noise.image.height * 4 * 1.34;
    n += this.sky.textureBytes + this.env.textureBytes + 4096;
    n += this.post ? this.post.textureBytes + px * 8 : px * (antialias ? 4 * 8 + 4 : 8);
    return n / (1024 * 1024);
  }

  dispose(): void {
    this.sky.dispose(); this.ocean.dispose(); this.hero.dispose(); this.env.dispose(); this.foam.dispose();
    this.surfer.dispose(); this.post?.dispose(); this.noise.dispose();
    this.scene.clear();
  }
}
