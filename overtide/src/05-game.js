/* ===== GAME RULES ==================================================== */
/* No rendering, sound or DOM in here. Rules announce what happened through
   Bus, and the presentation and the network listen.                        */
const Bus = { map: {}, on(t, f) { (this.map[t] = this.map[t] || []).push(f); }, emit(t, d) { const l = this.map[t]; if (l) for (let i = 0; i < l.length; i++) l[i](d); } };
const TEAM = ['Crest', 'Surge'];

function makeCharacter(id, name, team, kind) {
  return { id, name, team, kind, x: 0, y: 0, z: 0, px: 0, py: 0, pz: 0, vx: 0, vy: 0, vz: 0, yaw: 0, pitch: 0, duck: false, aiming: false, ground: true, eyeY: 0, pEyeY: 0, eyeH: CFG.move.eyeStand,
    hp: CFG.health.max, alive: false, respawn: 0, protect: 0, hurtAgo: 99, hurtBy: null, gear: 0, ammo: CFG.gear.map(g => g.capacity), cool: 0, reload: 0, swap: 0, bloom: 0, held: false, dry: false, loud: 0,
    cmd: { mx: 0, mz: 0, fire: false, aim: false, jump: false, crouch: false, reload: false, gear: -1, pace: 1 }, stats: { elims: 0, outs: 0, shots: 0, hits: 0, crits: 0 }, spawnId: 0, walk: 0 };
}

const Game = {
  mode: null, phase: 'idle', time: 0, clock: 0, rng: makeRng(1), chars: [], local: null, scores: [0, 0], elimId: 0, level: 'calm', match: 0, grace: 0,

  start(o) {                                // o: {mode, seed, level, bots, intro}
    this.mode = o.mode; this.phase = 'live'; this.time = CFG.match.seconds; this.clock = 0; this.seed = o.seed >>> 0; this.rng = makeRng(this.seed);
    this.scores = [0, 0]; this.elimId = 0; this.level = o.level || 'calm'; this.match++; this.chars = []; this.grace = o.intro ? CFG.match.introGrace : 1.5;
    if (o.mode === 'bots') {
      this.local = this.add('You', 0, 'local');
      const n = o.bots == null ? 3 : o.bots, names = [['Marlin', 1], ['Cleat', 0], ['Bosun', 1], ['Wick', 0], ['Spar', 1]];
      for (let i = 0; i < n; i++) this.add(names[i][0], names[i][1], 'bot');
    } else {
      const host = this.add(o.mode === 'host' ? 'You' : 'Rival', 0, o.mode === 'host' ? 'local' : 'net');
      const guest = this.add(o.mode === 'guest' ? 'You' : 'Rival', 1, o.mode === 'guest' ? 'local' : 'net');
      this.local = o.mode === 'host' ? host : guest;
    }
    for (const c of this.chars) { if (c.kind === 'bot') Bots.init(c); this.spawn(c, true); }
    Bus.emit('start', { mode: o.mode });
  },
  add(name, team, kind) { const c = makeCharacter(this.chars.length, name, team, kind); this.chars.push(c); return c; },
  stop() { this.phase = 'idle'; this.chars = []; this.local = null; this.mode = null; Bus.emit('stop'); },
  get authority() { return this.mode !== 'guest'; },

  step(dt) {
    if (this.phase !== 'live') return;
    this.clock += dt; this.grace = Math.max(0, this.grace - dt);
    for (let i = 0; i < this.chars.length; i++) this.stepCharacter(this.chars[i], dt);
    this.time = Math.max(0, this.time - dt);
    if (this.time <= 0 && this.authority) this.finish();
  },
  finish() { if (this.phase !== 'live') return; this.phase = 'over'; Bus.emit('over', {}); },

  stepCharacter(c, dt) {
    c.px = c.x; c.py = c.y; c.pz = c.z; c.pEyeY = c.eyeY; c.hurtAgo += dt; c.loud = Math.max(0, c.loud - dt);
    if (!c.alive) { c.respawn = Math.max(0, c.respawn - dt); if (c.respawn <= 0 && this.authority) this.spawn(c, false); return; }
    c.protect = Math.max(0, c.protect - dt);
    if (this.authority && c.hp < CFG.health.max && c.hurtAgo > CFG.health.regenDelay) c.hp = Math.min(CFG.health.max, c.hp + CFG.health.regenRate * dt);
    if (c.kind === 'net') { c.cool -= dt; return; }        // moved by Net, checked when messages arrive
    if (c.kind === 'bot') Bots.think(c, dt);
    const cmd = c.cmd; c.aiming = !!cmd.aim && c.reload <= 0 && c.swap <= 0;
    moveCharacter(c, cmd, dt); this.stepGear(c, cmd, dt);
    if (c.ground) { c.walk += Math.hypot(c.vx, c.vz) * dt; if (c.walk > (c.duck ? 2.6 : 2.1)) { c.walk = 0; if (!c.duck) Bus.emit('foot', { c }); } }
    if (c.landed) { Bus.emit('foot', { c, hard: true }); c.landed = 0; } c.jumped = false;
  },

  stepGear(c, cmd, dt) {
    const g = CFG.gear[c.gear]; c.cool = Math.max(0, c.cool - dt); c.swap = Math.max(0, c.swap - dt); c.bloom = Math.max(0, c.bloom - dt * 0.05);
    if (cmd.gear >= 0 && cmd.gear !== c.gear && CFG.gear[cmd.gear]) { c.gear = cmd.gear; c.swap = CFG.gear[c.gear].swap; c.reload = 0; c.bloom = 0; c.held = true; cmd.gear = -1; Bus.emit('swap', { c }); return; }
    cmd.gear = -1;
    if (c.reload > 0) { c.reload -= dt; if (c.reload <= 0) { c.reload = 0; c.ammo[c.gear] = g.capacity; Bus.emit('reloaded', { c }); } }
    if (cmd.reload && c.reload <= 0 && c.ammo[c.gear] < g.capacity && c.swap <= 0) this.beginReload(c);
    if (!cmd.fire) { c.held = false; c.dry = false; return; }
    if (c.swap > 0 || c.reload > 0 || c.cool > 0 || (!g.auto && c.held)) return;
    if (c.ammo[c.gear] <= 0) { if (!c.dry) { c.dry = true; Bus.emit('empty', { c }); } this.beginReload(c); return; }
    c.held = true; c.cool = g.cadence; c.ammo[c.gear]--; c.protect = 0; c.stats.shots++; c.loud = 0.4;
    const spread = (c.aiming ? g.aimed : g.hip * (c.duck ? 0.75 : 1)) + c.bloom; c.bloom = Math.min(g.bloomMax, c.bloom + g.bloom);
    const r = Math.sqrt(this.rng()) * spread, a = this.rng() * 6.2832;
    aimDir(c.yaw + Math.cos(a) * r / Math.max(0.3, Math.cos(c.pitch)), c.pitch + Math.sin(a) * r, DIR);
    this.resolveShot(c, c.x, c.eyeY + c.eyeH, c.z, DIR.x, DIR.y, DIR.z, 0);
  },
  beginReload(c) { c.reload = CFG.gear[c.gear].reload; Bus.emit('reload', { c }); },

  // Who does this ray reach first? Uses `rewind` seconds of history for remote shooters.
  trace(shooter, ox, oy, oz, dx, dy, dz, rewind) {
    const R = TRACE; R.t = World.ray(ox, oy, oz, dx, dy, dz, 90); R.who = null; R.crit = false;
    for (let i = 0; i < this.chars.length; i++) {
      const c = this.chars[i]; if (!c.alive || c.team === shooter.team) continue;
      let x = c.x, y = c.y, z = c.z; if (rewind > 0 && c.trail) { const p = Net.rewind(c, rewind); if (p) { x = p.x; y = p.y; z = p.z; } }
      const H = CFG.hit, hy = y + (c.duck ? H.duckHeadY : H.headY), b = H.body + H.forgive;
      let t = raySphere(ox, oy, oz, dx, dy, dz, x, hy, z, H.head + H.forgive * 0.5); if (t >= 0 && t < R.t) { R.t = t; R.who = c; R.crit = true; }
      HITBOX.x0 = x - b; HITBOX.x1 = x + b; HITBOX.z0 = z - b; HITBOX.z1 = z + b; HITBOX.y0 = y; HITBOX.y1 = y + (c.duck ? H.duckTop : H.bodyTop);
      t = rayBox(ox, oy, oz, dx, dy, dz, HITBOX, R.t); if (t >= 0 && t < R.t) { R.t = t; if (R.who !== c) R.crit = false; R.who = c; }
    }
    return R;
  },
  resolveShot(c, ox, oy, oz, dx, dy, dz, rewind) {
    const g = CFG.gear[c.gear], r = this.trace(c, ox, oy, oz, dx, dy, dz, rewind), t = r.t, who = r.who, crit = r.crit;
    Bus.emit('fire', { c, gear: c.gear, ox, oy, oz, dx, dy, dz, x: ox + dx * t, y: oy + dy * t, z: oz + dz * t, hit: !!who, air: t >= 89 });
    if (who && this.authority) { c.stats.hits++; if (crit) c.stats.crits++; this.damage(who, c, Math.round(g.damage * (crit ? g.crit : 1)), crit); }
  },
  damage(c, by, amount, crit) {
    if (!c.alive || this.phase !== 'live') return;
    if (c.protect > 0) { Bus.emit('blocked', { c, by }); return; }
    c.hp = Math.max(0, c.hp - amount); c.hurtAgo = 0; c.hurtBy = by;
    Bus.emit('hit', { c, by, amount, crit });
    if (c.hp <= 0) this.eliminate(c, by, crit);
  },
  eliminate(c, by, crit) {
    if (!c.alive) return;                   // one elimination per life, whatever arrives later
    c.alive = false; c.respawn = CFG.match.respawn; c.stats.outs++; by.stats.elims++; this.scores[by.team]++;
    Bus.emit('elim', { c, by, crit, id: ++this.elimId });
  },

  spawn(c, first) {
    const own = Arena.spawns[c.team]; let best = own[0], score = -1e9;
    if (first) best = own[this.chars.filter(o => o.team === c.team).indexOf(c) % own.length];
    else for (const s of own.concat(Arena.spawns[1 - c.team])) {
      let v = own.includes(s) ? 6 : 0, near = 99;
      for (const o of this.chars) { if (o === c || !o.alive) continue; const d = Math.hypot(o.x - s.x, o.z - s.z); if (o.team === c.team) { if (d < 1.5) v -= 50; continue; } near = Math.min(near, d); if (World.clear(s.x, 1.6, s.z, o.x, o.y + 1.5, o.z)) v -= 14; }
      v += Math.min(near, 24) + this.rng() * 2; if (v > score) { score = v; best = s; }
    }
    this.place(c, best.x, 0, best.z, best.yaw, first ? CFG.match.firstProtect : CFG.match.protect);
    Bus.emit('spawn', { c, first });
  },
  place(c, x, y, z, yaw, protect) {
    c.x = c.px = x; c.y = c.py = c.eyeY = c.pEyeY = y; c.z = c.pz = z; c.vx = c.vy = c.vz = 0; c.yaw = yaw; c.pitch = 0; c.duck = false; c.eyeH = CFG.move.eyeStand; c.ground = true;
    c.hp = CFG.health.max; c.alive = true; c.respawn = 0; c.protect = protect; c.hurtAgo = 99; c.hurtBy = null; c.cool = c.reload = c.swap = c.bloom = 0; c.held = true; c.spawnId++; c.ammo = CFG.gear.map(g => g.capacity);
  }
};
const DIR = { x: 0, y: 0, z: 0 }, TRACE = { t: 0, who: null, crit: false }, HITBOX = { x0: 0, x1: 0, y0: 0, y1: 0, z0: 0, z1: 0 };
function aimDir(yaw, pitch, out) { const c = Math.cos(pitch); out.x = -Math.sin(yaw) * c; out.y = Math.sin(pitch); out.z = -Math.cos(yaw) * c; return out; }

/* ===== BOTS ========================================================== */
/* Bots press the same buttons as a player. They only know what they can see
   inside their view cone, hear nearby, or feel when they are hit.           */
const Bots = {
  init(b) { b.ai = { state: 'patrol', see: 0, target: null, seen: 99, react: 0, path: null, fail: 0, done: false, at: 0, repath: 0, err: 0, ex: 0, ey: 0, wob: Game.rng() * 9, strafe: 1, strafeT: 0, burst: 0, rest: 0, lx: 0, lz: 0, stuck: 0, sx: 0, sz: 0, point: 0, wait: 0, favor: Game.rng() < 0.65 || Game.level === 'calm' ? 0 : 1 }; b.gear = b.ai.favor; },
  think(b, dt) {
    const a = b.ai, L = CFG.bots[Game.level], r = Game.rng, cmd = b.cmd; cmd.fire = false; cmd.jump = false; cmd.aim = false; cmd.crouch = false; cmd.reload = false; cmd.mx = cmd.mz = 0; cmd.pace = L.speed;
    if (a.life !== b.spawnId) { a.life = b.spawnId; a.state = 'patrol'; a.target = null; a.path = null; a.seen = 99; a.react = 0; }
    a.see -= dt; a.seen += dt; a.repath -= dt; a.wob += dt;
    if (a.see <= 0) { a.see = 0.16 + r() * 0.05; this.perceive(b, a, L); }

    let wantYaw = b.yaw, wantPitch = 0;
    if (a.state === 'engage' && a.target && a.target.alive) {
      const t = a.target, dx = t.x - b.x, dz = t.z - b.z, d = Math.hypot(dx, dz), visible = a.seen < 0.25;
      if (visible) { a.react += dt; a.lx = t.x; a.lz = t.z; } else a.react = Math.max(0, a.react - dt);
      a.err = Math.max(L.err * 0.45, a.err - dt * L.err * 0.5);      // settles the longer it watches you
      const moving = Math.hypot(t.vx || 0, t.vz || 0) * 0.006, e = a.err + moving;
      wantYaw = Math.atan2(-dx, -dz) + Math.sin(a.wob * 2.3) * e + Math.sin(a.wob * 5.1) * e * 0.4;
      wantPitch = Math.atan2(t.y + (t.duck ? 0.7 : 1.1) - (b.y + b.eyeH), d) + Math.sin(a.wob * 3.1) * e * 0.5;
      cmd.aim = b.gear === 1 && d > 7;
      const off = Math.abs(wrapAngle(wantYaw - b.yaw));
      if (visible && a.react > L.react && Game.grace <= 0) {
        if (a.rest > 0) a.rest -= dt; else { a.burst -= dt; if (off < 0.09 + 0.4 / Math.max(d, 1)) cmd.fire = b.gear === 0 || b.cool <= 0 && !b.held; if (a.burst <= 0) { a.burst = L.burst * (0.7 + r() * 0.6); a.rest = L.rest * (0.7 + r() * 0.6); } }
      }
      a.strafeT -= dt; if (a.strafeT <= 0) { a.strafeT = 0.7 + r() * 1.1; a.strafe = r() < 0.2 ? 0 : r() < 0.5 ? -1 : 1; }
      const fwd = d > 15 ? 0.8 : d < 5 ? -0.7 : 0, s = Math.sin(b.yaw), c = Math.cos(b.yaw);
      const ok = (mx, mz) => Nav.walkable(b.x + (mx * c - mz * s) * 1.1, b.z + (-mx * s - mz * c) * 1.1);
      if (visible) { cmd.mx = ok(a.strafe, 0) ? a.strafe * 0.85 : (a.strafe = -a.strafe, 0); cmd.mz = ok(0, fwd) ? fwd : 0; }
      else this.follow(b, a, a.lx, a.lz, dt);
      if (a.seen > 1.6) { a.state = 'investigate'; a.wait = 4; a.path = null; }
    } else if (a.state === 'investigate') {
      const near = Math.hypot(a.lx - b.x, a.lz - b.z) < 1.8; if (near || (a.wait -= dt) < -5) { a.wait -= dt; wantYaw = b.yaw + Math.sin(a.wob * 1.4) * 0.5; if (a.wait < 2.5) { a.state = 'patrol'; a.path = null; } }
      else wantYaw = this.follow(b, a, a.lx, a.lz, dt);
    } else {
      a.state = 'patrol'; a.target = null;
      if (!a.path || a.done) { const P = Arena.patrol; a.point = (a.point + 1 + Math.floor(r() * (P.length - 1))) % P.length; a.path = null; a.done = false; a.repath = 0; }
      const p = Arena.patrol[a.point]; wantYaw = this.follow(b, a, p[0], p[1], dt); if (Math.hypot(p[0] - b.x, p[1] - b.z) < 1.5) a.done = true;
      if (b.ammo[b.gear] < CFG.gear[b.gear].capacity * 0.6 && b.reload <= 0) cmd.reload = true;
    }
    if (b.ammo[b.gear] === 0 && b.reload <= 0) cmd.reload = true;
    const turn = L.turn * dt, dy = wrapAngle(wantYaw - b.yaw); b.yaw = wrapAngle(b.yaw + clamp(dy * Math.min(1, dt * 9), -turn, turn)); b.pitch += clamp((wantPitch - b.pitch) * Math.min(1, dt * 9), -turn, turn);
    // Unstick: pressed against something for most of a second
    a.stuck += dt; if (a.stuck > 0.9) { if ((cmd.mx || cmd.mz) && Math.hypot(b.x - a.sx, b.z - a.sz) < 0.25) { a.path = null; a.repath = 0; a.done = true; a.strafe = -a.strafe; if (a.state === 'investigate') a.state = 'patrol'; } a.stuck = 0; a.sx = b.x; a.sz = b.z; }
  },
  perceive(b, a, L) {
    let best = null, bd = 1e9; const ey = b.y + b.eyeH;
    for (const c of Game.chars) {
      if (c.team === b.team || !c.alive) continue;
      const dx = c.x - b.x, dz = c.z - b.z, d = Math.hypot(dx, dz), off = Math.abs(wrapAngle(Math.atan2(-dx, -dz) - b.yaw));
      const felt = b.hurtAgo < 0.6 && b.hurtBy === c;
      if ((off < L.fov || felt || d < 2) && World.clear(b.x, ey, b.z, c.x, c.y + (c.duck ? 0.9 : 1.35), c.z)) { const v = d - (a.target === c ? 4 : 0); if (v < bd) { bd = v; best = c; } }
      else if (!best && a.state !== 'engage' && (felt || (c.loud > 0 && d < 17) || (Math.hypot(c.vx, c.vz) > 4 && !c.duck && d < 7))) { a.state = 'investigate'; a.lx = c.x; a.lz = c.z; a.wait = 4; a.path = null; }
    }
    if (best) { if (a.target !== best || a.state !== 'engage') { a.err = L.err * 2; a.react = 0; a.target = best; } a.state = 'engage'; a.seen = 0; a.path = null; }
  },
  // Walks toward a point on the grid and returns the direction to face
  follow(b, a, x, z, dt) {
    if (!a.path || a.repath <= 0) { if (a.fail > 0) { a.fail -= dt; return b.yaw; } a.path = Nav.path(b.x, b.z, x, z); a.at = 1; a.repath = 2.5 + Game.rng(); if (!a.path) { a.fail = 0.5; a.done = true; return b.yaw; } }
    const P = a.path; while (a.at * 2 < P.length - 2 && Math.hypot(P[a.at * 2] - b.x, P[a.at * 2 + 1] - b.z) < 0.55) a.at++;
    const k = Math.min(a.at * 2, P.length - 2), dx = P[k] - b.x, dz = P[k + 1] - b.z, d = Math.hypot(dx, dz); if (d < 0.35) { a.repath = 0; return b.yaw; }
    const s = Math.sin(b.yaw), c = Math.cos(b.yaw), ux = dx / d, uz = dz / d; b.cmd.mx = ux * c - uz * s; b.cmd.mz = -ux * s - uz * c;
    return Math.atan2(-dx, -dz);
  }
};
