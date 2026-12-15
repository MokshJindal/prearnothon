/* Prearnothon — components/orange-o.js (classic script; shares global scope, load order set in js/loader.js) */
'use strict';

/* ---------- the moving O ---------- */
function tpStep(scroll) {
  const raw = clamp((scroll - 0.42) / 0.11);
  const seg = raw * 3, i = Math.min(2, Math.floor(seg)), f = seg - i;
  return (i + smooth(f)) / 3;
}
function resolveKey(k) {
  if (k.slot) {
    const el = slotEls[k.slot];
    if (!el) return { x: vw * .5, y: vh * .5, s: 1, o: k.o };
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, s: k.s === 'fit' ? (r.height / BASE) * 1.08 : k.s, o: k.o };
  }
  if (k.tl !== undefined) return { ...tlPoint(k.tl), s: k.s, o: k.o };
  if (k.orbit) return { ...orbitPoint(k.t), s: k.s, o: k.o };
  return { x: k.x * vw, y: k.y * vh, s: k.s, o: k.o };
}
function tlPoint(tp) {
  const r = tlLine.getBoundingClientRect();
  if (r.height > r.width) return { x: r.left + r.width / 2, y: r.top + r.height * tp };
  return { x: r.left + r.width * tp, y: r.top + r.height / 2 };
}
function orbitPoint(t) {
  const ang = ((t - ORBIT.t0) / (ORBIT.t1 - ORBIT.t0)) * Math.PI * 2;
  return { x: (ORBIT.cx + ORBIT.rx * Math.cos(ang)) * vw, y: (ORBIT.cy + ORBIT.ry * Math.sin(ang)) * vh };
}

function updateO(scroll, velocity, t) {
  let i = 0;
  while (i < O_KEYS.length - 2 && scroll >= O_KEYS[i + 1].t) i++;
  const A = O_KEYS[i], B = O_KEYS[i + 1];
  const f = clamp((scroll - A.t) / (B.t - A.t));
  const fe = B.ease === 'back' ? easeOutBack(f) : smooth(f);
  const pa = resolveKey(A), pb = resolveKey(B);
  let x, y, s, o;

  if (A.orbit && B.orbit) {
    ({ x, y } = orbitPoint(scroll)); s = lerp(pa.s, pb.s, fe); o = lerp(pa.o, pb.o, fe);
  } else if (A.tl !== undefined && B.tl !== undefined) {
    ({ x, y } = tlPoint(tpStep(scroll))); s = lerp(pa.s, pb.s, fe); o = lerp(pa.o, pb.o, fe);
  } else if (reduced) {
    const src = f < 0.5 ? pa : pb;
    x = src.x; y = src.y; s = src.s;
    o = lerp(pa.o, pb.o, f) * Math.pow(Math.abs(2 * f - 1), 0.6);
    if (f <= 0.001 || f >= 0.999) o = (f < 0.5 ? pa.o : pb.o);
  } else {
    x = lerp(pa.x, pb.x, fe); y = lerp(pa.y, pb.y, fe); s = lerp(pa.s, pb.s, fe); o = lerp(pa.o, pb.o, fe);
    if (B.arc) y -= Math.sin(Math.PI * f) * B.arc * vh;
  }

  // intro: the O spins in last
  const intro = reduced ? 1 : easeOutBack(clamp((t - 0.7) / 1.0));
  const introO = reduced ? 1 : clamp((t - 0.6) / 0.5);
  if (scroll < 0.07) { s *= Math.max(0.001, intro); }
  o *= scroll < 0.07 ? introO : 1;

  moverEl.style.transform = `translate3d(${(x - BASE / 2).toFixed(1)}px,${(y - BASE / 2).toFixed(1)}px,0) scale(${Math.max(0.0001, s).toFixed(4)})`;
  moverEl.style.opacity = o.toFixed(3);

  let rot = reduced ? t * 3 : t * 9 + scroll * 1440 + velocity * 600 - (1 - clamp((t - 0.7) / 1.4)) * 720;
  const body = $('.wheel-body', wheelEl);
  if (body) body.setAttribute('transform', `rotate(${rot.toFixed(2)} 100 100)`);
  if (shineEl) shineEl.setAttribute('transform', `rotate(${(-rot * 1.5).toFixed(1)} 100 100)`);
}
