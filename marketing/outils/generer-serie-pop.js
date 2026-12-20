// Génère les gabarits HTML des posts 21 à 28 (série « pop ») dans marketing/visuels/src/.
// Utilisation : node marketing/outils/generer-serie-pop.js
// Puis : node marketing/outils/exporter-visuels.js (ou un nom de gabarit précis).
// Les faits scientifiques sont vérifiés dans marketing/studio/legendes-printemps.md (section Sources).

const fs = require('fs');
const path = require('path');
const src = path.join(__dirname, '..', 'visuels', 'src');

const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const BOOKMARK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg>';
const X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const OK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
const WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3z"/></svg>';

const LOGO = { dark: 'logo-stud-plus-fond-sombre.svg', blue: 'logo-stud-plus-blanc.svg', paper: 'logo-stud-plus.svg', yellow: 'logo-stud-plus-sur-jaune.svg', coral: 'logo-stud-plus-sur-corail.svg' };

const NIVEAUX = {
  'post-21': '5<sup>e</sup>', 'post-22': '3<sup>e</sup>', 'post-23': '3<sup>e</sup>',
  'post-24': '3<sup>e</sup>', 'post-26': '1<sup>re</sup>', 'post-27': '6<sup>e</sup>',
};

function page({ nom, titre, bg, pill, pillCls = 'pill-yellow', count, next, body, css = '', deco = '', note = '' }) {
  const foot = next === 'CTA'
    ? `<div class="foot"><span class="count muted">${count}</span><span class="swipe">${WA}07 82 92 38 89</span></div>`
    : next === 'SAVE'
      ? `<div class="foot"><span class="count muted">${count}</span><span class="save">${BOOKMARK}Enregistrez-le</span></div>`
      : `<div class="foot"><span class="count muted">${count}</span><span class="swipe">${next}${ARROW}</span></div>`;
  const html = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>${titre}</title>
<!-- Généré par marketing/outils/generer-serie-pop.js : modifier le générateur, pas ce fichier.${note ? '\n' + note : ''} -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600..800&family=Inter:wght@400..800&family=Caveat:wght@600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../../../brand/tokens.css">
<link rel="stylesheet" href="commun.css">
<link rel="stylesheet" href="serie-2027.css">
<link rel="stylesheet" href="serie-pop.css">
<style>${css}</style>
</head>
<body>
<div class="canvas post bg-${bg}">
${deco}
<div class="inner">
  <div class="head"><img src="../../../brand/${LOGO[bg]}" alt="Stud+"><span class="hr">${NIVEAUX[nom.slice(0, 7)] ? `<span class="lvl">Niveau ${NIVEAUX[nom.slice(0, 7)]}</span>` : ''}<span class="pill ${pillCls}">${pill}</span></span></div>
  <div class="grow">
${body}
  </div>
  ${foot}
</div>
</div>
</body>
</html>
`;
  fs.writeFileSync(path.join(src, nom + '.html'), html);
  return nom;
}

const PRIX = `<div class="price"><b>25&nbsp;€<small> de l’heure</small></b><em>après crédit d’impôt immédiat · cours à domicile</em></div>`;
const out = [];

/* ---------- Post 21 · Le calcul piège (2 slides) ---------- */
out.push(page({
  nom: 'post-21-calcul-piege-1', titre: 'Post 21 · Le calcul piège (1/2)', bg: 'yellow', pill: 'Défi', pillCls: 'pill-ghost" style="background:var(--ink);color:var(--yellow);border:0', count: '1 / 2', next: 'Réponse',
  deco: '<span class="plus" style="--s:150px; right:60px; top:190px"></span>',
  css: `.calc{margin-top:44px;font-size:214px;white-space:nowrap}.ch{margin-top:50px;display:flex;gap:26px}.ch .sticker{font-size:64px;flex:1;justify-content:center;padding:26px 0}.calc .q{color:var(--blue-700)}.rule{margin-top:46px;font-size:40px;line-height:1.3;font-weight:600}.rule b{font-weight:800}`,
  body: `  <span class="sticker" style="--r:-3deg">Sans calculatrice&nbsp;!</span>
  <p class="mega calc">8&nbsp;+&nbsp;2&nbsp;×&nbsp;5 =&nbsp;<span class="q">?</span></p>
  <div class="ch"><span class="sticker" style="--r:0deg">A · 50</span><span class="sticker" style="--r:0deg">B · 18</span><span class="sticker" style="--r:0deg">C · 60</span></div>
  <p class="rule">Beaucoup d’adultes se trompent.<br><b>A, B ou C&nbsp;? Répondez en commentaire.</b></p>`,
}));
out.push(page({
  nom: 'post-21-calcul-piege-2', titre: 'Post 21 · Le calcul piège (2/2)', bg: 'dark', pill: 'La réponse', count: '2 / 2', next: 'CTA',
  deco: '<div class="glow" style="width:620px;height:620px;background:#16C79A;right:-160px;top:120px"></div>',
  css: `.duo{display:grid;grid-template-columns:1fr 1fr;gap:26px;margin-top:40px}.duo .slab{padding:30px 32px}.duo .big{font-size:96px;margin-top:6px}.duo p{font-size:28px;line-height:1.3;margin-top:10px}.rgl{margin-top:40px;font-size:36px;line-height:1.38;color:var(--muted-dark)}.rgl b{color:var(--white)}`,
  body: `  <p class="kicker">La bonne réponse</p>
  <h2 class="mega" style="font-size:240px;margin-top:6px"><span class="y">18</span></h2>
  <div class="duo">
    <div class="slab c"><span class="label c7">Le piège</span><p class="big c7"><span class="strike">50</span></p><p>8 + 2 = 10, puis 10 × 5. On a calculé de gauche à droite.</p></div>
    <div class="slab m"><span class="label m7">La règle</span><p class="big m7">18</p><p>2 × 5 = 10 d’abord, puis 8 + 10. La multiplication passe avant.</p></div>
  </div>
  <p class="rgl"><b>Les priorités de calcul</b>&nbsp;: parenthèses, puis × et ÷, puis + et −. Vue en 5<sup>e</sup>, elle coûte des points jusqu’en terminale.</p>`,
}));

/* ---------- Post 22 · La plume et la boule de bowling (3 slides) ---------- */
out.push(page({
  nom: 'post-22-plume-bowling-1', titre: 'Post 22 · Vrai ou faux : la chute (1/3)', bg: 'dark', pill: 'Vrai ou faux&nbsp;?', count: '1 / 3', next: 'Le verdict',
  deco: '<div class="glow" style="width:560px;height:560px;background:#2F5BFF;right:-120px;top:360px"></div><span class="plus" style="--s:90px; right:90px; top:220px"></span>',
  css: `.scene{margin-top:36px;display:flex;align-items:flex-end;gap:60px}.scene svg{display:block}.q2{margin-top:44px;font-size:40px;line-height:1.3;font-weight:600;color:var(--muted-dark)}.q2 b{color:var(--white)}`,
  body: `  <p class="kicker">Dans le vide, sans air</p>
  <h1 class="t-xxl" style="font-size:112px">La boule de bowling tombe <span class="hl">plus vite</span> que la plume.</h1>
  <div class="scene">
    <svg width="210" height="210" viewBox="0 0 210 210" aria-hidden="true"><circle cx="105" cy="105" r="96" fill="#2F5BFF"/><circle cx="105" cy="105" r="96" fill="url(#g)"/><defs><radialGradient id="g" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#0A0F1F" stop-opacity=".35"/></radialGradient></defs><circle cx="80" cy="70" r="11" fill="#0A0F1F"/><circle cx="112" cy="62" r="11" fill="#0A0F1F"/><circle cx="100" cy="94" r="11" fill="#0A0F1F"/></svg>
    <svg width="200" height="230" viewBox="0 0 200 230" aria-hidden="true"><path d="M40 210C70 150 120 70 170 20" stroke="#A9B1CC" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M170 20C150 70 120 120 70 170C60 130 90 70 170 20Z" fill="#FFFFFF"/><path d="M170 20C175 75 145 135 70 170C100 120 140 70 170 20Z" fill="#E3E6F0"/></svg>
  </div>
  <p class="q2"><b>Vrai ou faux&nbsp;?</b> Votre avis en commentaire, avant de glisser.</p>`,
}));
out.push(page({
  nom: 'post-22-plume-bowling-2', titre: 'Post 22 · Vrai ou faux : la chute (2/3)', bg: 'dark', pill: 'Le verdict', count: '2 / 3', next: 'Pourquoi',
  deco: '<div class="glow" style="width:640px;height:640px;background:#FF5B4A;left:-200px;top:180px;opacity:.35"></div>',
  css: `.v{margin-top:20px}.t{margin-top:56px}.t2{margin-top:30px;font-size:38px;line-height:1.38;color:var(--muted-dark)}.t2 b{color:var(--white)}`,
  body: `  <span class="verdict no v">FAUX</span>
  <h2 class="t-l t">Dans le vide, elles touchent le sol <span class="hl">en même temps.</span></h2>
  <p class="t2">L’expérience a été filmée en 2014 dans la plus grande chambre à vide du monde, à la NASA. <b>La plume et la boule tombent côte à côte, jusqu’au sol.</b></p>`,
}));
out.push(page({
  nom: 'post-22-plume-bowling-3', titre: 'Post 22 · Vrai ou faux : la chute (3/3)', bg: 'paper', pill: 'Pourquoi&nbsp;?', pillCls: 'pill-blue', count: '3 / 3', next: 'CTA',
  deco: '<span class="plus" style="--s:90px; right:80px; top:200px"></span>',
  css: `.cols{display:grid;gap:24px;margin-top:40px}.cols .slab{font-size:34px;line-height:1.35}.cols .slab b{font-family:var(--font-display);font-size:42px;display:block;margin-bottom:6px;letter-spacing:-.015em}.end{margin-top:36px;font-size:34px;font-weight:600}`,
  body: `  <p class="kicker">Ce qu’il faut retenir</p>
  <h2 class="t-l">Sans air, tout tombe <span class="hl">de la même façon.</span></h2>
  <div class="cols">
    <div class="slab"><b>Dans l’air</b>La plume est freinée par l’air&nbsp;: elle flotte. La boule, presque pas.</div>
    <div class="slab y"><b>Dans le vide</b>Plus d’air, plus de frein. Tout objet accélère pareil&nbsp;: <span class="f">g ≈ 9,8&nbsp;m/s²</span>, quelle que soit sa masse.</div>
  </div>
  <p class="end">C’est le cours de chute libre de 3<sup>e</sup> et de seconde. Vu comme ça, il ne s’oublie plus.</p>`,
}));

/* ---------- Post 23 · (a + b)² (3 slides) ---------- */
out.push(page({
  nom: 'post-23-carre-somme-1', titre: 'Post 23 · (a + b)² (1/3)', bg: 'coral', pill: 'Erreur classique', pillCls: 'pill-ghost" style="background:var(--ink);color:var(--white);border:0', count: '1 / 3', next: 'La preuve',
  css: `.eq{margin-top:60px;font-size:190px;white-space:nowrap;color:var(--ink)}.eq .w{color:var(--white)}.no{margin-top:46px}.sub{margin-top:50px;font-size:40px;line-height:1.3;font-weight:600}`,
  body: `  <p class="kicker">L’identité remarquable</p>
  <p class="mega eq">(a + b)²<br><span class="w">= a² + b²</span>&nbsp;?</p>
  <span class="sticker no" style="--r:-5deg;font-size:64px">Non. Jamais.</span>
  <p class="sub">Une erreur qu’on croise dans beaucoup de copies.<br>Voici pourquoi c’est faux, en une image.</p>`,
}));
out.push(page({
  nom: 'post-23-carre-somme-2', titre: 'Post 23 · (a + b)² (2/3)', bg: 'paper', pill: 'La preuve', pillCls: 'pill-blue', count: '2 / 3', next: 'À retenir',
  css: `.fig{margin-top:50px;display:flex;gap:40px;align-items:center}.fig svg{flex:none}.leg{font-size:32px;line-height:1.4}.leg b{font-family:var(--font-display);font-weight:800;font-size:40px}`,
  body: `  <p class="kicker">Un carré de côté a + b</p>
  <h2 class="t-m">Il contient <span class="hl">4 morceaux</span>, pas 2.</h2>
  <div class="fig">
    <svg width="620" height="620" viewBox="0 0 560 560" aria-hidden="true">
      <rect x="6" y="6" width="340" height="340" rx="10" fill="#2F5BFF"/>
      <rect x="352" y="352" width="202" height="202" rx="10" fill="#FFC531"/>
      <rect x="352" y="6" width="202" height="340" rx="10" fill="#FF5B4A"/>
      <rect x="6" y="352" width="340" height="202" rx="10" fill="#FF5B4A"/>
      <g font-family="Bricolage Grotesque" font-weight="800" text-anchor="middle">
        <text x="176" y="196" font-size="84" fill="#FFFFFF">a²</text>
        <text x="453" y="478" font-size="72" fill="#0A0F1F">b²</text>
        <text x="453" y="196" font-size="64" fill="#0A0F1F">ab</text>
        <text x="176" y="478" font-size="64" fill="#0A0F1F">ab</text>
      </g>
    </svg>
    <div class="leg"><b class="b7">a²</b><br>le grand carré<br><br><b style="color:#B89000">b²</b><br>le petit carré<br><br><b class="c7">2 × ab</b><br>les deux rectangles oubliés</div>
  </div>`,
}));
out.push(page({
  nom: 'post-23-carre-somme-3', titre: 'Post 23 · (a + b)² (3/3)', bg: 'dark', pill: 'À retenir', count: '3 / 3', next: 'SAVE',
  deco: '<div class="glow" style="width:600px;height:600px;background:#2F5BFF;right:-160px;top:80px"></div>',
  css: `.form{margin-top:30px;font-size:118px;white-space:nowrap}.ex{margin-top:46px}.ex .label{color:var(--muted)}.ex p{font-family:var(--font-display);font-weight:800;font-size:62px;letter-spacing:-.02em;margin-top:10px;white-space:nowrap}.ex p .c{color:var(--coral-700)}.tip{margin-top:40px;font-size:34px;line-height:1.38;color:var(--muted-dark)}.tip b{color:var(--white)}`,
  body: `  <p class="kicker">L’identité remarquable</p>
  <p class="mega form">(a + b)² =<br>a² + <span class="y">2ab</span> + b²</p>
  <div class="slab ex"><span class="label">Exemple</span><p>(x + 3)² = x² + <span class="c">6x</span> + 9</p></div>
  <p class="tip"><b>Le réflexe&nbsp;:</b> en cas de doute, testez avec a = 1 et b = 1. (1 + 1)² = 4, et 1² + 1² = 2. La fausse formule tombe tout de suite.</p>`,
}));

/* ---------- Post 24 · Fiche formules de physique, niveau 3e (2 slides) ---------- */
out.push(page({
  nom: 'post-24-fiche-physique-1', titre: 'Post 24 · Fiche formules de physique (1/2)', bg: 'blue', pill: 'Fiche à enregistrer', count: '1 / 2', next: 'Le piège',
  css: `.fiche{margin-top:34px}.fiche td{height:98px;font-size:40px;padding:0 24px}.fiche th{padding:18px 24px}.fiche td.g{font-family:var(--font-body);font-size:27px;font-weight:700;white-space:normal;line-height:1.2}.fiche td.u{font-family:var(--font-body);font-size:24px;font-weight:600;color:var(--muted);white-space:normal;line-height:1.3}`,
  body: `  <h2 class="t-l">Les 6 formules de physique <span class="hl">du brevet.</span></h2>
  <table class="fiche">
    <tr><th>Grandeur</th><th>Formule</th><th>Unités</th></tr>
    <tr><td class="g">Vitesse</td><td>v = d / t</td><td class="u">m/s · m · s</td></tr>
    <tr><td class="g">Poids</td><td>P = m × g</td><td class="u">N · kg · N/kg</td></tr>
    <tr class="hi"><td class="g">Loi d’Ohm</td><td>U = R × I</td><td class="u">V · Ω · A</td></tr>
    <tr><td class="g">Puissance électrique</td><td>P = U × I</td><td class="u">W · V · A</td></tr>
    <tr><td class="g">Énergie</td><td>E = P × t</td><td class="u">J · W · s</td></tr>
    <tr class="hi"><td class="g">Énergie cinétique</td><td>E<small>c</small> = ½ m v²</td><td class="u">J · kg · m/s</td></tr>
  </table>`,
}));
out.push(page({
  nom: 'post-24-fiche-physique-2', titre: 'Post 24 · Fiche formules de physique (2/2)', bg: 'paper', pill: 'Le piège', pillCls: 'pill-blue', count: '2 / 2', next: 'SAVE',
  css: `.g{margin-top:36px;display:grid;gap:24px}.g .slab{display:flex;justify-content:space-between;align-items:center;gap:20px}.g .slab .big{font-size:52px;white-space:nowrap}.g .slab span.k{font-size:30px;font-weight:700;line-height:1.25}.tp{margin-top:34px;font-size:34px;line-height:1.38}`,
  body: `  <p class="kicker">Avant de calculer</p>
  <h2 class="t-l">Le piège, ce sont <span class="c7">les unités.</span></h2>
  <div class="g">
    <div class="slab y"><span class="k">km/h → m/s<br>÷ 3,6</span><span class="big">90 km/h = 25 m/s</span></div>
    <div class="slab"><span class="k">g → kg<br>÷ 1&nbsp;000</span><span class="big">500 g = 0,5 kg</span></div>
    <div class="slab b"><span class="k">min → s<br>× 60</span><span class="big">2 min = 120 s</span></div>
  </div>
  <p class="tp"><b>Le réflexe&nbsp;:</b> tout en mètres, kilogrammes et secondes avant de remplacer dans la formule. Sinon, le résultat est faux même avec la bonne formule.</p>`,
}));

/* ---------- Post 25 · Mauvaise note : ne dites pas / dites plutôt (6 slides) ---------- */
out.push(page({
  nom: 'post-25-mauvaise-note-1', titre: 'Post 25 · Mauvaise note (1/6)', bg: 'paper', pill: 'Parents', pillCls: 'pill-blue', count: '1 / 6', next: 'Phrase 1',
  deco: '<span class="plus" style="--s:120px; right:70px; top:200px"></span>',
  css: `.copy{margin-top:50px;display:flex;align-items:center;gap:30px}.grade{font-family:'Caveat',cursive;font-weight:700;font-size:110px;color:var(--coral-700);line-height:1;border:6px solid var(--coral-700);border-radius:50%;width:250px;height:250px;flex:none;display:grid;place-items:center;transform:rotate(-8deg);background:#fff}.copy p{font-size:36px;line-height:1.35;font-weight:600;color:var(--muted)}`,
  body: `  <p class="kicker">Mauvaise note en maths</p>
  <h1 class="t-xxl">4 phrases <span class="c7">à éviter</span>.<br>Et quoi dire <span class="hl">à la place.</span></h1>
  <div class="copy"><div class="grade">7/20</div><p>Le soir du contrôle, ce que vous dites compte autant que la note.</p></div>`,
}));
const phrases = [
  ['« Moi non plus, je n’étais pas fort en maths. »', '« Les maths, ça s’apprend. On regarde ensemble ce qui a coincé&nbsp;? »', 'Votre enfant entend&nbsp;: <b>« c’est de famille, inutile d’essayer »</b>. Montrez-lui plutôt que ça se travaille.'],
  ['« Tu n’as pas assez travaillé. »', '« Montre-moi comment tu as révisé. »', 'Souvent, il a travaillé, mais <b>sans la bonne méthode</b>. Relire son cours ne suffit pas&nbsp;: il faut refaire des exercices.'],
  ['« Ta sœur, elle, y arrivait. »', '« Qu’est-ce que tu as réussi dans ce contrôle&nbsp;? »', 'La comparaison blesse et n’explique rien. <b>Partir de ce qui marche</b> redonne l’envie de s’y remettre.'],
  ['« Tant pis, tu n’es pas matheux. »', '« Tu n’as pas encore la méthode. Elle se travaille. »', 'Le mot <b>« encore »</b> change tout&nbsp;: la note devient une étape, pas une étiquette.'],
];
phrases.forEach(([bad, good, why], i) => {
  out.push(page({
    nom: `post-25-mauvaise-note-${i + 2}`, titre: `Post 25 · Mauvaise note (${i + 2}/6)`, bg: 'paper', pill: `Phrase ${i + 1} / 4`, pillCls: 'pill-blue', count: `${i + 2} / 6`, next: i === 3 ? 'Et après&nbsp;?' : `Phrase ${i + 2}`,
    css: `.num{display:flex;align-items:center;gap:26px}.num .mega{font-size:170px;color:var(--blue)}.num p{font-size:30px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);line-height:1.3}.say .bad,.say .good{font-size:46px}`,
    body: `  <div class="num"><span class="mega">${i + 1}</span><p>Après une<br>mauvaise note</p></div>
  <div class="say" style="margin-top:34px">
    <div class="bad"><div class="tag">${X}Évitez</div><span class="q">${bad}</span></div>
    <div class="good"><div class="tag">${OK}Dites plutôt</div>${good}</div>
  </div>
  <p class="why">${why}</p>`,
  }));
});
out.push(page({
  nom: 'post-25-mauvaise-note-6', titre: 'Post 25 · Mauvaise note (6/6)', bg: 'blue', pill: 'Et après&nbsp;?', count: '6 / 6', next: 'CTA',
  deco: '<span class="plus" style="--s:140px; right:70px; top:220px"></span>',
  css: `.l{margin-top:34px;font-size:38px;line-height:1.38;color:#DCE4FF;font-weight:500}.l b{color:var(--white)}.price{margin-top:44px}`,
  body: `  <p class="kicker">Si la note se répète</p>
  <h2 class="t-l">Ce n’est pas une question de niveau. <span class="hl">C’est une question de méthode.</span></h2>
  <p class="l">Cours particuliers de maths et de <span class="nowrap">physique-chimie</span>, de la 6<sup>e</sup> à la terminale, <b>chez vous, à Paris et dans toute l’Île-de-France.</b></p>
  ${PRIX}`,
}));

/* ---------- Post 26 · Fiche dérivées (2 slides) ---------- */
out.push(page({
  nom: 'post-26-fiche-derivees-1', titre: 'Post 26 · Fiche dérivées (1/2)', bg: 'yellow', pill: 'Fiche à enregistrer', pillCls: 'pill-ghost" style="background:var(--ink);color:var(--yellow);border:0', count: '1 / 2', next: 'Les opérations',
  css: `.fiche{margin-top:34px}.fiche td{height:100px}`,
  body: `  <h2 class="t-l">Les dérivées <span class="u-mark">à connaître par cœur.</span></h2>
  <table class="fiche">
    <tr><th>Fonction f(x)</th><th>Dérivée f′(x)</th></tr>
    <tr><td>k <small>(constante)</small></td><td>0</td></tr>
    <tr><td>x</td><td>1</td></tr>
    <tr class="hi"><td>xⁿ</td><td>n xⁿ⁻¹</td></tr>
    <tr><td>1 / x</td><td>−1 / x²</td></tr>
    <tr><td>√x</td><td>1 / (2√x)</td></tr>
    <tr class="hi"><td>eˣ</td><td>eˣ</td></tr>
  </table>`,
}));
out.push(page({
  nom: 'post-26-fiche-derivees-2', titre: 'Post 26 · Fiche dérivées (2/2)', bg: 'yellow', pill: 'Les opérations', pillCls: 'pill-ghost" style="background:var(--ink);color:var(--yellow);border:0', count: '2 / 2', next: 'SAVE',
  css: `.fiche{margin-top:34px}.fiche td{height:112px}.tp{margin-top:34px;font-size:32px;line-height:1.38;font-weight:600}`,
  body: `  <h2 class="t-l">Les 4 règles <span class="u-mark">qui font tout le reste.</span></h2>
  <table class="fiche">
    <tr><th>Fonction</th><th>Dérivée</th></tr>
    <tr><td>u + v</td><td>u′ + v′</td></tr>
    <tr><td>k × u</td><td>k × u′</td></tr>
    <tr class="hi"><td>u × v</td><td>u′v + uv′</td></tr>
    <tr class="hi"><td>u / v</td><td>(u′v − uv′) / v²</td></tr>
  </table>
  <p class="tp">Le piège n°1&nbsp;: dériver u × v en u′ × v′. Faux. Enregistrez la fiche et relisez-la avant chaque contrôle.</p>`,
}));

/* ---------- Post 27 · L'escalier des unités (2 slides) ---------- */
const units = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'];
const stairs = units.map((u, i) => `<rect x="${i * 128}" y="${i * 58}" width="124" height="${420 - i * 58}" rx="14" fill="${u === 'm' ? '#FFC531' : '#FFFFFF'}" fill-opacity="${u === 'm' ? 1 : .14}"/><text x="${i * 128 + 62}" y="${i * 58 + 56}" text-anchor="middle" font-family="Bricolage Grotesque" font-weight="800" font-size="44" fill="${u === 'm' ? '#0A0F1F' : '#FFFFFF'}">${u}</text>`).join('');
out.push(page({
  nom: 'post-27-escalier-unites-1', titre: "Post 27 · L'escalier des unités (1/2)", bg: 'blue', pill: 'Méthode', count: '1 / 2', next: 'Le piège',
  css: `.st{margin-top:44px;display:block}.r{margin-top:34px;display:flex;gap:20px;flex-wrap:wrap}.r .sticker{font-size:34px}.ex3{margin-top:40px;font-size:38px;font-weight:600;color:#DCE4FF}.ex3 b{font-family:var(--font-display);font-weight:800;color:var(--white);font-size:46px}`,
  body: `  <h2 class="t-l">Convertir sans se tromper&nbsp;: <span class="hl">l’escalier.</span></h2>
  <svg class="st" width="900" height="420" viewBox="0 0 900 420" aria-hidden="true">${stairs}</svg>
  <div class="r"><span class="sticker y" style="--r:-2deg">On descend d’une marche&nbsp;: × 10</span><span class="sticker" style="--r:2deg">On monte&nbsp;: ÷ 10</span></div>
  <p class="ex3">Exemple&nbsp;: 3,5 km → 3 marches vers le bas → <b>3&nbsp;500&nbsp;m</b></p>`,
}));
out.push(page({
  nom: 'post-27-escalier-unites-2', titre: "Post 27 · L'escalier des unités (2/2)", bg: 'paper', pill: 'Le piège', pillCls: 'pill-blue', count: '2 / 2', next: 'SAVE',
  css: `.g{margin-top:36px;display:grid;gap:24px}.g .slab{display:flex;justify-content:space-between;align-items:center;gap:20px}.g .slab .big{font-size:56px;white-space:nowrap}.g .slab span.k{font-size:30px;font-weight:700}.tp{margin-top:34px;font-size:34px;line-height:1.38}`,
  body: `  <p class="kicker">Aires et volumes</p>
  <h2 class="t-l">1 m² = 100 cm²&nbsp;? <span class="c7">Raté.</span></h2>
  <div class="g">
    <div class="slab"><span class="k">Longueurs · × 10 par marche</span><span class="big">1 m = 100 cm</span></div>
    <div class="slab y"><span class="k">Aires (m²) · × 100 par marche</span><span class="big">1 m² = 10&nbsp;000 cm²</span></div>
    <div class="slab b"><span class="k">Volumes (m³) · × 1&nbsp;000</span><span class="big">1 m³ = 1&nbsp;000 L</span></div>
  </div>
  <p class="tp"><b>Pourquoi&nbsp;?</b> Un carré de 1 m de côté, c’est 100 cm sur 100 cm&nbsp;: 100 × 100 = 10&nbsp;000 petits carrés de 1 cm².</p>`,
}));

/* ---------- Post 28 · Le premier cours (4 slides) ---------- */
out.push(page({
  nom: 'post-28-premier-cours-1', titre: 'Post 28 · Le premier cours (1/4)', bg: 'dark', pill: 'Comment ça marche', count: '1 / 4', next: 'Avant',
  deco: '<div class="glow" style="width:640px;height:640px;background:#2F5BFF;right:-180px;top:300px"></div><span class="plus" style="--s:160px; right:80px; top:880px"></span>',
  css: `.tl{margin-top:56px;display:flex;gap:18px}.tl span{font-family:var(--font-display);font-weight:800;font-size:36px;padding:18px 26px;border-radius:20px;background:var(--ink-2);border:2px solid rgba(255,255,255,.14)}.tl span.on{background:var(--yellow);color:var(--ink);border-color:var(--yellow)}`,
  body: `  <p class="kicker">Maths · Physique-chimie · 6<sup>e</sup> → Terminale</p>
  <h1 class="t-xxl">Le premier cours,<br><span class="hl">comment ça se passe&nbsp;?</span></h1>
  <div class="tl"><span class="on">Avant</span><span>Pendant</span><span>Après</span></div>`,
}));
const tl = [
  ['Avant', 'Un échange de 10 minutes.', [['Par téléphone ou WhatsApp,', ' on parle de votre enfant&nbsp;: sa classe, ses notes, ce qui bloque.'], ['On fixe le jour et l’heure', ' qui vous arrangent, chez vous.'], ['Vous savez à quoi vous attendre&nbsp;:', ' pas de surprise, pas d’acompte.']], 'Pendant'],
  ['Pendant', '2 heures, chez vous.', [['On fait le point', '&nbsp;: où en est-il vraiment sur le chapitre en cours&nbsp;?'], ['On reprend ce qui coince,', ' avec des exercices faits ensemble.'], ['Il repart avec une méthode', ', pas seulement avec la correction.']], 'Après'],
  ['Après', 'Vous savez tout, en ligne.', [['Un compte rendu', ' de chaque séance&nbsp;: ce qui a été vu, ce qui est acquis.'], ['Les exercices à faire', ' avant la séance suivante.'], ['Les objectifs', ' pour le prochain contrôle.']], 'CTA'],
];
tl.forEach(([when, h, items, next], i) => {
  const last = next === 'CTA';
  out.push(page({
    nom: `post-28-premier-cours-${i + 2}`, titre: `Post 28 · Le premier cours (${i + 2}/4)`, bg: last ? 'yellow' : 'paper', pill: `Étape ${i + 1} / 3`, pillCls: last ? 'pill-ghost" style="background:var(--ink);color:var(--yellow);border:0' : 'pill-blue', count: `${i + 2} / 4`, next,
    css: `.bullets{margin-top:40px}.bullets li{background:var(--white);border:3px solid var(--ink);border-radius:24px;padding:24px 26px;box-shadow:8px 8px 0 var(--ink)}.price{margin-top:36px;background:var(--ink);color:var(--white)}`,
    body: `  <span class="when">${when}</span>
  <h2 class="t-l" style="margin-top:22px">${h}</h2>
  <ul class="bullets">${items.map(([b, t]) => `<li><span class="check"></span><span><b>${b}</b>${t}</span></li>`).join('')}</ul>
  ${last ? PRIX : ''}`,
  }));
});

console.log(out.length + ' gabarits écrits :\n' + out.join('\n'));
