/* Prearnothon — components/wheel.js (classic script; shares global scope, load order set in js/loader.js) */
'use strict';

/* ---------- the orange sun-wheel (Chakra matching brand mark) ---------- */
function wheelSVG(uid, o = {}) {
  const c1 = o.c1 || '#FFBE99', c2 = o.c2 || '#FF8552';
  let spokes = '';
  for (let i = 0; i < 16; i++) {
    const a = i * 22.5;
    spokes += `<line x1="100" y1="89" x2="100" y2="54" transform="rotate(${a} 100 112)"/>`;
  }
  // 7 alternating crown spikes along the top arc
  const spikes = [
    [-54, 14, 5],
    [-36, 24, 6.5],
    [-18, 15, 5],
    [0, 32, 7.5],
    [18, 15, 5],
    [36, 24, 6.5],
    [54, 14, 5]
  ];
  let rays = '';
  for (const [deg, h, w] of spikes) {
    rays += `<polygon points="${100 - w},39 ${100 + w},39 100,${39 - h}" transform="rotate(${deg} 100 112)"/>`;
  }
  const p = a => [100 + 64 * Math.cos(a * Math.PI / 180), 112 + 64 * Math.sin(a * Math.PI / 180)];
  const [x1, y1] = p(-70), [x2, y2] = p(-15);
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Prearn chakra">
    <defs><linearGradient id="g${uid}" gradientUnits="userSpaceOnUse" x1="30" y1="20" x2="170" y2="185"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
    <g class="wheel-body">
      <g fill="url(#g${uid})">${rays}</g>
      <circle cx="100" cy="112" r="64" fill="none" stroke="url(#g${uid})" stroke-width="9.5"/>
      <circle cx="100" cy="112" r="56" fill="none" stroke="url(#g${uid})" stroke-width="2.4"/>
      <g stroke="url(#g${uid})" stroke-width="3.2" stroke-linecap="round">${spokes}</g>
      <circle cx="100" cy="112" r="20" fill="#000" stroke="url(#g${uid})" stroke-width="2.8"/>
      <circle cx="100" cy="112" r="15" fill="none" stroke="url(#g${uid})" stroke-width="2"/>
      <circle cx="100" cy="112" r="9.5" fill="url(#g${uid})"/>
      <g class="shine-arc"><path d="M${x1.toFixed(2)} ${y1.toFixed(2)} A64 64 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)}" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="3.5" stroke-linecap="round"/></g>
    </g></svg>`;
}
