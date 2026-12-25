import { clamp, damp, DEG, lerp, smoothstep, wrapAngle } from '../core/mathx.ts';
import type { InputState } from './state.ts';
import type { SurferState } from './surfer.ts';
import {
  collapseAt, crestZ, curlAt, faceWidth, powerAt, steepAt, swellHeight, waveHeight, type WaveState,
} from './wave.ts';

export const PHYS = {
  gravity: 9.81,
  slope: 0.4,
  drag: 0.055,
  trim: 1.13,
  turnRate: 2.7,
  /** Steepest climb and drop a held key settles at, rad. */
  climbMax: 1.3,
  dropMax: 0.9,
  /** Turn rate left past the drop limit, for cutbacks. */
  cutbackBite: 0.45,
  railIn: 9,
  railOut: 7,
  railDrag: 0.22,
  /** Extra push, m/s², for a rider the break is about to catch. */
  catchUp: 8,
  pumpGain: 2.5,
  pumpWindow: 0.25,
  pumpCooldown: 0.55,
  pumpZone: [0.6, 1.12],
  pumpTop: 0.33,
  /** Wave progress after which the rider may go over the back. */
  kickOutFrom: 0.7,
  /** From here on the game asks the player to leave, so holding the climb key at the lip always does it. */
  exitFrom: 0.78,
  stall: 5.5,
  /** Holding the tuck while the barrel is called drops the rider back to this far ahead of the break, m, where the tube forms. */
  tuckSpot: 7.5,
  /** Inside, a rider who only holds on keeps pace with the tube at its mouth. Deep down, or pumping, the wave pushes them out. */
  tubeTrim: 0.91,
  tubePush: 0.98,
  tubeRound: 1.5,
  airGravity: 8.2,
  /** Slow enough that anybody who climbs and presses Launch flies. Speed decides how high, not whether. */
  airMinSpeed: 4.6,
  /** Launch held on the way up still counts at the lip this long after the press, and a tap this long, s. */
  jumpHold: 2.2,
  jumpTap: 0.65,
  /** The wave lifts a rider who has asked for a launch: extra drive, m/s², up to this speed, m/s, and the climb it steers to, rad. */
  lift: 11,
  liftSpeed: 7.4,
  liftHeading: 0.95,
  /** A press this fresh, s, on a board that has not sat on the lip for longer than that, is a clean lip. */
  cleanLip: 0.1,
  cleanFloat: 0.2,
  airYawRate: 400 * DEG,
  airRollRate: 420 * DEG,
  /** Height above the water, m, below which a falling board levels itself. */
  landAssist: 0.8,
  landYaw: 20 * DEG,
  landRoll: 25 * DEG,
  maxSpeed: 17,
} as const;

/** Bookkeeping the rider needs between steps. */
export interface RideMemory {
  pumpPressed: number;
  pumpHeld: boolean;
  pumpCool: number;
  lastPumpFace: number;
  /** 1 good pump, -1 stalled at the top, -2 pressed too early, -3 too late, 0 nothing. Set for one step. */
  pumpResult: number;
  jumpBuffer: number;
  jumpHeld: boolean;
  floatTime: number;
  overLip: boolean;
}

export const newRideMemory = (): RideMemory => ({
  pumpPressed: 9, pumpHeld: false, pumpCool: 0, lastPumpFace: 0, pumpResult: 0,
  jumpBuffer: 9, jumpHeld: false, floatTime: 0, overLip: false,
});

/** Refresh the values derived from position. */
export function locate(s: SurferState, w: WaveState): void {
  s.r = s.x - w.sb;
  s.face = (crestZ(s.r, w) - s.z) / faceWidth(s.r, w);
}

export const inPumpZone = (face: number): boolean => face >= PHYS.pumpZone[0]! && face <= PHYS.pumpZone[1]!;

/**
 * How much of a turn still bites, 0..1. Holding a key drives the board up or down the face instead of spinning it
 * back toward the break. A long hold from high on the face still comes round for a cutback; out on the flats it does not.
 */
export function holdLimit(heading: number, rail: number, face: number): number {
  if (rail * heading <= 0) return 1;
  if (heading > 0) return 1 - smoothstep(PHYS.climbMax - 0.35, PHYS.climbMax, heading);
  const flats = smoothstep(0.85, 1.25, face);
  const max = lerp(PHYS.dropMax, 0.2, flats);
  return 1 - smoothstep(max - 0.3, max, -heading) * lerp(1 - PHYS.cutbackBite, 1, flats);
}

/**
 * One fixed step on the wave face. The board is a point with a heading. Fins make velocity follow the
 * heading, gravity acts along the slope, the wave drives the board near the pocket, and turning costs speed.
 */
export function stepRide(
  s: SurferState, m: RideMemory, input: InputState, w: WaveState, peel: number, inBarrel: boolean, t: number, dt: number,
): void {
  locate(s, w);
  m.pumpResult = 0;
  const e = 0.12;
  const gz = (swellHeight(s.x, s.z + e, w) - swellHeight(s.x, s.z - e, w)) / (2 * e);
  const gx = (swellHeight(s.x + e, s.z, w) - swellHeight(s.x - e, s.z, w)) / (2 * e);
  const sz = gz / Math.sqrt(1 + gz * gz);
  const sx = gx / Math.sqrt(1 + gx * gx);
  const curl = curlAt(s.r, w);

  // Rail pressure and heading.
  const want = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  s.rail = damp(s.rail, want, want !== 0 ? PHYS.railIn : PHYS.railOut, dt);
  const grip = smoothstep(1, 5, s.speed);
  const rate = PHYS.turnRate * grip * (inBarrel ? 0.45 : input.tuck ? 0.75 : 1);
  s.heading += s.rail * rate * holdLimit(s.heading, s.rail, s.face) * dt;
  // One key is a whole launch: from anywhere on the face it points the board at the lip. A player who steers down means down.
  const going = !inBarrel && want >= 0 && jumpLive(m) && s.face < 1.15;
  if (going) s.heading = Math.max(s.heading, damp(s.heading, PHYS.liftHeading, 7, dt));
  else if (want === 0) {
    // Hands off, the board settles into trim around mid-face.
    const target = clamp((s.face - 0.56) * 1.3, -0.45, 0.6);
    s.heading += wrapAngle(target - s.heading) * (1 - Math.exp(-(inBarrel ? 1.2 : 2.1) * dt));
  }
  if (inBarrel) s.heading = clamp(s.heading, -0.5, 0.5);
  s.heading = wrapAngle(s.heading);
  const ch = Math.cos(s.heading), sh = Math.sin(s.heading);

  // Pump: an edge-triggered press that lands within a short window of the bottom third.
  if (input.pump && !m.pumpHeld) m.pumpPressed = 0; else m.pumpPressed += dt;
  m.pumpHeld = input.pump;
  m.pumpCool -= dt;
  if (m.pumpCool <= 0 && m.pumpPressed <= PHYS.pumpWindow) {
    if (inPumpZone(s.face)) {
      const travelled = Math.abs(s.face - m.lastPumpFace) > 0.02 || m.pumpCool < -1.2 ? 1 : 0.4;
      const boost = PHYS.pumpGain * travelled * (0.45 + 0.55 * powerAt(s.r));
      s.speed += boost * clamp((PHYS.maxSpeed - s.speed) / 7, 0, 1);
      m.pumpCool = PHYS.pumpCooldown; m.pumpPressed = 9; m.lastPumpFace = s.face; m.pumpResult = 1;
      s.pumpFx = 1;
    } else if (m.pumpPressed + dt > PHYS.pumpWindow && s.face >= PHYS.pumpTop) {
      // The press ran out without meeting the zone. It costs nothing, but the player should know which way they missed.
      // On the way into the zone the press was early, on the way out it was late.
      m.pumpPressed = 9; m.pumpResult = (s.face < PHYS.pumpZone[0]!) === (s.heading < 0) ? -2 : -3;
    } else if (s.face < PHYS.pumpTop) {
      s.speed *= 0.86; m.pumpCool = PHYS.pumpCooldown; m.pumpPressed = 9; m.pumpResult = -1;
    }
  }
  s.pumpFx = Math.max(0, s.pumpFx - dt * 2.6);

  // Speed along the heading.
  const band = 1 - smoothstep(1.0, 1.6, s.face);
  const drive = powerAt(s.r) * band * (0.55 + 0.45 * steepAt(s.r)) * (input.pump ? 1.08 : 1);
  const vt = peel * PHYS.trim * (inBarrel ? input.pump ? PHYS.tubePush : lerp(PHYS.tubePush, PHYS.tubeTrim, smoothstep(3, 7, s.r)) : 1);
  let a = PHYS.drag * vt * vt * drive * Math.max(0, 0.35 + 0.65 * ch);
  a -= PHYS.drag * s.speed * s.speed;
  a -= PHYS.gravity * PHYS.slope * (sz * sh + sx * ch);
  a -= Math.abs(s.rail) * PHYS.railDrag * s.speed * (0.35 + 0.65 * Math.abs(sh));
  if (input.stall) a -= PHYS.stall * smoothstep(2.4, 6, s.speed);
  else if (input.tuck && !inBarrel) a += w.calling ? -PHYS.stall * smoothstep(PHYS.tuckSpot, PHYS.tuckSpot + 2.5, s.r) * smoothstep(2.8, 4.5, s.speed) : 0.35;
  // The wave shoves a rider who falls back, up to a little over trim speed. Stalling still gives it up.
  if (!inBarrel && !input.stall) a += PHYS.catchUp * (1 - smoothstep(-1, 5, s.r)) * (1 - smoothstep(vt, vt * 1.25, s.speed));
  if (going) a += PHYS.lift * (1 - smoothstep(PHYS.liftSpeed - 1.5, PHYS.liftSpeed, s.speed));
  s.speed = clamp(s.speed + a * dt, 0, PHYS.maxSpeed);

  // Move. Distance up the face is measured along the surface, so a steep wall takes longer to climb.
  const along = 1 / Math.sqrt(1 + gz * gz);
  s.vx = s.speed * ch;
  s.vz = s.speed * sh * along;
  // In front of the wave the water rushes back toward the face and carries the board with it.
  s.vz += 3.2 * smoothstep(0.92, 1.7, s.face);
  if (inBarrel) {
    const wobble = Math.sin(t * 2.3) * 0.55 + Math.sin(t * 3.9 + 1.3) * 0.35;
    s.vz += wobble * 0.75;
    // The tube is round: near the ceiling and near the floor it turns the board back toward the middle.
    s.vz += PHYS.tubeRound * (smoothstep(0.95, 1.25, s.face) - (1 - smoothstep(0.2, 0.42, s.face)));
  }
  s.x += s.vx * dt;
  s.z += s.vz * dt;
  locate(s, w);

  // At the lip: hold the board on top. It runs over the back only late in the wave, so a long climb cannot end the ride early.
  m.overLip = false;
  const kickingOut = w.p > PHYS.kickOutFrom && (curl <= 0.12 || (s.heading > 0.95 && s.speed > 3 && curl < 0.6))
    || w.p > PHYS.exitFrom && input.right && !inBarrel;
  if (s.face < 0.05 && !kickingOut) {
    s.z = crestZ(s.r, w) - 0.05 * faceWidth(s.r, w);
    s.heading = damp(s.heading, Math.min(s.heading, 0.05), 7, dt);
    m.floatTime += dt;
    m.overLip = curl > 0.12;
    if (m.floatTime > 0.9) s.heading -= 3 * dt;
    locate(s, w);
  } else if (s.face > 0.16) m.floatTime = 0;

  s.y = waveHeight(s.x, s.z, t, w);
  s.crouch = damp(s.crouch, input.tuck ? 1 : clamp(0.25 + s.pumpFx * 0.7 + Math.abs(s.rail) * 0.35, 0, 1), 9, dt);

  if (input.jump && !m.jumpHeld) m.jumpBuffer = 0; else m.jumpBuffer += dt;
  m.jumpHeld = input.jump;
}

/** True while a press of Space can still become an air: a tap for a moment, a hold for longer. */
export const jumpLive = (m: RideMemory): boolean => m.jumpBuffer < (m.jumpHeld ? PHYS.jumpHold : PHYS.jumpTap);

/** Speed the rider will have at the lip if they climb there from here. A climb costs about 3 m/s per face height. */
export const lipSpeed = (s: SurferState): number => s.speed - 3 * Math.max(0, s.face - 0.05);

/** True when a buffered jump press can become an air. */
export const canLaunch = (s: SurferState, m: RideMemory, w: WaveState): boolean =>
  jumpLive(m) && s.face < 0.24 && s.speed > PHYS.airMinSpeed
  && (s.heading > 14 * DEG || m.floatTime > 0) && s.heading < 150 * DEG && collapseAt(s.r, w) < 0.3;

/** Pressed at the lip, not on the way up to it. */
export const isCleanLip = (m: RideMemory): boolean => m.jumpBuffer <= PHYS.cleanLip && m.floatTime < PHYS.cleanFloat;

export function launch(s: SurferState, clean = false): void {
  const up = Math.max(Math.sin(s.heading), 0.35);
  s.vy = clamp(2.1 + s.speed * up * 0.74 + (clean ? 0.8 : 0), 4.4, 9.8);
  s.vx = Math.max(s.speed * Math.cos(s.heading), s.speed * 0.72);
  s.vz = -0.55;
  s.airYaw = s.heading; s.airRoll = 0;
}

export interface AirMemory { yawInput: number; rollInput: number; clean: boolean; time: number; grabTime: number; apex: number }
export const newAirMemory = (): AirMemory => ({ yawInput: 0, rollInput: 0, clean: false, time: 0, grabTime: 0, apex: 0 });

export type Landing = 'none' | 'clean' | 'bad';

export const landingErrors = (yaw: number, roll: number): { yaw: number; roll: number } => {
  const half = yaw - Math.PI * Math.round(yaw / Math.PI);
  return { yaw: Math.abs(half), roll: Math.abs(wrapAngle(roll)) };
};

/** Fixed step in the air. Untouched, the board levels itself; rotations are the player's to finish. */
export function stepAir(s: SurferState, m: AirMemory, input: InputState, w: WaveState, t: number, dt: number): Landing {
  m.time += dt;
  s.vy -= PHYS.airGravity * dt;
  s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt;
  s.vx = damp(s.vx, Math.max(s.vx * 0.9, 4), 0.4, dt);
  // Just before touching down the board squares itself up, so a key held a moment too long is not a wipeout.
  const landing = s.vy < 0 && s.y - waveHeight(s.x, s.z, t, w) < PHYS.landAssist;
  const yaw = landing ? 0 : (input.right ? 1 : 0) - (input.left ? 1 : 0);
  const roll = landing ? 0 : (input.spinRight ? 1 : 0) - (input.spinLeft ? 1 : 0);
  const level = 1 - Math.exp(-(landing ? 11 : 5.5) * dt);
  if (yaw !== 0) { s.airYaw += yaw * PHYS.airYawRate * dt; m.yawInput += yaw * PHYS.airYawRate * dt; }
  else s.airYaw += (Math.PI * Math.round(s.airYaw / Math.PI) - s.airYaw) * level;
  if (roll !== 0) { s.airRoll += roll * PHYS.airRollRate * dt; m.rollInput += roll * PHYS.airRollRate * dt; }
  else s.airRoll += (2 * Math.PI * Math.round(s.airRoll / (2 * Math.PI)) - s.airRoll) * level;
  s.grab = input.tuck;
  if (input.tuck) m.grabTime += dt;
  s.crouch = damp(s.crouch, input.tuck ? 1 : 0.55, 10, dt);
  s.rail = damp(s.rail, 0, 5, dt);
  s.heading = 0;
  locate(s, w);
  const ground = waveHeight(s.x, s.z, t, w);
  m.apex = Math.max(m.apex, s.y - ground);
  if (m.time < 0.12 || s.y > ground) return 'none';
  s.y = ground;
  const err = landingErrors(s.airYaw, s.airRoll);
  const ok = err.yaw <= PHYS.landYaw && err.roll <= PHYS.landRoll && collapseAt(s.r, w) < 0.6;
  s.speed = Math.max(4, Math.hypot(s.vx, s.vz) * (ok ? 0.97 : 0.4));
  s.heading = -0.15; s.airYaw = 0; s.airRoll = 0; s.grab = false; s.crouch = 1;
  return ok ? 'clean' : 'bad';
}
