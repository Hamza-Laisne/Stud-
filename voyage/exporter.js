// node voyage/exporter.js histoire-1 [t1,t2,…]  → avec des instants : une planche d'images ; sinon : la vidéo MP4 1080×1920
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), os = require('os'), { spawn, execFileSync } = require('child_process');
const nom = process.argv[2], inst = process.argv[3] && process.argv[3].split(',').map(Number), LOTS = 3, FPS = 30;
const lit = (f) => fs.readFileSync(path.join(__dirname, f)), police = lit('polices/fredoka-latin-600-normal.woff2').toString('base64');
const html = `<style>@font-face{font-family:Fredoka;font-weight:600;src:url(data:font/woff2;base64,${police})}body{margin:0}</style><canvas width=1080 height=1920></canvas><script>${lit('dessin.js')}\n${lit(nom + '.js')}\ng=document.querySelector('canvas').getContext('2d');</script>`;
(async () => {
  const b = await chromium.launch(), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'stick-'));
  const ouvrir = async () => { const p = await b.newPage(); p.on('pageerror', (e) => { console.log('ERREUR', e.message); process.exitCode = 1; }); await p.setContent(html); await p.evaluate(() => document.fonts.load('600 40px Fredoka')); return p; };
  const prise = async (p, t, f) => fs.writeFileSync(f, Buffer.from((await p.evaluate((t) => { image(t); return document.querySelector('canvas').toDataURL('image/jpeg', .95); }, t)).split(',')[1], 'base64'));
  const p0 = await ouvrir(), [D, son] = await p0.evaluate(() => [D, son]);
  if (inst) { for (const [i, t] of inst.entries()) await prise(p0, t, path.join(tmp, i + '.jpg')); execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', path.join(tmp, '%d.jpg'), '-vf', `scale=432:-1,tile=${Math.min(5, inst.length)}x${Math.ceil(inst.length / 5)}:padding=8`, '-frames:v', '1', process.argv[4]]); }
  else {
    const n = Math.round(D * FPS), lots = []; const ps = [p0]; while (ps.length < LOTS) ps.push(await ouvrir());
    await Promise.all(ps.map(async (p, k) => { for (let i = k; i < n; i += LOTS) await prise(p, i / FPS, path.join(tmp, String(i).padStart(5, '0') + '.jpg')); }));
    fs.writeFileSync(path.join(tmp, 'r.json'), JSON.stringify({ voix: [], sfx: son })); execFileSync('python3', ['-I', path.join(__dirname, '../marketing/outils/mixer-son.py'), path.join(tmp, 'r.json'), path.join(tmp, 's.wav'), String(D)]);
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-framerate', FPS, '-i', path.join(tmp, '%05d.jpg'), '-i', path.join(tmp, 's.wav'), '-t', String(D), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '19', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', path.join(__dirname, nom + '.mp4')]);
    console.log(nom, D.toFixed(1) + ' s', n + ' images');
  }
  await b.close();
})();
