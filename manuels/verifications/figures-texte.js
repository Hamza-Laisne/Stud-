// Vérifie les figures des chapitres fabriqués : texte qui sort du cadre, traversé par un trait, ou posé sur un autre texte.
// Usage : node manuels/verifications/figures-texte.js manuels/_build/maths/6e
const { chromium } = require(require.resolve('playwright', { paths: [__dirname + '/../outils'] }));
const fs = require('fs'), path = require('path');
const files = fs.readdirSync(process.argv[2]).filter(f => f.endsWith('-corrige.html')).sort();
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 680, height: 1000 } });
  for (const f of files) {
    await pg.goto('file://' + path.resolve(process.argv[2], f)); await pg.evaluate(() => document.fonts.ready);
    const pb = await pg.evaluate(() => {
      const out = [];
      [...document.querySelectorAll('.fig svg')].forEach((s, i) => {
        const cadre = s.getBoundingClientRect(), ou = 'figure ' + (i + 1) + ' (' + (s.parentElement.querySelector('figcaption')?.textContent || s.closest('.ex')?.querySelector('.ex-t')?.textContent || '').slice(0, 40) + ')';
        const T = [...s.querySelectorAll('text')].filter(t => t.textContent.trim()).map(t => { const r = t.getBoundingClientRect(), h = r.height; return { t, s: t.textContent, l: r.left + 1, r: r.right - 1, h: r.top + h * .24, b: r.bottom - h * .24 }; });
        for (const t of T) if (t.l < cadre.left - 1.5 || t.r > cadre.right + 1.5 || t.h < cadre.top - 1 || t.b > cadre.bottom + 1) out.push('TEXTE COUPÉ « ' + t.s + ' » ' + ou);
        for (let a = 0; a < T.length; a++) for (let c = a + 1; c < T.length; c++) if (T[a].l < T[c].r && T[c].l < T[a].r && T[a].h < T[c].b && T[c].h < T[a].b) out.push('TEXTES SUPERPOSÉS « ' + T[a].s + ' » « ' + T[c].s + ' » ' + ou);
        const formes = [...s.querySelectorAll('line,path,polyline,polygon,circle,rect,ellipse')];
        for (const e of formes) { const st = getComputedStyle(e); if (st.stroke === 'none' || /^#(E|D|C)/i.test(e.getAttribute('stroke') || '') && +st.strokeWidth.replace('px','') <= 1) continue;
          const m = e.getScreenCTM(), L = e.getTotalLength(); if (!L) continue; const touche = new Map();
          for (let d = 0; d <= L; d += .8) { const p = e.getPointAtLength(d).matrixTransform(m); for (const t of T) if (p.x > t.l && p.x < t.r && p.y > t.h && p.y < t.b) touche.set(t, (touche.get(t) || 0) + .8); }
          for (const [t, n] of touche) { // un halo ou un fond dessiné après le trait protège le texte
            if (t.t.getAttribute('paint-order') || t.t.closest('[paint-order]') || getComputedStyle(t.t).paintOrder !== 'normal') continue;
            const cache = formes.some(g => g !== e && (e.compareDocumentPosition(g) & 4) && (g.compareDocumentPosition(t.t) & 4) && getComputedStyle(g).fill !== 'none' && (q => q.left <= t.l + 2 && q.right >= t.r - 2 && q.top <= t.h + 2 && q.bottom >= t.b - 2)(g.getBoundingClientRect()));
            if (n > 2 && !cache) out.push('TRAIT SUR LE TEXTE « ' + t.s + ' » (' + Math.round(n) + ' px) ' + ou); } }
      });
      return [...new Set(out)];
    });
    if (pb.length) console.log('## ' + f + '\n  ' + pb.join('\n  '));
  }
  await b.close(); console.log('fin', files.length, 'fichiers');
})();
