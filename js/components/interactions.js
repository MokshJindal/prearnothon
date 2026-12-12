/* Prearnothon — components/interactions.js (classic script; shares global scope, load order set in js/loader.js) */
'use strict';

/* ---------- interactions ---------- */
function initFAQ() {
  $$('.qa').forEach(q => {
    const b = $('.q', q);
    b.addEventListener('click', () => {
      const wasOpen = q.classList.contains('open');
      $$('.qa.open').forEach(o => { o.classList.remove('open'); $('.q', o).setAttribute('aria-expanded', 'false'); });
      if (!wasOpen) { q.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });
}
function initMagnetic() {
  $$('.mag').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const dx = clamp((e.clientX - (r.left + r.width / 2)) / r.width * 16, -8, 8);
      const dy = clamp((e.clientY - (r.top + r.height / 2)) / r.height * 16, -8, 8);
      el.style.translate = `${dx}px ${dy}px`;
    });
    el.addEventListener('pointerleave', () => { el.style.translate = ''; });
  });
}
function initTilt() {
  if (reduced) return;
  $$('.tilt').forEach(el => {
    const max = +el.dataset.tilt || 8;
    el.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      el.style.transform = `perspective(900px) rotateX(${((0.5 - py) * 2 * max).toFixed(2)}deg) rotateY(${((px - 0.5) * 2 * max).toFixed(2)}deg)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
}
function initCopyButtons() {
  $$('.copy').forEach(b => b.addEventListener('click', async () => {
    const v = b.dataset.copy;
    try { await navigator.clipboard.writeText(v); }
    catch (_) { const ta = document.createElement('textarea'); ta.value = v; ta.style.position = 'fixed'; ta.style.opacity = 0; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (__) {} ta.remove(); }
    const old = b.textContent; b.textContent = 'Copied'; b.classList.add('done');
    setTimeout(() => { b.textContent = old; b.classList.remove('done'); }, 1400);
  }));
}
function closeSheet() {
  sheetEl.classList.remove('open'); burgerEl.classList.remove('open');
  burgerEl.setAttribute('aria-expanded', 'false'); burgerEl.setAttribute('aria-label', 'Open menu'); sheetEl.setAttribute('aria-hidden', 'true');
}
function initMobileMenu() {
  burgerEl.addEventListener('click', () => {
    const open = !sheetEl.classList.contains('open');
    sheetEl.classList.toggle('open', open); burgerEl.classList.toggle('open', open);
    burgerEl.setAttribute('aria-expanded', String(open)); burgerEl.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); sheetEl.setAttribute('aria-hidden', String(!open));
  });
  sheetEl.addEventListener('click', e => { if (e.target === sheetEl || e.target.tagName === 'NAV') closeSheet(); });
  window.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });
  mqMobile.addEventListener?.('change', e => { if (!e.matches) closeSheet(); });
}
function initJumps() {
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-jump]'); if (!a) return;
    e.preventDefault();
    const id = a.dataset.jump;
    if (id === 'top') window.scrollTo({ top: 0, behavior: 'smooth' });
    else jumpToScene(NAV_TO_SCENE[id] || id);
    closeSheet();
  });
}
function initPointerFx() {
  document.addEventListener('pointermove', e => {
    const c = e.target.closest && e.target.closest('.card');
    if (c) { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); }
    if (finePointer && !reduced) { cgtx = e.clientX; cgty = e.clientY; }
  });
  if (!finePointer || reduced) cglowEl.style.display = 'none';
}
