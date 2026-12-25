import type { PerspectiveCamera } from 'three';
import { clamp, damp, lerp, smoothstep } from '../core/mathx.ts';
import type { GameState } from './state.ts';
import type { SurferState } from './surfer.ts';
import { crestZ, faceWidth, waveHeight, type WaveState } from './wave.ts';

/** Spring-damped chase camera with barrel, air, wipeout and menu shots. */
export class CameraRig {
  fov = 55;
  /** 0..1, how far the camera has moved into the barrel, close behind the rider. */
  tube = 0;
  /** 0..1 when the lens dips below the surface. */
  underwater = 0;
  private px = 0; private py = 3; private pz = -10;
  private lx = 10; private ly = 1; private lz = 0;
  private roll = 0;
  private shake = 0;
  private kick = 0;
  private tip = 0;
  /** 1 while Flow is full: a wider view that feels faster. */
  rush = 0;
  private frozenX = 0;
  private cut = true;
  private inside = false;
  /** Seconds before it may duck in ahead of the rider again. */
  private out = 0;

  snap(): void { this.cut = true; }
  bump(n: number): void { this.shake = Math.min(1, this.shake + n); }
  /** A short tilt into a turn, radians. */
  lean(rad: number): void { this.tip = clamp(this.tip + rad, -0.12, 0.12); }
  /** A short jump in field of view, degrees. */
  punch(deg: number): void { this.kick = Math.max(this.kick, deg); }

  update(
    cam: PerspectiveCamera, s: SurferState, w: WaveState, state: GameState, head: { x: number; y: number; z: number },
    t: number, dt: number, reduced: boolean, aspect: number,
  ): void {
    const crest = crestZ(s.r, w), wf = faceWidth(s.r, w);
    const ground = waveHeight(s.x, s.z, t, w);
    let x: number, y: number, z: number, tx: number, ty: number, tz: number, fov = 58, k = 6, roll = 0;

    if (state === 'TITLE' || state === 'RESULTS' || state === 'LOADING') {
      const sway = Math.sin(t * 0.13);
      // Turned to the beach, with the shoulder of the wave at the edge: the crowd is the welcome.
      x = w.sb + 9 + sway * 0.6; z = crest - wf - 3.4; y = 2.5 + 0.2 * Math.sin(t * 0.21);
      tx = x + 10; tz = z - 6.2 + sway * 0.7; ty = y + 0.35; fov = 56; k = 3;
    } else {
      const air = state === 'AIR';
      const back = air ? 8.6 : lerp(7.0, 6.2, clamp(s.speed / 12, 0, 1));
      // Sit out on the flats beside the face so the wall, the lip and the line ahead all stay in frame.
      const side = state === 'PADDLE' ? s.z - 3.4 : Math.min(s.z - 1.9, crest - wf * 1.02 - 1.3);
      x = s.x - back;
      // In the air it swings out behind the rider, so that the whole beach is the backdrop of the trick.
      z = air ? lerp(side, s.z - 0.6, 0.75) : side + 0.5;
      y = (air ? ground * 0.45 + 3.1 : lerp(ground, s.y, 0.5) * 0.55 + 2.45);
      tx = s.x + 10; ty = air ? lerp(ground, s.y, 0.6) + 0.3 : lerp(s.y, w.h * 0.4, 0.45) + 0.35; tz = air ? s.z - 3.6 : lerp(s.z, crest - wf * 0.5, 0.5) - 1.5;
      if (state === 'PADDLE') { tz = s.z + 5; ty = 0.9; y = s.y + 2.1; k = 5; }
      if (!reduced) fov += 10 * smoothstep(6, 13, s.speed) + 4 * this.rush;
      roll = clamp(s.rail * 0.07 + Math.sin(s.heading) * 0.035, -0.1, 0.1);
      if (state === 'WIPEOUT') {
        if (this.frozenX === 0) this.frozenX = this.px;
        x = this.frozenX + Math.min(3, s.poseTime * 3); z = side - 1.5; y = 2.6;
        tx = s.x + 1; ty = s.y + 0.4; tz = s.z; k = 4; roll = 0;
      }
    }
    if (state !== 'WIPEOUT') this.frozenX = 0;

    // In before the lip closes over the rider and out after it has let go, or the curtain would hang between them and the lens.
    // Climbing out over the top is a way out too, and once out it stays out.
    const under = s.r - w.lead, low = state === 'RIDE' && s.y < w.h * 0.62;
    const was = this.inside;
    this.inside = state === 'BARREL' || (low && (was ? under < 4.5 : this.out <= 0 && w.calling && s.crouch > 0.8 && under < 3.4));
    this.out = was && !this.inside ? 1.2 : this.out - dt;
    const wantTube = this.inside ? 1 : 0;
    this.tube = damp(this.tube, wantTube, reduced ? 12 : wantTube ? 7.5 : 6, dt);
    if (this.cut) {
      this.cut = false;
      this.px = x; this.py = y; this.pz = z; this.lx = tx; this.ly = ty; this.lz = tz; this.fov = fov; this.roll = 0; this.tube = wantTube;
    } else {
      // Track the surfer's own motion exactly and damp only the offset, so speed never makes the camera lag.
      const drift = state === 'WIPEOUT' || state === 'TITLE' || state === 'RESULTS' ? 0 : s.vx * dt;
      this.px = damp(this.px + drift, x, k, dt);
      this.py = damp(this.py, y, k * 0.8, dt);
      this.pz = damp(this.pz, z, k * 0.75, dt);
      this.lx = damp(this.lx + drift, tx, k, dt);
      this.ly = damp(this.ly, ty, k * 0.8, dt);
      this.lz = damp(this.lz, tz, k * 0.8, dt);
      this.fov = damp(this.fov, fov, 3, dt);
      this.roll = damp(this.roll, roll, 5, dt);
    }

    this.kick = damp(this.kick, 0, 7, dt);
    this.tip = damp(this.tip, 0, 5.5, dt);
    let cx = this.px, cy = this.py, cz = this.pz, ax = this.lx, ay = this.ly, az = this.lz, f = this.fov + (reduced ? 0 : this.kick);
    if (this.tube > 0.002) {
      const e = smoothstep(0, 1, this.tube);
      const breathe = reduced ? 0 : Math.sin(t * 2.6) * 0.03;
      const tubeZ = crest - wf * 0.74;
      // Close behind the crouched rider, inside: the roof overhead, the curtain on one side and daylight at the end.
      cx = lerp(cx, head.x - 2.7, e); cy = lerp(cy, clamp(head.y + 0.35, 1.0, w.h * 0.56) + breathe, e); cz = lerp(cz, lerp(head.z, tubeZ, 0.35) - 0.55, e);
      ax = lerp(ax, head.x + 8, e); ay = lerp(ay, w.h * 0.40, e); az = lerp(az, crest - wf * 0.86 + s.heading * 1.2, e);
      f = lerp(f, 82, e);
    }
    if (this.shake > 0.001) {
      if (!reduced) {
        const a = this.shake * this.shake * 0.16;
        cx += Math.sin(t * 61) * a; cy += Math.sin(t * 53 + 1) * a; cz += Math.sin(t * 47 + 2) * a;
      }
      this.shake = damp(this.shake, 0, 4.5, dt);
    }
    const water = waveHeight(cx, cz, t, w);
    const min = water + lerp(0.75, 0.35, this.tube);
    this.underwater = clamp((water + 0.02 - cy) * 6, 0, 1);
    if (cy < min) cy = min;

    cam.position.set(cx, cy, cz);
    cam.up.set(0, 1, 0);
    cam.lookAt(ax, ay, az);
    if (!reduced) cam.rotateZ(-(this.roll + this.tip) * (1 - this.tube * 0.5));
    // Hold the horizontal view on narrow screens such as 4:3 iPads.
    const fit = aspect < 1.5 ? Math.atan(Math.tan((f * Math.PI) / 360) * Math.min(1.18, 1.5 / aspect)) * (360 / Math.PI) : f;
    if (Math.abs(cam.fov - fit) > 0.01 || cam.aspect !== aspect) { cam.fov = fit; cam.aspect = aspect; cam.updateProjectionMatrix(); }
    cam.updateMatrixWorld(true);
  }
}
