// Outils pour écrire un chapitre en peu de lignes. Voir README.md, « Écrire un chapitre »
const Kit = (() => {
  const B = typeof require === 'function' ? require('./maths') : Maths, { M, frac, pgcd } = B;
  const arr = (v, k = 6) => +(+v).toFixed(k);
  // nombre décimal à la française, avec espaces de milliers
  const n = (v) => { const [e, d] = String(Math.abs(arr(v))).split('.'), s = e.replace(/\B(?=(\d{3})+$)/g, '\u202f'); return (arr(v) < 0 ? '−' : '') + s + (d ? ',' + d : ''); };
  const p = (v) => (v < 0 ? `(${n(v)})` : n(v)), exposant = (v) => `<sup>${n(v)}</sup>`, pw = (b, e) => e === 1 ? String(b) : `${typeof b === 'number' ? p(b) : b}${exposant(e)}`;
  // valeur → fraction exacte [p, q] ; accepte 3, 0,25 (nombre) ou [p, q]
  const F = (v) => { let a, b; if (Array.isArray(v)) [a, b] = v; else { b = 1; a = +v; while (b < 1e7 && Math.abs(a - Math.round(a)) > 1e-7) { b *= 10; a = +v * b; } a = Math.round(a); } if (b < 0) { a = -a; b = -b; } const g = pgcd(a, b) || 1; return [a / g, b / g]; };
  const nu = (h) => String(h).replace(/<b class="sr">.*?<\/b>/g, '').replace(/<span style="text-decoration:overline">/g, '¯').replace(/<\/?[a-z][^>]*>/g, '');
  const mots = (h) => { const t = nu(String(h).replace(/<su[bp]>.*?<\/su[bp]>/g, '')).replace(/[A-Z]{2,}['’]?/g, ''); return /[A-Za-zÀ-ÿ’]{3,}/.test(t.replace(/\b(ou|et|sin|cos|tan)\b/g, '')) || /(^|\s)(Il|il|On|on|en|un|le|la|de|du|au|si|Si|se|ne|à)\s/.test(t); };
  // une formule passe en écriture mathématique, une phrase reste en texte
  const m = (h) => { h = typeof h === 'number' ? n(h) : String(h); return /class="(m|fig|tab)\b|<pre|<code/.test(h) || mots(h.replace(/(\d|\]\]) (km\/h|km\/s|m\/s|kg\/m³|g\/cm³|L\/min|m³\/h|hab\/km²|kWh|kW|Wh|mL|min)(?![\wÀ-ÿ])/g, '$1')) ? h : M(h); };
  const eq = (h) => `<div class="eq">${M(h)}</div>`;
  const T = (t, e) => `<p>${t}</p>${e == null ? '' : String(e).split(' ; ').length > 5 ? eq(e).replace('eq', 'eq serie') : eq(e)}`;
  const vec = (h) => `<span class="ve">${h}</span>`;
  // « AB→ » écrit dans un texte devient un vrai vecteur
  const fle = (x) => (typeof x === 'string' ? x.replace(/,(\d)([ \u00a0])€/g, (_, a, b) => `,${a}0${b}€`).replace(/(^|[^A-Za-zÀ-ÿ])([A-Z]{2}|[uvw])→/g, (_, a, b) => a + vec(b)).replace(/P\([^()]{2,9}\)/g, (t) => t.replace(/ /g, '\u00a0')).replace(/\b(d)e (élèves|adhérents)/g, 'd’$2') : Array.isArray(x) ? x.map(fle) : x);
  const coord = (x, y) => `(${typeof x === 'number' ? n(x) : x} ; ${typeof y === 'number' ? n(y) : y})`;
  const colonne = (x, y) => `<span class="co"><i>${typeof x === 'number' ? n(x) : x}</i><i>${typeof y === 'number' ? n(y) : y}</i></span>`;
  const poly = (...c) => { let s = ''; const d = c.length - 1; c.forEach((a, i) => { const e = d - i; if (!a) return; const v = Math.abs(a), x = e ? 'x' + (e > 1 ? `<sup>${e}</sup>` : '') : '', t = (v === 1 && e ? '' : n(v)) + x; s += s ? (a < 0 ? ' − ' : ' + ') + t : (a < 0 ? '−' : '') + t; }); return s || '0'; };
  const tab = (l, o = {}) => `<div class="tabw"><table class="tab${o.signes ? ' si' : ''}">${l.map((r, i) => `<tr>${r.map((c, j) => (((!i && !o.colonne) || !j) ? `<th>${c}</th>` : `<td>${c}</td>`)).join('')}</tr>`).join('')}</table></div>`;
  const py = (c) => `<pre class="py">${c.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</pre>`;
  // repère : f = fonctions, pts = [x, y, nom, position], seg = [x1, y1, x2, y2, classe], fl = flèches [x1, y1, x2, y2, nom]
  const graphe = ({ x: [a, b], y: [c, d], f = [], pts = [], seg = [], fl = [], u = 28, dom, grad = 1, axes = true }) => {
    const W = (b - a) * u, H = (d - c) * u, X = (v) => arr((v - a) * u, 1), Y = (v) => arr((d - v) * u, 1); let s = '';
    for (let i = a; i <= b; i++) s += `<path class="g" d="M${X(i)} 0V${H}"/>`; for (let i = c; i <= d; i++) s += `<path class="g" d="M0 ${Y(i)}H${W}"/>`;
    if (axes) { s += `<path class="ax" d="M0 ${Y(0)}H${W}M${X(0)} 0V${H}"/>`; for (let i = a + 1; i < b; i++) if (i && i % grad === 0) s += `<text x="${X(i)}" y="${Y(0) + 14}">${n(i)}</text>`; for (let i = c + 1; i < d; i++) if (i && i % grad === 0) s += `<text class="d" x="${X(0) - 5}" y="${Y(i) + 4}">${n(i)}</text>`; }
    f.forEach((g, k) => { let t = '', on = false; const [da, db] = dom || [a, b]; for (let i = 0; i <= 160; i++) { const x = da + (db - da) * i / 160, y = g(x); if (Number.isFinite(y) && y >= c - .01 && y <= d + .01) { t += `${on ? 'L' : 'M'}${X(x)} ${Y(y)}`; on = true; } else on = false; } s += `<path class="cb c${k}" d="${t}"/>`; });
    for (const [x1, y1, x2, y2, k = ''] of seg) s += `<path class="sg ${k}" d="M${X(x1)} ${Y(y1)}L${X(x2)} ${Y(y2)}"/>`;
    for (const [x1, y1, x2, y2, k = ''] of fl) { const t = Math.atan2(Y(y2) - Y(y1), X(x2) - X(x1)), P = (r) => `${arr(X(x2) - 9 * Math.cos(t + r), 1)} ${arr(Y(y2) - 9 * Math.sin(t + r), 1)}`; s += `<path class="fl" d="M${X(x1)} ${Y(y1)}L${X(x2)} ${Y(y2)}M${P(.5)}L${X(x2)} ${Y(y2)}L${P(-.5)}"/>`; if (k) s += `<text class="no" x="${arr((X(x1) + X(x2)) / 2 + 9 * Math.sin(t), 1)}" y="${arr((Y(y1) + Y(y2)) / 2 - 9 * Math.cos(t) + 4, 1)}">${k}</text>`; }
    for (const [x, y, k = '', dx = 9, dy = -8] of pts) s += `<circle class="pt" cx="${X(x)}" cy="${Y(y)}" r="4"/>${k ? `<text class="no" x="${X(x) + dx}" y="${Y(y) + dy}">${k}</text>` : ''}`;
    return `<div class="fig"><svg viewBox="-3 -3 ${W + 6} ${H + 6}" style="max-width:${W + 6}px" role="img" aria-label="Graphique">${s}</svg></div>`;
  };
  // courbe lisse qui passe par des points, sans dépasser entre deux points
  const lisse = (P) => { const h = P.slice(1).map((q, i) => (q[1] - P[i][1]) / (q[0] - P[i][0])), d = P.map((_, i) => (i === 0 ? h[0] * 1.1 : i === P.length - 1 ? h[i - 1] * 1.1 : h[i - 1] * h[i] <= 0 ? 0 : Math.sign(h[i]) * Math.min(Math.abs(h[i - 1] + h[i]) / 2, 2.4 * Math.abs(h[i]), 2.4 * Math.abs(h[i - 1]))));
    return (x) => { let i = P.findIndex((q, j) => j && x <= q[0] + 1e-9) - 1; if (i < 0 || x < P[0][0] - 1e-9) return NaN; const w = P[i + 1][0] - P[i][0], t = (x - P[i][0]) / w; return P[i][1] * (1 + 2 * t) * (1 - t) ** 2 + d[i] * w * t * (1 - t) ** 2 + P[i + 1][1] * t * t * (3 - 2 * t) + d[i + 1] * w * t * t * (t - 1); }; };
  // courbe au hasard qui passe par un point entier à chaque abscisse entière
  const courbe = (R, { a = -4, b = 4, lo = -3, hi = 4, ys = [R.int(lo, hi)] } = {}) => { let s = R.signe(), l = R.int(2, 3); while (ys.length <= b - a) { let y = ys.at(-1) + s * R.int(1, 2); if (l <= 0 || y > hi || y < lo) { s = -s; l = R.int(2, 3); y = ys.at(-1) + s * R.int(1, 2); if (y > hi || y < lo) y = ys.at(-1) + s; } ys.push(y); l--; } const P = ys.map((y, i) => [a + i, y]);
    // solutions de f(x) = k ; null si une solution n'est pas entière
    const sol = (k) => (P.some(([, y], i) => i && (y - k) * (P[i - 1][1] - k) < 0) ? null : P.filter(([, y]) => y === k).map(([x]) => x));
    // intervalles où f(x) est du côté voulu de k (cote = 1 : au-dessus), bornes comprises si f = 1
    const zones = (k, cote, f) => { const s0 = sol(k); if (!s0) return null; const B = [...new Set([a, ...s0, b])], Z = []; for (let i = 0; i + 1 < B.length; i++) { const m = P.find(([x]) => x > B[i] && x < B[i + 1]), o = m ? (m[1] - k) * cote > 0 : (P[B[i] - a][1] + P[B[i + 1] - a][1] - 2 * k) * cote > 0; if (o) { const g = s0.includes(B[i]) ? f : 1, d = s0.includes(B[i + 1]) ? f : 1, z = Z.at(-1); if (z && z[1] === B[i] && f) { z[1] = B[i + 1]; z[3] = d; } else Z.push([B[i], B[i + 1], g, d]); } } return Z; };
    const ext = P.filter(([, y], i) => !i || i === P.length - 1 || (y - P[i - 1][1]) * (P[i + 1][1] - y) < 0);
    // k est vraiment traversé : pas de sommet ni de bout de courbe à cette hauteur
    const net = (k) => { const z = sol(k); return z && z.length && z.every((x) => !ext.some(([e]) => e === x)) ? z : null; };
    return { a, b, P, ys, net, f: lisse(P), y: (x) => ys[x - a], sol, zones, ext, fig: (o = {}) => graphe({ x: [a - 1, b + 1], y: [lo - 1, hi + 1], f: [lisse(P)], dom: [a, b], pts: [[a, ys[0]], [b, ys.at(-1)]], u: 26, ...o }) }; };
  const union = (Z) => Z.map((z) => I(...z)).join(' ∪ ');
  // tableau de variations ; cache = positions des valeurs à ne pas écrire
  const tabvar = (xs, ys, { nom = 'f', cache = [], txt = [] } = {}) => { const g = 64, u = 84, W = g + u * xs.length, X = (i) => g + u * (i + .5), Y = (i) => (ys[i] > (ys[i ? i - 1 : 1]) ? 66 : 128); let s = `<path class="ax" d="M1 1H${W}V148H1ZM1 40H${W}M${g} 1V148"/><text x="${g / 2}" y="27" font-style="italic">x</text><text x="${g / 2}" y="100"><tspan font-style="italic">${nom}</tspan>(<tspan font-style="italic">x</tspan>)</text>`;
    xs.forEach((x, i) => { s += `<text x="${X(i)}" y="27">${typeof x === 'number' ? n(x) : x}</text>`; if (!cache.includes(i)) s += `<text x="${X(i)}" y="${Y(i)}">${txt[i] !== undefined ? txt[i] : n(ys[i])}</text>`; if (i) { const h = ys[i] > ys[i - 1], x1 = X(i - 1) + 20, x2 = X(i) - 20, y1 = h ? 116 : 68, y2 = h ? 68 : 116, t = Math.atan2(y2 - y1, x2 - x1), Q = (r) => `${arr(x2 - 9 * Math.cos(t + r), 1)} ${arr(y2 - 9 * Math.sin(t + r), 1)}`; s += `<path class="fl" d="M${x1} ${y1}L${x2} ${y2}M${Q(.5)}L${x2} ${y2}L${Q(-.5)}"/>`; } });
    return `<div class="fig tv"><svg viewBox="0 0 ${W + 2} 150" style="max-width:${W}px" role="img" aria-label="Tableau de variations : ${ys.slice(1).map((y, i) => (y > ys[i] ? 'monte' : 'descend')).join(', puis ')}">${s}</svg></div>`; };
  // tableau de signes : signes(['−∞', 2, '+∞'], [['2x − 4', '−0+']]) ; « | » = valeur interdite
  const signes = (xs, L) => tab([['x', ...xs.flatMap((x, i) => (i ? ['', typeof x === 'number' ? n(x) : x] : [x]))].map((c) => (c === '' ? c : M(c))), ...L.map(([k, s]) => [M(k), '', ...[...s].map((c) => (c === '|' ? '‖' : c)), ''])], { signes: 1 });
  // intervalle : I(−2, 3, 1, 0) → [−2 ; 3[ ; une borne infinie est toujours ouverte
  const inf = (v) => (v === Infinity ? '+∞' : v === -Infinity ? '−∞' : typeof v === 'number' ? n(v) : v);
  const I = (a, b, f = 1, g = 1) => `${f && a !== -Infinity ? '[' : ']'}${inf(a)} ; ${inf(b)}${g && b !== Infinity ? ']' : '['}`;
  const ineg = (a, b, f = 1, g = 1, x = 'x') => (a === -Infinity ? `${x} ${g ? '≤' : '<'} ${inf(b)}` : b === Infinity ? `${x} ${f ? '≥' : '>'} ${inf(a)}` : `${inf(a)} ${f ? '≤' : '<'} ${x} ${g ? '≤' : '<'} ${inf(b)}`);
  // droite graduée : I = [a, b, borne a comprise, borne b comprise], pts = [x, nom]
  const droite = ({ x: [a, b], I: L = [], pts = [], grad = 1, u = 34, noms = true }) => { const W = (b - a) * u, X = (v) => arr((v - a) * u, 1), P = (v) => (v === Infinity ? W + 4 : v === -Infinity ? -4 : X(v)); let s = `<path class="ax" d="M-6 24H${W + 8}M${W + 2} 19L${W + 9} 24L${W + 2} 29"/>`;
    for (let i = a; i <= b; i++) { s += `<path class="ax" d="M${X(i)} 20V28"/>`; if (noms && i % grad === 0) s += `<text x="${X(i)}" y="46">${n(i)}</text>`; }
    for (const [p1, p2, f, g] of L) { s += `<path class="sg r" d="M${P(p1)} 24H${P(p2)}"/>`; const c = (v, k, d) => (Number.isFinite(v) ? `<path class="cr" d="M${X(v) + (k ? d : -d) * 6} 13H${X(v)}V35H${X(v) + (k ? d : -d) * 6}"/>` : ''); s += c(p1, f, 1) + c(p2, g, -1); }
    for (const [v, k] of pts) s += `<circle class="pt" cx="${X(v)}" cy="24" r="4.5"/><text class="no" x="${X(v)}" y="10">${k}</text>`;
    return `<div class="fig"><svg viewBox="-12 -8 ${W + 30} 60" style="max-width:${W + 30}px" role="img" aria-label="Droite graduée">${s}</svg></div>`; };
  // sommets d'un triangle à partir de ses côtés a = BC, b = CA, c = AB, [BC] en bas ; vrai ou faux et corrigé d'une phrase au hasard
  const tri = (a, b, c) => { const x = (a * a + c * c - b * b) / (2 * a); return { A: [x, Math.sqrt(c * c - x * x)], B: [0, 0], C: [a, 0] }; };
  const vf = (R, L, i) => { const [t, v, e] = R.un(L); return { q: `<p>${t}</p>`, vf: !!v, non: e, i, exp: [v ? 'C’est vrai.' : 'C’est faux.', e] }; };
  // écritures courtes : choix, nombre à trouver, plusieurs cases à remplir, vrai ou faux calculé
  const ph = (q) => (q[0] === '<' ? q : `<p>${q}</p>`);
  const ch = (q, i, ok, W, exp) => ({ q: ph(q), i, ch: [ok, ...W], exp });
  const num = (q, i, r, err, exp, u) => ({ q: ph(q), i, r, err, exp, ...(u ? { u } : {}) });
  const trou = (q, i, rs, err, exp, ens) => ({ q: ph(q), i, rs, err, exp, ...(ens ? { ens } : {}) });
  const juste = (q, i, v, non, exp) => ({ q: ph(q), i, vf: !!v, non, exp });
  // figure de géométrie : P = { A: [x, y] }, s = segments ['AB', 'CD r'], lab = ['AB', '5 cm', côté], ang = ['BAC', '35°'] (« ┐ » = angle droit), dir = place des noms, cer = [centre, rayon], cod = ['AB', nombre de petits traits], dr = angles droits
  const geo = ({ P, s = [], lab = [], ang = [], dir = {}, cer = [], pol = [], pt = [], W = 270, H = 200, nom = true, txt = [], gr, cod = [], dr = [] }) => {
    const V = [...Object.values(P), ...(gr ? [[gr[0], gr[2]], [gr[1], gr[3]]] : [])], C = cer.map(([c, r]) => [...P[c], r]), xs = [...V.map((p) => p[0]), ...C.flatMap(([x, , r]) => [x - r, x + r])], ys = [...V.map((p) => p[1]), ...C.flatMap(([, y, r]) => [y - r, y + r])], x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const k = Math.min(W / (x1 - x0 || 1), H / (y1 - y0 || 1)), X = ([x, y]) => [arr((x - x0) * k, 1), arr((y1 - y) * k, 1)], G = [arr((V.reduce((a, p) => a + p[0], 0) / V.length - x0) * k), arr((y1 - V.reduce((a, p) => a + p[1], 0) / V.length) * k)], w = (x1 - x0) * k, h = (y1 - y0) * k; let o = '';
    if (gr) { let g = ''; for (let x = gr[0]; x <= gr[1]; x++) g += `M${X([x, gr[2]])}L${X([x, gr[3]])}`; for (let y = gr[2]; y <= gr[3]; y++) g += `M${X([gr[0], y])}L${X([gr[1], y])}`; o += `<path d="${g}" style="fill:none;stroke:#dde2ea;stroke-width:1"/>`; }
    const pts = (c) => c.match(/[A-Z]['’]?/g).map((c) => X(P[c]));
    for (const [c, cl = 'f2'] of pol) o += `<path class="${cl}" style="stroke:none" d="M${pts(c).join('L')}Z"/>`;
    for (const [x, y, r] of C) { const [a, b] = X([x, y]); o += `<circle cx="${a}" cy="${b}" r="${arr(r * k, 1)}" class="sg"/>`; }
    for (const [c, t, r0 = 24] of [...ang, ...dr.map((c) => [c, '┐'])]) { const [A, B, D] = pts(c), u = (Q) => { const a = Q[0] - B[0], b = Q[1] - B[1], l = Math.hypot(a, b); return [a / l, b / l]; }, a = u(A), b = u(D), f = ([x, y], r) => [arr(B[0] + x * r, 1), arr(B[1] + y * r, 1)];
      if (t === '┐') { o += `<path class="sg q" d="M${f(a, 12)}L${f([a[0] + b[0], a[1] + b[1]], 12)}L${f(b, 12)}"/>`; continue; }
      const m = [a[0] + b[0], a[1] + b[1]], l = Math.hypot(...m) || 1, g = f([m[0] / l, m[1] / l], r0 + 6 + 5 * String(nu(t)).length); o += `<path class="sg q" d="M${f(a, r0)}A${r0} ${r0} 0 0 ${a[0] * b[1] - a[1] * b[0] > 0 ? 1 : 0} ${f(b, r0)}"/><text class="v q" x="${g[0]}" y="${g[1] + 4}">${t}</text>`; }
    for (const e of s) { const [c, cl = ''] = e.split(' '); o += `<path class="sg ${cl}" d="M${pts(c).join('L')}"/>`; }
    for (const [c, k = 1] of cod) { const [A, B] = pts(c), l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, a = [(B[0] - A[0]) / l, (B[1] - A[1]) / l]; for (let i = 0; i < k; i++) { const d = (i - (k - 1) / 2) * 5, x = (A[0] + B[0]) / 2 + a[0] * d, y = (A[1] + B[1]) / 2 + a[1] * d; o += `<path class="sg q" d="M${arr(x - a[1] * 6, 1)} ${arr(y + a[0] * 6, 1)}L${arr(x + a[1] * 6, 1)} ${arr(y - a[0] * 6, 1)}"/>`; } }
    for (const [c, t, cote] of lab) { const [A, B] = pts(c), m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1; let v = [-(B[1] - A[1]) / l, (B[0] - A[0]) / l]; if (cote ? cote < 0 : (m[0] - G[0]) * v[0] + (m[1] - G[1]) * v[1] < 0) v = [-v[0], -v[1]]; const d = 12 + Math.abs(v[0]) * 3.4 * nu(t).length; o += `<text class="v" x="${arr(m[0] + v[0] * d, 1)}" y="${arr(m[1] + v[1] * d + 4, 1)}">${t}</text>`; }
    for (const c of pt) { const [a, b] = X(P[c]); o += `<circle class="pt" cx="${a}" cy="${b}" r="3.5"/>`; }
    for (const [x, y, t] of txt) { const [a, b] = X([x, y]); o += `<text class="v" x="${a}" y="${b + 4}">${t}</text>`; }
    const Z = Object.keys(P).filter((c) => c !== c.toLowerCase()).map((c) => X(P[c])), E = Z.length > 2 && !cer.length ? Z.map((A) => [A[0] - Z[0][0], A[1] - Z[0][1]]).sort((a, b) => Math.hypot(...b) - Math.hypot(...a))[0] : null, al = E && Z.every((A) => Math.abs((A[0] - Z[0][0]) * E[1] - (A[1] - Z[0][1]) * E[0]) < 2 * Math.hypot(...E)) ? (E[0] > 0 ? [E[1], -E[0]] : [-E[1], E[0]]) : null; // points alignés : noms du même côté
    if (nom) for (const c in P) { if (c === c.toLowerCase()) continue; const A = X(P[c]); let v = dir[c] ? [dir[c][0], -dir[c][1]] : al || [A[0] - G[0], A[1] - G[1]]; if (!dir[c] && Math.hypot(...v) < 3) v = [-1, 1]; const l = Math.hypot(...v) || 1; o += `<text class="no" x="${arr(A[0] + v[0] / l * 15, 1)}" y="${arr(A[1] + v[1] / l * 15 + 5, 1)}">${c}</text>`; }
    return `<div class="fig"><svg viewBox="-34 -26 ${arr(w + 68)} ${arr(h + 52)}" style="max-width:${arr(w + 68)}px;margin:auto" role="img" aria-label="Figure">${o}</svg></div>`; };
  // diagramme : barres collées (histogramme, noms = bornes) ou séparées (noms = étiquettes)
  const hist = (noms, eff, { colle = true, x = '', y = 'Effectif', pas } = {}) => { const m = Math.max(...eff), g = pas || (m > 20 ? 5 : m > 8 ? 2 : 1), top = Math.ceil(m / g) * g, H = 150, w = Math.min(44, 230 / eff.length), W = w * eff.length, Y = (v) => arr(H - v / top * H, 1); let o = ''; for (let v = 0; v <= top; v += g) o += `<path d="M0 ${Y(v)}H${W}" style="stroke:#dde2ea;fill:none"/><text class="v" style="text-anchor:end;font-weight:400" x="-6" y="${Y(v) + 4}">${v}</text>`; eff.forEach((e, i) => { const q = colle ? 0 : w * .18; o += `<rect x="${arr(i * w + q, 1)}" y="${Y(e)}" width="${arr(w - 2 * q, 1)}" height="${arr(H - Y(e), 1)}" style="fill:#FFD43B;stroke:#111;stroke-width:1.5"/>`; }); noms.forEach((t, i) => { o += `<text class="v" style="font-weight:400" x="${arr(i * w + (colle ? 0 : w / 2), 1)}" y="${H + 17}">${t}</text>`; }); return `<div class="fig"><svg viewBox="-32 -24 ${W + 48} ${H + (x ? 62 : 46)}" style="max-width:${W + 48}px;margin:auto" role="img" aria-label="Diagramme">${o}<text class="v" style="text-anchor:start" x="-30" y="-11">${y}</text>${x ? `<text class="v" x="${W / 2}" y="${H + 35}">${x}</text>` : ''}</svg></div>`; };
  // graphique avec de vraies échelles : X = [max, pas écrit, quadrillage], F = lignes, P = points
  const gx = (X, Y, tx, ty, F, P = [], w = 200, h = 160) => { const x = (v) => arr(38 + v / X[0] * w, 1), y = (v) => arr(24 + h - v / Y[0] * h, 1); let o = ''; for (let v = 0; v <= X[0] + 1e-9; v += X[2] || X[1]) o += `<path class="g" d="M${x(v)} 24V${24 + h}"/>`; for (let v = 0; v <= Y[0] + 1e-9; v += Y[2] || Y[1]) o += `<path class="g" d="M38 ${y(v)}H${38 + w}"/>`; for (let v = 0; v <= X[0] + 1e-9; v += X[1]) o += `<text x="${x(v)}" y="${h + 39}">${n(arr(v))}</text>`; for (let v = Y[1]; v <= Y[0] + 1e-9; v += Y[1]) o += `<text class="d" x="33" y="${y(v) + 4}">${n(arr(v))}</text>`; o += `<path class="ax" d="M38 18V${24 + h}H${44 + w}"/>`; F.forEach((l, i) => { o += `<path class="cb c${i}" d="M${l.map(([a, b]) => `${x(a)} ${y(b)}`).join('L')}"/>`; }); for (const [a, b, t] of P) o += `<circle cx="${x(a)}" cy="${y(b)}" r="4" style="fill:#c92a2a"/>${t ? `<text class="no" x="${x(a) - 10}" y="${y(b) - 6}">${t}</text>` : ''}`; return `<div class="fig"><svg viewBox="0 0 ${w + 56} ${h + 58}" style="max-width:${w + 86}px" role="img" aria-label="Graphique"><text class="v" style="text-anchor:start" x="4" y="11">${ty}</text>${o}<text class="v" style="text-anchor:end" x="${44 + w}" y="${h + 55}">${tx}</text></svg></div>`; };
  // droite graduée de a à b : pas = petite graduation, L = nombres écrits, P = points [valeur, nom]
  const dte = (a, b, pas, L, P = [], w = 300) => { const X = (v) => arr(16 + (v - a) / (b - a) * w, 1); let o = `<path class="ax" d="M4 42H${w + 28}M${w + 22} 37L${w + 28} 42L${w + 22} 47"/>`; for (let i = 0, k = Math.round((b - a) / pas); i <= k; i++) { const v = arr(a + i * pas), g = L.some((x) => Math.abs(x - v) < 1e-9); o += `<path class="ax" d="M${X(v)} ${g ? 34 : 38}V${g ? 50 : 46}"/>`; if (g) o += `<text class="v" style="font-weight:400" x="${X(v)}" y="66">${n(v)}</text>`; } for (const [v, t] of P) o += `<circle cx="${X(v)}" cy="42" r="4.5" style="fill:#c92a2a"/><text class="no" x="${X(v)}" y="24">${t}</text>`; return `<div class="fig"><svg viewBox="0 0 ${w + 32} 74" style="max-width:${w + 72}px" role="img" aria-label="Droite graduée">${o}</svg></div>`; };
  // programme en blocs : chaîne = un bloc, [chaîne, [blocs], 'sinon', [blocs]] = bloc qui en contient d'autres ; {x} = case blanche
  const blocs = (L) => { const c = (t) => (/^quand|^définir/.test(t) ? 'e' : /^(répéter|si|sinon)/.test(t) ? 'b' : /^(avancer|tourner|aller|s’orienter)/.test(t) ? 'm' : /^dire|^demander/.test(t) ? 'd' : /^(stylo|effacer|relever)/.test(t) ? 's' : 'v'), h = (t) => t.replace(/\{([^}]*)\}/g, '<i>$1</i>'), r = (l) => l.map((x) => (Array.isArray(x) ? `<div class="bl bb">${x.map((y) => (Array.isArray(y) ? `<div class="bi">${r(y)}</div>` : `<div>${h(y)}</div>`)).join('')}</div>` : `<div class="bl b${c(x)}">${h(x)}</div>`)).join(''); return `<div class="blocs">${r(L)}</div>`; };
  // espaces insécables devant la ponctuation double et les unités, dans le texte seulement
  const insec = (h) => h.split(/(<[^>]*>)/).map((t) => (t[0] === '<' ? t : t.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u202f').replace(/ ([;:?!»%€°])/g, '\u00a0$1').replace(/-t-(?=[a-z])/g, '‑t‑').replace(/« /g, '«\u00a0').replace(/(\d) h (?=\d\d(?!\d))/g, '$1\u00a0h\u00a0').replace(/(\d) (?=(?:[kcdm]?m[²³]?|[kmc]?g|[cm]?L|h|min|s|km\/h|m\/s|kWh?|W|L\/min|minutes?|heures?|ans?|points?)(?![A-Za-zÀ-ÿ0-9]))/g, '$1\u00a0'))).join('');
  // Chapitre : d = { id, code, titre, intro, niveau, matiere, themes: [[id, titre, but, vitrine, méthode, exemple, piège]…], minutes }
  const chapitre = (d, ecrire) => {
    const series = fle(d.themes).map(([id, titre, but, vitrine, methode, exemple, piege]) => ({ id, titre, but, vitrine: m(vitrine), methode, exemple: exemple.map((x) => (Array.isArray(x) ? [m(x[0]), x[1]] : m(x))), piege })), questions = []; let s = '';
    const memes = (a, b) => a[0] * b[1] === a[1] * b[0];
    const finir = (Q) => { for (const k of ['q', 'i', 'exp', 'err', 'ch', 'non']) if (Q[k]) Q[k] = fle(Q[k]);
      const o = { ...Q, i: Q.i || '', exp: Q.exp.map((x) => (Array.isArray(x) ? [m(x[0]), x[1]] : m(x))) };
      if (Q.vf !== undefined) { o.q = `<p>Vrai ou faux ?</p>${Q.q}`; o.choix = Q.vf ? [['Vrai'], ['Faux', Q.non]] : [['Faux'], ['Vrai', Q.non]]; o.ordre = Q.vf ? [0, 1] : [1, 0]; return o; }
      if (Q.ch) { const cle = (t) => nu(m(t)) + (/aria-label="Tableau de variations[^"]*/.exec(t) || ''), vus = new Set([cle(Q.ch[0])]); o.choix = [[m(Q.ch[0])]]; for (const [t, e] of Q.ch.slice(1)) { const k = cle(t); if (!vus.has(k) && o.choix.length < 4) { vus.add(k); o.choix.push([m(t), e]); } } if (o.choix.length < 3) return null; return o; }
      o.champs = (Q.rs || [Q.r]).map((v) => ({ v: F(v) })); if (!/\[\[0\]\]/.test(Q.q)) o.q += `<div class="eq">${Q.lab ? M(Q.lab + ' ') : ''}[[0]]${Q.u ? `<span class="un"> ${Q.u}</span>` : ''}</div>`;
      if (o.ens && new Set(o.champs.map((c) => c.v.join())).size < o.champs.length) return null;
      o.err = (Q.err || []).filter(([v]) => (Array.isArray(v) ? v.every(Number.isFinite) && v[1] : Number.isFinite(v))).map(([v, e]) => [F(v), e]).filter(([v]) => !(o.ens ? o.champs : o.champs.slice(0, 1)).some((c) => memes(c.v, v)));
      return o;
    };
    const q = (niv, nom, f) => questions.push({ id: `${d.code}-${s}-${nom}`, s, niv, f: (R) => { for (let k = 0; k < 4000; k++) { const Q = f(R), o = Q && finir(Q); if (o) { o.q = insec(o.q); o.i = insec(o.i); o.exp = o.exp.map((e) => (Array.isArray(e) ? e.map(insec) : insec(e))); if (o.err) o.err = o.err.map(([v, e]) => [v, insec(e)]); if (o.choix) o.choix = o.choix.map((x) => x.map((y) => (typeof y === 'string' ? insec(y) : y))); return o; } } throw new Error('aucun tirage possible'); } });
    ecrire(q, (x) => { s = x; });
    const f = series.map((x) => x.id), controle = { minutes: d.minutes || 20 }; f.forEach((x) => { controle[x] = 0; }); for (let k = 0; k < 10; k++) controle[f[k % f.length]]++;
    const c = { id: d.id, matiere: d.matiere || 'maths', niveau: d.niveau || '2de', titre: d.titre, intro: d.intro, series, questions, nb: d.nb || 10, melange: Array.from({ length: 10 }, (_, k) => f[k % f.length]), controle };
    if (typeof window !== 'undefined') (window.CHAPITRES = window.CHAPITRES || []).push(c); return c;
  };
  return { gx, dte, hist, blocs, geo, tri, vf, ch, num, trou, juste, ...B, M, frac, n, p, pw, F, m, eq, T, vec, coord, colonne, poly, tab, py, graphe, lisse, courbe, union, tabvar, signes, arr, inf, I, ineg, droite, chapitre };
})();
if (typeof module !== 'undefined') module.exports = Kit;
