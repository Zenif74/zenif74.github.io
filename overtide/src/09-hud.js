/* ===== HUD AND MENUS ================================================== */
const Hud = {
  cache: {}, numT: 0, hurtI: 0, feedI: 0,
  text(id, v) { if (this.cache[id] !== v) { this.cache[id] = v; $(id).textContent = v; } },
  cls(id, c, on) { const k = id + '.' + c; on = !!on; if (this.cache[k] !== on) { this.cache[k] = on; $(id).classList.toggle(c, on); } },
  css(id, p, v) { const k = id + '/' + p; if (this.cache[k] !== v) { this.cache[k] = v; $(id).style.setProperty(p, v); } },
  pop(el) { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); },
  colors() { const p = PALETTES[Settings.data.palette], s = document.documentElement.style; s.setProperty('--crew', p.crewCss); s.setProperty('--rival', p.rivalCss); document.body.classList.toggle('reduced', Settings.data.reduced); },

  update(dt) {
    const c = Game.local; if (!c) return; const g = CFG.gear[c.gear], t = Math.ceil(Game.time), my = c.team;
    this.text('clock', Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0')); this.cls('tide', 'late', t <= 20); this.css('level', '--h', (100 * (1 - Game.time / CFG.match.seconds)).toFixed(0) + '%');
    this.text('sMine', String(Game.scores[my])); this.text('sTheirs', String(Game.scores[1 - my]));
    const hp = Math.ceil(c.hp); this.text('hp', String(hp)); this.css('hpBar', '--v', hp + '%'); this.cls('vitals', 'low', hp <= 30 && c.alive);
    this.text('ammo', c.reload > 0 ? '…' : String(c.ammo[c.gear])); this.text('cap', '/ ' + g.capacity); this.text('gearName', c.reload > 0 ? 'Reloading' : g.name); this.cls('ammoBox', 'low', c.ammo[c.gear] <= g.capacity * 0.2 && c.reload <= 0);
    this.css('ammoBar', '--v', (100 * (c.reload > 0 ? 1 - c.reload / g.reload : c.ammo[c.gear] / g.capacity)).toFixed(0) + '%'); this.cls('ammoBox', 'busy', c.reload > 0);
    const sp = Math.hypot(c.vx, c.vz) / 5.4, gap = Math.round(4 + ((c.aiming ? g.aimed : g.hip) + c.bloom) * 260 + (c.aiming ? 0 : sp * 3)); this.css('cross', '--g', gap + 'px'); this.cls('cross', 'fine', c.aiming && c.gear === 1); this.cls('cross', 'off', !c.alive);
    this.cls('down', 'on', !c.alive && Game.phase === 'live'); if (!c.alive) this.text('downN', String(Math.max(1, Math.ceil(c.respawn)))); this.cls('safe', 'on', c.alive && c.protect > 0);
    if (this.numT > 0 && (this.numT -= dt) <= 0) { $('dmg').classList.remove('on'); this.sum = 0; }
    if (Game.mode === 'bots') this.text('net', 'Offline — bots enabled'); else this.text('net', performance.now() - Net.lastHeard > 2000 ? 'Waiting for the other player' : 'Room ' + Net.code + ', ' + Math.round(Net.rtt) + ' ms');
  },
  hit(e) {
    const me = Game.local; if (e.by === me) { const m = $('mark'); m.className = e.crit ? 'crit' : ''; this.pop(m); this.sum = (this.numT > 0 ? this.sum || 0 : 0) + e.amount; this.numT = 0.9; const d = $('dmg'); d.textContent = this.sum; d.classList.add('on'); d.classList.toggle('crit', e.crit); }
    if (e.c === me) { const a = $('hurt' + (this.hurtI = (this.hurtI + 1) % 3)); a.style.setProperty('--a', (-wrapAngle(Math.atan2(-(e.by.x - me.x), -(e.by.z - me.z)) - me.yaw) * 57.3).toFixed(0) + 'deg'); this.pop(a); }
  },
  blocked() { const m = $('mark'); m.className = 'shield'; this.pop(m); },
  feed(e) {
    const el = $('feed' + (this.feedI = (this.feedI + 1) % 4)), me = Game.local, side = c => c.team === me.team ? 'crew' : 'rival'; el.textContent = '';
    const s = (t, k) => { const n = document.createElement('b'); n.textContent = t; if (k) n.className = k; el.append(n); }; s(e.by.name, side(e.by)); s(e.crit ? ' clean hit ' : ' took out '); s(e.c.name, side(e.c)); $('feed').prepend(el); this.pop(el);
    if (e.by === me) { const o = $('scored'); o.textContent = e.crit ? 'Clean hit, ' + e.c.name + ' is out' : e.c.name + ' is out'; this.pop(o); }
  },
  note(t) { const o = $('scored'); o.textContent = t; this.pop(o); },
  stick(s, dx, dy) { const el = $('stick'); if (!s) { el.classList.remove('on'); return; } el.classList.add('on'); el.style.transform = `translate(${s.x}px,${s.y}px)`; $('knob').style.transform = `translate(${dx || 0}px,${dy || 0}px)`; },
  held() { const on = new Set(); Input.buttons.forEach(b => on.add(b.el)); document.querySelectorAll('[data-act]').forEach(b => b.classList.toggle('held', on.has(b) || b.dataset.act === 'aimT' && Input.aimToggle || b.dataset.act === 'crouchT' && Input.crouchToggle)); },
  hint() { const show = App.state === 'playing' && !App.overlay && Input.source === 'mouse' && !Input.locked; this.text('hintline', Input.lockFails ? 'Drag to look. F fires, right click aims.' : 'Click to look with the mouse. Or drag to look and press F to fire.'); this.cls('hintline', 'on', show); },
  board(on) { const el = $('board'); el.classList.toggle('on', on && App.state === 'playing'); if (on) el.innerHTML = this.table(); },
  table() {
    const me = Game.local, esc = s => String(s).replace(/[&<>"]/g, ''), row = c => { const k = c.team === me.team ? 'crew' : 'rival', s = c.stats; return `<tr class="${k}${c === me ? ' me' : ''}"><td><i class="sig ${k}"></i>${esc(c.name)}</td><td>${s.elims}</td><td>${s.outs}</td></tr>`; };
    return '<table><thead><tr><th>Player</th><th>Eliminations</th><th>Times out</th></tr></thead><tbody>' + [...Game.chars].sort((a, b) => (a.team === me.team ? 0 : 1) - (b.team === me.team ? 0 : 1) || b.stats.elims - a.stats.elims).map(row).join('') + '</tbody></table>';
  },
  reset() { this.cache = {}; this.numT = 0; this.sum = 0; for (let i = 0; i < 4; i++) { $('feed' + i).classList.remove('pop'); $('feed' + i).textContent = ''; } $('scored').classList.remove('pop'); $('dmg').classList.remove('on'); $('board').classList.remove('on'); }
};

const Menu = {
  show(id) {                                // one screen at a time; null hides them all
    for (const s of document.querySelectorAll('.screen')) { const on = s.id === id; s.hidden = !on; } document.body.dataset.screen = id || ''; if (id) { const f = $(id).querySelector('[data-first]'); if (f && Input.source !== 'touch') f.focus({ preventScroll: true }); }
  },
  bind() {
    Track.on(document, 'click', e => {
      const b = e.target.closest('button,[data-go]'); if (!b) return; Sound.unlock(); if (b.dataset.act && b.dataset.act !== 'pause') return; Sound.ui();
      const a = b.dataset.go; if (a && this.acts[a]) this.acts[a](b); else if (b.dataset.act === 'pause') App.pause(); else if (b.dataset.level) { Settings.set('level', b.dataset.level); this.sync(); } else if (b.dataset.set) { const [k, v] = b.dataset.set.split(':'); Settings.set(k, v === 'flip' ? !Settings.data[k] : v); App.applySettings(k); this.sync(); }
    });
    for (const id of ['sens', 'volume']) Track.on($(id), 'input', e => { Settings.set(id, +e.target.value); if (id === 'volume') Sound.volume(); this.sync(); });
    Track.on($('codeIn'), 'input', e => { e.target.value = Net.cleanCode(e.target.value); $('joinGo').disabled = e.target.value.length !== 5; }); Track.on($('codeIn'), 'keydown', e => { if (e.key === 'Enter' && !$('joinGo').disabled) $('joinGo').click(); });
    // iPad: a tap that started on the play surface must not press a menu button under it, and pause must answer at once
    Track.on($('pauseBtn'), 'pointerup', e => { if (e.pointerType !== 'mouse' && App.state === 'playing') App.pause(); });
  },
  acts: {
    play() { Input.fromClick(); App.startBots(); }, resume() { App.resume(); }, quit() { App.toMenu(); }, again() { App.again(); }, menu() { Menu.show('home'); Net.close(); },
    guide() { Menu.back = App.state === 'playing' ? 'paused' : 'home'; Menu.show('guide'); }, settings() { Menu.back = App.state === 'playing' ? 'paused' : 'home'; Menu.show('settings'); Menu.sync(); }, back() { Menu.show(Menu.back || 'home'); },
    host() { Menu.show('lobby'); Net.host(); }, joinForm() { Menu.show('join'); $('codeIn').value = ''; $('joinGo').disabled = true; if (Input.source !== 'touch') $('codeIn').focus(); }, join() { const c = $('codeIn').value; $('codeIn').blur(); Menu.show('lobby'); Net.join(c); },
    cancel() { Net.close(); Menu.show('home'); }, retry() { if (Net.role === 'guest') Menu.acts.joinForm(); else { Menu.show('lobby'); Net.host(); } }, begin() { Input.fromClick(); App.hostBegin(); }, skip() { App.endCoach(); }, bench() { App.startBench(); }
  },
  lobby(state, why) {
    const host = Net.role === 'host', T = { creating: 'Creating room', waiting: 'Waiting for player', connecting: 'Connecting', connected: 'Connected', failed: 'Connection failed', disconnected: 'Disconnected' };
    $('lobTitle').textContent = T[state] || ''; $('lobby').dataset.state = state;
    $('lobText').textContent = state === 'creating' ? 'Asking the connection service for a room.' : state === 'waiting' ? 'Tell the other player this code. They choose Join room and type it in.' : state === 'connecting' ? (host ? 'Someone is joining.' : 'Looking for room ' + Net.code + '.') : state === 'connected' ? (host ? 'The other player is here. Start when you are both ready.' : 'You are in. The host starts the match.') : state === 'disconnected' ? 'The other player left or the connection dropped.' : why;
    $('lobCode').textContent = host && Net.code && state !== 'failed' && state !== 'disconnected' ? Net.code : ''; $('lobStart').hidden = !(host && state === 'connected'); const bad = state === 'failed' || state === 'disconnected'; $('lobRetry').hidden = $('lobBots').hidden = !bad; $('lobCancel').textContent = bad ? 'Back to menu' : 'Cancel';
  },
  sync() {
    const s = Settings.data; document.querySelectorAll('[data-level]').forEach(b => b.setAttribute('aria-pressed', b.dataset.level === s.level));
    document.querySelectorAll('[data-set]').forEach(b => { const [k, v] = b.dataset.set.split(':'), on = v === 'flip' ? s[k] : s[k] === v; b.setAttribute('aria-pressed', !!on); if (v === 'flip') b.textContent = on ? 'On' : 'Off'; });
    $('sens').value = s.sens; $('sensV').textContent = s.sens.toFixed(1); $('volume').value = s.volume; $('volumeV').textContent = Math.round(s.volume * 100) + '%';
    $('levelNote').textContent = { calm: 'Bots take their time. Good for a first match.', steady: 'Bots react at a fair pace.', sharp: 'Bots are quick and accurate.' }[s.level];
  },
  results() {
    const c = Game.local, s = c.stats, m = Game.scores[c.team], t = Game.scores[1 - c.team], acc = s.shots ? Math.round(100 * s.hits / s.shots) : 0;
    $('resTitle').textContent = m > t ? 'Crest holds the lock' : m < t ? 'Surge takes the lock' : 'Level tide. It’s a draw';
    $('resMine').textContent = m; $('resTheirs').textContent = t; $('resElims').textContent = s.elims; $('resOuts').textContent = s.outs; $('resAcc').textContent = acc + '%'; $('resCrits').textContent = s.crits;
    $('resTip').textContent = !s.shots ? 'Next time, hold Fire when the crosshair is over an orange wedge.' : acc < 18 ? 'Try Aim before firing. It narrows the spread a lot.' : s.outs > s.elims + 2 ? 'Use the low walls: crouch to recover, and health returns after 5 seconds.' : s.crits === 0 ? 'Solid aim. Lift the crosshair to the helmet for clean hits worth more.' : acc >= 40 ? 'Very steady aim. A higher bot level would suit you.' : 'Good balance of moving and firing. The Weir ramps give you the high ground.';
    if (Settings.data.palette === 'safe') $('resTip').textContent = $('resTip').textContent.replace('an orange', 'a yellow'); $('resBoard').innerHTML = Hud.table(); const net = Game.mode !== 'bots'; $('resAgain').textContent = net ? (Game.mode === 'host' ? 'Play again' : 'Waiting for the host') : 'Play again'; $('resAgain').disabled = Game.mode === 'guest';
  }
};
Input.fromClick = function () { if (this.source === 'mouse') { this.lockFails = 0; this.wantLock = true; } };
