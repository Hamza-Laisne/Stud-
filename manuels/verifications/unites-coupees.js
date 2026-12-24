// Cherche un nombre séparé de son unité par un retour à la ligne (« 0,030 / mol »).
// Usage : node manuels/verifications/unites-coupees.js manuels/_build/physique-chimie/2de
const { chromium } = require(require.resolve('playwright', { paths: [__dirname + '/../outils'] }));
const fs = require('fs'), path = require('path');
const files = fs.readdirSync(process.argv[2]).filter(f => f.endsWith('-corrige.html')).sort();
const UNITES = /^(tonnes?|hectares?|mol|mmol|litres?|mètres?|secondes?|minutes?|heures?|jours?|ans|années|euros?|fois|millions?|milliards?|nœuds|degrés|carreaux|°\S*|%|lx|lux|[kMGTcdmµnph]?(?:m|g|L|s|S|F|H|dB|lm|Pa|V|A|W|J|N|Hz|eV|Wh|Bq|C|K|mol|bar|T)[²³]?(?:[·/]\S+)?|Ω|kΩ|min|h|kcal|u|δ|kΩ|MΩ|rad|km·\S+)[.,;:)]*$/;
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 680, height: 1000 } });
  await pg.emulateMedia({ media: 'print' });
  for (const f of files) {
    await pg.goto('file://' + path.resolve(process.argv[2], f)); await pg.evaluate(() => document.fonts.ready);
    const c = await pg.evaluate(() => {
      const out = [];
      for (const k of document.querySelectorAll('.katex')) {
        if (k.closest('.katex-display')) continue;
        let n = k.nextSibling, p = k; while (!n && p.parentElement && p.parentElement.matches('span')) { p = p.parentElement; n = p.nextSibling; }
        if (!n || n.nodeType !== 3) continue;
        const m = n.textContent.match(/^[\s\u00a0]*(\S+)/); if (!m) continue;
        const r = document.createRange(), i = n.textContent.indexOf(m[1]); r.setStart(n, i); r.setEnd(n, i + m[1].length);
        const B = [...k.querySelectorAll('.base')].pop() || k, u = r.getBoundingClientRect(), v = B.getBoundingClientRect();
        if (u.top > v.bottom - 2) out.push([k.textContent.slice(-20), m[1]]);
      }
      return out;
    });
    const pb = c.filter(([n, u]) => UNITES.test(u) && /\d[)}\s]*$/.test(n)).map(([n, u]) => `${n} / ${u}`);
    if (pb.length) console.log('## ' + f + '\n  ' + pb.join('\n  '));
  }
  await b.close(); console.log('fin', files.length, 'fichiers');
})();
