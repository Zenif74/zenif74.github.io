import { DEEP, type Session } from './session.ts';
import type { WipeoutCause } from './state.ts';

/** The one thing that would have helped most in a finished session. */
export type Advice = WipeoutCause | 'missed' | 'noBarrel' | 'noAir' | 'shallow' | 'spin';

/** Falls that keep happening come first, then a part of the game not met yet, then how to get more out of it. */
export function adviceFor(s: Session): Advice {
  let worst: WipeoutCause | null = null;
  for (const c of Object.keys(s.causes) as WipeoutCause[]) if (!worst || s.causes[c]! > s.causes[worst]!) worst = c;
  if (worst && s.causes[worst]! > 1) return worst;
  if (s.missed > 0) return 'missed';
  if (s.longestBarrel < 0.5) return worst ?? 'noBarrel';
  if (s.biggestAir <= 0) return worst ?? 'noAir';
  if (worst) return worst;
  return s.deepest < DEEP ? 'shallow' : 'spin';
}
