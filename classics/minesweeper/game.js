'use strict';
const S = 10, MINES = 14, kit = Kit({ id: 'minesweeper', title: 'Minesweeper', how: 'A number says how many mines touch it. Open every safe square. Right-click, press and hold, or use Flag to mark a mine.', score: 'Time', best: 'Best time', lower: true, say: n => `${n}s`, extra: '<button class="tool" id="flag" aria-pressed="false">Flag</button>' });
const TINT = ['', '#2bd9f5', '#3de0a1', '#ff5c74', '#a99cff', '#ffc53d', '#ff4fa8', '#eef1ff', '#aab3d4'];
const FLAG = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 6h6v54h-6zM23 9l32 13-32 14z"/></svg>', MINE = '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="17"/><path d="M29 4h6v56h-6zM4 29h56v6H4z"/></svg>';
const field = document.createElement('div'); field.className = 'field'; field.setAttribute('role', 'group'); field.setAttribute('aria-label', 'Mine field'); kit.area.prepend(field);
const flag = document.querySelector('#flag'); let cells, opened, started, clock = 0, seconds, done = true, held = 0;
const around = i => { const out = [], x = i % S, y = i / S | 0; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if ((a || b) && x + a >= 0 && x + a < S && y + b >= 0 && y + b < S) out.push((y + b) * S + x + a); return out; };
const name = i => { const c = cells[i]; c.el.setAttribute('aria-label', `Row ${(i / S | 0) + 1}, column ${i % S + 1}, ${c.open ? (c.mine ? 'mine' : c.n ? `${c.n} near` : 'empty') : c.flag ? 'flagged' : 'closed'}`); };
function begin() {
  clearInterval(clock); field.replaceChildren(); opened = seconds = 0; started = done = false; kit.score(0);
  cells = Array.from({ length: S * S }, (_, i) => { const el = document.createElement('button'); el.dataset.i = i; el.tabIndex = i ? -1 : 0; field.append(el); return { el }; }); cells.forEach((_, i) => name(i));
}
function lay(first) {
  const safe = new Set([first, ...around(first)]), all = cells.map((_, i) => i).filter(i => !safe.has(i));
  for (let k = 0; k < MINES; k++) cells[all.splice(Math.random() * all.length | 0, 1)[0]].mine = true;
  cells.forEach((c, i) => { c.n = around(i).filter(j => cells[j].mine).length; }); started = true;
  clock = setInterval(() => kit.score(++seconds), 1000);
}
function mark(i) { const c = cells[i]; if (done || c.open) return; c.flag = !c.flag; c.el.innerHTML = c.flag ? FLAG : ''; name(i); kit.beep(c.flag ? 500 : 350, .05); }
function open(i) {
  if (done || cells[i].flag) return; if (!started) lay(i);
  // Opening a number whose mines are all flagged opens the rest around it.
  let todo = [i]; if (cells[i].open) { const near = around(i); if (!cells[i].n || near.filter(j => cells[j].flag).length !== cells[i].n) return; todo = near.filter(j => !cells[j].flag && !cells[j].open); if (!todo.length) return; }
  while (todo.length) {
    const k = todo.pop(), c = cells[k]; if (c.open || c.flag) continue;
    c.open = true; c.el.classList.add('open');
    if (c.mine) { c.el.classList.add('boom'); done = true; clearInterval(clock); cells.forEach((m, j) => { if (m.mine) { m.open = true; m.el.innerHTML = MINE; m.el.classList.add('open'); name(j); } }); kit.beep(90, .5, 'sawtooth'); setTimeout(() => kit.end(null, begin, { head: 'Boom', text: 'That was a mine. The next field is different.' }), 900); return; }
    opened++; if (c.n) { c.el.textContent = c.n; c.el.style.color = TINT[c.n]; } else todo.push(...around(k)); name(k);
  }
  kit.beep(440, .05);
  if (opened === S * S - MINES) { done = true; clearInterval(clock); kit.score(seconds); setTimeout(() => kit.end(Math.max(1, seconds), begin, { head: 'Field cleared!', text: `It took you ${Math.max(1, seconds)} seconds.` }), 500); }
}
const index = e => { const b = e.target.closest('[data-i]'); return b ? +b.dataset.i : -1; };
let skip = false;
field.addEventListener('pointerdown', e => { const i = index(e); skip = false; if (i < 0 || e.pointerType === 'mouse') return; held = setTimeout(() => { skip = true; mark(i); navigator.vibrate?.(20); }, 380); });
for (const t of ['pointerup', 'pointercancel', 'pointerleave']) field.addEventListener(t, () => clearTimeout(held));
field.addEventListener('contextmenu', e => { e.preventDefault(); const i = index(e); if (i >= 0 && !skip) { skip = true; clearTimeout(held); mark(i); setTimeout(() => { skip = false; }, 50); } });
field.addEventListener('click', e => { const i = index(e); if (i < 0 || skip) { skip = false; return; } flag.getAttribute('aria-pressed') === 'true' && !cells[i].open ? mark(i) : open(i); });
field.addEventListener('keydown', e => { const i = index(e), d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -S, ArrowDown: S }[e.key]; if (i < 0) return; if (e.key === 'f') mark(i); if (!d) return; e.preventDefault(); const j = i + d; if (j >= 0 && j < S * S && !(Math.abs(d) === 1 && (j / S | 0) !== (i / S | 0))) { cells[i].el.tabIndex = -1; cells[j].el.tabIndex = 0; cells[j].el.focus(); } });
flag.onclick = () => flag.setAttribute('aria-pressed', flag.getAttribute('aria-pressed') !== 'true');
begin(); kit.start(begin);
