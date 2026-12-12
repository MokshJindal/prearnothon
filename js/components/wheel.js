/* Prearnothon — components/wheel.js (classic script; shares global scope, load order set in js/loader.js) */
'use strict';

/* ---------- the orange sun-wheel ---------- */
function wheelSVG(uid, o = {}) {
  const c1 = o.c1 || '#FF9A3C', c2 = o.c2 || '#FF6A13';
  let spokes = '', rays = '';
  for (let i = 0; i < 24; i++) {
    const a = i * 15;
    spokes += `<line x1="100" y1="90" x2="100" y2="28" transform="rotate(${a} 100 100)"/>`;
    const h = i % 2 === 0 ? 13 : 7;
    rays += `<polygon points="96.5,21 103.5,21 100,${21 - h}" transform="rotate(${a + 7.5} 100 100)"/>`;
  }
  const p = a => [100 + 72 * Math.cos(a * Math.PI / 180), 100 + 72 * Math.sin(a * Math.PI / 180)];
  const [x1, y1] = p(-70), [x2, y2] = p(-15);
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Prearn wheel">
    <defs><linearGradient id="g${uid}" gradientUnits="userSpaceOnUse" x1="20" y1="20" x2="180" y2="180"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
    <g class="wheel-body">
      <g fill="${c2}">${rays}</g>
      <circle cx="100" cy="100" r="72" fill="none" stroke="url(#g${uid})" stroke-width="9"/>
      <g stroke="url(#g${uid})" stroke-width="2.2" stroke-linecap="round">${spokes}</g>
      <circle cx="100" cy="100" r="10" fill="none" stroke="url(#g${uid})" stroke-width="3"/>
      <circle cx="100" cy="100" r="3.5" fill="${c2}"/>
      <g class="shine-arc"><path d="M${x1.toFixed(2)} ${y1.toFixed(2)} A72 72 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)}" fill="none" stroke="rgba(255,255,255,.3)" stroke-width="4" stroke-linecap="round"/></g>
    </g></svg>`;
}
