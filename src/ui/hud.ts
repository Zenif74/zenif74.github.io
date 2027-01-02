import { SCORING } from '../config/scoring.ts';
import { nextGrade, sessionGrade } from '../game/scoring.ts';
import type { LessonRun } from '../game/lessons.ts';
import { COACH_DEPTH, type Session } from '../game/session.ts';
import type { Cue, SimEvent, WipeoutCause } from '../game/state.ts';
import type { WaveKind } from '../game/wave.ts';
import { CLASS_MODE } from '../config/title.ts';
import { clamp } from '../core/mathx.ts';
import { clock, el, fmt } from './dom.ts';

/** Text node that touches the DOM only when its value changes. */
class Live {
  private last = '';
  private node: HTMLElement;
  constructor(node: HTMLElement) { this.node = node; }
  set(v: string): void { if (v !== this.last) { this.last = v; this.node.textContent = v; } }
}

const BIG = new Set(['WIPEOUT', 'BARREL', 'AIR', 'CLEAN EXIT', 'CLOSE CALL', 'BARREL EXIT', 'LATE DROP']);
/** The call has done its work once the rider is in. */
const KEEP = 'Keep holding';
/** The two things people come for. */
const GLORY = new Set(['AIR', 'BARREL EXIT']);
/** Said by the prompt already. */
const SILENT = new Set(['TAKE OFF']);
const HINTS: Partial<Record<string, string>> = {
  'MISSED IT': 'Press Space when the wave lifts you', 'TOO SLOW': 'Pump', 'NOT AT THE LIP': 'Climb', 'WRONG ANGLE': 'Climb',
  'FLOW FULL': `Moves score ×${SCORING.pocketMultiplier} for ${SCORING.pocketDuration} s`,
};
const TOUCH_HINTS: Partial<Record<string, string>> = { 'MISSED IT': 'Tap Stand up when the wave lifts you' };
/** Pump timing is answered on the meter beside the rider, not in the callouts. */
const TIMING: Partial<Record<string, readonly [string, string]>> = {
  PUMP: ['Pump!', 'good'], EARLY: ['Too early', 'miss'], LATE: ['Too late', 'miss'], 'TOO HIGH': ['Too high', 'miss'],
};
export const CUES: Readonly<Record<Cue, readonly [string, string]>> = {
  paddle: ['W', 'Paddle'], takeoff: ['Space', 'Stand up now'], drop: ['A', 'Drop down'], pump: ['W', 'Pump now'], climb: ['D', 'Climb up'],
  launch: ['Space', 'Launch'], slow: ['S', 'Slow down, barrel behind'], tuck: ['Shift', 'Hold! Barrel opening'], barrelUp: ['Shift + D', 'Up a little'], barrelDown: ['Shift + A', 'Down a little'],
  run: ['W', 'Pump! Foam behind you'], exit: ['D', 'Hold to exit over the top'],
  fallBack: ['S', 'Slow down, let the wave catch up'], deeper: ['Shift + S', 'Hold both to go deeper'], ease: ['Shift', 'Let go of S! It is closing'],
};
/** The same prompts for thumbs: the name on the button, then a few words. */
export const TOUCH_CUES: Readonly<Record<Cue, readonly [string, string]>> = {
  paddle: ['Paddle', 'Hold it'], takeoff: ['Stand up', 'Now'], drop: ['Drop', 'Go down'], pump: ['Pump', 'Now'], climb: ['Climb', 'Go up'],
  launch: ['Launch', 'Now'], slow: ['Slow', 'Barrel behind'], tuck: ['Tuck', 'Hold! Barrel opening'], barrelUp: ['Tuck + Climb', 'A little'], barrelDown: ['Tuck + Drop', 'A little'],
  run: ['Pump', 'Foam behind you'], exit: ['Climb', 'Hold to exit'], fallBack: ['Slow', 'Let the wave catch up'],
  deeper: ['Tuck + Slow', 'Go deeper'], ease: ['Tuck', 'Let go of Slow!'],
};
/** Tuck and Pump share the right thumb, so a thumb that is still on Tuck has to be told to move. */
export const LET_GO = 'Let go of Tuck first';
/** What went wrong, and the one thing to do about it. */
export const WIPEOUTS: Readonly<Record<WipeoutCause, readonly [string, string]>> = {
  caught: ['Caught by the foam', 'Pump with W to stay ahead'],
  closeout: ['Closed out', 'Hold D near the end to exit'],
  lip: ['Lip on the head', 'Hold Shift in the barrel'],
  landing: ['Bad landing', 'Let go before you land'],
  slow: ['Too slow', 'Pump with W, low on the wave'],
  wall: ['Hit the barrel wall', 'Tap A and D inside'],
  shut: ['The barrel shut', 'Pump out sooner'],
  stoodUp: ['Stood up in the barrel', 'Keep Shift held'],
};
/** Advice that names a key, for thumbs. */
export const TOUCH_ADVICE: Partial<Record<WipeoutCause, string>> = {
  caught: 'Pump to stay ahead', closeout: 'Hold Climb near the end to exit', lip: 'Hold Tuck in the barrel', slow: 'Pump low on the wave',
  wall: 'Tap Climb and Drop inside', stoodUp: 'Keep Tuck held', shut: 'Hop from Tuck to Pump sooner',
};
/** Waves that go in another order: the name, and what to expect. Said on the way out, and the name stays at the top. */
export const KIND_NEWS: Readonly<Record<WaveKind, readonly [string, string]>> = {
  early: ['Early barrel', 'It opens right away. Airs come after'],
  late: ['Late barrel', 'Airs first. The barrel comes at the end'],
  double: ['Two barrels', 'Out of one, then into the next'],
};
/** The line over the Flow bar: what the last move put in, what a full bar does, or that a fall emptied it. */
export const flowWord = (full: boolean, lost: boolean, gain: number): string => full ? `Moves ×${SCORING.pocketMultiplier}` : lost ? 'Flow lost' : gain > 0 ? `Flow +${gain}` : 'Flow';
/** Pumps add one each, all the time. Only moves are worth a word. */
const FLOW_WORD_FROM = 5, FLOW_WORD_MS = 1100, FLOW_LOST_MS = 2600;
/** The stretches of the position bar, from the break outward. */
const ZONES = ['Foam', 'Barrel', 'Pocket', 'Shoulder'];
/** Marker position for a distance ahead of the break: closeout, barrel, pocket, shoulder in equal quarters. */
export function barPosition(r: number): number {
  const stops = [-22, -8, 3, 14, 42];
  if (r <= stops[0]!) return 0;
  for (let i = 0; i < 4; i++) if (r < stops[i + 1]!) return (i + (r - stops[i]!) / (stops[i + 1]! - stops[i]!)) / 4;
  return 1;
}

/** What a point is multiplied by now. In the barrel that is depth and combo, without Flow. */
const rate = (s: Session): number => s.state === 'BARREL'
  ? s.score.combo * SCORING.barrelMultiplier * (SCORING.barrelShallow + (SCORING.barrelDeep - SCORING.barrelShallow) * s.depth) : s.score.multiplier;

/** What a second at this depth is worth, next to a second at the mouth. */
export const depthPay = (depth: number): number => 1 + (SCORING.barrelDeep / SCORING.barrelShallow - 1) * depth;

/** Time between text changes, ms. */
const TEXT_MS = 95;
/** Height of the pump meter, and how far it stays from the rider, px. Both follow the screen, as the rider does. */
export const gaugeSize = (screenH: number): { height: number; gap: number } => ({ height: Math.round(clamp(screenH * 0.17, 72, 150)), gap: Math.round(clamp(screenH * 0.185, 108, 190)) });

export class Hud {
  readonly root: HTMLElement;
  private time: Live; private wave: Live; private score: Live; private best: Live; private speed: Live;
  private combo: Live; private section: Live; private live: HTMLElement;
  private flowFill: HTMLElement; private marker: HTMLElement; private bar: HTMLElement; private ghost: HTMLElement; private lastAim = -1; private zones: HTMLElement[] = [];
  private gauge: HTMLElement; private gaugeDot: HTMLElement; private callouts: HTMLElement; private flowWrap: HTMLElement;
  private flowBox: HTMLElement; private flowText: Live; private flowWas = 0; private flowGain = 0; private flowLost = false; private flowUntil = 0; private lastFlowLost = false;
  private lastMarker = -1; private lastDot = -1; private lastFlow = -1; private lastZone = -1; private lastPump = false; private lastTube = false; private lastRiding = false; private lastGoal = -1; private lastCombo = 1; private shown = 0; private lastChain = -1; private lastLip = false; private touch = false; private lastLearning = false; private lastPassed = false;
  private chain: HTMLElement; private letter: HTMLElement;
  private scoreBox: HTMLElement; private comboBox: HTMLElement;
  private width = 0; private height = 0; private size = gaugeSize(800);
  private rows: HTMLElement[] = []; private rowTimers = [0, 0];
  private tube: HTMLElement; private tubeTime: Live; private tubePoints: Live; private tubeDeep: HTMLElement; private lastInside = false; private lastKept = false; private lastDeep = -1; private tubePay: Live; private lastShut = false;
  private card: HTMLElement; private cardTimer = 0;
  private cue: HTMLElement; private cueKey: Live; private cueText: Live; private lastCue: Cue | null = null;
  private lastHeld = false;
  private tag: HTMLElement; private danger: HTMLElement; private lastThreat = 0; private lastX = -1; private lastY = -1; private tagTimer = 0;
  private hold: HTMLElement; private lastHold = 0; private nextText = 0; private tick = 0;

  constructor(parent: HTMLElement) {
    this.root = el('div', 'hud', '', parent);
    const tl = el('div', 'hud-tl', '', this.root);
    this.time = new Live(el('div', 'hud-big', '', tl)); this.wave = new Live(el('div', 'hud-small', '', tl));
    const tr = el('div', 'hud-tr', '', this.root);
    this.scoreBox = el('div', 'hud-big score', '', tr); this.score = new Live(this.scoreBox); this.best = new Live(el('div', 'hud-small goal', '', tr));

    const bar = el('div', 'hud-bar', '', this.root);
    for (const n of ZONES) this.zones.push(el('span', 'zone', n, bar));
    this.marker = el('i', 'marker', '', bar);
    this.bar = bar; this.ghost = el('i', 'marker ghost', '', bar); el('span', 'aim-tag', 'Arrow here', bar);

    this.danger = el('div', 'danger', '', this.root);
    // The pump meter rides beside the surfer, so timing and water are read in one glance.
    this.gauge = el('div', 'gauge', '', this.root);
    this.letter = el('b', 'sweet', 'W', this.gauge); this.gaugeDot = el('i', '', '', this.gauge); this.tag = el('span', 'tag', '', this.gauge);
    const bc = el('div', 'hud-bc', '', this.root); 
    const mid = el('div', 'speedo', '', bc);
    const line = el('div', 'speed-line', '', mid);
    this.speed = new Live(el('span', 'hud-speed', '', line)); el('span', 'unit', 'km/h', line);
    const flow = el('div', 'flow-box', '', bc);
    this.flowBox = flow; this.flowText = new Live(el('div', 'flow-label', '', flow));
    this.flowWrap = el('div', 'flow', '', flow); this.flowFill = el('i', '', '', this.flowWrap);
    const right = el('div', 'combo', '', bc);
    this.comboBox = el('div', 'combo-x', '', right); this.combo = new Live(this.comboBox); this.chain = el('div', 'chain', '', right); el('i', '', '', this.chain); this.section = new Live(el('div', 'earned', '', bc));

    this.callouts = el('div', 'callouts', '', this.root);
    // One big word and one small line, each in its own place. A new one takes over from the old one, so nothing piles up.
    this.rows = [el('div', 'big-row', '', this.callouts), el('div', 'small-row', '', this.callouts)];
    // Inside the barrel one big plate takes over: how long, how much, how deep.
    this.tube = el('div', 'tube', '', this.root);
    el('b', '', 'In the barrel', this.tube); this.tubeTime = new Live(el('span', 'tube-time', '', this.tube)); this.tubePoints = new Live(el('em', '', '', this.tube));
    const deep = el('div', 'deep', '', this.tube); this.tubeDeep = el('i', '', '', deep); this.tubePay = new Live(el('small', '', '', this.tube));
    this.card = el('div', 'postcard', '', this.root);
    this.cue = el('div', 'cue', '', this.root); this.cueKey = new Live(el('kbd', '', '', this.cue)); this.cueText = new Live(el('span', '', '', this.cue));
    this.hold = el('div', 'hold', '', this.root); el('i', '', '', this.hold); el('span', '', 'Back to paddle-out', this.hold);
    // Measured on resize only: reading layout every frame is slow.
    const measure = (): void => { this.width = window.innerWidth; this.height = window.innerHeight; this.size = gaugeSize(this.height); this.gauge.style.height = `${this.size.height}px`; this.lastX = this.lastDot = -1; };
    measure(); window.addEventListener('resize', measure);
    this.live = el('div', 'sr-only', '', this.root); this.live.setAttribute('aria-live', 'polite');
  }

  show(on: boolean): void { this.root.classList.toggle('on', on); if (!on) for (const r of this.rows) r.replaceChildren(); }

  /** The name of the beach, for the first seconds there. */
  place(name: string, line: string): void {
    this.card.replaceChildren(); el('b', '', name, this.card); el('small', '', line, this.card);
    this.card.classList.remove('go'); void this.card.offsetWidth; this.card.classList.add('go');
    clearTimeout(this.cardTimer); this.cardTimer = window.setTimeout(() => this.card.classList.remove('go'), 3200);
  }

  /** Show the exact score on the next update, for single frames drawn by the test hooks. */
  settle(): void { this.shown = Infinity; this.nextText = this.tick = 0; }

  /** Prompts name buttons for thumbs and keys for hands. */
  setTouch(on: boolean): void { this.touch = on; this.letter.textContent = on ? '' : 'W'; this.lastCue = null; }

  /** Restart a one-shot CSS animation, unless it is still running. */
  private pulse(n: HTMLElement): void {
    if (n.classList.contains('pulse')) return;
    n.classList.add('pulse'); setTimeout(() => n.classList.remove('pulse'), 260);
  }

  private timing(text: string, cls: string): void {
    this.tag.textContent = text;
    this.gauge.classList.remove('good', 'miss'); void this.gauge.offsetWidth; this.gauge.classList.add(cls);
    clearTimeout(this.tagTimer);
    this.tagTimer = window.setTimeout(() => this.gauge.classList.remove('good', 'miss'), 650);
  }

  callout(e: SimEvent): void {
    const t = TIMING[e.type];
    if (t) { this.timing(t[0], t[1]); return; }
    if (SILENT.has(e.type)) return;
    const big = BIG.has(e.type), row = big ? 0 : 1;
    // The big plate says this one.
    if (e.type === 'BARREL') { this.live.textContent = 'Barrel'; return; }
    this.card.classList.remove('go');
    const n = el('div', `callout ${BIG.has(e.type) ? 'big' : ''} ${e.type === 'WIPEOUT' ? 'bad' : ''} ${GLORY.has(e.type) ? 'glory' : ''} ${e.type === 'FLOW FULL' ? 'full' : ''}`);
    el('span', '', e.type, n);
    if (e.points > 0) el('em', '', `+${fmt(e.points)}`, n);
    const w = e.cause && WIPEOUTS[e.cause];
    const advice = w && ((this.touch && TOUCH_ADVICE[e.cause!]) || w[1]);
    if (w) { el('strong', '', w[0], n); el('small', '', advice, n); }
    if (e.flowLost) { this.flowLost = true; this.flowGain = 0; this.flowUntil = performance.now() + FLOW_LOST_MS; el('em', 'lost', 'Flow lost', n); }
    if (e.lost) el('em', 'lost', `\u2212${fmt(e.lost)} barrel points`, n);
    const h = (this.touch && TOUCH_HINTS[e.type]) || HINTS[e.type] || e.note;
    if (h) el('small', '', h, n);
    // A wipeout owns the screen: whatever was scored before it is old news.
    if (w) this.rows[1]!.replaceChildren();
    this.rows[row]!.replaceChildren(n);
    clearTimeout(this.rowTimers[row]);
    this.rowTimers[row] = window.setTimeout(() => n.remove(), w ? 2200 : e.type === 'FLOW FULL' ? 2000 : big ? 1500 : 1000);
    if (e.type !== 'CARVE') this.live.textContent = w ? `${e.type}. ${w[0]}. ${advice}.` : e.points > 0 ? `${e.type}, ${e.points}` : e.type;
  }

  /** The next grade is a goal the player can see coming. Built only when the score moves, in steps of ten. */
  private showGoal(s: Session): void {
    const t = Math.floor(s.total / 10);
    if (t === this.lastGoal) return;
    this.lastGoal = t;
    const n = nextGrade(s.total, s.mode);
    this.best.set(n ? `Grade ${sessionGrade(s.total, s.mode)}, ${fmt(n.missing)} to ${n.grade}` : 'Grade S');
  }

  /**
   * Drawing text is the dearest thing the HUD does, so the score rolls ten times a second instead of every frame,
   * and everything around it changes three times a second.
   */
  private words(s: Session): void {
    // Points roll up instead of jumping, and a big gain makes the number punch.
    const total = s.total;
    if (total < this.shown) this.shown = total;
    if (total - this.shown > 150) this.pulse(this.scoreBox);
    this.shown = total - this.shown < 4 ? total : this.shown + (total - this.shown) * 0.55;
    this.score.set(fmt(this.shown));
    this.combo.set(`×${rate(s).toFixed(1)}`);
    if (s.state === 'BARREL') {
      this.tubePay.set(`Deeper pays more: ×${depthPay(s.depth).toFixed(1)}`);
      this.tubeTime.set(`${s.inside.toFixed(1)} s`); this.tubePoints.set(`+${fmt(s.score.barrelPoints)}`); }
    if (this.tick++ % 3 !== 0) return;
    this.speed.set(String(Math.round(s.surfer.speed * 3.6)));
    if (s.lesson) { this.lessonWords(s.lesson); return; }
    const quick = s.mode === 'class', wave = `Wave ${s.waveIndex + 1} of ${s.waves.length}`;
    this.time.set(quick ? wave : clock(s.timeLeft));
    const kind = s.spec.kind && KIND_NEWS[s.spec.kind][0];
    this.wave.set(quick ? `${kind ?? CLASS_MODE}, ${s.spec.height.toFixed(1)} m` : `${wave}, ${kind ? kind.toLowerCase() : `${s.spec.height.toFixed(1)} m`}`);
    this.showGoal(s);
    this.section.set(s.state === 'PADDLE' ? 'Paddle' : `+${fmt(s.score.score)}`);
  }

  /** A lesson shows its goal and how far along it is, where the wave and its name would be. */
  private lessonWords(run: LessonRun): void {
    const { need, unit, goal } = run.lesson;
    this.time.set(run.passed ? 'Got it' : unit === 'times' ? `${Math.floor(run.done)} of ${need}` : `${run.done.toFixed(1)} of ${need} s`);
    this.wave.set(goal);
    if (run.passed !== this.lastPassed) { this.lastPassed = run.passed; this.root.classList.toggle('passed', run.passed); }
  }

  /**
   * A ring round one stretch of the bar, and a ghost of the arrow gliding into it. It is on the bar and not on the water,
   * because the pocket and the barrel lie behind the rider, where the camera does not look.
   */
  private point(zone: number, from: number): void {
    this.lastAim = zone;
    this.zones.forEach((n, i) => n.classList.toggle('aim', i === zone));
    this.bar.classList.toggle('aiming', zone >= 0);
    if (zone < 0) return;
    this.ghost.style.setProperty('--from', `${from}%`); this.ghost.style.setProperty('--to', `${zone * 25 + 12.5}%`);
  }

  update(s: Session, rider: { x: number; y: number; tube: boolean }): void {
    const p = s.surfer;
    const now = performance.now(), learning = s.lesson !== null;
    if (learning !== this.lastLearning) { this.lastLearning = learning; this.lastPassed = false; this.root.classList.toggle('learning', learning); this.root.classList.remove('passed'); this.lastGoal = -1; this.nextText = this.tick = 0; }
    if (now >= this.nextText) { this.nextText = now + TEXT_MS; this.words(s); }
    if (s.score.combo !== this.lastCombo) {
      if (s.score.combo > this.lastCombo) this.pulse(this.comboBox);
      this.lastCombo = s.score.combo; this.comboBox.classList.toggle('hot', s.score.combo >= 2);
    }
    // How long the chain has left. In twentieths, so it changes at most a few times a second.
    const chain = s.score.combo > 1 ? Math.ceil((s.score.comboTimer / SCORING.comboWindow) * 20) / 20 : 0;
    if (chain !== this.lastChain) { this.lastChain = chain; (this.chain.firstElementChild as HTMLElement).style.transform = `scaleX(${chain})`; }
    const cue = s.cue, held = this.touch && s.input.tuck && (cue === 'run' || cue === 'pump');
    const inside = s.state === 'BARREL', kept = inside && cue === 'tuck';
    if (cue !== this.lastCue || held !== this.lastHeld || kept !== this.lastKept) {
      this.lastCue = cue; this.lastHeld = held; this.lastKept = kept;
      if (cue) { const c = (this.touch ? TOUCH_CUES : CUES)[cue]; this.cueKey.set(c[0]); this.cueText.set(held ? LET_GO : kept ? KEEP : c[1]); }
      const lip = cue === 'launch';
      if (lip !== this.lastLip) { this.lastLip = lip; this.gauge.classList.toggle('lip', lip); }
      this.cue.className = `cue ${cue ? 'on' : ''} ${cue === 'run' || cue === 'ease' ? 'hot' : cue === 'deeper' ? 'dare' : cue === 'tuck' && !kept ? 'call' : cue === 'launch' ? 'fly' : ''}`;
    }
    // In a lesson about being in the right place, the prompt says what is off, not only what to press.
    if (s.lesson && cue) this.cueText.set(s.lesson.says(s) ?? (held ? LET_GO : kept ? KEEP : (this.touch ? TOUCH_CUES : CUES)[cue][1]));
    if (inside !== this.lastInside) { this.lastInside = inside; this.tube.classList.toggle('on', inside); this.root.classList.toggle('inside', inside); if (inside) { for (const r of this.rows) r.replaceChildren(); this.nextText = 0; } }
    const dp = inside ? Math.round(s.depth * 20) / 20 : 0;
    if (dp !== this.lastDeep) { this.lastDeep = dp; this.tubeDeep.style.transform = `scaleX(${dp})`; }
    const shut = s.closing && s.depth > COACH_DEPTH;
    if (shut !== this.lastShut) { this.lastShut = shut; this.tube.classList.toggle('shutting', shut); }
    const threat = Math.round(s.threat * 10) / 10;
    if (threat !== this.lastThreat) { this.lastThreat = threat; this.danger.style.opacity = String(threat); this.danger.style.visibility = threat > 0 ? 'visible' : 'hidden'; }
    const riding = s.state === 'RIDE' || s.state === 'BARREL' || s.state === 'TAKEOFF';
    if (riding !== this.lastRiding) { this.lastRiding = riding; this.gauge.classList.toggle('on', riding); if (!riding) this.gauge.classList.remove('good', 'miss'); }
    const gx = Math.round(clamp(rider.tube ? 0.3 : rider.x, 0.2, 0.85) * this.width), gy = Math.round(clamp(rider.tube ? 0.55 : rider.y, 0.3, 0.68) * this.height);
    if (gx !== this.lastX || gy !== this.lastY) { this.lastX = gx; this.lastY = gy; this.gauge.style.transform = `translate(${gx - this.size.gap}px, ${gy - Math.round(this.size.height * 0.57)}px)`; }

    const m = Math.round(barPosition(p.r - s.wave.lead * 0.8) * 200) / 2;
    if (m !== this.lastMarker) { this.lastMarker = m; this.marker.style.transform = `translateX(${m}%)`; }
    const z = Math.min(3, Math.floor(m / 25));
    if (z !== this.lastZone) { this.lastZone = z; this.zones.forEach((n, i) => n.classList.toggle('here', i === z)); }
    const aim = s.lesson?.aim(s) ?? null, want = aim ? ZONES.indexOf(aim) : -1;
    if (want !== this.lastAim) this.point(want, m);
    const tube = s.wave.hollow > 0.6;
    if (tube !== this.lastTube) { this.lastTube = tube; this.zones[1]!.classList.toggle('open', tube); }
    const d = Math.round(clamp(p.face, -0.05, 1.25) * 100) / 1.3;
    if (d !== this.lastDot) { this.lastDot = d; this.gaugeDot.style.transform = `translateY(${(clamp(d + 2, 0, 100) * this.size.height / 100).toFixed(1)}px)`; }
    if (s.pumpReady !== this.lastPump) { this.lastPump = s.pumpReady; this.gauge.classList.toggle('ready', s.pumpReady); }
    const pocket = s.score.pocketTimer > 0;
    const f = Math.round(pocket ? (s.score.pocketTimer / 8) * 100 : s.score.flow);
    if (f !== this.lastFlow) { this.lastFlow = f; this.flowFill.style.transform = `scaleX(${f / 100})`; this.flowWrap.classList.toggle('full', pocket); }
    const gain = Math.round(s.score.flow - this.flowWas);
    this.flowWas = s.score.flow;
    if (gain >= FLOW_WORD_FROM) { this.flowGain = gain; this.flowLost = false; this.flowUntil = now + FLOW_WORD_MS; }
    else if (this.flowUntil > 0 && now > this.flowUntil) { this.flowUntil = this.flowGain = 0; this.flowLost = false; }
    this.flowText.set(flowWord(pocket, this.flowLost, this.flowGain));
    if (this.flowLost !== this.lastFlowLost) { this.lastFlowLost = this.flowLost; this.flowBox.classList.toggle('lost', this.flowLost); }
    const hold = Math.round(clamp(s.resetHold, 0, 1) * 20) / 20;
    if (hold !== this.lastHold) {
      this.lastHold = hold;
      this.hold.classList.toggle('on', hold > 0.1);
      (this.hold.firstElementChild as HTMLElement).style.width = `${hold * 100}%`;
    }
  }
}
