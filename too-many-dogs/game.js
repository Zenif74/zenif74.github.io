'use strict';
/*
 * TOO MANY DOGS. A little car carries a growing pile of dogs over the hills to the next kennel.
 * Going leans the pile back, braking tips it forward, and hills do both. Five dogs may fall; a round is two and a half minutes.
 * The road is made from the date, so everyone who plays today drives the same one, with nothing sent or loaded.
 *
 * Units are metres and seconds, y points up. The physics runs in fixed steps, so the frame rate does not change the game.
 * Written for 2 GB iPads: the round's road and every object are made before it starts, all pictures come from one small atlas,
 * and there is no blur or shadow.
 */
(function () {
  const TAU = Math.PI * 2;
  const ROUND = 150, LIVES = 5, MAX_DPR = 1.5, STEP = 1 / 120;
  const VIEW_W = 14.5, VIEW_H = 11.5;   // metres that always fit on the screen
  const SLOW_FRAME = 24;                // ms; a steady average above this lowers the quality
  const ROOF = 1.62, LAYER = 0.5;       // height of the roof rack, and of one dog
  const TOP_SPEED = 13;
  const INK = '#1d2747', CREAM = '#fff6e6', RED = '#e8452f';

  const $ = function (id) { return document.getElementById(id); };
  const canvas = $('game'), ctx = canvas.getContext('2d', { alpha: false });
  const ui = { score: $('score'), lives: $('lives'), time: $('time'), go: $('go'), brake: $('brake'), mute: $('mute'), why: $('why'), final: $('final'), best: $('best'), road: $('road') };
  const calm = !!window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = function (v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; };

  // ---------------------------------------------------------------- pictures: one 1024 x 580 atlas, drawn once
  const COATS = [
    { body: '#c4753a', ear: '#7d4320', face: '#e9b27c', pointed: false },
    { body: '#fffdf8', ear: '#55607f', face: '#fffdf8', pointed: false },
    { body: '#8490b3', ear: '#4a5577', face: '#d9dfee', pointed: true },
    { body: '#f2b04c', ear: '#d88a26', face: '#fff1d8', pointed: true },
    { body: '#8a5a48', ear: '#5b372b', face: '#cfa28d', pointed: false }
  ];
  // x, y, width, height in the atlas, then the width in metres. Dogs are cells 0 to 9: five calm, five worried.
  const CELLS = [], CAR = 10, KENNEL = 11, WHEEL = 12, PUFF = 13, HEART = 14, TREE = 15;
  for (let i = 0; i < 10; i++) CELLS.push([i % 5 * 200, i < 5 ? 0 : 130, 200, 130, 1.62]);
  CELLS.push([0, 260, 384, 250, 3.1], [384, 260, 320, 320, 4.2], [704, 260, 100, 100, 0.84], [704, 370, 64, 64, 1], [776, 370, 64, 64, 1], [850, 260, 150, 290, 2]);
  const atlas = document.createElement('canvas');
  atlas.width = 1024; atlas.height = 580;

  function drawAtlas() {
    const g = atlas.getContext('2d');
    const at = function (n, x, y) { const c = CELLS[n]; g.setTransform(1, 0, 0, 1, c[0] + x, c[1] + y); };
    const oval = function (x, y, rx, ry, fill) { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fillStyle = fill; g.fill(); };
    const slab = function (x, y, w, h, r, fill) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); g.fillStyle = fill; g.fill(); };
    const shape = function (d, fill) { g.fillStyle = fill; g.fill(new Path2D(d)); };
    const line = function (d, width, colour) { g.lineWidth = width; g.strokeStyle = colour; g.stroke(new Path2D(d)); };
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, atlas.width, atlas.height);
    g.lineCap = g.lineJoin = 'round';
    for (let i = 0; i < 10; i++) {
      const c = COATS[i % 5], worried = i > 4;
      at(i, 92, 72);
      line(worried ? 'M-58 0Q-80 14-76 34' : 'M-58-4Q-82-12-80-36', 11, c.body);
      line('M-48 14v20M-28 14v20M14 14v20M32 14v20', 14, c.ear);
      slab(-68, -22, 122, 48, 24, c.body);
      if (i % 5 === 1) oval(-26, -2, 24, 18, '#55607f');
      if (c.pointed) shape('M34-34L36-62L56-40z', c.ear);
      oval(54, -14, 28, 27, c.body);
      slab(56, -14, 40, 24, 12, c.face);
      oval(92, -11, 8, 7, INK);
      if (worried) { oval(62, -24, 10, 11, '#fff'); oval(64, -23, 5, 6, INK); oval(76, 14, 8, 9, INK); }
      else { oval(62, -23, 5, 6, INK); line('M66 5Q76 11 86 4', 4, INK); }
      if (!c.pointed) shape('M42-36Q18-34 22 6Q36 14 44-6z', c.ear);
      line('M30-20Q40 10 34 24', 7, i % 2 ? RED : '#1f9e93'); // collar
    }
    at(CAR, 192, 200); // the origin is on the road between the wheels
    slab(-184, -98, 368, 78, 28, RED);
    shape('M-138-90L-116-166Q-112-180-96-180H66Q82-180 91-166L138-90z', RED);
    shape('M-100-98L-86-148Q-84-156-76-156H-26V-98zM-6-156H56Q64-156 69-148L98-98H-6z', '#cdeff0');
    line('M-184-42H184', 7, '#b93220');
    oval(170, -76, 13, 15, '#ffd86b'); slab(-188, -84, 16, 26, 7, '#ffd86b');
    g.save(); g.beginPath(); g.rect(-8, -160, 112, 62); g.clip(); // the driver
    oval(38, -112, 27, 27, COATS[3].body); shape('M18-128L20-158L42-138z', COATS[3].ear); slab(42, -114, 38, 22, 11, COATS[3].face); oval(76, -111, 7, 6, INK); oval(47, -121, 5, 6, INK);
    g.restore();
    line('M-104-192H86M-84-192v10M66-192v10', 11, INK);
    at(KENNEL, 160, 306);
    shape('M-116 0V-150H116V0z', '#fff6e6'); shape('M-146-140L0-262L146-140L128-116L0-222L-128-116z', RED);
    shape('M-60 0V-66A60 60 0 0 1 60-66V0z', INK);
    line('M-24-150H24', 16, INK); oval(-28, -157, 10, 10, INK); oval(-28, -143, 10, 10, INK); oval(28, -157, 10, 10, INK); oval(28, -143, 10, 10, INK);
    at(WHEEL, 50, 50); oval(0, 0, 48, 48, INK); oval(0, 0, 22, 22, CREAM); oval(12, 0, 5, 5, INK); oval(-12, 0, 5, 5, INK);
    at(PUFF, 32, 32); oval(0, 0, 30, 30, CREAM);
    at(HEART, 32, 32); shape('M0 26C-40 0-28-28-12-26Q-3-25 0-14Q3-25 12-26C28-28 40 0 0 26z', RED);
    at(TREE, 75, 284); line('M0 0V-120', 20, 'rgba(29,39,71,.55)'); oval(0, -190, 66, 92, 'rgba(29,39,71,.24)'); oval(-10, -200, 44, 66, 'rgba(255,246,230,.16)');
  }

  // Sky, far hills, near hills and ground for each kennel reached, with 24 mixed steps from one to the next.
  const MIX = 24, LOOKS = [['8fd8cf', '6fc6bb', '55b0a6', 'f0744b'], ['ffd27a', 'f5b45c', 'e59a4a', '2f8f83'], ['f9a8b4', 'ea8c9f', 'd6748c', '5a4b9c'], ['a9b8f5', '8c9ee8', '7486d6', '3f9b63'], ['5a66a8', '4b5694', '3f4982', 'e08a3c']];
  const paint = [];
  (function () {
    const part = function (hex, n) { return parseInt(hex.substr(n * 2, 2), 16); };
    for (let l = 0; l < LOOKS.length; l++) for (let m = 0; m < MIX; m++) {
      const set = [], next = LOOKS[(l + 1) % LOOKS.length], f = m / MIX;
      for (let k = 0; k < 4; k++) { const a = LOOKS[l][k], b = next[k], v = function (n) { return Math.round(part(a, n) + (part(b, n) - part(a, n)) * f); }; set.push('rgb(' + v(0) + ',' + v(1) + ',' + v(2) + ')'); }
      paint.push(set);
    }
  })();
  let look = 0; // in kennels; follows the number of kennels reached

  // ---------------------------------------------------------------- sound: synthesised, and the game never waits for it
  let audio = null, master = null, sound = true;
  function unlockAudio() { // iOS lets sound start only at the end of a touch
    if (!sound || state === 'paused') return;
    try {
      if (!audio) {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) return;
        audio = new Audio(); master = audio.createGain(); master.gain.value = 0.2; master.connect(audio.destination);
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
  function bark(size) { const p = 330 + size * 45; tone(p * 1.5, p * 0.8, 0.09, 'sawtooth', 0.4); tone(p * 1.7, p * 0.8, 0.11, 'sawtooth', 0.4, 0.13); }
  const SCALE = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568, 1760];

  // ---------------------------------------------------------------- the road: all of it is made at the start of a round
  const LEGS = 14, NODES = 640, MOST = 10;
  const nodeX = new Float64Array(NODES), nodeY = new Float64Array(NODES);
  const kennels = new Float64Array(LEGS);
  const waiting = []; // the dogs beside the road
  for (let i = 0; i < LEGS * MOST; i++) waiting.push({ x: 0, coat: 0, taken: true });
  let nodes = 0, dogs = 0, near = 0;

  function today() { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); }
  let seed = 1;
  function random() { // mulberry32
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
  function node(dx, y) { nodeX[nodes] = nodes ? nodeX[nodes - 1] + dx : dx; nodeY[nodes++] = y; }
  function makeRoad(from) {
    seed = from; nodes = dogs = near = 0;
    node(-60, 0); node(72, 0);
    let y = 0, up = true;
    for (let leg = 0; leg < LEGS; leg++) {
      const count = Math.min(MOST, 3 + leg), begin = nodeX[nodes - 1], hard = Math.min(1, leg / 6), length = 95 + count * 13;
      while (nodeX[nodes - 1] < begin + length) {
        const rise = (0.7 + 1.1 * hard) + random() * (0.7 + 1 * hard);
        if (y > 5) up = false; else if (y < -5) up = true;
        y += up ? rise : -rise;
        node(9.5 + random() * 5, y);
        if (random() < 0.88) up = !up;
      }
      node(12, y); kennels[leg] = nodeX[nodes - 1]; node(12, y);
      for (let i = 0; i < count; i++) { // the last stretch before the kennel is driven with the full pile
        const w = waiting[dogs++];
        w.x = begin + 8 + (i + random() * 0.5) * (length * 0.74 / count); w.coat = Math.floor(random() * 5); w.taken = false;
      }
    }
    node(400, y);
  }
  // Height of the road at x. Quintic steps between the nodes: slope and curvature never jump.
  function height(x) {
    while (near > 0 && nodeX[near] > x) near--;
    while (near < nodes - 2 && nodeX[near + 1] <= x) near++;
    const t = clamp((x - nodeX[near]) / (nodeX[near + 1] - nodeX[near]), 0, 1);
    return nodeY[near] + (nodeY[near + 1] - nodeY[near]) * t * t * t * (t * (t * 6 - 15) + 10);
  }
  function pitchAt(x) { return Math.atan((height(x + 0.85) - height(x - 0.85)) / 1.7); }

  // ---------------------------------------------------------------- state
  let state = 'menu';           // menu, play, paused, over. The menu drives itself.
  let score = 0, best = 0, fallen = 0, time = 0, shownSecond = -1, leg = 0, legLoss = 0, home = 0, bestX = 0, road = 0;
  let clock = 0, left = 0, camX = 0, camY = 0, overAt = 0;
  const car = { x: 0, y: 0, v: 0, pitch: 0, turn: 0, wheel: 0, dust: 0 };
  const pile = { n: 0, joining: 0, lean: 0, spin: 0, hop: 0, hopV: 0, grace: 0, worry: 0, unload: 0, count: 0 };
  const coats = new Uint8Array(MOST * 2), flips = new Uint8Array(MOST * 2);

  const JOIN = 1, TUMBLE = 2, HOME = 3, FLYERS = 20, flyers = [];
  for (let i = 0; i < FLYERS; i++) flyers.push({ kind: 0, coat: 0, flip: 0, x: 0, y: 0, vx: 0, vy: 0, turn: 0, spin: 0, t: 0, fromX: 0, fromY: 0, toX: 0, rest: false });
  let nextFlyer = 0;
  const top = { x: 0, y: 0, turn: 0 }; // filled by place()

  const BITS = 48, bx = new Float32Array(BITS), by = new Float32Array(BITS), bvx = new Float32Array(BITS), bvy = new Float32Array(BITS), bLife = new Float32Array(BITS), bSize = new Float32Array(BITS), bKind = new Uint8Array(BITS);
  let nextBit = 0;
  const WORDS = 5, words = [];
  for (let i = 0; i < WORDS; i++) words.push({ text: '', x: 0, y: 0, life: 0 });
  let nextWord = 0;

  // ---------------------------------------------------------------- quality: only ever goes down, so it cannot flicker
  let quality = calm ? 1 : 0, average = 16.7, slowFor = 0;
  const bitLimit = [BITS, 18, 6];
  function watchSpeed(ms) {
    if (quality === 2 || ms > 250) return;
    average += (ms - average) * 0.08;
    slowFor = average > SLOW_FRAME ? slowFor + ms : 0;
    if (slowFor > 1500) { quality++; slowFor = 0; average = 16.7; if (quality === 2) resize(true); }
  }

  // ---------------------------------------------------------------- screen
  let W = 1, H = 1, S = 1, wide = false, cssW = 0, cssH = 0, lastDpr = 0;
  function resize(force) {
    const w = Math.max(1, canvas.clientWidth), h = Math.max(1, canvas.clientHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, quality === 2 ? 1 : MAX_DPR);
    if (force !== true && w === cssW && h === cssH && dpr === lastDpr) return;
    cssW = w; cssH = h; lastDpr = dpr;
    W = canvas.width = Math.round(w * dpr); H = canvas.height = Math.round(h * dpr);
    wide = W > H; S = Math.min(W / VIEW_W, H / VIEW_H);
    font = '800 ' + Math.round(Math.max(0.62 * S, 20 * dpr)) + 'px system-ui, -apple-system, sans-serif';
    if (!running) render(); // setting the size clears a canvas
  }
  let font = '';
  const sx = function (x) { return (x - camX) * S; };
  const sy = function (y) { return H * (wide ? 0.72 : 0.66) - (y - camY) * S; };
  /** Draws a cell with the point (ox, oy) of the cell, from 0 to 1, at x, y. */
  function sprite(n, x, y, turn, scale, flip, ox, oy) {
    const c = CELLS[n], k = c[4] / c[2] * S * scale, cos = Math.cos(turn) * k, sin = Math.sin(turn) * k, f = flip ? -1 : 1;
    ctx.setTransform(cos * f, -sin * f, sin, cos, sx(x), sy(y));
    ctx.drawImage(atlas, c[0], c[1], c[2], c[3], -c[2] * ox, -c[3] * oy, c[2], c[3]);
  }

  // ---------------------------------------------------------------- input: two halves of the screen; the newest finger wins
  const fingers = [-1, -1]; let newest = 0, keys = 0;
  function side(e) { return e.clientX < cssW / 2 ? 0 : 1; }
  function press(id, s) { fingers[s] = id; newest = s; }
  function release(id) { if (fingers[0] === id) fingers[0] = -1; if (fingers[1] === id) fingers[1] = -1; }
  function letGo() { fingers[0] = fingers[1] = -1; keys = 0; }
  function pedal() {
    if (fingers[newest] !== -1) return newest ? 1 : -1;
    if (fingers[1 - newest] !== -1) return newest ? -1 : 1;
    return keys;
  }
  /** Drives the menu's demo. */
  function autopilot() {
    const lean = pile.lean + pile.spin * 0.25;
    if (lean < -0.2 && car.v > 2) return -1;
    if (lean < -0.08) return 0;
    return lean > 0.08 || car.v < 6 ? 1 : 0;
  }

  // ---------------------------------------------------------------- the pile
  /** Puts the middle of dog i in `top`. Each dog leans a little more than the one below it. */
  function place(i) {
    let x = 0, y = ROOF + 0.26 + pile.hop * 0.3, turn = 0;
    const n = Math.max(3, pile.n), jelly = Math.sin(clock * 9) * 0.012 * Math.min(4, Math.abs(car.v));
    for (let k = 0; k <= i; k++) {
      turn = pile.lean * (0.35 + 1.15 * (k + 1) / n) + jelly * (k & 1 ? 1 : -1);
      if (k) { const l = LAYER * (1 + pile.hop * 0.25); x += Math.sin(turn) * l; y += Math.cos(turn) * l; }
    }
    const c = Math.cos(car.pitch), s = Math.sin(car.pitch);
    x -= 0.1;
    top.x = car.x + x * c - y * s; top.y = car.y + x * s + y * c; top.turn = car.pitch - turn * 0.8;
  }
  const limit = function () { return 0.62 - 0.016 * pile.n; }; // how far the pile may lean, in radians
  function flyer() { nextFlyer = (nextFlyer + 1) % FLYERS; const f = flyers[nextFlyer]; if (f.kind === JOIN) arrive(f); f.t = 0; f.rest = false; return f; }
  function arrive(f) { f.kind = 0; pile.joining--; coats[pile.n] = f.coat; flips[pile.n] = f.flip; pile.n++; pile.hopV -= 2.2; }
  function join(w) {
    w.taken = true;
    if (pile.n + pile.joining >= MOST) return;
    const f = flyer(); f.kind = JOIN; f.coat = w.coat; f.flip = (pile.n + pile.joining) & 1; f.fromX = f.x = w.x; f.fromY = f.y = height(w.x) + 0.4; f.turn = 0;
    pile.joining++; bark(w.coat);
  }
  function drop() { // the top dog slips off
    place(pile.n - 1);
    const f = flyer(), way = pile.lean > 0 ? 1 : -1;
    pile.n--;
    f.kind = TUMBLE; f.coat = coats[pile.n]; f.flip = flips[pile.n]; f.x = top.x; f.y = top.y; f.turn = top.turn;
    f.vx = car.v * Math.cos(car.pitch) + way * 2.4; f.vy = 3.4; f.spin = -way * 5;
    pile.lean *= 0.62; pile.spin *= 0.25; pile.grace = 0.42;
    tone(900, 380, 0.28, 'triangle', 0.6);
    fallen++; legLoss++;
    say(state === 'play' && fallen === LIVES - 1 ? 'Careful! One left' : 'Whoops!', f.x, f.y + 0.7);
    if (state === 'play') { showLives(); if (fallen >= LIVES && left <= 0) left = 1.1; }
  }

  function reset() {
    const day = state === 'menu' ? 7 : today();
    if (state !== 'menu' && day !== road) { road = day; best = bestX = 0; }
    makeRoad(day);
    score = fallen = time = leg = legLoss = home = left = look = 0; shownSecond = -1;
    car.x = 0; car.v = 0; car.y = height(0); car.pitch = pitchAt(0); car.turn = car.wheel = car.dust = 0;
    pile.n = pile.joining = pile.lean = pile.spin = pile.hop = pile.hopV = pile.grace = pile.worry = pile.unload = 0;
    if (state === 'menu') for (let i = 0; i < 4; i++) { coats[i] = i; flips[i] = i & 1; pile.n++; }
    for (let i = 0; i < FLYERS; i++) flyers[i].kind = 0;
    for (let i = 0; i < WORDS; i++) words[i].life = 0;
    bLife.fill(0);
    camX = goalX(); camY = car.y;
    showScore(); showLives(); showTime();
  }

  // ---------------------------------------------------------------- effects
  function puff(kind, x, y, count, speed, size) {
    if (quality) count = Math.ceil(count / (quality * 2));
    for (let i = 0; i < count; i++) {
      const p = nextBit = (nextBit + 1) % bitLimit[quality], t = Math.random() * Math.PI, v = speed * (0.4 + Math.random() * 0.6);
      bx[p] = x; by[p] = y; bvx[p] = Math.cos(t) * v; bvy[p] = Math.sin(t) * v; bLife[p] = 0.7 + Math.random() * 0.3; bSize[p] = size; bKind[p] = kind;
    }
  }
  function say(text, x, y) { const w = words[nextWord = (nextWord + 1) % WORDS]; w.text = text; w.x = x; w.y = y; w.life = 1; }

  // ---------------------------------------------------------------- play: one fixed step
  function step(input) {
    clock += STEP;
    // The car. A slope pulls it with part of its weight, so that every hill can be climbed from standing.
    const pull = -5.4 * Math.sin(car.pitch), before = car.v;
    let force = input > 0 ? 8.5 * (1 - car.v / TOP_SPEED) : 0;
    force -= car.v * 0.09;
    car.v += (force + pull) * STEP;
    if (input < 0) { const b = 10 * STEP; car.v = Math.abs(car.v) <= b ? 0 : car.v - Math.sign(car.v) * b; }
    car.v = clamp(car.v, -3, TOP_SPEED + 2.5);
    if (car.x < -6 && car.v < 0) car.v = 0;
    const felt = (car.v - before) / STEP - pull; // what the pile feels: pedals and drag, not free rolling
    car.x += car.v * Math.cos(car.pitch) * STEP; car.y = height(car.x);
    const pitch = pitchAt(car.x), turn = (pitch - car.pitch) / STEP, jolt = turn - car.turn;
    car.pitch = pitch; car.turn = turn; car.wheel -= car.v / 0.42 * STEP;

    // The pile: a springy stack that gets softer as it grows. When the car tips, the pile stays behind.
    const n = pile.n;
    pile.spin += jolt * (1.3 + 0.035 * n);
    pile.spin += (-felt / (2.6 + 0.05 * n) - (12 - 0.9 * n) * pile.lean - (1.9 - 0.06 * n) * pile.spin) * STEP;
    pile.lean += pile.spin * STEP;
    pile.hopV += (-160 * pile.hop - 9 * pile.hopV + turn * car.v * 1.4) * STEP; pile.hop = clamp(pile.hop + pile.hopV * STEP, -0.6, 0.6);
    pile.grace -= STEP;
    const edge = limit();
    if (n === 0) { pile.lean = clamp(pile.lean, -0.3, 0.3); }
    else if (Math.abs(pile.lean) > edge) {
      if (pile.grace <= 0 && pile.unload <= 0 && left <= 0) drop(); else { pile.lean = Math.sign(pile.lean) * edge; pile.spin *= 0.9; }
    }
    pile.worry = Math.abs(pile.lean) > edge * 0.55 ? 0.3 : pile.worry - STEP;

    for (let i = 0; i < dogs; i++) { const w = waiting[i]; if (!w.taken && w.x <= car.x) join(w); else if (w.x > car.x) break; }
    if (pile.unload <= 0 && leg < LEGS && car.x >= kennels[leg]) { pile.unload = 0.12; leg++; pile.count = 0; }
    else if (pile.unload > 0 && (pile.unload -= STEP) <= 0) unload();
  }
  function unload() { // one dog at a time, each worth more than the last
    if (pile.n > 0) {
      place(pile.n - 1); pile.n--; pile.count++; home++;
      const f = flyer(); f.kind = HOME; f.coat = coats[pile.n]; f.flip = flips[pile.n]; f.fromX = f.x = top.x; f.fromY = f.y = top.y; f.turn = 0; f.toX = kennels[leg - 1];
      const points = 10 * pile.count; score += points;
      say('+' + points, top.x, top.y + 0.5);
      tone(SCALE[pile.count - 1], SCALE[pile.count - 1], 0.16, 'triangle', 0.7);
      pile.unload = 0.12; pile.lean *= 0.7; showScore();
    } else if (pile.joining) pile.unload = 0.12;
    else {
      if (pile.count && !legLoss) { score += 100; showScore(); say('Nobody fell! +100', car.x, car.y + 3.6); for (let i = 0; i < 3; i++) tone(784 + i * 262, 784 + i * 262, 0.25, 'triangle', 0.5, 0.08 * i); }
      legLoss = 0; puff(HEART, kennels[leg - 1], height(kennels[leg - 1]) + 2.4, 12, 4, 0.6);
    }
  }

  function finish(bell) {
    state = 'over'; overAt = performance.now();
    if (bell) { score += pile.n * 10; }
    const record = score > best && best > 0, metres = Math.max(0, Math.floor(car.x));
    best = Math.max(best, score); bestX = Math.max(bestX, car.x);
    ui.why.textContent = bell ? 'Time’s up!' : 'Five dogs fell off';
    ui.final.textContent = score;
    ui.best.textContent = record ? 'New best score' : 'Best score ' + best;
    ui.road.textContent = home + (home === 1 ? ' dog' : ' dogs') + ' home, ' + metres + ' m. Everyone gets this same road today.';
    letGo(); showPads(0);
    document.body.dataset.state = state;
    if (bell) for (let i = 0; i < 4; i++) tone(SCALE[i * 2], SCALE[i * 2], 0.3, 'triangle', 0.6, i * 0.1);
    else { tone(392, 392, 0.2, 'triangle', 0.6, 0.1); tone(262, 262, 0.4, 'triangle', 0.6, 0.3); }
  }

  let owed = 0;
  function update(dt) {
    const input = state === 'menu' ? autopilot() : left > 0 ? -1 : pedal();
    if (state === 'play') showPads(input);
    for (owed += dt; owed >= STEP; owed -= STEP) step(input);
    if (state === 'menu' && (leg > 1 || clock > 60)) { clock = 0; reset(); }
    if (state === 'play') {
      if (left > 0) { if ((left -= dt) <= 0) finish(false); }
      else { time += dt; if (time >= ROUND) finish(true); }
      showTime();
    }
    car.dust -= dt;
    if (input > 0 && car.v > 1 && car.dust <= 0) { car.dust = 0.09; puff(PUFF, car.x - 1.3, height(car.x - 1.3) + 0.15, 1, 1.2, 0.34); }
    if (look < leg) look = Math.min(leg, look + dt * 0.7);

    for (let i = 0; i < FLYERS; i++) {
      const f = flyers[i];
      if (!f.kind) continue;
      if (f.kind === TUMBLE) {
        if (f.rest) continue;
        f.vy -= 16 * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.turn += f.spin * dt;
        const g = height(f.x) + 0.42;
        if (f.y < g) {
          f.y = g; puff(PUFF, f.x, g - 0.3, 3, 2, 0.4);
          if (f.vy > -3.5) { f.rest = true; f.turn = pitchAt(f.x); say('♥', f.x, f.y + 0.5); } // no dog is ever hurt
          else { f.vy *= -0.5; f.vx *= 0.5; f.spin *= 0.4; }
        }
        continue;
      }
      f.t += dt / (f.kind === JOIN ? 0.32 : 0.5);
      const u = Math.min(1, f.t), arc = 4 * u * (1 - u) * (f.kind === JOIN ? 0.7 : 1.4);
      let x = f.toX, y = 0;
      if (f.kind === JOIN) { place(pile.n); x = top.x; y = top.y; f.turn = top.turn * u; } else y = height(x) + 0.6;
      f.x = f.fromX + (x - f.fromX) * u; f.y = f.fromY + (y - f.fromY) * u + arc;
      if (u >= 1) { if (f.kind === JOIN) arrive(f); else f.kind = 0; }
    }
    for (let i = 0; i < BITS; i++) if (bLife[i] > 0) { bLife[i] -= dt * 1.4; bx[i] += bvx[i] * dt; by[i] += bvy[i] * dt; }
    for (let i = 0; i < WORDS; i++) if (words[i].life > 0) words[i].life -= dt * 0.9;
    camX += (goalX() - camX) * (1 - Math.exp(-7 * dt)); camY += (car.y - camY) * (1 - Math.exp(-3.5 * dt));
  }
  function goalX() { return car.x + car.v * 0.12 - W / S * (state === 'menu' ? (wide ? 0.72 : 0.5) : wide ? 0.32 : 0.3); }

  // ---------------------------------------------------------------- drawing
  function hills(speed, base, tall, colour) { // far hills are sums of two waves; nothing is stored
    ctx.fillStyle = colour; ctx.beginPath(); ctx.moveTo(0, H);
    const o = camX * speed, gap = W / 24;
    for (let i = 0; i <= 24; i++) { const x = i * gap / S + o; ctx.lineTo(i * gap, H * base + camY * S * speed - S * tall * (Math.sin(x * 0.31 + base * 9) + 0.6 * Math.sin(x * 0.73))); }
    ctx.lineTo(W, H); ctx.fill();
  }
  function render() {
    const colours = paint[Math.floor((look % LOOKS.length) * MIX) % paint.length], to = camX + W / S;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
    ctx.fillStyle = colours[0]; ctx.fillRect(0, 0, W, H);
    if (quality < 2) hills(0.15, 0.5, 0.8, colours[1]);
    if (quality < 1) hills(0.35, 0.62, 0.55, colours[2]);
    if (quality < 1) for (let i = Math.floor(camX / 7) - 1; i * 7 < to + 2; i++) {
      const h = Math.abs(Math.sin(i * 127.1) * 43758.5) % 1, x = i * 7 + h * 5; // the same tree in the same place, without storing any
      sprite(TREE, x, height(x) - 0.2, 0, 0.8 + h * 0.8, false, 0.5, 0.98);
    }
    for (let i = 0; i < LEGS; i++) if (kennels[i] > camX - 3 && kennels[i] < to + 3) sprite(KENNEL, kennels[i], height(kennels[i]) - 0.05, 0, 1, false, 0.5, 0.955);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.beginPath();
    const gap = 0.35;
    for (let x = camX - gap; x < to + gap * 2; x += gap) ctx.lineTo(sx(x), sy(height(x)));
    ctx.lineWidth = 0.3 * S; ctx.lineJoin = 'round'; ctx.strokeStyle = CREAM; ctx.stroke();
    ctx.lineTo(W + S, H + S); ctx.lineTo(-S, H + S); ctx.fillStyle = colours[3]; ctx.fill();
    if (bestX > 0 && state !== 'menu' && bestX > camX - 2 && bestX < to) { // how far you have been
      const x = sx(bestX), y = sy(height(bestX)), u = S * 0.1;
      ctx.fillStyle = INK; ctx.fillRect(x, y - 24 * u, u, 24 * u); ctx.fillStyle = RED;
      ctx.beginPath(); ctx.moveTo(x + u, y - 24 * u); ctx.lineTo(x + 12 * u, y - 20 * u); ctx.lineTo(x + u, y - 16 * u); ctx.fill();
    }

    for (let i = 0; i < dogs; i++) {
      const w = waiting[i];
      if (w.x > to + 1) break;
      if (!w.taken && w.x > camX - 1) sprite(w.coat, w.x, height(w.x) + 0.38 + Math.abs(Math.sin(clock * 5 + i)) * 0.22, 0, 1, true, 0.46, 0.55);
    }
    for (let i = 0; i < BITS; i++) if (bLife[i] > 0) sprite(bKind[i], bx[i], by[i], 0, bSize[i] * Math.min(1, bLife[i] * 1.6), false, 0.5, 0.5);
    const c = Math.cos(car.pitch), s = Math.sin(car.pitch);
    sprite(CAR, car.x - s * 0.1, car.y + c * 0.1, car.pitch, 1, false, 0.5, 0.8);
    sprite(WHEEL, car.x - 0.85 * c - s * 0.4, car.y - 0.85 * s + c * 0.4, car.wheel, 1, false, 0.5, 0.5);
    sprite(WHEEL, car.x + 0.85 * c - s * 0.4, car.y + 0.85 * s + c * 0.4, car.wheel, 1, false, 0.5, 0.5);
    for (let i = 0; i < pile.n; i++) { place(i); sprite(coats[i] + (pile.worry > 0 ? 5 : 0), top.x, top.y, top.turn, 1, flips[i], 0.46, 0.55); }
    for (let i = 0; i < FLYERS; i++) { const f = flyers[i]; if (f.kind) sprite(f.coat + (f.kind === TUMBLE && !f.rest ? 5 : 0), f.x, f.y, f.turn, f.kind === HOME ? 1 - 0.6 * f.t : 1, f.flip, 0.46, 0.55); }

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = font; ctx.lineWidth = Math.max(5, 0.14 * S);
    for (let i = 0; i < WORDS; i++) {
      const w = words[i]; if (w.life <= 0 || state === 'menu') continue;
      ctx.globalAlpha = Math.min(1, w.life * 3); ctx.strokeStyle = INK; ctx.fillStyle = CREAM;
      const x = clamp(sx(w.x), W * 0.2, W * 0.8), y = Math.max(H * 0.14, sy(w.y + (1 - w.life) * 1.3));
      ctx.strokeText(w.text, x, y); ctx.fillText(w.text, x, y);
    }
    ctx.globalAlpha = 1;
  }

  // ---------------------------------------------------------------- score line: the page is touched only when something changed
  function showScore() { if (state !== 'menu') ui.score.textContent = score; }
  function showLives() {
    const more = LIVES - fallen;
    for (let i = 0; i < LIVES; i++) ui.lives.children[i].className = i < more ? '' : 'gone';
    ui.lives.setAttribute('aria-label', more === 1 ? '1 more dog can fall' : more + ' more dogs can fall');
  }
  function showTime() {
    const s = Math.max(0, Math.ceil(ROUND - time));
    if (s === shownSecond) return;
    shownSecond = s; ui.time.textContent = Math.floor(s / 60) + ':' + (s % 60 < 10 ? '0' : '') + s % 60;
    ui.time.className = s <= 10 ? 'pill low' : 'pill';
    if (s <= 5 && s > 0) tone(880, 880, 0.08, 'square', 0.25);
  }
  let shownPads = 0;
  function showPads(input) { if (input === shownPads) return; shownPads = input; ui.go.className = input > 0 ? 'pad on' : 'pad'; ui.brake.className = input < 0 ? 'pad on' : 'pad'; }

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
    halt(); letGo(); showPads(0);
    if (state === 'play') setState('paused');
    sleepAudio();
  }
  function wake() { // back on screen: iOS may have thrown the pictures away
    if (document.hidden) return;
    drawAtlas(); resize();
    if (state === 'menu') run(); else if (!running) render();
  }

  // Pointer events, so touch and mouse are the same.
  canvas.addEventListener('pointerdown', function (e) {
    if (e.button > 0) return;
    e.preventDefault();
    if (state === 'menu') start(); else if (state === 'paused') { setState('play'); run(); }
    if (state === 'play') press(e.pointerId, side(e));
  });
  window.addEventListener('pointermove', function (e) { // a thumb may slide from one half to the other
    const s = side(e);
    if (fingers[1 - s] === e.pointerId) { fingers[1 - s] = -1; press(e.pointerId, s); }
  });
  window.addEventListener('pointerup', function (e) { release(e.pointerId); unlockAudio(); });
  window.addEventListener('pointercancel', function (e) { release(e.pointerId); });
  window.addEventListener('touchend', unlockAudio);
  const still = function (e) { if (e.cancelable) e.preventDefault(); };
  canvas.addEventListener('touchstart', still, { passive: false }); // no magnifier, no double-tap zoom
  document.addEventListener('touchmove', still, { passive: false });
  document.addEventListener('gesturestart', still, { passive: false });
  document.addEventListener('contextmenu', still);
  window.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') keys = 1; else if (e.key === 'ArrowLeft') keys = -1; });
  window.addEventListener('keyup', function (e) { if ((e.key === 'ArrowRight' && keys > 0) || (e.key === 'ArrowLeft' && keys < 0)) keys = 0; });

  $('pause').addEventListener('click', pause);
  $('again').addEventListener('click', function () { if (state === 'over' && performance.now() - overAt > 450) start(); }); // not on a tap meant for the car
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

  drawAtlas(); reset(); resize(true); camX = goalX(); run();
})();
