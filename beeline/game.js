'use strict';
/*
 * BEELINE. A bee circles a flower; a tap sends it straight ahead. Reach the next flower before the petals run out.
 * One round is one day: three bees, or three minutes, whichever ends first.
 *
 * World axes: "a" runs along the meadow and "c" across it. Landscape shows a to the right, portrait shows it upwards,
 * so turning the iPad in the middle of a round only changes the view.
 * Written for 2 GB iPads: nothing is allocated per frame, all pictures come from one small atlas, and there is no blur or shadow.
 */
(function () {
  const TAU = Math.PI * 2;
  const DAY = 180;              // seconds in a round
  const BEES = 3;
  const PETALS = 8;
  const MAX_DPR = 1.5;
  const VIEW_ACROSS = 660, VIEW_ALONG = 880; // world units that always fit on the screen
  const SLOW_FRAME = 24;        // ms; a steady average above this lowers the quality
  const INK = '#27183f', HONEY = '#ffc61a', CREAM = '#fffaf0';

  const $ = function (id) { return document.getElementById(id); };
  const canvas = $('game'), ctx = canvas.getContext('2d', { alpha: false });
  const ui = { score: $('score'), bees: $('bees'), sun: $('sun'), mute: $('mute'), why: $('why'), final: $('final'), best: $('best') };
  const calm = !!window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------------------------------------------------------------- pictures: one 640 x 256 atlas, drawn once
  const CELL = 128, COLS = 5;
  const DISC = 4, SPENT = 5, BEE = 6, WING = 7, WASP = 8, TUFT = 9; // cells 0 to 3 are petals
  const PETAL_COLOURS = ['#fffaf0', '#ff6f61', '#e64fa0', '#7a6cf0'];
  const atlas = document.createElement('canvas');
  atlas.width = CELL * COLS; atlas.height = CELL * 2;

  function drawAtlas() {
    const g = atlas.getContext('2d');
    const cell = function (n) { g.setTransform(1, 0, 0, 1, (n % COLS) * CELL + 64, Math.floor(n / COLS) * CELL + 64); };
    const oval = function (x, y, rx, ry, fill) { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fillStyle = fill; g.fill(); };
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, atlas.width, atlas.height);
    g.lineCap = g.lineJoin = 'round';
    for (let i = 0; i < 4; i++) {
      cell(i);
      oval(0, 0, 60, 60, PETAL_COLOURS[i]);
      g.strokeStyle = 'rgba(39,24,63,.16)'; g.lineWidth = 5;
      g.beginPath(); g.moveTo(-50, 0); g.lineTo(14, 0); g.stroke();
    }
    cell(DISC); oval(0, 0, 60, 60, INK); oval(0, 0, 50, 50, HONEY);
    g.fillStyle = '#c98500';
    for (let i = 0; i < 12; i++) { const r = i < 4 ? 14 : 33, t = i < 4 ? i * TAU / 4 : i * TAU / 8; g.beginPath(); g.arc(Math.cos(t) * r, Math.sin(t) * r, 5, 0, TAU); g.fill(); }
    cell(SPENT); oval(0, 0, 44, 44, 'rgba(39,24,63,.35)');
    const insect = function (body, long, pointed) {
      g.strokeStyle = INK; g.lineWidth = 5;
      g.beginPath(); g.moveTo(40, -8); g.quadraticCurveTo(52, -20, 58, -18); g.moveTo(40, 8); g.quadraticCurveTo(52, 20, 58, 18); g.stroke();
      if (pointed) { g.beginPath(); g.moveTo(-61, 0); g.lineTo(-30, -14); g.lineTo(-30, 14); g.fillStyle = INK; g.fill(); }
      oval(0, 0, long, 32, INK);
      g.save(); g.beginPath(); g.ellipse(0, 0, long - 6, 26, 0, 0, TAU); g.clip();
      g.fillStyle = body; g.fillRect(-60, -40, 120, 80);
      g.fillStyle = INK; g.fillRect(-30, -40, 12, 80); g.fillRect(-6, -40, 12, 80); g.fillRect(20, -40, 40, 80);
      g.restore();
      oval(36, -11, 5, 5, CREAM); oval(36, 11, 5, 5, CREAM);
    };
    cell(BEE); insect(HONEY, 48, false);
    cell(WASP); insect('#ff3b30', 46, true);
    cell(WING); oval(0, 0, 58, 30, 'rgba(255,250,240,.85)');
    cell(TUFT); g.strokeStyle = 'rgba(39,24,63,.2)'; g.lineWidth = 9;
    g.beginPath(); g.moveTo(0, 30); g.lineTo(0, -34); g.moveTo(-12, 30); g.quadraticCurveTo(-16, 0, -36, -16); g.moveTo(12, 30); g.quadraticCurveTo(16, 0, 36, -16); g.stroke();
  }

  // The meadow from morning to dusk, mixed once.
  const SHADES = 64, ground = [], stripe = [];
  (function () {
    const stops = [[121, 194, 103], [96, 184, 98], [214, 160, 62], [196, 92, 74], [74, 62, 122]];
    for (let i = 0; i < SHADES; i++) {
      const p = i / (SHADES - 1) * (stops.length - 1), k = Math.min(stops.length - 2, Math.floor(p)), f = p - k;
      const m = function (n, dim) { return Math.round((stops[k][n] + (stops[k + 1][n] - stops[k][n]) * f) * dim); };
      ground.push('rgb(' + m(0, 1) + ',' + m(1, 1) + ',' + m(2, 1) + ')');
      stripe.push('rgb(' + m(0, 0.94) + ',' + m(1, 0.94) + ',' + m(2, 0.94) + ')');
    }
  })();

  // ---------------------------------------------------------------- sound: synthesised, and the game never waits for it
  let audio = null, master = null, sound = true;
  function unlockAudio() { // iOS lets sound start only at the end of a touch
    if (!sound || state === 'paused') return;
    try {
      if (!audio) {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) return;
        audio = new Audio(); master = audio.createGain(); master.gain.value = 0.22; master.connect(audio.destination);
      }
      if (audio.state !== 'running') quiet(audio.resume());
    } catch (e) { audio = null; }
  }
  function quiet(promise) { if (promise && promise.catch) promise.catch(function () {}); }
  function sleepAudio() { if (audio && audio.state === 'running') quiet(audio.suspend()); }
  function tone(from, to, seconds, type, volume, delay) {
    if (!sound || !audio || audio.state !== 'running' || state === 'menu') return;
    const t = audio.currentTime + (delay || 0), o = audio.createOscillator(), g = audio.createGain();
    o.type = type; o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(to, t + seconds);
    g.gain.setValueAtTime(volume, t); g.gain.exponentialRampToValueAtTime(0.001, t + seconds);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + seconds + 0.02);
    o.onended = function () { o.disconnect(); g.disconnect(); };
  }
  const SCALE = [523, 587, 659, 784, 880, 1047, 1175, 1319];

  // ---------------------------------------------------------------- state
  let state = 'menu';           // menu, play, paused, over. The menu plays itself.
  let score = 0, best = 0, bees = BEES, day = 0, streak = 0, shownSecond = -1;
  let clock = 0, cam = 0, overAt = 0;

  const FLOWERS = 8, flowers = []; // a ring: flower number n lives at n % FLOWERS
  for (let i = 0; i < FLOWERS; i++) flowers.push({ n: 0, a: 0, c: 0, home: 0, sway: 0, phase: 0, r: 0, spin: 0, speed: 0, life: 1, left: 1, colour: 0, turn: 0, done: false, wasp: false, waspA: 0, waspC: 0 });
  let current = 0, made = 0;

  const bee = { mode: 'orbit', a: 0, c: 0, angle: 0, dir: 1, va: 0, vc: 0, flown: 0, wait: 0, turn: 0, since: 0 };

  const TRAIL = 36, trailA = new Float32Array(TRAIL), trailC = new Float32Array(TRAIL);
  let trailHead = 0, trailCount = 0, trailLastA = 0, trailLastC = 0;

  const PARTICLES = 64, pa = new Float32Array(PARTICLES), pc = new Float32Array(PARTICLES), pva = new Float32Array(PARTICLES), pvc = new Float32Array(PARTICLES);
  const pLife = new Float32Array(PARTICLES), pSize = new Float32Array(PARTICLES), pTurn = new Float32Array(PARTICLES), pKind = new Uint8Array(PARTICLES);
  let nextParticle = 0;

  const WORDS = 4, words = [];
  for (let i = 0; i < WORDS; i++) words.push({ text: '', a: 0, c: 0, life: 0 });
  let nextWord = 0;

  // ---------------------------------------------------------------- quality: only ever goes down, so it cannot flicker
  let quality = calm ? 1 : 0, average = 16.7, slowFor = 0;
  const particleLimit = [PARTICLES, 24, 8];
  function watchSpeed(ms) {
    if (quality === 2 || ms > 250) return;
    average += (ms - average) * 0.08;
    slowFor = average > SLOW_FRAME ? slowFor + ms : 0;
    if (slowFor > 1500) { quality++; slowFor = 0; average = 16.7; if (quality === 2) resize(true); }
  }

  // ---------------------------------------------------------------- screen
  let W = 1, H = 1, S = 1, portrait = false, lead = 0, viewAlong = 0, viewAcross = 0;
  let cssW = 0, cssH = 0, lastDpr = 0;
  let m0 = 1, m1 = 0, m2 = 0, m3 = 1, m4 = 0, m5 = 0; // the camera, as a canvas transform
  function resize(force) {
    const w = Math.max(1, canvas.clientWidth), h = Math.max(1, canvas.clientHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, quality === 2 ? 1 : MAX_DPR);
    if (force !== true && w === cssW && h === cssH && dpr === lastDpr) return;
    cssW = w; cssH = h; lastDpr = dpr;
    W = canvas.width = Math.round(w * dpr); H = canvas.height = Math.round(h * dpr);
    portrait = H > W;
    const long = portrait ? H : W, short = portrait ? W : H;
    S = Math.min(short / VIEW_ACROSS, long / VIEW_ALONG);
    viewAlong = long / S; viewAcross = short / S;
    lead = viewAlong * 0.3;
    if (!running) render(); // setting the size clears a canvas
  }
  function aim() {
    if (portrait) { m0 = 0; m1 = -S; m2 = S; m3 = 0; m4 = W / 2; m5 = H + S * (cam - lead); }
    else { m0 = S; m1 = 0; m2 = 0; m3 = S; m4 = S * (lead - cam); m5 = H / 2; }
  }
  function sprite(n, a, c, turn, along, across) {
    const cos = Math.cos(turn), sin = Math.sin(turn);
    const x0 = cos * along / CELL, x1 = sin * along / CELL, y0 = -sin * across / CELL, y1 = cos * across / CELL;
    ctx.setTransform(m0 * x0 + m2 * x1, m1 * x0 + m3 * x1, m0 * y0 + m2 * y1, m1 * y0 + m3 * y1, m0 * a + m2 * c + m4, m1 * a + m3 * c + m5);
    ctx.drawImage(atlas, (n % COLS) * CELL, n >= COLS ? CELL : 0, CELL, CELL, -64, -64, CELL, CELL);
  }

  // ---------------------------------------------------------------- the meadow
  function addFlower() {
    const n = made++, f = flowers[n % FLOWERS], before = n ? flowers[(n - 1) % FLOWERS] : null;
    const k = state === 'menu' ? 0 : Math.min(1, n / 60); // difficulty: full after 60 flowers
    f.n = n; f.r = 88 - 24 * k; f.spin = 2.4 + 1.1 * k; f.speed = 680 + 140 * k; f.life = 7.5 - 3.8 * k; f.left = f.life;
    f.colour = before ? (before.colour + 1 + Math.floor(Math.random() * 3)) % 4 : 0;
    f.turn = Math.random() * TAU; f.phase = Math.random() * TAU; f.done = false; f.wasp = false; f.sway = 0;
    if (!before) { f.a = 0; f.c = f.home = 0; return; }
    f.a = before.a + 235 + Math.random() * (40 + 40 * k);
    const wide = state === 'menu' ? 60 : 165; // the menu's demo stays clear of its words
    const step = Math.min(wide, 55 + Math.random() * 110) * (Math.random() < 0.5 ? -1 : 1);
    f.home = before.home + step;
    if (Math.abs(f.home) > wide) f.home = before.home - step;
    if (k > 0 && n > 9 && n % 4 === 1) { f.sway = 35 + 25 * k; f.home = Math.max(-110, Math.min(110, f.home)); }
    f.c = f.home + f.sway * Math.sin(f.phase);
    if (k > 0 && n > 15 && !f.sway && !before.sway && Math.random() < 0.4) { before.wasp = true; before.waspA = (before.a + f.a) / 2; before.waspC = (before.c + f.c) / 2; }
  }
  function waspAt(f) { return f.waspC + 105 * Math.sin(clock * 1.9 + f.phase); }

  function reset() {
    score = 0; bees = BEES; day = 0; streak = 0; shownSecond = -1; made = 0; current = 0;
    for (let i = 0; i < FLOWERS - 2; i++) addFlower();
    pLife.fill(0); trailCount = 0;
    for (let i = 0; i < WORDS; i++) words[i].life = 0;
    perch(); cam = 0;
    showScore(); showBees(); ui.sun.style.transform = 'translateX(0)';
  }
  function perch() { // put a bee on the current flower
    const f = flowers[current % FLOWERS];
    f.left = f.life; f.done = false;
    bee.mode = 'orbit'; bee.angle = Math.PI; bee.dir = 1; bee.since = 0; bee.turn = -Math.PI / 2;
    orbit(f); trailCount = 0;
  }
  function orbit(f) { bee.a = f.a + Math.cos(bee.angle) * f.r; bee.c = f.c + Math.sin(bee.angle) * f.r; }

  // ---------------------------------------------------------------- effects
  function puff(kind, a, c, count, speed, size) {
    const limit = particleLimit[quality];
    if (quality) count = Math.ceil(count / (quality * 2));
    for (let i = 0; i < count; i++) {
      const p = nextParticle = (nextParticle + 1) % limit, t = Math.random() * TAU, v = speed * (0.4 + Math.random() * 0.6);
      pa[p] = a; pc[p] = c; pva[p] = Math.cos(t) * v; pvc[p] = Math.sin(t) * v;
      pLife[p] = 0.7 + Math.random() * 0.3; pSize[p] = size; pTurn[p] = t; pKind[p] = kind;
    }
  }
  function say(text, a, c) { const w = words[nextWord = (nextWord + 1) % WORDS]; w.text = text; w.a = a; w.c = c; w.life = 1; }

  // ---------------------------------------------------------------- play
  function launch() {
    const f = flowers[current % FLOWERS];
    bee.va = -Math.sin(bee.angle) * bee.dir * f.speed; bee.vc = Math.cos(bee.angle) * bee.dir * f.speed;
    bee.mode = 'fly'; bee.flown = 0;
    tone(320, 640, 0.11, 'triangle', 0.6);
  }
  function land(f, a, c) {
    const speed = Math.sqrt(bee.va * bee.va + bee.vc * bee.vc), cross = (a * bee.vc - c * bee.va) / speed;
    const straight = Math.abs(cross) < f.r * 0.3, skipped = f.n - current - 1;
    for (let n = current; n < f.n; n++) { const old = flowers[n % FLOWERS]; if (!old.done) { old.done = true; if (n === current) puff(old.colour, old.a, old.c, 8, 170, 30); } }
    current = f.n;
    while (made < current + FLOWERS - 2) addFlower();
    bee.mode = 'orbit'; bee.angle = Math.atan2(c, a); bee.dir = cross >= 0 ? 1 : -1; bee.since = 0;
    orbit(f);
    let points = 10 + skipped * 20;
    if (straight) { streak++; points += 10 * Math.min(streak, 5); } else streak = 0;
    say(straight ? 'Beeline! +' + points : '+' + points, f.a, f.c);
    puff(4, bee.a, bee.c, straight ? 14 : 5, straight ? 260 : 150, straight ? 13 : 9);
    const note = SCALE[Math.min(streak, SCALE.length - 1)];
    tone(note, note, 0.16, 'triangle', 0.7);
    if (straight) tone(note * 1.5, note * 1.5, 0.22, 'sine', 0.5, 0.07);
    if (state === 'play') { score += points; showScore(); }
  }
  function lose(text) {
    bee.mode = 'lost'; bee.wait = 0.75; streak = 0;
    say(text, Math.max(cam - lead + 90, Math.min(cam - lead + viewAlong - 90, bee.a)), Math.max(-viewAcross / 2 + 110, Math.min(viewAcross / 2 - 110, bee.c)));
    tone(300, 70, 0.4, 'sawtooth', 0.35);
    if (state === 'play') { bees--; showBees(); }
  }
  function finish(sunset) {
    if (sunset) { score += bees * 100; }
    state = 'over'; overAt = performance.now();
    const record = score > best;
    best = Math.max(best, score);
    ui.why.textContent = sunset ? 'You lasted until sunset! +' + bees * 100 : 'Out of bees';
    ui.final.textContent = score;
    ui.best.textContent = record ? 'New best score' : 'Best score ' + best;
    document.body.dataset.state = state;
    if (sunset) for (let i = 0; i < 5; i++) tone(SCALE[i], SCALE[i], 0.3, 'triangle', 0.6, i * 0.1);
    else { tone(392, 392, 0.2, 'triangle', 0.6, 0.2); tone(262, 262, 0.4, 'triangle', 0.6, 0.4); }
  }

  // How far to the side of flower f the bee would pass if it flew now, or a large number when it points away.
  function missBy(f, da, dc) {
    const a = f.a - bee.a, c = f.c - bee.c;
    return a * da + c * dc > 0 ? Math.abs(a * dc - c * da) : 1e6;
  }

  function step(dt) {
    clock += dt; bee.since += dt;
    for (let i = 0; i < FLOWERS; i++) { const f = flowers[i]; if (f.sway) f.c = f.home + f.sway * Math.sin(clock * 1.1 + f.phase); }
    const f = flowers[current % FLOWERS];
    if (bee.mode === 'orbit') {
      bee.angle += bee.dir * f.spin * dt; orbit(f);
      const before = Math.ceil(f.left / f.life * PETALS);
      f.left -= dt;
      const now = Math.ceil(f.left / f.life * PETALS);
      if (now < before) {
        const t = f.turn + now * TAU / PETALS;
        puff(f.colour, f.a + Math.cos(t) * f.r * 0.6, f.c + Math.sin(t) * f.r * 0.6, 1, 60, 34);
        if (now > 0 && now < 4) tone(760, 700, 0.06, 'square', 0.18);
      }
      if (f.left <= 0) lose('No petals left');
      else if (state === 'menu' && bee.since > 0.5 && missBy(flowers[(current + 1) % FLOWERS], -Math.sin(bee.angle) * bee.dir, Math.cos(bee.angle) * bee.dir) < f.r * 0.15) launch();
    } else if (bee.mode === 'fly') {
      bee.a += bee.va * dt; bee.c += bee.vc * dt; bee.flown += f.speed * dt;
      if (f.wasp) {
        const a = bee.a - f.waspA, c = bee.c - waspAt(f);
        if (a * a + c * c < 34 * 34) { lose('Wasp!'); return; }
      }
      for (let n = current + 1; n < current + 4; n++) {
        const next = flowers[n % FLOWERS], a = bee.a - next.a, c = bee.c - next.c;
        if (a * a + c * c <= next.r * next.r) { land(next, a, c); return; }
      }
      if (bee.flown > 640 || Math.abs(bee.c) > viewAcross / 2 + 30 || bee.a < cam - lead - 30) lose('Missed');
    } else {
      bee.wait -= dt;
      if (bee.wait <= 0) { if (state === 'play' && bees <= 0) finish(false); else perch(); }
    }
  }

  function update(dt) {
    const parts = Math.ceil(dt * 120); // small steps, so a slow frame cannot carry the bee through a flower
    for (let i = 0; i < parts && state !== 'over'; i++) step(dt / parts);
    if (state === 'play') {
      day = Math.min(DAY, day + dt);
      const second = Math.floor(day);
      if (second !== shownSecond) { shownSecond = second; ui.sun.style.transform = 'translateX(' + (day / DAY * 100).toFixed(1) + '%)'; }
      if (day >= DAY && bee.mode === 'orbit') finish(true); // a bee in the air may land first
    }
    const f = flowers[current % FLOWERS], target = bee.mode === 'fly' ? Math.max(f.a, bee.a - 60) : f.a;
    cam += (target - cam) * (1 - Math.exp(-6 * dt));

    if (bee.mode !== 'lost') {
      const heading = bee.mode === 'fly' ? Math.atan2(bee.vc, bee.va) : bee.angle + bee.dir * Math.PI / 2;
      let d = (heading - bee.turn) % TAU; if (d > Math.PI) d -= TAU; else if (d < -Math.PI) d += TAU;
      bee.turn += d * (1 - Math.exp(-24 * dt));
      const a = bee.a - trailLastA, c = bee.c - trailLastC;
      if (a * a + c * c > 17 * 17) { trailLastA = trailA[trailHead] = bee.a; trailLastC = trailC[trailHead] = bee.c; trailHead = (trailHead + 1) % TRAIL; if (trailCount < TRAIL) trailCount++; }
    } else { bee.turn += 14 * dt; bee.a += bee.va * 0.12 * dt; }
    const drag = Math.exp(-2.2 * dt);
    for (let i = 0; i < PARTICLES; i++) if (pLife[i] > 0) { pLife[i] -= dt * 1.3; pa[i] += pva[i] * dt; pc[i] += pvc[i] * dt; pva[i] *= drag; pvc[i] *= drag; pTurn[i] += 2.5 * dt; }
    for (let i = 0; i < WORDS; i++) if (words[i].life > 0) words[i].life -= dt * 0.95;
  }

  // ---------------------------------------------------------------- drawing
  function drawFlower(f, now) {
    if (f.done) { sprite(SPENT, f.a, f.c, 0, f.r, f.r); return; }
    const petals = f.left / f.life * PETALS;
    for (let i = 0; i < PETALS; i++) {
      const part = Math.min(1, petals - i);
      if (part <= 0) break;
      const t = f.turn + i * TAU / PETALS, size = 0.45 + 0.55 * part, along = f.r * 0.62 * size;
      sprite(f.colour, f.a + Math.cos(t) * (f.r * 0.24 + along / 2), f.c + Math.sin(t) * (f.r * 0.24 + along / 2), t, along, f.r * 0.44 * size);
    }
    const pulse = now && petals < 3 ? 1 + 0.12 * Math.sin(clock * 16) : 1;
    sprite(DISC, f.a, f.c, f.turn, f.r * 0.62 * pulse, f.r * 0.62 * pulse);
  }

  function render() {
    aim();
    const shade = state === 'menu' ? 0 : Math.min(SHADES - 1, Math.floor(day / DAY * SHADES));
    const from = cam - lead, to = from + viewAlong;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
    ctx.fillStyle = ground[shade]; ctx.fillRect(0, 0, W, H);
    if (quality < 2) {
      ctx.setTransform(m0, m1, m2, m3, m4, m5);
      ctx.fillStyle = stripe[shade];
      for (let a = Math.floor(from / 280) * 280; a < to; a += 280) ctx.fillRect(a, -viewAcross / 2 - 2, 140, viewAcross + 4);
    }
    if (quality === 0) for (let i = Math.floor(from / 90); i * 90 < to + 40; i++) {
      const h = Math.abs(Math.sin(i * 127.1) * 43758.5) % 1; // the same tuft in the same place, without storing any
      sprite(TUFT, i * 90 + h * 50, (h * 7 % 1 - 0.5) * viewAcross, portrait ? Math.PI / 2 : 0, 30, 30);
    }
    for (let n = Math.max(0, made - FLOWERS); n < made; n++) { const f = flowers[n % FLOWERS]; if (f.a > from - 100 && f.a < to + 100) drawFlower(f, n === current); }

    ctx.setTransform(m0, m1, m2, m3, m4, m5);
    if (quality < 2 && trailCount) {
      ctx.fillStyle = CREAM; ctx.beginPath();
      for (let i = 2; i < trailCount; i++) { const p = (trailHead - 1 - i + TRAIL * 2) % TRAIL, r = 4.2 * (1 - i / TRAIL); ctx.moveTo(trailA[p] + r, trailC[p]); ctx.arc(trailA[p], trailC[p], r, 0, TAU); }
      ctx.fill();
    }
    if (bee.mode === 'orbit') { // the way the bee would fly; it lights up on the first flowers when a tap would land
      const f = flowers[current % FLOWERS], da = -Math.sin(bee.angle) * bee.dir, dc = Math.cos(bee.angle) * bee.dir;
      const next = flowers[(current + 1) % FLOWERS], hit = current < 4 && missBy(next, da, dc) < next.r * 0.9, reach = hit ? 150 : 95;
      ctx.lineCap = 'round'; ctx.lineWidth = hit ? 13 : 7; ctx.strokeStyle = hit ? HONEY : day > DAY * 0.7 ? CREAM : INK; // ink is lost on the dusk
      ctx.beginPath(); ctx.moveTo(bee.a + da * 40, bee.c + dc * 40); ctx.lineTo(bee.a + da * reach, bee.c + dc * reach); ctx.stroke();
    }
    for (let i = 0; i < PARTICLES; i++) if (pLife[i] > 0) {
      const s = pSize[i] * Math.min(1, pLife[i] * 1.6);
      sprite(pKind[i], pa[i], pc[i], pTurn[i], s, pKind[i] < 4 ? s * 0.7 : s);
    }
    for (let i = 0; i < FLOWERS; i++) { const f = flowers[i]; if (f.wasp && !f.done) drawInsect(WASP, f.waspA, waspAt(f), Math.cos(clock * 1.9 + f.phase) > 0 ? Math.PI / 2 : -Math.PI / 2, 56); }
    if (state !== 'over') drawInsect(BEE, bee.a, bee.c, bee.turn, bee.mode === 'lost' ? 60 * Math.max(0.05, bee.wait / 0.75) : 60);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    for (let i = 0; i < WORDS; i++) {
      const w = words[i]; if (w.life <= 0) continue;
      const x = m0 * w.a + m2 * w.c + m4, y = m1 * w.a + m3 * w.c + m5 - (1.6 - w.life) * 60 * S;
      ctx.globalAlpha = Math.min(1, w.life * 3); ctx.font = wordFont(); ctx.lineWidth = 9 * S;
      ctx.strokeStyle = INK; ctx.strokeText(w.text, x, y); ctx.fillStyle = CREAM; ctx.fillText(w.text, x, y);
    }
    ctx.globalAlpha = 1;
  }
  let fontFor = 0, font = '';
  function wordFont() { if (fontFor !== S) { fontFor = S; font = '800 ' + Math.round(38 * S) + 'px ui-rounded, system-ui, -apple-system, sans-serif'; } return font; }
  function drawInsect(n, a, c, turn, size) {
    const flap = 0.55 + 0.45 * Math.sin(clock * 70), cos = Math.cos(turn), sin = Math.sin(turn), out = size * 0.4;
    sprite(WING, a - sin * out, c + cos * out, turn + 1.9, size * 0.72, size * 0.72 * flap);
    sprite(WING, a + sin * out, c - cos * out, turn - 1.9, size * 0.72, size * 0.72 * flap);
    sprite(n, a, c, turn, size, size);
  }

  // ---------------------------------------------------------------- score line
  function showScore() { ui.score.textContent = score; }
  function showBees() {
    for (let i = 0; i < BEES; i++) ui.bees.children[i].className = i < bees ? '' : 'gone';
    ui.bees.setAttribute('aria-label', bees === 1 ? '1 bee left' : bees + ' bees left');
  }

  // ---------------------------------------------------------------- loop
  let running = false, request = 0, last = 0;
  function frame(now) {
    if (!running) return;
    const ms = last ? now - last : 16.7;
    last = now;
    if (ms > 0) { watchSpeed(ms); update(Math.min(ms, 50) / 1000); }
    render();
    if (state === 'over') { running = false; return; }
    request = requestAnimationFrame(frame);
  }
  function run() { if (running || document.hidden) return; running = true; last = 0; slowFor = 0; request = requestAnimationFrame(frame); }
  function halt() { running = false; cancelAnimationFrame(request); }

  function setState(s) { state = s; document.body.dataset.state = s; }
  function start() { setState('play'); reset(); run(); }
  function pause() {
    halt();
    if (state === 'play') setState('paused');
    sleepAudio();
  }
  function wake() { // back on screen: iOS may have thrown the pictures away
    if (document.hidden) return;
    drawAtlas(); resize();
    if (state === 'menu') run(); else if (!running) render();
  }

  // ---------------------------------------------------------------- input: pointer events, so touch and mouse are the same
  canvas.addEventListener('pointerdown', function (e) {
    if (e.button > 0) return;
    e.preventDefault();
    if (state === 'menu') start();
    else if (state === 'paused') { setState('play'); run(); }
    else if (state === 'play' && running && bee.mode === 'orbit' && bee.since > 0.08) launch();
  });
  const still = function (e) { if (e.cancelable) e.preventDefault(); };
  canvas.addEventListener('touchstart', still, { passive: false }); // no magnifier, no double-tap zoom
  document.addEventListener('touchmove', still, { passive: false });
  document.addEventListener('gesturestart', still, { passive: false });
  document.addEventListener('contextmenu', still);
  window.addEventListener('pointerup', unlockAudio);
  window.addEventListener('touchend', unlockAudio);

  $('pause').addEventListener('click', pause);
  $('again').addEventListener('click', function () { if (state === 'over' && performance.now() - overAt > 450) start(); }); // not on a tap meant for the bee
  ui.mute.addEventListener('click', function () {
    sound = !sound; ui.mute.setAttribute('aria-pressed', String(sound));
    if (sound) unlockAudio(); else sleepAudio();
  });

  document.addEventListener('visibilitychange', function () { if (document.hidden) pause(); else wake(); });
  window.addEventListener('blur', pause);
  window.addEventListener('focus', wake);
  window.addEventListener('pagehide', pause);
  window.addEventListener('pageshow', wake);
  window.addEventListener('resize', resize);
  window.addEventListener('orientationchange', resize);

  drawAtlas(); reset(); resize(true); run();
})();
