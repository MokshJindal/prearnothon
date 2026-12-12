/* Prearnothon — loader (classic script)
   1. Loads Three.js through the importmap in index.html (dynamic import works in classic scripts).
   2. Then loads every app script in order. Plain scripts (not ES-module imports) are used on purpose so the
      site still works when index.html is opened by double-click (file://), where module imports are blocked. */
(async function () {
  try { window.THREE = await import('three'); }
  catch (err) { window.THREE = null; console.warn('Three.js unavailable — using CSS fallback background.', err); }

  const FILES = [
    'js/core/utils.js',
    'js/core/state.js',
    'js/background/scene.js',
    'js/background/shader.js',
    'js/background/sparks.js',
    'js/foreground/scene-registry.js',
    'js/foreground/o-keyframes.js',
    'js/foreground/dom-refs.js',
    'js/data/tracks.js',
    'js/components/wheel.js',
    'js/foreground/build-scenes.js',
    'js/foreground/layout-slots.js',
    'js/foreground/scenes.js',
    'js/components/orange-o.js',
    'js/components/navbar.js',
    'js/components/carousel.js',
    'js/components/timeline.js',
    'js/components/counters.js',
    'js/components/marquee-and-tiers.js',
    'js/components/interactions.js',
    'js/foreground/foreground-hook.js',
    'js/main.js'
  ];

  for (const src of FILES) {
    const s = document.createElement('script');
    s.src = src;
    s.async = false; // keep execution order
    document.body.appendChild(s);
  }
})();
