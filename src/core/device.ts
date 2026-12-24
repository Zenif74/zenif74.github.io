import type { DeviceInfo } from '../config/quality.ts';
import type { Pacing } from './pacing.ts';

export interface NavigatorLike { platform?: string; userAgent: string; maxTouchPoints?: number; hardwareConcurrency?: number; deviceMemory?: number }

export const detectIPad = (n: NavigatorLike): boolean =>
  /iPad/.test(n.userAgent) || (n.platform === 'MacIntel' && (n.maxTouchPoints ?? 0) > 1);

/** Every browser on an iPad or iPhone, since all of them are Safari's engine. */
export const isIOS = (n: NavigatorLike): boolean => detectIPad(n) || /iPhone/.test(n.userAgent);
/** Browsers on an iPad that are Safari's engine under another name. Their Share sheet is not Safari's. */
const NOT_SAFARI = /CriOS|FxiOS|EdgiOS|GSA\/|OPT\/|OPiOS|DuckDuckGo|Ddg\//;
/**
 * Safari itself on an iPad or iPhone, the one place where Add to Home Screen is where our card says. A page opened inside
 * another app, such as Teams, also says "Safari" but leaves out "Version/", so that part must be there.
 */
export const isRealSafari = (n: NavigatorLike): boolean =>
  isIOS(n) && /Version\/\d/.test(n.userAgent) && /Safari\//.test(n.userAgent) && !NOT_SAFARI.test(n.userAgent);
/** Opened from a Home Screen icon. iPadOS 15 answers only the second question. */
export const isStandalone = (): boolean =>
  matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || (navigator as { standalone?: boolean }).standalone === true;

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
  avgMs: number; seconds: number; savedCopy: boolean; standalone: boolean;
  pacing: Pacing;
  /** Frames the graphics chip was behind, at worst in 19 of 20 cases. */
  gpuLag: number;
  /** An uneven first try at a higher render scale, before the scale was lowered and the ride measured again. */
  before?: { scale: number; pacing: Pacing } | undefined;
}
const even = (p: Pacing): string => `pacing ${p.ok ? 'ok' : 'degraded'}, late frames ${(p.late * 100).toFixed(1)}%, longest ${Math.round(p.longest)} ms`;
/** The version of the browser, from the parts that still tell the truth. */
export function browserName(n: NavigatorLike): string {
  const v = (r: RegExp): string | undefined => r.exec(n.userAgent)?.[1];
  const app = /(CriOS|FxiOS|EdgiOS|GSA)\/(\d+)/.exec(n.userAgent);
  if (app) return `${{ CriOS: 'Chrome', FxiOS: 'Firefox', EdgiOS: 'Edge', GSA: 'Google app' }[app[1]!]!} ${app[2]!} on iOS`;
  const chrome = v(/Chrome\/(\d+)/), safari = v(/Version\/([\d.]+).*Safari/), firefox = v(/Firefox\/(\d+)/);
  return chrome ? `Chrome ${chrome}` : safari ? `Safari ${safari}` : firefox ? `Firefox ${firefox}`
    : /AppleWebKit/.test(n.userAgent) && isIOS(n) ? 'inside another app' : 'unknown browser';
}
/** One line to paste into a message. No address, no name, no save data. */
export const deviceReport = (n: NavigatorLike, f: DeviceFacts): string => [
  `BOMBORA ${f.build}`, detectIPad(n) ? 'iPad' : /iPhone/.test(n.userAgent) ? 'iPhone' : n.platform || 'unknown device', browserName(n), f.standalone ? 'from the Home Screen' : 'in the browser',
  `${f.tier} quality`, `${Math.round(1000 / f.avgMs)} fps`, `p50 ${f.pacing.p50.toFixed(1)} ms`, `p95 ${f.pacing.p95.toFixed(1)} ms`,
  even(f.pacing), `graphics ${f.gpuLag} behind`, ...(f.before ? [`lowered from scale ${f.before.scale.toFixed(2)} where it was: ${even(f.before.pacing)}`] : []), `measured ${f.seconds} s`,
  `screen ${f.width}x${f.height} @${f.ratio}`, `drawn ${f.drawn}, scale ${f.scale.toFixed(2)}`, f.renderer || 'unknown graphics', `${n.hardwareConcurrency ?? '?'} cores`, `offline copy ${f.savedCopy ? 'ready' : 'not ready'}`,
].join(', ');
