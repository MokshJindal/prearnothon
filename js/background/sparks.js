/* Prearnothon — background/sparks.js (classic script; shares global scope, load order set in js/loader.js) */
'use strict';

/* ---------- A.7 velocity-reactive spark particles (gold) ---------- */
function createSparkTexture() {
  const c = document.createElement('canvas');
  c.width = 16; c.height = 16;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
  g.addColorStop(0.0,  'rgba(255, 255, 255, 1)');
  g.addColorStop(0.25, 'rgba(255, 255, 255, 0.85)');
  g.addColorStop(0.6,  'rgba(255, 255, 255, 0.3)');
  g.addColorStop(1.0,  'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 16, 16);
  return new THREE.CanvasTexture(c);
}

function createSparks() {
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(sparkCount * 3);
  const colors = new Float32Array(sparkCount * 3);

  for (let i = 0; i < sparkCount; i++) {
    positions[i * 3]     = (Math.random() - 0.5) * 6.5;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 5.0 - 0.5;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 6.5;

    if (Math.random() < 0.65) {
      colors[i * 3]     = 1.0;
      colors[i * 3 + 1] = 0.78 + Math.random() * 0.12;
      colors[i * 3 + 2] = 0.05 + Math.random() * 0.10;
    } else {
      colors[i * 3]     = 1.0;
      colors[i * 3 + 1] = 0.92 + Math.random() * 0.08;
      colors[i * 3 + 2] = 0.60 + Math.random() * 0.20;
    }

    sparkData.push({
      speedX:     (Math.random() - 0.5) * 0.4,
      speedY:     0.15 + Math.random() * 0.3,
      speedZ:     (Math.random() - 0.5) * 0.4,
      swaySpeed:  0.5 + Math.random() * 1.5,
      swayRadius: 0.05 + Math.random() * 0.15,
      phase:      Math.random() * Math.PI * 2
    });
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size: 0.025, vertexColors: true, transparent: true, opacity: 0.85,
    blending: THREE.AdditiveBlending, depthWrite: false, map: createSparkTexture()
  });

  sparkParticles = new THREE.Points(geometry, material);
  scene.add(sparkParticles);
}
