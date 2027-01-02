/* ===== MAIN LOOP AND APP STATE ======================================== */
const V = { t0: new THREE.Vector3(), t1: new THREE.Vector3() };
const App = {
  state: 'menu', overlay: null, acc: 0, last: 0, now: 0, fovNow: CFG.view.fov, manual: false, lost: false, raf: 0, rigs: [],
  coachStep: -1, bench: null,

  /* ---- quality: a first guess from the device, then real frame times ---- */
  detect() {
    const n = navigator, ua = n.userAgent, touch = n.maxTouchPoints || 0, ipad = /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && touch > 1);   // iPads say they are Macs
    const weak = ipad || (touch > 0 && /Android|Mobile/.test(ua)) || (n.hardwareConcurrency || 4) <= 2 || (n.deviceMemory || 8) <= 3;
    return { ipad, touch: touch > 0, guess: weak ? 'low' : 'high' };
  },
  setProfile() { const q = Settings.data.quality; this.profile = q === 'auto' ? this.device.guess : q; this.q = CFG.quality[this.profile]; this.stage = 0; this.pace = 1; this.win = []; this.hold = 3; this.applyStage(); },
  applyStage() {
    Fx.limit = this.stage > 0 ? 20 : this.q.particles; if (Arena.decor) Arena.decor.visible = this.stage < 1;
    this.scale = CFG.quality.scales[this.stage]; this.resize();
  },
  resize() {
    const w = innerWidth, h = innerHeight; if (!this.renderer || !w || !h) return; this.ratio = Math.min(window.devicePixelRatio || 1, this.q.maxPixelRatio); const k = this.ratio * this.scale, key = w + 'x' + h + '@' + k;
    if (key !== this.sizeKey) { this.sizeKey = key; this.renderer.setPixelRatio(k); this.renderer.setSize(w, h, false); this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); }
    const upright = h > w && !(w > 900); if (upright !== this.upright) { this.upright = upright; document.body.classList.toggle('upright', upright); if (upright && this.state === 'playing') this.pause(); }
  },
  adapt(ms) {                               // one decision per window of frames, with a cooldown after each change
    if (ms > 250 || this.state !== 'playing' || this.overlay) { this.win.length = 0; this.slow = 0; return; } this.hold -= ms / 1000; this.win.push(ms); if (this.win.length < 30) return;
    let s = 0; for (const v of this.win) s += v; const avg = s / this.win.length; this.win.length = 0; if (this.hold > 0) return;
    const fps = 1000 / avg; this.slow = fps < this.q.floor ? (this.slow || 0) + s / 1000 : 0;
    if (this.slow >= 2 && this.stage < CFG.quality.scales.length - 1) { this.stage++; this.slow = 0; this.hold = 6; this.applyStage(); }
    else if (this.profile === 'low' && this.pace === 1 && fps > 31 && fps < 50) { this.mid = (this.mid || 0) + 1; if (this.mid > 6) { this.pace = 2; this.mid = 0; this.hold = 6; } } else this.mid = 0;   // an even 30 looks smoother than an uneven 40
  },

  init() {
    Settings.load(); this.device = this.detect(); this.stage = 0; this.scale = 1; Hud.colors(); if (this.device.ipad) { Input.source = 'touch'; document.body.classList.add('touch'); }
    Menu.bind(); Menu.sync(); Net.onState = (s, w) => this.netState(s, w);
    Track.on(window, 'resize', () => { this.resize(); }); Track.on(window, 'orientationchange', () => { Input.clear(); this.resize(); });
    Track.on(document, 'visibilitychange', () => this.visible()); Track.on(window, 'pagehide', () => { Net.close(); });
    const q = Settings.data.quality === 'auto' ? this.device.guess : Settings.data.quality; this.q = CFG.quality[q]; this.profile = q;
    try { THREE.ColorManagement.enabled = false; const cv = $('view'); this.renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: q === 'high', powerPreference: 'high-performance', alpha: false, stencil: false }); }
    catch (e) { this.noGl(); return; }
    const R = this.renderer; R.outputColorSpace = THREE.LinearSRGBColorSpace; R.toneMapping = THREE.NoToneMapping; R.shadowMap.enabled = false; R.info.autoReset = true; R.setClearColor(COLORS.fog);
    this.scene = new THREE.Scene(); this.camera = new THREE.PerspectiveCamera(CFG.view.fov, 4 / 3, CFG.view.near, CFG.view.far); this.camera.rotation.order = 'YXZ'; this.scene.add(this.camera);
    Arena.buildMesh(this.scene); Nav.build(); Fx.init(this.scene); Hands.init(this.camera); this.setProfile(); Input.bind(); this.hookFx(); Net.hook();
    Track.on($('view'), 'webglcontextlost', e => { e.preventDefault(); this.lost = true; $('glLost').hidden = false; if (this.state === 'playing') this.pause(); });
    Track.on($('view'), 'webglcontextrestored', () => { this.lost = false; $('glLost').hidden = true; this.sizeKey = ''; this.resize(); });
    this.poseMenu(); Menu.show('home'); if (Settings.data.diag) $('diag').hidden = false;
    Track.loops++; const loop = t => { this.raf = requestAnimationFrame(loop); this.frame(t); }; this.raf = requestAnimationFrame(loop);
    if (QUERY.get('bench') === '1') this.startBench();
  },
  noGl() { $('noGl').hidden = false; Menu.show('home'); document.querySelectorAll('[data-go="play"],[data-go="host"],[data-go="joinForm"]').forEach(b => { b.disabled = true; }); this.q = CFG.quality.low; this.profile = 'none'; },

  /* ---- match flow ---- */
  buildRigs() { this.clearRigs(); for (const c of Game.chars) if (c !== Game.local) this.rigs.push(new Rig(this.scene, c, c.team === Game.local.team ? 'crew' : 'rival')); },
  clearRigs() { for (const r of this.rigs) r.dispose(); this.rigs.length = 0; },
  begin() {                                 // shared by bots, host and guest
    Input.clear(); Hud.reset(); Fx.clear(); if (this.posed) { for (const r of this.posed) r.dispose(); this.posed = null; } this.buildRigs(); this.state = 'playing'; this.overlay = null; this.acc = 0; this.endAt = 0; this.win.length = 0; this.hold = Math.max(this.hold, 2); this.tickAt = 11; Hands.down = 1; Menu.show(null); document.body.classList.add('playing');
    if (Input.wantLock) { Input.wantLock = false; Input.lock(); } Hud.hint(); Sound.horn();
  },
  startBots(o) { o = o || {}; Net.close(); const first = !Settings.data.coached && !o.quiet; Game.start({ mode: 'bots', seed: o.seed == null ? (Math.random() * 4294967296) >>> 0 : o.seed, level: o.level || Settings.data.level, bots: o.bots, intro: first }); this.begin(); if (first) this.startCoach(); else this.endCoach(true); },
  startNet(seed) { Game.start({ mode: Net.role, seed }); this.begin(); this.endCoach(true); },
  hostBegin() { if (Net.role !== 'host' || Net.state !== 'connected') return; const seed = (Math.random() * 4294967296) >>> 0; Net.send({ t: 'start', seed }); Net.seqIn = -1; this.startNet(seed); },
  again() { if (Game.mode === 'host') this.hostBegin(); else if (Game.mode === 'bots') { Input.fromClick(); this.startBots(); } },
  pause() {
    if (this.state !== 'playing' || this.overlay || Game.phase !== 'live') return; this.overlay = 'paused'; Input.clear(); Input.unlock(); Hud.board(false); const net = Game.mode !== 'bots';
    $('pauseNote').textContent = net ? 'The match keeps running for the other player.' : 'Nothing moves until you come back.'; $('pauseTitle').textContent = net ? 'Menu' : 'Paused'; Menu.show('paused'); Hud.hint();
  },
  resume() { if (this.overlay !== 'paused') return; if (this.upright) return; this.overlay = null; Input.clear(); Menu.show(null); this.last = 0; if (Input.source === 'mouse') { Input.lockFails = 0; Input.lock(); } Hud.hint(); },
  escape() { if (this.state === 'playing') { if (this.overlay === 'paused') { if (document.body.dataset.screen === 'paused') this.resume(); else Menu.acts.back(); } else this.pause(); } else if (['settings', 'guide', 'join'].includes(document.body.dataset.screen)) Menu.show('home'); },
  toMenu() { Net.close(); this.leave(); Menu.show('home'); },
  leave() { this.endCoach(true); Input.clear(); Input.unlock(); Game.stop(); this.clearRigs(); Fx.clear(); this.state = 'menu'; this.overlay = null; this.bench = null; document.body.classList.remove('playing'); Hud.hint(); this.poseMenu(); },
  finish() { this.overlay = 'results'; Input.clear(); Input.unlock(); this.endCoach(true); Menu.results(); Menu.show('results'); Hud.hint(); Sound.horn(); },
  netState(s, why) {
    if (this.state === 'playing' && Game.mode !== 'bots') { if (s === 'disconnected') { this.leave(); Menu.show('lobby'); Menu.lobby('disconnected'); } return; }
    Menu.lobby(s, why); if (s === 'connected' || s === 'connecting') Sound.ui();
  },
  visible() {
    if (document.hidden) { Input.clear(); Sound.suspend(); if (Game.mode === 'bots') this.pause(); else if (this.state === 'playing' && !this.hiddenTick) this.hiddenTick = Track.every(200, () => { const t = performance.now(), d = Math.min(1.2, (t - (this.hidAt || t)) / 1000); this.hidAt = t; this.simulate(d, 80); }); this.hidAt = performance.now(); }
    else { Track.clear(this.hiddenTick); this.hiddenTick = null; this.last = 0; if (Sound.ctx) Sound.unlock(); this.sizeKey = ''; this.resize(); }
  },
  applySettings(k) { if (k === 'quality') this.setProfile(); if (k === 'palette' || k === 'reduced') { Hud.colors(); Hands.paint(); for (const r of this.rigs) r.paint(); if (this.posed) for (const r of this.posed) r.paint(); } if (k === 'muted') Sound.volume(); if (k === 'diag') $('diag').hidden = !Settings.data.diag; },

  /* ---- first match: four short prompts that never stop play ---- */
  startCoach() { this.coachStep = 0; Input.moved = Input.turned = 0; this.showCoach(); },
  showCoach() { const t = Input.source === 'touch', L = [t ? 'Put your left thumb down and slide to move' : 'Move with W A S D', t ? 'Drag on the right side to look around' : 'Move the mouse to look around', t ? 'Hold Fire to send pulses' : 'Hold the left button to send pulses', 'Rivals have ' + (Settings.data.palette === 'safe' ? 'a yellow' : 'an orange') + ' wedge. Find one and knock them out']; $('coach').hidden = false; $('coachText').textContent = L[this.coachStep]; $('coachDots').dataset.n = this.coachStep + 1; },
  coach(kind, a) { if (this.coachStep === 2 && kind === 'act' && a === 'fire') this.nextCoach(); if (this.coachStep === 3 && kind === 'elim') this.nextCoach(); },
  nextCoach() { this.coachStep++; this.coachT = 0; Sound.tick(); if (this.coachStep > 3) this.endCoach(); else this.showCoach(); },
  tickCoach(dt) { if (this.coachStep < 0) return; if (this.coachStep === 0 && Input.moved > 0.6) this.nextCoach(); else if (this.coachStep === 1 && Input.turned > 0.7) this.nextCoach(); else if (this.coachStep === 3 && (this.coachT = (this.coachT || 0) + dt) > 9) this.endCoach(); if (this.coachStep >= 0 && this.coachStep < 2) Game.grace = Math.max(Game.grace, 1.5); if (Game.clock > 25) this.endCoach(); },
  endCoach(quiet) { if (!quiet && this.coachStep >= 0) Settings.set('coached', true); this.coachStep = -1; $('coach').hidden = true; },

  /* ---- what the rules announce becomes light, sound and text ---- */
  hookFx() {
    const near = c => { const m = Game.local, dx = c.x - m.x, dz = c.z - m.z, d = Math.hypot(dx, dz), a = wrapAngle(Math.atan2(-dx, -dz) - m.yaw); return { v: clamp(1 - d / 34, 0.04, 1), p: -Math.sin(a) * Math.min(0.8, d / 8) }; };
    const col = c => { const p = PALETTES[Settings.data.palette]; return c.team === Game.local.team ? p.crew : p.rival; };
    Bus.on('fire', e => {
      const me = e.c === Game.local, big = e.gear === 1; let x = e.ox, y = e.oy, z = e.oz;
      if (me) { Hands.kick = 1; const s = Math.sin(e.c.yaw), c = Math.cos(e.c.yaw), r = e.c.aiming ? 0.09 : 0.2; x += c * r + e.dx * 0.9; z += -s * r + e.dz * 0.9; y += e.dy * 0.9 - 0.14; } else { const s = Math.sin(e.c.yaw), c = Math.cos(e.c.yaw); x += c * 0.17 + e.dx * 0.8; z += -s * 0.17 + e.dz * 0.8; y += e.dy * 0.8 - 0.22; }
      Fx.beam(x, y, z, e.x, e.y, e.z, big ? 0xffffff : col(e.c), big ? 0.07 : 0.035, big ? 0.28 : 0.09); if (big) Fx.beam(x, y, z, e.x, e.y, e.z, col(e.c), 0.11, 0.16);
      if (!e.hit && !e.air) Fx.burst(e.x, e.y, e.z, 0xf1f6f2, big ? 9 : 4, 2.2, big ? 0.07 : 0.045, 0.32); const n = me ? { v: 0.8, p: 0 } : near(e.c); Sound.fire(e.gear, n.v, n.p);
    });
    Bus.on('hit', e => { const r = this.rigs.find(r => r.c === e.c); if (r) r.flash = 1; Hud.hit(e); if (e.by === Game.local) { if (e.crit) Sound.crit(); else Sound.hit(); Fx.burst(e.c.x, e.c.y + (e.crit ? 1.7 : 1.15), e.c.z, e.crit ? 0xffd75e : 0xffffff, e.crit ? 9 : 5, 2.6, 0.05, 0.35, 3); } if (e.c === Game.local) Sound.hurt(near(e.by).p); });
    Bus.on('blocked', e => { if (e.by === Game.local) Hud.blocked(); });
    Bus.on('elim', e => { Hud.feed(e); Fx.burst(e.c.x, e.c.y + 1, e.c.z, col(e.c), 20, 3.6, 0.1, 0.7, 4); Fx.burst(e.c.x, e.c.y + 1, e.c.z, 0xffffff, 8, 2.2, 0.06, 0.6, 4); if (e.by === Game.local) { Sound.elim(); this.coach('elim'); } if (e.c === Game.local) { Sound.lost(); Input.clear(); $('downBy').textContent = e.by.name; } });
    Bus.on('spawn', e => { if (Game.local && e.c === Game.local) { Input.aimToggle = Input.crouchToggle = false; if (!e.first) Sound.spawn(); } });
    Bus.on('reload', e => { if (e.c === Game.local) Sound.reload(e.c.gear); }); Bus.on('reloaded', e => { if (e.c === Game.local) Sound.ready2(); }); Bus.on('empty', e => { if (e.c === Game.local) Sound.empty(); }); Bus.on('swap', e => { if (e.c === Game.local) Sound.tick(); });
    Bus.on('foot', e => { const me = e.c === Game.local, n = me ? { v: 0.3, p: 0 } : near(e.c); if (me || n.v > 0.35) Sound.foot((e.hard ? 0.5 : 0.24) * n.v, n.p); });
    Bus.on('over', () => { this.endAt = 1.1; });
  },

  /* ---- time ---- */
  tick() {                                  // one fixed step; the only place the rules advance
    const c = Game.local; if (c && c.kind === 'local') { if (this.overlay || Game.phase !== 'live') { const m = c.cmd; m.mx = m.mz = 0; m.fire = m.aim = m.jump = m.crouch = m.reload = false; m.gear = -1; } else { Input.command(c.cmd); if (this.bench) this.benchInput(c); this.helpAim(c); } }
    Game.step(STEP); Net.step(STEP); this.tickCoach(STEP);
    if (Game.phase === 'live' && Game.time < this.tickAt && Game.time > 0) { this.tickAt = Math.ceil(Game.time) - 1; if (this.tickAt < 10) Sound.tick(); }
  },
  // Touch only: slows the turn a little while the crosshair crosses a visible rival. Optional auto-fire.
  helpAim(c) {
    Input.friction = 1; const S = Settings.data; if (Input.source !== 'touch' || !c.alive || !(S.assist || S.autofire)) return;
    if ((this.helpN = (this.helpN || 0) + 1) % 3) { Input.friction = this.fric || 1; if (this.auto && S.autofire) c.cmd.fire = true; return; }
    this.fric = 1; aimDir(c.yaw, c.pitch, DIR); const ey = c.eyeY + c.eyeH;
    if (S.assist) for (const o of Game.chars) { if (o.team === c.team || !o.alive) continue; const dx = o.x - c.x, dy = o.y + 1.1 - ey, dz = o.z - c.z, d = Math.hypot(dx, dy, dz), dot = (dx * DIR.x + dy * DIR.y + dz * DIR.z) / d; if (dot > 0.5 && Math.acos(Math.min(1, dot)) < 0.75 / d + 0.015 && World.clear(c.x, ey, c.z, o.x, o.y + 1.2, o.z)) { this.fric = 0.55; break; } }
    this.auto = false; if (S.autofire) { const r = Game.trace(c, c.x, ey, c.z, DIR.x, DIR.y, DIR.z, 0); this.auto = !!r.who && r.who.protect <= 0 && !(c.gear === 1 && c.held && c.cool <= 0); if (this.auto) c.cmd.fire = true; }
    Input.friction = this.fric;
  },
  simulate(sec, cap) { this.acc += sec; let n = 0; while (this.acc >= STEP - 1e-9 && n++ < cap) { this.acc -= STEP; this.tick(); } if (this.acc > STEP) this.acc = 0; },
  get running() { return this.state === 'playing' && !this.manual && Game.phase === 'live' && !(Game.mode === 'bots' && this.overlay); },

  frame(t) {
    if (this.pace === 2 && this.last && t - this.last < 29) return; const ms = this.last ? t - this.last : 16.7; this.last = t; const dt = clamp(ms / 1000, 0.0005, 0.1); if (this.lost || document.hidden || !this.renderer) return;
    this.now += dt; this.adapt(ms);
    if (this.running) this.simulate(dt, 7);
    if (this.state === 'playing' && Game.phase === 'over' && this.endAt > 0 && !this.manual && (this.endAt -= dt) <= 0) this.finish();
    if (this.state === 'playing') this.viewPlay(dt); else this.viewMenu(dt);
    this.renderer.render(this.scene, this.camera); this.stats(ms, dt); if (this.bench) this.benchFrame(ms);
  },
  viewPlay(dt) {
    const c = Game.local, cam = this.camera, k = this.running ? clamp(this.acc / STEP, 0, 1) : 1, g = CFG.gear[c.gear], frozen = Game.mode === 'bots' && this.overlay === 'paused';
    const fov = c.aiming ? g.aimFov : CFG.view.fov; this.fovNow = Math.abs(fov - this.fovNow) < 0.1 ? fov : lerp(this.fovNow, fov, Math.min(1, dt * 15)); if (Math.abs(cam.fov - this.fovNow) > 0.01) { cam.fov = this.fovNow; cam.updateProjectionMatrix(); }
    const drop = c.alive ? 0 : Math.min(0.9, (CFG.match.respawn - c.respawn) * 1.6);
    if (this.bench) this.benchCamera(cam); else { cam.position.set(lerp(c.px, c.x, k), lerp(c.pEyeY, c.eyeY, k) + c.eyeH - drop, lerp(c.pz, c.z, k)); cam.rotation.set(c.pitch, c.yaw, 0); }
    for (const r of this.rigs) r.update(frozen ? 0 : dt, k, cam, this.now); Hands.update(frozen ? 0 : dt, this.bench ? null : c, cam, Input.lx, Input.ly); Input.lx = Input.ly = 0; if (!frozen) Fx.update(dt);
    Arena.setTide(1 - Game.time / CFG.match.seconds, this.now, Settings.data.reduced); Arena.sky.position.set(cam.position.x, 0, cam.position.z); Hud.update(dt);
  },
  /* Menu backdrop: the real arena with one player from each crew standing on the Weir */
  poseMenu() {
    if (this.posed || !this.scene) return; const mk = (x, z, yaw, team, gear) => { const c = makeCharacter(0, '', team, 'pose'); Game.place(c, x, 1.5, z, yaw, 0); c.gear = gear; return new Rig(this.scene, c, team ? 'rival' : 'crew'); };
    this.posed = [mk(-2.7, 2.5, 2.9, 0, 0), mk(0.05, 2.2, 2.35, 1, 1)];
  },
  viewMenu(dt) {
    const cam = this.camera, s = Settings.data.reduced ? 0 : Math.sin(this.now * 0.16), a = innerWidth / innerHeight; if (cam.fov !== 42) { cam.fov = this.fovNow = 42; cam.updateProjectionMatrix(); } cam.position.set(-5.0 + s * 0.3, 1.35, 7.7 + s * 0.15); cam.rotation.set(0.2, -0.46 + s * 0.02 + (a > 1.5 ? 0.06 : 0), 0);
    if (this.posed) for (const r of this.posed) { r.update(dt, 1, cam, this.now); r.mark.visible = true; r.up.rotation.y = Settings.data.reduced ? 0 : Math.sin(this.now * 0.9 + r.c.team) * 0.05; } Hands.grp.visible = false; Fx.update(dt); Arena.setTide(0.35 + (Settings.data.reduced ? 0 : Math.sin(this.now * 0.1) * 0.12), this.now, Settings.data.reduced); Arena.sky.position.set(cam.position.x, 0, cam.position.z);
  },
  stats(ms, dt) {
    this.fpsA = this.fpsA ? lerp(this.fpsA, ms, 0.06) : ms; const i = this.renderer.info.render; this.calls = i.calls; this.tris = i.triangles; if (!Settings.data.diag && !this.bench) return; if ((this.dT = (this.dT || 0) + dt) < 0.3) return; this.dT = 0;
    $('diag').textContent = `${Math.round(1000 / this.fpsA)} fps   ${this.fpsA.toFixed(1)} ms\nrender scale ${this.scale} at ${this.ratio}x${this.pace === 2 ? ', even 30' : ''}\n${this.calls} draw calls   ${this.tris} triangles\n${Game.chars.filter(c => c.kind === 'bot').length} bots   ${this.profile} profile` + (this.bench ? `\nbenchmark ${Math.max(0, Math.ceil(this.bench.warm + this.bench.len - this.bench.t))} s left` : '');
  },

  /* ---- repeatable benchmark: fixed seed, bots and camera path, real rendered frames ---- */
  startBench(o) { o = o || {}; Net.close(); this.startBots({ seed: 4242, level: 'steady', bots: 3, quiet: true }); this.bench = { t: 0, warm: o.warm == null ? 5 : o.warm, len: o.seconds || 60, ms: [], calls: 0, tris: 0, maxC: 0, maxT: 0 }; $('diag').hidden = false; Input.unlock(); },
  benchInput(c) { c.protect = 1; c.cmd.mz = 0; },
  benchCamera(cam) { const a = this.bench.t * 0.21, r = 11 + Math.sin(a * 1.7) * 5; cam.position.set(Math.cos(a) * r * 1.35, 1.7 + (Math.sin(a * 0.9) + 1) * 0.7, Math.sin(a) * r * 0.85); cam.rotation.set(-0.04, -a + Math.PI / 2 + Math.sin(a * 2.3) * 0.5, 0); },
  benchFrame(ms) {
    const b = this.bench; if (this.overlay) return; b.t += ms / 1000; if (b.t < b.warm) return; if (ms < 1000) b.ms.push(ms); b.calls += this.calls; b.tris += this.tris; b.maxC = Math.max(b.maxC, this.calls); b.maxT = Math.max(b.maxT, this.tris);
    if (b.t < b.warm + b.len) return; const s = b.ms.slice().sort((x, y) => x - y), n = s.length, sum = s.reduce((x, y) => x + y, 0), R = { device: navigator.userAgent, viewport: innerWidth + ' x ' + innerHeight, pixelRatio: this.ratio, renderScale: this.scale, pace: this.pace, profile: this.profile, bots: 3, seed: 4242, frames: n, seconds: +(sum / 1000).toFixed(1), averageFps: +(1000 * n / sum).toFixed(1), p50ms: +s[n >> 1].toFixed(2), p95ms: +s[Math.floor(n * 0.95)].toFixed(2), averageDrawCalls: Math.round(b.calls / n), maxDrawCalls: b.maxC, averageTriangles: Math.round(b.tris / n), maxTriangles: b.maxT };
    this.benchResult = R; this.leave(); $('diag').hidden = !Settings.data.diag; $('benchOut').textContent = Object.entries(R).map(([k, v]) => k + ': ' + v).join('\n'); Menu.show('benchRes');
  }
};
/* ===== TEST HARNESS: only with ?test=1 ================================ */
if (TEST_MODE) window.__game = {
  describe() { const i = App.renderer ? App.renderer.info : null; return { version: VERSION, state: App.state, overlay: App.overlay, screen: document.body.dataset.screen, phase: Game.phase, mode: Game.mode, map: ARENA.id, players: Game.chars.filter(c => c.kind !== 'bot').length, bots: Game.chars.filter(c => c.kind === 'bot').length, profile: App.profile, stage: App.stage, renderScale: App.scale, pixelRatio: App.ratio, buffer: App.renderer ? [$('view').width, $('view').height] : null, fps: Math.round(1000 / App.fpsA), drawCalls: App.calls, triangles: App.tris, listeners: Track.listeners, timers: Track.timers.size, loops: Track.loops, geometries: i && i.memory.geometries, textures: i && i.memory.textures, programs: i && i.programs.length, sceneObjects: (() => { let n = 0; App.scene.traverse(() => n++); return n; })(), audioVoices: Sound.voices, materials: Mat.all.length, input: Input.source, locked: Input.locked, net: { state: Net.state, role: Net.role, code: Net.code, rtt: Math.round(Net.rtt), rejected: Net.rejected, got: Net.got } }; },
  observe() { const f = c => ({ id: c.id, name: c.name, team: TEAM[c.team], kind: c.kind, x: +c.x.toFixed(3), y: +c.y.toFixed(3), z: +c.z.toFixed(3), yaw: +c.yaw.toFixed(4), pitch: +c.pitch.toFixed(4), hp: Math.round(c.hp), alive: c.alive, respawn: +c.respawn.toFixed(2), protect: +c.protect.toFixed(2), gear: CFG.gear[c.gear].id, ammo: c.ammo.slice(), reload: +c.reload.toFixed(2), duck: c.duck, aiming: c.aiming, ground: c.ground, ai: c.ai ? c.ai.state : undefined, stats: Object.assign({}, c.stats) }); return { time: +Game.time.toFixed(2), clock: +Game.clock.toFixed(2), phase: Game.phase, scores: Game.scores.slice(), elimId: Game.elimId, you: Game.local ? f(Game.local) : null, others: Game.chars.filter(c => c !== Game.local).map(f), input: { mx: +Input.mx.toFixed(3), mz: +Input.mz.toFixed(3), down: Object.keys(Input.down).filter(k => Input.down[k]), friction: Input.friction } }; },
  act(o) { for (const k of ['fire', 'aim', 'crouch', 'jump', 'reload', 'gear1', 'gear2', 'swap']) if (k in o) Input.press(k, !!o[k]); if ('x' in o || 'z' in o) Input.steer(o.x || 0, o.z || 0); },
  look(dx, dy) { Input.turn(dx, dy, false); },
  startMatch(o) { o = o || {}; App.manual = !!o.manual; App.startBots(Object.assign({ seed: 1, quiet: true }, o)); return this.observe(); },
  reset(seed) { return this.startMatch({ seed: seed == null ? 1 : seed, manual: App.manual }); },
  advance(sec) { App.manual = true; for (let i = Math.round(sec / STEP); i > 0 && Game.phase === 'live'; i--) App.tick(); if (Game.phase === 'over' && App.overlay !== 'results') App.finish(); return this.observe(); },
  realtime() { App.manual = false; App.acc = 0; }, place(i, x, z, yaw, y) { const c = Game.chars[i]; c.x = c.px = x; c.z = c.pz = z; c.y = c.py = c.eyeY = c.pEyeY = y || 0; if (yaw != null) c.yaw = yaw; }, hurt(i, n, by) { Game.chars[i].protect = 0; Game.damage(Game.chars[i], Game.chars[by || 0], n, false); }, setTime(s) { Game.time = s; },
  benchmark(o) { App.startBench(o); }, result() { return App.benchResult || null; }, loseContext() { const x = App.renderer.getContext().getExtension('WEBGL_lose_context'); if (!x) return false; this._x = x; x.loseContext(); return true; }, restoreContext() { if (this._x) this._x.restoreContext(); },
  solids: () => Arena.solids.length, blocked: (x, y, z, half) => World.blocked(x, y, z, 1.7, half || 0.35), nav: () => Nav.ok.reduce((a, b) => a + b, 0), spawns: () => Arena.spawns, patrol: () => Arena.patrol.map(p => Nav.walkable(p[0], p[1])), path: (a, b, c, d) => Nav.path(a, b, c, d), netRaw(m) { Net.send(m); }, netLocal(m) { Net.receive(m); }, freeze(v) { App.manual = v; }, pose() { return { cam: App.camera.position.toArray(), fov: App.camera.fov }; }
};
App.init();
