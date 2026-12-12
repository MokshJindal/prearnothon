/* Prearnothon — components/navbar.js (classic script; shares global scope, load order set in js/loader.js) */
'use strict';

/* ---------- nav ---------- */
function positionLamp() {
  if (!lampEl) return;
  const a = linkEls.find(x => x.classList.contains('active'));
  if (!a || !a.offsetWidth) { lampEl.style.opacity = 0; lampFirst = true; return; }
  if (lampFirst) { lampEl.style.transition = 'opacity .3s'; }
  lampEl.style.setProperty('--lx', a.offsetLeft + 'px');
  lampEl.style.setProperty('--lw', a.offsetWidth + 'px');
  lampEl.style.opacity = 1;
  if (lampFirst) { requestAnimationFrame(() => requestAnimationFrame(() => { lampEl.style.transition = ''; })); lampFirst = false; }
}
function updateNav(scroll) {
  navEl.classList.toggle('compact', scroll > 0.008);
  let cur = 'hero';
  for (const s of SCENES) if (scroll >= s.start && scroll < s.end) cur = s.id;
  if (scroll >= 1) cur = 'outro';
  const key = NAV_FOR[cur] || null;
  if (key !== navActive) {
    navActive = key;
    linkEls.forEach(a => { const on = a.dataset.nav === key; a.classList.toggle('active', on); if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    positionLamp();
  }
}
