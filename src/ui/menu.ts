import { CLASS_MODE, GAME_SUBTITLE, GAME_TITLE, LESSONS_NAME, SHARE_PREFIX, SPOT_NAME } from '../config/title.ts';
import { LESSONS, type LessonId, type LessonRun } from '../game/lessons.ts';
import { adviceFor, type Advice } from '../game/advice.ts';
import type { Session } from '../game/session.ts';
import { nextGrade, sessionGrade } from '../game/scoring.ts';
import type { Challenge } from '../core/challenge.ts';
import { waveCode } from '../core/rng.ts';
import type { SaveData } from '../core/save.ts';
import type { Mode } from '../game/wave.ts';
import { LOGO_SUN, LOGO_TUBE, mascot } from './art.ts';
import { art, button, el, fmt, setLabel } from './dom.ts';
import { TOUCH_ADVICE, WIPEOUTS } from './hud.ts';
import { buildOnboarding } from './onboarding.ts';
import { buildSettings } from './settings.ts';

export type Screen = 'none' | 'title' | 'pause' | 'results' | 'settings' | 'onboarding' | 'code' | 'lessons' | 'lesson' | 'report';
export interface MenuActions {
  start(): void; daily(): void; quick(): void; resume(): void; skip(): void; again(): void; title(): void; onboarded(): void;
  code(seed: number, mode: Mode): void; bestOn(seed: number, mode: Mode): number;
  learn(): void; measure(): void; lesson(id: LessonId): void;
  settingsChanged(): void; tier(): string; click(): void; touch(): boolean; toggleSound(): void; muted(): boolean;
  /** Safari on an iPad or iPhone, not yet on the Home Screen. */
  /** The beach behind the title, and a way on to the next one. */
  place(): { name: string; line: string }; nextPlace(): void;
  canInstall(): boolean; noHomeCard(): void; resetLessons(): void;
}

/** One line that can be pasted into a chat or read out across a desk. */
export const shareString = (score: number, grade: string, mode: Mode, day: string, code: string): string =>
  `${SHARE_PREFIX}: ${fmt(score)}, ${grade}, ${mode === 'class' ? 'Class' : '3 minutes'}, ${day}, code ${code}. Beat that.`;

/** What to try in the next run, for keys and for thumbs. A fall has its own words already. */
const TIPS: Readonly<Record<Exclude<Advice, keyof typeof WIPEOUTS>, readonly [string, string]>> = {
  missed: ['Press Space as soon as it says Stand up', 'Tap Stand up as soon as it lights up'],
  noBarrel: ['Hold Shift when the barrel opens', 'Hold Tuck when the barrel opens'],
  noAir: ['Hold Space on the way up to launch', 'Hold Launch on the way up to fly'],
  shallow: ['Hold Shift and S in the barrel. Deeper pays up to ×5', 'Hold Tuck and Slow in the barrel. Deeper pays up to ×5'],
  spin: ['Hold A or D in the air. A half turn adds points', 'Hold Climb or Drop in the air. A half turn adds points'],
};
export const tip = (a: Advice, touch: boolean): string => a in TIPS ? TIPS[a as keyof typeof TIPS][touch ? 1 : 0] : (touch && TOUCH_ADVICE[a as keyof typeof WIPEOUTS]) || WIPEOUTS[a as keyof typeof WIPEOUTS][1];

/** What an observer would write down after a run, for a playtest. No name, no date, no device. */
export function sessionLine(s: Session): string {
  const at = (t: number): string => (t < 0 ? 'none' : `${Math.round(t)} s`);
  return `${SHARE_PREFIX} session: ${s.mode === 'class' ? 'Class' : '3 minutes'}, waves ${s.results.length}, grade ${sessionGrade(s.total, s.mode)}, falls ${s.falls}, first air ${at(s.firstAir)}, first barrel ${at(s.firstBarrel)}, time ${Math.round(s.time)} s`;
}

/** Riding keys that also move or press something in a menu, and how long they are ignored after a ride, ms. */
const MASHED = new Set(['KeyW', 'KeyS', 'ArrowUp', 'ArrowDown', 'Space']);
const SETTLE_MS = 500;

/** Full-screen overlays. One is visible at a time; arrows move focus and Enter activates. */
export class Menu {
  screen: Screen = 'none';
  private root: HTMLElement;
  private act: MenuActions;
  private back: Screen = 'title';
  private fromSettings = false;
  private inLesson = false;
  private opened = 0;
  private share = '';
  private copyButton: HTMLButtonElement | null = null;
  private digits = '';
  private codeMode: Mode = 'class';
  private beat = 0;
  private drawCode: () => void = () => {};

  constructor(parent: HTMLElement, act: MenuActions) {
    this.root = el('div', 'menu', '', parent);
    this.act = act;
    this.root.addEventListener('keydown', (e) => {
      // A held Enter must not click straight through the next screen.
      if (e.repeat && (e.code === 'Enter' || e.code === 'Space')) { e.preventDefault(); return; }
      // Nor may the last pump or launch of a ride pick something on the panel that has just opened.
      const riding = MASHED.has(e.code) && (this.screen === 'lesson' || this.screen === 'results');
      if (riding && (e.repeat || performance.now() - this.opened < SETTLE_MS)) { e.preventDefault(); return; }
      if (this.screen === 'code' && this.typeCode(e)) { e.preventDefault(); return; }
      const pick = this.screen === 'lessons' && !e.repeat ? LESSONS[Number(/^(?:Digit|Numpad)([1-6])$/.exec(e.code)?.[1] ?? 0) - 1] : undefined;
      if (pick) { e.preventDefault(); this.act.click(); this.act.lesson(pick.id); return; }
      const d = e.code === 'ArrowDown' || e.code === 'KeyS' ? 1 : e.code === 'ArrowUp' || e.code === 'KeyW' ? -1 : 0;
      const tag = (e.target as HTMLElement).tagName;
      if (d === 0 || tag === 'SELECT' || tag === 'TEXTAREA') return;
      const items = [...this.root.querySelectorAll<HTMLElement>('button, input, select')].filter((n) => n.offsetParent);
      const i = items.indexOf(document.activeElement as HTMLElement);
      // It stops at both ends. Somebody warming up on W must still find Enter on the first button.
      items[Math.max(0, Math.min(items.length - 1, i + d))]?.focus();
      e.preventDefault();
    });
  }

  private open(s: Screen): HTMLElement {
    this.screen = s;
    this.opened = performance.now();
    this.root.className = `menu on ${s}`;
    this.root.replaceChildren();
    return this.root;
  }
  private focusFirst(): void { this.root.querySelector<HTMLElement>('button.primary')?.focus({ preventScroll: true }); }

  hide(): void { this.screen = 'none'; this.root.className = 'menu'; this.root.replaceChildren(); }

  title(save: SaveData, dailyBest: number, dailyLabel: string): void {
    const p = el('div', 'title', '', this.open('title'));
    this.logo(p);
    el('p', 'sub', GAME_SUBTITLE, p);
    const nav = el('div', 'nav', '', p);
    button('Paddle out (Enter)', () => { this.act.click(); this.act.start(); }, nav, 'primary', 'surf');
    button(save.classBest > 0 ? `${CLASS_MODE}, best ${fmt(save.classBest)} (C)` : `${CLASS_MODE}, 60 seconds (C)`, () => { this.act.click(); this.act.quick(); }, nav, 'b-class', 'clock');
    button(`${LESSONS_NAME} (L)`, () => { this.act.click(); this.act.learn(); }, nav, 'b-learn', 'ring');
    button(dailyBest > 0 ? `Daily seed, best ${fmt(dailyBest)}` : `Daily seed, ${dailyLabel}`, () => { this.act.click(); this.act.daily(); }, nav, 'b-daily', 'sun');
    button("Friend's code (F)", () => { this.act.click(); this.code(); }, nav, 'b-code', 'friends');
    button('Settings and controls', () => { this.act.click(); this.settings(save, 'title'); }, nav, 'b-plain', 'sliders');
    this.soundButton(nav, true);
    this.placeChip();
    el('p', 'foot', save.best > 0 ? `${SPOT_NAME}. Best session ${fmt(save.best)}, grade ${save.bestGrade}.` : `${SPOT_NAME}. Eight waves, three minutes, best three count.`, p);
    el('p', 'enter', 'Enter: 3 minutes. C: 60 seconds. L: lessons.', p);
    if (!save.noHomeCard && (save.best > 0 || save.classBest > 0 || save.lessons.length > 0) && this.act.canInstall()) this.homeCard();
    this.focusFirst();
  }

  /** The name, riding its own swell. Three copies on top of each other make the outlines of a sticker. */
  private logo(p: HTMLElement): void {
    const h = el('h1', 'logo', '', p);
    h.setAttribute('aria-label', GAME_TITLE);
    for (const layer of ['back', 'rim', 'face']) {
      const row = el('span', layer, '', h);
      row.setAttribute('aria-hidden', 'true');
      [...GAME_TITLE].forEach((c, i) => {
        const n = i === 1 ? art(LOGO_SUN, 'o', row) : i === 4 ? art(LOGO_TUBE, 'o', row) : el('span', '', c, row);
        n.style.setProperty('--i', String(i));
      });
    }
  }

  /** Where we are, and a tap to see the next beach. */
  private placeChip(): void {
    const c = el('div', 'place-chip', '', this.root), here = el('div', 'here', '', c), name = el('b', '', '', here), line = el('small', '', '', here);
    const draw = (): void => { const p = this.act.place(); name.textContent = p.name; line.textContent = p.line; c.classList.remove('go'); void c.offsetWidth; c.classList.add('go'); };
    button('Next beach (N)', () => { this.act.click(); this.act.nextPlace(); draw(); }, c, 'b-next', 'pin');
    this.drawPlace = draw;
    draw();
  }
  private drawPlace: () => void = () => {};
  /** N on the title. */
  nextPlace(): void { this.act.click(); this.act.nextPlace(); this.drawPlace(); }

  /** For a player who has finished a ride and come back to the title. Never on a first look, and gone for good when waved away. */
  private homeCard(): void {
    const c = el('div', 'home-card', '', this.root);
    el('b', '', 'Play without Wi-Fi', c);
    el('p', '', 'Tap Share, then Add to Home Screen. Open it once from there while you are online.', c);
    button('Not now', () => { this.act.click(); this.act.noHomeCard(); c.remove(); this.focusFirst(); }, c);
  }

  /** The sound starts off, so the title says so to everybody. During a ride a keyboard has M for this. */
  private soundButton(nav: HTMLElement, always = false): void {
    const draw = (): void => setLabel(b, `Sound: ${this.act.muted() ? 'off' : 'on'} (M)`);
    const b = button('', () => { this.act.toggleSound(); this.act.click(); }, nav, always ? 'b-plain' : 'touch-only b-plain', 'sound');
    this.drawSound = draw;
    draw();
  }
  private drawSound: () => void = () => {};
  /** After the sound went on or off, by the button or by M. */
  soundChanged(): void { this.drawSound(); }

  /** Four digits, then Enter. The keys are read by code, not through a text field, so nothing holds on to WASD. */
  code(challenge: Challenge | null = null): void {
    this.digits = challenge ? waveCode(challenge.seed) : '';
    this.codeMode = challenge?.mode ?? 'class';
    this.beat = challenge?.beat ?? 0;
    const p = el('div', 'title', '', this.open('code'));
    this.root.classList.add('title');
    this.numberPad();
    this.logo(p);
    el('p', 'sub', this.beat > 0 ? `Your friend scored ${fmt(this.beat)} here. Beat it` : challenge ? "Your friend's waves" : "Type your friend's code", p);
    const row = el('div', 'digits', '', p);
    row.setAttribute('role', 'status');
    const cells = [0, 1, 2, 3].map(() => el('span', '', '', row));
    const nav = el('div', 'nav', '', p);
    const go = button('', () => {
      if (this.digits.length < 4) { row.classList.remove('miss'); void row.offsetWidth; row.classList.add('miss'); return; }
      this.act.click(); this.act.code(Number(this.digits), this.codeMode);
    }, nav, 'primary', 'surf');
    const swap = button('', () => { this.act.click(); this.swapCodeMode(); }, nav, 'b-class', 'clock');
    button('Back (Esc)', () => { this.act.click(); this.act.title(); }, nav, 'b-plain', 'back');
    const foot = el('p', 'foot', '', p);
    this.drawCode = () => {
      const full = this.digits.length === 4, quick = this.codeMode === 'class';
      cells.forEach((c, i) => { c.textContent = this.digits[i] ?? ''; c.className = i === this.digits.length ? 'next' : ''; });
      row.setAttribute('aria-label', `Code ${[...this.digits].join(' ') || 'empty'}`);
      setLabel(go, full ? 'Ride these waves (Enter)' : 'Type four digits');
      setLabel(swap, quick ? `${CLASS_MODE} (C to change)` : 'Three minutes (C to change)');
      swap.setAttribute('aria-description', 'Switches between Class Mode and three minutes');
      const best = full ? this.act.bestOn(Number(this.digits), this.codeMode) : 0;
      foot.textContent = best > 0 ? `Your best on ${this.digits}: ${fmt(best)}` : 'Same code, same waves. The code is on the results screen.';
    };
    this.drawCode();
    this.focusFirst();
  }
  swapCodeMode(): void { this.codeMode = this.codeMode === 'class' ? 'full' : 'class'; this.drawCode(); }
  private typeDigit(n: string): void { if (this.digits.length < 4) this.digits += n; this.drawCode(); }
  private eraseDigit(): void { this.digits = this.digits.slice(0, -1); this.drawCode(); }
  /** Our own pad, so the iPad keyboard never slides up over the game. */
  private numberPad(): void {
    const pad = el('div', 'numpad touch-only', '', this.root);
    pad.setAttribute('role', 'group'); pad.setAttribute('aria-label', 'Number pad');
    for (const n of ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫']) {
      if (!n) { el('span', '', '', pad); continue; }
      const b = button(n, () => { this.act.click(); if (n === '⌫') this.eraseDigit(); else this.typeDigit(n); }, pad);
      if (n === '⌫') b.setAttribute('aria-label', 'Delete');
    }
  }
  private typeCode(e: KeyboardEvent): boolean {
    if (e.ctrlKey || e.metaKey || e.altKey) return false;
    const n = /^(?:Digit|Numpad)(\d)$/.exec(e.code)?.[1];
    if (n !== undefined) { if (!e.repeat) this.typeDigit(n); }
    else if (e.code === 'Backspace') this.eraseDigit();
    else return false;
    return true;
  }

  /** Six short lessons, in any order. The first one without a tick has the focus. */
  lessons(done: readonly string[]): void {
    const p = el('div', 'panel', '', this.open('lessons')), left = LESSONS.filter((l) => !done.includes(l.id));
    el('h2', '', LESSONS_NAME, p);
    const list = el('div', 'lesson-list', '', p);
    LESSONS.forEach((l, i) => {
      const ok = done.includes(l.id);
      const b = button(`${l.name} (${i + 1})`, () => { this.act.click(); this.act.lesson(l.id); }, list, l === (left[0] ?? LESSONS[0]) ? 'primary' : '');
      el('small', '', l.goal, b);
      if (ok) el('i', 'tick', '✓', b).setAttribute('aria-label', 'done');
    });
    const nav = el('div', 'nav inline', '', p);
    button('Back (Esc)', () => { this.act.click(); this.act.title(); }, nav, 'b-plain', 'back');
    button('Device report', () => { this.act.click(); this.fromSettings = false; this.act.measure(); }, nav, 'b-plain');
    this.focusFirst();
  }

  /** How the game runs here, after a measured ride. The line stays on the device until somebody copies it. */
  report(line: string): void {
    const p = el('div', 'panel', '', this.open('report'));
    el('h2', '', 'Device report', p);
    el('p', 'feedback', 'Nothing has been sent. Copy this line to tell somebody how the game runs here.', p);
    this.share = line;
    el('code', '', line, el('div', 'share', '', p));
    const nav = el('div', 'nav inline', '', p);
    this.copyButton = button('Copy (C)', () => void this.copyShare(), nav, 'primary');
    button('Measure again', () => { this.act.click(); this.act.measure(); }, nav);
    button('Back (Esc)', () => { this.act.click(); this.leaveReport(); }, nav);
    this.focusFirst();
  }
  /** Back to where the report was asked for: the settings hang off the title, the lessons are a list of their own. */
  leaveReport(): void { if (this.fromSettings) this.act.title(); else this.act.learn(); }

  /** After a lesson: one line, then on to the next one, or the same one again. */
  lesson(run: LessonRun): void {
    const { lesson, passed } = run, next = LESSONS[LESSONS.indexOf(lesson) + 1], p = el('div', 'panel small', '', this.open('lesson'));
    art(mascot(passed ? 'cheer' : 'phew'), 'mascot', p);
    el('h2', '', passed ? `${lesson.name}: got it` : `${lesson.name}: not yet`, p);
    const line = el('p', 'feedback', run.verdict, p);
    line.setAttribute('role', 'status');
    const nav = el('div', 'nav', '', p), go = (id: LessonId) => (): void => { this.act.click(); this.act.lesson(id); };
    const again = (cls = ''): void => { button(passed ? 'Do it again' : 'Try again (Enter)', go(lesson.id), nav, cls); };
    const onward = (cls = ''): void => {
      const key = cls ? ' (Enter)' : '';
      if (next) button(`Next: ${next.name}${key}`, go(next.id), nav, cls);
      else button(`${CLASS_MODE}${key}`, () => { this.act.click(); this.act.quick(); }, nav, cls);
    };
    if (passed) { onward('primary'); again(); } else { again('primary'); onward(); }
    button('All lessons (R)', () => { this.act.click(); this.act.learn(); }, nav, 'b-plain');
    this.focusFirst();
  }

  pause(save: SaveData, lesson = false): void {
    const p = el('div', 'panel small', '', this.open('pause'));
    art(mascot('grin'), 'mascot', p);
    el('h2', '', 'Paused', p);
    const nav = el('div', 'nav', '', p);
    button('Keep surfing', () => { this.act.click(); this.act.resume(); }, nav, 'primary', 'surf');
    button('Settings and controls', () => { this.act.click(); this.settings(save, 'pause', lesson); }, nav, 'b-plain', 'sliders');
    if (lesson) button('All lessons', () => { this.act.click(); this.act.learn(); }, nav, 'b-learn', 'ring');
    else button('Next wave (hold R)', () => { this.act.click(); this.act.skip(); }, nav, 'b-learn', 'skip');
    this.soundButton(nav);
    button('Leave for the title', () => { this.act.click(); this.act.title(); }, nav, 'b-plain', 'back');
    this.focusFirst();
  }

  settings(save: SaveData, back: Screen, lesson = false): void {
    this.back = back; this.inLesson = lesson;
    buildSettings(this.open('settings'), save.settings, () => this.act.tier(), this.act.touch(), () => this.act.settingsChanged(), () => { this.act.click(); this.closeSettings(save); },
      save.lessons.length > 0 ? () => { this.act.click(); this.act.resetLessons(); } : null,
      save.sessions.length > 0 ? { count: save.sessions.length, copy: (b, row) => { this.act.click(); void this.copy(save.sessions.join('\n'), b, row); } } : null,
      back === 'title' ? () => { this.act.click(); this.fromSettings = true; this.act.measure(); } : null);
    this.focusFirst();
  }
  closeSettings(save: SaveData): void { if (this.back === 'pause') this.pause(save, this.inLesson); else this.act.title(); }

  onboarding(): void { buildOnboarding(this.open('onboarding'), this.act.touch(), () => { this.act.click(); this.act.onboarded(); }, () => { this.act.click(); this.act.lesson(LESSONS[0]!.id); }); this.focusFirst(); }

  results(s: Session, isBest: boolean, best: number, waves: { day: string; code: string; best: number; link: string; beat: number }): void {
    const total = s.total, grade = sessionGrade(total, s.mode), p = el('div', 'panel results-panel', '', this.open('results'));
    const head = el('div', 'res-head', '', p);
    art(mascot(grade === 'C' ? 'grin' : 'cheer'), 'mascot', head);
    const left = el('div', '', '', head);
    el('h2', '', waves.beat > 0 ? (total > waves.beat ? `You beat your friend by ${fmt(total - waves.beat)}` : total === waves.beat ? 'Level with your friend' : `${fmt(waves.beat - total)} behind your friend`) : isBest ? 'New personal best' : `${s.mode === 'class' ? CLASS_MODE : 'Three minutes'}, ${waves.day}`, left);
    this.countUp(el('div', 'res-total', fmt(total), left), total);
    el('p', 'hud-small', `${s.mode === 'class' ? 'Three waves' : 'Best three waves'}${isBest ? '' : `. Personal best ${fmt(best)}`}`, left);
    // Eight waves without many falls end before the clock does. Said out loud, or it looks like the game cut the session short.
    const spare = s.mode === 'full' ? Math.floor(s.timeLeft) : 0;
    if (spare > 0) el('p', 'hud-small early', `All ${s.waves.length} waves done, ${spare} s to spare`, left);
    el('div', `grade g-${grade}`, grade, head);

    const next = nextGrade(total, s.mode), step = el('div', 'next', '', p);
    el('i', '', '', el('div', 'next-bar', '', step)).style.width = `${(next?.progress ?? 1) * 100}%`;
    el('span', '', next ? `${fmt(next.missing)} more for ${next.grade === 'A' || next.grade === 'S' ? 'an' : 'a'} ${next.grade}` : 'Top grade', step);

    el('p', 'tip', `Next time: ${tip(adviceFor(s), this.act.touch())}.`, p);

    const top = [...s.results.keys()].sort((a, b) => s.results[b]!.score - s.results[a]!.score).slice(0, 3);
    const max = Math.max(1, ...s.results.map((r) => r.score));
    const list = el('ol', 'waves', '', p);
    s.results.forEach((r, i) => {
      const li = el('li', top.includes(i) ? 'counted' : '', '', list);
      li.style.setProperty('--i', String(i));
      el('span', 'n', String(i + 1), li);
      const bar = el('span', 'b', '', li); el('i', '', '', bar).style.width = `${(r.score / max) * 100}%`;
      el('span', 's', fmt(r.score), li); el('span', 'gr', r.grade, li);
    });
    const dl = el('dl', 'stats', '', p);
    const stat = (k: string, v: string): void => { const d = el('div', '', '', dl); el('dt', '', k, d); el('dd', '', v, d); };
    stat('Best wave', fmt(max));
    stat('Top speed', `${Math.round(s.topSpeed * 3.6)} km/h`);
    stat('Longest barrel', `${s.longestBarrel.toFixed(1)} s`);
    stat('Biggest air', `${s.biggestAir.toFixed(1)} s`);

    const line1 = shareString(total, grade, s.mode, waves.day, waves.code);
    this.share = `${line1} ${waves.link}`;
    const row = el('div', 'share', '', p);
    const code = el('div', 'wave-code', '', row);
    el('span', '', 'Wave code', code); el('b', '', waves.code, code);
    if (waves.best > 0) el('span', '', `Best here ${fmt(waves.best)}`, code);
    // For whoever runs a playtest. Up here it leaves the row below to the three choices a player has.
    const line = sessionLine(s), note = button('Copy session line', () => { this.act.click(); void this.copy(line, note, row); }, code, 'quiet');
    el('code', '', line1, row);
    const nav = el('div', 'nav inline', '', p);
    button('Go again (Enter)', () => { this.act.click(); this.act.again(); }, nav, 'primary', 'again');
    this.copyButton = button('Copy score (C)', () => void this.copyShare(), nav, 'b-class', 'copy');
    button('Title (R)', () => { this.act.click(); this.act.title(); }, nav, 'b-plain', 'back');
    this.focusFirst();
  }

  /** The total rolls up while the bars grow. The real number is there from the start for anybody who asks the page. */
  private countUp(n: HTMLElement, total: number): void {
    if (total < 100 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t0 = performance.now(), step = (): void => {
      const k = Math.min(1, (performance.now() - t0) / 900);
      n.textContent = fmt(total * (1 - Math.pow(1 - k, 3)));
      if (k < 1 && n.isConnected) requestAnimationFrame(step);
    };
    n.setAttribute('aria-label', fmt(total));
    requestAnimationFrame(step);
  }

  async copyShare(): Promise<void> {
    const b = this.copyButton, row = this.root.querySelector<HTMLElement>('.share');
    if ((this.screen === 'results' || this.screen === 'report') && b && row) await this.copy(this.share, b, row);
  }
  /** The button says how it went. `row` is where the text goes when the player has to copy it by hand. */
  private async copy(text: string, b: HTMLElement, row: HTMLElement): Promise<void> {
    try { await navigator.clipboard.writeText(text); b.textContent = 'Copied'; return; } catch { /* plain http, or not allowed: try the old way */ }
    let t = row.querySelector('textarea');
    if (!t) { t = el('textarea', '', '', row); t.readOnly = true; t.setAttribute('aria-label', 'Result to copy'); }
    t.rows = Math.min(6, text.split('\n').length); t.value = text;
    t.focus(); t.select();
    let done = false;
    try { done = document.execCommand('copy'); } catch { /* not supported */ }
    if (done) { t.remove(); b.textContent = 'Copied'; this.focusFirst(); }
    // Last resort: the text stays selected, ready for a manual copy.
    else b.textContent = this.act.touch() ? 'Hold the text to copy' : 'Press Ctrl+C';
  }
}
