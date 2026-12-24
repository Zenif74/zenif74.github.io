attribute vec4 aData; // size, alpha
uniform float uPx;
varying float vAlpha;
varying float vWarm;
varying vec2 vRot;
void main() {
  vec4 mv = viewMatrix * vec4(position, 1.0);
  float dist = max(-mv.z, 0.05);
  vAlpha = aData.y * smoothstep(0.25, 1.4, dist);
  vWarm = 0.7;
  vRot = vec2(cos(aData.z), sin(aData.z));
  gl_PointSize = clamp(aData.x * uPx / dist, 1.0, 220.0);
  gl_Position = projectionMatrix * mv;
  if (vAlpha < 0.004) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; }
}
