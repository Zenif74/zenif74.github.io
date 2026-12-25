uniform vec3 uSun;
// The palette of the place. See src/config/places.ts.
uniform vec3 uSunColor;
uniform vec3 uAmbient;
uniform vec3 uSky[5]; // horizon, horizon at the sun, middle, middle at the sun, zenith

#define SUN_COLOR uSunColor

// The dome, the reflections and the fog all use this, so they always agree.
vec3 skyBase(vec3 d) {
  float h = max(d.y, 0.0);
  float s = max(dot(d, uSun), 0.0);
  float az = dot(normalize(d.xz + 1e-5), normalize(uSun.xz)) * 0.5 + 0.5;
  az *= az;
  vec3 c = mix(mix(uSky[0], uSky[1], az), mix(uSky[2], uSky[3], az), smoothstep(0.0, 0.15, h));
  c = mix(c, uSky[4], smoothstep(0.08, 0.60, h));
  float s2 = s * s, s8 = s2 * s2 * s2 * s2;
  c += SUN_COLOR * (0.14 * s8 + 0.42 * pow(s, 60.0) + 2.0 * pow(s, 700.0));
  return c;
}

// Aerial perspective: blend toward the horizon colour behind the surface.
vec3 applyFog(vec3 c, vec3 viewDir, float dist) {
  vec3 dir = normalize(vec3(viewDir.x, 0.012, viewDir.z));
  float f = 1.0 - exp(-dist * 0.00036);
  return mix(c, min(skyBase(dir), vec3(1.6)), f * f * 0.96);
}
