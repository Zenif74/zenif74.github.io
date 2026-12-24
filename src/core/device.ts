import type { DeviceInfo } from '../config/quality.ts';

export interface NavigatorLike { platform?: string; userAgent: string; maxTouchPoints?: number; hardwareConcurrency?: number; deviceMemory?: number }

export const detectIPad = (n: NavigatorLike): boolean =>
  /iPad/.test(n.userAgent) || (n.platform === 'MacIntel' && (n.maxTouchPoints ?? 0) > 1);

export function deviceInfo(n: NavigatorLike, maxTextureSize: number, rendererName: string): DeviceInfo {
  return {
    isIPad: detectIPad(n),
    isMobile: /iPhone|Android|Mobile/.test(n.userAgent),
    cores: n.hardwareConcurrency ?? 4,
    memoryGB: n.deviceMemory,
    maxTextureSize,
    software: /swiftshader|llvmpipe|software/i.test(rendererName),
  };
}

/** What a person needs to say how the game runs on their device. */
export interface DeviceFacts {
  build: string; tier: string; renderer: string; width: number; height: number; ratio: number; drawn: string; scale: number;
  avgMs: number; p95Ms: number; seconds: number; savedCopy: boolean; standalone: boolean;
}
/** The version of the browser, from the parts that still tell the truth. */
export function browserName(n: NavigatorLike): string {
  const v = (r: RegExp): string | undefined => r.exec(n.userAgent)?.[1];
  const chrome = v(/Chrome\/(\d+)/), safari = v(/Version\/([\d.]+).*Safari/), firefox = v(/Firefox\/(\d+)/);
  return chrome ? `Chrome ${chrome}` : safari ? `Safari ${safari}` : firefox ? `Firefox ${firefox}` : 'unknown browser';
}
/** One line to paste into a message. No address, no name, no save data. */
export const deviceReport = (n: NavigatorLike, f: DeviceFacts): string => [
  `BOMBORA ${f.build}`, detectIPad(n) ? 'iPad' : /iPhone/.test(n.userAgent) ? 'iPhone' : n.platform || 'unknown device', browserName(n), f.standalone ? 'from the Home Screen' : 'in the browser',
  `${f.tier} quality`, `${Math.round(1000 / f.avgMs)} fps`, `slowest frames ${f.p95Ms.toFixed(1)} ms`, `measured ${f.seconds} s`,
  `screen ${f.width}x${f.height} @${f.ratio}`, `drawn ${f.drawn}, scale ${f.scale.toFixed(2)}`, f.renderer || 'unknown graphics', `${n.hardwareConcurrency ?? '?'} cores`, `offline copy ${f.savedCopy ? 'ready' : 'not ready'}`,
].join(', ');
