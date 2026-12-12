/* Prearnothon — components/counters.js (classic script; shares global scope, load order set in js/loader.js) */
'use strict';

/* ---------- counters ---------- */
function initCounters() {
  counters = $$('[data-count]').map(el => ({ el, to: +el.dataset.count, scene: el.closest('[data-scene]').dataset.scene, t0: 0, run: false }));
}
function startCounters(id) {
  const now = performance.now();
  counters.forEach(c => { if (c.scene === id) { c.t0 = now; c.run = true; } });
}
function tickCounters(now) {
  for (const c of counters) {
    if (!c.run) continue;
    const e = clamp((now - c.t0) / 1700);
    c.el.textContent = Math.round(c.to * easeOutCubic(e)).toLocaleString('en-IN');
    if (e >= 1) c.run = false;
  }
}
