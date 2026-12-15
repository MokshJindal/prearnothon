/* Prearnothon — components/wheel.js (classic script; shares global scope, load order set in js/loader.js) */
'use strict';

/* ---------- the orange sun-wheel (centered at 100,100; crown upright, spokes spin) ---------- */
function wheelSVG(uid, o = {}) {
  const c1 = o.c1 || '#F59367', c2 = o.c2 || '#E06D40';
  let spokes = '';
  for (let i = 0; i < 16; i++) {
    const a = i * 22.5;
    spokes += `<line x1="100" y1="80" x2="100" y2="46" transform="rotate(${a} 100 100)"/>`;
  }
  // 7 alternating crown spikes along the top arc, centered at (100,100)
  const spikes = [
    [-54, 13, 4.8],
    [-36, 22, 6.2],
    [-18, 14, 4.8],
    [0, 30, 7.2],
    [18, 14, 4.8],
    [36, 22, 6.2],
    [54, 13, 4.8]
  ];
  let rays = '';
  for (const [deg, h, w] of spikes) {
    rays += `<polygon points="${100 - w},32 ${100 + w},32 100,${32 - h}" transform="rotate(${deg} 100 100)"/>`;
  }
  const p = a => [100 + 60 * Math.cos(a * Math.PI / 180), 100 + 60 * Math.sin(a * Math.PI / 180)];
  const [x1, y1] = p(-70), [x2, y2] = p(-15);
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Prearn chakra">
    <defs><linearGradient id="g${uid}" gradientUnits="userSpaceOnUse" x1="35" y1="25" x2="165" y2="175"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
    <g class="wheel-crown" fill="url(#g${uid})">${rays}</g>
    <g class="wheel-body">
      <circle cx="100" cy="100" r="60" fill="none" stroke="url(#g${uid})" stroke-width="9"/>
      <circle cx="100" cy="100" r="52" fill="none" stroke="url(#g${uid})" stroke-width="2.3"/>
      <g stroke="url(#g${uid})" stroke-width="3" stroke-linecap="round">${spokes}</g>
      <circle cx="100" cy="100" r="19" fill="#000" stroke="url(#g${uid})" stroke-width="2.6"/>
      <circle cx="100" cy="100" r="14" fill="none" stroke="url(#g${uid})" stroke-width="1.8"/>
      <circle cx="100" cy="100" r="8.8" fill="url(#g${uid})"/>
      <g class="shine-arc"><path d="M${x1.toFixed(2)} ${y1.toFixed(2)} A60 60 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)}" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="3.2" stroke-linecap="round"/></g>
    </g></svg>`;
}
