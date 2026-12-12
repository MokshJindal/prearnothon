/* Prearnothon — foreground/build-scenes.js (classic script; shares global scope, load order set in js/loader.js) */
'use strict';

/* ---------- build ---------- */
function splitWords(el) {
  let idx = 0;
  (function walk(node, isShine) {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(tok => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(' ')); return; }
          const s = document.createElement('span');
          s.className = 'w' + (isShine ? ' shine' : '');
          s.style.transitionDelay = (idx++ * 55) + 'ms';
          s.textContent = tok;
          frag.appendChild(s);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) {
        if (n.classList.contains('shine')) { walk(n, true); n.replaceWith(...n.childNodes); }
        else walk(n, isShine);
      }
    });
  })(el, false);
}

function buildScenes() {
  $$('[data-wheel]').forEach((el, i) => {
    el.innerHTML = wheelSVG('w' + i, el.dataset.wheel === 'yellow' ? { c1: '#FFE866', c2: '#FFD60A' } : {});
  });

  $$('.wm').forEach(wm => {
    let i = 0;
    wm.setAttribute('role', 'img'); wm.setAttribute('aria-label', 'Prearnothon');
    $$('.pre,.thon', wm).forEach(part => {
      const txt = part.textContent; part.textContent = '';
      [...txt].forEach(chr => {
        const s = document.createElement('span');
        s.className = 'ch'; s.style.setProperty('--i', i++); s.setAttribute('aria-hidden', 'true'); s.textContent = chr;
        part.appendChild(s);
      });
      if (part.classList.contains('pre')) i++;
    });
  });

  $$('[data-words]').forEach(splitWords);

  // carousel cards
  ringEl = $('#ring');
  ringEl.innerHTML = TRACKS.map((t, i) => `<div class="c3" style="--i:${i}"><article class="card cin ia" aria-label="${esc(t[1])}"><div class="ctop"><span class="chip ${i < 4 ? 'y' : 'o'}">${i < 4 ? 'PILLAR' : 'SHARED'}</span><span class="mono dim">${String(i + 1).padStart(2, '0')}</span></div><div class="mono ctag">${esc(t[0])}</div><h3>${esc(t[1])}</h3><p>${esc(t[2])}</p></article></div>`).join('');

  // marquee
  marqEl = $('#marq');
  const phrase = ['PREARNOTHON', 'DTU DELHI', '30–31 JANUARY 2027', '₹50 LAKH PRIZE POOL', 'FREE REGISTRATION'];
  const group = `<div class="marq-g">${Array.from({ length: 4 }, () => phrase.map(p => `<span>${p} ✦</span>`).join('')).join('')}</div>`;
  marqEl.innerHTML = group + group;

  SCENES.forEach(s => { s.el = $(`[data-scene="${s.id}"]`); s.live = false; s.vis = false; s.lastT = ''; });

  navEl = $('#nav'); linkEls = $$('#navlinks a'); lampEl = $('#lamp'); burgerEl = $('#burger'); sheetEl = $('#sheet');
  moverEl = $('#o-mover'); wheelEl = $('#o-wheel'); shineEl = $('.shine-arc', moverEl);
  slotEls = { hero: $('[data-o-slot="hero"]'), mega: $('[data-o-slot="mega"]'), outro: $('[data-o-slot="outro"]'), hub: $('#stage3d') };
  hintEl = $('#hint'); cglowEl = $('#cglow');
  tierEls = $$('.tier');
}
