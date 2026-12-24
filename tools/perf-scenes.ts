import { readdirSync, readFileSync } from 'node:fs';
import { chromium, type Browser } from '@playwright/test';
import { preview } from 'vite';
import { GPU_ARGS, watch } from './browser.ts';

/**
 * Frame time and processor time by scene, on the real GPU, for one or more builds. Linux only: it reads /proc.
 * Usage: npm run perf:gpu -- --scenes [--tier low|high] [--touch] [--rounds 2] [--seconds 1.5] [name=folder ...]
 * Each folder holds a built `dist`. Builds take turns, so a busy desktop hits all of them alike.
 * Three builds at one round stay under a minute.
 * A busy computer inflates every number, processor time included. Compare builds inside one run, never across runs.
 */
const arg = (k: string, d: string): string => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1]! : d; };
const ROUNDS = Number(arg('rounds', '2')), SECONDS = Number(arg('seconds', '1.5')), TIER = arg('tier', 'low'), LOW = TIER === 'low', TOUCH = process.argv.includes('--touch');
const SCENES = { title: 'TITLE', ride: 'RIDE', barrel: 'BARREL', air: 'AIR', wipeout: 'WIPEOUT', results: 'RESULTS' } as const;
type Scene = keyof typeof SCENES;
const builds = process.argv.slice(2).filter((a) => /^\w[\w.-]*=/.test(a)).map((a) => a.split('=') as [string, string]);
if (!builds.length) builds.push(['now', '.']);

const pct = (v: number[], p: number): number => { const s = [...v].sort((a, b) => a - b); return s[Math.min(s.length - 1, Math.floor(s.length * p))] ?? 0; };

/** Processor time of every process under this one, ms. */
function cpu(): number {
  const kids = new Map<string, string[]>(), ms = new Map<string, number>();
  for (const pid of readdirSync('/proc')) {
    if (!/^\d+$/.test(pid)) continue;
    try {
      const s = readFileSync(`/proc/${pid}/stat`, 'utf8'), f = s.slice(s.lastIndexOf(')') + 2).split(' ');
      kids.set(f[1]!, [...(kids.get(f[1]!) ?? []), pid]); ms.set(pid, (Number(f[11]) + Number(f[12])) * 10);
    } catch { /* the process ended */ }
  }
  const sum = (pid: string): number => (kids.get(pid) ?? []).reduce((t, k) => t + ms.get(k)! + sum(k), 0);
  return sum(String(process.pid));
}

interface Sample { times: number[]; cpu: number; seconds: number }
async function measure(b: Browser, url: string): Promise<Record<Scene, Sample>> {
  // Low is measured as an iPad shows it: a small canvas under a HUD drawn at full resolution.
  const page = await b.newPage(LOW ? { viewport: { width: 1080, height: 810 }, deviceScaleFactor: 2, hasTouch: TOUCH, isMobile: TOUCH } : { viewport: { width: 1920, height: 1080 } });
  const log = watch(page), out = {} as Record<Scene, Sample>;
  // tsx names inner functions with a helper that does not exist in the page.
  await page.addInitScript('globalThis.__name = (f) => f');
  for (const [scene, state] of Object.entries(SCENES) as [Scene, (typeof SCENES)[Scene]][]) {
    // The title needs its own load. The rest share one session, in the order they turn up.
    if (scene === 'title' || scene === 'ride') {
      await page.goto(`${url}?quality=${TIER}&seed=1&mute=1${scene === 'title' ? '' : '&bench=1&autoplay=1'}`);
      await page.waitForFunction((t) => t ? window.__surf?.getState() === 'TITLE' : !['LOADING', undefined].includes(window.__surf?.getState()), scene === 'title');
    }
    if (scene !== 'title') await page.evaluate(([to, wipe]) => {
      const d = window.__surf.debug; d.freeze(true); d.autoplay(!wipe); d.advance(400, to as 'RIDE'); d.freeze(false); d.autoplay(true);
    }, [state, scene === 'wipeout'] as const);
    // The first frames after a jump upload buffers and settle, so they do not count.
    await page.waitForTimeout(250);
    const before = cpu(), t0 = performance.now();
    const times = await page.evaluate(async ([want, seconds]) => {
      const v: number[] = [], end = performance.now() + (seconds as number) * 1000;
      let last = 0;
      while (performance.now() < end && window.__surf.getState() === want) { const t = await new Promise<number>((r) => requestAnimationFrame(r)); if (last) v.push(t - last); last = t; }
      return v;
    }, [state, SECONDS] as const);
    out[scene] = { times, cpu: cpu() - before, seconds: (performance.now() - t0) / 1000 };
  }
  if (log.length) console.log(log.join('\n'));
  await page.close();
  return out;
}

const servers = await Promise.all(builds.map(([, root], i) => preview({ root, preview: { port: 4180 + i, strictPort: true, host: '127.0.0.1' }, logLevel: 'error' })));
// Low keeps vsync, so its 30 fps cap works as on a tablet. High runs flat out.
const browser = await chromium.launch({ headless: true, args: LOW ? GPU_ARGS.filter((a) => !/vsync|frame-rate/.test(a)) : GPU_ARGS });
const all: Record<string, Sample[]> = {};
try {
  for (let r = 0; r < ROUNDS; r++) for (const [i, [name]] of builds.entries()) {
    const m = await measure(browser, `http://127.0.0.1:${4180 + i}/`);
    for (const s of Object.keys(SCENES) as Scene[]) (all[`${s} ${name}`] ??= []).push(m[s]);
  }
} finally { await browser.close(); for (const s of servers) await s.close(); }
console.log(`${TIER}, ${LOW ? `1080x810 at 2x, 30 fps cap${TOUCH ? ', thumb buttons on' : ''}` : '1920x1080, vsync off'}`);
console.table(Object.entries(all).sort().map(([scene, runs]) => {
  const v = runs.flatMap((r) => r.times), drawn = LOW ? runs.reduce((t, r) => t + r.seconds * 30, 0) : v.length;
  return { scene, 'CPU ms per frame': +(runs.reduce((t, r) => t + r.cpu, 0) / drawn).toFixed(2), ...(LOW ? {} : { 'median ms': +pct(v, 0.5).toFixed(2), 'p95 ms': +pct(v, 0.95).toFixed(2), 'p99 ms': +pct(v, 0.99).toFixed(2) }) };
}));
