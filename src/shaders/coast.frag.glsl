uniform float uTime;
uniform vec2 uNight;
varying vec3 vWorld;
varying vec3 vTint;
varying vec3 vWall;

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.99, 78.23))) * 43758.55); }

void main() {
  vec3 c = vTint, v = vWorld - cameraPosition;
  float dist = length(v), glow = 0.0;
  if (vWall.z > 0.5) {
    // Rows of windows drawn from the wall's own metres, or the blue glass between balcony slabs. They fade out before they are too small to draw cleanly.
    bool tower = vWall.z > 1.5;
    vec2 cell = tower ? vec2(vWall.x / 5.2, vWall.y / 4.2) : vec2(vWall.x / 3.4, vWall.y / 3.6), w = fwidth(cell), f = abs(fract(cell) - 0.5);
    float pane = smoothstep((tower ? 0.30 : 0.24) + w.y, (tower ? 0.30 : 0.24) - w.y, f.y);
    if (!tower) pane *= smoothstep(0.34 + w.x, 0.34 - w.x, f.x);
    float shown = 1.0 - smoothstep(0.25, 0.8, max(w.x, w.y));
    c = mix(c, c * vec3(0.34, 0.50, 0.60), mix(0.34, pane, shown) * 0.8);
    // After dark somebody is home behind every other one.
    float r = hash(floor(cell) + floor(vTint.xy * 40.0));
    vec3 lamp = r > 0.82 ? vec3(0.3, 1.0, 1.1) : r > 0.70 ? vec3(1.2, 0.35, 0.95) : vec3(1.25, 0.86, 0.40);
    float on = mix(0.30, pane * step(0.46, r), shown) * min(1.0, uNight.x * 1.6);
    c = mix(c, lamp, on); glow = on * 0.5;
  } else if (vWall.z < -2.5) {
    // Falling water and running lava: streaks that move along the face.
    float s = sin(vWall.x * 5.0 + sin(vWall.y * 0.35 + uTime * 2.2) * 0.8) * 0.5 + 0.5, r = fract(vWall.y * 0.09 + uTime * 0.55 + s * 0.4);
    c *= 0.72 + 0.55 * s * r; glow = 0.45;
  } else if (vWall.z < -1.5) {
    // A bulb in a row of bulbs: the light runs along.
    c *= 0.35 + 1.25 * step(0.5, fract(vWall.x - uTime * 0.9)); glow = 0.8;
  } else if (vWall.z < -0.5) glow = 0.8;
  vec3 far = applyFog(c, v / dist, dist);
  gl_FragColor = vec4(mix(far, c, glow), 1.0);
OUTPUT
}
