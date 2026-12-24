// The torn edge of the lip: a narrow curtain that starts on top of the lip, wraps its edge and falls off it.
attribute vec2 aGrid; // the wave's own r-parameter, 0..1 from the lip to the loose end of the curtain
varying vec3 vWorld;
varying vec2 vUvw;   // metres along the wave, metres down the curtain
varying vec2 vEdge;  // across 0..1, strength
varying float vLit;

const float WRAP = 0.42; // share of the curtain that lies on the lip

void main() {
  float r = rOf(aGrid.x), e = aGrid.y, k = collapseAt(r), c = curlAt(r);
  float tip = mix(V_BACK, V_LIP, 0.5), back = 0.055;
  vec3 p, p0; float a, q;
  profile(r, tip, p, a, q);
  profile(r, tip - back, p0, a, q);
  vec3 dir = p - p0; float len = max(length(dir), 1e-3); dir /= len;
  float H = uWave.x * envelopeAt(r);
  float hang = H * 0.20 * (0.55 + 0.9 * vnoise(vec2((r + uWave.y) * 0.9, uWave2.z * 1.1)));
  float down;
  if (e < WRAP) {
    float t = e / WRAP;
    profile(r, tip - back * (1.0 - t), p, a, q);
    down = -len * (1.0 - t);
    // Just clear of the sheet, on the side the sky sees.
    p.y += 0.035 * H * (1.0 - t * 0.5);
    p.z -= 0.012 * H;
  } else {
    // Keeps the way the lip was going, and gravity takes over.
    float t = (e - WRAP) / (1.0 - WRAP);
    p += dir * hang * t * 0.8;
    p.y -= hang * t * t * 1.1;
    down = hang * t * 1.4;
  }
  vec3 o = chopDisp(p.xz);
  p += o * mix(1.0, 0.25, c);
  vWorld = p;
  vUvw = vec2(p.x, down);
  vEdge = vec2(e, smoothstep(0.18, 0.55, c) * (1.0 - smoothstep(0.0, 0.7, k)));
  vLit = clamp(0.55 + 0.45 * dir.y, 0.0, 1.0);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
  if (vEdge.y < 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
