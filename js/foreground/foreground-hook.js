/* Prearnothon — foreground/foreground-hook.js (classic script; shares global scope, load order set in js/loader.js) */
'use strict';

/* ---------- foreground hook ---------- */
function createForegroundElement() {
  foregroundPivot = THREE ? new THREE.Group() : null;
  if (foregroundPivot) scene.add(foregroundPivot);
  buildScenes();
  initTimeline(); initCounters(); initCarousel(); initFAQ(); initMagnetic(); initTilt();
  initCopyButtons(); initMobileMenu(); initJumps(); initPointerFx();
  recomputeSlots();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(recomputeSlots);
  window.addEventListener('load', recomputeSlots);
}

function updateForegroundElement(scroll, velocity, mx, my, elapsedTime) {
  updateScenes(scroll);
  updateO(scroll, velocity, elapsedTime);
  updateNav(scroll);
  updateCarousel(scroll);
  updateTimeline(scroll);
  updateMarquee(scroll);
  updateTiers();
  tickCounters(performance.now());
  if (hintEl) hintEl.style.opacity = (1 - clamp(scroll / 0.02)).toFixed(2);

  if (finePointer && !reduced) {
    cgx += (cgtx - cgx) * 0.12; cgy += (cgty - cgy) * 0.12;
    cglowEl.style.transform = `translate3d(${cgx.toFixed(1)}px,${cgy.toFixed(1)}px,0)`;
  }
}
