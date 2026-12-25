uniform sampler2D uNoise;
uniform float uFlow;
varying vec2 vAcross;
varying vec3 vWorld;
void main() {
  float e = 1.0 - abs(vAcross.x);
  float n = texture2D(uNoise, vec2(vWorld.x * 0.42, (vWorld.z - uFlow) * 0.42)).a;
  // Brighter along the two edges of the wake than down the middle.
  // The noise eats into the border, so the ribbon never shows a straight cut.
  float edge = smoothstep(0.0, 0.40, e - (1.0 - n) * 0.32) * (0.55 + 0.45 * (1.0 - smoothstep(0.35, 0.85, e)));
  float a = vAcross.y * edge * smoothstep(0.70 - 0.70 * vAcross.y, 1.0 - 0.45 * vAcross.y, n + 0.22);
  gl_FragColor = vec4(uAmbient + SUN_COLOR * 0.6, a);
OUTPUT
}
