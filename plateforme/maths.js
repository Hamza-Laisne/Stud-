// Écriture des maths en HTML et lecture des réponses des élèves
const Maths = (() => {
  const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
  const n = (v) => String(v).replace('-', '−').replace('.', ',');
  // une lettre seule est une variable, en italique
  // une unité après un nombre reste droite : 18 m, 7 h
  // les parenthèses qui entourent une fraction sont grandes
  const grand = (h) => { h = String(h); if (!h.includes('class="fr"')) return h; const pile = [], G = new Set(); for (let i = 0; i < h.length; i++) { if (h[i] === '(') pile.push(i); else if (h[i] === ')' && pile.length) { const a = pile.pop(); if (h.slice(a, i).includes('class="fr"') && (h.slice(a, i).match(/<i>/g) || []).length === (h.slice(a, i).match(/<\/i>/g) || []).length) { G.add(a); G.add(i); } } } return G.size ? [...h].map((x, i) => (G.has(i) ? `<span class="pg">${x}</span>` : x)).join('') : h; };
  const M = (h) => `<span class="m">${grand(h).replace(/ ?′/g, '<sup class="pr">′</sup>').replace(/ × 10<sup>/g, '\u00a0×\u00a010<sup>').replace(/ × 10(?=[⁻⁰¹²³⁴⁵⁶⁷⁸⁹])/g, '\u00a0×\u00a010').replace(/(\d|10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+|\]\]|<\/i><\/span>|<\/sup>) ([A-Za-zµ]+[²³]?(?:·[A-Za-z]+[⁻⁴¹²³]*)+|cm⁻¹|kΩ|MΩ|J\/\(kg·K\)|J\/\(kg·°C\)|W\/\(m·K\)|J\/mol|kJ\/mol|K\/W|W\/K|mS\/cm|S\/m|S·m²\/mol|mol\/s|N\/m|T|km\/h|km\/s|m\/s²|m\/s|kg\/m³|g\/cm³|[mµ]?g\/L|g\/mL|kg\/L|m?mol\/L|kJ\/kg|g\/mol|L\/mol|N\/kg|N\/C|V\/m|rad\/s|J\/s|J\/kg|J\/g|W\/m²|L\/min|L\/h|m³\/h|hab\/km²|kWh|kW|Wh|mL|min|mA|ms|µs|nm|µm|mm|cm|dm|km|mg|kg|kJ|MJ|kPa|hPa|Pa|kHz|Hz|dB|mol|m²|m³|mS|S|m|h|g|L|s|t|V|A|W|N|J|K|C|F)(?![\wÀ-ÿ(²³])/g, '$1 <span class="u">$2</span>').replace(/°C?(?![A-Za-z])/g, '<span class="u dg">$&</span>').replace(/<span class="u(?: \w+)?">[^<]*<\/span>|<\/?[a-z][^>]*>|[A-Za-zÀ-ÿℓρπ]+/g, (t) => (/^[A-Za-zℓρπ]$/.test(t) ? `<em${/[A-Z]/.test(t) ? ' class="g"' : ''}>${t}</em>` : /^([abckmn][xy]|ab|mn|xy|uv|[xt]e|Ce|πt|mt|cz|d[xt])$/.test(t) ? t.replace(/./g, '<em>$&</em>') : t))}</span>`;
  const frac = (a, b) => `<span class="fr"><i>${a}</i><b class="sr"> sur </b><i>${b}</i></span>`;
  // nombre rationnel p/q, simplifié
  const Q = (p, q = 1) => { if (q < 0) { p = -p; q = -q; } const g = pgcd(p, q) || 1; p /= g; q /= g; return q === 1 ? n(p) : (p < 0 ? '−' : '') + frac(Math.abs(p), q); };
  const cx = (a, x = 'x') => (a === 1 ? x : a === -1 ? '−' + x : n(a) + x);
  const plus = (b) => (b === 0 ? '' : b > 0 ? ' + ' + n(b) : ' − ' + n(-b));
  const lin = (a, b, x = 'x') => (a === 0 ? n(b) : cx(a, x) + plus(b));
  const par = (a, b) => `(${lin(a, b)})`;
  const c2 = 'x<sup>2</sup>';
  const rac = (v) => `<span class="ra"><svg viewBox="0 0 10 20" preserveAspectRatio="none" aria-hidden="true"><path d="M.3 12.2 2.6 10.8 5.6 19 9.8 .7"/></svg><b class="sr">racine de </b><span>${v}</span></span>`;
  // espaces insécables avant les unités, la ponctuation double et autour des signes, hors formules
  const ins = (h) => { let d = 0; return String(h).replace(/(^|[^\d,])1 unités/g, '$11 unité').replace(/<\/?[a-z][^>]*>| (?=(?:€|%|cm|km|ans|m)(?![A-Za-zÀ-ÿ])|[?!:»])| ([=+−×÷>]) /g, (t, s) => {
    if (t[0] === '<') { if (d) d += /^<span/.test(t) ? 1 : t === '</span>' ? -1 : 0; else if (/^<span class="m"/.test(t)) d = 1; return t; }
    return d ? t : s ? `\u00a0${s}\u00a0` : '\u00a0'; }); };
  const ens = (...v) => (v.length ? `S = {${v.join(' ; ')}}` : 'S = ∅');
  // « −3,5 », « -7/2 », « x = 4 » → [numérateur, dénominateur], ou null
  const lire = (s) => {
    s = String(s).replace(/\s/g, '').replace(/[−–]/g, '-').replace(/,/g, '.').replace(/^x=/i, '').replace(/^\+/, '').replace(/^-\((.*)\)$/, '-$1');
    const m = s.match(/^(-?)(\d+(?:\.\d+)?|\.\d+)(?:\/(-?)(\d+(?:\.\d+)?))?$/); if (!m) return null;
    const dec = (t) => (t.split('.')[1] || '').length, k = 10 ** Math.max(dec(m[2]), dec(m[4] || ''));
    const p = Math.round(+m[2] * k) * (m[1] ? -1 : 1) * (m[3] ? -1 : 1), q = Math.round(+(m[4] || 1) * k);
    return q ? [p, q] : null;
  };
  const egal = (a, b) => a[0] * b[1] === a[1] * b[0];
  const proche = (a, b) => Math.abs(a[0] / a[1] - b[0] / b[1]) < .02;
  // Hasard reproductible : une même graine redonne la même question
  const hasard = (g) => {
    const f = () => { g = (g + 0x6D2B79F5) | 0; let t = Math.imul(g ^ (g >>> 15), 1 | g); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const R = { f, int: (a, b) => a + Math.floor(f() * (b - a + 1)), un: (l) => l[Math.floor(f() * l.length)], signe: () => (f() < .5 ? -1 : 1),
      nz: (a, b) => { let v; do v = R.int(a, b); while (!v); return v; }, melange: (l) => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = R.int(0, i); [l[i], l[j]] = [l[j], l[i]]; } return l; } };
    return R;
  };
  return { pgcd, n, M, frac, Q, cx, plus, lin, par, c2, rac, ens, ins, lire, egal, proche, hasard };
})();
if (typeof module !== 'undefined') module.exports = Maths;
