// Exporte les visuels réseaux sociaux (gabarits HTML de marketing/visuels/src/)
// en PNG prêts à publier dans marketing/visuels/.
// Utilisation : node marketing/outils/exporter-visuels.js [nom-du-gabarit]
// Nécessite Playwright (require('playwright')) et une connexion internet (Google Fonts).

const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');
const { habiller } = require('./habillage');

const src = path.join(__dirname, '..', 'visuels', 'src');
const out = process.env.SORTIE || path.join(__dirname, '..', 'visuels');
const visuels = {
  'post-1-presentation': [1080, 1350],
  'post-2-suivi-en-ligne': [1080, 1350],
  'post-3-avance-immediate': [1080, 1350],
  'post-4-pack-noel': [1080, 1350],
  'post-5-parrainage': [1080, 1350],
  'post-6-erreurs-physique-chimie': [1080, 1350],
  'post-7-plan-revision-vacances': [1080, 1350],
  'post-8-tangente': [1080, 1350],
  'post-9-sprint-janvier': [1080, 1350],
  'post-10-parcoursup': [1080, 1350],
  'post-11-epreuve-anticipee-maths': [1080, 1350],
  // Janvier-février 2027 : carrousels (un PNG par slide)
  'post-12-enigme-college-1': [1080, 1350],
  'post-12-enigme-college-2': [1080, 1350],
  'post-12-enigme-college-3': [1080, 1350],
  'post-13-enigme-lycee-1': [1080, 1350],
  'post-13-enigme-lycee-2': [1080, 1350],
  'post-13-enigme-lycee-3': [1080, 1350],
  'post-14-enigme-physique-1': [1080, 1350],
  'post-14-enigme-physique-2': [1080, 1350],
  'post-14-enigme-physique-3': [1080, 1350],
  'post-15-copie-maths-1': [1080, 1350],
  'post-15-copie-maths-2': [1080, 1350],
  'post-15-copie-maths-3': [1080, 1350],
  'post-15-copie-maths-4': [1080, 1350],
  'post-16-copie-physique-1': [1080, 1350],
  'post-16-copie-physique-2': [1080, 1350],
  'post-16-copie-physique-3': [1080, 1350],
  'post-16-copie-physique-4': [1080, 1350],
  'post-17-parents-signes-1': [1080, 1350],
  'post-17-parents-signes-2': [1080, 1350],
  'post-17-parents-signes-3': [1080, 1350],
  'post-17-parents-signes-4': [1080, 1350],
  'post-17-parents-signes-5': [1080, 1350],
  'post-17-parents-signes-6': [1080, 1350],
  'post-17-parents-signes-7': [1080, 1350],
  'post-18-apres-chaque-cours-1': [1080, 1350],
  'post-18-apres-chaque-cours-2': [1080, 1350],
  'post-18-apres-chaque-cours-3': [1080, 1350],
  'post-18-apres-chaque-cours-4': [1080, 1350],
  'post-18-apres-chaque-cours-5': [1080, 1350],
  'post-19-vingt-cinq-euros-1': [1080, 1350],
  'post-19-vingt-cinq-euros-2': [1080, 1350],
  'post-19-vingt-cinq-euros-3': [1080, 1350],
  'post-19-vingt-cinq-euros-4': [1080, 1350],
  'post-20-stage-hiver': [1080, 1350],
  'story-1-pack-noel': [1080, 1920],
  'story-2-contact': [1080, 1920],
  'story-3-stage-hiver': [1080, 1920],
  'google-business-couverture': [1200, 675],
  'google-business-logo': [720, 720],
};

// Série « pop » (posts 21 et suivants, générés par generer-serie-pop.js) : ajoutés automatiquement.
for (const f of fs.readdirSync(src)) {
  const m = f.match(/^(post-(2[1-9]|[3-9]\d)-.+)\.html$/);
  if (m && !visuels[m[1]]) visuels[m[1]] = [1080, 1350];
}

(async () => {
  const filtre = process.argv[2];
  const browser = await chromium.launch();
  for (const [nom, [w, h]] of Object.entries(visuels)) {
    if (filtre && !new RegExp('^(' + filtre + ')').test(nom)) continue;
    const fichier = path.join(src, nom + '.html');
    if (!fs.existsSync(fichier)) { console.warn('Absent :', nom); continue; }
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    const erreurs = [];
    page.on('pageerror', (e) => erreurs.push(e.message));
    page.on('requestfailed', (r) => erreurs.push('Échec : ' + r.url()));
    await page.goto('file://' + fichier, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const hab = nom.startsWith('google') ? null : await habiller(page, nom);
    if (hab && hab.pb.length) erreurs.push(...hab.pb);
    await page.locator('.canvas').screenshot({ path: path.join(out, nom + '.png') });
    console.log('PNG :', 'marketing/visuels/' + nom + '.png', erreurs.length ? erreurs : '');
    await page.close();
  }
  await browser.close();
})();
