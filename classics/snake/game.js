'use strict';
const N = 17, U = 24, kit = Kit({ id: 'snake', title: 'Snake', how: 'Eat, grow and don\'t hit yourself or the wall. Arrow keys, WASD or swipe.' });
const [cv, g] = kit.canvas(N * U, N * U);
let body, dir, turns, food, score, timer = 0, paused = false;
const same = (a, b) => a[0] === b[0] && a[1] === b[1];
function place() { const free = []; for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) if (!body.some(b => same(b, [x, y]))) free.push([x, y]); food = free[Math.random() * free.length | 0]; }
function begin() { body = [[8, 8], [7, 8], [6, 8]]; dir = [1, 0]; turns = []; score = 0; paused = false; kit.score(0); place(); draw(); clearTimeout(timer); timer = setTimeout(step, 300); }
function step() {
  if (paused) return;
  if (turns.length) dir = turns.shift();
  const head = [body[0][0] + dir[0], body[0][1] + dir[1]], eats = food && same(head, food), rest = eats ? body : body.slice(0, -1);
  if (head[0] < 0 || head[1] < 0 || head[0] >= N || head[1] >= N || rest.some(b => same(b, head))) { kit.beep(130, .35, 'sawtooth'); return kit.end(score, begin); }
  body = [head, ...rest];
  if (eats) { kit.score(++score); kit.beep(420 + score * 12, .1); place(); if (!food) return kit.end(score, begin, { head: 'You filled the board!' }); }
  draw(); timer = setTimeout(step, Math.max(62, 140 - score * 2));
}
function draw() {
  g.clearRect(0, 0, N * U, N * U);
  g.fillStyle = '#121934'; for (let x = 0; x < N; x++) for (let y = x % 2; y < N; y += 2) g.fillRect(x * U, y * U, U, U);
  if (!body) return;
  body.forEach(([x, y], i) => { const t = i / Math.max(8, body.length); g.fillStyle = `hsl(${155 + t * 165} 80% ${62 - t * 8}%)`; g.beginPath(); g.roundRect(x * U + 1, y * U + 1, U - 2, U - 2, i ? 6 : 9); g.fill(); });
  const [hx, hy] = body[0]; g.fillStyle = '#070a1a';
  for (const s of [-1, 1]) { g.beginPath(); g.arc(hx * U + 12 + dir[0] * 4 + dir[1] * 5 * s, hy * U + 12 + dir[1] * 4 + dir[0] * 5 * s, 2.6, 0, 7); g.fill(); }
  if (food) { g.fillStyle = '#ffc53d'; g.beginPath(); g.arc(food[0] * U + 12, food[1] * U + 12, 8, 0, 7); g.fill(); g.fillStyle = '#3de0a1'; g.fillRect(food[0] * U + 11, food[1] * U + 1, 3, 6); }
}
cv.addEventListener('fit', draw); draw();
kit.steer(d => { const last = turns.at(-1) || dir; if (turns.length < 3 && d[0] !== -last[0] && d[1] !== -last[1]) turns.push(d); });
const pause = () => { if (kit.open || !body) return; paused = true; clearTimeout(timer); kit.show('Paused', 'Ready when you are.', 'Keep going', () => { paused = false; timer = setTimeout(step, 300); }); };
addEventListener('blur', pause); document.addEventListener('visibilitychange', () => document.hidden && pause());
addEventListener('keydown', e => { if (e.code === 'Escape') pause(); });
kit.start(begin);
