// Photo de profil, bannières Facebook et YouTube, couvertures des stories à la une.
// node marketing/outils/generer-profils.js  →  marketing/profils/
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const { SIGNES } = require('./habillage');
const OUT = path.join(__dirname, '..', 'profils'); fs.mkdirSync(OUT, { recursive: true });
const logo = fs.readFileSync(path.join(__dirname, '../../brand/logo-stud-plus-sur-jaune.svg'), 'utf8');
const s = (n, x, y, r, T) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${T / 100}) translate(-50 -50)" stroke-width="${T > 200 ? 8 : 10}">${SIGNES[n]}</g>`;
const fond = (W, H, g) => `<svg width="${W}" height="${H}" style="position:absolute;inset:0" fill="none" stroke="#F2B21C" stroke-linecap="round" stroke-linejoin="round">${g}</svg>`;
const L = (W, y, w) => `<div style="position:absolute;left:${(W - w) / 2}px;top:${y - w * .2129}px;width:${w}px">${logo.replace('<svg', '<svg style="display:block;width:100%;height:auto"')}</div>`;
const ic = (n) => `<svg viewBox="0 0 100 100" width="250" height="250" style="position:absolute;left:415px;top:835px" fill="none" stroke="#0A0F1F" stroke-width="9" stroke-linecap="round" stroke-linejoin="round">${n}</svg>`;
const p = (d) => `<path d="${d}"/>`;
const P = [
  ['photo-de-profil', 1080, 1080, fond(1080, 1080, s('racine', 330, 250, -8, 190) + s('fiole', 760, 240, 12, 200) + s('rapporteur', 300, 830, -10, 220) + s('fois', 580, 880, 8, 120) + s('pi', 800, 810, 8, 170)) + L(1080, 540, 800)],
  ['banniere-facebook', 1640, 624, fond(1640, 624, s('rapporteur', 150, 300, -12, 250) + s('racine', 420, 130, -6, 150) + s('fois', 395, 470, 10, 100) + s('egal', 820, 80, 0, 110) + s('equerre', 830, 545, 8, 120) + s('pi', 1225, 140, 8, 130) + s('fiole', 1490, 300, 10, 240) + s('divise', 1235, 490, 8, 110)) + L(1640, 312, 560)],
  ['banniere-youtube', 2560, 1440, fond(2560, 1440, s('rapporteur', 330, 700, -12, 380) + s('racine', 640, 330, -6, 240) + s('fois', 640, 1090, 10, 170) + s('egal', 1280, 260, 0, 190) + s('equerre', 1290, 1160, 8, 220) + s('pi', 1900, 340, 8, 220) + s('fiole', 2240, 720, 10, 380) + s('atome', 1880, 1110, 8, 260)) + L(2560, 720, 800)],
  ...[['tarif', p('M74 26a32 32 0 1 0 0 48M14 43h42M14 57h38')], ['suivi', p('M22 12h56v76H22zM36 34l5 5 9-10M58 36h8M36 58l5 5 9-10M58 60h8')], ['defis', p('M34 34a16 16 0 1 1 24 14q-8 5-8 14') + '<circle cx="50" cy="80" r="3"/>'], ['fiches', p('M26 12h48v76L50 70 26 88z')], ['contact', p('M12 18h76v50H46L28 86V68H12z')]]
    .map(([n, d]) => ['a-la-une-' + n, 1080, 1920, ic(d)]),
];
(async () => {
  const b = await chromium.launch();
  for (const [n, W, H, g] of P) {
    const pg = await b.newPage({ viewport: { width: W, height: H } });
    await pg.setContent(`<body style="margin:0;width:${W}px;height:${H}px;background:#FFC531;position:relative;overflow:hidden">${g}</body>`);
    await pg.screenshot({ path: path.join(OUT, n + '.png') }); await pg.close();
  }
  await b.close(); fs.copyFileSync(path.join(OUT, 'photo-de-profil.png'), path.join(__dirname, '../../brand/png/photo-de-profil-1080.png'));
})();
