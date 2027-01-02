/* ===== CONFIGURATION ================================================= */
const VERSION = '1.0.0';
const STEP = 1 / 60;                       // fixed simulation step, seconds
const CFG = {
  match: { seconds: 180, respawn: 3, protect: 2, firstProtect: 4, introGrace: 5 },
  move: { walk: 5.4, aim: 3.3, crouch: 2.7, accel: 62, airAccel: 20, gravity: 18, jump: 6.6, step: 0.42, half: 0.35, stand: 1.78, duck: 1.2, eyeStand: 1.45, eyeDuck: 1.12 },
  health: { max: 100, regenDelay: 5, regenRate: 15 },
  hit: { body: 0.34, bodyTop: 1.47, headY: 1.66, duckTop: 1.0, duckHeadY: 1.19, head: 0.18, forgive: 0.03 },      // same for every player and every bot
  look: { touch: 0.0046, mouse: 0.0022, pitch: 1.45 },
  view: { fov: 60, near: 0.05, far: 420 },
  // Fictional light-pulse casters. Two classes with different jobs.
  gear: [
    { id: 'skimmer', name: 'Skimmer', note: 'Fast pulses, forgiving up close', auto: true, cadence: 0.115, capacity: 28, damage: 12, crit: 1.5, hip: 0.030, aimed: 0.010, bloom: 0.0035, bloomMax: 0.022, reload: 1.45, aimFov: 46, swap: 0.3, kick: 0.5 },
    { id: 'longcast', name: 'Longcast', note: 'One strong beam, rewards a steady aim', auto: false, cadence: 0.9, capacity: 5, damage: 52, crit: 2, hip: 0.045, aimed: 0.0008, bloom: 0, bloomMax: 0, reload: 2.1, aimFov: 27, swap: 0.4, kick: 1 }
  ],
  bots: {
    // react: seconds before firing. err: aim error in radians. turn: radians per second. burst/rest: seconds.
    calm:   { label: 'Calm',   react: 0.95, err: 0.11, turn: 2.6, burst: 0.45, rest: 0.95, fov: 1.0, speed: 0.72 },
    steady: { label: 'Steady', react: 0.55, err: 0.058, turn: 4.0, burst: 0.7,  rest: 0.55, fov: 1.15, speed: 0.9 },
    sharp:  { label: 'Sharp',  react: 0.32, err: 0.024, turn: 6.0, burst: 1.0,  rest: 0.32, fov: 1.25, speed: 1 }
  },
  quality: {
    low:  { target: 30, floor: 27, maxPixelRatio: 1,   particles: 40 },
    high: { target: 60, floor: 50, maxPixelRatio: 1.5, particles: 90 },
    scales: [1, 1, 0.75, 0.6]              // stage 1 drops decoration first, then render scale
  }
};
const PALETTES = {
  standard: { crew: 0x35b8e0, rival: 0xff5a2c, crewCss: '#6fd6f5', rivalCss: '#ff8a5f' },
  // Blue and yellow stay apart for red-green and most blue-yellow color vision differences.
  safe:     { crew: 0x3d7dff, rival: 0xffb000, crewCss: '#8fb6ff', rivalCss: '#ffc642' }
};
const QUERY = new URLSearchParams(location.search);
const TEST_MODE = QUERY.get('test') === '1';

/* ===== UTILITIES ===================================================== */
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const wrapAngle = a => { a = (a + Math.PI) % (Math.PI * 2); return a < 0 ? a + Math.PI : a - Math.PI; };
function makeRng(seed) {                   // mulberry32: small, fast, repeatable
  let s = seed >>> 0;
  const r = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  r.range = (a, b) => a + (b - a) * r();
  return r;
}
const fxRng = makeRng(77);                 // visual-only randomness, never used by the rules

// Everything long-lived goes through Track, so leaks show up in describe().
const Track = {
  listeners: 0, timers: new Set(), loops: 0,
  on(el, type, fn, opts) { el.addEventListener(type, fn, opts); this.listeners++; },
  after(ms, fn) { const id = setTimeout(() => { this.timers.delete(id); fn(); }, ms); this.timers.add(id); return id; },
  every(ms, fn) { const id = setInterval(fn, ms); this.timers.add(id); return id; },
  clear(id) { if (id != null) { clearTimeout(id); clearInterval(id); this.timers.delete(id); } }
};
const $ = id => document.getElementById(id);

const Settings = {
  data: { sens: 1, volume: 0.7, muted: false, palette: 'standard', reduced: false, quality: 'auto', level: 'calm', assist: true, autofire: false, diag: false, coached: false },
  load() {
    try { this.data.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { /* older browser */ }
    try { const s = JSON.parse(localStorage.getItem('overtide') || '{}'); for (const k in this.data) if (typeof s[k] === typeof this.data[k]) this.data[k] = s[k]; } catch (e) { /* private mode */ }
    if (!CFG.bots[this.data.level]) this.data.level = 'calm';
    if (!PALETTES[this.data.palette]) this.data.palette = 'standard';
    if (!['auto', 'low', 'high'].includes(this.data.quality)) this.data.quality = 'auto';
    this.data.sens = clamp(this.data.sens, 0.3, 2.5); this.data.volume = clamp(this.data.volume, 0, 1);
  },
  set(k, v) { this.data[k] = v; try { localStorage.setItem('overtide', JSON.stringify(this.data)); } catch (e) { /* private mode */ } }
};
