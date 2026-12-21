// Génère les gabarits HTML des posts 29 à 38 (série « Brevet blanc », niveau 3e) dans marketing/visuels/src/.
// Utilisation : node marketing/outils/generer-serie-brevet.js
// Puis : node marketing/outils/exporter-visuels.js post-29 (ou post-3 pour 30 à 38).
// Les faits sont vérifiés dans marketing/studio/legendes-brevet-blanc.md (section Sources).

const { page: base, PRIX, X, OK } = require('./gabarit-pop');

const TROIS = '3<sup>e</sup>';
// Quelques couvertures (posts 29, 33 et 38) sur le fond encre, avec la lumière bleue recentrée derrière le titre.
// Les autres gardent leur couleur : le fil doit varier.
const GLOW = '<div class="glow" style="width:780px;height:780px;background:#2F5BFF;left:140px;top:20px"></div>';
const COVER_CSS = `.bg-dark .u-mark{background:none;color:var(--yellow)}.bg-dark .c7{color:var(--coral)}.bg-dark .copy p{color:var(--muted-dark)}.bg-dark .copy p b{color:var(--white)}.bg-dark .rule{color:var(--muted-dark)}.bg-dark .rule b{color:var(--white)}`;
const page = (o) => {
  if (/^post-(29|33|38)-.*-1$/.test(o.nom)) {
    const plus = (o.deco || '').match(/<span class="plus"[^>]*><\/span>/g) || [];
    o = { ...o, bg: 'dark', pillCls: 'pill-yellow', deco: GLOW + plus.join(''), css: (o.css || '') + COVER_CSS };
  }
  return base({ niveau: TROIS, gen: 'generer-serie-brevet.js', ...o });
};
const INK_Y = 'pill-ghost" style="background:var(--ink);color:var(--yellow);border:0';
const INK_W = 'pill-ghost" style="background:var(--ink);color:var(--white);border:0';
const out = [];

/* Styles partagés : listes numérotées et étapes */
const NUM = `.nl{list-style:none;margin:44px 0 0;padding:0;display:grid;gap:30px}.nl li{display:grid;grid-template-columns:90px 1fr;gap:24px;align-items:start;background:var(--white);color:var(--ink);border:4px solid var(--ink);border-radius:28px;padding:32px 32px;box-shadow:10px 10px 0 var(--ink)}.nl .n{font-family:var(--font-display);font-weight:800;font-size:76px;line-height:.9;color:var(--blue-700)}.nl b{display:block;font-family:var(--font-display);font-weight:800;font-size:46px;letter-spacing:-.015em;line-height:1.1}.nl span.t{display:block;margin-top:10px;font-size:32px;line-height:1.32;color:var(--muted)}`;
const Q2 = `.q2{margin-top:44px;font-size:40px;line-height:1.3;font-weight:600;color:var(--muted-dark)}.q2 b{color:var(--white)}`;

/* ---------- Post 29 · Le plan des 3 semaines (4 slides) ---------- */
out.push(page({
  nom: 'post-29-plan-brevet-blanc-1', titre: 'Post 29 · Brevet blanc : le plan (1/4)', bg: 'dark', pill: 'Brevet blanc', count: '1 / 4', next: '3 semaines avant',
  deco: '<div class="glow" style="width:640px;height:640px;background:#2F5BFF;right:-180px;top:320px"></div><span class="plus" style="--s:150px; right:90px; top:640px"></span>',
  css: `.tl{margin-top:60px;display:flex;gap:18px}.tl span{font-family:var(--font-display);font-weight:800;font-size:40px;padding:20px 28px;border-radius:20px;background:var(--ink-2);border:2px solid rgba(255,255,255,.14)}.tl span.on{background:var(--yellow);color:var(--ink);border-color:var(--yellow)}.sub{margin-top:44px;font-size:38px;line-height:1.35;color:var(--muted-dark);font-weight:500}.sub b{color:var(--white)}`,
  body: `  <p class="kicker">Maths · Physique-chimie</p>
  <h1 class="t-xxl">Le brevet blanc approche.<br><span class="hl">Le plan en 3 semaines.</span></h1>
  <div class="tl"><span class="on">J − 21</span><span>J − 14</span><span>J − 7</span></div>
  <p class="sub">Pas besoin de tout réviser la veille. <b>30 minutes par jour suffisent</b>, si elles sont bien placées.</p>`,
}));
const semaines = [
  ['3 semaines avant', 'On fait le point.', [['Listez les chapitres', ' vus depuis la rentrée, en maths et en physique-chimie.'], ['Pour chacun, une case&nbsp;:', ' « je sais », « à revoir » ou « je ne sais pas ».'], ['Commencez par les « à revoir »&nbsp;:', ' ce sont les points les plus faciles à gagner.']], '2 semaines avant'],
  ['2 semaines avant', 'On s’entraîne comme au brevet.', [['Un exercice par jour, 30 minutes,', ' sans regarder la correction.'], ['Puis on corrige,', ' et on note chaque erreur dans un carnet.'], ['Les annales du brevet', ' (les sujets des années passées) sont en accès libre en ligne.']], 'La dernière semaine'],
  ['La dernière semaine', 'On se met en conditions.', [['Un sujet complet, chronométré,', ' sans téléphone, à un bureau.'], ['Une fiche par chapitre&nbsp;:', ' formules, méthodes, erreurs du carnet.'], ['La veille&nbsp;:', ' on relit les fiches, on prépare la trousse, et on dort.']], 'CTA'],
];
semaines.forEach(([when, h, items, next], i) => {
  const last = next === 'CTA';
  out.push(page({
    nom: `post-29-plan-brevet-blanc-${i + 2}`, titre: `Post 29 · Brevet blanc : le plan (${i + 2}/4)`, bg: last ? 'yellow' : 'paper', pill: `Étape ${i + 1} / 3`, pillCls: last ? INK_Y : 'pill-blue', count: `${i + 2} / 4`, next,
    css: `.bullets{margin-top:44px;gap:28px}.bullets li{background:var(--white);border:3px solid var(--ink);border-radius:26px;padding:32px 30px;box-shadow:8px 8px 0 var(--ink);font-size:39px}.price{margin-top:36px;background:var(--ink);color:var(--white)}${last ? '.bullets{margin-top:34px;gap:22px}.bullets li{padding:22px 26px;font-size:35px}.price{margin-top:30px}' : ''}`,
    body: `  <span class="when">${when}</span>
  <h2 class="t-l" style="margin-top:22px">${h}</h2>
  <ul class="bullets">${items.map(([b, t]) => `<li><span class="check"></span><span><b>${b}</b>${t}</span></li>`).join('')}</ul>
  ${last ? PRIX : ''}`,
  }));
});

/* ---------- Post 30 · Les 6 formules de maths du brevet (8 slides : couverture, une formule par slide, récap) ---------- */
const FORMULES = [
  ['Calcul littéral', 'k(a + b) = ka + kb', 'Pour développer&nbsp;: le nombre devant la parenthèse multiplie <b>chaque</b> terme.', '3(x + 4) = 3x + 12', '3(x + 4) = 3x + 4&nbsp;: le 4 n’a pas été multiplié.'],
  ['Pythagore', 'BC² = AB² + AC²', 'Dans un triangle rectangle en A. BC est le grand côté, l’hypoténuse.', 'AB = 3, AC = 4 → BC² = 9 + 16 = 25 → BC = 5', 'S’arrêter à BC² = 25. Il manque la racine carrée&nbsp;: <span class="nowrap">BC = 5.</span>'],
  ['Thalès', 'AM/AB = AN/AC = MN/BC', 'Quand (MN) et (BC) sont parallèles. Le petit triangle en haut, le grand en bas.', 'AM = 2, AB = 6, BC = 9 → MN = 9 × 2 ÷ 6 = 3', 'Mélanger les côtés des deux triangles dans une même fraction.'],
  ['Fonction affine', 'f(x) = ax + b', 'a est le coefficient directeur, b l’ordonnée à l’origine.', 'f(x) = 2x + 1 → l’image de 3 est f(3) = 7', 'Confondre image et antécédent&nbsp;: 7 est l’image de 3, et 3 un antécédent de 7.'],
  ['Pourcentages', 'prix × (1 + t/100)', 'Pour une hausse de t&nbsp;%. Pour une baisse&nbsp;: <span class="nowrap">prix × (1 − t/100).</span>', '80 € + 15 % → 80 × 1,15 = 92 €', 'Croire que + 20 % puis − 20 % s’annulent. On finit à <span class="nowrap">− 4 %.</span>'],
  ['Probabilité', 'P = <span class="frac"><span>cas favorables</span><span>cas possibles</span></span>', 'Une probabilité est toujours comprise entre 0 et 1.', '3 boules rouges et 5 bleues → P(rouge) = 3/8', 'Diviser par le nombre de boules bleues (3/5) au lieu du total (8).'],
];
out.push(page({
  nom: 'post-30-fiche-maths-brevet-1', titre: 'Post 30 · Les 6 formules du brevet (1/8)', bg: 'blue', pill: 'Fiche à enregistrer', count: '1 / 8', next: 'Formule 1',
  deco: '<span class="plus" style="--s:130px; right:90px; top:860px"></span>',
  css: `.chips{margin-top:50px;display:flex;flex-wrap:wrap;gap:18px}.chips .sticker{font-size:38px}.sub{margin-top:50px;font-size:38px;line-height:1.35;color:#DCE4FF;font-weight:500}.sub b{color:var(--white)}`,
  body: `  <p class="kicker">Maths · Brevet blanc</p>
  <h1 class="t-xxl">Les 6 formules de maths <span class="hl">du brevet.</span></h1>
  <div class="chips">${FORMULES.map(([c], i) => `<span class="sticker${i % 3 === 0 ? ' y' : ''}" style="--r:${[-3, 2, -1, 3, -2, 1][i]}deg">${c}</span>`).join('')}</div>
  <p class="sub">Une formule par slide, avec un exemple et <b>le piège qui coûte des points.</b></p>`,
}));
/* Schémas des 6 formules (viewBox 440 × 360, couleurs de la marque) */
const T = (x, y, t, o = '') => `<text x="${x}" y="${y}" ${o}>${t}</text>`;
const FONT = 'font-family="Bricolage Grotesque" font-weight="800"';
const FIGS = [
  // 1 · Calcul littéral : l'aire d'un rectangle 3 × (x + 4)
  `<g ${FONT} text-anchor="middle"><rect x="70" y="80" width="200" height="190" rx="10" fill="#2F5BFF"/><rect x="270" y="80" width="120" height="190" rx="10" fill="#FFC531"/><rect x="70" y="80" width="320" height="190" rx="10" fill="none" stroke="#0A0F1F" stroke-width="6"/><line x1="270" y1="80" x2="270" y2="270" stroke="#0A0F1F" stroke-width="6"/>${T(170, 60, 'x', 'font-size="40" fill="#0A0F1F"')}${T(330, 60, '4', 'font-size="40" fill="#0A0F1F"')}${T(42, 190, '3', 'font-size="40" fill="#0A0F1F"')}${T(170, 192, '3x', 'font-size="56" fill="#FFFFFF"')}${T(330, 192, '12', 'font-size="56" fill="#0A0F1F"')}${T(230, 330, '3 × (x + 4) = 3x + 12', 'font-size="30" fill="#0A0F1F"')}</g>`,
  // 2 · Pythagore : triangle rectangle 3, 4, 5
  `<g ${FONT}><path d="M90 300 L90 70 L390 300 Z" fill="#E8EDFF" stroke="#0A0F1F" stroke-width="6" stroke-linejoin="round"/><line x1="90" y1="70" x2="390" y2="300" stroke="#FF5B4A" stroke-width="12" stroke-linecap="round"/><path d="M90 268 L122 268 L122 300" fill="none" stroke="#0A0F1F" stroke-width="5"/>${T(62, 192, '3', 'font-size="44" fill="#0A0F1F" text-anchor="middle"')}${T(240, 344, '4', 'font-size="44" fill="#0A0F1F" text-anchor="middle"')}${T(262, 168, 'BC = 5', 'font-size="40" fill="#D93A2B"')}${T(70, 330, 'A', 'font-size="30" fill="#4A5270"')}${T(70, 64, 'B', 'font-size="30" fill="#4A5270"')}${T(398, 330, 'C', 'font-size="30" fill="#4A5270"')}</g>`,
  // 3 · Thalès : (MN) parallèle à (BC)
  `<g ${FONT}><path d="M220 40 L50 310 L390 310 Z" fill="#FFFFFF" stroke="#0A0F1F" stroke-width="6" stroke-linejoin="round"/><path d="M220 40 L163 130 L277 130 Z" fill="#FFC531" stroke="#0A0F1F" stroke-width="6" stroke-linejoin="round"/><line x1="163" y1="130" x2="277" y2="130" stroke="#2F5BFF" stroke-width="10" stroke-linecap="round"/><line x1="50" y1="310" x2="390" y2="310" stroke="#2F5BFF" stroke-width="10" stroke-linecap="round"/>${T(220, 28, 'A', 'font-size="30" fill="#4A5270" text-anchor="middle"')}${T(140, 132, 'M', 'font-size="30" fill="#4A5270" text-anchor="end"')}${T(290, 132, 'N', 'font-size="30" fill="#4A5270"')}${T(30, 340, 'B', 'font-size="30" fill="#4A5270"')}${T(396, 340, 'C', 'font-size="30" fill="#4A5270"')}${T(220, 210, '(MN) // (BC)', 'font-size="30" fill="#2449D8" text-anchor="middle"')}</g>`,
  // 4 · Fonction affine : f(x) = 2x + 1
  `<g ${FONT}><line x1="60" y1="320" x2="420" y2="320" stroke="#0A0F1F" stroke-width="4"/><line x1="60" y1="330" x2="60" y2="14" stroke="#0A0F1F" stroke-width="4"/>${[1, 2, 3, 4].map((k) => `<line x1="${60 + k * 80}" y1="314" x2="${60 + k * 80}" y2="326" stroke="#0A0F1F" stroke-width="4"/>${T(60 + k * 80, 352, k, 'font-size="26" fill="#4A5270" text-anchor="middle"')}`).join('')}<line x1="60" y1="282" x2="380" y2="16" stroke="#2F5BFF" stroke-width="9" stroke-linecap="round"/><line x1="300" y1="54" x2="300" y2="320" stroke="#FF5B4A" stroke-width="4" stroke-dasharray="10 8"/><line x1="60" y1="54" x2="300" y2="54" stroke="#FF5B4A" stroke-width="4" stroke-dasharray="10 8"/><circle cx="300" cy="54" r="12" fill="#FF5B4A" stroke="#0A0F1F" stroke-width="4"/><circle cx="60" cy="282" r="11" fill="#FFC531" stroke="#0A0F1F" stroke-width="4"/>${T(46, 62, '7', 'font-size="28" fill="#D93A2B" text-anchor="end"')}${T(84, 292, 'b = 1', 'font-size="28" fill="#0A0F1F"')}${T(318, 98, 'f(3) = 7', 'font-size="30" fill="#D93A2B"')}</g>`,
  // 5 · Pourcentages : 80 € puis + 15 %
  `<g ${FONT}><rect x="30" y="70" width="280" height="80" rx="14" fill="#2F5BFF"/>${T(48, 124, '80 €', 'font-size="38" fill="#FFFFFF"')}<rect x="30" y="220" width="280" height="80" rx="14" fill="#2F5BFF"/><rect x="304" y="220" width="48" height="80" rx="10" fill="#FFC531" stroke="#0A0F1F" stroke-width="4"/>${T(48, 274, '80 €', 'font-size="38" fill="#FFFFFF"')}${T(328, 206, '+ 12 €', 'font-size="28" fill="#0A0F1F" text-anchor="middle"')}${T(362, 272, '92 €', 'font-size="36" fill="#0A0F1F"')}${T(30, 50, 'Avant', 'font-size="26" fill="#4A5270"')}${T(30, 340, 'Après + 15 % : × 1,15', 'font-size="26" fill="#4A5270"')}</g>`,
  // 6 · Probabilité : 3 boules rouges, 5 bleues
  `<g ${FONT}><path d="M110 70 Q110 40 140 40 L300 40 Q330 40 330 70 L360 300 Q362 330 330 330 L110 330 Q78 330 80 300 Z" fill="#FFFFFF" stroke="#0A0F1F" stroke-width="6"/>${[[150, 120, 1], [220, 110, 0], [290, 125, 1], [135, 200, 0], [205, 190, 0], [275, 200, 1], [165, 275, 0], [245, 275, 0]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="32" fill="${r ? '#FF5B4A' : '#2F5BFF'}" stroke="#0A0F1F" stroke-width="4"/>`).join('')}</g>`,
];
FORMULES.forEach(([chap, f, quand, ex, piege], i) => {
  const yellow = i % 2 === 1;
  out.push(page({
    nom: `post-30-fiche-maths-brevet-${i + 2}`, titre: `Post 30 · Les 6 formules du brevet (${i + 2}/8)`, bg: yellow ? 'yellow' : 'paper', pill: `Formule ${i + 1} / 6`, pillCls: yellow ? INK_Y : 'pill-blue', count: `${i + 2} / 8`, next: i === 5 ? 'Le récap' : `Formule ${i + 2}`,
    css: `.num{display:flex;align-items:center;gap:22px;margin-top:20px}.num .mega{font-size:104px;color:${yellow ? 'var(--ink)' : 'var(--blue)'}}.num p{font-size:34px;font-weight:800;text-transform:uppercase;letter-spacing:.07em;line-height:1.2}.fx{margin-top:20px;font-size:${[90, 96, 78, 110, 90, 84][i]}px;white-space:nowrap;line-height:1;display:flex;align-items:center;gap:.25em}.frac{display:inline-flex;flex-direction:column;align-items:center;font-size:.62em;line-height:1.15}.frac span+span{border-top:7px solid currentColor;padding-top:.08em}.duo{margin-top:30px;display:grid;grid-template-columns:470px 1fr;gap:30px;align-items:stretch}.fig{padding:14px 14px;display:flex;align-items:center}.fig svg{width:100%;height:auto;display:block}.side{display:flex;align-items:center}.q{font-size:36px;line-height:1.34;font-weight:500}.q b{font-weight:800}.ex{padding:20px 30px;margin-top:30px}.ex .label{color:var(--muted)}.ex p{font-family:var(--font-display);font-weight:800;font-size:${ex.length > 40 ? 38 : 46}px;white-space:nowrap;letter-spacing:-.015em;margin-top:8px;line-height:1.22}.pg{margin-top:26px;background:#FFE3DF;color:#5C1A12;border:4px solid var(--coral-700);border-radius:24px;padding:22px 30px;font-size:32px;line-height:1.32;font-weight:600}.pg b{display:block;font-size:23px;font-weight:800;text-transform:uppercase;letter-spacing:.08em;color:var(--coral-700);margin-bottom:6px}`,
    body: `  <div class="num"><span class="mega">${i + 1}</span><p>${chap}</p></div>
  <p class="mega fx">${f}</p>
  <div class="duo">
    <div class="slab fig"><svg viewBox="0 0 440 360" aria-hidden="true">${FIGS[i]}</svg></div>
    <div class="side"><p class="q">${quand}</p></div>
  </div>
  <div class="slab ex${yellow ? '' : ' b'}"><span class="label">Exemple</span><p>${ex}</p></div>
  <div class="pg"><b>Le piège</b>${piege}</div>`,
  }));
});
out.push(page({
  nom: 'post-30-fiche-maths-brevet-8', titre: 'Post 30 · Les 6 formules du brevet (8/8)', bg: 'blue', pill: 'Le récap', count: '8 / 8', next: 'SAVE',
  css: `.fiche{margin-top:34px}.fiche td{height:104px;font-size:42px;padding:0 26px}.fiche th{padding:18px 26px}.fiche td.g{font-family:var(--font-body);font-size:28px;font-weight:700;white-space:normal;line-height:1.2;width:31%}.fiche small{font-family:var(--font-body);font-size:22px;font-weight:600;color:var(--muted)}`,
  body: `  <h2 class="t-l">Le récap <span class="hl">à enregistrer.</span></h2>
  <table class="fiche">
    <tr><th>Chapitre</th><th>La formule</th></tr>
    <tr><td class="g">Calcul littéral</td><td>k(a + b) = ka + kb</td></tr>
    <tr class="hi"><td class="g">Pythagore</td><td>BC² = AB² + AC² <small>(angle droit en A)</small></td></tr>
    <tr><td class="g">Thalès</td><td>AM/AB = AN/AC = MN/BC</td></tr>
    <tr><td class="g">Fonction affine</td><td>f(x) = ax + b</td></tr>
    <tr class="hi"><td class="g">Hausse de t&nbsp;%</td><td>prix × (1 + t/100)</td></tr>
    <tr><td class="g">Probabilité</td><td>cas favorables / cas possibles</td></tr>
  </table>`,
}));

/* ---------- Post 31 · Défi Pythagore (2 slides) ---------- */
out.push(page({
  nom: 'post-31-defi-pythagore-1', titre: 'Post 31 · Défi Pythagore (1/2)', bg: 'yellow', pill: 'Défi', pillCls: INK_Y, count: '1 / 2', next: 'Réponse',
  css: `.fig{margin-top:26px;display:block}.ch{margin-top:30px;display:flex;gap:24px}.ch .sticker{font-size:50px;padding:20px 30px}.rule{margin-top:56px;font-size:40px;line-height:1.3;font-weight:600}.rule b{font-weight:800}`,
  body: `  <h2 class="t-l">Combien mesure <span class="hl">le grand côté&nbsp;?</span></h2>
  <svg class="fig" width="900" height="470" viewBox="0 0 900 470" aria-hidden="true">
    <path d="M220 420 L220 60 L700 420 Z" fill="#FFFFFF" stroke="#0A0F1F" stroke-width="8" stroke-linejoin="round"/>
    <path d="M220 370 L270 370 L270 420" fill="none" stroke="#0A0F1F" stroke-width="6"/>
    <g font-family="Bricolage Grotesque" font-weight="800" fill="#0A0F1F">
      <text x="196" y="256" font-size="60" text-anchor="end">6 cm</text>
      <text x="460" y="468" font-size="60" text-anchor="middle">8 cm</text>
      <text x="500" y="218" font-size="96" fill="#2449D8">?</text>
    </g>
  </svg>
  <div class="ch"><span class="sticker" style="--r:0deg">A · 14 cm</span><span class="sticker" style="--r:0deg">B · 10 cm</span><span class="sticker" style="--r:0deg">C · 48 cm</span></div>
  <p class="rule">Un classique du brevet.<br><b>A, B ou C&nbsp;? Répondez en commentaire.</b></p>`,
}));
out.push(page({
  nom: 'post-31-defi-pythagore-2', titre: 'Post 31 · Défi Pythagore (2/2)', bg: 'dark', pill: 'La réponse', count: '2 / 2', next: 'CTA',
  deco: '<div class="glow" style="width:620px;height:620px;background:#16C79A;right:-160px;top:120px"></div>',
  css: `.duo{display:grid;grid-template-columns:1fr 1fr;gap:26px;margin-top:40px}.duo .slab{padding:34px 34px}.duo .big{font-size:92px;margin-top:8px;white-space:nowrap}.duo p{font-size:31px;line-height:1.3;margin-top:12px}.calc{margin-top:48px;font-family:var(--font-display);font-weight:800;font-size:62px;letter-spacing:-.02em;line-height:1.25}.calc .m{color:var(--muted-dark);font-weight:700}`,
  body: `  <p class="kicker">La bonne réponse</p>
  <h2 class="mega" style="font-size:220px;margin-top:6px"><span class="y">10&nbsp;cm</span></h2>
  <div class="duo">
    <div class="slab c"><span class="label c7">Le piège</span><p class="big c7"><span class="strike">14</span></p><p>6 + 8&nbsp;: on a additionné les côtés. Pythagore travaille avec les carrés.</p></div>
    <div class="slab m"><span class="label m7">La règle</span><p class="big m7">a² + b²</p><p>Dans un triangle rectangle, le carré du grand côté est la somme des deux autres carrés.</p></div>
  </div>
  <p class="calc">6² + 8² = 36 + 64 = 100<br><span class="m">et</span> √100 = <span class="y">10</span></p>`,
}));

/* ---------- Post 32 · Pythagore ou Thalès ? (2 slides) ---------- */
out.push(page({
  nom: 'post-32-pythagore-ou-thales-1', titre: 'Post 32 · Pythagore ou Thalès (1/2)', bg: 'coral', pill: 'Méthode', pillCls: INK_W, count: '1 / 2', next: 'La réponse',
  deco: '<span class="plus" style="--s:140px; right:80px; top:220px"></span>',
  css: `.vs{margin-top:60px;font-size:170px;line-height:.92}.vs .w{color:var(--white)}.vs small{display:block;font-size:.42em;letter-spacing:-.01em;margin:16px 0}.sub{margin-top:56px;font-size:40px;line-height:1.3;font-weight:600}`,
  body: `  <p class="kicker">La question qu’on se pose à chaque exercice</p>
  <p class="mega vs">Pythagore<small>ou</small><span class="w">Thalès&nbsp;?</span></p>
  <p class="sub">Une seule question suffit pour choisir.<br>Glissez pour la découvrir.</p>`,
}));
out.push(page({
  nom: 'post-32-pythagore-ou-thales-2', titre: 'Post 32 · Pythagore ou Thalès (2/2)', bg: 'paper', pill: 'La réponse', pillCls: 'pill-blue', count: '2 / 2', next: 'SAVE',
  css: `.g{margin-top:36px;display:grid;gap:26px}.g .slab .q{font-size:30px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;opacity:.75}.g .slab .a{font-family:var(--font-display);font-weight:800;font-size:80px;letter-spacing:-.025em;line-height:1;margin-top:12px}.g .slab p{font-size:33px;line-height:1.32;margin-top:14px}.g .slab{padding:32px 38px}.tp{margin-top:34px;font-size:33px;line-height:1.36}`,
  body: `  <h2 class="t-l">Regardez la figure. <span class="hl">Que voyez-vous&nbsp;?</span></h2>
  <div class="g">
    <div class="slab y"><span class="q">Un angle droit&nbsp;?</span><p class="a">→ Pythagore</p><p>Pour calculer une longueur dans un triangle rectangle.</p></div>
    <div class="slab b"><span class="q">Deux droites parallèles&nbsp;?</span><p class="a">→ Thalès</p><p>Pour calculer une longueur dans deux triangles emboîtés ou en papillon.</p></div>
  </div>
  <p class="tp"><b>Et pour prouver&nbsp;?</b> Montrer qu’un angle est droit&nbsp;: réciproque de Pythagore. Montrer que deux droites sont parallèles&nbsp;: réciproque de Thalès.</p>`,
}));

/* ---------- Post 33 · Vrai ou faux : +20 % puis −20 % (2 slides) ---------- */
out.push(page({
  nom: 'post-33-pourcentages-1', titre: 'Post 33 · Vrai ou faux : les pourcentages (1/2)', bg: 'dark', pill: 'Vrai ou faux&nbsp;?', count: '1 / 2', next: 'Le verdict',
  deco: '<div class="glow" style="width:560px;height:560px;background:#FFC531;right:-160px;top:420px;opacity:.35"></div><span class="plus" style="--s:90px; right:90px; top:230px"></span>',
  css: Q2 + `.tags{margin-top:48px;display:flex;gap:22px;flex-wrap:wrap}.tags .sticker{font-size:56px}`,
  body: `  <p class="kicker">Pourcentages</p>
  <h1 class="t-xxl" style="font-size:108px">Un prix augmente de 20&nbsp;%, puis baisse de 20&nbsp;%. <span class="hl">Il revient au prix de départ.</span></h1>
  <div class="tags"><span class="sticker m" style="--r:-3deg">+ 20&nbsp;%</span><span class="sticker c" style="--r:3deg">− 20&nbsp;%</span></div>
  <p class="q2"><b>Vrai ou faux&nbsp;?</b> Votre avis en commentaire, avant de glisser.</p>`,
}));
out.push(page({
  nom: 'post-33-pourcentages-2', titre: 'Post 33 · Vrai ou faux : les pourcentages (2/2)', bg: 'paper', pill: 'Le verdict', pillCls: 'pill-blue', count: '2 / 2', next: 'CTA',
  css: `.vd{margin-top:14px}.vd.verdict{font-size:120px}.steps{margin-top:56px;display:flex;align-items:center;gap:14px}.steps .slab{padding:22px 24px;text-align:center;flex:1}.steps .slab{padding:30px 22px}.steps .slab b{display:block;font-family:var(--font-display);font-weight:800;font-size:70px;letter-spacing:-.02em;line-height:1}.steps .slab span{font-size:24px;font-weight:700;color:var(--muted)}.steps i{font-style:normal;font-family:var(--font-display);font-weight:800;font-size:30px;color:var(--muted);white-space:nowrap}.tp{margin-top:48px;font-size:37px;line-height:1.38}.tp .f{font-family:var(--font-display);font-weight:800}`,
  body: `  <span class="verdict no vd">FAUX</span>
  <div class="steps">
    <div class="slab"><b>100&nbsp;€</b><span>au départ</span></div><i>+ 20&nbsp;%</i>
    <div class="slab y"><b>120&nbsp;€</b><span>+ 20&nbsp;€</span></div><i>− 20&nbsp;%</i>
    <div class="slab c"><b>96&nbsp;€</b><span>− 24&nbsp;€</span></div>
  </div>
  <p class="tp"><b>Pourquoi&nbsp;?</b> La baisse de 20&nbsp;% se calcule sur 120&nbsp;€, pas sur 100&nbsp;€. On enlève donc 24&nbsp;€, pas 20&nbsp;€.</p>
  <p class="tp"><b>La méthode du brevet&nbsp;:</b> on multiplie. <span class="f">× 1,2</span> puis <span class="f">× 0,8</span>, c’est <span class="f">× 0,96</span>&nbsp;: une baisse de 4&nbsp;% au total.</p>`,
}));

/* ---------- Post 34 · Masse ou poids ? (2 slides) ---------- */
out.push(page({
  nom: 'post-34-masse-poids-1', titre: 'Post 34 · Vrai ou faux : masse et poids (1/2)', bg: 'blue', pill: 'Vrai ou faux&nbsp;?', count: '1 / 2', next: 'Le verdict',
  deco: '<span class="plus" style="--s:110px; right:80px; top:230px"></span>',
  css: `.q2{margin-top:60px;font-size:44px;line-height:1.3;font-weight:600;color:#DCE4FF}.q2 b{color:var(--white)}.moon{margin-top:56px;display:flex;align-items:center;gap:44px}.moon svg{width:300px;height:300px;flex:none}.moon p{font-size:40px;line-height:1.35;color:#DCE4FF;font-weight:600}`,
  body: `  <p class="kicker">Physique-chimie</p>
  <h1 class="t-xxl" style="font-size:112px">Sur la Lune, votre masse est <span class="hl">6 fois plus petite.</span></h1>
  <div class="moon">
    <svg width="230" height="230" viewBox="0 0 230 230" aria-hidden="true"><circle cx="115" cy="115" r="108" fill="#E3E6F0"/><circle cx="115" cy="115" r="108" fill="url(#lg)"/><defs><radialGradient id="lg" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#0A0F1F" stop-opacity=".35"/></radialGradient></defs><circle cx="80" cy="85" r="20" fill="#A9B1CC"/><circle cx="150" cy="70" r="12" fill="#A9B1CC"/><circle cx="140" cy="150" r="26" fill="#A9B1CC"/><circle cx="72" cy="155" r="10" fill="#A9B1CC"/></svg>
    <p>Un élève de 50&nbsp;kg monte dans la fusée.<br>Que dit la balance là-haut&nbsp;?</p>
  </div>
  <p class="q2"><b>Vrai ou faux&nbsp;?</b> Votre avis en commentaire.</p>`,
}));
out.push(page({
  nom: 'post-34-masse-poids-2', titre: 'Post 34 · Vrai ou faux : masse et poids (2/2)', bg: 'paper', pill: 'Le verdict', pillCls: 'pill-blue', count: '2 / 2', next: 'CTA',
  css: `.vd.verdict{font-size:120px;margin-top:14px}.duo{display:grid;grid-template-columns:1fr 1fr;gap:26px;margin-top:44px}.duo .slab{padding:28px 30px}.duo .k{font-size:25px;font-weight:800;text-transform:uppercase;letter-spacing:.07em;opacity:.75}.duo .h{white-space:nowrap;font-family:var(--font-display);font-weight:800;font-size:52px;letter-spacing:-.02em;line-height:1.05;margin-top:10px}.duo p{font-size:30px;line-height:1.32;margin-top:14px}.duo .r{white-space:nowrap;font-family:var(--font-display);font-weight:800;font-size:34px;margin-top:18px;line-height:1.3}.duo .slab{padding:34px 32px}.tp{margin-top:44px;font-size:36px;line-height:1.38}`,
  body: `  <span class="verdict no vd">FAUX</span>
  <div class="duo">
    <div class="slab y"><span class="k">La masse · en kg</span><p class="h">Ne change pas.</p><p>C’est la quantité de matière. Sur Terre ou sur la Lune&nbsp;:</p><p class="r">50&nbsp;kg</p></div>
    <div class="slab b"><span class="k">Le poids · en N</span><p class="h">Change.</p><p>C’est une force&nbsp;: <span class="nowrap">P = m × g.</span> Elle dépend de l’astre&nbsp;:</p><p class="r">Terre&nbsp;: 50 × 9,8 = 490&nbsp;N<br>Lune&nbsp;: 50 × 1,6 = 80&nbsp;N</p></div>
  </div>
  <p class="tp"><b>Au brevet&nbsp;:</b> une masse s’exprime en kilogrammes, un poids en newtons. Confondre les deux, c’est perdre les points de la question.</p>`,
}));

/* ---------- Post 35 · Le jour J : 6 réflexes (2 slides) ---------- */
const reflexes = [
  ['Lisez tout le sujet d’abord.', '5 minutes pour repérer les questions que vous savez faire.'],
  ['Commencez par ce que vous savez.', 'Les exercices sont indépendants&nbsp;: l’ordre est libre.'],
  ['Écrivez chaque calcul.', 'Une recherche, même incomplète, peut rapporter des points.'],
  ['Une phrase de réponse, avec l’unité.', '« Le grand côté mesure 10 cm. »'],
  ['Bloqué&nbsp;? Passez, et revenez.', 'Une question ratée ne doit pas en coûter trois.'],
  ['Gardez 10 minutes pour relire.', 'Unités, arrondis, questions oubliées.'],
];
[0, 1].forEach((k) => {
  out.push(page({
    nom: `post-35-jour-j-${k + 1}`, titre: `Post 35 · Le jour J (${k + 1}/2)`, bg: k ? 'paper' : 'yellow', pill: k ? 'Réflexes 4 à 6' : 'Le jour J', pillCls: k ? 'pill-blue' : INK_Y, count: `${k + 1} / 2`, next: k ? 'SAVE' : 'La suite',
    css: NUM + `.nl{margin-top:34px;gap:26px}.nl li{padding:26px 30px}`,
    body: `  ${k ? '<p class="kicker">Brevet blanc</p>' : ''}
  <h2 class="t-l"${k ? '' : ' style="font-size:76px"'}>${k ? 'Et les 3 derniers, <span class="hl">les plus oubliés.</span>' : 'Le jour du brevet blanc&nbsp;: <span class="u-mark">6 réflexes</span> qui font gagner des points.'}</h2>
  <ol class="nl">${reflexes.slice(k * 3, k * 3 + 3).map(([b, t], i) => `<li><span class="n">${k * 3 + i + 1}</span><span><b>${b}</b><span class="t">${t}</span></span></li>`).join('')}</ol>`,
  }));
});

/* ---------- Post 36 · Parents : brevet blanc raté (3 slides) ---------- */
out.push(page({
  nom: 'post-36-brevet-blanc-rate-1', titre: 'Post 36 · Brevet blanc raté (1/3)', bg: 'paper', pill: 'Parents', pillCls: 'pill-blue', count: '1 / 3', next: 'Que faire',
  deco: '<span class="plus" style="--s:120px; right:70px; top:200px"></span>',
  css: `.copy{margin-top:64px;display:flex;align-items:center;gap:34px}.grade{font-family:'Caveat',cursive;font-weight:700;font-size:104px;color:var(--coral-700);line-height:1;border:6px solid var(--coral-700);border-radius:50%;width:280px;height:280px;flex:none;display:grid;place-items:center;transform:rotate(-8deg);background:#fff}.copy p{font-size:39px;line-height:1.35;font-weight:600;color:var(--muted)}.copy p b{color:var(--ink)}`,
  body: `  <p class="kicker">Brevet blanc raté&nbsp;?</p>
  <h1 class="t-xxl" style="font-size:168px">C’est fait <span class="c7">pour ça.</span></h1>
  <div class="copy"><div class="grade">6/20</div><p>Le brevet blanc est une répétition. <b>Il sert à trouver les points perdus</b> tant qu’il est encore temps de les reprendre.</p></div>`,
}));
out.push(page({
  nom: 'post-36-brevet-blanc-rate-2', titre: 'Post 36 · Brevet blanc raté (2/3)', bg: 'paper', pill: 'Que faire', pillCls: 'pill-blue', count: '2 / 3', next: 'Et ensuite',
  css: NUM,
  body: `  <span class="when">La semaine qui suit</span>
  <h2 class="t-l" style="margin-top:22px">3 choses à faire <span class="hl">avec la copie.</span></h2>
  <ol class="nl">
    <li><span class="n">1</span><span><b>La reprendre ensemble.</b><span class="t">Exercice par exercice, sans juger&nbsp;: on cherche où sont partis les points.</span></span></li>
    <li><span class="n">2</span><span><b>Classer chaque erreur.</b><span class="t">Cours pas su, méthode pas comprise, ou étourderie&nbsp;? Ça ne se travaille pas pareil.</span></span></li>
    <li><span class="n">3</span><span><b>Fixer 2 objectifs, pas 10.</b><span class="t">Deux chapitres précis à reprendre d’ici le vrai brevet.</span></span></li>
  </ol>`,
}));
out.push(page({
  nom: 'post-36-brevet-blanc-rate-3', titre: 'Post 36 · Brevet blanc raté (3/3)', bg: 'blue', pill: 'Et ensuite', count: '3 / 3', next: 'CTA',
  deco: '<span class="plus" style="--s:140px; right:70px; top:220px"></span>',
  css: `.l{margin-top:34px;font-size:38px;line-height:1.38;color:#DCE4FF;font-weight:500}.l b{color:var(--white)}.price{margin-top:44px}`,
  body: `  <p class="kicker">D’ici le vrai brevet</p>
  <h2 class="t-l">Il reste plusieurs mois. <span class="hl">C’est assez pour tout reprendre.</span></h2>
  <p class="l">Un cours par semaine en maths ou en <span class="nowrap">physique-chimie</span>, <b>chez vous, à Paris et dans toute l’Île-de-France</b>, en partant de la copie du brevet blanc.</p>
  ${PRIX}`,
}));

/* ---------- Post 37 · Défi probabilités : le dé (2 slides) ---------- */
const die = (x, y, n) => {
  const pos = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [2, 0], [0, 2], [2, 2]], 5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]], 6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]] }[n];
  return `<rect x="${x}" y="${y}" width="190" height="190" rx="36" fill="#FFFFFF" stroke="#0A0F1F" stroke-width="7"/>` + pos.map(([i, j]) => `<circle cx="${x + 45 + i * 50}" cy="${y + 45 + j * 50}" r="16" fill="#0A0F1F"/>`).join('');
};
out.push(page({
  nom: 'post-37-defi-de-1', titre: 'Post 37 · Défi probabilités (1/2)', bg: 'yellow', pill: 'Défi', pillCls: INK_Y, count: '1 / 2', next: 'Réponse',
  css: `.fig{margin-top:50px;display:block}.ch{margin-top:56px;display:flex;gap:24px}.ch .sticker{font-size:56px;padding:20px 34px}.rule{margin-top:56px;font-size:40px;line-height:1.3;font-weight:600}.rule b{font-weight:800}`,
  body: `  <p class="kicker">Probabilités</p>
  <h2 class="t-l">On lance un dé. Quelle chance de tomber sur <span class="hl">un nombre premier&nbsp;?</span></h2>
  <svg class="fig" width="900" height="200" viewBox="0 0 900 200" aria-hidden="true">${die(6, 5, 2)}${die(236, 5, 3)}${die(466, 5, 5)}<text x="760" y="130" font-family="Bricolage Grotesque" font-weight="800" font-size="96" fill="#0A0F1F">?</text></svg>
  <div class="ch"><span class="sticker" style="--r:0deg">A · 1/6</span><span class="sticker" style="--r:0deg">B · 1/2</span><span class="sticker" style="--r:0deg">C · 2/3</span></div>
  <p class="rule">Il y a un piège.<br><b>A, B ou C&nbsp;? Répondez en commentaire.</b></p>`,
}));
out.push(page({
  nom: 'post-37-defi-de-2', titre: 'Post 37 · Défi probabilités (2/2)', bg: 'dark', pill: 'La réponse', count: '2 / 2', next: 'CTA',
  deco: '<div class="glow" style="width:620px;height:620px;background:#16C79A;right:-160px;top:120px"></div>',
  css: `.duo{display:grid;grid-template-columns:1fr 1fr;gap:26px;margin-top:40px}.duo .slab{padding:34px 34px}.duo .big{font-size:92px;margin-top:8px;white-space:nowrap}.duo p{font-size:31px;line-height:1.3;margin-top:12px}.calc{margin-top:48px;font-family:var(--font-display);font-weight:800;font-size:58px;letter-spacing:-.02em;line-height:1.25}.calc .m{color:var(--muted-dark);font-weight:700}`,
  body: `  <p class="kicker">La bonne réponse</p>
  <h2 class="mega" style="font-size:240px;margin-top:6px"><span class="y">1/2</span></h2>
  <div class="duo">
    <div class="slab c"><span class="label c7">Le piège</span><p class="big c7"><span class="strike">2/3</span></p><p>On a compté 1 comme nombre premier. Il ne l’est pas&nbsp;: il n’a qu’un seul diviseur.</p></div>
    <div class="slab m"><span class="label m7">La règle</span><p class="big m7">2, 3, 5</p><p>Un nombre premier a exactement deux diviseurs&nbsp;: 1 et lui-même.</p></div>
  </div>
  <p class="calc">3 cas favorables sur 6 possibles<br><span class="m">soit</span> 3/6 = <span class="y">1/2</span></p>`,
}));

/* ---------- Post 38 · Fiche pH (2 slides) ---------- */
const ph = [['≈ 2', 'Jus de citron', '#FF5B4A'], ['≈ 3', 'Vinaigre', '#FF8A4A'], ['7', 'Eau pure', '#16C79A'], ['≈ 8', 'Eau de mer', '#4F8BFF'], ['≈ 10', 'Savon', '#2F5BFF'], ['≈ 12', 'Eau de Javel', '#2449D8']];
out.push(page({
  nom: 'post-38-fiche-ph-1', titre: 'Post 38 · Fiche pH (1/2)', bg: 'dark', pill: 'Fiche à enregistrer', count: '1 / 2', next: 'Les pièges',
  deco: '<div class="glow" style="width:560px;height:560px;background:#2F5BFF;left:-200px;top:520px;opacity:.4"></div>',
  css: `.scale{margin-top:52px;height:80px;border-radius:20px;border:4px solid var(--ink);background:linear-gradient(90deg,#FF5B4A,#FFC531 35%,#16C79A 50%,#4F8BFF 70%,#2449D8);position:relative}.ticks{display:flex;justify-content:space-between;margin-top:12px;font-family:var(--font-display);font-weight:800;font-size:30px;color:var(--muted-dark)}.zones{display:grid;grid-template-columns:1fr auto 1fr;gap:20px;margin-top:26px;font-size:28px;font-weight:800;text-transform:uppercase;letter-spacing:.07em}.zones span:nth-child(2){color:var(--mint)}.zones span:last-child{text-align:right;color:#8FB0FF}.zones span:first-child{color:var(--coral)}.ex{margin-top:48px;display:grid;grid-template-columns:1fr 1fr;gap:24px}.ex div{display:flex;align-items:center;gap:22px;background:var(--ink-2);border:2px solid rgba(255,255,255,.14);border-radius:24px;padding:26px 24px}.ex b{flex:none;min-width:124px;text-align:center;font-family:var(--font-display);font-weight:800;font-size:46px;color:var(--ink);border-radius:14px;padding:6px 10px}.ex span{font-size:34px;font-weight:700}`,
  body: `  <p class="kicker">Chimie · Acides et bases</p>
  <h2 class="t-l">Le pH en <span class="hl">une image.</span></h2>
  <div class="scale"></div>
  <div class="ticks">${[0, 2, 4, 6, 7, 8, 10, 12, 14].map((n) => `<span>${n}</span>`).join('')}</div>
  <div class="zones"><span>Acide · pH &lt; 7</span><span>Neutre · 7</span><span>Basique · pH &gt; 7</span></div>
  <div class="ex">${ph.map(([v, l, c]) => `<div><b style="background:${c}${c === '#2F5BFF' || c === '#2449D8' ? ';color:#fff' : ''}">${v}</b><span>${l}</span></div>`).join('')}</div>`,
}));
out.push(page({
  nom: 'post-38-fiche-ph-2', titre: 'Post 38 · Fiche pH (2/2)', bg: 'paper', pill: 'Les pièges', pillCls: 'pill-blue', count: '2 / 2', next: 'SAVE',
  css: NUM,
  body: `  <p class="kicker">Ce qui tombe souvent</p>
  <h2 class="t-l">3 choses à savoir <span class="hl">sur le pH.</span></h2>
  <ol class="nl">
    <li><span class="n">1</span><span><b>Plus le pH est bas, plus c’est acide.</b><span class="t">Un pH de 2 est plus acide qu’un pH de 5. L’inverse de ce qu’on croit souvent.</span></span></li>
    <li><span class="n">2</span><span><b>Diluer rapproche le pH de 7.</b><span class="t">On ajoute de l’eau à un acide&nbsp;: son pH augmente, sans jamais dépasser 7.</span></span></li>
    <li><span class="n">3</span><span><b>L’acide dans l’eau, jamais l’inverse.</b><span class="t">La règle de sécurité du laboratoire, à citer quand on parle de dilution.</span></span></li>
  </ol>`,
}));

console.log(out.length + ' gabarits écrits :\n' + out.join('\n'));
