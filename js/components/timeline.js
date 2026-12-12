/* Prearnothon — components/timeline.js (classic script; shares global scope, load order set in js/loader.js) */
'use strict';

/* ---------- timeline ---------- */
function initTimeline() {
  tlLine = $('#tl-line'); tlFill = $('#tl-fill'); tlNodes = $$('.tl-node');
}
function updateTimeline(scroll) {
  const s = sceneOf('timeline'); if (!s.vis) return;
  const tp = tpStep(scroll);
  const vertical = mqMobile.matches;
  tlFill.style.transform = vertical ? `scaleY(${tp.toFixed(4)})` : `scaleX(${tp.toFixed(4)})`;
  tlNodes.forEach((n, i) => {
    const hit = scroll > 0.41 && tp >= i / 3 - 0.002;
    if (hit !== n.classList.contains('hit')) n.classList.toggle('hit', hit);
  });
}
