// Outils pour écrire un chapitre en peu de lignes. Voir README.md, « Écrire un chapitre »
const Kit = (() => {
  const B = typeof require === 'function' ? require('./maths') : Maths, { M, frac, pgcd } = B;
  const arr = (v, k = 6) => +(+v).toFixed(k);
  // nombre décimal à la française, avec espaces de milliers
  const n = (v) => { const [e, d] = String(Math.abs(arr(v))).split('.'), s = e.replace(/\B(?=(\d{3})+$)/g, '\u202f'); return (arr(v) < 0 ? '−' : '') + s + (d ? ',' + d : ''); };
  const p = (v) => (v < 0 ? `(${n(v)})` : n(v)), exposant = (v) => `<sup>${n(v)}</sup>`, pw = (b, e) => e === 1 ? String(b) : `${typeof b === 'number' ? p(b) : b}${exposant(e)}`;
  // valeur → fraction exacte [p, q] ; accepte 3, 0,25 (nombre) ou [p, q]
  const F = (v) => { let a, b; if (Array.isArray(v)) [a, b] = v; else { b = 1; a = +v; while (b < 1e7 && Math.abs(a - Math.round(a)) > 1e-7) { b *= 10; a = +v * b; } a = Math.round(a); } if (b < 0) { a = -a; b = -b; } const g = pgcd(a, b) || 1; return [a / g, b / g]; };
  const nu = (h) => String(h).replace(/<b class="sr">.*?<\/b>/g, '').replace(/<\/?[a-z][^>]*>/g, '');
  const mots = (h) => { const t = nu(h); return /[A-Za-zÀ-ÿ’]{3,}/.test(t.replace(/\b(ou|et|sin|cos|tan)\b/g, '')) || /(^|\s)(Il|il|On|on|en|un|le|la|de|du|au|si|Si|se|ne|à)\s/.test(t); };
  // une formule passe en écriture mathématique, une phrase reste en texte
  const m = (h) => { h = typeof h === 'number' ? n(h) : String(h); return /class="(m|fig|tab)"|<pre/.test(h) || mots(h) ? h : M(h); };
  const eq = (h) => `<div class="eq">${M(h)}</div>`;
  const T = (t, e) => `<p>${t}</p>${e == null ? '' : eq(e)}`;
  const vec = (h) => `<span class="ve">${h}</span>`;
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
  // Chapitre : d = { id, code, titre, intro, niveau, matiere, themes: [[id, titre, but, vitrine, méthode, exemple, piège]…], minutes }
  const chapitre = (d, ecrire) => {
    const series = d.themes.map(([id, titre, but, vitrine, methode, exemple, piege]) => ({ id, titre, but, vitrine: m(vitrine), methode, exemple: exemple.map((x) => (Array.isArray(x) ? [m(x[0]), x[1]] : m(x))), piege })), questions = []; let s = '';
    const memes = (a, b) => a[0] * b[1] === a[1] * b[0];
    const finir = (Q) => {
      const o = { ...Q, i: Q.i || '', exp: Q.exp.map((x) => (Array.isArray(x) ? [m(x[0]), x[1]] : m(x))) };
      if (Q.vf !== undefined) { o.q = `<p>Vrai ou faux ?</p>${Q.q}`; o.choix = Q.vf ? [['Vrai'], ['Faux', Q.non]] : [['Faux'], ['Vrai', Q.non]]; o.ordre = Q.vf ? [0, 1] : [1, 0]; return o; }
      if (Q.ch) { const vus = new Set([nu(m(Q.ch[0]))]); o.choix = [[m(Q.ch[0])]]; for (const [t, e] of Q.ch.slice(1)) { const k = nu(m(t)); if (!vus.has(k) && o.choix.length < 4) { vus.add(k); o.choix.push([m(t), e]); } } if (o.choix.length < 3) return null; return o; }
      o.champs = (Q.rs || [Q.r]).map((v) => ({ v: F(v) })); if (!/\[\[0\]\]/.test(Q.q)) o.q += `<div class="eq">${Q.lab ? M(Q.lab + ' ') : ''}[[0]]${Q.u ? `<span class="un"> ${Q.u}</span>` : ''}</div>`;
      if (o.ens && new Set(o.champs.map((c) => c.v.join())).size < o.champs.length) return null;
      o.err = (Q.err || []).filter(([v]) => (Array.isArray(v) ? v.every(Number.isFinite) && v[1] : Number.isFinite(v))).map(([v, e]) => [F(v), e]).filter(([v]) => !(o.ens ? o.champs : o.champs.slice(0, 1)).some((c) => memes(c.v, v)));
      return o;
    };
    const q = (niv, nom, f) => questions.push({ id: `${d.code}-${s}-${nom}`, s, niv, f: (R) => { for (let k = 0; k < 400; k++) { const Q = f(R), o = Q && finir(Q); if (o) return o; } throw new Error('aucun tirage possible'); } });
    ecrire(q, (x) => { s = x; });
    const f = series.map((x) => x.id), controle = { minutes: d.minutes || 20 }; f.forEach((x) => { controle[x] = 0; }); for (let k = 0; k < 10; k++) controle[f[k % f.length]]++;
    const c = { id: d.id, matiere: d.matiere || 'maths', niveau: d.niveau || '2de', titre: d.titre, intro: d.intro, series, questions, nb: d.nb || 10, melange: Array.from({ length: 10 }, (_, k) => f[k % f.length]), controle };
    if (typeof window !== 'undefined') (window.CHAPITRES = window.CHAPITRES || []).push(c); return c;
  };
  return { ...B, M, frac, n, p, pw, F, m, eq, T, vec, coord, colonne, poly, tab, py, graphe, arr, inf, I, ineg, droite, chapitre };
})();
if (typeof module !== 'undefined') module.exports = Kit;
