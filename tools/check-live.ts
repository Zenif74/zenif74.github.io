import { readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { build } from 'vite';
import { LIVE_URL, listFiles, sha } from './build-id.ts';

/**
 * Fails unless the live site serves exactly what this source builds, file by file.
 * Usage: npm run check:live [-- --wait <seconds>] [--url <address>]
 */
const arg = (name: string): string | undefined => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : undefined; };
const url = arg('--url') ?? LIVE_URL, until = Date.now() + Number(arg('--wait') ?? 0) * 1000, OUT = '.cache/check-live';

await build({ logLevel: 'error', build: { outDir: OUT, emptyOutDir: true } });
const want = readFileSync(join(OUT, 'VERSION'), 'utf8').trim(), files = listFiles(OUT);

/** The query steps around the ten minutes that GitHub's servers may keep an old copy. */
const get = async (f: string): Promise<Uint8Array | null> => {
  const r = await fetch(`${url}${f}?check=${Date.now()}`, { cache: 'no-store', headers: { connection: 'close' } }).catch(() => null);
  return r?.ok ? new Uint8Array(await r.arrayBuffer()) : null;
};
const live = async (): Promise<string> => { const v = await get('VERSION'); return v ? new TextDecoder().decode(v).trim() : 'no VERSION file'; };

let have = await live();
while (have !== want && Date.now() < until) { await new Promise((r) => setTimeout(r, 10_000)); have = await live(); }
console.log(`source  ${want}\nlive    ${have}  (${url})`);
let ok = have === want;
if (ok) for (const f of files) {
  const got = await get(f), same = got !== null && sha(got) === sha(readFileSync(join(OUT, f)));
  if (!same) { ok = false; console.log(`${got ? 'differs' : 'missing'}  ${f}`); }
}
rmSync(OUT, { recursive: true, force: true });
console.log(ok ? `check:live: PASS, ${files.length} files match` : 'check:live: FAIL. The live site is not this build. Run npm run publish -- --push');
process.exitCode = ok ? 0 : 1;
