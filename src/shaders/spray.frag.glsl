uniform sampler2D uNoise;
varying float vAlpha;
varying float vWarm;
varying vec2 vRot;

void main() {
  vec2 q = gl_PointCoord - 0.5;
  float d2 = dot(q, q) * 4.0;
  if (d2 > 1.0) discard;
  vec2 uv = mat2(vRot.x, vRot.y, -vRot.y, vRot.x) * q;
  // Eat into the disc with lace and soft noise so a puff looks like torn water, not a ball.
  float n = texture2D(uNoise, uv * 0.16 + vRot * 0.31).a * 0.75 + texture2D(uNoise, uv * 0.42 + vRot.yx * 0.23).b * 0.55;
  float body = 1.0 - sqrt(d2);
  #ifdef DROPLETS
    float a = body * body * (0.45 + 0.9 * n);
  #else
    float a = smoothstep(0.52, 1.05, body * 1.05 + n * 0.62);
  #endif
  vec3 c = mix(uAmbient * 1.45, uAmbient + SUN_COLOR * 0.9, clamp(vWarm * (0.55 - q.y * 0.9), 0.0, 1.0));
  gl_FragColor = vec4(c, a * vAlpha);
OUTPUT
}
