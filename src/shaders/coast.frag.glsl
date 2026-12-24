varying vec3 vWorld;
varying vec3 vTint;
varying vec3 vWall;
void main() {
  vec3 c = vTint;
  if (vWall.z > 1.5) {
    // A beach tower: white balcony slabs with blue glass set back between them. Too far off to count, it goes even.
    float floors = vWall.y / 4.2, w = fwidth(floors), f = abs(fract(floors) - 0.5);
    float glass = smoothstep(0.30 + w, 0.30 - w, f), shown = 1.0 - smoothstep(0.3, 0.8, w);
    c = mix(c, c * vec3(0.36, 0.55, 0.66), mix(0.5, glass, shown) * 0.8);
  } else if (vWall.z > 0.0) {
    // Rows of windows drawn from the wall's own metres. They fade out before they are too small to draw cleanly.
    vec2 cell = vec2(vWall.x / 3.4, vWall.y / 3.6), w = fwidth(cell);
    vec2 f = abs(fract(cell) - 0.5);
    float pane = smoothstep(0.34 + w.x, 0.34 - w.x, f.x) * smoothstep(0.24 + w.y, 0.24 - w.y, f.y);
    float shown = 1.0 - smoothstep(0.25, 0.7, max(w.x, w.y));
    c = mix(c, c * vec3(0.34, 0.46, 0.55), mix(0.32, pane, shown) * min(vWall.z, 1.0) * 0.8);
  }
  vec3 v = vWorld - cameraPosition;
  float dist = length(v);
  gl_FragColor = vec4(applyFog(c, v / dist, dist), 1.0);
OUTPUT
}
