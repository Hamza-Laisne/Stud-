// Fabrique la page d'un film : voix, sous-titres mot à mot, bruitages, scènes. Utilisé par generer-pari.js, generer-lune.js…
const fs = require('fs'), path = require('path'), ici = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8');
module.exports = ({ nom, sortie, titre, D, couv, C, K = {}, sfx, mots: CH = {}, suites = [] }) => {
  const mots = JSON.parse(ici(nom + '-mots.json')), sous = [];
  for (const n of Object.keys(C)) {
    const k = K[n] || 1, L = [];
    for (const [w, a] of mots[n]) {
      if (/^\[|\]$/.test(w)) continue;
      if (/^[?!:]+$/.test(w)) { L[L.length - 1][0] += '\u00a0' + w; continue; }
      L.push([w, C[n] + a / k]);
    }
    for (const [s, r] of suites) { const q = s.split(' '); for (let i = 0; i + q.length <= L.length; i++) if (q.every((x, j) => L[i + j][0] === x)) L.splice(i, q.length, [r, L[i][1]]); }
    L.forEach((m) => { const [w, ...p] = m[0].split('\u00a0'); if (CH[w]) m[0] = [CH[w], ...p].join('\u00a0'); });
    let g = []; const pose = () => { if (g.length) sous.push({ a: g[0][1] - .04, m: g }); g = []; };
    for (const m of L) { if (g.length && [...g, m].map((x) => x[0]).join(' ').length > 19) pose(); g.push(m); if (/[.,!?…:]$/.test(m[0])) pose(); }
    pose(); sous.at(-1).z = C[n] + mots[n].at(-1)[2] / k + .1;
  }
  sous.sort((a, b) => a.a - b.a).forEach((s, i) => { const n = sous[i + 1]; s.z = Math.min(s.z || 1e9, n ? n.a : D); });
  const voix = Object.entries(C).map(([n, t]) => [`../audio/voix-${nom}-${n}.mp3`, t]);
  fs.writeFileSync(path.join(__dirname, `../videos/src/${sortie}.html`), `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${sortie}</title>
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Patrick+Hand&display=block" rel="stylesheet">
<style>*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;position:relative;background:#ffe39a}#v{position:absolute;left:-120px;top:-120px}
.logo{position:absolute;left:70px;top:166px;height:84px;animation:tout ${D}s linear}#etiq{position:absolute;right:66px;top:164px;font:700 52px/1 Fredoka;color:#33222b;background:#fff;border:6px solid #33222b;border-radius:24px;padding:14px 26px 18px}@keyframes tout{from{opacity:1}to{opacity:.999}}
.amorce{position:absolute;opacity:0;font:600 9px 'Patrick Hand'}</style></head>
<body data-duration="${D}" data-cover="${couv}" data-voix='${JSON.stringify(voix)}' data-sfx='${JSON.stringify(sfx.map(([t, n, g = .6, h = 1]) => [+t.toFixed(3), n, +g.toFixed(2), +h.toFixed(2)]))}'>
<svg id="v" width="1320" height="2300" viewBox="-120 -120 1320 2300"></svg><img class="logo" src="../../../brand/logo-stud-plus-sur-jaune.svg" alt="Stud+"><div id="etiq">${titre}</div><i class="amorce">craie</i>
<script>{const D=${D},C=${JSON.stringify(C)},K=${JSON.stringify(K)},LEVRES=${ici(nom + '-levres.json')},SOUS=${JSON.stringify(sous)};
${ici('persos.js').replace(/module\.exports[^\n]*/, '')}
${ici('film-lib.js')}
${ici(nom + '-scenes.js')}
${ici('film-moteur.js')}
rendre(${couv})}</script></body></html>`);
  console.log(sortie, D, 's');
};
