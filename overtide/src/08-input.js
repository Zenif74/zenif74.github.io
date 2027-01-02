/* ===== INPUT ========================================================== */
/* Touch, mouse, keyboard and the test harness all end up in the same three
   calls: press(action, down), steer(x, y) and turn(dx, dy, source).         */
const Input = {
  source: 'mouse', down: {}, mx: 0, mz: 0, aimToggle: false, crouchToggle: false, pulse: {}, stick: null, look: null, buttons: new Map(), keys: new Set(), locked: false, lockFails: 0, drag: false, lastTouch: { t: -1e9, x: 0, y: 0 }, lx: 0, ly: 0, moved: 0, turned: 0, friction: 1,
  active() { return App.state === 'playing' && !App.overlay; },
  setSource(s) { if (this.source === s) return; this.source = s; document.body.classList.toggle('touch', s === 'touch'); this.releaseMoves(); Hud.hint(); },
  press(a, on) {
    if (on && !this.active()) return;
    if (on && !this.down[a]) this.pulse[a] = true; this.down[a] = on; if (on) App.coach('act', a);
  },
  steer(x, z) { const l = Math.hypot(x, z); if (l > 1) { x /= l; z /= l; } this.mx = x; this.mz = z; },
  turn(dx, dy, touch) {
    const c = Game.local; if (!c || !c.alive || !this.active()) return;
    const zoom = Math.tan(App.camera.fov * Math.PI / 360) / Math.tan(CFG.view.fov * Math.PI / 360), k = (touch ? CFG.look.touch * this.friction : CFG.look.mouse) * Settings.data.sens * zoom;
    c.yaw = wrapAngle(c.yaw - dx * k); c.pitch = clamp(c.pitch - dy * k, -CFG.look.pitch, CFG.look.pitch); this.lx += dx * k; this.ly += dy * k; this.turned += Math.abs(dx * k) + Math.abs(dy * k);
  },
  releaseMoves() { this.mx = this.mz = 0; this.stick = null; this.look = null; this.keys.clear(); this.buttons.clear(); this.drag = false; for (const k in this.down) this.down[k] = false; this.pulse = {}; Hud.stick(null); Hud.held(); },
  clear() { this.releaseMoves(); this.aimToggle = this.crouchToggle = false; Hud.held(); },   // pause, blur, rotate, menus
  // Turns the current controls into one command for the simulation
  command(cmd) {
    const d = this.down, p = this.pulse, K = this.keys; let x = this.mx, z = this.mz;
    if (K.size) { const kx = (K.has('KeyD') || K.has('ArrowRight') ? 1 : 0) - (K.has('KeyA') || K.has('ArrowLeft') ? 1 : 0), kz = (K.has('KeyW') || K.has('ArrowUp') ? 1 : 0) - (K.has('KeyS') || K.has('ArrowDown') ? 1 : 0); if (kx || kz) { x = kx; z = kz; } }
    if (p.aimT) this.aimToggle = !this.aimToggle; if (p.crouchT) this.crouchToggle = !this.crouchToggle;
    cmd.mx = x; cmd.mz = z; cmd.fire = !!(d.fire || p.fire); cmd.aim = !!d.aim || this.aimToggle; cmd.crouch = !!d.crouch || this.crouchToggle; cmd.jump = !!p.jump; cmd.reload = !!p.reload;
    if (p.jump && this.crouchToggle) { this.crouchToggle = false; cmd.crouch = false; }
    cmd.gear = p.gear1 ? 0 : p.gear2 ? 1 : p.swap ? 1 - Game.local.gear : -1; this.moved += Math.hypot(x, z) * STEP;
    if (p.aimT || p.crouchT || p.jump) Hud.held(); this.pulse = {};
  },

  bind() {
    const S = $('stage'), stop = e => { if (e.cancelable) e.preventDefault(); };
    // Safari: no scrolling, zooming, callouts or made-up mouse events on the play surface
    for (const t of ['touchstart', 'touchmove', 'touchend']) Track.on(S, t, stop, { passive: false });
    for (const t of ['gesturestart', 'gesturechange', 'dblclick', 'contextmenu', 'selectstart']) Track.on(document, t, e => { if (t === 'contextmenu' || t === 'selectstart' ? !e.target.closest('input') : true) stop(e); }, { passive: false });
    Track.on(document, 'pointerdown', e => { if (e.pointerType !== 'mouse') this.setSource('touch'); }, true); Track.on(S, 'pointerdown', e => this.pDown(e)); Track.on(window, 'pointermove', e => this.pMove(e)); Track.on(window, 'pointerup', e => this.pUp(e)); Track.on(window, 'pointercancel', e => this.pUp(e));
    Track.on(S, 'mousedown', e => this.mDown(e)); Track.on(window, 'mouseup', e => this.mUp(e)); Track.on(window, 'mousemove', e => this.mMove(e));
    Track.on(window, 'keydown', e => this.key(e, true)); Track.on(window, 'keyup', e => this.key(e, false));
    Track.on(S, 'wheel', e => { stop(e); if (!this.active() || this.source === 'touch') return; const n = performance.now(); if (n - (this.wheelAt || 0) > 220) { this.wheelAt = n; this.pulse.swap = true; } }, { passive: false });
    Track.on(window, 'blur', () => { this.clear(); }); Track.on(document, 'pointerlockchange', () => this.lockChange()); Track.on(document, 'pointerlockerror', () => { this.lockFails++; Hud.hint(); });
  },

  /* ---- touch and pen: every finger has one job from landing to lifting ---- */
  pDown(e) {
    if (e.pointerType === 'mouse') return; this.touched(e); this.setSource('touch'); Sound.unlock(); if (!this.active()) return;
    const b = e.target.closest && e.target.closest('[data-act]');
    if (b) { const a = b.dataset.act; if (a === 'pause') return; this.buttons.set(e.pointerId, { a, el: b }); this.press(a, true); Hud.held(); return; }   // touches stay with the element they land on, so no capture call is needed
    if (e.clientX < innerWidth * 0.44 && !this.stick) { this.stick = { id: e.pointerId, x: e.clientX, y: e.clientY }; Hud.stick(this.stick, 0, 0); }
    else if (!this.look) this.look = { id: e.pointerId, x: e.clientX, y: e.clientY };
  },
  pMove(e) {
    if (e.pointerType === 'mouse') return; const s = this.stick, l = this.look;
    if (s && s.id === e.pointerId) {
      const R = 58, dead = 7; let dx = e.clientX - s.x, dy = e.clientY - s.y, d = Math.hypot(dx, dy);
      if (d > R * 1.5) { const k = (d - R * 1.5) / d; s.x += dx * k; s.y += dy * k; dx = e.clientX - s.x; dy = e.clientY - s.y; d = Math.hypot(dx, dy); }   // the base follows a thumb that wanders
      const v = d <= dead ? 0 : Math.min(1, (d - dead) / (R - dead)), u = d || 1; this.steer(dx / u * v, -dy / u * v); const c = Math.min(d, R) / u; Hud.stick(s, dx * c, dy * c);
    } else if (l && l.id === e.pointerId) { this.turn(e.clientX - l.x, e.clientY - l.y, true); l.x = e.clientX; l.y = e.clientY; }
  },
  pUp(e) {
    if (e.pointerType === 'mouse') return; this.touched(e); if (Sound.ctx && Sound.ctx.state !== 'running') Sound.unlock(); const b = this.buttons.get(e.pointerId);
    if (b) { this.buttons.delete(e.pointerId); let other = false; this.buttons.forEach(o => { if (o.a === b.a) other = true; }); if (!other) this.down[b.a] = false; Hud.held(); }
    if (this.stick && this.stick.id === e.pointerId) { this.stick = null; this.steer(0, 0); Hud.stick(null); }
    if (this.look && this.look.id === e.pointerId) this.look = null;
  },
  touched(e) { this.lastTouch.t = performance.now(); this.lastTouch.x = e.clientX; this.lastTouch.y = e.clientY; },
  // A mouse event right where and when a finger was is the browser echoing the touch
  fake(e) { const t = this.lastTouch; return performance.now() - t.t < 900 && Math.hypot(e.clientX - t.x, e.clientY - t.y) < 40; },

  /* ---- mouse and keyboard ---- */
  mDown(e) {
    if (this.fake(e) || e.target.closest('[data-ui]')) return; this.setSource('mouse'); Sound.unlock(); if (!this.active()) return; e.preventDefault();
    if (!this.locked) { if (e.button === 0) { this.drag = true; if (this.lockFails < 3) this.lock(); } else if (e.button === 2) this.press('aim', true); return; }
    if (e.button === 0) this.press('fire', true); else if (e.button === 2) this.press('aim', true);
  },
  mUp(e) { if (this.fake(e)) return; if (e.button === 0) { this.drag = false; if (this.source === 'mouse' && !this.keys.has('KeyF')) this.down.fire = false; } else if (e.button === 2) this.down.aim = false; },
  mMove(e) {
    if (this.fake(e)) return; const dx = e.movementX || 0, dy = e.movementY || 0;
    if (this.locked || this.drag) { if (Math.abs(dx) < 400 && Math.abs(dy) < 400) this.turn(dx, dy, false); }
    if (this.source === 'touch' && Math.abs(dx) + Math.abs(dy) > 3) this.setSource('mouse');
  },
  key(e, on) {
    if (e.target && e.target.tagName === 'INPUT' && e.target.type === 'text') return; const k = e.code;
    if (on && k === 'Escape') { if (!e.repeat) App.escape(); return; }
    if (!this.active()) { this.keys.delete(k); return; }
    const A = { Space: 'jump', KeyR: 'reload', Digit1: 'gear1', Digit2: 'gear2', KeyC: 'crouch', ControlLeft: 'crouch', ControlRight: 'crouch', KeyF: 'fire', KeyQ: 'swap' }[k], M = /^(Key[WASD]|Arrow)/.test(k);
    if (!A && !M) { if (k === 'Tab') { e.preventDefault(); Hud.board(on); } return; }
    if (!(e.metaKey || e.altKey)) e.preventDefault(); if (on) { this.setSource('mouse'); Sound.unlock(); }
    if (M) { if (on) this.keys.add(k); else this.keys.delete(k); } else if (!e.repeat) { if (k === 'KeyF') { if (on) this.keys.add(k); else this.keys.delete(k); } this.press(A, on); }
  },
  lock() {                                  // only ever called from a click or a button
    const el = $('stage'); if (!el.requestPointerLock) this.lockFails = 3; if (this.locked || this.source === 'touch' || !el.requestPointerLock) { Hud.hint(); return; }
    try { const p = el.requestPointerLock(); if (p && p.catch) p.catch(() => { this.lockFails++; Hud.hint(); }); } catch (e) { this.lockFails++; Hud.hint(); }
  },
  unlock() { this.leaving = true; if (document.pointerLockElement) document.exitPointerLock(); else this.leaving = false; },
  lockChange() { const was = this.locked; this.locked = document.pointerLockElement === $('stage'); if (this.locked) { this.lockFails = 0; this.drag = false; } else if (was && !this.leaving && this.active()) App.pause(); this.leaving = false; Hud.hint(); }
};
