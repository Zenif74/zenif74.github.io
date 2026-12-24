import { clamp } from '../core/mathx.ts';

export type Tier = 'high' | 'mid' | 'low' | 'potato';
export type QualitySetting = 'auto' | Tier;
export const TIERS: readonly Tier[] = ['potato', 'low', 'mid', 'high'];

export interface TierConfig {
  fps: number;
  /** Skip renders to hold this rate. 0 = uncapped. */
  fpsCap: number;
  dprCap: number;
  scaleMin: number;
  scaleMax: number;
  budget: { calls: number; triangles: number; textureMB: number };
  post: 'none' | 'fxaa' | 'bloom';
  toneMap: boolean;
  chop: number;
  pixelChop: boolean;
  fineDetail: boolean;
  envCube: number;
  cloudOctaves: number;
  oceanRings: number;
  oceanSpokes: number;
  heroX: number;
  heroV: number;
  noiseSize: number;
  anisotropy: number;
  puffs: number;
  mist: number;
  particles: number;
  /** The torn edge of the lip: one more draw call and a fifth more vertices on the wave. */
  tornLip: boolean;
  pbr: boolean;
}

export const TIER: Readonly<Record<Tier, TierConfig>> = {
  high: {
    fps: 60, fpsCap: 0, dprCap: 2, scaleMin: 0.6, scaleMax: 1,
    budget: { calls: 150, triangles: 400_000, textureMB: 256 },
    post: 'bloom', toneMap: true, chop: 8, pixelChop: true, fineDetail: true, envCube: 256, cloudOctaves: 3,
    oceanRings: 170, oceanSpokes: 288, heroX: 320, heroV: 128, noiseSize: 512, anisotropy: 8,
    puffs: 1500, mist: 1400, particles: 1200, tornLip: true, pbr: true,
  },
  mid: {
    fps: 60, fpsCap: 0, dprCap: 1.5, scaleMin: 0.55, scaleMax: 1,
    budget: { calls: 100, triangles: 200_000, textureMB: 128 },
    post: 'fxaa', toneMap: true, chop: 6, pixelChop: true, fineDetail: true, envCube: 128, cloudOctaves: 3,
    oceanRings: 100, oceanSpokes: 192, heroX: 176, heroV: 72, noiseSize: 512, anisotropy: 4,
    puffs: 450, mist: 450, particles: 600, tornLip: true, pbr: true,
  },
  low: {
    fps: 30, fpsCap: 30, dprCap: 1.5, scaleMin: 0.5, scaleMax: 0.65,
    budget: { calls: 60, triangles: 80_000, textureMB: 48 },
    post: 'none', toneMap: true, chop: 4, pixelChop: false, fineDetail: false, envCube: 0, cloudOctaves: 2,
    oceanRings: 72, oceanSpokes: 128, heroX: 112, heroV: 48, noiseSize: 256, anisotropy: 2,
    puffs: 260, mist: 200, particles: 520, tornLip: true, pbr: false,
  },
  potato: {
    fps: 30, fpsCap: 30, dprCap: 1.5, scaleMin: 0.4, scaleMax: 0.5,
    budget: { calls: 40, triangles: 40_000, textureMB: 32 },
    post: 'none', toneMap: false, chop: 4, pixelChop: false, fineDetail: false, envCube: 0, cloudOctaves: 2,
    oceanRings: 52, oceanSpokes: 96, heroX: 88, heroV: 40, noiseSize: 256, anisotropy: 1,
    puffs: 100, mist: 60, particles: 160, tornLip: true, pbr: false,
  },
};

export interface DeviceInfo {
  isIPad: boolean;
  isMobile: boolean;
  cores: number;
  memoryGB: number | undefined;
  maxTextureSize: number;
  software: boolean;
}

/** First guess from what the browser reports. The startup benchmark can only lower it. */
export function heuristicTier(d: DeviceInfo): Tier {
  if (d.maxTextureSize < 4096) return 'potato';
  if (d.isIPad) {
    // Safari reports 8 or more cores on M-series iPads and 6 or fewer on A-series.
    return d.cores >= 8 ? 'mid' : 'low';
  }
  if (d.isMobile) return d.cores >= 8 && (d.memoryGB ?? 4) >= 6 ? 'mid' : 'low';
  if (d.cores <= 2 || (d.memoryGB !== undefined && d.memoryGB <= 2)) return 'low';
  if (d.cores <= 4 || d.maxTextureSize < 16384) return 'mid';
  return 'high';
}

/** Lower the guess if a small ocean patch already takes too long. */
export function applyBenchmark(guess: Tier, ms: number): Tier {
  if (!Number.isFinite(ms) || ms <= 0) return guess;
  const cap: Tier = ms < 4 ? 'high' : ms < 9 ? 'mid' : ms < 26 ? 'low' : 'potato';
  return TIERS[Math.min(TIERS.indexOf(guess), TIERS.indexOf(cap))]!;
}

export function parseQuality(raw: string | null): QualitySetting | null {
  return raw === 'auto' || raw === 'high' || raw === 'mid' || raw === 'low' || raw === 'potato' ? raw : null;
}

export const pixelRatioFor = (cfg: TierConfig, dpr: number, scale: number): number => Math.min(dpr, cfg.dprCap) * scale;

/** p95-driven render scale. Down after 2 s over budget, up after 4 s well under it, never twice within 500 ms. */
export class DynamicResolution {
  scale: number;
  p95 = 0;
  private samples = new Float32Array(120);
  private sorted = new Float32Array(120);
  private n = 0;
  private head = 0;
  private over = 0;
  private under = 0;
  private sinceChange = 0;
  private sinceEval = 0;
  private cfg: TierConfig;
  constructor(cfg: TierConfig) { this.cfg = cfg; this.scale = cfg.scaleMax; }

  setTier(cfg: TierConfig): void { this.cfg = cfg; this.scale = cfg.scaleMax; this.clear(); }
  clear(): void { this.n = this.head = 0; this.over = this.under = this.sinceEval = this.sinceChange = 0; }

  /** Feed one rendered frame's duration in ms. Returns true when the scale changed. */
  sample(ms: number): boolean {
    this.samples[this.head] = ms;
    this.head = (this.head + 1) % this.samples.length;
    if (this.n < this.samples.length) this.n++;
    const s = ms / 1000;
    this.sinceChange += s;
    this.sinceEval += s;
    if (this.sinceEval < 0.25 || this.n < 8) return false;
    const dt = this.sinceEval;
    this.sinceEval = 0;
    this.p95 = this.percentile(0.95);
    const target = 1000 / this.cfg.fps;
    // A vsynced display cannot show frames shorter than its refresh, so "under" also accepts sitting on target.
    this.over = this.p95 > target * 1.15 ? this.over + dt : 0;
    this.under = this.p95 < target * 0.8 || (this.scale < this.cfg.scaleMax && this.p95 < target * 1.04) ? this.under + dt : 0;
    if (this.sinceChange < 0.5) return false;
    let next = this.scale;
    if (this.over >= 2) next = this.scale - 0.1;
    else if (this.under >= 4) next = this.scale + 0.05;
    next = clamp(Math.round(next * 100) / 100, this.cfg.scaleMin, this.cfg.scaleMax);
    if (next === this.scale) return false;
    this.scale = next;
    this.clear();
    return true;
  }

  /** One step down now, without waiting for two bad seconds. False at the floor. */
  drop(): boolean {
    const next = Math.max(this.cfg.scaleMin, Math.round((this.scale - 0.1) * 100) / 100);
    if (next >= this.scale) return false;
    this.scale = next; this.clear();
    return true;
  }

  percentile(p: number): number {
    if (this.n === 0) return 0;
    const v = this.sorted.subarray(0, this.n);
    v.set(this.samples.subarray(0, this.n));
    v.sort();
    return v[Math.min(this.n - 1, Math.floor(p * this.n))]!;
  }
}
