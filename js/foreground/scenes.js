/* Prearnothon — foreground/scenes.js (classic script; shares global scope, load order set in js/loader.js) */
'use strict';

/* ---------- scenes ---------- */
function updateScenes(scroll) {
  for (const s of SCENES) {
    const p = clamp((scroll - s.start) / (s.end - s.start));
    s.p = p;
    const inW = reduced ? 0.08 : 0.2;
    const ain = s.id === 'hero' ? 1 : smooth(clamp(p / inW));
    const outStart = s.fadeOut || 0.8;
    const aout = s.id === 'outro' ? 1 : smooth(clamp((1 - p) / (1 - outStart)));
    const a = Math.min(ain, aout);
    s.a = a;
    const el = s.el;
    if (a < 0.01) {
      if (s.vis) { el.style.visibility = 'hidden'; el.style.opacity = 0; s.vis = false; el.classList.remove('live'); s.live = false; }
      continue;
    }
    if (!s.vis) { el.style.visibility = 'visible'; s.vis = true; }
    const dy = p < 0.5 ? (1 - ain) * 40 : -(1 - aout) * 40;
    const sig = a.toFixed(3) + dy.toFixed(1);
    if (sig !== s.lastT) {
      s.lastT = sig;
      el.style.opacity = a;
      el.style.transform = `translate3d(0,${dy}px,0)`;
      el.style.filter = (a < 0.995 && !reduced) ? `blur(${((1 - a) * 8).toFixed(1)}px)` : 'none';
    }
    const live = a > 0.55;
    if (live !== s.live) {
      s.live = live; el.classList.toggle('live', live);
      if (live) startCounters(s.id);
    }
  }
}
const sceneOf = id => SCENES.find(s => s.id === id);
