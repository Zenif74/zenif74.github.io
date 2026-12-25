import { mascot } from './art.ts';
import { art, button, el } from './dom.ts';

/** Five words or fewer each. The prompts during the ride teach the rest. The pump comes first, with its meter. */
export const PANELS = [
  ['W', 'Pump low on the wave'],
  ['A / D', 'Drop down, climb up'],
  ['Shift', 'Hold as the barrel opens'],
] as const;
/** The same three things for thumbs. */
export const TOUCH_PANELS = [
  ['Pump', 'Tap low on the wave'],
  ['Climb / Drop', 'Left thumb steers'],
  ['Tuck', 'Hold as the barrel opens'],
] as const;

export function buildOnboarding(parent: HTMLElement, touch: boolean, onDone: () => void, onLearn: () => void): void {
  const p = el('div', 'panel onboard', '', parent);
  art(mascot('grin'), 'mascot', p);
  const row = el('div', 'cards', '', p);
  (touch ? TOUCH_PANELS : PANELS).forEach(([k, t], i) => {
    const c = el('div', `card c${i}`, '', row);
    el('kbd', '', k, c); el('h3', '', t, c);
    if (i === 0) { const g = el('div', 'gauge demo', '', c); el('b', 'sweet', touch ? '' : 'W', g); el('i', '', '', g); }
  });
  const nav = el('div', 'nav inline', '', p);
  button('Go (Enter)', onDone, nav, 'primary', 'surf');
  button('Try one lesson first (L)', onLearn, nav, 'b-learn', 'ring');
}
