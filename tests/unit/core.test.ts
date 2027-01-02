import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, normalize } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import {
  applyBenchmark, DynamicResolution, heuristicTier, parseQuality, pixelRatioFor, TIER, type DeviceInfo,
} from '../../src/config/quality.ts';
import { browserName, deviceReport, detectIPad, deviceInfo, isRealSafari } from '../../src/core/device.ts';
import { Input } from '../../src/core/input.ts';
import { GpuLag, pacing } from '../../src/core/pacing.ts';
import { dailySeed, parseSeed, Rng, SEEDS, waveCode } from '../../src/core/rng.ts';
import { defaultSave, Save, type StorageLike } from '../../src/core/save.ts';
import { SCORING } from '../../src/config/scoring.ts';
import { makeWaves, WAVE_SET } from '../../src/game/wave.ts';
import { airPoints, bestTotal, lateDropPoints, lineGrade, liveTotal, nextGrade, ScoreKeeper, sessionGrade, speedBonus, type WaveScore } from '../../src/game/scoring.ts';
import { emptyInput } from '../../src/game/state.ts';
import { challengeLink, parseChallenge } from '../../src/core/challenge.ts';
import { shareString } from '../../src/ui/menu.ts';
import { PANELS } from '../../src/ui/onboarding.ts';
import { barPosition } from '../../src/ui/hud.ts';

describe('rng and seeds', () => {
  it('repeats for a seed and stays in range', () => {
    const a = new Rng(5), b = new Rng(5);
    for (let i = 0; i < 1000; i++) { const x = a.next(); expect(x).toBe(b.next()); expect(x).toBeGreaterThanOrEqual(0); expect(x).toBeLessThan(1); }
  });
  it('gives one daily seed per local date', () => {
    expect(dailySeed(new Date(2026, 6, 4, 0, 5))).toBe(dailySeed(new Date(2026, 6, 4, 23, 50)));
    expect(dailySeed(new Date(2026, 6, 4))).not.toBe(dailySeed(new Date(2026, 6, 5)));
  });
  it('fits every daily seed in a four-digit code that types back to the same seed', () => {
    for (let d = 0; d < 400; d++) {
      const seed = dailySeed(new Date(2026, 0, 1 + d)), code = waveCode(seed);
      expect(seed).toBeLessThan(SEEDS); expect(code).toMatch(/^\d{4}$/); expect(Number(code)).toBe(seed);
    }
    expect(waveCode(473)).toBe('0473');
  });
  it('parses numeric and text seeds', () => {
    expect(parseSeed('17')).toBe(17); expect(parseSeed(null)).toBeNull(); expect(parseSeed('reef')).toBe(parseSeed('reef'));
  });
});

describe('scoring', () => {
  it('builds the combo faster by mixing moves than by repeating one, up to four', () => {
    const k = new ScoreKeeper();
    expect(k.maneuver('carve', 100)).toBe(100);
    expect(k.maneuver('carve', 100)).toBe(110);
    expect(k.maneuver('snap', 100)).toBe(150);
    for (let i = 0; i < 20; i++) { k.flow = 0; k.pocketTimer = 0; k.maneuver(i % 2 ? 'snap' : 'air', 400); }
    expect(k.combo).toBe(4);
  });
  it('drops the combo three seconds after the last maneuver and on a wipeout', () => {
    const k = new ScoreKeeper(); k.maneuver('carve', 100); k.maneuver('carve', 100);
    for (let i = 0; i < 170; i++) k.tick(1 / 60, false);
    expect(k.combo).toBe(1.1);
    for (let i = 0; i < 15; i++) k.tick(1 / 60, false);
    expect(k.combo).toBe(1);
    k.maneuver('carve', 100); k.maneuver('carve', 100); const s = k.score; k.wipeout();
    expect(k.combo).toBe(1); expect(k.score).toBe(s);
  });
  it('doubles points for eight seconds when flow fills', () => {
    const k = new ScoreKeeper(); for (let i = 0; i < 10; i++) k.addFlow(10);
    expect(k.pocketTimer).toBe(8); expect(k.multiplier).toBe(2);
    for (let i = 0; i < 481; i++) k.tick(1 / 60, false);
    expect(k.multiplier).toBe(1);
  });
  it('drains flow while stalled', () => { const k = new ScoreKeeper(); k.flow = 50; for (let i = 0; i < 60; i++) k.tick(1 / 60, true); expect(k.flow).toBeCloseTo(35, 5); });
  it('prices airs, barrels and speed', () => {
    expect(airPoints(0, false)).toBe(800); expect(airPoints(180, false)).toBe(1300); expect(airPoints(-360, true)).toBe(2100);
    expect(airPoints(0, false, 360)).toBe(1700); expect(airPoints(180, false, 0, true)).toBe(2600);
    const tube = (depth: number): number => { const k = new ScoreKeeper(); for (let i = 0; i < 60; i++) k.barrel(1 / 60, depth); return k.score; };
    expect(tube(0)).toBeCloseTo(600, 3); expect(tube(1)).toBeCloseTo(3000, 3);
    expect(lateDropPoints(0.35)).toBe(300); expect(lateDropPoints(-0.1)).toBe(1000);
    expect(speedBonus(5)).toBe(0); expect(speedBonus(99)).toBe(500);
  });
  it('counts the best three waves and grades them', () => {
    expect(bestTotal([1, 9, 5, 7])).toBe(21); expect(bestTotal([4])).toBe(4);
    const r = new Rng(3);
    for (let i = 0; i < 200; i++) {
      const done = Array.from({ length: r.int(0, 8) }, () => r.int(0, 9)), live = r.int(0, 9);
      expect(liveTotal(done.map((score) => ({ score }) as WaveScore), live)).toBe(bestTotal([...done, live]));
    }
    expect(sessionGrade(0)).toBe('C'); expect(sessionGrade(1e6)).toBe('S');
    expect(lineGrade(100, 0, false)).toBe('C'); expect(lineGrade(45000, 4, true)).toBe('S');
    expect(shareString(45042, 'S', 'class', 'Dec 22', '0473')).toBe('BOMBORA: 45,042, S, Class, Dec 22, code 0473. Beat that.');
    expect(shareString(145042, 'S', 'full', 'Daily', '0473')).toBe('BOMBORA: 145,042, S, 3 minutes, Daily, code 0473. Beat that.');
    expect(shareString(145042, 'S', 'full', 'Dec 22', '0473').length).toBeLessThan(80);
  });
  it('carries waves and a score in a link, and takes nothing strange from one', () => {
    const page = 'https://example.test/bombora/', read = (u: string) => parseChallenge(new URL(u, page).searchParams);
    for (const mode of ['class', 'full'] as const) for (const set of [1, WAVE_SET]) expect(read(challengeLink(page, 473, mode, 45042, set))).toEqual({ seed: 473, mode, beat: 45042, set });
    for (const bad of ['', '?code=', '?code=47', '?code=12345', '?code=ab12', '?beat=100']) expect(read(bad)).toBeNull();
    for (const beat of ['', '-5', '1e9', '99999999', '<b>']) expect(read(`?code=0473&beat=${encodeURIComponent(beat)}`)).toEqual({ seed: 473, mode: 'full', beat: 0, set: 1 });
  });
  it('plays a link from before there were sets on the waves it was ridden on, and keeps the bests apart', () => {
    const old = parseChallenge(new URLSearchParams('code=0473&mode=class&beat=45042'))!;
    expect(old.set).toBe(1);
    expect(makeWaves(473, 'class', old.set).some((w) => w.kind || w.again)).toBe(false); expect(makeWaves(473, 'class').some((w) => w.kind)).toBe(true);
    const mem = new Map<string, string>([['bombora.save', JSON.stringify({ version: 1, codes: { 'class-0473': 900 } })]]);
    const s = new Save({ getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => { mem.set(k, v); } });
    expect(s.bestOn(473, 'class', 1)).toBe(900); expect(s.bestOn(473, 'class')).toBe(0);
    s.record(700, 'C', 473, null, 'class'); expect(s.bestOn(473, 'class', 1)).toBe(900); expect(s.bestOn(473, 'class')).toBe(700);
  });
  it('takes back most of a barrel that ends in a fall, and nothing once it is ridden out', () => {
    const k = new ScoreKeeper(); k.maneuver('carve', 100);
    for (let i = 0; i < 120; i++) k.barrel(1 / 60, 0.5);
    const paid = k.score - 100, lost = k.loseBarrel();
    expect(lost).toBe(Math.round(paid * SCORING.barrelLoss)); expect(k.score).toBeCloseTo(100 + paid - lost, 5);
    expect(k.loseBarrel()).toBe(0);
    for (let i = 0; i < 60; i++) k.barrel(1 / 60, 0.5);
    const s = k.score; k.keepBarrel(); expect(k.loseBarrel()).toBe(0); expect(k.score).toBe(s);
  });
  it('names the next grade and how far away it is', () => {
    expect(nextGrade(9000)).toEqual({ grade: 'B', missing: 9000, progress: 0.5 });
    expect(nextGrade(0, 'class')?.grade).toBe('B');
    expect(nextGrade(1e6)).toBeNull();
    for (const t of [0, 7999, 8000, 39999, 40000, 99999]) { const n = nextGrade(t, 'class')!; expect(sessionGrade(t + n.missing, 'class')).toBe(n.grade); }
  });
  it('explains itself in three panels of five words or fewer', () => {
    expect(PANELS).toHaveLength(3); expect(PANELS[0][0]).toBe('W');
    for (const [, text] of PANELS) expect(text.split(' ').length).toBeLessThanOrEqual(5);
  });
  it('maps the break to the position bar in order', () => {
    const p = [-30, -10, 0, 8, 30, 90].map(barPosition);
    expect([...p].sort((a, b) => a - b)).toEqual(p); expect(p[0]).toBe(0); expect(p[5]).toBe(1);
  });
});

describe('input', () => {
  it('maps physical keys to actions, including the alternatives', () => {
    const i = new Input(), s = emptyInput();
    for (const c of ['ArrowLeft', 'KeyW', 'ShiftRight', 'KeyQ']) i.keydown({ code: c });
    i.writeTo(s);
    expect(s).toMatchObject({ left: true, pump: true, tuck: true, spinLeft: true, right: false, jump: false });
    i.keyup({ code: 'ArrowLeft' }); i.writeTo(s); expect(s.left).toBe(false);
  });
  it('keeps an action held while either of its keys is down', () => {
    const i = new Input(); i.keydown({ code: 'KeyA' }); i.keydown({ code: 'ArrowLeft' }); i.keyup({ code: 'KeyA' });
    expect(i.isDown('left')).toBe(true);
  });
  it('blocks scrolling keys, ignores browser shortcuts and auto-repeat, and clears on blur', () => {
    const i = new Input(), stop = vi.fn(), press = vi.fn(); i.onPress = press;
    i.keydown({ code: 'Space', preventDefault: stop }); i.keydown({ code: 'Space', repeat: true, preventDefault: stop });
    expect(stop).toHaveBeenCalledTimes(2); expect(press).toHaveBeenCalledTimes(1);
    i.keydown({ code: 'KeyR', metaKey: true }); i.keydown({ code: 'KeyD', ctrlKey: true });
    expect(i.isDown('reset')).toBe(false); expect(i.isDown('right')).toBe(false);
    i.clear(); expect(i.isDown('jump')).toBe(false);
  });
});

describe('quality', () => {
  const desk: DeviceInfo = { isIPad: false, isMobile: false, cores: 12, memoryGB: 8, maxTextureSize: 32768, software: false };
  it('picks low on an iPad 9 and high on a desktop', () => {
    const ua = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/18.0 Safari/605.1.15';
    const pad = { platform: 'MacIntel', userAgent: ua, maxTouchPoints: 5, hardwareConcurrency: 4 };
    expect(detectIPad(pad)).toBe(true); expect(detectIPad({ ...pad, maxTouchPoints: 0 })).toBe(false);
    expect(heuristicTier(deviceInfo(pad, 16384, 'Apple GPU'))).toBe('low');
    expect(heuristicTier(desk)).toBe('high');
    expect(heuristicTier({ ...desk, isIPad: true, cores: 8 })).toBe('mid');
    expect(heuristicTier({ ...desk, maxTextureSize: 2048 })).toBe('potato');
  });
  it('lets the benchmark lower a tier but never raise it', () => {
    expect(applyBenchmark('high', 1)).toBe('high'); expect(applyBenchmark('high', 12)).toBe('low');
    expect(applyBenchmark('low', 0.5)).toBe('low'); expect(applyBenchmark('mid', 80)).toBe('potato');
  });
  it('accepts only known quality names', () => { expect(parseQuality('low')).toBe('low'); expect(parseQuality('ultra')).toBeNull(); });
  it('always caps the pixel ratio', () => {
    for (const c of Object.values(TIER)) expect(pixelRatioFor(c, 4, c.scaleMax)).toBeLessThanOrEqual(c.dprCap);
  });
  it('drops scale after two slow seconds, stops at the floor, and climbs back', () => {
    const d = new DynamicResolution(TIER.high); let first = -1;
    for (let i = 0; i < 400; i++) if (d.sample(30) && first < 0) first = i * 0.03;
    expect(first).toBeGreaterThanOrEqual(1.9); expect(first).toBeLessThan(3);
    for (let i = 0; i < 2000; i++) d.sample(30);
    expect(d.scale).toBe(TIER.high.scaleMin);
    for (let i = 0; i < 12000; i++) d.sample(8);
    expect(d.scale).toBe(TIER.high.scaleMax);
  });
  it('reacts to p95, not the average', () => {
    const d = new DynamicResolution(TIER.high); let changed = false;
    for (let i = 0; i < 600; i++) changed = d.sample(i % 10 === 0 ? 45 : 10) || changed;
    expect(changed).toBe(true);
  });
});

describe('save', () => {
  const mem = (init: Record<string, string> = {}): StorageLike & { m: Record<string, string> } =>
    ({ m: init, getItem(k) { return this.m[k] ?? null; }, setItem(k, v) { this.m[k] = v; } });
  it('round-trips the best score, daily bests and settings', () => {
    const s = mem(), a = new Save(s); a.data.settings.quality = 'low';
    expect(a.record(500, 'B', 9, '2026-07-04')).toBe(true); expect(a.record(300, 'C', 9, '2026-07-04')).toBe(false);
    const b = new Save(s);
    expect(b.data).toMatchObject({ best: 500, bestGrade: 'B', lastScore: 300, daily: { '2026-07-04': 500 } });
    expect(b.data.settings.quality).toBe('low');
  });
  it('keeps a best for each code and mode, for the last hundred played', () => {
    const m = new Map<string, string>(), store = { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => { m.set(k, v); } };
    const a = new Save(store);
    a.record(900, 'B', 473, null, 'class'); a.record(400, 'C', 473, null, 'class');
    expect(new Save(store).bestOn(473, 'class')).toBe(900);
    expect(a.bestOn(473, 'full')).toBe(0);
    for (let k = 1000; k < 1100; k++) a.record(1, 'C', k, null);
    expect(a.bestOn(473, 'class')).toBe(0); expect(a.bestOn(1000, 'full')).toBe(1);
  });
  it('keeps the last 30 session lines apart from the scores', () => {
    const m = mem(), a = new Save(m), before = JSON.stringify({ ...a.data, sessions: [] });
    for (let k = 0; k < 33; k++) a.noteSession(`line ${k}`);
    const b = new Save(m);
    expect(b.data.sessions).toHaveLength(30); expect(b.data.sessions[0]).toBe('line 3'); expect(b.data.sessions.at(-1)).toBe('line 32');
    expect(JSON.stringify({ ...b.data, sessions: [] })).toBe(before);
  });
  it('survives corrupt data, other versions and blocked storage', () => {
    expect(new Save(mem({ 'bombora.save': '{oops' })).data).toEqual(defaultSave());
    expect(new Save(mem({ 'bombora.save': '{"version":99,"best":7}' })).data.best).toBe(0);
    const bad: StorageLike = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } };
    expect(() => new Save(bad).record(1, 'C', 1, null)).not.toThrow();
  });
});

describe('device report', () => {
  const facts = { build: '1.1.0+abc', tier: 'low', renderer: 'Apple GPU', width: 1080, height: 810, ratio: 2, drawn: '702x526', scale: 0.65, avgMs: 33.4, pacing: { p50: 33.3, p95: 34.1, late: 0.004, longest: 51.2, ok: true }, gpuLag: 1, seconds: 10, savedCopy: true, standalone: true };
  it('is one line a person can paste, with the iPad named although Safari says Mac', () => {
    const ua = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Safari/605.1.15';
    expect(deviceReport({ userAgent: ua, platform: 'MacIntel', maxTouchPoints: 5, hardwareConcurrency: 6 }, facts)).toBe(
      'BOMBORA 1.1.0+abc, iPad, Safari 17.4, from the Home Screen, low quality, 30 fps, p50 33.3 ms, p95 34.1 ms, pacing ok, late frames 0.4%, longest 51 ms, graphics 1 behind, measured 10 s, screen 1080x810 @2, drawn 702x526, scale 0.65, Apple GPU, 6 cores, offline copy ready');
  });
  it('tells both tries when the render scale had to come down', () => {
    const line = deviceReport({ userAgent: '' }, { ...facts, scale: 0.55, before: { scale: 0.65, pacing: { p50: 33.3, p95: 66.7, late: 0.12, longest: 180, ok: false } } });
    expect(line).toContain('pacing ok, late frames 0.4%, longest 51 ms, graphics 1 behind, lowered from scale 0.65 where it was: pacing degraded, late frames 12.0%, longest 180 ms, measured 10 s');
    expect(line).toContain('scale 0.55'); expect(line).not.toContain('\n');
  });
  it('knows the other browsers', () => {
    const name = (userAgent: string): string => browserName({ userAgent });
    expect(name('Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36')).toBe('Chrome 141');
    expect(name('Mozilla/5.0 (X11; Linux x86_64; rv:140.0) Gecko/20100101 Firefox/140.0')).toBe('Firefox 140');
    expect(name('')).toBe('unknown browser');
  });
});

describe('Safari itself, or something that looks like it', () => {
  const pad = (rest: string, platform = 'iPad') => ({ userAgent: `Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) ${rest}`, platform, maxTouchPoints: 5 });
  const desktop = { userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15', platform: 'MacIntel' };
  it('offers the Home Screen in Safari on an iPad, also when it calls itself a Mac, and on iPadOS 15', () => {
    expect(isRealSafari(pad('Version/17.5 Mobile/15E148 Safari/604.1'))).toBe(true);
    expect(isRealSafari(pad('Version/15.4 Mobile/15E148 Safari/604.1'))).toBe(true);
    expect(isRealSafari({ ...desktop, maxTouchPoints: 5 })).toBe(true);
  });
  it('never on a Mac, inside another app, or in another browser', () => {
    expect(isRealSafari({ ...desktop, maxTouchPoints: 0 })).toBe(false);
    for (const rest of ['Mobile/15E148', 'Mobile/15E148 Safari/604.1', 'CriOS/126.0.0.0 Mobile/15E148 Safari/604.1', 'FxiOS/127.0 Mobile/15E148 Safari/605.1.15',
      'Version/17.0 EdgiOS/126.0.0.0 Mobile/15E148 Safari/604.1', 'GSA/320.0 Mobile/15E148 Safari/604.1', 'Version/17.5 Mobile/15E148 DuckDuckGo/7 Safari/604.1']) expect(isRealSafari(pad(rest)), rest).toBe(false);
  });
  it('names them in the device report', () => {
    expect(browserName(pad('Mobile/15E148'))).toBe('inside another app');
    expect(browserName(pad('CriOS/126.0.0.0 Mobile/15E148 Safari/604.1'))).toBe('Chrome 126 on iOS');
  });
});

describe('frame pacing', () => {
  const steady = (n: number, ms: number): number[] => Array.from({ length: n }, () => ms);
  it('passes an even ride, also with the odd missed refresh', () => {
    expect(pacing(steady(300, 33.4), 1000 / 30)).toMatchObject({ ok: true, late: 0 });
    expect(pacing([...steady(290, 33.3), ...steady(10, 50)], 1000 / 30)).toMatchObject({ ok: true, longest: 50 });
  });
  it('sees a stutter that the average and p95 both hide', () => {
    const t = [...steady(290, 33.3), ...steady(4, 180)], p = pacing(t, 1000 / 30);
    expect(1000 / (t.reduce((a, b) => a + b, 0) / t.length)).toBeGreaterThan(28); expect(p.p95).toBeLessThan(34);
    expect(p.ok).toBe(false); expect(p.longest).toBe(180);
  });
  it('counts one missed refresh as late, at 30 and at 60', () => {
    expect(pacing([...steady(90, 33.3), ...steady(10, 49.9)], 1000 / 30)).toMatchObject({ late: 0.1, ok: false });
    expect(pacing([...steady(90, 16.7), ...steady(10, 33.3)], 1000 / 60)).toMatchObject({ late: 0.1, ok: false });
  });
  it('does not call an empty ride good', () => { expect(pacing([], 33).ok).toBe(false); });
  it('counts how many frames the graphics chip is behind', () => {
    let polls = 0;
    const gl = { SYNC_GPU_COMMANDS_COMPLETE: 1, SYNC_STATUS: 2, SIGNALED: 3, fenceSync: () => { polls = 0; return {}; }, getSyncParameter: () => (++polls >= 4 ? 3 : 0), deleteSync() {}, flush() {} };
    const lag = new GpuLag(); for (let i = 0; i < 60; i++) lag.frame(gl as never);
    expect(lag.end(gl as never)).toBe(4);
  });
  it('lowers the render scale a step at a time and stops at the floor', () => {
    const d = new DynamicResolution(TIER.low);
    expect([d.drop(), d.scale, d.drop(), d.scale, d.drop(), d.scale]).toEqual([true, 0.55, true, 0.5, false, 0.5]);
  });
});

describe('docs/IPAD_TUNING.md', () => {
  it('names settings that exist, with the values they have now', () => {
    const rows = readFileSync('docs/IPAD_TUNING.md', 'utf8').split('\n').filter((l) => /^\|.*`(low|mid)\.\w+`.*\|/.test(l) && l.split('|').length > 6 || /^\|.*`low\.scaleMax`, for/.test(l));
    let checked = 0;
    for (const row of rows) {
      const cells = row.split('|').map((c) => c.trim()), change = cells.at(-4)!, now = cells.at(-3)!.split(' and ');
      const [, tier, key] = /`(low|mid)\.(\w+)`/.exec(change)!;
      expect(String(TIER[tier as 'low' | 'mid'][key as 'scaleMax']), row).toBe(now[0]); checked++;
    }
    expect(checked).toBe(9);
  });
});

describe('the documents that go online', () => {
  it('link only to each other or to a full address, because the source stays behind', () => {
    const shipped = ['README.md', 'RELEASE.md', 'CREDITS.md', ...readdirSync('docs').filter((f) => f.endsWith('.md')).map((f) => `docs/${f}`)];
    for (const file of shipped) for (const [, to] of readFileSync(file, 'utf8').matchAll(/\]\(([^)#\s]+)[^)]*\)/g)) {
      if (/^https?:/.test(to!)) continue;
      const at = normalize(join(file, '..', to!));
      expect(existsSync(at) && (shipped.includes(at) || at.startsWith('docs/')), `${file} links to ${to}`).toBe(true);
    }
  });
});
