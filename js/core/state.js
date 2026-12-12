/* Prearnothon — core/state.js (classic script; shares global scope, load order set in js/loader.js) */
'use strict';

const canvas = $('#webgl');
const scrollFill = $('#scroll-fill');

let scene, camera, renderer;
let foregroundPivot;
const tStart = performance.now();
let lastNow = tStart;

let currentScroll = 0;
let mouseX = 0, mouseY = 0;
let targetMouseX = 0, targetMouseY = 0;

let bgMaterial;
const shaderUniforms = THREE ? {
  uTime:       { value: 0 },
  uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
  uMouse:      { value: new THREE.Vector2(0, 0) },
  uScroll:     { value: 0 }
} : null;

let sparkParticles;
const isLowPerf = window.innerWidth < 820 || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
const sparkCount = isLowPerf ? 120 : 260;
const sparkData = [];
const sizes = { width: window.innerWidth, height: window.innerHeight };
