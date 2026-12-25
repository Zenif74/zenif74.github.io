import * as THREE from 'three';
import type { TierConfig } from '../config/quality.ts';
import vert from '../shaders/sky.vert.glsl?raw';
import frag from '../shaders/sky.frag.glsl?raw';
import { skyUniforms, withSky, type SharedUniforms } from './uniforms.ts';

export class Sky {
  readonly mesh: THREE.Mesh;
  private mat: THREE.ShaderMaterial;
  private cube: THREE.WebGLCubeRenderTarget | null = null;
  private bake: { scene: THREE.Scene; cam: THREE.CubeCamera; mat: THREE.ShaderMaterial } | null = null;
  private time = { value: 0 };

  constructor(cfg: TierConfig, u: SharedUniforms) {
    this.mat = this.makeMaterial(cfg, u, true);
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), this.mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 10;
  }

  private makeMaterial(cfg: TierConfig, u: SharedUniforms, disc: boolean): THREE.ShaderMaterial {
    const defines: Record<string, number> = { CLOUD_OCTAVES: cfg.cloudOctaves };
    if (disc) defines['SUN_DISC'] = 1;
    return new THREE.ShaderMaterial({
      vertexShader: vert, fragmentShader: withSky(frag), defines,
      uniforms: { ...skyUniforms(u), uCloud: u.uCloud, uNight: u.uNight, uNoise: u.uNoise, uTime: this.time },
      side: THREE.BackSide, depthWrite: false, depthFunc: THREE.LessEqualDepth,
    });
  }

  /** Render the sky into a small cubemap for water reflections, once per place. The sun disc is left to the specular term. */
  bakeEnvironment(renderer: THREE.WebGLRenderer, cfg: TierConfig, u: SharedUniforms): void {
    if (cfg.envCube === 0) return;
    if (!this.bake) {
      this.cube = new THREE.WebGLCubeRenderTarget(cfg.envCube, {
        type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter,
      });
      const scene = new THREE.Scene(), mat = this.makeMaterial(cfg, u, false), dome = new THREE.Mesh(this.mesh.geometry, mat);
      dome.frustumCulled = false;
      scene.add(dome);
      this.bake = { scene, mat, cam: new THREE.CubeCamera(0.1, 10, this.cube) };
      u.uEnv.value = this.cube.texture;
    }
    this.bake.cam.update(renderer, this.bake.scene);
  }

  get textureBytes(): number { return this.cube ? this.cube.width * this.cube.height * 6 * 8 * 1.34 : 0; }
  update(time: number): void { this.time.value = time; }
  dispose(): void { this.mesh.geometry.dispose(); this.mat.dispose(); this.bake?.mat.dispose(); this.cube?.dispose(); }
}
