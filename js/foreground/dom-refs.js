/* Prearnothon — foreground/dom-refs.js (classic script; shares global scope, load order set in js/loader.js) */
'use strict';

/* ---------- DOM refs ---------- */
let navEl, linkEls, lampEl, burgerEl, sheetEl;
let moverEl, wheelEl, shineEl, BASE = 200;
let slotEls = {};
let tlLine, tlFill, tlNodes = [];
let marqEl, marqGW = 1;
let ringEl, stageEl, cardEls = [], countEl, carouselActive = -1, dragOff = 0, dragging = false;
let tierEls = [], hintEl, cglowEl;
let counters = [];
let navActive = undefined, lampFirst = true;
let cgx = innerWidth / 2, cgy = innerHeight / 2, cgtx = cgx, cgty = cgy;
let vw = innerWidth, vh = innerHeight;
