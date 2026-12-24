import { KEY_MAP, PREVENT_DEFAULT, type Action } from '../config/controls.ts';
import type { InputState } from '../game/state.ts';

const HELD: ReadonlyArray<keyof InputState & Action> = ['left', 'right', 'pump', 'stall', 'jump', 'tuck', 'spinLeft', 'spinRight', 'reset'];

export interface KeyLike {
  code: string; repeat?: boolean; metaKey?: boolean; ctrlKey?: boolean; altKey?: boolean;
  target?: unknown; preventDefault?: () => void;
}

/** Turns keys and touch buttons into held actions, and keys into one-shot presses. */
export class Input {
  private held = new Set<string>();
  /** The action under each finger. */
  private fingers = new Map<number, Action>();
  /** Pressed since the last step. A tap shorter than a frame still counts for one step. */
  private tapped = new Set<Action>();
  /** Called once per physical press, with auto-repeat filtered out. */
  onPress: (a: Action) => void = () => {};
  onAny: () => void = () => {};
  /** A mapped key, or a finger on the screen: which way the player is playing. */
  onMode: (m: 'keys' | 'touch') => void = () => {};

  keydown(e: KeyLike): void {
    if (e.metaKey || e.ctrlKey) return;
    this.onAny();
    const a = KEY_MAP[e.code];
    if (!a) return;
    this.onMode('keys');
    // Buttons, sliders and text boxes keep their native keys.
    const tag = (e.target as { tagName?: string } | null)?.tagName;
    if ((tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') && a !== 'pause') return;
    if (tag === 'BUTTON' && (a === 'confirm' || a === 'jump')) return;
    if (PREVENT_DEFAULT.has(e.code)) e.preventDefault?.();
    if (e.repeat || this.held.has(e.code)) return;
    this.held.add(e.code);
    this.tapped.add(a);
    this.onPress(a);
  }

  keyup(e: KeyLike): void { this.held.delete(e.code); }
  clear(): void { this.held.clear(); this.fingers.clear(); this.tapped.clear(); }

  /** A finger holds this action from now on, or nothing. */
  hold(id: number, a: Action | null): void {
    if (a) { this.fingers.set(id, a); this.tapped.add(a); } else this.fingers.delete(id);
  }

  isDown(a: Action): boolean {
    for (const c of this.held) if (KEY_MAP[c] === a) return true;
    for (const f of this.fingers.values()) if (f === a) return true;
    return false;
  }

  writeTo(s: InputState): void {
    for (const a of HELD) s[a] = this.isDown(a) || this.tapped.has(a);
    this.tapped.clear();
  }

  attach(win: Window): void {
    win.addEventListener('keydown', (e) => this.keydown(e));
    win.addEventListener('keyup', (e) => this.keyup(e));
    win.addEventListener('blur', () => this.clear());
    // Safari starts sound only when the finger lifts.
    for (const t of ['pointerup', 'touchend', 'click']) win.addEventListener(t, () => this.onAny());
    win.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') this.onMode('touch'); this.onAny(); }, true);
  }
}
