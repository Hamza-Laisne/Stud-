// Exporte les vidéos animées (TikTok / Reels) en MP4 1080×1920, 30 i/s.
// Usage : node marketing/outils/exporter-videos.js [préfixe]
// Chaque page HTML de marketing/videos/src/ porte sa durée en secondes dans <body data-duration="…">.
// Les animations CSS sont mises en pause puis avancées image par image : le rendu est exact et reproductible.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const RACINE = path.resolve(__dirname, '../videos');
const SRC = path.join(RACINE, 'src');
const FPS = 30;
const filtre = process.argv[2] || '';

(async () => {
  const pages = fs.readdirSync(SRC).filter((f) => f.endsWith('.html') && f.startsWith(filtre)).sort();
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  for (const f of pages) {
    const nom = f.replace(/\.html$/, '');
    const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'video-'));
    await page.goto('file://' + path.join(SRC, f), { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400); // laisse les scripts d'ajustement finir
    const duree = Number(await page.evaluate(() => document.body.dataset.duration || 10));
    const couv = Number(await page.evaluate(() => document.body.dataset.cover || 4));
    await page.evaluate(() => document.getAnimations().forEach((a) => a.pause()));
    const n = Math.round(duree * FPS);
    for (let i = 0; i < n; i++) {
      const t = (i * 1000) / FPS;
      await page.evaluate((ms) => document.getAnimations().forEach((a) => { a.currentTime = ms; }), t);
      await page.screenshot({ path: path.join(tmp, String(i).padStart(5, '0') + '.png') });
    }
    // Son : voix off, bruitages et musique, mixés par mixer-son.py.
    // Deux fichiers : <nom>.mp4 (avec musique, pour les Reels) et <nom>-tiktok.mp4 (sans musique : on ajoute un son tendance dans l'appli).
    const d = await page.evaluate(() => ({ ...document.body.dataset }));
    const reperes = { sfx: d.sfx ? JSON.parse(d.sfx) : [], voix: d.voix ? JSON.parse(d.voix).map(([c, t]) => [path.resolve(SRC, c), t]) : [] };
    fs.writeFileSync(path.join(tmp, 'reperes.json'), JSON.stringify(reperes));
    const versions = [['', d.musique ? path.resolve(SRC, d.musique) : null]];
    if (d.musique) versions.push(['-tiktok', null]);
    for (const [suffixe, musique] of versions) {
      const wav = path.join(tmp, 'son' + suffixe + '.wav');
      execFileSync('python3', ['-I', path.join(__dirname, 'mixer-son.py'), path.join(tmp, 'reperes.json'), wav, String(duree), ...(musique ? [musique] : [])]);
      const sortie = path.join(RACINE, nom + suffixe + '.mp4');
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(tmp, '%05d.png'), '-i', wav, '-t', String(duree), '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '44100',
        '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', sortie]);
      console.log('MP4 : ' + path.relative(process.cwd(), sortie) + ' (' + duree + ' s)');
    }
    // Couverture (image fixe pour la grille du profil) : l'instant donné par data-cover.
    fs.copyFileSync(path.join(tmp, String(Math.min(n - 1, Math.round(couv * FPS))).padStart(5, '0') + '.png'), path.join(RACINE, nom + '-couverture.png'));
    fs.rmSync(tmp, { recursive: true, force: true });
  }
  await browser.close();
})();
