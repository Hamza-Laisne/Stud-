// Vidéos sur une voix d'un seul tenant (sans « À toi ! ») : deux conseils de méthode et le film pour les parents.
// Les moments viennent du minutage des mots (voix-mots.json) : E(mot, n) = instant où le n-ième « mot » est dit.
const MOTS = require('./voix-mots.json');
const { CSS, FRCSS } = require('./courtes-demo2');
const p2 = (x) => +x.toFixed(2);
const PLUS = `.cd0{background:#fff;border:6px solid var(--ink);border-radius:34px;box-shadow:11px 11px 0 var(--ink);padding:36px 44px 42px;font:700 56px/1.32 var(--font-display);letter-spacing:-.02em;white-space:nowrap}
.cd0 h3{font:800 50px/1 var(--font-display);letter-spacing:-.02em;margin-bottom:26px;display:flex;align-items:center;gap:20px}.cd0 h3 small{font:800 34px/1 var(--font-display);background:var(--ink);color:var(--yellow);border-radius:14px;padding:12px 18px 14px}
.cd0 .hl,.hl{background:var(--yellow);border-radius:12px;padding:0 .16em .04em;margin:0 -.04em}.cd0 .pale{color:#B4B6C2}.cd0.sol{background:var(--ink);color:var(--yellow)}.cd0.note{background:var(--yellow)}
.lg{font:800 84px/1.1 var(--font-display);letter-spacing:-.03em}.lg.m{font-size:66px}.lg.n{font-size:54px;font-weight:700;letter-spacing:-.015em}.rouge{color:#D93A2B}.vert{color:#0B7A5C}
.ctl{font-size:51px!important;padding:30px 44px 34px!important}.jauge{display:flex;border:6px solid var(--ink);border-radius:24px;overflow:hidden;background:#fff;box-shadow:9px 9px 0 var(--ink)}.jauge i{width:42px;height:88px;border-right:3px solid var(--ink)}.jauge i:last-child{border:0}
.rond{width:92px;height:92px;border-radius:50%;border:6px solid var(--ink);display:grid;place-items:center;font:800 58px/1 var(--font-display);background:#fff}.rond.ok{background:var(--mint)}.rond.ko{background:#FFD9D4}`;

const libre = (num, titre, sortie, scenes, opt = {}) => (fond, niv) => {
  const v = MOTS[num][0], D = p2(.2 + v.d + (opt.fin || 1.6)); let k = 0, css = CSS + FRCSS + PLUS + (opt.css || ''), H = ''; const sfx = [];
  const E = (mot, n = 1) => { let c = 0; for (const [x, t] of v.mots) if (x === mot && ++c === n) return p2(.2 + t); throw new Error(`${num} : « ${mot} » n° ${n} absent`); };
  const el = (html, cls, etapes, style = '') => {
    const nom = `k${++k}`; let e = { x: 0, y: 0, s: 1, o: 1, ...etapes[0][2] }; const val = (q) => `opacity:${q.o};transform:translate(${q.x}px,${q.y}px) scale(${q.s})`, pc = (t) => (Math.min(t, D) / D * 100).toFixed(3) + '%';
    const [t0, d0] = etapes[0], K = [`0%,${pc(t0)}{opacity:0;transform:translate(${e.x}px,${e.y}px) scale(${(e.s * (d0 < .1 ? 1 : .6)).toFixed(2)});animation-timing-function:cubic-bezier(.3,1.2,.5,1)}`, `${pc(t0 + d0)}{${val(e)}}`];
    etapes.slice(1).forEach(([t, d, q]) => { K.push(`${pc(t)}{${val(e)};animation-timing-function:cubic-bezier(.4,0,.2,1)}`); e = { ...e, ...q }; K.push(`${pc(t + d)}{${val(e)}}`); }); K.push(`100%{${val(e)}}`);
    css += `\n@keyframes ${nom}{${K.join('')}}`; H += `<div class="o ${cls}" style="animation:${nom} ${D}s linear both;${style}">${html}</div>\n`;
  };
  const vu = (html, cls, x, y, a, b, style = '') => el(html, cls, [[a, /\bfx\b/.test(cls) ? .02 : .3, { x, y }], ...(b ? [[b, /\bfx\b/.test(cls) ? .02 : .15, { o: 0 }]] : [])], style);
  // suite d'états d'un même élément, qui se remplacent sans bouger
  const etats = (cls, x, y, l, fin, style = '') => l.forEach(([t, h], i) => el(h, cls, [[t, i ? .02 : .3, { x, y }], ...(l[i + 1] || fin ? [[l[i + 1] ? l[i + 1][0] : fin, l[i + 1] ? .02 : .15, { o: 0 }]] : [])], style));
  const cap = (t, a, b, taille) => { H += `<p class="a cap" style="${taille ? `font-size:${taille}px;` : ''}animation:up .3s ${p2(a)}s both${b ? `,out .15s ${p2(b)}s forwards` : ''}">${t}</p>\n`; };
  const caps = (l, fin) => l.forEach(([t, txt, taille], i) => cap(txt, t, (l[i + 1] ? l[i + 1][0] : fin) - .15, taille));
  const gros = (t, a, b, taille) => { H += `<p class="a fn" style="${taille ? `font-size:${taille}px;` : ''}animation:up .35s ${p2(a)}s both${b ? `,out .15s ${p2(b)}s forwards` : ''}">${t}</p>\n`; };
  const son = (t, n = 'pop', vol = .8, h = 1) => sfx.push([p2(t), n, vol, h]);
  if (titre) H += `<p class="a ph" style="animation:out .15s ${p2(sortie(E) - .2)}s forwards">${titre}</p>\n`;
  scenes({ E, el, vu, etats, cap, caps, gros, son, D });
  return { D, cover: opt.cover || .5, css, corps: `${fond}${niv}${H}`, voix: [[`../audio/${v.f}`, .2]], sfx: sfx.sort((a, b) => a[0] - b[0]) };
};
const triangle = (a, b, c, L = 760) => `<svg width="${L}" height="${Math.round(L * .52)}" viewBox="0 0 760 395" fill="none"><path d="M90 325H600L90 45Z" fill="#fff" stroke="#0A0D1C" stroke-width="11" stroke-linejoin="round"/><path d="M90 279h46v46" stroke="#0A0D1C" stroke-width="8"/><g font-family="Bricolage Grotesque" font-weight="800" fill="#0A0D1C" font-size="50"><text x="36" y="345">A</text><text x="40" y="52">B</text><text x="618" y="345">C</text><text x="48" y="205">${a}</text><text x="315" y="385">${b}</text><text x="372" y="172">${c}</text></g></svg>`;
const doc = (tit, l, tag = '') => `<h3>${tit}${tag ? `<small>${tag}</small>` : ''}</h3>${l.map((x) => `<div>${x}</div>`).join('')}`;

exports.LIBRE = {
  // 20 minutes : la barre se remplit pendant qu'un même exercice passe de la fiche à l'erreur notée
  '69-vingt-minutes': libre('69', 'Contrôle demain&nbsp;? <em>20&nbsp;minutes utiles.</em>', (E) => E('cinq'), ({ E, el, vu, etats, caps, cap, gros, son }) => {
    const t = [E('cinq'), E('dix'), E('trois'), E('et', 1), E('et', 2)].map((x) => x - .08), fin = t[4] - .15, n = [5, 10, 3, 2];
    caps([[t[0], '<em>5 min</em> Relis ta fiche', 78], [t[1], '<em>10 min</em> Refais un exercice', 74], [t[2], '<em>3 min</em> Compare', 78], [t[3], '<em>2 min</em> Note ton erreur', 76]], t[4]);
    vu('<div class="jauge">' + '<i></i>'.repeat(20) + '</div>', '', 80, 1400, t[0], fin);
    let c = 0; n.forEach((m, i) => { for (let q = 0; q < m; q++, c++) el('', i % 2 ? '' : 'jn', [[t[i] + .4 + q * .12, .15, { x: 86 + c * 42, y: 1406 }], [fin, .15, { o: 0 }]], `width:39px;height:88px;${i % 2 ? 'background:var(--ink);' : ''}${c === 0 ? 'border-radius:16px 0 0 16px;' : c === 19 ? 'border-radius:0 16px 16px 0;' : ''}`); vu(`${m} min`, 'lg n', 86 + (c - m) * 42 + (m > 3 ? m * 21 - 70 : m * 21 - 62 + (i === 3 ? 14 : -24)), 1528, t[i] + .4, fin, 'font-size:44px'); son(t[i], 'whoosh', .6, 1.1); });
    vu(doc('Ma fiche', ['Dans un triangle rectangle&nbsp;:', '<span class="hl">BC² = AB² + AC²</span>'], 'Pythagore') + triangle('', '', '', 430), 'cd0', 80, 770, t[0] + .2, t[1] - .15, 'width:850px'); son(t[0] + .2);
    // l'exercice refait, avec une erreur
    vu(doc('Exercice', ['AB = 3, AC = 4, BC = ?'], 'triangle rectangle en A'), 'cd0', 80, 760, t[1] + .2, t[2] - .15, 'width:850px'); son(t[1] + .2);
    vu('BC² = 3² + 4²', 'lg', 90, 1035, E('exercice'), t[2] - .15); vu('BC² = 25', 'lg', 90, 1140, E('déjà') + .2, t[2] - .15); vu('BC = 25', 'lg', 90, 1245, E('sans') - .1, t[2] - .15); son(E('exercice')); son(E('déjà') + .2, 'pop', .8, 1.1); son(E('sans') - .1, 'pop', .8, 1.2);
    vu('Corrigé<br>caché&nbsp;!', 'cd0 sol', 640, 1075, E('regarder') - .1, t[2] - .15, 'padding:44px 40px 52px;transform-origin:center'); son(E('regarder') - .1, 'pop', .8, .8);
    vu(doc('Moi', ['BC² = 25', '<span class="r1">BC = 25</span>']), 'cd0', 80, 790, t[2] + .2, t[3] - .15, 'width:405px'); vu(doc('Corrigé', ['BC² = 25', 'BC = 5']), 'cd0 sol', 535, 790, E('compares') - .1, t[3] - .15, 'width:405px'); son(t[2] + .2); son(E('compares') - .1);
    vu('✓', 'rond ok', 80, 1150, E('avec') + .05, t[3] - .15); vu('BC² est bon', 'lg n', 205, 1162, E('avec') + .05, t[3] - .15); vu('✗', 'rond ko', 80, 1268, E('corrigé', 2) + .15, t[3] - .15); vu('BC est faux', 'lg n', 205, 1280, E('corrigé', 2) + .15, t[3] - .15); son(E('avec') + .05, 'pop', .8, 1.2); son(E('corrigé', 2) + .15, 'pop', .8, .7);
    vu(doc('Mon erreur', ['J’ai oublié la racine&nbsp;!', '<span style="font-size:76px;font-weight:800">BC = √25 = 5</span>']), 'cd0 note', 80, 820, E('notes') - .1, fin, 'width:850px'); son(E('notes') - .1, 'ding', .7, 1);
    const g = E('et', 4) - .1; caps([[t[4], 'Et si tu n’as pas de fiche&nbsp;?', 74], [E('relis', 2) - .05, 'Relis les encadrés'], [E('refais', 2) - .05, 'Refais les exemples']], g); son(t[4], 'whoosh', .7, 1.1);
    const page = (a, b) => `<h3>Mon cours</h3><div class="enc${a ? ' on' : ''}"><b>À retenir</b><br>BC² = AB² + AC²</div><div class="tr"></div><div class="tr" style="width:70%"></div><div class="enc${b ? ' on' : ''}"><b>Exemple</b><br>AB = 6, AC = 8, BC = ?</div>`;
    etats('cd0', 80, 770, [[t[4] + .3, page(0, 0)], [E('encadrés') - .1, page(1, 0)], [E('exemples') - .15, page(0, 1)]], g - .05, 'width:850px'); son(E('encadrés')); son(E('exemples'), 'pop', .8, 1.2);
    const q = E('et', 5) - .1; gros('Tu sais quoi faire <em>ce&nbsp;soir&nbsp;!</em>', g, q - .1, 160); son(g, 'whoosh', .7, 1.2); gros('Ton prochain contrôle&nbsp;? <em>Dis-le en commentaire</em>', q, 0, 118); son(q, 'whoosh', .7, 1.2); son(E('réponds'), 'pop', .6, 1);
  }, { css: '.enc{border:5px solid var(--ink);border-radius:20px;padding:16px 28px 22px;font-size:50px;margin-bottom:26px}.enc.on{background:var(--yellow)}.tr{height:16px;border-radius:8px;background:#DDDEE6;margin-bottom:22px}' }),

  // Bloqué : le même énoncé reste en haut, on voit où on en est à chaque étape
  '70-bloque': libre('70', 'Tu bloques <em>en&nbsp;plein contrôle&nbsp;?</em>', (E) => E('un'), ({ E, vu, etats, caps, gros, son }) => {
    const en = (a, b, mq = 0, res = 0) => `<h3>Contrôle</h3><div>ABC est rectangle en A.</div><div>AB = 6 et AC = 8.</div><div class="${a === 2 ? 'pale' : ''}" style="margin-top:14px">${a === 1 ? '<span class="hl">1.</span>' : '1.'} ${mq ? '<span class="hl">Montrer que</span>' : 'Montrer que'} ${res ? '<span class="hl">BC = 10</span>' : 'BC = 10'}.</div><div class="${b === 2 ? 'pale' : ''}">${b === 1 ? '<span class="hl">2.</span>' : '2.'} Calculer le périmètre.</div>`;
    const t = [E('un'), E('deux'), E('trois'), E('quatre'), E('et', 1)].map((x) => x - .08), g = E('et', 2) - .1, q = E('et', 3) - .1;
    caps([[t[0], '<em>1.</em> Écris ce que tu sais', 78], [t[1], '<em>2.</em> Fais un schéma', 82], [t[2], '<em>3.</em> Passe à la suivante', 80], [t[3], '<em>4.</em> Reviens-y à la fin', 80], [t[4], 'Il te faut le résultat&nbsp;?', 78], [E('regarde') - .05, 'Regarde l’énoncé', 82], [E('tu', 3) - .05, 'Tu peux <em>l’utiliser&nbsp;!</em>', 86]], g);
    etats('cd0 ctl', 80, 730, [[t[0] + .15, en(1, 0)], [E('passe') - .05, en(2, 1)], [t[3], en(1, 2)], [t[4], en(0, 1)], [E('montrer') - .05, en(0, 1, 1)], [E('résultat', 2) - .05, en(0, 1, 1, 1)]], g - .05, 'width:850px'); son(t[0] + .15);
    [['AB = 6', 80, E('écris')], ['AC = 8', 400, E('que')], ['angle droit en A', 80, E('déjà')]].forEach(([x, X, s], i) => { vu(x, 'nb p jn', X, i < 2 ? 1235 : 1400, s, t[1] - .15, 'font-size:70px;height:125px;padding:0 34px 12px'); son(s, 'pop', .8, 1 + i * .12); });
    vu(triangle('6', '8', '?', 800), '', 80, 1205, E('fais') - .05, t[2] - .15); son(E('fais') - .05);
    vu('Question 1&nbsp;: <b class="rouge">plus tard</b>', 'lg m', 80, 1250, E('si', 1) + .2, t[3] - .15); vu('Question 2&nbsp;: <b class="vert">maintenant</b>', 'lg m', 80, 1360, E('question') - .1, t[3] - .15); son(E('si', 1) + .2, 'pop', .8, .8); son(E('question') - .1, 'pop', .8, 1.2);
    vu('BC² = 6² + 8² = 100', 'lg m', 80, 1235, E('reviens-y') - .05, t[4] - .15); vu('BC = 10', 'lg', 80, 1345, E('fin') - .1, t[4] - .15); vu('✓', 'rond ok', 450, 1345, E('fin') + .2, t[4] - .15); son(E('reviens-y')); son(E('fin') + .2, 'ding', .8, 1);
    vu('périmètre = 6 + 8 + BC', 'lg m', 80, 1250, E('question', 2) - .1, E('tu', 3) - .2); vu('BC&nbsp;? Pas trouvé…', 'lg n', 80, 1360, E('besoin') - .1, E('regarde') - .2); son(E('question', 2)); son(E('besoin'), 'pop', .8, .8); son(E('montrer'), 'pop', .8, 1.1); son(E('résultat', 2), 'pop', .8, 1.25);
    vu('périmètre = 6 + 8 + <span class="hl">10</span>', 'lg m fx', 80, 1250, E('tu', 3) - .2, g - .05); vu('= 24', 'lg', 408, 1345, E("l'utiliser") - .05, g - .05); vu('✓', 'rond ok', 640, 1345, E("l'utiliser") + .3, g - .05); son(E("l'utiliser") - .05, 'ding', .8, 1);
    gros('Tu sais quoi faire <em>quand ça bloque&nbsp;!</em>', g, q - .1, 150); son(g, 'whoosh', .7, 1.2); gros('Tu bloques plutôt sur quoi&nbsp;? <em>Dis-le en commentaire</em>', q, 0, 118); son(q, 'whoosh', .7, 1.2); son(E('réponds'), 'pop', .6, 1);
  }),
};

// Film pour les parents : le constat, le point, une vraie séance, le suivi, le prix, puis le message ou le site
exports.PARENTS_FILM = libre('parents', '', null, ({ E, el, vu, etats, cap, caps, gros, son, D }) => {
  const T = { fort: E('ou', 2) - .1, voila: E('voilà') - .1, point: E('à', 1) - .1, seance: E('ensuite') - .1, corr: E('on', 4) - .1, repr: E('on', 5) - .1, seul: E('et', 2) - .1, suivi: E('et', 3) - .1, prix: E("c'est", 2) - .1, parler: E('vous', 5) - .1 };
  const copie = (n, l, c) => `<h3>Contrôle de maths</h3><b class="nt ${c}">${n}</b>${l.map(([w, m]) => `<div class="tr" style="width:${w}%">${m ? `<u class="${m === '✗' ? 'rouge' : 'vert'}">${m}</u>` : ''}</div>`).join('')}`;
  H1: {
    cap('Votre enfant a des <em>difficultés&nbsp;?</em>', .01, T.fort - .15, 69); el(copie('6/20', [[88, '✗'], [70, '✓'], [80, '✗'], [62, '✗'], [84, ''], [74, '✗']], 'rouge'), 'cd0 cop', [[.02, .02, { x: 80, y: 770 }], [T.fort - .15, .15, { o: 0 }]]);
    cap('Ou il peut <em>viser plus haut&nbsp;?</em>', T.fort, T.voila - .15, 74); vu(copie('13/20', [[88, '✓'], [70, '✓'], [80, '✓'], [62, '✗'], [84, '✓'], [74, '✗']], 'vert'), 'cd0 cop', 80, 770, T.fort, T.voila - .15); son(T.fort, 'whoosh', .7, 1.1);
    vu('<svg width="150" height="190" viewBox="0 0 150 190"><path d="M75 180V40M22 88 75 26l53 62" fill="none" stroke="#0A0D1C" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"/><path d="M75 180V40M22 88 75 26l53 62" fill="none" stroke="#FFC12E" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/></svg>', '', 730, 1010, E('plus', 1) - .1, T.voila - .15); son(E('plus', 1) - .1, 'ding', .7, 1);
  }
  gros('Voilà comment <em>on travaille.</em>', T.voila, T.point - .15, 175); son(T.voila, 'whoosh', .7, 1.2);
  // 1re séance : le point, puis l'objectif
  caps([[T.point, '1<sup>re</sup> séance&nbsp;: <em>on fait le point</em>', 70], [E('et', 1) - .1, 'On fixe <em>les objectifs</em>', 84]], T.seance); son(T.point, 'whoosh', .7, 1.1);
  const ch = ['Fractions', 'Calcul littéral', 'Géométrie', 'Équations'], z = T.seance - .15, o = E('et', 1) - .15;
  ch.forEach((c, i) => { const y = 770 + i * 165, ok = i < 3, s = ok ? E('compris') - .1 + i * .22 : E('bloque', 1) - .1; vu(c, 'cd0 ch', 80, y, T.point + .4 + i * .14, o, 'width:850px'); if (!ok) vu(c, 'cd0 ch note fx', 80, y, s, o, 'width:850px'); vu(ok ? 'compris' : 'ça bloque', `lg n ${ok ? 'vert' : ''}`, 560, y + 34, s, o); vu(ok ? '✓' : '!', `rond ${ok ? 'ok' : ''}`, 810, y + 16, s, o); son(s, 'pop', .7, ok ? 1.1 + i * .08 : .75); });
  vu(doc('Objectif du trimestre', ['Résoudre une équation,', '<b class="hl">sans aide</b>']), 'cd0', 80, 800, E('et', 1) + .2, z, 'width:850px;font-size:68px'); vu('exemple', 'lg n', 90, 1190, E('et', 1) + .3, z, 'font-size:40px;color:#6B6F82'); son(E('et', 1) + .2);
  // La séance
  cap('Une séance&nbsp;: <em>2&nbsp;h, chez vous</em>', T.seance, T.corr - .15, 80); son(T.seance, 'whoosh', .7, 1.1);
  vu('<svg width="620" height="560" viewBox="0 0 620 560" fill="none" stroke="#0A0D1C" stroke-width="14" stroke-linejoin="round"><path d="M102 262h440v286H102z" fill="#0A0D1C" transform="translate(14 14)"/><path d="M90 250h440v286H90z" fill="#fff"/><path d="M30 270 310 40l280 230Z" fill="#FFC12E"/><path d="M262 536V378h96v158" fill="#FFC12E"/><path d="M140 322h76v76h-76zM404 322h76v76h-76z" fill="#fff"/></svg>', '', 110, 790, E('chaque', 1) - .1, T.corr - .15); vu('2 h', 'nb', 600, 1130, E('deux') - .1, T.corr - .15); son(E('chaque', 1) - .1); son(E('deux') - .1, 'pop', .8, 1.2);
  // 1. les devoirs
  caps([[T.corr, '<em>1.</em> On corrige les devoirs', 76], [T.repr, '<em>2.</em> On reprend ce qui bloque', 70], [E('exemple') - .15, 'D’abord <em>un exemple concret</em>', 70], [E('formule') - .35, 'Ensuite, <em>la formule</em>', 80], [T.seul, '<em>3.</em> Il s’entraîne seul', 82], [E('sache') - .1, 'Il sait refaire <em>sans aide&nbsp;!</em>', 76]], T.suivi);
  const b1 = T.repr - .15; vu(doc('Ses devoirs', ['3x + 5 = 20', '<span class="lx">3x = 25</span>']), 'cd0 dv', 80, 780, T.corr + .1, b1, 'width:850px'); son(T.corr + .1); vu('✗', 'rond ko', 480, 995, E('les', 1), b1); son(E('les', 1), 'pop', .8, .7);
  vu('On enlève 5&nbsp;: <b class="vert">3x = 15</b>', 'lg m', 80, 1225, E('devoirs', 1) + .3, b1); vu('✓', 'rond ok', 820, 1219, E('devoirs', 1) + .6, b1); son(E('devoirs', 1) + .3, 'pop', .8, 1.2);
  // 2. l'exemple concret, puis la formule posée juste dessous
  const b2 = T.seul - .15, place = '<svg width="215" height="130" viewBox="0 0 215 130"><path d="M8 8h199v36a21 21 0 0 0 0 42v36H8V86a21 21 0 0 0 0-42Z" fill="#FFC12E" stroke="#0A0D1C" stroke-width="7" stroke-linejoin="round"/><text x="107" y="82" text-anchor="middle" font-family="Bricolage Grotesque" font-weight="800" font-size="48" fill="#0A0D1C">place</text></svg>', pop = '<svg width="150" height="180" viewBox="0 0 150 180" stroke="#0A0D1C" stroke-width="7" stroke-linejoin="round"><g fill="#fff"><circle cx="42" cy="48" r="24"/><circle cx="108" cy="48" r="24"/><circle cx="75" cy="34" r="27"/></g><path d="M18 62h114l-14 108H32Z" fill="#fff"/><path d="M55 62l7 108h26l7-108Z" fill="#FF6B57"/></svg>';
  const c0 = T.repr + .5; [0, 1, 2].forEach((i) => { vu(place, '', 80 + i * 232, 800, c0 + i * .18, b2); son(c0 + i * .18, 'pop', .7, 1 + i * .1); }); vu('+', 'lg', 80, 1000, E('avec') + .1, b2); vu(pop, '', 160, 960, E('avec') + .1, b2); vu('5 €', 'lg', 340, 1005, E('avec') + .1, b2); vu('= 20 €', 'lg', 520, 1005, E('exemple'), b2); son(E('avec') + .1); son(E('exemple'), 'pop', .8, 1.2);
  vu('3 places + un pop-corn à 5 € = 20 €', 'lg n', 80, 1175, E('exemple') + .3, b2, 'font-size:46px'); vu('3x + 5 = 20', 'nb l nr', 80, 1265, E('formule') - .2, b2, 'white-space:nowrap;font-size:104px'); vu('x = 5 €', 'nb l jn', 80, 1440, E('formule') + .7, b2, 'white-space:nowrap;font-size:96px;height:135px'); vu('la place', 'lg n', 500, 1475, E('formule') + .7, b2); son(E('formule') - .2); son(E('formule') + .7, 'ding', .8, 1);
  // 3. seul
  const b3 = T.suivi - .15; vu(doc('Nouvel exercice', ['<b>4x + 3 = 23</b>']), 'cd0 dv', 80, 780, T.seul + .2, b3, 'width:850px'); son(T.seul + .2);
  [['4x = 20', E('seul') - .1], ['x = 5', E('yeux')]].forEach(([l, s], i) => { vu(l, 'lg', 130, 1105 + i * 125, s, b3, 'font-size:104px'); son(s, 'pop', .8, 1.1 + i * .1); }); vu('Vérification&nbsp;: 4 × 5 + 3 = 23', 'lg n', 130, 1385, E('but') - .05, b3); vu('✓', 'rond ok', 560, 1238, E('aide') - .1, b3); son(E('but')); son(E('aide') - .1, 'ding', .9, 1);
  // Le suivi
  caps([[T.suivi, 'Et vous, <em>vous suivez tout</em>', 78], [E('après', 1) - .1, 'Après chaque cours', 84]], T.prix); son(T.suivi, 'whoosh', .7, 1.1); const b4 = T.prix - .15;
  vu('<div class="bh"><b>Espace élève</b><i>exemple</i></div>', 'cd0 esp', 80, 755, T.suivi + .4, b4, 'width:860px;height:800px'); son(T.suivi + .4);
  ['Compte rendu', 'Devoirs', 'Notes'].forEach((o, i) => { const X = [115, 480, 725][i], s = E('vous', 3) + i * .2; vu(o, 'ong', X, 893, s, b4); if (!i) vu(o, 'ong on fx', X, 893, E('compte') - .05, b4); son(s, 'pop', .6, 1 + i * .1); }); son(E('compte'), 'pop', .8, 1.2);
  [['Vu', 'Équations du type 3x + 5 = 20', '#fff', E('vu') - .15], ['Point fort', 'Il vérifie toujours son résultat', '#D7F7EA', E('forts') - .2], ['À revoir', 'Les équations avec des fractions', '#FFE3DE', E('reste') - .1], ['À faire', 'Exercices 12 et 14, pour mardi', '#FFF1CC', E('devoirs', 2) - .1]].forEach(([a, b, c, s], i) => { vu(`<small>${a}</small>${b}`, 'lin', 115, 988 + i * 139, s, b4, `background:${c}`); son(s, 'pop', .8, 1 + i * .08); });
  // Le prix
  const b5 = T.parler - .15; vu('25&nbsp;€', 'lg', 80, 620, T.prix + .1, b5, 'font-size:330px;letter-spacing:-.055em;line-height:1'); vu('de l’heure', 'lg', 80, 960, E('de', 1) - .05, b5, 'font-size:110px'); vu('après crédit d’impôt immédiat', 'lg n hl', 80, 1105, E('après', 2) - .05, b5, 'font-size:56px;font-weight:800;padding:8px 20px 14px'); son(T.prix + .1, 'whoosh', .7, 1.2); son(E('après', 2));
  [['Sans engagement', E('sans', 2)], ['Facturé en fin de mois', E('facturé')]].forEach(([l, s], i) => { vu('✓', 'rond ok', 80, 1255 + i * 130, s - .05, b5); vu(l, 'lg m', 205, 1262 + i * 130, s - .05, b5); son(s, 'pop', .8, 1.1 + i * .1); });
  // La fin
  gros('On en parle&nbsp;?', T.parler, E('envoyez-nous') - .25, 200); son(T.parler, 'whoosh', .7, 1.1);
  cap('Envoyez-nous <em>un message</em>', E('envoyez-nous') - .1, 0, 80); vu('Bonjour, mon enfant est en 4<sup>e</sup>…', 'bul', 80, 760, E('envoyez-nous') + .1, 0); son(E('envoyez-nous') + .1);
  vu('ou allez sur', 'lg m', 80, 975, E('ou', 3) - .05, 0); vu('studplus.fr', 'nb nr', 80, 1080, E('stud', 2) - .1, 0, 'white-space:nowrap;font-size:138px;height:230px;padding:0 50px 24px;box-shadow:11px 11px 0 var(--yellow)'); son(E('stud', 2) - .1, 'ding', .9, 1);
  vu('Maths et physique-chimie, 6<sup>e</sup> à terminale', 'lg n', 80, 1375, E('on', 6), 0, 'font-size:44px'); vu('À domicile, Paris et Île-de-France', 'lg n', 80, 1440, E('on', 6) + .2, 0, 'font-size:44px'); son(E('on', 6), 'pop', .6, 1);
}, { fin: 2, cover: 1.4, css: `.cop{width:850px;height:640px}.cop h3{margin-bottom:60px}.nt{position:absolute;right:46px;top:26px;font:800 110px/1 var(--font-display);letter-spacing:-.04em}.tr{position:relative;height:18px;border-radius:9px;background:#DDDEE6;margin-bottom:56px;max-width:86%}.tr u{position:absolute;right:-74px;top:-34px;text-decoration:none;font:800 66px/1 var(--font-display)}
.ch{padding:26px 36px 32px!important;font-size:60px!important;line-height:1.1!important;border-radius:28px!important;box-shadow:8px 8px 0 var(--ink)!important}.dv{font-size:84px!important;font-weight:800!important}.lx{text-decoration:line-through;text-decoration-color:#D93A2B;text-decoration-thickness:.09em;color:#6B6F82}
.esp{padding:0!important;overflow:hidden}.bh{background:var(--yellow);border-bottom:6px solid var(--ink);padding:24px 36px 30px;display:flex;justify-content:space-between;align-items:center}.bh b{font:800 60px/1 var(--font-display)}.bh i{font:800 34px/1 var(--font-display);font-style:normal;background:#fff;border:4px solid var(--ink);border-radius:14px;padding:10px 16px 14px}
.ctl{font-size:51px!important;padding:30px 44px 34px!important}.ong{border:5px solid var(--ink);border-radius:20px;padding:12px 24px 18px;font:800 42px/1 var(--font-display);letter-spacing:-.02em;background:#fff}.ong.on{background:var(--ink);color:var(--yellow)}.lin{width:790px;border:5px solid var(--ink);border-radius:22px;padding:9px 26px 15px;font:700 44px/1.12 var(--font-display);letter-spacing:-.02em}.lin small{display:block;font:800 32px/1.2 var(--font-display);letter-spacing:0;color:#4A4E60}
.bul{background:var(--mint);border:6px solid var(--ink);border-radius:40px 40px 40px 6px;padding:38px 44px 46px;font:700 50px/1.15 var(--font-display);letter-spacing:-.02em;box-shadow:9px 9px 0 var(--ink)}` });
