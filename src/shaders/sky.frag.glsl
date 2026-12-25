varying vec3 vDir;
uniform sampler2D uNoise;
uniform float uTime;
uniform vec3 uCloud[2]; // lit, shaded
uniform vec2 uNight;    // stars, northern lights

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.99, 78.23))) * 43758.55); }

void main() {
  vec3 d = normalize(vDir);
  vec3 c = skyBase(d);
  float s = max(dot(d, uSun), 0.0);
  if (uNight.x > 0.01 && d.y > 0.02) {
    vec2 g = vec2(atan(d.z, d.x), asin(d.y)) * 38.0, cell = floor(g);
    float r = hash(cell);
    c += vec3(0.9, 0.95, 1.2) * step(0.93, r) * smoothstep(0.13, 0.0, length(fract(g) - 0.5)) * (0.6 + 0.4 * sin(uTime * 2.0 + r * 900.0)) * uNight.x * smoothstep(0.02, 0.2, d.y);
  }
  if (uNight.y > 0.01 && d.y > 0.02) {
    // Curtains of light: a slow wavy band with rays standing up out of it.
    float a = atan(d.z, d.x), wave = texture2D(uNoise, vec2(a * 0.16 + uTime * 0.004, 0.2 + uTime * 0.002)).b;
    float foot = 0.10 + (wave - 0.5) * 0.26, up = d.y - foot;
    float rays = 0.45 + 1.1 * texture2D(uNoise, vec2(a * 0.9 + uTime * 0.01, 0.6)).b;
    float band = smoothstep(0.0, 0.03, up) * exp(-max(up, 0.0) * 6.5) * rays;
    c += mix(vec3(0.05, 0.95, 0.55), vec3(0.62, 0.16, 0.95), smoothstep(0.02, 0.28, up)) * band * 0.62 * uNight.y;
  }
  if (d.y > 0.004) {
    // Two decks: long streaks near the horizon and thin high cloud.
    vec2 p = d.xz / (d.y + 0.11);
    vec2 w = vec2(uTime * 0.0012, uTime * 0.0004);
    float n = texture2D(uNoise, p * vec2(0.045, 0.10) + w).b * 0.56
            + texture2D(uNoise, p * vec2(0.11, 0.27) - w * 1.7).b * 0.29;
    #if CLOUD_OCTAVES > 2
      n += texture2D(uNoise, p * vec2(0.31, 0.62) + w * 2.3).b * 0.15;
    #else
      n += 0.075;
    #endif
    float cover = smoothstep(0.55, 0.76, n) * smoothstep(0.004, 0.07, d.y) * (1.0 - smoothstep(0.35, 0.95, d.y) * 0.7);
    float thin = 1.0 - smoothstep(0.52, 0.86, n);
    vec3 lit = mix(uCloud[1], uCloud[0], 0.25 + 0.75 * pow(s, 3.0));
    lit += SUN_COLOR * thin * pow(s, 14.0) * 1.7;
    c = mix(c, lit, cover * 0.62);
  }
  #ifdef SUN_DISC
    c += (SUN_COLOR + 0.12) * smoothstep(0.99974, 0.99986, s) * 5.0;
  #endif
  gl_FragColor = vec4(c, 1.0);
OUTPUT
}
