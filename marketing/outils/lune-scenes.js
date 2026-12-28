// Épisode « Une feuille jusqu'à la Lune » : 0,1 mm × 2 à chaque pli.
const T = { B: 16.2, C: 30.65, esp: 34.95, L: 38.15, F: 45.6, P: 51.35, G: 54.65 }, Q42 = mot('p2', 2.24);
const papier = (w, h, x = 0, y = 0, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="4" fill="#fff" ${o(6)}/>${h > 60 ? [.3, .5, .7].map((q) => l(`M${-w * .32} ${-h / 2 + h * q}H${w * .32}`, 4, '#a9b8d0')).join('') : ''}</g>`;
const pilule = (y, a, b, k = 1) => gros(540, y, k, `<rect x="110" y="${y - 88}" width="860" height="176" rx="44" fill="#fff" ${o(7)}/><text x="540" y="${y + 26}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="78" fill="${N}">${a}<tspan fill="#e5322d" dx="26">${b}</tspan></text>`);
const colle = (x, y, t, s = 60, c = '#ffc531', r = -4) => { const w = t.length * s * .6 + 50; return `<g transform="rotate(${r} ${x} ${y})"><rect x="${x - w / 2}" y="${y - s * .85}" width="${w}" height="${s * 1.7}" rx="26" fill="${c}" ${o(7)}/><text x="${x}" y="${y + s * .35}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${s}" fill="${N}">${t}</text></g>`; };
const croix = (x, y, k) => gros(x, y, k, l(`M${x - 90} ${y - 46}L${x + 90} ${y + 46}M${x + 90} ${y - 46}L${x - 90} ${y + 46}`, 30) + l(`M${x - 90} ${y - 46}L${x + 90} ${y + 46}M${x + 90} ${y - 46}L${x - 90} ${y + 46}`, 16, '#e5322d'));
const lune = (x, y, r, yeux, b) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff3c4" ${o(7)}/><circle cx="${x - r * .55}" cy="${y - r * .45}" r="${r * .16}" fill="#ecd894"/><circle cx="${x + r * .6}" cy="${y + r * .42}" r="${r * .2}" fill="#ecd894"/><circle cx="${x + r * .3}" cy="${y - r * .66}" r="${r * .11}" fill="#ecd894"/>` + place(x - 130 * r / 110, y - 145 * r / 110, r / 110, YE[yeux] + BO[b]);
const main2 = (t, v) => { const a = Math.sin(t * 3) * 4 + 6 * v; return `<g transform="rotate(${a.toFixed(1)} 200 260)">${papier(92, 124, 268, 104, 8)}${bras('M200 260Q250 250 262 190', '#4f74c9', 264, 172, P[1])}</g>`; };
const scA = (t) => {
  const v = Math.max(vx('p1', t), vx('p2', t)), b = vx('b1', t), g = vx('g1', t), d = t >= Q42, choc = t >= C.b2, trace = li(t, C.p1 + 3.2, 1.1);
  const ecran = d ? gros(775, 610, reb(t, Q42, .4), cr(775, 690, 300, '42', '#ffc531')) + ecrit(t, Q42 + .25, .3, 775, 800, 84, 'plis !')
    : ecrit(t, C.p1 + .2, 1.6, 540, 415, 84, 'Combien de plis ?') + (trace ? `<g opacity="${trace}">` + `<circle cx="850" cy="540" r="62" fill="none" stroke="#ffc531" stroke-width="8"/><circle cx="830" cy="520" r="9" fill="#ffc531"/><circle cx="872" cy="560" r="12" fill="#ffc531"/>` + `</g><path d="M600 790L${600 + 195 * trace} ${790 - 195 * trace}" stroke="#fff" stroke-width="8" stroke-dasharray="4 20" stroke-linecap="round"/>` : '') + ecrit(t, C.p1 + 4, .4, 850, 675, 58, 'la Lune', '#ffc531');
  const bulB = mot('b1', 2.5), bulG = mot('g1', 2.42), sort = 1 - li(t, Q42 + .75, .15);
  return classe(t, { ecran, prof: PROF(t, { v, x: 90, y: 560, k: 1.75, yeux: t > C.p2 ? 'malin' : 'points', bd: main2(t, v) }),
    devant: t > C.b2 - .1 ? '' : gros(842, 1040, reb(t, bulB) * sort, bul(610, 900, 410, 130, '1 000 000 !', 850, 1090)) + gros(500, 1040, reb(t, bulG) * sort, bul(270, 900, 310, 130, '10 000 !', 520, 1090)) + croix(815, 965, reb(t, C.p2 + .95) * sort) + croix(425, 965, reb(t, C.p2 + 1.05) * sort),
    etat: (i) => {
      if (choc) { const w = i === 0 ? vx('b2', t) : 0; return { yeux: 'ronds', b: 'oh', v: i === 0 ? w : undefined, dy: -w * 30 - 60 * Math.sin(li(t, C.b2, .3) * 3.14), r: Math.sin(t * 30 + i) * 1.5 }; }
      if (d) return { yeux: 'ronds', b: 'oh', dy: -40 * Math.sin(li(t, Q42, .3) * 3.14) };
      if (i === 2 && t > C.b1 && t < C.g1) return { yeux: 'rire', b: 'rire', v: Math.max(.15, b), dy: -b * 24, r: Math.sin(t * 20) * 2 * b, mains: `<g transform="rotate(${Math.sin(t * 10) * 10} 200 280)">${bras('M200 284Q256 250 252 170', E3.haut, 252, 156, E3.peau)}</g>` };
      if (i === 1 && t > C.g1 && t < C.p2) return { yeux: t < C.g1 + 1.3 ? 'doute' : 'points', b: 'sourire', v: g, dy: -g * 20, r: -3 * g };
      return { yeux: t > 3 && t < C.b1 ? 'ronds' : t > C.g1 && i === 2 ? 'doute' : 'points', b: t > C.g1 && t < C.p2 && i === 2 ? 'plat' : 'sourire' };
    } });
};
// Pliage vu de côté : la moitié droite bascule par-dessus la gauche.
const PLI = [[mot('n1', 5.6), mot('n1', 6.52)], [mot('n1', 7.7), mot('n1', 8.28)], [mot('n1', 9.1), mot('n1', 9.75)]], DIX = mot('n1', 11), CM = mot('n1', 12.36);
const couches = (x, y, w, n, e) => Array.from({ length: n }, (_, i) => `<rect x="${x.toFixed(1)}" y="${(y - (i + 1) * e).toFixed(1)}" width="${w.toFixed(1)}" height="${e}" rx="${Math.min(12, e / 2)}" fill="${i % 2 ? '#eef3fb' : '#fff'}" ${o(5)}/>`).join('');
const pile = (t) => {
  const Y = 1448, ep = 46; let k = 0; PLI.forEach(([a], i) => { if (t >= a) k = i + 1; });
  if (t >= DIX - .1) { const u = io(li(t, DIX - .1, CM - DIX)), h = mix(8 * ep, 640, u), n = Math.round(mix(8, 40, u)); return couches(470, Y, 140, n, h / n)
    + (t > CM - .1 ? `<g opacity="${li(t, CM - .1, .2)}">${l(`M660 ${Y}V${Y - 640}M640 ${Y}H680M640 ${Y - 640}H680`, 9, '#e5322d')}</g>` + gros(560, 740, reb(t, CM), colle(560, 735, '10 cm', 74, '#fff', 3)) : ''); }
  const W0 = 860, W = W0 / 2 ** k, n = 2 ** k, fin = W0 / 2 ** k;
  if (!k) return couches(540 - W0 / 2, Y, W0, 1, ep);
  const [a, b] = PLI[k - 1], u = io(li(t, a, b - a)), np = n / 2, Wp = W * 2; // avant : np couches sur Wp
  const cx = mix(540 + W / 2, 540, 0); const x0 = mix(540 - Wp / 2, 540 - W / 2, eo(li(t, b, .3)));
  if (u >= 1) return couches(x0, Y, W, n, ep) + gros(540, Y - n * ep - 80, reb(t, b), colle(540, Y - n * ep - 90, '× 2', 62));
  const px = x0 + W, py = Y - np * ep;
  return couches(x0, Y, W, np, ep) + `<g transform="rotate(${(-180 * u).toFixed(1)} ${px} ${py})">${couches(px, Y, W, np, ep)}</g>`;
};
const scB = (t) => {
  const col = [[440, 1, 2, PLI[0][1]], [560, 2, 4, PLI[1][1]], [680, 3, 8, PLI[2][1]]], tb = t >= PLI[0][0] - .3, n10 = Math.round(mix(3, 10, li(t, DIX - .1, CM - DIX)));
  const ecran = !tb ? cr(540, 400, 66, 'Épaisseur d’une feuille', '#cfe8dd') + gros(540, 500, reb(t, mot('n1', 1.52)), cr(540, 520, 130, '0,1 mm', '#ffc531')) + ecrit(t, mot('n1', 4.2), .7, 540, 598, 62, 'à chaque pli : × 2')
    : cr(112, 400, 58, 'Plis', '#cfe8dd', 'start') + cr(112, 490, 58, 'Épaisseurs', '#cfe8dd', 'start') + col.map(([x, a, b, q]) => t >= q - .5 ? cr(x, 400, 66, a) + gros(x, 470, reb(t, q), cr(x, 492, 72, b, '#ffc531')) : '').join('') + (t >= DIX - .1 ? cr(775, 400, 66, '…') + cr(775, 490, 66, '…') + cr(895, 400, 66, n10) + cr(895, 492, 72, 2 ** n10 > 999 ? '1 024' : 2 ** n10, '#ffc531') : '') + ecrit(t, CM - .35, .5, 540, 590, 68, '1 024 × 0,1 mm ≈ 10 cm');
  const haut = t >= DIX ? 1 : 0;
  return mur() + fan + tab(60, 290, 960, 350, ecran) + place(-30, 985 + Math.sin(t * 2.6) * 5, 1.42, perso({ ...E1, yeux: haut ? 'ronds' : cligne(t) ? 'ferme' : 'points', bouche: haut ? 'oh' : 'sourire' })) + place(742, 985 + Math.sin(t * 2.6 + 2) * 5, 1.42, perso({ ...E2, yeux: haut ? 'ronds' : cligne(t, 1) ? 'ferme' : 'points', bouche: haut ? 'oh' : 'sourire' })) + table(1450) + pile(t);
};
const degr = `<linearGradient id="ciel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc4fa"/><stop offset="1" stop-color="#e2f4ff"/></linearGradient><linearGradient id="nuit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b4fa8"/><stop offset="1" stop-color="#8f8fe0"/></linearGradient>`;
const etoiles = (t) => Array.from({ length: 46 }, (_, i) => `<circle cx="${(i * 263) % 1300 - 110}" cy="${(i * 419) % 1900 - 60}" r="${(3 + (i % 3) * 2 + Math.sin(t * 4 + i) * 1.2).toFixed(1)}" fill="${i % 5 ? '#fff' : '#ffe27a'}"/>`).join('');
const nuage = (x, y, k) => place(x, y, k, `<path d="M-120 30Q-160 30-160-4T-116-38Q-104-92-46-88T34-62Q92-84 114-34Q160-34 160 0T118 30Z" fill="#fff" ${o(6)}/>`);
const casque = `<circle cx="130" cy="112" r="140" fill="#cfe9ff" fill-opacity=".28" ${o(7)}/><path d="M52 40Q84 4 128-4" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/>`;
const pilot = (t, c) => perso({ ...E3, yeux: 'ronds', bouche: c ? 'rire' : 'oh', plus: c ? casque : '', mains: deuxBras(E3.haut, E3.peau, .8 + Math.sin(t * 12) * .2) });
const tour = (x, y, w, bas, ph) => { const e = 26, d = ph % (2 * e); return `<rect x="${x - w / 2}" y="${y}" width="${w}" height="${bas - y}" fill="#fff"/>${Array.from({ length: Math.ceil((bas - y) / e) }, (_, i) => { const Y = y + i * e + d; return Y < bas ? l(`M${x - w / 2 + 4} ${Y.toFixed(1)}H${x + w / 2 - 4}`, 4, '#b9c8e2') : ''; }).join('')}<rect x="${x - w / 2}" y="${y}" width="${w}" height="${bas - y}" fill="none" ${o(6)}/>`; };
const scC = (t) => {
  const h = 640 * eo(li(t, T.C + .1, 1.6)), u = io(li(t, T.esp, 1.5)), s = u * 3200, top = mix(1500 - h, 960, u), x = mix(330, 540, u), v20 = mot('n2', 1.04), v30 = mot('n2', 4.92);
  const imm = `<rect x="600" y="${1500 - 585}" width="330" height="585" fill="#ff9d7a" ${o(7)}/><rect x="860" y="${1503 - 585}" width="67" height="582" ${OMB}/>${Array.from({ length: 150 }, (_, i) => `<rect x="${626 + (i % 5) * 60}" y="${1500 - 572 + (i / 5 | 0) * 18.9}" width="38" height="10" rx="3" fill="${(i * 7) % 11 < 3 ? '#ffe27a' : '#fff'}" stroke="${N}" stroke-width="2.5"/>`).join('')}`;
  return degr + `<rect x="-500" y="-500" width="2100" height="3000" fill="url(#ciel)"/><rect x="-500" y="-500" width="2100" height="3000" fill="url(#nuit)" opacity="${u.toFixed(2)}"/>${u > .5 ? `<g opacity="${((u - .5) * 2).toFixed(2)}">${etoiles(t)}</g>` : ''}`
    + (u < 1 ? place(0, s, 1, `<circle cx="880" cy="610" r="80" fill="#ffc531" ${o(6)}/>` + nuage(180 + t * 6, 640, .8) + nuage(760 - t * 5, 1010, .7) + nuage(420, -300, 1.1) + nuage(860, -900, 1.3) + nuage(160, -1500, 1.2) + `<rect x="-500" y="1500" width="2100" height="900" fill="#8fd18b"/>${l('M-500 1500H1600', 7)}` + imm) : '')
    + (u > .55 ? `<ellipse cx="540" cy="${mix(2700, 2330, (u - .55) / .45)}" rx="1500" ry="900" fill="#5fb3f2" ${o(8)}/><path d="M-120 ${mix(2100, 1730, (u - .55) / .45)}q160-90 330-60t120 130q-180 90-430 20z" fill="#8fd18b"/><path d="M760 ${mix(2060, 1690, (u - .55) / .45)}q200-20 330 90l-60 120q-230-20-300-90z" fill="#8fd18b"/>` : '')
    + tour(x, top, 120, u > .3 ? 2300 : 1503, (h + s) * .5) + place(x - 130 * .85, top - 292 + Math.sin(t * 9) * 5, .85, pilot(t, u > .6))
    + (t < T.esp + .4 ? pilule(400, '20 plis', t > v20 ? '≈ 100 m' : '= ?', reb(t, T.C + .2) * (1 - li(t, T.esp + .2, .2))) : pilule(400, '30 plis', t > v30 ? '≈ 100 km' : '= ?', reb(t, T.esp + .42)))
    + (t > mot('n2', 2.1) && t < T.esp ? gros(765, 860, reb(t, mot('n2', 2.8)), colle(765, 850, '30 étages', 54, '#fff', 3)) : '') ;
};
const L0 = [270, 1330], LU = [.5, -.866], LG = 620, pt = (f) => [L0[0] + LU[0] * LG * f, L0[1] + LU[1] * LG * f];
const scL = (t) => {
  const d0 = mot('n3', 3.7), d1 = mot('n3', 4.95), fr = t < d0 ? .572 * eo(li(t, T.L + .1, 1.6)) : mix(.572, 1.144, io(li(t, d0, d1 - d0))), [x, y] = pt(fr), pass = fr > 1.0, m = [L0[0] + LU[0] * LG + 150, L0[1] + LU[1] * LG + 70], q = pt(.572);
  const a = pt(0), dx = .866 * 34, dy = .5 * 34;
  return degr + `<rect x="-500" y="-500" width="2100" height="3000" fill="url(#nuit)"/>${etoiles(t)}`
    + `<path d="M${a[0] - dx} ${a[1] - dy}L${x - dx} ${y - dy}L${x + dx} ${y + dy}L${a[0] + dx} ${a[1] + dy}Z" fill="#fff" ${o(6)}/>${Array.from({ length: Math.floor(fr * LG / 22) }, (_, i) => { const p = pt((i + .5) * 22 / LG); return l(`M${p[0] - dx + 4} ${p[1] - dy + 2}L${p[0] + dx - 4} ${p[1] + dy - 2}`, 3.5, '#b9c8e2'); }).join('')}`
    + (t > mot('n3', 1.9) ? l(`M${q[0] - 60} ${q[1] - 35}L${q[0] + 60} ${q[1] + 35}`, 12, '#e5322d') + gros(255, 960, reb(t, mot('n3', 2.2)), colle(255, 960, '57 %', 64, '#fff', -3)) : '')
    + place(L0[0] - 90, L0[1] + 190, 1, `<circle r="262" fill="#5fb3f2" ${o(8)}/><path d="M-190-120q90-90 170-60t20 110q-60 90-150 60t-40-110zM40 40q120-60 180 0t-60 150q-110 10-130-50t10-100z" fill="#8fd18b" ${o(5)}/>`) + place(L0[0] - 90 - 195, L0[1] + 190 - 215, 1.5, YE[pass ? 'rire' : 'points'] + BO[pass ? 'rire' : 'sourire'])
    + lune(m[0], m[1] + Math.sin(t * 2) * 5, 104, pass ? 'ronds' : 'points', pass ? 'oh' : 'sourire')
    + colle(m[0] - 10, m[1] + 178, 'Lune : 384 000 km', 42, '#fff', 2)
    + `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(30) scale(.62) translate(-130 -344)">${pilot(t, true)}</g>` + conf(t, d1)
    + pilule(400, t < d0 + .3 ? '41 plis' : '42 plis', t < d0 + .3 ? '220 000 km' : t < d1 - .1 ? '× 2 …' : '440 000 km', t < d0 + .3 ? reb(t, T.L + .2) : reb(t, d0 + .3));
};
const F5 = mot('b3', 1.44), F6 = mot('b3', 2.4), F7 = mot('b3', 3.36), MO7 = mot('b3', 4.24);
const scF = (t) => {
  const v = vx('b3', t), n = t >= F7 ? 7 : t >= F6 ? 6 : t >= F5 ? 5 : Math.min(4, Math.floor(li(t, C.b3 + .1, F5 - C.b3 - .1) * 5)), w = 190 * .78 ** n, h = 8 + n * 7, dur = t >= F7 && t < MO7, tr = dur ? Math.sin(t * 60) * 5 : 0, rouge = t >= F6 ? li(t, F6, F7 - F6 + .3) * .5 : 0;
  const feuille = place(130 + tr, 268, 1, `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="5" fill="#fff" ${o(5)}/>${Array.from({ length: Math.min(5, n) }, (_, i) => l(`M${-w / 2 + 4} ${-h / 2 + (i + 1) * h / (Math.min(5, n) + 1)}H${w / 2 - 4}`, 2.5, '#a9b8d0')).join('')}`), mx = w / 2 + 14;
  const numero = n >= 5 ? gros(610, 1000, reb(t, n === 7 ? F7 : n === 6 ? F6 : F5, .25), `<circle cx="610" cy="1010" r="82" fill="${n === 7 ? '#ff7f4d' : '#ffc531'}" ${o(7)}/><text x="610" y="1048" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="110" fill="${N}">${n}</text>`) : '';
  return classe(t, { ecran: cr(540, 420, 80, 'Objectif : 42 plis', '#ffc531'), prof: PROF(t, { x: 90, y: 560, k: 1.75, yeux: 'malin' }), devant: numero,
    etat: (i) => i !== 2 ? { yeux: t >= F7 ? 'rire' : 'points', b: t >= F7 ? 'rire' : 'sourire' } : { yeux: dur ? 'ferme' : t >= MO7 ? 'ronds' : 'points', b: 'sourire', v, r: tr * .4, dy: dur ? 8 : 0,
      plus: (rouge ? `<path d="M130 60C192 60 228 80 228 122C230 176 190 206 130 206S30 176 32 122C32 80 68 60 130 60Z" fill="#e5322d" opacity="${(rouge * (dur ? .6 : .35)).toFixed(2)}"/>` : '') + (t >= F7 ? [0, .5].map((q, j) => { const u = (t * 1.6 + q) % 1; return `<path d="M${j ? 250 : 8} ${60 + u * 70}q-11 17 0 21q11-4 0-21z" fill="#8fd0ff" ${o(3)} opacity="${(1 - u).toFixed(2)}"/>`; }).join('') : ''),
      mains: bras(`M58 300Q50 270 ${130 - mx + tr} 270`, E3.haut, 130 - mx + tr, 268, E3.peau) + bras(`M202 300Q210 270 ${130 + mx + tr} 270`, E3.haut, 130 + mx + tr, 268, E3.peau) + feuille } });
};
const scP = (t) => {
  const v = vx('p3', t), dit = mot('p3', 1.52), m = eo(li(t, T.P, .35));
  return `<rect x="-500" y="-500" width="2100" height="3000" fill="#ffc531"/><g transform="rotate(${t * 22} 540 1000)">${Array.from({ length: 14 }, (_, i) => `<path d="M540 1000L${540 + 2200 * Math.cos(i * .4488)} ${1000 + 2200 * Math.sin(i * .4488)}L${540 + 2200 * Math.cos(i * .4488 + .22)} ${1000 + 2200 * Math.sin(i * .4488 + .22)}Z" fill="${t > dit ? '#ff7f4d' : '#ffdc7d'}"/>`).join('')}</g>`
    + PROF(t, { v, x: 540 - 130 * 3.2, y: mix(1900, 560, m) - v * 30, k: 3.2, yeux: 'malin', r: t < dit ? Math.sin(t * 24) * 2 * v : 0, bd: bras('M200 290Q190 262 160 262', '#4f74c9', 152, 262, P[1]) + bras('M60 290Q70 262 100 262', '#4f74c9', 108, 262, P[1]) }) + table(1470) + gros(540, 430, reb(t, dit + .1), colle(540, 430, '42 − 7 = 35', 92, '#fff', -3));
};
const scG = (t) => classe(t, { ecran: cr(540, 420, 82, 'Et toi, tu bloques') + cr(540, 515, 82, 'à combien de plis ?', '#ffc531'),
  prof: PROF(t, { x: 90, y: 590, k: 1.6, bd: doigt(t, 1) }),
  devant: gros(745, 720, reb(t, mot('n4', 1.84)), `<g transform="rotate(${(-3 + Math.sin(t * 6) * 2).toFixed(2)} 745 720)"><rect x="515" y="630" width="470" height="180" rx="34" fill="#ffc531" ${o(7)}/><text x="750" y="705" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="56" fill="${N}">Essaie et dis-le</text><text x="750" y="772" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="56" fill="${N}">en commentaire</text></g>`),
  etat: (i) => { const e = [E1, E2, E3][i], u = Math.floor(t * 1.6 + i) % 4, w = 130 * .72 ** u; return { yeux: i === 1 ? 'rire' : 'points', b: i === 1 ? 'rire' : 'sourire', dy: Math.sin(t * 5 + i) * 4, mains: bras(`M58 300Q50 270 ${116 - w / 2} 270`, e.haut, 116 - w / 2, 268, e.peau) + bras(`M202 300Q210 270 ${144 + w / 2} 270`, e.haut, 144 + w / 2, 268, e.peau) + papier(w, 16 + u * 9, 130, 268) }; } });
const PLANS = [[0, scA, 480, 800, 1.12, 520, 860, 1.03], [C.b1 - .05, scA, 790, 1140, 1.36, 790, 1140, 1.44], [C.g1 - .02, scA, 600, 1130, 1.16, 600, 1130, 1.2], [C.p2, scA, 540, 960, 1.02, 540, 960, 1.02], [Q42, scA, 560, 760, 1.14, 560, 760, 1.2], [C.b2, scA, 240, 1200, 1.75, 240, 1200, 1.9],
  [T.B, scB, 540, 960, 1, 540, 960, 1.03], [T.C, scC, 540, 960, 1, 540, 960, 1], [T.L, scL, 540, 960, 1, 540, 960, 1], [T.F, scF, 790, 1190, 1.55, 800, 1190, 1.62], [F7, scF, 800, 1190, 1.72, 800, 1190, 1.8], [MO7, scF, 760, 1190, 1.5, 760, 1190, 1.55], [T.P, scP, 540, 960, 1, 540, 960, 1.05], [T.G, scG, 540, 960, 1, 540, 960, 1.04]];
const SECOUSSES = [[Q42, .5, 24], [CM, .3, 10], [mot('n3', 4.95), .4, 16], [F7, .5, 8], [mot('p3', 1.52), .5, 22]], RIDEAUX = [T.B, T.C, T.L, T.F, T.P, T.G], ECLATS = [Q42, mot('p3', 1.52)], GEL = null, CACHE = [[C.b1 - .05, C.p2], [C.b2, T.B], [T.F, T.P]];
