uniform sampler2D uNoise;
uniform float uTime;
varying vec3 vWorld;
varying vec2 vUvw;
varying vec2 vEdge;
varying float vLit;
void main() {
  float e = vEdge.x;
  // Threads run the way the water falls: tight along the wave, long down the curtain.
  float t1 = texture2D(uNoise, vec2(vUvw.x * 0.36, vUvw.y * 0.10 - uTime * 0.16)).a;
  float t2 = texture2D(uNoise, vec2(vUvw.x * 0.93 + 0.4, vUvw.y * 0.24 - uTime * 0.27)).a;
  float t3 = texture2D(uNoise, vec2(vUvw.x * 0.11, 0.3 - uTime * 0.05)).b;
  float n = t1 * 0.55 + t2 * 0.35 + t3 * 0.35;
  // Whole over the edge, more and more holes toward both ends.
  float body = smoothstep(0.0, 0.30, e) * (1.0 - smoothstep(0.42, 1.0, e));
  float a = smoothstep(0.62 - body * 0.62, 0.86 - body * 0.50, n) * vEdge.y;
  if (a < 0.01) discard;
  vec3 v = vWorld - cameraPosition; float dist = length(v); v /= dist;
  float back = pow(max(dot(v, uSun), 0.0), 3.0);
  float shade = 0.50 + 0.62 * smoothstep(0.18, 0.75, t2 * 0.6 + t1 * 0.5);
  vec3 c = (vec3(0.42, 0.52, 0.60) + SUN_COLOR * (0.42 * vLit + 0.50 * back)) * shade;
  gl_FragColor = vec4(applyFog(c, v, dist), a);
OUTPUT
}
