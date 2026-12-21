// Gabarit commun des séries « pop » (posts 21 et suivants) : en-tête, pied, icônes, encadré prix.
// Utilisé par generer-serie-pop.js (posts 21 à 28) et generer-serie-brevet.js (posts 29 et suivants).

const fs = require('fs');
const path = require('path');
const src = path.join(__dirname, '..', 'visuels', 'src');

const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const BOOKMARK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg>';
const X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const OK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
const WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3z"/></svg>';

const LOGO = { dark: 'logo-stud-plus-fond-sombre.svg', blue: 'logo-stud-plus-blanc.svg', paper: 'logo-stud-plus.svg', yellow: 'logo-stud-plus-sur-jaune.svg', coral: 'logo-stud-plus-sur-corail.svg' };

function page({ nom, titre, niveau = '', gen = 'generer-serie-pop.js', bg, pill, pillCls = 'pill-yellow', count, next, body, css = '', deco = '', note = '' }) {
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
<!-- Généré par marketing/outils/${gen} : modifier le générateur, pas ce fichier.${note ? '\n' + note : ''} -->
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
  <div class="head"><img src="../../../brand/${LOGO[bg]}" alt="Stud+"><span class="hr">${niveau ? `<span class="lvl">Niveau ${niveau}</span>` : ''}<span class="pill ${pillCls}">${pill}</span></span></div>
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


/* Slide « une formule » : numéro, formule en grand, schéma + explication, exemple, piège.
   Utilisée par les fiches (posts 24, 26, 30). fig : contenu SVG en viewBox 440 × 360. */
function formule({ i, chap, f, fxSize, quand, ex, piege, fig, yellow, exSize }) {
  exSize = exSize || (ex.length > 40 ? 38 : 46);
  return {
    css: `.num{display:flex;align-items:center;gap:22px;margin-top:20px}.num .mega{font-size:104px;color:${yellow ? 'var(--ink)' : 'var(--blue)'}}.num p{font-size:34px;font-weight:800;text-transform:uppercase;letter-spacing:.07em;line-height:1.2}.fx{margin-top:20px;font-size:${fxSize}px;white-space:nowrap;line-height:1;display:flex;align-items:center;gap:.25em}.frac{display:inline-flex;flex-direction:column;align-items:center;font-size:.62em;line-height:1.15}.frac span+span{border-top:7px solid currentColor;padding-top:.08em}.duo{margin-top:30px;display:grid;grid-template-columns:470px 1fr;gap:30px;align-items:stretch}.fig{padding:14px 14px;display:flex;align-items:center}.fig svg{width:100%;height:auto;display:block}.side{display:flex;align-items:center}.q{font-size:36px;line-height:1.34;font-weight:500}.q b{font-weight:800}.ex{padding:20px 30px;margin-top:30px}.ex .label{color:var(--muted)}.ex p{font-family:var(--font-display);font-weight:800;font-size:${exSize}px;white-space:nowrap;letter-spacing:-.015em;margin-top:8px;line-height:1.22}.pg{margin-top:26px;background:#FFE3DF;color:#5C1A12;border:4px solid var(--coral-700);border-radius:24px;padding:22px 30px;font-size:32px;line-height:1.32;font-weight:600}.pg b{display:block;font-size:23px;font-weight:800;text-transform:uppercase;letter-spacing:.08em;color:var(--coral-700);margin-bottom:6px}`,
    body: `  <div class="num"><span class="mega">${i + 1}</span><p>${chap}</p></div>
  <p class="mega fx">${f}</p>
  <div class="duo">
    <div class="slab fig"><svg viewBox="0 0 440 360" aria-hidden="true">${fig}</svg></div>
    <div class="side"><p class="q">${quand}</p></div>
  </div>
  <div class="slab ex${yellow ? '' : ' b'}"><span class="label">Exemple</span><p>${ex}</p></div>
  <div class="pg"><b>Le piège</b>${piege}</div>`,
  };
}

/* Slide « la réponse », même mise en page que les fiches formules : réponse en grand,
   schéma + explication, exemple, piège. fig : SVG en viewBox 440 × 360. */
function reponse({ kicker = 'La bonne réponse', rep, repSize = 150, fig, quand, ex, exSize, piege, yellow, avant = '' }) {
  const { css } = formule({ i: 0, chap: '', f: '', fxSize: repSize, quand, ex, piege, fig, yellow, exSize });
  return {
    css: css + `.fx{margin-top:14px}.fx .ok{color:${yellow ? 'var(--blue-700)' : 'var(--blue)'}}`,
    body: `  ${avant}<p class="kicker">${kicker}</p>
  <p class="mega fx">${rep}</p>
  <div class="duo">
    <div class="slab fig"><svg viewBox="0 0 440 360" aria-hidden="true">${fig}</svg></div>
    <div class="side"><p class="q">${quand}</p></div>
  </div>
  <div class="slab ex${yellow ? '' : ' b'}"><span class="label">Exemple</span><p>${ex}</p></div>
  <div class="pg"><b>Le piège</b>${piege}</div>`,
  };
}

module.exports = { page, formule, reponse, PRIX, ARROW, BOOKMARK, X, OK, WA };
