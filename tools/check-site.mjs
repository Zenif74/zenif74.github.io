import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

/**
 * Follows every internal link and file reference of the hub and of each game of ours in games.js, and fails when one leads
 * nowhere or starts with a slash. A game that is still a PLACEHOLDER, or is embedded from another site, is not followed.
 * The pages that tools/build-pages.mjs writes are read too, when they are there. A game that is not a folder here (Port Valor has its own repository) is read from the live site.
 * Usage: node tools/check-site.mjs [--root <folder>] [--self-test]
 * It reads HTML, CSS, manifests, Markdown and quoted file names in scripts. A name that a script puts together while it
 * runs cannot be seen here.
 */
const HOST = 'https://zenif74.github.io/';
const FILE = 'png|jpe?g|webp|gif|svg|ico|js|mjs|css|json|webmanifest|m4a|mp3|ogg|wav|glb|gltf|wasm|woff2?|html';

/** [reference, whether a string in a script made it]. */
export function references(path, text) {
  const out = [], all = (re, script = false) => { for (const m of text.matchAll(re)) out.push([m[1].trim(), script]); };
  if (/\.html$/.test(path)) {
    text = text.replace(/<!--[\s\S]*?-->/g, '');
    all(/<[a-z][^>]*?\s(?:src|href|poster)\s*=\s*"([^"]*)"/gi); all(/<[a-z][^>]*?\s(?:src|href|poster)\s*=\s*'([^']*)'/gi);
    for (const m of text.matchAll(/\ssrcset\s*=\s*"([^"]*)"/gi)) for (const s of m[1].split(',')) out.push([s.trim().split(/\s/)[0], false]);
  }
  if (/\.(css|html)$/.test(path)) all(/url\(\s*["']?([^"')]+)["']?\s*\)/g);
  if (/\.(js|mjs|html)$/.test(path)) all(new RegExp(`["'\`]((?:\\.{0,2}/)?[\\w][\\w./-]*\\.(?:${FILE}))["'\`]`, 'g'), true);
  if (/\.webmanifest$/.test(path)) { const m = JSON.parse(text); out.push([m.start_url ?? './', false], [m.scope ?? './', false], ...(m.icons ?? []).map((i) => [i.src, false])); }
  if (/\.md$/.test(path)) { text = text.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, ''); all(/\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g); }
  return out;
}

// Connections are closed at once: on the computer this was written on, Node sometimes crashed on its way out while some were still open. That computer may be at fault, and closing them does no harm.
export async function checkSite(root, get = (url, how) => fetch(url, { ...how, headers: { connection: 'close' } })) {
  const bad = [], seen = new Map(), counts = {};
  const list = existsSync(join(root, 'games.js')) ? new Function(`${readFileSync(join(root, 'games.js'), 'utf8')}; return GAMES;`)() : [];
  const games = list.filter((g) => !/^(PLACEHOLDER|https:\/\/)/.test(g.embedUrl));
  for (const g of games) if (!/^([\w-]+\/)+$/.test(g.embedUrl)) bad.push(`games.js: "${g.embedUrl}" should be a folder name with a slash at the end`);
  const names = [...new Set(games.map((g) => String(g.embedUrl).replace(/\/$/, '')))], elsewhere = new Set(names.filter((n) => !existsSync(join(root, n))).map((n) => n.split('/')[0]));

  /** The file's text ('' for a picture), or null when it is not there. */
  const read = async (path) => {
    if (seen.has(path)) return seen.get(path);
    let text = null; const words = /\.(html|css|js|mjs|webmanifest|md)$/.test(path);
    if (elsewhere.has(path.split('/')[0])) {
      const r = await get(`${HOST}${path.replace(/index\.html$/, '')}`, { method: words ? 'GET' : 'HEAD' }).catch(() => null);
      if (r?.ok) text = words ? await r.text() : '';
    } else { const f = join(root, path); if (existsSync(f)) text = statSync(f).isDirectory() ? '' : words ? readFileSync(f, 'utf8') : ''; }
    seen.set(path, text); return text;
  };

  for (const project of ['', ...names]) {
    const home = project ? `${project}/` : '', todo = [`${home}index.html`], done = new Set(todo);
    const written = project ? [] : ['games', 'category'].filter((d) => existsSync(join(root, d))).flatMap((d) => readdirSync(join(root, d)).map((n) => `${d}/${n}/index.html`));
    for (const extra of ['README.md', 'sw.js', ...written]) if (await read(home + extra) !== null) { todo.push(home + extra); done.add(home + extra); }
    while (todo.length) {
      const path = todo.shift(), text = await read(path);
      if (text === null) { bad.push(`${path}: missing`); continue; }
      for (const [ref, script] of references(path, text)) {
        if (!ref || /^#|^\/\/|^(data|mailto|blob|javascript|tel):|\$\{|%[A-Z]+%/.test(ref)) continue;
        if (/^\//.test(ref)) { bad.push(`${path}: "${ref}" starts at the root of the address, so it breaks in a folder`); continue; }
        if (/^[a-z]+:/i.test(ref) && !ref.startsWith(HOST)) continue;
        // A file name in a page's script is looked up from the page, except in a worker, which counts from itself.
        const from = script && !/(^|\/)sw\.js$/.test(path) ? home : path, url = new URL(ref, HOST + from);
        let to = decodeURIComponent(url.pathname.slice(1)); if (to === '' || to.endsWith('/')) to += /\.md$/.test(path) && !ref.startsWith(HOST) ? '' : 'index.html';
        if (await read(to) === null && script) to = decodeURIComponent(new URL(ref, HOST + path).pathname.slice(1));
        if (await read(to) !== null) {
          const ours = project ? to.startsWith(home) : !names.some((n) => to.startsWith(`${n}/`));
          if (ours && /\.(html|css|js|mjs|webmanifest|md)$/.test(to) && !done.has(to)) { done.add(to); todo.push(to); }
        } else bad.push(`${path}: "${ref}" leads nowhere`);
      }
    }
    counts[project || 'hub'] = done.size;
  }
  return { bad: [...new Set(bad)], counts, elsewhere: [...elsewhere], files: seen.size };
}

/** Proves that the check can fail, on a small site with one fault of each kind. */
async function selfTest() {
  const root = mkdtempSync(join(tmpdir(), 'check-site-'));
  const put = (f, t) => { mkdirSync(join(root, f, '..'), { recursive: true }); writeFileSync(join(root, f), t); };
  put('games.js', "const GAMES = [{ title: 'A', embedUrl: 'a/', thumbnail: 'a/cover.jpg' }, { title: 'B', embedUrl: 'b/' }, { title: 'C', embedUrl: 'PLACEHOLDER/c' }, { title: 'D', embedUrl: 'https://example.com/d' }];");
  put('index.html', '<a href="a/">A</a><script src="games.js"></script><link href="data:,">'); put('a/cover.jpg', '');
  put('a/index.html', '<link rel="manifest" href="./m.webmanifest"><script src="./x.js"></script><link href="./s.css">');
  put('a/m.webmanifest', '{"id":"/a/","start_url":"./","icons":[{"src":"cover.jpg"}]}'); put('a/x.js', "register('./sw.js')"); put('a/sw.js', "['x.js']"); put('a/s.css', 'a{background:url(cover.jpg)}');
  put('a/README.md', '[doc](docs/) `[x](nope.md)` [out](https://example.com/)'); put('a/docs/x.md', '');
  const net = (page) => async (url) => (url === `${HOST}b/` ? { ok: true, text: async () => page } : { ok: false });
  const expect = async (what, wanted, page = '<p>B</p>') => {
    const { bad } = await checkSite(root, net(page));
    if (wanted === null ? bad.length : !(bad.length === 1 && bad[0].includes(wanted))) throw new Error(`self-test, ${what}: ${JSON.stringify(bad)}`);
  };
  await expect('a sound site', null);
  await expect('a dead link in a game that lives elsewhere', 'b/index.html: "gone.js" leads nowhere', '<script src="gone.js"></script>');
  put('a/s.css', 'a{background:url(/a/cover.jpg)}'); await expect('a root-relative address', 'starts at the root');
  put('a/s.css', 'a{background:url(no.png)}'); await expect('a missing picture', '"no.png" leads nowhere'); put('a/s.css', '');
  put('a/README.md', '[doc](nope.md)'); await expect('a dead link in a document', '"nope.md" leads nowhere'); put('a/README.md', '');
  rmSync(join(root, 'a/sw.js')); await expect('a missing worker', '"./sw.js" leads nowhere');
  rmSync(root, { recursive: true, force: true });
  console.log('check:site self-test: PASS, it can fail');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv.includes('--self-test')) await selfTest();
  const i = process.argv.indexOf('--root'), root = i > 0 ? process.argv[i + 1] : '.';
  const { bad, counts, elsewhere, files } = await checkSite(root);
  for (const [k, n] of Object.entries(counts)) console.log(`${k.padEnd(12)} ${n} pages, scripts, styles and documents read${elsewhere.includes(k) ? ', from the live site' : ''}`);
  for (const b of bad) console.log(`BROKEN  ${b}`);
  console.log(bad.length ? `check:site: FAIL, ${bad.length} broken` : `check:site: PASS, ${files} files found`);
  process.exitCode = bad.length ? 1 : 0;
}
