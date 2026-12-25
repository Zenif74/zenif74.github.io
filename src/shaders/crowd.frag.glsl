uniform sampler2D uSheet; // colour already multiplied by alpha
uniform vec3 uLight;
varying vec2 vUv;
varying vec3 vWorld;
varying float vGlow;
varying float vCut;
void main() {
  vec4 s = texture2D(uSheet, vUv);
  if (s.a < vCut) discard;
  vec3 c = pow(s.rgb / s.a, vec3(2.2));
  vec3 v = vWorld - cameraPosition; float dist = length(v);
  vec3 far = applyFog(c * uLight, v / dist, dist);
  gl_FragColor = vec4(mix(far, c * 1.7, vGlow), 1.0);
OUTPUT
}
