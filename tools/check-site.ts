import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';

/**
 * Follows every link and file reference of the hub and of each game, and fails on a dead one or one that starts with a slash.
 * The check itself belongs to the site and lives there, tools/check-site.mjs, because the site's own workflow runs it too.
 * Usage: npm run check:site [-- --site <folder>]
 */
const i = process.argv.indexOf('--site'), site = resolve((i > 0 ? process.argv[i + 1] : undefined) ?? process.env['BOMBORA_SITE'] ?? join(homedir(), 'site')), tool = join(site, 'tools/check-site.mjs');
if (!existsSync(tool)) { console.error(`check:site: ${tool} is missing. Clone the site repository, or pass --site <folder>.`); process.exit(1); }
try { execFileSync(process.execPath, [tool, '--root', site, '--self-test'], { stdio: 'inherit' }); } catch { process.exit(1); }
