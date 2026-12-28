// « La course des classes » : quatre boules, une vraie simulation (gravité, chocs), aucun trucage du résultat :
// la graine choisit seulement une course serrée. node outils/generer-course.js [numéro]
const { N, J, RO, BL, el, page } = require('./base-anim');
const num = +(process.argv[2] || 1);
const alea = (g) => () => { g |= 0; g = g + 0x6D2B79F5 | 0; let t = Math.imul(g ^ g >>> 15, 1 | g); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const CL = [['6e', BL, '#fff'], ['5e', RO, '#fff'], ['4e', '#fff', N], ['3e', N, '#fff']], R = 50, G = 1500, X0 = 40, X1 = 1040;
// — Le parcours : « + » fixes, règles inclinées, « × » qui tournent.
const plots = [], murs = [], rotors = []; let y = 420;
const grille = (n) => { for (let i = 0; i < n; i++) { for (const x of i % 2 ? [380, 700] : [215, 540, 865]) plots.push([x, y]); y += 215; } };
const regle = (g, l = 690, p = 215) => { murs.push(g ? [X0, y, X0 + l, y + p] : [X1, y, X1 - l, y + p]); y += 330; };
grille(4); y += 60; regle(1); regle(0); regle(1); y += 250; rotors.push([285, y, 112, 2.6], [795, y, 112, -2.6]); y += 420; rotors.push([540, y, 175, 1.8]); y += 360;
grille(3); y += 40; regle(0); regle(1); y += 210; grille(2); const FIN = y + 130;
function course(graine) {
  const h = alea(graine), dep = [180, 420, 660, 900].sort(() => h() - .5);
  const b = CL.map((_, i) => ({ x: dep[i] + h() * 20 - 10, y: 180, vx: h() * 120 - 60, vy: 0, a: 0, fin: 0 }));
  const im = [], chocs = [], dt = 1 / 480, T0 = 1.6; let t = 0, tFin = 0;
  const choc = (p, nx, ny, pen, wx = 0, wy = 0, e = .42) => { p.x += nx * pen; p.y += ny * pen; const v = (p.vx - wx) * nx + (p.vy - wy) * ny; if (v < 0) { p.vx -= (1 + e) * v * nx; p.vy -= (1 + e) * v * ny; if (v < -260) chocs.push([t, -v, b.indexOf(p)]); } };
  const seg = (p, x1, y1, x2, y2, r, w, cx, cy) => { const dx = x2 - x1, dy = y2 - y1, k = Math.max(0, Math.min(1, ((p.x - x1) * dx + (p.y - y1) * dy) / (dx * dx + dy * dy))), qx = x1 + k * dx, qy = y1 + k * dy, ex = p.x - qx, ey = p.y - qy, d = Math.hypot(ex, ey) || 1; if (d < R + r) choc(p, ex / d, ey / d, R + r - d, w ? -w * (qy - cy) : 0, w ? w * (qx - cx) : 0, w ? .3 : .25); };
  for (let i = 0; t < 26; i++, t = i * dt) {
    if (i % 16 === 0) im.push({ t, b: b.map((p) => [p.x, p.y, p.a]) });
    if (tFin && t > tFin + .5) break;
    if (t < T0) continue;
    for (const p of b) {
      p.vy += G * dt; p.vx *= 1 - .12 * dt; p.vy *= 1 - .35 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.vx / R * dt;
      if (p.x < X0 + R) choc(p, 1, 0, X0 + R - p.x); if (p.x > X1 - R) choc(p, -1, 0, p.x - X1 + R);
      for (const [x, yy] of plots) { const ex = p.x - x, ey = p.y - yy, d = Math.hypot(ex, ey); if (d < R + 34) choc(p, ex / d, ey / d, R + 34 - d, 0, 0, .5); }
      for (const m of murs) seg(p, ...m, 24);
      for (const [cx, cy, l, w] of rotors) for (const s of [0, Math.PI / 2]) { const a = s + w * t, c = Math.cos(a) * l, q = Math.sin(a) * l; seg(p, cx - c, cy - q, cx + c, cy + q, 22, w, cx, cy); }
      if (!p.fin && p.y > FIN) { p.fin = t; if (b.every((q) => q.fin)) tFin = t; }
    }
    for (let m = 0; m < 4; m++) for (let n = m + 1; n < 4; n++) { const p = b[m], q = b[n], ex = q.x - p.x, ey = q.y - p.y, d = Math.hypot(ex, ey); if (d < 2 * R) { const nx = ex / d, ny = ey / d, o = (2 * R - d) / 2, v = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny; p.x -= nx * o; p.y -= ny * o; q.x += nx * o; q.y += ny * o; if (v < 0) { const j = .8 * v; p.vx += j * nx; p.vy += j * ny; q.vx -= j * nx; q.vy -= j * ny; if (v < -260) chocs.push([t, -v, m]); } } }
  }
  const rang = (f) => f.b.map((p, i) => [p[1], i]).sort((a, c) => c[0] - a[0]).map((x) => x[1]);
  let tetes = 0, av = -1, ecart = 0; for (const f of im) { if (f.t < 2.5) continue; const r = rang(f); if (r[0] !== av) { tetes++; av = r[0]; } ecart = Math.max(ecart, f.b[r[0]][1] - f.b[r[3]][1]); }
  const ar = b.map((p, i) => [p.fin, i]).sort((a, c) => a[0] - c[0]);
  return { im, chocs, tetes, ecart, ar, tFin, rang };
}
let best = null; for (let g = num * 1000; g < num * 1000 + (+process.env.N || 60); g++) { const c = course(g); if (!c.tFin) continue; const s = c.tetes * 1.2 - c.ecart / 160 - (c.ar[1][0] - c.ar[0][0]) * 5 - Math.abs(c.ar[0][0] - 15) * .6; if (!best || s > best.s) best = { ...c, s, g }; }
const { im, chocs, ar, rang } = best, T1 = ar[0][0], F = +(best.tFin + .35).toFixed(2), D = +(F + 5).toFixed(1);
console.log('graine', best.g, 'arrivées', ar.map(([t, i]) => CL[i][0] + ' ' + t.toFixed(2)).join(' | '), 'changements de tête', best.tetes, 'écart max', best.ecart | 0);
// — Caméra : suit le milieu du peloton, plutôt la tête, sans jamais remonter.
let css = '', cam = 0; const Y0 = 560, pc = (t) => (100 * t / D).toFixed(4) + '%';
const cams = im.map((f) => { const ys = f.b.map((p) => p[1]).sort((a, c) => c - a), cible = Math.max(0, Math.min(FIN - 700, ys[0] * .6 + ys[3] * .4 - 520)); cam = Math.max(cam, cam + (cible - cam) * .12); return cam; });
const kf = (n, pts) => { css += `@keyframes ${n}{${pts.map(([t, s]) => `${pc(t)}{transform:${s}}`).join('')}100%{transform:${pts[pts.length - 1][1]}}}`; return `animation:${n} ${D}s linear both`; };
const aC = kf('cam', im.map((f, i) => [f.t, `translateY(${(Y0 - cams[i]).toFixed(1)}px)`]));
const plus = (x, yy) => `<g transform="translate(${x} ${yy}) rotate(${(x * 7 + yy) % 40 - 20})"><path d="M-24 0H24M0-24V24" stroke="${N}" stroke-width="34" stroke-linecap="round"/><path d="M-24 0H24M0-24V24" stroke="#fff" stroke-width="20" stroke-linecap="round"/></g>`;
const reg = ([x1, y1, x2, y2]) => { const l = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, f = Math.abs(a) > 90; let g = ''; for (let i = 1; i * 23 < l; i++) g += `M${i * 23} ${f ? 24 : -24}v${(f ? -1 : 1) * (i % 5 ? 14 : 25)}`; return `<g transform="translate(${x1} ${y1}) rotate(${a})"><rect x="-10" y="-24" width="${l + 30}" height="48" rx="10" fill="#fff" stroke="${N}" stroke-width="7"/><path d="${g}" stroke="${N}" stroke-width="4"/></g>`; };
const rot = ([x, yy, l, w], i) => { kf('r' + i, [[0, 'rotate(0rad)'], [D, `rotate(${(w * D).toFixed(3)}rad)`]]); const d = `M${-l} 0H${l}M0 ${-l}V${l}`; return `<g transform="translate(${x} ${yy})"><g style="animation:r${i} ${D}s linear both"><path d="${d}" stroke="${N}" stroke-width="46" stroke-linecap="round"/><path d="${d}" stroke="${RO}" stroke-width="31" stroke-linecap="round"/><circle r="12" fill="${N}"/></g></g>`; };
let dam = ''; for (let i = 0; i < 25; i++) for (let j = 0; j < 2; j++) if ((i + j) % 2) dam += `<rect x="${X0 + i * 40}" y="${FIN + j * 40}" width="40" height="40" fill="${N}"/>`;
const bille = (i, r = R) => { const [n, f, c] = CL[i]; return `<svg width="${2 * r}" height="${2 * r}" viewBox="-50 -50 100 100"><circle r="46" fill="${f}" stroke="${f === N ? '#fff' : N}" stroke-width="3"/><circle r="47.5" fill="none" stroke="${N}" stroke-width="5"/><text y="15" text-anchor="middle" font-family="Bricolage Grotesque" font-weight="800" font-size="44" fill="${c}">${n[0]}<tspan font-size="26" dy="-15">e</tspan></text></svg>`; };
const boules = CL.map((_, i) => `<div style="position:absolute;left:${-R}px;top:${-R}px;${kf('b' + i, im.map((f) => [f.t, `translate(${f.b[i][0].toFixed(1)}px,${f.b[i][1].toFixed(1)}px)`]))}"><div style="${kf('s' + i, im.map((f) => [f.t, `rotate(${(Math.sin(f.b[i][2]) * 16).toFixed(1)}deg)`]))}">${bille(i)}</div></div>`).join('');
// Classement en direct : une pastille par boule, qui change de place (au moins 0,25 s entre deux changements).
const places = CL.map(() => []); let der = null, tDer = -1; const fig = ar.map((x) => x[1]);
for (const f of im) { const r = f.t >= T1 ? fig : f.t < 1.8 ? [0, 1, 2, 3] : rang(f), k = r.join(''); if (k !== der && f.t - tDer > .25) { r.forEach((i, p) => { const l = places[i], v = `translateX(${p * 236}px)`; if (l.length) l.push([f.t, l[l.length - 1][1]]); l.push([f.t + (l.length ? .16 : 0), v]); }); der = k; tDer = f.t; } }
const past = CL.map((_, i) => `<div style="position:absolute;left:118px;top:452px;${kf('p' + i, places[i])}">${bille(i, 43)}</div>`).join('');
const pl = (i) => `<span style="position:absolute;left:${62 + i * 236}px;top:466px;font:800 46px/1.2 'Bricolage Grotesque'">${i + 1}.</span>`;
const tete = `<div style="position:absolute;left:-120px;top:-120px;width:1320px;height:680px;background:${J};border-bottom:7px solid ${N}"></div><img class="logo" src="../../../brand/logo-stud-plus-sur-jaune.svg" alt="Stud+"><h1>Quelle classe<br>va gagner&nbsp;?</h1>${[0, 1, 2, 3].map(pl).join('')}${past}`;
const nomC = (i) => `${CL[i][0][0]}<sup style="font-size:.5em">e</sup>`;
css += `@keyframes fin{from{transform:translateX(1400px)}to{transform:none}}@keyframes sa{0%,100%{transform:none}50%{transform:translateY(-46px)}}`;
const fin = `<div style="position:absolute;left:-120px;top:-120px;width:1320px;height:2500px;background:${J};animation:fin .4s ${F}s cubic-bezier(.3,0,.2,1) both"><div style="position:absolute;left:120px;top:120px;width:1080px;height:1920px"><img class="logo" src="../../../brand/logo-stud-plus-sur-jaune.svg" alt="Stud+">`
  + el(60, 330, `La ${nomC(fig[0])} gagne&nbsp;!`, { t: F + .35, c: 'g c', w: 960, s: 'font-size:138px' })
  + `<div style="position:absolute;left:390px;top:580px;animation:sa .6s ${F + .5}s cubic-bezier(.3,0,.7,1) 7 both">${bille(fig[0], 150)}</div>`
  + fig.slice(1).map((i, k) => el(190 + k * 250, 960, `<div style="display:flex;align-items:center;gap:14px;font:800 52px/1 'Bricolage Grotesque'">${k + 2}.${bille(i, 58)}</div>`, { t: F + .8 + k * .15 })).join('')
  + el(60, 1190, 'T’es en quelle classe&nbsp;?', { t: F + 1.5, c: 'g c', w: 960, s: 'font-size:84px' }) + el(60, 1330, '<span class="p" style="display:inline-block">Dis-le en commentaire</span>', { t: F + 2.1, c: 'c', w: 960 }) + el(60, 1480, 'Abonne-toi pour la revanche.', { t: F + 2.8, c: 'c', w: 960, s: 'font-size:50px' }) + '</div></div>';
const sfx = [[.05, 'pop', 1, .8], [.6, 'tick', 1], [1.1, 'tick', 1], [1.6, 'ding', .7, 1.3]]; let av = 0;
for (const [t, v, i] of chocs) if (t - av > .085 && t < F) { sfx.push([t, 'pop', Math.min(.75, .14 + v / 2000), [1, 1.15, 1.3, .88][i]]); av = t; }
sfx.push([T1, 'ding', 1], [F - .05, 'whoosh', .8], [F + .35, 'ding', .9, 1.2], [F + 1.5], [F + 2.1, 'pop', .6, 1.1]);
const decompte = ['Prêts ?', 'Partez !'].map((x, i) => el(60, 1100, `<span class="p" style="display:inline-block;padding:20px 50px 30px">${x}</span>`, { t: i ? 1.5 : .05, o: i ? 2.4 : 1.42, c: 'g c', w: 960, s: 'font-size:150px' })).join('');
page(`course-${num}`, { D, couv: 1, fond: J, css, sfx, corps: `<div style="position:absolute;left:0;top:0;${aC}"><svg width="1080" height="${FIN + 900}" style="position:absolute;left:0;top:0"><rect x="${X0}" y="-300" width="1000" height="${FIN + 1300}" fill="#fff" fill-opacity=".38"/><path d="M${X0 - 4}-300V${FIN + 1000}M${X1 + 4}-300V${FIN + 1000}" stroke="${N}" stroke-width="8"/><rect x="${X0}" y="${FIN}" width="1000" height="80" fill="#fff"/>${dam}${plots.map((p) => plus(...p)).join('')}${murs.map(reg).join('')}${rotors.map(rot).join('')}</svg>${boules}</div>${decompte}${tete}${fin}` });
