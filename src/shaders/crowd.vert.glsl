// Everybody who came to watch: one upright picture each, turned to the camera.
attribute vec4 iPos;  // x along the shore, y, z, mode as in coast.vert.glsl
attribute vec4 iSize; // width, height, phase, kind (0 fan, 1 still, 2 firework, 3 neon, 4 bird)
attribute vec4 iUv;   // corner and size in the sheet
uniform float uCheer; // 0..1, how loud it is right now
varying vec2 vUv;
varying vec3 vWorld;
varying float vGlow;
varying float vCut;

void main() {
  float mode = iPos.w, kind = iSize.w, phase = iSize.z, t = uTime;
  bool afloat = mode > 2.5 && mode < 3.5;
  float rel = afloat ? aheadAfloat(iPos.x) : ahead(iPos.x + (mode > 4.5 ? t * 7.0 : 0.0));
  float grow = afloat ? grownAfloat(rel) : grown(rel);
  vec3 foot = vec3(cameraPosition.x + rel, iPos.y, iPos.z + (afloat ? 0.0 : uShore));
  if (afloat) foot.y = iPos.y * grow + bob(iPos.x);
  vec2 size = iSize.xy * grow;
  vGlow = kind > 1.5 && kind < 3.5 ? 1.0 : 0.0;
  vCut = 0.38;
  vec4 uv = iUv;

  if (kind < 0.5) {
    // Louder where the rider is passing, and a wave of it runs along the beach.
    float here = 1.0 - smoothstep(25.0, 130.0, abs(rel - 30.0)), wave = max(0.0, sin(rel * 0.045 - t * 1.6));
    float e = clamp(uCheer + here * 0.42 + wave * wave * 0.35, 0.0, 1.0), beat = sin(t * (5.0 + fract(phase) * 2.5) + phase);
    float joins = step(fract(phase * 7.3), 0.25 + e);
    foot.y += max(beat, 0.0) * joins * e * size.y * 0.24;
    uv.x += step(0.0, beat) * joins * uv.z;
  } else if (kind > 3.5) {
    uv.x += step(0.35, sin(t * 7.0 + phase)) * uv.z;
    foot.y += sin(t * 0.6 + phase) * 1.4;
    foot.x += sin(t * 0.21 + phase) * 9.0;
  } else if (vGlow > 0.5 && kind < 2.5) {
    float life = fract(t * 0.30 + phase), turn = floor(t * 0.30 + phase);
    foot.x += sin(turn * 7.7 + phase * 40.0) * 70.0;
    foot.y += cos(turn * 5.1 + phase * 30.0) * 14.0 - life * life * 9.0;
    size *= smoothstep(0.0, 0.22, life) * (0.8 + 0.4 * life);
    vCut = 0.38 + smoothstep(0.35, 0.85, life) * 0.7;
  }

  vec2 to = normalize(cameraPosition.xz - foot.xz);
  vec3 p = foot;
  p.xz += vec2(to.y, -to.x) * position.x * size.x;
  p.y += position.y * size.y;
  vWorld = p;
  vUv = uv.xy + vec2(position.x + 0.5, position.y) * uv.zw;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
