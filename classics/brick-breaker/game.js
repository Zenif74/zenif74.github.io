'use strict';
const W = 480, H = 600, kit = Kit({ id: 'brick-breaker', title: 'Brick Breaker', how: 'Keep the ball up and clear the wall. Move with the mouse, your finger or the arrow keys.' });
const [cv, g] = kit.canvas(W, H), COLORS = ['#ff4fa8', '#ff7a59', '#ffc53d', '#3de0a1', '#2bd9f5', '#8c7bff'];
let ball, pad, bricks, bits = [], score, lives, level, run = false, last = 0; const keys = {};
function wall() { bricks = []; const rows = Math.min(8, 4 + level); for (let r = 0; r < rows; r++) for (let c = 0; c < 8; c++) if (level % 3 !== 2 || (r + c) % 3) if (level % 3 !== 0 || Math.abs(c - 3.5) < r + 1.5) bricks.push({ x: 12 + c * 57.5, y: 50 + r * 25, c: COLORS[r % 6], p: (rows - r) * 5 }); }
function serve() { pad.w = Math.max(64, 100 - level * 5); ball = { x: pad.x, y: H - 46, vx: 0, vy: 0, stuck: .9 }; }
function begin() { score = 0; lives = 3; level = 1; pad = { x: W / 2, w: 95 }; kit.score(0); wall(); serve(); bits = []; run = true; last = performance.now(); requestAnimationFrame(tick); }
const speed = () => 320 + level * 25;
function tick(now) {
  if (!run) return; const dt = Math.min(.033, (now - last) / 1000); last = now;
  const k = (keys.ArrowRight || keys.KeyD ? 1 : 0) - (keys.ArrowLeft || keys.KeyA ? 1 : 0); pad.x = Math.max(pad.w / 2, Math.min(W - pad.w / 2, pad.x + k * 520 * dt));
  if (ball.stuck > 0) { ball.stuck -= dt; ball.x = pad.x; if (ball.stuck <= 0) { const a = (Math.random() - .5) * .8; ball.vx = Math.sin(a) * speed(); ball.vy = -Math.cos(a) * speed(); } }
  for (let i = 0; i < 4 && run; i++) move(dt / 4);
  bits = bits.filter(b => (b.t -= dt) > 0); for (const b of bits) { b.x += b.vx * dt; b.y += b.vy * dt; b.vy += 500 * dt; }
  draw(); if (run) requestAnimationFrame(tick);
}
function move(dt) {
  const R = 7; ball.x += ball.vx * dt; ball.y += ball.vy * dt;
  if (ball.x < R) { ball.x = R; ball.vx = Math.abs(ball.vx); } if (ball.x > W - R) { ball.x = W - R; ball.vx = -Math.abs(ball.vx); } if (ball.y < R) { ball.y = R; ball.vy = Math.abs(ball.vy); }
  if (ball.vy > 0 && ball.y > H - 39 - R && ball.y < H - 22 && Math.abs(ball.x - pad.x) < pad.w / 2 + R) { const a = (ball.x - pad.x) / (pad.w / 2) * 1.05; ball.vx = Math.sin(a) * speed(); ball.vy = -Math.cos(a) * speed(); ball.y = H - 39 - R; kit.beep(240, .06); }
  for (let i = 0; i < bricks.length; i++) {
    const b = bricks[i], dx = ball.x - Math.max(b.x, Math.min(ball.x, b.x + 53)), dy = ball.y - Math.max(b.y, Math.min(ball.y, b.y + 20)); if (dx * dx + dy * dy > R * R) continue;
    if (Math.abs(dx) > Math.abs(dy)) ball.vx = Math.sign(dx) * Math.abs(ball.vx); else ball.vy = (Math.sign(dy) || -Math.sign(ball.vy)) * Math.abs(ball.vy);
    bricks.splice(i, 1); score += b.p; kit.score(score); kit.beep(380 + b.p * 9, .07);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) for (let n = 0; n < 8; n++) bits.push({ x: b.x + 26, y: b.y + 10, vx: (Math.random() - .5) * 320, vy: (Math.random() - .7) * 260, t: .5, c: b.c });
    break;
  }
  if (!bricks.length) { level++; kit.tune([523, 659, 784]); wall(); serve(); }
  if (ball.y > H + 20) { lives--; kit.beep(120, .3, 'sawtooth'); if (lives) serve(); else { run = false; kit.end(score, begin, { text: `You got ${score} on level ${level}.` }); } }
}
function draw() {
  g.clearRect(0, 0, W, H); if (!pad) return;
  for (const b of bricks) { g.fillStyle = b.c; g.beginPath(); g.roundRect(b.x, b.y, 53, 20, 5); g.fill(); }
  for (const b of bits) { g.globalAlpha = b.t * 2; g.fillStyle = b.c; g.fillRect(b.x - 3, b.y - 3, 6, 6); } g.globalAlpha = 1;
  g.fillStyle = '#eef1ff'; g.beginPath(); g.roundRect(pad.x - pad.w / 2, H - 39, pad.w, 13, 7); g.fill(); g.beginPath(); g.arc(ball.x, ball.y, 7, 0, 7); g.fill();
  g.font = '700 16px "Hanken Grotesk", sans-serif'; g.fillStyle = '#aab3d4'; g.fillText(`Level ${level}`, 14, 28); for (let i = 0; i < lives; i++) { g.fillStyle = '#ff4fa8'; g.beginPath(); g.arc(W - 20 - i * 20, 23, 6, 0, 7); g.fill(); }
}
cv.addEventListener('fit', draw);
kit.area.style.touchAction = 'none'; kit.area.addEventListener('pointermove', e => { if (!pad) return; const r = cv.getBoundingClientRect(); pad.x = Math.max(pad.w / 2, Math.min(W - pad.w / 2, (e.clientX - r.left) / r.width * W)); });
addEventListener('keydown', e => { keys[e.code] = true; if (/^Arrow/.test(e.code)) e.preventDefault(); if (e.code === 'Escape') pause(); }); addEventListener('keyup', e => { keys[e.code] = false; });
const pause = () => { if (!run) return; run = false; for (const k in keys) keys[k] = false; kit.show('Paused', 'Ready when you are.', 'Keep going', () => { run = true; last = performance.now(); requestAnimationFrame(tick); }); };
addEventListener('blur', pause); document.addEventListener('visibilitychange', () => document.hidden && pause());
kit.start(begin);
