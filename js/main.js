/* Prearnothon — main.js (classic script; shares global scope, load order set in js/loader.js) */
'use strict';

/* ---------- A.9 loop, pointer & resize ---------- */
window.addEventListener('mousemove', (e) => {
  targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
  targetMouseY = (e.clientY / window.innerHeight) * 2 - 1;
});

window.addEventListener('resize', () => {
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;
  if (renderer) {
    camera.aspect = sizes.width / sizes.height;
    camera.updateProjectionMatrix();
    renderer.setSize(sizes.width, sizes.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    shaderUniforms.uResolution.value.set(sizes.width, sizes.height);
  }
  recomputeSlots();
});

function animate() {
  requestAnimationFrame(animate);
  if (document.hidden) { lastNow = performance.now(); return; }
  const now = performance.now();
  const deltaTime = Math.min(0.05, (now - lastNow) / 1000);
  lastNow = now;
  const elapsedTime = (now - tStart) / 1000;

  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const scrollTop = window.scrollY ?? window.pageYOffset ?? document.documentElement.scrollTop;
  const targetScroll = maxScroll > 0 ? scrollTop / maxScroll : 0;

  currentScroll += (targetScroll - currentScroll) * 0.025;
  const scrollVelocity = Math.abs(targetScroll - currentScroll);

  mouseX += (targetMouseX - mouseX) * 0.05;
  mouseY += (targetMouseY - mouseY) * 0.05;

  if (shaderUniforms) {
    shaderUniforms.uTime.value = elapsedTime * (reduced ? 0.5 : 1);
    shaderUniforms.uMouse.value.set(mouseX, -mouseY);
    shaderUniforms.uScroll.value = currentScroll;
  }

  if (sparkParticles) {
    const pos = sparkParticles.geometry.attributes.position.array;
    const speedMult = 1.0 + scrollVelocity * 9.0;
    const turbulence = scrollVelocity * 0.8;
    for (let i = 0; i < sparkCount; i++) {
      const idx = i * 3;
      const d = sparkData[i];
      pos[idx]     += d.speedX * deltaTime * speedMult;
      pos[idx + 1] += d.speedY * deltaTime * speedMult;
      pos[idx + 2] += d.speedZ * deltaTime * speedMult;
      const sway = d.swayRadius * (1.0 + turbulence * 4.0);
      pos[idx]     += Math.sin(elapsedTime * d.swaySpeed + d.phase) * sway * deltaTime;
      pos[idx + 2] += Math.cos(elapsedTime * d.swaySpeed + d.phase) * sway * deltaTime;
      if (pos[idx + 1] > 3.0 || Math.abs(pos[idx]) > 3.5 || Math.abs(pos[idx + 2]) > 3.5) {
        pos[idx + 1] = -2.5;
        pos[idx]     = (Math.random() - 0.5) * 3.0;
        pos[idx + 2] = (Math.random() - 0.5) * 3.0;
      }
    }
    sparkParticles.geometry.attributes.position.needsUpdate = true;
  }

  updateForegroundElement(currentScroll, scrollVelocity, mouseX, mouseY, elapsedTime);
  if (scrollFill) scrollFill.style.height = `${Math.min(1, Math.max(0, currentScroll)) * 100}%`;

  if (renderer) renderer.render(scene, camera);
}

function boot() {
  let glOK = !!THREE;
  if (glOK) {
    try { initScene(); createSparks(); }
    catch (err) { console.warn('WebGL unavailable', err); glOK = false; renderer = null; sparkParticles = null; }
  }
  if (!glOK) { canvas.style.display = 'none'; document.body.classList.add('nogl'); }
  createForegroundElement();
  animate();
}
if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', boot);
else boot();
