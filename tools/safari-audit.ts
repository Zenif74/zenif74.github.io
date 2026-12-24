import { readFileSync } from 'node:fs';
import { transformWithOxc } from 'vite';
import { listFiles } from './build-id.ts';

/**
 * Does the shipped bundle run on Safari 15.4, the oldest the game supports? Reads dist/, so build first.
 *
 * Syntax: the compiler is asked to rewrite the bundle for Safari 15.4 and for the newest browsers. If both answers are
 * the same, nothing in it was too new. (`??=` is fine: Safari has it since 14.) A few samples prove the check can fail.
 * Interfaces: a list of things Safari 15.4 lacks. Each may appear only behind a test for its existence.
 */
const TARGET = 'safari15.4';
const as = async (code: string, target: string): Promise<string> => (await transformWithOxc(code, 'bundle.js', { target, sourcemap: false })).code;
const tooNew = async (code: string): Promise<boolean> => (await as(code, TARGET)) !== (await as(code, 'esnext'));

const problems: string[] = [];
for (const sample of ['class A { static { A.x = 1; } }', 'const r = /(?<=a)b/u;', 'const r = /[a&&b]/v;']) if (!(await tooNew(sample))) problems.push(`the check itself no longer notices: ${sample}`);
if (await tooNew('let a; a ??= 1;')) problems.push('the check rejects ??=, which Safari 15.4 has');

/** Missing in 15.4, or in every Safari. The second pattern is the guard that must be in the same file. */
const MISSING: ReadonlyArray<readonly [string, RegExp, RegExp | null]> = [
  ['navigator.vibrate', /navigator\.vibrate/, /navigator\.vibrate\s*(\?\.|&&)|["']vibrate["']\s*in/],
  ['navigator.getBattery', /getBattery/, null], ['requestIdleCallback', /requestIdleCallback/, /typeof requestIdleCallback|["']requestIdleCallback["']\s*in/],
  ['Array.toSorted, toReversed, toSpliced', /\.to(Sorted|Reversed|Spliced)\(/, null], ['Object.groupBy', /\.groupBy\(/, null],
  ['Promise.withResolvers', /withResolvers/, null], ['Array.fromAsync', /fromAsync/, null], ['Set.union and friends', /\.(isSubsetOf|symmetricDifference)\(/, null],
  ['screen.orientation.lock', /orientation\.lock\(/, null], ['element.requestFullscreen', /\.requestFullscreen\(/, /requestFullscreen\s*(\?\.|&&)/],
  ['OffscreenCanvas', /new OffscreenCanvas/, /typeof OffscreenCanvas/], ['navigator.wakeLock', /navigator\.wakeLock\./, null],
  ['navigator.serviceWorker', /navigator\.serviceWorker\./, /["'`]serviceWorker["'`]\s*in/],
];
/** Layout that Safari 15.4 would drop, with nothing to fall back on. */
const CSS: ReadonlyArray<readonly [string, RegExp]> = [['nesting', /\{[^{}]*&[^{}]*\{/], ['color-mix', /color-mix\(/], ['container queries', /@container/], ['subgrid', /subgrid/]];

const files = listFiles('dist');
for (const f of files.filter((n) => n.endsWith('.js'))) {
  const code = readFileSync(`dist/${f}`, 'utf8');
  if (await tooNew(code)) problems.push(`${f} has syntax newer than Safari 15.4`);
  for (const [name, use, guard] of MISSING) if (use.test(code) && !(guard?.test(code))) problems.push(`${f} uses ${name} without a check that it exists`);
}
for (const f of files.filter((n) => n.endsWith('.css'))) {
  const css = readFileSync(`dist/${f}`, 'utf8');
  for (const [name, use] of CSS) if (use.test(css)) problems.push(`${f} uses ${name}`);
  if (/backdrop-filter:/.test(css) && !/-webkit-backdrop-filter:/.test(css)) problems.push(`${f} has backdrop-filter without its -webkit- form`);
  if (/user-select:none/.test(css) && !/-webkit-user-select:none/.test(css)) problems.push(`${f} has user-select without its -webkit- form`);
}
if (!/safari15\.4/.test(readFileSync('vite.config.ts', 'utf8'))) problems.push('vite.config.ts no longer builds for Safari 15.4');

console.log(problems.length ? problems.join('\n') : `Nothing in ${files.filter((f) => /\.(js|css)$/.test(f)).length} shipped files is newer than Safari 15.4.`);
process.exitCode = problems.length ? 1 : 0;
