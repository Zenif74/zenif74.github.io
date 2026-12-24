import * as THREE from 'three';
import type { TierConfig } from '../config/quality.ts';

const vert = /* glsl */ `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

const bright = /* glsl */ `
varying vec2 vUv; uniform sampler2D uTex; uniform vec2 uPx;
void main() {
  vec3 c = vec3(0.0);
  c += min(texture2D(uTex, vUv + uPx * vec2(-1, -1)).rgb, vec3(12.0));
  c += min(texture2D(uTex, vUv + uPx * vec2( 1, -1)).rgb, vec3(12.0));
  c += min(texture2D(uTex, vUv + uPx * vec2(-1,  1)).rgb, vec3(12.0));
  c += min(texture2D(uTex, vUv + uPx * vec2( 1,  1)).rgb, vec3(12.0));
  c *= 0.25;
  float l = max(c.r, max(c.g, c.b));
  gl_FragColor = vec4(c * smoothstep(1.3, 4.0, l), 1.0);
}`;

const blur = /* glsl */ `
varying vec2 vUv; uniform sampler2D uTex; uniform vec2 uPx;
void main() {
  vec3 c = texture2D(uTex, vUv).rgb * 0.227;
  c += (texture2D(uTex, vUv + uPx * 1.385).rgb + texture2D(uTex, vUv - uPx * 1.385).rgb) * 0.316;
  c += (texture2D(uTex, vUv + uPx * 3.231).rgb + texture2D(uTex, vUv - uPx * 3.231).rgb) * 0.0703;
  gl_FragColor = vec4(c, 1.0);
}`;

// Tone map each tap first, then run FXAA on the display-referred values. One pass instead of two.
const final = /* glsl */ `
varying vec2 vUv; uniform sampler2D uTex; uniform sampler2D uBloom; uniform vec2 uPx; uniform float uVignette;
vec3 tap(vec2 uv) {
  vec3 c = texture2D(uTex, uv).rgb;
  #ifdef BLOOM
    c += texture2D(uBloom, uv).rgb * 0.15;
  #endif
  return linearToOutputTexel(vec4(ACESFilmicToneMapping(min(c, vec3(40.0))), 1.0)).rgb;
}
float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
void main() {
  vec3 m = tap(vUv);
  float lM = luma(m);
  float lNW = luma(tap(vUv + vec2(-1, -1) * uPx)), lNE = luma(tap(vUv + vec2(1, -1) * uPx));
  float lSW = luma(tap(vUv + vec2(-1, 1) * uPx)), lSE = luma(tap(vUv + vec2(1, 1) * uPx));
  float lo = min(lM, min(min(lNW, lNE), min(lSW, lSE))), hi = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  vec3 col = m;
  if (hi - lo > max(0.045, hi * 0.11)) {
    vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), (lNW + lSW) - (lNE + lSE));
    float reduce = max((lNW + lNE + lSW + lSE) * 0.03125, 0.0078125);
    dir = clamp(dir / (min(abs(dir.x), abs(dir.y)) + reduce), -8.0, 8.0) * uPx;
    vec3 a = 0.5 * (tap(vUv + dir * (1.0 / 3.0 - 0.5)) + tap(vUv + dir * (2.0 / 3.0 - 0.5)));
    vec3 b = a * 0.5 + 0.25 * (tap(vUv - dir * 0.5) + tap(vUv + dir * 0.5));
    float lB = luma(b);
    col = (lB < lo || lB > hi) ? a : b;
  }
  vec2 q = vUv - 0.5;
  col *= 1.0 - uVignette * smoothstep(0.12, 0.62, dot(q, q) * 1.35);
  gl_FragColor = vec4(col, 1.0);
}`;

/** HDR scene target, optional bloom, then ACES + FXAA in one pass. Unused on low and potato. */
export class Post {
  private scene: THREE.WebGLRenderTarget;
  private b1: THREE.WebGLRenderTarget | null = null;
  private b2: THREE.WebGLRenderTarget | null = null;
  private quad: THREE.Mesh;
  private quadScene = new THREE.Scene();
  private cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private mBright: THREE.ShaderMaterial;
  private mBlur: THREE.ShaderMaterial;
  private mFinal: THREE.ShaderMaterial;
  readonly vignette = { value: 0.18 };

  constructor(cfg: TierConfig) {
    const bloom = cfg.post === 'bloom';
    const opt = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false } as const;
    this.scene = new THREE.WebGLRenderTarget(4, 4, { ...opt, depthBuffer: true });
    if (bloom) { this.b1 = new THREE.WebGLRenderTarget(4, 4, opt); this.b2 = new THREE.WebGLRenderTarget(4, 4, opt); }
    const mk = (fs: string, extra: Record<string, THREE.IUniform> = {}, defines: Record<string, number> = {}): THREE.ShaderMaterial =>
      new THREE.ShaderMaterial({
        vertexShader: vert, fragmentShader: fs, depthTest: false, depthWrite: false, defines, toneMapped: false,
        uniforms: { uTex: { value: null }, uPx: { value: new THREE.Vector2() }, ...extra },
      });
    this.mBright = mk(bright); this.mBlur = mk(blur);
    this.mFinal = mk('#include <tonemapping_pars_fragment>\n' + final,
      { uBloom: { value: this.b1?.texture ?? null }, uVignette: this.vignette, toneMappingExposure: { value: 1 } }, bloom ? { BLOOM: 1 } : {});
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mFinal);
    this.quad.frustumCulled = false;
    this.quadScene.add(this.quad);
  }

  setSize(w: number, h: number): void {
    this.scene.setSize(w, h);
    this.b1?.setSize(Math.max(1, w >> 2), Math.max(1, h >> 2));
    this.b2?.setSize(Math.max(1, w >> 2), Math.max(1, h >> 2));
  }

  /** Colour and depth, plus the bloom chain. */
  get textureBytes(): number {
    let n = this.scene.width * this.scene.height * 12;
    if (this.b1) n += this.b1.width * this.b1.height * 16;
    return n;
  }

  private pass(r: THREE.WebGLRenderer, m: THREE.ShaderMaterial, src: THREE.WebGLRenderTarget, dst: THREE.WebGLRenderTarget | null, dx: number, dy: number): void {
    m.uniforms['uTex']!.value = src.texture;
    (m.uniforms['uPx']!.value as THREE.Vector2).set(dx / src.width, dy / src.height);
    this.quad.material = m;
    r.setRenderTarget(dst);
    r.render(this.quadScene, this.cam);
  }

  render(r: THREE.WebGLRenderer, scene: THREE.Scene, cam: THREE.Camera): void {
    r.setRenderTarget(this.scene);
    r.render(scene, cam);
    if (this.b1 && this.b2) {
      this.pass(r, this.mBright, this.scene, this.b1, 1, 1);
      for (const s of [1, 2.2]) {
        this.pass(r, this.mBlur, this.b1, this.b2, s, 0);
        this.pass(r, this.mBlur, this.b2, this.b1, 0, s);
      }
    }
    this.pass(r, this.mFinal, this.scene, null, 1, 1);
  }

  dispose(): void {
    this.scene.dispose(); this.b1?.dispose(); this.b2?.dispose();
    this.mBright.dispose(); this.mBlur.dispose(); this.mFinal.dispose(); this.quad.geometry.dispose();
  }
}
