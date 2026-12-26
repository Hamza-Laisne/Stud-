// Boîte à dessiner des stickmen : traits à la main qui « vivent » légèrement, tout est calculé à partir du temps T.
const K = '#14161F', CO = '#FF6A3D', CI = '#BFE6F7', BL = '#fff', SA = '#FFE2A8', ME = '#4FB3E8';
let g, T = 0, graine = 0;
const h = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const borne = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const pr = (a, d) => borne((T - a) / d);                             // avancement entre a et a+d
const dx = (p) => (p < .5 ? 4 * p ** 3 : 1 - ((-2 * p + 2) ** 3) / 2); // doux
const rb = (p) => (p <= 0 ? 0 : p >= 1 ? 1 : 1 + 2.4 * (p - 1) ** 3 + 1.4 * (p - 1) ** 2); // rebond
const mix = (a, b, p) => a + (b - a) * p;
const vit = (pts, n = 0, j = 2.2) => { const b = Math.floor(T * 7); return pts.map(([x, y], i) => [x + (h(n + i * 7 + b * 31) - .5) * 2 * j, y + (h(n + i * 13 + b * 57 + 9) - .5) * 2 * j]); };
// Trait passant par des points ; lisse = courbe, ferme = forme fermée
function trait(pts, { w = 12, c = K, f = null, lisse = 0, ferme = 0, n = 0, j = 2.2 } = {}) {
  const p = vit(pts, n || pts[0][0] + pts[0][1], j); g.beginPath();
  if (lisse && ferme) { const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; const L = p.length, s = m(p[L - 1], p[0]); g.moveTo(...s); p.forEach((q, i) => g.quadraticCurveTo(...q, ...m(q, p[(i + 1) % L]))); }
  else if (lisse) { g.moveTo(...p[0]); for (let i = 1; i < p.length - 1; i++) { const e = i === p.length - 2 ? p[i + 1] : [(p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2]; g.quadraticCurveTo(...p[i], ...e); } if (p.length === 2) g.lineTo(...p[1]); }
  else { p.forEach((q, i) => (i ? g.lineTo(...q) : g.moveTo(...q))); }
  if (ferme) g.closePath(); if (f) { g.fillStyle = f; g.fill(); } if (w) { g.lineWidth = w; g.strokeStyle = c; g.lineCap = g.lineJoin = 'round'; g.stroke(); }
}
const rond = (x, y, r, o = {}) => trait(Array.from({ length: 12 }, (_, i) => [x + Math.cos(i * Math.PI / 6) * r * 1.035, y + Math.sin(i * Math.PI / 6) * (o.ry || r) * 1.035]), { lisse: 1, ferme: 1, j: 1.3, n: x + r, ...o });
const a2 = (x, y, l, d) => [x + Math.sin(d * Math.PI / 180) * l, y + Math.cos(d * Math.PI / 180) * l]; // angle depuis le bas, + = droite
// Poses : bras g/d puis jambes g/d, chacun [haut, bas] en degrés ; b = penché
const POSES = {
  debout: { ag: [-22, -12], ad: [22, 12], jg: [-14, -8], jd: [14, 8], b: 0 },
  tel: { ag: [-30, 62], ad: [34, 118], jg: [-13, -7], jd: [13, 7], b: 3 },
  joie: { ag: [-140, -165], ad: [140, 165], jg: [-34, 10], jd: [34, -10], b: 0 },
  hausse: { ag: [-48, -132], ad: [48, 132], jg: [-14, -8], jd: [14, 8], b: 0 },
  montre: { ag: [-24, -14], ad: [112, 122], jg: [-16, -8], jd: [14, 8], b: 4 },
  cri: { ag: [-120, -200], ad: [120, 200], jg: [-20, -10], jd: [20, 10], b: 0 },
  mou: { ag: [-8, 4], ad: [10, 22], jg: [-9, -5], jd: [9, 5], b: 9 },
  assis: { ag: [-26, 60], ad: [34, 116], jg: [62, 6], jd: [80, 14], b: -4 },
};
const melange = (A, B, p) => { const o = {}; for (const k in A) o[k] = Array.isArray(A[k]) ? A[k].map((v, i) => mix(v, B[k][i], p)) : mix(A[k], B[k], p); return o; };
const COIF = {
  heros: () => { g.save(); g.translate(0, -22); g.scale(.95, .8); trait([[-64, -8], [-58, -52], [0, -84], [58, -52], [64, -8]], { lisse: 1, f: CO, ferme: 0 }); trait([[-70, -10], [70, -10]], { w: 26, c: K }); trait([[-68, -10], [68, -10]], { w: 9, c: CO }); rond(0, -84, 16, { f: BL, w: 9 }); g.restore(); },
  pics: () => trait([[-56, -34], [-62, -78], [-30, -62], [-14, -102], [10, -64], [40, -92], [44, -54], [66, -58], [56, -30]], { w: 11, f: K }),
  chignon: () => { rond(0, -90, 24, { f: K }); trait([[-62, -20], [-40, -62], [0, -72], [40, -62], [62, -20], [0, -46]], { lisse: 1, ferme: 1, f: K, w: 8 }); },
  boucles: () => [[-60, -22], [-44, -56], [-10, -74], [28, -68], [56, -38], [64, -4], [-66, 10]].forEach(([x, y], i) => rond(x, y, 21, { f: K, w: 6, n: i })),
  long: () => { trait([[-60, 58], [-70, 0], [-46, -58], [0, -72], [46, -58], [70, 0], [60, 58]], { lisse: 1, w: 22 }); },
};
function visage(e, regard = 0, haut = 0) {
  const cl = (T * .37 + h(graine)) % 1 < .035, x = regard * 16, y = haut * 10;
  const oe = (X) => (cl || e === 'dort' ? trait([[X - 9, y - 4], [X + 9, y - 4]], { w: 8 }) : (g.fillStyle = K, g.beginPath(), g.ellipse(X, y - 5, 8, e === 'o' ? 13 : 11, 0, 0, 7), g.fill()));
  oe(x - 21); oe(x + 21);
  if (e === 'rire') trait([[x - 24, 20], [x + 24, 20], [x + 14, 40], [x, 45], [x - 14, 40]], { ferme: 1, f: CO, w: 7, j: 1 });
  else if (e === 'o') rond(x, 30, 11, { f: K, w: 3 });
  else if (e === 'triste') { trait([[x - 18, 36], [x, 22], [x + 18, 36]], { lisse: 1, w: 8, j: 1 }); trait([[x - 32, -24], [x - 14, -30]], { w: 6, j: 1 }); trait([[x + 32, -24], [x + 14, -30]], { w: 6, j: 1 }); }
  else if (e === 'plat') trait([[x - 16, 28], [x + 16, 28]], { w: 8, j: 1 });
  else if (e === 'colere') { trait([[x - 18, 36], [x, 26], [x + 18, 36]], { lisse: 1, w: 8, j: 1 }); trait([[x - 34, -34], [x - 10, -20]], { w: 8, j: 1 }); trait([[x + 34, -34], [x + 10, -20]], { w: 8, j: 1 }); }
  else trait([[x - 20, 20], [x, 34], [x + 20, 20]], { lisse: 1, w: 8, j: 1 });
}
const COUR = ['heros', 'pics', 'chignon', 'boucles', 'long'];
// Bonhomme : x, y = pieds au sol
function bon(x, y, { s = 1, q = 0, pose = 'debout', de = null, p = 1, e = 'sourire', regard = 0, haut = 0, tel = 0, saut = 0, sac = q === 0, gx = 0 } = {}) {
  const P = de ? melange(POSES[de], POSES[pose], dx(borne(p))) : POSES[pose], res = Math.sin(T * 3 + q * 1.7) * 3; graine = q + 3;
  const as = pose === 'assis';
  g.save(); g.translate(x + gx, y - saut); g.scale(s, s);
  const B = [0, as ? -70 : -172], N = a2(B[0], B[1] + res * .3, 150, 180 - P.b), E2 = [N[0], N[1] + 18], M = a2(N[0], N[1], 66, 180 - P.b * 1.4);
  if (sac) { trait([[B[0] - 62, B[1] - 6], [N[0] - 66, N[1] + 40], [N[0] - 40, N[1] + 8], [N[0] - 4, N[1] + 14], [B[0] - 4, B[1] - 14]], { lisse: 0, ferme: 1, f: CO, w: 10 }); }
  const membre = (o, [u, v], l1, l2) => { const c = a2(...o, l1, u), m = a2(...c, l2, v); trait([o, c, m], { lisse: 0, n: l1 + u }); return m; };
  membre(B, P.jg, 90, 86); membre(B, P.jd, 90, 86); trait([B, N], { n: 5 });
  const mg = membre(E2, P.ag.map((a) => a + res * .5), 74, 72), md = membre(E2, P.ad.map((a) => a - res * .5), 74, 72);
  if (tel) { const t = md; g.save(); g.translate(...t); g.rotate(.18); trait([[-20, -40], [20, -40], [20, 30], [-20, 30]], { ferme: 1, f: K, w: 8, j: 1 }); trait([[-11, -28], [11, -28], [11, 16], [-11, 16]], { ferme: 1, f: ME, w: 0, j: 1 }); g.restore(); }
  g.translate(...M); g.rotate(P.b * Math.PI / 260);
  if (COUR[q] === 'long') COIF.long();
  rond(0, 0, 65, { f: BL }); if (COUR[q] !== 'long') COIF[COUR[q]](); else trait([[-60, -26], [-20, -60], [30, -52], [60, -20]], { lisse: 1, w: 16 });
  visage(e, regard, haut + (q === 0 ? .7 : 0)); g.restore();
  return { mg, md };
}
const texte = (t, x, y, { s = 90, c = K, a = 'center', ec = 1.06 } = {}) => { g.font = `600 ${s}px Fredoka`; g.fillStyle = c; g.textAlign = a; g.textBaseline = 'middle'; String(t).split('\n').forEach((l, i) => g.fillText(l, x, y + i * s * ec)); };
// Titre avec un mot surligné en corail : *mot*
function titre(t, y, { s = 96, a = 0, d = .28, x = 540 } = {}) {
  const p = rb(pr(a, d)); if (p <= 0) return; g.save(); g.translate(x, y); g.scale(mix(.6, 1, p), mix(.6, 1, p)); g.globalAlpha = borne(p * 1.6); g.font = `600 ${s}px Fredoka`; g.textBaseline = 'middle'; g.textAlign = 'left';
  t.split('\n').forEach((l, i) => { const m = l.split('*'), L = m.map((z) => g.measureText(z).width); let X = -L.reduce((u, v) => u + v, 0) / 2; m.forEach((z, k) => { if (k % 2) { g.fillStyle = CO; g.beginPath(); g.roundRect(X - 16, i * s * 1.18 - s * .56, L[k] + 32, s * 1.1, 20); g.fill(); } g.fillStyle = k % 2 ? '#fff' : K; g.fillText(z, X, i * s * 1.18 + s * .03); X += L[k]; }); }); g.restore();
}
// Bulle de message
function bulle(t, x, y, { a = 0, s = 54, f = BL, c = K, q = -1, img = null, w = 0, H = 0, out = 1e9 } = {}) {
  const p = T > out ? 1 - pr(out, .18) : rb(pr(a, .3)); if (p <= 0.01) return; g.save(); g.translate(x, y); g.scale(p, p); g.font = `600 ${s}px Fredoka`;
  const l = t.split('\n'), W = w || Math.max(...l.map((z) => g.measureText(z).width)) + 64, hh = H || l.length * s * 1.12 + 46;
  const R = [-W / 2, -hh - 34]; const forme = (o, col, st) => { g.beginPath(); g.roundRect(R[0] + o, R[1] + o, W, hh, 34); g.fillStyle = col; g.fill(); if (st) { g.lineWidth = 9; g.strokeStyle = K; g.stroke(); } };
  if (q !== 0) { const X = q * W * .22; trait([[X - 24, -40], [X + q * 14, 4], [X + 24, -40]], { f, w: 9, j: 1 }); }
  forme(0, f, 1); if (q !== 0) { const X = q * W * .22; g.fillStyle = f; g.fillRect(X - 21, -46, 42, 12); }
  if (img) { g.save(); g.translate(0, R[1] + hh / 2); img(); g.restore(); } else texte(t, 0, R[1] + hh / 2 - (l.length - 1) * s * .53 + 3, { s, c }); g.restore();
}
const sol = (y, c) => { g.fillStyle = c; g.fillRect(-20, y, 1120, 1960 - y); trait([[-20, y], [270, y], [540, y], [810, y], [1100, y]], { w: 11, lisse: 1 }); };
const nuage = (x, y, s = 1) => { g.save(); g.translate(x, y); g.scale(s, s); trait([[-110, 30], [-120, -20], [-60, -40], [-30, -84], [40, -80], [66, -36], [120, -26], [112, 30]], { lisse: 1, ferme: 1, f: BL, w: 9 }); g.restore(); };
const soleil = (x, y) => { rond(x, y, 74, { f: SA }); for (let i = 0; i < 10; i++) { const a = i * 36 + T * 9; trait([a2(x, y, 104, a), a2(x, y, 134, a)], { w: 10, j: 1 }); } };
