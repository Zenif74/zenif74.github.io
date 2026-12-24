/** Everything the renderer needs to pose the board and the surfer, plus physics state. */
export interface SurferState {
  x: number; y: number; z: number;
  /** Speed over the wave face, m/s, in the wave frame. */
  speed: number;
  /** 0 = straight down the line, positive = up the face. */
  heading: number;
  /** Smoothed rail pressure, -1..1. Positive turns up the face. */
  rail: number;
  /** 0..1 */
  crouch: number;
  /** Airborne rotation, rad. */
  airYaw: number; airRoll: number;
  vx: number; vy: number; vz: number;
  /** 0 = crest, 1 = trough, above 1 = flats. */
  face: number;
  /** Distance ahead of the breaking point, m. */
  r: number;
  /** 1 right after a pump, decays to 0. */
  pumpFx: number;
  /** Seconds since the current pose began, for animation. */
  poseTime: number;
  grab: boolean;
}

export const newSurfer = (): SurferState => ({
  x: 0, y: 0, z: -2.4, speed: 0, heading: 0, rail: 0, crouch: 0, airYaw: 0, airRoll: 0,
  vx: 0, vy: 0, vz: 0, face: 1, r: 9, pumpFx: 0, poseTime: 0, grab: false,
});

export function copySurfer(a: SurferState, b: SurferState): void {
  b.x = a.x; b.y = a.y; b.z = a.z; b.speed = a.speed; b.heading = a.heading; b.rail = a.rail;
  b.crouch = a.crouch; b.airYaw = a.airYaw; b.airRoll = a.airRoll; b.vx = a.vx; b.vy = a.vy; b.vz = a.vz;
  b.face = a.face; b.r = a.r; b.pumpFx = a.pumpFx; b.poseTime = a.poseTime; b.grab = a.grab;
}
