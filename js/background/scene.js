/* Prearnothon — background/scene.js (classic script; shares global scope, load order set in js/loader.js) */
'use strict';

/* ---------- A.5 scene, camera, renderer (locked 60fps, no heavy shadow maps) ---------- */
function initScene() {
  scene = new THREE.Scene();
  scene.background = new THREE.Color('#000000');
  scene.fog = new THREE.FogExp2('#000000', 0.015);

  camera = new THREE.PerspectiveCamera(48, sizes.width / sizes.height, 0.1, 80);
  camera.position.set(0, 0.15, 4.2);
  scene.add(camera);

  createBackgroundShader();

  renderer = new THREE.WebGLRenderer({ canvas, antialias: !isLowPerf, alpha: false, powerPreference: 'high-performance' });
  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(isLowPerf ? 1 : Math.min(window.devicePixelRatio, 1.5));
  renderer.shadowMap.enabled = false;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.9;

  scene.add(new THREE.AmbientLight('#2b1804', 0.5));

  // Warm overhead torchlight
  const keyLight = new THREE.DirectionalLight('#ffd27d', 3.2);
  keyLight.position.set(3.5, 5.0, 4.0);
  scene.add(keyLight);

  // Backlit molten rim light
  const rimLight = new THREE.DirectionalLight('#ff9e1b', 4.5);
  rimLight.position.set(-4.5, 2.5, -3.5);
  scene.add(rimLight);

  // Brazier under-glow
  const forgeLight = new THREE.PointLight('#ff8800', 6.0, 14);
  forgeLight.position.set(0, -1.8, 1.5);
  scene.add(forgeLight);
}
