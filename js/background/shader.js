/* Prearnothon — background/shader.js (classic script; shares global scope, load order set in js/loader.js) */
'use strict';

/* ---------- A.6 pitch-black night sky + rising brazier firelight horizon ---------- */
function createBackgroundShader() {
  const vertexShader = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const fragmentShader = `
    varying vec2 vUv;
    uniform float uTime;
    uniform vec2 uResolution;
    uniform vec2 uMouse;
    uniform float uScroll;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }
    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
        f.y
      );
    }

    void main() {
      vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / uResolution.y;

      // Subtle rising heat/smoke shimmer near the bottom horizon only
      float n1 = noise(vec2(uv.x * 2.8 + uMouse.x * 0.15, uv.y * 2.2 - uTime * 0.22));
      float n2 = noise(vec2(uv.x * 5.2 - uTime * 0.08, uv.y * 4.0 - uTime * 0.35));
      float fireWisps = n1 * 0.65 + n2 * 0.35;

      // Pitch-black upper sky, warm brazier glow rising from the bottom edge
      float horizon = clamp(1.0 - (uv.y + 0.58) * 1.35, 0.0, 1.0);
      float baseGlow = pow(horizon, 2.4) * (0.16 + 0.14 * fireWisps);

      // Subtle warm halo behind the Chariot Wheel
      float dWheel = length(uv - vec2(0.0, 0.02));
      float wheelHalo = exp(-dWheel * dWheel * 3.8) * 0.11;

      // Yellow-tilted molten amber-orange (zero red)
      vec3 colGold  = vec3(1.00, 0.72, 0.16);
      vec3 colAmber = vec3(0.95, 0.50, 0.05);
      vec3 flameCol = mix(colAmber, colGold, fireWisps * 0.7 + 0.2);

      vec3 color = flameCol * (baseGlow + wheelHalo);

      // Strong edge vignette keeps borders pure black
      float vignette = clamp(1.0 - dot(uv, uv) * 0.32, 0.0, 1.0);
      color *= vignette;

      gl_FragColor = vec4(color, 1.0);
    }
  `;

  bgMaterial = new THREE.ShaderMaterial({
    vertexShader, fragmentShader,
    uniforms: shaderUniforms,
    depthWrite: false, depthTest: false
  });

  const bgMesh = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), bgMaterial);
  bgMesh.position.set(0.0, 0.0, -10.0);
  bgMesh.renderOrder = -10;
  camera.add(bgMesh);
}
