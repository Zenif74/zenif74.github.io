/**
 * The beaches a run travels through. They change what is seen and never how the wave behaves, so a score on a friend's
 * code means the same at every one of them. All of them are invented. Colours are linear.
 */
export type RGB = readonly [number, number, number];
export type PlaceId = 'flamingo' | 'neon' | 'volcano' | 'carnival' | 'penguin';

export interface Palette {
  /** The sun, or the moon, on water, foam and spray. */
  sun: RGB;
  /** Light from everywhere else, on foam and spray. */
  ambient: RGB;
  /** Sky from the horizon up, away from the sun and toward it. */
  horizon: RGB; horizonSun: RGB; middle: RGB; middleSun: RGB; zenith: RGB;
  cloudLit: RGB; cloudShade: RGB;
  /** Water where it is deep, on the face, with the sun behind it, and over the sand. */
  deep: RGB; teal: RGB; glass: RGB; shallow: RGB;
  /** Light baked into the scenery and the crowd. */
  propSun: RGB; propAmbient: RGB;
  /** Stars and lit windows, 0..1, and northern lights, 0..1. */
  night: number; aurora: number;
}

export interface Place {
  id: PlaceId;
  name: string;
  /** One line under the name when the player arrives. */
  line: string;
  /** Colours the menus and the ride display borrow while the player is here. Hex, for CSS. */
  accent: string; accent2: string;
  look: Palette;
}

const DAY: Palette = {
  sun: [1.0, 0.80, 0.52], ambient: [0.44, 0.52, 0.60],
  horizon: [0.50, 0.70, 0.86], horizonSun: [1.05, 0.86, 0.62], middle: [0.07, 0.42, 0.95], middleSun: [0.16, 0.52, 0.96], zenith: [0.012, 0.18, 0.66],
  cloudLit: [1.28, 0.98, 0.80], cloudShade: [0.80, 0.80, 0.90],
  deep: [0.002, 0.105, 0.165], teal: [0.004, 0.270, 0.300], glass: [0.040, 0.640, 0.520], shallow: [0.050, 0.600, 0.560],
  propSun: [1.42, 1.18, 0.84], propAmbient: [0.42, 0.44, 0.54], night: 0, aurora: 0,
};

export const PLACES: readonly Place[] = [
  { id: 'flamingo', name: 'Flamingo Beach', line: 'The whole town came out to watch', accent: '#ff4f7b', accent2: '#ffb21e', look: DAY },
  {
    id: 'neon', name: 'Neon Strip', line: 'Night session under the fireworks', accent: '#ff3fd0', accent2: '#22e6e0',
    look: {
      sun: [0.62, 0.62, 1.05], ambient: [0.34, 0.27, 0.56],
      horizon: [0.62, 0.10, 0.52], horizonSun: [0.40, 0.18, 0.66], middle: [0.13, 0.05, 0.36], middleSun: [0.13, 0.10, 0.44], zenith: [0.014, 0.014, 0.11],
      cloudLit: [0.62, 0.24, 0.66], cloudShade: [0.28, 0.12, 0.42],
      deep: [0.012, 0.022, 0.120], teal: [0.030, 0.070, 0.300], glass: [0.080, 0.480, 0.860], shallow: [0.420, 0.070, 0.440],
      propSun: [0.24, 0.22, 0.52], propAmbient: [0.38, 0.22, 0.56], night: 1, aurora: 0,
    },
  },
  {
    id: 'volcano', name: 'Volcano Cove', line: 'The mountain is awake and so is the village', accent: '#ff6a2b', accent2: '#8fe04a',
    look: {
      sun: [1.0, 0.70, 0.36], ambient: [0.42, 0.48, 0.48],
      horizon: [0.74, 0.62, 0.50], horizonSun: [1.25, 0.70, 0.28], middle: [0.16, 0.46, 0.66], middleSun: [0.52, 0.56, 0.56], zenith: [0.018, 0.20, 0.46],
      cloudLit: [1.35, 0.86, 0.48], cloudShade: [0.72, 0.58, 0.60],
      deep: [0.001, 0.085, 0.090], teal: [0.004, 0.230, 0.180], glass: [0.110, 0.640, 0.300], shallow: [0.070, 0.560, 0.380],
      propSun: [1.46, 1.06, 0.58], propAmbient: [0.36, 0.42, 0.42], night: 0, aurora: 0,
    },
  },
  {
    id: 'carnival', name: 'Carnival Pier', line: 'Sunset, candy floss and a very big wheel', accent: '#ff7a3d', accent2: '#a45bff',
    look: {
      sun: [1.15, 0.58, 0.34], ambient: [0.52, 0.42, 0.60],
      horizon: [0.86, 0.36, 0.50], horizonSun: [1.50, 0.62, 0.22], middle: [0.40, 0.22, 0.62], middleSun: [0.92, 0.36, 0.42], zenith: [0.060, 0.070, 0.38],
      cloudLit: [1.50, 0.62, 0.42], cloudShade: [0.60, 0.32, 0.58],
      deep: [0.018, 0.050, 0.140], teal: [0.040, 0.140, 0.280], glass: [0.360, 0.420, 0.520], shallow: [0.320, 0.280, 0.420],
      propSun: [1.50, 0.80, 0.48], propAmbient: [0.52, 0.36, 0.56], night: 0.28, aurora: 0,
    },
  },
  {
    id: 'penguin', name: 'Penguin Point', line: 'Bring a scarf. The locals are loud', accent: '#19b8e6', accent2: '#ff5f8f',
    look: {
      sun: [0.86, 0.82, 0.90], ambient: [0.46, 0.56, 0.72],
      horizon: [0.46, 0.60, 0.86], horizonSun: [1.00, 0.70, 0.72], middle: [0.10, 0.26, 0.62], middleSun: [0.30, 0.36, 0.70], zenith: [0.014, 0.060, 0.26],
      cloudLit: [0.96, 0.78, 0.92], cloudShade: [0.46, 0.52, 0.74],
      deep: [0.004, 0.070, 0.150], teal: [0.010, 0.190, 0.320], glass: [0.120, 0.580, 0.720], shallow: [0.140, 0.480, 0.600],
      propSun: [0.92, 0.82, 0.88], propAmbient: [0.42, 0.52, 0.74], night: 0.35, aurora: 1,
    },
  },
];

export const placeIndex = (id: string | null): number => PLACES.findIndex((p) => p.id === id);

/**
 * Which beach comes next: every one of them once in a shuffled order, then a new order, and never the same one twice
 * running. Any random source will do, since nothing that is scored depends on it.
 */
export class Tour {
  private bag: number[] = [];
  private last = -1;
  private rnd: () => number;
  constructor(rnd: () => number = Math.random) { this.rnd = rnd; }
  next(): number {
    if (!this.bag.length) {
      this.bag = PLACES.map((_, i) => i);
      for (let i = this.bag.length - 1; i > 0; i--) { const j = Math.floor(this.rnd() * (i + 1)); [this.bag[i], this.bag[j]] = [this.bag[j]!, this.bag[i]!]; }
      // The bag is taken from the end.
      if (this.bag.at(-1) === this.last) this.bag.unshift(this.bag.pop()!);
    }
    return (this.last = this.bag.pop()!);
  }
}
