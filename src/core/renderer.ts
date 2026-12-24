import * as THREE from 'three';
import { pixelRatioFor, type TierConfig } from '../config/quality.ts';

/** Potato's curve: straight up to the mid-tones, then a soft shoulder, so bright sky and foam do not clip. A few operations. */
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace(
  'vec3 CustomToneMapping( vec3 color ) { return color; }',
  'vec3 CustomToneMapping( vec3 color ) { vec3 x = color * 0.86, k = max( x - 0.5, 0.0 ); return x - k + k / ( 1.0 + k * 1.8 ); }',
);

/** Owns the WebGL2 context and canvas size. */
export class Renderer {
  readonly gl: THREE.WebGLRenderer;
  readonly canvas: HTMLCanvasElement;
  width = 1;
  height = 1;
  onLost: () => void = () => {};
  onRestored: () => void = () => {};
  private ext: WEBGL_lose_context | null;

  constructor(canvas: HTMLCanvasElement, antialias: boolean) {
    this.canvas = canvas;
    this.gl = new THREE.WebGLRenderer({ canvas, antialias, alpha: false, stencil: false, powerPreference: 'high-performance' });
    this.gl.info.autoReset = false;
    this.gl.toneMapping = THREE.ACESFilmicToneMapping;
    this.gl.toneMappingExposure = 1;
    this.ext = this.gl.getContext().getExtension('WEBGL_lose_context');
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.onLost(); });
    canvas.addEventListener('webglcontextrestored', () => this.onRestored());
  }

  get maxTextureSize(): number { return this.gl.capabilities.maxTextureSize; }
  get name(): string {
    const c = this.gl.getContext();
    const e = c.getExtension('WEBGL_debug_renderer_info');
    return String(e ? c.getParameter(e.UNMASKED_RENDERER_WEBGL) : c.getParameter(c.RENDERER));
  }

  applyTier(cfg: TierConfig): void {
    this.gl.toneMapping = cfg.toneMap ? THREE.ACESFilmicToneMapping : THREE.CustomToneMapping;
  }

  /** The only place that sets the pixel ratio, so it is always capped. */
  resize(cfg: TierConfig, scale: number): void {
    this.width = Math.max(1, window.innerWidth);
    this.height = Math.max(1, window.innerHeight);
    this.gl.setPixelRatio(pixelRatioFor(cfg, window.devicePixelRatio || 1, scale));
    this.gl.setSize(this.width, this.height, false);
  }

  loseContext(): void { this.ext?.loseContext(); }
  restoreContext(): void { this.ext?.restoreContext(); }
}
