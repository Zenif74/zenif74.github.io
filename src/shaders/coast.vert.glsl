// The shore, what floats in front of it and what flies over it.
attribute vec3 aTint;
attribute vec4 aBase; // x along the shore, mode, sway or speed, phase. Modes: src/render/scenery/builder.ts
attribute vec3 aWall; // metres along and up the wall, then what the face is made of
varying vec3 vWorld;
varying vec3 vTint;
varying vec3 vWall;

void main() {
  vec3 p = position;
  float cx = cameraPosition.x, mode = aBase.y;
  if (mode < 0.5 || mode > 3.5) {
    float rel = ahead(aBase.x + (mode > 4.5 ? uTime * aBase.z : 0.0));
    if (mode > 3.5 && mode < 4.5) {
      // A wheel turning about its hub, set at an angle so that it is seen from down the beach.
      float a = aWall.y + uTime * aBase.z;
      p += aWall.x * vec3(cos(a) * 0.60, sin(a), cos(a) * 0.80);
    } else if (mode < 0.5) {
      float gust = sin(uTime * 1.5 + aBase.w + aBase.x * 0.02) + 0.5 * sin(uTime * 2.7 + aBase.w * 2.0);
      p.x += aBase.z * gust * 0.26;
      p.y -= max(aBase.z - 1.0, 0.0) * gust * 0.35;
    }
    p.y *= grown(rel);
    p.x += cx + rel;
    p.z += uShore;
  } else if (mode < 1.5) {
    p.x += cx;
    // The surf line breathes up and down the sand.
    p.z += uShore + aBase.z * (sin(uTime * 0.7 + p.x * 0.021) * 2.2 + sin(p.x * 0.083 - uTime * 0.4) * 1.1);
  } else if (mode < 2.5) {
    p.xz += cameraPosition.xz;
  } else {
    float rel = aheadAfloat(aBase.x);
    p.y = p.y * grownAfloat(rel) + bob(aBase.x + p.x);
    p.x += cx + rel;
  }
  vWorld = p;
  vTint = aTint;
  vWall = aWall;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
