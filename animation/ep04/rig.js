// Rig (copied from ep02 v2, same characters). Parts come from the characters' own pose sheets
// (defs injected by build.js with prefixes e_, f_, i_, s_, c_). Coordinates: ground point = (0,0), body ~250 units tall.
const OL = '#2A1810';
const CH = {
  egg: { p: 'e', col: '#6EC3E8', k: 1.15, extra: 'bow', hipW: 10 },
  falafel: { p: 'f', col: '#F2B84B', k: 1.3, hipW: 14 },
  ice: { p: 'i', col: '#7B8FD6', k: 1.2, hipW: 14 },
  spray: { p: 's', col: '#4A4A58', k: 1.15, hipW: 18 },
  cactus: { p: 'c', cac: 1, hipW: 14 },
  manager: { p: 'e', col: '#39456A', mgr: 1, hipW: 14 },
};
const rad = d => d * Math.PI / 180;
const n1 = v => (+v).toFixed(1);
// limb: outline + colour stroke (same look as the sheets)
function limb(d, c, w, cls) {
  if (c.cac) return `<path class="${cls}o" d="${d}"/><path class="${cls}i" d="${d}"/>`;
  return `<path class="${cls}o" d="${d}"/><path d="${d}" fill="none" stroke="${c.col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
// arm: side -1 left / +1 right. a = angle from hanging down (deg, + = outward/up), bend = elbow offset, len
function arm(c, side, spec) {
  const [a, bend = 10, len = 36] = spec;
  const sx = 11 * side, sy = -130;
  const hx = sx + Math.sin(rad(a)) * len * side, hy = sy + Math.cos(rad(a)) * len;
  const mx = (sx + hx) / 2, my = (sy + hy) / 2, dx = hx - sx, dy = hy - sy, L = Math.hypot(dx, dy) || 1;
  const cx = mx + (-dy / L) * bend * side, cy = my + (dx / L) * bend * side;
  const d = `M${n1(sx)},${sy} Q${n1(cx)},${n1(cy)} ${n1(hx)},${n1(hy)}`;
  const hand = c.cac ? '' : `<circle cx="${n1(hx)}" cy="${n1(hy)}" r="5" fill="${c.col === '#39456A' ? '#F2D2B0' : c.col}" stroke="${OL}" stroke-width="1.7"/>`;
  return { svg: limb(d, c, 7, 'a') + hand, hx, hy };
}
function leg(c, side, f, sit) {
  const [fx, fy = 0, knee = 0] = f;
  if (sit) { const hx = 6 * side, hy = -74 + sit, kx = 30 + side * 4, ky = hy + 2, ex = kx + 4 + fx, ey = -9;
    const d = `M${hx},${hy} L${kx},${ky} L${n1(ex)},${ey}`, P = c.p + '_';
    const shoe = c.cac ? `<use href="#${P}${side < 0 ? 'shoeL' : 'shoeR'}" transform="translate(${n1(ex - side * 14 + 4)},0)"/>` : c.mgr ? '' : `<use href="#${P}shoe" transform="translate(${n1(ex)},0) scale(-1,1)"/>`;
    return limb(d, c, 8, 'l') + shoe; }
  const hx = 6 * side, hy = -74, ex = side * c.hipW + fx, ey = -9 + fy;
  const cx = (hx + ex) / 2 + side * 4 + knee, cy = (hy + ey) / 2;
  const d = `M${hx},${hy} Q${n1(cx)},${n1(cy)} ${n1(ex)},${n1(ey)}`;
  const P = c.p + '_';
  let shoe;
  if (c.cac) shoe = `<use href="#${P}${side < 0 ? 'shoeL' : 'shoeR'}" transform="translate(${n1(fx + side * 4)},${n1(fy)})"/>`;
  else if (c.mgr) shoe = `<path d="M${n1(ex - 9)},${n1(ey + 9)} q0,-9 9,-9 q11,0 13,9z" transform="translate(0,0)" fill="#2B2420" stroke="${OL}" stroke-width="1.7"/>`;
  else shoe = `<use href="#${P}shoe" transform="translate(${n1(ex)},${n1(fy)})${side > 0 ? ' scale(-1,1)' : ''}"/>`;
  return limb(d, c, 8, 'l') + shoe;
}
// walk cycle helper -> legs + bob
function walkLegs(ph, amp = 1) {
  const s = Math.sin(ph), c2 = Math.cos(ph);
  return { legs: { l: [-12 * s * amp, -Math.max(0, c2) * 9 * amp, 3], r: [12 * s * amp, -Math.max(0, -c2) * 9 * amp, -3] }, bob: -Math.abs(Math.sin(ph)) * 4 * amp, swing: s * 25 * amp };
}
// mouth for talking (head-local coords, before head scale)
function mouth(v, x, y) {
  const w = 5 + v * 4, h = 1.2 + v * 7.5;
  return `<g transform="translate(${x},${y})"><ellipse rx="${n1(w)}" ry="${n1(h)}" fill="#5A1E16" stroke="${OL}" stroke-width="1.7"/>` +
    (v > 0.3 ? `<ellipse cy="${n1(h * 0.45)}" rx="${n1(w * 0.55)}" ry="${n1(h * 0.35)}" fill="#E86A6A"/>` : '') + `</g>`;
}
function headSvg(c, kind, h) {
  const P = c.p + '_';
  const talk = h.talk || 0, face = h.face || (c.cac ? 'fSmug' : 'fRest');
  if (c.mgr) return MGR_HEAD(h);
  if (c.cac) {
    const f = talk > 0.06 ? `<use href="#${P}eyes"/>${mouth(talk, 1, -162)}` : `<use href="#${P}${face}"/>`;
    return `<use href="#${P}neck"/><use href="#${P}head"/>${f}${h.over || ''}`;
  }
  const base = h.side ? 'f34' : 'fRest';
  const f = talk > 0.06 ? (h.side ? `<g clip-path="url(#eyeClip)"><use href="#${P}${base}"/></g>${mouth(talk * 0.85, 7, -171)}` : `<use href="#${P}fRest"/>${mouth(talk, 0, -170)}`) : `<use href="#${P}${face}"/>`;
  return `<use href="#${P}neck"/><g transform="translate(0,-150) scale(${c.k}) translate(0,150)"><use href="#${P}shell"/>${f}${c.extra ? `<use href="#${P}${c.extra}"/>` : ''}${h.over || ''}</g>`;
}
// o: {x,y,s,flip, lean, bob, arms:{l:[a,bend,len],r:[...]}, legs:{l:[fx,fy,knee],r}, head:{rot,face,talk,over}, hold:{l:svg,r:svg}, sweat}
function RG(kind, o = {}) {
  const c = CH[kind], P = c.p + '_';
  const s = (o.s || 1) * 2.4, fl = o.flip ? -1 : 1;
  const legs = o.legs || { l: [0, 0, 0], r: [0, 0, 0] };
  const A = o.arms || {}, la = arm(c, -1, A.l || [12, 8]), ra = arm(c, 1, A.r || [12, 8]);
  const h = o.head || {};
  let body = '';
  body += (o.back ? `<g transform="translate(0,${n1((o.bob || 0) + (o.sit || 0))}) rotate(${n1(o.lean || 0)} 0 -74)">${o.back}</g>` : '') + leg(c, -1, legs.l, o.sit) + leg(c, 1, legs.r, o.sit);
  let up = '';
  const torso = c.mgr ? MGR_TORSO() : c.cac ? `<use href="#${P}torsoG"/>` : `<use href="#${P}torso"/>`;
  const head = `<g transform="rotate(${n1(h.rot || 0)} 0 -146) translate(0,${n1(h.dy || 0)})">${headSvg(c, kind, h)}</g>`;
  const hold = (side, a) => (o.hold && o.hold[side]) ? `<g transform="translate(${n1(a.hx)},${n1(a.hy)}) rotate(${o.holdRot && o.holdRot[side] || 0}) scale(${o.holdS || 0.42})">${o.hold[side]}</g>` : '';
  if (kind === 'spray') up = torso + head + la.svg + ra.svg + hold('l', la) + hold('r', ra);
  else up = torso + la.svg + ra.svg + (o.belly || '') + head + hold('l', la) + hold('r', ra);
  up = (o.under || '') + up + (o.face2 || '') + (o.front || '');
  up = `<g transform="translate(0,${n1((o.bob || 0) + (o.sit || 0))}) rotate(${n1(o.lean || 0)} 0 -74)">${up}</g>`;
  const sh = o.noShadow ? '' : `<ellipse cx="0" cy="0" rx="30" ry="4.5" fill="#000" opacity="0.16"/>`;
  return `<g transform="translate(${n1(o.x || 0)},${n1(o.y || 0)}) scale(${n1(s * fl * 1000) / 1000},${n1(s * (o.sq || 1) * 1000) / 1000})" class="K_${c.p}">${sh}${body}${up}${o.top || ''}</g>`;
}
// ---- the manager: a rubber stamp head, drawn in the ep01 sheet style ----
function MGR_TORSO() {
  return `<path d="M-15,-136 Q-17,-104 -14,-76 L14,-76 Q17,-104 15,-136 Q0,-142 -15,-136Z" fill="#39456A" stroke="${OL}" stroke-width="1.8"/>` +
    `<path d="M-6,-139 L0,-118 L6,-139Z" fill="#F4F1EA" stroke="${OL}" stroke-width="1.4"/><path d="M-2.5,-134 L0,-110 L2.5,-134 L0,-137Z" fill="#C8433A" stroke="${OL}" stroke-width="1.2"/>` +
    `<path d="M-14,-80 L14,-80" stroke="#2A2A3A" stroke-width="3"/>`;
}
function MGR_HEAD(h) {
  const t = h.talk || 0, look = h.look == null ? 1 : h.look, eyes = h.eyes || 'bored', turn = h.turn == null ? 6 : h.turn;
  let s = `<rect x="-3.5" y="-152" width="7" height="8" fill="#C9A27A" stroke="${OL}" stroke-width="1.5"/>`; // neck/handle stem
  s += `<g transform="translate(0,${n1(h.squash ? h.squash * 6 : 0)})">`;
  s += `<rect x="-30" y="-194" width="60" height="42" rx="5" fill="#C8433A" stroke="${OL}" stroke-width="1.8"/>`;
  s += `<rect x="-33" y="-156" width="66" height="8" rx="2" fill="#3A2A26" stroke="${OL}" stroke-width="1.6"/>`;
  s += `<path d="M18,-192 L28,-192 L28,-156 L22,-156Z" fill="#A8342D"/>`;
  s += `<rect x="-6" y="-210" width="12" height="17" fill="#B88A5E" stroke="${OL}" stroke-width="1.5"/><ellipse cx="0" cy="-216" rx="13" ry="10" fill="#C99A68" stroke="${OL}" stroke-width="1.6"/><ellipse cx="-4" cy="-219" rx="4" ry="2.5" fill="#E2C095"/>`;
  // glasses + eyes (face group turned toward his front)
  s += `<g transform="translate(${turn},0)">`;
  const ey = -180, lx = look * 2.5;
  s += `<circle cx="-11" cy="${ey}" r="8" fill="#FFFFFF" stroke="${OL}" stroke-width="1.8"/><circle cx="11" cy="${ey}" r="8" fill="#FFFFFF" stroke="${OL}" stroke-width="1.8"/><path d="M-3,${ey} L3,${ey}" stroke="${OL}" stroke-width="1.8"/>`;
  if (eyes === 'closed') s += `<path d="M-16,${ey} q5,3 10,0 M6,${ey} q5,3 10,0" fill="none" stroke="${OL}" stroke-width="1.8" stroke-linecap="round"/>`;
  else {
    const r = eyes === 'wide' ? 3.6 : 2.6;
    s += `<circle cx="${n1(-11 + lx)}" cy="${ey + 1}" r="${r}" fill="${OL}"/><circle cx="${n1(11 + lx)}" cy="${ey + 1}" r="${r}" fill="${OL}"/>`;
    if (eyes === 'bored') s += `<path d="M-19,${ey - 2} L-3,${ey - 2} L-3,${ey - 8} L-19,${ey - 8}Z M3,${ey - 2} L19,${ey - 2} L19,${ey - 8} L3,${ey - 8}Z" fill="#C8433A"/><path d="M-19,${ey - 2} L-3,${ey - 2} M3,${ey - 2} L19,${ey - 2}" stroke="${OL}" stroke-width="1.8"/>`;
    if (eyes === 'happy') s += `<path d="M-17,${ey + 4} q6,-6 12,0 M5,${ey + 4} q6,-6 12,0" fill="none" stroke="${OL}" stroke-width="1.8"/>`;
  }
  // mustache + mouth
  s += t > 0.06 ? mouth(t * 0.9, 0, -161) : (h.smile ? `<path d="M-8,-163 q8,7 16,0" fill="none" stroke="${OL}" stroke-width="1.8" stroke-linecap="round"/>` : `<path d="M-6,-161 L6,-161" stroke="${OL}" stroke-width="1.8" stroke-linecap="round"/>`);
  s += `<path d="M-14,-166 q7,-6 14,-1 q7,-5 14,1 q-7,4 -14,0 q-7,4 -14,0Z" fill="#3A2420" stroke="${OL}" stroke-width="1.3"/>`;
  s += `</g>`;
  if (h.sweat) s += `<path d="M24,-186 q-4,7 0,10 q4,-3 0,-10z" fill="#9AD8F0" stroke="${OL}" stroke-width="1.2"/>`;
  s += `</g>`;
  return s;
}
