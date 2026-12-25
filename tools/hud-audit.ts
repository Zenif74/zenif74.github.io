import { launch, serve, watch } from './browser.ts';

/**
 * Does the HUD sit on the action? Rides one session on autopilot, looks at the page five times a simulated second and
 * measures, for every readout, how often it covers the rider or another readout, and how much of the middle it takes.
 * Usage: npm run hud:audit [-- --seconds 70]. Needs a build. Exits 1 above the limits.
 */
const at = process.argv.indexOf('--seconds'), SECONDS = at > 0 ? Number(process.argv[at + 1]) : 70;
const SIZES = [[1024, 768, true], [1080, 810, true], [844, 390, true], [1024, 768, false], [1920, 1080, false]] as const;
const PARTS = { callouts: '.callout', 'barrel plate': '.tube.on', meter: '.gauge.on', 'meter tag': '.gauge.on .tag', prompt: '.cue.on', speed: '.speedo, .flow-box', combo: '.combo, .earned', buttons: '.touch.on .tb', top: '.hud-tl, .hud-tr, .hud-bar, .touch.on .touch-top' };

/** Moments where the rider differs from what is behind by less than this (OKLab distance) are hard to follow. */
const FAINT = 0.15;

const { url, server } = await serve(4178);
const browser = await launch();
let bad = false;
const rows: Record<string, unknown>[] = [], contrast: Record<string, unknown>[] = [];
try {
  await Promise.all(SIZES.map(async ([width, height, touch]) => {
    const page = await browser.newPage({ viewport: { width, height }, hasTouch: touch, isMobile: touch }), log = watch(page);
    // tsx names inner functions with a helper that does not exist in the page.
    await page.addInitScript('globalThis.__name = (f) => f');
    await page.goto(`${url}?quality=potato&seed=4&skipTitle=1&autoplay=1&mute=1`);
    await page.waitForFunction(() => window.__surf?.getState() !== 'LOADING');
    const r = await page.evaluate(([seconds, parts]) => {
      const d = window.__surf.debug, W = innerWidth, H = innerHeight, names = Object.keys(parts as object);
      type Box = { l: number; t: number; r: number; b: number };
      const over = (a: Box, b: Box): number => Math.max(0, Math.min(a.r, b.r) - Math.max(a.l, b.l)) * Math.max(0, Math.min(a.b, b.b) - Math.max(a.t, b.t));
      const born = new Map<Element, number>(), rider: Record<string, number> = {}, pairs: Record<string, number> = {};
      const middle: Box = { l: W * 0.3, r: W * 0.7, t: H * 0.25, b: H * 0.75 };
      let seen = 0, busy = 0, worst = 0;
      d.freeze(true);
      for (let t = 0; t < (seconds as number) && window.__surf.getState() !== 'RESULTS'; t += 0.2) {
        d.advance(0.2); d.render();
        // Callouts leave by the clock on the wall, which stands still here.
        for (const n of document.querySelectorAll('.callout')) { if (!born.has(n)) born.set(n, t); if (t - born.get(n)! > (n.classList.contains('bad') ? 2.2 : n.classList.contains('big') ? 1.5 : 1)) n.remove(); }
        const i = d.info(), h = (i.rider.bottom - i.rider.top) * H, x = i.rider.x * W, me: Box = { l: x - h * 0.33, r: x + h * 0.33, t: i.rider.top * H, b: i.rider.bottom * H };
        const boxes = names.map((n) => [...document.querySelectorAll<HTMLElement>((parts as Record<string, string>)[n]!)].filter((e) => n !== 'meter tag' || e.parentElement!.matches('.good, .miss')).map((e): Box => {
          const q = e.getBoundingClientRect(); return { l: q.left, t: q.top, r: q.right, b: q.bottom };
        }));
        seen++;
        const visible = !i.rider.tube && i.state !== 'WIPEOUT';
        names.forEach((n, a) => {
          if (visible && boxes[a]!.some((b) => over(b, me) > 0.04 * (me.r - me.l) * (me.b - me.t))) rider[n] = (rider[n] ?? 0) + 1;
          for (let c = a + 1; c < names.length; c++) if (!(n === 'meter' && names[c] === 'meter tag') && boxes[a]!.some((p) => boxes[c]!.some((q) => over(p, q) > 12))) pairs[`${n} + ${names[c]}`] = (pairs[`${n} + ${names[c]}`] ?? 0) + 1;
        });
        const area = boxes.flat().reduce((sum, b) => sum + over(b, middle), 0) / ((middle.r - middle.l) * (middle.b - middle.t));
        busy += area; worst = Math.max(worst, area);
      }
      const share = (o: Record<string, number>): Record<string, number> => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, +((v / seen) * 100).toFixed(1)]));
      return { seen, rider: share(rider), pairs: share(pairs), middle: +((busy / seen) * 100).toFixed(1), worst: +(worst * 100).toFixed(1) };
    }, [SECONDS, PARTS] as const);
    const sum = (o: Record<string, number>): string => Object.entries(o).map(([k, v]) => `${k} ${v}%`).join(', ') || '-';
    if (Math.max(0, ...Object.values(r.rider)) > 3 || Math.max(0, ...Object.values(r.pairs)) > 1 || log.length) bad = true;
    if (log.length) console.log(log.join('\n'));
    rows.push({ screen: `${width}x${height}${touch ? ' touch' : ''}`, 'covers the rider': sum(r.rider), 'covers each other': sum(r.pairs), 'middle filled %': r.middle, 'at worst %': r.worst });
    await page.close();
  }));
  // The same moments drawn with and without the rider. The difference is how far the rider stands out.
  await Promise.all((['high', 'mid', 'low', 'potato'] as const).map(async (tier) => {
    const page = await browser.newPage({ viewport: { width: 480, height: 360 } }), log = watch(page);
    await page.addInitScript('globalThis.__name = (f) => f');
    await page.goto(`${url}?quality=${tier}&seed=4&skipTitle=1&autoplay=1&mute=1`);
    await page.waitForFunction(() => window.__surf?.getState() !== 'LOADING');
    const v = await page.evaluate(() => {
      const d = window.__surf.debug, gl = document.getElementById('view') as HTMLCanvasElement, c = document.createElement('canvas'), W = (c.width = 400), H = (c.height = 300);
      const g = c.getContext('2d', { willReadFrequently: true })!, lin = (n: number): number => Math.pow(n / 255, 2.2), out: number[] = [];
      const grab = (): Uint8ClampedArray => { d.render(); g.drawImage(gl, 0, 0, W, H); return g.getImageData(0, 0, W, H).data; };
      const lab = (p: Uint8ClampedArray, i: number): [number, number, number] => {
        const r = lin(p[i]!), e = lin(p[i + 1]!), b = lin(p[i + 2]!);
        const l = Math.cbrt(0.4122 * r + 0.5363 * e + 0.0515 * b), m = Math.cbrt(0.2119 * r + 0.6807 * e + 0.1074 * b), s = Math.cbrt(0.0883 * r + 0.2817 * e + 0.63 * b);
        return [0.2105 * l + 0.7936 * m - 0.0041 * s, 1.978 * l - 2.4286 * m + 0.4506 * s, 0.0259 * l + 0.7828 * m - 0.8087 * s];
      };
      d.freeze(true);
      for (let n = 0; n < 45; n++) {
        d.advance(1.1);
        const i = d.info();
        if (i.rider.tube || !['RIDE', 'AIR', 'TAKEOFF'].includes(i.state)) continue;
        d.rider(true); const a = new Uint8ClampedArray(grab()); d.rider(false); const b = grab(); d.rider(true);
        let sum = 0, px = 0;
        for (let k = 0; k < a.length; k += 4) {
          if (Math.abs(a[k]! - b[k]!) + Math.abs(a[k + 1]! - b[k + 1]!) + Math.abs(a[k + 2]! - b[k + 2]!) < 24) continue;
          const x = lab(a, k), y = lab(b, k); sum += Math.hypot(x[0] - y[0], 2 * (x[1] - y[1]), 2 * (x[2] - y[2])); px++;
        }
        out.push(px > 20 ? sum / px : 0);
      }
      return out.sort((x, y) => x - y);
    });
    const faint = v.filter((x) => x < FAINT).length / v.length;
    if (log.length || faint > 0.1) bad = true;
    if (log.length) console.log(log.join('\n'));
    contrast.push({ tier, moments: v.length, 'typical distance': +v[Math.floor(v.length / 2)]!.toFixed(3), 'worst tenth': +v[Math.floor(v.length / 10)]!.toFixed(3), 'faint %': +(faint * 100).toFixed(1) });
    await page.close();
  }));
} finally { await browser.close(); await server.close(); }
console.log(`Share of moments, ${SECONDS} simulated seconds. The middle is the central 40% by 50% of the screen.`);
console.table(rows.sort((a, b) => String(a['screen']).localeCompare(String(b['screen']))));
console.log('How far the rider stands out from what is behind (OKLab, hue counted double).');
console.table(contrast.sort((a, b) => String(a['tier']).localeCompare(String(b['tier']))));
process.exit(bad ? 1 : 0);
