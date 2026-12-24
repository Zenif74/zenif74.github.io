import { mkdirSync, writeFileSync } from 'node:fs';
import type { Browser, Page } from '@playwright/test';
import type { Session } from '../src/game/session.ts';
import { launch, serve, watch } from './browser.ts';
import { exitRate, playBeginner, playPrompts, recordBeginner, recordFirstAir, summarize } from './beginner.ts';

/**
 * Playtest harness. Usage: npm run playtest -- --round 1 [--out dir] [--seed 4] [--only auto,human,idle,replay,air,bots] [--tiers high,low] [--mode class] [--touch]
 * The game loop is frozen and stepped by hand, so slow software rendering does not change what happens.
 */
const arg = (k: string, d: string): string => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1]! : d; };
const ROUND = arg('round', '0'), SEED = Number(arg('seed', '4')), MODE = arg('mode', 'full'), TOUCH = process.argv.includes('--touch');
const ONLY = arg('only', 'auto,human,idle,replay,air,bots').split(',');
const VIEW = { high: { width: 1280, height: 800 }, low: { width: 1024, height: 768 } } as const;
type Quality = keyof typeof VIEW;
const TIERS = arg('tiers', 'high,low').split(',') as Quality[];
const OUT = arg('out', '') || `artifacts/playtest/round-${ROUND}${MODE === 'full' ? '' : `-${MODE}`}${TOUCH ? '-touch' : ''}`;
const MARKS = MODE === 'full' ? [0, 1, 2, 5, 10, 20, 30, 45, 60, 90, 120, 150, 180] : [0, 1, 2, 5, 10, 20, 30, 45, 60];
mkdirSync(OUT, { recursive: true });

export interface Row { t: number; state: string; zone: string; speed: number; score: number; combo: number; flow: number; wave: number; face: number; event: string }
interface Ev { t: number; event: string; points: number; wave: number; detail?: string }

/** Installed in the page: records at 10 Hz of wall time and ages the callouts by simulated time, not by real time. */
const install = (): void => {
  const w = window as unknown as { pt: unknown };
  const rows: Row[] = [], events: Ev[] = [], pending: string[] = [];
  const born = new Map<Element, number>();
  let wall = 0, next = 0, last = '', wave = -1, best = 0;
  window.__surf.debug.freeze(true);
  window.__surf.debug.onStep((s) => {
    wall += 1 / 60 / s.timeScale;
    const add = (event: string, points = 0, detail?: string): void => { events.push({ t: +wall.toFixed(2), event, points, wave: s.waveIndex + 1, ...(detail ? { detail } : {}) }); pending.push(event); };
    for (const e of s.events) add(e.type, e.points, e.cause);
    if (s.state !== last) {
      if (last === 'BARREL') add('BARREL END', 0, `${s.score.barrelTime.toFixed(1)} s`);
      if (last === 'WIPEOUT' && s.state !== 'PAUSED') add('RESET');
      if (s.state === 'TAKEOFF') add('TAKEOFF');
      if (s.state === 'AIR') add('LAUNCH');
      if (s.state === 'RESULTS') add('RESULTS');
      last = s.state;
    }
    if (s.waveIndex !== wave && s.playing) { wave = s.waveIndex; add('WAVE'); }
    best = s.total;
    if (wall >= next) {
      next += 0.1;
      rows.push({ t: +wall.toFixed(2), state: s.state, zone: s.zone, speed: +(s.surfer.speed * 3.6).toFixed(1), score: best, combo: s.score.multiplier, flow: Math.round(s.score.flow), wave: s.waveIndex + 1, face: +s.surfer.face.toFixed(2), event: pending.join('+') });
      pending.length = 0;
    }
  });
  const age = (): void => {
    for (const n of document.querySelectorAll('.callout')) {
      if (!born.has(n)) born.set(n, wall);
      const a = wall - born.get(n)!, life = n.classList.contains('bad') ? 2.2 : n.classList.contains('big') ? 1.5 : 1;
      if (a > life) n.remove(); else for (const x of [n, ...n.querySelectorAll('*')] as HTMLElement[]) { x.style.animationPlayState = 'paused'; x.style.animationDelay = `${-Math.max(0.05, a)}s`; }
    }
  };
  w.pt = {
    rows, events,
    wall: () => wall,
    /** Run until a wall time or until an event of a wanted type. Returns that event. */
    run: (to: number, want: string[]): string => {
      while (wall < to) {
        const n = events.length;
        const st = window.__surf.debug.advance(1 / 30);
        age();
        for (let i = n; i < events.length; i++) if (want.includes(events[i]!.event)) return events[i]!.event;
        if (st === 'RESULTS') return 'RESULTS';
      }
      return '';
    },
    draw: () => { window.__surf.debug.render(); age(); },
  };
};
type PT = { rows: Row[]; events: Ev[]; wall(): number; run(to: number, want: string[]): string; draw(): void };
declare const pt: PT;
const run = (p: Page, to: number, want: string[] = []): Promise<string> => p.evaluate(([t, w]) => pt.run(t as number, w as string[]), [to, want] as const);
const wall = (p: Page): Promise<number> => p.evaluate(() => pt.wall());
const shot = async (p: Page, name: string): Promise<void> => {
  await p.evaluate(() => pt.draw());
  await p.waitForTimeout(350);
  await p.screenshot({ path: `${OUT}/${name}.jpg`, quality: 72 });
};
const open = async (b: Browser, url: string, q: Quality, params: string, onboarded = true): Promise<{ page: Page; log: string[] }> => {
  const page = await b.newPage({ viewport: VIEW[q], hasTouch: TOUCH, isMobile: TOUCH });
  const log = watch(page);
  // tsx names functions through a helper that the page does not have.
  await page.addInitScript('globalThis.__name = (f) => f');
  if (onboarded) await page.addInitScript(() => localStorage.setItem('bombora.save', JSON.stringify({ version: 1, onboarded: true })));
  await page.goto(`${url}?quality=${q}&seed=${SEED}${params}`);
  await page.waitForFunction(() => window.__surf && window.__surf.getState() !== 'LOADING');
  return { page, log };
};
const startKey = MODE === 'class' ? 'KeyC' : 'Enter';
/** A key press hides the thumb buttons, so a touch pass starts with a tap. */
const begins = (p: Page): Promise<void> => TOUCH ? p.getByRole('button', { name: MODE === 'class' ? /Class Mode/ : /Paddle out/ }).tap() : p.keyboard.press(startKey);

/** Seconds from one state to the next, worst gaps and event density, from a trace. */
export function measure(rows: Row[], events: Ev[]): Record<string, unknown> {
  const play = rows.filter((r) => r.state !== 'RESULTS' && r.state !== 'TITLE' && r.state !== 'PAUSED');
  const end = play.at(-1)?.t ?? 1, first = (f: (e: Ev) => boolean): number | null => events.find(f)?.t ?? null;
  const share = (st: string): number => +(play.filter((r) => r.state === st).length / play.length).toFixed(3);
  const scored = events.filter((e) => e.points > 0 || ['PUMP', 'BARREL', 'IN THE POCKET'].includes(e.event));
  let quiet = 0, prev = 0;
  for (const e of [...scored.map((e) => e.t), end]) { quiet = Math.max(quiet, e - prev); prev = e; }
  const gaps: number[] = [];
  events.forEach((e) => { if (e.event === 'WAVE') { const t = events.find((x) => x.t >= e.t && x.event === 'TAKEOFF'); if (t) gaps.push(+(t.t - e.t).toFixed(1)); } });
  const wipes = events.flatMap((e) => { if (e.event !== 'WIPEOUT') return []; const r = events.find((x) => x.t > e.t && (x.event === 'RESET' || x.event === 'RESULTS')); return r ? [+(r.t - e.t).toFixed(1)] : []; });
  return {
    seconds: end, score: rows.at(-1)?.score, topSpeed: Math.max(...play.map((r) => r.speed)), wipeouts: wipes.length,
    firstScore: first((e) => e.points > 0), firstPump: first((e) => e.event === 'PUMP'), firstAir: first((e) => e.event === 'AIR'), firstBarrel: first((e) => e.event === 'BARREL'),
    deadAir: +(share('PADDLE') + share('WIPEOUT')).toFixed(3), paddle: share('PADDLE'), wipeout: share('WIPEOUT'),
    longestWithoutEvent: +quiet.toFixed(1), eventsPer10s: +((scored.length / end) * 10).toFixed(2), paddleSeconds: gaps, wipeoutSeconds: wipes,
  };
}

async function autoPass(b: Browser, url: string, q: Quality): Promise<void> {
  const { page, log } = await open(b, url, q, '&mute=1');
  await page.evaluate(install);
  await page.evaluate(() => window.__surf.debug.autoplay(true));
  await begins(page);
  const seen = new Set<string>(), marks = [...MARKS];
  const every = ['PUMP', 'CARVE', 'CUTBACK', 'SNAP', 'AIR', 'BARREL', 'BARREL END', 'CLEAN EXIT', 'WIPEOUT', 'RESET', 'LATE DROP', 'DROP IN', 'CLOSEOUT', 'IN THE POCKET', 'TAKE OFF', 'LAUNCH', 'TOO HIGH', 'NEAR MISS'];
  let hit = '';
  while (hit !== 'RESULTS') {
    const mark = marks[0] ?? 1e9;
    hit = await run(page, mark, every.filter((e) => !seen.has(e)));
    if (hit === '' ) { marks.shift(); await shot(page, `${q}-t${String(mark).padStart(3, '0')}`); continue; }
    if (hit === 'RESULTS') break;
    seen.add(hit);
    // A little later, so the callout has faded in and the splash has opened up.
    const t = await wall(page);
    if ((await run(page, t + 0.2)) === 'RESULTS') break;
    await shot(page, `${q}-e-${hit.toLowerCase().replace(/ /g, '-')}`);
  }
  await page.waitForTimeout(1200);
  await shot(page, `${q}-results`);
  const data = await page.evaluate(() => ({ rows: pt.rows, events: pt.events }));
  const m = { quality: q, seed: SEED, mode: MODE, ...measure(data.rows, data.events), results: (await page.locator('.results-panel').innerText()).replace(/\n+/g, ' | ') };
  summary[`auto-${q}`] = m;
  trace[q] = data.rows; eventsOut[`auto-${q}`] = data.events;
  if (log.length) console.log('PAGE LOG', log);
  await page.close();
}

/** Real keys, as a person might press them, from a first visit. */
async function humanPass(b: Browser, url: string, q: Quality): Promise<void> {
  const { page, log } = await open(b, url, q, '&mute=1', false);
  const k = page.keyboard;
  let i = 0;
  const snap = (n: string): Promise<void> => shot(page, `human-${q}-${String(++i).padStart(2, '0')}-${n}`);
  const go = async (s: number, want: string[] = []): Promise<string> => run(page, (await wall(page)) + s, want);
  await page.evaluate(install);
  await go(0.5); await snap('title');
  await k.press(startKey); await snap('after-enter');
  for (let n = 0; n < 4 && (await page.locator('.onboard').count()) > 0; n++) { if (n > 0) await snap(`panel-${n + 1}`); await k.press('Enter'); }
  await go(0.8); await snap('first-second');
  const standing = ['TAKEOFF', 'RIDE'].includes(await page.evaluate(() => window.__surf.getState()));
  const open_ = standing ? 'TAKEOFF' : await go(9, ['TAKE OFF', 'TAKEOFF']);
  await go(0.1); await snap('take-off-window');
  if (open_ !== 'TAKEOFF') { await k.down('Space'); await go(0.1); await k.up('Space'); }
  await go(0.9); await snap('standing');
  await k.down('KeyA'); await go(0.6); await k.up('KeyA'); await snap('after-A-600ms');
  await k.down('KeyW'); await go(0.4); await k.up('KeyW'); await snap('after-W-400ms');
  await k.down('KeyD'); const inf = () => page.evaluate(() => window.__surf.debug.info());
  for (let n = 0; n < 60 && (await inf()).face > 0.2 && (await inf()).state === 'RIDE'; n++) await go(0.05);
  await snap('at-the-lip'); await k.down('Space'); await go(0.35); await k.up('Space'); await k.up('KeyD'); await snap('after-space-at-lip');
  await go(1.2); await snap('after-air');
  await k.down('ShiftLeft'); await go(0.8); await snap('shift-in-pocket'); await k.up('ShiftLeft');
  await k.down('KeyS'); await go(25, ['WIPEOUT', 'WAVE', 'RESULTS']); await k.up('KeyS');
  await go(0.4); await snap('wipeout-0.4s'); await go(0.8); await snap('wipeout-1.2s');
  await go(8, ['WAVE', 'RESULTS']); await go(0.3); await snap('next-wave');
  eventsOut[`human-${q}`] = await page.evaluate(() => pt.events);
  if (log.length) console.log('PAGE LOG', log);
  await page.close();
}

/** A new player who presses nothing, on the title and then after Enter. */
async function idlePass(b: Browser, url: string, q: Quality): Promise<void> {
  const { page } = await open(b, url, q, '&mute=1&autoplay=0', false);
  await page.evaluate(install);
  for (const t of [1, 5, 10, 20]) { await run(page, t); await shot(page, `idle-${q}-title-${String(t).padStart(2, '0')}`); }
  await page.keyboard.press(startKey);
  for (let n = 0; n < 4 && (await page.locator('.onboard').count()) > 0; n++) { if (n === 0) await shot(page, `idle-${q}-onboarding`); await page.keyboard.press('Enter'); }
  const t0 = await wall(page), start = await page.evaluate(() => pt.events.length);
  for (const t of [2, 5, 8, 12, 20]) { await run(page, t0 + t); await shot(page, `idle-${q}-play-${String(t).padStart(2, '0')}`); }
  eventsOut[`idle-${q}`] = (await page.evaluate((s) => pt.events.slice(s), start)).map((e) => ({ ...e, t: +(e.t - t0).toFixed(2) }));
  await page.close();
}

/** What the beginner bot's player sees: its keys, recorded in Node, played back in the page. */
async function replayPass(b: Browser, url: string, q: Quality): Promise<void> {
  const rec = recordBeginner(SEED, begin);
  await replay(b, url, q, rec.keys, [...[5, 10, 20, 30].map((t) => [t * 60, `t${String(t).padStart(3, '0')}`] as [number, string]),
    ...rec.behind.slice(0, 4).map((n, i): [number, string] => [n, `behind-lip-${i + 1}`]), ...rec.exits.slice(0, 2).map((n, i): [number, string] => [n, `clean-exit-${i + 1}`])], 'bot');
}
/** The first air of someone who only does what the prompts say. */
async function airPass(b: Browser, url: string, q: Quality): Promise<void> {
  const rec = recordFirstAir(begin);
  if (rec.marks.length) await replay(b, url, q, rec.keys, rec.marks, 'prompts');
  else console.log(`No air for the prompt follower on seed ${SEED}`);
}
const begin = (s: Session): void => { s.start(SEED, MODE === 'class' ? 'class' : 'full'); };
async function replay(b: Browser, url: string, q: Quality, keys: Session['input'][], marks: [number, string][], who: string): Promise<void> {
  const { page, log } = await open(b, url, q, '&mute=1');
  await page.evaluate(install);
  await page.keyboard.press(startKey);
  await page.evaluate(([keys, seed, mode]) => {
    const w = window as unknown as { step: number };
    let armed = false;
    window.__surf.debug.onStep((s) => {
      if (armed) return;
      armed = true; w.step = 0;
      s.start(seed as number, mode as 'full');
      const step = s.step.bind(s);
      s.step = () => { Object.assign(s.input, (keys as object[])[w.step++] ?? {}); step(); };
    });
    window.__surf.debug.advance(1 / 60);
  }, [keys, SEED, MODE === 'class' ? 'class' : 'full'] as const);
  marks.sort((a, c) => a[0] - c[0]);
  for (const [n, name] of marks) {
    await page.evaluate((to) => { const w = window as unknown as { step: number }; while (w.step < to) window.__surf.debug.advance(1 / 60); }, n);
    await page.evaluate(() => { for (const c of [...document.querySelectorAll('.callout')].slice(1)) c.remove(); });
    await shot(page, `${who}-${q}-${name}`);
  }
  if (log.length) console.log('PAGE LOG', log);
  await page.close();
}

const trace: Record<string, Row[]> = {}, eventsOut: Record<string, Ev[]> = {}, summary: Record<string, unknown> = {};
if (ONLY.some((o) => o !== 'bots')) {
  const { url, server } = await serve(4176);
  const browser = await launch();
  try {
    // One browser, one page per pass. Time is simulated, so running them side by side changes nothing but the wait.
    const passes = { auto: autoPass, human: humanPass, idle: idlePass, replay: replayPass, air: airPass };
    await Promise.all(TIERS.flatMap((q) => Object.entries(passes).filter(([n]) => ONLY.includes(n)).map(([, pass]) => pass(browser, url, q))));
  } finally { await browser.close(); await server.close(); }
}
if (ONLY.includes('bots')) {
  const runs = Array.from({ length: 60 }, (_, i) => playBeginner(i + 1, (s) => (s.start as (seed: number, mode?: string) => void)(i + 1, MODE)));
  summary['beginner'] = { ...summarize(runs), exitPromptWorks: exitRate((s, seed) => { s.start(seed, MODE === 'class' ? 'class' : 'full'); }) };
  summary['promptFollower'] = playPrompts((s, seed) => { s.start(seed, MODE === 'class' ? 'class' : 'full'); });
}
// One row per line keeps the diff and the file small.
const lines = (rows: unknown[]): string => `[\n${rows.map((r) => JSON.stringify(r)).join(',\n')}\n]`;
if (Object.keys(trace).length) writeFileSync(`${OUT}/trace.json`, `{${Object.entries(trace).map(([k, v]) => `"${k}": ${lines(v)}`).join(',\n')}}\n`);
if (Object.keys(eventsOut).length) writeFileSync(`${OUT}/events.json`, `{${Object.entries(eventsOut).map(([k, v]) => `"${k}": ${lines(v)}`).join(',\n')}}\n`);
writeFileSync(`${OUT}/summary.json`, `${JSON.stringify(summary, null, 2)}\n`);
console.log(JSON.stringify(summary, null, 1));
