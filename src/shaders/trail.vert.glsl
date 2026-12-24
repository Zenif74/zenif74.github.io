attribute vec2 aTrail; // across -1..1, alpha
varying vec2 vAcross;
varying vec3 vWorld;
void main() {
  vAcross = aTrail;
  vWorld = position;
  gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
}
