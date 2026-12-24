// The hero wave: one swept sheet running from the back of the swell, over the crest, out along the thrown lip,
// back under it, down the face and across the trough. As curl goes 0 -> 1 the lip unfolds from the face.
attribute vec2 aGrid; // r-parameter 0..1, profile parameter 0..1
varying vec3 vWorld;
varying vec2 vRest;
varying vec2 vFlowUv;
varying vec3 vN;
varying vec4 vWave; // foam, height 0..1, tube, streaks

vec3 lump(vec3 p, float k) {
  if (k <= 0.001) return p;
  vec2 w = vec2(p.x * 0.9, (p.z - uWave2.y * 0.45) * 0.9);
  float t = uWave2.z;
  float n = vnoise(w + vec2(0.0, t * 1.4)) * 0.6 + vnoise(w * 2.3 - vec2(t * 1.9, 0.0)) * 0.4;
  p.y += k * (n - 0.35) * smoothstep(0.0, 0.5, p.y) * (0.35 + 0.25 * uWave.x);
  return p;
}

void main() {
  float r = rOf(aGrid.x), v = aGrid.y;
  float k = collapseAt(r), c = curlAt(r);
  vec3 p, px, pv; float a, q, a2, q2;
  profile(r, v, p, a, q);
  float ev = v > 0.99 ? -0.006 : 0.006;
  float er = 0.12;
  profile(r + er, v, px, a2, q2);
  profile(r, v + ev, pv, a2, q2);
  float y0 = p.y, wf = faceWidth(r), root = max(swellHeight(r, a * wf), 0.0);
  p = lump(p, k); px = lump(px, k); pv = lump(pv, k);
  vec3 n = cross(px - p, (pv - p) * sign(ev));
  vN = normalize(n + vec3(0.0, 1e-5, 0.0));

  vec2 rest = p.xz;
  vec3 o = chopDisp(rest);
  p += o * mix(1.0, 0.25, q * c);

  float H = uWave.x * envelopeAt(r) + 0.001;
  float d = crestZ(r) - rest.y;
  bool inner = v > mix(V_BACK, V_LIP, 0.5);
  // Texture coordinate follows arc length on the face, so detail does not smear down the steep part.
  // Heights come from the undisplaced surface (y0), and lip vertices start from their height on the face.
  float onFace = max(y0, 0.0) * 0.75 * (1.0 - smoothstep(1.0, 1.6, a));
  float arc = v < V_BACK ? max(y0, 0.0) * 0.75 : onFace;
  if (v >= V_BACK && v < V_LIP) arc = root * 0.75 + (inner ? 1.0 : -1.0) * q * c * wf * 0.9;
  vFlowUv = vec2(rest.x, crestZ(r) - max(a * wf, -30.0) - uWave2.y + arc);

  // Foam budget, thresholded against the foam texture per pixel.
  float tip = smoothstep(0.62, 1.0, q) * smoothstep(0.10, 0.45, c) * (1.0 - k);
  float crest = (1.0 - smoothstep(0.0, 0.10, abs(a))) * smoothstep(0.02, 0.35, c) * 0.55;
  float white = k * (1.0 - smoothstep(1.7, 3.1, a)) * smoothstep(-5.5, -0.2, -abs(min(d, 0.0)));
  float impact = smoothstep(0.78, 1.0, c) * (1.0 - smoothstep(0.35, 1.0, abs(a - mix(0.75, 1.55, uWave.w)))) * 0.95;
  float residue = (1.0 - smoothstep(-9.0, 1.0, r)) * step(d, 0.0) * 0.46;
  float wake = k * smoothstep(1.4, 2.4, a) * (1.0 - smoothstep(3.0, 5.0, a)) * 0.5;
  float foam = max(max(max(tip * 0.95, crest), max(white * 1.15, impact)), max(residue, wake));
  float streaks = step(0.0, d) * (1.0 - smoothstep(0.9, 1.4, a)) * mix(0.10, 0.34, c) * (1.0 - smoothstep(10.0, 55.0, r));
  float tube = c * (1.0 - k) * (inner ? 1.0 : 0.0) * (1.0 - smoothstep(0.75, 1.15, a)) * smoothstep(0.55, 0.9, uWave.w + c * 0.25);
  vWave = vec4(foam, clamp(p.y / H, 0.0, 1.0) * smoothstep(0.25, 0.9, H), tube, streaks);

  // Tuck the outer rim just under the ocean grid.
  float rim = max(smoothstep(0.985, 1.0, v), 1.0 - smoothstep(0.0, 0.015, v));
  rim = max(rim, max(1.0 - smoothstep(0.0, 0.01, aGrid.x), smoothstep(0.99, 1.0, aGrid.x)));
  p.y -= rim * 0.25;
  vWorld = p;
  vRest = rest;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
