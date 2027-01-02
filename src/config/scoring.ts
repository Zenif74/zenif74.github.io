/** Tunable scoring constants. The rules that use them live in src/game/scoring.ts. */
export const SCORING = {
  distancePerMeter: 1,
  speedBonusMax: 500,
  speedBonusFloor: 6,
  speedBonusCeil: 14,
  carve: 100,
  cutback: 250,
  snap: 400,
  floater: 300,
  barrelPerSecond: 500,
  /** Barrel rate at the mouth of the tube, and next to the foam. */
  barrelShallow: 0.4,
  barrelDeep: 2,
  /** For coming out of the barrel, plus this for each second inside. */
  barrelExit: 500,
  barrelExitPerSecond: 300,
  /** Share of a barrel's points lost by falling inside it. Without this, sitting too deep paid better than getting out. */
  barrelLoss: 0.6,
  air: 800,
  airPer180: 500,
  airFlip: 900,
  airGrab: 300,
  /** Air points for a press right at the lip. */
  cleanLip: 2,
  cleanExit: 500,
  /** From the first late drop to the latest one that still makes it. */
  lateDrop: 300,
  lateDropMax: 1000,
  dropIn: 100,
  closeCall: 400,
  /** Combo gained by a new kind of move, and by the same one again. */
  comboStep: 0.4,
  comboRepeat: 0.1,
  comboWindow: 3,
  comboMax: 4,
  barrelMultiplier: 3,
  flowPerManeuver: 6,
  flowPerPump: 1,
  /** Extra Flow for a clean lip, a late drop, a barrel exit and a close call. Risk is the fast way to fill it. */
  flowPerRisk: 14,
  flowStallDrain: 15,
  flowMax: 100,
  pocketMultiplier: 2,
  pocketDuration: 8,
  bestWaves: 3,
} as const;

/**
 * Session-total thresholds for the results grade, set from the stand-in players in tools/pacing.ts. A first run is
 * usually a B. Doing what the prompts say earns an A. An S takes what no prompt teaches: late drops, clean lips,
 * spins, and staying deep in the barrel for as long as it holds, as tools/ace.ts does.
 */
export const SESSION_GRADES: ReadonlyArray<readonly [string, number]> = [['S', 145000], ['A', 66000], ['B', 18000], ['C', 0]];
export const CLASS_GRADES: ReadonlyArray<readonly [string, number]> = [['S', 120000], ['A', 55000], ['B', 8000], ['C', 0]];
