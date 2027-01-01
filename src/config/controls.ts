export type Action =
  | 'left' | 'right' | 'pump' | 'stall' | 'jump' | 'tuck' | 'spinLeft' | 'spinRight'
  | 'reset' | 'pause' | 'confirm' | 'perf' | 'mute' | 'class' | 'code' | 'learn' | 'beach';

/** Physical key positions (event.code), so the layout is the same on AZERTY and Dvorak. */
export const KEY_MAP: Readonly<Record<string, Action>> = {
  KeyA: 'left', ArrowLeft: 'left',
  KeyD: 'right', ArrowRight: 'right',
  KeyW: 'pump', ArrowUp: 'pump',
  KeyS: 'stall', ArrowDown: 'stall',
  Space: 'jump',
  ShiftLeft: 'tuck', ShiftRight: 'tuck',
  KeyQ: 'spinLeft', KeyE: 'spinRight',
  KeyR: 'reset',
  Escape: 'pause',
  Enter: 'confirm', NumpadEnter: 'confirm',
  KeyP: 'perf',
  KeyM: 'mute',
  KeyC: 'class',
  KeyF: 'code',
  KeyL: 'learn',
  KeyN: 'beach',
};

export const PREVENT_DEFAULT = new Set(['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']);

export const RESET_HOLD_SECONDS = 1;

export const CONTROL_HELP: ReadonlyArray<readonly [string, string]> = [
  ['A / D or ← / →', 'Carve down / up the face'],
  ['W or ↑', 'Pump at the bottom of the face; paddle'],
  ['S or ↓', 'Slow down; go deeper in the barrel'],
  ['Space', 'Take off; launch off the top'],
  ['Shift', 'Tuck for the barrel; grab in the air'],
  ['Q / E', 'Roll in the air'],
  ['R (hold 1 s)', 'Back to paddle-out'],
  ['Esc', 'Pause'],
  ['C (title)', 'Class Mode, 60 seconds'],
  ['L (title)', 'Learn to Surf, six short lessons'],
  ['F (title)', "Type a friend's four-digit code"],
  ['N (title)', 'Next beach'],
  ['P / M', 'Performance overlay / mute'],
];

export const TOUCH_HELP: ReadonlyArray<readonly [string, string]> = [
  ['Climb / Drop', 'Left thumb. Up and down the face; spin in the air'],
  ['Slow', 'Drop back toward the barrel; go deeper inside it'],
  ['Pump', 'Right thumb, low on the wave; paddle; flip in the air'],
  ['Launch', 'Stand up; launch off the top'],
  ['Tuck', 'Hold in the barrel; grab in the air'],
  ['Pause', 'Next wave, settings, and leaving'],
];
