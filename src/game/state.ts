export type GameState =
  | 'LOADING' | 'TITLE' | 'PADDLE' | 'TAKEOFF' | 'RIDE' | 'AIR' | 'BARREL' | 'WIPEOUT' | 'RESULTS' | 'PAUSED';

/** The only input the simulation reads. The keyboard and the autopilot both write to it. */
export interface InputState {
  left: boolean; right: boolean; pump: boolean; stall: boolean;
  jump: boolean; tuck: boolean; spinLeft: boolean; spinRight: boolean; reset: boolean;
}

export const emptyInput = (): InputState => ({
  left: false, right: false, pump: false, stall: false,
  jump: false, tuck: false, spinLeft: false, spinRight: false, reset: false,
});

export type Callout =
  | 'PUMP' | 'BARREL' | 'AIR' | 'CLEAN' | 'WIPEOUT' | 'CARVE' | 'CUTBACK' | 'SNAP' | 'FLOATER'
  | 'LATE DROP' | 'DROP IN' | 'CLEAN EXIT' | 'FLOW FULL' | 'MISSED IT' | 'TAKE OFF' | 'CLOSEOUT' | 'TOO HIGH' | 'EARLY' | 'LATE' | 'TOO SLOW' | 'NOT AT THE LIP' | 'WRONG ANGLE' | 'CLOSE CALL'
  | 'CLEAN LIP' | 'BARREL EXIT';

/** The one key worth pressing now. The HUD shows it as a key and a few words. */
export type Cue = 'paddle' | 'takeoff' | 'drop' | 'pump' | 'climb' | 'launch' | 'slow' | 'tuck' | 'barrelUp' | 'barrelDown' | 'deeper' | 'ease' | 'run' | 'exit'
  /** Only in a lesson: too far ahead of the wave. */
  | 'fallBack';

export type WipeoutCause = 'caught' | 'closeout' | 'lip' | 'landing' | 'slow' | 'wall' | 'shut' | 'stoodUp';

export interface SimEvent { type: Callout; points: number; cause?: WipeoutCause; note?: string;
  /** Points that went with a fall inside the barrel. */
  lost?: number;
  /** The fall also emptied a Flow bar worth mentioning. */
  flowLost?: boolean }
