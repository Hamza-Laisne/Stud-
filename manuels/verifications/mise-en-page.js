// Vérifie la mise en page des chapitres fabriqués (_build) : formules qui se chevauchent, fractions trop serrées
// ou coupées en fin de ligne, formules et tableaux qui débordent.
// Usage : node manuels/verifications/mise-en-page.js manuels/_build
const { chromium } = require(require.resolve('playwright', { paths: [__dirname + '/../outils'] }));
const fs = require('fs'), path = require('path');
const dir = path.resolve(process.argv[2] || path.join(__dirname, '..', '_build'));
const files = [];
(function walk(d){ for (const f of fs.readdirSync(d)) { const p = path.join(d,f); if (fs.statSync(p).isDirectory()) walk(p); else if (p.endsWith('-corrige.html')) files.push(p); } })(dir);
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 680, height: 1000 } });
  await pg.emulateMedia({ media: 'print' });
  for (const f of files.sort()) {
    await pg.goto('file://' + f); await pg.evaluate(() => document.fonts.ready);
    const pb = await pg.evaluate(() => {
      const out = [];
      const txt = e => (e.closest('li,p,td,.katex-display')||e).textContent.replace(/\s+/g,' ').slice(0,70);
      const ks = [...document.querySelectorAll('.katex')].filter(k => !k.parentElement.closest('.katex'));
      const R = ks.map(k => [...k.getClientRects()]);
      for (let i = 0; i < ks.length; i++) for (let j = i+1; j < Math.min(ks.length, i+40); j++) {
        for (const a of R[i]) for (const c of R[j]) if (a.width && c.width && a.left < c.right-1 && c.left < a.right-1 && a.top < c.bottom-2 && c.top < a.bottom-2) out.push('CHEVAUCHEMENT : [' + ks[i].textContent.slice(0,30) + '] ⟷ [' + ks[j].textContent.slice(0,30) + '] h=' + Math.round(a.height)+'/'+Math.round(c.height)+' recouvrement=' + Math.round(Math.min(a.bottom,c.bottom)-Math.max(a.top,c.top)));
      }
      const G = ks.map(k => [...k.querySelectorAll('.katex-html *')].filter(e => !e.children.length && e.textContent.trim()).map(e => e.getBoundingClientRect()).filter(r => r.width > 0));
      for (let i = 0; i < ks.length; i++) for (let j = i+1; j < Math.min(ks.length, i+8); j++) {
        let worst = 99;
        for (const a of G[i]) for (const c of G[j]) if (a.left < c.right - 1 && c.left < a.right - 1 && Math.abs((a.top+a.bottom)/2 - (c.top+c.bottom)/2) > 8) worst = Math.min(worst, Math.max(c.top - a.bottom, a.top - c.bottom));
        if (worst < -0.5) out.push('TROP SERRÉ : [' + ks[i].textContent.slice(0,25) + '] / [' + ks[j].textContent.slice(0,25) + '] écart=' + worst.toFixed(1));
      }
      // Une fraction ne doit pas toucher le texte de la ligne du dessus ou du dessous.
      for (const z of document.querySelectorAll('p,li,td')) { if (!z.querySelector('.mfrac')) continue;
        const gl = [...z.querySelectorAll('.mfrac *')].filter(e => !e.children.length && e.textContent.trim()).map(e => e.getBoundingClientRect()).filter(r => r.width > 0);
        const w = document.createTreeWalker(z, NodeFilter.SHOW_TEXT); let pire = 99, t;
        while (t = w.nextNode()) { if (!t.data.trim() || t.parentElement.closest('.katex-html')) continue; const r = document.createRange(); r.selectNodeContents(t);
          for (const c of r.getClientRects()) for (const a of gl) if (a.left < c.right && c.left < a.right && Math.abs((a.top+a.bottom)/2 - (c.top+c.bottom)/2) > 14) pire = Math.min(pire, Math.max(c.top - a.bottom, a.top - c.bottom)); }
        if (pire < -0.5) out.push('FRACTION CONTRE LE TEXTE écart=' + pire.toFixed(1) + ' : ' + txt(z)); }
      for (const k of ks) if (!k.closest('.katex-display') && new Set([...k.getClientRects()].map(r => Math.round(r.top))).size > 1 && k.querySelector('.mfrac')) out.push('FRACTION COUPÉE EN FIN DE LIGNE : [' + k.textContent.slice(0,40) + ']');
      for (const k of ks) { let s = k.nextSibling || (k.parentElement.classList.contains('nw') && k.parentElement.nextSibling); if (!s || s.nodeType !== 3) continue;
        const m = s.textContent.match(/^(e|\s(?:[kcdm]?m[²³]?(?:\/[hs])?|[km]?g(?:\/\S+)?|[mcd]?L(?:\/\S+)?|h|min|s|€|°C|kWh?|t))(?![\p{L}\p{N}’'\/])/u); if (!m) continue;
        const r = document.createRange(); r.setStart(s, m[0].length - 1); r.setEnd(s, m[0].length); const u = r.getBoundingClientRect(), g = [...k.getClientRects()].pop(), bs = k.querySelectorAll('.base'), q = bs.length ? bs[bs.length-1].getBoundingClientRect() : g;
        if (u.left < q.left) out.push('UNITÉ SÉPARÉE : [' + k.textContent.slice(-15) + m[0] + '] ' + txt(k)); }
      for (const d of document.querySelectorAll('.katex-display')) if (d.scrollWidth > d.clientWidth + 2) out.push('FORMULE COUPÉE : ' + txt(d));
      for (const t of document.querySelectorAll('table')) { const p = t.parentElement; if (t.getBoundingClientRect().right > p.getBoundingClientRect().right + 2) out.push('TABLEAU TROP LARGE : ' + t.textContent.slice(0,60)); }
      for (const s of document.querySelectorAll('svg')) { const p = s.parentElement; if (s.getBoundingClientRect().right > document.body.getBoundingClientRect().right + 2) out.push('FIGURE TROP LARGE'); }
      // Aucun caractère de formule ne dépasse le bord droit de son bloc (utile dans les séries à deux colonnes).
      for (let i = 0; i < ks.length; i++) { const z = ks[i].closest('li,td,p,h4,div'); if (!z || !G[i].length) continue;
        const d = Math.max(...G[i].map(r => r.right)) - z.getBoundingClientRect().right; if (d > 2) out.push('DÉPASSE À DROITE de ' + d.toFixed(0) + ' px : [' + ks[i].textContent.slice(0,30) + '] ' + txt(ks[i])); }
      return out;
    });
    if (pb.length) console.log('## ' + path.basename(f) + '\n  ' + [...new Set(pb)].join('\n  '));
  }
  await b.close(); console.log('fin', files.length, 'fichiers');
})();
