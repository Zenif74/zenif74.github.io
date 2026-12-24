// GPU mirror of src/game/wave.ts. Change both together.
uniform vec4 uWave;   // face height, breaking point x, lip lead, hollowness
uniform vec4 uWave2;  // crest z, flow offset, time, shoreline z
uniform vec4 uChop[CHOP_N]; // dirX, dirZ, amplitude, wavenumber
uniform float uChopW[CHOP_N];

const float STEEP = 0.75;
const float HOLLOW_NORM = 1.14448;

float crestZ(float r) { float q = clamp(r, 0.0, 90.0); return uWave2.x + 0.0022 * q * q; }
float curlAt(float r) { return 1.0 - smoothstep(-2.5 + uWave.z, 5.0 + uWave.z, r); }
float collapseAt(float r) {
  return 1.0 - smoothstep(mix(-11.0, -17.0, uWave.w) + uWave.z * 0.5, mix(-3.5, -8.0, uWave.w) + uWave.z * 0.5, r);
}
float steepAt(float r) { return 1.0 - smoothstep(5.0, 46.0, r); }
float envelopeAt(float r) {
  return mix(1.0, 0.3, smoothstep(12.0, 95.0, r)) * (1.0 - smoothstep(110.0, 195.0, r)) * smoothstep(-74.0, -40.0, r);
}
float faceWidth(float r) { return uWave.x * mix(3.4, mix(1.95, 1.3, uWave.w), steepAt(r)); }

// Swell height at distance r ahead of the break and d in front of the crest.
float swellHeight(float r, float d) {
  float s = steepAt(r);
  float H = uWave.x * envelopeAt(r);
  float wf = faceWidth(r);
  float f;
  if (d >= 0.0) {
    float a = min(d / wf, 1.0);
    float c = cos(a * 1.5707963);
    float e = (1.0 - a) * 0.992;
    f = mix(c * c, (1.0 - sqrt(1.0 - e * e)) * HOLLOW_NORM, s * mix(0.62, 0.96, uWave.w));
  } else {
    float b = d / (uWave.x * 2.0);
    f = exp(-b * b);
  }
  float tr = (d - wf * 1.1) / (wf * 0.75);
  float y = H * f - 0.1 * H * s * exp(-tr * tr);
  float k = collapseAt(r);
  float m = (d - uWave.x * 0.55) / (uWave.x + 1.3);
  float mound = H * 0.5 * mix(1.0, 0.4, 1.0 - smoothstep(-60.0, -14.0, r)) * exp(-m * m);
  return mix(y, mound, k);
}

// Gerstner displacement at a rest position.
vec3 chopDisp(vec2 q) {
  vec3 o = vec3(0.0);
  float zw = q.y - uWave2.y;
  for (int i = 0; i < CHOP_N; i++) {
    vec4 c = uChop[i];
    float ph = c.w * (c.x * q.x + c.y * zw) - uChopW[i] * uWave2.z;
    float co = cos(ph);
    o += vec3(c.x * c.z * STEEP * co, c.z * sin(ph), c.y * c.z * STEEP * co);
  }
  return o;
}

// Analytic slope of the Gerstner sum, used per pixel on mid and high.
vec2 chopSlope(vec2 q) {
  vec2 g = vec2(0.0);
  float zw = q.y - uWave2.y;
  for (int i = 0; i < CHOP_N; i++) {
    vec4 c = uChop[i];
    float ph = c.w * (c.x * q.x + c.y * zw) - uChopW[i] * uWave2.z;
    g += c.xy * (c.w * c.z * cos(ph)) / (1.0 - STEEP * c.w * c.z * sin(ph));
  }
  return g;
}
