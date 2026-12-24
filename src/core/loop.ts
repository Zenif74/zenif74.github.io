const MAX_DT = 1 / 30;

/** requestAnimationFrame driver. Limits renders on capped tiers; the simulation step is fixed elsewhere. */
export class Loop {
  running = false;
  fpsCap = 0;
  private raf = 0;
  private last = -1;
  private frame: (dt: number, rawMs: number) => void;

  constructor(frame: (dt: number, rawMs: number) => void) { this.frame = frame; }

  start(): void {
    if (this.running) return;
    this.running = true;
    this.last = -1;
    this.raf = requestAnimationFrame(this.tick);
  }

  stop(): void {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  /** Forget the elapsed time, so a long gap never reaches the simulation. */
  resetClock(): void { this.last = -1; }

  private tick = (now: number): void => {
    if (!this.running) return;
    this.raf = requestAnimationFrame(this.tick);
    if (this.last < 0) { this.last = now; return; }
    const ms = now - this.last;
    // 3 ms of slack stops a 60 Hz display from falling to 20 fps when a frame arrives slightly early.
    if (this.fpsCap > 0 && ms < 1000 / this.fpsCap - 3) return;
    this.last = now;
    this.frame(Math.min(ms / 1000, MAX_DT), ms);
  };
}
