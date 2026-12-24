import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { build } from 'vite';
import { listFiles, sha } from './build-id.ts';

/**
 * Builds the game and puts it, with its documents, in the site repository's `bombora/` folder as one commit.
 * Usage: npm run publish [-- --push] [--site <folder>]
 * Without --push nothing leaves this computer. A push to the game branch on GitHub does all this by itself (publish.yml). The site is looked for in --site, then BOMBORA_SITE, then ~/site.
 */
const arg = (name: string): string | undefined => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : undefined; };
const push = process.argv.includes('--push');
const site = resolve(arg('--site') ?? process.env['BOMBORA_SITE'] ?? join(homedir(), 'site')), game = join(site, 'bombora');
const DOCS = ['README.md', 'RELEASE.md', 'CREDITS.md', 'docs'];
/** Lives only on the site: the picture on the hub. */
const SITE_ONLY = ['cover.jpg'];

const git = (...a: string[]): string => execFileSync('git', ['-C', site, ...a], { encoding: 'utf8' }).trim();
const stop = (why: string): never => { console.error(`publish: ${why}`); process.exit(1); };

if (!existsSync(join(site, 'games.js')) || !existsSync(game)) stop(`${site} is not the site repository. Clone it, then pass --site <folder>.`);
if (git('status', '--porcelain')) stop('the site repository has changes that are not committed. Commit or undo them first.');
git('pull', '--ff-only');

await build({ logLevel: 'error' });
const version = readFileSync('dist/VERSION', 'utf8').trim();

// The site is public. Nothing that names this computer or a mailbox may go with the documents.
const texts = DOCS.flatMap((d) => (d.endsWith('.md') ? [d] : listFiles(d).filter((f) => f.endsWith('.md')).map((f) => `${d}/${f}`)));
for (const f of texts) {
  const t = readFileSync(f, 'utf8'), bad = /\/(?:home|Users)\/\w+|[\w.+-]+@[\w-]+\.\w+/.exec(t.replace(/actions\/[\w-]+@v\d+/g, ''));
  if (bad) stop(`${f} contains "${bad[0]}", which should not be public.`);
}

// Folders are replaced whole, so an old bundle does not stay behind.
for (const d of ['assets', 'docs']) rmSync(join(game, d), { recursive: true, force: true });
cpSync('dist', game, { recursive: true });
for (const d of DOCS) cpSync(d, join(game, d), { recursive: true });

for (const f of listFiles('dist')) if (sha(readFileSync(join('dist', f))) !== sha(readFileSync(join(game, f)))) stop(`${f} was not copied correctly.`);
const known = new Set([...readdirSync('dist'), ...DOCS, ...SITE_ONLY]), extra = readdirSync(game).filter((f) => !known.has(f));
if (extra.length) console.log(`Left alone, not part of this build: ${extra.join(', ')}`);

// Every link and file of the hub and of each game, with the new build in place.
try { execFileSync(process.execPath, [join(site, 'tools/check-site.mjs'), '--root', site], { stdio: 'inherit' }); } catch { stop('the site has broken links, see above. Nothing was committed.'); }

git('add', '-A', 'bombora');
if (git('status', '--porcelain')) { git('commit', '-m', `BOMBORA ${version}`); console.log(`Committed ${version} in ${site}`); } else console.log(`${version} is already there. Nothing to commit.`);
if (push) { git('push'); console.log('Pushed. The live page changes in a minute or two: npm run check:live -- --wait 600'); }
else console.log(`Not pushed. To put it online: git -C ${site} push`);
