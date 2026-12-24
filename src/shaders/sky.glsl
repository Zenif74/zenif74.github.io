uniform vec3 uSun;

const vec3 SUN_COLOR = vec3(1.0, 0.76, 0.46);

// Bright coastal sky with the warmth of late sun low down. The dome, the reflections and the fog all use this, so they always agree.
vec3 skyBase(vec3 d) {
  float h = max(d.y, 0.0);
  float s = max(dot(d, uSun), 0.0);
  float az = dot(normalize(d.xz + 1e-5), normalize(uSun.xz)) * 0.5 + 0.5;
  vec3 horizon = mix(vec3(0.560, 0.620, 0.720), vec3(1.150, 0.740, 0.400), az * az);
  vec3 middle = mix(vec3(0.130, 0.420, 0.820), vec3(0.330, 0.560, 0.800), az * az);
  vec3 zenith = vec3(0.020, 0.170, 0.560);
  vec3 c = mix(horizon, middle, smoothstep(0.0, 0.15, h));
  c = mix(c, zenith, smoothstep(0.08, 0.60, h));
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
