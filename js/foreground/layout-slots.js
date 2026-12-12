/* Prearnothon — foreground/layout-slots.js (classic script; shares global scope, load order set in js/loader.js) */
'use strict';

/* ---------- slots / sizing ---------- */
function fitMega() {
  const wm = $('#mega-wm'); if (!wm) return;
  wm.style.fontSize = '100px';
  const w = wm.getBoundingClientRect().width || 1;
  wm.style.fontSize = (100 * (innerWidth * 0.965) / w) + 'px';
}
function recomputeSlots() {
  vw = innerWidth; vh = innerHeight;
  BASE = Math.min(0.22 * vw, 0.22 * vh);
  moverEl.style.width = BASE + 'px'; moverEl.style.height = BASE + 'px';
  fitMega();
  const g = $('.marq-g', marqEl); if (g) marqGW = g.getBoundingClientRect().width || 1;
  positionLamp();
}
