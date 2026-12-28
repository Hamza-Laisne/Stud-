// « Le pari du prof » (paradoxe des anniversaires). node outils/generer-pari.js
const fs = require('fs'), path = require('path'), ici = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8');
const D = 50.3, C = { p1: .2, g1: 7.45, b1: 9.5, n1: 13.75, n2: 25.65, b2: 35.9, g2: 38.2, p2: 40.6, b3: 43.5, n3: 46.6 };
const mots = JSON.parse(ici('pari-mots.json')), CH = { 'vingt-deux': '22', 'vingt-trois': '23', 'dix-neuf,': '19,', quatorze: '14' };
const sous = [];
for (const n of Object.keys(C)) {
  const k = n === 'n1' || n === 'n2' ? .95 : 1; let L = [];
  for (const [w, a] of mots[n]) {
    if (/^\[|\]$/.test(w)) continue;
    if (/^[?!]+$/.test(w)) { L[L.length - 1][0] += '\u00a0' + w; continue; }
    L.push([CH[w] || w, C[n] + a / k]);
  }
  const fus = (suite, r) => { for (let i = 0; i + suite.length <= L.length; i++) if (suite.every((s, j) => L[i + j][0] === s)) L.splice(i, suite.length, [r, L[i][1]]); };
  fus(['deux', 'cent', 'cinquante-trois'], '253'); fus(['vingt', 'et', 'un'], '21'); L.forEach((m) => { if (m[0] === 'vingt,') m[0] = '20,'; });
  const fin = C[n] + mots[n].at(-1)[2] / k; let g = [];
  const pose = () => { if (g.length) sous.push({ a: g[0][1] - .04, m: g }); g = []; };
  for (const m of L) { if (g.length && [...g, m].map((x) => x[0]).join(' ').length > 19) pose(); g.push(m); if (/[.,!?…]$/.test(m[0])) pose(); }
  pose(); sous.at(-1).z = fin + .1;
}
sous.sort((a, b) => a.a - b.a).forEach((s, i) => { const n = sous[i + 1]; s.z = Math.min(s.z || 1e9, n ? n.a : D); });
const n1 = (s) => C.n1 + s / .95, n2 = (s) => C.n2 + s / .95;
const sfx = [[C.p1 + 3.4, 'ding', .5], [C.p1 + 4.45, 'whoosh', .5], [C.p1 + 6.1, 'boing', .8], [7.5, 'joie', 1], [9.45, 'whoosh', .6], [13.2, 'disque', 1], [14.75, 'whoosh', .9],
  [n1(2.64), 'boing', .7, 1.2], ...Array.from({ length: 22 }, (_, i) => [n1(3.7) + i * 1.75 / 22, 'pop', .3, .8 + i * .035]), [n1(5.76), 'ding', .5], [n1(6.9), 'boing', .7, 1.35], ...Array.from({ length: 21 }, (_, i) => [n1(6.9) + .55 + i * 1.25 / 21, 'pop', .25, .85 + i * .035]), [n1(8.95), 'boing', .5, 1.5], [n1(9.66), 'boing', .5, 1.65],
  ...Array.from({ length: 20 }, (_, i) => [n1(10.65) + i * .07, 'tick', .22, 1 + i * .05]), [n2(1.28), 'ding', 1], [28.4, 'whoosh', .8], ...Array.from({ length: 12 }, (_, i) => [28.8 + i * .2, 'tick', .2]), [n2(4), 'pop', .6], [31.85, 'whoosh', .4], [32.25, 'pop', .4], [32.47, 'pop', .4, 1.1], [32.7, 'pop', .4, 1.2], [n2(7.92), 'ding', 1, 1.1],
  [35.55, 'whoosh', .8], [C.b2 + 1.3, 'pop', .8], [C.g2 + .05, 'boing', .7, 1.2], [C.g2 + 1.36, 'ding', 1, 1.2], [C.g2 + 1.4, 'joie', .55, 1.1], [40.3, 'whoosh', .9], [C.p2 + 1.55, 'dun', 1], [43.3, 'whoosh', .8], [43.75, 'deception', .8], [44.75, 'trombone', 1], ...[0, 1, 2].map((i) => [43.95 + i * .14, 'pop', .5, .7]), [46.3, 'whoosh', .8], [C.n3 + .3, 'pop', .6], [C.n3 + 1.75, 'ding', .6, 1.2]];
const voix = Object.entries(C).map(([n, t]) => [`../audio/voix-pari-${n}.mp3`, t]);
const persos = ici('persos.js').replace(/module\.exports[^\n]*/, '');
fs.writeFileSync(path.join(__dirname, '../videos/src/pari-prof.html'), `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>pari-prof</title>
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Patrick+Hand&display=block" rel="stylesheet">
<style>*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;position:relative;background:#ffe39a}#v{position:absolute;left:-120px;top:-120px}
.logo{position:absolute;left:70px;top:166px;height:84px;animation:tout ${D}s linear}#etiq{position:absolute;right:66px;top:164px;font:700 52px/1 Fredoka;color:#33222b;background:#fff;border:6px solid #33222b;border-radius:24px;padding:14px 26px 18px}@keyframes tout{from{opacity:1}to{opacity:.999}}
.amorce{position:absolute;opacity:0;font:600 9px 'Patrick Hand'}</style></head>
<body data-duration="${D}" data-cover="7" data-voix='${JSON.stringify(voix)}' data-sfx='${JSON.stringify(sfx.map(([t, n, g = .6, h = 1]) => [+t.toFixed(3), n, +g.toFixed(2), +h.toFixed(2)]))}'>
<svg id="v" width="1320" height="2300" viewBox="-120 -120 1320 2300"></svg><img class="logo" src="../../../brand/logo-stud-plus-sur-jaune.svg" alt="Stud+"><div id="etiq">Le pari du prof</div><i class="amorce">craie</i>
<script>{const D=${D},LEVRES=${ici('pari-levres.json')},SOUS=${JSON.stringify(sous)};
${persos}
${ici('pari-scenes.js')}
rendre(7)}</script></body></html>`);
console.log(sous.map((s) => s.a.toFixed(1) + ' ' + s.m.map((m) => m[0]).join(' ')).join(' | '));
