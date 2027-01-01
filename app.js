'use strict';
/* Draws every page from games.js. There is no build step for this file.
   The address decides the page: / , /games/{slug}/ , /category/{category}/ and /search/?q= . Each of those loads this same
   script, either from a page that tools/build-pages.mjs wrote or from 404.html. All addresses are worked out from where
   this file is, so the site also works in a subfolder. */
(() => {
const ROOT = new URL('.', document.currentScript.src);
const $ = (sel, from = document) => from.querySelector(sel);
const $$ = (sel, from = document) => [...from.querySelectorAll(sel)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const link = path => esc(new URL(path, ROOT).href);
const main = $('main');

const ICON = {
  play: '<path d="M7 4.5v15l12-7.5z"/>', heart: '<path d="M12 20.5C5 15.5 2.5 12 2.5 8.5c0-5 6.5-6.5 9.5-2 3-4.5 9.5-3 9.5 2 0 3.5-2.5 7-9.5 12z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>', dice: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8.5 8.5h.01M15.5 15.5h.01M15.5 8.5h.01M8.5 15.5h.01M12 12h.01"/>',
  full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', out: '<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>', close: '<path d="m6 6 12 12M18 6 6 18"/>',
  two: '<circle cx="8.5" cy="8" r="3.5"/><circle cx="17" cy="9" r="2.5"/><path d="M2.5 20c0-8 12-8 12 0M16.5 14.5c3-.5 5 1.5 5 4.5"/>', share: '<path d="M12 15V3M8 7l4-4 4 4M5 12v8h14v-8"/>',
  left: '<path d="m15 5-7 7 7 7"/>', right: '<path d="m9 5 7 7-7 7"/>',
};
const icon = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;

if (typeof GAMES === 'undefined' || typeof SITE === 'undefined') {
  main.innerHTML = `<div class="wrap page-head"><div class="note"><h1>The game list didn't load</h1><p>Check your connection, then load the page again.</p><button class="btn" id="again">Reload</button></div></div>`;
  $('#again').onclick = () => location.reload();
  return;
}

/* ---- Data ---- */
const ready = g => !!g.embedUrl && !g.embedUrl.startsWith('PLACEHOLDER');
const games = GAMES.filter(g => SITE.showComingSoon || ready(g));
const byId = new Map(games.map(g => [g.id, g]));
const inCategory = (g, c) => g.category === c || (g.alsoIn || []).includes(c);
const plural = n => `${n} ${n === 1 ? 'game' : 'games'}`;
const ORDER = {
  popular: (a, b) => b.featured - a.featured || ready(b) - ready(a) || (a.rank ?? 1e6) - (b.rank ?? 1e6),
  az: (a, b) => a.title.localeCompare(b.title, 'en', { numeric: true }),
  newest: (a, b) => (b.added || '').localeCompare(a.added || '') || ORDER.popular(a, b),
};
const featured = games.filter(g => g.featured);

/* ---- Saved in this browser: favorites and recently played ---- */
const store = {
  get(key) { try { const v = JSON.parse(localStorage.getItem('zenif74:' + key)); return Array.isArray(v) ? v : []; } catch { return []; } },
  set(key, list) { try { localStorage.setItem('zenif74:' + key, JSON.stringify(list)); } catch { /* Private window or full storage: it just isn't remembered. */ } },
};
let favorites = new Set(store.get('favorites'));
const best = (() => { try { return JSON.parse(localStorage.getItem('zenif74:best')) || {}; } catch { return {}; } })();
const recent = () => store.get('recent').map(id => byId.get(id)).filter(Boolean);
const played = g => store.set('recent', [g.id, ...store.get('recent').filter(id => id !== g.id)].slice(0, 12));
const favName = (g, on) => `${on ? 'Remove' : 'Add'} ${g.title} ${on ? 'from' : 'to'} favorites`;
function toggleFavorite(id) {
  const g = byId.get(id), on = !favorites.has(id);
  on ? favorites.add(id) : favorites.delete(id);
  store.set('favorites', [...favorites]);
  for (const b of $$(`[data-fav="${CSS.escape(id)}"]`)) {
    b.setAttribute('aria-pressed', on);
    if (b.classList.contains('fav')) b.setAttribute('aria-label', favName(g, on));
  }
  $('#status').textContent = `${g.title} ${on ? 'added to' : 'removed from'} favorites`;
}

/* ---- Pieces ---- */
// A picture comes from the game's thumbnail, or from images/{slug}.png and the like. Without one the tile stays blank.
const inFolder = new Map((typeof IMAGES === 'undefined' ? [] : IMAGES).map(f => [f.replace(/^images\/|\.\w+$/g, ''), f]));
const picture = g => g.thumbnail || inFolder.get(g.slug) || '';
const blank = '<div class="blank"></div>';
function card(g) {
  const on = favorites.has(g.id), ok = ready(g);
  const pic = picture(g), art = pic ? `<img data-src="${link(pic)}" alt="" decoding="async">` : blank;
  return `<article class="card${ok ? '' : ' soon'}" style="--accent:${esc(g.accentColor)}" data-id="${esc(g.id)}">
    <div class="thumb${pic ? ' wait' : ''}"${g.focus ? ` style="--focus:${esc(g.focus)}"` : ''}>${art}${best[g.id] ? `<span class="best">Best ${esc(best[g.id].text)}</span>` : ok ? '' : '<span class="best">Soon</span>'}<div class="over" aria-hidden="true"><span>${ok ? icon('play') + 'Play' : 'Coming soon'}</span></div></div>
    <h3><a href="${link(`games/${g.slug}/`)}">${esc(g.title)}${ok ? '' : '<span class="sr">, coming soon</span>'}</a></h3>
    <p class="cat">${esc(CATEGORIES[g.category] || g.category)}</p>
    <button class="fav" data-fav="${esc(g.id)}" aria-pressed="${on}" aria-label="${esc(favName(g, on))}"><span>${icon('heart')}</span></button>
  </article>`;
}
// Pictures start to load a little before they scroll into view. One that fails is replaced by a blank tile.
const watcher = 'IntersectionObserver' in window ? new IntersectionObserver(list => {
  for (const e of list) if (e.isIntersecting) { watcher.unobserve(e.target); loadPicture(e.target); }
}, { rootMargin: '300px' }) : null;
function loadPicture(img) {
  const box = img.closest('.thumb');
  img.onload = () => { img.classList.add('on'); box.classList.remove('wait'); };
  img.onerror = () => { box.classList.remove('wait'); img.outerHTML = blank; };
  img.src = img.dataset.src; img.removeAttribute('data-src');
}
const wakePictures = from => $$('img[data-src]', from).forEach(i => watcher ? watcher.observe(i) : loadPicture(i));

function rail(title, list, id) {
  return `<section class="section wrap" aria-labelledby="${id}"><div class="rail-head"><h2 id="${id}">${esc(title)}</h2>
    <div class="arrows"><button class="btn" data-slide="-1" aria-label="Scroll ${esc(title)} back">${icon('left')}</button><button class="btn" data-slide="1" aria-label="Scroll ${esc(title)} forward">${icon('right')}</button></div></div>
    <div class="rail">${list.map(card).join('')}</div></section>`;
}
function wakeRails() {
  for (const r of $$('.rail')) {
    const buttons = $$('[data-slide]', r.parentElement);
    const update = () => {
      const end = r.scrollWidth - r.clientWidth - 2;
      buttons[0].disabled = r.scrollLeft <= 2; buttons[1].disabled = r.scrollLeft >= end;
      buttons[0].parentElement.hidden = end <= 0;
    };
    buttons.forEach(b => b.onclick = () => r.scrollBy({ left: b.dataset.slide * r.clientWidth * .8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
    r.addEventListener('scroll', update, { passive: true });
    new ResizeObserver(update).observe(r);
  }
}
const nothing = (title, text, buttons) => `<div class="note"><h2>${esc(title)}</h2><p>${esc(text)}</p><div class="row">${buttons}</div></div>`;

/* ---- Library: chips, search, tags, sort and the grid. Used on the homepage, category pages and the search page. ---- */
function library(host, { heading, category = '', own = false }) {
  const ask = new URLSearchParams(location.search);
  const state = { q: ask.get('q') || '', category: category || (ask.get('category') in CATEGORIES ? ask.get('category') : ''), tag: ask.get('tag') || '', sort: ask.get('sort') in ORDER ? ask.get('sort') : 'popular', only: ask.get('show') || '' };
  let shown = SITE.pageSize;
  const tagCount = new Map(); for (const g of games) for (const t of g.tags) tagCount.set(t, (tagCount.get(t) || 0) + 1);
  const tags = [...tagCount].filter(([t, n]) => n > 1 || t === state.tag).map(([t]) => t).sort();
  const chip = (c, name) => `<a class="chip" data-category="${c}" href="${link(c ? `category/${c}/` : '')}${c ? '' : '#library'}">${esc(name)}</a>`;
  host.innerHTML = `${heading ? '<h2 id="library-title"></h2>' : '<h2 class="sr">Games</h2>'}
    <div class="tools">
      <form class="find" role="search" action="${link('search/')}"><label class="sr" for="q">Search games</label>${icon('search')}<input id="q" name="q" type="search" placeholder="Search games" autocomplete="off" enterkeyhint="search"></form>
      <label class="pick">Tag <select id="tag"><option value="">Any</option>${tags.map(t => `<option>${esc(t)}</option>`).join('')}</select></label>
      <label class="pick">Sort <select id="sort"><option value="popular">Popular</option><option value="az">A–Z</option><option value="newest">Newest</option></select></label>
    </div>
    <nav class="chips" aria-label="Categories">${chip('', 'All')}${Object.entries(CATEGORIES).map(([c, n]) => chip(c, n)).join('')}<button class="chip" data-only="ready">${icon('play')}Ready to play</button><button class="chip" data-only="friend">${icon('two')}With a friend</button><button class="chip" data-only="favorites">${icon('heart')}Favorites</button></nav>
    <p class="count" role="status"></p><div class="grid"></div><div class="more"><button class="btn">Show more games</button></div>`;
  const grid = $('.grid', host), count = $('.count', host), more = $('.more', host), q = $('#q', host), tag = $('#tag', host), sort = $('#sort', host);
  if (!SITE.showComingSoon || games.every(ready)) $('[data-only="ready"]', host).hidden = true;
  q.value = state.q; tag.value = state.tag; sort.value = state.sort;

  const find = () => {
    const words = state.q.toLowerCase().split(/\s+/).filter(Boolean), squash = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
    const score = g => {
      const name = g.title.toLowerCase(), rest = [...g.tags, ...[g.category, ...(g.alsoIn || [])].map(c => CATEGORIES[c] || c), g.description].join(' ').toLowerCase();
      if (!words.every(w => name.includes(w) || rest.includes(w) || (squash(w) && squash(name).includes(squash(w))))) return 0;
      return name.startsWith(words[0]) ? 3 : words.some(w => name.includes(w)) ? 2 : 1;
    };
    let list = games.filter(g => (!state.category || inCategory(g, state.category)) && (!state.tag || g.tags.includes(state.tag))
      && (state.only !== 'favorites' || favorites.has(g.id)) && (state.only !== 'ready' || ready(g)) && (state.only !== 'friend' || g.tags.some(t => ['two-player', 'multiplayer', 'co-op'].includes(t))));
    list.sort(ORDER[state.sort]);
    if (words.length) { const s = new Map(list.map(g => [g, score(g)])); list = list.filter(g => s.get(g)); if (state.sort === 'popular') list.sort((a, b) => s.get(b) - s.get(a)); }
    return list;
  };
  const draw = (keep = 0) => {
    const list = find(), part = list.slice(keep, shown);
    if (heading) $('#library-title', host).textContent = state.only === 'favorites' ? 'Your favorites' : state.category ? `${CATEGORIES[state.category]} games` : heading;
    count.textContent = list.length ? plural(list.length) + (state.q ? ` for “${state.q}”` : '') : '';
    if (keep) grid.insertAdjacentHTML('beforeend', part.map(card).join('')); else grid.innerHTML = part.map(card).join('');
    grid.hidden = !list.length; more.hidden = list.length <= shown;
    $('.note', host)?.remove();
    if (!list.length) grid.insertAdjacentHTML('afterend', state.only === 'favorites' && !favorites.size
      ? nothing('No favorites yet', 'Press the heart on any game to keep it here. Favorites are saved in this browser.', '<button class="btn" data-clear>Show all games</button>')
      : nothing('No games match', 'Try a shorter word, or clear the filters to see everything.', '<button class="btn" data-clear>Clear filters</button>'));
    $$('[data-category]', host).forEach(c => c.setAttribute('aria-current', c.dataset.category === state.category));
    $$('[data-only]', host).forEach(c => c.setAttribute('aria-pressed', c.dataset.only === state.only));
    wakePictures(grid);
  };
  const change = () => {
    shown = SITE.pageSize; draw();
    const p = new URLSearchParams(); if (state.q) p.set('q', state.q); if (state.category && state.category !== category) p.set('category', state.category);
    if (state.tag) p.set('tag', state.tag); if (state.sort !== 'popular') p.set('sort', state.sort); if (state.only) p.set('show', state.only);
    const s = p.toString(); try { history.replaceState(null, '', location.pathname + (s ? '?' + s : '')); } catch { /* Safari limits how often this may run. */ }
  };
  q.oninput = () => { state.q = q.value.trim(); change(); };
  $('form', host).onsubmit = e => { e.preventDefault(); q.blur(); };
  tag.onchange = () => { state.tag = tag.value; change(); };
  sort.onchange = () => { state.sort = sort.value; change(); };
  more.firstElementChild.onclick = () => { const from = shown; shown += SITE.pageSize; draw(from); $$('.card h3 a', grid)[from]?.focus({ preventScroll: true }); };
  host.addEventListener('click', e => {
    const c = e.target.closest('[data-category]'), o = e.target.closest('[data-only]');
    if (e.target.closest('[data-clear]')) { Object.assign(state, { q: '', category, tag: '', only: '' }); q.value = tag.value = ''; change(); q.focus(); }
    else if (o) { state.only = state.only === o.dataset.only ? '' : o.dataset.only; change(); }
    // On the homepage and the search page a chip filters in place. Elsewhere, and with Ctrl or Cmd, it is a plain link.
    else if (c && !own && !e.metaKey && !e.ctrlKey && !e.shiftKey) { e.preventDefault(); state.category = c.dataset.category; change(); }
  });
  draw();
  const cur = $('[aria-current="true"]', host), row = $('.chips', host); row.scrollLeft = Math.max(0, cur.offsetLeft - row.offsetLeft - 60);
}

/* ---- Pages ---- */
function home() {
  const names = featured.map(g => g.title), last = names.pop();
  const glow = featured.map(g => g.accentColor); if (glow.length === 1) glow.push(glow[0]);
  const back = recent(), trending = games.filter(g => !g.featured).sort(ORDER.popular).slice(0, SITE.trendingCount);
  main.innerHTML = `<section class="hero wrap"><div class="hero-words"><h1>Pick a game</h1>${last ? `<p>${esc(names.length ? names.join(', ') + ' and ' + last : last)} ${names.length ? 'are' : 'is'} made right here. Free in your browser, with nothing to install.</p>` : ''}</div>
    ${featured.length ? `<div class="select"${glow.length ? ` style="--glow:${esc(glow.join(','))}"` : ''}><div class="slab">${featured.map((g, i) => `<article class="panel" style="--accent:${esc(g.accentColor)};--focus:${esc(g.focus || '50% 50%')}">
      <div class="art">${picture(g) ? `<img src="${link(picture(g))}" alt="" width="1280" height="720"${i ? '' : ' fetchpriority="high"'}>` : blank}</div>
      <div class="panel-words"><h2>${esc(g.title)}</h2><p>${esc(g.tagline || g.description)}</p><a class="btn play" href="${link(`games/${g.slug}/`)}">${icon('play')}Play<span class="sr"> ${esc(g.title)}</span></a></div></article>`).join('')}</div></div>` : ''}</section>
    ${back.length ? rail('Jump back in', back, 'recent') : ''}
    ${trending.length ? rail('Trending now', trending, 'trending') : ''}
    <section class="section wrap" id="library" aria-labelledby="library-title"></section>`;
  library($('#library'), { heading: 'All games' });
}

function categoryPage(c) {
  main.innerHTML = `<div class="wrap"><div class="page-head"><h1>${esc(CATEGORIES[c])} games</h1><p>Free in your browser, with nothing to install.</p></div><section id="library" aria-label="Games"></section></div>`;
  library($('#library'), { category: c, own: true });
  return `${CATEGORIES[c]} games`;
}

function searchPage() {
  main.innerHTML = `<div class="wrap"><div class="page-head"><h1>Search</h1></div><section id="library" aria-label="Results"></section></div>`;
  library($('#library'), {});
  if (!new URLSearchParams(location.search).get('q')) $('#q').focus();
  return 'Search';
}

function playPage(g) {
  const ok = ready(g), on = favorites.has(g.id);
  const before = recent().filter(x => x !== g);
  const near = games.filter(x => x !== g).map(x => [x, (x.category === g.category ? 3 : 0) + (inCategory(x, g.category) ? 1 : 0) + x.tags.filter(t => g.tags.includes(t)).length * 2 + (ready(x) ? 4 : 0)])
    .sort((a, b) => b[1] - a[1] || ORDER.popular(a[0], b[0])).slice(0, 12).map(x => x[0]);
  main.innerHTML = `<div style="--accent:${esc(g.accentColor)}">
    ${ok ? `<div class="stage" id="stage"><div class="curtain"><h2>Loading ${esc(g.title)}</h2><div class="bar-load"></div><p hidden>This is taking a while. You can wait, or open the game in its own tab.</p></div><button class="btn exit" hidden>${icon('close')}Exit full screen</button></div>`
      : `<div class="stage empty"><div class="curtain"><h2>${esc(g.title)} is coming soon</h2><p>It isn't playable here yet. Save it with the heart, and try one of these now.</p><div class="row">${games.filter(ready).sort(ORDER.popular).slice(0, 3).map(x => `<a class="btn" href="${link(`games/${x.slug}/`)}">${icon('play')}${esc(x.title)}</a>`).join('')}</div></div></div>`}
    <div class="wrap"><div class="under"><div><h1>${esc(g.title)}</h1><a class="cat" href="${link(`category/${g.category}/`)}">${esc(CATEGORIES[g.category] || g.category)}</a></div>
      <div class="row"><button class="btn" data-fav="${esc(g.id)}" aria-pressed="${on}">${icon('heart')}Favorite</button>${ok ? `<button class="btn" id="full">${icon('full')}Full screen</button><a class="btn" href="${link(g.embedUrl)}" target="_blank" rel="noopener">${icon('out')}New tab</a>` : ''}<button class="btn" id="share">${icon('share')}Share</button></div></div>
      <div class="about"><section><h2>About</h2><p>${esc(g.description)}</p><div class="row">${g.tags.map(t => `<a class="chip" href="${link('search/?tag=' + encodeURIComponent(t))}">${esc(t)}</a>`).join('')}</div></section>
      ${g.controls?.length ? `<section><h2>Controls</h2><dl class="keys">${g.controls.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></section>` : ''}</div></div></div>
    <section class="section wrap" aria-labelledby="near"><div class="rail-head"><h2 id="near">More like this</h2></div><div class="grid">${near.map(card).join('')}</div></section>
    ${before.length ? rail('Recently played', before, 'recent') : ''}`;
  $('#share').onclick = async () => {
    const url = new URL(`games/${g.slug}/`, ROOT).href, say = t => { $('#share').lastChild.textContent = t; setTimeout(() => { $('#share').lastChild.textContent = 'Share'; }, 2000); };
    try { if (navigator.share) await navigator.share({ title: g.title, text: `Play ${g.title} with me`, url }); else { await navigator.clipboard.writeText(url); say('Copied'); } } catch (e) { if (e.name !== 'AbortError') say('Copy failed'); }
  };
  if (ok) startGame(g);
  return ok ? `Play ${g.title}` : g.title;
}

function startGame(g) {
  const stage = $('#stage'), curtain = $('.curtain', stage), exit = $('.exit', stage), full = $('#full');
  const frame = document.createElement('iframe');
  frame.title = g.title;
  frame.allow = 'fullscreen; autoplay; gamepad; accelerometer; gyroscope; clipboard-write; screen-wake-lock';
  // The games keep their saves with allow-same-origin. Without top navigation, a game can't send the visitor to another page.
  frame.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-pointer-lock allow-orientation-lock allow-downloads');
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  const slow = setTimeout(() => { $('p', curtain).hidden = false; }, 12000);
  frame.onload = () => { clearTimeout(slow); curtain.classList.add('gone'); if (document.activeElement === document.body) frame.focus({ preventScroll: true }); };
  frame.src = new URL(g.embedUrl, ROOT).href;
  stage.prepend(frame);
  played(g);

  // Full screen for the whole stage. An iPhone can't do that for a page, so there the game fills the window instead.
  const fill = on => { stage.classList.toggle('filled', on); document.body.classList.toggle('locked', on); exit.hidden = !on; on ? exit.focus() : full.focus(); };
  const go = stage.requestFullscreen || stage.webkitRequestFullscreen;
  full.onclick = () => { if (go) Promise.resolve(go.call(stage)).then(() => frame.focus(), () => fill(true)); else fill(true); };
  exit.onclick = () => fill(false);
  addEventListener('keydown', e => { if (e.key === 'Escape' && stage.classList.contains('filled')) fill(false); });
}

function notFound() {
  main.innerHTML = `<div class="wrap page-head"><div class="note"><h1>There's no page here</h1><p>The address may have a typo, or the game may have moved.</p><div class="row"><a class="btn" href="${link('')}">Go to the homepage</a><a class="btn" href="${link('search/')}">Search games</a></div></div></div>
    ${featured.length ? `<section class="section wrap" aria-labelledby="try"><div class="rail-head"><h2 id="try">Play one of these</h2></div><div class="grid">${featured.map(card).join('')}</div></section>` : ''}`;
  return 'Page not found';
}

/* ---- Frame around every page ---- */
let path = decodeURIComponent(location.pathname);
path = path.startsWith(ROOT.pathname) ? path.slice(ROOT.pathname.length) : path.slice(1);
const [area = '', name = ''] = path.replace(/(^|\/)index\.html$/, '').split('/').filter(Boolean);
const deep = path.split('/').filter(p => p && p !== 'index.html').length;
const hasOwnSearch = !area || area === 'category' || area === 'search';

const top = document.createElement('header'); top.className = 'top' + (hasOwnSearch ? '' : ' has-find');
top.innerHTML = `<div class="wrap"><a class="logo" href="${link('')}" aria-label="${esc(SITE.name)}, homepage"><svg viewBox="0 0 34 24" aria-hidden="true"><path fill="#2bd9f5" d="M8 0h7L8 24H1z"/><path fill="#ff4fa8" d="M17 0h7l-7 24h-7z"/><path fill="#ffc53d" d="M26 0h7l-7 24h-7z"/></svg><span>zenif74</span></a>
  ${hasOwnSearch ? '' : `<form class="find" role="search" action="${link('search/')}"><label class="sr" for="top-q">Search games</label>${icon('search')}<input id="top-q" name="q" type="search" placeholder="Search games" autocomplete="off" enterkeyhint="search"></form>`}
  <a class="btn" href="${link('search/?show=favorites')}">${icon('heart')}<span class="label">Favorites</span><span class="sr"> list</span></a>
  <button class="btn" id="any">${icon('dice')}<span class="label">Surprise me</span></button></div>`;
main.before(top);
$('#any').setAttribute('aria-label', 'Surprise me, play a random game');
$('#any').onclick = () => { const list = games.filter(g => ready(g) && g.slug !== name); if (list.length) location.href = new URL(`games/${list[Math.random() * list.length | 0].slug}/`, ROOT); };

const foot = document.createElement('footer'); foot.className = 'foot';
foot.innerHTML = `<div class="wrap"><nav aria-label="All categories"><ul>${Object.entries(CATEGORIES).map(([c, n]) => `<li><a href="${link(`category/${c}/`)}">${esc(n)}</a></li>`).join('')}</ul></nav><p>Favorites and recently played games are saved in this browser only. Game names belong to their owners.</p></div>`;
main.after(foot);
foot.insertAdjacentHTML('afterend', '<p class="sr" id="status" role="status"></p>');

const game = area === 'games' && deep === 2 && games.find(g => g.slug === name);
const title = !area ? home()
  : game ? playPage(game)
  : area === 'category' && deep === 2 && Object.hasOwn(CATEGORIES, name) ? categoryPage(name)
  : area === 'search' && deep === 1 ? searchPage() : notFound();
if (title) document.title = `${title} | ${SITE.name}`;
// 404.html also stands in for pages that were not written ahead of time, so it says "don't index" only for a real miss.
if (title !== 'Page not found' && !(game && !ready(game)) && area !== 'search') $('meta[name="robots"]')?.remove();

document.addEventListener('click', e => { const b = e.target.closest('[data-fav]'); if (b) toggleFavorite(b.dataset.fav); });
wakePictures(main); wakeRails();
// Another tab, or the Back button, may have changed the saved lists.
const sync = () => { favorites = new Set(store.get('favorites')); $$('[data-fav]').forEach(b => b.setAttribute('aria-pressed', favorites.has(b.dataset.fav))); };
addEventListener('storage', sync);
addEventListener('pageshow', e => { if (e.persisted) sync(); });
if (location.hash === '#library') $('#library')?.scrollIntoView();
})();
