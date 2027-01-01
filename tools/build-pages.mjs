import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

/**
 * Writes one small page for each game and category, the search page and sitemap.xml, so that every address answers with a
 * real page that has its own title, description and share picture. The workflow pages.yml runs it on each deploy, so its
 * output is never committed. Without it the site still works: 404.html then draws those pages.
 * It also lists the pictures in images/, so that images/slope.png becomes the icon of the game with the slug slope.
 * And it checks games.js, and stops with a list of what is wrong.
 * Usage: node tools/build-pages.mjs --root <folder with the finished site>
 */
const i = process.argv.indexOf('--root');
if (i < 0 || !process.argv[i + 1]) { console.error('Say where the site is: node tools/build-pages.mjs --root <folder>'); process.exit(1); }
const root = process.argv[i + 1];
const { SITE, CATEGORIES, GAMES } = new Function(`${readFileSync(join(root, 'games.js'), 'utf8')}; return { SITE, CATEGORIES, GAMES };`)();

const wrong = [], ids = new Set(), slugs = new Set();
for (const g of GAMES) {
  const at = g.title || g.id || JSON.stringify(g).slice(0, 60), say = m => wrong.push(`${at}: ${m}`);
  for (const k of ['id', 'title', 'slug', 'embedUrl', 'category', 'description', 'accentColor']) if (typeof g[k] !== 'string' || !g[k]) say(`${k} is missing`);
  if (typeof g.thumbnail !== 'string') say("thumbnail is missing (use '' to take the picture from images/)");
  if (typeof g.featured !== 'boolean') say('featured must be true or false');
  if (!Array.isArray(g.tags) || !g.tags.length) say('needs at least one tag');
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(g.slug || '')) say(`slug "${g.slug}" may only have small letters, numbers and dashes`);
  if (ids.has(g.id)) say(`id "${g.id}" is used twice`);
  if (slugs.has(g.slug)) say(`slug "${g.slug}" is used twice`);
  ids.add(g.id); slugs.add(g.slug);
  for (const c of [g.category, ...(g.alsoIn || [])]) if (!Object.hasOwn(CATEGORIES, c)) say(`category "${c}" is not in CATEGORIES`);
  if (/^\//.test(g.embedUrl || '') || /^\//.test(g.thumbnail || '')) say('addresses must not start with a slash');
  if (/^http:/.test(g.embedUrl || '')) say('embedUrl must be https, browsers block http inside this site');
}
if (wrong.length) { for (const w of wrong) console.error(`games.js  ${w}`); process.exit(1); }

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const icon = readFileSync(join(root, 'index.html'), 'utf8').match(/<link rel="icon"[^\n]*>/)?.[0] ?? '';
const ready = g => !g.embedUrl.startsWith('PLACEHOLDER');
const full = p => new URL(p, SITE.url).href;
const write = (path, text) => { const f = join(root, path); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, text); };

function page({ path, title, description, image = 'share.jpg', index = true, data, body }) {
  const up = '../'.repeat(path.split('/').length - 1);
  write(`${path}index.html`, `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">${index ? '' : '\n<meta name="robots" content="noindex">'}
<meta name="theme-color" content="#070a1a">
<link rel="canonical" href="${esc(full(path))}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(full(path))}">
<meta property="og:image" content="${esc(full(image))}">
<meta name="twitter:card" content="summary_large_image">
${icon}
<link rel="stylesheet" href="${up}styles.css">
<script src="${up}games.js" defer></script>
<script src="${up}images/list.js" defer></script>
<script src="${up}app.js" defer></script>${data ? `\n<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body>
<a class="skip" href="#main">Skip to the games</a>
<main id="main" tabindex="-1"><div class="wrap page-head">${body(up)}</div></main>
</body>
</html>
`);
}

const pictures = existsSync(join(root, 'images')) ? readdirSync(join(root, 'images')).filter(f => /\.(png|jpe?g|webp|gif|svg)$/i.test(f)).sort() : [];
const lost = pictures.filter(f => !slugs.has(f.replace(/\.\w+$/, '')) && !GAMES.some(g => g.thumbnail === `images/${f}`));
for (const f of lost) console.warn(`images/${f} matches no game. Its name should be a slug from games.js, such as slope.png`);
write('images/list.js', `// Written by tools/build-pages.mjs on each deploy.\nconst IMAGES = ${JSON.stringify(pictures.map(f => `images/${f}`))};\n`);
const picture = g => g.thumbnail || (f => f && `images/${f}`)(pictures.find(f => f.replace(/\.\w+$/, '') === g.slug)) || '';

const listed = GAMES.filter(g => SITE.showComingSoon || ready(g));
for (const g of listed) {
  const ok = ready(g), path = `games/${g.slug}/`, names = [g.category, ...(g.alsoIn || [])].map(c => CATEGORIES[c]);
  page({
    path, index: ok, image: picture(g) || undefined, description: g.description,
    title: ok ? `Play ${g.title} | ${SITE.name}` : `${g.title} | ${SITE.name}`,
    data: ok ? {
      '@context': 'https://schema.org', '@type': 'VideoGame', name: g.title, description: g.description, url: full(path), image: full(picture(g) || 'share.jpg'),
      genre: names, gamePlatform: 'Web browser', applicationCategory: 'Game', operatingSystem: 'Any', inLanguage: 'en',
      ...(g.author ? { author: { '@type': 'Person', name: g.author }, offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' } } : {}),
    } : undefined,
    body: up => `<h1>${esc(g.title)}</h1><p>${esc(g.description)}</p>${ok ? `<noscript><p><a href="${esc(/^https:/.test(g.embedUrl) ? g.embedUrl : up + g.embedUrl)}">Open ${esc(g.title)}</a></p></noscript>` : ''}`,
  });
}
for (const [c, name] of Object.entries(CATEGORIES)) {
  const some = listed.filter(g => (g.category === c || g.alsoIn?.includes(c)) && ready(g));
  page({ path: `category/${c}/`, index: some.length > 0, title: `${name} games | ${SITE.name}`, description: `${name} games to play free in your browser, with nothing to install.`,
    body: up => `<h1>${esc(name)} games</h1><ul>${some.map(g => `<li><a href="${up}games/${g.slug}/">${esc(g.title)}</a></li>`).join('')}</ul>` });
}
page({ path: 'search/', index: false, title: `Search | ${SITE.name}`, description: 'Search every game by name, category or tag.', body: () => '<h1>Search</h1>' });

const pages = ['', ...listed.filter(ready).map(g => `games/${g.slug}/`), ...Object.keys(CATEGORIES).filter(c => listed.some(g => ready(g) && (g.category === c || g.alsoIn?.includes(c)))).map(c => `category/${c}/`)];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(p => `  <url><loc>${esc(full(p))}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`build-pages: ${listed.length} games (${listed.filter(ready).length} ready to play), ${Object.keys(CATEGORIES).length} categories, ${pictures.length} pictures in images/, search and sitemap.xml`);
