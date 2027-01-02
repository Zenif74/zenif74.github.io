import { SCORING } from '../config/scoring.ts';
import { RESET_HOLD_SECONDS } from '../config/controls.ts';
import { clamp, damp, DEG, lerp, smoothstep, wrapAngle } from '../core/mathx.ts';
import {
  canLaunch, inPumpZone, jumpLive, isCleanLip, launch, lipSpeed, locate, newAirMemory, newRideMemory, PHYS, stepAir, stepRide,
} from './physics.ts';
import { LessonRun, type LessonId } from './lessons.ts';
import { airPoints, flips, halfTurns, lateDropPoints, liveTotal, ScoreKeeper, type WaveScore } from './scoring.ts';
import { emptyInput, type Callout, type Cue, type GameState, type InputState, type SimEvent, type WipeoutCause } from './state.ts';
import { copySurfer, newSurfer } from './surfer.ts';
import {
  collapseAt, crestZ, curlAt, evalWave, faceWidth, makeWaves, newWaveState, sectionAt, SECTIONS, TAKEOFF_LEAD, tubeCloses, WAVE_CELERITY, WAVE_SET, waveHeight,
  zoneAt, type Mode, type Section, type WaveSpec, type Zone,
} from './wave.ts';

export const SESSION_SECONDS = 180;
export const STEP = 1 / 60;
const APPROACH = 4.2;
const MENU_WAVE: WaveSpec = { index: 0, height: 2.7, peel: 7, duration: 18, barrel: 1, open: 0.3, last: false };
const PADDLE_Z = -2.6;
/** Wave clock when a paddle-out begins. The takeoff opens about half a second later. */
const PADDLE_START = -1.7;
/** Seconds between a clean finish and the next wave. */
const EXIT_TIME = 0.7;
const TAKEOFF_TIME = 0.7;
/** Further ahead of the break than this, m, the tuck alone does not get the rider back in time. */
const FAR_AHEAD = 19;
/** Extra speed on the first drop, m/s, so that the first climb can already end in an air. */
const OPENER_PUSH = 1.2;
/** Speed the barrel spits a rider out with, m/s. */
const SPIT = 2.4;
/**
 * How deep the coach sends a player, and the wave progress before the tube closes at which it says to come up. A player
 * who obeys up to 0.8 s late still gets out of every barrel, see tests/unit/session.test.ts.
 */
export const COACH_DEPTH = 0.35;
const COACH_LEAVE = 0.12;
/** The coach asks for a launch only with this long left before the closeout, s. Later, a slow reader comes down in it. */
const LAST_LAUNCH = 2.2;
/** An emptied Flow bar is mentioned after a fall from this much up. */
const FLOW_MISSED = 20;
/** Barrels ridden at least this deep count as knowing how. After two the coach stops asking. */
export const DEEP = 0.5;
/** Extra drive while Flow is full. */
const FLOW_DRIVE = 1.08;
/** Seconds under the lip without tucking (longer on the first wave), against a barrel wall, and after letting go of the tuck. */
const LIP_GRACE = 1.8, WALL_GRACE = 0.9, TUCK_GRACE = 0.6, CAUGHT_GRACE = 0.85;
/** The same on the first wave, for a player who is still finding the keys. The skill the wave asks for does not change. */
const FIRST_LIP_GRACE = 4, FIRST_WALL_GRACE = 1.6, FIRST_CAUGHT_GRACE = 1.4;
export const WIPEOUT_TIME = 1;
const WIPEOUT_SPEED = 0.75;

/** Runs a session at a fixed step. Knows nothing about rendering, so it also runs in Node. */
export class Session {
  state: GameState = 'TITLE';
  seed = 1;
  mode: Mode = 'full';
  waves: WaveSpec[] = makeWaves(1);
  /** Which order of waves the code stands for, see makeWaves. */
  waveSet = WAVE_SET;
  waveIndex = 0;
  readonly wave = newWaveState();
  readonly surfer = newSurfer();
  readonly prev = newSurfer();
  readonly score = new ScoreKeeper();
  readonly input: InputState = emptyInput();
  readonly results: WaveScore[] = [];
  readonly events: SimEvent[] = [];
  /** Simulated seconds since the session began. */
  time = 0;
  /** Clock for the water. Restarts with each session, so a seed always meets the same ripples. */
  clock = 0;
  stateTime = 0;
  /** Slow motion factor for the main loop. */
  timeScale = 1;
  slowmo = 0;
  reducedMotion = false;
  /** Time left before the next wave after a clean finish, or -1. */
  ending = -1;
  /** Increments whenever the camera should cut. */
  cuts = 0;
  biggestAir = 0;
  longestBarrel = 0;
  topSpeed = 0;
  /** Falls, and when the first air landed and the first barrel began, in session seconds, or -1. Only for the session line. */
  falls = 0;
  firstAir = -1;
  firstBarrel = -1;
  /** What the falls were, paddle-outs that missed the wave, and the deepest point of any barrel. For the advice on the results. */
  readonly causes: Partial<Record<WipeoutCause, number>> = {};
  missed = 0;
  deepest = 0;
  takeoffOpen = false;
  resetHold = 0;
  /** Good pumps and climbs to the lip so far, so the coach knows when to stop. */
  private pumps = 0;
  private climbs = 0;
  /** Barrels come out of, and those that went deep, so the coach asks for depth only from somebody who can hold on. */
  private escapes = 0;
  private deepRuns = 0;
  private runDepth = 0;
  private low = false;
  private chased = false;
  /** A launch attempt is running, and whether it has reached the lip. */
  private trying = false;
  private triedLip = false;
  /** The lip is coming up with speed to spare. */
  private launching = false;
  /** This wave has had an air. */
  private flown = false;
  /** Seconds since the player last did anything that counts. */
  private idleTime = 0;
  private ride = newRideMemory();
  private air = newAirMemory();
  private lipTimer = 0;
  private caughtTimer = 0;
  private slowTimer = 0;
  private wallTimer = 0;
  private tuckLost = 0;
  private paddle = 0;
  private turnAcc = 0;
  private maxHeading = 0;
  private upTime = 9;
  private snapCool = 0;
  private floatAcc = 0;
  private barrelRun = 0;
  private closeoutCalled = false;
  private jumpHeld = false;
  private resumeState: GameState = 'RIDE';
  /** The lesson being ridden, or just ridden. Null in the main modes. */
  lesson: LessonRun | null = null;

  start(seed: number, mode: Mode = 'full', set = WAVE_SET): void { this.waveSet = set; this.open(seed, mode, makeWaves(seed, mode, set), null); }
  /** One skill on one wave, which starts again after a fall until the lesson is passed or its time is up. */
  startLesson(id: LessonId, seed = 1): void { const l = new LessonRun(id, seed); this.open(seed, 'class', [l.spec], l); }

  private open(seed: number, mode: Mode, waves: WaveSpec[], lesson: LessonRun | null): void {
    this.seed = seed;
    this.mode = mode;
    this.waves = waves;
    this.lesson = lesson;
    this.waveIndex = 0;
    this.results.length = 0;
    this.time = this.clock = this.wave.flow = 0;
    this.biggestAir = 0; this.longestBarrel = 0; this.topSpeed = 0;
    this.falls = this.missed = this.deepest = 0; this.firstAir = this.firstBarrel = -1;
    for (const c of Object.keys(this.causes) as WipeoutCause[]) delete this.causes[c];
    this.escapes = this.deepRuns = this.runDepth = 0;
    this.pumps = this.climbs = 0; this.low = false;
    this.wave.x0 = 0;
    this.surfer.x = 0;
    this.score.resetSession();
    this.beginWave();
  }

  get spec(): WaveSpec { return this.waves[this.waveIndex]!; }
  get section(): Section { return sectionAt(this.wave.p); }
  get zone(): Zone { return zoneAt(this.surfer.r, this.wave); }
  get timeLeft(): number { return Math.max(0, SESSION_SECONDS - this.time); }
  /** Class Mode ends with its third wave, so only the long session has a clock. */
  private get timeUp(): boolean { return this.mode === 'full' && this.time >= SESSION_SECONDS; }
  get pumpReady(): boolean { return this.state === 'RIDE' && inPumpZone(this.surfer.face); }
  /** Enough time has passed since the last pump for another one. */
  get pumpCooled(): boolean { return this.ride.pumpCool <= 0; }
  get playing(): boolean {
    return this.state !== 'TITLE' && this.state !== 'LOADING' && this.state !== 'RESULTS' && this.state !== 'PAUSED';
  }

  /** How close the whitewater is to the board, 0..1. */
  get threat(): number {
    if (this.state !== 'RIDE') return 0;
    const w = this.wave, edge = lerp(-3.5, -8, w.hollow) + w.lead * 0.5;
    return 1 - clamp((this.surfer.r - edge) / 5, 0, 1);
  }

  /** What a coach would shout now. The basics go quiet once the player has shown them. */
  get cue(): Cue | null { return this.lesson ? this.lesson.cue(this, this.coach) : this.coach; }
  private get coach(): Cue | null {
    const s = this.surfer, w = this.wave, i = this.input;
    if (this.state === 'PADDLE') return this.takeoffOpen ? 'takeoff' : 'paddle';
    // 'tuck' stays up while all is well: a prompt that goes away the moment it is obeyed reads as done, and the key comes up.
    if (this.state === 'BARREL') return !i.tuck ? 'tuck' : this.closing && i.stall ? 'ease' : s.face > 1 ? 'barrelUp' : s.face < 0.4 ? 'barrelDown' : this.canGoDeeper ? 'deeper' : 'tuck';
    if (this.state !== 'RIDE' || this.ending >= 0) return null;
    if (w.p > PHYS.exitFrom) return 'exit';
    // The tube opens behind a rider in trim. Holding the tuck drops back into it, so that is the one thing to say,
    // for as long as it takes. Only somebody far out on the shoulder has to slow down first.
    if (w.calling && this.threat < 0.45) {
      if (s.r > FAR_AHEAD && s.r < 30) return 'slow';
      if (s.r < 30) return 'tuck';
    }
    if (this.launching && (SECTIONS.shoulder - w.p) * this.spec.duration > LAST_LAUNCH) return 'launch';
    if (this.threat > 0.45) return 'run';
    // Once the basics are shown, the coach only speaks to set up the first air of a wave, or after a lull.
    if (this.pumps >= 4 && this.climbs >= 3 && this.idleTime < 3 && (this.flown || w.p > 0.7)) return null;
    // On the way down the prompt leads by the time a press stays live, so an instant press is not too early.
    if (this.ride.pumpCool <= 0 && inPumpZone(s.face - (s.vz * 0.2) / faceWidth(s.r, w)) && s.face < 1.12) return 'pump';
    // After a pump, go up. From the top, come down again.
    const makesLip = s.heading > -0.3 && s.face > 0.3 && lipSpeed(s) > PHYS.airMinSpeed + 0.2;
    if (s.face > 0.6 || (s.heading > 0.2 && s.face > 0.3) || makesLip) return 'climb';
    return 'drop';
  }

  /** The tube is about to shut, so somebody deep inside has to come forward now. */
  get closing(): boolean { return this.state === 'BARREL' && this.wave.p > tubeCloses(this.spec, this.wave.p) - COACH_LEAVE; }
  private get canGoDeeper(): boolean { return this.escapes > 0 && this.deepRuns < 2 && !this.closing && this.depth < COACH_DEPTH; }

  /** Best-three total, counting the wave in progress. */
  get total(): number {
    return liveTotal(this.results, this.playing || this.state === 'PAUSED' ? Math.round(this.score.score) : 0);
  }

  pause(): void {
    if (!this.playing) return;
    this.resumeState = this.state;
    this.state = 'PAUSED';
  }
  resume(): void { if (this.state === 'PAUSED') this.state = this.resumeState; }
  toTitle(): void { this.set('TITLE'); this.cuts++; }

  private set(s: GameState): void { this.state = s; this.stateTime = 0; this.surfer.poseTime = 0; }
  private emit(type: Callout, points = 0, note?: string): void {
    if (type === 'AIR' && this.firstAir < 0) this.firstAir = this.time;
    if (type === 'BARREL' && this.firstBarrel < 0) this.firstBarrel = this.time;
    this.events.push(note ? { type, points, note } : { type, points });
  }

  /** How deep in the barrel, 0 at the mouth to 1 beside the foam. */
  get depth(): number { return clamp((this.wave.lead - 1 - this.surfer.r) / 11, 0, 1); }

  /** Seconds inside the barrel being ridden now. */
  get inside(): number { return this.state === 'BARREL' ? this.barrelRun : 0; }

  /** Give up this wave and go to the next. The score so far counts. */
  skipWave(): void { if (this.playing) this.finishWave(); }

  private beginWave(): void {
    const s = this.surfer;
    const x = s.x;
    Object.assign(s, newSurfer());
    s.x = x; s.z = PADDLE_Z;
    this.wave.x0 = x + TAKEOFF_LEAD - (this.lesson?.lesson.start ?? TAKEOFF_LEAD);
    this.score.resetWave();
    this.ride = newRideMemory();
    this.air = newAirMemory();
    this.lipTimer = this.caughtTimer = this.slowTimer = this.wallTimer = this.tuckLost = 0;
    this.turnAcc = this.maxHeading = this.floatAcc = this.barrelRun = this.paddle = 0;
    this.upTime = 9; this.snapCool = 0;
    this.closeoutCalled = this.chased = this.trying = this.flown = this.launching = false;
    this.takeoffOpen = false;
    this.ending = -1;
    this.timeScale = 1; this.slowmo = 0;
    this.jumpHeld = this.input.jump;
    const first = this.waveIndex === 0;
    evalWave(this.spec, first ? 0 : PADDLE_START, APPROACH, this.wave);
    locate(s, this.wave);
    if (first) { s.z = crestZ(s.r, this.wave) - faceWidth(s.r, this.wave) * 0.3; locate(s, this.wave); }
    s.y = waveHeight(s.x, s.z, this.clock, this.wave);
    copySurfer(s, this.prev);
    this.cuts++;
    // The first wave starts on the drop. Nobody should wait for the first thing to happen.
    if (first) this.dropIn(); else this.set('PADDLE');
  }

  private dropIn(): void {
    const s = this.surfer;
    s.speed = this.spec.peel * lerp(0.95, 1.2, clamp((0.95 - s.face) / 0.7, 0, 1)) + this.paddle * 0.6 + (this.waveIndex === 0 ? OPENER_PUSH : 0);
    s.heading = -0.75;
    this.takeoffOpen = false;
    this.emit('DROP IN', this.score.bonus(SCORING.dropIn));
    this.set('TAKEOFF');
  }

  private finishWave(): void {
    if (this.lesson) { this.timeScale = 1; if (this.lesson.passed) this.set('RESULTS'); else this.beginWave(); return; }
    const r = this.score.finish();
    this.results.push(r);
    this.biggestAir = Math.max(this.biggestAir, r.airTime);
    this.longestBarrel = Math.max(this.longestBarrel, this.score.longestBarrel);
    this.topSpeed = Math.max(this.topSpeed, r.topSpeed);
    this.waveIndex++;
    this.timeScale = 1;
    if (this.waveIndex >= this.waves.length || this.timeUp) {
      this.waveIndex = Math.min(this.waveIndex, this.waves.length - 1);
      this.set('RESULTS');
    } else this.beginWave();
  }

  private wipeout(cause: WipeoutCause): void {
    this.falls++;
    this.causes[cause] = (this.causes[cause] ?? 0) + 1;
    const flowLost = this.score.flow >= FLOW_MISSED || this.score.pocketTimer > 0;
    this.score.wipeout();
    const lost = this.state === 'BARREL' ? this.score.loseBarrel() : 0;
    this.events.push({ type: 'WIPEOUT', points: 0, cause, ...(lost > 0 ? { lost } : {}), ...(flowLost ? { flowLost } : {}) });
    const s = this.surfer;
    s.vx = s.speed * 0.6; s.vy = Math.max(s.vy, 2.6); s.vz = -1.5;
    this.set('WIPEOUT');
    this.timeScale = this.reducedMotion ? 1 : WIPEOUT_SPEED;
  }

  private exitClean(bonus: boolean): void {
    if (this.ending >= 0) return;
    if (bonus) {
      this.score.cleanExit = true;
      this.emit('CLEAN EXIT', this.score.maneuver('cleanExit', SCORING.cleanExit));
    }
    this.ending = EXIT_TIME;
  }

  step(): void {
    const dt = STEP;
    if (this.state === 'PAUSED' || this.state === 'LOADING') return;
    this.clock += dt;
    this.stateTime += dt;
    this.surfer.poseTime += dt;
    const w = this.wave, from = this.events.length;
    copySurfer(this.surfer, this.prev);
    if (this.state === 'TITLE' || this.state === 'RESULTS') { this.idle(dt); return; }

    this.time += dt;
    const flowRate = lerp(1.4, WAVE_CELERITY, smoothstep(-0.4, 0.9, w.t));
    w.flow += flowRate * dt;
    evalWave(this.spec, w.t + dt, APPROACH, w);
    if (this.slowmo > 0) {
      this.slowmo -= dt;
      this.timeScale = this.slowmo > 0 ? 0.5 : 1;
    }
    this.resetHold = this.input.reset ? this.resetHold + dt : 0;
    if (this.resetHold >= RESET_HOLD_SECONDS) { this.resetHold = -99; this.finishWave(); return; }

    switch (this.state) {
      case 'PADDLE': this.stepPaddle(dt); break;
      case 'TAKEOFF': this.stepTakeoff(dt); break;
      case 'RIDE': case 'BARREL': this.stepRiding(dt); break;
      case 'AIR': this.stepAirborne(dt); break;
      case 'WIPEOUT': this.stepWipeout(dt); break;
    }
    if (this.playing) {
      if (this.score.filled) { this.score.filled = false; this.emit('FLOW FULL'); }
      const riding = this.state === 'RIDE' || this.state === 'BARREL' || this.state === 'AIR';
      this.score.tick(dt, riding && this.surfer.speed < 3.5);
      if (this.lesson?.watch(this, dt, from)) { this.timeScale = 1; this.set('RESULTS'); }
    }
  }

  /** A wave keeps rolling behind the menus so the title has something to look at. */
  private idle(dt: number): void {
    const w = this.wave;
    w.flow += WAVE_CELERITY * dt;
    const t = 7.2 + Math.sin(this.clock * 0.12) * 0.5;
    evalWave(MENU_WAVE, t, APPROACH, w);
    const s = this.surfer;
    s.r = 20.5 + Math.sin(this.clock * 0.5) * 1.2;
    s.x = w.sb + s.r;
    s.z = crestZ(s.r, w) - faceWidth(s.r, w) * (0.55 + 0.2 * Math.sin(this.clock * 0.7));
    s.heading = Math.cos(this.clock * 0.7) * -0.3;
    s.rail = Math.sin(this.clock * 0.7) * 0.4;
    s.speed = 7.5; s.crouch = 0.35; s.airYaw = s.airRoll = 0; s.grab = false;
    s.y = waveHeight(s.x, s.z, this.clock, w);
    locate(s, w);
  }

  private stepPaddle(dt: number): void {
    const s = this.surfer, w = this.wave, i = this.input;
    if (this.timeUp) { this.finishWave(); return; }
    this.paddle = damp(this.paddle, i.pump ? 1 : 0, 3, dt);
    s.speed = 0.6 + this.paddle * 1.6;
    // Paddling keeps the board ahead of the crest a little longer. Unridden, the wave passes underneath.
    if (w.t > 0) s.z += (2.3 - this.paddle * 0.9) * dt;
    s.x += this.paddle * 0.5 * dt;
    locate(s, w);
    s.y = waveHeight(s.x, s.z, this.clock, w);
    s.heading = -0.5;
    const open = s.face < 0.98 && s.face > -0.02 && w.t > -1.2;
    if (open && !this.takeoffOpen) this.emit('TAKE OFF');
    this.takeoffOpen = open;
    // Holding Space from a moment before the window opens still counts.
    const pressed = i.jump && (!this.jumpHeld || this.stateTime > 0.5);
    if (!i.jump) this.jumpHeld = false;
    if (open && pressed) {
      const late = s.face < 0.36;
      if (late) this.emit('LATE DROP', this.score.maneuver('lateDrop', lateDropPoints(s.face)));
      if (w.t < 0) w.t = Math.min(0, w.t + 0.3);
      this.dropIn();
    } else if (s.face < -0.35) {
      this.missed++;
      this.emit('MISSED IT');
      this.finishWave();
    }
  }

  private stepTakeoff(dt: number): void {
    const s = this.surfer, w = this.wave;
    const k = clamp(this.stateTime / TAKEOFF_TIME, 0, 1);
    s.x += s.speed * dt;
    s.r = s.x - w.sb;
    const target = crestZ(s.r, w) - faceWidth(s.r, w) * 0.74;
    s.z = damp(s.z, target, 3.2, dt);
    s.heading = lerp(-0.75, -0.1, smoothstep(0.3, 1, k));
    s.crouch = lerp(1, 0.45, k);
    locate(s, w);
    s.y = waveHeight(s.x, s.z, this.clock, w);
    this.score.ride(s.speed * dt, s.speed);
    if (k >= 1) { this.ride.pumpHeld = this.input.pump; this.ride.jumpHeld = this.input.jump; this.set('RIDE'); }
  }

  private stepRiding(dt: number): void {
    const s = this.surfer, w = this.wave, i = this.input, m = this.ride;
    const barrel = this.state === 'BARREL';
    const before = s.heading;
    stepRide(s, m, i, w, this.spec.peel * (this.score.pocketTimer > 0 ? FLOW_DRIVE : 1), barrel, this.clock, dt);
    if (m.pumpResult > 0) { this.emit('PUMP'); this.score.addFlow(SCORING.flowPerPump); }
    else if (m.pumpResult < 0) this.emit(m.pumpResult === -1 ? 'TOO HIGH' : m.pumpResult === -2 ? 'EARLY' : 'LATE');
    if (m.pumpResult > 0) this.pumps++;
    this.idleTime = m.pumpResult > 0 || this.events.some((e) => e.points > 0) ? 0 : this.idleTime + dt;
    if (this.ending < 0) this.score.ride(s.vx * dt, s.speed);

    if (this.ending >= 0) {
      this.ending -= dt;
      if (this.ending < 0) this.finishWave();
      return;
    }
    if (!barrel) this.detectManeuvers(before, dt);
    // Outrunning the foam after it had nearly arrived is worth something.
    if (this.threat > 0.7) this.chased = true;
    else if (this.chased && this.threat < 0.2) { this.chased = false; this.emit('CLOSE CALL', this.score.maneuver('closeCall', SCORING.closeCall)); }
    if (s.face > 0.75) this.low = true; else if (this.low && s.face < 0.3) { this.low = false; this.climbs++; }

    if (!this.closeoutCalled && this.section === 'Closeout') { this.closeoutCalled = true; this.emit('CLOSEOUT'); }

    if (!barrel && canLaunch(s, m, w)) {
      this.trying = this.launching = false; this.flown = true;
      this.air = newAirMemory();
      this.air.clean = isCleanLip(m);
      launch(s, this.air.clean);
      m.jumpBuffer = 9;
      if (this.air.clean) { this.score.addFlow(SCORING.flowPerRisk); this.emit('CLEAN LIP'); }
      this.turnAcc = this.maxHeading = this.floatAcc = 0;
      const hang = (s.vy * 2) / 8.2;
      if (hang > 0.5 && !this.reducedMotion) this.slowmo = hang > 1.1 ? 0.4 : 0.3;
      this.set('AIR');
      return;
    }
    this.watchLip();
    if (!barrel) this.explainLaunch();

    const curl = curlAt(s.r, w), collapse = collapseAt(s.r, w);
    const tube = w.hollow > 0.6 && curl > 0.72;
    if (barrel) this.stepBarrel(tube, curl, collapse, dt);
    else {
      if (tube && i.tuck && s.face > 0.2 && s.face < 1.2) {
        this.barrelRun = this.runDepth = 0; this.wallTimer = 0; this.tuckLost = 0; this.lipTimer = 0;
        this.emit('BARREL');
        if (!this.reducedMotion) this.slowmo = 0.45;
        this.set('BARREL');
        return;
      }
      // The lip lands on anyone standing under it.
      this.lipTimer = tube && s.face > 0.12 ? this.lipTimer + dt : 0;
      this.caughtTimer = collapse > 0.35 ? this.caughtTimer + dt : Math.max(0, this.caughtTimer - dt);
      // The first barrel comes seconds after the start, so it waits longer for a player who is still reading.
      const first = this.waveIndex === 0, grace = first ? FIRST_LIP_GRACE : LIP_GRACE;
      if (this.lipTimer > grace || this.caughtTimer > (first ? FIRST_CAUGHT_GRACE : CAUGHT_GRACE)) {
        this.wipeout(this.lipTimer > grace ? 'lip' : this.section === 'Closeout' ? 'closeout' : 'caught');
        return;
      }
    }
    if (this.state === 'WIPEOUT') return;
    this.slowTimer = s.speed < 2 ? this.slowTimer + dt : 0;
    if (this.slowTimer > 1.5) { this.wipeout('slow'); return; }

    // Off the wave: over the back, or so far down the shoulder that there is nothing left to ride.
    if (crestZ(s.r, w) - s.z < -1.1) this.exitClean(s.speed > 1.5 && this.stateTime + this.score.distance > 8);
    else if (s.r > 62) this.exitClean(false);
    else if (w.t > this.spec.duration + 2.5) this.exitClean(true);
  }

  private stepBarrel(tube: boolean, curl: number, collapse: number, dt: number): void {
    const s = this.surfer;
    this.score.barrel(dt, this.depth);
    this.barrelRun += dt;
    this.runDepth = Math.max(this.runDepth, this.depth); this.deepest = Math.max(this.deepest, this.runDepth);
    this.wallTimer = s.face < 0.2 || s.face > 1.28 ? this.wallTimer + dt : 0;
    this.caughtTimer = collapse > 0.45 ? this.caughtTimer + dt : 0;
    this.tuckLost = this.input.tuck ? 0 : this.tuckLost + dt;
    const cause = this.wallTimer > (this.waveIndex === 0 ? FIRST_WALL_GRACE : WALL_GRACE) ? 'wall' : this.caughtTimer > 0.35 ? 'shut' : this.tuckLost > TUCK_GRACE && tube ? 'stoodUp' : null;
    if (cause) { this.wipeout(cause); return; }
    if (!tube && curl < 0.62) {
      this.score.keepBarrel();
      if (this.barrelRun > 0.5) {
        this.escapes++;
        if (this.runDepth >= DEEP) this.deepRuns++;
        this.score.cleanExit = true;
        s.speed = Math.min(PHYS.maxSpeed, s.speed + SPIT);
        this.emit('BARREL EXIT', this.score.maneuver('barrelExit', Math.round(SCORING.barrelExit + SCORING.barrelExitPerSecond * this.barrelRun)), `${this.barrelRun.toFixed(1)} s inside`);
      }
      this.ride.pumpHeld = this.input.pump;
      this.set('RIDE');
    }
  }

  private detectManeuvers(before: number, dt: number): void {
    const s = this.surfer;
    const d = wrapAngle(s.heading - before);
    const deg = s.heading / DEG;
    this.snapCool -= dt;
    if (s.speed < 4) { this.turnAcc = 0; return; }

    if (this.ride.overLip) this.floatAcc += dt;
    else if (this.floatAcc > 0 && s.face > 0.2) {
      if (this.floatAcc > 0.45) this.emit('FLOATER', this.score.maneuver('floater', SCORING.floater));
      this.floatAcc = 0;
    }

    if (Math.abs(deg) > Math.abs(this.maxHeading)) this.maxHeading = deg;
    if (deg > 30) this.upTime = 0; else this.upTime += dt;
    if (deg < -8 && this.upTime < 0.55 && s.face < 0.5 && this.input.left && this.snapCool <= 0) {
      this.emit('SNAP', this.score.maneuver('snap', SCORING.snap));
      this.snapCool = 1.4; this.upTime = 9; this.turnAcc = 0;
    }
    if (Math.abs(this.maxHeading) > 100 && Math.abs(deg) < 45) {
      this.emit('CUTBACK', this.score.maneuver('cutback', SCORING.cutback));
      this.maxHeading = deg; this.turnAcc = 0; this.snapCool = 1;
    } else if (Math.abs(deg) < 12) this.maxHeading = deg;

    if (Math.abs(s.rail) < 0.25 || Math.sign(d) !== Math.sign(this.turnAcc)) this.turnAcc = 0;
    if (Math.abs(s.rail) > 0.25) {
      this.turnAcc += d / DEG;
      if (Math.abs(this.turnAcc) > 62) {
        this.emit('CARVE', this.score.maneuver('carve', SCORING.carve));
        this.turnAcc = -Math.sign(this.turnAcc) * 40;
      }
    }
  }

  /**
   * The launch prompt opens early on a climb that will still have speed at the lip. It stays up while the board
   * points up the face, so a slow reader is not told to launch and then to drop.
   */
  private watchLip(): void {
    const s = this.surfer;
    const up = s.face < 0.7 && collapseAt(s.r, this.wave) < 0.2 && (this.launching ? s.speed : lipSpeed(s) - 0.4) > PHYS.airMinSpeed;
    const aimed = this.launching ? s.heading > 0.05 || s.face < 0.24 : s.heading > 0.35;
    this.launching = up && aimed && this.ride.floatTime < 0.5;
  }

  /** A press of Space that ran out without a launch gets one reason. */
  private explainLaunch(): void {
    const s = this.surfer, m = this.ride;
    if (m.jumpBuffer === 0) { this.trying = true; this.triedLip = false; }
    if (!this.trying) return;
    this.triedLip ||= s.face < 0.24;
    if (jumpLive(m)) return;
    this.trying = false;
    this.emit(!this.triedLip ? 'NOT AT THE LIP' : s.speed <= PHYS.airMinSpeed ? 'TOO SLOW' : 'WRONG ANGLE');
  }

  private stepAirborne(dt: number): void {
    const s = this.surfer, a = this.air;
    const res = stepAir(s, a, this.input, this.wave, this.clock, dt);
    this.score.ride(s.vx * dt, s.speed);
    if (res === 'none') return;
    this.score.airTime = Math.max(this.score.airTime, a.time);
    this.ride.jumpHeld = this.input.jump; this.ride.jumpBuffer = 9; this.ride.pumpHeld = this.input.pump;
    this.ride.floatTime = 0;
    if (res === 'bad') { this.wipeout('landing'); return; }
    const yaw = a.yawInput / DEG, roll = a.rollInput / DEG, grab = a.grabTime > 0.2, tricks = [`${a.apex.toFixed(1)} m up`];
    if (a.clean) tricks.push('Clean lip');
    if (halfTurns(yaw) > 0) tricks.push(String(halfTurns(yaw) * 180));
    if (flips(roll) > 0) tricks.push('Flip');
    if (grab) tricks.push('Grab');
    this.emit('AIR', this.score.maneuver('air', airPoints(yaw, grab, roll, a.clean)), tricks.join(' + '));
    this.upTime = 9;
    this.set('RIDE');
  }

  private stepWipeout(dt: number): void {
    const s = this.surfer, w = this.wave;
    s.vx = damp(s.vx, this.spec.peel * 0.35, 1.2, dt);
    s.vy -= 9.81 * dt;
    s.x += s.vx * dt; s.z += s.vz * dt; s.y += s.vy * dt;
    s.airRoll += 6 * dt * Math.max(0, 1 - this.stateTime * 0.6);
    s.airYaw += 3.5 * dt * Math.max(0, 1 - this.stateTime * 0.6);
    locate(s, w);
    const floor = waveHeight(s.x, s.z, this.clock, w) - 0.25 - 0.45 * smoothstep(0.7, 1.7, this.stateTime);
    if (s.y < floor) { s.y = floor; s.vy = 0; s.vz *= 0.9; }
    if (this.stateTime >= WIPEOUT_TIME) this.finishWave();
  }
}
