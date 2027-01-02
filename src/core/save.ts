import type { QualitySetting } from '../config/quality.ts';
import { LESSONS } from '../game/lessons.ts';
import { WAVE_SET, type Mode } from '../game/wave.ts';
import { waveCode } from './rng.ts';

export const SAVE_VERSION = 1;
const KEY = 'bombora.save';

export interface Settings {
  quality: QualitySetting;
  sfx: number;
  music: number;
  /** Muted until the player asks for sound. Every cue is also on screen. */
  muted: boolean;
  reducedMotion: 'auto' | 'on' | 'off';
  assist: boolean;
  /** On-screen buttons. Auto follows what the player last used. */
  touch: 'auto' | 'on' | 'off';
}
export interface SaveData {
  version: number;
  best: number;
  bestGrade: string;
  /** Class Mode has its own best, since it has only three waves. */
  classBest: number;
  classGrade: string;
  lastScore: number;
  lastSeed: number;
  /** Local best per day, keyed by YYYY-MM-DD. */
  daily: Record<string, number>;
  /** Local best per set of waves, keyed by mode and code, such as `class-0473-2` for set 2. The latest 100 are kept. */
  codes: Record<string, number>;
  /** Lessons passed at least once, for the ticks. Lessons have no scores. */
  lessons: string[];
  /** One line about each finished session, for a playtest. The latest 30. They leave the device only when somebody copies them. */
  sessions: string[];
  onboarded: boolean;
  /** The Home Screen card was waved away. */
  noHomeCard: boolean;
  settings: Settings;
}

export const defaultSave = (): SaveData => ({
  version: SAVE_VERSION, best: 0, bestGrade: '', classBest: 0, classGrade: '', lastScore: 0, lastSeed: 0, daily: {}, codes: {}, lessons: [], sessions: [], onboarded: false, noHomeCard: false,
  settings: { quality: 'auto', sfx: 0.8, music: 0.4, muted: true, reducedMotion: 'auto', assist: false, touch: 'auto' },
});

export type StorageLike = Pick<Storage, 'getItem' | 'setItem'>;

const num = (v: unknown, d: number): number => (typeof v === 'number' && Number.isFinite(v) ? v : d);
/** Set 1 keeps the keys it had, so its bests are still found and never stand against other waves. */
const codeKey = (seed: number, mode: Mode, set: number): string => `${mode}-${waveCode(seed)}${set > 1 ? `-${set}` : ''}`;
const vol = (v: unknown, d: number): number => Math.min(1, Math.max(0, num(v, d)));

/** localStorage can throw (private mode, blocked cookies, quota), so the game also runs without it. */
export class Save {
  data: SaveData;
  private store: StorageLike | null;

  constructor(store: StorageLike | null = Save.browserStore()) {
    this.store = store;
    this.data = this.load();
  }

  private static browserStore(): StorageLike | null {
    try { return globalThis.localStorage ?? null; } catch { return null; }
  }

  private load(): SaveData {
    const d = defaultSave();
    try {
      const raw = this.store?.getItem(KEY);
      if (!raw) return d;
      const j = JSON.parse(raw) as Partial<SaveData> | null;
      if (!j || j.version !== SAVE_VERSION) return d;
      const s = (j.settings ?? {}) as Partial<Settings>;
      const q = s.quality;
      return {
        version: SAVE_VERSION,
        best: num(j.best, 0), bestGrade: typeof j.bestGrade === 'string' ? j.bestGrade : '',
        classBest: num(j.classBest, 0), classGrade: typeof j.classGrade === 'string' ? j.classGrade : '',
        lastScore: num(j.lastScore, 0), lastSeed: num(j.lastSeed, 0),
        daily: j.daily && typeof j.daily === 'object' ? j.daily : {},
        codes: j.codes && typeof j.codes === 'object' ? j.codes : {},
        lessons: Array.isArray(j.lessons) ? LESSONS.map((l) => l.id as string).filter((id) => (j.lessons as unknown[]).includes(id)) : [],
        sessions: Array.isArray(j.sessions) ? (j.sessions as unknown[]).filter((l): l is string => typeof l === 'string').slice(-30) : [],
        onboarded: j.onboarded === true, noHomeCard: j.noHomeCard === true,
        settings: {
          quality: q === 'high' || q === 'mid' || q === 'low' || q === 'potato' ? q : 'auto',
          sfx: vol(s.sfx, d.settings.sfx), music: vol(s.music, d.settings.music), muted: s.muted !== false,
          reducedMotion: s.reducedMotion === 'on' || s.reducedMotion === 'off' ? s.reducedMotion : 'auto',
          assist: s.assist === true,
          touch: s.touch === 'on' || s.touch === 'off' ? s.touch : 'auto',
        },
      };
    } catch { return d; }
  }

  write(): void {
    try { this.store?.setItem(KEY, JSON.stringify(this.data)); } catch { /* storage unavailable: play on */ }
  }

  bestOn(seed: number, mode: Mode, set = WAVE_SET): number { return num(this.data.codes[codeKey(seed, mode, set)], 0); }

  /** Ticks a lesson. Touches no score. */
  passed(lesson: string): void { if (!this.data.lessons.includes(lesson)) { this.data.lessons.push(lesson); this.write(); } }

  /** Keeps a session line. Touches no score. */
  noteSession(line: string): void { this.data.sessions.push(line); if (this.data.sessions.length > 30) this.data.sessions.shift(); this.write(); }

  /** Takes the ticks away. Touches no score. */
  resetLessons(): void { this.data.lessons.length = 0; this.write(); }

  /** Record a finished session. Returns true for a new personal best. */
  record(score: number, grade: string, seed: number, dailyKey: string | null, mode: Mode = 'full', set = WAVE_SET): boolean {
    const d = this.data;
    d.lastScore = score; d.lastSeed = seed;
    const isBest = score > (mode === 'class' ? d.classBest : d.best);
    if (isBest && mode === 'class') { d.classBest = score; d.classGrade = grade; } else if (isBest) { d.best = score; d.bestGrade = grade; }
    const k = codeKey(seed, mode, set), old = this.bestOn(seed, mode, set);
    // Written again on every run, so the oldest entry is always the one played longest ago.
    delete d.codes[k]; d.codes[k] = Math.max(old, score);
    const played = Object.keys(d.codes);
    while (played.length > 100) delete d.codes[played.shift()!];
    if (dailyKey) {
      d.daily[dailyKey] = Math.max(d.daily[dailyKey] ?? 0, score);
      const keys = Object.keys(d.daily).sort();
      while (keys.length > 30) delete d.daily[keys.shift()!];
    }
    this.write();
    return isBest;
  }
}
