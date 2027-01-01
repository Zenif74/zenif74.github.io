'use strict';
const kit = Kit({ id: '2048', title: '2048', how: 'Slide the tiles. Two of the same number join into one. Arrow keys, WASD or swipe.' });
kit.hold = true; // one move for each swipe
const COLOR = { 2: '#cfd8ff', 4: '#a9b8ff', 8: '#8ce8f8', 16: '#2bd9f5', 32: '#3de0a1', 64: '#b6e34b', 128: '#ffc53d', 256: '#ff9d4d', 512: '#ff7a59', 1024: '#ff4fa8', 2048: '#e56bff' };
const board = document.createElement('div'); board.className = 'board'; kit.area.prepend(board);
const at = (x, y) => `--x:${x};--y:${y}`;
for (let i = 0; i < 16; i++) board.insertAdjacentHTML('beforeend', `<div class="cell" style="${at(i % 4, i >> 2)}"></div>`);
const status = document.createElement('p'); status.setAttribute('role', 'status'); status.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)'; kit.area.append(status);
let cells, score, won;
const style = t => { t.el.textContent = t.n; t.el.className = `tile${t.n > 999 ? ' long' : ''}`; t.el.style.cssText = `${at(t.x, t.y)};--c:${COLOR[t.n] || '#ffffff'}`; };
function add() { const free = []; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) if (!cells[y][x]) free.push([x, y]); const [x, y] = free[Math.random() * free.length | 0], t = { n: Math.random() < .9 ? 2 : 4, x, y, el: document.createElement('div') }; style(t); t.el.classList.add('new'); board.append(t.el); cells[y][x] = t; }
function begin() { board.querySelectorAll('.tile').forEach(t => t.remove()); cells = Array.from({ length: 4 }, () => Array(4).fill(null)); score = 0; won = false; kit.score(0); add(); add(); }
const stuck = () => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const t = cells[y][x]; if (!t || cells[y][x + 1]?.n === t.n || cells[y + 1]?.[x]?.n === t.n) return false; } return true; };
function move([dx, dy]) {
  if (!cells) return; let moved = false, gained = 0;
  for (let line = 0; line < 4; line++) {
    const spot = i => dx ? [dx > 0 ? 3 - i : i, line] : [line, dy > 0 ? 3 - i : i], tiles = [];
    for (let i = 0; i < 4; i++) { const [x, y] = spot(i); if (cells[y][x]) tiles.push(cells[y][x]); cells[y][x] = null; }
    for (let i = 0, to = 0; i < tiles.length; i++, to++) {
      const t = tiles[i], [x, y] = spot(to), twin = tiles[i + 1]; if (t.x !== x || t.y !== y) moved = true;
      t.x = x; t.y = y; cells[y][x] = t;
      if (twin?.n === t.n) { i++; moved = true; t.n *= 2; gained += t.n; twin.el.style.cssText += `;${at(x, y)}`; const e = twin.el; setTimeout(() => e.remove(), 110); style(t); t.el.classList.add('grow'); } else style(t);
    }
  }
  if (!moved) return;
  score += gained; kit.score(score); if (gained) { kit.beep(200 + Math.log2(gained) * 45, .1); status.textContent = `Score ${score}`; }
  add();
  if (!won && cells.flat().some(t => t?.n === 2048)) { won = true; kit.keep(score); kit.tune([523, 659, 784, 1047]); kit.show('You made 2048!', 'Keep going and see how high it gets.', 'Keep going', null); }
  else if (stuck()) kit.end(score, begin, { head: 'No moves left' });
}
kit.steer(move); kit.start(begin);
