// RAW KIGALI - Denim Fragment Shader
// Procedural denim weave with fabric variation and wear

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vPosition;
varying float vFresnel;

uniform float uTime;
uniform float uWearAmount;

// Simple noise function
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  return dot(m, vec3(40.0) * fract(p * C.www) * 2.0 - 1.0);
}

vec3 permute(vec3 x) {
  return mod((34.0 * x + 1.0) * x, 289.0);
}

void main() {
  // Weave pattern: diagonal stripes
  float weave = mod(vUv.x * 40.0 + vUv.y * 20.0, 1.0);
  float weaveFactor = step(0.5, weave);
  
  // Base denim color: mix indigo and lighter blue
  vec3 indigoBase = vec3(0.169, 0.176, 0.369); // #2B2D5E
  vec3 indigoLight = vec3(0.231, 0.314, 0.439); // #3B5070
  vec3 baseColor = mix(indigoBase, indigoLight, weaveFactor);
  
  // Add fabric texture variation with noise
  float noise = snoise(vUv * 8.0) * 0.5 + 0.5;
  baseColor = mix(baseColor, baseColor * 0.9, noise * 0.15);
  
  // Wear highlights at edges (fresnel-based)
  vec3 wearColor = vec3(0.95, 0.92, 0.88); // Cream highlight
  float wear = vFresnel * uWearAmount;
  baseColor = mix(baseColor, wearColor, wear * 0.3);
  
  // Subtle AO from normal variation
  float ao = dot(vNormal, vec3(0.5)) * 0.5 + 0.5;
  baseColor *= ao * 0.9 + 0.1;
  
  gl_FragColor = vec4(baseColor, 1.0);
}
