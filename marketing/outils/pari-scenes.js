// Film « Le pari du prof » : tout est redessiné à chaque image par rendre(t). Chargé dans la page par generer-pari.js.
const C = { p1: .2, g1: 7.45, b1: 9.5, n1: 13.75, n2: 25.65, b2: 35.9, g2: 38.2, p2: 40.6, b3: 43.5, n3: 46.6 };
const T = { gel: 13.2, B: 14.95, C: 28.6, calc: 31.85, D: 35.75, E: 40.5, F: 43.5, G: 46.5 };
const P = ['#ffe3cb', '#f6cba3', '#cf9468', '#91603f'], CO = ['#e5322d', '#2f5bff', '#ff7f2e', '#1d8a5b', '#8a4fd0'];
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), li = (t, a, d) => cl((t - a) / d), mix = (a, b, k) => a + (b - a) * k;
const eo = (x) => 1 - (1 - x) ** 3, io = (x) => x * x * (3 - 2 * x);
const reb = (t, a, d = .35) => { const x = li(t, a, d); return x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2; }; // apparition avec rebond
const vx = (n, t) => { const i = (t - C[n]) * 30, e = LEVRES[n]; return i < 0 || i >= e.length - 1 ? 0 : mix(e[i | 0], e[(i | 0) + 1], i % 1); };
const cligne = (t, s = 0) => (t + s * 1.37) % 3.1 < .12;
const place = (x, y, k, h, r = 0, cx = 0, cy = 0) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(2)} ${cx} ${cy}) scale(${k})">${h}</g>`;
const gros = (x, y, k, h) => k <= 0 ? '' : `<g transform="translate(${x} ${y}) scale(${k.toFixed(3)}) translate(${-x} ${-y})">${h}</g>`;
const defs = `<defs><linearGradient id="mur" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0c2"/><stop offset="1" stop-color="#ffd679"/></linearGradient><linearGradient id="tb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3f8a70"/><stop offset="1" stop-color="#25594a"/></linearGradient><linearGradient id="bois" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6cf96"/><stop offset="1" stop-color="#dfa35f"/></linearGradient></defs>`;
const cr = (x, y, s, t, c = '#fff', a = 'middle') => `<text x="${x}" y="${y}" font-family="Patrick Hand" font-size="${s}" fill="${c}" text-anchor="${a}">${t}</text>`;
const ecrit = (t, a, d, x, y, s, txt, c, an) => { const n = Math.ceil(li(t, a, d) * txt.length); return n ? cr(x, y, s, txt.slice(0, n), c, an) : ''; }; // craie lettre à lettre
const fan = Array.from({ length: 15 }, (_, i) => f(`M${-395 + i * 125} ${40 + Math.sin(cl((i - 3) / 8) * 3.14) * 46}h110l-55 78z`, ['#ff946b', '#fff', '#6fa8e8', '#fff'][i % 4], 4)).join('') + l('M-400 40H-20Q540 132 1100 40H1500', 6);
const mur = (b = 1330) => `<rect x="-500" y="-500" width="2100" height="3000" fill="url(#mur)"/>${Array.from({ length: 60 }, (_, i) => `<circle cx="${(i % 12) * 150 - 300 + ((i / 12 | 0) % 2) * 75}" cy="${230 + (i / 12 | 0) * 220}" r="9" fill="#fff" opacity=".55"/>`).join('')}<path d="M620-500H1600V0L300 1400H-100Z" fill="#fff" opacity=".18"/><rect x="-500" y="${b - 110}" width="2100" height="110" fill="#f3b95f"/>${l(`M-500 ${b - 110}H1600`, 5)}${Array.from({ length: 20 }, (_, i) => l(`M${i * 98 - 392} ${b - 104}V${b - 6}`, 3, '#d79a43')).join('')}<rect x="-500" y="${b}" width="2100" height="1400" fill="#d9925a"/>${l(`M-500 ${b}H1600`, 6)}`;
const tab = (x, y, w, h, t) => `<rect x="${x + 10}" y="${y + 16}" width="${w}" height="${h}" rx="20" fill="#7a3a2a" opacity=".2"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="#c98444" ${o(7)}/><path d="M${x + 12} ${y + 12}H${x + w - 12}" stroke="#f0b877" stroke-width="7" stroke-linecap="round"/><rect x="${x + 28}" y="${y + 28}" width="${w - 56}" height="${h - 56}" rx="8" fill="url(#tb)" ${o(5)}/>${t}`;
const cahier = (x, y, c) => `<g transform="translate(${x} ${y})">${f('M0 0H150L172 46H-14Z', '#fff')}${f('M0 0H75L78 46H-14Z', c)}${l('M92 14H140M94 28H148', 4, '#a9b8d0')}</g>`;
const table = (y) => `<ellipse cx="540" cy="${y - 2}" rx="760" ry="16" ${OMB}/><rect x="-300" y="${y}" width="1700" height="46" rx="8" fill="#fff6e2" ${o(6)}/><rect x="-280" y="${y + 46}" width="1660" height="900" fill="url(#bois)" ${o(6)}/><rect x="-280" y="${y + 49}" width="1660" height="22" ${OMB}/>${[180, 900].map((k) => l(`M${k} ${y + 110}q60 14 120 0M${k - 60} ${y + 260}q90-16 170 0`, 5, '#cf9150')).join('')}`;
const lun = `<circle cx="88" cy="128" r="32" fill="#fff" fill-opacity=".35" ${o(6)}/><circle cx="172" cy="128" r="32" fill="#fff" fill-opacity=".35" ${o(6)}/>${l('M120 126Q130 118 140 126', 6)}`;
const crav = f('M120 214H140L145 234L141 300L130 316L119 300L115 234Z', '#e5322d', 4);
const chap = `<g transform="rotate(8 130 0)">${vol('M84 30L130-72L172 26Q128 8 84 30Z', '#ffc531', l('M100-10L150-26M88 16L166-6', 11, '#e5322d'))}<circle cx="130" cy="-74" r="16" fill="#2f5bff" ${o(4)}/></g>`;
const bul = (x, y, w, h, t, px, py) => `<path d="M${x + 30} ${y}H${x + w - 30}q30 0 30 30v${h - 60}q0 30-30 30H${px + 36}L${px} ${py}L${px - 14} ${y + h}H${x + 30}q-30 0-30-30v-${h - 60}q0-30 30-30z" fill="#fff" ${o(6)}/><text x="${x + w / 2}" y="${y + h / 2 + 21}" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="62" fill="${N}">${t}</text>`;
// Bouche ouverte selon le volume de la voix (0 à 1)
const bouche = (v, repos) => v < .12 ? BO[repos] : (() => { const h = 5 + 20 * v, w = 15 + 9 * v; return vol(`M${130 - w} ${168}Q130 ${162 - v * 4} ${130 + w} 168Q${130 + w} ${168 + h * 1.5} 130 ${168 + h * 1.5}T${130 - w} 168Z`, '#a8323f', `<rect x="${130 - w}" y="160" width="${2 * w}" height="${9 + 5 * v}" fill="#fff"/><ellipse cx="130" cy="${172 + h * 1.5}" rx="${w * .7}" ry="${h * .55}" fill="#f58b8f"/>`); })();
const bMoust = (v) => `<ellipse cx="130" cy="${182 + v * 6}" rx="${12 + 10 * v}" ry="${3 + 15 * v}" fill="#a8323f" ${o()}/><g transform="translate(0 ${-v * 7}) rotate(${(v * 4).toFixed(1)} 130 165)"><path d="M130 158C112 144 88 150 76 170C98 182 118 178 130 168C142 178 162 182 184 170C172 150 148 144 130 158Z" fill="#e9e6ea" ${o()}/></g>`;
const PROF = (t, { v = 0, yeux = 'points', bg = null, bd = null, x, y, k, r = 0 }) => {
  const main1 = bd || bras(`M200 260Q250 250 262 190`, '#4f74c9', 264, 176, P[1]) + l('M264 160V128', 22) + l('M264 160V128', 13, P[1]);
  return place(x, y + Math.sin(t * 3) * 4 - v * 10, k, perso({ peau: P[1], chauve: true, haut: '#4f74c9', col: 'col', yeux: cligne(t) && yeux === 'points' ? 'ferme' : yeux, bx: bMoust(v), plus: lun + crav, mains: main1 + (bg || '') }), r + Math.sin(t * 2.1) * 1.2, 130 * k, 340 * k);
};
const doigt = (t, v) => { const a = Math.sin(t * 9) * 12 * (v > .15); return `<g transform="rotate(${a.toFixed(1)} 200 260)">${bras('M200 260Q250 250 262 190', '#4f74c9', 264, 176, P[1])}${l('M264 160V128', 22)}${l('M264 160V128', 13, P[1])}</g>`; };
const E1 = { peau: P[3], coif: 'boucles', chev: '#2b1d1a', haut: '#ffc531' }, E2 = { peau: P[0], coif: 'long', chev: '#a3512b', haut: '#f58bab', col: 'raye' }, E3 = { peau: P[2], coif: 'epis', chev: '#2b1d1a', haut: '#79c98d' };
const deuxBras = (c, p, h) => bras(`M62 280Q${10} ${240 - h * 60} ${6} ${200 - h * 110}`, c, 6, 188 - h * 110, p) + bras(`M198 280Q250 ${240 - h * 60} 254 ${200 - h * 110}`, c, 254, 188 - h * 110, p);
const larmes = (t, s) => [88, 172].map((x, j) => [0, .33, .66].map((q) => { const u = (t * 1.4 + q + s * .2 + j * .15) % 1; return `<path d="M${x + (j ? 1 : -1) * u * 26} ${140 + u * 90}q-10 15 0 19q10-4 0-19z" fill="#8fd0ff" ${o(3)} opacity="${(1 - u * u).toFixed(2)}"/>`; }).join('')).join('');
const conf = (t, a) => t < a ? '' : Array.from({ length: 70 }, (_, i) => { const u = t - a, x0 = i % 2 ? 1120 : -40, vx0 = (i % 2 ? -1 : 1) * (160 + (i * 83) % 640), x = x0 + vx0 * (1 - Math.exp(-1.5 * u)) * 1.05, y = 1250 - (700 + (i * 137) % 900) * (1 - Math.exp(-2.2 * u)) + 130 * u * u + 60 * u; return `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="24" height="14" rx="3" fill="${['#e5322d', '#2f5bff', '#ffc531', '#79c98d', '#f58bab'][i % 5]}" ${o(3)} transform="rotate(${(i * 47 + u * 260 * (i % 3 - 1)).toFixed(0)} ${(x + 12).toFixed(0)} ${(y + 7).toFixed(0)})"/>`; }).join('');
const calend = (x, y, k, haut, bas, r = 0) => place(x, y, k, `<rect x="-105" y="-105" width="210" height="220" rx="22" fill="#fff" ${o(6)}/><path d="M-105-50V-83Q-105-105-83-105H83Q105-105 105-83V-50Z" fill="#e5322d" ${o(6)}/>${l('M-55-122V-88M55-122V-88', 11)}<text x="0" y="40" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="92" fill="${N}">${haut}</text><text x="0" y="94" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="44" fill="${N}">${bas}</text>`, r);

/* ---------- Scènes ---------- */
// La classe : prof au tableau, trois élèves devant.
const classe = (t, { ecran, etat, prof = '', devant = '' }) => mur() + fan + tab(60, 300, 960, 560, ecran) + prof + [[62, E1, 0], [396, E2, 1], [716, E3, 2]].map(([x, e, i]) => {
  const s = etat(i); return place(x, 1086 + Math.sin(t * 2.6 + i * 2) * 5 + (s.dy || 0), 1.12, perso({ ...e, yeux: s.yeux === 'points' && cligne(t, i + 1) ? 'ferme' : s.yeux, bouche: s.b, bx: s.v !== undefined ? bouche(s.v, s.b) : null, plus: s.plus || '', mains: s.mains || '' }), s.r || 0, 146, 380);
}).join('') + table(1450) + cahier(60, 1426, '#2f5bff') + cahier(440, 1426, '#79c98d') + cahier(800, 1426, '#e5322d') + devant;
const scA = (t) => {
  const v = vx('p1', t), joie = t > 7.5 && t < 9.7, rit = t >= 9.55, h = li(t, 7.5, .15) * (1 - li(t, 9.5, .3));
  const ecran = ecrit(t, C.p1 + .25, 2.2, 540, 408, 66, '2 anniversaires pareils', '#fff') + ecrit(t, C.p1 + 3.4, .7, 540, 498, 74, 'je gagne !', '#ffc531') + ecrit(t, C.p1 + 4.7, 1, 640, 640, 58, 'sinon…', '#cfe8dd', 'start') + ecrit(t, C.p1 + 6.1, .5, 640, 715, 58, 'pas de', '#fff', 'start') + ecrit(t, C.p1 + 6.5, .6, 640, 785, 58, 'contrôle !', '#fff', 'start');
  return classe(t, { ecran, prof: PROF(t, { v, x: 90, y: 560, k: 1.75, yeux: t > 3.4 && t < 4.7 ? 'malin' : t > 9.6 ? 'malin' : 'points', bd: doigt(t, v) }),
    etat: (i) => {
      if (joie) return { yeux: i === 1 ? 'rire' : 'etoiles', b: 'rire', v: i === 1 ? Math.max(.35, vx('g1', t)) : .7, dy: -Math.abs(Math.sin(t * 9 + i)) * 90 * h, r: Math.sin(t * 9 + i * 2) * 5, mains: deuxBras([E1, E2, E3][i].haut, [E1, E2, E3][i].peau, 1) };
      if (rit && i === 2) { const w = vx('b1', t); return { yeux: 'rire', b: 'rire', v: Math.max(.2, w), dy: -w * 26, r: Math.sin(t * 22) * 2.4 * w - 4, mains: bras('M196 290Q240 262 226 200', E3.haut, 222, 196, E3.peau).replace('', '') }; }
      if (rit) return { yeux: 'rire', b: 'rire', dy: -Math.abs(Math.sin(t * 11 + i)) * 12 };
      if (t > C.p1 + 6.1) return { yeux: 'etoiles', b: 'oh', dy: -10 * li(t, C.p1 + 6.1, .2) };
      return { yeux: t > 3.6 ? 'doute' : 'points', b: t > 3.6 ? 'plat' : 'sourire' };
    } });
};
const cf = ['court', 'long', 'boucles', 'couettes', 'epis', 'chignon'], cc = ['#5a3524', '#2b1d1a', '#c26a30', '#2b1d1a', '#8a4a2b', '#e0a83e'], hh = ['#6fa8e8', '#f58bab', '#79c98d', '#ffc531', '#b697e6', '#ff946b'];
const pos = Array.from({ length: 23 }, (_, i) => { const r = i < 18 ? i / 6 | 0 : 3, c = i < 18 ? i % 6 : i - 18; return [64 + c * 160 + (r === 3 ? 80 : 0), 660 + r * 208]; });
const ord = [9, 2, 16, 19]; for (let i = 0; i < 23; i++) if (!ord.includes(i)) ord.push(i);
const mot = (n, s) => C[n] + s / .95, SRC = [mot('n1', 2.64), mot('n1', 6.9), mot('n1', 8.95), mot('n1', 9.66)], TOUT = mot('n1', 10.65), R253 = mot('n2', 1.28);
const TOUTES = []; ord.forEach((a, k) => ord.slice(k + 1).forEach((b) => TOUTES.push([a, b, k])));
const trait = (a, b, u, c, w) => { const A = [pos[a][0] + 78, pos[a][1] + 84], B = [pos[b][0] + 78, pos[b][1] + 84]; return u <= 0 ? '' : `<path d="M${A}L${mix(A[0], B[0], u).toFixed(1)} ${mix(A[1], B[1], u).toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; };
const lign = (t, k) => { const n = 22 - k, t0 = k === 0 ? mot('n1', 3.7) : SRC[k] + (k === 1 ? .55 : .12), d = k === 0 ? 1.75 : k === 1 ? 1.25 : .45; return Array.from({ length: n }, (_, m) => [ord[k + 1 + m], li(t, t0 + m * d / n, .16)]); };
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
        + place(x, y - saut - imp, .6, perso({ peau: P[(i * 5 + 1) % 4], coif: cf[(i * 7 + (i / 6 | 0)) % 6], chev: cc[(i * 5 + (i / 6 | 0)) % 6], haut: hh[(i * 3 + (i / 6 | 0)) % 6], col: i % 3 === 1 ? 'raye' : 'capuche', yeux: src ? 'ronds' : cligne(t, i * .7) ? 'ferme' : touche || tous ? 'rire' : 'points', bouche: src ? 'oh' : touche || tous ? 'rire' : 'sourire', plus: src ? chap : '' }))) + '</g>';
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
const scG = (t) => classe(t, { ecran: cr(540, 420, 78, 'Et dans ta classe ?') + gros(540, 520, reb(t, C.n3 + .3), cr(540, 530, 78, 'y en a 2 pareils ?', '#ffc531')),
  prof: PROF(t, { v: 0, x: 90, y: 590, k: 1.6, yeux: 'points', bd: doigt(t, 1) }),
  devant: gros(745, 720, reb(t, C.n3 + 1.75), `<g transform="rotate(${(-3 + Math.sin(t * 6) * 2).toFixed(2)} 745 720)"><rect x="515" y="630" width="470" height="180" rx="34" fill="#ffc531" ${o(7)}/><text x="750" y="705" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="56" fill="${N}">Dis-le</text><text x="750" y="772" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="56" fill="${N}">en commentaire</text></g>`),
  etat: (i) => ({ yeux: i === 1 ? 'rire' : 'points', b: i === 1 ? 'rire' : 'sourire', dy: -Math.abs(Math.sin(t * 5 + i)) * 14, mains: `<g transform="rotate(${Math.sin(t * 9 + i) * 14} 200 280)">${bras('M200 284Q256 250 252 170', [E1, E2, E3][i].haut, 252, 156, [E1, E2, E3][i].peau)}</g>` }) });
/* ---------- Caméra : [début, scène, x, y, zoom au début, puis x, y, zoom à la fin] ---------- */
const PLANS = [
  [0, scA, 430, 800, 1.18, 460, 800, 1.24], [C.p1 + 4.45, scA, 540, 960, 1, 540, 960, 1.05], [7.45, scA, 540, 960, 1.05, 540, 960, 1], [9.5, scA, 800, 1240, 1.62, 800, 1230, 1.8],
  [T.B, scB, 540, 960, 1, 540, 960, 1], [T.C, scC, 540, 960, 1, 540, 960, 1.04], [T.calc, scC, 540, 960, 1, 540, 940, 1.05],
  [T.D, scD, 390, 1080, 1.28, 420, 1080, 1.34], [C.g2, scD, 660, 1080, 1.34, 660, 1080, 1.4], [C.g2 + 1.3, scD, 540, 960, 1.06, 540, 960, 1], [T.E, scE, 540, 960, 1, 540, 960, 1.05], [C.p2 + 1.6, scE, 540, 900, 1.22, 540, 900, 1.34],
  [T.F, scF, 540, 960, 1.03, 540, 960, 1], [T.G, scG, 540, 960, 1, 540, 960, 1.04]];
const SECOUSSES = [[7.5, .5, 14], [T.gel, .25, 18], [R253, .4, 16], [C.g2 + 1.36, .4, 12], [C.p2 + 1.6, .55, 26]], RIDEAUX = [T.B, T.C, T.D, T.E, T.F, T.G];
const sousTitre = (t) => {
  const c = SOUS.find((s, i) => t >= s.a && t < s.z); if (!c) return '';
  const txt = c.m.map(([w]) => w).join(' '), s = Math.min(88, 1640 / Math.max(1, txt.length) * 1.12), k = mix(.86, 1, reb(t, c.a, .18));
  return `<g transform="translate(540 1625) scale(${k.toFixed(3)})"><text text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${s.toFixed(0)}" fill="#fff" stroke="${N}" stroke-width="22" paint-order="stroke" stroke-linejoin="round">${c.m.map(([w, a], i) => { const n = c.m[i + 1]; return `<tspan${t >= a && (!n || t < n[1]) ? ' fill="#ffc531"' : ''}>${w}</tspan>`; }).join(' ')}</text></g>`;
};
const vue = document.getElementById('v'), etiq = document.getElementById('etiq');
window.rendre = (t) => {
  id = 0; const gele = t >= T.gel && t < T.B, ts = gele ? T.gel : t;
  let i = 0; PLANS.forEach((p, k) => { if (ts >= p[0]) i = k; }); const [a, sc, x0, y0, z0, x1, y1, z1] = PLANS[i], b = PLANS[i + 1] ? PLANS[i + 1][0] : D, u = io(li(ts, a, b - a)), arrive = 1 + .05 * (1 - eo(li(ts, a, .3))) * (i > 0);
  let x = mix(x0, x1, u), y = mix(y0, y1, u), z = mix(z0, z1, u) * arrive; if (gele) z *= 1 + .14 * eo(li(t, T.gel, .25));
  SECOUSSES.forEach(([q, d, f0]) => { const k = li(t, q, d); if (k > 0 && k < 1) { x += Math.sin(t * 91) * f0 * (1 - k); y += Math.cos(t * 77) * f0 * (1 - k); } });
  const rid = RIDEAUX.map((q) => { const k = (t - q + .2) / .4; if (k <= 0 || k >= 1) return ''; const X = mix(-2300, 1700, k); return `<path d="M${X} -300H${X + 1750}L${X + 2250} 2300H${X + 500}Z" fill="#ffc531" ${o(10)}/><path d="M${X + 1750} -300h90l500 2600h-90z" fill="#fff" ${o(8)}/>`; }).join('');
  const e = (q, d) => { const k = li(t, q, d); return k > 0 && k < 1 ? `<rect x="-300" y="-300" width="1700" height="2700" fill="#fff" opacity="${(.75 * (1 - k)).toFixed(2)}"/>` : ''; };
  etiq.style.opacity = t > 9.5 && t < T.B ? 0 : 1;
  vue.innerHTML = defs + `<g ${gele ? 'style="filter:saturate(.15)"' : ''} transform="translate(${(540 - z * x).toFixed(2)} ${(960 - z * y).toFixed(2)}) scale(${z.toFixed(4)})">${sc(ts)}</g>` + e(T.gel, .25) + e(C.p2 + 1.6, .25) + (gele ? gros(540, 470, reb(t, T.gel + .1, .3), `<circle cx="540" cy="470" r="130" fill="#fff" ${o(12)}/>` + `<rect x="478" y="405" width="38" height="130" rx="10" fill="${N}"/><rect x="560" y="405" width="38" height="130" rx="10" fill="${N}"/>`) : '') + rid + sousTitre(t);
};
