'use strict';
/* What the small games share: the score line, the start and end screens, sound, swipes and the best score.
   Best scores live in the same browser storage the site reads, so a card can show yours. */
function Kit({ id, title, how, score = 'Score', best = 'Best', lower = false, say = n => String(n), extra = '' }) {
  const $ = s => document.querySelector(s), KEY = 'zenif74:best';
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* It just isn't remembered. */ } };
  document.body.insertAdjacentHTML('afterbegin', `<header class="hud"><p>${score}<b id="score">${say(0)}</b></p><p>${best}<b id="best"></b></p><span class="push"></span>${extra}<button class="tool" id="sound"></button></header>`);
  const area = $('.play-area');
  area.insertAdjacentHTML('beforeend', '<div class="over" role="dialog" aria-labelledby="t"><h1 id="t"></h1><p id="m"></p><div class="row" id="choices"></div><button class="go"></button></div>');
  const over = $('.over'), go = $('.go');
  let record = load(KEY, {})[id]?.n ?? null, sound = load('zenif74:sound', true) !== false, audio = null, next = null;
  const showBest = () => { $('#best').textContent = record === null ? '–' : say(record); };
  const showSound = () => { $('#sound').textContent = sound ? 'Sound on' : 'Sound off'; $('#sound').setAttribute('aria-pressed', sound); };
  $('#sound').onclick = e => { sound = !sound; save('zenif74:sound', sound); showSound(); e.currentTarget.blur(); };
  showBest(); showSound();
  go.onclick = () => { over.hidden = true; go.blur(); next?.(); };
  const kit = {
    area,
    get open() { return !over.hidden; },
    score(n) { $('#score').textContent = say(n); },
    show(head, text, button, then, choices = '') { $('#t').textContent = head; $('#m').textContent = text; $('#choices').innerHTML = choices; go.textContent = button; next = then; over.hidden = false; go.focus({ preventScroll: true }); },
    start(then, choices) { kit.show(title, how, 'Play', then, choices); },
    /** Keeps n when it beats the best one. Returns true for a new best. */
    keep(n) {
      if (record !== null && (lower ? n >= record : n <= record)) return false;
      record = n; const all = load(KEY, {}); all[id] = { n, text: say(n) }; save(KEY, all); showBest(); return true;
    },
    end(n, then, { head, text = '', button = 'Play again' } = {}) {
      const fresh = n !== null && n > 0 && kit.keep(n);
      if (fresh) kit.tune([523, 659, 784, 1047]); 
      kit.show(fresh ? 'New best!' : head || 'Game over', text || (n === null ? '' : `You got ${say(n)}.`), button, then);
    },
    beep(f, d = .08, type = 'triangle', at = 0, loud = .12) {
      if (!sound) return;
      try {
        audio ||= new (window.AudioContext || window.webkitAudioContext)(); if (audio.state === 'suspended') audio.resume();
        const t = audio.currentTime + at, o = audio.createOscillator(), g = audio.createGain();
        o.type = type; o.frequency.value = f; g.gain.setValueAtTime(loud, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(audio.destination); o.start(t); o.stop(t + d);
      } catch { /* No sound here. */ }
    },
    tune(list, step = .09) { list.forEach((f, i) => kit.beep(f, .16, 'triangle', i * step)); },
    /** Calls back with [dx, dy] for arrows, WASD and swipes. */
    steer(then) {
      const K = { ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1], ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0] };
      addEventListener('keydown', e => { const k = K[e.code]; if (k && !e.ctrlKey && !e.metaKey) { e.preventDefault(); if (!kit.open) then(k); } });
      let from = null; area.style.touchAction = 'none';
      area.addEventListener('pointerdown', e => { from = [e.clientX, e.clientY]; });
      addEventListener('pointermove', e => {
        if (!from || kit.open) return; const x = e.clientX - from[0], y = e.clientY - from[1];
        if (Math.max(Math.abs(x), Math.abs(y)) < 24) return;
        then(Math.abs(x) > Math.abs(y) ? [Math.sign(x), 0] : [0, Math.sign(y)]); from = kit.hold ? null : [e.clientX, e.clientY];
      });
      addEventListener('pointerup', () => { from = null; }); addEventListener('pointercancel', () => { from = null; });
    },
    /** A canvas w by h units that fills the space. */
    canvas(w, h) {
      const c = document.createElement('canvas'), g = c.getContext('2d'); area.prepend(c); c.setAttribute('role', 'img'); c.setAttribute('aria-label', title);
      const fit = () => {
        const s = Math.max(.1, Math.min((area.clientWidth - 24) / w, (area.clientHeight - 18) / h)), d = Math.min(devicePixelRatio || 1, 2);
        c.style.width = `${w * s}px`; c.style.height = `${h * s}px`; c.width = w * s * d; c.height = h * s * d; g.setTransform(s * d, 0, 0, s * d, 0, 0); c.dispatchEvent(new Event('fit'));
      };
      new ResizeObserver(fit).observe(area); fit(); return [c, g];
    },
  };
  return kit;
}
