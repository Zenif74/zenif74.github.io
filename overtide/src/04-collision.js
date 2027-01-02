/* ===== COLLISION AND MOVEMENT ======================================== */
const World = {
  // Does a player-sized box at (x, y, z) with this height overlap anything solid?
  blocked(x, y, z, h, half) {
    const S = Arena.solids;
    for (let i = 0; i < S.length; i++) { const s = S[i]; if (x + half > s.x0 && x - half < s.x1 && z + half > s.z0 && z - half < s.z1 && y + h > s.y0 && y < s.y1) return true; }
    return false;
  },
  // Highest surface at or below `from` under the player's box
  support(x, z, half, from) {
    const S = Arena.solids; let top = 0;
    for (let i = 0; i < S.length; i++) { const s = S[i]; if (x + half > s.x0 && x - half < s.x1 && z + half > s.z0 && z - half < s.z1 && s.y1 <= from && s.y1 > top) top = s.y1; }
    return top;
  },
  // Distance along a ray to the nearest solid, or max. d must be normalized.
  ray(ox, oy, oz, dx, dy, dz, max) {
    const S = Arena.solids; let best = max;
    if (dy < -1e-6) { const t = -oy / dy; if (t > 0 && t < best) best = t; }
    for (let i = 0; i < S.length; i++) { const t = rayBox(ox, oy, oz, dx, dy, dz, S[i], best); if (t >= 0) best = t; }
    return best;
  },
  clear(ax, ay, az, bx, by, bz) { const dx = bx - ax, dy = by - ay, dz = bz - az, d = Math.hypot(dx, dy, dz); return d < 1e-4 || World.ray(ax, ay, az, dx / d, dy / d, dz / d, d) >= d - 1e-3; }
};
function rayBox(ox, oy, oz, dx, dy, dz, s, max) {
  let t0 = 0, t1 = max;
  if (Math.abs(dx) < 1e-9) { if (ox < s.x0 || ox > s.x1) return -1; } else { let a = (s.x0 - ox) / dx, b = (s.x1 - ox) / dx; if (a > b) { const c = a; a = b; b = c; } if (a > t0) t0 = a; if (b < t1) t1 = b; if (t0 > t1) return -1; }
  if (Math.abs(dy) < 1e-9) { if (oy < s.y0 || oy > s.y1) return -1; } else { let a = (s.y0 - oy) / dy, b = (s.y1 - oy) / dy; if (a > b) { const c = a; a = b; b = c; } if (a > t0) t0 = a; if (b < t1) t1 = b; if (t0 > t1) return -1; }
  if (Math.abs(dz) < 1e-9) { if (oz < s.z0 || oz > s.z1) return -1; } else { let a = (s.z0 - oz) / dz, b = (s.z1 - oz) / dz; if (a > b) { const c = a; a = b; b = c; } if (a > t0) t0 = a; if (b < t1) t1 = b; if (t0 > t1) return -1; }
  return t0;
}
function raySphere(ox, oy, oz, dx, dy, dz, cx, cy, cz, r) {
  const x = cx - ox, y = cy - oy, z = cz - oz, b = x * dx + y * dy + z * dz; if (b < 0) return -1;
  const d = x * x + y * y + z * z - b * b; return d > r * r ? -1 : Math.max(0, b - Math.sqrt(r * r - d));
}

/* Moves one character by one fixed step. Every character uses this: you, your
   crewmate, the bots and both players in multiplayer.                        */
function moveCharacter(c, cmd, dt) {
  const M = CFG.move, hf = M.half;
  const wantDuck = !!cmd.crouch;
  if (wantDuck) c.duck = true; else if (c.duck && !World.blocked(c.x, c.y + 0.02, c.z, M.stand, hf - 0.02)) c.duck = false;
  const h = c.duck ? M.duck : M.stand;
  let mx = cmd.mx || 0, mz = cmd.mz || 0; const len = Math.hypot(mx, mz); if (len > 1) { mx /= len; mz /= len; }
  const sp = (c.duck ? M.crouch : c.aiming ? M.aim : M.walk) * (cmd.pace || 1), sin = Math.sin(c.yaw), cos = Math.cos(c.yaw);
  const tx = (mx * cos - mz * sin) * sp, tz = (-mx * sin - mz * cos) * sp;
  const a = (c.ground ? M.accel : M.airAccel) * dt, ex = tx - c.vx, ez = tz - c.vz, el = Math.hypot(ex, ez), f = el > a ? a / el : 1;
  c.vx += ex * f; c.vz += ez * f;
  if (cmd.jump && c.ground) { c.vy = M.jump; c.ground = false; c.jumped = true; }
  c.vy = Math.max(-22, c.vy - M.gravity * dt);

  const was = c.ground;
  c.x = slide(c, 'x', c.vx * dt, h, was); c.z = slide(c, 'z', c.vz * dt, h, was);

  let ny = c.y + c.vy * dt;
  if (c.vy <= 0) {
    const sup = World.support(c.x, c.z, hf, c.y + 0.02);
    if (ny <= sup) { ny = sup; if (!was && c.vy < -3) c.landed = -c.vy; c.vy = 0; c.ground = true; }
    else if (was && c.y - sup <= M.step) { ny = sup; c.vy = 0; c.ground = true; }    // stay glued to ramps going down
    else c.ground = false;
  } else if (World.blocked(c.x, ny, c.z, h, hf)) { ny = c.y; c.vy = 0; }
  c.y = ny;
  // Smoothed feet height keeps the camera level on ramps and steps
  const gap = c.y - c.eyeY; c.eyeY = Math.abs(gap) > 1.2 || !c.ground ? c.y : c.eyeY + gap * Math.min(1, dt * 16);
  c.eyeH += ((c.duck ? M.eyeDuck : M.eyeStand) - c.eyeH) * Math.min(1, dt * 14);
}
function slide(c, axis, d, h, was) {
  if (!d) return c[axis];
  const hf = CFG.move.half, S = Arena.solids, x = axis === 'x' ? c.x + d : c.x, z = axis === 'z' ? c.z + d : c.z;
  let out = axis === 'x' ? x : z;
  for (let i = 0; i < S.length; i++) {
    const s = S[i], px = axis === 'x' ? out : x, pz = axis === 'z' ? out : z;
    if (!(px + hf > s.x0 && px - hf < s.x1 && pz + hf > s.z0 && pz - hf < s.z1 && c.y + h > s.y0 && c.y < s.y1)) continue;
    if (s.y1 - c.y <= CFG.move.step && was && !World.blocked(px, s.y1 + 0.001, pz, h, hf)) { c.y = s.y1; continue; }
    const lo = axis === 'x' ? s.x0 : s.z0, hi = axis === 'x' ? s.x1 : s.z1;
    out = d > 0 ? Math.min(out, lo - hf - 1e-4) : Math.max(out, hi + hf + 1e-4);
    if (axis === 'x') c.vx = 0; else c.vz = 0;
  }
  return out;
}

/* ===== NAVIGATION: a 1 m grid made from the colliders ================= */
const Nav = {
  w: 42, d: 28, h: null, ok: null,
  idx(i, j) { return j * this.w + i; },
  cx(i) { return i - 20.5; }, cz(j) { return j - 13.5; },
  cell(x, z) { return this.idx(clamp(Math.floor(x + 21), 0, 41), clamp(Math.floor(z + 14), 0, 27)); },
  build() {
    const n = this.w * this.d; this.h = new Float32Array(n); this.ok = new Uint8Array(n);
    for (let j = 0; j < this.d; j++) for (let i = 0; i < this.w; i++) { const k = this.idx(i, j), x = this.cx(i), z = this.cz(j), t = World.support(x, z, 0.38, 99); this.h[k] = World.blocked(x, t + 0.01, z, 1.7, 0.38) ? 99 : t; }
    // Only keep cells you can actually walk to from a spawn
    const q = [this.cell(Arena.spawns[0][0].x, Arena.spawns[0][0].z)]; this.ok[q[0]] = 1;
    while (q.length) { const k = q.pop(); for (const m of this.near(k)) if (!this.ok[m]) { this.ok[m] = 1; q.push(m); } }
    this.g = new Float32Array(n); this.from = new Int16Array(n); this.stamp = new Int32Array(n); this.done = new Int32Array(n); this.run = 0; this.heap = []; this.cost = new Float32Array(n);
  },
  step(a, b) { return Math.abs(this.h[a] - this.h[b]) <= 0.46; },
  near(k) {
    const i = k % this.w, j = (k / this.w) | 0, out = [], E = i < this.w - 1 && this.step(k, k + 1), W = i > 0 && this.step(k, k - 1), S = j < this.d - 1 && this.step(k, k + this.w), N = j > 0 && this.step(k, k - this.w);
    if (E) out.push(k + 1); if (W) out.push(k - 1); if (S) out.push(k + this.w); if (N) out.push(k - this.w);
    if (E && S && this.step(k, k + 1 + this.w)) out.push(k + 1 + this.w); if (E && N && this.step(k, k + 1 - this.w)) out.push(k + 1 - this.w);
    if (W && S && this.step(k, k - 1 + this.w)) out.push(k - 1 + this.w); if (W && N && this.step(k, k - 1 - this.w)) out.push(k - 1 - this.w);
    return out;
  },
  walkable(x, z) { return Math.abs(x) < 20.6 && Math.abs(z) < 13.6 && !!this.ok[this.cell(x, z)]; },
  nearest(x, z) { const k = this.cell(x, z); if (this.ok[k]) return k; let best = -1, bd = 1e9; for (let m = 0; m < this.ok.length; m++) if (this.ok[m]) { const dx = this.cx(m % this.w) - x, dz = this.cz((m / this.w) | 0) - z, d = dx * dx + dz * dz; if (d < bd) { bd = d; best = m; } } return best; },
  // A*: returns [x,z,x,z,...] or null
  path(ax, az, bx, bz) {
    const s = this.nearest(ax, az), t = this.nearest(bx, bz), w = this.w; if (s < 0 || t < 0) return null;
    const run = ++this.run, H = this.heap; H.length = 0; const ti = t % w, tj = (t / w) | 0, est = k => { const a = Math.abs(k % w - ti), b = Math.abs(((k / w) | 0) - tj); return Math.max(a, b) + 0.41 * Math.min(a, b); };
    const push = (k, f) => { this.cost[k] = f; let i = H.push(k) - 1; while (i) { const p = (i - 1) >> 1; if (this.cost[H[p]] <= this.cost[H[i]]) break; const v = H[p]; H[p] = H[i]; H[i] = v; i = p; } };
    const pop = () => { const r = H[0], e = H.pop(); if (H.length) { H[0] = e; let i = 0; for (;;) { let l = 2 * i + 1, m = i; if (l < H.length && this.cost[H[l]] < this.cost[H[m]]) m = l; if (++l < H.length && this.cost[H[l]] < this.cost[H[m]]) m = l; if (m === i) break; const v = H[m]; H[m] = H[i]; H[i] = v; i = m; } } return r; };
    this.g[s] = 0; this.stamp[s] = run; this.from[s] = -1; push(s, est(s));
    while (H.length) {
      const k = pop(); if (k === t) break; if (this.done[k] === run) continue; this.done[k] = run;
      for (const m of this.near(k)) { if (this.done[m] === run) continue; const c = this.g[k] + (m % w !== k % w && ((m / w) | 0) !== ((k / w) | 0) ? 1.414 : 1); if (this.stamp[m] !== run || c < this.g[m]) { this.stamp[m] = run; this.g[m] = c; this.from[m] = k; push(m, c + est(m)); } }
    }
    if (this.stamp[t] !== run) return null;
    const out = []; for (let k = t; k >= 0; k = this.from[k]) out.unshift(this.cx(k % w), this.cz((k / w) | 0));
    // Pull the path straight wherever the ground between is open and level
    const sm = [out[0], out[1]]; let i = 0; const n = out.length / 2;
    while (i < n - 1) { let j = Math.min(n - 1, i + 9); while (j > i + 1 && !this.straight(out[i * 2], out[i * 2 + 1], out[j * 2], out[j * 2 + 1])) j--; sm.push(out[j * 2], out[j * 2 + 1]); i = j; }
    return sm;
  },
  straight(ax, az, bx, bz) { const d = Math.hypot(bx - ax, bz - az), n = Math.ceil(d / 0.35); let p = this.cell(ax, az); for (let i = 1; i <= n; i++) { const x = lerp(ax, bx, i / n), z = lerp(az, bz, i / n), k = this.cell(x, z); if (!this.ok[k] || !this.step(p, k) || World.blocked(x, this.h[k] + 0.44, z, 1.2, 0.36)) return false; p = k; } return true; }
};
