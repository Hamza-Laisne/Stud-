// Génère les vidéos « défis enchaînés » (TikTok / Reels, 1080×1920) dans marketing/videos/src/.
// Puis : node marketing/outils/exporter-videos.js
// Zone sûre : rien d'important sous y = 1500 (légende) ni à droite de x = 940 (boutons).
const fs = require('fs');
const path = require('path');
const SRC = path.resolve(__dirname, '../videos/src');
fs.mkdirSync(SRC, { recursive: true });

const INTRO = 5.1;   // accroche parlée : « As-tu vraiment le niveau cinquième ? Vérifions ça ensemble. Réponds en cinq secondes ! »
// Une prise par classe (voix Raphael) : « Vérifions » vers 2,1 s, « Réponds » vers 3,5 s, fin vers 5 s (départ à 0,15 s).
const VOIX_INTRO = (code) => `../audio/voix-intro-${code}.mp3`;
const VOIX_DEBUT = 0.15;
const MUSIQUE = ''; // pas de musique (choix de Hamza). Une musique reste dispo : '../audio/musique-quiz.mp3'
const THINK = 5;     // temps pour répondre (compte à rebours 5 → 1)
const SEG = 11.6;    // durée d'un défi : question, 5 s de réflexion, puis ~4,8 s de correction (voix + explication)
const OUTRO = 4.4;   // question finale parlée : « Combien avez-vous eu de bonnes réponses ? Dites-le-nous en commentaire ! »
const VOIX_FIN = '../audio/voix-fin-a.mp3';
// « La bonne réponse, c'est la A / B / C ! » : 3 prises réutilisées dans toutes les vidéos.
const VOIX_REPONSE = (k) => `../audio/voix-reponse-${'abc'[k]}.mp3`;
const VOIX_REPONSE_DELAI = 0.35; // après le passage au vert, pour laisser sonner le « ding »

// Une vidéo = un seul niveau, pour viser les bons élèves et les bons parents.
// q : [calcul (HTML), [A, B, C], index bonne réponse, explication (HTML), piège]
const VIDEOS = [
  {
    nom: 'video-01-defis-5e',
    titre: '4 calculs piège, spécial 5e',
    niveau: '5<sup>e</sup>',
    code: '5e',
    accroche: ['4 calculs.', 'Combien tu en as', '<em>juste&nbsp;?</em>'],
    fond: 'yellow',
    q: [
      ['8&nbsp;+&nbsp;2&nbsp;×&nbsp;5', ['50', '18', '60'], 1,
        '<b>La multiplication passe avant l’addition.</b><br>2 × 5 = 10, puis 8 + 10 = 18.', 'Ceux qui font 8 + 2 d’abord trouvent 50.'],
      ['0,1&nbsp;×&nbsp;0,1', ['0,01', '0,1', '0,2'], 0,
        '<b>Un dixième d’un dixième, c’est un centième.</b><br>0,1 × 0,1 = 0,01.', 'On compte les chiffres après la virgule : 1 + 1 = 2.'],
      ['6&nbsp;−&nbsp;(−2)', ['4', '−8', '8'], 2,
        '<b>Soustraire un négatif, c’est ajouter.</b><br>6 − (−2) = 6 + 2 = 8.', 'Ceux qui trouvent 4 ont oublié le signe.'],
      ['1/2&nbsp;+&nbsp;1/4', ['2/6', '3/4', '1/8'], 1,
        '<b>On met au même dénominateur.</b><br>1/2 = 2/4, donc 2/4 + 1/4 = 3/4.', 'On n’additionne jamais les dénominateurs : 2/6 est faux.'],
    ],
  },
  {
    nom: 'video-02-defis-4e',
    titre: '4 calculs piège, spécial 4e',
    niveau: '4<sup>e</sup>',
    code: '4e',
    accroche: ['4 calculs.', 'Combien tu en as', '<em>juste&nbsp;?</em>'],
    fond: 'yellow',
    q: [
      ['(−3)²', ['−9', '9', '−6'], 1,
        '<b>Moins par moins donne plus.</b><br>(−3)² = (−3) × (−3) = 9.', 'Sans parenthèses, −3² vaut −9.'],
      ['2³&nbsp;×&nbsp;2²', ['2<sup>5</sup>', '2<sup>6</sup>', '4<sup>5</sup>'], 0,
        '<b>Même base : on additionne les exposants.</b><br>2³ × 2² = 2³⁺² = 2⁵ = 32.', 'On ne multiplie pas les exposants : 2⁶ est faux.'],
      ['√16&nbsp;+&nbsp;√9', ['5', '25', '7'], 2,
        '<b>On calcule chaque racine d’abord.</b><br>√16 + √9 = 4 + 3 = 7.', '√16 + √9 n’est pas √25.'],
      ['10<sup>−2</sup>', ['−100', '0,01', '−20'], 1,
        '<b>Un exposant négatif donne un inverse.</b><br>10⁻² = 1 / 10² = 1 / 100 = 0,01.', 'Ce n’est jamais un nombre négatif.'],
    ],
  },
];

const L = 'ABC';
const f = (x) => x.toFixed(2);

// Bruitages : [instant (s), son, gain, vitesse]. Le mixeur (mixer-son.py) les pose sur la bande son.
function sonsSegment(i, t0, nChoix) {
  const tQ = t0 + 0.3, tC = t0 + 1.1, tT = t0 + 1.8, tR = tT + THINK;
  const s = [];
  if (i > 0) s.push([t0 - 0.12, 'whoosh', 1, 1]);
  s.push([tQ, 'pop', 1, 1]);
  for (let k = 0; k < nChoix; k++) s.push([tC + k * 0.22, 'pop', 0.7, 1 + k * 0.12]);
  for (let k = 0; k < THINK; k++) s.push([tT + k, 'tick', k === THINK - 1 ? 1.3 : 1, k === THINK - 1 ? 1.35 : 1]);
  s.push([tR + 0.1, 'ding', 1, 1]);
  s.push([tR + 0.4, 'pop', 0.5, 0.85]);
  return s;
}

function segment(q, i, n, t0, niv) {
  const [calc, ch, ok, why, piege] = q;
  const tEnd = t0 + SEG;
  const tQ = t0 + 0.3, tC = t0 + 1.1, tT = t0 + 1.8, tR = tT + THINK;
  const choix = ch.map((c, k) => {
    const d = tC + k * 0.22;
    const fin = k === ok ? `good .4s ${f(tR)}s forwards` : `bad .4s ${f(tR)}s forwards`;
    return `<span class="st" style="animation:up .35s ${f(d)}s both, ${fin}"><b>${L[k]}</b><span>${c}</span></span>`;
  }).join('');
  const ticks = [5, 4, 3, 2, 1].map((v, k) => `<span style="animation:tick 1s ${f(tT + k)}s both">${v}</span>`).join('');
  return `
<section class="seg" style="animation:show .01s ${f(t0)}s both, hide .25s ${f(tEnd - 0.25)}s forwards">
  <div class="prog">${Array.from({ length: n }, (_, k) => `<span class="${k === i ? 'on' : k < i ? 'done' : ''}">${k + 1}</span>`).join('')}${i === n - 1 ? `<span class="dur" style="animation:popr .5s ${f(t0 + 0.2)}s both">Le plus dur</span>` : ''}</div>
  <p class="calc" style="animation:pop .5s ${f(tQ)}s both"><span>${calc}&nbsp;=</span><span class="slot"><span class="q" style="animation:out .2s ${f(tR)}s forwards">?</span><span class="ans" style="animation:pop .5s ${f(tR + 0.1)}s both">${ch[ok]}</span></span></p>
  <div class="ch">${choix}</div>
  <span class="tlab" style="animation:up .3s ${f(tT)}s both, out .2s ${f(tR - 0.2)}s forwards">Réponds en 5 secondes&nbsp;!</span>
  <div class="timer" style="animation:up .3s ${f(tT)}s both, out .2s ${f(tR - 0.2)}s forwards"><i style="animation:bar ${THINK}s ${f(tT)}s linear forwards"></i></div>
  <div class="count">${ticks}</div>
  <div class="why" style="animation:up .5s ${f(tR + 0.4)}s both">${why}<small>${piege}</small></div>
</section>`;
}

function page(v) {
  const n = v.q.length;
  const total = INTRO + n * SEG + OUTRO;
  const segs = v.q.map((q, i) => segment(q, i, n, INTRO + i * SEG, v.niveau)).join('');
  const tO = INTRO + n * SEG;
  const sfx = [[0.05, 'pop', 0.8, 1], [2.0, 'whoosh', 0.6, 1.2], [3.35, 'whoosh', 0.8, 1.2]]
    .concat(...v.q.map((q, i) => sonsSegment(i, INTRO + i * SEG, q[1].length)))
    .concat([[tO - 0.12, 'whoosh', 1, 1], [tO + 0.25, 'pop', 0.8, 1], [tO + 2.2, 'pop', 0.8, 1.1]])
    .map(([t, nom, g, vit]) => [Number(t.toFixed(3)), nom, g, vit]);
  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>${v.titre} (TikTok / Reels)</title>
<!-- Généré par marketing/outils/generer-videos.js : modifier le générateur, pas ce fichier. -->
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600..800&family=Inter:wght@400..800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../../../brand/tokens.css">
<style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1920px;overflow:hidden}
body{background:var(--${v.fond});color:var(--ink);font-family:var(--font-body);-webkit-font-smoothing:antialiased;position:relative}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(10,15,31,.06) 2px,transparent 2px),linear-gradient(90deg,rgba(10,15,31,.06) 2px,transparent 2px);background-size:72px 72px}
.logo{position:absolute;left:80px;top:150px;height:92px;z-index:5}
.seg{position:absolute;inset:0;opacity:0}
.band{position:absolute;left:80px;right:140px;top:276px;background:var(--ink);color:#fff;border-radius:22px;padding:22px 30px;font:800 50px/1.05 var(--font-display);letter-spacing:-.02em;z-index:5}
.band b{color:var(--yellow)}
.prog{position:absolute;left:80px;top:410px;display:flex;gap:14px;align-items:center}
.prog span{width:64px;height:64px;display:grid;place-items:center;border:4px solid var(--ink);border-radius:50%;background:#fff;font:800 32px var(--font-display)}
.prog span.done{background:var(--ink);color:var(--yellow)}
.prog span.on{background:var(--blue);color:#fff;transform:scale(1.15)}
.prog span.dur{width:auto;height:auto;border-radius:16px;padding:12px 22px;background:var(--coral);color:#fff;margin-left:16px;font-size:36px;opacity:0;transform:rotate(-3deg)}
.st{display:inline-flex;align-items:center;font:800 78px/1 var(--font-display);letter-spacing:-.01em;padding:18px 44px;min-width:460px;border:5px solid var(--ink);border-radius:22px;background:#fff;box-shadow:8px 8px 0 var(--ink)}
.st b{margin-right:28px;color:var(--blue-700)}
.calc{position:absolute;left:80px;top:510px;font:800 190px/1.1 var(--font-display);letter-spacing:-.045em;white-space:nowrap;display:flex;gap:30px;align-items:baseline}
.slot{position:relative;display:inline-block}
.q{color:var(--blue-700)}
sup{font-size:.55em;vertical-align:.75em;line-height:0;letter-spacing:0}
.ans{position:absolute;left:0;top:0;color:var(--mint-700);opacity:0}
.ch{position:absolute;left:80px;top:850px;display:flex;flex-direction:column;gap:30px}
.tlab{position:absolute;left:80px;top:1340px;font:800 48px var(--font-display)}
.timer{position:absolute;left:80px;right:140px;top:1410px;height:34px;border:5px solid var(--ink);border-radius:20px;background:#fff;overflow:hidden}
.timer i{position:absolute;inset:0;background:var(--ink);transform-origin:left;transform:scaleX(0)}
.count{position:absolute;right:170px;top:880px;font:800 260px/1 var(--font-display);color:var(--coral-700)}
.count span{position:absolute;right:0;opacity:0}
.why{position:absolute;left:80px;top:1300px;width:860px;background:#fff;border:5px solid var(--ink);border-radius:28px;box-shadow:12px 12px 0 var(--ink);padding:30px 36px;font:700 52px/1.22 var(--font-display);opacity:0}
.why b{color:var(--blue-700)}
.why small{display:block;font:600 38px/1.3 var(--font-body);color:var(--muted);margin-top:12px}
.big{position:absolute;left:80px;right:140px;top:590px;font:800 150px/1 var(--font-display);letter-spacing:-.045em}
.big em{font-style:normal;color:var(--blue-700)}
.big span{display:block;opacity:0}
.stk{position:absolute;left:80px;top:400px;font:800 54px/1 var(--font-display);padding:22px 34px;border:5px solid var(--ink);border-radius:22px;background:var(--coral);color:#fff;box-shadow:8px 8px 0 var(--ink);transform:rotate(-3deg);opacity:0}
.intro,.outro{position:absolute;inset:0;opacity:0}
@keyframes pop{0%{opacity:0;transform:scale(.4)}70%{opacity:1;transform:scale(1.08)}100%{opacity:1;transform:scale(1)}}
@keyframes popr{0%{opacity:0;transform:scale(.4) rotate(-3deg)}70%{opacity:1;transform:scale(1.08) rotate(-3deg)}100%{opacity:1;transform:rotate(-3deg)}}
@keyframes up{from{opacity:0;transform:translateY(60px)}to{opacity:1;transform:none}}
@keyframes out{to{opacity:0}}
@keyframes show{to{opacity:1}}
@keyframes hide{to{opacity:0}}
@keyframes bar{to{transform:scaleX(1)}}
@keyframes tick{0%{opacity:0;transform:scale(1.6)}15%{opacity:1;transform:scale(1)}85%{opacity:1}100%{opacity:0}}
@keyframes good{to{background:var(--mint);transform:scale(1.06)}}
@keyframes bad{to{opacity:.3;transform:scale(.94)}}
</style>
</head>
<body data-duration="${total}" data-cover="1.8" data-voix='${JSON.stringify([[VOIX_INTRO(v.code), VOIX_DEBUT], ...v.q.map((q, i) => [VOIX_REPONSE(q[2]), Number((INTRO + i * SEG + 1.8 + THINK + VOIX_REPONSE_DELAI).toFixed(2))]), [VOIX_FIN, Number((tO + 0.3).toFixed(2))]])}' data-sfx='${JSON.stringify(sfx)}' data-musique="${MUSIQUE}">
<script>
// Ajuste la taille de chaque calcul pour que la réponse tienne avant x = 940 (zone sûre).
addEventListener('DOMContentLoaded', () => document.fonts.ready.then(() => {
  for (const c of document.querySelectorAll('.calc')) {
    const ans = c.querySelector('.ans');
    let px = 190;
    while (px > 110) {
      c.style.fontSize = px + 'px';
      const fin = c.offsetLeft + c.firstElementChild.offsetWidth + 30 + ans.offsetWidth; // offset* ignore les transformations
      if (fin <= 930) break;
      px -= 6;
    }
  }
}));
</script>
<div class="grid"></div>
<img class="logo" src="../../../brand/logo-stud-plus-sur-jaune.svg" alt="Stud+">
<p class="band"><b>Spécial ${v.niveau}</b> · ${n} défis sans calculatrice</p>
<section class="intro" style="animation:show .01s 0s both, hide .25s ${f(INTRO - 0.25)}s forwards">
  <p class="big" style="top:640px"><span style="animation:up .3s .1s both, out .15s 2.0s forwards">As-tu vraiment</span><span style="animation:up .3s .95s both, out .15s 2.0s forwards"><em>le niveau ${v.niveau}&nbsp;?</em></span></p>
  <p class="big" style="top:640px"><span style="animation:up .3s 2.1s both, out .15s 3.3s forwards">Vérifions ça</span><span style="animation:up .3s 2.6s both, out .15s 3.3s forwards"><em>ensemble.</em></span></p>
  <p class="big" style="top:640px"><span style="animation:up .3s 3.45s both">Réponds en</span><span style="animation:up .3s 3.65s both"><em>5&nbsp;secondes.</em></span></p>
  <div class="timer" style="top:1000px;opacity:0;animation:up .3s 3.55s both"><i style="animation:bar ${f(INTRO - 3.7)}s 3.6s linear forwards"></i></div>
</section>
${segs}
<section class="outro" style="animation:show .01s ${f(tO)}s both">
  <p class="big" style="top:520px"><span style="animation:up .35s ${f(tO + 0.25)}s both">Combien de</span><span style="animation:up .35s ${f(tO + 0.95)}s both">bonnes</span><span style="animation:up .35s ${f(tO + 1.2)}s both">réponses&nbsp;?</span><span style="animation:up .4s ${f(tO + 2.2)}s both;font-size:76px;letter-spacing:-.02em;margin-top:44px"><em>Dites-le-nous en commentaire.</em></span></p>
</section>
</body>
</html>
`;
}

for (const v of VIDEOS) {
  fs.writeFileSync(path.join(SRC, v.nom + '.html'), page(v));
  console.log('HTML : marketing/videos/src/' + v.nom + '.html');
}
