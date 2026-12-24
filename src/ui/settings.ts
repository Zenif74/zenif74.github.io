import type { Settings } from '../core/save.ts';
import type { QualitySetting } from '../config/quality.ts';
import { CONTROL_HELP, TOUCH_HELP } from '../config/controls.ts';
import { button, el } from './dom.ts';

export function buildSettings(parent: HTMLElement, s: Settings, activeTier: () => string, touch: boolean, onChange: () => void, onClose: () => void, resetLessons: (() => void) | null = null,
  sessions: { count: number; copy: (button: HTMLElement, row: HTMLElement) => void } | null = null,
  report: (() => void) | null = null): void {
  const p = el('div', 'panel settings', '', parent);
  el('h2', '', 'Settings', p);
  const form = el('div', 'rows', '', p);
  const row = (label: string, input: HTMLElement): void => {
    const l = el('label', 'row', '', form); el('span', '', label, l); l.appendChild(input);
  };
  const select = <T extends string>(opts: ReadonlyArray<readonly [T, string]>, value: T, set: (v: T) => void): HTMLSelectElement => {
    const n = el('select');
    for (const [v, t] of opts) { const o = el('option', '', t, n); o.value = v; }
    n.value = value;
    n.addEventListener('change', () => { set(n.value as T); onChange(); });
    return n;
  };
  const slider = (value: number, set: (v: number) => void): HTMLInputElement => {
    const n = el('input'); n.type = 'range'; n.min = '0'; n.max = '1'; n.step = '0.05'; n.value = String(value);
    n.addEventListener('input', () => { set(Number(n.value)); onChange(); });
    return n;
  };
  const check = (value: boolean, set: (v: boolean) => void): HTMLInputElement => {
    const n = el('input'); n.type = 'checkbox'; n.checked = value;
    n.addEventListener('change', () => { set(n.checked); onChange(); });
    return n;
  };
  row('Quality', select<QualitySetting>([['auto', `Auto (${activeTier()})`], ['high', 'High'], ['mid', 'Mid'], ['low', 'Low'], ['potato', 'Potato']], s.quality, (v) => { s.quality = v; }));
  row('Effects volume', slider(s.sfx, (v) => { s.sfx = v; }));
  row('Music volume', slider(s.music, (v) => { s.music = v; }));
  row(touch ? 'Mute' : 'Mute (M)', check(s.muted, (v) => { s.muted = v; }));
  row('Reduced motion', select([['auto', 'Follow system'], ['on', 'On'], ['off', 'Off']] as const, s.reducedMotion, (v) => { s.reducedMotion = v; }));
  row('Touch buttons', select([['auto', 'Auto'], ['on', 'Always'], ['off', 'Never']] as const, s.touch, (v) => { s.touch = v; }));
  row('Autopilot rides for you', check(s.assist, (v) => { s.assist = v; }));
  if (report) { const r = el('div', 'row', '', form); el('span', '', 'How the game runs here', r); button('Device report', report, r); }
  if (resetLessons) {
    const r = el('div', 'row', '', form); el('span', '', 'Learn to Surf', r);
    const b = button('Clear the ticks', () => { resetLessons(); b.textContent = 'Cleared'; b.disabled = true; }, r);
  }
  if (sessions) {
    const r = el('div', 'row share-row', '', form); el('span', '', sessions.count === 1 ? 'Last session, for a playtest' : `Last ${sessions.count} sessions, for a playtest`, r);
    const b = button('Copy the lines', () => sessions.copy(b, r), r);
  }
  el('h3', '', 'Controls', p);
  const dl = el('dl', 'keys', '', p);
  for (const [k, d] of touch ? TOUCH_HELP : CONTROL_HELP) { el('dt', '', k, dl); el('dd', '', d, dl); }
  button('Done', onClose, p, 'primary');
}
