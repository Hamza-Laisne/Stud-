// Les autres astuces, sur le modèle validé « multiplier par 11 » : annonce, exemple animé, cas plus dur, « À toi ! » (5 secondes), réponse, « Tu sais… », dernier calcul en commentaire.
// Les moments viennent du minutage des mots de la voix (voix-mots.json, écrit par decouper-voix.py) : E(morceau, mot, n) = instant où le n-ième « mot » est dit.
const MOTS = require('./voix-mots.json');
const p2 = (x) => +x.toFixed(2);
const DO = 'cubic-bezier(.3,1.2,.5,1)';
const CSS = `.cap{top:600px;font:800 88px/1.05 var(--font-display);letter-spacing:-.035em;white-space:nowrap}
.o{position:absolute;left:0;top:0;white-space:nowrap;transform-origin:center}
.nb{height:250px;min-width:210px;padding:0 44px 22px;background:#fff;border:7px solid var(--ink);border-radius:38px;box-shadow:11px 11px 0 var(--ink);display:grid;place-items:center;font:800 190px/1 var(--font-display);letter-spacing:-.04em;font-variant-numeric:lining-nums}
.nb.m{height:180px;min-width:150px;padding:0 32px 16px;font-size:128px;border-width:6px;border-radius:30px;box-shadow:9px 9px 0 var(--ink)}
.nb.p{height:130px;min-width:112px;padding:0 20px 12px;font-size:84px;border-width:5px;border-radius:24px;box-shadow:7px 7px 0 var(--ink)}
.jn{background:var(--yellow)!important}.gr{background:#EDEDF1!important;color:#8A8D9B}
.tx{font:800 128px/1 var(--font-display);letter-spacing:-.04em}.tx.g{font-size:170px}.tx.p{font-size:84px;letter-spacing:-.03em}.tx.n{font-size:54px;letter-spacing:-.01em;font-weight:700}
.nb.l{height:150px;min-width:170px;padding:0 26px 14px;font-size:116px;border-width:6px;border-radius:28px;box-shadow:9px 9px 0 var(--ink)}.nr{background:var(--ink)!important;color:var(--yellow)}.tx.r{font-size:58px;letter-spacing:-.025em}.tx u{text-decoration:none;background:var(--yellow);border-radius:10px;padding:0 7px 4px;margin:0 1px}
.fn{top:620px;font:800 180px/1.04 var(--font-display);letter-spacing:-.035em;text-wrap:balance}
.barre{display:flex;border:7px solid var(--ink);border-radius:26px;overflow:hidden;background:#fff;box-shadow:11px 11px 0 var(--ink)}.barre i{width:83px;height:170px;border-right:4px solid var(--ink)}.barre i:last-child{border:0}`;

// Chaque scène reçoit une boîte à outils et pose ses éléments.
const video = (num, titre, sait, dernier, scenes, opt = {}) => (fond, niv) => {
  const C = MOTS[num], deb = [.2]; let k = 0, css = CSS + (opt.css || ''), H = '';
  const sfx = [];
  deb[1] = deb[0] + C[0].d + 1; deb[2] = deb[1] + C[1].d + 1.1;
  const Q = deb[2] + C[2].d, R = p2(Q + 5.15); deb[3] = R + .1; deb[4] = deb[3] + C[3].d + (opt.pause || .75); const D = p2(deb[4] + C[4].d + 1.7);
  const E = (m, mot, n = 1) => { let c = 0; for (const [x, t] of C[m].mots) if (x === mot && ++c === n) return p2(deb[m] + t); throw new Error(`${num} : « ${mot} » n° ${n} absent du morceau ${m}`); };
  // Élément qui se déplace. etapes : [instant, durée, { x, y, s, o }], position de départ en premier (invisible jusque-là)
  const el = (html, cls, etapes, style = '') => {
    const nom = `k${++k}`; let e = { x: 0, y: 0, s: 1, o: 1, ...etapes[0][2] };
    const val = (v) => `opacity:${v.o};transform:translate(${v.x}px,${v.y}px) scale(${v.s})`, pc = (t) => (Math.min(t, D) / D * 100).toFixed(3) + '%';
    const [t0, d0] = etapes[0], K = [`0%,${pc(t0)}{opacity:0;transform:translate(${e.x}px,${e.y + (d0 < 0 ? 0 : 0)}px) scale(${(e.s * .5).toFixed(2)});animation-timing-function:${DO}}`, `${pc(t0 + (d0 || .3))}{${val(e)}}`];
    etapes.slice(1).forEach(([t, d, v]) => { K.push(`${pc(t)}{${val(e)};animation-timing-function:cubic-bezier(.4,0,.2,1)}`); e = { ...e, ...v }; K.push(`${pc(t + d)}{${val(e)}}`); });
    K.push(`100%{${val(e)}}`);
    css += `\n@keyframes ${nom}{${K.join('')}}`; H += `<div class="o ${cls}" style="animation:${nom} ${D}s linear both;${style}">${html}</div>\n`;
  };
  const vu = (html, cls, x, y, a, b, s = 1) => el(html, cls, [[a, /\bfx\b/.test(cls) ? .02 : .3, { x, y, s }], ...(b ? [[b, .15, { o: 0 }]] : [])]);
  const cap = (t, a, b, taille) => { H += `<p class="a cap" style="${taille ? `font-size:${taille}px;` : ''}animation:up .3s ${p2(a)}s both${b ? `,out .15s ${p2(b)}s forwards` : ''}">${t}</p>\n`; };
  const son = (t, n = 'pop', vol = .8, h = 1) => sfx.push([p2(t), n, vol, h]);
  // caps : suite de légendes qui se remplacent
  const caps = (l, fin) => l.forEach(([t, txt, taille], i) => cap(txt, t, (l[i + 1] ? l[i + 1][0] : fin) - .15, taille));
  const X = p2(deb[1] - .1), Z = p2(deb[2] - .1), F = p2(deb[4] - .05), L = E(4, 'allez');
  H += `<p class="a ph" style="animation:out .15s ${p2(E(0, ...(opt.ex || ['par'])) - .2)}s forwards">${titre}</p>\n`; son(E(0, ...(opt.ex || ['par'])) - .15, 'whoosh', .6, 1.2);
  scenes({ E, el, vu, cap, caps, son, X, Z, R, F, L, D });
  son(X, 'whoosh', .7, 1.1); son(Z, 'whoosh', .7, 1.1); for (let i = 0; i < 5; i++) son(R - 5 + i, 'tick', i === 4 ? 1.3 : 1, i === 4 ? 1.35 : 1); son(R, 'whoosh', .7, 1.2);
  H += `<div class="t" style="top:${opt.barre || 1330}px;animation:up .3s ${p2(Z + .6)}s both,out .15s ${p2(R - .1)}s forwards"><i style="animation:bar 5s ${p2(R - 5)}s linear forwards"></i></div>\n`;
  son(F, 'whoosh', .7, 1.1); H += `<p class="a fn" style="${opt.fn ? `font-size:${opt.fn}px;` : ''}animation:up .35s ${F}s both,out .15s ${p2(L - .1)}s forwards">${sait}</p>\n`;
  const rep = E(4, 'réponds'); cap('Un dernier pour la route', L, 0, 86); son(L, 'whoosh', .7, 1.2);
  dernier({ E, el, vu, son, L, rep });
  H += `<p class="a cap" style="top:${opt.rep || 1150}px;font-size:76px;animation:up .35s ${rep}s both"><em>Réponds en commentaire</em></p>`; son(rep, 'pop', .6, 1);
  return { D, cover: .5, css, corps: `${fond}${niv}${H}`, voix: C.map((c, i) => [`../audio/${c.f}`, p2(deb[i])]), sfx: sfx.sort((a, b) => a[0] - b[0]) };
};
const grand = (txt, mot, n = 1, taille = 230) => ({ E, vu, son }) => { const t = E(4, mot, n) - .1; vu(txt, 'tx', 80, 800, t); son(t, 'pop', .8, 1.2); };
const nb = (t) => `<span>${t}</span>`;

// Fraction écrite avec une barre, et formules sur une ligne
const fr = (h, b, c = '') => `<span class="fr ${c}"><span>${h}</span><i></i><span>${b}</span></span>`;
const FRCSS = `.eq{display:flex;align-items:center;gap:.24em;font:800 150px/1.08 var(--font-display);letter-spacing:-.035em}.eq.m{font-size:92px;letter-spacing:-.03em}.eq.m.s{font-size:71px}.eq.d{font-size:125px}.fr .jn2{line-height:.92}.rond{width:104px;height:104px;border-radius:50%;border:6px solid var(--ink);display:grid;place-items:center;font:800 64px/1 var(--font-display);background:#FFD9D4}.rond.ok{background:var(--mint)}.eq .jn2{font-weight:800;background:var(--yellow);border-radius:.14em;padding:0 .14em .05em}
.fr{display:inline-flex;flex-direction:column;align-items:center;font-size:.86em}.fr>span{padding:0 .1em}.fr>i{align-self:stretch;height:9px;border-radius:5px;background:var(--ink);margin:10px 0 8px}.fr.sb>i{opacity:0}.eq s{text-decoration:line-through;text-decoration-thickness:.1em;text-decoration-color:#D93A2B;color:#8A8D9B}
.eq.res{background:var(--ink);color:var(--yellow);border-radius:34px;padding:14px 40px 22px;margin-left:-6px;font-size:112px}.eq.m.res{font-size:84px}.eq.res .fr>i{background:var(--yellow)}.tx.r2{font-size:70px;letter-spacing:-.03em}`;

exports.DEMO2 = {
  // 15 % : une barre de 10 cases ; une case, puis une demi-case
  '60-quinze-pour-cent': video('60', 'Astuce pour calculer 15&nbsp;% <em>de&nbsp;tête.</em>', 'Tu sais calculer <em>15&nbsp;%&nbsp;!</em>',
    ({ E, vu, son }) => { const t = E(4, 'quinze', 2) - .1; vu('15&nbsp;% de 120&nbsp;?', 'tx', 80, 850, t); son(t, 'pop', .8, 1.2); },
    ({ E, el, vu, cap, caps, son, X, Z, R, F }) => {
      // La question reste écrite en haut ; une seule chose arrive à la fois, puis l'addition se pose en colonne.
      const calc = (n, dix, cinq, tot, a, b, t) => {
        vu(`<b>${n}</b>`, 'tt', 80, 722, a + .25, b);
        vu('<div class="barre">' + '<i></i>'.repeat(10) + '</div>', '', 80, 800, a, b);
        el('', 'jn', [[t.dix, .3, { x: 87, y: 807 }], [b, .15, { o: 0 }]], 'width:79px;height:140px;border-radius:18px 0 0 18px'); el('', 'jn', [[t.moitie, .3, { x: 170, y: 807 }], [b, .15, { o: 0 }]], 'width:41px;height:140px');
        for (let q = 0; q < 10; q++) vu(dix, 'cs', 87 + q * 83.2, 850, t.divise + q * .06, b);
        const ligne = (y, p, v, note, tp, tn, tv, c = 'jn') => { vu(p, 'tx', 80, y + 14, tp, b); vu('=', 'tx', 400, y + 14, tv - .15, b); vu(v, `nb l ${c}`, 510, y, tv, b); if (note) vu(note, 'tx n', 770, y + 48, tn, b); son(tp, 'pop', .7, 1); son(tv, 'pop', .8, 1.25); };
        ligne(1015, '10&nbsp;%', dix, `${n} ÷ 10`, t.p10, t.divise, t.dix); ligne(1190, '5&nbsp;%', cinq, `${dix} ÷ 2`, t.p5, t.moitie, t.cinq);
        el('', '', [[t.add, .25, { x: 80, y: 1362 }], [b, .15, { o: 0 }]], 'width:640px;height:9px;background:var(--ink);border-radius:5px'); vu('+', 'tx', 740, 1290, t.add, b); son(t.add, 'whoosh', .7, 1.2);
        vu('15&nbsp;%', 'tx', 80, 1404, t.add + .25, b); vu('=', 'tx', 400, 1404, t.tot - .15, b); vu(tot, 'nb l nr', 510, 1390, t.tot, b); son(t.tot, 'ding', .8, 1); };
      const a = E(0, 'par') - .05;
      caps([[a, '15&nbsp;% de 60 = ?'], [E(0, 'neuf') + .1, '15&nbsp;% de 60 = <em>9</em>']], X);
      calc('60', '6', '3', '9', a + .1, X - .15, { p10: E(0, 'dix'), divise: E(0, 'divise'), dix: E(0, 'six'), p5: E(0, 'cinq'), moitie: E(0, 'moitié'), cinq: E(0, 'trois'), add: E(0, 'additionne'), tot: E(0, 'neuf') });
      caps([[X, 'Et si ça tombe moins rond&nbsp;?', 74], [E(1, 'par') - .05, '15&nbsp;% de 42 = ?'], [E(1, 'six') + .1, '15&nbsp;% de 42 = <em>6,3</em>']], Z);
      calc('42', '4,2', '2,1', '6,3', E(1, 'par') + .1, Z - .15, { p10: E(1, 'dix'), divise: E(1, 'dix') + .35, dix: E(1, 'quatre'), p5: E(1, 'la'), moitie: E(1, 'moitié'), cinq: E(1, 'deux', 2), add: E(1, 'additionne'), tot: E(1, 'six') });
      cap('<em>À toi&nbsp;!</em>', Z, R - .1); vu('15&nbsp;% de 80&nbsp;?', 'tx', 80, 850, E(2, 'quinze') - .1, R - .1); son(E(2, 'quinze') - .1);
      cap('15&nbsp;% de 80 = <em>12</em>', E(3, 'douze'), F - .1); const y = (p, v, h, t, c) => { vu(p, 'tx', 80, h + 14, t, F - .1); vu('=', 'tx', 400, h + 14, t, F - .1); vu(v, `nb l ${c}`, 510, h, t + .05, F - .1); };
      y('10&nbsp;%', '8', 790, R + .1, 'jn'); y('5&nbsp;%', '4', 965, R + .45, 'jn'); el('', '', [[E(3, 'douze') - .1, .2, { x: 80, y: 1137 }], [F - .1, .15, { o: 0 }]], 'width:640px;height:9px;background:var(--ink);border-radius:5px'); y('15&nbsp;%', '12', 1165, E(3, 'douze'), 'nr'); son(R + .1); son(R + .45, 'pop', .8, 1.1); son(E(3, 'douze'), 'ding', .9, 1);
    }, { rep: 1090, pause: 1.3, css: '.barre i{height:140px}.nb.l{height:150px;min-width:170px;padding:0 26px 14px;font-size:116px;border-width:6px;border-radius:28px;box-shadow:9px 9px 0 var(--ink)}.nr{background:var(--ink)!important;color:var(--yellow)}.cs{width:83px;text-align:center;font:800 40px/1 var(--font-display);letter-spacing:-.03em}.tt{width:844px;text-align:center;font:800 60px/1 var(--font-display)}.tt::before{content:"";position:absolute;left:0;right:0;top:34px;border-top:6px solid var(--ink)}.tt b{position:relative;background:#fff;padding:0 26px}' }),

  // Divisible par 3 : les chiffres s'additionnent, puis la table de 3 défile
  '61-divisible-trois': video('61', 'Astuce&nbsp;: divisible <em>par&nbsp;3&nbsp;?</em>', 'Divisible par&nbsp;3&nbsp;? <em>Facile&nbsp;!</em>',
    ({ E, vu, son }) => { const t = E(4, 'sept') - .1; vu('736', 'tx g', 80, 760, t); vu('divisible par 3&nbsp;?', 'tx p', 80, 965, t + .3); son(t, 'pop', .8, 1.2); },
    ({ E, el, vu, cap, caps, son, X, Z, R, F }) => {
      const table = [3, 6, 9, 12, 15], XS = [80, 350, 620];
      const calc = (ch, tot, a, tc, ts, tt, b) => { ch.forEach((c, i) => { el(c, 'nb', [[a, .3, { x: 160 + i * 215, y: 780, s: .98 }], [tc[0] - .7, .5, { x: XS[i], s: .95 }], [b, .15, { o: 0 }]]); son(tc[i], 'pop', .6, 1 + i * .1);
          el(c, 'nb jn', [[tc[i], .25, { x: XS[i], y: 780, s: .95 }], [b, .15, { o: 0 }]]); if (i) vu('+', 'tx p', XS[i] - 46, 860, tc[i] - .25, b); });
        vu('=', 'tx', 80, 1105, ts - .15, b); vu(tot, 'nb m', 210, 1075, ts, b); son(ts, 'pop', .8, 1.3);
        if (tt) { const ok = table.includes(+tot); vu(`Table de 3&nbsp;: <b>${tot} ${ok ? 'y est' : 'n’y est pas'}</b>`, 'tx n', 80, 1310, tt, b);
          table.forEach((n, i) => { vu(n, 'nb p' + (ok && n === +tot ? ' jn' : ''), 80 + i * 172, 1385, tt + .1 + i * .1, b); }); son(tt, 'whoosh', .6, 1.2); } };
      const a = E(0, 'par', 2) - .05, d = E(0, 'donc');
      caps([[a, '471 divisible par 3&nbsp;?'], [d, '471 divisible par 3&nbsp;: <em>oui</em>', 78]], X);
      calc(['4', '7', '1'], '12', a, [E(0, 'quatre', 2), E(0, 'sept'), E(0, 'un', 2)], E(0, 'douze'), E(0, 'douze', 2) - .1, X - .15); son(d, 'ding', .7, 1);
      const e = E(1, 'donc');
      caps([[X, 'Et si ça ne marche pas&nbsp;?', 80], [E(1, 'par') - .05, '245 divisible par 3&nbsp;?'], [e, '245 divisible par 3&nbsp;: <em>non</em>', 76]], Z);
      calc(['2', '4', '5'], '11', E(1, 'par'), [E(1, 'deux', 2), E(1, 'quatre'), E(1, 'cinq')], E(1, 'onze'), E(1, 'onze', 2) - .1, Z - .15); son(e, 'pop', .8, .7);
      cap('<em>À toi&nbsp;!</em>', Z, R - .1); vu('582', 'tx g', 80, 800, E(2, 'cinq') - .1, R - .1, 1); vu('divisible par 3&nbsp;?', 'tx p', 80, 1010, E(2, 'est-il'), R - .1); son(E(2, 'cinq') - .1);
      cap('582 divisible par 3&nbsp;: <em>oui</em>', E(3, 'oui') - .05, F - .1, 76); son(E(3, 'oui'), 'ding', .9, 1);
      calc(['5', '8', '2'], '15', R + .1, [E(3, 'cinq'), E(3, 'huit'), E(3, 'deux')], E(3, 'quinze'), E(3, 'quinze') + .3, F - .1);
    }, { pause: 1.4, rep: 1110, ex: ['par', 2] }),

  // × 25 : 100 partagé en 4 morceaux de 25, puis ÷ 4 et × 100
  '62-fois-vingt-cinq': video('62', 'Astuce pour multiplier par 25 <em>de&nbsp;tête.</em>', 'Tu sais multiplier <em>par&nbsp;25&nbsp;!</em>', ({ E, vu, son }) => { const t = E(4, 'quarante-quatre') - .1; vu('44 × 25&nbsp;?', 'tx g', 80, 840, t); son(t, 'pop', .8, 1.2); },
    ({ E, el, vu, cap, caps, son, X, Z, R, F }) => {
      const ligne = (y, t, v, tt, tv, b, c) => { vu(t, 'tx', 80, y + 14, tt, b); vu('=', 'tx', 545, y + 14, tv - .12, b); vu(v, `nb l ${c}`, 640, y, tv, b); son(tt, 'pop', .7, 1); son(tv, c === 'nr' ? 'ding' : 'pop', .8, c === 'nr' ? 1 : 1.25); };
      const calc = (n, q, res, t1, v1, t2, v2, b) => { ligne(810, `${n} ÷ 4`, q, t1, v1, b, 'jn'); ligne(1020, `${q} × 100`, res, t2, v2, b, 'nr'); };
      const idee = (a, b) => vu('25 = 100 ÷ 4', 'tx', 80, 790, a, b);
      const a = E(0, 'par', 2) - .05, v = E(0, 'vingt-cinq', 3), d = E(0, 'donc');
      caps([[a, '36 × 25 = ?'], [E(0, 'neuf', 2) + .1, '36 × 25 = <em>900</em>']], X);
      vu('36 × 25', 'tx g', 80, 850, a + .1, v - .15); idee(v, E(0, 'divise') - .2); son(v);
      vu('100', 'nb', 80, 1040, E(0, 'cent') - .1, E(0, 'divise') - .2); son(E(0, 'cent') - .1); [0, 1, 2, 3].forEach((i) => { const t = E(0, 'divisé') + i * .1; el('25', 'nb p jn', [[t, .2, { x: 210, y: 1100, s: .8 }], [t + .2, .4, { x: 520 + (i % 2) * 190, y: 1015 + (i >> 1) * 165, s: 1 }], [E(0, 'divise') - .2, .15, { o: 0 }]]); }); son(E(0, 'divisé'), 'whoosh', .7, 1.2);
      calc('36', '9', '900', E(0, 'divise'), E(0, 'neuf'), E(0, 'multiplie'), E(0, 'neuf', 2), X - .15);
      caps([[X, 'Et si ça ne tombe pas juste&nbsp;?', 72], [E(1, 'par') - .05, '18 × 25 = ?'], [E(1, 'quatre', 3) + .1, '18 × 25 = <em>450</em>']], Z);
      vu('18 × 25', 'tx g', 80, 850, E(1, 'par') + .1, E(1, 'dix-huit', 2) - .2); calc('18', '4,5', '450', E(1, 'dix-huit', 2), E(1, 'quatre', 2), E(1, 'multiplie'), E(1, 'quatre', 3), Z - .15);
      cap('<em>À toi&nbsp;!</em>', Z, R - .1); vu('24 × 25&nbsp;?', 'tx g', 80, 850, E(2, 'vingt-quatre') - .1, R - .1); son(E(2, 'vingt-quatre') - .1);
      const s = E(3, 'six'); caps([[R, '24 × 25 = ?'], [s, '24 × 25 = <em>600</em>']], F); calc('24', '6', '600', R + .2, R + .5, R + .8, s, F - .1);
    }, { css: '.nb .v{letter-spacing:-.08em}', pause: 1.25, ex: ['par', 2] }),

  // Carré d'un nombre qui finit par 5 : le début × le suivant, puis 25 vient se coller derrière
  '63-carre-cinq': video('63', 'Le carré d’un nombre qui <em>finit par&nbsp;5.</em>', 'Tu connais l’astuce <em>des&nbsp;carrés&nbsp;!</em>', ({ E, vu, son }) => { const t = E(4, 'soixante-quinze') - .1; vu('75² = ?', 'tx g', 80, 840, t); son(t, 'pop', .8, 1.2); },
    ({ E, el, vu, cap, caps, son, X, Z, R, F }) => {
      const x5 = { 1: 318, 2: 372 };
      const calc = (d, s, p, res, a, tp, ts, tv, t25, tr, b) => { t25 = Math.max(t25, tv + .75); const w = x5[d.length]; vu(d, 'nb', 80, 760, a, b); el('5', 'nb', [[a, .3, { x: w, y: 760 }], [b, .15, { o: 0 }]]); vu('²', 'tx g', w + 230, 740, a, b); vu(d, 'nb jn', 80, 760, tp, b); son(tp, 'pop', .8, 1.1);
        vu(`${d} × ${s}`, 'tx', 80, 1080, ts, b); vu(`${s}, c’est le nombre après ${d}`, 'tx n', 80, 1238, ts + .15, b); vu('=', 'tx', d.length > 1 ? 490 : 350, 1080, tv - .15, b); vu(p, 'nb m jn', d.length > 1 ? 590 : 450, 1050, tv, b); el(p, 'nb m jn', [[tv + .3, .02, { x: d.length > 1 ? 590 : 450, y: 1050 }], [t25 - .35, .55, { x: 80, y: 1325 }], [b, .15, { o: 0 }]]); son(ts, 'pop', .7, 1); son(tv, 'pop', .8, 1.3);
        el('25', 'nb m', [[t25, .3, { x: 620, y: 1325 }], [t25 + .35, .4, { x: p.length > 2 ? 315 : p === '20' ? 296 : 272 }], [b, .15, { o: 0 }]]); son(t25, 'whoosh', .7, 1.2); son(tr, 'ding', .8, 1); };
      const a = E(0, 'par', 2) - .05;
      caps([[a, '35² = ?'], [E(0, 'mille') + .1, '35² = <em>1&nbsp;225</em>']], X);
      calc('3', '4', '12', '', a, E(0, 'trois'), E(0, 'suivant'), E(0, 'douze'), E(0, 'vingt-cinq'), E(0, 'mille'), X - .15);
      caps([[X, 'Et avec 3 chiffres&nbsp;?'], [E(1, 'par') - .05, '105² = ?'], [E(1, 'onze', 2) + .1, '105² = <em>11&nbsp;025</em>']], Z);
      calc('10', '11', '110', '', E(1, 'par'), E(1, 'dix'), E(1, 'dix', 2), E(1, 'cent', 2), E(1, 'vingt-cinq'), E(1, 'onze', 2), Z - .15);
      cap('<em>À toi&nbsp;!</em>', Z, R - .1); vu('45² = ?', 'tx g', 80, 850, E(2, 'quarante-cinq') - .1, R - .1); son(E(2, 'quarante-cinq') - .1);
      const q = E(3, 'deux'); caps([[R, '45² = ?'], [q, '45² = <em>2&nbsp;025</em>']], F); calc('4', '5', '20', '', R + .05, R + .15, R + .3, R + .5, q + .1, q, F - .1);
    }, { pause: 1.15, ex: ['par', 2] }),

  // SOH CAH TOA : un triangle dont les côtés s'allument
  '65-soh-cah-toa': (() => {
    // Formule en vraie fraction, posée morceau par morceau : [nom, haut, bas], instants [nom, haut, barre, bas]
    const u = (m) => `<u>${m[0]}</u>${m.slice(1)}`, FO = [['Cosinus', 'Adjacent', 'Hypoténuse'], ['Sinus', 'Opposé', 'Hypoténuse'], ['Tangente', 'Opposé', 'Adjacent']];
    const frac = (vu, [n, h, b], y, [tn, th, tb, tbas], fin) => { const x = { Cosinus: 440, Sinus: 360, Tangente: 485 }[n]; vu(`${u(n)} =`, 'tx f', 80, y + 57, tn, fin); vu(u(h), 'tx f c', x, y - 4, th, fin); vu('', 'bf', x, y + 86, tb, fin); vu(u(b), 'tx f c', x, y + 113, tbas, fin); };
    const tri = (o, a, h, lab = {}) => { const c = (on) => (on ? '#FFC12E' : '#fff'), t = (x, y, txt, on) => `<g><rect x="${x - 6}" y="${y - 62}" width="${txt.length * 31 + 34}" height="84" rx="20" fill="${on ? '#FFC12E' : '#fff'}" stroke="#0A0D1C" stroke-width="5"/><text x="${x + 11}" y="${y}" font-size="54" font-weight="800" font-family="Bricolage Grotesque" fill="#0A0D1C">${txt}</text></g>`;
      const seg = (d, on) => `<path d="${d}" stroke="#0A0D1C" stroke-width="${on ? 30 : 10}" stroke-linecap="round"/>${on ? `<path d="${d}" stroke="${c(1)}" stroke-width="17" stroke-linecap="round"/>` : ''}`;
      return `<svg width="900" height="545" viewBox="0 0 900 545" fill="none"><path d="M60 420H640V60Z" fill="#fff"/><path d="M588 420v-52h52" stroke="#0A0D1C" stroke-width="8"/><path d="M170 420a110 110 0 0 0-16.500-58" stroke="#0A0D1C" stroke-width="8"/>${seg('M60 420H640', a)}${seg('M640 420V60', o)}${seg('M60 420L640 60', h)}${t(lab.o ? 680 : 672, 262, lab.o || 'opposé', o)}${t(270, 506, lab.a || 'adjacent', a)}${t(lab.h ? 235 : 20, 195, lab.h || 'hypoténuse', h)}</svg>`; };
    const trio = (n) => ['CAH', 'SOH', 'TOA'].map((m, i) => (i === n ? `<em>${m}</em>` : m)).join('&ensp;');
    return video('65', 'Cosinus, sinus, tangente&nbsp;: <em>trois&nbsp;mots.</em>', 'Tu sais choisir <em>la&nbsp;formule&nbsp;!</em>',
      ({ E, vu, son }) => { const t = E(4, "l'opposé") - .1; vu(tri(0, 0, 0, { o: '3', h: '5' }), '', 80, 720, t, E(4, 'trois') - .05); vu(tri(1, 0, 0, { o: '3', h: '5' }), '', 80, 720, E(4, 'trois'), E(4, 'cinq') - .05); vu(tri(1, 0, 1, { o: '3', h: '5' }), '', 80, 720, E(4, 'cinq')); vu('sinus = ?', 'tx', 80, 1280, E(4, 'combien')); son(t); son(E(4, 'trois'), 'pop', .8, 1.1); son(E(4, 'cinq'), 'pop', .8, 1.2); son(E(4, 'combien'), 'pop', .8, 1.3); },
      ({ E, el, vu, cap, caps, son, X, Z, R, F }) => {
        const mots = [['CAH', E(0, 'ka', 2), ['cosinus', 'adjacent', 'hypoténuse'], E(0, 'cosinus', 3), [E(0, 'adjacent', 2), E(0, 'sur'), E(0, 'hypoténuse', 2)]], ['SOH', E(0, 'so', 2), ['sinus', 'opposé', 'hypoténuse'], E(0, 'sinus', 3), [E(0, 'opposé', 2), E(0, 'sur', 2), E(0, 'hypoténuse', 4)]], ['TOA', E(0, 'toa', 2), ['tangente', 'opposé', 'adjacent'], E(0, 'tangente', 3), [E(0, 'opposé', 4), E(0, 'sur', 3), E(0, 'adjacent', 4)]]];
        cap('Trois mots&nbsp;:', E(0, 'trois'), mots[0][1] - .15); ['ka', 'so', 'toa'].forEach((m, i) => { vu(mots[i][0], 'nb', 80, 760 + i * 290, E(0, m) - .05, mots[0][1] - .15); son(E(0, m) - .05, 'pop', .8, 1 + i * .12); });
        // Une lettre à la fois : la carte s'allume, le mot s'écrit dessous, le côté s'allume. Tout s'efface avant le mot suivant.
        mots.forEach(([m, t0, noms, tf, tx], i) => {
          const fin = (mots[i + 1] ? mots[i + 1][1] : X) - .15, tl = [1, 2, 3].map((n) => E(0, 'comme', i * 3 + n) - .28), cote = (n) => tri(...['opposé', 'adjacent', 'hypoténuse'].map((c) => +noms.slice(0, n + 1).includes(c)));
          [...m].forEach((c, n) => { const x = 80 + n * 300; vu(c, 'nb m', x, 605, t0 + n * .08, fin); vu(c, 'nb m jn', x, 605, tl[n], fin); vu(noms[n], 'tx n', x, 812, tl[n] + .3, fin); son(tl[n], 'pop', .7, 1 + n * .12); });
          [t0 + .2, tl[1], tl[2], fin].forEach((t, n, T) => { if (T[n + 1]) el(n ? cote(n) : tri(0, 0, 0), '', [[t, .02, { x: 13, y: 815, s: .85 }], [T[n + 1], .02, { o: 0 }]]); });
          frac(vu, FO[i], 1340, [tf, ...tx], fin); son(t0); son(tf); son(tx[0], 'pop', .7, 1.1); son(tx[2], 'ding', .7, 1);
        });
        caps([[X, 'Comment choisir&nbsp;?'], [E(1, 'regarde'), 'Regarde ce que tu connais', 76], [E(1, 'a') - .1, 'A et H'], [E(1, "c'est") - .05, trio(0)]], Z);
        const c1 = E(1, "l'adjacent"), c2 = E(1, "l'hypoténuse"); [[X, 0, 0, 0], [c1, 0, 1, 0], [c2, 0, 1, 1], [Z - .15]].forEach(([t, o, a, h], i, T) => { if (T[i + 1]) el(tri(o, a, h), '', [[t, .02, { x: 80, y: 710 }], [T[i + 1][0], .02, { o: 0 }]]); });
        son(c1, 'pop', .7, 1.1); son(c2, 'pop', .7, 1.2); frac(vu, FO[0], 1290, Array(4).fill(E(1, "c'est")), Z - .15); son(E(1, 'cosinus'), 'ding', .7, 1);
        cap('<em>À toi&nbsp;!</em> Tu prends quoi&nbsp;?', Z, R - .1, 78); const d1 = E(2, "l'opposé"), d2 = E(2, "l'adjacent"); [[Z, 0, 0, 0], [d1, 1, 0, 0], [d2, 1, 1, 0], [F - .1]].forEach(([t, o, a, h], i, T) => { if (T[i + 1]) el(tri(o, a, h), '', [[t, .02, { x: 80, y: 710 }], [T[i + 1][0], .02, { o: 0 }]]); });
        son(d1, 'pop', .7, 1.1); son(d2, 'pop', .7, 1.2); cap(trio(2), E(3, 'toa'), F - .1); frac(vu, FO[2], 1290, Array(4).fill(E(3, 'toa') + .1), F - .1); son(E(3, 'toa'), 'ding', .9, 1);
      }, { rep: 1450, barre: 1330, pause: 1.25, ex: ['trois'], css: '.tx.f{font-size:72px;letter-spacing:-.03em}.tx.c{width:470px;text-align:center}.bf{width:470px;height:9px;border-radius:5px;background:var(--ink)}' });
  })(),

  // Vérifier une équation : la valeur trouvée prend la place de x
  '66-verifier-equation': video('66', 'Vérifie ton équation <em>en&nbsp;10&nbsp;secondes.</em>', 'Tu sais vérifier <em>une&nbsp;équation&nbsp;!</em>',
    ({ E, vu, son }) => { const t = E(4, 'quatre') - .1; vu('4x + 1 = 19', 'tx', 80, 780, t); vu('x = 5&nbsp;?', 'tx', 80, 960, E(4, 'x', 2) - .05); son(t, 'pop', .8, 1.2); son(E(4, 'x', 2), 'pop', .8, 1.3); },
    ({ E, el, vu, cap, caps, son, X, Z, R, F }) => {
      // Même déroulé pour le bon et le mauvais exemple : on remplace, on calcule, puis on compare « on voulait » et « on trouve ».
      const cas = (v, prod, tot, ok, t, b) => {
        vu('2', 'tx g', 80, 780, t.eq, b); vu('x', 'nb m', 200, 770, t.eq + .1, b); vu('+ 3 = 11', 'tx g', 400, 780, t.eq + .3, b); son(t.eq);
        const c = t.voulait - .2; el(v, 'nb m jn', [[t.v, .3, { x: 700, y: 1010 }], [t.par, .6, { x: 240, y: 1010 }], [c, .15, { o: 0 }]]); vu('x =', 'tx', 480, 1035, t.x, t.rempl - .1); son(t.v, 'pop', .8, 1.2); son(t.par, 'whoosh', .7, 1.2);
        vu('2 ×', 'tx', 80, 1035, t.par + .5, c); vu('+ 3', 'tx', 440, 1035, t.par + .6, c); vu(`x devient ${v}`, 'tx n', 660, 1070, t.par + .6, c);
        vu(prod, 'tx', 80, 1270, t.prod, c); vu(`2 × ${v} = ${prod}`, 'tx n', 80, 1410, t.prod, c); vu('+ 3', 'tx', prod.length > 1 ? 260 : 190, 1270, t.plus, c); vu(`= <em>${tot}</em>`, 'tx', prod.length > 1 ? 500 : 440, 1270, t.tot, c); son(t.prod, 'pop', .7, 1); son(t.tot, 'pop', .8, 1.3);
        vu('on voulait', 'tx n', 80, 1040, t.voulait, b); vu('11', 'nb', 80, 1120, t.v11, b); vu('on trouve', 'tx n', 600, 1040, t.trouve, b); vu(tot, `nb ${ok ? 'jn' : 'nr'}`, 600, 1120, t.t11, b); vu(ok ? '=' : '≠', 'tx g', 420, 1160, t.fin, b); son(t.v11); son(t.t11, 'pop', .8, 1.2); son(t.fin, ok ? 'ding' : 'whoosh', .8, 1); };
      const a = E(0, 'par') - .05;
      caps([[a, 'Exemple'], [E(0, 'tu') - .05, 'x = 4, c’est juste&nbsp;?'], [E(0, "c'est"), 'x = 4, <em>c’est juste&nbsp;!</em>']], X);
      cas('4', '8', '11', 1, { eq: E(0, 'deux') - .1, x: E(0, 'x', 2), v: E(0, 'quatre'), rempl: E(0, 'remplace'), par: E(0, 'par', 2), prod: E(0, 'huit'), plus: E(0, 'plus', 2), tot: E(0, 'onze', 2), voulait: E(0, 'voulait') - .1, v11: E(0, 'onze', 3), trouve: E(0, 'trouve') - .1, t11: E(0, 'onze', 4), fin: E(0, "c'est") }, X - .15);
      caps([[X, 'Et si on s’est trompé&nbsp;?'], [E(1, 'tu') - .05, 'x = 5, c’est juste&nbsp;?'], [E(1, "c'est"), 'x = 5, <em>c’est faux&nbsp;!</em>']], Z);
      cas('5', '10', '13', 0, { eq: E(1, 'même') - .05, x: E(1, 'x'), v: E(1, 'cinq'), rempl: E(1, 'remplace'), par: E(1, 'par'), prod: E(1, 'dix'), plus: E(1, 'plus'), tot: E(1, 'treize'), voulait: E(1, 'voulait') - .1, v11: E(1, 'onze'), trouve: E(1, 'trouve') - .1, t11: E(1, 'treize', 2), fin: E(1, "c'est") }, Z - .15);
      cap('<em>À toi&nbsp;!</em>', Z, R - .1); const q = E(2, 'cinq') - .1; vu('5x − 2 = 13', 'tx', 80, 800, q, F - .1); vu('x = 3, c’est juste&nbsp;?', 'tx p', 80, 1010, E(2, 'x', 2) - .05, R - .1); son(q); son(E(2, 'x', 2), 'pop', .8, 1.2);
      caps([[R, 'x = 3, c’est juste&nbsp;?'], [E(3, 'oui') - .05, 'x = 3, <em>c’est juste&nbsp;!</em>']], F); son(E(3, 'oui'), 'ding', .9, 1); vu('5 ×', 'tx', 80, 1010, R + .2, F - .1); vu('3', 'nb m jn', 240, 985, R + .2, F - .1); vu('− 2', 'tx', 440, 1010, R + .2, F - .1); vu('x devient 3', 'tx n', 660, 1045, R + .35, F - .1); vu('15', 'tx', 80, 1240, E(3, 'quinze'), F - .1); vu('− 2', 'tx', 250, 1240, E(3, 'moins'), F - .1); vu('= <em>13</em>', 'tx', 480, 1240, E(3, 'treize'), F - .1); son(E(3, 'quinze')); son(E(3, 'treize'), 'pop', .8, 1.3);
    }, { rep: 1180, pause: 1.15, fn: 145 }),

  // km/h → m/s : diviser par 3,6, puis d'où vient ce 3,6, puis l'autre sens
  '64-kmh-ms': video('64', 'Des km/h aux m/s, <em>sans se tromper.</em>', 'Tu sais convertir <em>une&nbsp;vitesse&nbsp;!</em>',
    ({ E, vu, son }) => { const t = E(4, 'cent') - .1; vu('108 km/h', 'tx g', 80, 760, t); vu('en m/s&nbsp;?', 'tx', 80, 960, E(4, 'combien') - .1); son(t, 'pop', .8, 1.2); son(E(4, 'combien'), 'pop', .8, 1.3); },
    ({ E, vu, cap, caps, son, X, Z, R, F }) => {
      const ligne = (y, t, v, tt, tv, b, c = 'jn', u = '') => { vu(t, 'tx', 80, y + 14, tt, b); vu('=', 'tx', 500, y + 14, tv - .12, b); vu(v, `nb l ${c}`, 600, y, tv, b); if (u) vu(u, 'tx p', v.length > 2 ? 905 : 825, y + 44, tv + .1, b); son(tt, 'pop', .7, 1); son(tv, c === 'nr' ? 'ding' : 'pop', .8, c === 'nr' ? 1 : 1.25); };
      const a = E(0, 'par', 3) - .05, q = E(0, 'pourquoi') - .05;
      caps([[a, '72 km/h = ? m/s'], [E(0, 'vingt') + .1, '72 km/h = <em>20 m/s</em>'], [q, 'Pourquoi 3,6&nbsp;?']], X);
      vu('72 km/h', 'tx g', 80, 850, a + .1, E(0, 'divise') - .15); son(a + .1); ligne(850, '72 ÷ 3,6', '20', E(0, 'divise'), E(0, 'vingt'), q - .1, 'nr', 'm/s');
      const l2 = (y, t, v, tt, tv, b) => { vu(t, 'tx', 80, y + 14, tt, b); vu('=', 'tx', 330, y + 14, tv - .12, b); vu(v, 'nb l jn', 430, y, tv, b); son(tt, 'pop', .7, 1); son(tv, 'pop', .8, 1.2); };
      l2(800, '1 km', '1&nbsp;000 m', E(0, 'un'), E(0, 'mille'), X - .15); l2(1010, '1 h', '3&nbsp;600 s', E(0, 'une', 2), E(0, 'trois', 3), X - .15);
      vu('3&nbsp;600 ÷ 1&nbsp;000', 'tx p', 80, 1290, E(0, 'trois', 4), X - .15); vu('=', 'tx p', 625, 1290, E(0, 'trois', 5) - .12, X - .15); vu('3,6', 'nb l nr', 700, 1250, E(0, 'trois', 5), X - .15); son(E(0, 'trois', 4)); son(E(0, 'trois', 5), 'ding', .8, 1);
      const p = E(1, 'par', 2) - .05;
      caps([[X, 'Et dans l’autre sens&nbsp;?'], [p, '5 m/s = ? km/h'], [E(1, 'dix-huit') + .1, '5 m/s = <em>18 km/h</em>']], Z);
      vu('× 3,6', 'nb jn', 80, 820, E(1, 'multiplie'), p - .1); son(E(1, 'multiplie')); vu('5 m/s', 'tx g', 80, 850, p + .1, E(1, 'dix-huit') - .75);
      ligne(850, '5 × 3,6', '18', E(1, 'dix-huit') - .6, E(1, 'dix-huit'), Z - .15, 'nr', 'km/h');
      cap('<em>À toi&nbsp;!</em>', Z, R - .1); const t = E(2, 'trente-six') - .1; vu('36 km/h', 'tx g', 80, 820, t, R - .1); vu('en m/s&nbsp;?', 'tx', 80, 1030, E(2, 'en') - .05, R - .1); son(t); son(E(2, 'en'), 'pop', .8, 1.2);
      const d = E(3, 'dix'); caps([[R, '36 km/h = ? m/s'], [d + .05, '36 km/h = <em>10 m/s</em>']], F); ligne(850, '36 ÷ 3,6', '10', R + .2, d, F - .1, 'nr', 'm/s');
    }, { pause: 1.25, rep: 1150, ex: ['par', 3], css: '.nb.l{white-space:nowrap}' }),

  // Isoler : une ligne par étape, comme sur la feuille ; la lettre cherchée reste en jaune, ce qui se simplifie est barré
  '67-isoler': video('67', 'Isoler une lettre <em>dans une formule.</em>', 'Tu sais isoler <em>une&nbsp;lettre&nbsp;!</em>',
    ({ E, vu, son }) => { const t = E(4, 'masse') - .1; vu('masse = masse volumique × <u>volume</u>', 'tx r', 80, 800, t); vu('volume = ?', 'tx', 80, 960, E(4, 'comment') - .05); son(t, 'pop', .8, 1.2); son(E(4, 'comment'), 'pop', .8, 1.3); },
    ({ E, vu, cap, caps, son, X, Z, R, F }) => {
      const I = '<b class="jn2">I</b>', U = '<b class="jn2">U</b>', T = '<b class="jn2">temps</b>', fin = X - .15;
      const note = (t, y, a, b) => vu(t, 'tx n', 80, y, a, b);
      const etape = (av, ap, cls, y, a, c, b) => { vu(av, cls, 80, y, a, c); vu(ap, cls + ' fx', 80, y, c, b); son(a, 'whoosh', .7, 1.2); son(c, 'whoosh', .7, 1.4); };
      caps([[E(0, 'par') - .05, 'Exemple'], [E(0, 'veut') - .05, 'On veut <em>I</em>']], X);
      vu('U = R × I', 'eq', 80, 750, E(0, 'u') - .05, E(0, 'veut') - .02); vu(`U = R × ${I}`, 'eq', 80, 750, E(0, 'veut'), fin); son(E(0, 'u')); son(E(0, 'veut'), 'pop', .8, 1.2);
      const dv = E(0, 'divise'); note('on divise par R des deux côtés', 935, dv, fin);
      etape(`${fr('U', 'R')} = ${fr(`R × ${I}`, 'R')}`, `${fr('U', 'R')} = ${fr(`<s>R</s> × ${I}`, '<s>R</s>')}`, 'eq d', 1000, dv + .3, E(0, "s'en") - .1, fin);
      const re = E(0, 'reste'); vu(`I = ${fr('U', 'R')}`, 'eq res', 80, 1310, re, fin); son(re, 'ding', .8, 1);
      const p = E(1, 'par') - .05; caps([[X, 'Et si la lettre est en bas&nbsp;?', 74], [p, 'Exemple'], [E(1, 'veut') - .05, 'On veut <em>le temps</em>']], Z);
      const g = Z - .15, en = E(1, 'ensuite') - .05; vu(`vitesse = ${fr('distance', 'temps')}`, 'eq m', 80, 740, p + .1, E(1, 'veut') - .02); vu(`vitesse = ${fr('distance', T)}`, 'eq m fx', 80, 740, E(1, 'veut'), en - .15); son(p); son(E(1, 'veut'), 'pop', .8, 1.2);
      const mu = E(1, 'multiplie'), r1 = E(1, 'reste'), di = E(1, 'divise'), r2 = E(1, 'reste', 2);
      note('<span style="font-size:48px">on multiplie par le temps des deux côtés</span>', 968, mu, en - .15);
      etape(`vitesse × ${T} = ${fr('distance × temps', 'temps')}`, `vitesse × ${T} = ${fr('distance × <s>temps</s>', '<s>temps</s>')}`, 'eq m l', 1040, mu + .4, E(1, 'simplifie') - .1, en - .15);
      vu(`vitesse × ${T} = distance`, 'eq m s', 80, 1255, r1, en - .15); son(r1, 'pop', .8, 1.2);
      vu(`vitesse × ${T} = distance`, 'eq m s', 80, 760, en, g); son(en, 'whoosh', .6, 1.1); note('<span style="font-size:48px">on divise par la vitesse des deux côtés</span>', 885, di, g);
      etape(`${fr(`vitesse × ${T}`, 'vitesse')} = ${fr('distance', 'vitesse')}`, `${fr(`<s>vitesse</s> × ${T}`, '<s>vitesse</s>')} = ${fr('distance', 'vitesse')}`, 'eq m s', 970, di + .4, E(1, 'simplifie', 2) - .1, g);
      vu(`temps = ${fr('distance', 'vitesse')}`, 'eq m res', 80, 1215, r2, g); son(r2, 'ding', .8, 1);
      cap('<em>À toi&nbsp;!</em>', Z, R - .1); const a = E(2, 'p') - .1; vu('P = U × I', 'eq', 80, 790, a, E(2, 'trouve-moi') - .02); vu(`P = ${U} × I`, 'eq fx', 80, 790, E(2, 'trouve-moi'), R - .1); vu('U = ?', 'eq', 80, 1010, E(2, 'trouve-moi') + .1, R - .1); son(a); son(E(2, 'trouve-moi'), 'pop', .8, 1.2);
      const k = E(3, 'p') - .05, f = F - .1; caps([[R, 'On veut <em>U</em>']], F - .1); vu(`P = ${U} × I`, 'eq', 80, 750, R + .1, f); vu(`U = ${fr('P', 'I')}`, 'eq res', 80, 1310, k, f); son(k, 'ding', .9, 1);
      const w = E(3, 'divise'); note('on divise par I des deux côtés', 935, w, f); etape(`${fr('P', 'I')} = ${fr(`${U} × I`, 'I')}`, `${fr('P', 'I')} = ${fr(`${U} × <s>I</s>`, '<s>I</s>')}`, 'eq d', 1000, w + .3, E(3, "s'en") - .1, f);
    }, { pause: 1.3, rep: 1150, css: FRCSS + '.tx.r{font-size:57px}.eq.m.l{font-size:63px}.eq .fr{white-space:nowrap}' }),

  // Unités : d'abord l'unité de chaque grandeur, puis on les pose dans la formule, puis on compare avec ce qu'on cherche
  '68-unites': video('68', 'Une formule fausse&nbsp;? <em>Regarde les unités.</em>', 'Tu sais repérer <em>une formule fausse&nbsp;!</em>',
    ({ E, vu, son }) => { const t = E(4, 'vitesse') - .1; vu(`vitesse = ${fr('temps', 'distance')}`, 'eq m', 80, 780, t); vu('Les unités sont bonnes&nbsp;?', 'tx r2', 80, 1040, E(4, 'unités') - .1); son(t, 'pop', .8, 1.2); son(E(4, 'unités'), 'pop', .8, 1.3); },
    ({ E, vu, cap, caps, son, X, Z, R, F }) => {
      const ms = fr('m', 's'), s0 = '<s>s</s>';
      const bas = (t, u, ok, tt, tk, b) => { vu(t, 'tx n', 80, 1352, tt, b); vu(u, 'nb l', 440, 1315, tt + .1, b); vu(ok ? '✓' : '✗', `rond ${ok ? 'ok' : ''}`, 740, 1340, tk, b); son(tt); son(tk, ok ? 'ding' : 'whoosh', .8, 1); };
      // une ligne « distance  [m]  mètres »
      const ligne = (y, mot, u, nom, a, c, b) => { vu(mot, 'tx p', 80, y + 28, a, b); vu(`<span>${u}</span>`, 'nb p jn', 470, y, c, b); vu(nom, 'tx n', u.length > 1 ? 690 : 620, y + (nom.includes('<br>') ? 12 : 42), c + .1, b); son(a, 'pop', .6, 1); son(c, 'pop', .8, 1.25); };
      const p = E(0, 'par') - .05, g = X - .15, ok = E(0, 'unités', 2) - .1, dc = E(0, 'donc') - .05;
      caps([[p, 'La formule est bonne&nbsp;?'], [E(0, 'distance', 2) - .1, 'On regarde les unités'], [ok, 'Les unités sont <em>bonnes&nbsp;!</em>', 80]], X);
      vu(`vitesse = ${fr('distance', 'temps')}`, 'eq m', 80, 740, E(0, 'vitesse') - .05, g); son(E(0, 'vitesse'));
      ligne(1000, 'distance', 'm', 'mètres', E(0, 'distance', 2), E(0, 'mètres'), dc - .1); ligne(1170, 'temps', 's', 'secondes', E(0, 'temps', 2), E(0, 'secondes'), dc - .1);
      const m1 = E(0, 'mètres', 2), s1 = E(0, 'secondes', 2); vu(fr('m', '&nbsp;'), 'eq', 80, 990, m1, s1 - .02); vu(ms, 'eq fx', 80, 990, s1, g); son(m1); son(s1, 'pop', .8, 1.1);
      const t1 = E(0, 'mètres', 3); vu('=', 'eq', 260, 1045, t1 - .1, g); vu('m/s', 'nb m jn', 390, 1030, t1, g); son(t1, 'pop', .8, 1.3); bas('une vitesse,<br>c’est en', 'm/s', 1, E(0, 'vitesse', 2), ok, g);
      const p2 = E(1, 'par') - .05, h = Z - .15, qd = E(1, 'quand') - .05;
      caps([[X, 'Et si on s’est trompé&nbsp;?'], [p2, 'La formule est bonne&nbsp;?'], [E(1, 'distance', 2) - .1, 'On regarde les unités'], [E(1, 'donc'), 'La formule est <em>fausse&nbsp;!</em>', 80]], Z);
      vu('temps = distance × vitesse', 'eq m s', 80, 770, p2 + .1, h); son(p2 + .1);
      ligne(940, 'distance', 'm', 'mètres', E(1, 'distance', 2), E(1, 'mètres'), qd - .1); ligne(1110, 'vitesse', 'm/s', 'mètres<br>par seconde', E(1, 'vitesse', 2), E(1, 'mètres', 2), qd - .1);
      const m3 = E(1, 'mètres', 3) - .05, t2 = E(1, 'mètres', 5); vu(`m × ${ms}`, 'eq', 80, 990, qd + .1, m3 - .02); vu(fr('m × m', 's'), 'eq fx', 80, 990, m3, h); son(qd + .1); son(m3, 'pop', .8, 1.1);
      vu('=', 'eq', 490, 1045, t2 - .1, h); vu('<span>m²/s</span>', 'nb m jn', 600, 1030, t2, h); son(t2, 'pop', .8, 1.3); bas('un temps,<br>c’est en', 's', 0, E(1, 'temps', 2), E(1, 'donc') - .1, h);
      const f = F - .1; cap('<em>À toi&nbsp;!</em>', Z, R - .1); const d = E(2, 'distance') - .1; vu('distance = vitesse × temps', 'eq m s', 80, 770, d, f); vu('Les unités sont bonnes&nbsp;?', 'tx r2', 80, 970, E(2, 'unités') - .1, R - .1); son(d); son(E(2, 'unités'), 'pop', .8, 1.2);
      cap('Les unités sont <em>bonnes&nbsp;!</em>', E(3, 'oui') - .05, f, 80); son(E(3, 'oui'), 'ding', .9, 1);
      const se = E(3, 'secondes', 2) - .15, si = E(3, 'simplifient') - .05, r = E(3, 'mètres', 2), z = E(3, 'distance');
      ligne(940, 'vitesse', 'm/s', 'mètres<br>par seconde', E(3, 'vitesse'), E(3, 'mètres'), se - .1); ligne(1110, 'temps', 's', 'secondes', E(3, 'temps'), E(3, 'secondes'), se - .1);
      vu(`${ms} × s`, 'eq', 80, 990, se, si - .02); vu(`${fr('m', s0)} × ${s0}`, 'eq fx', 80, 990, si, f); son(se); son(si, 'whoosh', .7, 1.4);
      vu('=', 'eq', 490, 1045, r - .12, f); vu('m', 'nb m jn', 600, 1030, r, f); son(r, 'pop', .8, 1.3); bas('une distance,<br>c’est en', 'm', 1, z, E(3, 'mètres', 3), f);
    }, { pause: 1.25, rep: 1190, fn: 150, css: FRCSS + '.nb.p{white-space:nowrap}' }),
};
Object.assign(exports, { CSS, FRCSS, fr, video, p2 });
