precision mediump float;

uniform vec3 uColor;
uniform float uIntensity;
uniform float uTime;

varying vec3 vNormal;
varying vec3 vViewDir;

void main() {
  float rim = 1.0 - max(dot(normalize(vViewDir), normalize(vNormal)), 0.0);
  rim = pow(rim, 2.5);

  float pulse = 1.0 + 0.15 * sin(uTime * 3.0);
  float glow = rim * uIntensity * pulse;

  vec3 color = uColor * glow;
  float alpha = clamp(glow, 0.0, 1.0);

  gl_FragColor = vec4(color, alpha);
}
