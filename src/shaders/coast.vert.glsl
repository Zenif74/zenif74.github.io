// The shore. Every prop knows its own place along the beach and wraps round in front of the camera.
attribute vec3 aTint;
attribute vec4 aBase; // x along the shore, mode (0 prop, 1 strip, 2 far skyline), sway, phase
attribute vec3 aWall; // metres along and up the wall, window strength
uniform float uShore; // z of the shoreline in the wave's frame
uniform float uTime;
varying vec3 vWorld;
varying vec3 vTint;
varying vec3 vWall;

void main() {
  vec3 p = position;
  float cx = cameraPosition.x;
  if (aBase.y < 0.5) {
    // 300 m behind the camera is out of sight, so that is where a prop jumps to the far end.
    float rel = mod(aBase.x - cx + 300.0, PERIOD) - 300.0;
    // It grows out of the haze there instead of popping up.
    p.y *= 1.0 - smoothstep(PERIOD - 800.0, PERIOD - 330.0, rel);
    float gust = sin(uTime * 1.5 + aBase.w + aBase.x * 0.02) + 0.5 * sin(uTime * 2.7 + aBase.w * 2.0);
    p.x += aBase.z * gust * 0.26;
    p.y -= max(aBase.z - 1.0, 0.0) * gust * 0.35;
    p.x += cx + rel;
    p.z += uShore;
  } else if (aBase.y < 1.5) {
    p.x += cx;
    // The surf line breathes up and down the sand.
    p.z += uShore + aBase.z * (sin(uTime * 0.7 + p.x * 0.021) * 2.6 + sin(p.x * 0.083 - uTime * 0.4) * 1.3);
  } else {
    p.xz += cameraPosition.xz;
  }
  vWorld = p;
  vTint = aTint;
  vWall = aWall;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
