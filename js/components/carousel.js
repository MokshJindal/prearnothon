/* Prearnothon — components/carousel.js (classic script; shares global scope, load order set in js/loader.js) */
'use strict';

/* ---------- carousel ---------- */
function initCarousel() {
  stageEl = $('#stage3d'); countEl = $('#count');
  cardEls = $$('.c3', ringEl).map(c => c.firstElementChild);
  const N = 7;
  if (reduced) stageEl.classList.add('flat');

  let lastX = 0;
  stageEl.addEventListener('pointerdown', e => { if (reduced) return; dragging = true; lastX = e.clientX; try { stageEl.setPointerCapture(e.pointerId); } catch (_) {} });
  stageEl.addEventListener('pointermove', e => { if (!dragging) return; dragOff += (e.clientX - lastX) * 0.35; lastX = e.clientX; });
  const end = () => { dragging = false; };
  stageEl.addEventListener('pointerup', end); stageEl.addEventListener('pointercancel', end); stageEl.addEventListener('lostpointercapture', end);

  const stepScroll = dir => {
    const maxScroll = document.documentElement.scrollHeight - innerHeight;
    window.scrollBy({ top: dir * maxScroll * (0.21 / N), behavior: 'smooth' });
  };
  $('#prev').addEventListener('click', () => stepScroll(-1));
  $('#next').addEventListener('click', () => stepScroll(1));
  window.addEventListener('keydown', e => {
    const tr = sceneOf('tracks');
    if (!tr.live) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); stepScroll(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); stepScroll(1); }
  });
}
function updateCarousel(scroll) {
  const tr = sceneOf('tracks'); if (!tr.vis || reduced) return;
  const N = 7, step = 360 / N;
  if (!dragging) dragOff += (0 - dragOff) * 0.06;
  const rot = -(tr.p * 360) + dragOff;
  ringEl.style.transform = `translateZ(calc(var(--R) * -1)) rotateX(${(mouseY * -6).toFixed(2)}deg) rotateY(${(rot + mouseX * 8).toFixed(2)}deg)`;
  const idx = ((Math.round(-rot / step) % N) + N) % N;
  cardEls.forEach((c, i) => {
    const d = (((i * step + rot) % 360) + 540) % 360 - 180;
    const ad = Math.abs(d);
    const act = i === idx;
    c.style.opacity = act ? 1 : lerp(0.55, 0.32, clamp(ad / 180)).toFixed(2);
    c.style.filter = act ? 'none' : `blur(${(clamp(ad / 100) * 2.2).toFixed(1)}px)`;
    c.style.transform = act ? 'scale(1.08)' : 'scale(1)';
    if (act !== c.classList.contains('is-active')) c.classList.toggle('is-active', act);
  });
  if (idx !== carouselActive) {
    carouselActive = idx;
    countEl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}`;
  }
}
