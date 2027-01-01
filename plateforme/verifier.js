// Vérifie toutes les questions sur beaucoup de tirages. node plateforme/verifier.js
const { lire, egal, hasard } = require('./maths'), fs = require('fs'), path = require('path');
const CAT = new Function(fs.readFileSync(path.join(__dirname, 'catalogue.js'), 'utf8') + ';return CATALOGUE')();
let nb = 0, pb = {}; const ids = new Set(); const ko = (id, m) => { (pb[id] = pb[id] || new Set()).size < 4 && pb[id].add(m); };
const txt = (h) => h.replace(/<span style="text-decoration:overline">/g, '¯').replace(/<pre.*?<\/pre>/gs, '').replace(/<\/(div|p|t[dh]|text|i)>/g, ' ; ').replace(/<b class="sr"> sur <\/b>/g, '/').replace(/<\/?[a-z][^>]*>/g, '');
for (const f of fs.readdirSync(path.join(__dirname, 'chapitres'))) {
  if (process.argv[2] && !f.includes(process.argv[2])) continue; const ch = require('./chapitres/' + f);
  for (const q of ch.questions) { if (ids.has(q.id)) ko(q.id, 'identifiant déjà pris dans un autre chapitre'); ids.add(q.id); }
  if (!CAT[ch.matiere][ch.niveau].includes(ch.titre)) ko(ch.id, 'titre absent du catalogue : ' + ch.titre);
  if (new Set(ch.questions.map((q) => q.id)).size !== ch.questions.length) ko(ch.id, 'identifiants en double');
  for (const k of Object.keys(ch.indices || {})) if (!ch.questions.some((q) => q.id === k)) ko(k, 'indice sans question');
  for (const s of ch.series) for (const [v, m] of (ch.matiere === 'maths' ? [[1, 3], [2, 3], [3, 3]] : [[1, 2], [2, 2], [3, 2]])) if (ch.questions.filter((q) => q.s === s.id && q.niv === v).length < m) ko(s.id, `moins de ${m} modèles de niveau ${v}`);
  for (const t of ch.questions) for (let g = 1; g <= (+process.env.N || 3000); g++) {
    let Q; try { Q = t.f(hasard(g * 7919)); } catch (e) { ko(t.id, 'erreur ' + e.message); break; } nb++;
    const tout = [Q.q, ...Q.exp.flat(), ...(Q.choix || []).flat(), ...(Q.err || []).map((e) => e[1])].join(' ');
    if (/NaN|undefined|\bnull\b|Infinity|\[object|−−|\+ −|- |--|(^|[^\d,])1x|(^|[^\d,/])0x/.test(txt(tout))) { const k = txt(tout), j = k.search(/NaN|undefined|\bnull\b|Infinity|\[object|−−|\+ −|- |--|(^|[^\d,])1x|(^|[^\d,/])0x/); ko(t.id, 'texte suspect : …' + k.slice(Math.max(0, j - 90), j + 40)); };
    if (Q.eq && Array.isArray(Q.sol)) {
      for (const x of Q.sol) if (Math.abs(Q.eq[0](x) - Q.eq[1](x)) > 1e-9) ko(t.id, `solution fausse ${x} : ${txt(Q.q)}`);
      const liste = Q.champs?.some((c) => c.opts); if (Q.champs && !liste && t.id !== 'carre-racine') { const v = Q.champs.map((c) => c.v[0] / c.v[1]), s = Q.sol;
        if (Q.ens ? s.length !== v.length || !s.every((x) => v.some((y) => Math.abs(x - y) < 1e-9)) || new Set(v).size !== v.length : !s.some((x) => Math.abs(x - v.at(-1)) < 1e-9)) ko(t.id, `champs ${v} ≠ solutions ${s}`); }
      if (Q.ens || !Q.champs || liste) for (let x = -60; x <= 60; x += .5) { const d = Math.abs(Q.eq[0](x) - Q.eq[1](x)); if (d < 1e-9 && !Q.sol.some((s) => Math.abs(s - x) < 1e-9)) ko(t.id, `solution oubliée ${x} : ${txt(Q.q)}`); }
    }
    if (Q.sol === 'tous') for (const x of [-3, 0, 5.5]) if (Math.abs(Q.eq[0](x) - Q.eq[1](x)) > 1e-9) ko(t.id, 'pas toujours vrai');
    if (Q.xy) for (const x of [-2, 0, 3]) { const [a, b] = Q.xy(x); if (Math.abs(a - b) > 1e-9) ko(t.id, 'y faux'); }
    if (Q.ordre && (Q.ordre.length !== Q.choix.length || new Set(Q.ordre).size !== Q.choix.length)) ko(t.id, 'ordre faux'); if (Q.exp.length < 2) ko(t.id, 'explication trop courte');
    if (Q.err) { if (Q.verif && !Q.verif()) ko(t.id, 'vérification fausse : ' + txt(Q.q)); const vus = Q.err.map(([v]) => v[0] / v[1]); if (vus.some((x) => !Number.isFinite(x) && x === x) || vus.some(Number.isNaN)) Q.err = Q.err.filter(([v]) => v[1]); }
    if (Q.choix) { if (new Set(Q.choix.map((c) => c[0])).size !== Q.choix.length) ko(t.id, 'choix identiques : ' + Q.choix.map((c) => txt(c[0])).join(' | ')); if (Q.choix.slice(1).some((c) => !c[1])) ko(t.id, 'choix sans explication'); if (Q.choix.length < 3 && Q.vf === undefined && !Q.deux) ko(t.id, 'moins de 3 choix'); }
    if (Q.champs) { const trous = [...Q.q.matchAll(/\[\[(\d)\]\]/g)].map((m) => +m[1]); if (trous.length !== Q.champs.length) ko(t.id, 'trous et champs différents');
      for (const [v] of Q.err || []) if (Q.champs[0].v && Q.champs.some((c) => egal(c.v, v)) && (Q.ens || egal(Q.champs[0].v, v))) ko(t.id, `message d’erreur sur une bonne réponse (${v}) : ${txt(Q.q)}`); }
  }
  console.log(ch.id, ':', ch.questions.length, 'modèles,', ch.series.map((s) => s.id + ' ' + ch.questions.filter((q) => q.s === s.id).length).join(', '));
}
for (const [s, v] of [['0,5', [1, 2]], ['1/2', [1, 2]], ['2/4', [1, 2]], ['-7/2', [-7, 2]], ['−3,5', [-7, 2]], ['x = 4', [4, 1]], ['7/-2', [-7, 2]], ['.5', [1, 2]], ['+3', [3, 1]], ['−(7/2)', [-7, 2]]]) if (!lire(s) || !egal(lire(s), v)) ko('lire', s);
for (const s of ['', 'abc', '1/0', '3//2', '--2', '1,2,3']) if (lire(s)) ko('lire', 'accepte ' + s);
console.log(nb, 'questions tirées'); const l = Object.entries(pb); l.forEach(([k, v]) => console.log('✗', k, [...v].join('\n    '))); console.log(l.length ? l.length + ' modèles à corriger' : 'Tout est bon'); process.exitCode = l.length ? 1 : 0;
