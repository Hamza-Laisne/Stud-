// Vidéos courtes (10 à 16 s) : « vrai ou faux » pour les élèves, messages pour les parents.
// Puis : node marketing/outils/exporter-videos.js court
const fs = require('fs');
const path = require('path');
const { SIGNES, exposants } = require('./habillage');
const SRC = path.resolve(__dirname, '../videos/src');
const VF = [ // nom, matière, niveau, phrase, vrai ?, titre de la correction, explication, exemple
  ['01-carre-somme', 'Maths', '3<sup>e</sup> à terminale', '(a + b)²<br>= a² + b²<br><small>pour tous les nombres a et b</small>', 0, '(a + b)² = a² + 2ab + b²', 'On oublie toujours le double produit.', 'Test : (1 + 1)² = 4, pas 2.'],
  ['02-vingt-pour-cent', 'Maths', '4<sup>e</sup> à 1<sup>re</sup>', '+ 20 %<br>puis − 20 % :<br>même prix.', 0, 'On perd 4 %.', '100 € devient 120 €, puis 120 − 24 = 96 €.', 'Les 20 % ne portent pas sur le même prix.'],
  ['03-masse-lune', 'Physique', '3<sup>e</sup>', 'Sur la Lune, ta masse est 6 fois plus petite.', 0, 'La masse ne change pas.', 'C’est le poids qui est environ 6 fois plus petit.', '50 kg sur Terre = 50 kg sur la Lune.'],
  ['04-metre-carre', 'Maths', '6<sup>e</sup> et 5<sup>e</sup>', '1 km =<br>100 m', 0, '1 km = 1 000 m', '« Kilo » veut dire mille.', '100 m, c’est 0,1 km.'],
  ['05-zero-neuf', 'Maths', 'Lycée', 'La dérivée de x² est 2x.', 1, '(x²)′ = 2x', 'L’exposant passe devant, puis baisse de 1.', 'Pareil : (x³)′ = 3x².'],
  ['06-plume', 'Physique', '3<sup>e</sup> et 2<sup>nde</sup>', 'Dans le vide, une boule de bowling tombe plus vite qu’une plume.', 0, 'Elles tombent ensemble.', 'Sans air, rien ne freine la plume.', 'La NASA l’a filmé dans une chambre à vide.'],
  ['07-un-premier', 'Maths', '5<sup>e</sup> à 3<sup>e</sup>', '7 est un nombre premier.', 1, 'Oui.', 'Il n’a que deux diviseurs : 1 et 7.', 'Les premiers : 2, 3, 5, 7, 11…'],
  ['08-moins-trois', 'Maths', '4<sup>e</sup> à terminale', '(−3)² = 9', 1, '(−3) × (−3) = 9', 'Un nombre négatif au carré devient positif.', 'Moins par moins donne plus.'],
  ['09-racine-seize', 'Maths', '3<sup>e</sup> et 2<sup>nde</sup>', '√16 = 8', 0, '√16 = 4', 'Car 4 × 4 = 16.', '8, c’est la moitié de 16.'],
  ['10-eau-bout', 'Chimie', 'Collège', 'Au niveau de la mer, l’eau bout à 90 °C.', 0, 'Elle bout à 100 °C.', 'En altitude, elle bout à moins de 100 °C.', 'En haut du mont Blanc : environ 85 °C.'],
  ['11-virgule', 'Maths', '6<sup>e</sup>', '3,12 est plus grand que 3,9', 0, '3,9 est plus grand.', 'On compare les dixièmes d’abord : 9 contre 1.', '3,9 = 3,90. Et 90 > 12.'],
  ['12-moyenne-vitesse', 'Physique', '4<sup>e</sup> et 3<sup>e</sup>', '100 km en 2 h : vitesse moyenne de 50 km/h.', 1, '100 ÷ 2 = 50 km/h', 'Vitesse = distance ÷ durée.', 'En 3 h, à 50 km/h : 150 km.'],
];
const PARENTS = [ // nom, accroche, liste, final
  ['13-parents-prix', '25 € de l’heure.<br><em>Vraiment.</em>', 'Ce qui est compris', ['Le cours chez vous', 'Des séances de 2 h', 'Un compte rendu après chaque cours', 'Le crédit d’impôt déduit tout de suite'], 'après crédit d’impôt immédiat'],
  ['14-parents-ce-cours', '« Alors, ce cours&nbsp;? »<br><em>« Bien. »</em>', 'Avec Stud+, vous voyez', ['Ce qui a été travaillé', 'Ce qui est réussi', 'Ce qui reste à revoir', 'Les devoirs, avec la date'], 'dans les 24 h après chaque cours'],
  ['15-parents-mauvaise-note', 'Votre enfant rentre avec <em>un&nbsp;7/20.</em>', 'Ce soir, essayez', ['« Montre-moi comment tu as révisé. »', '« Qu’est-ce que tu as réussi&nbsp;? »', '« Tu n’as pas <u>encore</u> la méthode. »', 'Et on reprend la copie ensemble.'], 'la méthode, ça se travaille'],
  ['16-parents-premier-cours', 'Le premier cours, <em>comment ça se passe&nbsp;?</em>', 'En 4 étapes', ['Vous appelez&nbsp;: on parle de votre enfant', 'On fixe le jour et l’heure', '2 h chez vous, sur ce qui bloque', 'Vous recevez le compte rendu en ligne'], 'sans acompte ni engagement'],
];
const { VF2, DUEL, ASTUCES, PARENTS2 } = require('./courtes-serie2');
const { VF3, DUEL3 } = require('./courtes-serie3');
const { SERIES4 } = require('./courtes-serie4');
const { QCM } = require('./courtes-qcm');
const { VOIX } = require('./courtes-voix');
const { DEMO } = require('./courtes-demo');
const parle = (nom) => (VOIX[nom] ? [[`../audio/voix-${nom}.mp3`, .2]] : null);
const ecrire = (f, t) => { if (!fs.existsSync(f) || fs.readFileSync(f, 'utf8') !== t) { fs.writeFileSync(f + '.tmp', t); fs.renameSync(f + '.tmp', f); } }; // ne touche pas aux pages inchangées
VF3.forEach((l, i) => { l[0] = `${77 + i}-${l[0]}`; }); DUEL3.forEach((l, i) => { l[0] = `${117 + i}-${l[0]}`; });
VF2.push(...VF3); DUEL.push(...DUEL3); VF.push(...VF2); PARENTS.push(...PARENTS2.map((p) => [p[0], p[1], p[2], p[3], '', p[5]]));
const PL = [[900, 150, 210, 12], [150, 1730, 290, -12], [560, 1820, 165, 9], [900, 1690, 260, -8], [1000, 400, 150, 14]];
const decor = (i, pc, j) => { const l = pc ? ['fiole', 'atome', 'eclair', 'regle', 'fois', 'egal'] : ['pi', 'equerre', 'racine', 'rapporteur', 'divise', 'fois', 'regle']; return `<svg class="signes" viewBox="0 0 1080 1920" fill="none" stroke="${j ? '#F2B21C' : '#FFE9B0'}" stroke-linecap="round" stroke-linejoin="round">${PL.map(([x, y, T, r], k) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${T / 100}) translate(-50 -50)" stroke-width="${T > 200 ? 8 : 11}">${SIGNES[l[(k + i) % l.length]]}</g>`).join('')}</svg>`; };
const CSS = `*{box-sizing:border-box;margin:0;padding:0}html,body{width:1080px;height:1920px;overflow:hidden}body{color:var(--ink);font-family:var(--font-body);position:relative;-webkit-font-smoothing:antialiased}
body.j{background:var(--yellow);--mk:#fff}body.b{background:#fff;--mk:var(--yellow)}.signes{position:absolute;inset:0;width:1080px;height:1920px}
.logo{position:absolute;left:72px;top:275px;height:148px}.niv{position:absolute;left:80px;top:470px;background:var(--ink);color:var(--yellow);border-radius:20px;padding:16px 28px 20px;font:800 46px/1 var(--font-display);letter-spacing:-.01em}
sup{font-size:.58em;vertical-align:.7em;line-height:0;letter-spacing:0}sub{font-size:.58em;vertical-align:-.3em;line-height:0;letter-spacing:0}small{font-size:.42em;letter-spacing:-.01em}
.a{position:absolute;left:80px;width:880px}.ph{top:620px;text-wrap:balance;font:800 200px/1.02 var(--font-display);letter-spacing:-.04em}p:has(>em){isolation:isolate}em{position:relative;z-index:-1;font-style:normal;border-image:linear-gradient(transparent 4%,var(--mk) 4%,var(--mk) 92%,transparent 92%) fill 0/0/0 .14em 0 .1em;-webkit-box-decoration-break:clone}
.vf{top:1190px;display:flex;gap:30px}.vf span{font:800 72px/1 var(--font-display);padding:24px 48px 32px;border:5px solid var(--ink);border-radius:24px;background:#fff;box-shadow:9px 9px 0 var(--ink)}
.t{position:absolute;left:80px;width:860px;top:1400px;height:34px;border:5px solid var(--ink);border-radius:20px;background:#fff;overflow:hidden}.t i{position:absolute;inset:0;background:var(--ink);transform-origin:left;transform:scaleX(0)}
.ver{position:absolute;left:80px;top:610px;font:800 190px/1 var(--font-display);letter-spacing:-.03em;padding:14px 48px 34px;border:14px solid;border-radius:36px;background:#fff}.non{color:#D93A2B}.oui{color:#0B7A5C}
.car{top:960px;background:#fff;border:5px solid var(--ink);border-radius:30px;box-shadow:12px 12px 0 var(--ink);padding:40px 44px 46px}.car b{display:block;font:800 74px/1.06 var(--font-display);letter-spacing:-.03em}.car p{margin-top:22px;font:600 44px/1.3 var(--font-body)}.car p+p{color:var(--muted)}
.fin{top:1490px;font:800 50px/1.15 var(--font-display)}
.li{top:640px;display:grid;gap:26px}.li h2{font:800 76px/1.05 var(--font-display);letter-spacing:-.03em;margin-bottom:16px}.li div{display:flex;align-items:center;gap:26px;background:#fff;border:5px solid var(--ink);border-radius:26px;box-shadow:9px 9px 0 var(--ink);padding:24px 30px;font:700 45px/1.18 var(--font-display);letter-spacing:-.015em}.li i{flex:none;width:64px;height:64px;border-radius:50%;background:var(--ink);color:var(--yellow);display:grid;place-items:center;font:800 36px var(--font-display)}
.as div{font-size:51px;padding:30px 32px}.px{top:640px}.px b{display:block;font:800 200px/.95 var(--font-display);letter-spacing:-.05em}.px b small{font-size:.42em}.px p{font:700 48px/1.25 var(--font-display);margin-top:20px}.tel{display:inline-block;margin-top:56px;background:var(--ink);color:var(--yellow);border-radius:28px;padding:30px 44px 36px;font:800 82px/1 var(--font-display);letter-spacing:-.02em}
@keyframes up{from{opacity:0;transform:translateY(60px)}to{opacity:1;transform:none}}@keyframes pop{0%{opacity:0;transform:scale(.4)}70%{opacity:1;transform:scale(1.08)}100%{opacity:1;transform:none}}@keyframes tam{0%{opacity:0;transform:scale(2.2) rotate(-6deg)}100%{opacity:1;transform:rotate(-6deg)}}@keyframes out{to{opacity:0}}@keyframes bar{to{transform:scaleX(1)}}
.qd{top:600px;white-space:nowrap;font:800 104px/1.04 var(--font-display);letter-spacing:-.035em}.duel{top:760px;display:grid;gap:36px}.dch{display:flex;align-items:center;gap:34px;background:#fff;border:6px solid var(--ink);border-radius:34px;box-shadow:11px 11px 0 var(--ink);padding:30px 38px;font:800 118px/1.05 var(--font-display);letter-spacing:-.035em;min-height:210px;transform-origin:left center}.dch span{white-space:nowrap}.dch i{flex:none;width:104px;height:104px;border-radius:26px;background:var(--ink);color:var(--yellow);display:grid;place-items:center;font:800 66px var(--font-display);letter-spacing:0}.cd{top:1275px;padding:28px 40px 32px}.cd b{font-size:62px}.cd p{margin-top:12px;font-size:39px}
@keyframes inn{from{opacity:0}to{opacity:1}}.pts{position:absolute;right:120px;top:312px;display:flex;gap:14px}.pts i{width:74px;height:74px;border:5px solid var(--ink);border-radius:50%;background:#fff;display:grid;place-items:center;font:800 38px/1 var(--font-display)}.pts .ici,.pts .fait{background:var(--ink);color:var(--yellow)}.pts .fait{opacity:.35}
p:has(em){isolation:isolate}.in{font:800 150px/1 var(--font-display);letter-spacing:-.045em}.in span{display:block}.lvw{margin-top:34px;transform-origin:left center}.lv{display:inline-block;font-size:190px;padding:10px 46px 26px;background:var(--ink);color:var(--yellow);border:7px solid var(--ink);border-radius:36px;box-shadow:16px 16px 0 var(--ink);transform:rotate(-4deg);white-space:nowrap}.lv.long{font-size:150px}.b .lv{background:var(--yellow);color:var(--ink)}
.tag{position:absolute;left:80px;top:1400px;font:800 52px/1 var(--font-display);padding:22px 34px 26px;border:5px solid var(--ink);border-radius:22px;background:#fff;box-shadow:8px 8px 0 var(--ink)}
.trois{top:730px;gap:24px}.trois .dch{min-height:144px;padding:14px 34px;font-size:94px}.trois .dch i{width:88px;height:88px;border-radius:22px;font-size:56px}
@keyframes bon{to{background:var(--mint)}}@keyframes mal{to{opacity:.32}}`;
const html = (nom, titre, duree, cover, sfx, j, corps, pre = 'court-', voix = null) => ecrire(path.join(SRC, `${pre}${nom}.html`), `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${titre}</title>
<!-- Généré par marketing/outils/generer-videos-courtes.js -->
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600..800&family=Inter:wght@400..800&display=swap" rel="stylesheet"><link rel="stylesheet" href="../../../brand/tokens.css"><style>${CSS}</style></head>
<body class="${j ? 'j' : 'b'}" data-duration="${duree}" data-cover="${cover}" data-sfx='${JSON.stringify(sfx)}'${voix ? ` data-voix='${JSON.stringify(voix)}'` : ''}>
<script>addEventListener('DOMContentLoaded',()=>document.fonts.ready.then(()=>{for(const [s,h] of [['.ph',520],['.car',480]])for(const e of document.querySelectorAll(s)){const c=s==='.car'?e.querySelector('b'):e;let p=parseFloat(getComputedStyle(c).fontSize);while((e.offsetHeight>h||c.scrollWidth>c.clientWidth)&&p>48){p-=4;c.style.fontSize=p+'px'}}for(const c of document.querySelectorAll('.qd')){let p=104;while(c.scrollWidth>880&&p>44){p-=3;c.style.fontSize=p+'px'}}for(const c of document.querySelectorAll('.dch span')){let p=118;while(c.offsetLeft-c.parentElement.offsetLeft+c.scrollWidth>820&&p>50){p-=4;c.style.fontSize=p+'px'}}}))</script>
${exposants(corps)}</body></html>`);
const logo = (j) => `<img class="logo" src="../../../brand/${j ? 'logo-stud-plus-sur-jaune' : 'logo-stud-plus'}.svg" alt="Stud+">`;
// Espaces insécables autour des signes et avant les unités
const ins = (t) => t.replace(/ ([=+−×÷>]) /g, '&nbsp;$1&nbsp;').replace(/^([+−]) /g, '$1&nbsp;').replace(/ ([€%?!:]|°C|km\/h|kg|cm²|m²|−4)/g, '&nbsp;$1');
const RY = 5.2, n2 = (x) => +x.toFixed(2); // la réponse tombe 5,2 s après le début de la question ; o = début de la question
const tics = (R) => Array.from({ length: Math.round(R - 1.2) }, (_, k, d = Math.round(R - 1.2) - 1) => [1.2 + k, 'tick', k === d ? 1.3 : 1, k === d ? 1.35 : 1]);
const corpsVF = (l, o = 0, R = RY) => { const [, mat, niv, ph, vrai, tit, ex, exe] = l.map((x) => (typeof x === 'string' ? ins(x) : x)), O = n2(o + R - .15); return `<span class="niv">${mat} · ${niv}</span>
<p class="a ph" style="animation:out .15s ${O}s forwards">${ph}</p>
<div class="a vf" style="animation:out .15s ${O}s forwards"><span style="animation:pop .4s ${n2(o + .6)}s both">Vrai</span><span style="animation:pop .4s ${n2(o + .8)}s both">ou faux&nbsp;?</span></div>
<div class="t" style="animation:out .15s ${O}s forwards"><i style="animation:bar ${n2(R - 1.2)}s ${n2(o + 1.2)}s linear forwards"></i></div>
<span class="ver ${vrai ? 'oui' : 'non'}" style="animation:tam .25s ${n2(o + R)}s both">${vrai ? 'VRAI' : 'FAUX'}</span>
<div class="a car" style="animation:up .4s ${n2(o + R + .7)}s both"><b>${tit}</b><p>${ex}</p><p>${exe}</p></div>`; };
const sonVF = (vrai, o = 0, R = RY) => [[.6, 'pop', .8, 1], [.8, 'pop', .8, 1.15], ...tics(R), [R - .1, 'whoosh', .8, 1.2], [R + .1, vrai ? 'ding' : 'pop', 1, vrai ? 1 : .7], [R + .7, 'pop', .7, 1]].map(([t, ...x]) => [n2(o + t), ...x]);
const corpsDuel = (l, o = 0, R = RY) => { const [, mat, niv, qu, a, b, ok, tit, ex, exe] = l.map((x) => (typeof x === 'string' ? ins(x) : x));
  const ch = (t, k) => `<div class="dch" style="animation:${k === ok ? 'bon' : 'mal'} .35s ${n2(o + R)}s both"><i>${'AB'[k]}</i><span>${t}</span></div>`;
  return `<span class="niv">${mat} · ${niv}</span>
<p class="a qd">${qu}</p><div class="a duel">${ch(a, 0)}${ch(b, 1)}</div>
<div class="t" style="top:1300px;animation:out .15s ${n2(o + R - .15)}s forwards"><i style="animation:bar ${n2(R - 1.2)}s ${n2(o + 1.2)}s linear forwards"></i></div>
<div class="a car cd" style="animation:up .4s ${n2(o + R + .7)}s both"><b>${tit}</b><p>${ex}</p><p>${exe}</p></div>`; };
const corpsQcm = (l, o = 0, R = RY) => { const [, mat, niv, qu, ch, ok, tit, ex, exe] = l.map((x) => (typeof x === 'string' ? ins(x) : x));
  return `<span class="niv">${mat} · ${niv}</span>
<p class="a qd" style="top:590px">${qu}</p><div class="a duel trois">${ch.map((t, k) => `<div class="dch" style="animation:${k === ok ? 'bon' : 'mal'} .35s ${n2(o + R)}s both"><i>${'ABC'[k]}</i><span>${ins(t)}</span></div>`).join('')}</div>
<div class="t" style="top:1300px;animation:out .15s ${n2(o + R - .15)}s forwards"><i style="animation:bar ${n2(R - 1.2)}s ${n2(o + 1.2)}s linear forwards"></i></div>
<div class="a car cd" style="animation:up .4s ${n2(o + R + .7)}s both"><b>${tit}</b><p>${ex}</p><p>${exe}</p></div>`; };
const sonDuel = (o = 0, R = RY) => [[.5, 'pop', .8, 1], [.8, 'pop', .8, 1.15], ...tics(R), [R, 'ding', 1, 1], [R + .7, 'pop', .7, 1]].map(([t, ...x]) => [n2(o + t), ...x]);
VF.forEach((l, i) => { const j = i % 3 !== 1; html(l[0], `Vrai ou faux · ${l[0]}`, 12.5, 1.1, sonVF(l[4]), j, `${decor(i, l[1] !== 'Maths', j)}${logo(j)}${corpsVF(l)}`); });
PARENTS.forEach(([nom, acc, tit, li, , prix], i) => {
  const j = i % 2 === 0, { D, A, F, pas } = VOIX[nom] || { D: 15, A: 2.9, F: 10.6, pas: li.map((_, k) => 3.4 + k * 1.3) };
  const s = [[A - .1, 'whoosh', .8, 1.2], ...li.map((_, k) => [pas[k], 'pop', .8, 1 + k * .08]), [F - .1, 'whoosh', .8, 1], [F + .2, 'ding', .8, 1]];
  html(nom, `Parents · ${nom}`, D, .5, s, j, `${decor(i + 2, i % 2, j)}${logo(j)}<span class="niv">Parents</span>
<p class="a ph" style="animation:out .15s ${A - .15}s forwards">${acc}</p>
<div class="a li" style="animation:out .15s ${F - .15}s forwards"><h2 style="animation:up .35s ${A}s both">${tit}</h2>${li.map((t, k) => `<div style="animation:up .35s ${pas[k].toFixed(2)}s both"><i>${k + 1}</i><span>${t}</span></div>`).join('')}</div>
<div class="a px" style="animation:up .4s ${F}s both"><b>${prix || 25}&nbsp;€<small> de l’heure</small></b><p>${prix ? 'pour deux enfants, ' : ''}après crédit d’impôt immédiat, cours à domicile</p><p>Maths et physique-chimie, de la 6<sup>e</sup> à la terminale, à Paris et en Île-de-France.</p><span class="tel">07&nbsp;82&nbsp;92&nbsp;38&nbsp;89</span></div>`, 'court-', parle(nom));
});
// La vraie vidéo pour les parents : comment on travaille, animée sur la voix
{ const { PARENTS_FILM } = require('./courtes-libre'), d = PARENTS_FILM(`${decor(3, false, false)}${logo(false)}`, '<span class="niv">Pour les parents</span>'); html('01-parents-comment-on-travaille', 'Parents · comment on travaille', d.D, d.cover, d.sfx, false, `<style>${d.css}</style>${d.corps}`, 'film-', d.voix); }
// Duel « A ou B » : même rythme que les vrai ou faux
DUEL.forEach((l, i) => { const j = i % 3 !== 2; html(l[0], `A ou B · ${l[0]}`, 12.5, 1.1, sonDuel(), j, `${decor(i + 3, l[1] !== 'Maths', j)}${logo(j)}${corpsDuel(l)}`); });
// Séries : 4 questions du même type à la suite, de niveaux proches, avec un compteur. Intro validée des quiz (voix du niveau, « Réponds en 5 secondes »), puis 10,2 s par question dont 5 s pour répondre, puis la question finale parlée.
const rang = (h) => { const m = h.replace(/<[^>]+>/g, '').match(/^(6|5|4|3)e|^2nde|^1re|^Term|^Coll|^Lyc/); return m ? (m[1] ? 6 - m[1] : { '2nde': 4, '1re': 5, Term: 6, Coll: 1.5, Lyc: 4.5 }[m[0]]) : 9; };
const paquets = (T) => [['Maths', T.filter((l) => l[1] === 'Maths')], ['Physique-chimie', T.filter((l) => l[1] !== 'Maths')]].flatMap(([m, x]) => { const t = [...x].sort((a, b) => rang(a[2]) - rang(b[2])), r = []; for (let k = 0; k + 4 <= t.length; k += 4) r.push([m, t.slice(k, k + 4)]); return r; });
const SERIES = [...paquets(VF).map((p) => ['vf', ...p]), ...paquets(DUEL).map((p) => ['duel', ...p]), ...SERIES4];
const estVF = (l) => l.length === 8, estQCM = (l) => Array.isArray(l[4]);
const ecrireSerie = ([type, mat, qs, nomQ], i) => {
  const j = i % 3 !== 1, A = 5.2, Q = 10.2, R = 6.2, F = n2(A + 4 * Q), D = n2(F + 4.4), nom = `serie-${String(i + 1).padStart(2, '0')}-${type}`, nomF = nomQ || nom;
  const c = Math.ceil(Math.max(...qs.map((l) => rang(l[2])))), code = ['6e', '5e', '4e', '3e', '2nde', '1re', 'tle'][c]; // le niveau où les 4 questions ont été vues
  const niv = ['6<sup>e</sup>', '5<sup>e</sup>', '4<sup>e</sup>', '3<sup>e</sup>', '2<sup>nde</sup>', '1<sup>re</sup>', 'terminale'][c], q4 = qs.map((l) => [l[0], l[1], c === 6 ? 'Terminale' : niv, ...l.slice(3)]);
  const pts = (k) => `<div class="pts">${[0, 1, 2, 3].map((x) => `<i class="${x === k ? 'ici' : x < k ? 'fait' : ''}">${x + 1}</i>`).join('')}</div>`;
  const sons = [[.05, 'pop', .8, 1], [1.25, 'pop', 1, .85], [3.35, 'whoosh', .8, 1.2], [A - .1, 'whoosh', .8, 1.1], ...qs.flatMap((l, k) => [...(k ? [[n2(A + k * Q - .1), 'whoosh', .7, 1]] : []), ...(estVF(l) ? sonVF(l[4], A + k * Q, R) : sonDuel(A + k * Q, R))]), [n2(F - .1), 'whoosh', .8, 1], [n2(F + .25), 'pop', .8, 1], [n2(F + 2.2), 'pop', .8, 1.1]];
  const voix = [[`intro-${code}`, .15], ...qs.map((l, k) => [estVF(l) ? (l[4] ? 'reponse-vrai' : 'reponse-faux') : `reponse-${'abc'[estQCM(l) ? l[5] : l[6]]}`, n2(A + k * Q + R + .35)]), ['fin-a', n2(F + .3)]].map(([v, t]) => [`../audio/voix-${v}.mp3`, t]);
  html(nomF, `Série · ${nomF}`, D, n2(A + 1.1), sons, j, `${decor(i, mat !== 'Maths', j)}${logo(j)}
<div style="animation:out .15s ${n2(A - .15)}s forwards"><span class="niv">${mat} · ${c === 6 ? 'Terminale' : niv}</span>
<p class="a in" style="top:610px;animation:out .15s 3.3s forwards"><span>As-tu vraiment</span><span style="animation:up .3s .95s both"><em>le niveau</em></span><span class="lvw" style="animation:pop .4s 1.25s both"><b class="lv${c === 6 ? ' long' : ''}">${niv}&nbsp;?</b></span></p>
<div style="animation:out .15s 3.3s forwards"><span class="tag" style="animation:up .35s 1.75s both">${{ vf: '4 vrai ou faux', duel: '4 duels · A ou B&nbsp;?', qcm: '4 questions · A, B ou C&nbsp;?' }[type]}</span></div>
<p class="a in" style="top:680px"><span style="animation:up .3s 3.45s both">Réponds en</span><span style="animation:up .3s 3.65s both"><em>5&nbsp;secondes.</em></span></p>
<div class="t" style="top:1040px;animation:up .3s 3.55s both"><i style="animation:bar 1.5s 3.6s linear forwards"></i></div></div>
${q4.map((l, k) => `<section style="animation:inn .2s ${n2(A + k * Q)}s both,out .15s ${n2(A + (k + 1) * Q - .15)}s forwards">${pts(k)}${(estVF(l) ? corpsVF : estQCM(l) ? corpsQcm : corpsDuel)(l, A + k * Q, R)}</section>`).join('\n')}
<p class="a in" style="top:620px"><span style="animation:up .35s ${n2(F + .25)}s both">Combien de</span><span style="animation:up .35s ${n2(F + .95)}s both">bonnes</span><span style="animation:up .35s ${n2(F + 1.2)}s both">réponses&nbsp;?</span><span style="animation:up .4s ${n2(F + 2.2)}s both;font-size:64px;letter-spacing:-.02em;margin-top:44px;white-space:nowrap"><em>Dites-le-nous en commentaire.</em></span></p>`, '', voix);
};
SERIES.forEach(ecrireSerie);
QCM.forEach(([nom, mat, niv, qs], i) => ecrireSerie(['qcm', mat === 'Maths' ? 'Maths' : 'Physique-chimie', qs.map((q) => ['', ...(q[0] === 'Chimie' ? ['Chimie', niv, ...q.slice(1)] : [mat, niv, ...q])]), nom], i + 1));
ASTUCES.forEach(([nom, mat, niv, acc, tit, li], i) => {
  if (DEMO[nom]) { const j = false, d = DEMO[nom](`${decor(i + 1, mat === 'Physique', j)}${logo(j)}`, `<span class="niv">${mat === 'Méthode' ? 'Méthode' : 'Astuce ' + (mat === 'Maths' ? 'maths' : 'physique')} · ${niv}</span>`);
    return html(nom, `Astuce · ${nom}`, d.D, d.cover, d.sfx, j, `<style>${d.css}</style>${d.corps}`, 'court-', d.voix); }
  const j = i % 3 !== 0, f0 = +(3.8 + li.length * 1.6).toFixed(1), { A, F, D, pas } = VOIX[nom] || { A: 2.6, F: f0, D: f0 + 3.4, pas: li.map((_, k) => 3.1 + k * 1.6) };
  const s = [[A - .1, 'whoosh', .8, 1.2], ...li.map((_, k) => [pas[k], 'pop', .8, 1 + k * .08]), [F, 'ding', .8, 1]];
  html(nom, `Astuce · ${nom}`, D, .5, s, j, `${decor(i + 1, mat === 'Physique', j)}${logo(j)}<span class="niv">${mat === 'Méthode' ? 'Méthode' : 'Astuce ' + (mat === 'Maths' ? 'maths' : 'physique')} · ${niv}</span>
<p class="a ph" style="animation:out .15s ${A - .15}s forwards">${acc}</p>
<div class="a li as"><h2 style="animation:up .35s ${A}s both">${ins(tit)}</h2>${li.map((t, k) => `<div style="animation:up .35s ${pas[k].toFixed(2)}s both"><i>${k + 1}</i><span>${ins(t)}</span></div>`).join('')}</div>`, 'court-', parle(nom));
});
// Textes repris par pack-lancement.py pour les légendes
const HAUT = { 0: '⁰', 1: '¹', 2: '²', 3: '³', '−': '⁻', '+': '⁺', x: 'ˣ', n: 'ⁿ' };
const nu = (t) => t.replace(/<br>/g, ' ').replace(/<sup>([0-3−+xn]+)<\/sup>/g, (_, u) => [...u].map((k) => HAUT[k]).join('')).replace(/<sub>(\d+)<\/sub>/g, (_, u) => [...u].map((k) => '₀₁₂₃₄₅₆₇₈₉'[k]).join('')).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ');
fs.writeFileSync(path.join(__dirname, '../lancement/courtes.json'), JSON.stringify([
  ...VF2.map((l) => ({ nom: l[0], type: 'vf', mat: l[1], niv: nu(l[2]), texte: nu(l[3]) })), ...DUEL.map((l) => ({ nom: l[0], type: 'duel', mat: l[1], niv: nu(l[2]), texte: nu(l[3]), a: nu(l[4]), b: nu(l[5]) })),
  ...ASTUCES.map((l) => ({ nom: l[0], type: 'astuce', mat: l[1], niv: nu(l[2]), texte: nu(l[6]) })), ...PARENTS2.map((l) => ({ nom: l[0], type: 'parents', texte: nu(l[4]), prix: l[5] || 25 })),
], null, 1));
fs.writeFileSync(path.join(__dirname, '../lancement/series.json'), JSON.stringify(SERIES.map(([type, mat, qs], i) => { const r = qs.map((l) => rang(l[2])); return { nom: `serie-${String(i + 1).padStart(2, '0')}-${type}`, type, mat, niv: Math.max(...r) < 4 ? 'collège' : Math.min(...r) >= 3 ? 'lycée' : 'collège et lycée', classe: ['6e', '5e', '4e', '3e', '2nde', '1re', 'terminale'][Math.ceil(Math.max(...r))],
  q: qs.map((l) => (estVF(l) ? nu(l[3]).replace(/\.$/, '') : `${nu(l[3]).replace(/ \?$/, '')} : ${nu(l[4])} ou ${nu(l[5])}`)) }; }), null, 1));
console.log(SERIES.length, 'séries ;', DUEL.length + ASTUCES.length + VF.length + PARENTS.length, 'vidéos courtes');

// Réutilisé par generer-flash.js
module.exports = { decor, logo, corpsQcm, sonDuel, html, nu, n2, ins };
