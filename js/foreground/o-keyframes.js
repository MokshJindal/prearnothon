/* Prearnothon — foreground/o-keyframes.js (classic script; shares global scope, load order set in js/loader.js) */
'use strict';

/* ---------- O keyframes ---------- */
const ORBIT = { cx:.5, cy:.55, rx:.38, ry:.30, t0:0.70, t1:0.78 };
const O_KEYS = [
  { t:0.00, slot:'hero', s:'fit', o:1 },
  { t:0.06, slot:'hero', s:'fit', o:1 },
  { t:0.12, x:.80, y:.50, s:3.0, o:.9, ease:'back', arc:.16 },
  { t:0.19, x:.88, y:.55, s:4.0, o:.35 },
  { t:0.22, slot:'hub', s:1.1, o:1 },
  { t:0.40, slot:'hub', s:1.1, o:1 },
  { t:0.42, tl:0, s:.35, o:1 },
  { t:0.53, tl:1, s:.35, o:1 },
  { t:0.57, x:.50, y:.50, s:5.0, o:.25 },
  { t:0.68, x:.50, y:.50, s:5.0, o:.25 },
  { t:0.70, orbit:true, s:.5, o:.9 },
  { t:0.78, orbit:true, s:.5, o:.9 },
  { t:0.82, x:.08, y:.88, s:.3, o:.9 },
  { t:0.88, x:.08, y:.88, s:.3, o:.9 },
  { t:0.93, slot:'mega', s:'fit', o:1 },
  { t:0.95, slot:'mega', s:'fit', o:1 },
  { t:0.975, slot:'outro', s:'fit', o:1 },
  { t:1.00, slot:'outro', s:'fit', o:1 },
];
