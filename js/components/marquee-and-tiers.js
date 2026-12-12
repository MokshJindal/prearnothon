/* Prearnothon — components/marquee-and-tiers.js (classic script; shares global scope, load order set in js/loader.js) */
'use strict';

/* ---------- misc updaters ---------- */
function updateMarquee(scroll) {
  const s = sceneOf('mega'); if (!s.vis) return;
  marqEl.style.transform = `translate3d(${-((scroll * 6200) % marqGW).toFixed(1)}px,0,0)`;
}
function updateTiers() {
  const s = sceneOf('sponsors'); if (!s.vis) return;
  tierEls.forEach((t, i) => {
    const e = smooth(clamp((s.p - i * 0.015) / 0.1));
    t.style.transform = `translate3d(0,${((1 - e) * 50).toFixed(1)}px,0)`;
    t.style.opacity = (0.15 + 0.85 * e).toFixed(2);
  });
}
