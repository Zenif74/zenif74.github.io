import type { Action } from '../config/controls.ts';
import type { Cue, GameState } from '../game/state.ts';
import { ICONS, type IconName } from './art.ts';
import { art, el } from './dom.ts';

export type TouchSetting = 'auto' | 'on' | 'off';
export type InputMode = 'touch' | 'keys';

type Name = 'climb' | 'drop' | 'slow' | 'launch' | 'tuck' | 'pump';
type Context = 'ride' | 'paddle' | 'air';

/** What each button does and says. The label changes with what the button would do now. */
const BUTTONS: Readonly<Record<Name, { side: 0 | 1; action: Action; air?: Action; label: Readonly<Record<Context, string>>; icon: IconName }>> = {
  climb: { side: 0, action: 'right', label: { ride: 'Climb', paddle: '', air: 'Spin' }, icon: 'up' },
  drop: { side: 0, action: 'left', label: { ride: 'Drop', paddle: '', air: 'Unspin' }, icon: 'down' },
  slow: { side: 0, action: 'stall', label: { ride: 'Slow', paddle: '', air: '' }, icon: 'slow' },
  launch: { side: 1, action: 'jump', label: { ride: 'Launch', paddle: 'Stand up', air: '' }, icon: 'launch' },
  tuck: { side: 1, action: 'tuck', label: { ride: 'Tuck', paddle: '', air: 'Grab' }, icon: 'tube' },
  pump: { side: 1, action: 'pump', air: 'spinRight', label: { ride: 'Pump', paddle: 'Paddle', air: 'Flip' }, icon: 'pump' },
};
const NAMES = Object.keys(BUTTONS) as Name[];

/** The button that answers each prompt. */
export const CUE_BUTTON: Readonly<Record<Cue, Name>> = {
  paddle: 'pump', takeoff: 'launch', drop: 'drop', pump: 'pump', climb: 'climb', launch: 'launch', slow: 'slow', tuck: 'tuck',
  barrelUp: 'climb', barrelDown: 'drop', run: 'pump', exit: 'climb', fallBack: 'slow', deeper: 'slow', ease: 'slow',
};

export interface Spot { x: number; y: number; r: number }
/**
 * The nearest button to a thumb, or -1. A thumb is wide and nobody looks at it, so a near miss still counts:
 * up to `slack` button radii from the centre.
 */
export function nearestSpot(spots: ReadonlyArray<Spot | null>, x: number, y: number, slack = 1.75): number {
  let best = -1, score = slack;
  for (let i = 0; i < spots.length; i++) {
    const s = spots[i];
    if (!s) continue;
    const d = Math.hypot(x - s.x, y - s.y) / s.r;
    if (d < score) { score = d; best = i; }
  }
  return best;
}

/** Start with the buttons on a device whose main pointer is a finger. */
export const startsWithTouch = (coarse: boolean, touchPoints: number): boolean => coarse && touchPoints > 0;

export interface TouchTarget { hold(id: number, a: Action | null): void }

/**
 * Thumb controls: two clusters in the lower corners, so the middle of the wave stays clear. Plain DOM that changes only
 * when a button is pressed or the rider's situation changes, which costs nothing between presses.
 */
export class TouchControls {
  readonly root: HTMLElement;
  private input: TouchTarget;
  private nodes = {} as Record<Name, HTMLElement>;
  private labels = {} as Record<Name, HTMLElement>;
  private spots: (Spot | null)[] = NAMES.map(() => null);
  private stale = true;
  private context: Context = 'ride';
  private cue: Cue | null = null;
  private shown = false;
  /** Which button each finger is on. */
  private fingers = new Map<number, number>();

  constructor(parent: HTMLElement, input: TouchTarget, onPause: () => void, onMute: () => void) {
    this.input = input;
    this.root = el('div', 'touch', '', parent);
    const sides = [el('div', 'thumb left', '', this.root), el('div', 'thumb right', '', this.root)];
    for (const n of NAMES) {
      const b = BUTTONS[n], node = el('div', `tb ${n}`, '', sides[b.side]);
      art(ICONS[b.icon], 'icon', node);
      this.nodes[n] = node; this.labels[n] = el('span', '', b.label.ride, node);
      node.dataset['action'] = b.action;
    }
    for (const side of sides) {
      // Safari starts its own back swipe, magnifier and double-tap zoom from the first touch, so that is where they are refused.
      side.addEventListener('touchstart', (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false });
      side.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        // Without capture a thumb that slides off the pad would never let go.
        try { side.setPointerCapture(e.pointerId); } catch { /* a made-up event in a test has no pointer to capture */ }
        this.move(e.pointerId, e.clientX, e.clientY, side === sides[1] ? 1 : 0);
      });
      side.addEventListener('pointermove', (e) => {
        if (this.fingers.has(e.pointerId)) this.move(e.pointerId, e.clientX, e.clientY, side === sides[1] ? 1 : 0);
      });
      for (const t of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) side.addEventListener(t, (e) => this.lift(e.pointerId));
    }
    const top = el('div', 'touch-top', '', this.root);
    const small = (cls: string, name: string, run: () => void): void => {
      const b = el('button', cls, '', top); b.type = 'button'; b.setAttribute('aria-label', name); b.tabIndex = -1;
      b.addEventListener('click', run);
    };
    small('tt pause-b', 'Pause', onPause); small('tt mute-b', 'Sound on or off', onMute);
    window.addEventListener('resize', () => { this.stale = true; });
  }

  /** Positions are read once per layout, never during a slide. */
  private measure(): void {
    this.stale = false;
    NAMES.forEach((n, i) => {
      const r = this.nodes[n].getBoundingClientRect();
      this.spots[i] = r.width > 0 ? { x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width / 2 } : null;
    });
  }

  private move(id: number, x: number, y: number, side: 0 | 1): void {
    if (this.stale) this.measure();
    const at = nearestSpot(this.spots, x, y), i = at >= 0 && BUTTONS[NAMES[at]!].side === side ? at : -1, old = this.fingers.get(id) ?? -1;
    if (this.fingers.has(id) && (i === old || i < 0)) return;
    this.fingers.set(id, i);
    if (i < 0) return;
    const b = BUTTONS[NAMES[i]!];
    // A pump still held at the lip must not turn into a flip, so the meaning is fixed when the thumb goes down.
    this.input.hold(id, this.context === 'air' && b.air ? b.air : b.action);
    this.paint();
  }
  private lift(id: number): void {
    if (!this.fingers.delete(id)) return;
    this.input.hold(id, null);
    this.paint();
  }
  private paint(): void {
    const on = new Set(this.fingers.values());
    NAMES.forEach((n, i) => this.nodes[n].classList.toggle('down', on.has(i)));
  }

  /** Let go of everything, for a pause or a lost window. */
  release(): void { for (const id of [...this.fingers.keys()]) this.lift(id); }

  show(on: boolean): void {
    if (on === this.shown) return;
    this.shown = on; this.stale = true;
    this.root.classList.toggle('on', on);
    if (!on) this.release();
  }

  setMuted(m: boolean): void { this.root.classList.toggle('muted', m); }

  update(state: GameState, cue: Cue | null): void {
    if (!this.shown) return;
    const c: Context = state === 'PADDLE' ? 'paddle' : state === 'AIR' ? 'air' : 'ride';
    if (c !== this.context) {
      this.context = c;
      // Buttons with nothing to do fade back but keep their place, so a thumb never has to look for them.
      for (const n of NAMES) {
        const t = BUTTONS[n].label[c];
        if (t) this.labels[n].textContent = t;
        this.nodes[n].classList.toggle('idle', !t);
      }
    }
    if (cue !== this.cue) {
      if (this.cue) this.nodes[CUE_BUTTON[this.cue]].classList.remove('now');
      // 'ease' asks the thumb to let go, so its button must not light up.
      if (cue && cue !== 'ease') this.nodes[CUE_BUTTON[cue]].classList.add('now');
      this.cue = cue;
    }
  }
}

/** How near the side of the screen Safari listens for a swipe between pages, px. */
const EDGE = 28;

/** Safari on iPad ignores parts of the viewport tag and touch-action, so the gestures are also refused one by one. */
export function guardGestures(doc: Document): void {
  const scrolls = (t: EventTarget | null): boolean => t instanceof Element && t.closest('.panel') !== null;
  const text = (t: EventTarget | null): boolean => t instanceof Element && t.closest('.share, input, select, textarea') !== null;
  const stop = (e: Event): void => { if (e.cancelable) e.preventDefault(); };
  for (const t of ['gesturestart', 'gesturechange', 'gestureend']) doc.addEventListener(t, stop, { passive: false });
  doc.addEventListener('touchmove', (e) => { if (e.touches.length > 1 || !scrolls(e.target)) stop(e); }, { passive: false });
  // A touch that begins at the very edge is Safari's back or forward swipe, which would leave the game mid-wave.
  doc.addEventListener('touchstart', (e) => {
    const x = e.touches[0]?.clientX ?? 99;
    if ((x < EDGE || x > window.innerWidth - EDGE) && !(e.target instanceof Element && e.target.closest('button, .panel'))) stop(e);
  }, { passive: false });
  doc.addEventListener('dblclick', stop);
  doc.addEventListener('contextmenu', (e) => { if (!text(e.target)) stop(e); });
}
