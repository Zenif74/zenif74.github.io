// Spray that needs no CPU: each point derives its whole life from its own seed and the clock.
attribute vec4 aSeed;
uniform float uPx;    // pixels per metre at 1 m
uniform float uMaxPx;
varying float vAlpha;
varying float vWarm;
varying vec2 vRot;

void main() {
  float t = uWave2.z;
  float H = uWave.x;
  vec3 p; float size;
  float life, age;
  #ifdef MIST
    // Offshore wind lifts mist off the crest and carries it back over the wave.
    life = mix(0.9, 1.9, aSeed.w);
    age = fract(t / life + aSeed.x);
    float r = mix(-9.0, 13.0 + uWave.z, pow(aSeed.y, 1.3)) - age * 1.5;
    float c = curlAt(r) * 0.85 + 0.30 * (1.0 - smoothstep(4.0, 16.0, r));
    float y0 = swellHeight(r, 0.0);
    float s = age * life;
    p = vec3(r + uWave.y, y0 + s * (1.5 + 1.5 * aSeed.z) - s * s * 0.75, crestZ(r) + s * mix(2.6, 6.0, aSeed.z) - 0.1);
    size = mix(0.22, 1.25, age) * (0.6 + aSeed.w * 0.7);
    vAlpha = c * (1.0 - age) * smoothstep(0.0, 0.10, age) * 0.15 * smoothstep(0.7, 2.0, H);
    vWarm = 1.0;
  #else
    // Impact burst and rolling whitewater where the lip lands.
    life = mix(0.55, 1.25, aSeed.w);
    age = fract(t / life + aSeed.x);
    float r = 3.0 + uWave.z * 0.6 - 46.0 * aSeed.y * aSeed.y;
    float k = collapseAt(r), c = curlAt(r);
    float wf = faceWidth(r);
    float d = mix(wf * mix(0.75, 1.55, uWave.w), wf * mix(0.0, 1.35, aSeed.z), k);
    float s = age * life;
    float vy = mix(1.4, 3.3, fract(aSeed.w * 7.31)) * sqrt(H) * mix(0.8, 0.45, smoothstep(-8.0, -35.0, r));
    float y0 = max(swellHeight(r, d), -0.1);
    p = vec3(r + uWave.y + s * 1.2, y0 + 0.1 + vy * s - 4.9 * s * s, crestZ(r) - d - (fract(aSeed.z * 5.7) - 0.35) * s * 2.6);
    size = mix(0.28, 0.95, age) * (0.35 + 0.85 * aSeed.w * aSeed.w) * sqrt(H * 0.5);
    vAlpha = max(k, smoothstep(0.86, 1.0, c)) * (1.0 - age * age) * smoothstep(0.0, 0.12, age) * 0.60;
    vAlpha *= smoothstep(-46.0, -20.0, r);
    vWarm = 0.45 + 0.5 * age;
  #endif
  float a = aSeed.x * 6.283 + age * (aSeed.z - 0.5) * 2.0;
  vRot = vec2(cos(a), sin(a));
  vec4 mv = viewMatrix * vec4(p, 1.0);
  float dist = max(-mv.z, 0.01);
  // Puffs that would fill the screen fade instead, which also bounds overdraw.
  vAlpha *= smoothstep(1.2, 4.5, dist) * (1.0 - smoothstep(120.0, 220.0, dist));
  gl_PointSize = min(size * uPx / dist, uMaxPx);
  gl_Position = projectionMatrix * mv;
  if (vAlpha < 0.004) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; }
}
