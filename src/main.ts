import './ui/styles.css';
import { placeIndex, PLACES, Tour } from './config/places.ts';
import { applyBenchmark, DynamicResolution, heuristicTier, parseQuality, TIER, type QualitySetting, type Tier } from './config/quality.ts';
import { AudioEngine } from './core/audio.ts';
import { deviceInfo, deviceReport, isIOS, isRealSafari, isStandalone } from './core/device.ts';
import { Input } from './core/input.ts';
import { Loop } from './core/loop.ts';
import { hasOfflineCopy, resetting, saveForOffline } from './core/offline.ts';
import { GpuLag, pacing, type Pacing } from './core/pacing.ts';
import { Renderer } from './core/renderer.ts';
import { challengeLink, parseChallenge } from './core/challenge.ts';
import { dailySeed, dateKey, parseSeed, SEEDS, waveCode } from './core/rng.ts';
import { Save } from './core/save.ts';
import { Autopilot } from './game/autopilot.ts';
import { CameraRig } from './game/camera.ts';
import { LESSON_SEEDS, type LessonId } from './game/lessons.ts';
import { sessionGrade } from './game/scoring.ts';
import { Session, STEP } from './game/session.ts';
import type { Cue, GameState } from './game/state.ts';
import { WAVE_SET, type Mode } from './game/wave.ts';
import { World } from './render/world.ts';
import { el } from './ui/dom.ts';
import { Hud, KIND_NEWS } from './ui/hud.ts';
import { Menu, sessionLine } from './ui/menu.ts';
import { guardGestures, startsWithTouch, TouchControls, type InputMode } from './ui/touch.ts';

/** The name of this build, or the placeholder in development. */
const BUILD = document.querySelector<HTMLMetaElement>('meta[name=bombora-build]')?.content ?? '';

export interface BenchReport {
  tier: Tier; frames: number; avgMs: number; p95Ms: number; calls: number; triangles: number; textureMB: number;
  textures: number; geometries: number; width: number; height: number; scale: number; renderer: string;
  pacing: Pacing; gpuLag: number;
}

class Game {
  private params = new URLSearchParams(location.search);
  private ui = document.getElementById('ui')!;
  private canvas = document.getElementById('view') as HTMLCanvasElement;
  private save = new Save();
  private session = new Session();
  private input = new Input();
  private audio = new AudioEngine();
  private autopilot = new Autopilot();
  private rig = new CameraRig();
  private renderer!: Renderer;
  private world: World | null = null;
  private dyn!: DynamicResolution;
  private loop = new Loop((dt, ms) => this.frame(dt, ms));
  private hud = new Hud(this.ui);
  private dip = el('div', 'dip', '', this.ui);
  private under = el('div', 'under', '', this.ui);
  private touch = new TouchControls(this.ui, this.input, () => this.pauseGame(), () => this.toggleSound());
  /** What the player used last. Decides which prompts are shown, and whether there are buttons. */
  private lastInput: InputMode = startsWithTouch(matchMedia('(pointer: coarse)').matches, navigator.maxTouchPoints) ? 'touch' : 'keys';
  private inputMode: InputMode | null = null;
  private menu: Menu;
  private perf = el('pre', 'perf', '', this.ui);
  private toast = el('div', 'toast', '', this.ui);
  private toastTimer = 0;
  private cover = el('div', 'cover', '', this.ui);
  private tier: Tier = 'low';
  private autoTier: Tier = 'low';
  private guess: Tier = 'low';
  private benchMs = 0;
  private antialias = false;
  private acc = 0;
  private statT = 0;
  private audioT = 0;
  private autoplay = this.params.get('autoplay') === '1';
  private daily: string | null = null;
  private kind: 'daily' | 'class' | null = null;
  /** Set while playing waves from a friend's code, so going again keeps them. */
  private friendSeed: number | null = null;
  /** From a friend's link: their waves, and the score to beat on them. */
  private challenge = parseChallenge(this.params);
  /** Session-only overrides from the URL. They are never written to the save. */
  private urlQuality = parseQuality(this.params.get('quality'));
  private urlMute = this.params.get('mute') === '1';
  private savedQuality: QualitySetting = this.save.data.settings.quality;
  /** Riding on autopilot for the device report. */
  private measuring = false;
  private lost = false;
  private hidden = false;
  private portrait = false;
  private wasPlaying = false;
  private lastCut = 0;
  private wave = 0;
  private lastState: GameState = 'LOADING';
  private times: number[] | null = null;
  private gpuLag: GpuLag | null = null;
  private motion = matchMedia('(prefers-reduced-motion: reduce)');
  private lastUnder = 0;
  /** Set by the playtest harness to record a trace. */
  private onStep: ((s: Session) => void) | null = null;

  constructor() {
    this.session.state = 'LOADING';
    this.menu = new Menu(this.ui, {
      start: () => this.begin(null), daily: () => this.begin('daily'), quick: () => this.begin('class'), resume: () => this.resume(), skip: () => { this.resume(); this.session.skipWave(); }, again: () => this.begin(this.kind, this.friendSeed),
      code: (seed, mode) => this.begin(mode === 'class' ? 'class' : null, seed), bestOn: (seed, mode) => this.save.bestOn(seed, mode, this.setOf(seed, mode)),
      title: () => this.toTitle(), settingsChanged: () => this.applySettings(), tier: () => this.autoTier, click: () => this.audio.click(),
      touch: () => this.inputMode === 'touch', toggleSound: () => this.toggleSound(), muted: () => this.save.data.settings.muted || this.urlMute,
      place: () => PLACES[this.place]!, nextPlace: () => this.travel(true),
      canInstall: () => isRealSafari(navigator) && !isStandalone(), noHomeCard: () => { this.save.data.noHomeCard = true; this.save.write(); }, resetLessons: () => this.save.resetLessons(),
      learn: () => this.learn(), measure: () => void this.measure(), lesson: (id) => this.startLesson(id),
      onboarded: () => { this.save.data.onboarded = true; this.save.write(); this.launch(); },
    });
  }

  private pendingSeed = 1;
  /** Which beaches come up, in what order. `?place=neon` holds one, for pictures and tests. */
  private tour = new Tour();
  private ridden = false;
  private held = placeIndex(this.params.get('place'));
  private place = this.held >= 0 ? this.held : this.tour.next();
  private layout = this.held >= 0 ? 7 : Math.floor(Math.random() * 1e6);

  boot(): void {
    const antialiasTier = this.urlQuality ?? this.savedQuality;
    const probe = deviceInfo(navigator, 16384, '');
    const early = antialiasTier === 'auto' ? heuristicTier(probe) : antialiasTier;
    // Tiers with a post chain get FXAA. The others render straight to the canvas, where MSAA is cheap on tile GPUs.
    this.antialias = TIER[early].post === 'none';
    try { this.renderer = new Renderer(this.canvas, this.antialias); }
    catch { this.showCover('The graphics context could not start', 'Bring this tab to the front and reload.'); return; }

    const dev = deviceInfo(navigator, this.renderer.maxTextureSize, this.renderer.name);
    this.guess = this.autoTier = heuristicTier(dev);
    this.renderer.onLost = () => this.onContextLost();
    this.renderer.onRestored = () => this.onContextRestored();
    const wanted = antialiasTier;
    if (wanted === 'auto') {
      this.benchMs = this.startupBenchmark(this.guess);
      this.autoTier = applyBenchmark(this.guess, this.benchMs);
    }
    this.setTier(wanted === 'auto' ? this.autoTier : wanted);

    this.input.attach(window);
    this.input.onAny = () => { if (!this.hidden) this.audio.unlock(); };
    this.input.onMode = (m) => { this.lastInput = m; this.applyInputMode(); };
    guardGestures(document);
    this.input.onPress = (a) => {
      if (a === 'mute') this.toggleSound();
      else if (a === 'perf') this.togglePerf();
      else if (a === 'pause') this.onEscape();
      else if (a === 'confirm') this.onConfirm();
      else if (a === 'class' && this.menu.screen === 'title') this.begin('class');
      else if (a === 'class' && this.menu.screen === 'code') this.menu.swapCodeMode();
      else if (a === 'code' && this.menu.screen === 'title') this.menu.code();
      else if (a === 'beach' && this.menu.screen === 'title') this.menu.nextPlace();
      else if (a === 'learn' && this.menu.screen === 'title') this.learn();
      else if (a === 'learn' && this.menu.screen === 'onboarding') this.startLesson('pump');
      else if (a === 'class' && (this.menu.screen === 'results' || this.menu.screen === 'report')) void this.menu.copyShare();
      else if (a === 'reset' && this.menu.screen === 'lesson') this.learn();
      else if (a === 'reset' && this.menu.screen === 'results') this.toTitle();
    };
    window.addEventListener('resize', () => this.resize());
    window.visualViewport?.addEventListener('resize', () => this.resize());
    // A window can lose focus and stay visible. Stop there too, or the wave runs on without a rider.
    window.addEventListener('blur', () => this.pauseGame());
    document.addEventListener('visibilitychange', () => this.setHidden(document.hidden));
    window.addEventListener('pagehide', () => this.setHidden(true));
    window.addEventListener('pageshow', () => this.setHidden(document.hidden));
    this.motion.addEventListener('change', () => this.applySettings());

    const debug = this.params.get('debug') === '1';
    if (debug || this.params.get('stats') === '1') this.perf.classList.add('on');
    if (debug) console.info(`tier ${this.tier}, guess ${this.guess}, benchmark ${this.benchMs.toFixed(2)} ms, ${this.renderer.name}`);
    this.dress();
    this.applySettings(false);
    this.resize();
    this.canvas.addEventListener('pointerdown', () => this.canvas.focus({ preventScroll: true }));
    if (this.params.get('skipTitle') === '1' || this.params.get('bench') === '1' || this.autoplay) {
      this.kind = this.params.get('mode') === 'class' ? 'class' : null;
      this.pendingSeed = this.pickSeed(); this.launch();
    } else { this.toTitle(); if (this.challenge) this.menu.code(this.challenge); }
    this.loop.start();
  }

  private toggleSound(): void {
    const st = this.save.data.settings;
    st.muted = !(st.muted || this.urlMute); this.urlMute = false;
    this.applySettings(); this.menu.soundChanged(); this.say(st.muted ? 'Sound off' : 'Sound on');
  }

  /** Buttons and touch prompts, or key prompts. Changes only when the player changes over. */
  private applyInputMode(): void {
    const set = this.save.data.settings.touch, m: InputMode = set === 'on' ? 'touch' : set === 'off' ? 'keys' : this.lastInput;
    if (m === this.inputMode) return;
    this.inputMode = m;
    document.documentElement.dataset['input'] = m;
    this.hud.setTouch(m === 'touch');
    this.showTouch();
  }
  private showTouch(): void { this.touch.show(this.inputMode === 'touch' && this.session.playing); }

  private get reduced(): boolean {
    const m = this.save.data.settings.reducedMotion;
    return m === 'on' || (m === 'auto' && this.motion.matches);
  }

  private startupBenchmark(tier: Tier): number {
    // A few dozen small frames of the real scene, always inside a one second budget.
    const t0 = performance.now(), gl = this.renderer.gl, ctx = gl.getContext(), px = new Uint8Array(4);
    this.renderer.applyTier(TIER[tier]);
    gl.setPixelRatio(1); gl.setSize(320, 200, false);
    const w = new World(gl, tier, new CameraRig());
    w.setSize(gl);
    const s = new Session();
    s.step();
    w.update(s, 1, 0, true); w.render(gl);
    ctx.readPixels(0, 0, 1, 1, ctx.RGBA, ctx.UNSIGNED_BYTE, px);
    let n = 0; const t1 = performance.now();
    while (n < 30 && performance.now() - t0 < 950) {
      s.step(); w.update(s, 1, STEP, true); w.render(gl);
      ctx.readPixels(0, 0, 1, 1, ctx.RGBA, ctx.UNSIGNED_BYTE, px);
      n++;
    }
    const ms = n > 0 ? (performance.now() - t1) / n : performance.now() - t0;
    w.dispose();
    return ms;
  }

  setTier(t: Tier): void {
    this.tier = t;
    const cfg = TIER[t];
    this.world?.dispose();
    this.world = null;
    this.renderer.applyTier(cfg);
    this.dyn = new DynamicResolution(cfg);
    this.loop.fpsCap = cfg.fpsCap;
    this.world = new World(this.renderer.gl, t, this.rig, this.place, this.layout);
    document.documentElement.dataset['tier'] = t;
    this.resize();
  }

  private applySettings(write = true): void {
    const s = this.save.data.settings;
    this.audio.setVolumes(s.sfx, s.music, s.muted || this.urlMute);
    this.session.reducedMotion = this.reduced;
    this.touch.setMuted(s.muted || this.urlMute);
    this.applyInputMode();
    if (write) {
      this.save.write();
      // Choosing a quality in the settings beats the URL.
      if (s.quality !== this.savedQuality) { this.savedQuality = s.quality; this.urlQuality = null; }
      const q = this.urlQuality ?? s.quality, want = q === 'auto' ? this.autoTier : q;
      if (want !== this.tier) { if (this.lost) this.tier = want; else this.setTier(want); }
    }
  }

  private resize(): void {
    this.renderer.resize(TIER[this.tier], this.dyn.scale);
    this.world?.setSize(this.renderer.gl);
    const p = window.innerHeight > window.innerWidth;
    if (p !== this.portrait) {
      this.portrait = p;
      if (p) { this.pauseGame(); this.showCover('Turn to landscape', 'BOMBORA needs the wide view of the wave. If nothing turns, switch off the rotation lock.'); }
      else if (!this.lost) this.hideCover();
    }
  }

  /** On the title with nothing begun, so loading the page again would cost the player nothing. */
  get idle(): boolean { return this.menu.screen === 'title' && !this.measuring; }

  // --- places -----------------------------------------------------------------------------------

  /** Travel to the next beach. Called only behind a cut or on the title, since building one takes a moment. */
  private travel(asked = false): void {
    if (this.held >= 0 && !asked) return;
    this.held = -1;
    // The one that was held is not in the tour's memory.
    const from = this.place;
    do this.place = this.tour.next(); while (this.place === from);
    this.layout = Math.floor(Math.random() * 1e6);
    if (!this.lost) this.world?.arrive(this.renderer.gl, this.place, this.layout);
    this.dress();
  }
  /** Say where we are, for the first seconds there, or what is different about this wave. */
  private greet(): void { const p = PLACES[this.place]!, k = this.session.spec.kind; if (k) this.hud.place(KIND_NEWS[k][0], KIND_NEWS[k][1]); else this.hud.place(p.name, p.line); }
  /** The menus and the ride display borrow the colours of the place. */
  private dress(): void {
    const p = PLACES[this.place]!, st = document.documentElement.style;
    st.setProperty('--accent', p.accent); st.setProperty('--accent2', p.accent2);
    document.documentElement.dataset['place'] = p.id;
  }

  // --- flow -------------------------------------------------------------------------------------

  private pickSeed(): number {
    return parseSeed(this.params.get('seed')) ?? Math.floor(Math.random() * SEEDS);
  }
  private begin(kind: 'daily' | 'class' | null, seed: number | null = null): void {
    if (this.portrait || this.lost) return;
    const again = this.session.state === 'RESULTS';
    this.kind = kind;
    this.friendSeed = seed;
    const now = new Date();
    // The day's waves count as the daily, also when they came from a friend's code.
    this.daily = kind === 'daily' || (kind === null && seed === dailySeed(now)) ? dateKey(now) : null;
    // Class Mode gives everyone the same three waves on the same day, so scores compare without swapping codes.
    this.pendingSeed = seed !== null ? seed : kind === 'daily' ? dailySeed(now)
      : kind === 'class' ? parseSeed(this.params.get('seed')) ?? dailySeed(now)
      : again ? Math.floor(Math.random() * SEEDS) : this.pickSeed();
    if (!this.save.data.onboarded) { this.menu.onboarding(); return; }
    this.launch();
  }
  private launch(): void { this.startRun(this.pendingSeed, this.kind === 'class' ? 'class' : 'full'); }
  /** A friend's link from before there were sets brings the waves it was ridden on. */
  private setOf(seed: number, mode: Mode): number { const c = this.challenge; return c && c.seed === seed && c.mode === mode ? c.set : WAVE_SET; }
  startRun(seed: number, mode: Mode = 'full'): void {
    this.input.clear();
    this.menu.hide();
    this.session.reducedMotion = this.reduced;
    this.session.start(seed, mode, this.setOf(seed, mode));
    // Somebody going again should not see the same beach again.
    if (this.ridden) this.travel();
    this.ridden = true; this.wave = 0;
    this.enterWater();
    this.greet();
  }
  /** One of the waves the tests have ridden, so a lesson can always be passed. */
  startLesson(id: LessonId, seed = 1 + Math.floor(Math.random() * LESSON_SEEDS)): void {
    if (this.portrait || this.lost) return;
    // Whoever starts with a lesson has met the controls, so the first-visit screen is not needed any more.
    if (this.menu.screen === 'onboarding') { this.save.data.onboarded = true; this.save.write(); }
    this.input.clear();
    this.menu.hide();
    this.session.reducedMotion = this.reduced;
    this.session.startLesson(id, seed);
    this.enterWater();
  }
  private learn(): void { this.toTitle(); this.menu.lessons(this.save.data.lessons); }
  /**
   * Ten seconds on autopilot, then one line about how that went. Anything that would pause a game calls it off.
   * On an iPad or iPhone an uneven ride is measured once more at a lower render scale, and the line tells both. The lower
   * scale stays for this visit, and the game raises it again by itself when there is room.
   */
  private async measure(): Promise<void> {
    if (this.portrait || this.lost) return;
    const seconds = 10, ride = async (): Promise<BenchReport | null> => {
      this.startRun(4, 'class');
      this.say(`Measuring for ${seconds} seconds`);
      const r = await this.bench(seconds, () => this.measuring);
      return this.measuring ? r : null;
    };
    this.measuring = true;
    let r = await ride(), before: { scale: number; pacing: Pacing } | undefined;
    if (r && !r.pacing.ok && isIOS(navigator) && this.dyn.drop()) {
      before = { scale: r.scale, pacing: r.pacing };
      this.resize();
      r = await ride();
    }
    if (!r) return;
    this.measuring = false;
    const savedCopy = await hasOfflineCopy(BUILD), standalone = isStandalone();
    this.toTitle();
    this.menu.report(deviceReport(navigator, {
      build: BUILD, tier: r.tier, renderer: r.renderer, width: screen.width, height: screen.height, ratio: devicePixelRatio, drawn: `${r.width}x${r.height}`, scale: r.scale,
      avgMs: r.avgMs, pacing: r.pacing, gpuLag: r.gpuLag, before, seconds, savedCopy, standalone,
    }));
  }
  private enterWater(): void {
    this.acc = 0;
    this.loop.resetClock();
    this.hud.show(true);
    this.showTouch();
    this.canvas.focus({ preventScroll: true });
  }
  private say(text: string): void {
    this.toast.textContent = text; this.toast.classList.add('on');
    clearTimeout(this.toastTimer); this.toastTimer = window.setTimeout(() => this.toast.classList.remove('on'), 1200);
  }
  private toTitle(): void {
    this.session.toTitle();
    this.hud.show(false);
    this.showTouch();
    const now = new Date();
    this.menu.title(this.save.data, this.save.data.daily[dateKey(now)] ?? 0,
      now.toLocaleDateString('en-US', { month: 'long', day: 'numeric' }));
  }
  private pauseGame(): void {
    if (this.measuring) { this.measuring = this.autoplay = false; this.input.clear(); this.menu.leaveReport(); return; }
    if (!this.session.playing) return;
    this.session.pause();
    this.touch.release();
    this.input.clear();
    this.showTouch();
    this.menu.pause(this.save.data, this.session.lesson !== null);
  }
  private resume(): void {
    if (this.portrait || this.lost) return;
    this.menu.hide();
    this.input.clear();
    this.session.resume();
    this.showTouch();
    this.acc = 0;
    this.loop.resetClock();
    this.canvas.focus({ preventScroll: true });
  }
  private onEscape(): void {
    if (this.menu.screen === 'settings') this.menu.closeSettings(this.save.data);
    else if (this.menu.screen === 'code' || this.menu.screen === 'lessons') this.toTitle();
    else if (this.menu.screen === 'lesson') this.learn();
    else if (this.menu.screen === 'report') this.menu.leaveReport();
    else if (this.session.state === 'PAUSED') this.resume();
    else this.pauseGame();
  }
  private onConfirm(): void {
    switch (this.menu.screen) {
      case 'title': this.begin(null); break;
      case 'results': this.begin(this.kind, this.friendSeed); break;
      case 'pause': this.resume(); break;
      case 'onboarding': this.save.data.onboarded = true; this.save.write(); this.launch(); break;
      default: break;
    }
  }
  /** Names the waves, so a friend can ride the same ones. */
  private get waves(): { day: string; code: string; best: number; link: string; beat: number } {
    const now = new Date(), { seed, mode, waveSet: set } = this.session;
    const day = seed === dailySeed(now) ? 'Daily' : now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const c = this.challenge, beat = c && c.seed === seed && c.mode === mode ? c.beat : 0;
    return { day, code: waveCode(seed), best: this.save.bestOn(seed, mode, set), link: challengeLink(location.origin + location.pathname, seed, mode, this.session.total, set), beat };
  }
  /** The assist and ?autoplay=1 ride through the same rules, but what they do is not the player's. */
  private get autopiloted(): boolean { return this.save.data.settings.assist || this.params.get('autoplay') === '1'; }
  private get bestScore(): number { return this.session.mode === 'class' ? this.save.data.classBest : this.save.data.best; }
  private finish(): void {
    const run = this.session.lesson;
    if (run) {
      // A lesson has no grade and no best. It only leaves a tick, and not for the autopilot.
      if (run.passed && !this.autopiloted) this.save.passed(run.lesson.id);
      this.hud.show(false); this.showTouch(); this.menu.lesson(run);
      return;
    }
    // Read first, so the best shown is the one there was to beat.
    const waves = this.waves;
    const s = this.session, total = s.total,
      isBest = !this.autopiloted && this.save.record(total, sessionGrade(total, s.mode), s.seed, this.daily, s.mode, s.waveSet);
    if (!this.autopiloted) this.save.noteSession(sessionLine(s));
    this.hud.show(false);
    this.showTouch();
    this.menu.results(s, isBest, this.bestScore, waves);
  }

  // --- frame ------------------------------------------------------------------------------------

  private stepOnce(): void {
    const s = this.session;
    if (this.autoplay || this.save.data.settings.assist) this.autopilot.update(s, s.input);
    else this.input.writeTo(s.input);
    const before = s.state;
    s.step();
    if (before !== 'AIR' && s.state === 'AIR') this.audio.launch();
    for (const e of s.events) { this.hud.callout(e); this.audio.event(e.type, s.score.combo); this.world?.event(e.type, s.score.combo); }
    this.onStep?.(s);
    s.events.length = 0;
    if (s.state === 'RESULTS' && this.lastState !== 'RESULTS') this.finish();
    this.lastState = s.state;
  }

  private advance(dt: number): void {
    const s = this.session;
    if (s.state === 'PAUSED') return;
    this.acc += dt * s.timeScale;
    while (this.acc >= STEP) { this.acc -= STEP; this.stepOnce(); }
  }

  private draw(dt: number): void {
    const s = this.session;
    if (!this.world) return;
    if (s.cuts !== this.lastCut) {
      this.lastCut = s.cuts;
      // A new beach with every wave in Class Mode, and with every other one in the long session.
      if (s.playing && s.waveIndex > 0 && s.waveIndex !== this.wave && !s.lesson) {
        const moved = s.mode === 'class' || s.waveIndex % 2 === 0;
        if (moved) this.travel();
        if (moved || s.spec.kind) this.greet();
      }
      this.wave = s.waveIndex;
      this.dip.classList.remove('go'); void this.dip.offsetWidth; this.dip.classList.add('go');
    }
    this.world.update(s, this.acc / STEP, s.state === 'PAUSED' ? 0 : dt * s.timeScale, this.reduced);
    if (Math.abs(this.rig.underwater - this.lastUnder) > 0.02) { this.lastUnder = this.rig.underwater; this.under.style.opacity = String(this.lastUnder); }
    this.world.render(this.renderer.gl);
    if (s.playing) { this.hud.update(s, this.world.rider); this.touch.update(s.state, s.cue); }
  }

  private frame(dt: number, rawMs: number): void {
    if (this.lost || this.portrait) return;
    this.advance(dt);
    this.draw(dt);
    if (this.times) { this.times.push(rawMs); this.gpuLag?.frame(this.renderer.gl.getContext() as WebGL2RenderingContext); }
    else if (rawMs < 1000 && this.dyn.sample(rawMs)) this.resize();
    this.statT += rawMs; this.audioT += rawMs;
    if (this.audioT > 80) { this.audioT = 0; this.audio.update(this.session, this.world?.cheer ?? 0); }
    if (this.statT > 500) { this.statT = 0; if (this.perf.classList.contains('on')) this.updatePerf(); }
  }

  private get textureMB(): number { return this.world?.textureMB(this.antialias) ?? 0; }
  private togglePerf(): void { this.perf.classList.toggle('on'); this.updatePerf(); }
  private updatePerf(): void {
    const i = this.renderer.gl.info, b = TIER[this.tier].budget;
    this.perf.textContent =
      `${this.tier}  scale ${this.dyn.scale.toFixed(2)}  ${this.canvas.width}x${this.canvas.height}\n` +
      `p95 ${this.dyn.p95.toFixed(1)} ms  target ${(1000 / TIER[this.tier].fps).toFixed(1)}\n` +
      `calls ${i.render.calls} / ${b.calls}\ntris ${(i.render.triangles / 1000).toFixed(1)}k / ${b.triangles / 1000}k\n` +
      `tex ${this.textureMB.toFixed(1)} / ${b.textureMB} MB (${i.memory.textures})\ngeo ${i.memory.geometries}`;
  }

  // --- lifecycle --------------------------------------------------------------------------------

  private setHidden(h: boolean): void {
    if (h === this.hidden) return;
    this.hidden = h;
    this.input.clear();
    if (h) { this.pauseGame(); this.loop.stop(); this.audio.suspend(); }
    else { this.dyn.clear(); this.loop.resetClock(); if (!this.lost) this.loop.start(); this.audio.resume(); }
  }
  private onContextLost(): void {
    if (this.measuring) this.pauseGame();
    this.lost = true;
    this.wasPlaying = this.session.playing;
    this.session.pause();
    this.touch.release();
    this.input.clear();
    this.loop.stop();
    this.audio.suspend();
    // Let go of the old objects now: once a new context exists they no longer belong to it.
    this.world?.dispose();
    this.world = null;
    this.showCover('Graphics paused', 'The browser took the GPU back. Restoring the ocean.');
  }
  private onContextRestored(): void {
    this.lost = false;
    this.setTier(this.tier);
    this.hideCover();
    this.dyn.clear();
    if (this.wasPlaying) { this.session.resume(); this.showTouch(); }
    this.loop.resetClock();
    if (!this.hidden) { this.loop.start(); this.audio.resume(); }
  }
  private showCover(h: string, p: string): void {
    this.cover.replaceChildren(); el('h2', '', h, this.cover); el('p', '', p, this.cover); this.cover.classList.add('on');
  }
  private hideCover(): void { this.cover.classList.remove('on'); }

  // --- test hooks -------------------------------------------------------------------------------

  private report(times: number[]): BenchReport {
    const i = this.renderer.gl.info, sorted = [...times].sort((a, b) => a - b);
    return {
      tier: this.tier, frames: times.length,
      avgMs: times.reduce((a, b) => a + b, 0) / Math.max(1, times.length),
      p95Ms: sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95))] ?? 0,
      calls: i.render.calls, triangles: i.render.triangles, textureMB: this.textureMB,
      textures: i.memory.textures, geometries: i.memory.geometries,
      width: this.canvas.width, height: this.canvas.height, scale: this.dyn.scale, renderer: this.renderer.name,
      pacing: pacing(times, 1000 / TIER[this.tier].fps), gpuLag: 0,
    };
  }

  /** Ride on autopilot and measure. Records the busiest frame's draw calls and triangles. */
  async bench(seconds = 10, keep: () => boolean = () => true): Promise<BenchReport> {
    const auto = this.autoplay;
    this.autoplay = true;
    if (!this.session.playing) this.startRun(parseSeed(this.params.get('seed')) ?? 1);
    this.times = [];
    // Only for the report: the fence costs a little, and the performance scripts should measure the game alone.
    this.gpuLag = this.measuring ? new GpuLag() : null;
    const t0 = performance.now(), info = this.renderer.gl.info.render;
    let calls = 0, tris = 0;
    while (keep() && performance.now() - t0 < seconds * 1000) {
      await new Promise((r) => requestAnimationFrame(r));
      calls = Math.max(calls, info.calls); tris = Math.max(tris, info.triangles);
    }
    const out = this.report(this.times.slice(3));
    out.calls = calls; out.triangles = tris;
    if (this.gpuLag && !this.lost) out.gpuLag = this.gpuLag.end(this.renderer.gl.getContext() as WebGL2RenderingContext);
    this.gpuLag = null;
    this.times = null;
    this.autoplay = auto;
    return out;
  }

  expose(): void {
    const game = this;
    window.__surf = {
      getState: () => game.session.state,
      startRun: (seed = 1, mode) => game.startRun(seed, mode),
      startLesson: (id, seed) => game.startLesson(id, seed),
      getScore: () => game.session.total,
      setQuality: (q) => { game.urlQuality = null; game.save.data.settings.quality = q; game.applySettings(); },
      getQuality: () => ({ tier: game.tier, guess: game.guess, auto: game.autoTier, benchMs: game.benchMs, scale: game.dyn.scale }),
      debug: {
        loseContext: () => game.renderer.loseContext(),
        restoreContext: () => game.renderer.restoreContext(),
        bench: (s) => game.bench(s),
        freeze: (on) => { if (on) game.loop.stop(); else { game.loop.resetClock(); game.loop.start(); } },
        advance: (seconds, until) => {
          for (let i = 0; i < seconds * 60; i++) {
            game.stepOnce();
            // Keep camera, spray and wake in step without paying for a render.
            if (i % 2 === 0) game.world?.update(game.session, 1, STEP * 2, game.reduced);
            if (until && game.session.state === until) break;
          }
          game.acc = 0;
          return game.session.state;
        },
        render: () => { game.hud.settle(); game.lastCut = game.session.cuts; game.draw(0); },
        autoplay: (on) => { game.autoplay = on; },
        onStep: (fn) => { game.onStep = fn; },
        rider: (on) => { game.world!.showRider = on; },
        info: () => {
          const s = game.session, p = s.surfer;
          return { state: s.state, wave: s.waveIndex, t: s.wave.t, p: s.wave.p, r: p.r, face: p.face, speed: p.speed, heading: p.heading, time: s.time, clock: s.clock, audio: game.audio.state, running: game.loop.running, takeoffOpen: s.takeoffOpen, cue: s.cue, rider: { ...game.world!.rider } };
        },
        report: () => game.report([]),
        place: (id, seed = 7) => { game.held = game.place = Math.max(0, placeIndex(id)); game.layout = seed; const t0 = performance.now(); game.world?.arrive(game.renderer.gl, game.place, seed); game.dress(); return performance.now() - t0; },
        where: () => PLACES[game.place]!.id,
      },
    };
  }
}

declare global {
  interface Window {
    __surf: {
      getState(): GameState;
      startRun(seed?: number, mode?: Mode): void;
      startLesson(id: LessonId, seed?: number): void;
      getScore(): number;
      setQuality(q: QualitySetting): void;
      getQuality(): { tier: Tier; guess: Tier; auto: Tier; benchMs: number; scale: number };
      debug: {
        loseContext(): void; restoreContext(): void; bench(seconds?: number): Promise<BenchReport>;
        freeze(on: boolean): void; advance(seconds: number, until?: GameState): GameState; render(): void;
        autoplay(on: boolean): void; rider(on: boolean): void; onStep(fn: ((s: Session) => void) | null): void; report(): BenchReport;
        place(id: string, seed?: number): number; where(): string;
        info(): { state: GameState; wave: number; t: number; p: number; r: number; face: number; speed: number; heading: number; time: number; clock: number; audio: string; running: boolean; takeoffOpen: boolean; cue: Cue | null; rider: { x: number; y: number; top: number; bottom: number; tube: boolean } };
      };
    };
  }
}

if (!resetting(location.search)) {
  const game = new Game();
  game.expose();
  game.boot();
  saveForOffline(BUILD, () => game.idle);
  if (new URLSearchParams(location.search).get('bench') === '1') {
    void game.bench(10).then((r) => { document.documentElement.dataset['bench'] = JSON.stringify(r); });
  }
}
