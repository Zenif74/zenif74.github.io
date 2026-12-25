// Where things along the shore are, shared by the scenery and the crowd.
uniform float uShore; // z of the shoreline in the wave's frame
uniform float uTime;

// Metres ahead of the camera. Everything has its own place along the beach and wraps round in front:
// 300 m behind the camera is out of sight, so that is where it jumps to the far end.
float ahead(float x) { return mod(x - cameraPosition.x + 300.0, PERIOD) - 300.0; }
// Things on the water come round sooner.
float aheadAfloat(float x) { return mod(x - cameraPosition.x + 60.0, AFLOAT) - 60.0; }
// It grows out of the haze there instead of popping up.
float grown(float rel) { return 1.0 - smoothstep(PERIOD - 720.0, PERIOD - 330.0, rel); }
float grownAfloat(float rel) { return 1.0 - smoothstep(AFLOAT - 150.0, AFLOAT - 70.0, rel); }
// All that floats in one berth rises and rolls together, so a crew stays on its deck.
float bob(float x) {
  float n = floor(x / BERTH), side = x - (n + 0.5) * BERTH;
  return sin(uTime * 1.25 + n * 2.7) * 0.20 + sin(uTime * 0.8 + n * 1.3) * 0.13 + side * sin(uTime * 0.9 + n) * 0.045;
}
