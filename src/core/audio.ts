import type { Session } from '../game/session.ts';
import type { Callout } from '../game/state.ts';
import { clamp } from './mathx.ts';

/** All sound is synthesised. Nothing is created until the first key press or tap. */
export class AudioEngine {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private sfx!: GainNode;
  private music!: GainNode;
  private white!: AudioBuffer;
  private pink!: AudioBuffer;
  private ocean!: { gain: GainNode; filter: BiquadFilterNode };
  private wash!: { gain: GainNode; filter: BiquadFilterNode; pan: StereoPannerNode };
  private rail!: { gain: GainNode; filter: BiquadFilterNode };
  private wind!: { gain: GainNode; filter: BiquadFilterNode };
  private tube!: { gain: GainNode; filter: BiquadFilterNode };
  private crowd!: { gain: GainNode; filter: BiquadFilterNode };
  private pad!: GainNode;
  private volumes = { sfx: 0.8, music: 0.4, muted: false };

  get running(): boolean { return this.ctx?.state === 'running'; }
  get state(): string { return this.ctx?.state ?? 'none'; }

  setVolumes(sfx: number, music: number, muted: boolean): void {
    const was = this.volumes.muted;
    this.volumes = { sfx, music, muted };
    // Turning sound on is always a tap or a key, which is what Safari asks for before it lets a page make a sound.
    if (was && !muted) this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.sfx.gain.setTargetAtTime(sfx, t, 0.03);
    this.music.gain.setTargetAtTime(music, t, 0.03);
    this.master.gain.setTargetAtTime(muted ? 0 : 0.9, t, 0.02);
    if (muted) this.suspend();
  }

  /** Call from a user gesture. Safe to call every time. Muted, nothing is made or run: a silent class pays nothing for sound. */
  unlock(): void {
    if (this.volumes.muted) return;
    if (!this.ctx) {
      try { this.ctx = new AudioContext(); this.build(this.ctx); } catch { this.ctx = null; return; }
    }
    if (this.ctx.state !== 'running') void this.ctx.resume().catch(() => {});
  }
  suspend(): void { if (this.ctx?.state === 'running') void this.ctx.suspend().catch(() => {}); }
  resume(): void { if (this.ctx && !this.volumes.muted && this.ctx.state !== 'running') void this.ctx.resume().catch(() => {}); }

  private build(c: AudioContext): void {
    this.master = c.createGain();
    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 6; comp.attack.value = 0.004; comp.release.value = 0.2;
    this.master.connect(comp).connect(c.destination);
    this.sfx = c.createGain(); this.music = c.createGain();
    this.sfx.connect(this.master); this.music.connect(this.master);

    const len = c.sampleRate * 3;
    this.white = c.createBuffer(1, len, c.sampleRate);
    this.pink = c.createBuffer(1, len, c.sampleRate);
    const w = this.white.getChannelData(0), p = this.pink.getChannelData(0);
    let a = 0, b = 0, d = 0;
    for (let i = 0; i < len; i++) {
      const x = Math.random() * 2 - 1;
      w[i] = x;
      a = 0.99765 * a + x * 0.099; b = 0.963 * b + x * 0.2965; d = 0.57 * d + x * 1.0527;
      p[i] = (a + b + d + x * 0.1848) * 0.16;
    }
    // Cross-fade the loop point so the bed has no click.
    for (const buf of [w, p]) for (let i = 0; i < 2000; i++) { const k = i / 2000; buf[i] = buf[i]! * k + buf[len - 2000 + i]! * (1 - k); }

    const layer = (buf: AudioBuffer, type: BiquadFilterType, freq: number, q: number): { gain: GainNode; filter: BiquadFilterNode } => {
      const src = c.createBufferSource(); src.buffer = buf; src.loop = true; src.loopEnd = (len - 2000) / c.sampleRate;
      const filter = c.createBiquadFilter(); filter.type = type; filter.frequency.value = freq; filter.Q.value = q;
      const gain = c.createGain(); gain.gain.value = 0;
      src.connect(filter).connect(gain); src.start(0, Math.random() * 2);
      return { gain, filter };
    };
    this.ocean = layer(this.pink, 'lowpass', 520, 0.3); this.ocean.gain.connect(this.sfx);
    const lfo = c.createOscillator(), depth = c.createGain();
    lfo.frequency.value = 0.09; depth.gain.value = 170; lfo.connect(depth).connect(this.ocean.filter.frequency); lfo.start();

    const wash = layer(this.pink, 'lowpass', 1400, 0.4), pan = c.createStereoPanner();
    wash.gain.connect(pan).connect(this.sfx);
    this.wash = { ...wash, pan };
    this.rail = layer(this.white, 'bandpass', 2600, 1.1); this.rail.gain.connect(this.sfx);
    this.wind = layer(this.white, 'highpass', 3200, 0.2); this.wind.gain.connect(this.sfx);

    // The people on the beach: a band of noise where voices are, that swells and wavers.
    this.crowd = layer(this.pink, 'bandpass', 1050, 0.9); this.crowd.gain.connect(this.sfx);
    const waver = c.createOscillator(), wide = c.createGain(); waver.frequency.value = 5.3; wide.gain.value = 140; waver.connect(wide).connect(this.crowd.filter.frequency); waver.start();

    // Tube: a low rumble through a short feedback comb.
    this.tube = layer(this.pink, 'lowpass', 420, 3.2);
    const delay = c.createDelay(0.1), fb = c.createGain(); delay.delayTime.value = 0.013; fb.gain.value = 0.72;
    this.tube.gain.connect(delay); delay.connect(fb).connect(delay); delay.connect(this.sfx); this.tube.gain.connect(this.sfx);

    this.pad = c.createGain(); this.pad.gain.value = 0;
    const soft = c.createBiquadFilter(); soft.type = 'lowpass'; soft.frequency.value = 700;
    this.pad.connect(soft).connect(this.music);
    for (const [f, g] of [[110, 0.20], [164.81, 0.14], [220.6, 0.12], [277.18, 0.07], [329.2, 0.06]] as const) {
      const o = c.createOscillator(), og = c.createGain(); o.type = 'triangle'; o.frequency.value = f; og.gain.value = g;
      const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = 0.05 + f * 0.0002; lg.gain.value = g * 0.5; l.connect(lg).connect(og.gain); l.start();
      o.connect(og).connect(this.pad); o.start();
    }
    this.setVolumes(this.volumes.sfx, this.volumes.music, this.volumes.muted);
  }

  /** Follow the simulation. Called a few times a second. */
  update(s: Session, cheer = 0): void {
    const c = this.ctx;
    if (!c || c.state !== 'running') return;
    const t = c.currentTime, k = 0.09, p = s.surfer, w = s.wave;
    const set = (g: AudioParam, v: number): void => { g.setTargetAtTime(v, t, k); };
    const live = s.state !== 'PAUSED';
    const riding = s.state === 'RIDE' || s.state === 'TAKEOFF' || s.state === 'BARREL';
    const barrel = s.state === 'BARREL' ? 1 : 0;
    const size = clamp(w.h / 4.7, 0.2, 1);
    set(this.ocean.gain.gain, live ? (0.22 + 0.25 * size) * (1 - barrel * 0.45) : 0.06);
    const near = clamp(1 - (p.r + 2) / 26, 0, 1);
    set(this.wash.gain.gain, live ? (0.12 + 0.6 * near) * size * (1 - barrel * 0.4) : 0);
    set(this.wash.filter.frequency, 700 + 1500 * near);
    set(this.wash.pan.pan, clamp(0.5 - near * 0.4, -1, 1));
    const force = Math.abs(p.rail) * clamp(p.speed / 9, 0, 1);
    set(this.rail.gain.gain, live && riding ? 0.015 + force * 0.15 : 0);
    set(this.rail.filter.frequency, 2000 + clamp(p.speed / 14, 0, 1) * 3000);
    set(this.wind.gain.gain, live && s.playing ? clamp((p.speed - 4) / 12, 0, 1) * 0.07 : 0);
    set(this.tube.gain.gain, live ? barrel * 0.5 : 0);
    set(this.crowd.gain.gain, live && s.playing ? 0.03 + cheer * cheer * 0.42 * (1 - barrel * 0.6) : 0.02);
    set(this.pad.gain, s.state === 'TITLE' || s.state === 'RESULTS' ? 0.5 : 0.05);
  }

  private burst(buf: AudioBuffer, type: BiquadFilterType, f0: number, f1: number, dur: number, gain: number, attack = 0.01): void {
    const c = this.ctx;
    if (!c || c.state !== 'running') return;
    const t = c.currentTime, src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    src.buffer = buf; f.type = type; f.Q.value = 0.8;
    f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(this.sfx); src.start(t, Math.random()); src.stop(t + dur + 0.05);
  }
  private tone(f0: number, f1: number, dur: number, gain: number, type: OscillatorType = 'sine', delay = 0): void {
    const c = this.ctx;
    if (!c || c.state !== 'running') return;
    const t = c.currentTime + delay, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.sfx); o.start(t); o.stop(t + dur + 0.05);
  }

  click(): void { this.tone(520, 380, 0.07, 0.09); }
  launch(): void { this.burst(this.white, 'bandpass', 700, 4200, 0.5, 0.2, 0.05); }

  event(type: Callout, combo: number): void {
    if (!this.ctx) return;
    const up = 1 + (combo - 1) * 0.16;
    switch (type) {
      case 'PUMP': this.burst(this.pink, 'lowpass', 900, 180, 0.28, 0.42); this.tone(95, 62, 0.16, 0.22); break;
      case 'WIPEOUT': this.burst(this.pink, 'lowpass', 2600, 160, 1.6, 0.9, 0.02); this.tone(70, 32, 0.5, 0.5); break;
      case 'AIR': this.whoop(); this.burst(this.pink, 'lowpass', 1400, 120, 0.45, 0.7); this.tone(110, 44, 0.24, 0.5); this.chime(up); break;
      case 'CARVE': this.tone(520 * up, 520 * up, 0.09, 0.05, 'triangle'); break;
      case 'SNAP': case 'CUTBACK': case 'FLOATER':
        this.burst(this.white, 'bandpass', 3800, 1500, 0.35, 0.18); this.chime(up); break;
      case 'CLEAN LIP': this.burst(this.white, 'bandpass', 1800, 7000, 0.28, 0.24); this.tone(660, 1320, 0.18, 0.1, 'triangle'); break;
      case 'BARREL EXIT': this.whoop(); this.burst(this.white, 'highpass', 900, 5200, 0.7, 0.4, 0.03); this.tone(82, 40, 0.35, 0.5); this.rise(up); break;
      case 'IN THE POCKET': this.rise(1.33); break;
      case 'LATE DROP': this.burst(this.pink, 'lowpass', 1800, 200, 0.4, 0.5); this.chime(up * 1.2); break;
      case 'CLEAN EXIT': case 'CLEAN': case 'DROP IN': case 'CLOSE CALL': this.chime(up * 1.12); break;
      case 'TOO HIGH': case 'EARLY': case 'LATE': case 'TOO SLOW': case 'NOT AT THE LIP': case 'WRONG ANGLE': case 'MISSED IT': this.tone(190, 120, 0.2, 0.1, 'triangle'); break;
      default: break;
    }
  }
  /** A few voices in the crowd going up. */
  private whoop(): void { for (let i = 0; i < 4; i++) { const f = 420 + Math.random() * 380; this.tone(f, f * 1.7, 0.34, 0.03, 'sawtooth', 0.12 + i * 0.09); } }
  /** Four quick notes up, for the big ones. */
  private rise(k: number): void { for (let i = 0; i < 4; i++) { const f = 523 * k * 2 ** ([0, 4, 7, 12][i]! / 12); this.tone(f, f, 0.26, 0.075, 'triangle', i * 0.065); } }
  private chime(k: number): void { this.tone(587 * k, 587 * k, 0.22, 0.075, 'triangle'); this.tone(880 * k, 880 * k, 0.3, 0.055, 'triangle', 0.07); }
}
