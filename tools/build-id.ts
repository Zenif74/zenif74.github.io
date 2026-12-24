import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type { Plugin } from 'vite';

export const LIVE_URL = 'https://zenif74.github.io/bombora/';
/** Replaced by the build's own name in the text files that carry it. */
export const PLACEHOLDER = '%BUILD%';

/** Every file under a folder, as sorted paths with forward slashes. */
export const listFiles = (dir: string): string[] =>
  readdirSync(dir, { recursive: true, withFileTypes: true }).filter((e) => e.isFile())
    .map((e) => join(e.parentPath, e.name).slice(dir.length + 1).replaceAll('\\', '/')).sort();

export const sha = (data: Uint8Array | string): string => createHash('sha256').update(data).digest('hex');

/**
 * Names the build after its contents: the package version and a hash of every file. The same source gives the same name
 * on any computer, so the live copy can be compared with a fresh build. A change to the documents alone does not rename it.
 */
export function buildId(): Plugin {
  let root = '.', out = 'dist', version = '0';
  return {
    name: 'bombora-build-id',
    apply: 'build',
    configResolved(c) { root = c.root; out = resolve(c.root, c.build.outDir); version = (JSON.parse(readFileSync(join(c.root, 'package.json'), 'utf8')) as { version: string }).version; },
    closeBundle() {
      // The offline worker saves every file of the build except itself and VERSION, which must always come from the network.
      const saved = listFiles(out).filter((f) => f !== 'VERSION' && f !== 'sw.js').map((f) => (f === 'index.html' ? './' : f));
      writeFileSync(join(out, 'sw.js'), readFileSync(join(root, 'src/sw.js'), 'utf8').replace(`'%FILES%'`, JSON.stringify(saved)));
      const files = listFiles(out).filter((f) => f !== 'VERSION');
      const id = `${version}+${sha(files.map((f) => `${f} ${sha(readFileSync(join(out, f)))}`).join('\n')).slice(0, 12)}`;
      for (const f of ['index.html', 'sw.js']) writeFileSync(join(out, f), readFileSync(join(out, f), 'utf8').replaceAll(PLACEHOLDER, id));
      writeFileSync(join(out, 'VERSION'), `${id}\n`);
    },
  };
}
