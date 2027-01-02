// Shared helpers. Needs Playwright (npm i playwright) and, for multiplayer, the "peer" package.
import { createRequire } from 'node:module'; import { createServer } from 'node:http'; import { readFileSync } from 'node:fs';
const req = createRequire(import.meta.url); export const { chromium } = req('playwright'); export const load = n => req(n);
export const ROOT = new URL('..', import.meta.url).pathname; export const GL = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'];
export const results = []; export function check(name, ok, info) { results.push({ name, ok: !!ok }); console.log((ok ? 'PASS ' : 'FAIL ') + name + (info !== undefined ? '   ' + (typeof info === 'string' ? info : JSON.stringify(info)) : '')); }
export function done() { const f = results.filter(r => !r.ok).length; console.log(`\n${results.length - f} passed, ${f} failed`); process.exit(f ? 1 : 0); }
export function serve(edit) { return new Promise(r => { const s = createServer((q, a) => { const p = q.url.split('?')[0]; if (p !== '/' && p !== '/index.html') { a.writeHead(404); a.end(); return; } let h = readFileSync(ROOT + 'index.html', 'utf8'); if (edit) h = edit(h); a.writeHead(200, { 'content-type': 'text/html' }); a.end(h); }).listen(0, '127.0.0.1', () => r({ url: `http://localhost:${s.address().port}/`, close: () => s.close() })); }); }
export function watch(page, log) { page.on('console', m => { if (m.type() === 'error' || (m.type() === 'warning' && !/GPU stall|GL Driver/.test(m.text()))) log.push(m.type() + ': ' + m.text()); }); page.on('pageerror', e => log.push('pageerror: ' + e.message)); }
export const G = (p, f, ...a) => p.evaluate(([f, a]) => window.__game[f](...a), [f, a]);
