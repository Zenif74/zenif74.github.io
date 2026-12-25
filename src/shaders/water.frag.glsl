uniform sampler2D uNoise; // rg slope, b soft noise, a foam lace
uniform vec4 uSurfer;     // xyz, shadow strength
uniform float uTubeCam;   // 1 while the camera is inside the barrel
#ifdef ENV_CUBE
  uniform samplerCube uEnv;
#endif
varying vec3 vWorld;
varying vec2 vRest;
varying vec2 vFlowUv;
varying vec3 vN;
varying vec4 vWave;

// Where the water is deep, on the face, with the sun behind it, and over the sand. Never black.
uniform vec3 uWater[4];
#define DEEP uWater[0]
#define TEAL uWater[1]
#define GLASS uWater[2]

void main() {
  vec3 toCam = cameraPosition - vWorld;
  float dist = length(toCam);
  vec3 V = toCam / dist;
  float time = uWave2.z;
  float near = 1.0 / (1.0 + dist * 0.030);
  float mid = 1.0 / (1.0 + dist * 0.006);

  // Surface slope: Gerstner sum plus scrolling detail that fades with distance.
  vec2 uv = vFlowUv;
  vec4 t1 = texture2D(uNoise, uv * 0.115 + vec2(time * 0.011, -time * 0.017));
  vec4 t2 = texture2D(uNoise, uv.yx * 0.031 + vec2(-time * 0.006, time * 0.008));
  vec2 slope = (t1.rg - 0.5) * 0.42 * near + (t2.rg - 0.5) * 0.46 * mid;
  #ifdef FINE_DETAIL
    vec4 t3 = texture2D(uNoise, uv * 0.43 + vec2(-time * 0.031, time * 0.022));
    slope += (t3.rg - 0.5) * 0.26 * near * near;
  #endif
  #ifdef PIXEL_CHOP
    slope += chopSlope(vRest) * (1.0 - smoothstep(150.0, 420.0, dist));
  #endif
  // The face is glassier than the open water.
  slope *= mix(1.0, 0.62, clamp(vWave.y * 1.5, 0.0, 1.0));
  vec3 T = vec3(1.0, 0.0, 0.0);
  vec3 N0 = normalize(vN);
  vec3 B = normalize(cross(T, N0));
  vec3 N = normalize(N0 - T * slope.x - B * slope.y);
  float nv = dot(N, V);
  // Toward the beach the sea gets shallow: paler, greener, and less of a mirror, so the sand does not run into the sky's reflection.
  float offshore = vWorld.z - uWave2.w;
  float shallow = 1.0 - smoothstep(5.0, 46.0, offshore);
  // Slopes facing away from the eye cannot be seen; bend them back so grazing water stays smooth.
  if (nv < 0.02) { N = normalize(N + V * (0.02 - nv)); nv = 0.02; }

  float fres = 0.02 + 0.98 * pow(1.0 - nv, 5.0);
  // Distant water is rougher than one normal can say, so it never reaches full mirror.
  fres *= mix(1.0, 0.52, 1.0 - mid);
  fres *= 1.0 - 0.62 * shallow;
  vec3 R = reflect(-V, N);
  R.y = abs(R.y) * 0.98 + 0.02;
  #ifdef ENV_CUBE
    vec3 refl = textureCube(uEnv, R).rgb;
  #else
    vec3 refl = skyBase(R);
  #endif
  refl = min(refl, vec3(2.2));

  // Body colour: dark where deep, green where the sun shines through thin water near the crest.
  float h = vWave.y;
  float sunBack = pow(max(dot(-V, normalize(uSun + vec3(0.0, 0.10, 0.0))), 0.0), 3.0);
  float up = N0.y;
  vec3 body = mix(DEEP, TEAL, clamp(0.16 + h * 0.75 + (1.0 - up) * 0.28, 0.0, 1.0));
  body += GLASS * smoothstep(0.35, 1.0, h) * (0.09 + 0.85 * sunBack) * (0.75 + 0.5 * t2.b);
  body += TEAL * max(dot(N, uSun), 0.0) * 0.35;

  body = mix(body, uWater[3], shallow * 0.72);

  // Inside the tube: absorb, then let light in through the lip with slow caustic bands.
  float tube = vWave.z;
  if (tube > 0.01) {
    float bands = texture2D(uNoise, vec2(vRest.x * 0.05 - time * 0.12, vWorld.y * 0.10 + time * 0.05)).b;
    float caustic = smoothstep(0.42, 0.78, bands);
    vec3 inside = mix(DEEP + TEAL * 0.12, GLASS * 0.95, smoothstep(0.20, 1.05, h)) * (0.55 + 1.15 * caustic);
    // Daylight comes in from the open end, so the tube glows brighter the nearer the way out.
    float way = smoothstep(1.0, 15.0, vWorld.x - cameraPosition.x) * uTubeCam;
    inside += (GLASS * 0.75 + SUN_COLOR * 0.16) * way * (0.45 + 0.75 * caustic);
    body = mix(body, inside, tube * 0.85);
    refl *= mix(1.0, 0.32, tube);
  }

  vec3 col = mix(body, refl, fres);

  // Sun: a tight glitter lobe and a broad warm sheen.
  vec3 Hv = normalize(V + uSun);
  float nh = max(dot(N, Hv), 0.0);
  float spark = pow(nh, 520.0) * 9.0 * (0.45 + 1.3 * t1.b);
  float sheen = pow(nh, 48.0) * mix(0.34, 0.75, 1.0 - near);
  float lit = 1.0 - tube * 0.85;
  col += SUN_COLOR * (spark + sheen) * lit;

  // Contact shadow under the board.
  vec3 ds = vWorld - uSurfer.xyz;
  col *= 1.0 - uSurfer.w * exp(-dot(ds, ds) * 1.9);

  // Foam: a budget from the vertex shader against a lace texture. Low budgets give threads, high ones solid white.
  vec2 fuv = vec2(uv.x * 0.21, uv.y * 0.17);
  float lace = texture2D(uNoise, fuv).a * 0.62 + texture2D(uNoise, fuv * 2.7 + 0.37).a * 0.38;
  // Two broken lines of small surf in front of the sand.
  float gap = texture2D(uNoise, vec2(vWorld.x * 0.006, 0.3 + time * 0.002)).b - 0.5, line = offshore + gap * 16.0 + sin(time * 0.35) * 2.0;
  float surf = (1.0 - smoothstep(1.0, 3.4, abs(line - 12.0))) * step(-0.02, gap) + (1.0 - smoothstep(0.8, 3.0, abs(line - 27.0))) * step(gap, 0.03);
  float amount = vWave.x + 0.85 * surf * (1.0 - tube) + (t2.b - 0.5) * 0.35 * step(0.02, vWave.x);
  // Streaks drawn up the face by the flow.
  float st = texture2D(uNoise, vec2(uv.x * 0.15, uv.y * 0.035)).a;
  float foam = smoothstep(1.0 - amount, 1.32 - amount, lace) * step(0.015, vWave.x + surf);
  foam = max(foam, smoothstep(0.50, 1.0, st * (0.55 + 0.8 * t2.b)) * vWave.w * 0.8);
  // Open-ocean flecks, only near the camera.
  foam = max(foam, smoothstep(0.80, 0.98, lace * (0.62 + 0.5 * t2.b)) * 0.35 * near);
  if (foam > 0.003) {
    float shade = 0.50 + 0.50 * smoothstep(0.1, 0.8, lace);
    vec3 fn = normalize(N0 + vec3(slope.x, 0.0, slope.y) * -1.6);
    float wrap = clamp(dot(fn, uSun) * 0.62 + 0.38, 0.0, 1.0);
    vec3 foamCol = (uAmbient + SUN_COLOR * wrap * 0.95) * shade;
    foamCol += SUN_COLOR * sunBack * 0.22;
    foamCol *= 1.0 - tube * 0.45;
    col = mix(col, foamCol, clamp(foam, 0.0, 1.0) * 0.94);
  }

  col = applyFog(col, -V, dist);
  gl_FragColor = vec4(col, 1.0);
OUTPUT
}
