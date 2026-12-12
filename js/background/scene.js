/* Prearnothon — background/scene.js (classic script; shares global scope, load order set in js/loader.js) */
'use strict';

/* ---------- A.5 scene, camera, renderer ---------- */
function initScene() {
  scene = new THREE.Scene();
  scene.background = new THREE.Color('#000000');
  scene.fog = new THREE.FogExp2('#000000', 0.01);

  camera = new THREE.PerspectiveCamera(50, sizes.width / sizes.height, 0.1, 100);
  camera.position.set(0, 0.2, 4.0);
  scene.add(camera);

  createBackgroundShader();

  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 2.2;

  scene.add(new THREE.AmbientLight('#ffffff', 0.1));

  const keyLight = new THREE.SpotLight('#ffffff', 18.0);
  keyLight.position.set(4, 6, 3);
  keyLight.angle = Math.PI / 4;
  keyLight.penumbra = 0.9;
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.near = 1.0;
  keyLight.shadow.camera.far = 15;
  keyLight.shadow.bias = -0.001;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight('#fff3c4', 10.0);
  rimLight.position.set(-5, 3, -4);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight('#fff3e6', 0.8);
  fillLight.position.set(-2, -4, 2);
  scene.add(fillLight);
}
