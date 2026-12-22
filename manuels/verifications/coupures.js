// Cherche les mauvaises coupures en fin de ligne : dernière ligne presque vide, formule coupée après × ou +.
// Usage : node manuels/verifications/coupures.js manuels/_build/maths/6e
const { chromium } = require(require.resolve('playwright', { paths: [__dirname + '/../outils'] }));
const fs = require('fs'), path = require('path');
const files = fs.readdirSync(process.argv[2]).filter(f => f.endsWith('-corrige.html')).sort();
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 680, height: 1000 } });
  await pg.emulateMedia({ media: 'print' });
  for (const f of files) {
    await pg.goto('file://' + path.resolve(process.argv[2], f)); await pg.evaluate(() => document.fonts.ready);
    const pb = await pg.evaluate(() => {
      const out = [], net = e => e.textContent.replace(/\s+/g, ' ').trim();
      for (const e of document.querySelectorAll('main p,main li,.corriges p,.corriges li')) {
        if (e.matches('.ex-t,.bloc-t') || e.querySelector('ul,ol,p,table,.katex-display,figure')) continue;
        const r = document.createRange(); r.selectNodeContents(e);
        const R = [...r.getClientRects()].filter(q => q.width > .5 && q.height > 4); if (!R.length) continue;
        const bas = Math.max(...R.map(q => q.bottom)), D = R.filter(q => q.bottom > bas - 12), haut = Math.min(...R.map(q => q.top));
        const g = Math.min(...D.map(q => q.left)), d = Math.max(...D.map(q => q.right));
        if (bas - haut > 42 && d - g < 28) out.push('DERNIÈRE LIGNE PRESQUE VIDE : …' + net(e).slice(-60));
      }
      for (const k of document.querySelectorAll('.katex:not(.court)')) { if (k.closest('.katex-display')) continue;
        const B = [...k.querySelectorAll('.base')]; for (let i = 0; i + 1 < B.length; i++) if (B[i + 1].getBoundingClientRect().left < B[i].getBoundingClientRect().left && /<span class="mbin">[^<]*<\/span><span class="mspace"[^>]*><\/span>$/.test(B[i].innerHTML)) out.push('FORMULE COUPÉE APRÈS UNE OPÉRATION : ' + net(k).slice(0, 70)); }
      return [...new Set(out)];
    });
    if (pb.length) console.log('## ' + f + '\n  ' + pb.join('\n  '));
  }
  await b.close(); console.log('fin', files.length, 'fichiers');
})();
