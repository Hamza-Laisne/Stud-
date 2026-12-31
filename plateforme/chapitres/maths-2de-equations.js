// Maths, 2de : Équations. Chaque question est une fonction du hasard R : les nombres changent à chaque fois.
// q(série, nom, niveau 1 à 3, type, fonction)
// qcm  : { q, choix: [[bonne réponse], [fausse, « pourquoi c'est faux »], …], ordre (facultatif, sinon mélangé), exp }
// trou : { q avec [[0]] [[1]]…, champs: [{ v: [p, q] } ou { opts, v }], ens (ordre libre), err: [[valeur, message]], exp }
// exp  : les étapes, « calcul » ou [« calcul », « ce qu'on a fait »].   eq : les deux membres, pour vérifier.
(() => {
  const { n, M, frac, Q, cx, plus, lin, par, c2, rac, ens, pgcd } = typeof require === 'function' ? require('../maths') : Maths;
  const E = (g, d) => M(`${g} = ${d}`), eqs = (g, d) => `<div class="eq">${E(g, d)}</div>`, qs = (h) => `<div class="eq">${M(h)}</div>`;
  const F = (v, d = 1) => ({ v: [v, d] }), ou = ' ou ', p = (v) => (v < 0 ? `(${n(v)})` : n(v));
  const RES = '<p>Résous l’équation.</p>', DEUX = '<p>Résous l’équation. Écris les deux solutions, dans l’ordre que tu veux.</p>', XX = qs('x = [[0]]' + ou + 'x = [[1]]'), X1 = qs('x = [[0]]');
  const bouge = (b, x = '') => `on ${b > 0 ? 'enlève' : 'ajoute'} ${x && Math.abs(b) === 1 ? '' : n(Math.abs(b))}${x} des deux côtés`, divise = (a) => `on divise par ${n(a)}`;
  const deux = (a, b) => `${E('x', a)} ou ${E('x', b)}`;
  const carre = (h) => `${h}<sup>2</sup>`;

  const series = [
    { id: 'deg1', titre: 'Premier degré', but: 'Isoler x en faisant la même chose des deux côtés', vitrine: E('5x − 7', '2x + 8'),
      methode: ['On regroupe les x d’un côté et les nombres de l’autre.', 'Ce qu’on fait d’un côté, on le fait aussi de l’autre.', 'À la fin, on divise par le nombre devant x.'],
      exemple: [E('5x − 7', '2x + 8'), [E('3x − 7', '8'), 'on enlève 2x des deux côtés'], [E('3x', '15'), 'on ajoute 7 des deux côtés'], [E('x', '5'), 'on divise par 3']], piege: 'Dans −6x = 15, on divise par −6. On n’ajoute pas 6.' },
    { id: 'prod', titre: 'Produit nul', but: 'Factoriser pour trouver toutes les solutions', vitrine: E('x(x − 7)', '0'),
      methode: ['Un produit est nul si au moins un de ses facteurs est nul.', 'S’il y a des x², on met tout à gauche pour avoir 0 à droite.', 'On factorise, puis on résout chaque facteur.'],
      exemple: [E(c2, '7x'), [E(c2 + ' − 7x', '0'), 'on met tout à gauche'], [E('x(x − 7)', '0'), 'on factorise par x'], [M('x = 0 ou x = 7'), 'un des facteurs est nul']], piege: 'On ne divise jamais par x : on perdrait la solution 0.' },
    { id: 'carre', titre: 'Équations x² = a', but: 'Deux solutions, une seule ou aucune', vitrine: E(c2, '20'),
      methode: ['Si a est positif : deux solutions, √a et −√a.', 'Si a = 0 : une seule solution, 0.', 'Si a est négatif : aucune solution, car un carré n’est jamais négatif.'],
      exemple: [E(c2, '20'), [M(`x = ${rac(20)} ou x = −${rac(20)}`), '20 est positif'], [M(`x = 2${rac(5)} ou x = −2${rac(5)}`), 'car 20 = 4 × 5']], piege: 'N’oublie pas la solution négative.' },
    { id: 'quot', titre: 'Équations avec quotient', but: 'Valeur interdite et produit en croix', vitrine: E(frac('x + 4', 'x − 1'), '3'),
      methode: ['On cherche la valeur interdite : celle qui rend le dénominateur nul.', 'On résout : numérateur égal à 0, ou produit en croix.', 'On enlève la valeur interdite si elle apparaît dans les solutions.'],
      exemple: [[E(frac('x + 4', 'x − 1'), '3'), 'valeur interdite : 1'], [E('x + 4', '3(x − 1)'), 'on multiplie par x − 1'], [E('x + 4', '3x − 3'), 'on développe'], [E('7', '2x'), 'on enlève x et on ajoute 3'], [E('x', frac(7, 2)), 'on divise par 2']], piege: 'Un quotient est nul quand son numérateur est nul, pas son dénominateur.' },
    { id: 'isol', titre: 'Isoler une variable', but: 'Exprimer une lettre en fonction des autres', vitrine: E('3x + 2y', '12'),
      methode: ['On fait comme pour une équation, avec des lettres.', 'On défait les opérations une par une.', 'Pour enlever un carré, on prend la racine carrée, si la grandeur est positive.'],
      exemple: [E('3x + 2y', '12'), [E('2y', '12 − 3x'), 'on enlève 3x des deux côtés'], [E('y', `6 − ${frac(3, 2)}x`), 'on divise tout par 2']], piege: 'On divise tous les termes, pas seulement le premier.' },
    { id: 'prob', titre: 'Problèmes', but: 'Passer de l’énoncé à l’équation', vitrine: E(frac('34 + x', '4'), '12'),
      methode: ['On choisit l’inconnue et on dit ce qu’elle représente.', 'On traduit l’énoncé par une équation, puis on la résout.', 'On vérifie que le résultat a du sens.'],
      exemple: ['3 t‑shirts à x € et un pull à 25 € coûtent 61 €.', [E('3x + 25', '61'), 'on traduit'], [E('3x', '36'), 'on enlève 25'], [E('x', '12'), 'un t‑shirt coûte 12 €']], piege: 'Relis la question : on ne demande pas toujours x.' },
  ];

  const T = [];
  // un message d'erreur qui tomberait sur une bonne réponse est retiré
  const memes = (a, b) => a[0] * b[1] === a[1] * b[0];
  const q = (s, id, niv, type, f) => T.push({ id: s + '-' + id, s, niv, type, f: (R) => { const Q = f(R); if (Q.err) Q.err = Q.err.filter(([v]) => !(Q.ens ? Q.champs : Q.champs.slice(0, 1)).some((c) => memes(c.v, v))); return Q; } });
  // « Clique sur la ligne fausse » : lignes, rang de la ligne fausse, pourquoi, bonne résolution
  const erreur = (s, id, f) => q(s, id, 3, 'qcm', (R) => { const { depart, lignes, faux, pourquoi, ...r } = f(R), L = lignes.map((l, i) => [l, i < faux ? 'Cette ligne est juste. L’erreur est plus bas.' : 'Cette ligne suit bien la précédente. L’erreur est plus haut.']);
    const choix = [[lignes[faux]], ...L.filter((_, i) => i !== faux)], ordre = lignes.map((_, i) => (i === faux ? 0 : i < faux ? i + 1 : i));
    return { q: `<p>Voici la copie d’un élève. Touche la ligne qui contient l’erreur.</p><div class="eq">${depart}</div>`, choix, ordre, exp: [pourquoi, ...r.exp], eq: r.eq, sol: r.sol }; });

  /* ---------- Premier degré ---------- */
  q('deg1', 'ajout', 1, 'trou', (R) => { let a, x; do { a = R.nz(-12, 12); x = R.nz(-12, 12); } while (a + x === 0); const c = a + x;
    return { q: `${RES}${eqs(lin(1, a), n(c))}${X1}`, champs: [F(x)], err: [[[c + a, 1], `Pour isoler x, ${bouge(a)} : ${n(c)}${plus(-a)}.`], [[-x, 1], `Le signe est faux : ${n(c)}${plus(-a)} = ${n(x)}.`]],
      exp: [E(lin(1, a), n(c)), [E('x', n(c) + plus(-a)), bouge(a)], E('x', n(x))], eq: [(t) => t + a, () => c], sol: [x] }; });
  q('deg1', 'simple', 1, 'trou', (R) => { const a = R.int(2, 9), x = R.nz(-9, 9), b = R.nz(-12, 12), c = a * x + b;
    return { q: `${RES}${eqs(lin(a, b), n(c))}${X1}`, champs: [F(x)], err: [[[c + b, a], `Pour enlever ${n(b)} à gauche, ${bouge(b)}. Tu as fait l’inverse à droite.`], [[c - b, 1], `C’est la valeur de ${a}x. Il reste à diviser par ${a}.`], [[-x, 1], `Le signe est faux : ${n(a * x)} ÷ ${a} = ${n(x)}.`]],
      exp: [E(lin(a, b), n(c)), [E(cx(a), n(a * x)), bouge(b)], [E('x', n(x)), divise(a)]], eq: [(t) => a * t + b, () => c], sol: [x] }; });
  q('deg1', 'diviser', 1, 'qcm', (R) => { let a, b; do { a = R.int(2, 9); b = R.int(2, 20); } while (b % a === 0 || a % b === 0);
    return { q: `${RES}${eqs(`−${a}x`, b)}`, choix: [[E('x', Q(-b, a))], [E('x', n(b + a)), `Entre −${a} et x, c’est une multiplication : on divise par −${a}, on n’ajoute pas ${a}.`], [E('x', Q(b, a)), `Tu as divisé par ${a}. Il faut diviser par −${a}, donc le résultat est négatif.`], [E('x', Q(-a, b)), `C’est l’inverse : on divise ${b} par −${a}, donc ${b} va en haut.`]],
      exp: [E(`−${a}x`, b), [E('x', frac(b, '−' + a)), divise(-a)], [E('x', Q(-b, a)), 'un positif divisé par un négatif est négatif']], eq: [(t) => -a * t, () => b], sol: [-b / a] }; });
  q('deg1', 'tester', 1, 'qcm', (R) => { let a, c, x, b, d; do { a = R.int(3, 8); c = R.int(-4, 2); x = R.nz(-6, 6); b = R.nz(-9, 9); d = (a - c) * x + b; } while (!c || c === 1 || !d || Math.abs(x) === 1);
    const fois = (k) => (k === -1 ? '−' : `${n(k)} × `) + p(x);
    const t = (v) => `Avec ${n(v)}, le membre de gauche vaut ${n(a * v + b)} et celui de droite ${n(c * v + d)}. Ce n’est pas égal.`;
    return { q: `<p>Quel nombre est solution ? Remplace x par chaque nombre pour tester.</p>${eqs(lin(a, b), lin(c, d))}`, choix: [[M(n(x))], [M(n(-x)), t(-x)], [M(n(x + 1)), t(x + 1)], [M(n(x - 1 || x + 2)), t(x - 1 || x + 2)]],
      exp: [`On remplace x par ${n(x)}.`, [M(`${fois(a)}${plus(b)} = ${n(a * x + b)}`), 'membre de gauche'], [M(`${fois(c)}${plus(d)} = ${n(c * x + d)}`), 'membre de droite'], `Les deux membres sont égaux : ${n(x)} est la solution.`], eq: [(t) => a * t + b, (t) => c * t + d], sol: [x] }; });
  q('deg1', 'moins', 2, 'trou', (R) => { const a = R.int(2, 7), x = R.nz(-8, 8), b = R.int(1, 15), c = b - a * x;
    return { q: `${RES}${eqs(`${b} − ${a}x`, n(c))}${X1}`, champs: [F(x)], err: [[[-x, 1], `Le nombre devant x est −${a}, pas ${a}. On divise donc par −${a}.`], [[c - b, 1], `C’est la valeur de −${a}x. Il reste à diviser par −${a}.`]],
      exp: [E(`${b} − ${a}x`, n(c)), [E(`−${a}x`, n(c - b)), bouge(b)], [E('x', n(x)), divise(-a)]], eq: [(t) => b - a * t, () => c], sol: [x] }; });
  q('deg1', 'etapes', 2, 'trou', (R) => { const c = R.int(2, 6), k = R.int(2, 6), a = c + k, x = R.nz(-8, 8), b = R.nz(-10, 10), d = k * x + b;
    if (!d) return { ...etp(a, b, c, k, x + 1 || 2) }; return etp(a, b, c, k, x); });
  function etp(a, b, c, k, x) { const d = k * x + b; return { q: `<p>Complète les étapes : les x à gauche, les nombres à droite.</p>${eqs(lin(a, b), d ? lin(c, d) : cx(c))}${qs('[[0]]x = [[1]]')}${X1.replace('[[0]]', '[[2]]')}`, champs: [F(k), F(d - b), F(x)],
    err: [[[a + c, 1], `Pour enlever ${c}x à droite, on enlève ${c}x des deux côtés : ${a}x − ${c}x = ${k}x.`]],
    exp: [E(lin(a, b), d ? lin(c, d) : cx(c)), [E(lin(k, b), n(d)), bouge(c, 'x')], [E(cx(k), n(d - b)), bouge(b)], [E('x', n(x)), divise(k)]], eq: [(t) => a * t + b, (t) => c * t + d], sol: [x] }; }
  q('deg1', 'fraction', 2, 'trou', (R) => { let a, b, c, d; do { a = R.int(2, 9); c = R.nz(-6, 6); b = R.nz(-12, 12); d = R.nz(-12, 12); } while (a - c < 2 || (d - b) % (a - c) === 0);
    const P = d - b, k = a - c;
    return { q: `<p>Résous l’équation. La solution est une fraction : écris-la comme 7/2.</p>${eqs(lin(a, b), lin(c, d))}${X1}`, champs: [F(P, k)], err: [[[-P, k], `Le signe est faux : ${n(d)}${plus(-b)} = ${n(P)}.`], [[k, P], `C’est l’inverse : ${k}x = ${n(P)} donne x = ${n(P)}/${k}.`], [[d + b, k], `Pour enlever ${n(b)} à gauche, ${bouge(b)}.`], [[P, a + c || 1], `Pour enlever ${cx(c)} à droite, ${bouge(c, 'x')}.`]],
      exp: [E(lin(a, b), lin(c, d)), [E(lin(k, b), n(d)), bouge(c, 'x')], [E(cx(k), n(P)), bouge(b)], [E('x', Q(P, k)), divise(k)]], eq: [(t) => a * t + b, (t) => c * t + d], sol: [P / k] }; });
  q('deg1', 'quart', 2, 'trou', (R) => { const a = R.int(2, 8), k = R.nz(-7, 7), b = R.nz(-9, 9), c = k + b;
    return { q: `${RES}${eqs(frac('x', a) + plus(b), n(c))}${X1}`, champs: [F(a * k)], err: [[[k, a], `x est divisé par ${a}. Pour l’isoler, on multiplie par ${a}, on ne divise pas encore.`], [[k, 1], `C’est la valeur de x/${a}. Il reste à multiplier par ${a}.`], [[a * (c + b), 1], `Pour enlever ${n(b)} à gauche, ${bouge(b)}.`]],
      exp: [E(frac('x', a) + plus(b), n(c)), [E(frac('x', a), n(k)), bouge(b)], [E('x', n(a * k)), `on multiplie par ${a}`]], eq: [(t) => t / a + b, () => c], sol: [a * k] }; });
  q('deg1', 'quotient', 2, 'trou', (R) => { let a, b, k, x, d; do { a = R.int(2, 6); k = R.int(2, 6); x = R.nz(-8, 8); b = R.nz(-9, 9); d = (a * x + b) / k; } while (!Number.isInteger(d) || !d || a === k);
    return { q: `${RES}${eqs(frac(lin(a, b), k), n(d))}${X1}`, champs: [F(x)], err: [[[d - b, a], `Tout le numérateur est divisé par ${k} : on commence par multiplier par ${k}.`], [[d * k - b, 1], `C’est la valeur de ${a}x. Il reste à diviser par ${a}.`], [[d * k + b, a], `Pour enlever ${n(b)}, ${bouge(b)}.`]],
      exp: [E(frac(lin(a, b), k), n(d)), [E(lin(a, b), n(d * k)), `on multiplie par ${k}`], [E(cx(a), n(a * x)), bouge(b)], [E('x', n(x)), divise(a)]], eq: [(t) => (a * t + b) / k, () => d], sol: [x] }; });
  q('deg1', 'parentheses', 2, 'qcm', (R) => { let k, a, b, c, x, f; do { k = R.int(3, 7); b = R.int(1, k - 1); a = R.int(2, 7); x = R.nz(-9, 9); c = (k - b) * x - k * a; f = [c + a, k - b]; } while (!c || f[0] % f[1] || Math.abs(f[0] / f[1]) === Math.abs(x));
    return { q: `${RES}${eqs(`${k}(x − ${a})`, lin(b, c))}`, choix: [[E('x', n(x))], [E('x', n(f[0] / f[1])), `Tu as oublié de multiplier ${a} par ${k} : ${k}(x − ${a}) = ${k}x − ${k * a}.`], [E('x', n(-x)), `Le signe est faux : ${n((k - b) * x)} ÷ ${k - b} = ${n(x)}.`]],
      exp: [E(`${k}(x − ${a})`, lin(b, c)), [E(`${k}x − ${k * a}`, lin(b, c)), 'on développe'], [E(`${cx(k - b)} − ${k * a}`, n(c)), bouge(b, 'x')], [E(cx(k - b), n(c + k * a)), bouge(-k * a)], ...(k - b > 1 ? [[E('x', n(x)), divise(k - b)]] : [])], eq: [(t) => k * (t - a), (t) => b * t + c], sol: [x] }; });
  q('deg1', 'conclure', 3, 'trou', (R) => { const k = R.int(2, 5), a = R.int(2, 4), b = R.int(1, 6), inf = R.f() < .4; let c = k * b; if (!inf) do c = R.nz(-15, 15); while (c === k * b);
    return { q: `<p>Développe le membre de gauche, puis conclus.</p>${eqs(`${k}${par(a, b)}`, lin(k * a, c))}${eqs(`${k * a}x + [[0]]`, lin(k * a, c))}<p class="phrase">Cette équation [[1]]</p>`, champs: [F(k * b), { opts: ['a pour solution 0', 'n’a aucune solution', 'est vraie pour tous les nombres'], v: inf ? 2 : 1 }], err: [[[b, 1], `${k} multiplie toute la parenthèse : ${k} × ${b} = ${k * b}.`]],
      exp: [E(`${k}${par(a, b)}`, lin(k * a, c)), [E(lin(k * a, k * b), lin(k * a, c)), 'on développe'], [inf ? E(n(k * b), n(c)) : `« ${n(k * b)} égal à ${n(c)} »`, `on enlève ${k * a}x des deux côtés`], inf ? 'C’est toujours vrai : tous les nombres sont solutions.' : 'C’est impossible : l’équation n’a aucune solution.'], eq: [(t) => k * (a * t + b), (t) => k * a * t + c], sol: inf ? 'tous' : [] }; });
  q('deg1', 'fractions', 3, 'trou', (R) => { const [a, b] = R.un([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 7]]), k = R.nz(-4, 4), x = a * b * k, c = (b - a) * k;
    return { q: `${RES}${eqs(`${frac('x', a)} − ${frac('x', b)}`, n(c))}${X1}`, champs: [F(x)], err: [[[c * (a - b), 1], `On ne soustrait pas les dénominateurs. On met d’abord les deux fractions sur ${a * b}.`], [[c, 1], `Il faut d’abord mettre les fractions au même dénominateur : ${a * b}.`]],
      exp: [E(`${frac('x', a)} − ${frac('x', b)}`, n(c)), [E(`${frac(b + 'x', a * b)} − ${frac(a + 'x', a * b)}`, n(c)), `même dénominateur : ${a * b}`], [E(frac(cx(b - a), a * b), n(c)), 'on soustrait'], [E(cx(b - a), n(c * a * b)), `on multiplie par ${a * b}`], ...(b - a > 1 ? [[E('x', n(x)), divise(b - a)]] : [])], eq: [(t) => t / a - t / b, () => c], sol: [x] }; });
  q('deg1', 'double', 3, 'trou', (R) => { let k, m, a, b, x, P; do { k = R.int(3, 7); m = R.int(2, k - 1); a = R.int(1, 6); b = R.int(1, 6); P = m * b + k * a; x = P / (k - m); } while (!Number.isInteger(x) || k - m < 2);
    return { q: `${RES}${eqs(`${k}(x − ${a})`, `${m}(x + ${b})`)}${X1}`, champs: [F(x)], err: [[[b + a, k - m], `${k} et ${m} multiplient toute leur parenthèse, y compris ${a} et ${b}.`], [[m * b - k * a, k - m], `Pour enlever −${k * a} à gauche, on ajoute ${k * a} des deux côtés.`]],
      exp: [E(`${k}(x − ${a})`, `${m}(x + ${b})`), [E(`${k}x − ${k * a}`, `${m}x + ${m * b}`), 'on développe'], [E(`${k - m}x − ${k * a}`, m * b), `on enlève ${m}x des deux côtés`], [E(`${k - m}x`, P), `on ajoute ${k * a} des deux côtés`], [E('x', x), divise(k - m)]], eq: [(t) => k * (t - a), (t) => m * (t + b)], sol: [x] }; });
  erreur('deg1', 'erreur', (R) => { const c = R.int(2, 4), k = R.int(2, 5), a = c + k, b = R.int(2, 9), x = R.int(2, 6), d = k * x + b, cas = R.int(0, 1);
    return { depart: E(`${a}x + ${b}`, `${c}x + ${d}`), lignes: cas ? [E(`${k}x + ${b}`, d), E(`${k}x`, d - b), E('x', d - b - k)] : [E(`${k}x + ${b}`, d), E(`${k}x`, d + b), E('x', Q(d + b, k))], faux: cas ? 2 : 1,
      pourquoi: cas ? `${k} multiplie x : on divise par ${k}, on ne soustrait pas ${k}.` : `Pour enlever + ${b} à gauche, on enlève ${b} des deux côtés : ${d} − ${b}, pas ${d} + ${b}.`,
      exp: [E(`${k}x + ${b}`, d), [E(`${k}x`, d - b), bouge(b)], [E('x', x), divise(k)]], eq: [(t) => a * t + b, (t) => c * t + d], sol: [x] }; });

  /* ---------- Produit nul ---------- */
  q('prod', 'cours', 1, 'trou', () => ({ q: '<p>Complète la propriété.</p><p class="phrase">Un produit est nul si [[0]] de ses facteurs est [[1]]</p>', champs: [{ opts: ['au moins un', 'chacun', 'aucun'], v: 0 }, { opts: ['égal à 1', 'nul', 'positif'], v: 1 }],
    exp: ['Un seul zéro suffit pour que le produit soit nul.', M('5 × 0 = 0'), 'Un produit est nul si au moins un de ses facteurs est nul.'] }));
  q('prod', 'simple', 1, 'trou', (R) => { let a, b; do { a = R.int(1, 9); b = R.int(1, 9); } while (a === b);
    return { q: `${DEUX}${eqs(`(x − ${a})(x + ${b})`, '0')}${XX}`, champs: [F(a), F(-b)], ens: true, err: [[[-a, 1], `x − ${a} = 0 donne x = ${a}. Ne recopie pas le signe de la parenthèse.`], [[b, 1], `x + ${b} = 0 donne x = −${b}. Ne recopie pas le signe de la parenthèse.`]],
      exp: [E(`(x − ${a})(x + ${b})`, '0'), [`${E(`x − ${a}`, 0)} ou ${E(`x + ${b}`, 0)}`, 'un des facteurs est nul'], deux(a, '−' + b)], eq: [(t) => (t - a) * (t + b), () => 0], sol: [a, -b] }; });
  q('prod', 'facteurx', 1, 'qcm', (R) => { let a, b; do { a = R.int(2, 7); b = R.int(2, 9); } while (b % a === 0 || b * b === a);
    return { q: `${RES}${eqs(`x(${a}x − ${b})`, 0)}`, choix: [[M('x = 0 ou x = ') + M(Q(b, a))], [E('x', Q(b, a)), 'Il manque une solution : le premier facteur, c’est x, et il peut être nul.'], [M('x = 0 ou x = ') + M(Q(a, b)), `${a}x = ${b} donne x = ${b} ÷ ${a}, pas l’inverse.`], [M('x = 0 ou x = ') + M(n(b)), `${a}x = ${b} : il reste à diviser ${b} par ${a}.`]],
      exp: [E(`x(${a}x − ${b})`, 0), [`${E('x', 0)} ou ${E(`${a}x − ${b}`, 0)}`, 'un des facteurs est nul'], [`${E('x', 0)} ou ${E(a + 'x', b)}`, `on ajoute ${b}`], [deux(0, Q(b, a)), divise(a)]], eq: [(t) => t * (a * t - b), () => 0], sol: [0, b / a] }; });
  q('prod', 'etapes', 1, 'trou', (R) => { const a = R.int(2, 12);
    return { q: `<p>Factorise par x, puis donne l’autre solution.</p>${eqs(`${c2} + ${a}x`, 0)}${qs('x(x + [[0]]) = 0')}${qs('x = 0 ou x = [[1]]')}`, champs: [F(a), F(-a)],
      exp: [E(`${c2} + ${a}x`, 0), [E(`x(x + ${a})`, 0), 'x est en facteur dans les deux termes'], [`${E('x', 0)} ou ${E(`x + ${a}`, 0)}`, 'un des facteurs est nul'], deux(0, '−' + a)], eq: [(t) => t * t + a * t, () => 0], sol: [0, -a] }; });
  q('prod', 'coef', 2, 'trou', (R) => { let a, b, c; do { a = R.int(2, 6); b = R.nz(-9, 9); c = R.nz(-9, 9); } while (b % a === 0 || -b / a === c);
    return { q: `${DEUX}${eqs(par(a, b) + par(1, -c), '0')}${XX}`, champs: [F(-b, a), F(c)], ens: true, err: [[[b, a], `${lin(a, b)} = 0 donne ${a}x = ${n(-b)} : le signe change.`], [[-b, 1], `${a}x = ${n(-b)} : il reste à diviser par ${a}.`], [[-c, 1], `${lin(1, -c)} = 0 donne x = ${n(c)}. Ne recopie pas le signe de la parenthèse.`], [[a, -b], `C’est l’inverse : ${a}x = ${n(-b)} donne x = ${n(-b)}/${a}.`]],
      exp: [E(par(a, b) + par(1, -c), '0'), [`${E(lin(a, b), 0)} ou ${E(lin(1, -c), 0)}`, 'un des facteurs est nul'], `${E(a + 'x', n(-b))} ou ${E('x', n(c))}`, [deux(Q(-b, a), n(c)), `on divise par ${a} à gauche`]], eq: [(t) => (a * t + b) * (t - c), () => 0], sol: [-b / a, c] }; });
  q('prod', 'oppose', 2, 'trou', (R) => { let a, b, c; do { a = R.int(2, 5); b = R.int(1, 9); c = R.int(2, 9); } while (b % a === 0);
    return { q: `${DEUX}${eqs(`(${a}x + ${b})(${c} − x)`, '0')}${XX}`, champs: [F(-b, a), F(c)], ens: true, err: [[[-c, 1], `${c} − x = 0 donne x = ${c} : vérifie, ${c} − ${c} = 0.`], [[b, a], `${a}x + ${b} = 0 donne ${a}x = −${b} : le signe change.`], [[-b, 1], `${a}x = −${b} : il reste à diviser par ${a}.`]],
      exp: [E(`(${a}x + ${b})(${c} − x)`, '0'), [`${E(`${a}x + ${b}`, 0)} ou ${E(`${c} − x`, 0)}`, 'un des facteurs est nul'], `${E(a + 'x', '−' + b)} ou ${E(c, 'x')}`, deux(Q(-b, a), c)], eq: [(t) => (a * t + b) * (c - t), () => 0], sol: [-b / a, c] }; });
  q('prod', 'carre', 2, 'qcm', (R) => { const a = R.int(2, 12);
    return { q: `${RES}${eqs(c2, a + 'x')}`, choix: [[M(`x = 0 ou x = ${a}`)], [E('x', a), `Tu as divisé par x et perdu une solution : 0 marche aussi, car 0² = ${a} × 0.`], [M(`x = −${a} ou x = ${a}`), `Tu as résolu x² = ${a * a}. Ici, il y a encore un x à droite.`], [M(`x = ${rac(a)} ou x = −${rac(a)}`), `Tu as résolu x² = ${a}. Ici, il y a encore un x à droite.`]],
      exp: [E(c2, a + 'x'), [E(`${c2} − ${a}x`, 0), 'on met tout à gauche'], [E(`x(x − ${a})`, 0), 'on factorise par x'], [deux(0, a), 'un des facteurs est nul']], eq: [(t) => t * t, (t) => a * t], sol: [0, a] }; });
  q('prod', 'coefx2', 2, 'trou', (R) => { let a, b; do { a = R.int(2, 8); b = R.int(2, 12); } while (a === b);
    return { q: `${DEUX}${eqs(a + c2, cx(b))}${XX}`, champs: [F(0), F(b, a)], ens: true, err: [[[a, b], `C’est l’inverse : ${a}x = ${b} donne x = ${b}/${a}.`], [[-b, a], `${a}x − ${b} = 0 donne ${a}x = ${b}, positif.`]],
      exp: [E(a + c2, cx(b)), [E(`${a}${c2} − ${cx(b)}`, 0), 'on met tout à gauche'], [E(`x(${a}x − ${b})`, 0), 'on factorise par x'], `${E('x', 0)} ou ${E(a + 'x', b)}`, [deux(0, Q(b, a)), divise(a)]], eq: [(t) => a * t * t, (t) => b * t], sol: [0, b / a] }; });
  q('prod', 'unique', 2, 'qcm', (R) => { let a, b; do { a = R.int(2, 7); b = R.int(2, 9); } while (b % a === 0 || a % b === 0);
    return { q: `${RES}${eqs(carre(`(${a}x − ${b})`), 0)}`, choix: [[E('x', Q(b, a))], [M('x = ') + M(Q(b, a)) + ' ou ' + M('x = ') + M(Q(-b, a)), `Les deux facteurs sont identiques : ils donnent la même solution.`], ['Aucune solution', 'Seul un carré strictement négatif est impossible. Un carré peut être nul.'], [E('x', Q(a, b)), `C’est l’inverse : ${a}x = ${b} donne x = ${b} ÷ ${a}.`]],
      exp: [E(`(${a}x − ${b})(${a}x − ${b})`, 0), [E(`${a}x − ${b}`, 0), 'les deux facteurs sont identiques'], [E(a + 'x', b), `on ajoute ${b}`], [E('x', Q(b, a)), divise(a)]], eq: [(t) => (a * t - b) ** 2, () => 0], sol: [b / a] }; });
  q('prod', 'commun', 3, 'qcm', (R) => { const a = R.int(1, 6), b = R.int(1, 5), c = R.int(2, 6);
    return { q: `<p>On veut résoudre cette équation. Quelle factorisation est juste ?</p>${eqs(`(x + ${a})(x − ${b})`, `${c}(x + ${a})`)}`, choix: [[E(`(x + ${a})(x − ${b + c})`, 0)], [E(`x − ${b}`, c), `Tu as divisé par x + ${a} : on perd la solution −${a}.`], [E(`(x + ${a})(x${plus(c - b)})`, 0), `En passant à gauche, ${c}(x + ${a}) est soustrait : dans la parenthèse, il faut −${c}.`]],
      exp: [E(`(x + ${a})(x − ${b})`, `${c}(x + ${a})`), [E(`(x + ${a})(x − ${b}) − ${c}(x + ${a})`, 0), 'on met tout à gauche'], [E(`(x + ${a})(x − ${b} − ${c})`, 0), `x + ${a} est en facteur`], E(`(x + ${a})(x − ${b + c})`, 0)], eq: [(t) => (t + a) * (t - b), (t) => c * (t + a)], sol: [-a, b + c] }; });
  q('prod', 'communs', 3, 'trou', (R) => { const a = R.int(1, 8), b = R.int(1, 6), c = R.int(2, 7);
    return { q: `${DEUX}${eqs(`(x + ${a})(x − ${b})`, `${c}(x + ${a})`)}${XX}`, champs: [F(-a), F(b + c)], ens: true, err: [[[a, 1], `x + ${a} = 0 donne x = −${a}.`], [[b - c, 1], `On soustrait ${c}(x + ${a}) : la parenthèse devient x − ${b} − ${c}.`], [[-b - c, 1], `x − ${b + c} = 0 donne x = ${b + c}.`]],
      exp: [E(`(x + ${a})(x − ${b}) − ${c}(x + ${a})`, 0), [E(`(x + ${a})(x − ${b} − ${c})`, 0), `x + ${a} est en facteur`], E(`(x + ${a})(x − ${b + c})`, 0), [deux('−' + a, b + c), 'un des facteurs est nul']], eq: [(t) => (t + a) * (t - b), (t) => c * (t + a)], sol: [-a, b + c] }; });
  q('prod', 'identite', 3, 'trou', (R) => { const a = R.int(2, 9), s = R.signe();
    return { q: `<p>Reconnais une identité remarquable. Il n’y a qu’une solution.</p>${eqs(`${c2} ${s > 0 ? '−' : '+'} ${2 * a}x + ${a * a}`, 0)}${X1}`, champs: [F(s * a)], err: [[[-s * a, 1], `(x ${s > 0 ? '−' : '+'} ${a})² = 0 donne x ${s > 0 ? '−' : '+'} ${a} = 0, donc x = ${n(s * a)}.`], [[s * a * a, 1], `${a * a} est le carré de ${a} : l’expression vaut (x ${s > 0 ? '−' : '+'} ${a})².`]],
      exp: [E(`${c2} ${s > 0 ? '−' : '+'} 2 × x × ${a} + ${carre(a)}`, 0), [E(carre(`(x ${s > 0 ? '−' : '+'} ${a})`), 0), 'identité remarquable'], E(`x ${s > 0 ? '−' : '+'} ${a}`, 0), E('x', n(s * a))], eq: [(t) => t * t - 2 * s * a * t + a * a, () => 0], sol: [s * a] }; });
  erreur('prod', 'erreur', (R) => { const a = R.int(3, 9), k = R.int(2, 4), b = R.int(1, 9);
    return { depart: E(`${k}${c2} + ${b}`, `${k * a}x + ${b}`), lignes: [E(k + c2, k * a + 'x'), E(c2, a + 'x'), E('x', a)], faux: 2, pourquoi: 'L’élève a divisé par x. On n’a pas le droit : x peut être égal à 0.',
      exp: [[E(c2, a + 'x'), `on peut diviser par ${k}, qui n’est pas nul`], [E(`${c2} − ${a}x`, 0), 'on met tout à gauche'], [E(`x(x − ${a})`, 0), 'on factorise'], [deux(0, a), 'la solution 0 avait disparu']], eq: [(t) => k * t * t, (t) => k * a * t], sol: [0, a] }; });

  /* ---------- x² = a ---------- */
  q('carre', 'parfait', 1, 'trou', (R) => { const a = R.int(3, 12);
    return { q: `${DEUX}${eqs(c2, a * a)}${XX}`, champs: [F(a), F(-a)], ens: true, err: [[[a * a, 2], `Tu as divisé par 2. Il faut chercher le nombre qui, multiplié par lui-même, donne ${a * a}.`]],
      exp: [E(c2, a * a), [M(`${a} × ${a} = ${a * a}`), 'première solution'], [M(`(−${a}) × (−${a}) = ${a * a}`), 'deuxième solution'], deux(a, '−' + a)], eq: [(t) => t * t, () => a * a], sol: [a, -a] }; });
  q('carre', 'negatif', 1, 'qcm', (R) => { const r = R.int(2, 10), a = r * r;
    return { q: `${RES}${eqs(c2, '−' + a)}`, choix: [['Aucune solution'], [M(`x = −${r} ou x = ${r}`), `(−${r})² = ${a}, et ${r}² = ${a}. On n’obtient jamais −${a}.`], [E('x', '−' + r), `Un négatif multiplié par un négatif donne un positif : (−${r})² = ${a}.`]],
      exp: ['Un carré n’est jamais négatif.', `−${a} est négatif : aucun nombre ne convient.`, M(ens())], eq: [(t) => t * t, () => -a], sol: [] }; });
  q('carre', 'exacte', 1, 'qcm', (R) => { const a = R.un([3, 5, 7, 11, 13]), v = n(+Math.sqrt(a).toFixed(2));
    return { q: `<p>Donne les solutions exactes.</p>${eqs(c2, a)}`, choix: [[M(`x = ${rac(a)} ou x = −${rac(a)}`)], [E('x', rac(a)), 'Il manque une solution : le carré de l’opposé est le même.'], [M(`x = ${n(a / 2)} ou x = −${n(a / 2)}`), 'Tu as divisé par 2. L’inverse du carré, c’est la racine carrée.'], [M(`x ≈ ${v} ou x ≈ −${v}`), 'Ce sont des valeurs approchées. On demande les valeurs exactes.']],
      exp: [E(c2, a), `${a} est positif : il y a deux solutions.`, M(`x = ${rac(a)} ou x = −${rac(a)}`)], eq: [(t) => t * t, () => a], sol: [Math.sqrt(a), -Math.sqrt(a)] }; });
  q('carre', 'plus', 1, 'trou', (R) => { const a = R.int(2, 10), b = R.nz(-12, 12), c = a * a + b;
    return { q: `${DEUX}${eqs(c2 + plus(b), c)}${XX}`, champs: [F(a), F(-a)], ens: true, err: [[[a * a, 1], 'C’est la valeur de x². Il reste à prendre la racine carrée.']],
      exp: [E(c2 + plus(b), c), [E(c2, a * a), bouge(b)], [deux(a, '−' + a), `${a} et −${a} ont pour carré ${a * a}`]], eq: [(t) => t * t + b, () => c], sol: [a, -a] }; });
  q('carre', 'nombre', 2, 'qcm', (R) => { const cas = R.int(0, 2), a = R.int(2, 9), d = [R.int(2, 9), 0, -R.int(1, a)][cas], b = a + d, L = ['Deux solutions', 'Une seule solution', 'Aucune solution'];
    const w = [`On obtient x² = ${d}. ${d} est positif, donc √${d} et −√${d} conviennent.`, 'On obtient x² = 0 : seul 0 a un carré nul.', `On obtient x² = ${n(d)}. Un carré n’est jamais négatif.`][cas];
    return { q: `<p>Combien de solutions a cette équation ?</p>${eqs(`${c2} + ${a}`, b)}`, ordre: [[0, 1, 2], [1, 0, 2], [1, 2, 0]][cas], choix: [[L[cas]], ...[0, 1, 2].filter((i) => i !== cas).map((i) => [L[i], w])], exp: [E(`${c2} + ${a}`, b), [E(c2, n(d)), bouge(a)], [`${d} est positif : il y a deux solutions.`, 'Seul 0 a un carré nul : il y a une seule solution.', 'Un carré n’est jamais négatif : il n’y a aucune solution.'][cas]], eq: [(t) => t * t + a, () => b], sol: d < 0 ? [] : d ? [Math.sqrt(d), -Math.sqrt(d)] : [0] }; });
  q('carre', 'racine', 2, 'trou', (R) => { const a = R.int(2, 6), b = R.un([2, 3, 5, 7]), N = a * a * b, enc = 'Ça se simplifie encore : il reste un carré sous la racine.';
    return { q: `<p>Donne la solution positive, en simplifiant la racine au maximum.</p>${eqs(c2, N)}${qs('x = [[0]]' + rac('[[1]]'))}`, champs: [F(a), F(b)], err: [...(a === 4 ? [[[2, 1], enc]] : a === 6 ? [[[2, 1], enc], [[3, 1], enc]] : []), [[1, 1], enc], [[a * a, 1], `La racine de ${a * a} est ${a} : on sort ${a}, pas ${a * a}.`]],
      exp: [E('x', rac(N)), [M(`${N} = ${a * a} × ${b}`), `${a * a} est un carré`], E(rac(N), `${rac(a * a)} × ${rac(b)}`), E('x', `${a}${rac(b)}`)], eq: [(t) => t * t, () => N], sol: [a * Math.sqrt(b)] }; });
  q('carre', 'coef', 2, 'trou', (R) => { const a = R.int(2, 6), k = R.int(2, 9);
    return { q: `${DEUX}${eqs(a + c2, a * k * k)}${XX}`, champs: [F(k), F(-k)], ens: true, err: [[[k * k, 1], 'C’est la valeur de x². Il reste à prendre la racine carrée.'], [[a * k, 1], `On divise d’abord par ${a}. Le carré ne porte que sur x.`]],
      exp: [E(a + c2, a * k * k), [E(c2, k * k), divise(a)], [deux(k, '−' + k), `${k} et −${k} ont pour carré ${k * k}`]], eq: [(t) => a * t * t, () => a * k * k], sol: [k, -k] }; });
  q('carre', 'fraction', 2, 'trou', (R) => { let a, b; do { a = R.int(2, 9); b = R.int(2, 9); } while (pgcd(a, b) > 1);
    return { q: `<p>Résous l’équation. Écris les deux solutions, sous forme de fractions comme 2/3.</p>${eqs(c2, frac(a * a, b * b))}${XX}`, champs: [F(a, b), F(-a, b)], ens: true, err: [[[a * a, 2 * b * b], 'Tu as divisé par 2. Il faut prendre la racine carrée.'], [[b, a], 'C’est l’inverse.']],
      exp: [E(c2, frac(a * a, b * b)), [M(`${a * a} = ${carre(a)} et ${b * b} = ${carre(b)}`), 'racine du haut et du bas'], deux(Q(a, b), Q(-a, b))], eq: [(t) => t * t, () => (a * a) / (b * b)], sol: [a / b, -a / b] }; });
  q('carre', 'identite', 2, 'trou', (R) => { let a, b; do { a = R.int(2, 7); b = R.int(1, 9); } while (pgcd(a, b) > 1);
    return { q: `${DEUX}${eqs(`${a * a}${c2} − ${b * b}`, 0)}${XX}`, champs: [F(b, a), F(-b, a)], ens: true, err: [[[b * b, a * a], 'C’est la valeur de x². Il reste à prendre la racine carrée.'], [[a, b], `C’est l’inverse : ${a}x = ${b} donne x = ${b}/${a}.`], [[b, 1], `${a}x = ${b} : il reste à diviser par ${a}.`]],
      exp: [E(`${a * a}${c2} − ${b * b}`, 0), [E(`${carre(`(${a}x)`)} − ${carre(b)}`, 0), 'c’est une différence de deux carrés'], [E(`(${a}x − ${b})(${a}x + ${b})`, 0), 'identité remarquable'], `${E(a + 'x', b)} ou ${E(a + 'x', '−' + b)}`, [deux(Q(b, a), Q(-b, a)), divise(a)]], eq: [(t) => a * a * t * t - b * b, () => 0], sol: [b / a, -b / a] }; });
  q('carre', 'decale', 3, 'trou', (R) => { let a, k; do { a = R.nz(-8, 8); k = R.int(2, 9); } while (Math.abs(a) === k);
    return { q: `${DEUX}${eqs(carre(par(1, -a)), k * k)}${XX}`, champs: [F(a + k), F(a - k)], ens: true, err: [[[-a - k, 1], `Le deuxième cas, c’est ${lin(1, -a)} = −${k}. Il reste à isoler x.`], [[k - a, 1], `${lin(1, -a)} = ${k} : ${bouge(-a)}.`], [[k, 1], `C’est ${lin(1, -a)} qui vaut ${k}, pas x.`], [[-k, 1], `C’est ${lin(1, -a)} qui vaut −${k}, pas x.`]],
      exp: [E(carre(par(1, -a)), k * k), [`${E(lin(1, -a), k)} ou ${E(lin(1, -a), '−' + k)}`, `${k} et −${k} ont pour carré ${k * k}`], [deux(n(a + k), n(a - k)), bouge(-a)]], eq: [(t) => (t - a) ** 2, () => k * k], sol: [a + k, a - k] }; });
  q('carre', 'canonique', 3, 'trou', (R) => { let a, k; do { a = R.int(2, 7); k = R.int(1, 6); } while (a === k); const c = a * a - k * k;
    return { q: `<p>On admet que ${M(`${c2} − ${2 * a}x${plus(c)} = ${carre(`(x − ${a})`)} − ${k * k}`)}. Écris les deux solutions de :</p>${eqs(`${c2} − ${2 * a}x${plus(c)}`, 0)}${XX}`, champs: [F(a + k), F(a - k)], ens: true, err: [[[-a - k, 1], `x − ${a} = −${k} donne x = ${n(a - k)}.`], [[k * k + a, 1], `On prend d’abord la racine carrée de ${k * k}.`]],
      exp: [[E(`${carre(`(x − ${a})`)} − ${k * k}`, 0), 'on utilise l’autre écriture'], [E(carre(`(x − ${a})`), k * k), `on ajoute ${k * k}`], `${E(`x − ${a}`, k)} ou ${E(`x − ${a}`, '−' + k)}`, [deux(a + k, n(a - k)), `on ajoute ${a}`]], eq: [(t) => t * t - 2 * a * t + c, () => 0], sol: [a + k, a - k] }; });
  erreur('carre', 'erreur', (R) => { const a = R.int(3, 9), k = R.int(2, 5), b = R.int(1, 9);
    return { depart: E(`${k}${c2} + ${b}`, k * a * a + b), lignes: [E(k + c2, k * a * a), E(c2, a * a), E('x', a)], faux: 2, pourquoi: `Il manque une solution : (−${a})² = ${a * a} aussi.`,
      exp: [[E(k + c2, k * a * a), bouge(b)], [E(c2, a * a), divise(k)], deux(a, '−' + a)], eq: [(t) => k * t * t + b, () => k * a * a + b], sol: [a, -a] }; });

  /* ---------- Quotients ---------- */
  q('quot', 'cours', 1, 'trou', () => ({ q: '<p>Complète la propriété.</p><p class="phrase">Un quotient est nul si son [[0]] est nul et si son dénominateur est [[1]]</p>', champs: [{ opts: ['dénominateur', 'numérateur'], v: 1 }, { opts: ['nul aussi', 'différent de 0', 'égal à 1'], v: 1 }],
    exp: [[E(frac(0, 5), 0), 'numérateur nul : le quotient est nul'], [M(frac(5, 0)), 'n’existe pas : on ne divise jamais par 0'], 'Le numérateur doit être nul, et le dénominateur différent de 0.'] }));
  q('quot', 'lire', 1, 'qcm', (R) => { let a, b; do { a = R.int(1, 9); b = R.int(1, 9); } while (a === b);
    return { q: `<p>Quelle est la valeur interdite ?</p>${qs(frac(`x − ${a}`, `x + ${b}`))}`, choix: [[M('−' + b)], [M(b), `Pour x = ${b}, le dénominateur vaut ${2 * b}. Il n’est pas nul.`], [M(a), 'Cette valeur annule le numérateur. C’est permis.'], [M(0), `Pour x = 0, le dénominateur vaut ${b}. Il n’est pas nul.`]],
      exp: ['La valeur interdite rend le dénominateur nul.', E(`x + ${b}`, 0), [E('x', '−' + b), 'valeur interdite']], eq: [(t) => t + b, () => 0], sol: [-b] }; });
  q('quot', 'nul', 1, 'trou', (R) => { let a, b; do { a = R.nz(-9, 9); b = R.nz(-9, 9); } while (a === -b || a === b);
    return { q: `${RES}${eqs(frac(lin(1, -a), lin(1, b)), 0)}${X1}`, champs: [F(a)], err: [[[-b, 1], `${n(-b)} annule le dénominateur : c’est la valeur interdite.`], [[-a, 1], `${lin(1, -a)} = 0 donne x = ${n(a)}.`]],
      exp: [[`Valeur interdite : ${M(n(-b))}`, 'elle annule le dénominateur'], [E(lin(1, -a), 0), 'le numérateur doit être nul'], E('x', n(a)), `${n(a)} n’est pas interdit : c’est la solution.`], eq: [(t) => (t - a) / (t + b), () => 0], sol: [a] }; });
  q('quot', 'proportion', 1, 'trou', (R) => { let a, b, c; do { a = R.int(2, 9); b = R.int(2, 15); c = R.int(2, 9); } while ((a * b) % c || a === c || b === c);
    return { q: `${RES}${eqs(frac('x', a), frac(b, c))}${X1}`, champs: [F(a * b, c)], err: [[[b * c, a], `Le produit en croix donne ${c} × x = ${a} × ${b}.`], [[a * c, b], `Le produit en croix donne ${c} × x = ${a} × ${b}.`], [[a * b, 1], `C’est la valeur de ${c}x. Il reste à diviser par ${c}.`]],
      exp: [E(frac('x', a), frac(b, c)), [E(`${c} × x`, `${a} × ${b}`), 'produit en croix'], [E('x', frac(`${a} × ${b}`, c)), divise(c)], E('x', a * b / c)], eq: [(t) => t / a, () => b / c], sol: [a * b / c] }; });
  q('quot', 'interdite', 2, 'trou', (R) => { let a, b, c; do { a = R.int(2, 6); b = R.nz(-9, 9); c = R.int(1, 9); } while (a === 1 || b === c * a);
    return { q: `<p>Quelle est la valeur interdite ?</p>${qs(frac(`x + ${c}`, lin(a, b)))}${qs('x ≠ [[0]]')}`, champs: [F(-b, a)], err: [[[b, a], `${lin(a, b)} = 0 donne ${a}x = ${n(-b)} : le signe change.`], [[-c, 1], 'Cette valeur annule le numérateur. C’est le dénominateur qu’il faut regarder.'], [[-b, 1], `${a}x = ${n(-b)} : il reste à diviser par ${a}.`]],
      exp: ['La valeur interdite rend le dénominateur nul.', E(lin(a, b), 0), [E(a + 'x', n(-b)), bouge(b)], [E('x', Q(-b, a)), divise(a)]], eq: [(t) => a * t + b, () => 0], sol: [-b / a] }; });
  q('quot', 'inverse', 2, 'trou', (R) => { const b = R.int(2, 9) * R.signe(), a = R.int(2, 20);
    return { q: `${RES}${eqs(frac(a, 'x'), n(b))}${X1}`, champs: [F(a, b)], err: [[[b, a], `C’est l’inverse : ${a} = ${n(b)}x donne x = ${a} ÷ ${p(b)}.`], [[a * b, 1], `x est au dénominateur : on multiplie d’abord par x, puis on divise par ${p(b)}.`]],
      exp: [[E(frac(a, 'x'), n(b)), 'valeur interdite : 0'], [E(a, cx(b)), 'on multiplie par x'], [E('x', Q(a, b)), divise(b)]], eq: [(t) => a / t, () => b], sol: [a / b] }; });
  const croix = (R) => { let a, b, c, d; do { a = R.int(1, 4); c = R.int(1, 5); d = a + R.int(1, 4); b = R.nz(-9, 9); } while (b + a * c === 0 || b + d * c === 0); return { a, b, c, d, P: b + d * c, k: d - a }; };
  const croixExp = ({ a, b, c, d, P, k }) => [[E(frac(lin(a, b), `x − ${c}`), d), `valeur interdite : ${c}`], [E(lin(a, b), `${d}(x − ${c})`), `on multiplie par x − ${c}`], [E(lin(a, b), `${d}x − ${d * c}`), 'on développe'], [E(n(P), cx(k)), `on enlève ${cx(a)} et on ajoute ${d * c}`], ...(k > 1 ? [[E('x', Q(P, k)), divise(k)]] : [])];
  q('quot', 'croix', 2, 'trou', (R) => { const C = croix(R), { a, b, c, d, P, k } = C;
    return { q: `<p>Complète les étapes. La valeur interdite est ${c}.</p>${eqs(frac(lin(a, b), `x − ${c}`), d)}${eqs(lin(a, b), `${d}x − [[0]]`)}${X1.replace('[[0]]', '[[1]]')}`, champs: [F(d * c), F(P, k)], err: [[[c, 1], `${d} multiplie toute la parenthèse : ${d}(x − ${c}) = ${d}x − ${d * c}.`]],
      exp: croixExp(C), eq: [(t) => (a * t + b) / (t - c), () => d], sol: [P / k] }; });
  q('quot', 'piege', 2, 'qcm', (R) => { const a = R.int(2, 9);
    return { q: `${RES}${eqs(frac(`${c2} − ${a * a}`, `x − ${a}`), 0)}`, choix: [[E('x', '−' + a)], [M(`x = ${a} ou x = −${a}`), `${a} est interdit : il rend le dénominateur nul.`], [E('x', a), `${a} est interdit : il rend le dénominateur nul.`], ['Aucune solution', `−${a} convient : le numérateur est nul et le dénominateur vaut −${2 * a}.`]],
      exp: [[`Valeur interdite : ${M(a)}`, 'elle annule le dénominateur'], [E(`${c2} − ${a * a}`, 0), 'le numérateur doit être nul'], deux(a, '−' + a), [E('x', '−' + a), `on enlève ${a}, qui est interdit`]], eq: [(t) => (t * t - a * a) / (t - a), () => 0], sol: [-a] }; });
  q('quot', 'resoudre', 3, 'trou', (R) => { const C = croix(R), { a, b, c, d, P, k } = C;
    return { q: `${RES}${eqs(frac(lin(a, b), `x − ${c}`), d)}${X1}`, champs: [F(P, k)], err: [[[b + c, k], `${d} multiplie toute la parenthèse : ${d}(x − ${c}) = ${d}x − ${d * c}.`], [[k, P], 'C’est l’inverse.'], [[c, 1], `${c} est la valeur interdite.`]],
      exp: croixExp(C), eq: [(t) => (a * t + b) / (t - c), () => d], sol: [P / k] }; });
  q('quot', 'vide', 3, 'qcm', (R) => { const a = R.int(2, 6), b = R.int(2, 7);
    return { q: `${RES}${eqs(frac(`${a}x − ${a * b}`, `x − ${b}`), 0)}`, choix: [['Aucune solution'], [E('x', b), `${b} annule bien le numérateur, mais aussi le dénominateur : il est interdit.`], [E('x', '−' + b), `Pour x = −${b}, le numérateur vaut −${2 * a * b}. Il n’est pas nul.`], [E('x', 0), `Pour x = 0, le numérateur vaut −${a * b}. Il n’est pas nul.`]],
      exp: [[`Valeur interdite : ${M(b)}`, 'elle annule le dénominateur'], [E(`${a}x − ${a * b}`, 0), 'le numérateur doit être nul'], E('x', b), `${b} est interdit : il n’y a aucune solution.`], eq: [(t) => (a * t - a * b) / (t - b), () => 0], sol: [] }; });
  q('quot', 'deuxinterdites', 3, 'trou', (R) => { let a, b, c; do { a = R.int(1, 9); b = R.int(1, 9); c = R.int(2, 9); } while (a === b);
    return { q: `<p>Ce quotient a deux valeurs interdites. Lesquelles ?</p>${qs(frac(`x + ${c}`, `(x − ${a})(x + ${b})`))}${qs('x ≠ [[0]] et x ≠ [[1]]')}`, champs: [F(a), F(-b)], ens: true, err: [[[-a, 1], `x − ${a} = 0 donne x = ${a}.`], [[b, 1], `x + ${b} = 0 donne x = −${b}.`], [[-c, 1], 'Cette valeur annule le numérateur. C’est le dénominateur qu’il faut regarder.']],
      exp: [[E(`(x − ${a})(x + ${b})`, 0), 'le dénominateur est nul'], [`${E(`x − ${a}`, 0)} ou ${E(`x + ${b}`, 0)}`, 'produit nul'], [deux(a, '−' + b), 'les deux valeurs interdites']], eq: [(t) => (t - a) * (t + b), () => 0], sol: [a, -b] }; });
  erreur('quot', 'erreur', (R) => { const c = R.int(2, 5), d = R.int(3, 6), a = 2, b = R.int(1, 9), k = d - a, P = b + d * c;
    return { depart: E(frac(`2x + ${b}`, `x − ${c}`), d), lignes: [E(`2x + ${b}`, `${d}(x − ${c})`), E(`2x + ${b}`, `${d}x − ${c}`), E(b + c, cx(k))], faux: 1, pourquoi: `${d} multiplie toute la parenthèse : ${d}(x − ${c}) = ${d}x − ${d * c}.`,
      exp: [[E(`2x + ${b}`, `${d}x − ${d * c}`), 'on développe'], [E(P, cx(k)), `on enlève 2x et on ajoute ${d * c}`], ...(k > 1 ? [[E('x', Q(P, k)), divise(k)]] : [])], eq: [(t) => (a * t + b) / (t - c), () => d], sol: [P / k] }; });

  /* ---------- Isoler ---------- */
  const iso = (id, niv, f, v, bon, faux, exp, ctx) => q('isol', id, niv, 'qcm', () => ({ q: `<p>${ctx} Exprime ${M(v)}.</p>${qs(f)}`, choix: [[M(`${v} = ${bon}`)], ...faux.map(([h, m]) => [M(`${v} = ${h}`), m])], exp: [M(f), ...exp] }));
  iso('aire', 1, 'A = L × ℓ', 'ℓ', frac('A', 'L'), [['A × L', 'L multiplie ℓ. Pour l’enlever, on divise par L.'], [frac('L', 'A'), 'C’est l’inverse : on divise A par L.'], ['A − L', 'Entre L et ℓ, c’est une multiplication. On divise, on ne soustrait pas.']], [[E('ℓ', frac('A', 'L')), 'on divise par L']], 'C’est l’aire d’un rectangle.');
  iso('triangle', 1, 'A = ' + frac('b × h', '2'), 'h', frac('2A', 'b'), [[frac('A', '2b'), 'Pour enlever le 2 du dénominateur, on multiplie par 2.'], ['2A − b', 'b multiplie h. On divise par b, on ne soustrait pas.'], [frac('A', 'b'), 'Tu as oublié le 2 : on multiplie d’abord A par 2.']], [[E('2A', 'b × h'), 'on multiplie par 2'], [E('h', frac('2A', 'b')), 'on divise par b']], 'C’est l’aire d’un triangle.');
  iso('pythagore', 3, 'c<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup>', 'b', rac('c<sup>2</sup> − a<sup>2</sup>'), [['c − a', 'La racine d’une différence n’est pas la différence des racines. Teste avec 5, 4 et 3.'], [rac('c<sup>2</sup> + a<sup>2</sup>'), 'a² est ajouté. Pour l’enlever, on soustrait a².'], ['c<sup>2</sup> − a<sup>2</sup>', 'C’est b². Il reste à prendre la racine carrée.']], [[E('c<sup>2</sup> − a<sup>2</sup>', 'b<sup>2</sup>'), 'on enlève a²'], [E('b', rac('c<sup>2</sup> − a<sup>2</sup>')), 'b est positif : on prend la racine']], 'C’est l’égalité de Pythagore, avec des longueurs.');
  iso('cone', 3, 'V = ' + frac('π r<sup>2</sup> h', '3'), 'r', rac(frac('3V', 'π h')), [[frac('3V', 'π h'), 'C’est r². Il reste à prendre la racine carrée.'], [rac(frac('V', '3π h')), 'Pour enlever le 3 du dénominateur, on multiplie par 3.'], [frac(rac('3V'), 'π h'), 'La racine porte sur tout le quotient, πh compris.']], [[E('3V', 'π r<sup>2</sup> h'), 'on multiplie par 3'], [E(frac('3V', 'π h'), 'r<sup>2</sup>'), 'on divise par πh'], [E('r', rac(frac('3V', 'π h'))), 'r est positif : on prend la racine']], 'C’est le volume d’un cône.');
  iso('perimetre', 2, 'P = 2(L + ℓ)', 'ℓ', frac('P', '2') + ' − L', [[frac('P − L', '2'), 'L’ordre compte : on divise d’abord par 2, puis on enlève L.'], ['P − 2 − L', 'Le 2 multiplie. On divise par 2, on ne soustrait pas 2.'], [frac('P', '2') + ' + L', 'L est ajouté. Pour l’enlever, on soustrait L.']], [[E(frac('P', '2'), 'L + ℓ'), 'on divise par 2'], [E('ℓ', frac('P', '2') + ' − L'), 'on enlève L']], 'C’est le périmètre d’un rectangle.');
  iso('cylindre', 2, 'V = π r<sup>2</sup> h', 'h', frac('V', 'π r<sup>2</sup>'), [[frac('V', 'π r'), 'r est au carré : on divise par πr², pas par πr.'], ['V − π r<sup>2</sup>', 'h est multiplié par πr². On divise, on ne soustrait pas.'], [frac('π r<sup>2</sup>', 'V'), 'C’est l’inverse : V va en haut.']], [[E('h', frac('V', 'π r<sup>2</sup>')), 'on divise par πr²']], 'C’est le volume d’un cylindre.');
  iso('moyenne', 2, 'm = ' + frac('a + b', '2'), 'b', '2m − a', [[frac('m', '2') + ' − a', 'a + b est divisé par 2. Pour l’enlever, on multiplie par 2.'], ['2m + a', 'a est ajouté. Pour l’enlever, on soustrait a.'], ['2(m − a)', 'On multiplie d’abord m par 2, puis on enlève a une seule fois.']], [[E('2m', 'a + b'), 'on multiplie par 2'], [E('b', '2m − a'), 'on enlève a']], 'm est la moyenne de deux nombres a et b.');
  iso('disque', 2, 'S = π r<sup>2</sup>', 'r', rac(frac('S', 'π')), [[frac('S', 'π'), 'C’est r². Il reste à prendre la racine carrée.'], [frac(rac('S'), 'π'), 'La racine porte sur tout le quotient, π compris.'], [frac('S', '2π'), 'r² veut dire r × r, pas 2 × r.']], [[E(frac('S', 'π'), 'r<sup>2</sup>'), 'on divise par π'], [E('r', rac(frac('S', 'π'))), 'r est positif : on prend la racine']], 'C’est l’aire d’un disque.');
  iso('fahrenheit', 3, 'F = 1,8 C + 32', 'C', frac('F − 32', '1,8'), [[frac('F', '1,8') + ' − 32', 'On enlève d’abord 32, puis on divise tout par 1,8.'], [frac('F + 32', '1,8'), '32 est ajouté. Pour l’enlever, on soustrait 32.'], ['1,8(F − 32)', '1,8 multiplie C. Pour l’enlever, on divise par 1,8.']], [[E('F − 32', '1,8 C'), 'on enlève 32'], [E('C', frac('F − 32', '1,8')), 'on divise par 1,8']], 'Cette formule convertit les degrés Celsius C en degrés Fahrenheit F.');
  q('isol', 'valeur', 1, 'trou', (R) => { const l = R.int(2, 9), L = l + R.int(1, 8), P = 2 * (L + l);
    return { q: `<p>Un rectangle a un périmètre de ${P} cm et une longueur de ${L} cm. Calcule sa largeur ℓ.</p>${qs('P = 2(L + ℓ)')}${qs('ℓ = [[0]] cm')}`, champs: [F(l)], err: [[[P - L, 1], 'Il y a deux longueurs et deux largeurs : divise d’abord le périmètre par 2.'], [[P - 2 * L, 1], 'Il reste deux largeurs : divise encore par 2.']],
      exp: [E(P, `2(${L} + ℓ)`), [E(P / 2, `${L} + ℓ`), 'on divise par 2'], [E('ℓ', l + ' cm'), `on enlève ${L}`]], eq: [(t) => 2 * (L + t), () => P], sol: [l] }; });
  q('isol', 'y1', 1, 'trou', (R) => { const a = R.int(2, 7) * R.signe(), b = R.int(1, 9);
    return { q: `<p>Exprime y en fonction de x.</p>${eqs(`${cx(a)} + y`, n(b))}${qs('y = [[0]]x + [[1]]')}`, champs: [F(-a), F(b)], err: [[[a, 1], `Pour enlever ${cx(a)} à gauche, ${bouge(a, 'x')}.`]],
      exp: [E(`${cx(a)} + y`, n(b)), [E('y', lin(-a, b)), bouge(a, 'x')]], xy: (t) => [a * t + (-a * t + b), b] }; });
  q('isol', 'y3', 2, 'trou', (R) => { const a = R.int(2, 9), b = R.int(1, 9);
    return { q: `<p>Exprime y en fonction de x.</p>${eqs(`${a}x − y`, b)}${qs('y = [[0]]x − [[1]]')}`, champs: [F(a), F(b)], err: [[[-a, 1], 'Tu as trouvé −y. Il reste à changer tous les signes.']],
      exp: [E(`${a}x − y`, b), [E(`${a}x`, `${b} + y`), 'on ajoute y des deux côtés'], [E('y', `${a}x − ${b}`), `on enlève ${b} des deux côtés`]], xy: (t) => [a * t - (a * t - b), b] }; });
  q('isol', 'y2', 2, 'trou', (R) => { let a, b, c; do { a = R.int(1, 9); b = R.int(2, 6); c = R.int(1, 5) * b; } while (a % b === 0);
    return { q: `<p>Exprime y en fonction de x. Une fraction s’écrit comme −3/2.</p>${eqs(`${cx(a)} + ${b}y`, c)}${qs('y = [[0]]x + [[1]]')}`, champs: [F(-a, b), F(c / b)], err: [[[a, b], `Pour enlever ${cx(a)} à gauche, on enlève ${cx(a)} des deux côtés : il devient négatif à droite.`], [[-a, 1], `Il faut diviser tous les termes par ${b}, y compris ${cx(-a)}.`]],
      exp: [E(`${cx(a)} + ${b}y`, c), [E(b + 'y', `−${cx(a)} + ${c}`), `on enlève ${cx(a)} des deux côtés`], [E('y', `${Q(-a, b)}x + ${c / b}`), `on divise tout par ${b}`]], xy: (t) => [a * t + b * (-a / b * t + c / b), c] }; });
  q('isol', 'y4', 3, 'trou', (R) => { let b, c; do { b = R.int(2, 6); c = R.int(1, 5) * b; } while (!c);
    return { q: `<p>Exprime y en fonction de x. Une fraction s’écrit comme 1/2.</p>${eqs(`x − ${b}y + ${c}`, 0)}${qs('y = [[0]]x + [[1]]')}`, champs: [F(1, b), F(c / b)], err: [[[1, 1], `Il faut diviser tous les termes par ${b}, y compris x.`], [[-1, b], `On ajoute ${b}y des deux côtés : x reste positif.`], [[b, 1], `${b} multiplie y : on divise par ${b}.`]],
      exp: [E(`x − ${b}y + ${c}`, 0), [E(`x + ${c}`, b + 'y'), `on ajoute ${b}y des deux côtés`], [E('y', `${frac(1, b)}x + ${c / b}`), `on divise tout par ${b}`]], xy: (t) => [t - b * (t / b + c / b) + c, 0] }; });
  q('isol', 'y5', 3, 'trou', (R) => { const a = R.int(2, 5), b = R.int(2, 5), c = R.int(1, 9);
    return { q: `<p>Exprime y en fonction de x.</p>${eqs(`${frac('y', a)} + ${b}x`, c)}${qs('y = [[0]]x + [[1]]')}`, champs: [F(-a * b), F(a * c)], err: [[[-b, 1], `On multiplie tous les termes par ${a}, y compris ${b}x.`], [[a * b, 1], `On enlève ${b}x des deux côtés : il devient négatif à droite.`]],
      exp: [E(`${frac('y', a)} + ${b}x`, c), [E(frac('y', a), `−${b}x + ${c}`), `on enlève ${b}x des deux côtés`], [E('y', `−${a * b}x + ${a * c}`), `on multiplie tout par ${a}`]], xy: (t) => [(-a * b * t + a * c) / a + b * t, c] }; });

  /* ---------- Problèmes ---------- */
  const T1 = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}">${t}</text>`, rect = (x, y, w, h, c = 'f1') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  const fig = (w, h, d, alt) => `<svg class="fig" viewBox="0 0 ${w} ${h}" style="max-width:${w}px" role="img" aria-label="${alt}">${d}</svg>`;
  q('prob', 'traduire', 1, 'qcm', (R) => { let a, b, c; do { a = R.int(3, 7); b = R.int(2, 9); c = b + (a - 2) * R.int(2, 6); } while (b === c);
    return { q: `<p>« Je pense à un nombre x. Je le multiplie par ${a}, puis j’ajoute ${b}. J’obtiens le double de ce nombre, plus ${c}. »</p><p style="margin-top:10px">Quelle équation traduit cette phrase ?</p>`, choix: [[E(`${a}x + ${b}`, `2x + ${c}`)], [E(`${a}(x + ${b})`, `2x + ${c}`), `On multiplie d’abord x par ${a}, puis on ajoute ${b}. Ici, c’est l’inverse.`], [E(`${a}x + ${b}`, `2(x + ${c})`), `On double seulement le nombre, puis on ajoute ${c}.`], [E(`${a}x + ${b}`, `${c}`), 'Il manque le double du nombre à droite.']],
      exp: [[M(`${a}x + ${b}`), `on multiplie par ${a}, puis on ajoute ${b}`], [M(`2x + ${c}`), `le double, plus ${c}`], E(`${a}x + ${b}`, `2x + ${c}`)] }; });
  q('prob', 'consecutifs', 1, 'trou', (R) => { const x = R.int(8, 60), N = 3 * x + 3;
    return { q: `<p>La somme de trois nombres entiers qui se suivent est ${N}. Quel est le <strong>plus petit</strong> ?</p>${qs('[[0]]')}`, champs: [F(x)], err: [[[x + 1, 1], 'C’est le nombre du milieu. On demande le plus petit.'], [[x + 2, 1], 'C’est le plus grand. On demande le plus petit.']],
      exp: [`On note ${M('x')} le plus petit. Les autres sont ${M('x + 1')} et ${M('x + 2')}.`, [E('x + x + 1 + x + 2', N), 'on traduit'], [E('3x + 3', N), 'on regroupe'], [E('3x', N - 3), 'on enlève 3'], [E('x', x), `${x} + ${x + 1} + ${x + 2} = ${N}`]], eq: [(t) => 3 * t + 3, () => N], sol: [x] }; });
  q('prob', 'moyenne', 1, 'trou', (R) => { let a, b, c, m, x; do { a = R.int(7, 17); b = R.int(7, 17); c = R.int(7, 17); m = R.int(10, 14); x = 4 * m - a - b - c; } while (x < 8 || x > 19 || x === m);
    const t = a + b + c;
    return { q: `<p>Tu as eu ${a}, ${b} et ${c} à trois contrôles de même coefficient. Quelle note te faut-il au quatrième pour avoir ${m} de moyenne ?</p>${qs('[[0]] sur 20')}`, champs: [F(x)], err: [[[m, 1], `Avec ${m}, ta moyenne serait ${n(+((t + m) / 4).toFixed(2))}.`], [[3 * m - t, 1], 'Il y aura quatre notes : on divise par 4.']],
      exp: [`On note ${M('x')} la quatrième note.`, [E(frac(`${a} + ${b} + ${c} + x`, 4), m), 'moyenne de quatre notes'], [E(`${t} + x`, 4 * m), 'on multiplie par 4'], [E('x', x), `on enlève ${t}`]], eq: [(z) => (t + z) / 4, () => m], sol: [x] }; });
  q('prob', 'tarifs', 1, 'trou', (R) => { const x = R.int(5, 15), d = R.int(2, 5), b = R.int(4, 8), a = b + d, A = d * x;
    return { q: `<p>Une salle de sport propose deux tarifs.</p><ul class="donnees"><li><strong>Tarif A :</strong> ${a} € par séance.</li><li><strong>Tarif B :</strong> ${A} € d’abonnement, puis ${b} € par séance.</li></ul><p>Pour combien de séances paie-t-on le même prix ?</p>${qs('[[0]] séances')}`, champs: [F(x)], err: [[[A, a], `Avec le tarif B, on paie aussi ${b} € par séance.`], [[A, a + b], `On compare les deux tarifs : on soustrait ${b}x, on ne l’ajoute pas.`]],
      exp: [`On note ${M('x')} le nombre de séances.`, [E(a + 'x', `${A} + ${b}x`), 'tarif A = tarif B'], [E(d + 'x', A), `on enlève ${b}x`], [E('x', x), `${a * x} € avec les deux tarifs`]], eq: [(t) => a * t, (t) => A + b * t], sol: [x] }; });
  q('prob', 'ages', 2, 'trou', (R) => { const e = R.int(5, 14), d = R.int(e + 4 > 22 ? e + 4 : 22, 32), x = d - e;
    return { q: `<p>Un enfant a ${e} ans et sa mère a ${e + d} ans. Dans combien d’années l’âge de la mère sera-t-il le double de celui de l’enfant ?</p>${qs('dans [[0]] ans')}`, champs: [F(x)], err: [[[e + d - 2 * e + x, 1], 'Les deux vieillissent : ajoute x aux deux âges.'], [[d, 1], 'C’est l’âge qu’aura l’enfant. On demande dans combien d’années.']],
      exp: [`On note ${M('x')} le nombre d’années.`, [E(`${e + d} + x`, `2(${e} + x)`), 'les deux vieillissent de x ans'], [E(`${e + d} + x`, `${2 * e} + 2x`), 'on développe'], [E(x, 'x'), `on enlève x et ${2 * e}`], `Dans ${x} ans, ils auront ${2 * d} ans et ${d} ans.`], eq: [(t) => e + d + t, (t) => 2 * (e + t)], sol: [x] }; });
  q('prob', 'achats', 2, 'trou', (R) => { const x = R.int(8, 20), k = R.int(5, 15), a = R.int(2, 4), b = R.int(2, 3), N = a * x + b * (x + k);
    return { q: `<p>Un pull coûte ${k} € de plus qu’un t‑shirt. ${a} t‑shirts et ${b} pulls coûtent ${N} €. Combien coûte un <strong>pull</strong> ?</p>${qs('[[0]] €')}`, champs: [F(x + k)], err: [[[x, 1], 'C’est le prix du t‑shirt. On demande le pull.'], [[N - k, a + b], `Chaque pull coûte ${k} € de plus : on enlève ${b} × ${k} €, pas ${k} €.`]],
      exp: [`On note ${M('x')} le prix d’un t‑shirt. Un pull coûte ${M('x + ' + k)}.`, [E(`${a}x + ${b}(x + ${k})`, N), 'on traduit'], [E(`${a + b}x + ${b * k}`, N), 'on développe'], [E(`${a + b}x`, N - b * k), `on enlève ${b * k}`], [E('x', x), divise(a + b)], `Un pull coûte ${M(`${x} + ${k} = ${x + k}`)} €.`], eq: [(t) => a * (t - k) + b * t, () => N], sol: [x + k] }; });
  q('prob', 'rectangle', 2, 'trou', (R) => { const l = R.int(3, 14), k = R.int(2, 9), P = 2 * (2 * l + k);
    return { q: `<p>Le périmètre de ce rectangle est ${P} cm. Combien mesure sa <strong>longueur</strong> ?</p>${fig(300, 150, rect(20, 14, 200, 96) + T1(120, 134, `x + ${k}`) + T1(234, 68, 'x', 'start'), `Rectangle de largeur x et de longueur x + ${k}`)}${qs('[[0]] cm')}`, champs: [F(l + k)], err: [[[l, 1], `C’est x, la largeur. La longueur est x + ${k}.`], [[P - k, 2], 'Un rectangle a quatre côtés : deux longueurs et deux largeurs.']],
      exp: [[E(`2(x + x + ${k})`, P), 'on traduit le périmètre'], [E(`4x + ${2 * k}`, P), 'on développe'], [E('4x', 4 * l), `on enlève ${2 * k}`], [E('x', l), 'on divise par 4'], `La longueur mesure ${M(`${l} + ${k} = ${l + k}`)} cm.`], eq: [(t) => 2 * (t + t - k), () => P], sol: [l + k] }; });
  q('prob', 'aire', 2, 'trou', (R) => { const a = R.int(3, 15);
    return { q: `<p>Pour quelle valeur de x ces deux figures ont-elles la même aire ? Ici, x &gt; 0.</p>${fig(320, 150, rect(14, 20, 90, 90) + T1(59, 134, 'x') + T1(114, 70, 'x', 'start') + rect(160, 20, 130, 90, 'f2') + T1(225, 134, a) + T1(300, 70, 'x', 'start'), `Un carré de côté x et un rectangle de côtés x et ${a}`)}${X1}`, champs: [F(a)], err: [[[0, 1], 'Un côté ne peut pas mesurer 0 : ici, x > 0.'], [[4 * a, 1], 'On compare les aires, pas les périmètres.']],
      exp: [[E(c2, a + 'x'), 'aire du carré = aire du rectangle'], [E(`${c2} − ${a}x`, 0), 'on met tout à gauche'], [E(`x(x − ${a})`, 0), 'on factorise'], deux(0, a), [E('x', a), 'car x > 0']], eq: [(t) => t * t, (t) => a * t], sol: [a] }; });
  q('prob', 'partage', 2, 'trou', (R) => { const x = R.int(10, 40), k = R.int(3, 12), N = x + 2 * x + 2 * x + k;
    return { q: `<p>Trois amis se partagent ${N} €. Léo a le double de Nour, et Sam a ${k} € de plus que Léo. Combien a <strong>Nour</strong> ?</p>${qs('[[0]] €')}`, champs: [F(x)], err: [[[2 * x, 1], 'C’est la part de Léo. On demande celle de Nour.'], [[2 * x + k, 1], 'C’est la part de Sam. On demande celle de Nour.'], [[N, 5], `N’oublie pas les ${k} € en plus de Sam.`]],
      exp: [`On note ${M('x')} la part de Nour. Léo a ${M('2x')} et Sam a ${M(`2x + ${k}`)}.`, [E(`x + 2x + 2x + ${k}`, N), 'on additionne les parts'], [E(`5x + ${k}`, N), 'on regroupe'], [E('5x', N - k), `on enlève ${k}`], [E('x', x), 'on divise par 5']], eq: [(t) => 5 * t + k, () => N], sol: [x] }; });
  q('prob', 'remise', 3, 'trou', (R) => { const r = R.un([10, 20, 25, 40]), x = R.int(2, 9) * 20, y = x * (100 - r) / 100, c = (100 - r) / 100;
    return { q: `<p>Après une remise de ${r} %, un manteau coûte ${y} €. Quel était son prix de départ ?</p>${qs('[[0]] €')}`, champs: [F(x)], err: [[[y * (100 + r), 100], `La remise porte sur le prix de départ, pas sur ${y} €. On ne peut pas ajouter ${r} % à ${y} €.`], [[y * (100 - r), 100], 'Tu as fait une deuxième remise. On cherche le prix d’avant, qui est plus grand.'], [[y + r, 1], `${r} %, ce n’est pas ${r} €.`]],
      exp: [`On note ${M('x')} le prix de départ. Il en reste ${100 - r} %.`, [E(n(c) + 'x', y), `${100 - r} % = ${n(c)}`], [E('x', `${y} ÷ ${n(c)}`), `on divise par ${n(c)}`], E('x', x), `Le manteau coûtait ${x} €.`], eq: [(t) => t * (100 - r) / 100, () => y], sol: [x] }; });
  q('prob', 'cadre', 3, 'trou', (R) => { const l = R.int(8, 16), L = l + R.int(3, 10), x = R.int(2, 6), P = 2 * (L + l) + 8 * x;
    return { q: `<p>On entoure une photo d’un cadre de largeur x cm, partout la même. Le périmètre <strong>extérieur</strong> du cadre est ${P} cm. Calcule x.</p>${fig(300, 200, rect(20, 10, 250, 180, 'f1') + rect(60, 50, 170, 100, 'f0') + T1(145, 142, L + ' cm') + T1(70, 104, l + ' cm', 'start') + '<path d="M22 72H58M145 12V48"/>' + T1(40, 64, 'x') + T1(156, 36, 'x', 'start'), `Une photo de ${L} cm sur ${l} cm entourée d’un cadre de largeur x`)}${X1}`, champs: [F(x)], err: [[[P - 2 * (L + l), 4], 'Le cadre ajoute x de chaque côté : chaque dimension augmente de 2x.'], [[P - 2 * (L + l), 2], 'Le cadre ajoute x de chaque côté : chaque dimension augmente de 2x.']],
      exp: [`Dehors, le cadre mesure ${M(`${L} + 2x`)} sur ${M(`${l} + 2x`)}.`, [E(`2(${L} + 2x + ${l} + 2x)`, P), 'périmètre extérieur'], [E(`${2 * (L + l)} + 8x`, P), 'on développe'], [E('8x', 8 * x), `on enlève ${2 * (L + l)}`], [E('x', x), 'on divise par 8']], eq: [(t) => 2 * (L + 2 * t + l + 2 * t), () => P], sol: [x] }; });
  q('prob', 'triangle', 3, 'trou', (R) => { const x = R.int(3, 9), k = R.un([2, 4, 6]), A = k / 2 * x * x;
    return { q: `<p>L’aire de ce triangle est ${A} cm². Calcule x, avec x &gt; 0.</p>${fig(300, 160, '<path class="f1" d="M20 120H270L110 20Z"/><path d="M110 20V120" stroke-dasharray="5 5"/>' + T1(145, 146, k + 'x') + T1(120, 82, 'x', 'start'), `Triangle de base ${k}x et de hauteur x`)}${X1}`, champs: [F(x)], err: [[[A, k], k === 2 ? 'On divise base × hauteur par 2 : le 2 disparaît, il reste x² = l’aire.' : 'On divise d’abord base × hauteur par 2, puis on prend la racine.'], [[x * x, 1], 'C’est la valeur de x². Il reste à prendre la racine carrée.'], [[-x, 1], 'Une longueur est positive.']],
      exp: [[E(frac(`${k}x × x`, 2), A), 'base × hauteur ÷ 2'], ...(k > 2 ? [[E(k / 2 + c2, A), 'on simplifie'], [E(c2, x * x), divise(k / 2)]] : [[E(c2, A), 'on simplifie']]), [E('x', x), 'car x > 0']], eq: [(t) => k * t * t / 2, () => A], sol: [x] }; });
  q('prob', 'agrandi', 3, 'trou', (R) => { const x = R.int(3, 15), a = R.int(2, 6), S = 2 * a * x + a * a;
    return { q: `<p>On augmente de ${a} cm le côté d’un carré. Son aire augmente alors de ${S} cm². Combien mesurait le côté <strong>au départ</strong> ?</p>${qs('[[0]] cm')}`, champs: [F(x)], err: [[[x + a, 1], 'C’est le côté après l’agrandissement. On demande celui du départ.'], [[S, 2 * a], `(x + ${a})² contient aussi ${a}² = ${a * a} : il faut l’enlever avant de diviser.`]],
      exp: [`On note ${M('x')} le côté au départ. Après, il mesure ${M(`x + ${a}`)}.`, [E(`(x + ${a})<sup>2</sup> − ${c2}`, S), 'nouvelle aire − ancienne aire'], [E(`${c2} + ${2 * a}x + ${a * a} − ${c2}`, S), 'on développe'], [E(`${2 * a}x + ${a * a}`, S), 'les x² s’annulent'], [E(`${2 * a}x`, 2 * a * x), `on enlève ${a * a}`], [E('x', x), divise(2 * a)]], eq: [(t) => (t + a) ** 2 - t * t, () => S], sol: [x] }; });
  q('prob', 'coefficients', 3, 'trou', (R) => { let a, k, l, m, x; do { a = R.int(6, 16); k = R.int(1, 3); l = R.int(2, 4); m = R.int(10, 15); x = (m * (k + l) - a * k) / l; } while (!Number.isInteger(x) || x > 20 || x < 8 || x === m || k === l);
    return { q: `<p>Tu as eu ${a} à un contrôle de coefficient ${k}. Le prochain a un coefficient ${l}. Quelle note te faut-il pour avoir ${m} de moyenne ?</p>${qs('[[0]] sur 20')}`, champs: [F(x)], err: [[[2 * m - a, 1], 'Les deux notes n’ont pas le même coefficient.'], [[m * (k + l) - a * k, 1], `C’est la valeur de ${l}x. Il reste à diviser par ${l}.`]],
      exp: [`On note ${M('x')} la prochaine note.`, [E(frac(`${k} × ${a} + ${l}x`, k + l), m), 'total des points ÷ total des coefficients'], [E(`${k * a} + ${l}x`, m * (k + l)), `on multiplie par ${k + l}`], [E(`${l}x`, l * x), `on enlève ${k * a}`], [E('x', x), divise(l)]], eq: [(t) => (k * a + l * t) / (k + l), () => m], sol: [x] }; });

  // indices écrits à la main ; '' = pas d'indice (il donnerait la réponse). Sans entrée ici, l'indice est la première étape
  const indices = {
    'deg1-fractions': 'Écris les deux fractions avec le même dénominateur.',
    'prod-simple': 'Un produit est nul si un de ses facteurs est nul : écris une petite équation par parenthèse.',
    'prod-coef': 'Un produit est nul si un de ses facteurs est nul : écris une petite équation par parenthèse.',
    'prod-oppose': 'Un produit est nul si un de ses facteurs est nul : écris une petite équation par parenthèse.',
    'prod-facteurx': 'Il y a deux facteurs : x et la parenthèse. Chacun peut être nul.',
    'prod-etapes': 'Les deux termes contiennent x : mets-le en facteur.',
    'prod-carre': 'Mets tout à gauche, puis factorise par x.',
    'prod-coefx2': 'Mets tout à gauche, puis factorise par x.',
    'prod-unique': 'Le carré d’un nombre est nul seulement si ce nombre est nul.',
    'prod-commun': 'Mets tout à gauche, puis cherche la parenthèse qui apparaît deux fois.',
    'prod-communs': 'Mets tout à gauche, puis cherche la parenthèse qui apparaît deux fois.',
    'prod-identite': 'Cherche un nombre a tel que l’expression soit égale à (x + a)² ou à (x − a)².',
    'carre-negatif': 'Multiplie un nombre négatif par lui-même : quel est le signe du résultat ?',
    'carre-nombre': 'Isole d’abord x², puis regarde le signe de l’autre côté.',
    'carre-racine': 'Écris le nombre sous la forme : un carré (4, 9, 16, 25, 36…) × un autre nombre.',
    'carre-fraction': 'Cherche le nombre qui, multiplié par lui-même, donne le haut. Fais pareil avec le bas.',
    'carre-identite': 'Utilise a² − b² = (a − b)(a + b).',
    'carre-decale': 'Quels sont les deux nombres qui ont ce carré ? La parenthèse vaut l’un ou l’autre.',
    'carre-canonique': 'Remplace le membre de gauche par son autre écriture, puis isole le carré.',
    'quot-proportion': 'Utilise le produit en croix.',
    'quot-croix': 'Multiplie les deux côtés par le dénominateur. Le nombre multiplie toute la parenthèse.',
    'quot-resoudre': 'Multiplie les deux côtés par le dénominateur. Le nombre multiplie toute la parenthèse.',
    'quot-inverse': 'Multiplie les deux côtés par x.',
    'quot-interdite': 'Cherche la valeur de x qui rend le dénominateur nul.',
    'quot-deuxinterdites': 'Cherche les valeurs de x qui rendent le dénominateur nul.',
    'prob-agrandi': 'Écris les deux aires avec x, puis leur différence.',
    'prob-coefficients': 'Moyenne = total des points ÷ total des coefficients.',
    'prob-rectangle': 'Périmètre = 2 × (longueur + largeur). Écris-le avec x.',
    'prob-aire': 'Écris l’aire de chaque figure avec x : côté × côté, et longueur × largeur.',
    'prob-triangle': 'Aire d’un triangle = base × hauteur ÷ 2. Écris-la avec x.',
  };
  const chap = { id: 'equations-2de', indices, matiere: 'maths', niveau: '2de', titre: 'Équations', intro: 'Du premier degré aux équations avec quotient, avec des problèmes comme en contrôle.', series, questions: T, melange: ['deg1', 'prod', 'carre', 'quot', 'isol', 'prob', 'deg1', 'prod', 'carre', 'quot'], controle: { deg1: 2, prod: 2, carre: 2, quot: 2, isol: 1, prob: 1, minutes: 20 } };
  if (typeof module !== 'undefined') module.exports = chap; else (window.CHAPITRES = window.CHAPITRES || []).push(chap);
})();
