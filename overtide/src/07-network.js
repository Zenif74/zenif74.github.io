/* ===== MULTIPLAYER ==================================================== */
/* 1v1 over a WebRTC data channel. The host owns health, score, clock and
   spawns. Each player moves their own character at once and reports it; the
   host checks those reports against speed, walls and bounds, and checks every
   shot against cadence, capacity, reload time and line of sight.            */
const PROTOCOL = 1, ROOM_PREFIX = 'overtide-lock7-v1-', CODE_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const num = (v, a, b) => typeof v === 'number' && Number.isFinite(v) && v >= a && v <= b;
const int = (v, a, b) => num(v, a, b) && Math.floor(v) === v;
const Net = {
  role: null, state: 'idle', code: '', peer: null, conn: null, gen: 0, timer: null, tick: null, tries: 0, why: '', lastHeard: 0, seqOut: 0, seqIn: -1, snaps: [], offset: null, budget: 0, sendIn: 0, rtt: 0, rejected: 0, got: 0,
  onState: null,
  set(state, why) { this.state = state; this.why = why || ''; if (this.onState) this.onState(state, this.why); },
  options() { const N = window.NETWORK_CONFIG; return { host: N.host, port: N.port, path: N.path, secure: N.secure, config: { iceServers: N.iceServers }, debug: 0 }; },
  makeCode() { const a = new Uint32Array(5); crypto.getRandomValues(a); return Array.from(a, v => CODE_CHARS[v % CODE_CHARS.length]).join(''); },
  cleanCode(s) { return String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5); },

  host() {
    this.close(); const gen = this.gen; this.role = 'host'; this.code = this.makeCode(); this.set('creating'); this.arm(gen);
    if (typeof Peer === 'undefined' || !window.RTCPeerConnection) { this.fail('unsupported'); return; }
    const p = this.peer = new Peer(ROOM_PREFIX + this.code, this.options());
    p.on('open', () => { if (gen !== this.gen) return; this.disarm(); this.tries = 0; this.set('waiting'); });
    p.on('error', e => { if (gen !== this.gen) return; if (e.type === 'unavailable-id' && this.tries < 4) { const t = this.tries + 1; this.host(); this.tries = t; return; } if (this.state === 'connected') return; this.fail(e.type); });
    p.on('disconnected', () => { if (gen === this.gen && this.state === 'waiting') this.fail('network'); });
    p.on('connection', c => {
      if (gen !== this.gen) { c.close(); return; }
      if (this.conn) { c.on('open', () => { try { c.send({ t: 'full' }); } catch (e) { /* closing */ } Track.after(400, () => c.close()); }); return; }
      this.conn = c; this.wire(c, gen); this.set('connecting'); this.arm(gen, () => { c.close(); this.conn = null; this.set('waiting'); });
    });
  },
  join(raw) {
    const code = this.cleanCode(raw); this.close(); const gen = this.gen; this.role = 'guest'; this.code = code;
    if (code.length !== 5) { this.fail('bad-code'); return; }
    this.set('connecting'); this.arm(gen);
    if (typeof Peer === 'undefined' || !window.RTCPeerConnection) { this.fail('unsupported'); return; }
    const p = this.peer = new Peer('overtide-guest-' + Array.from(crypto.getRandomValues(new Uint8Array(12)), b => b.toString(16).padStart(2, '0')).join(''), this.options());
    p.on('open', () => { if (gen !== this.gen) return; const c = this.conn = p.connect(ROOM_PREFIX + code, { reliable: true, serialization: 'json' }); if (!c) { this.fail('network'); return; } this.wire(c, gen); });
    p.on('error', e => { if (gen === this.gen && this.state !== 'connected') this.fail(e.type); });
  },
  wire(c, gen) {
    this.budget = 60;
    c.on('open', () => { if (gen !== this.gen || c !== this.conn) return; this.lastHeard = performance.now(); if (this.role === 'guest') this.send({ t: 'hello', v: PROTOCOL }); });
    c.on('data', m => { if (gen === this.gen && c === this.conn) this.receive(m); });
    c.on('close', () => { if (gen === this.gen && c === this.conn) this.lost(); });
    c.on('error', () => { if (gen === this.gen && c === this.conn && this.state === 'connected') this.lost(); });
  },
  arm(gen, then) { this.disarm(); this.timer = Track.after(window.NETWORK_CONFIG.connectionTimeoutMs, () => { this.timer = null; if (gen !== this.gen) return; if (then) then(); else this.fail(this.role === 'guest' && this.peer && this.peer.open ? 'no-answer' : 'timeout'); }); },
  disarm() { Track.clear(this.timer); this.timer = null; },
  ready() {                                 // handshake finished on this side
    this.disarm(); this.lastHeard = performance.now(); this.seqOut = 0; this.seqIn = -1; this.snaps.length = 0; this.offset = null; this.budget = 60; this.set('connected');
    Track.clear(this.tick); this.tick = Track.every(1000, () => { this.budget = Math.min(160, this.budget + 90); this.send({ t: 'ping', at: Math.round(performance.now()) }); if (performance.now() - this.lastHeard > window.NETWORK_CONFIG.silenceTimeoutMs) this.lost(); });
  },
  lost() { const was = this.state; this.release(); if (was === 'connected') this.set('disconnected', 'lost'); else this.fail('lost'); },
  fail(type) {
    this.release();
    const text = { 'timeout': 'The connection service did not answer within ' + Math.round(window.NETWORK_CONFIG.connectionTimeoutMs / 1000) + ' seconds. This network may block it.', 'no-answer': 'Room ' + this.code + ' did not answer. Check the code with the host. If it is right, this network may block direct connections.', 'peer-unavailable': 'No room has that code. Check it with the host and try again.', 'bad-code': 'Room codes have 5 letters or numbers.', 'unsupported': 'This browser does not support direct connections.', 'full': 'That room already has two players.', 'version': 'The other player has a different version of the game. Reload both pages.' }[type] || 'The connection service could not be reached. Check the internet connection.';
    this.set('failed', text);
  },
  release() {                               // closes everything and makes late callbacks harmless
    this.gen++; this.disarm(); Track.clear(this.tick); this.tick = null;
    const c = this.conn, p = this.peer; this.conn = null; this.peer = null;
    try { if (c) c.close(); } catch (e) { /* already closed */ } try { if (p) p.destroy(); } catch (e) { /* already closed */ }
  },
  close() { if (this.state === 'connected') this.send({ t: 'bye' }); this.release(); this.role = null; this.tries = 0; this.state = 'idle'; this.why = ''; },
  send(m) { const c = this.conn; if (c && c.open) { try { c.send(m); } catch (e) { /* the close event follows */ } } },

  /* ---- incoming: check the shape and range of everything ---- */
  receive(m) {
    if (!m || typeof m !== 'object' || typeof m.t !== 'string' || --this.budget < 0) { this.rejected++; return; }
    this.lastHeard = performance.now(); this.got++;
    if (m.t === 'ping') { if (num(m.at, 0, 1e13)) this.send({ t: 'pong', at: m.at }); return; }
    if (m.t === 'pong') { if (num(m.at, 0, 1e13)) this.rtt = clamp(performance.now() - m.at, 0, 5000); return; }
    if (m.t === 'bye') { this.lost(); return; }
    if (this.role === 'host') this.fromGuest(m); else this.fromHost(m);
  },
  fromGuest(m) {
    if (m.t === 'hello') { if (this.state !== 'connecting') return; if (m.v !== PROTOCOL) { this.send({ t: 'version' }); return; } this.send({ t: 'welcome', v: PROTOCOL }); this.ready(); return; }
    const c = Game.mode === 'host' ? Game.chars[1] : null; if (!c || this.state !== 'connected') return;
    if (m.t === 'st') {
      if (!int(m.n, 0, 1e9) || m.n <= this.seqIn || !num(m.x, -22, 22) || !num(m.y, -0.5, 9) || !num(m.z, -15, 15) || !num(m.yw, -7, 7) || !num(m.pt, -1.6, 1.6) || !int(m.f, 0, 31) || !int(m.g, 0, 1) || !int(m.s, 0, 1e6)) { this.rejected++; return; }
      if (!c.alive || m.s !== c.spawnId) return;
      const now = Game.clock, L = c.last || (c.last = { x: c.x, y: c.y, z: c.z, t: now }), dt = clamp(now - L.t, 0, 1), d = Math.hypot(m.x - L.x, m.z - L.z);
      c.slack = Math.min(1.6, (c.slack == null ? 1.6 : c.slack) + CFG.move.walk * 1.15 * dt);   // distance allowance, refilled with time
      if (d > c.slack + 0.05 || m.y - L.y > 1.6 || World.blocked(m.x, m.y + 0.06, m.z, 1, 0.28)) { this.rejected++; if (!(c.fixT > now)) { c.fixT = now + 0.25; this.send({ t: 'fix', x: L.x, y: L.y, z: L.z, s: c.spawnId }); } return; }
      this.seqIn = m.n; c.slack -= d; c.last = { x: m.x, y: m.y, z: m.z, t: now }; this.pushTrail(c, performance.now(), m);
      if (c.gear !== m.g) { c.gear = m.g; c.swapAt = now; }
      c.nyaw = m.yw; c.npitch = m.pt; c.duck = !!(m.f & 1); c.aiming = !!(m.f & 2); c.ground = !!(m.f & 4);
    } else if (m.t === 'rl') {
      if (c.alive && c.netReload == null) { c.netReload = Game.clock + CFG.gear[c.gear].reload * 0.85; c.netReloadGear = c.gear; c.reload = CFG.gear[c.gear].reload; Bus.emit('reload', { c }); }
    } else if (m.t === 'fire') {
      if (!int(m.g, 0, 1) || !num(m.x, -22, 22) || !num(m.y, -0.5, 11) || !num(m.z, -15, 15) || !num(m.dx, -1.01, 1.01) || !num(m.dy, -1.01, 1.01) || !num(m.dz, -1.01, 1.01) || !num(m.r, 0, 2000)) { this.rejected++; return; }
      if (!c.alive || Game.phase !== 'live') return;
      const g = CFG.gear[m.g], now = Game.clock, len = Math.hypot(m.dx, m.dy, m.dz), at = c.last || c;
      if (c.netReload != null && now >= c.netReload) { c.ammo[c.netReloadGear] = CFG.gear[c.netReloadGear].capacity; c.netReload = null; }
      if (c.gear !== m.g) { c.gear = m.g; c.netReload = null; }
      c.fireCredit = Math.min(g.auto ? 3 : 1.25, (c.fireCredit == null ? 1 : c.fireCredit) + (now - (c.fireAt || 0)) / g.cadence); c.fireAt = now;
      if (Math.abs(len - 1) > 0.02 || c.fireCredit < 0.9 || c.ammo[m.g] <= 0 || Math.hypot(m.x - at.x, m.z - at.z) > 1.4 || m.y - at.y < 0.6 || m.y - at.y > 2.4 || !World.clear(at.x, at.y + 1, at.z, m.x, m.y, m.z)) { this.rejected++; return; }
      c.fireCredit -= 1; c.ammo[m.g]--; c.protect = 0; c.stats.shots++; c.loud = 0.4;
      Game.resolveShot(c, m.x, m.y, m.z, m.dx / len, m.dy / len, m.dz / len, Math.min(m.r, 300) / 1000);
    }
  },
  fromHost(m) {
    if (m.t === 'welcome') { if (this.state === 'connecting') this.ready(); return; }
    if (m.t === 'full' || m.t === 'version') { this.fail(m.t); return; }
    if (this.state !== 'connected') return;
    if (m.t === 'start') { if (int(m.seed, 0, 4294967295)) { this.seqIn = -1; this.snaps.length = 0; this.offset = null; App.startNet(m.seed); } return; }
    if (Game.mode !== 'guest') return; const me = Game.chars[1], ho = Game.chars[0], who = i => i === 0 ? ho : i === 1 ? me : null;
    if (m.t === 'ss') {
      if (!int(m.n, 0, 1e9) || m.n <= this.seqIn || !num(m.at, 0, 1e13) || !num(m.x, -22, 22) || !num(m.y, -0.5, 9) || !num(m.z, -15, 15) || !num(m.yw, -7, 7) || !num(m.pt, -1.6, 1.6) || !int(m.f, 0, 31) || !int(m.g, 0, 1) || !num(m.h0, 0, 100) || !num(m.h1, 0, 100) || !num(m.p0, 0, 9) || !num(m.p1, 0, 9) || !num(m.left, 0, 3600) || !int(m.s0, 0, 9999) || !int(m.s1, 0, 9999)) { this.rejected++; return; }
      this.seqIn = m.n; const off = performance.now() - m.at; this.offset = this.offset == null ? off : Math.min(off, lerp(this.offset, off, 0.05));
      this.pushTrail(ho, m.at, m); ho.nyaw = m.yw; ho.npitch = m.pt; ho.duck = !!(m.f & 1); ho.aiming = !!(m.f & 2); ho.ground = !!(m.f & 4); ho.gear = m.g; ho.hp = m.h0; ho.protect = m.p0;
      if (me.alive) { me.hp = m.h1; if (me.protect > 0) me.protect = m.p1; } Game.scores[0] = m.s0; Game.scores[1] = m.s1; if (Math.abs(Game.time - m.left) > 0.25) Game.time = m.left;
    } else if (m.t === 'sp') {
      const c = who(m.w); if (!c || !num(m.x, -22, 22) || !num(m.z, -15, 15) || !num(m.yw, -7, 7) || !int(m.s, 0, 1e6) || !num(m.p, 0, 9)) { this.rejected++; return; }
      Game.place(c, m.x, 0, m.z, m.yw, m.p); c.spawnId = m.s; c.trail = null; Bus.emit('spawn', { c, first: m.s === 1 });
    } else if (m.t === 'fix') { if (me.alive && m.s === me.spawnId && num(m.x, -22, 22) && num(m.y, -0.5, 9) && num(m.z, -15, 15)) { me.x = me.px = m.x; me.y = me.py = m.y; me.z = me.pz = m.z; } }
    else if (m.t === 'f') { if (int(m.g, 0, 1) && num(m.dx, -1.01, 1.01) && num(m.dy, -1.01, 1.01) && num(m.dz, -1.01, 1.01) && num(m.x, -22, 22) && num(m.y, -1, 12) && num(m.z, -15, 15)) { ho.gear = m.g; Game.resolveShot(ho, m.x, m.y, m.z, m.dx, m.dy, m.dz, 0); } else this.rejected++; }
    else if (m.t === 'h') { const c = who(m.w), by = who(m.b); if (c && by && num(m.a, 0, 200) && num(m.h, 0, 100)) { c.hp = m.h; c.hurtAgo = 0; if (by === me) { me.stats.hits++; if (m.c) me.stats.crits++; } Bus.emit('hit', { c, by, amount: m.a, crit: !!m.c }); } }
    else if (m.t === 'x') {
      const c = who(m.w), by = who(m.b); if (!c || !by || !int(m.id, 1, 1e6) || m.id <= Game.elimId) { this.rejected++; return; }
      Game.elimId = m.id; c.alive = false; c.hp = 0; c.respawn = CFG.match.respawn; c.stats.outs++; by.stats.elims++; if (int(m.s0, 0, 9999) && int(m.s1, 0, 9999)) { Game.scores[0] = m.s0; Game.scores[1] = m.s1; }
      Bus.emit('elim', { c, by, crit: !!m.c, id: m.id });
    } else if (m.t === 'rl') Bus.emit('reload', { c: ho });
    else if (m.t === 'over') { if (int(m.s0, 0, 9999) && int(m.s1, 0, 9999)) { Game.scores[0] = m.s0; Game.scores[1] = m.s1; } Game.time = 0; Game.finish(); }
  },

  /* ---- outgoing ---- */
  hook() {
    const H = () => Game.mode === 'host', r = v => Math.round(v * 1000) / 1000;
    Bus.on('spawn', e => { const c = e.c; c.trail = null; c.last = null; c.slack = null; c.netReload = null; c.fireCredit = null; if (H()) this.send({ t: 'sp', w: c.id, x: c.x, z: c.z, yw: c.yaw, s: c.spawnId, p: c.protect }); });
    Bus.on('hit', e => { if (H()) this.send({ t: 'h', w: e.c.id, b: e.by.id, a: e.amount, c: e.crit ? 1 : 0, h: Math.round(e.c.hp) }); });
    Bus.on('elim', e => { if (H()) this.send({ t: 'x', w: e.c.id, b: e.by.id, c: e.crit ? 1 : 0, id: e.id, s0: Game.scores[0], s1: Game.scores[1] }); });
    Bus.on('over', () => { if (H()) this.send({ t: 'over', s0: Game.scores[0], s1: Game.scores[1] }); });
    Bus.on('reload', e => { if (e.c === Game.local && Game.mode !== 'bots') this.send({ t: 'rl' }); });
    Bus.on('fire', e => { if (e.c !== Game.local || Game.mode === 'bots') return; const m = { t: H() ? 'f' : 'fire', g: e.gear, x: r(e.ox), y: r(e.oy), z: r(e.oz), dx: +e.dx.toFixed(5), dy: +e.dy.toFixed(5), dz: +e.dz.toFixed(5) }; if (!H()) { this.sendIn = 0; this.pushState(); m.r = Math.round(clamp(100 + this.rtt, 0, 2000)); } this.send(m); });
  },
  flags(c) { return (c.duck ? 1 : 0) | (c.aiming ? 2 : 0) | (c.ground ? 4 : 0); },
  pushState() {
    const c = Game.local, r = v => Math.round(v * 1000) / 1000; if (!c) return;
    if (Game.mode === 'guest') { if (c.alive) this.send({ t: 'st', n: this.seqOut++, x: r(c.x), y: r(c.y), z: r(c.z), yw: r(c.yaw), pt: r(c.pitch), f: this.flags(c), g: c.gear, s: c.spawnId }); }
    else if (Game.mode === 'host') { const o = Game.chars[1]; this.send({ t: 'ss', n: this.seqOut++, at: Math.round(performance.now()), x: r(c.x), y: r(c.y), z: r(c.z), yw: r(c.yaw), pt: r(c.pitch), f: this.flags(c), g: c.gear, h0: Math.round(c.hp), h1: Math.round(o.hp), p0: r(c.protect), p1: r(o.protect), left: r(Game.time), s0: Game.scores[0], s1: Game.scores[1] }); }
  },
  pushTrail(c, t, m) { if (!c.trail) c.trail = []; c.trail.push({ t, x: m.x, y: m.y, z: m.z }); if (c.trail.length > 24) c.trail.shift(); },
  sample(trail, t, out) {
    const n = trail.length; if (t >= trail[n - 1].t) { const a = trail[n - 1]; out.x = a.x; out.y = a.y; out.z = a.z; return out; }
    for (let i = n - 1; i > 0; i--) { const a = trail[i - 1], b = trail[i]; if (t >= a.t) { const k = (t - a.t) / Math.max(1, b.t - a.t); out.x = lerp(a.x, b.x, k); out.y = lerp(a.y, b.y, k); out.z = lerp(a.z, b.z, k); return out; } }
    const a = trail[0]; out.x = a.x; out.y = a.y; out.z = a.z; return out;
  },
  // Where the host's own character was when the guest pulled the trigger
  rewind(c, sec) { return c.trail && c.trail.length ? this.sample(c.trail, performance.now() - sec * 1000, this.tmp || (this.tmp = { x: 0, y: 0, z: 0 })) : null; },
  step(dt) {                                // once per simulation step
    if (Game.mode !== 'host' && Game.mode !== 'guest' || Game.phase !== 'live') return;
    const o = Game.mode === 'host' ? Game.chars[1] : Game.chars[0], now = performance.now();
    if (o.trail && o.trail.length && o.alive) {
      const p = this.sample(o.trail, (Game.mode === 'guest' && this.offset != null ? now - this.offset : now) - 100, this.tmp2 || (this.tmp2 = { x: 0, y: 0, z: 0 }));
      o.px = o.x; o.py = o.y; o.pz = o.z; const vx = (p.x - o.x) / dt, vz = (p.z - o.z) / dt; o.vx = lerp(o.vx, clamp(vx, -7, 7), 0.25); o.vz = lerp(o.vz, clamp(vz, -7, 7), 0.25); o.x = p.x; o.y = o.eyeY = p.y; o.z = p.z;
      if (o.nyaw != null) { o.yaw = wrapAngle(o.yaw + wrapAngle(o.nyaw - o.yaw) * Math.min(1, dt * 18)); o.pitch = lerp(o.pitch, o.npitch, Math.min(1, dt * 18)); }
    }
    o.eyeH = lerp(o.eyeH, o.duck ? CFG.move.eyeDuck : CFG.move.eyeStand, 0.2);
    if (Game.mode === 'host') { this.pushTrail(Game.local, now, Game.local); if (o.netReload != null && Game.clock >= o.netReload) { o.ammo[o.netReloadGear] = CFG.gear[o.netReloadGear].capacity; o.netReload = null; } if (o.reload > 0) o.reload = Math.max(0, o.reload - dt); }
    this.sendIn -= dt; if (this.sendIn <= 0) { this.sendIn = 1 / clamp(window.NETWORK_CONFIG.sendRateHz, 10, 30); this.pushState(); }
  }
};
