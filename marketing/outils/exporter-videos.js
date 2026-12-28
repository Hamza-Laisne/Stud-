// Exporte les vidéos animées (TikTok / Reels) en MP4 1080×1920, 30 i/s.
// Usage : node marketing/outils/exporter-videos.js [préfixe]
// Chaque page HTML de marketing/videos/src/ porte sa durée en secondes dans <body data-duration="…">.
// Les animations CSS sont mises en pause puis avancées image par image : le rendu est exact et reproductible.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
// Rendu accéléré : on ne reprend une image que si une animation est en cours.

const RACINE = path.resolve(__dirname, '../videos');
const SRC = path.join(RACINE, 'src');
const FPS = 30;
const filtre = process.argv[2] || '';

(async () => {
  const pages = fs.readdirSync(SRC).filter((f) => f.endsWith('.html') && new RegExp('^(' + filtre + ')').test(f)).sort();
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  for (const f of pages) {
    const nom = f.replace(/\.html$/, '');
    const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'video-'));
    await page.goto('file://' + path.join(SRC, f), { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400); // laisse les scripts d'ajustement finir
    // Marge pour TikTok : sur un iPhone, la vidéo est agrandie et rognée d'environ 5 % de chaque côté.
    // Le contenu est réduit à 90 % et décalé ; le fond et les signes ne bougent pas.
    await page.evaluate(() => {
      const d = document.createElement('div');
      d.style.cssText = 'position:absolute;inset:0;transform-origin:0 0;transform:translate(40px,45px) scale(.9)';
      [...document.body.children].filter((e) => !e.matches('.signes,script,style,link')).forEach((e) => d.append(e));
      document.body.append(d);
    });
    const duree = Number(await page.evaluate(() => document.body.dataset.duration || 10));
    const couv = Number(await page.evaluate(() => document.body.dataset.cover || 4));
    await page.evaluate(() => document.getAnimations().forEach((a) => a.pause()));
    const n = Math.round(duree * FPS);
    const actives = await page.evaluate(() => document.getAnimations().map((a) => { const c = a.effect.getComputedTiming(); return [c.delay, c.delay + c.duration]; }));
    if (await page.evaluate(() => !!window.rendre)) { // film redessiné à chaque image : trois pages se partagent le travail
      const prendre = async (q, r) => { for (let i = r; i < n; i += 3) { await q.evaluate((s) => window.rendre(s), i / FPS); fs.writeFileSync(path.join(tmp, String(i).padStart(5, '0') + '.jpg'), await q.screenshot({ type: 'jpeg', quality: 95 })); } };
      const autres = await Promise.all([1, 2].map(async () => { const q = await (await browser.newContext({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 })).newPage(); await q.goto('file://' + path.join(SRC, f), { waitUntil: 'networkidle' }); await q.evaluate(() => document.fonts.ready); await q.waitForTimeout(400); await q.evaluate(() => { const d = document.createElement('div'); d.style.cssText = 'position:absolute;inset:0;transform-origin:0 0;transform:translate(40px,45px) scale(.9)'; [...document.body.children].filter((e) => !e.matches('.signes,script,style,link')).forEach((e) => d.append(e)); document.body.append(d); }); return q; }));
      await Promise.all([page, ...autres].map(prendre)); for (const q of autres) await q.context().close();
    }
    let derniere = null, prises = 0;
    for (let i = 0; i < n; i++) {
      if (fs.existsSync(path.join(tmp, String(i).padStart(5, '0') + '.jpg'))) continue;
      const t = (i * 1000) / FPS, avant = t - 1000 / FPS;
      if (!derniere || actives.some(([d, e]) => d <= t && e >= avant)) {
        await page.evaluate((ms) => { document.getAnimations().forEach((a) => { a.currentTime = ms; }); if (window.rendre) window.rendre(ms / 1000); }, t);
        derniere = await page.screenshot({ type: 'jpeg', quality: 95 }); prises++;
      }
      fs.writeFileSync(path.join(tmp, String(i).padStart(5, '0') + '.jpg'), derniere);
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
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(tmp, '%05d.jpg'), '-i', wav, '-t', String(duree), '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '44100',
        '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', process.env.CRF || '18', '-preset', 'medium', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', sortie]);
      console.log('MP4 : ' + path.relative(process.cwd(), sortie) + ' (' + duree + ' s)');
    }
    // Couverture (image fixe pour la grille du profil) : l'instant donné par data-cover.
if (await page.$('.cov')) await page.evaluate(() => document.body.classList.add('couv'));
    else await page.evaluate((ms) => { document.getAnimations().forEach((a) => { a.currentTime = ms; }); if (window.rendre) window.rendre(ms / 1000); }, couv * 1000);
    await page.screenshot({ path: path.join(RACINE, nom + '-couverture.png') });
    fs.rmSync(tmp, { recursive: true, force: true });
  }
  await browser.close();
})();
