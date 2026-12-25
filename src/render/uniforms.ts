import * as THREE from 'three';
import type { Palette, RGB } from '../config/places.ts';
import type { TierConfig } from '../config/quality.ts';
import { CHOP, type WaveState } from '../game/wave.ts';
import waveGlsl from '../shaders/wave.glsl?raw';
import profileGlsl from '../shaders/profile.glsl?raw';
import skyGlsl from '../shaders/sky.glsl?raw';
import outputGlsl from '../shaders/output.glsl?raw';

const az = 24 * (Math.PI / 180), el = 19 * (Math.PI / 180);
/** Late sun over the sea, ahead of the rider: the lip is back-lit and the beachfront is lit from the front. */
export const SUN_DIR = new THREE.Vector3(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az)).normalize();

/** Uniforms shared by reference between every water, sky and spray material. */
export interface SharedUniforms {
  [k: string]: THREE.IUniform;
  uWave: THREE.IUniform<THREE.Vector4>;
  uWave2: THREE.IUniform<THREE.Vector4>;
  uChop: THREE.IUniform<THREE.Vector4[]>;
  uChopW: THREE.IUniform<number[]>;
  uSun: THREE.IUniform<THREE.Vector3>;
  uSunColor: THREE.IUniform<THREE.Vector3>;
  uAmbient: THREE.IUniform<THREE.Vector3>;
  uSky: THREE.IUniform<THREE.Vector3[]>;
  uCloud: THREE.IUniform<THREE.Vector3[]>;
  uWater: THREE.IUniform<THREE.Vector3[]>;
  uNight: THREE.IUniform<THREE.Vector2>;
  uNoise: THREE.IUniform<THREE.Texture | null>;
  uSurfer: THREE.IUniform<THREE.Vector4>;
  uTubeCam: THREE.IUniform<number>;
  uEnv: THREE.IUniform<THREE.Texture | null>;
}

export function makeShared(cfg: TierConfig, noise: THREE.Texture): SharedUniforms {
  const rows = CHOP.slice(0, cfg.chop);
  return {
    uWave: { value: new THREE.Vector4() },
    uWave2: { value: new THREE.Vector4() },
    uChop: { value: rows.map((c) => new THREE.Vector4(c[0], c[1], c[2], (Math.PI * 2) / c[3])) },
    uChopW: { value: rows.map((c) => Math.sqrt((9.81 * Math.PI * 2) / c[3])) },
    uSun: { value: SUN_DIR },
    uSunColor: { value: new THREE.Vector3() },
    uAmbient: { value: new THREE.Vector3() },
    uSky: { value: Array.from({ length: 5 }, () => new THREE.Vector3()) },
    uCloud: { value: [new THREE.Vector3(), new THREE.Vector3()] },
    uWater: { value: Array.from({ length: 4 }, () => new THREE.Vector3()) },
    uNight: { value: new THREE.Vector2() },
    uNoise: { value: noise },
    uSurfer: { value: new THREE.Vector4() },
    uTubeCam: { value: 0 },
    uEnv: { value: null },
  };
}

/** The colours of a place, for every material at once. No shader is rebuilt, so changing place never stalls. */
export function setPalette(u: SharedUniforms, p: Palette): void {
  const put = (v: THREE.Vector3, c: RGB): void => { v.set(c[0], c[1], c[2]); };
  put(u.uSunColor.value, p.sun); put(u.uAmbient.value, p.ambient);
  [p.horizon, p.horizonSun, p.middle, p.middleSun, p.zenith].forEach((c, i) => put(u.uSky.value[i]!, c));
  [p.cloudLit, p.cloudShade].forEach((c, i) => put(u.uCloud.value[i]!, c));
  [p.deep, p.teal, p.glass, p.shallow].forEach((c, i) => put(u.uWater.value[i]!, c));
  u.uNight.value.set(p.night, p.aurora);
}
/** What sky.glsl needs, for the materials that do not take everything. */
export const skyUniforms = (u: SharedUniforms): Record<string, THREE.IUniform> => ({ uSun: u.uSun, uSunColor: u.uSunColor, uAmbient: u.uAmbient, uSky: u.uSky });

export function updateShared(u: SharedUniforms, w: WaveState, time: number, shore: number): void {
  u.uWave.value.set(w.h, w.sb, w.lead, w.hollow);
  u.uWave2.value.set(w.z0, w.flow, time, shore);
}

export const waterDefines = (cfg: TierConfig): Record<string, number | string> => {
  const d: Record<string, number | string> = { CHOP_N: cfg.chop };
  if (cfg.pixelChop) d['PIXEL_CHOP'] = 1;
  if (cfg.fineDetail) d['FINE_DETAIL'] = 1;
  if (cfg.envCube > 0) d['ENV_CUBE'] = 1;
  return d;
};

export const withWave = (src: string): string => waveGlsl + src;
/** The wave surface and the cross-section of the breaking part. */
export const withProfile = (src: string): string => waveGlsl + profileGlsl + src;
export const withSky = (src: string): string => skyGlsl + src.replace('OUTPUT', outputGlsl);
export const withBoth = (src: string): string => waveGlsl + skyGlsl + src.replace('OUTPUT', outputGlsl);
