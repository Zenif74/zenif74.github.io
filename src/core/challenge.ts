import { WAVE_SET, type Mode } from '../game/wave.ts';
import { SEEDS, waveCode } from './rng.ts';

/** Somebody's waves and the score to beat on them, as carried by a link. `set` is the order of waves it was ridden on. */
export interface Challenge { seed: number; mode: Mode; beat: number; set: number }

/** A link that opens the game on these waves. `page` is the address of the game, without a query. */
export const challengeLink = (page: string, seed: number, mode: Mode, score: number, set = WAVE_SET): string =>
  `${page}?code=${waveCode(seed)}${mode === 'class' ? '&mode=class' : ''}&beat=${Math.round(score)}${set > 1 ? `&set=${set}` : ''}`;

/** Links from before there were sets name none, and mean set 1. Anybody can write a link, so anything but four digits is no challenge, and a strange score is left out. */
export function parseChallenge(q: URLSearchParams): Challenge | null {
  const code = q.get('code') ?? '', beat = q.get('beat') ?? '';
  if (!/^\d{4}$/.test(code) || Number(code) >= SEEDS) return null;
  return { seed: Number(code), mode: q.get('mode') === 'class' ? 'class' : 'full', beat: /^\d{1,7}$/.test(beat) ? Number(beat) : 0, set: q.has('set') ? WAVE_SET : 1 };
}
