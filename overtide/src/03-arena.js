/* ===== ARENA: LOCK SEVEN ============================================= */
/* The layout is written once for the west half and mirrored through the
   center, so both crews get exactly the same routes and cover. Decoration
   sits outside the walls, above head height or flat on the floor, and never
   adds a collider.                                                         */
const ARENA = { id: 'lock-seven', x: 21, z: 14 };
const Arena = {
  solids: [],            // {x0,y0,z0,x1,y1,z1}: every collider in the game
  spawns: [[], []],      // [team][{x,z,yaw}]
  patrol: [],
  group: null, float: null, water: null, wheel: null, decor: null,

  solid(x, y, z, sx, sy, sz) { this.solids.push({ x0: x - sx / 2, x1: x + sx / 2, y0: y - sy / 2, y1: y + sy / 2, z0: z - sz / 2, z1: z + sz / 2 }); },

  layout() {
    this.solids.length = 0; this.shapes = []; this.ramps = []; this.tanks = [];
    const C = COLORS;
    // box(x, z, width, depth, height, color, options) in the west half, plus its mirror
    const pair = (x, z, w, d, h, color, o) => { o = o || {}; for (const s of [1, -1]) { this.solid(x * s, (o.y || 0) + h / 2, z * s, w, h, d); this.shapes.push(Object.assign({ x: x * s, z: z * s, w, d, h, color, side: s }, o)); } };
    // Spawn screens: nobody can see into a spawn from the far side
    pair(-15.2, -1.2, 0.7, 7.4, 2.8, C.wall, { cap: 1 });
    pair(-15.6, 8.6, 0.7, 4.2, 2.8, C.wall, { cap: 1 });
    // West field cover, low to high
    pair(-11.4, 2.6, 0.7, 2.8, 1.05, C.plinth, { lip: 1 });
    pair(-11.8, 9.6, 2.3, 2.3, 1.1, C.steel, { crate: 1 });
    pair(-11.25, 11.6, 1.5, 1.5, 2.15, C.deep, { crate: 1 });
    pair(-11.2, -5.4, 3.0, 0.7, 1.05, C.plinth, { lip: 1 });
    // Quay container, long lane cover
    pair(-5.6, 9.4, 5.2, 2.3, 2.5, C.deep, { box: 1 });
    pair(-1.1, 11.9, 1.5, 1.5, 1.1, C.steel, { crate: 1 });
    // Screen between the middle and the pipe lane
    pair(-5.4, -5.6, 3.4, 0.6, 2.3, C.wall, { cap: 1 });
    pair(-3.4, -9.9, 3.8, 1.2, 1.15, C.plinth, { lip: 1 });
    // The Weir: raised middle, one ramp per side
    const H = 1.5;
    this.solid(0, H / 2, 0, 8, H, 6.4); this.shapes.push({ x: 0, z: 0, w: 8, d: 6.4, h: H, color: C.plinth, weir: 1 });
    for (const s of [1, -1]) {
      const n = 12, L = 5, z = -1.7 * s, d = 3.0;
      for (let i = 0; i < n; i++) { const w = L / n, h = H * (i + 0.5) / n; this.solid(s * (-4 - L + w * (i + 0.5)), h / 2, z, w, h, d); }
      this.ramps.push({ xLow: s * -9, xHigh: s * -4, z0: z - d / 2, z1: z + d / 2, h: H });
    }
    pair(-3.65, 1.6, 0.5, 3.2, 0.95, C.wall, { y: H, lip: 1, top: 1 });
    // The hub in the center breaks the sightline across the Weir
    this.solid(0, H + 1.5, 0, 1.06, 3, 1.06); this.solid(0, H + 1.5, 0, 1.5, 3, 0.62); this.solid(0, H + 1.5, 0, 0.62, 3, 1.5); this.shapes.push({ x: 0, z: 0, w: 1.5, d: 1.5, h: 3, y: H, color: C.deep, hub: 1 });
    // Tanks: a round shape from three boxes, so the corners don't stop shots in thin air
    for (const s of [1, -1]) { const x = -9.2 * s, z = -10.2 * s, r = 1.45; this.tanks.push({ x, z, r, h: 4.4 });
      this.solid(x, 2.2, z, r * 1.42, 4.4, r * 1.42); this.solid(x, 2.2, z, r * 1.88, 4.4, r * 0.72); this.solid(x, 2.2, z, r * 0.72, 4.4, r * 1.88); }
    // Outer walls. The sea side is a parapet with a rail fence above it.
    const X = ARENA.x, Z = ARENA.z;
    this.solid(0, 4, -Z - 0.5, 2 * X + 2, 8, 1); this.solid(0, 4, Z + 0.5, 2 * X + 2, 8, 1);
    this.solid(-X - 0.5, 4, 0, 1, 8, 2 * Z + 2); this.solid(X + 0.5, 4, 0, 1, 8, 2 * Z + 2);

    const W = -Math.PI / 2;     // west crew faces +x, each spawn looks at its own way out
    const sp = [[-18.9, 4.5, W], [-18.6, -8.4, W], [-18.6, 12.2, W], [-18.8, -2.4, W + 0.75]];
    this.spawns = [sp.map(p => ({ x: p[0], z: p[1], yaw: p[2] })), sp.map(p => ({ x: -p[0], z: -p[1], yaw: wrapAngle(p[2] + Math.PI) }))];
    this.patrol = [[0, 2.4], [0, -2.4], [-8, 6.4], [8, -6.4], [-3, 12.6], [3, -12.6], [-7, -12.4], [7, 12.4], [-13, -8], [13, 8], [-13.4, 5], [13.4, -5], [0, 7.5], [0, -7.5], [-6.5, 4.6], [6.5, -4.6]];
  },

  /* Floor texture: red = sun shadow, green = contact darkening, blue = paint.
     The shader turns each channel back into a hard edge.                    */
  bakeFloor() {
    const S = 1024, k = S / 48, cv = document.createElement('canvas'); cv.width = cv.height = S;
    const g = cv.getContext('2d', { willReadFrequently: true }), X = x => (x + 24) * k, Y = z => (z + 24) * k;
    g.fillStyle = '#000'; g.fillRect(0, 0, S, S);
    const ox = -LIGHT_DIR.x / LIGHT_DIR.y, oz = -LIGHT_DIR.z / LIGHT_DIR.y;
    g.fillStyle = '#f00';
    const hull = (x0, z0, x1, z1, h, y) => {
      const c = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], a = y || 0, b = a + h;
      const poly = p => { g.beginPath(); p.forEach((q, i) => i ? g.lineTo(X(q[0]), Y(q[1])) : g.moveTo(X(q[0]), Y(q[1]))); g.closePath(); g.fill(); };
      poly(c.map(p => [p[0] + ox * a, p[1] + oz * a])); poly(c.map(p => [p[0] + ox * b, p[1] + oz * b]));
      c.forEach((p, i) => { const q = c[(i + 1) % 4]; poly([[p[0] + ox * a, p[1] + oz * a], [q[0] + ox * a, q[1] + oz * a], [q[0] + ox * b, q[1] + oz * b], [p[0] + ox * b, p[1] + oz * b]]); });
    };
    for (const s of this.shapes) hull(s.x - s.w / 2, s.z - s.d / 2, s.x + s.w / 2, s.z + s.d / 2, Math.min(s.h, 3), s.y);
    for (const t of this.tanks) for (let i = 0; i <= 24; i++) { g.beginPath(); g.arc(X(t.x + ox * 3 * i / 24), Y(t.z + oz * 3 * i / 24), t.r * k, 0, 7); g.fill(); }
    hull(ARENA.x, -15, ARENA.x + 1, 15, 2.2); hull(-22, ARENA.z, 22, ARENA.z + 1, 1.1);

    // Contact darkening from the real distance to each solid that touches the floor
    const A = 256, ac = document.createElement('canvas'); ac.width = ac.height = A;
    const ag = ac.getContext('2d'), im = ag.createImageData(A, A), low = this.solids.filter(s => s.y0 < 0.1 && s.y1 > 0.3);
    for (let j = 0; j < A; j++) for (let i = 0; i < A; i++) {
      const x = (i + 0.5) / A * 48 - 24, z = (j + 0.5) / A * 48 - 24; let m = 9;
      for (const s of low) { const dx = Math.max(s.x0 - x, 0, x - s.x1), dz = Math.max(s.z0 - z, 0, z - s.z1), d = dx * dx + dz * dz; if (d < m) m = d; }
      const o = (j * A + i) * 4; im.data[o + 1] = 255 * clamp(1 - Math.sqrt(m) / 1.1, 0, 1); im.data[o + 3] = 255;
    }
    ag.putImageData(im, 0, 0); g.globalCompositeOperation = 'lighter'; g.drawImage(ac, 0, 0, S, S);

    // Paint
    g.fillStyle = g.strokeStyle = '#00f'; g.lineWidth = 0.14 * k;
    const line = (...p) => { g.beginPath(); for (let i = 0; i < p.length; i += 2) i ? g.lineTo(X(p[i]), Y(p[i + 1])) : g.moveTo(X(p[i]), Y(p[i + 1])); g.stroke(); };
    g.strokeRect(X(-20.2), Y(-13.2), 40.4 * k, 26.4 * k);
    line(0, -13.2, 0, -3.3); line(0, 3.3, 0, 13.2);
    g.beginPath(); g.ellipse(X(0), Y(0), 7 * k, 6 * k, 0, 0, 7); g.stroke();
    for (const s of [1, -1]) {
      line(-14.2 * s, -13.2 * s, -14.2 * s, 13.2 * s);
      for (let i = 0; i < 3; i++) for (const z of [-7.4, 5.4]) { const x = -13.2 + i * 1.1; g.beginPath(); [[x, z - 0.8], [x + 0.45, z - 0.8], [x + 1.05, z], [x + 0.45, z + 0.8], [x, z + 0.8], [x + 0.6, z]].forEach((p, n) => n ? g.lineTo(X(p[0] * s), Y(p[1] * s)) : g.moveTo(X(p[0] * s), Y(p[1] * s))); g.closePath(); g.fill(); }
      for (let m = -12; m <= 12; m += 1) line(-20.2 * s, m, (-20.2 + (m % 4 ? 0.35 : 0.8)) * s, m);
    }
    const word = (t, x, z, size, a) => { g.save(); g.translate(X(x), Y(z)); g.rotate(a); g.font = `900 ${size * k}px "DIN Condensed","Arial Narrow",Impact,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 0, 0); g.restore(); };
    word('7', -18.2, 0.9, 5.5, Math.PI / 2); word('7', 18.2, -0.9, 5.5, -Math.PI / 2);
    word('QUAY', -1.2, 9.3, 1.7, 0); word('PIPES', 1.2, -8.2, 1.7, Math.PI); word('PIPES', -7.9, -7.6, 1.5, Math.PI); word('QUAY', 7.9, 7.6, 1.5, 0);
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.anisotropy = 4; return t;
  },

  buildMesh(scene) {
    this.dispose(); this.layout();
    const C = COLORS, b = new Builder(), T = THREE, X = ARENA.x, Z = ARENA.z, grp = this.group = new T.Group();
    for (const s of this.shapes) {
      const y = s.y || 0, top = y + s.h;
      if (s.hub) { b.cyl(C.deep, [0, y + 1.5, 0], 0.81, 0.81, 3, 8, [0, Math.PI / 8, 0], 0, true); for (const q of [0.25, 2.2, 2.85]) b.cyl(q === 2.2 ? C.buoy : C.foam, [0, y + q, 0], 0.84, 0.84, 0.2, 8, [0, Math.PI / 8, 0], 0, true); continue; }
      b.box(s.color, [s.x, y + s.h / 2, s.z], [s.w, s.h, s.d]);
      if (s.cap) { b.box(C.foam, [s.x, top - 0.09, s.z], [s.w + 0.06, 0.2, s.d + 0.06]); b.box(C.deep, [s.x, y + 1.9, s.z], [s.w + 0.02, 0.09, s.d + 0.02]); }
      if (s.lip) { b.box(C.foam, [s.x, top - 0.05, s.z], [s.w + 0.05, 0.12, s.d + 0.05]); b.box(C.wall, [s.x, top + 0.015, s.z], [Math.max(0.1, s.w - 0.24), 0.03, Math.max(0.1, s.d - 0.24)]); }
      if (s.crate) { const e = 0.1; for (const i of [-1, 1]) for (const j of [-1, 1]) b.box(C.wallDark, [s.x + i * (s.w / 2 - e / 2 + 0.02), s.h / 2, s.z + j * (s.d / 2 - e / 2 + 0.02)], [e, s.h + 0.02, e]); b.box(C.buoy, [s.x, s.h * 0.55, s.z], [s.w + 0.03, 0.12, s.d + 0.03]); b.box(C.wallDark, [s.x, s.h - 0.03, s.z], [s.w + 0.04, 0.08, s.d + 0.04]); }
      if (s.box) { for (let i = 0; i < 9; i++) b.box(0x2a5969, [s.x - s.w / 2 + 0.35 + i * (s.w - 0.7) / 8, 1.25, s.z], [0.26, 2.1, s.d + 0.06]); b.box(C.buoy, [s.x, 2.42, s.z], [s.w + 0.05, 0.14, s.d + 0.05]); b.box(C.wallDark, [s.x, 0.08, s.z], [s.w + 0.05, 0.16, s.d + 0.05]); }
      if (s.weir) { b.box(C.floor, [0, top + 0.004, 0], [s.w - 0.3, 0.012, s.d - 0.3]); b.box(C.foam, [0, top - 0.06, 0], [s.w + 0.06, 0.12, s.d + 0.06]); for (let i = -3; i <= 3; i++) for (const j of [-1, 1]) b.box(C.wallDark, [i * 1.15, 0.65, j * 3.22], [0.5, 1.1, 0.06]); }
    }
    for (const r of this.ramps) { const a = Math.min(r.xLow, r.xHigh), e = Math.max(r.xLow, r.xHigh), up = r.xHigh > r.xLow; b.ramp(C.wallDark, a, e, r.z0, r.z1, up ? 0 : r.h, up ? r.h : 0);
      const ang = Math.atan2(r.h, 5) * (up ? 1 : -1), len = Math.hypot(5, r.h); for (const z of [r.z0 + 0.1, r.z1 - 0.1]) b.box(C.buoy, [(a + e) / 2, r.h / 2 + 0.012, z], [len, 0.02, 0.14], [0, 0, ang]);
      for (let i = 1; i < 6; i++) b.box(C.plinth, [lerp(r.xLow, r.xHigh, i / 6), r.h * i / 6 + 0.012, (r.z0 + r.z1) / 2], [0.1, 0.02, 2.5], [0, 0, ang]); }
    for (const t of this.tanks) { b.cyl(C.wall, [t.x, t.h / 2, t.z], t.r, t.r, t.h, 20); b.cyl(C.steel, [t.x, t.h + 0.25, t.z], t.r * 0.55, t.r, 0.5, 20); for (const y of [0.35, 2.6, 4.2]) b.cyl(C.steel, [t.x, y, t.z], t.r + 0.05, t.r + 0.05, 0.16, 20); b.cyl(C.buoy, [t.x, 3.4, t.z], t.r + 0.03, t.r + 0.03, 0.5, 20); }

    // North: the lock gate, the biggest landmark
    b.box(C.wall, [0, 1.3, -Z - 0.5], [2 * X + 2, 2.6, 1]); b.box(C.wallDark, [0, 5.3, -Z - 0.6], [2 * X + 2, 5.4, 1]);
    b.box(C.foam, [0, 2.66, -Z - 0.45], [2 * X + 2, 0.14, 1]); b.box(C.steel, [0, 8.15, -Z - 0.6], [2 * X + 2, 0.4, 1.5]);
    for (let i = -9; i <= 9; i++) if (Math.abs(i) !== 4) b.box(i % 3 ? C.plinth : C.steel, [i * 2.3, 5.35, -Z - 0.1], [0.34, 5.2, 0.55]);
    // South: parapet and rail fence, open to the sea
    b.box(C.wall, [0, 0.55, Z + 0.5], [2 * X + 2, 1.1, 1]); b.box(C.foam, [0, 1.13, Z + 0.5], [2 * X + 2, 0.1, 1.1]);
    for (let i = -7; i <= 7; i++) b.box(C.steel, [i * 3, 2.3, Z + 0.12], [0.14, 2.4, 0.14]);
    for (const y of [1.75, 2.35, 2.95, 3.5]) b.box(C.steel, [0, y, Z + 0.12], [2 * X, 0.06, 0.06]);
    // End walls with crew colors painted by the spawn they belong to
    for (const s of [1, -1]) {
      b.box(C.wall, [-s * (X + 0.5), 1.6, 0], [1, 3.2, 2 * Z + 2]); b.box(C.foam, [-s * (X + 0.45), 3.25, 0], [1.1, 0.14, 2 * Z + 2]);
      for (let i = -3; i <= 3; i++) b.box(C.wallDark, [-s * (X + 0.02), 1.55, i * 4], [0.1, 2.9, 0.5]);
      b.box(C.buoy, [-s * (X - 0.005), 2.1, 0], [0.03, 0.22, 2 * Z - 0.4]);
    }
    // Gantry crane over the middle, west to east landmark
    for (const z of [-15.6, 15.6]) for (const x of [-1.6, 1.6]) b.box(C.buoy, [x, 4.6, z], [0.5, 9.4, 0.5]);
    for (const x of [-1.6, 1.6]) b.box(C.buoy, [x, 9.3, 0], [0.45, 0.8, 33]); for (let i = -5; i <= 5; i++) b.box(C.steel, [0, 9.3, i * 3], [3.2, 0.2, 0.2]);
    b.box(C.deep, [0, 8.7, 2.5], [2.6, 0.8, 1.8]); b.box(C.steel, [0, 7.3, 2.5], [0.08, 2.2, 0.08]); b.add(new T.TorusGeometry(0.35, 0.09, 6, 12, 4.6), C.steel, [0, 5.95, 2.5]);
    // East: striped beacon. West: twin stacks. You always know which way you face.
    for (let i = 0; i < 6; i++) b.cyl(i % 2 ? C.foam : C.steel, [30, 1.5 + i * 3, -6], 2.1 - (i + 1) * 0.16, 2.1 - i * 0.16, 3, 16);
    b.cyl(C.deep, [30, 19.8, -6], 1.5, 1.5, 0.4, 16); b.cyl(C.buoy, [30, 21, -6], 0.8, 0.8, 2, 8, null, 1); b.cyl(C.deep, [30, 22.6, -6], 0.1, 1.2, 1.2, 16);
    for (const z of [3, 8]) { b.cyl(C.wallDark, [-31, 7, z], 1.5, 2.1, 20, 16); b.cyl(C.steel, [-31, 16.2, z], 1.66, 1.72, 1.4, 16); b.cyl(C.foam, [-31, 13.6, z], 1.74, 1.8, 0.7, 16); }
    // Outer quay, wave breakers and far wind towers
    b.box(C.plinth, [0, -3.2, 0], [47, 6.3, 34]);
    const r = makeRng(5); for (let i = 0; i < 46; i++) { const a = -22 + i; b.taper(i % 3 ? C.wallDark : C.plinth, [a + r.range(-.4, .4), -2.2 + r.range(-.6, .3), 19.5 + r.range(-1, 2)], [1.6, 1.6], [0.7, 0.7], 1.8, [r.range(-.6, .6), r() * 3, r.range(-.6, .6)]); }
    for (const [x, z, h] of [[-60, 120, 26], [10, 150, 30], [70, 110, 24], [120, 60, 26], [-120, 40, 28]]) { b.cyl(C.foam, [x, h / 2 - 4, z], 0.5, 1.1, h, 8); for (let i = 0; i < 3; i++) { const a = i * 2.094 + x; b.box(C.foam, [x + Math.cos(a) * 5.5, h - 4 + Math.sin(a) * 5.5, z - 1], [11, 0.7, 0.3], [0, 0, a]); } }

    const mat = Mat.toon('ARENA'); mat.uniforms.uAccent.value.set(0xffe9a8);
    const mesh = new T.Mesh(b.build(), mat); grp.add(mesh); mesh.matrixAutoUpdate = false;
    // Floor
    const fb = new Builder(); const pg = new T.PlaneGeometry(2 * X, 2 * Z); pg.rotateX(-Math.PI / 2); fb.add(pg, C.floor, [0, 0, 0]);
    const fm = Mat.toon('FLOOR'); this.floorTex = this.bakeFloor(); fm.uniforms.uMap.value = this.floorTex; grp.add(new T.Mesh(fb.build(), fm));
    // Sluice wheel on the gate (turns slowly, high above head height)
    const wb = new Builder(); wb.add(new T.TorusGeometry(1.75, 0.2, 8, 20), C.buoy, [0, 0, 0]); for (let i = 0; i < 3; i++) wb.box(C.buoy, [0, 0, 0], [3.4, 0.2, 0.16], [0, 0, i * Math.PI / 3]); wb.cyl(C.deep, [0, 0, 0.08], 0.42, 0.42, 0.4, 8, [Math.PI / 2, 0, 0], 0, true);
    const wm = Mat.toon(); this.wheel = new T.Mesh(wb.build(), wm); this.wheel.position.set(-9.2, 5.3, -Z + 0.3); grp.add(this.wheel);
    // Tide gauge: a tube on the gate whose level follows the match clock
    const gb = new Builder(); gb.box(C.deep, [0, 0, -0.15], [1.7, 4.9, 0.3]); gb.box(C.foam, [0.05, 0, 0.02], [0.62, 4.5, 0.06]);
    for (let i = 0; i <= 12; i++) gb.box(C.foam, [i % 4 ? 0.58 : 0.66, -2.1 + i * 0.35, 0.02], [i % 4 ? 0.22 : 0.38, 0.06, 0.06]);
    const gm = new T.Mesh(gb.build(), wm); gm.position.set(9.2, 5.3, -Z + 0.25); grp.add(gm);
    const lb = new Builder(); lb.box(0x1f8fb4, [0, 0.5, 0], [0.46, 1, 0.1]); this.level = new T.Mesh(lb.build(), wm); this.level.position.set(9.25, 3.15, -Z + 0.3); grp.add(this.level);
    const tb = new Builder(); tb.box(C.buoy, [0, 0, 0], [0.8, 0.2, 0.16]); this.float = new T.Mesh(tb.build(), wm); this.float.position.set(9.25, 3.15, -Z + 0.36); grp.add(this.float);
    // Sky, sea and a few flat clouds
    const sky = new T.Mesh(new T.SphereGeometry(380, 24, 12), Mat.sky()); sky.renderOrder = -2; sky.frustumCulled = false; grp.add(sky); this.sky = sky;
    const wg = new T.PlaneGeometry(760, 760); wg.rotateX(-Math.PI / 2); this.water = new T.Mesh(wg, Mat.water()); this.water.position.y = -5; grp.add(this.water);
    const cb = new Builder(); for (const [x, y, z, w] of [[-120, 60, 230, 70], [90, 74, 240, 90], [230, 58, 20, 60], [-240, 66, -60, 80], [60, 62, -250, 90], [-90, 80, -240, 60]]) { const a = Math.atan2(x, z); cb.box(C.foam, [x, y, z], [w, 7, 2], [0, a, 0]); cb.box(C.foam, [x + w * .12, y + 6, z], [w * .5, 7, 2], [0, a, 0]); }
    const cm = new T.ShaderMaterial({ vertexShader: 'void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }', fragmentShader: 'void main(){ gl_FragColor = vec4(0.945,0.965,0.95,1.0); }' });
    this.decor = new T.Mesh(cb.build(), cm); grp.add(this.decor); Mat.all.push(cm);
    scene.add(grp);
  },
  // part runs 0 to 1 over the match: the sea climbs, and so does the gauge on the gate
  setTide(part, time, still) {
    if (!this.water) return;
    this.water.position.y = lerp(-5.2, -0.75, part); this.water.material.uniforms.uTime.value = still ? 0 : time;
    this.level.scale.y = Math.max(0.02, part * 4.3); this.float.position.y = 3.15 + part * 4.3;
    if (!still) this.wheel.rotation.z = time * 0.12;
  },
  dispose() {
    if (!this.group) return;
    this.group.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { o.material.dispose(); const i = Mat.all.indexOf(o.material); if (i >= 0) Mat.all.splice(i, 1); } });
    if (this.floorTex) this.floorTex.dispose(); if (this.group.parent) this.group.parent.remove(this.group); this.group = null;
  }
};
