import { Autopilot } from '../src/game/autopilot.ts';
import { PHYS } from '../src/game/physics.ts';
import type { Session } from '../src/game/session.ts';
import { BARREL_HOLD, tubeCloses } from '../src/game/wave.ts';

/**
 * A stand-in for someone who has got good and takes risks: drops in late, presses at the lip and not before it,
 * spins and grabs, and sits deep in the barrel. It sets where the top grade belongs.
 */
export class Ace {
  private base = new Autopilot();
  private wasUp = false;
  private lip: number; private leave: number;
  /** `lip`: how near the crest to press, as a share of the face. `leave`: wave progress into the barrel at which to head out. */
  constructor(lip = 0.2, leave = 0.15) { this.lip = lip; this.leave = leave; }
  update(s: Session): void {
    const i = s.input, p = s.surfer, w = s.wave;
    this.base.update(s, i);
    if (s.state === 'PADDLE') { i.jump = s.takeoffOpen && p.face < 0.12; return; }
    if (s.state === 'AIR') {
      const high = p.vy > -PHYS.airGravity * 0.12;
      i.left = high; i.tuck = true;
      return;
    }
    if (s.state === 'BARREL') {
      const late = w.p > tubeCloses(s.spec, w.p) - BARREL_HOLD + this.leave;
      i.stall = !late && p.r > 1; i.pump = late || p.r < -1;
      return;
    }
    // One fresh press at the lip, never a held key.
    const up = s.state === 'RIDE' && w.p < 0.78 && p.face < this.lip && p.heading > 0.26 && p.speed > PHYS.airMinSpeed;
    i.jump = up && !this.wasUp; this.wasUp = up;
  }
}
