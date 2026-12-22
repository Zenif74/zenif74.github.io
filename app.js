'use strict';
// Draws one link per entry of GAMES (games.js). textContent only, so a title can hold any character.
function showGames(list) {
  const el = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls; if (text) e.textContent = text; return e; };
  document.getElementById('games').replaceChildren(...list.map(g => {
    const li = el('li', 'block'), a = el('a', 'game'), words = el('span', 'words'); a.href = g.path;
    if (g.cover) { const i = el('img', 'cover'); i.src = g.cover; i.alt = ''; i.width = 1280; i.height = 720; a.append(i); } else a.append(el('span', 'cover plain'));
    words.append(el('span', 'title', g.title), el('span', 'cat', g.category)); if (g.about) words.append(el('span', 'about', g.about));
    a.append(words); li.append(a); return li;
  }));
}
showGames(GAMES);
