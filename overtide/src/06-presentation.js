/* ===== CHARACTERS AND FIRST-PERSON GEAR =============================== */
/* Both crews share one body. The crown and the chest mark differ in shape as
   well as color: Crest has a round ring, Surge has swept fins and a wedge.  */
const Models = {
  cache: {},
  gearGeo(i, view) {
    const key = 'gear' + i + (view ? 'v' : ''); if (this.cache[key]) return this.cache[key];
    const b = new Builder(), C = COLORS, D = 0x1b2b36, M = 0x5c7c88, L = 0xdde7e4;
    if (i === 0) {          // Skimmer: short and wide, twin prongs around three coil rings
      b.taper(L, [0, 0, 0.02], [0.13, 0.34], [0.1, 0.3], 0.13); b.box(D, [0, -0.02, -0.02], [0.145, 0.05, 0.3]);
      for (const s of [-1, 1]) { b.box(M, [s * 0.055, 0.01, -0.3], [0.03, 0.06, 0.34]); b.box(C.buoy, [s * 0.055, 0.01, -0.475], [0.034, 0.064, 0.03]); }
      for (let k = 0; k < 3; k++) b.cyl(k === 1 ? 0xffffff : D, [0, 0.01, -0.2 - k * 0.08], 0.05, 0.05, 0.035, 8, [Math.PI / 2, 0, 0], k === 1 ? 1 : 0, true);
      b.taper(D, [0, -0.12, 0.08], [0.06, 0.07], [0.06, 0.1], 0.16, [0.25, 0, 0]); b.box(M, [0, 0.085, 0.02], [0.04, 0.03, 0.16]); b.box(0xffffff, [0, -0.1, -0.08], [0.07, 0.12, 0.09], null, 1);
    } else {                // Longcast: long and thin, one rail, a dish at the shoulder and a forked tip
      b.taper(L, [0, 0, 0.1], [0.1, 0.42], [0.07, 0.34], 0.13); b.box(D, [0, 0.02, -0.38], [0.05, 0.05, 0.66]); b.box(M, [0, -0.03, -0.26], [0.07, 0.04, 0.34]);
      b.cyl(0xffffff, [0, 0.02, -0.14], 0.085, 0.085, 0.05, 10, [Math.PI / 2, 0, 0], 1, true); b.cyl(D, [0, 0.02, -0.2], 0.06, 0.08, 0.07, 10, [-Math.PI / 2, 0, 0], 0, true);
      for (const s of [-1, 1]) b.box(C.buoy, [0, 0.02 + s * 0.04, -0.75], [0.022, 0.03, 0.14]);
      b.cyl(D, [0, 0.105, 0.02], 0.03, 0.03, 0.2, 8, [Math.PI / 2, 0, 0], 0, true); b.taper(D, [0, -0.12, 0.14], [0.055, 0.07], [0.055, 0.1], 0.16, [0.25, 0, 0]); b.box(M, [0, -0.02, 0.36], [0.06, 0.13, 0.1]);
    }
    if (view) { b.taper(0x2d4654, [0.01, -0.16, 0.2], [0.11, 0.13], [0.1, 0.12], 0.13, [0.3, 0, 0]); b.taper(0xdde7e4, [0.03, -0.25, 0.36], [0.13, 0.15], [0.11, 0.12], 0.3, [1.1, 0, 0.1]); b.box(0xffffff, [0.03, -0.17, 0.28], [0.125, 0.035, 0.1], [1.1, 0, 0.1], 1); b.taper(0x2d4654, [-0.05, -0.08, -0.14], [0.1, 0.12], [0.09, 0.1], 0.09, [0, 0.3, 0.2]); }
    return this.cache[key] = b.build();
  },
  parts(side) {
    const key = 'body' + side; if (this.cache[key]) return this.cache[key];
    const D = COLORS.body, D2 = 0x35485a, L = 0xe3ebe8, out = {};
    let b = new Builder();     // torso, origin at the hips
    b.taper(D, [0, 0.14, 0], [0.34, 0.24], [0.3, 0.22], 0.28); b.taper(D2, [0, 0.42, 0], [0.32, 0.24], [0.6, 0.34], 0.34); b.taper(0xffffff, [0, 0.64, 0], [0.84, 0.4], [0.56, 0.3], 0.13, null, 1);
    b.box(D, [0, 0.4, 0.2], [0.36, 0.36, 0.14]); b.box(0xffffff, [0, 0.3, 0.281], [0.3, 0.07, 0.01], null, 1); b.box(L, [0, 0.03, 0], [0.38, 0.07, 0.28]);
    if (side === 'crew') { b.cyl(0xffffff, [0, 0.43, -0.16], 0.11, 0.11, 0.05, 12, [Math.PI / 2, 0, 0], 1, true); b.cyl(L, [0, 0.43, -0.175], 0.055, 0.055, 0.05, 12, [Math.PI / 2, 0, 0], 0, true); }
    else { b.plate(0xffffff, [[-0.17, 0.12], [0, -0.16], [0.17, 0.12]], 0.05, [0, 0.43, -0.165], null, 1); for (const s of [-1, 1]) b.plate(0xffffff, [[0, 0], [0.2, 0.26], [0.02, 0.18]], 0.16, [s * 0.34, 0.66, 0.02], [0, s < 0 ? Math.PI : 0, 0], 1); }
    out.torso = b.build();
    b = new Builder();         // head, origin at the neck
    b.cyl(D2, [0, 0.02, 0], 0.1, 0.12, 0.1, 6, null, 0, true); b.cyl(D, [0, 0.2, 0], 0.17, 0.2, 0.28, 6, [0, Math.PI / 6, 0], 0, true); b.cyl(D2, [0, 0.37, 0], 0.09, 0.17, 0.07, 6, [0, Math.PI / 6, 0], 0, true);
    b.box(0xffffff, [0, 0.2, -0.155], [0.27, 0.085, 0.07], null, 1); b.box(0xffffff, [0, 0.2, -0.18], [0.2, 0.03, 0.03]);
    if (side === 'crew') b.add(new THREE.TorusGeometry(0.215, 0.028, 4, 14), 0xffffff, [0, 0.38, 0], [Math.PI / 2, 0, 0], 1, true);
    else for (const s of [-1, 1]) b.plate(0xffffff, [[0, 0], [0.13, 0.3], [0.07, -0.06]], 0.2, [s * 0.1, 0.3, 0.05], [0, s < 0 ? Math.PI : 0, 0], 1);
    out.head = b.build();
    b = new Builder(); b.taper(D2, [0, -0.2, 0], [0.13, 0.15], [0.17, 0.2], 0.4); b.taper(D, [0, -0.58, 0.01], [0.17, 0.2], [0.12, 0.14], 0.4); b.box(L, [0, -0.41, -0.07], [0.14, 0.12, 0.06]); b.box(0xffffff, [0, -0.72, -0.005], [0.18, 0.05, 0.215], null, 1); b.box(D, [0, -0.81, -0.05], [0.18, 0.1, 0.32]);
    out.leg = b.build();
    b = new Builder();         // both arms, already reaching to the gear
    for (const s of [-1, 1]) { const r = s > 0; b.taper(D2, [s * 0.34, -0.14, -0.04], [0.11, 0.12], [0.15, 0.17], 0.32, [0.35, 0, s * 0.12]); b.taper(0x5f7f8c, [s * (r ? 0.27 : 0.17), -0.28, r ? -0.2 : -0.28], [0.085, 0.085], [0.1, 0.105], r ? 0.24 : 0.34, [1.25, 0, s * (r ? -0.3 : -0.75)]); b.box(0x2d4654, [r ? 0.19 : 0.1, -0.24, r ? -0.33 : -0.46], [0.11, 0.11, 0.11]); }
    out.arms = b.build();
    return this.cache[key] = out;
  }
};
class Rig {
  constructor(scene, c, side) {
    const T = THREE, g = Models.parts(side), m = this.mat = Mat.toon('BODY'); this.side = side; this.c = c; this.flash = 0; this.fall = 0; this.ph = 0; this.sp = 0;
    this.root = new T.Group(); this.body = new T.Group(); this.root.add(this.body); this.root.scale.setScalar(0.93);
    this.torso = new T.Mesh(g.torso, m); this.head = new T.Mesh(g.head, m); this.arms = new T.Mesh(g.arms, m); this.legL = new T.Mesh(g.leg, m); this.legR = new T.Mesh(g.leg, m); this.gear = new T.Mesh(Models.gearGeo(0), m);
    this.up = new T.Group(); this.up.add(this.torso, this.head, this.arms); this.head.position.y = 0.72; this.arms.position.y = 0.6; this.arms.add(this.gear); this.gear.position.set(0.14, -0.15, -0.38); this.gear.scale.setScalar(1.25);
    this.legL.position.set(-0.13, 0, 0); this.legR.position.set(0.13, 0, 0); this.body.add(this.up, this.legL, this.legR);
    this.shadow = new T.Mesh(Rig.disc || (Rig.disc = new T.CircleGeometry(0.46, 16).rotateX(-Math.PI / 2)), Rig.dark || (Rig.dark = new T.MeshBasicMaterial({ color: 0x1d4351, transparent: true, opacity: 0.42, depthWrite: false })));
    // Floating mark: ring for your crew (seen through walls), wedge for rivals (only when you can see them)
    this.mark = new T.Mesh(Rig.marks[side] || (Rig.marks[side] = side === 'crew' ? new T.RingGeometry(0.075, 0.13, 16) : new T.CircleGeometry(0.13, 3).rotateZ(-Math.PI / 2)), this.markMat = new T.MeshBasicMaterial({ depthTest: side !== 'crew', transparent: true }));
    this.shield = new T.Mesh(Rig.ring || (Rig.ring = new T.TorusGeometry(0.62, 0.035, 4, 24).rotateX(Math.PI / 2)), Rig.foam || (Rig.foam = new T.MeshBasicMaterial({ color: 0xf6fbf8 }))); this.shield.visible = false;
    this.root.add(this.shield); scene.add(this.root, this.shadow, this.mark); this.paint();
  }
  paint() { const p = PALETTES[Settings.data.palette], h = this.side === 'crew' ? p.crew : p.rival; this.mat.uniforms.uAccent.value.set(h); this.markMat.color.set(h); }
  update(dt, k, cam, time) {
    const c = this.c, x = lerp(c.px, c.x, k), y = lerp(c.py, c.y, k), z = lerp(c.pz, c.z, k); let sp = Math.hypot(c.vx, c.vz);
    this.root.position.set(x, y, z); this.root.rotation.y = c.yaw;
    this.fall = clamp(this.fall + (c.alive ? -dt * 9 : dt * 3.2), 0, 1); const gone = !c.alive && this.fall >= 1; this.root.visible = !gone; this.shadow.visible = this.mark.visible = c.alive;
    if (gone) return;
    // Eliminated players fold up and sink like a tide mark; no injuries, just a neat exit
    const s = 1 - this.fall; this.body.scale.set(0.35 + 0.65 * s, Math.max(0.02, s * s), 0.35 + 0.65 * s);
    const duck = this.duck = lerp(this.duck || 0, c.duck ? 1 : 0, Math.min(1, dt * 14)); this.ph += sp * dt * 2.9; this.sp = lerp(this.sp, Math.min(1, sp / 4), Math.min(1, dt * 12));
    const sw = Math.sin(this.ph) * 0.62 * this.sp, air = c.ground ? 0 : 0.35, fwd = -(c.vx * Math.sin(c.yaw) + c.vz * Math.cos(c.yaw)) < -0.5 ? -1 : 1;
    this.body.position.y = 0.86 - duck * 0.5 + Math.abs(Math.cos(this.ph)) * 0.035 * this.sp; this.legL.rotation.x = sw * fwd + air - duck * 0.9; this.legR.rotation.x = -sw * fwd - air * 0.5 + duck * 0.7; const ls = 1 - duck * 0.5; this.legL.scale.y = this.legR.scale.y = ls;
    this.up.rotation.x = duck * -0.12 - this.sp * 0.07 * fwd; this.up.rotation.y = Math.sin(this.ph) * 0.05 * this.sp; this.head.rotation.x = c.pitch * 0.7; this.arms.rotation.x = c.pitch * 0.85 + (c.reload > 0 ? -0.5 : 0);
    if (this.g !== c.gear) { this.g = c.gear; this.gear.geometry = Models.gearGeo(c.gear); }
    this.flash = Math.max(0, this.flash - dt * 7); this.mat.uniforms.uFlash.value = this.flash * 0.55;
    const gy = c.ground ? y : World.support(x, z, 0.1, y + 0.1); this.shadow.position.set(x, gy + 0.03, z); const ss = clamp(1 - (y - gy) * 0.35, 0.4, 1); this.shadow.scale.set(ss, 1, ss);
    this.mark.position.set(x, y + (c.duck ? 1.75 : 2.24), z); this.mark.quaternion.copy(cam.quaternion); const d = this.mark.position.distanceTo(cam.position); this.mark.scale.setScalar(clamp(d * 0.075, 0.8, 2.6));
    this.shield.visible = c.protect > 0 && c.alive; if (this.shield.visible) { this.shield.position.y = 0.07; this.mat.uniforms.uFlash.value = Math.max(this.mat.uniforms.uFlash.value, 0.34); }   // ring on the ground and a pale body, nothing across the aim point
  }
  dispose() { for (const o of [this.root, this.shadow, this.mark]) if (o.parent) o.parent.remove(o); this.mat.dispose(); this.markMat.dispose(); const i = Mat.all.indexOf(this.mat); if (i >= 0) Mat.all.splice(i, 1); }
}
Rig.marks = {};

const Hands = {
  init(camera) { this.mat = Mat.toon('GEAR'); this.grp = new THREE.Group(); this.mesh = new THREE.Mesh(Models.gearGeo(0, true), this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 5; this.grp.add(this.mesh); camera.add(this.grp); this.kick = 0; this.ph = 0; this.ax = 0; this.sx = 0; this.sy = 0; this.g = 0; this.down = 0; this.paint(); },
  paint() { this.mat.uniforms.uAccent.value.set(PALETTES[Settings.data.palette].crew); },
  update(dt, c, cam, lookX, lookY) {
    this.grp.visible = !!(c && c.alive); if (!this.grp.visible) return;
    const calm = Settings.data.reduced ? 0.25 : 1; if (this.g !== c.gear) { this.g = c.gear; this.mesh.geometry = Models.gearGeo(c.gear, true); this.down = 1; }
    this.kick = Math.max(0, this.kick - dt * 7); this.down = Math.max(0, this.down - dt * 4.5); this.ax = lerp(this.ax, c.aiming ? 1 : 0, Math.min(1, dt * 13));
    const sp = c.ground ? Math.hypot(c.vx, c.vz) : 0; this.ph += sp * dt * 1.55; this.sx = lerp(this.sx, clamp(lookX * 0.5, -0.03, 0.03), Math.min(1, dt * 9)); this.sy = lerp(this.sy, clamp(lookY * 0.5, -0.03, 0.03), Math.min(1, dt * 9));
    const g = CFG.gear[c.gear], rl = c.reload > 0 ? Math.sin(Math.PI * clamp(1 - c.reload / g.reload, 0, 1)) : 0, bob = Math.min(1, sp / 5) * 0.007 * calm * (1 - this.ax * 0.8);
    const f = Math.tan(cam.fov * Math.PI / 360) / Math.tan(CFG.view.fov * Math.PI / 360);
    const t = Input.source === 'touch', z = t ? 0.55 : 0.62; this.grp.scale.set(f * z, f * z, z);
    this.mesh.position.set(lerp(t ? 0.27 : 0.33, 0.17, this.ax) + Math.sin(this.ph) * bob + this.sx * calm, lerp(-0.34, -0.27, this.ax) - Math.abs(Math.cos(this.ph)) * bob - rl * 0.13 - this.down * 0.2 + this.sy * calm, lerp(-0.86, -0.8, this.ax) + this.kick * 0.045 * g.kick);
    this.mesh.rotation.set(this.kick * 0.05 * g.kick - rl * 0.5 - this.down * 0.5, 0.05 * (1 - this.ax), rl * 0.35);
  }
};

/* ===== EFFECTS: two instanced pools, fixed size ======================= */
const Fx = {
  N: 24, M: 90, beams: [], bits: [], iB: 0, iP: 0, limit: 90,
  init(scene) {
    const T = THREE, g = new T.BoxGeometry(1, 1, 1); g.translate(0, 0, 0.5);
    this.bm = new T.InstancedMesh(g, new T.MeshBasicMaterial(), this.N); this.pm = new T.InstancedMesh(new T.OctahedronGeometry(1, 0), new T.MeshBasicMaterial(), this.M);
    const zero = new T.Matrix4().makeScale(0, 0, 0), c = new T.Color(1, 1, 1);
    for (const m of [this.bm, this.pm]) { m.frustumCulled = false; for (let i = 0; i < m.count; i++) { m.setMatrixAt(i, zero); m.setColorAt(i, c); } m.instanceMatrix.setUsage(T.DynamicDrawUsage); scene.add(m); }
    for (let i = 0; i < this.N; i++) this.beams.push({ t: 0, life: 1, w: 0, a: new T.Vector3(), b: new T.Vector3() }); for (let i = 0; i < this.M; i++) this.bits.push({ t: 0, life: 1, s: 0, g: 0, p: new T.Vector3(), v: new T.Vector3() });
    this.m = new T.Matrix4(); this.q = new T.Quaternion(); this.s = new T.Vector3(); this.d = new T.Vector3(); this.z = new T.Vector3(0, 0, 1); this.c = new T.Color();
  },
  beam(ax, ay, az, bx, by, bz, color, w, life) { const i = this.iB = (this.iB + 1) % this.N, b = this.beams[i]; b.a.set(ax, ay, az); b.b.set(bx, by, bz); b.w = w; b.t = b.life = life; this.bm.setColorAt(i, this.c.set(color)); this.bm.instanceColor.needsUpdate = true; },
  burst(x, y, z, color, n, speed, size, life, grav) {
    n = Math.ceil(n * this.limit / 90 * (Settings.data.reduced ? 0.4 : 1));
    for (let k = 0; k < n; k++) { const i = this.iP = (this.iP + 1) % this.M, p = this.bits[i], a = fxRng() * 6.283, u = fxRng() * 2 - 1, r = Math.sqrt(1 - u * u), s = speed * (0.5 + fxRng() * 0.7); p.p.set(x, y, z); p.v.set(Math.cos(a) * r * s, u * s + speed * 0.3, Math.sin(a) * r * s); p.s = size * (0.6 + fxRng() * 0.6); p.t = p.life = life * (0.7 + fxRng() * 0.5); p.g = grav == null ? 7 : grav; this.pm.setColorAt(i, this.c.set(color)); }
    this.pm.instanceColor.needsUpdate = true;
  },
  update(dt) {
    let any = false; this.q.identity();
    for (let i = 0; i < this.M; i++) { const p = this.bits[i]; if (p.t <= 0) continue; any = true; p.t -= dt; p.v.y -= p.g * dt; p.p.addScaledVector(p.v, dt); const s = p.t > 0 ? p.s * p.t / p.life : 0; this.m.compose(p.p, this.q, this.s.set(s, s, s)); this.pm.setMatrixAt(i, this.m); }
    if (any) this.pm.instanceMatrix.needsUpdate = true; this.pm.visible = any; any = false;
    for (let i = 0; i < this.N; i++) { const b = this.beams[i]; if (b.t <= 0) continue; any = true; b.t -= dt; const k = Math.max(0, b.t / b.life), w = b.w * k; this.d.subVectors(b.b, b.a); const l = this.d.length() || 1; this.d.divideScalar(l); this.q.setFromUnitVectors(this.z, this.d); this.m.compose(b.a, this.q, this.s.set(w, w, b.t > 0 ? l : 0)); this.bm.setMatrixAt(i, this.m); }
    if (any) this.bm.instanceMatrix.needsUpdate = true; this.bm.visible = any;
  },
  clear() { for (const b of this.beams) b.t = Math.min(b.t, 0.001); for (const p of this.bits) p.t = Math.min(p.t, 0.001); }
};

/* ===== AUDIO ========================================================== */
/* Every sound is a few short oscillators or a slice of one noise buffer.
   Voices are capped and disconnect when they end.                          */
const Sound = {
  ctx: null, out: null, voices: 0, max: 18, noise: null,
  unlock() {
    if (this.ctx) { if (this.ctx.state !== 'running' && !document.hidden) this.ctx.resume().catch(() => {}); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try {
      this.ctx = new AC(); const comp = this.ctx.createDynamicsCompressor(); this.out = this.ctx.createGain(); this.out.connect(comp); comp.connect(this.ctx.destination);
      const n = this.noise = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.6, this.ctx.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      this.volume(); this.ctx.resume().catch(() => {});
    } catch (e) { this.ctx = null; }
  },
  volume() { if (this.out) this.out.gain.value = Settings.data.muted ? 0 : Settings.data.volume * 0.55; },
  suspend() { if (this.ctx && this.ctx.state === 'running') this.ctx.suspend().catch(() => {}); },
  voice(src, gain, pan, t, len, filter) {
    const C = this.ctx, g = C.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(gain, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    let last = src; if (filter) { last.connect(filter); last = filter; } last.connect(g); let end = g; if (pan && C.createStereoPanner) { const p = C.createStereoPanner(); p.pan.value = clamp(pan, -1, 1); g.connect(p); end = p; } end.connect(this.out);
    this.voices++; src.onended = () => { this.voices--; src.disconnect(); if (filter) filter.disconnect(); g.disconnect(); if (end !== g) end.disconnect(); }; src.start(t); src.stop(t + len + 0.02);
  },
  ready() { return this.ctx && this.ctx.state === 'running' && !Settings.data.muted && this.voices < this.max; },
  tone(type, f0, f1, len, gain, pan, delay) { if (!this.ready()) return; const t = this.ctx.currentTime + (delay || 0), o = this.ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + len); this.voice(o, gain, pan, t, len); },
  hiss(freq, q, len, gain, pan, delay) { if (!this.ready()) return; const t = this.ctx.currentTime + (delay || 0), s = this.ctx.createBufferSource(), f = this.ctx.createBiquadFilter(); s.buffer = this.noise; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q; this.voice(s, gain, pan, t, Math.min(len, 0.55), f); },
  fire(gear, vol, pan) { if (gear === 0) { this.tone('triangle', 920, 260, 0.085, 0.3 * vol, pan); this.hiss(2600, 1.2, 0.05, 0.22 * vol, pan); } else { this.tone('sawtooth', 300, 60, 0.3, 0.24 * vol, pan); this.tone('sine', 1500, 180, 0.24, 0.3 * vol, pan); this.hiss(1100, 0.7, 0.22, 0.3 * vol, pan); } },
  hit() { this.tone('sine', 1180, 1180, 0.06, 0.34); },
  crit() { this.tone('sine', 1480, 1480, 0.07, 0.36); this.tone('sine', 2220, 2220, 0.11, 0.26, 0, 0.045); },
  elim() { this.tone('triangle', 520, 520, 0.11, 0.34); this.tone('triangle', 780, 780, 0.12, 0.34, 0, 0.08); this.tone('triangle', 1040, 1040, 0.22, 0.34, 0, 0.16); },
  lost() { this.tone('sine', 420, 110, 0.45, 0.4); this.hiss(500, 0.8, 0.4, 0.2); },
  hurt(pan) { this.hiss(420, 1.5, 0.12, 0.5, pan); this.tone('square', 170, 90, 0.1, 0.12, pan); },
  reload(g) { this.hiss(1800, 4, 0.05, 0.4); this.tone('triangle', 240, 320, 0.08, 0.18, 0, CFG.gear[g].reload * 0.45); },
  ready2() { this.tone('triangle', 480, 720, 0.09, 0.24); this.hiss(2400, 4, 0.04, 0.3); },
  empty() { this.tone('square', 150, 130, 0.05, 0.14); },
  foot(vol, pan) { this.hiss(260 + fxRng() * 90, 1.1, 0.07, vol, pan); },
  ui() { this.tone('sine', 620, 820, 0.06, 0.22); },
  horn() { this.tone('sawtooth', 174, 174, 0.7, 0.1); this.tone('triangle', 261, 261, 0.7, 0.2); },
  tick() { this.tone('sine', 880, 880, 0.05, 0.2); },
  spawn() { this.tone('sine', 330, 660, 0.16, 0.22); }
};
