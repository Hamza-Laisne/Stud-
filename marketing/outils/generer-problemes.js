// Petits problèmes où presque tout le monde se trompe : pizzas, vélo, balle.
// node outils/generer-problemes.js, puis CRF=23 node outils/exporter-videos.js probleme-
// Les instants des réponses sont ceux des mots dans la voix d'origine ; W() ajoute les pauses et le ralenti (problemes-pauses.json).
const fs = require('fs'), path = require('path');
const { tempo, pauses } = JSON.parse(fs.readFileSync(path.join(__dirname, 'problemes-pauses.json'), 'utf8'));
const N = '#0a0f1f', J = '#ffc531', RO = '#e5322d';
let css = '', nk = 0, D = 0;
// Élément posé en (x, y), qui apparaît à t et disparaît à o.
const el = (x, y, h, { t = null, o = null, c = '', s = '', w = null } = {}) => `<div class="e ${c}" style="left:${x}px;top:${y}px;${w ? `width:${w}px;` : ''}${s}${t !== null || o !== null ? `;animation:${[t !== null && `in .4s ${t.toFixed(2)}s cubic-bezier(.2,.9,.3,1.3) both`, o !== null && `out .25s ${o.toFixed(2)}s forwards`].filter(Boolean)}` : ''}">${h}</div>`;
// Mouvement par étapes : [instant, style css, courbe jusqu'à l'étape suivante].
const kf = (pts) => { const n = 'k' + nk++; css += `@keyframes ${n}{${pts.map(([t, s, e]) => `${(100 * t / D).toFixed(3)}%{${s};animation-timing-function:${e || 'cubic-bezier(.45,0,.2,1)'}}`).join('')}${(100).toFixed(0)}%{${pts[pts.length - 1][1]}}}`; return `animation:${n} ${D}s linear both`; };
const mv = (h, pts, c = '', s = '') => `<div class="z ${c}" style="${s}${kf(pts)}">${h}</div>`;
const T = (x, y, k = 1, o = 1, r = 0) => `transform:translate(${x}px,${y}px) rotate(${r}deg) scale(${k});opacity:${o}`;
const raye = (x, y, w, t, o) => el(x, y, `<svg width="${w}" height="40"><path d="M6 30L${w - 6} 10" stroke="${RO}" stroke-width="14" stroke-linecap="round" pathLength="100" stroke-dasharray="100 200" style="animation:tr .3s ${t.toFixed(2)}s both"/></svg>`, { o });
function page(nom, { fond, qf, rf, titre, corps, couv, sons, extra = '', fin }) {
  const q = qf / tempo, m = q + .2, R = m + 4.1, W = (t) => R + (t + pauses[nom + '-r'].reduce((a, [c, p]) => a + (t > c ? p : 0), 0)) / tempo;
  css = ''; nk = 0; const F = fin ? +(R + fin.t + .35).toFixed(2) : 0; D = +(fin ? F + 4.9 : W(rf) + 1).toFixed(1);
  const Q = (t) => .02 + t / tempo, c = corps(W, Q, R, m) + (fin ? fin.h(F) : '');
  const sfx = [[.02, 'pop', 1, .8], ...[0, 1, 2, 3].map((i) => [+(m + i).toFixed(2), 'tick', 1, 1]), ...[...sons(W, Q), ...(fin ? [[F - .05, 'whoosh', .8], [F + .45, 'ding', .7], [F + 1.95]] : [])].map(([t, n = 'pop', g = .6]) => [+t.toFixed(2), n, g, 1])];
  fs.writeFileSync(path.join(__dirname, `../videos/src/probleme-${{ pizza: 'pizzas' }[nom] || nom}.html`), `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${nom}</title>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600..800&family=Inter:wght@500..800&display=swap" rel="stylesheet">
<style>*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;position:relative;background:${fond};color:${N};font:700 56px/1.2 Inter}
.e,.z{position:absolute;white-space:nowrap}.z{left:0;top:0;transform-origin:0 0}.logo{position:absolute;left:60px;top:176px;height:88px}svg{display:block;overflow:visible}
h1{position:absolute;left:60px;top:300px;width:960px;font:800 78px/1.06 'Bricolage Grotesque';letter-spacing:-.035em}
.p{background:#fff;border:6px solid ${N};border-radius:24px;box-shadow:9px 9px 0 ${N};padding:12px 28px 14px}.j{background:${J}}
.g{font:800 84px/1.1 'Bricolage Grotesque';letter-spacing:-.03em}.c{text-align:center}
@keyframes in{from{opacity:0;transform:translateY(34px) scale(.9)}}@keyframes out{to{opacity:0}}@keyframes tr{from{stroke-dashoffset:101}to{stroke-dashoffset:0}}@keyframes mi{to{transform:scaleX(0)}}
.m{position:absolute;left:60px;top:1680px;width:900px;height:44px;border:6px solid ${N};border-radius:22px;overflow:hidden;background:#fff;animation:in .2s ${m}s both,out .15s ${R - .1}s forwards}.m i{display:block;height:100%;background:${fond === J ? N : J};transform-origin:0 0;animation:mi 4s ${m}s linear both}${extra}${css}</style></head>
<body data-duration="${D}" data-cover="${couv}" data-sfx='${JSON.stringify(sfx)}' data-voix='${JSON.stringify([[`../audio/voix-pb2-${nom}-q.mp3`, .02], [`../audio/voix-pb2-${nom}-r${fin.r}.mp3`, +R.toFixed(2)], [`../audio/voix-pb2-${fin.v || 'fin'}.mp3`, F + .45]])}'>
<img class="logo" src="../../../brand/logo-stud-plus-sur-jaune.svg" alt="Stud+"><h1>${titre}</h1><div class="m"><i></i></div>${c}</body></html>`);
  console.log(nom, D, 's, réponse à', R.toFixed(2));
}

// Écran de fin commun : la réponse en grand, un dessin qui bouge, la question pour les commentaires.
const ecranFin = (F, fond, gros, taille, dessin, question) => `<div class="z" style="left:-120px;top:-120px;width:1320px;height:2160px;overflow:hidden;background:${fond};${kf([[0, 'transform:translateX(1400px)'], [F, 'transform:translateX(1400px)'], [F + .45, 'transform:translateX(0)']])}"><div style="position:absolute;left:120px;top:120px;width:1080px;height:1920px">`
  + `<img class="logo" src="../../../brand/logo-stud-plus-sur-jaune.svg" alt="Stud+">` + el(60, 400, gros, { t: F + .4, c: 'g c', w: 960, s: `font-size:${taille}px` }) + dessin
  + el(60, 1290, question, { t: F + .9, c: 'g c', w: 960, s: 'font-size:88px' }) + el(60, 1430, '<span class="p j" style="display:inline-block;font-size:60px">Dis-le en commentaire</span>', { t: F + 2, c: 'c', w: 960 }) + '</div></div>';
// — Pizzas, à l'échelle (20 et 30 cm de diamètre)
const pizza = (g) => { let s = ''; for (let i = 0; i < g; i++) { const a = i * 2.4, d = 225 * Math.sqrt((i + .4) / g); s += `<circle cx="${(300 + d * Math.cos(a)).toFixed(0)}" cy="${(300 + d * Math.sin(a)).toFixed(0)}" r="${g > 9 ? 27 : 40}" fill="#d8402f" stroke="${N}" stroke-width="${g > 9 ? 5 : 7}"/>`; } return `<svg viewBox="0 0 600 600" width="600" height="600"><circle cx="300" cy="300" r="293" fill="#e39a45" stroke="${N}" stroke-width="${g > 9 ? 8 : 12}"/><circle cx="300" cy="300" r="256" fill="#ffd257"/>${s}</svg>`; };
const fleche = (x1, l, coul, t, o) => { const a = l * 3.2, L = 592 - x1, i = (d, w, c) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`, d = `M${x1 + 6} 300H586M${586 - a} ${300 - a}L586 300L${586 - a} ${300 + a}` + (x1 < 100 ? `M${x1 + 6 + a} ${300 - a}L${x1 + 6} 300L${x1 + 6 + a} ${300 + a}` : `M${x1 + 6} ${300 - a}V${300 + a}`);
  return `<div class="z" style="animation:ba .6s ${t.toFixed(2)}s cubic-bezier(.3,0,.2,1) both${o ? `,out .25s ${o.toFixed(2)}s forwards` : ''}"><svg viewBox="0 0 600 600" width="600" height="600">${i(d, l * 2.6, '#fff')}${i(d, l, coul)}</svg></div>`; };
const aire = (t, o) => `<div class="z" style="animation:out .4s ${o.toFixed(2)}s forwards"><svg viewBox="0 0 600 600" width="600" height="600"><circle cx="300" cy="300" r="147" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="293" pathLength="100" stroke-dasharray="100 200" transform="rotate(-90 300 300)" style="animation:tr 2.4s ${t.toFixed(2)}s cubic-bezier(.4,0,.4,1) both"/></svg></div>`;
const finPizza = (F) => ecranFin(F, '#fff', 'La grande !', 170, mv(`<div style="width:600px;height:600px;transform-origin:50% 50%;${kf([[0, 'transform:rotate(-500deg)'], [F + .3, 'transform:rotate(-500deg)', 'cubic-bezier(.2,.7,.3,1)'], [F + 1.6, 'transform:rotate(0)', 'linear'], [D, 'transform:rotate(70deg)']])}">${pizza(16)}</div>`, [[0, T(-700, 640)], [F + .3, T(-700, 640), 'cubic-bezier(.2,.7,.3,1)'], [F + 1.6, T(240, 640)]]), 'T’avais choisi quoi&nbsp;?');
page('pizza', { fin: { r: 2, t: 40.3, v: 'fin-choix', h: finPizza }, fond: '#fff', qf: 6.32, rf: 34.56, couv: 6.2, titre: 'Même prix :<br>tu prends quoi&nbsp;?',
  extra: '@keyframes ba{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 -5% 0 -5%)}}',
  sons: (W, Q) => [[Q(1.1)], [Q(1.7)], [Q(3.4)], [W(.2), 'ding', .7], [W(1.5), 'whoosh', .7], [W(3.3)], [W(5.6)], [W(8.2), 'whoosh', .5], [W(11.1)], [W(13.1), 'whoosh', .6], [W(14.5)], [W(17)], [W(19.1)], [W(20)], [W(21.3), 'whoosh', .7], [W(22.6)], [W(24.7)], [W(25.7)], [W(28)], [W(30.4)], [W(32.6), 'ding', .8]],
  corps: (W, Q, R, m) => {
    const saut = (ts, pas = 1.09) => kf([[0, 'transform:scale(1)'], ...ts.flatMap((t) => [[t, 'transform:scale(1)'], [t + .16, `transform:scale(${pas})`], [t + .42, 'transform:scale(1)']])]);
    const corps1 = (g, ts, plus, sens = 1) => `<div style="position:relative;width:600px;height:600px;transform-origin:50% 50%;${saut(ts)}"><div style="transform-origin:50% 50%;${kf([[0, 'transform:rotate(0)', 'linear'], [D, `transform:rotate(${sens * 95}deg)`]])}">${pizza(g)}</div>${plus}</div>`;
    const z = W(1.5), d = W(13), cm = (x, y, txt, t) => el(x, y, txt, { t, o: z, c: 'p', s: 'font-size:44px;padding:8px 20px 10px' });
    return mv(corps1(8, [Q(1.1), W(17)], fleche(8, 13, N, Q(1.7), W(5.5)) + aire(W(9.7), W(13)) + fleche(300, 13, RO, W(5.5)).replace('class="z"', 'class="z"')), [[0, T(60, 520, .667)], [z, T(60, 520, .667)], [z + .8, T(165, 560, 1.15)], [d, T(165, 560, 1.15)], [d + .8, T(60, 690, .4)]])
      + mv(corps1(8, [Q(1.25), W(19.5)], fleche(8, 13, N, Q(1.9), z), -1), [[0, T(500, 520, .667)], [z, T(500, 520, .667)], [z + .4, T(620, 520, .667, 0)], [W(19), T(420, 690, .4, 0)], [W(19) + .4, T(330, 690, .4)]])
      + mv(corps1(16, [Q(3.4), W(.15), W(32.6), W(32.6) + .5], fleche(8, 9, N, Q(4.1), z) + fleche(8, 12, N, W(22.5), W(24.6)) + fleche(300, 12, RO, W(24.6)), -1), [[0, T(205, 1010)], [z, T(205, 1010)], [z + .5, T(205, 1500, 1, 0)], [W(21.2), T(1100, 1130, .6, 0)], [W(21.2) + .05, T(1100, 1130, .6)], [W(21.2) + .8, T(60, 1130, .6)]])
      + cm(165, 745, '20 cm', Q(1.8)) + cm(605, 745, '20 cm', Q(2)) + cm(410, 1335, '30 cm', Q(4.1)) + el(60, 1000, 'ou', { t: Q(3), o: z, c: 'g' })
      + el(165, 1290, 'diamètre : <b>20 cm</b>', { t: W(3.3), o: W(9.7), c: 'g', s: 'font-size:72px' }) + el(165, 1400, `<span style="color:${RO}">rayon : 20 ÷ 2 = 10 cm</span>`, { t: W(5.9), o: W(9.7), c: 'g', s: 'font-size:72px' })
      + el(165, 1290, 'La surface, c’est tout ça.', { t: W(10), o: W(13), s: 'font-size:52px' })
      + mv('<div class="p j" style="font-size:52px">Surface = π × rayon × rayon</div>', [[0, T(120, 1420, 1, 0)], [W(11), T(120, 1440, .9, 0)], [W(11) + .35, T(120, 1400)], [d, T(120, 1400)], [d + .8, T(60, 520)]])
      + el(620, 690, `<span style="color:${RO}">rayon 10 cm</span>`, { t: W(13.7), s: 'font-size:46px' }) + el(620, 760, 'π × 10 × 10', { t: W(14.56), s: 'font-size:52px' }) + el(620, 830, '≈ 314 cm²', { t: W(17), s: 'font-size:52px' })
      + el(60, 965, '2 × 314 = <b>628 cm²</b>', { t: W(20), s: 'font-size:66px' }) + el(60, 1080, `<div style="width:900px;height:6px;background:${N}"></div>`, { t: W(21.3) })
      + el(460, 1140, 'diamètre 30 cm', { t: W(22.6), s: 'font-size:46px' }) + el(460, 1210, `<span style="color:${RO}">rayon 30 ÷ 2 = 15 cm</span>`, { t: W(24.7), s: 'font-size:46px' }) + el(460, 1285, 'π × 15 × 15', { t: W(25.64), s: 'font-size:56px' }) + el(460, 1370, '≈ <b>707 cm²</b>', { t: W(28), s: 'font-size:66px' })
      + el(60, 1540, '707 &gt; 628', { t: W(30.4), c: 'g', s: 'font-size:76px' }) + el(480, 1530, 'La grande gagne !', { t: W(32.6), c: 'p j', s: 'font-size:52px' }); } });

// — Vélo
const roue = (x) => `<circle cx="${x}" cy="126" r="36" fill="#fff"/><path d="M${x} 94V158M${x - 32} 126H${x + 32}" stroke-width="4" style="transform-origin:${x}px 126px;ROUE"/>`;
const velo = (r) => `<svg viewBox="0 0 200 170" width="200" height="170" fill="none" stroke="${N}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">${(roue(42) + roue(158)).replace(/ROUE/g, r)}<path d="M42 126L74 74H132L96 126ZM74 74L96 126M66 62H86M158 126L126 60H146"/><path d="M76 60L104 22L132 58" stroke="#1e4bff" stroke-width="18"/><path d="M78 60L112 88L96 122" stroke-width="13"/><circle cx="116" cy="4" r="16" fill="${RO}"/></svg>`;
const heures = (W) => ({ a1: W(10.3), h: (W(14.35) - W(10.3)) / 3, d1: W(15.4) });
// Fin du vélo : la réponse en grand, le cycliste qui roule, la question pour les commentaires.
const finVelo = (F) => `<div class="z" style="left:-120px;top:-120px;width:1320px;height:2160px;overflow:hidden;background:${J};${kf([[0, 'transform:translateX(1400px)'], [F, 'transform:translateX(1400px)'], [F + .45, 'transform:translateX(0)']])}"><div style="position:absolute;left:120px;top:120px;width:1080px;height:1920px">`
  + `<img class="logo" src="../../../brand/logo-stud-plus-sur-jaune.svg" alt="Stud+">` + el(60, 400, '15 km/h', { t: F + .4, c: 'g c', w: 960, s: 'font-size:225px' })
  + el(-120, 1080, `<svg width="1320" height="20"><path d="M0 6H1320" stroke="${N}" stroke-width="12"/><path d="M0 44H1320" stroke="#fff" stroke-width="12" stroke-dasharray="90 70" style="${kf([[0, 'stroke-dashoffset:0'], [F, 'stroke-dashoffset:0', 'linear'], [D, 'stroke-dashoffset:3200']])}"/></svg>`)
  + mv(velo(kf([[0, 'transform:rotate(0)'], [F, 'transform:rotate(0)', 'linear'], [D, 'transform:rotate(2600deg)']])), [[0, T(-420, 757, 2)], [F + .3, T(-420, 757, 2), 'cubic-bezier(.2,.7,.3,1)'], [F + 1.5, T(330, 757, 2), 'cubic-bezier(.4,0,.6,1)'], [F + 3, T(365, 757, 2), 'cubic-bezier(.4,0,.6,1)'], [D, T(340, 757, 2)]])
  + el(60, 1230, 'T’avais dit combien&nbsp;?', { t: F + .9, c: 'g c', w: 960, s: 'font-size:88px' }) + el(60, 1385, '<span class="p" style="display:inline-block;font-size:60px">Dis-le en commentaire</span>', { t: F + 2, c: 'c', w: 960 }) + '</div></div>';
page('velo', { fin: { r: 5, t: 35.78, h: finVelo }, fond: J, qf: 7.36, rf: 29.84, couv: 6.5, titre: 'Ta vitesse moyenne,<br>c’est combien&nbsp;?',
  extra: `.b{border:6px solid ${N};width:225px;height:112px;display:grid;place-items:center;font-size:46px;position:relative;overflow:hidden}.b i{position:absolute;inset:0;transform-origin:0 0}.b b{position:relative}.e.b{position:absolute}`,
  sons: (W, Q) => [[Q(1.5)], [Q(4.4)], [W(.35)], [W(1.1), 'whoosh', .6], [W(1.8)], [W(2.85), 'ding', .8], [W(5)], [W(6.5)], [W(8.1)], ...[1, 2, 3].map((i) => [heures(W).a1 + i * heures(W).h]), [heures(W).d1 + heures(W).h], [W(18.2)], [W(21)], [W(24)], [W(27.6), 'ding', .8]],
  corps: (W, Q, R) => {
    const u = (a) => T(80 + 250 * a, 791 - 157 * a, 1, 1, -32), v = (a) => T(500 + 300 * a, 622 + 188 * a, 1, 1, 32), sommet = T(420, 592);
    // Allure constante : 1 h dure toujours h secondes ; la montée (3 h) et la descente (1 h) sont donc à l'échelle.
    const { a1, h, d1 } = heures(W), a4 = a1 + 3 * h, d2 = d1 + h, lin = 'linear', vide = (s) => s.replace('opacity:1', 'opacity:0');
    const trajet = (t0, t1, t2, t3) => [[t0, u(0), lin], [t0 + .75 * (t1 - t0), u(1), lin], [t1, sommet, lin], [t2, sommet, lin], [t2 + .19 * (t3 - t2), v(0), lin], [t3, v(1), lin]];
    const pos = kf([[0, u(0), lin], ...trajet(.7, 3.6, 3.6, 4.57), [W(7.4), v(1)], [W(7.4) + .3, vide(v(1)), 'steps(1)'], [W(8), vide(u(0))], [W(8) + .4, u(0), lin], ...trajet(a1, a4, d1, d2)]);
    const rr = (g) => `transform:rotate(${g}deg)`, r = kf([[0, rr(0), lin], [.7, rr(0), lin], [3.6, rr(627), lin], [4.57, rr(1326), lin], [a1, rr(1326), lin], [a4, rr(1953), lin], [d1, rr(1953), lin], [d2, rr(2652), lin]]);
    const plein = (t, t2, c) => `<i style="background:${c};animation:pl ${(t2 - t).toFixed(2)}s ${t.toFixed(2)}s linear both"></i>`;
    const blocs = [[a1, a1 + h, '#fff'], [a1 + h, a1 + 2 * h, '#fff'], [a1 + 2 * h, a4, '#fff'], [d1, d2, '#8fb4ff']].map(([t, t2, c], i) => el(60 + i * 219, 1080, `${plein(t, t2, c)}<b style="animation:in .3s ${(t2 - .1).toFixed(2)}s both">1 h</b>`, { t: W(9.6) + i * .08, c: 'b' })).join('');
    const f = W(3.72), b = W(7.3);
    css += '@keyframes pl{from{transform:scaleX(0)}}';
    return el(0, 746, `<svg width="1080" height="280"><path d="M40 272L520 -26L1000 272Z" fill="#fff" stroke="${N}" stroke-width="8" stroke-linejoin="round"/></svg>`)
      + mv(velo(r), [[0, u(0)]], '', '').replace(/animation:k\d+ [\d.]+s linear both(?=">)/, 'transform-origin:100px 162px;' + pos)
      + el(60, 500, '↗ 10 km/h', { t: Q(1.5), c: 'p' }) + el(690, 500, '↘ 30 km/h', { t: Q(4.4), c: 'p' })
      + el(60, 1200, '? km/h', { c: 'g c', w: 960, s: 'font-size:150px', o: R })
      + el(60, 1090, '20 km/h', { t: W(.35), o: f, c: 'g c', w: 960, s: 'font-size:130px' }) + raye(270, 1150, 540, W(1.1), f) + el(715, 1235, `<div style="transform:rotate(-7deg);background:${RO};color:#fff" class="p">FAUX !</div>`, { t: W(1.8), o: f })
      + el(60, 1370, '15 km/h', { t: W(2.85), o: f, c: 'g c', w: 960, s: 'font-size:160px' })
      + el(60, 1100, 'Temps pour monter', { t: W(3.9), o: b }) + el(60, 1185, `<div class="b" style="width:876px;overflow:hidden">${plein(W(4.9), W(6.2), '#fff')}</div>`, { t: W(4.3), o: b })
      + el(60, 1340, 'Temps pour descendre', { t: W(6.1), o: b }) + el(60, 1425, `<div class="b" style="width:292px">${plein(W(6.4), W(6.85), '#8fb4ff')}</div>`, { t: W(6.2), o: b })
      + el(345, 925, '30 km', { t: W(8.1), s: 'font-size:52px' }) + el(560, 925, '30 km', { t: W(8.5), s: 'font-size:52px' })
      + blocs + el(60, 1203, 'montée : 3 h', { t: W(13.6), w: 663, c: 'c', s: 'font-size:44px' }) + el(700, 1203, 'descente : 1 h', { t: W(16.5), w: 260, c: 'c', s: 'font-size:38px;padding-top:5px' })
      + el(60, 1295, '30 + 30 = <b>60 km</b>', { t: W(18.2) }) + el(560, 1295, '3 + 1 = <b>4 h</b>', { t: W(21) })
      + el(60, 1390, 'moyenne = distance ÷ temps', { t: W(24), s: 'font-size:50px' })
      + el(60, 1480, '60 ÷ 4 = 15 km/h', { t: W(26), c: 'p g' }); } });

// — Raquette et balle
const raq = (k) => `<svg viewBox="0 0 200 420" width="${200 * k}" height="${420 * k}" stroke="${N}" stroke-linecap="round"><ellipse cx="100" cy="125" rx="84" ry="112" fill="#fff" stroke-width="22"/><ellipse cx="100" cy="125" rx="84" ry="112" fill="none" stroke="${RO}" stroke-width="9"/><path d="M60 34V216M100 20V230M140 34V216M24 85H176M18 125H182M24 165H176" stroke-width="4"/><path d="M62 226L100 290L138 226" fill="none" stroke-width="14"/><path d="M100 290V400" stroke-width="32"/><path d="M100 306V398" stroke="#1e4bff" stroke-width="18"/></svg>`;
const bal = (k) => `<svg viewBox="0 0 100 100" width="${100 * k}" height="${100 * k}" stroke="${N}" stroke-width="6" fill="none"><circle cx="50" cy="50" r="45" fill="#cfe83a"/><path d="M17 20C40 38 40 62 17 80M83 20C60 38 60 62 83 80" stroke="#fff" stroke-width="7"/></svg>`;
// La raquette tape la balle vers le haut, trois fois.
const finBalle = (F) => { const c = [0, 1, 2, 3, 4].map((i) => F + 1 + i * .95), haut = 'cubic-bezier(.15,.6,.45,1)', bas = 'cubic-bezier(.55,0,.85,.4)';
  return ecranFin(F, '#fff', '0,50 €', 225, `<div class="z" style="left:300px;top:890px;transform-origin:20px 380px;${kf([[0, 'transform:rotate(62deg)'], ...c.flatMap((t) => [[t - .14, 'transform:rotate(62deg)'], [t, 'transform:rotate(52deg)'], [t + .25, 'transform:rotate(62deg)']])])}">${raq(1)}</div>`.replace('left:300px;top:890px', 'left:300px;top:760px')
    + mv(bal(1.5), [[0, T(560, 560, 1, 0)], [F + .5, T(560, 660, 1, 1), bas], ...c.flatMap((t) => [[t, T(560, 850), haut], [t + .475, T(560, 660), bas]])].filter(([t]) => t < D)), 'T’avais dit combien&nbsp;?'); };
page('balle', { fin: { r: 2, t: 38.1, h: finBalle }, fond: '#fff', qf: 5.92, rf: 32.24, couv: 5.9, titre: 'Combien coûte<br>la balle&nbsp;?',
  extra: `.k{border:6px solid ${N};height:130px;display:grid;place-items:center;border-radius:14px;background:#fff}.k.j{background:${J}}`,
  sons: (W, Q) => [[Q(.3)], [Q(.8)], [Q(1.4)], [Q(2.4)], [W(.5)], [W(1.25), 'whoosh', .6], [W(3.6)], [W(5.5)], [W(7.6)], [W(9.4)], [W(12.5)], [W(13.4)], [W(15.3)], [W(16.7)], [W(18), 'whoosh', .8], [W(19.5)], [W(21.5), 'whoosh', .5], [W(23.6)], [W(25.1), 'ding', .8], [W(27.2)], [W(28.8)], [W(30.7), 'ding', .7]],
  corps: (W, Q, R) => {
    const x1 = W(2.7), x2 = W(10.1), bond = (t) => [[t, T(385, 645), 'cubic-bezier(.2,.6,.4,1)'], [t + .28, T(385, 520), 'cubic-bezier(.6,0,.8,.4)'], [t + .56, T(385, 645), 'cubic-bezier(.2,.6,.4,1)'], [t + .74, T(385, 600), 'cubic-bezier(.6,0,.8,.4)'], [t + .92, T(385, 645)]];
    const rot = (t) => [[t, 'transform:rotate(0)'], [t + .18, 'transform:rotate(-13deg)'], [t + .42, 'transform:rotate(9deg)'], [t + .7, 'transform:rotate(0)']];
    const part = W(17.9), dep = W(21.4);
    return el(70, 520, `<div style="transform-origin:50% 90%;${kf([[0, 'transform:rotate(0)'], ...rot(Q(.25)), ...rot(Q(2.4))])}">${raq(.86)}</div>`) + el(275, 640, '+', { c: 'g', s: 'font-size:110px' }) + mv(bal(1.3), [[0, T(385, 645)], ...bond(Q(.7)), ...bond(Q(4.9))]) + el(560, 640, '=', { c: 'g', s: 'font-size:110px' }) + el(680, 635, '11 €', { t: Q(1.4), c: 'p j g', s: 'font-size:104px' })
      + el(60, 945, raq(.36), { t: Q(2.3) }) + el(160, 985, 'coûte <span style="background:#ffc531;padding:0 14px;border-radius:12px">10 € de plus</span> que', { t: Q(2.7) }) + el(855, 975, bal(.9), { t: Q(4.1) })
      + el(60, 1230, '? €', { c: 'g c', w: 900, s: 'font-size:190px', o: R })
      + el(60, 1200, '1 € ?', { t: W(.45), o: x1, c: 'g c', w: 900, s: 'font-size:180px' }) + raye(290, 1290, 440, W(1.25), x1) + el(690, 1390, `<div style="transform:rotate(-7deg);background:${RO};color:#fff" class="p">Eh non !</div>`, { t: W(1.35), o: x1 })
      + el(75, 1170, bal(.9), { t: W(3.5), o: x2 }) + el(200, 1180, '1 €', { t: W(4), o: x2 }) + el(75, 1290, raq(.36), { t: W(4.9), o: x2 }) + el(200, 1330, '1 + 10 = 11 €', { t: W(5.55), o: x2 })
      + el(75, 1470, 'Total : 11 + 1 = 12 €', { t: W(7.6), o: x2, c: 'g', s: 'font-size:70px' }) + el(700, 1330, `<div style="transform:rotate(-6deg);background:${RO};color:#fff" class="p">Trop !</div>`, { t: W(9.35), o: x2 })
      + el(60, 1150, raq(.3), { t: W(11.4), o: dep }) + el(150, 1150, bal(.8), { t: W(12.45), c: 'k', w: 130 })
      + el(286, 1150, '', { t: W(13.4), o: dep, c: 'k', w: 600, s: 'border-style:dashed;border-color:#a9acb6' }) + mv(`<div style="animation:in .4s ${W(13.4).toFixed(2)}s cubic-bezier(.2,.9,.3,1.3) both"><div class="k j" style="width:600px">10 €</div></div>`, [[0, T(286, 1150)], [part, T(286, 1150)], [part + .25, T(270, 1150)], [part + .9, T(1150, 1080, 1, 1, 14)]])
      + el(62, 1345, '+', { t: W(15.05), o: dep, s: 'font-size:64px' }) + mv(`<div style="animation:in .4s ${W(15.3).toFixed(2)}s cubic-bezier(.2,.9,.3,1.3) both"><div class="k" style="width:130px">${bal(.8)}</div></div>`, [[0, T(150, 1300)], [dep, T(150, 1300)], [dep + .7, T(290, 1150)]])
      + el(320, 1325, 'Le tout : 11 €', { t: W(16.2), o: W(18.9) }) + el(320, 1325, 'Il reste : 11 − 10 = 1 €', { t: W(19.1), o: dep, s: 'font-size:50px' })
      + el(450, 1165, '= 1 €', { t: dep + .5, c: 'g' })
      + el(60, 1330, '1 balle = 1 € ÷ 2', { t: W(22.7), s: 'font-size:60px' }) + el(610, 1310, '= 0,50 €', { t: W(25.1), c: 'p j g', s: 'font-size:72px' })
      + el(60, 1470, raq(.24), { t: W(27.1) }) + el(125, 1485, '10,50 €', { t: W(27.2) }) + el(370, 1485, '+', { t: W(28.7) }) + el(425, 1482, bal(.7), { t: W(28.8) }) + el(510, 1485, '0,50 €', { t: W(28.9) }) + el(715, 1485, '= 11 € ✓', { t: W(30.7) }); } });
