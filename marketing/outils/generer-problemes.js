// Petits problèmes où presque tout le monde se trompe : pizzas, vélo, balle.
// node outils/generer-problemes.js, puis CRF=23 node outils/exporter-videos.js probleme-
const fs = require('fs'), path = require('path');
const N = '#0a0f1f', J = '#ffc531';
// Un élément posé en (x, y), qui apparaît à t et disparaît à o.
const el = (x, y, h, { t = null, o = null, c = '', s = '', w = null } = {}) => `<div class="e ${c}" style="left:${x}px;top:${y}px;${w ? `width:${w}px;` : ''}${s}${t !== null || o !== null ? `;animation:${[t !== null && `in .28s ${t.toFixed(2)}s cubic-bezier(.2,.9,.3,1.25) both`, o !== null && `out .2s ${o.toFixed(2)}s forwards`].filter(Boolean)}` : ''}">${h}</div>`;
const trait = (x, y, w, t, o) => el(x, y, `<svg width="${w}" height="40"><path d="M6 30L${w - 6} 10" stroke="#e5322d" stroke-width="14" stroke-linecap="round" pathLength="100" stroke-dasharray="100 200" style="animation:tr .25s ${t.toFixed(2)}s both"/></svg>`, { o });
function page(nom, { fond, q, qf, r, rf, titre, corps, couv, sons, css = '' }) {
  const m = qf + .15, R = m + 4.1, D = +(R + rf + .9).toFixed(1);
  const sfx = [[.02, 'pop', 1, .8], ...[0, 1, 2, 3].map((i) => [+(m + i).toFixed(2), 'tick', 1, 1]), [+(R - .05).toFixed(2), 'ding', .7, 1], ...sons(R).map(([t, n = 'pop', g = .7]) => [+t.toFixed(2), n, g, 1])];
  fs.writeFileSync(path.join(__dirname, `../videos/src/probleme-${nom}.html`), `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${nom}</title>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600..800&family=Inter:wght@500..800&display=swap" rel="stylesheet">
<style>*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;position:relative;background:${fond};color:${N};font:700 56px/1.2 Inter}
.e{position:absolute;white-space:nowrap}.logo{position:absolute;left:60px;top:176px;height:88px}
h1{position:absolute;left:60px;top:300px;width:960px;font:800 78px/1.06 'Bricolage Grotesque';letter-spacing:-.035em}
.p{background:#fff;border:6px solid ${N};border-radius:24px;box-shadow:9px 9px 0 ${N};padding:12px 28px 14px}.j{background:${J}}.n{background:${N};color:#fff}
.g{font:800 84px/1.1 'Bricolage Grotesque';letter-spacing:-.03em}.c{text-align:center}
@keyframes in{from{opacity:0;transform:translateY(26px) scale(.94)}}@keyframes out{to{opacity:0}}@keyframes tr{from{stroke-dashoffset:101}to{stroke-dashoffset:0}}@keyframes mi{to{transform:scaleX(0)}}
.m{position:absolute;left:60px;top:1680px;width:900px;height:44px;border:6px solid ${N};border-radius:22px;overflow:hidden;background:#fff;animation:in .2s ${m}s both,out .15s ${R - .1}s forwards}.m i{display:block;height:100%;background:${fond === J ? N : J};transform-origin:0 0;animation:mi 4s ${m}s linear both}${css}</style></head>
<body data-duration="${D}" data-cover="${couv}" data-sfx='${JSON.stringify(sfx)}' data-voix='${JSON.stringify([[`../audio/voix-pb-${q}.mp3`, .02], [`../audio/voix-pb-${r}.mp3`, +R.toFixed(2)]])}'>
<img class="logo" src="../../../brand/logo-stud-plus-sur-jaune.svg" alt="Stud+"><h1>${titre}</h1><div class="m"><i></i></div>${corps(R, m)}</body></html>`);
  console.log(nom, D, 's, réponse à', R.toFixed(2));
}

// — Pizzas (dessinées à l'échelle : 20 et 30 cm)
const pizza = (g) => { let s = ''; for (let i = 0; i < g; i++) { const a = i * 2.4, d = 225 * Math.sqrt((i + .4) / g); s += `<circle cx="${(300 + d * Math.cos(a)).toFixed(0)}" cy="${(300 + d * Math.sin(a)).toFixed(0)}" r="${g > 9 ? 27 : 40}" fill="#d8402f" stroke="${N}" stroke-width="${g > 9 ? 5 : 7}"/>`; } return `<svg viewBox="0 0 600 600" width="600" height="600"><circle cx="300" cy="300" r="293" fill="#e39a45" stroke="${N}" stroke-width="${g > 9 ? 8 : 12}"/><circle cx="300" cy="300" r="256" fill="#ffd257"/>${s}</svg>`; };
const ray = (cm, l) => `<svg viewBox="0 0 600 600" width="600" height="600"><path d="M300 300H590" stroke="${N}" stroke-width="${l}"/><circle cx="300" cy="300" r="${l * 1.3}" fill="${N}"/></svg>`;
page('pizzas', { fond: '#fff', q: 'pizza-q', qf: 4.88, r: 'pizza-r', rf: 19.28, couv: 4.6, titre: 'Même prix :<br>tu prends quoi&nbsp;?',
  sons: (R) => [[.95], [2.9], [R + 3.3], [R + 6.2], [R + 8], [R + 11], [R + 13], [R + 15.1], [R + 16.5, 'ding', .8]],
  css: '.z{position:absolute;left:0;top:0;transform-origin:0 0}',
  corps: (R) => { const b = R + 1.1; let css = '', h = '';
    [[60, 520, .667, 60, 690, .4, 0, 8], [500, 520, .667, 330, 690, .4, .15, 8], [205, 1010, 1, 60, 1190, .6, 2.8, 16]].forEach(([x, y, k, X, Y, K, t, g], i) => {
      css += `@keyframes z${i}{from{transform:translate(${x}px,${y}px) scale(${k})}to{transform:translate(${X}px,${Y}px) scale(${K})}}`;
      h += `<div class="z" style="animation:z${i} .55s ${(b).toFixed(2)}s cubic-bezier(.5,0,.2,1) both">${pizza(g)}</div>`;
      if (i !== 1) h += `<div class="z" style="transform:translate(${X}px,${Y}px) scale(${K})"><div style="animation:in .25s ${(R + (i ? 13.1 : 6.25)).toFixed(2)}s both">${ray(0, i ? 13 : 20)}</div></div>`; });
    return `<style>${css}</style>` + h
      + el(146, 860, '20 cm', { c: 'p', o: b }) + el(586, 860, '20 cm', { c: 'p', o: b }) + el(391, 1515, '30 cm', { c: 'p', o: b }) + el(60, 1000, 'ou', { c: 'g', o: b })
      + el(60, 520, 'Surface = π × rayon × rayon', { t: R + 3.3, c: 'p j', s: 'font-size:52px' })
      + el(620, 700, 'rayon 10&nbsp;cm', { t: R + 5.4, s: 'font-size:46px' })
      + el(620, 766, 'π × 10 × 10', { t: R + 6.25, s: 'font-size:52px' }) + el(620, 832, '≈ 314 cm²', { t: R + 8.1, s: 'font-size:52px' })
      + el(60, 965, '2 × 314 = <b>628 cm²</b>', { t: R + 11, s: 'font-size:66px' })
      + el(60, 1090, '<div style="width:900px;height:6px;background:#0a0f1f"></div>', { t: R + 12.2 })
      + el(470, 1240, 'rayon 15&nbsp;cm', { t: R + 12.4, s: 'font-size:46px' }) + el(470, 1310, 'π × 15 × 15', { t: R + 13.1, s: 'font-size:56px' })
      + el(470, 1395, '≈ <b>707 cm²</b>', { t: R + 15.1, s: 'font-size:66px' }) + el(400, 1185, '<span style="font-size:52px">Plus à manger !</span>', { t: R + 16.5, c: 'p j', s: 'left:470px;top:1500px' }); } });

// — Vélo
const velo = `<svg viewBox="0 0 200 170" width="200" height="170" style="overflow:visible" fill="none" stroke="${N}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><circle cx="42" cy="126" r="36" fill="#fff"/><circle cx="158" cy="126" r="36" fill="#fff"/><path d="M42 126L74 74H132L96 126ZM74 74L96 126M66 62H86M158 126L126 60H146"/><path d="M76 60L104 22L132 58" stroke="#1e4bff" stroke-width="18"/><path d="M78 60L112 88L96 122" stroke-width="13"/><circle cx="116" cy="6" r="15" fill="#e5322d"/></svg>`;
page('velo', { fond: J, q: 'velo-q', qf: 5.6, r: 'velo-r', rf: 14.64, couv: 4.8, titre: 'Ta vitesse moyenne,<br>c’est combien&nbsp;?',
  sons: (R) => [[1.6], [3.4], [R + .1], [R + 1.25, 'ding', .8], [R + 3], [R + 5.7], [R + 7.8], [R + 9.3], [R + 12.65, 'ding', .8]],
  css: `.v{position:absolute;left:0;top:0;transform-origin:100px 162px;animation:mont 2.3s .5s linear both,desc .9s 3.1s cubic-bezier(.4,0,.8,.9) forwards}
@keyframes mont{from{transform:translate(80px,791px) rotate(-32deg)}to{transform:translate(330px,634px) rotate(-32deg)}}@keyframes desc{0%{transform:translate(330px,634px) rotate(-32deg)}25%{transform:translate(420px,592px) rotate(0)}40%{transform:translate(500px,622px) rotate(32deg)}100%{transform:translate(800px,810px) rotate(32deg)}}
.b{border:6px solid ${N};width:225px;height:120px;display:grid;place-items:center;font-size:48px;background:#fff}`,
  corps: (R) => el(0, 740, `<svg width="1080" height="280"><path d="M40 272L520 -26L1000 272Z" transform="translate(0 6)" fill="#fff" stroke="${N}" stroke-width="8" stroke-linejoin="round"/></svg>`, { s: 'overflow:visible' }) .replace('<svg ', '<svg style="overflow:visible" ')
    + `<div class="v">${velo}</div>` + el(60, 500, '10 km/h', { t: 1.6, c: 'p' }) + el(740, 500, '30 km/h', { t: 3.4, c: 'p' })
    + el(60, 1190, '? km/h', { c: 'g c', w: 960, s: 'font-size:150px', o: R })
    + el(60, 1190, '20 km/h', { t: R + .05, o: R + 2.35, c: 'g c', w: 960, s: 'font-size:130px' }) + trait(270, 1250, 540, R + .85, R + 2.35)
    + el(60, 1370, '15 km/h', { t: R + 1.25, o: R + 2.35, c: 'g c', w: 960, s: 'font-size:150px' })
    + el(290, 925, '30 km', { t: R + 3.05 }) + el(560, 925, '30 km', { t: R + 3.35 })
    + [0, 1, 2].map((i) => el(60 + i * 219, 1090, '1 h', { t: R + 5.75 + i * .16, c: 'b' })).join('') + el(717, 1090, '1 h', { t: R + 7.85, c: 'b n', s: `background:${N};color:#fff` })
    + el(60, 1222, 'montée : 3 h', { t: R + 6.1, w: 663, c: 'c', s: 'font-size:46px' }) + el(717, 1222, 'descente', { t: R + 8, w: 225, c: 'c', s: 'font-size:46px' })
    + el(60, 1325, '30 + 30 = 60 km', { t: R + 9.3 }) + el(560, 1325, 'en 3 + 1 = 4 h', { t: R + 10.35 })
    + el(60, 1425, '60 ÷ 4 = 15 km/h', { t: R + 11.3, c: 'p g' }) });

// — Raquette et balle
const raq = (k) => `<svg viewBox="0 0 200 420" width="${200 * k}" height="${420 * k}" stroke="${N}" stroke-linecap="round"><ellipse cx="100" cy="125" rx="84" ry="112" fill="#fff" stroke-width="22"/><ellipse cx="100" cy="125" rx="84" ry="112" fill="none" stroke="#e5322d" stroke-width="9"/><path d="M60 34V216M100 20V230M140 34V216M24 85H176M18 125H182M24 165H176" stroke-width="4"/><path d="M62 226L100 290L138 226" fill="none" stroke-width="14"/><path d="M100 290V400" stroke-width="32"/><path d="M100 306V398" stroke="#1e4bff" stroke-width="18"/></svg>`;
const bal = (k) => `<svg viewBox="0 0 100 100" width="${100 * k}" height="${100 * k}" stroke="${N}" stroke-width="6" fill="none"><circle cx="50" cy="50" r="45" fill="#cfe83a"/><path d="M17 20C40 38 40 62 17 80M83 20C60 38 60 62 83 80" stroke="#fff" stroke-width="7"/></svg>`;
page('balle', { fond: '#fff', q: 'balle-q', qf: 5.92, r: 'balle-r', rf: 16.64, couv: 4.8, titre: 'Combien coûte<br>la balle&nbsp;?',
  sons: (R) => [[.75], [1.4], [2.4], [R + 2.3], [R + 3.7], [R + 5.25], [R + 7.5], [R + 8.5], [R + 9.9, 'whoosh', .8], [R + 11.3], [R + 14.3, 'ding', .8]],
  css: '.k{border:6px solid #0a0f1f;height:130px;display:grid;place-items:center;border-radius:14px}',
  corps: (R) => { const a = R + 6.55;
    return el(70, 520, raq(.86)) + el(275, 640, '+', { c: 'g', s: 'font-size:110px' }) + el(385, 645, bal(1.3)) + el(560, 640, '=', { c: 'g', s: 'font-size:110px' }) + el(680, 635, '11 €', { t: 1.4, c: 'p j g', s: 'font-size:104px' })
      + el(60, 945, raq(.36)) + el(160, 985, 'coûte <span style="background:#ffc531;padding:0 14px;border-radius:12px">10 € de plus</span> que', { t: 2.4 }) + el(855, 975, bal(.9), { t: 4.1 })
      + el(60, 1230, '? €', { c: 'g c', w: 900, s: 'font-size:190px', o: R })
      + el(60, 1190, '1 € ?', { t: R + .05, o: R + 1.5, c: 'g c', w: 900, s: 'font-size:170px' }) + trait(300, 1275, 420, R + .8, R + 1.5)
      + el(70, 1200, bal(.9), { t: R + 1.9, o: a }) + el(190, 1210, '1 €', { t: R + 2.3, o: a }) + el(330, 1155, raq(.42), { t: R + 3, o: a }) + el(440, 1210, '1 + 10 = 11 €', { t: R + 3.7, o: a })
      + el(70, 1390, '1 + 11 = 12 €', { t: R + 5.2, o: a, c: 'g' }) + el(650, 1385, 'trop !', { t: R + 5.9, o: a, c: 'p', s: 'color:#c4211c' })
      + el(60, 1150, raq(.3), { t: a + .2 }) + el(150, 1150, bal(.8), { t: R + 7.5, c: 'k', w: 130 }) + el(286, 1150, '10 €', { t: R + 8.6, o: R + 9.9, c: 'k', w: 600, s: 'background:#ffc531' }) + el(286, 1150, '<s>10 €</s>', { t: R + 9.9, c: 'k', w: 600, s: 'border-style:dashed;color:#8a8d98' })
      + el(150, 1300, bal(.8), { t: R + 7.0, c: 'k', w: 130 }) + el(60, 1335, '+', { t: a + .4, s: 'font-size:64px' })
      + el(310, 1325, '11 − 10 = 1 €', { t: R + 10.9 }) 
      + el(60, 1470, '1 € ÷ 2 = 0,50 €', { t: R + 13.5, c: 'p j g' }) + el(60, 1625, 'Vérif : 10,50 + 0,50 = 11 €', { t: R + 15, s: 'font-size:50px' }); } });
