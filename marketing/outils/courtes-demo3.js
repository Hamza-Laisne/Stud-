// Astuces 71 à 82 : 6 en maths, 6 en physique-chimie. Même méthode que courtes-demo2.js : tout est calé sur les mots de la voix.
// Règles : la question reste en haut, une étape à la fois, chaque calcul est écrit, vraies fractions, ce qui se simplifie est barré.
const { video, FRCSS, fr } = require('./courtes-demo2');
const J = (t) => `<b class="jn2">${t}</b>`, z = (t, ok = 0) => (ok ? t : `<span class="z">${t}</span>`), svg = (w, h, c) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" stroke="#0A0F1E" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" style="display:block;overflow:visible">${c}</svg>`;
const tx = (x, y, t, s = 56, a = 'middle') => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="${a}" stroke="none" fill="#0A0F1E" font-weight="800" style="font-family:var(--font-display);letter-spacing:-.03em">${t}</text>`;
const Y = '#FFC42E', G = '#EDEDF1';
const css = FRCSS + `.z{opacity:0}.eq{white-space:nowrap}.eq.q{font-size:96px;letter-spacing:-.03em}.eq.k{font-size:92px;letter-spacing:-.03em}.eq.k2{font-size:78px;letter-spacing:-.03em}.eq.xs{font-size:56px;letter-spacing:-.02em}.eq.g{font-size:150px}.eq.k.res{font-size:92px}.nb{white-space:nowrap}
.bc{display:flex;border:6px solid var(--ink);border-radius:24px;overflow:hidden;background:#fff;height:130px;box-shadow:8px 8px 0 var(--ink)}.bc i{flex:1;border-right:5px solid var(--ink)}.bc i:last-child{border:0}.bc .p{background:var(--yellow)}.bc b{display:grid;place-items:center;font:800 56px/1 var(--font-display);letter-spacing:-.03em;border-right:5px solid var(--ink);padding-bottom:6px}.bc b:last-child{border:0}.bc .v{background:repeating-linear-gradient(45deg,#fff 0 12px,#E3E4EA 12px 24px)}.tx s,.nb s,.eq s{text-decoration:line-through;text-decoration-thickness:.09em;text-decoration-color:#D93A2B;color:#8A8D9B}.nb.p{font-size:72px}.tx.n{font-size:50px}`;
// Outils communs ajoutés à chaque scène : p = poser avec un son, suite = un même endroit qui change d'état, q = la question du haut
const S = (f) => (o) => { const { son } = o, colle = (h, c) => (/^eq/.test(c) ? h.replace(/(\([^()<>]*\)|[A-Za-z0-9]+)((?:[²³⁴₂₃₄]|<sup>[^<]*<\/sup>)[A-Za-z]*)/g, '<span>$1$2</span>') : h), vu = (h, c, ...a) => o.vu(colle(h, c), c, ...a);
  const p = (h, c, x, y, a, b, s = 'pop', v = 1) => { vu(h, c, x, y, a, b); if (s) son(a, s, .75, v); };
  const suite = (l, c, x, y, b) => l.forEach(([t, h, s], i) => { vu(h, c + (i ? ' fx' : ''), x, y, t, l[i + 1] ? l[i + 1][0] : b); if (s !== 0) son(t, s || 'pop', .75, 1 + i * .06); });
  return f({ ...o, p, suite, q: (l, b) => suite(l.map((e) => [e[0], e[1], e[2] ?? 0]), 'eq q', 80, 588, b) }); };
const V = (num, titre, sait, der, sc, o = {}) => video(num, titre, sait, S(der), S(sc), { pause: 1.3, rep: 1130, ...o, css: css + (o.css || '') });
const fin = (h, mot, n = 1, c = 'eq g', y = 790) => ({ E, p }) => p(h, c, 80, y, E(4, mot, n) - .1);

/* ---------- 71 ---------- */
const bar = (n, k, w = 640) => `<div class="bc" style="width:${w}px">${Array.from({ length: n }, (_, i) => `<i${i < k ? ' class="p"' : ''}></i>`).join('')}</div>`;
/* ---------- 72 ---------- */
const pizza = (coupe, n = []) => svg(260, 260, `<circle cx="130" cy="130" r="122" fill="${Y}"/>${coupe ? '<path d="M130 8V252"/>' : ''}${n.map((v, i) => tx(i ? 190 : 70, 152, v, 72)).join('')}`);
/* ---------- 73 ---------- */
const PAS = 56, thermo = (min, max) => svg(240, (max - min) * PAS + 90, `<rect x="150" y="6" width="64" height="${(max - min) * PAS + 78}" rx="32" fill="#fff"/>${Array.from({ length: max - min + 1 }, (_, i) => { const y = 45 + i * PAS, v = max - i; return `<path d="M150 ${y}h${v % 5 ? 24 : 40}" stroke-width="5"/>${tx(128, y + 15, String(v).replace('-', '−'), v === 0 ? 48 : 42, 'end')}`; }).join('')}`);
const fleche = svg(120, 70, `<path d="M6 35 48 6V22H112V48H48V64Z" fill="${Y}" stroke-width="6"/>`);
/* ---------- 74 ---------- */
const prix = (l) => `<div class="bc" style="width:${l.reduce((a, b) => a + b[0], 0) * 7.2}px">${l.map(([v, t, c]) => `<b class="${c}" style="width:${v * 7.2}px;font-size:${v < 10 ? 0 : v < 30 ? 40 : 60}px">${t}</b>`).join('')}</div>`;
/* ---------- 75 ---------- */
const rect = ({ ad, a = '', b = '', c = '', ang, gras }) => svg(620, 430, `<path d="M70 30V380H560Z" fill="#fff"/>${gras ? '<path d="M70 30V380H560" stroke="#FFC42E" stroke-width="16"/><path d="M70 30V380H560" stroke-width="4"/>' : ''}${ad ? `<path d="M70 328H122V380H70Z" ${ad > 1 ? `fill="${Y}"` : ''}/>` : ''}${ang ? `<path d="M468 380A92 92 0 0 1 485 326L560 380Z" fill="${Y}"/>` : ''}${tx(36, 225, a, 64)}${tx(300, 445, b, 64)}${tx(372, 178, c, 64)}`);
const thal = ({ par, a = '', b = '', c = '', d = '' }) => { const P = (t, s) => [360 + s * 250 * t, 24 + 380 * t]; const [mx, my] = P(1 / 3, -1), [nx] = P(1 / 3, 1);
  return svg(760, 430, `<path d="M360 24 110 404H610Z" fill="#fff"/>${par ? `<path d="M${mx} ${my}H${nx}M110 404H610" stroke="${Y}" stroke-width="22"/>` : ''}<path d="M${mx} ${my}H${nx}M110 404H610"/>${tx(286, 92, a, 60)}${tx(434, 92, c, 60)}${b ? `<path d="M286 6 26 401" stroke-width="5"/><path d="M272 -3 300 15M12 392 40 410" stroke-width="5"/>` + tx(110, 200, b, 64) : ''}${d ? `<path d="M434 6 694 401" stroke-width="5"/><path d="M448 -3 420 15M708 392 680 410" stroke-width="5"/>` + tx(612, 200, d, 64) : ''}`); };
/* ---------- 76 ---------- */
const carre = (n, { coupe, a = 0, b = 0, c = 0, d = 0, f = {} }) => { const X = 370, W = 560, m = 70, ce = (x, y, w, h, t, on, s = 72) => `<rect x="${m + x}" y="${m + y}" width="${w}" height="${h}" fill="${on ? Y : '#fff'}" stroke-width="6"/>${t ? tx(m + x + w / 2, m + y + h / 2 + s * .33, t, s) : ''}`;
  return svg(640, 640, (coupe ? ce(0, 0, X, X, a && 'x²', f.a, 110) + ce(X, 0, W - X, X, b && `${n}x`, f.b) + ce(0, X, X, W - X, c && `${n}x`, f.c) + ce(X, X, W - X, W - X, d, f.d, String(d).length > 3 ? 54 : 72) : `<rect x="${m}" y="${m}" width="${W}" height="${W}" fill="#fff"/>`) + `<rect x="${m}" y="${m}" width="${W}" height="${W}"/>` + tx(m + X / 2, 48, 'x', 60) + tx(m + X + (W - X) / 2, 48, n, 60) + (coupe ? '' : tx(m + X + 8, 46, '+', 52)) + tx(34, m + X / 2 + 18, 'x', 60) + tx(34, m + X + (W - X) / 2 + 20, n, 60)); };
/* ---------- 78 ---------- */
const cube = (s, eau = 0, t = '') => { const k = s * .36, h = s * eau; return svg(s + k + 10, s + k + 10, `<path d="M5 ${k + 5}h${s}v${s}h${-s}z" fill="#fff"/>${eau ? `<path d="M5 ${k + 5 + s - h}h${s}v${h}h${-s}z" fill="${Y}" stroke="none"/><path d="M${s + 5} ${k + 5 + s - h}l${k} ${-k}v${h}l${-k} ${k}z" fill="#E9AE17" stroke="none"/><path d="M5 ${k + 5 + s - h}h${s}l${k} ${-k}" stroke-width="5"/>` : ''}<path d="M5 ${k + 5}h${s}v${s}h${-s}zM5 ${k + 5}l${k} ${-k}h${s}l${-k} ${k}M${s + k + 5} 5v${s}l${-k} ${k}"/>${t ? tx(5 + s / 2, k + 5 + s / 2 + 20, t, 60) : ''}`); };
/* ---------- 79 ---------- */
const bo = (x, y, t) => { const [r, f, c] = { C: [34, '#0A0F1E', '#fff'], H: [25, '#fff', '#0A0F1E'], O: [33, '#F2705B', '#0A0F1E'] }[t]; return `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke-width="5"/><text x="${x}" y="${y + r * .36}" font-size="${r}" text-anchor="middle" stroke="none" fill="${c}" font-weight="800" style="font-family:var(--font-display)">${t}</text>`; };
const MOL = { CH4: svg(140, 140, bo(28, 28, 'H') + bo(112, 28, 'H') + bo(28, 112, 'H') + bo(112, 112, 'H') + bo(70, 70, 'C')), O2: svg(126, 76, bo(38, 38, 'O') + bo(90, 38, 'O')), CO2: svg(180, 76, bo(38, 38, 'O') + bo(142, 38, 'O') + bo(90, 38, 'C')), H2O: svg(130, 96, bo(28, 66, 'H') + bo(102, 66, 'H') + bo(65, 38, 'O')), H2: svg(96, 60, bo(30, 30, 'H') + bo(68, 30, 'H')), H2O2: svg(190, 100, bo(28, 70, 'H') + bo(162, 30, 'H') + bo(70, 50, 'O') + bo(120, 50, 'O')) };
const atome = (t) => svg(80, 80, bo(40, 40, t));
/* ---------- 80 ---------- */
const sac = (n, fl) => svg(420, 440, `<path d="M-40 330Q190 262 460 330" stroke-width="8"/><path d="M130 130V96a58 58 0 0 1 116 0V130" /><rect x="86" y="122" width="204" height="180" rx="34" fill="${Y}"/><rect x="122" y="216" width="132" height="86" rx="16" fill="#fff"/>${tx(188, 194, n, 56)}${fl ? `<path d="M360 ${140}v${fl}M332 ${140 + fl - 30}l28 32 28-32" stroke-width="13"/>` : ''}`);
/* ---------- 81 ---------- */
const paquet = (t, u = '1 mole') => svg(230, 210, `<path d="M8 60 40 12H190L222 60V202H8Z" fill="#fff"/><path d="M8 60H222" /><path d="M9 62H221V201H9Z" fill="${Y}"/>${tx(115, 122, t, 58)}${tx(115, 176, u, 40)}`);
/* ---------- 82 ---------- */
const onde = (n, { a, b, t = '', y = 40, croix } = {}) => { const W = 750, T = W / (n + .5), x = (k) => 20 + (k + .25) * T, pts = []; for (let i = 0; i <= 240; i++) { const X = 20 + W * i / 240; pts.push(`${i ? 'L' : 'M'}${X.toFixed(1)} ${(240 - 110 * Math.cos(2 * Math.PI * (X - x(0)) / T)).toFixed(1)}`); }
  return svg(920, 400, `<path d="M20 60V380M20 240H900" stroke-width="5"/><path d="M886 226 902 240 886 254M6 74 20 58 34 74" stroke-width="5"/><path d="${pts.join('')}" stroke-width="10" stroke="#3A5BFF"/>${tx(905, 218, 'temps', 40, 'end')}${a !== undefined ? `<path d="M${x(a)} ${y + 24}V${b % 1 ? 130 : 130}M${x(b)} ${y + 24}V${b % 1 ? 350 : 130}" stroke-width="4" stroke-dasharray="4 12"/><path d="M${x(a) + 4} ${y + 40}H${x(b) - 4}M${x(a) + 22} ${y + 24}L${x(a) + 4} ${y + 40}L${x(a) + 22} ${y + 56}M${x(b) - 22} ${y + 24}L${x(b) - 4} ${y + 40}L${x(b) - 22} ${y + 56}" stroke-width="8"${croix ? ' stroke="#D93A2B"' : ''}/>` + tx(Math.max((x(a) + x(b)) / 2, 90), y + 8, t, 50) : ''}`); };

exports.DEMO3 = {
  '71-additionner-fractions': V('71', 'Additionner <em>deux fractions.</em>', 'Tu sais additionner <em>deux fractions&nbsp;!</em>', fin(`${fr(1, 2)} + ${fr(1, 5)} = ?`, 'un', 2),
    ({ E, X, Z, R, F, cap, p, suite, q }) => {
      const ligne = (y, l, b) => { suite(l.map(([t, n, k]) => [t, bar(n, k)]), '', 80, y, b); suite(l.map(([t, n, k]) => [t, fr(k, n), 0]), 'eq k2', 770, y - 28, b); };
      const conv = (a, b, m, t, f) => { const s = (i, j, k) => `${fr(a, b)} ${z('=', i)} ${z(fr(`${a} × ${J(m)}`, `${b} × ${J(m)}`), i)} ${z('=', k)} ${z(fr(a * m, b * m), k)}`; suite([[t[0], s(0)], [t[1], s(1)], [t[2], s(1, 1, 1)]], 'eq k', 80, 1215, f); };
      const somme = (a, b, c, d, t, f) => { const s = (i) => `${fr(a, d)} + ${fr(b, d)} ${z('=', i)} ${z(`<span class="jn2">${fr(c, d)}</span>`, i)}`; suite([[t[0], s(0)], [t[1], s(1), 'ding']], 'eq k', 80, 1215, f); };
      const g = X - .15, c5 = E(0, 'cinq'), Q = (a, b, c) => `${a} + ${b} = ${c}`;
      q([[E(0, 'par') - .05, Q(fr(1, 2), fr(1, 3), '?')], [c5, Q(fr(1, 2), fr(1, 3), `<span class="jn2">${fr(5, 6)}</span>`)]], g);
      ligne(850, [[E(0, 'un'), 2, 1], [E(0, 'sixièmes'), 6, 3]], g); ligne(1030, [[E(0, 'un', 2), 3, 1], [E(0, 'sixièmes', 2), 6, 2]], g);
      p('parts différentes', 'tx p', 80, 1240, E(0, "n'ont") - .05, E(0, 'cherche') - .2);
      const t6 = E(0, 'six'), f6 = E(0, 'un', 4) - .1; suite([[E(0, 'deux', 2) - .1, 'Table de 2&nbsp;: 2, 4, 6', 'pop'], [t6, `Table de 2&nbsp;: 2, 4, ${J(6)}`, 'pop']], 'eq xs', 80, 1240, f6); suite([[E(0, 'trois') - .1, 'Table de 3&nbsp;: 3, 6'], [t6, `Table de 3&nbsp;: 3, ${J(6)}`, 0]], 'eq xs', 80, 1340, f6);
      conv(1, 2, 3, [E(0, 'un', 4), E(0, 'multiplie'), E(0, 'trois', 3)], E(0, 'un', 5) - .1); conv(1, 3, 2, [E(0, 'un', 5), E(0, 'multiplie', 2), E(0, 'deux', 4)], E(0, 'maintenant') - .1);
      p('parts de même taille', 'tx p', 80, 1240, E(0, 'maintenant'), E(0, 'trois', 4) - .15); somme(3, 2, 5, 6, [E(0, 'trois', 4), c5], g);
      cap('Un cas plus rapide', X, E(1, 'par') - .15); const h = Z - .15, c8 = E(1, 'cinq');
      q([[E(1, 'par') - .05, Q(fr(1, 4), fr(3, 8), '?')], [c8, Q(fr(1, 4), fr(3, 8), `<span class="jn2">${fr(5, 8)}</span>`)]], h);
      ligne(850, [[E(1, 'un', 2), 4, 1], [E(1, 'huitièmes', 2), 8, 2]], h); ligne(1030, [[E(1, 'trois'), 8, 3]], h);
      p(`8 = 4 × 2`, 'tx', 80, 1230, E(1, 'huit'), E(1, 'donc') - .1); p(`on change seulement ${fr(1, 4)}`, 'eq xs', 80, 1240, E(1, 'donc'), E(1, 'on', 2) - .15);
      conv(1, 4, 2, [E(1, 'on', 2) - .05, E(1, 'multiplie'), E(1, 'deux', 3)], E(1, 'deux', 4) - .12); somme(2, 3, 5, 8, [E(1, 'deux', 4), c8], h);
      cap('<em>À toi&nbsp;!</em>', Z, R - .1); p(Q(fr(2, 3), fr(1, 6), '?'), 'eq g', 80, 800, E(2, 'deux') - .1, R - .1);
      const f = F - .1; q([[R, Q(fr(2, 3), fr(1, 6), '?')], [E(3, 'cinq'), Q(fr(2, 3), fr(1, 6), `<span class="jn2">${fr(5, 6)}</span>`), 'ding']], f); ligne(850, [[R + .15, 3, 2], [E(3, 'sixièmes', 2), 6, 4]], f); ligne(1030, [[R + .3, 6, 1]], f);
      conv(2, 3, 2, [E(3, 'deux'), E(3, "c'est"), E(3, 'quatre')], E(3, 'et') - .1); somme(4, 1, 5, 6, [E(3, 'et'), E(3, 'sixième') + .2], f);
    }),

  '72-diviser-fraction': V('72', 'Diviser <em>par une fraction.</em>', 'Tu sais diviser <em>par une fraction&nbsp;!</em>', fin(`${fr(2, 3)} ÷ ${fr(1, 4)} = ?`, 'deux'),
    ({ E, X, Z, R, F, cap, p, suite, q }) => {
      const g = E(0, 'par', 3) - .15, six = E(0, 'six'), dp = E(0, 'demi-pizzas');
      cap('Pourquoi ça marche&nbsp;?', E(0, "d'abord") - .05, g);
      [0, 1, 2].forEach((i) => suite([[E(0, 'trois') + i * .12, pizza(0)], [dp + .1, pizza(1), i ? 0 : 'whoosh'], [dp + .35 + i * .34, pizza(1, [i * 2 + 1, i * 2 + 2])]], '', 80 + i * 300, 750, g));
      p('6 demi-pizzas', 'tx p', 80, 1050, six, E(0, 'donc') - .1, 'ding');
      const e = (i, j, k) => `3 ÷ ${j === 2 ? J(fr(1, 2)) : fr(1, 2)} ${z('=', i)} ${z(`3 × ${j === 2 ? J(2) : 2}`, i)} ${z('= 6', k)}`;
      suite([[E(0, 'trois', 2), e(0)], [E(0, 'trois', 3), e(1)], [E(0, 'deux') + .25, e(1, 0, 1), 0], [E(0, 'retourné') - .1, e(1, 2, 1)]], 'eq m2', 80, 1060, g);
      suite([[E(0, 'retourné'), 'On retourne la fraction'], [E(0, 'multiplié') - .1, 'On retourne et on multiplie']], 'tx r2', 80, 1330, g);
      // Même déroulé partout : la ligne avec ×, puis le calcul du haut, puis celui du bas
      const produit = (a, b, c, d, y, t, f, s = 'eq k') => { const n = `${a} × ${c}`, m = `${b} × ${d}`, A = a * c, B = b * d, L = (i, j, k, l) => `${fr(z(n, i), z(m, k))} ${z('=', j)} ${fr(z(A, j), z(B, l), j ? '' : 'z')}`;
        suite([[t[0], L(1, 0, 0, 0)], [t[1], L(1, 1, 0, 0)], [t[2], L(1, 1, 1, 0)], [t[3], L(1, 1, 1, 1)]], s, 80, y, f); };
      const h = X - .15, fi = E(0, 'huitièmes'); const Q = (x, r) => `${x} = ${r}`, D = `${fr(3, 4)} ÷ ${fr(2, 5)}`;
      q([[g + .15, Q(D, '?')], [E(0, 'quinze', 2) + .1, Q(D, `<span class="jn2">${fr(15, 8)}</span>`), 'ding']], h);
      const k1 = E(0, 'garde') - .1, k2 = E(0, 'fois', 2), k3 = E(0, 'cinq'), l = (o, f, c) => `${o === 1 ? J(fr(3, 4)) : fr(3, 4)} ${z(o === 2 ? J('×') : '×', o > 1)} ${z(o === 3 ? J(fr(5, 2)) : fr(5, 2), o > 2)}`;
      suite([[k1, l(1)], [k2, l(2)], [k3, l(3)]], 'eq m2', 80, 835, h); const no = (t, a, b) => p(t, 'tx r2', 80, 1115, a, b, 0); no('on garde la première', k1, E(0, 'on', 4) - .1); no('÷ devient ×', E(0, 'remplace'), E(0, 'et', 2) - .1); no('on retourne la deuxième', E(0, 'retourne'), E(0, 'en') - .1);
      produit(3, 4, 5, 2, 1190, [E(0, 'trois', 5), E(0, 'quinze'), E(0, 'quatre'), E(0, 'huit')], h, 'eq m2');
      const Z1 = Z - .15; cap('Par un nombre entier&nbsp;?', X, E(1, 'par', 2) - .15); const D2 = `${fr(2, 3)} ÷ 4`;
      q([[E(1, 'par', 2) - .05, Q(D2, '?')], [E(1, 'sixième'), Q(D2, `<span class="jn2">${fr(1, 6)}</span>`), 'ding']], Z1);
      const a4 = (i, j) => `4 = ${z(fr(4, 1), i)} ${z('→', j)} ${z(J(fr(1, 4)), j)}`; suite([[E(1, 'quatre', 2), a4(0)], [E(1, 'quatre', 3), a4(1)], [E(1, 'un', 3), a4(1, 1)]], 'eq k', 80, 830, Z1);
      const li = (i, j, k, m) => `${fr(2, 3)} × ${fr(1, 4)} ${z('=', i)} ${fr(z('2 × 1', i), z('3 × 4', k), i ? '' : 'z')} ${z('=', i)} ${fr(z(2, i), z(12, m), i ? '' : 'z')}`;
      suite([[E(1, 'deux', 2), li(0)], [E(1, 'haut'), li(1)], [E(1, 'trois'), li(1, 1, 1)], [E(1, 'douze'), li(1, 1, 1, 1)]], 'eq k', 80, 1045, Z1);
      const si = (i, j) => `${fr(2, 12)} ${z('=', i)} ${z(fr('2 ÷ 2', '12 ÷ 2'), i)} ${z('=', j)} ${z(J(fr(1, 6)), j)}`; suite([[E(1, 'deux', 4), si(0)], [E(1, 'simplifie'), si(1)], [E(1, 'un', 5), si(1, 1)]], 'eq k', 80, 1260, Z1);
      const D3 = `${fr(1, 2)} ÷ ${fr(3, 5)}`; cap('<em>À toi&nbsp;!</em>', Z, R - .1); p(Q(D3, '?'), 'eq g', 80, 800, E(2, 'un') - .1, R - .1);
      const f = F - .1; q([[R, Q(D3, '?')], [E(3, 'cinq'), Q(D3, `<span class="jn2">${fr(5, 6)}</span>`), 'ding']], f); const u = E(3, 'un'), c = (i) => `${fr(1, 2)} ${z('×', i)} ${z(J(fr(5, 3)), i)}`; suite([[u, c(0)], [E(3, 'fois'), c(1)]], 'eq m2', 80, 835, f); produit(1, 2, 5, 3, 1120, [E(3, 'tiers'), E(3, 'tiers') + .3, E(3, 'tiers') + .6, E(3, 'tiers') + .9], f, 'eq m2');
    }, { ex: ["d'abord"], pause: 1.7, css: '.eq.m2{font-size:112px}' }),

  '73-signes-moins': V('73', 'Moins, moins&nbsp;: <em>ça fait quoi&nbsp;?</em>', 'Tu sais lire <em>les&nbsp;signes moins&nbsp;!</em>', fin('−8 − (−3) = ?', 'moins', 2, 'tx g', 800),
    ({ E, el, son, X, Z, R, F, cap, caps, p, suite }) => {
      const T = (min, max, de, a, t0, t1, b) => { const y = (v) => 760 + 45 + (max - v) * PAS - 35; p(thermo(min, max), '', 640, 760, t0, b, 0); el(fleche, '', [[t0 + .15, .3, { x: 872, y: y(de) }], [t1, .8, { y: y(a) }], [b, .15, { o: 0 }]]); son(t1, 'whoosh', .7, a > de ? 1.4 : .9); };
      const po = E(0, 'pourquoi') - .05, g = po - .1, h8 = E(0, 'huit');
      caps([[E(0, 'par') - .05, '5 − (−3) = ?'], [h8 + .1, '5 − (−3) = <em>8</em>'], [po, 'Pourquoi&nbsp;?']], X);
      const j = (a) => `5 ${a ? J('− (−') : '− (−'}3)`; suite([[E(0, 'cinq'), j(0)], [E(0, 'deux'), j(1)]], 'tx', 80, 800, g); p('− − devient +', 'tx r', 80, 975, E(0, 'plus', 2) - .1, g);
      suite([[E(0, 'cinq', 2), '5 + 3'], [h8, `5 + 3 = ${J(8)}`, 'ding']], 'tx', 80, 1120, g); T(0, 10, 5, 8, E(0, 'cinq', 2), E(0, 'plus', 3), g);
      const de = E(0, 'dette'), en = E(0, "l'enlève"), k = X - .15; p('une dette', 'tx p', 80, 790, de, k, 0); suite([[de + .1, '<span>−3 €</span>'], [en, '<span><s>−3 €</s></span>', 'whoosh']], 'nb', 80, 910, k); p('on te l’enlève', 'tx r', 560, 990, en, k, 0);
      p('tu as', 'tx p', 80, 1300, E(0, 'tu') - .05, k, 0); p('<span>+3 €</span>', 'nb jn', 330, 1230, E(0, 'trois', 4), k, 'ding');
      const m = Z - .15, d = E(1, 'dix'); caps([[X, 'Et s’ils ne se suivent pas&nbsp;?', 74], [E(1, 'par') - .05, '−4 − 6 = ?'], [d, '−4 − 6 = <em>−10</em>']], Z);
      suite([[E(1, 'moins'), '− 4 − 6'], [E(1, 'nombre'), `− ${J(4)} − 6`]], 'tx', 80, 800, m); p('4 est entre les deux', 'tx r', 80, 975, E(1, 'nombre') + .1, m); p('rien ne change', 'tx r', 80, 1060, E(1, 'rien'), m, 0);
      T(-11, 0, -4, -10, E(1, 'part') - .1, E(1, 'descend'), m); p('on descend de 6', 'tx r', 80, 1200, E(1, 'descend'), m, 0); p('<span>−10</span>', 'nb m jn', 80, 1290, d - .1, m, 'ding');
      cap('<em>À toi&nbsp;!</em>', Z, R - .1); p('−2 − (−7) = ?', 'tx g', 80, 830, E(2, 'moins') - .1, R - .1);
      const f = F - .1; caps([[R, '−2 − (−7) = ?'], [E(3, 'cinq'), '−2 − (−7) = <em>5</em>']], F); son(E(3, 'cinq'), 'ding', .8, 1);
      suite([[R + .15, '−2 − (−7)'], [E(3, 'deux'), `−2 ${J('− (−')}7)`]], 'tx', 80, 800, f); p('− − devient +', 'tx r', 80, 975, E(3, 'suivent'), f); suite([[E(3, 'moins'), '−2 + 7'], [E(3, 'sept') + .35, `−2 + 7 = ${J(5)}`]], 'tx', 80, 1120, f); T(-3, 7, -2, 5, E(3, 'moins'), E(3, 'plus'), f);
    }, { pause: 1.6, css: '.tx.g{font-size:150px}.tx .jn2{background:var(--yellow);border-radius:.14em;padding:0 .08em .05em;font-weight:800}' }),

  '74-nouveau-prix': V('74', 'Calculer un prix <em>en une seule opération.</em>', 'Tu sais calculer <em>un&nbsp;nouveau prix&nbsp;!</em>', fin('80 € − 30&nbsp;% = ?', 'quatre-vingts', 1, 'tx', 820),
    ({ E, X, Z, R, F, caps, cap, p, suite }) => {
      const conv = (n, d, y, t, b) => { const l = (i, j) => `${n}&nbsp;% ${z('=', i)} ${z(fr(n, 100), i)} ${z('=', j)} ${z(J(d), j)}`; suite([[t[0], l(0)], [t[1], l(1)], [t[2], l(1, 1)]], 'eq k', 80, y, b); };
      const calc = (a, b2, r, y, t, b) => { const l = (i) => `${a} × ${b2} ${z('=', i)} ${z(J(r), i)}`; suite([[t[0], l(0)], [t[1], l(1), 'ding']], 'eq k', 80, y, b); };
      const au = E(0, 'et') - .05, g = au - .1;
      caps([[E(0, 'par') - .05, '45 € − 20&nbsp;% = ?'], [E(0, 'trente-six'), '45 € − 20&nbsp;% = <em>36 €</em>', 82], [au, 'Et pour augmenter&nbsp;?']], X);
      suite([[E(0, 'prix', 2) - .1, prix([[100, '100&nbsp;%', 'p']])], [E(0, 'vingt', 2), prix([[80, '', 'p'], [20, '−20&nbsp;%', 'v']]), 'whoosh'], [E(0, 'quatre-vingts'), prix([[80, '80&nbsp;%', 'p'], [20, '−20&nbsp;%', 'v']])]], '', 80, 780, g);
      conv(80, '0,8', 985, [E(0, 'quatre-vingts', 2), E(0, "c'est", 2), E(0, 'huit')], g); calc('45 €', '0,8', '36 €', 1250, [E(0, 'quarante-cinq', 2), E(0, 'trente-six')], g);
      const k = X - .15; suite([[E(0, 'cent', 7), prix([[100, '100&nbsp;%', 'p']])], [E(0, 'vingt', 4), prix([[100, '100&nbsp;%', 'p'], [20, '+20&nbsp;%', 'p']])]], '', 80, 780, k); conv(120, '1,2', 985, [E(0, 'cent', 8), E(0, 'on', 2) - .1, E(0, 'on', 2) + .3], k); p('On multiplie par 1,2', 'tx p', 80, 1260, E(0, 'multiplie'), k);
      const h = Z - .15; caps([[X, 'Attention aux petits&nbsp;%'], [E(1, 'par') - .05, '60 € − 5&nbsp;% = ?'], [E(1, 'cinquante-sept'), '60 € − 5&nbsp;% = <em>57 €</em>']], Z);
      suite([[E(1, 'cent', 2), prix([[100, '100&nbsp;%', 'p']])], [E(1, 'cinq', 2), prix([[95, '', 'p'], [5, '', 'v']]), 'whoosh'], [E(1, 'quatre-vingt-quinze'), prix([[95, '95&nbsp;%', 'p'], [5, '', 'v']])]], '', 80, 780, h); p('−5&nbsp;%', 'tx n', 830, 820, E(1, 'cinq', 2), h, 0);
      conv(95, '0,95', 985, [E(1, 'quatre-vingt-quinze') + .2, E(1, 'on') - .1, E(1, 'on') + .3], h); calc('60 €', '0,95', '57 €', 1250, [E(1, 'par', 2), E(1, 'cinquante-sept')], h); p('<s>× 0,5</s> &nbsp;ce serait 50&nbsp;%', 'tx r', 80, 1410, E(1, 'pas'), h, 'whoosh');
      cap('<em>À toi&nbsp;!</em>', Z, R - .1); p('30 € + 20&nbsp;% = ?', 'tx', 80, 840, E(2, 'trente') - .1, R - .1);
      const f = F - .1; caps([[R, '30 € + 20&nbsp;% = ?'], [E(3, 'trente-six'), '30 € + 20&nbsp;% = <em>36 €</em>', 82]], F); p(prix([[100, '100&nbsp;%', 'p'], [20, '+20&nbsp;%', 'p']]), '', 80, 780, R + .15, f); conv(120, '1,2', 985, [R + .4, R + .7, R + 1], f); calc('30 €', '1,2', '36 €', 1250, [E(3, 'trente'), E(3, 'deux') + .35], f);
    }),

  '75-pythagore-thales': V('75', 'Pythagore <em>ou&nbsp;Thalès&nbsp;?</em>', 'Tu sais choisir <em>le&nbsp;bon théorème&nbsp;!</em>', ({ E, p }) => { const t = E(4, 'tu', 2) - .1, s = (d, c) => svg(400, 400, `<rect x="20" y="20" width="360" height="360" fill="#fff"/>${d ? '<path d="M20 20 380 380"/>' + tx(248, 184, '?', 90) : ''}${c ? tx(-24, 222, 'côté', 0) + '<path d="M20 380H380" stroke="#FFC42E" stroke-width="18"/><path d="M20 380H380" stroke-width="5"/>' : ''}`); p(s(0, 0), '', 260, 760, t, E(4, 'diagonale')); p(s(1, 0), 'fx', 260, 760, E(4, 'diagonale')); p('Pythagore ou Thalès&nbsp;?', 'tx p', 80, 1200, E(4, 'pythagore') - .05); },
    ({ E, X, Z, R, F, caps, cap, p, suite }) => {
      const g = E(0, 'deux', 2) - .15, py = E(0, "c'est") - .05, th = E(0, "c'est", 3) - .05;
      caps([[E(0, 'regarde') - .05, 'Regarde la figure'], [E(0, 'un') - .05, 'Un angle droit&nbsp;?'], [py, 'Angle droit&nbsp;: <em>Pythagore</em>', 80], [g + .1, 'Des droites parallèles&nbsp;?', 80], [th, 'Parallèles&nbsp;: <em>Thalès</em>']], X);
      const r = (o) => rect({ ad: 2, ...o }); suite([[E(0, 'regarde'), rect({}), 0], [E(0, 'droit'), r({})], [E(0, 'longueurs'), r({ gras: 1 })], [E(0, 'six'), r({ a: 6 })], [E(0, 'huit'), r({ a: 6, b: 8 })], [E(0, 'dix', 2), r({ a: 6, b: 8, c: 10 }), 'ding']], '', 110, 720, g);
      const eg = (a, r, x, y, t, u) => suite([[t, `${a} ${z('=')} ${z(r)}`], [u, `${a} = ${r}`]], 'eq k2', x, y, g); eg('6²', '36', 80, 1200, E(0, 'six', 2), E(0, 'trente-six')); eg('8²', '64', 540, 1200, E(0, 'huit', 2), E(0, 'soixante-quatre')); eg('36 + 64', '100', 80, 1310, E(0, 'additionne'), E(0, 'cent')); eg('√100', J('10'), 80, 1420, E(0, 'racine'), E(0, 'dix'));
      const k = X - .15, T = (o) => thal(o); suite([[g + .15, T({})], [E(0, 'parallèles') - .1, T({ par: 1 })], [E(0, 'deux', 3), T({ par: 1, a: 2 })], [E(0, 'six', 3), T({ par: 1, a: 2, b: 6 })], [E(0, 'trois', 2), T({ par: 1, a: 2, b: 6, c: 3 })], [E(0, 'neuf'), T({ par: 1, a: 2, b: 6, c: 3, d: 9 }), 'ding']], '', 110, 740, k);
      p('6 ÷ 2 = 3', 'tx p', 80, 1200, E(0, 'grand', 2), k); p(`3 fois plus grand`, 'tx n', 520, 1232, E(0, 'trois'), k, 0); p(`3 × 3 = ${z('9')}`, 'eq k2', 80, 1330, E(0, 'trois', 3), E(0, 'neuf')); p(`3 × 3 = ${J(9)}`, 'eq k2 fx', 80, 1330, E(0, 'neuf'), k, 0);
      const h = Z - .15; caps([[X, 'Une longueur et un angle&nbsp;?', 78], [E(1, 'alors') - .05, 'Ni l’un, ni l’autre'], [E(1, "c'est") - .05, 'C’est la <em>trigonométrie</em>', 84]], Z);
      suite([[E(1, 'un'), rect({ ad: 2 })], [E(1, 'seule'), rect({ ad: 2, b: 5 })], [E(1, 'angle', 2), rect({ ad: 2, b: 5, ang: 1 })]], '', 110, 720, h); [['cosinus', 80], ['sinus', 410], ['tangente', 670]].forEach(([m, x], i) => p(`<span>${m}</span>`, 'nb p jn', x, 1230, E(1, m) - .05, h, 'pop', 1 + i * .1));
      cap('<em>À toi&nbsp;!</em>', Z, R - .1); suite([[E(2, 'un'), svg(760, 430, '<path d="M360 24 110 404H610Z" fill="#fff"/>')], [E(2, 'parallèle'), thal({})], [E(2, 'longueur'), thal({ a: '3', c: '?', b: '9', d: '12' })]], '', 110, 730, R - .1); p('Pythagore ou Thalès&nbsp;?', 'tx p', 80, 1190, E(2, 'pythagore') - .05, R - .1);
      const f = F - .1; cap('<em>Thalès</em>', E(3, 'thalès') - .05, f); p(thal({ a: '3', c: '?', b: '9', d: '12' }), '', 110, 730, R, E(3, 'droites')); p(thal({ par: 1, a: '3', c: '?', b: '9', d: '12' }), 'fx', 110, 730, E(3, 'droites'), f, 'ding'); p('droites parallèles', 'tx p', 80, 1210, E(3, 'droites'), f, 0);
    }, { ex: ['regarde'], pause: 1.7, rep: 1330, css: '.nb.p{font-size:58px;height:112px}' }),

  '76-developper-carre': V('76', 'Développer un carré <em>sans rien oublier.</em>', 'Tu sais développer <em>un&nbsp;carré&nbsp;!</em>', fin('(x − 2)² = ?', 'x', 1, 'tx g', 800),
    ({ E, X, Z, R, F, caps, cap, p, suite }) => {
      const g = X - .15, C = (o) => carre(3, { coupe: 1, ...o }), xx = E(0, 'x', 3), r1 = E(0, 'trois', 5), r2 = E(0, 'trois', 6), n9 = E(0, 'neuf'), ou = E(0, 'eux') - .05, do_ = E(0, 'donc');
      caps([[E(0, 'par') - .05, '(x + 3)² = ?'], [E(0, 'neuf', 2) + .1, '(x + 3)² = <em>x² + 6x + 9</em>', 78]], X);
      const a = { a: 1 }, d3 = '3 × 3'; suite([[E(0, 'dessine'), carre(3, {})], [E(0, 'découpe-le') + .2, C({}), 'whoosh'], [xx, C({ ...a, f: { a: 1 } })], [E(0, 'trois', 3), C({ ...a, d: d3, f: { a: 1, d: 1 } })], [n9, C({ ...a, d: 9, f: { a: 1, d: 1 } })], [r1, C({ ...a, b: 1, d: 9, f: { a: 1, b: 1, d: 1 } })], [r2, C({ ...a, b: 1, c: 1, d: 9, f: { a: 1, b: 1, c: 1, d: 1 } })], [ou, C({ ...a, b: 1, c: 1, d: 9, f: { b: 1, c: 1 } }), 'whoosh'], [do_, C({ ...a, b: 1, c: 1, d: 9, f: { a: 1, b: 1, c: 1, d: 1 } }), 0]], '', 130, 720, g);
      p('à ne pas oublier&nbsp;!', 'tx r2', 80, 1410, ou, E(0, 'trois', 7) - .1, 0); suite([[E(0, 'trois', 7), `3x + 3x ${z('=')} ${z('6x')}`], [E(0, 'six'), `3x + 3x = ${J('6x')}`]], 'eq k', 80, 1395, do_ - .1);
      suite([[E(0, 'x', 9), `x² ${z('+ 6x + 9')}`], [E(0, 'six', 2), `x² + 6x ${z('+ 9')}`], [E(0, 'neuf', 2), 'x² + 6x + 9', 'ding']], 'eq k', 80, 1395, g);
      const h = Z - .15, L = (y, l, note, t, tn) => { suite(l, 'eq k', 80, y, h); }; caps([[X, 'Et avec un moins&nbsp;?'], [E(1, 'par') - .05, '(x − 5)² = ?'], [E(1, 'vingt-cinq', 3) + .1, '(x − 5)² = <em>x² − 10x + 25</em>', 74]], Z);
      p('x²', 'eq k', 80, 760, E(1, 'x', 2), h); suite([[E(1, 'deux'), `2 × x × 5 ${z('= 10x')}`], [E(1, 'dix'), '2 × x × 5 = 10x']], 'eq k', 80, 900, h); p('avec un moins&nbsp;: −10x', 'tx r', 80, 1012, E(1, 'moins', 3) - .05, h);
      suite([[E(1, 'moins', 4), `(−5) × (−5) ${z('= +25')}`], [E(1, 'plus', 2), '(−5) × (−5) = +25']], 'eq k', 80, 1130, h);
      suite([[E(1, 'x', 5), `x² ${z('− 10x + 25')}`], [E(1, 'moins', 6), `x² − 10x ${z('+ 25')}`], [E(1, 'plus', 3), 'x² − 10x + 25', 'ding']], 'eq k res', 86, 1310, h);
      cap('<em>À toi&nbsp;!</em>', Z, R - .1); p('(x + 4)² = ?', 'tx g', 80, 820, E(2, 'x') - .1, R - .1);
      const f = F - .1, D = (o) => carre(4, { coupe: 1, ...o }); caps([[R, '(x + 4)² = ?'], [E(3, 'seize'), '(x + 4)² = <em>x² + 8x + 16</em>', 78]], F); suite([[R + .1, D({}), 0], [E(3, 'x'), D({ a: 1, f: { a: 1 } })], [E(3, 'huit'), D({ a: 1, b: 1, c: 1, f: { a: 1, b: 1, c: 1 } })], [E(3, 'seize'), D({ a: 1, b: 1, c: 1, d: 16, f: { a: 1, b: 1, c: 1, d: 1 } }), 'ding']], '', 130, 720, f); p(`4x + 4x = 8x`, 'eq k', 80, 1395, E(3, 'huit'), f, 0);
    }, { pause: 1.8 }),

  '77-puissances-dix': V('77', 'Calculer avec <em>les puissances de&nbsp;10.</em>', 'Tu sais calculer <em>avec les puissances&nbsp;!</em>', fin(`${fr('10³', '10⁵')} = ?`, 'dix', 2),
    ({ E, X, Z, R, F, caps, cap, p, suite, q }) => {
      const s = (n) => `10<sup>${n}</sup>`, dv = E(0, 'et') - .05, g = dv - .1, rg = (n, y, t, b) => { for (let i = 0; i < n; i++) p('<span>10</span>', 'nb p', 80 + i * 170, y, t + i * .16, b, 'pop', 1 + i * .08); };
      caps([[E(0, 'par') - .05, `${s(3)} × ${s(4)} = ?`], [E(0, 'dix', 7) + .1, `${s(3)} × ${s(4)} = <em>${s(7)}</em>`]], dv);
      p(s(3), 'eq k', 780, 760, E(0, 'dix', 4), g, 0); rg(3, 755, E(0, 'trois', 3) - .05, g); p(s(4), 'eq k', 780, 935, E(0, 'dix', 6), g, 0); rg(4, 930, E(0, 'quatre', 3) - .05, g);
      p('3 + 4 = 7 fois le nombre 10', 'tx r', 80, 1110, E(0, 'en') + .1, g); p(`${s(3)} × ${s(4)} = ${J(s(7))}`, 'eq k', 80, 1210, E(0, 'dix', 7), g, 'ding'); p('On multiplie&nbsp;: on additionne<br>les exposants', 'tx r', 80, 1350, E(0, 'multiplie'), g);
      const k = X - .15; q([[dv, `${fr(s(5), s(2))} = ?`], [E(0, 'dix', 11), `${fr(s(5), s(2))} = ${J(s(3))}`]], k);
      const d = Array(5).fill('10').join(' × '), b0 = '<s>10</s>', dd = `<s>10</s> × <s>10</s> × ${J(10)} × ${J(10)} × ${J(10)}`, ba = E(0, 'barre'), re = E(0, 'reste') - .1;
      suite([[E(0, 'cinq', 2), fr(d, z('10 × 10'))], [E(0, 'deux', 2), fr(d, '10 × 10')], [ba, fr(`${b0} × ${b0} × 10 × 10 × 10`, `${b0} × ${b0}`), 'whoosh'], [re, fr(dd, `${b0} × ${b0}`)]], 'eq k', 80, 860, k);
      p(`il en reste 3&nbsp;: &nbsp;${J(s(3))}`, 'eq k2', 80, 1130, E(0, 'dix', 11) - .3, k, 'ding'); p('On divise&nbsp;: on soustrait<br>les exposants&nbsp;: 5 − 2 = 3', 'tx r', 80, 1290, E(0, 'soustrait') - .1, k);
      const h = Z - .15; caps([[X, 'Avec un plus, ça ne marche pas', 66], [E(1, 'par') - .05, `${s(2)} + ${s(3)} = ?`], [E(1, 'cent', 2), `${s(2)} + ${s(3)} = <em>1&nbsp;100</em>`]], Z);
      p(`${s(2)} = 100`, 'eq k', 80, 790, E(1, 'chaque') - .1, h); p(`${s(3)} = 1&nbsp;000`, 'eq k', 80, 920, E(1, 'nombre') + .1, h); suite([[E(1, 'cent'), `100 ${z('+ 1&nbsp;000')} ${z('= 1&nbsp;100')}`], [E(1, 'mille'), `100 + 1&nbsp;000 ${z('= 1&nbsp;100')}`], [E(1, 'mille', 2), `100 + 1&nbsp;000 = ${J('1&nbsp;100')}`]], 'eq k', 80, 1080, h); p(`<s>${s(5)}</s> &nbsp;ce serait 100&nbsp;000`, 'tx r', 80, 1280, E(1, 'ce'), h, 'whoosh');
      cap('<em>À toi&nbsp;!</em>', Z, R - .1); p(`${s(6)} × ${s('−2')} = ?`, 'eq', 80, 830, E(2, 'dix') - .1, R - .1);
      const f = F - .1; caps([[R, `${s(6)} × ${s('−2')} = ?`], [E(3, 'dix'), `${s(6)} × ${s('−2')} = <em>${s(4)}</em>`]], F); p('On additionne les exposants', 'tx r', 80, 790, E(3, 'six') - .1, f); suite([[E(3, 'six'), `6 + (−2) ${z('= 4')}`], [E(3, 'quatre', 2), `6 + (−2) = ${J(4)}`]], 'eq', 80, 900, f); p(`${s(6)} × ${s('−2')} = ${J(s(4))}`, 'eq k', 80, 1130, E(3, 'quatre', 2) + .35, f, 'ding');
    }, { pause: 1.6, css: '.nb.p{width:140px;padding:0 0 10px;font-size:68px}' }),

  '78-volumes': V('78', 'Des cm³ aux litres, <em>sans se tromper.</em>', 'Tu sais passer <em>des cm³ aux litres&nbsp;!</em>', ({ E, p }) => { p(svg(560, 330, `<path d="M20 110H420V310H20Z" fill="${Y}"/><path d="M20 110 100 30H500L420 110ZM500 30V230L420 310" fill="#fff"/><path d="M420 110V310"/>` + tx(220, 375, '20 cm', 54) + tx(516, 300, '10 cm', 54, 'start') + tx(520, 140, '10 cm', 54, 'start')), '', 80, 750, E(4, 'boîte') - .1); p('Combien de litres&nbsp;?', 'tx p', 80, 1190, E(4, 'combien') - .05); },
    ({ E, X, Z, R, F, caps, cap, p, suite }) => {
      const a = E(0, 'par') - .05, g = a - .1; caps([[E(0, 'retiens') - .05, 'Retiens une chose'], [a, '250 cm³ = ? L'], [E(0, 'zéro'), '250 cm³ = <em>0,25 L</em>']], X);
      p(cube(110, 1), '', 90, 770, E(0, 'un'), g, 0); suite([[E(0, 'un'), `1 cm³ ${z('= 1 mL')}`], [E(0, 'un', 2), `1 cm³ = ${J('1 mL')}`]], 'eq k', 330, 800, g); p(cube(230, 1), '', 90, 1010, E(0, 'un', 3), g, 0); suite([[E(0, 'un', 3), `1 L ${z('= 1&nbsp;000 mL')}`], [E(0, 'mille'), `1 L = ${J('1&nbsp;000 mL')}`]], 'eq k2', 440, 1130, g);
      const calc = (a1, op, r, y, t, b, u = 'L') => suite([[t[0], `${a1} ${z(op)} ${z('=')} ${z(`${r} ${u}`)}`], [t[1], `${a1} ${op} ${z('=')} ${z(`${r} ${u}`)}`], [t[2], `${a1} ${op} = ${J(`${r} ${u}`)}`, 'ding']], 'eq k2', 80, y, b);
      const cu = (e, t, tt, b, n = '1 L') => { suite([[t, cube(260, 0)], [tt, cube(260, e)]], '', 90, 1130, b); p(n, 'tx p', 500, 1290, t, b, 0); };
      const k = X - .15; suite([[E(0, 'deux'), `250 cm³ ${z('= 250 mL')}`], [E(0, 'deux', 2), '250 cm³ = 250 mL']], 'eq k2', 80, 770, k); calc('250', '÷ 1&nbsp;000', '0,25', 930, [E(0, 'on') - .1, E(0, 'mille', 2), E(0, 'zéro')], k); cu(.25, E(0, 'avoir'), E(0, 'zéro') + .2, k);
      const h = Z - .15, b = E(1, 'par') - .05; caps([[X, 'Et avec des m³&nbsp;?'], [b, '0,5 m³ = ? L'], [E(1, 'cinq', 2), '0,5 m³ = <em>500 L</em>']], Z);
      p(cube(420, 1), '', 90, 740, E(1, 'grand') - .3, b - .1); suite([[E(1, 'un'), `1 m³ ${z('= 1&nbsp;000 L')}`], [E(1, 'mille'), `1 m³ = ${J('1&nbsp;000 L')}`]], 'eq k', 80, 1360, b - .1);
      calc('0,5', '× 1&nbsp;000', '500', 790, [E(1, 'zéro'), E(1, 'multiplie'), E(1, 'cinq', 2)], h); suite([[E(1, 'cette') - .1, cube(340, 0)], [E(1, 'cinq', 2) + .1, cube(340, .5)]], '', 90, 960, h); p('1 m³', 'tx p', 600, 1160, E(1, 'cette') - .1, h, 0);
      cap('<em>À toi&nbsp;!</em>', Z, R - .1); p('750 cm³', 'tx g', 80, 800, E(2, 'sept') - .1, R - .1); p('en litres&nbsp;?', 'tx', 80, 1010, E(2, 'en') - .05, R - .1);
      const f = F - .1; caps([[R, '750 cm³ = ? L'], [E(3, 'zéro'), '750 cm³ = <em>0,75 L</em>']], F); p('750 cm³ = 750 mL', 'eq k2', 80, 770, R + .15, f); calc('750', '÷ 1&nbsp;000', '0,75', 930, [E(3, 'sept'), E(3, 'divisé'), E(3, 'mille') + .4], f); cu(.75, R + .3, E(3, 'zéro') + .2, f);
    }, { ex: ['retiens'], rep: 1330, pause: 1.5 }),

  '79-equilibrer-equation': V('79', 'Équilibrer <em>une équation chimique.</em>', 'Tu sais équilibrer <em>une équation&nbsp;!</em>', fin('N₂ + H₂ → NH₃', 'n', 1, 'tx', 820),
    ({ E, X, Z, R, F, caps, cap, p, suite, vu }) => {
      const a = E(0, 'par') - .05, g = a - .1, k = X - .15; caps([[E(0, 'il') - .05, 'Autant d’atomes des 2 côtés', 72], [a, 'Combustion du méthane', 82], [E(0, "c'est", 2), 'C’est <em>équilibré&nbsp;!</em>']], X);
      const c2 = [E(0, 'il') + .4, E(0, 'côtés')]; p('<span>gauche</span>', 'nb m', 80, 800, c2[0], g); p('=', 'tx', 480, 830, c2[1], g, 0); p('<span>droite</span>', 'nb m', 600, 800, c2[1] - .1, g); const ga = E(0, 'garde'); p(atome('C'), '', 80, 1110, ga - .1, g, 0); p(atome('H'), '', 200, 1110, ga, g, 0); p('puis', 'tx p', 330, 1100, E(0, "l'oxygène") - .1, g, 0); p(atome('O'), '', 530, 1110, E(0, "l'oxygène"), g); p('à la fin', 'tx p', 640, 1100, E(0, 'pour', 2), g, 0);
      const eq = (o, h) => `CH₄ + ${o ? (o > 1 ? J(2) : '2') : z(2)} O₂ → CO₂ + ${h ? (h > 1 ? J(2) : '2') : z(2)} H₂O`, d1 = E(0, 'deux', 3), d2 = E(0, 'deux', 9);
      suite([[E(0, 'combustion') - .1, eq(0, 0)], [d1, eq(0, 2)], [E(0, "l'oxygène", 2), eq(0, 1), 0], [d2, eq(2, 1)]], 'eq xs c', 80, 745, k);
      const m = E(0, 'combustion') + .3; vu(MOL.CH4, '', 80, 860, m, k); vu(MOL.O2, '', 285, 850, m + .1, k); vu(MOL.CO2, '', 520, 885, m + .2, k); vu(MOL.H2O, '', 775, 835, m + .3, k); p(MOL.H2O, '', 775, 945, d1 + .1, k, 0); p(MOL.O2, '', 285, 945, d2 + .1, k, 0);
      const tab = (y, at, t0, G, D, ok, b) => { p(atome(at), '', 80, y + 8, t0, b, 0); suite(G, 'eq k2', 330, y, b); suite(D, 'eq k2', 600, y, b); p('✓', 'rond ok', 830, y, ok, b, 'ding'); };
      p('gauche', 'tx n', 285, 1065, m + .4, k, 0); p('droite', 'tx n', 570, 1065, m + .4, k, 0);
      tab(1140, 'C', E(0, 'carbone') - .1, [[E(0, 'un'), '1']], [[E(0, 'un', 2), '1']], E(0, "c'est"), k);
      tab(1262, 'H', E(0, "l'hydrogène"), [[E(0, 'quatre'), '4']], [[E(0, 'deux', 2), '2'], [E(0, 'quatre', 2), J(4)]], E(0, 'quatre', 2) + .3, k);
      tab(1384, 'O', E(0, "l'oxygène", 2), [[E(0, 'deux', 8), '2'], [d2 + .3, J(4)]], [[E(0, 'deux', 5), '2'], [E(0, 'deux', 7), '2 + 2'], [E(0, 'quatre', 3), '4']], E(0, "c'est", 2) - .05, k);
      const h = Z - .15, on = E(1, 'on') - .05; caps([[X, 'L’erreur à éviter'], [on, 'On change <em>le nombre devant</em>', 76]], Z); const h1 = E(1, 'h', 2);
      p('H₂O', 'tx g', 80, 780, X + .15, on - .1, 0); p(MOL.H2O, 'gros', 560, 800, X + .3, on - .1, 0); p('de l’eau', 'tx n', 760, 850, h1, on - .1, 0);
      p('H₂O<sub><b class="rg">2</b></sub>', 'tx g', 80, 1060, E(1, 'h'), on - .1); p(MOL.H2O2, '', 560, 1090, E(1, 'h') + .2, on - .1, 0); p('✗ &nbsp;ce n’est plus de l’eau', 'tx r2', 80, 1290, E(1, 'ce'), E(1, "c'est") - .05, 'whoosh'); p('✗ &nbsp;c’est de l’eau oxygénée', 'tx r2', 80, 1290, E(1, "c'est"), on - .1, 0);
      p(`${J(2)} H₂O`, 'eq', 80, 830, E(1, 'change'), h); p(MOL.H2O, '', 80, 1080, E(1, 'nombre'), h, 0); p(MOL.H2O, '', 260, 1080, E(1, 'nombre') + .15, h, 0); p('2 molécules d’eau', 'tx n', 80, 1220, E(1, 'nombre') + .2, h, 0);
      cap('<em>À toi&nbsp;!</em> Équilibre', Z, R - .1); p('H₂ + O₂ → H₂O', 'tx', 80, 850, E(2, 'h') - .1, R - .1);
      const f = F - .1, n = E(3, 'quatre'), qe = (i, j) => `${i ? J(2) : z(2)} H₂ + O₂ → ${j ? J(2) : z(2)} H₂O`; suite([[R + .05, qe(0, 0)], [E(3, 'deux'), qe(1, 0)], [E(3, 'deux', 4), qe(1, 1), 'ding']], 'eq k2', 80, 730, f); cap('Réponse', R, f);
      vu(MOL.H2, '', 90, 870, R + .2, f); vu(MOL.O2, '', 285, 890, R + .3, f); vu(MOL.H2O, '', 590, 850, R + .4, f); p(MOL.H2, '', 90, 955, E(3, 'deux') + .1, f, 0); p(MOL.H2O, '', 590, 955, E(3, 'deux', 4) + .1, f, 0);
      p('gauche', 'tx n', 285, 1090, R + .4, f, 0); p('droite', 'tx n', 570, 1090, R + .4, f, 0); tab(1170, 'H', n - .1, [[n, '4']], [[n + .15, '4']], E(3, 'et') - .15, f); tab(1300, 'O', E(3, 'deux', 6) - .05, [[E(3, 'deux', 6), '2']], [[E(3, 'deux', 6) + .15, '2']], E(3, 'de'), f);
    }, { ex: ['il'], pause: 1.4, css: '.eq.xs.c{font-size:66px;letter-spacing:-.03em;gap:.16em}.eq.k2{min-width:60px}.rg{color:#D93A2B;font-weight:800}.nb.m{font-size:82px;height:150px;width:360px}.rond{width:88px;height:88px;font-size:54px}' }),

  '80-masse-poids': V('80', 'Masse <em>ou&nbsp;poids&nbsp;?</em>', 'Masse et poids&nbsp;: <em>tu&nbsp;ne confonds plus&nbsp;!</em>', ({ E, p }) => { p('Sur Terre', 'tx p', 80, 780, E(4, 'sur') - .05); p('poids ≈ 200 N', 'tx', 80, 900, E(4, 'pèse') - .05); p('masse = ?', 'tx', 80, 1060, E(4, 'quelle') - .05); },
    ({ E, X, Z, R, F, caps, cap, p, suite }) => {
      const a = E(0, 'par') - .05, g = a - .1; caps([[E(0, 'la', 2) - .05, 'Deux choses différentes', 82], [a, 'Un sac de 5 kg, sur Terre', 80]], X);
      p('<span>La masse</span>', 'nb m jn', 80, 760, E(0, 'masse', 2) - .1, g); p('la quantité de matière', 'tx r2', 80, 975, E(0, 'quantité'), g, 0); p('en kilogrammes (kg)', 'tx n', 80, 1060, E(0, 'kilogrammes') - .1, g, 0);
      p('<span>Le poids</span>', 'nb m jn', 80, 1180, E(0, 'poids', 2) - .1, g); p(svg(80, 170, '<path d="M40 8V160M8 124 40 162 72 124" stroke-width="15"/>'), '', 560, 1178, E(0, 'vers'), g); p('la force qui t’attire', 'tx r2', 80, 1395, E(0, 'force'), g, 0); p('en newtons (N)', 'tx n', 80, 1480, E(0, 'newtons') - .1, g, 0);
      // Même mise en page sur Terre, sur la Lune et dans la réponse
      const lieu = (n, fl, kg, uv, res, t, b) => { suite([[t.sac, sac(n, 0)], [t.att, sac(n, fl)]], '', 80, 720, b); p(t.nom, 'tx p', 560, 780, t.lieu, b, 0); p(`1 kg &nbsp;→ &nbsp;${uv}`, 'tx r', 560, 900, t.att, b); p('masse', 'tx p', 80, 1215, t.masse, b, 0); p(`<span>${kg} kg</span>`, 'nb p', 380, 1190, t.masse, b); p('poids', 'tx p', 80, 1385, t.p0, b, 0); suite([[t.c1, t.calc + z(` ${t.eg} ${res}`)], [t.c2, `${t.calc} ${t.eg} ${J(res)}`, 'ding']], 'eq k2', 380, 1382, b); };
      lieu('5 kg', 130, 5, '≈ 10 N', '50 N', { sac: E(0, 'sac'), nom: 'Sur Terre', lieu: E(0, 'sur') - .05, att: E(0, 'attiré'), masse: E(0, 'cinq'), p0: E(0, 'poids', 3) - .1, calc: '5 × 10', eg: '≈', c1: E(0, 'cinq', 2), c2: E(0, 'cinquante') }, X - .15);
      const h = Z - .15, la = E(1, 'la', 3) - .05; caps([[X, 'Et sur la Lune&nbsp;?'], [la, '<em>Même masse,</em> autre poids', 82]], Z);
      lieu('5 kg', 60, 5, '1,6 N', '8 N', { sac: X + .15, nom: 'Sur la Lune', lieu: E(1, 'lune'), att: E(1, 'attire'), masse: E(1, 'masse'), p0: E(1, 'cinq', 2) - .1, calc: '5 × 1,6', eg: '=', c1: E(1, 'cinq', 2), c2: E(1, 'huit') }, h);
      cap('<em>À toi&nbsp;!</em>', Z, R - .1); p('10 kg, sur la Lune', 'tx p', 80, 790, E(2, 'dix') - .1, R - .1); p('masse = ?', 'tx', 80, 930, E(2, 'masse') - .1, R - .1); p('poids = ?', 'tx', 80, 1090, E(2, 'poids') - .1, R - .1);
      const f = F - .1; cap('10 kg, sur la Lune', R, f); lieu('10 kg', 60, 10, '1,6 N', '16 N', { sac: R + .1, nom: 'Sur la Lune', lieu: R + .25, att: R + .4, masse: E(3, 'dix'), p0: E(3, 'seize') - .1, calc: '10 × 1,6', eg: '=', c1: E(3, 'dix', 2), c2: E(3, 'seize', 2) }, f);
    }, { ex: ['la', 2], pause: 1.3, fn: 150, rep: 1260, css: '.nb.m{font-size:96px;height:160px}.nb.p{font-size:80px}' }),

  '81-quantite-matiere': V('81', 'La mole&nbsp;: <em>c’est un paquet.</em>', 'Tu sais calculer <em>une quantité de&nbsp;matière&nbsp;!</em>', fin('9 g d’eau = ? mol', 'neuf', 1, 'tx', 820),
    ({ E, X, Z, R, F, caps, cap, p, suite }) => {
      const a = E(0, 'par') - .05, g = a - .1, fo = E(0, 'la', 2) - .05, f1 = fo - .1, k = X - .15;
      caps([[E(0, 'une', 3) - .05, 'Une mole, c’est un paquet', 80], [a, '54 g d’eau = ? mol'], [E(0, 'trois', 2), '54 g d’eau = <em>3 mol</em>'], [fo, 'La formule']], X);
      p(svg(460, 420, `<g transform="scale(2)">${paquet('?').replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`), '', 90, 760, E(0, 'mole'), E(0, 'dix-huit')); p(svg(460, 420, `<g transform="scale(2)">${paquet('18 g').replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`), 'fx', 90, 760, E(0, 'dix-huit'), g, 'pop', 1.2);
      p('de l’eau', 'tx p', 600, 900, E(0, "l'eau"), g, 0); p('masse molaire', 'tx p', 80, 1230, E(0, 'masse', 2) - .1, g); p('18 g pour 1 mole&nbsp;: 18 g/mol', 'tx n', 80, 1340, E(0, 'molaire'), g, 0);
      const pq = E(0, 'paquets'); [0, 1, 2].forEach((i) => p(paquet('18 g'), '', 80 + i * 290, 770, pq + i * .22, f1, 'pop', 1 + i * .1)); suite([[E(0, 'cinquante-quatre', 2), `${fr('54 g', z('18 g'))} ${z('= 3 mol')}`], [E(0, 'dix-huit', 3), `${fr('54 g', '18 g')} ${z('= 3 mol')}`], [E(0, 'trois'), `${fr('54 g', '18 g')} = 3 ${z('mol')}`], [E(0, 'moles'), `${fr('54 g', '18 g')} = ${J('3 mol')}`, 'ding']], 'eq', 80, 1080, f1);
      const q1 = 'quantité<br>de matière', M = E(0, 'masse', 3) - .05, mm = E(0, 'masse', 4) - .05, F1 = (i, j) => `<span class="c">${q1}</span> = ${fr(z('masse', i), z('masse molaire', j))}`; suite([[E(0, 'quantité', 2), F1()], [M, F1(1)], [mm, F1(1, 1)]], 'eq xs fo', 80, 790, k);
      const nn = E(0, 'sur') + .1; p(`n = ${fr('m', 'M')}`, 'eq', 80, 1040, nn, k, 'ding'); p('n en mol<br>m en g<br>M en g/mol', 'tx n', 600, 1070, nn + .1, k, 0);
      const h = Z - .15, b = E(1, 'par') - .05; caps([[X, 'Et avec une solution&nbsp;?', 84], [b, '0,1 mol/L et 200 mL'], [E(1, 'zéro', 5), '0,1 mol/L et 200 mL&nbsp;: <em>0,02 mol</em>', 56]], Z);
      suite([[E(1, 'mais') - .05, `<span class="c">${q1}</span> = ${z('concentration × volume')}`], [E(1, 'concentration'), `<span class="c">${q1}</span> = concentration ${z('× volume')}`], [E(1, 'volume'), `<span class="c">${q1}</span> = concentration × volume`]], 'eq xs fo s2', 80, 780, h);
      const vl = (i, j) => `200 mL ${z('=', i)} ${z(fr('200', '1&nbsp;000'), i)} ${z('=', j)} ${z(J('0,2 L'), j)}`; p('volume en litres', 'tx n', 80, 960, E(1, 'volume', 2) - .1, h, 0); suite([[E(1, 'volume', 2), vl(0)], [E(1, 'litres'), vl(1)], [E(1, 'zéro', 2), vl(1, 1)]], 'eq k2', 80, 1020, h);
      const mu = (i, j) => `0,1 ${z('× 0,2', i)} ${z('=', j)} ${z(J('0,02 mol'), j)}`; suite([[E(1, 'zéro', 3), mu(0)], [E(1, 'fois'), mu(1)], [E(1, 'zéro', 5), mu(1, 1), 'ding']], 'eq k2', 80, 1240, h); p(`${fr('mol', '<s>L</s>')} × <s>L</s> = mol`, 'eq xs', 80, 1355, E(1, 'zéro', 5) + .5, h, 0);
      cap('<em>À toi&nbsp;!</em>', Z, R - .1); p('88 g de CO₂ = ? mol', 'tx p', 80, 800, E(2, 'quatre-vingt-huit') - .1, R - .1); p(paquet('44 g'), '', 80, 960, E(2, 'une'), R - .1); p('de CO₂', 'tx p', 370, 1040, E(2, 'co', 2), R - .1, 0);
      const f = F - .1; caps([[R, '88 g de CO₂ = ? mol'], [E(3, 'deux'), '88 g de CO₂ = <em>2 mol</em>']], F); [0, 1].forEach((i) => p(paquet('44 g'), '', 80 + i * 290, 770, R + .2 + i * .2, f)); const la = (i, j) => `${fr('88 g', z('44 g', i))} ${z('=', j)} ${z(J('2 mol'), j)}`; suite([[E(3, 'quatre-vingt-huit'), la(0)], [E(3, 'quarante-quatre'), la(1)], [E(3, 'quarante-quatre') + .7, la(1, 1), 'ding']], 'eq', 80, 1080, f);
    }, { ex: ['une', 3], pause: 1.7, fn: 150, css: '.eq.fo{font-size:62px}.eq.fo.s2{font-size:50px;letter-spacing:-.03em}.c{line-height:1.05}' }),

  '82-lire-periode': V('82', 'Lire une période <em>sur un graphique.</em>', 'Tu sais lire <em>une période&nbsp;!</em>', ({ E, p }) => { p('période = 10 ms', 'tx', 80, 800, E(4, 'la', 2) - .05); p('fréquence = ?', 'tx', 80, 960, E(4, 'quelle') - .05); },
    ({ E, X, Z, R, F, caps, cap, p, suite }) => {
      const g = X - .15, me = E(0, 'mesure') - .05; caps([[E(0, 'la') - .05, 'La période&nbsp;: <em>un motif</em>'], [me, 'On en mesure <em>plusieurs</em>', 84], [E(0, 'cinq', 2), 'Période = <em>5 ms</em>']], X);
      suite([[E(0, 'la'), onde(4.4), 0], [E(0, 'motif'), onde(4.4, { a: 1, b: 2, t: '1 motif' })], [E(0, "d'un"), onde(4.4, { a: 1, b: 2, t: 'sommet → sommet' })], [me, onde(4.4), 0], [E(0, 'quatre'), onde(4.4, { a: 0, b: 4, t: '4 motifs' })], [E(0, 'vingt'), onde(4.4, { a: 0, b: 4, t: '4 motifs = 20 ms' })]], '', 80, 740, g);
      p('un seul&nbsp;: trop petit pour bien lire', 'tx n', 80, 1190, E(0, 'seul'), me - .1, 0);
      const c = (n, d, r) => (i, j) => `période = ${fr(n, z(d, i))} ${z('=', j)} ${z(J(r), j)}`, l = c('20 ms', '4', '5 ms'); suite([[E(0, 'vingt', 2), l(0)], [E(0, 'quatre', 2), l(1)], [E(0, 'cinq'), l(1, 1), 'ding']], 'eq k2', 80, 1200, g);
      const h = Z - .15, et = E(1, 'et') - .05; caps([[X, 'L’erreur à éviter'], [et, 'Et la fréquence&nbsp;?'], [E(1, 'deux'), 'Fréquence = <em>200 Hz</em>']], Z);
      suite([[X + .15, onde(4.4), 0], [E(1, "d'un"), onde(4.4, { a: 1, b: 1.5, t: '' })], [E(1, 'creux'), onde(4.4, { a: 1, b: 1.5, t: '✗ la moitié', croix: 1 }), 'whoosh']], '', 80, 740, et - .1); p('sommet → creux&nbsp;: la moitié du motif', 'tx n', 80, 1190, E(1, 'tu'), et - .1, 0);
      p(`fréquence = ${fr('1', 'période')}`, 'eq k2', 80, 760, E(1, 'fréquence'), h); p('période en secondes', 'tx n', 80, 985, E(1, 'période') - .1, h, 0); const sc = (i, j) => `5 ms ${z('=', i)} ${z(fr('5', '1&nbsp;000'), i)} ${z('=', j)} ${z(J('0,005 s'), j)}`; suite([[E(1, 'période'), sc(0)], [E(1, 'secondes'), sc(1)], [E(1, 'zéro'), sc(1, 1)]], 'eq k2', 80, 1045, h);
      const fq = (i, j) => `${fr('1', z('0,005', i))} ${z('=', j)} ${z(J('200 Hz'), j)}`; suite([[E(1, 'un'), fq(0)], [E(1, 'zéro', 4), fq(1)], [E(1, 'deux'), fq(1, 1), 'ding']], 'eq k', 80, 1260, h);
      const o5 = (t) => onde(5.4, { a: 0, b: 5, t }); cap('<em>À toi&nbsp;!</em> Quelle période&nbsp;?', Z, R - .1, 76); suite([[E(2, 'cinq') - .1, o5('5 motifs')], [E(2, 'dix'), o5('5 motifs = 10 ms')]], '', 80, 760, R - .1);
      const f = F - .1; caps([[R, 'Quelle période&nbsp;?'], [E(3, 'deux'), 'Période = <em>2 ms</em>']], F); p(o5('5 motifs = 10 ms'), 'fx', 80, 740, R, f, 0); const m = c('10 ms', '5', '2 ms'); suite([[E(3, 'dix'), m(0)], [E(3, 'cinq'), m(1)], [E(3, 'cinq') + .4, m(1, 1), 'ding']], 'eq k2', 80, 1200, f);
    }, { ex: ['la'], pause: 1.6, fn: 165 }),
};
