'use strict';
const kit = Kit({ id: 'four-in-a-row', title: 'Four in a Row', how: 'Drop discs and line up four before the other side does. Share the screen with a friend, or take on the computer.', score: 'Wins in a row', best: 'Best streak' });
const turn = document.createElement('p'); turn.className = 'turn'; turn.setAttribute('role', 'status'); const board = document.createElement('div'); board.className = 'board'; const box = document.createElement('div'); box.style.cssText = 'display:grid;justify-items:center'; box.append(turn, board); kit.area.prepend(box);
for (let c = 0; c < 7; c++) { board.insertAdjacentHTML('beforeend', `<button class="col" data-c="${c}" aria-label="Column ${c + 1}">${[0, 1, 2, 3, 4, 5].map(r => `<i style="--r:${r}"></i>`).join('')}</button>`); }
const LINES = []; for (let c = 0; c < 7; c++) for (let r = 0; r < 6; r++) for (const [x, y] of [[1, 0], [0, 1], [1, 1], [1, -1]]) { const l = [0, 1, 2, 3].map(k => [c + x * k, r + y * k]); if (l.every(([a, b]) => a < 7 && b >= 0 && b < 6)) LINES.push(l.map(([a, b]) => a * 6 + b)); }
let b, who, busy, mode = '3', streak = 0, first = 1, game = 0; const ORDER = [3, 2, 4, 1, 5, 0, 6];
const low = c => { for (let r = 5; r >= 0; r--) if (!b[c * 6 + r]) return c * 6 + r; return -1; };
const won = p => LINES.find(l => l.every(i => b[i] === p));
const value = p => { let s = 0; for (const l of LINES) { let m = 0, o = 0; for (const i of l) { if (b[i] === p) m++; else if (b[i]) o++; } if (!o) s += [0, 1, 6, 30, 0][m]; else if (!m) s -= [0, 1, 6, 30, 0][o]; } return s; };
function look(p, depth, lo, hi) {
  if (won(3 - p)) return -1e5 - depth; if (!depth) return value(p); let best = -1e9, any = false;
  for (const c of ORDER) { const i = low(c); if (i < 0) continue; any = true; b[i] = p; const s = -look(3 - p, depth - 1, -hi, -lo); b[i] = 0; if (s > best) best = s; if (s > lo) lo = s; if (lo >= hi) break; }
  return any ? best : 0;
}
function think() { const depth = { 1: 1, 3: 3, 5: 5 }[mode]; let best = -1e9, pick = []; for (const c of ORDER) { const i = low(c); if (i < 0) continue; b[i] = 2; const s = -look(1, depth, -1e9, 1e9); b[i] = 0; if (s > best) { best = s; pick = [c]; } else if (s === best) pick.push(c); } return mode === '1' && Math.random() < .25 ? ORDER.filter(c => low(c) >= 0)[0] : pick[Math.random() * pick.length | 0]; }
const label = p => mode === 'friend' ? `${p === 1 ? 'Amber' : 'Magenta'}'s turn` : p === 1 ? 'Your turn, amber' : 'The computer is thinking';
function begin() { const pick = document.querySelector('#choices [aria-pressed="true"]'); if (pick) { if (mode !== pick.dataset.m) streak = 0; mode = pick.dataset.m; } game++; b = Array(42).fill(0); board.querySelectorAll('i').forEach(i => { i.className = ''; }); who = first; first = 3 - first; busy = false; kit.score(streak); next(); }
function next() { turn.textContent = label(who); if (mode !== 'friend' && who === 2) { busy = true; const g = game; setTimeout(() => { if (g === game) { busy = false; drop(think()); } }, 450); } }
function drop(c) {
  const i = low(c); if (i < 0 || busy || !b) return; b[i] = who; const el = board.children[c].children[i % 6]; el.className = who === 1 ? 'a' : 'b'; board.children[c].setAttribute('aria-label', `Column ${c + 1}, ${b.slice(c * 6, c * 6 + 6).filter(Boolean).length} of 6 discs`); kit.beep(who === 1 ? 300 : 240, .09);
  const line = won(who), full = b.every(Boolean); if (!line && !full) { who = 3 - who; return next(); }
  busy = true; line?.forEach(k => board.children[k / 6 | 0].children[k % 6].classList.add('win'));
  const me = line && who === 1, solo = mode !== 'friend'; let fresh = false; if (solo && line) { streak = me ? streak + 1 : 0; kit.score(streak); if (me) fresh = kit.keep(streak); }
  const head = !line ? 'It\'s a draw' : solo ? (me ? 'You win!' : 'The computer wins') : `${who === 1 ? 'Amber' : 'Magenta'} wins!`; turn.textContent = head; if (line) kit.tune(me || !solo ? [523, 659, 784] : [300, 240, 180]);
  setTimeout(() => menu(head, fresh ? `New best streak: ${streak}.` : 'Go again?', 'Play again'), 1300);
}
const CHOICES = [['1', 'Easy'], ['3', 'Medium'], ['5', 'Hard'], ['friend', 'With a friend']];
const buttons = () => CHOICES.map(([m, n]) => `<button class="tool" data-m="${m}" aria-pressed="${m === mode}">${n}</button>`).join('');
const menu = (h, t, go) => kit.show(h, t, go, begin, buttons());
document.addEventListener('click', e => { const m = e.target.closest('#choices [data-m]'); if (m) document.querySelectorAll('#choices [data-m]').forEach(x => x.setAttribute('aria-pressed', x === m)); });
board.addEventListener('click', e => { const c = e.target.closest('.col'); if (c && !kit.open) drop(+c.dataset.c); });
addEventListener('keydown', e => { if (!kit.open && e.key >= '1' && e.key <= '7') drop(e.key - 1); });
kit.start(begin, buttons());
