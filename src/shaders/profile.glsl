// The cross-section of the hero wave. The sheet and the torn edge of its lip are both built from it, so they always meet.
const float V_BACK = 0.20;
const float V_LIP = 0.54;
const float V_FACE = 0.86;
const float A_JOIN = 0.045;
const float A_SMOOTH = 0.30;

float hash1(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash1(i), hash1(i + vec2(1, 0)), f.x), mix(hash1(i + vec2(0, 1)), hash1(i + vec2(1, 1)), f.x), f.y);
}

// Dense around the break, stretched toward the shoulder and the whitewater.
float rOf(float u) {
  float t = u - 0.36;
  float s = t * 44.0;
  return 2.0 + s + (t > 0.0 ? 640.0 * t * t * t : 1290.0 * t * t * t);
}

void profile(float r, float v, out vec3 p, out float a, out float q) {
  float c = curlAt(r), wf = faceWidth(r), d; q = 0.0;
  if (v < V_BACK) {
    float t = 1.0 - v / V_BACK;
    d = -27.0 * t * (0.25 + 0.75 * t);
  } else if (v < V_LIP) {
    float t = (v - V_BACK) / (V_LIP - V_BACK);
    q = t < 0.5 ? t * 2.0 : 2.0 - t * 2.0;
    d = wf * mix(t * A_SMOOTH, max(0.0, t * 2.0 - 1.0) * A_JOIN, c);
  } else if (v < V_FACE) {
    float t = (v - V_LIP) / (V_FACE - V_LIP);
    d = wf * mix(mix(A_SMOOTH, 1.0, t), mix(A_JOIN, 1.0, t * (0.55 + 0.45 * t)), c);
  } else {
    float t = (v - V_FACE) / (1.0 - V_FACE);
    d = mix(wf, 25.0, t * (0.4 + 0.6 * t));
  }
  a = d / wf;
  float k = collapseAt(r);
  float y = swellHeight(r, d);
  float H = uWave.x * envelopeAt(r);
  float qc = q * c;
  float keep = 1.0 - k;
  // Ballistic lip: thrown out and slightly up, then falling to the trough.
  float ragged = 1.0 + (vnoise(vec2((r + uWave.y) * 1.3, uWave2.z * 0.7)) - 0.5) * 0.16 * q;
  d += wf * mix(0.70, 1.55, uWave.w) * qc * ragged * keep;
  y += H * (mix(0.12, 0.34, uWave.w) * qc - mix(0.92, 1.36, uWave.w) * qc * qc) * keep;
  p = vec3(r + uWave.y, y, crestZ(r) - d);
}
