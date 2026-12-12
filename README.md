# Prearnothon — official event website

Static site, no build step. Open `index.html` (double-click works) or serve the folder with any static server.
Needs internet for Google Fonts and Three.js (unpkg CDN).

## Structure
```
index.html                 markup only (nav, 9 scenes, #o-mover, sr-only, noscript)
assets/favicon.svg         orange wheel favicon
css/
  base/        variables, reset + fixed layers, shine + buttons, typography
  components/  card, wordmark, navbar
  scenes/      _scene-base, hero, about, tracks-carousel, timeline, prizes, sponsors, faq, mega, outro
  responsive.css           all media queries (keep last)
js/
  loader.js                loads Three.js (importmap), then the files below in order
  core/        utils (helpers), state (shared globals)
  background/  scene (renderer/lights), shader (liquid wave), sparks (particles)
  foreground/  scene-registry, o-keyframes, dom-refs, build-scenes, layout-slots, scenes, foreground-hook
  components/  wheel, orange-o, navbar, carousel, timeline, counters, marquee-and-tiers, interactions
  data/        tracks (the 7 carousel cards)
  main.js                  resize, animation loop, boot
```
Scripts are plain (non-module) files sharing one global scope, so the order in `js/loader.js` matters
and the site keeps working from `file://`. CSS file order in `index.html` matters too (cascade).

## Editing tips
- Copy/numbers: scene markup in `index.html`; carousel cards in `js/data/tracks.js`.
- Scene scroll ranges: `js/foreground/scene-registry.js`. Orange O path: `js/foreground/o-keyframes.js`.
- Theme colours: `css/base/variables.css`.
