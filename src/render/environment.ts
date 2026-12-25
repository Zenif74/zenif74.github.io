import * as THREE from 'three';
import { PLACES } from '../config/places.ts';
import type { Tier } from '../config/quality.ts';
import { Rng } from '../core/rng.ts';
import { WAVE_CELERITY, type WaveState } from '../game/wave.ts';
import coastVert from '../shaders/coast.vert.glsl?raw';
import coastFrag from '../shaders/coast.frag.glsl?raw';
import crowdVert from '../shaders/crowd.vert.glsl?raw';
import crowdFrag from '../shaders/crowd.frag.glsl?raw';
import placeGlsl from '../shaders/place.glsl?raw';
import sheetUrl from '../assets/crowd.png';
import { AFLOAT, BERTH, FEW, PERIOD, type Card } from './scenery/builder.ts';
import { layOut } from './scenery/layout.ts';
import { skyUniforms, withSky, type SharedUniforms } from './uniforms.ts';

/** Shoreline distance from the crest as a wave starts, and the nearest it comes. */
const SHORE_FAR = 90, SHORE_NEAR = 52;

/**
 * z of the shoreline in the wave's frame. The wave really runs toward the beach, so the beach comes closer through a ride
 * and is far away again for the next one, behind the cut between waves. It slows before the end so that it never arrives.
 */
export function shoreZ(w: WaveState): number {
  const run = Math.max(0, w.t - 0.25) * WAVE_CELERITY, room = SHORE_FAR - SHORE_NEAR;
  return -(SHORE_FAR - room * (1 - Math.exp(-run / room)));
}

/** The sheet of people and signs is fetched once and kept for every world built after that. */
let sheet: HTMLImageElement | null = null;

/**
 * The beach: ground, buildings, landmarks, boats and everything that glows in one mesh, and every person, sign and bird as a
 * picture on a card in another. Two draw calls at every place. arrive() throws both away and builds the next place.
 */
export class Environment {
  readonly group = new THREE.Group();
  /** How loud the crowd is, 0..1. */
  readonly cheer = { value: 0 };
  private mat: THREE.ShaderMaterial;
  private crowdMat: THREE.ShaderMaterial;
  private mesh: THREE.Mesh;
  private crowd: THREE.Mesh;
  private texture = new THREE.Texture();
  private shore = { value: -SHORE_FAR };
  private time = { value: 0 };
  private light = { value: new THREE.Vector3() };
  private few: number;
  private gone = false;

  constructor(u: SharedUniforms, tier: Tier, anisotropy: number) {
    this.few = FEW[tier];
    const defines = { PERIOD: PERIOD.toFixed(1), AFLOAT: AFLOAT.toFixed(1), BERTH: BERTH.toFixed(1) }, shared = { ...skyUniforms(u), uShore: this.shore, uTime: this.time };
    this.mat = new THREE.ShaderMaterial({
      vertexShader: placeGlsl + coastVert, fragmentShader: withSky(coastFrag), defines, uniforms: { ...shared, uNight: u.uNight }, side: THREE.DoubleSide,
    });
    this.crowdMat = new THREE.ShaderMaterial({
      vertexShader: placeGlsl + crowdVert, fragmentShader: withSky(crowdFrag), defines, uniforms: { ...shared, uSheet: { value: this.texture }, uLight: this.light, uCheer: this.cheer }, side: THREE.DoubleSide,
    });
    this.texture.premultiplyAlpha = true;
    this.texture.anisotropy = anisotropy;
    this.texture.generateMipmaps = true;
    this.texture.minFilter = THREE.LinearMipmapLinearFilter;
    this.mesh = new THREE.Mesh(new THREE.BufferGeometry(), this.mat);
    this.crowd = new THREE.Mesh(new THREE.InstancedBufferGeometry(), this.crowdMat);
    for (const m of [this.mesh, this.crowd]) { m.frustumCulled = false; m.renderOrder = 8; this.group.add(m); }
    // Nobody is on the beach until their picture is here.
    this.crowd.visible = false;
    if (!sheet) { sheet = new Image(); sheet.decoding = 'async'; sheet.src = sheetUrl; }
    const ready = (): void => { if (this.gone) return; this.texture.image = sheet; this.texture.needsUpdate = true; this.crowd.visible = true; };
    if (sheet.complete && sheet.naturalWidth > 0) ready(); else sheet.addEventListener('load', ready, { once: true });
  }

  /** Build a place. The seed decides where everything stands. */
  arrive(place: number, seed: number): void {
    const p = PLACES[place]!, b = layOut(p, new Rng(seed), this.few), g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(b.pos, 3));
    g.setAttribute('aTint', new THREE.Float32BufferAttribute(b.tint, 3));
    g.setAttribute('aBase', new THREE.Float32BufferAttribute(b.base, 4));
    g.setAttribute('aWall', new THREE.Float32BufferAttribute(b.wall, 3));
    g.setIndex(b.idx);
    this.mesh.geometry.dispose(); this.mesh.geometry = g;
    this.crowd.geometry.dispose(); this.crowd.geometry = cards(b.cards);
    const { propAmbient: a, propSun: s } = p.look;
    this.light.value.set(a[0] * 1.1 + s[0] * 0.62, a[1] * 1.1 + s[1] * 0.62, a[2] * 1.1 + s[2] * 0.62);
  }

  get textureBytes(): number { return 1024 * 1024 * 4 * 1.34; }
  update(w: WaveState, time: number): void { this.shore.value = shoreZ(w); this.time.value = time; }
  dispose(): void { this.gone = true; this.mesh.geometry.dispose(); this.crowd.geometry.dispose(); this.mat.dispose(); this.crowdMat.dispose(); this.texture.dispose(); }
}

function cards(list: readonly Card[]): THREE.InstancedBufferGeometry {
  const g = new THREE.InstancedBufferGeometry(), n = list.length, pos = new Float32Array(n * 4), size = new Float32Array(n * 4), uv = new Float32Array(n * 4);
  list.forEach((c, i) => { pos.set([c.x, c.y, c.z, c.mode], i * 4); size.set([c.w, c.h, c.phase, c.kind], i * 4); uv.set(c.uv, i * 4); });
  g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  g.setAttribute('iPos', new THREE.InstancedBufferAttribute(pos, 4));
  g.setAttribute('iSize', new THREE.InstancedBufferAttribute(size, 4));
  g.setAttribute('iUv', new THREE.InstancedBufferAttribute(uv, 4));
  g.instanceCount = n;
  return g;
}
