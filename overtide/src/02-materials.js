/* ===== RENDERING AND MATERIALS ======================================= */
/* One small toon shader drives the arena, floor, characters and first-person
   gear. Light is cut into three hard bands. Shadows are baked into the floor
   texture or painted by height, so there are no shadow maps.               */
const COLORS = {
  sky: [0xe9f1ec, 0xcfe3e4, 0xa9ced6, 0x86b7c6], fog: 0xcfe3e4,
  floor: 0xc2c8ba, wall: 0xc9d6d5, wallDark: 0x9fb3b7, plinth: 0x86a0a7, steel: 0x4c6c78, deep: 0x1d4351, buoy: 0xf7bd35, foam: 0xf1f6f2, sea: 0x2b6c7c, body: 0x24313d
};
const LIGHT_DIR = new THREE.Vector3(0.5, 0.78, 0.37).normalize();
const Mat = {
  all: [],
  toon(kind, extra) {
    const defines = {}; if (kind) defines[kind] = 1;
    const m = new THREE.ShaderMaterial({
      defines, uniforms: Object.assign({
        uLight: { value: LIGHT_DIR }, uFog: { value: new THREE.Color(COLORS.fog) },
        uAccent: { value: new THREE.Color(0xffffff) }, uFlash: { value: 0 }, uMap: { value: null }, uFade: { value: 1 }
      }, extra || {}),
      vertexShader: `
        attribute vec3 tint; attribute float mask;
        varying vec3 vTint; varying float vMask; varying vec3 vN; varying vec3 vW;
        void main(){
          vTint = tint; vMask = mask; vN = mat3(modelMatrix) * normal;
          vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
          #ifdef GEAR
            gl_Position.z = gl_Position.z * 0.05 - gl_Position.w * 0.94; // always in front, no extra pass
          #endif
        }`,
      fragmentShader: `
        uniform vec3 uLight, uFog, uAccent; uniform float uFlash, uFade; uniform sampler2D uMap;
        varying vec3 vTint; varying float vMask; varying vec3 vN; varying vec3 vW;
        void main(){
          vec3 n = normalize(vN); vec3 base = mix(vTint, uAccent, vMask);
          vec3 toEye = cameraPosition - vW; float dist = length(toEye); vec3 v = toEye / dist;
          float l = dot(n, uLight);
          float soft = fwidth(l) * 0.75 + 0.002;
          float hi = smoothstep(0.56 - soft, 0.56 + soft, l), mid = smoothstep(0.04 - soft, 0.04 + soft, l);
          #ifdef FLOOR
            vec4 bake = texture2D(uMap, vec2(vW.x / 48.0 + 0.5, 0.5 - vW.z / 48.0));
            float shade = smoothstep(0.42, 0.58, bake.r);
            hi *= 1.0 - shade;
            float ao = step(0.34, bake.g) * 0.10 + step(0.68, bake.g) * 0.12;
            float fw = clamp(fwidth(bake.b) * 0.8, 0.02, 0.5);
            base = mix(base, vec3(0.93, 0.965, 0.945), smoothstep(0.5 - fw, 0.5 + fw, bake.b) * 0.72);
            vec2 g = abs(fract(vW.xz / 4.0) - 0.5) * 4.0;      // 4 m slabs give the floor a scale
            float px = max(length(fwidth(vW.xz)), 0.001), seam = (1.0 - smoothstep(0.02, 0.02 + px, 2.0 - max(g.x, g.y))) * min(1.0, 0.05 / px);
            base *= 1.0 - seam * 0.16;
            base *= 1.0 - ao;
          #endif
          #ifdef ARENA
            float wallish = 1.0 - step(0.6, abs(n.y));
            float wave = sin(vW.x * 1.7 + vW.z * 1.3) * 0.045;  // old tide lines, in hard steps
            float tide = step(vW.y + wave, 0.22) * 0.20 + step(vW.y + wave, 0.62) * 0.09;
            base *= 1.0 - tide * wallish * (1.0 - vMask);
            float px = max(fwidth(vW.y), 0.001), seamY = (1.0 - smoothstep(0.014, 0.014 + px, 1.0 - abs(fract(vW.y / 2.0 + 0.1) - 0.5) * 2.0)) * min(1.0, 0.035 / px);
            base *= 1.0 - seamY * wallish * 0.13;
          #endif
          vec3 cool = vec3(0.69, 0.72, 0.78);
          vec3 c = base * mix(cool, vec3(0.86, 0.91, 0.94), mid); c = mix(c, base * 1.07, hi);
          #ifdef BODY
            float rim = step(0.66, 1.0 - max(dot(n, v), 0.0));
            c = mix(c, mix(vec3(0.95, 0.98, 1.0), uAccent, 0.35), rim * 0.62);
            c = mix(c, vec3(1.0), uFlash);
          #endif
          #ifndef GEAR
            c = mix(c, uFog, smoothstep(26.0, 130.0, dist) * 0.9);
          #endif
          gl_FragColor = vec4(c, 1.0);
        }`
    });
    this.all.push(m); return m;
  },
  sky() {
    const c = COLORS.sky.map(h => new THREE.Color(h));
    const m = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, uniforms: { a: { value: c[0] }, b: { value: c[1] }, c: { value: c[2] }, d: { value: c[3] } },
      vertexShader: `varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 a, b, c, d; varying vec3 vP;
        void main(){ vec3 p = normalize(vP); float h = p.y + sin(atan(p.z, p.x) * 5.0) * 0.012;
          vec3 k = h < 0.05 ? a : h < 0.16 ? b : h < 0.36 ? c : d; gl_FragColor = vec4(k, 1.0); }`
    });
    this.all.push(m); return m;
  },
  water() {
    const m = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uSea: { value: new THREE.Color(COLORS.sea) }, uFog: { value: new THREE.Color(COLORS.sky[0]) } },
      vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `uniform float uTime; uniform vec3 uSea, uFog; varying vec3 vW;
        void main(){ float d = distance(cameraPosition, vW);
          float w = sin(vW.x * 0.33 + uTime * 0.5) + sin(vW.z * 0.71 - uTime * 0.37 + sin(vW.x * 0.21)) ;
          float near = 1.0 - smoothstep(40.0, 110.0, d);
          vec3 c = uSea * (1.0 - step(1.05, w) * -0.16 * near - step(w, -1.15) * 0.12 * near);
          c = mix(c, vec3(0.86, 0.94, 0.93), step(1.78, w) * near * 0.7);
          c = mix(c, uFog, floor(smoothstep(50.0, 330.0, d) * 5.0) / 5.0 * 0.75);
          gl_FragColor = vec4(c, 1.0); }`
    });
    this.all.push(m); return m;
  }
};

/* Collects primitive shapes into one buffer, so a whole arena is one draw call. */
class Builder {
  constructor() { this.p = []; this.n = []; this.t = []; this.m = []; this.c = new THREE.Color(); this.mat = new THREE.Matrix4(); this.e = new THREE.Euler(); this.q = new THREE.Quaternion(); this.v = new THREE.Vector3(); this.s = new THREE.Vector3(1, 1, 1); }
  // geometry, color, position, rotation [x,y,z], mask 1 = painted in the team color, flat = hard edges
  add(geo, color, pos, rot, mask, flat) {
    let g = geo.index ? geo.toNonIndexed() : geo; if (flat) g.computeVertexNormals();
    this.c.set(color); rot = rot || [0, 0, 0];
    this.mat.compose(this.v.set(pos[0], pos[1], pos[2]), this.q.setFromEuler(this.e.set(rot[0], rot[1], rot[2])), this.s);
    const P = g.attributes.position, N = g.attributes.normal, v = new THREE.Vector3();
    for (let i = 0; i < P.count; i++) {
      v.fromBufferAttribute(P, i).applyMatrix4(this.mat); this.p.push(v.x, v.y, v.z);
      v.fromBufferAttribute(N, i).transformDirection(this.mat); this.n.push(v.x, v.y, v.z);
      this.t.push(this.c.r, this.c.g, this.c.b); this.m.push(mask || 0);
    }
    if (g !== geo) g.dispose(); geo.dispose(); return this;
  }
  box(color, pos, size, rot, mask) { return this.add(new THREE.BoxGeometry(size[0], size[1], size[2]), color, pos, rot, mask); }
  cyl(color, pos, rTop, rBottom, h, seg, rot, mask, flat) { return this.add(new THREE.CylinderGeometry(rTop, rBottom, h, seg), color, pos, rot, mask, flat); }
  // Box whose top is a different size from its bottom; shift moves the top in z
  taper(color, pos, bottom, top, h, rot, mask, shift) {
    const g = new THREE.BoxGeometry(1, h, 1), P = g.attributes.position;
    for (let i = 0; i < P.count; i++) { const up = P.getY(i) > 0, s = up ? top : bottom; P.setXYZ(i, P.getX(i) * s[0], P.getY(i), P.getZ(i) * s[1] + (up ? shift || 0 : 0)); }
    return this.add(g, color, pos, rot, mask, true);
  }
  // Triangular plate: points [[x,y],[x,y],[x,y]] extruded in z
  plate(color, pts, depth, pos, rot, mask) {
    const g = new THREE.BufferGeometry(), d = depth / 2, n = pts.length, a = [];
    const tri = (A, B, C) => a.push(...A, ...B, ...C), f = i => [pts[i][0], pts[i][1], d], b = i => [pts[i][0], pts[i][1], -d];
    for (let i = 1; i < n - 1; i++) { tri(f(0), f(i), f(i + 1)); tri(b(0), b(i + 1), b(i)); }
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; tri(f(i), b(i), b(j)); tri(f(i), b(j), f(j)); }
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(a), 3)); g.computeVertexNormals();
    return this.add(g, color, pos, rot, mask);
  }
  // Wedge for ramps, rising along +x or -x
  ramp(color, x0, x1, z0, z1, h0, h1) {
    const A = [x0, h0, z1], B = [x1, h1, z1], C = [x1, h1, z0], D = [x0, h0, z0], a = [], q = (p, r, s, t) => a.push(...p, ...r, ...s, ...p, ...s, ...t);
    q(A, B, C, D); q([x0, 0, z1], [x1, 0, z1], B, A); q(D, C, [x1, 0, z0], [x0, 0, z0]);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(a), 3)); g.computeVertexNormals();
    return this.add(g, color, [0, 0, 0]);
  }
  build() {
    const g = new THREE.BufferGeometry(), set = (k, a, n) => g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(a), n));
    set('position', this.p, 3); set('normal', this.n, 3); set('tint', this.t, 3); set('mask', this.m, 1);
    g.computeBoundingSphere(); return g;
  }
}
