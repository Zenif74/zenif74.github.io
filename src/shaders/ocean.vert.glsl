// Radial grid that follows the camera. It dips under the hero wave mesh, which draws that strip instead.
uniform vec2 uCenter;
varying vec3 vWorld;
varying vec2 vRest;
varying vec2 vFlowUv;
varying vec3 vN;
varying vec4 vWave; // foam, height 0..1, tube, streaks

void main() {
  float rad = length(position.xz);
  vec2 q = position.xz + uCenter;
  float fade = 1.0 - smoothstep(150.0, 420.0, rad);
  vec3 o = chopDisp(q) * fade;
  float r = q.x - uWave.y;
  float d = crestZ(r) - q.y;
  float inside = min(min(r + 74.0, 196.0 - r), min(d + 26.0, 24.0 - d));
  float margin = 1.0 + rad * 0.13;
  float sink = inside > 0.0 ? 0.05 + 6.0 * smoothstep(margin, margin + 2.0, inside) : 0.0;
  vec3 p = vec3(q.x + o.x, o.y - sink, q.y + o.z);
  vWorld = p;
  vRest = q;
  vFlowUv = vec2(q.x, q.y - uWave2.y);
  #ifdef PIXEL_CHOP
    vN = vec3(0.0, 1.0, 0.0);
  #else
    vec2 g = chopSlope(q) * fade;
    vN = normalize(vec3(-g.x, 1.0, -g.y));
  #endif
  // Lace left behind on the water where the wave has already broken.
  float residue = (1.0 - smoothstep(-10.0, 0.0, r)) * smoothstep(-90.0, -60.0, r) * smoothstep(-46.0, -14.0, -max(-d, 0.0)) * step(d, 0.0);
  vWave = vec4(residue * 0.42, 0.0, 0.0, 0.0);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
