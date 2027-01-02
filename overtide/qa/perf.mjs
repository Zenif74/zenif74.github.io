// Benchmark: fixed seed 4242, 3 bots, fixed camera path, 5 s warm-up, 60 s of real rendered frames.
// node qa/perf.mjs [cpu slowdown, default 1]. On a device: Settings, Run benchmark.
import { chromium, GL, G, serve } from './lib.mjs';
const slow = +process.argv[2] || 1, s = await serve(), b = await chromium.launch({ args: GL }), c = await b.newContext({ viewport: { width: 1024, height: 768 }, hasTouch: true }), p = await c.newPage(); await p.addInitScript(() => Object.defineProperty(Navigator.prototype, 'maxTouchPoints', { get: () => 5 }));
await c.setDefaultTimeout(200000); await p.goto(s.url + '?test=1'); await p.evaluate(() => localStorage.setItem('overtide', JSON.stringify({ quality: 'low', coached: true }))); await p.reload(); await p.waitForTimeout(500); if (slow > 1) await (await c.newCDPSession(p)).send('Emulation.setCPUThrottlingRate', { rate: slow });
await G(p, 'benchmark', {}); let r; while (!(r = await G(p, 'result'))) await p.waitForTimeout(1000); const d = await G(p, 'describe'); console.log('cpu slowdown', slow, '\n' + JSON.stringify(r, null, 1), '\nquality stage after run', d.stage); await b.close(); s.close();
