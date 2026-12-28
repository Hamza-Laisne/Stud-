// Épisode « Le pari du prof »
const T = { gel: 12.55, B: 14.3, C: 27.95, calc: 31.2, D: 35.1, E: 39.85, F: 42.85, G: 45.85 };
/* ---------- Scènes ---------- */
const scA = (t) => {
  const v = vx('p1', t), joie = t > 6.85 && t < 9.05, rit = t >= 8.9, h = li(t, 6.85, .15) * (1 - li(t, 8.85, .3)), pari = C.p1 + 1.28, si = C.p1 + 3.9, ouf = C.p1 + 5.48;
  const ecran = ecrit(t, C.p1 + .1, .5, 540, 395, 66, 'Je parie :', '#cfe8dd') + ecrit(t, pari, 1.9, 540, 495, 82, '2 anniversaires pareils', '#ffc531') + ecrit(t, si, .9, 612, 630, 56, 'Si je me trompe…', '#fff', 'start') + ecrit(t, ouf, .25, 630, 712, 68, 'pas de', '#ffc531', 'start') + ecrit(t, ouf + .35, .4, 630, 790, 68, 'contrôle !', '#ffc531', 'start');
  return classe(t, { ecran, prof: PROF(t, { v, x: 90, y: 560, k: 1.75, yeux: t > pari && t < si ? 'malin' : t > 8.95 ? 'malin' : 'points', bd: doigt(t, v) }),
    etat: (i) => {
      if (joie) return { yeux: i === 1 ? 'rire' : 'etoiles', b: 'rire', v: i === 1 ? Math.max(.35, vx('g1', t)) : .7, dy: -Math.abs(Math.sin(t * 9 + i)) * 90 * h, r: Math.sin(t * 9 + i * 2) * 5, mains: deuxBras([E1, E2, E3][i].haut, [E1, E2, E3][i].peau, 1) };
      if (rit && i === 2) { const w = vx('b1', t); return { yeux: 'rire', b: 'rire', v: Math.max(.2, w), dy: -w * 26, r: Math.sin(t * 22) * 2.4 * w - 4, mains: bras('M196 290Q240 262 226 200', E3.haut, 222, 196, E3.peau).replace('', '') }; }
      if (rit) return { yeux: 'rire', b: 'rire', dy: -Math.abs(Math.sin(t * 11 + i)) * 12 };
      if (t > ouf) return { yeux: 'etoiles', b: 'oh', dy: -10 * li(t, ouf, .2) };
      return { yeux: t > si ? 'ronds' : t > 1.6 ? 'doute' : 'points', b: t > 1.6 && t < si ? 'plat' : 'sourire' };
    } });
};
const cf = ['court', 'long', 'boucles', 'couettes', 'epis', 'chignon'], cc = ['#5a3524', '#2b1d1a', '#c26a30', '#2b1d1a', '#8a4a2b', '#e0a83e'], hh = ['#6fa8e8', '#f58bab', '#79c98d', '#ffc531', '#b697e6', '#ff946b'];
const pos = Array.from({ length: 23 }, (_, i) => { const r = i < 18 ? i / 6 | 0 : 3, c = i < 18 ? i % 6 : i - 18; return [64 + c * 160 + (r === 3 ? 80 : 0), 660 + r * 208]; });
const ord = pos.map((_, i) => i); // dans l'ordre : de gauche à droite, rang par rang
const SRC = [mot('n1', 2.64), mot('n1', 6.9), mot('n1', 8.95), mot('n1', 9.66)], TOUT = mot('n1', 10.65), R253 = mot('n2', 1.28);
const TOUTES = []; ord.forEach((a, k) => ord.slice(k + 1).forEach((b) => TOUTES.push([a, b, k])));
const trait = (a, b, u, c, w) => { const A = [pos[a][0] + 78, pos[a][1] + 84], B = [pos[b][0] + 78, pos[b][1] + 84]; return u <= 0 ? '' : `<path d="M${A}L${mix(A[0], B[0], u).toFixed(1)} ${mix(A[1], B[1], u).toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; };
const lign = (t, k) => { const n = 22 - k, t0 = k === 0 ? mot('n1', 3.7) : SRC[k] + (k === 1 ? .55 : .12), d = k === 0 ? 1.75 : k === 1 ? 1.25 : .45; return Array.from({ length: n }, (_, m) => [ord[k + 1 + m], li(t, t0 + m * d / n, .16)]); };
// Les 23 élèves ; au premier rang, les trois personnages principaux
const eleve = (i) => ({ 19: E1, 20: E2, 21: E3 })[i] || { peau: P[(i * 5 + 1) % 4], coif: cf[(i * 7 + (i / 6 | 0)) % 6], chev: cc[(i * 5 + (i / 6 | 0)) % 6], haut: hh[(i * 3 + (i / 6 | 0)) % 6], col: i % 3 === 1 ? 'raye' : 'capuche' };
// Toute la classe pendant « deux d'entre vous ont le même anniversaire »
const scTous = (t) => mur(1540) + fan + tab(90, 290, 900, 300, cr(540, 385, 60, 'Une classe de 23 élèves', '#cfe8dd') + ecrit(t, C.p1 + 1.35, 1.7, 540, 500, 84, '2 anniversaires pareils ?', '#ffc531'))
  + pos.map(([x, y], i) => { const d = C.p1 + 1.9 + (i * 7 % 23) * .05, u = li(t, d, .25); return `<ellipse cx="${x + 78}" cy="${y + 206}" rx="58" ry="9" ${OMB}/>` + place(x, y - 16 * Math.sin(u * 3.14), .6, perso({ ...eleve(i), yeux: cligne(t, i * .7) ? 'ferme' : u > .4 ? (i % 3 ? 'doute' : 'ronds') : 'points', bouche: u > .4 ? (i % 3 ? 'plat' : 'oh') : 'sourire' }), u > .4 ? Math.sin(t * 5 + i) * 2.5 : 0, 78, 200); }).join('');
const scB = (t) => {
  let k = -1; SRC.forEach((s, i) => { if (t >= s) k = i; }); const tous = t >= TOUT;
  const nb = k < 0 ? 0 : lign(t, k).filter(([, u]) => u >= 1).length, L = k >= 0 ? lign(t, k) : [];
  const vues = tous ? TOUTES.filter((_, i) => i / 253 < li(t, TOUT, R253 - TOUT)) : [];
  const n = tous ? 22 + 21 + 20 + 19 : 0, nTot = tous ? Math.round(mix(n, 253, li(t, TOUT, R253 - TOUT))) : 0;
  const somme = ['22', '22 + 21', '22 + 21 + 20', '22 + 21 + 20 + 19'][k] || '';
  const label = ['Le 1er élève', 'Le 2e élève', 'Le 3e élève', 'Le 4e élève'][k];
  const ecran = t >= R253 ? cr(540, 392, 56, '22 + 21 + 20 + 19 + … + 1', '#cfe8dd') + gros(540, 480, reb(t, R253, .4), cr(540, 522, 128, '= 253 paires', '#ffc531'))
    : tous ? cr(540, 392, 56, '22 + 21 + 20 + 19 + … + 1', '#cfe8dd') + cr(540, 522, 118, nTot + ' paires')
      : k >= 0 ? cr(540, 400, 60, label + ' : ' + nb + (nb > 1 ? ' paires' : ' paire'), '#fff') + (nb ? cr(540, 515, 92, somme, '#ffc531') : '') : cr(540, 400, 66, 'Une classe de 23 élèves') + cr(540, 510, 64, 'Combien de paires ?', '#ffc531');
  return mur(1540) + fan + tab(90, 290, 900, 300, ecran)
    + (tous ? vues.map(([a, b, s]) => trait(a, b, 1, CO[s % 5], 3.5)).join('') : L.map(([b, u]) => trait(ord[k], b, u, CO[k], 8)).join(''))
    + pos.map(([x, y], i) => {
      const q = ord.indexOf(i), src = !tous && q === k, fait = !tous && k > 0 && q < k, touche = !tous && L.find(([b, u]) => b === i && u > .6), ts = touche ? t : 0;
      const a = reb(t, T.B + .1 + i * .028, .3), saut = tous ? Math.abs(Math.sin(t * 7 + i)) * 9 : 0, imp = touche ? Math.max(0, 1 - 0) * Math.abs(Math.sin(t * 8 + i)) * 6 : 0;
      return a <= 0 ? '' : `<g opacity="${fait ? .38 : 1}">` + gros(x + 78, y + 100, a, `<ellipse cx="${x + 78}" cy="${y + 206}" rx="58" ry="9" ${OMB}/>` + (src ? `<circle cx="${x + 78}" cy="${y + 82}" r="${100 + Math.sin(t * 8) * 5}" fill="#ffc531" ${o(6)}/>` : '')
        + place(x, y - saut - imp, .6, perso({ ...eleve(i), yeux: src ? 'ronds' : cligne(t, i * .7) ? 'ferme' : touche || tous ? 'rire' : 'points', bouche: src ? 'oh' : touche || tous ? 'rire' : 'sourire', plus: src ? chap : '' }))) + '</g>';
    }).join('');
};
const frac = (x, y, a, b, c = '#fff', s = 56) => cr(x, y, s, a, c) + l(`M${x - 46} ${y + 14}H${x + 46}`, 5, c) + cr(x, y + 64, s, b, c);
const MO = ['janv.', 'mars', 'juin', 'août', 'oct.', 'déc.', 'mai', 'nov.'];
const scC = (t) => {
  if (t < T.calc) {
    const i = Math.floor((t - T.C) * 5), arret = t > T.calc - .55, d = (s) => [((i * 11 + s * 17) % 28) + 1, MO[(i * 3 + s * 5) % 8]];
    const a = d(1), b = d(2); if (a[0] === b[0] && a[1] === b[1]) b[0] = a[0] % 28 + 1;
    return mur() + fan + tab(60, 300, 960, 300, cr(540, 420, 66, 'Pour une seule paire :') + ecrit(t, mot('n2', 4), .7, 540, 530, 88, '1 chance sur 365', '#ffc531'))
      + calend(270, 800, 1.15, ...a, Math.sin(t * 9) * 3) + calend(810, 800, 1.15, ...b, -Math.sin(t * 9) * 3) + gros(540, 810, reb(t, T.C + .3), `<circle cx="540" cy="810" r="66" fill="#fff" ${o(6)}/>` + l('M508 794H572M508 826H572M562 772L518 848', 11, '#e5322d'))
      + place(88, 1010 + Math.sin(t * 4) * 6, 1.4, perso({ ...E1, yeux: arret ? 'doute' : 'points', bouche: 'sourire' })) + place(628, 1010 + Math.sin(t * 4 + 2) * 6, 1.4, perso({ ...E2, yeux: arret ? 'doute' : 'points', bouche: 'sourire' })) + table(1450);
  }
  const u = T.calc, fin = mot('n2', 7.92);
  const ecran = ecrit(t, u + .05, .45, 540, 398, 58, 'Tous des jours différents :', '#cfe8dd') + [['364', 165], ['363', 330], ['343', 620]].map(([n, x], i) => t > u + .4 + i * .22 ? frac(x, 490, n, 365) : '').join('') + (t > u + .5 ? cr(248, 522, 60, '×') : '') + (t > u + .75 ? cr(475, 522, 60, '× … ×') : '') + (t > u + 1.05 ? cr(840, 524, 72, '≈ 49 %') : '')
    + ecrit(t, u + 1.35, .4, 540, 652, 58, 'Au moins 2 pareils : 100 − 49', '#cfe8dd') + gros(540, 745, reb(t, fin, .4), cr(540, 790, 124, '51 %', '#ffc531'));
  const b = Math.sin(t * 7) * 6 * (t > fin);
  return mur() + fan + tab(60, 300, 960, 560, ecran) + PROF(t, { v: 0, x: 312, y: 905 - Math.abs(b) * 3, k: 1.75, r: b * .6, yeux: t > fin ? 'malin' : 'points', bd: doigt(t, 1) }) + table(1450)
    + (t > fin ? gros(330, 1120, reb(t, fin + .15), bul(14, 930, 320, 140, '1 sur 2 !', 290, 1130)) : '');
};
const gateau = (t) => `<ellipse cx="540" cy="1452" rx="180" ry="14" ${OMB}/>${vol('M400 1450V1364Q400 1340 424 1340H656Q680 1340 680 1364V1450Z', '#fff3e6', '<rect x="600" y="1330" width="90" height="130" ' + OMB + '/><rect x="400" y="1400" width="280" height="16" fill="#ff946b"/>')}${f('M400 1380q23 34 46 0t47 0t47 0t47 0t47 0t46 0V1360Q680 1332 652 1332H428Q400 1332 400 1360Z', '#f58bab')}${[460, 540, 620].map((x, i) => l(`M${x} 1330V1276`, 20) + l(`M${x} 1330V1276`, 12, ['#2f5bff', '#ffc531', '#e5322d'][i]) + `<g transform="rotate(${Math.sin(t * 13 + i * 2) * 9} ${x} 1262)"><circle cx="${x}" cy="1240" r="34" fill="#ffe9a0" opacity=".6"/>` + f(`M${x} 1262q-18-18 0-46q18 28 0 46z`, '#ff9d2e', 4) + '</g>').join('')}`;
const scD = (t) => {
  const a = vx('b2', t), b = vx('g2', t), choc = t > C.g2, fete = C.g2 + 1.36, h = li(t, fete, .15);
  return mur() + fan + conf(t, fete) + (t < fete - .07 ? '' : tab(60, 300, 960, 300, cr(540, 420, 66, '23 élèves, 253 paires', '#cfe8dd') + cr(540, 530, 88, 'Le prof a gagné !', '#ffc531')))
    + gros(270, 960, reb(t, C.b2 + 1.3), calend(262, 790, 1.15, 14, 'mars', Math.sin(t * 5) * 3)) + gros(810, 960, reb(t, fete), calend(818, 790, 1.15, 14, 'mars', -Math.sin(t * 5) * 3))
    + place(66, 1000 - a * 14 - Math.abs(Math.sin(t * 9)) * 60 * h, 1.4, perso({ ...E1, yeux: choc ? 'ronds' : cligne(t) ? 'ferme' : 'points', bx: h ? BO.rire : bouche(a, choc ? 'oh' : 'sourire'), mains: h ? deuxBras(E1.haut, E1.peau, 1) : '' }))
    + place(650, 1000 - b * 24 - Math.abs(Math.sin(t * 9 + 1)) * 60 * h - (choc ? 40 * Math.sin(li(t, C.g2, .3) * 3.14) : 0), 1.4, perso({ ...E2, yeux: h ? 'etoiles' : choc ? 'ronds' : 'points', bx: bouche(b, h ? 'rire' : choc ? 'oh' : 'sourire'), mains: h ? deuxBras(E2.haut, E2.peau, 1) : '' }))
    + table(1450) + (t > fete - .2 ? place(0, 420 * (1 - reb(t, fete - .1, .4)), 1, gateau(t)) : '');
};
const scE = (t) => {
  const v = vx('p2', t), dit = C.p2 + 1.6, m = eo(li(t, T.E, .4));
  return `<rect x="-500" y="-500" width="2100" height="3000" fill="#ffc531"/><g transform="rotate(${t * 22} 540 1000)">${Array.from({ length: 14 }, (_, i) => `<path d="M540 1000L${540 + 2200 * Math.cos(i * .4488)} ${1000 + 2200 * Math.sin(i * .4488)}L${540 + 2200 * Math.cos(i * .4488 + .22)} ${1000 + 2200 * Math.sin(i * .4488 + .22)}Z" fill="${t > dit ? '#ff7f4d' : '#ffdc7d'}"/>`).join('')}</g>`
    + PROF(t, { v, x: 540 - 130 * 3.5 , y: mix(1900, 430, m) - v * 30, k: 3.5, yeux: 'malin', r: t < dit ? Math.sin(t * 24) * 2 * v : 0, bd: t > dit ? `<g transform="rotate(${Math.sin(t * 16) * 5 * v} 200 260)">${bras('M200 270Q236 268 240 236', '#4f74c9', 240, 224, P[1])}${l('M240 206V172', 22)}${l('M240 206V172', 13, P[1])}</g>` : bras('M200 290Q190 262 160 262', '#4f74c9', 152, 262, P[1]) + bras('M60 290Q70 262 100 262', '#4f74c9', 108, 262, P[1]) }) + table(1470);
};
const scF = (t) => classe(t, { ecran: gros(540, 440, reb(t, T.F + .05), cr(540, 480, 108, 'CONTRÔLE DEMAIN', '#fff')) + l('M170 520H910', 7, '#ff8d85'),
  prof: PROF(t, { v: .35 * (Math.sin(t * 14) > 0), x: 312, y: 590 - Math.abs(Math.sin(t * 8)) * 30, k: 1.6, r: Math.sin(t * 8) * 7, yeux: 'rire', bd: deuxBras('#4f74c9', P[1], .9) }),
  devant: [100, 470, 850].map((x, i) => { const u = li(t, T.F + .3 + i * .14, .35); return u <= 0 ? '' : place(x + 60, mix(700, 1452, u * u), 1, `<path d="M-60-20H70L90 34H-78Z" fill="#fff" ${o(5)}/>${l('M-46-4H50M-54 14H66', 4, '#a9b8d0')}`, (1 - u) * 60); }).join(''),
  etat: (i) => ({ yeux: 'pleure', b: 'non', v: i === 2 && vx('b3', t) > .12 ? vx('b3', t) : undefined, dy: 14 + Math.sin(t * 16 + i) * 3, r: Math.sin(t * 5 + i) * 4, plus: larmes(t, i), mains: i === 2 ? bras('M60 290Q20 230 34 130', E3.haut, 32, 110, E3.peau) + bras('M200 290Q240 230 226 130', E3.haut, 228, 110, E3.peau) : '' }) });
const scG = (t) => classe(t, { ecran: cr(540, 420, 78, 'Et dans ta classe,') + gros(540, 520, reb(t, C.n3 + .85), cr(540, 530, 78, 'vous êtes combien ?', '#ffc531')),
  prof: PROF(t, { v: 0, x: 90, y: 590, k: 1.6, yeux: 'points', bd: doigt(t, 1) }),
  devant: gros(745, 720, reb(t, C.n3 + 1.9), `<g transform="rotate(${(-3 + Math.sin(t * 6) * 2).toFixed(2)} 745 720)"><rect x="515" y="630" width="470" height="180" rx="34" fill="#ffc531" ${o(7)}/><text x="750" y="705" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="56" fill="${N}">Dis-le</text><text x="750" y="772" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="56" fill="${N}">en commentaire</text></g>`) + gros(745, 910, reb(t, C.n3 + 3), `<g transform="rotate(${(2 + Math.sin(t * 6 + 1) * 1.5).toFixed(2)} 745 910)"><rect x="572" y="838" width="420" height="146" rx="34" fill="#fff" ${o(7)}/><text x="782" y="898" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="46" fill="${N}">et je te donne</text><text x="782" y="956" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="46" fill="${N}">la probabilité !</text></g>`),
  etat: (i) => ({ yeux: i === 1 ? 'rire' : 'points', b: i === 1 ? 'rire' : 'sourire', dy: -Math.abs(Math.sin(t * 5 + i)) * 14, mains: `<g transform="rotate(${Math.sin(t * 9 + i) * 14} 200 280)">${bras('M200 284Q256 250 252 170', [E1, E2, E3][i].haut, 252, 156, [E1, E2, E3][i].peau)}</g>` }) });
/* ---------- Caméra : [début, scène, x, y, zoom au début, puis x, y, zoom à la fin] ---------- */
const PLANS = [
  [0, scA, 430, 800, 1.18, 460, 800, 1.24], [C.p1 + 1.2, scTous, 540, 960, 1, 540, 960, 1.05], [C.p1 + 3.75, scA, 540, 960, 1, 540, 960, 1.05], [6.8, scA, 540, 960, 1.05, 540, 960, 1], [8.85, scA, 800, 1240, 1.62, 800, 1230, 1.8],
  [T.B, scB, 540, 960, 1, 540, 960, 1], [T.C, scC, 540, 960, 1, 540, 960, 1.04], [T.calc, scC, 540, 960, 1, 540, 940, 1.05],
  [T.D, scD, 390, 1080, 1.28, 420, 1080, 1.34], [C.g2, scD, 660, 1080, 1.34, 660, 1080, 1.4], [C.g2 + 1.3, scD, 540, 960, 1.06, 540, 960, 1], [T.E, scE, 540, 960, 1, 540, 960, 1.05], [C.p2 + 1.6, scE, 540, 900, 1.22, 540, 900, 1.34],
  [T.F, scF, 540, 960, 1.03, 540, 960, 1], [T.G, scG, 540, 960, 1, 540, 960, 1.04]];
const SECOUSSES = [[6.85, .5, 14], [T.gel, .25, 18], [R253, .4, 16], [C.g2 + 1.36, .4, 12], [C.p2 + 1.6, .55, 26]], RIDEAUX = [T.B, T.C, T.D, T.E, T.F, T.G];
const GEL = [T.gel, T.B], ECLATS = [T.gel, C.p2 + 1.6], CACHE = [[8.85, T.B]];
