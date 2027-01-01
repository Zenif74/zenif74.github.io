import type { Page } from '@playwright/test';
import { Hand } from './hand.ts';

/** Stop the clock and draw one frame, so the test decides when time passes. */
export const settle = (p: Page) => p.evaluate(() => { const d = window.__surf.debug; d.freeze(true); d.advance(0.02); d.render(); });

/** What a player presses when a prompt shows: the key, and the button. A tap is let go at once, the rest is held. */
const PRESS: Record<string, readonly [string, string, boolean]> = {
  paddle: ['KeyW', 'pump', false], takeoff: ['Space', 'launch', true], drop: ['KeyA', 'drop', false], pump: ['KeyW', 'pump', true], climb: ['KeyD', 'climb', false],
  launch: ['Space', 'launch', true], slow: ['KeyS', 'slow', false], fallBack: ['KeyS', 'slow', false], deeper: ['KeyS', 'slow', false], tuck: ['ShiftLeft', 'tuck', false],
  barrelUp: ['KeyD', 'climb', false], barrelDown: ['KeyA', 'drop', false], run: ['KeyW', 'pump', true], exit: ['KeyD', 'climb', false],
};

/** Reads the prompt ten times a second and does only what it says, with real keys or real touches. Returns the seconds until the ride ends, or `stop` says so. */
export async function rideByPrompts(p: Page, by: 'keys' | 'thumbs', stop: (i: { state: string; cue: string | null; time: number }) => boolean = () => false): Promise<number> {
  const hand = by === 'thumbs' ? await Hand.on(p) : null, column = by === 'thumbs' ? 1 : 0;
  const down = async (b: string): Promise<void> => { if (hand) await hand.press(b === 'tuck' ? 2 : 1, b); else await p.keyboard.down(b); };
  const up = async (b: string): Promise<void> => { if (hand) await hand.lift(b === 'tuck' ? 2 : 1); else await p.keyboard.up(b); };
  const held = new Set<string>();
  for (let t = 0; t < 40; t += 0.1) {
    const { state, cue, time } = await p.evaluate(() => window.__surf.debug.info());
    if (state === 'RESULTS' || stop({ state, cue, time })) { for (const b of held) await up(b); return time; }
    const press = cue ? PRESS[cue] ?? null : null, tuck = PRESS['tuck']![column] as string, want = new Set<string>();
    if (press) want.add(press[column] as string);
    if (state === 'BARREL') want.add(tuck);
    for (const b of held) if (!want.has(b)) { held.delete(b); await up(b); }
    for (const b of want) if (!held.has(b)) { held.add(b); await down(b); }
    await p.evaluate(() => { const d = window.__surf.debug; d.advance(0.1, 'RESULTS'); d.render(); });
    if (press?.[2]) { const b = press[column] as string; held.delete(b); await up(b); }
  }
  throw new Error('the lesson did not end');
}
