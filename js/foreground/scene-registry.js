/* Prearnothon — foreground/scene-registry.js (classic script; shares global scope, load order set in js/loader.js) */
'use strict';

/* ============================================================
   FOREGROUND — scenes, orange O, nav, carousel, timeline …
   ============================================================ */
const SCENES = [
  { id:'hero',     start:0.00, end:0.09 },
  { id:'about',    start:0.09, end:0.19 },
  { id:'tracks',   start:0.19, end:0.40 },
  { id:'timeline', start:0.40, end:0.55 },
  { id:'prizes',   start:0.55, end:0.68 },
  { id:'sponsors', start:0.68, end:0.78 },
  { id:'faqs',     start:0.78, end:0.88 },
  { id:'mega',     start:0.88, end:0.95, fadeOut:0.9 },
  { id:'outro',    start:0.95, end:1.00 },
];
const NAV_TO_SCENE = { tracks:'tracks', prizes:'prizes', sponsors:'sponsors', faqs:'faqs', contact:'outro' };
const NAV_FOR = { hero:null, about:null, tracks:'tracks', timeline:'tracks', prizes:'prizes', sponsors:'sponsors', faqs:'faqs', mega:'contact', outro:'contact' };

function jumpToScene(id) {
  const s = SCENES.find(s => s.id === id); if (!s) return;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  // land where the scene has fully faded in (fade-in covers the first 20% of its range),
  // so the content is already visible on arrival instead of needing extra scrolling
  const landing = s.start + (s.end - s.start) * 0.22;
  window.scrollTo({ top: landing * maxScroll, behavior: 'smooth' });
}
