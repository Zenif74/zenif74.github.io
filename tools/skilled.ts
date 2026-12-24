import { Rng } from '../src/core/rng.ts';
import { STEP, type Session } from '../src/game/session.ts';
import { Ace } from './ace.ts';

/**
 * A good player, not a perfect one: goes for the same risks as the ace, but every key change lands late by a different
 * amount, some launches are never tried, and some trims in the barrel are held too long. A model, not a person.
 */
export class Skilled {
  private ace: Ace;
  private rng: Rng;
  private lag: number;
  private queue: { at: number; keys: Session['input'] }[] = [];
  private n = 0; private last = '';
  private skip = false; private wasRide = false;
  /** People press for the lip before they get there, so the launch leads by about the time the hand takes. */
  constructor(seed: number, lag = 0.15) { this.rng = new Rng(seed * 6007 + 5); this.lag = lag; this.ace = new Ace(0.2 + lag * 1.1, 0.16 - lag * 0.12); }
  update(s: Session): void {
    this.n++;
    this.ace.update(s);
    const i = s.input, want = { ...i };
    const ride = s.state === 'RIDE';
    if (ride && !this.wasRide) this.skip = this.rng.next() < 0.25;
    this.wasRide = ride;
    if (this.skip && ride) want.jump = false;
    const key = JSON.stringify(want);
    if (key !== this.last) {
      this.last = key;
      // Keys change in the order they were meant, each a little late.
      const at = this.n + Math.round((this.lag * this.rng.range(0.6, 1.6)) / STEP);
      this.queue.push({ at: Math.max(at, this.queue.at(-1)?.at ?? 0), keys: want });
    }
    while (this.queue.length > 1 && this.queue[1]!.at <= this.n) this.queue.shift();
    if (this.queue[0] && this.queue[0].at <= this.n) Object.assign(i, this.queue[0].keys);
    else for (const k of Object.keys(i) as (keyof typeof i)[]) i[k] = false;
  }
}
