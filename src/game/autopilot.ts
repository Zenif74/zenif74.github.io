import type { Session } from './session.ts';
import type { InputState } from './state.ts';
import { PHYS } from './physics.ts';
import { collapseAt, tubeCloses, tubeOpens } from './wave.ts';

/**
 * Plays through the same InputState as the keyboard. It weaves between the bottom of the face and the lip,
 * pumps at the bottom, launches when it arrives at the lip fast, tucks when the barrel opens, and kicks out
 * before the closeout.
 */
export class Autopilot {
  private climbing = true;
  private pumpTick = 0;
  private lipCount = 0;
  private wave = -1;
  private spin = 0;

  update(s: Session, out: InputState): void {
    out.left = out.right = out.pump = out.stall = out.jump = out.tuck = out.spinLeft = out.spinRight = out.reset = false;
    if (s.waveIndex !== this.wave) { this.wave = s.waveIndex; this.climbing = false; this.lipCount = 0; }
    const p = s.surfer, w = s.wave;
    this.pumpTick = (this.pumpTick + 1) % 20;
    switch (s.state) {
      case 'PADDLE':
        out.pump = true;
        out.jump = s.takeoffOpen && p.face < 0.62;
        return;
      case 'AIR': {
        // Spin only with plenty of hang time left, then let the board settle.
        if (p.vy > 1.2 && this.spin > 0) out.left = true;
        out.tuck = p.vy < 2.5 && p.vy > -1.5;
        this.climbing = false;
        return;
      }
      case 'BARREL':
        out.tuck = true;
        this.steer(p.face > 0.68 ? 0.22 : p.face < 0.5 ? -0.25 : 0, p.heading, out);
        out.stall = p.r > 5.5 && w.p < tubeCloses(s.spec, w.p) - 0.07;
        out.pump = p.r < 0 || w.p > tubeCloses(s.spec, w.p) - 0.05;
        return;
      case 'RIDE': break;
      default: return;
    }

    // Kick out over the back before it all comes down.
    if (w.p > PHYS.exitFrom) { out.right = true; return; }

    const section = s.section;
    const tubeSoon = s.spec.barrel > 0 && w.p > tubeOpens(s.spec, w.p) - 0.03 && w.p < tubeCloses(s.spec, w.p) - 0.01;
    if (tubeSoon) {
      out.tuck = w.hollow > 0.55 && p.r < 13;
      out.stall = p.r > 7 && p.speed > 3.5;
      out.pump = p.r < 1 && this.pumpTick < 10;
      this.steer(p.face > 0.7 ? 0.25 : p.face < 0.5 ? -0.3 : 0, p.heading, out);
      return;
    }

    if (this.climbing && p.face < 0.2) { this.climbing = false; this.lipCount++; }
    if (!this.climbing && p.face > 0.8) this.climbing = true;
    const behind = collapseAt(p.r + 2, w) > 0.1;
    out.pump = p.face > 0.62 && p.face < 1.1 && this.pumpTick < 8;
    if (p.r > 20 && p.speed > 4) out.stall = true;
    if (this.climbing) {
      this.steer(behind ? 0.5 : 0.95, p.heading, out);
      const wantAir = (section === 'Shoulder' || this.lipCount % 2 === 1) && p.speed > 6.2 && w.p < 0.74;
      if (wantAir && p.face < 0.23 && p.heading > 0.3) { out.jump = true; this.spin = p.speed > 7.5 ? 1 : 0; }
    } else this.steer(-0.75, p.heading, out);
  }

  private steer(target: number, heading: number, out: InputState): void {
    const d = target - heading;
    if (d > 0.12) out.right = true; else if (d < -0.12) out.left = true;
  }
}
