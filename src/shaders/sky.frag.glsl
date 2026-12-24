varying vec3 vDir;
uniform sampler2D uNoise;
uniform float uTime;

void main() {
  vec3 d = normalize(vDir);
  vec3 c = skyBase(d);
  float s = max(dot(d, uSun), 0.0);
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
    vec3 lit = mix(vec3(0.780, 0.740, 0.820), vec3(1.25, 0.86, 0.62), 0.25 + 0.75 * pow(s, 3.0));
    lit += SUN_COLOR * thin * pow(s, 14.0) * 1.7;
    c = mix(c, lit, cover * 0.62);
  }
  #ifdef SUN_DISC
    c += vec3(1.0, 0.86, 0.60) * smoothstep(0.99974, 0.99986, s) * 5.0;
  #endif
  gl_FragColor = vec4(c, 1.0);
OUTPUT
}
