// Maths, 2de : Équations. Chaque question est une fonction du hasard R : les nombres changent à chaque fois.
// qcm  : { q, choix: [[bonne réponse], [fausse, « pourquoi c'est faux »], …], exp }
// trou : { q avec [[0]] [[1]]…, champs: [{ v: [p, q] } ou { opts, v }], ens (ordre libre), err: [[valeur, message]], exp }
// eq : les deux membres, pour les vérifications automatiques (verifier.js).
(() => {
  const { n, M, frac, Q, cx, plus, lin, par, c2, rac, ens, pgcd } = typeof require === 'function' ? require('../maths') : Maths;
  const E = (g, d) => M(`${g} = ${d}`), eqs = (g, d) => `<div class="eq">${E(g, d)}</div>`, qs = (h) => `<div class="eq">${M(h)}</div>`;
  const F = (v, d = 1) => ({ v: [v, d] }), res = 'Résous l’équation.', ou = ' ou ';
  const DEUX = 'Écris les deux solutions, dans l’ordre que tu veux.';

  const series = [
    { id: 'deg1', titre: 'Premier degré', but: 'Regrouper les x, puis diviser',
      methode: ['On regroupe les x d’un côté et les nombres de l’autre.', 'Un terme qui change de côté change de signe.', 'À la fin, on divise par le nombre devant x.'],
      exemple: [E('5x − 7', '2x + 8'), E('5x − 2x', '8 + 7'), E('3x', '15'), E('x', '5')], piege: 'Diviser par −6, ce n’est pas ajouter 6 : −6x = 15 donne x = −15/6.' },
    { id: 'prod', titre: 'Produit nul', but: 'Factoriser et trouver les deux solutions',
      methode: ['Un produit est nul si au moins un de ses facteurs est nul.', 'S’il y a des x², on met tout à gauche pour avoir 0 à droite.', 'Ensuite, on factorise.'],
      exemple: [E(c2, '7x'), E(c2 + ' − 7x', '0'), E('x(x − 7)', '0'), M('x = 0 ou x = 7')], piege: 'On ne divise jamais par x : on perdrait la solution 0.' },
    { id: 'carre', titre: 'Équations x² = a', but: 'Deux solutions, une seule, ou aucune',
      methode: ['Si a est positif : deux solutions, √a et −√a.', 'Si a = 0 : une seule solution, 0.', 'Si a est négatif : aucune solution, car un carré n’est jamais négatif.'],
      exemple: [E(c2, '20'), M(`x = ${rac(20)} ou x = −${rac(20)}`), M(`x = 2${rac(5)} ou x = −2${rac(5)}`)], piege: 'N’oublie pas la solution négative.' },
    { id: 'quot', titre: 'Équations avec quotient', but: 'Valeur interdite et produit en croix',
      methode: ['On cherche d’abord la valeur interdite : celle qui rend le dénominateur nul.', 'On résout : numérateur égal à 0, ou produit en croix.', 'On enlève la valeur interdite si elle apparaît dans les solutions.'],
      exemple: [E(frac('x + 4', 'x − 1'), '3') + ' (interdit : 1)', E('x + 4', '3(x − 1)'), E('x + 4', '3x − 3'), E('7', '2x'), E('x', frac(7, 2))], piege: 'Un quotient est nul quand son numérateur est nul, pas son dénominateur.' },
    { id: 'isol', titre: 'Isoler une variable', but: 'Utile en maths et en physique',
      methode: ['On fait comme pour une équation, avec des lettres.', 'On défait les opérations une par une.', 'Pour enlever un carré, on prend la racine carrée si la grandeur est positive.'],
      exemple: [E('3x + 2y', '12'), E('2y', '12 − 3x'), E('y', `6 − ${frac(3, 2)}x`)], piege: 'On divise tous les termes, pas seulement le premier.' },
    { id: 'prob', titre: 'Problèmes', but: 'Traduire un énoncé en équation',
      methode: ['On choisit l’inconnue et on dit ce qu’elle représente.', 'On traduit l’énoncé par une équation, puis on la résout.', 'On vérifie que le résultat a du sens.'],
      exemple: ['3 t-shirts à x € et un pull à 25 € coûtent 61 €.', E('3x + 25', '61'), E('3x', '36'), E('x', '12') + ' : un t-shirt coûte 12 €.'], piege: 'Relis la question : on ne demande pas toujours x.' },
  ];

  const T = [];
  // un message d'erreur qui tomberait sur une bonne réponse est retiré
  const memes = (a, b) => a[0] * b[1] === a[1] * b[0];
  const q = (s, id, type, f) => T.push({ id: s + '-' + id, s, type, f: (R) => { const Q = f(R); if (Q.err) Q.err = Q.err.filter(([v]) => !(Q.ens ? Q.champs : Q.champs.slice(0, 1)).some((c) => memes(c.v, v))); return Q; } });

  /* ---------- Premier degré ---------- */
  q('deg1', 'simple', 'trou', (R) => { const a = R.int(2, 9), x = R.nz(-9, 9), b = R.nz(-12, 12), c = a * x + b;
    return { q: `<p>${res}</p>${eqs(lin(a, b), n(c))}${qs('x = [[0]]')}`, champs: [F(x)], err: [[[c + b, a], `Attention au signe : ${n(b)} passe à droite et devient ${n(-b)}.`]],
      exp: [E(cx(a), n(c) + plus(-b)), E(cx(a), n(a * x)), E('x', `${n(a * x)} ÷ ${a}`), E('x', n(x))], eq: [(t) => a * t + b, () => c], sol: [x] }; });
  q('deg1', 'etapes', 'trou', (R) => { const c = R.int(2, 6), k = R.int(2, 6), a = c + k, x = R.nz(-8, 8), b = R.nz(-10, 10), d = k * x + b;
    return { q: `<p>Complète les étapes : on met les x à gauche et les nombres à droite.</p>${eqs(lin(a, b), lin(c, d))}${qs('[[0]]x = [[1]]')}${qs('x = [[2]]')}`, champs: [F(k), F(d - b), F(x)],
      err: [[[a + c, 1], `${n(c)}x change de côté, donc de signe : ${n(a)}x − ${n(c)}x.`]],
      exp: [E(`${cx(a)} − ${cx(c)}`, n(d) + plus(-b)), E(cx(k), n(d - b)), E('x', `${n(d - b)} ÷ ${k}`), E('x', n(x))], eq: [(t) => a * t + b, (t) => c * t + d], sol: [x] }; });
  q('deg1', 'fraction', 'trou', (R) => { let a, b, c, d; do { a = R.nz(-9, 9); c = R.nz(-9, 9); b = R.nz(-12, 12); d = R.nz(-12, 12); } while (a - c < 2 || (d - b) % (a - c) === 0);
    const p = d - b, k = a - c;
    return { q: `<p>${res} Donne la valeur exacte : une fraction s’écrit comme 7/2.</p>${eqs(lin(a, b), lin(c, d))}${qs('x = [[0]]')}`, champs: [F(p, k)], err: [[[-p, k], 'Presque : vérifie les signes.'], [[k, p], 'C’est l’inverse : on divise par le nombre devant x.']],
      exp: [E(cx(a) + (c > 0 ? ' − ' + cx(c) : ' + ' + cx(-c)), n(d) + plus(-b)), E(cx(k), n(p)), E('x', Q(p, k))], eq: [(t) => a * t + b, (t) => c * t + d], sol: [p / k] }; });
  q('deg1', 'parentheses', 'qcm', (R) => { let k, a, b, c, x, f; do { k = R.int(3, 7); b = R.int(1, k - 1); a = R.int(2, 7); x = R.nz(-9, 9); c = (k - b) * x - k * a; f = [c + a, k - b]; } while (!c || pgcd(f[0], f[1]) !== f[1] || f[0] / f[1] === x || f[0] / f[1] === -x);
    return { q: `<p>${res}</p>${eqs(`${k}(x − ${a})`, lin(b, c))}`, choix: [[E('x', n(x))], [E('x', n(f[0] / f[1])), `Tu as oublié de multiplier ${a} par ${k} : ${k}(x − ${a}) = ${k}x − ${k * a}.`], [E('x', n(-x)), 'C’est la bonne méthode, avec une erreur de signe.']],
      exp: [E(`${k}x − ${k * a}`, lin(b, c)), E(`${k}x − ${cx(b)}`, `${n(c)} + ${k * a}`), E(cx(k - b), n(c + k * a)), E('x', n(x))], eq: [(t) => k * (t - a), (t) => b * t + c], sol: [x] }; });
  q('deg1', 'diviser', 'qcm', (R) => { let a, b; do { a = R.int(2, 9); b = R.int(2, 20); } while (pgcd(a, b) === a || a === b);
    return { q: `<p>${res}</p>${eqs(`−${a}x`, b)}`, choix: [[E('x', Q(-b, a))], [E('x', n(b + a)), `Entre −${a} et x, c’est une multiplication : on divise par −${a}, on n’ajoute pas ${a}.`], [E('x', Q(b, a)), `On divise par −${a}, avec son signe moins.`], [E('x', Q(-a, b)), 'C’est l’inverse : le nombre devant x va en bas.']],
      exp: [E(`−${a}x`, b), E('x', `${b} ÷ (−${a})`), E('x', Q(-b, a))], eq: [(t) => -a * t, () => b], sol: [-b / a] }; });
  q('deg1', 'quart', 'trou', (R) => { const a = R.int(2, 8), k = R.nz(-7, 7), b = R.nz(-9, 9), c = k + b;
    return { q: `<p>${res}</p>${eqs(frac('x', a) + plus(b), n(c))}${qs('x = [[0]]')}`, champs: [F(a * k)], err: [[[k, a], `x est divisé par ${a} : pour l’isoler, on multiplie par ${a}.`], [[a * (c + b), 1], `Attention au signe : ${n(b)} devient ${n(-b)} à droite.`]],
      exp: [E(frac('x', a), n(c) + plus(-b)), E(frac('x', a), n(k)), E('x', `${n(k)} × ${a}`), E('x', n(a * k))], eq: [(t) => t / a + b, () => c], sol: [a * k] }; });
  q('deg1', 'conclure', 'trou', (R) => { const k = R.int(2, 5), a = R.int(2, 4), b = R.int(1, 6), inf = R.f() < .4; let c = k * b; if (!inf) do c = R.nz(-15, 15); while (c === k * b);
    return { q: `<p>Développe le membre de gauche, puis conclus.</p>${eqs(`${k}${par(a, b)}`, lin(k * a, c))}${eqs(`${k * a}x + [[0]]`, lin(k * a, c))}<p class="phrase">Cette équation [[1]]</p>`, champs: [F(k * b), { opts: ['a pour solution 0', 'n’a aucune solution', 'est vraie pour tous les nombres'], v: inf ? 2 : 1 }], err: [[[b, 1], `${k} multiplie toute la parenthèse : ${k} × ${b} = ${k * b}.`]],
      exp: [E(`${k}${par(a, b)}`, lin(k * a, k * b)), `Il y a ${M(k * a + 'x')} des deux côtés : on l’enlève.`, inf ? `Il reste ${E(n(k * b), n(c))}. C’est toujours vrai.` : `Il reste ${E(n(k * b), n(c))}. C’est impossible.`, inf ? 'L’équation est vraie pour tous les nombres.' : 'L’équation n’a aucune solution.'], eq: [(t) => k * (a * t + b), (t) => k * a * t + c], sol: inf ? 'tous' : [] }; });
  q('deg1', 'tester', 'qcm', (R) => { let a, c, x, b, d; do { a = R.int(3, 8); c = R.int(-4, 2); x = R.nz(-6, 6); b = R.nz(-9, 9); d = (a - c) * x + b; } while (!c || !d || Math.abs(x) === 1);
    return { q: `<p>Quel nombre est solution de cette équation ? Tu peux tester chaque nombre.</p>${eqs(lin(a, b), lin(c, d))}`, choix: [[M(n(x))], [M(n(-x)), `Teste : à gauche ${n(-a * x + b)}, à droite ${n(-c * x + d)}. Ce n’est pas égal.`], [M(n(x + 1)), `Teste : à gauche ${n(a * (x + 1) + b)}, à droite ${n(c * (x + 1) + d)}. Ce n’est pas égal.`]],
      exp: [`À gauche : ${M(`${a} × ${x < 0 ? `(${n(x)})` : x}${plus(b)} = ${n(a * x + b)}`)}`, `À droite : ${M(`${c < 0 ? n(c) : c} × ${x < 0 ? `(${n(x)})` : x}${plus(d)} = ${n(c * x + d)}`)}`, 'Les deux membres sont égaux : c’est bien une solution.'], eq: [(t) => a * t + b, (t) => c * t + d], sol: [x] }; });

  /* ---------- Produit nul ---------- */
  q('prod', 'simple', 'trou', (R) => { let a, b; do { a = R.int(1, 9); b = R.int(1, 9); } while (a === b);
    return { q: `<p>${res} ${DEUX}</p>${eqs(`(x − ${a})(x + ${b})`, '0')}${qs('x = [[0]]' + ou + 'x = [[1]]')}`, champs: [F(a), F(-b)], ens: true, err: [[[-a, 1], `Pour x − ${a} = 0, la solution est ${a}, pas −${a}.`], [[b, 1], `Pour x + ${b} = 0, la solution est −${b}, pas ${b}.`]],
      exp: [`${E(`x − ${a}`, 0)} ou ${E(`x + ${b}`, 0)}`, M(`x = ${a} ou x = −${b}`)], eq: [(t) => (t - a) * (t + b), () => 0], sol: [a, -b] }; });
  q('prod', 'coef', 'trou', (R) => { let a, b, c; do { a = R.int(2, 6); b = R.nz(-9, 9); c = R.nz(-9, 9); } while (b % a === 0);
    return { q: `<p>${res} ${DEUX}</p>${eqs(par(a, b) + par(1, -c), '0')}${qs('x = [[0]]' + ou + 'x = [[1]]')}`, champs: [F(-b, a), F(c)], ens: true, err: [[[b, a], `Vérifie le signe : ${lin(a, b)} = 0 donne ${a}x = ${n(-b)}.`], [[-b, 1], `Il reste à diviser par ${a}.`], [[-c, 1], `Vérifie le signe : ${lin(1, -c)} = 0 donne x = ${n(c)}.`]],
      exp: [`${E(lin(a, b), 0)} ou ${E(lin(1, -c), 0)}`, `${E(a + 'x', n(-b))} ou ${E('x', n(c))}`, `${E('x', Q(-b, a))} ou ${E('x', n(c))}`], eq: [(t) => (a * t + b) * (t - c), () => 0], sol: [-b / a, c] }; });
  q('prod', 'cours', 'trou', () => ({ q: '<p>Complète la propriété.</p><p class="phrase">Un produit est nul si [[0]] de ses facteurs est [[1]].</p>', champs: [{ opts: ['au moins un', 'chacun', 'aucun'], v: 0 }, { opts: ['égal à 1', 'nul', 'positif'], v: 1 }],
    exp: ['Un produit est nul si au moins un de ses facteurs est nul.', `Exemple : ${M('5 × 0 = 0')}. Un seul zéro suffit.`] }));
  q('prod', 'carre', 'qcm', (R) => { const a = R.int(2, 12);
    return { q: `<p>${res}</p>${eqs(c2, a + 'x')}`, choix: [[M(`x = 0 ou x = ${a}`)], [E('x', a), 'Tu as divisé par x : on perd la solution 0. Vérifie : 0² = ' + a + ' × 0.'], [M(`x = −${a} ou x = ${a}`), `Ça, ce sont les solutions de x² = ${a * a}.`], [M(`x = ${rac(a)} ou x = −${rac(a)}`), `Ça, ce sont les solutions de x² = ${a}, sans x à droite.`]],
      exp: [E(`${c2} − ${a}x`, 0), E(`x(x − ${a})`, 0), M(`x = 0 ou x = ${a}`)], eq: [(t) => t * t, (t) => a * t], sol: [0, a] }; });
  q('prod', 'etapes', 'trou', (R) => { const a = R.int(2, 12);
    return { q: `<p>Factorise, puis donne la solution qui n’est pas 0.</p>${eqs(`${c2} + ${a}x`, 0)}${qs('x(x + [[0]]) = 0')}${qs('x = 0 ou x = [[1]]')}`, champs: [F(a), F(-a)],
      exp: [E(`x(x + ${a})`, 0), `${E('x', 0)} ou ${E(`x + ${a}`, 0)}`, M(`x = 0 ou x = −${a}`)], eq: [(t) => t * t + a * t, () => 0], sol: [0, -a] }; });
  q('prod', 'facteurx', 'qcm', (R) => { let a, b; do { a = R.int(2, 7); b = R.int(2, 9); } while (b % a === 0 || b * b === a);
    return { q: `<p>${res}</p>${eqs(`x(${a}x − ${b})`, 0)}`, choix: [[M('x = 0 ou x = ') + M(Q(b, a))], [E('x', Q(b, a)), 'Le premier facteur, c’est x : il peut aussi être nul.'], [M('x = 0 ou x = ') + M(Q(a, b)), `${a}x = ${b} donne x = ${b} ÷ ${a}, pas l’inverse.`], [M('x = 0 ou x = ') + M(n(b)), `Il reste à diviser ${b} par ${a}.`]],
      exp: [`${E('x', 0)} ou ${E(`${a}x − ${b}`, 0)}`, `${E('x', 0)} ou ${E(a + 'x', b)}`, `${E('x', 0)} ou ${E('x', Q(b, a))}`], eq: [(t) => t * (a * t - b), () => 0], sol: [0, b / a] }; });
  q('prod', 'coefx2', 'trou', (R) => { let a, b; do { a = R.int(2, 8); b = R.int(1, 12); } while (a === b);
    return { q: `<p>${res} ${DEUX}</p>${eqs(a + c2, cx(b))}${qs('x = [[0]]' + ou + 'x = [[1]]')}`, champs: [F(0), F(b, a)], ens: true, err: [[[a, b], `C’est l’inverse : ${a}x = ${b} donne x = ${b}/${a}.`]],
      exp: [E(`${a}${c2} − ${cx(b)}`, 0), E(`x(${a}x − ${b})`, 0), `${E('x', 0)} ou ${E(a + 'x', b)}`, `${E('x', 0)} ou ${E('x', Q(b, a))}`], eq: [(t) => a * t * t, (t) => b * t], sol: [0, b / a] }; });
  q('prod', 'commun', 'qcm', (R) => { const a = R.int(1, 6), b = R.int(1, 5), c = R.int(2, 6);
    return { q: `<p>Quelle est la bonne factorisation ?</p>${eqs(`(x + ${a})(x − ${b})`, `${c}(x + ${a})`)}`, choix: [[E(`(x + ${a})(x − ${b + c})`, 0)], [E(`x − ${b}`, c), `Tu as divisé par x + ${a} : on perd la solution −${a}.`], [E(`(x + ${a})(x${plus(c - b)})`, 0), `Quand ${c}(x + ${a}) passe à gauche, il change de signe : −${c}.`]],
      exp: [E(`(x + ${a})(x − ${b}) − ${c}(x + ${a})`, 0), E(`(x + ${a})(x − ${b} − ${c})`, 0), E(`(x + ${a})(x − ${b + c})`, 0), `Les solutions sont ${M('−' + a)} et ${M(b + c)}.`], eq: [(t) => (t + a) * (t - b), (t) => c * (t + a)], sol: [-a, b + c] }; });

  /* ---------- x² = a ---------- */
  q('carre', 'parfait', 'trou', (R) => { const a = R.int(3, 12);
    return { q: `<p>${res} ${DEUX}</p>${eqs(c2, a * a)}${qs('x = [[0]]' + ou + 'x = [[1]]')}`, champs: [F(a), F(-a)], ens: true, err: [[[a * a, 2], 'Tu as divisé par 2. Il faut chercher le nombre qui, multiplié par lui-même, donne ' + a * a + '.']],
      exp: [M(`${a} × ${a} = ${a * a}`) + ' et ' + M(`(−${a}) × (−${a}) = ${a * a}`), M(`x = ${a} ou x = −${a}`)], eq: [(t) => t * t, () => a * a], sol: [a, -a] }; });
  q('carre', 'negatif', 'qcm', (R) => { const a = R.int(2, 10) ** 2, r = Math.sqrt(a);
    return { q: `<p>${res}</p>${eqs(c2, '−' + a)}`, choix: [['Aucune solution'], [M(`x = −${r} ou x = ${r}`), `(−${r})² = +${a}, et pas −${a}.`], [E('x', '−' + r), `Un nombre négatif au carré donne un résultat positif : (−${r})² = ${a}.`]],
      exp: ['Un carré n’est jamais négatif.', `Donc ${E(c2, '−' + a)} n’a pas de solution : ${M(ens())}.`], eq: [(t) => t * t, () => -a], sol: [] }; });
  q('carre', 'racine', 'trou', (R) => { const a = R.int(2, 6), b = R.un([2, 3, 5, 7]), N = a * a * b;
    return { q: `<p>Donne la solution positive, en simplifiant la racine au maximum.</p>${eqs(c2, N)}${qs('x = [[0]] √[[1]]')}`, champs: [F(a), F(b)],
      err: a === 4 ? [[[2, 1], 'Ça se simplifie encore : il reste un carré sous la racine.']] : a === 6 ? [[[2, 1], 'Ça se simplifie encore : il reste un carré sous la racine.'], [[3, 1], 'Ça se simplifie encore : il reste un carré sous la racine.']] : [[[a * a, 1], `√${a * a} = ${a} : il faut sortir ${a}, pas ${a * a}.`]],
      exp: [M(`${N} = ${a * a} × ${b}`), M(`${rac(N)} = ${rac(a * a)} × ${rac(b)}`), E('x', `${a}${rac(b)}`), `L’autre solution est ${M(`−${a}${rac(b)}`)}.`], eq: [(t) => t * t, () => N], sol: [a * Math.sqrt(b)] }; });
  q('carre', 'coef', 'trou', (R) => { const a = R.int(2, 6), k = R.int(2, 9);
    return { q: `<p>${res} ${DEUX}</p>${eqs(a + c2, a * k * k)}${qs('x = [[0]]' + ou + 'x = [[1]]')}`, champs: [F(k), F(-k)], ens: true, err: [[[k * k, 1], `C’est la valeur de x². Il reste à prendre la racine carrée.`]],
      exp: [E(c2, `${a * k * k} ÷ ${a}`), E(c2, k * k), M(`x = ${k} ou x = −${k}`)], eq: [(t) => a * t * t, () => a * k * k], sol: [k, -k] }; });
  q('carre', 'decale', 'trou', (R) => { const a = R.int(1, 8), k = R.int(2, 9);
    return { q: `<p>${res} ${DEUX}</p>${eqs(`(x − ${a})<sup>2</sup>`, k * k)}${qs('x = [[0]]' + ou + 'x = [[1]]')}`, champs: [F(a + k), F(a - k)], ens: true, err: [[[-a - k, 1], `Le deuxième cas, c’est x − ${a} = −${k}.`], [[k - a, 1], `Pour isoler x, on ajoute ${a} des deux côtés.`]],
      exp: [`${E(`x − ${a}`, k)} ou ${E(`x − ${a}`, '−' + k)}`, `${E('x', `${k} + ${a}`)} ou ${E('x', `−${k} + ${a}`)}`, `${E('x', a + k)} ou ${E('x', n(a - k))}`], eq: [(t) => (t - a) ** 2, () => k * k], sol: [a + k, a - k] }; });
  q('carre', 'nombre', 'qcm', (R) => { const cas = R.int(0, 2), a = R.int(2, 9), d = [R.int(2, 9), 0, -R.int(1, a)][cas], b = a + d, L = ['Deux solutions', 'Une seule solution', 'Aucune solution'];
    const why = [`x² = ${d} : ${d} est positif, donc il y a √${d} et −√${d}.`, 'x² = 0 : seul 0 a un carré nul.', `x² = ${n(d)} : un carré n’est jamais négatif.`][cas];
    return { q: `<p>Combien de solutions a cette équation ?</p>${eqs(`${c2} + ${a}`, b)}`, choix: [[L[cas]], ...[0, 1, 2].filter((i) => i !== cas).map((i) => [L[i], why])], exp: [E(c2, `${b} − ${a}`), E(c2, n(d)), why], eq: [(t) => t * t + a, () => b], sol: d < 0 ? [] : d ? [Math.sqrt(d), -Math.sqrt(d)] : [0] }; });
  q('carre', 'exacte', 'qcm', (R) => { const a = R.un([3, 5, 7, 11, 13]);
    return { q: `<p>Donne les solutions exactes.</p>${eqs(c2, a)}`, choix: [[M(`x = ${rac(a)} ou x = −${rac(a)}`)], [E('x', rac(a)), `Il manque la solution négative : (−√${a})² = ${a} aussi.`], [M(`x = ${n(a / 2)} ou x = −${n(a / 2)}`), 'Tu as divisé par 2. L’inverse du carré, c’est la racine carrée.'], [M(`x ≈ ${n(+Math.sqrt(a).toFixed(2))} ou x ≈ −${n(+Math.sqrt(a).toFixed(2))}`), 'Ce sont des valeurs approchées : on demande les valeurs exactes.']],
      exp: [`${M(a + ' > 0')} : il y a deux solutions.`, M(`x = ${rac(a)} ou x = −${rac(a)}`)], eq: [(t) => t * t, () => a], sol: [Math.sqrt(a), -Math.sqrt(a)] }; });
  q('carre', 'identite', 'trou', (R) => { let a, b; do { a = R.int(2, 7); b = R.int(1, 9); } while (pgcd(a, b) > 1);
    return { q: `<p>${res} ${DEUX}</p>${eqs(`${a * a}${c2} − ${b * b}`, 0)}${qs('x = [[0]]' + ou + 'x = [[1]]')}`, champs: [F(b, a), F(-b, a)], ens: true, err: [[[b * b, a * a], `C’est la valeur de x². Il reste à prendre la racine carrée.`], [[a, b], 'C’est l’inverse.']],
      exp: [E(`(${a}x − ${b})(${a}x + ${b})`, 0), `${E(a + 'x', b)} ou ${E(a + 'x', '−' + b)}`, `${E('x', Q(b, a))} ou ${E('x', Q(-b, a))}`], eq: [(t) => a * a * t * t - b * b, () => 0], sol: [b / a, -b / a] }; });

  /* ---------- Quotients ---------- */
  q('quot', 'interdite', 'trou', (R) => { const a = R.int(2, 6), b = R.nz(-9, 9), c = R.int(1, 9);
    return { q: `<p>Quelle est la valeur interdite ?</p>${qs(frac(`x + ${c}`, lin(a, b)))}${qs('x ≠ [[0]]')}`, champs: [F(-b, a)], err: [[[b, a], 'Vérifie le signe.'], [[-c, 1], 'Ça, c’est la valeur qui annule le numérateur. On regarde le dénominateur.']],
      exp: ['On cherche quand le dénominateur est nul.', E(lin(a, b), 0), E(a + 'x', n(-b)), E('x', Q(-b, a)) + ' : c’est la valeur interdite.'], eq: [(t) => a * t + b, () => 0], sol: [-b / a] }; });
  q('quot', 'nul', 'trou', (R) => { let a, b; do { a = R.int(1, 9); b = R.int(1, 9); } while (a === b);
    return { q: `<p>${res}</p>${eqs(frac(`x − ${a}`, `x + ${b}`), 0)}${qs('x = [[0]]')}`, champs: [F(a)], err: [[[-b, 1], `−${b} est la valeur interdite : elle annule le dénominateur.`], [[-a, 1], 'Vérifie le signe.']],
      exp: [`Valeur interdite : ${M('−' + b)}`, E(`x − ${a}`, 0), E('x', a), `${a} n’est pas interdit : c’est la solution.`], eq: [(t) => (t - a) / (t + b), () => 0], sol: [a] }; });
  q('quot', 'piege', 'qcm', (R) => { const a = R.int(2, 9);
    return { q: `<p>${res}</p>${eqs(frac(`${c2} − ${a * a}`, `x − ${a}`), 0)}`, choix: [[E('x', '−' + a)], [M(`x = ${a} ou x = −${a}`), `${a} est la valeur interdite : on ne peut pas diviser par 0.`], [E('x', a), `${a} est la valeur interdite : on ne peut pas diviser par 0.`]],
      exp: [`Valeur interdite : ${M(a)}`, E(`${c2} − ${a * a}`, 0), M(`x = ${a} ou x = −${a}`), `Mais ${a} est interdit. Il reste ${E('x', '−' + a)}.`], eq: [(t) => (t * t - a * a) / (t - a), () => 0], sol: [-a] }; });
  q('quot', 'inverse', 'trou', (R) => { const b = R.int(2, 9) * R.signe(), a = R.int(2, 20);
    return { q: `<p>${res}</p>${eqs(frac(a, 'x'), n(b))}${qs('x = [[0]]')}`, champs: [F(a, b)], err: [[[b, a], `C’est l’inverse : ${a} = ${n(b)} × x, donc x = ${a} ÷ ${b < 0 ? `(${n(b)})` : b}.`], [[a * b, 1], 'On multiplie d’abord par x, puis on divise.']],
      exp: [`Valeur interdite : ${M(0)}`, E(a, cx(b)), E('x', Q(a, b))], eq: [(t) => a / t, () => b], sol: [a / b] }; });
  q('quot', 'croix', 'trou', (R) => { let a, b, c, d; do { a = R.int(1, 4); c = R.int(1, 5); d = a + R.int(1, 4); b = R.nz(-9, 9); } while (b + a * c === 0);
    const p = b + d * c, k = d - a;
    return { q: `<p>Complète les étapes. La valeur interdite est ${c}.</p>${eqs(frac(lin(a, b), `x − ${c}`), d)}${eqs(lin(a, b), `${d}x − [[0]]`)}${qs('x = [[1]]')}`, champs: [F(d * c), F(p, k)], err: [[[c, 1], `Il faut aussi multiplier ${c} par ${d}.`]],
      exp: [E(lin(a, b), `${d}(x − ${c})`), E(lin(a, b), `${d}x − ${d * c}`), E(`${n(b)} + ${d * c}`, `${d}x − ${cx(a)}`), E(n(p), cx(k)), E('x', Q(p, k))], eq: [(t) => (a * t + b) / (t - c), () => d], sol: [p / k] }; });
  q('quot', 'cours', 'trou', () => ({ q: '<p>Complète la propriété.</p><p class="phrase">Un quotient est nul si son [[0]] est nul et si son dénominateur est [[1]].</p>', champs: [{ opts: ['dénominateur', 'numérateur'], v: 1 }, { opts: ['nul aussi', 'différent de 0', 'égal à 1'], v: 1 }],
    exp: [`${E(frac(0, 5), 0)}, mais ${M(frac(5, 0))} n’existe pas.`, 'C’est le numérateur qui doit être nul, et le dénominateur ne doit jamais l’être.'] }));
  q('quot', 'lire', 'qcm', (R) => { let a, b; do { a = R.int(1, 9); b = R.int(1, 9); } while (a === b);
    return { q: `<p>Quelle est la valeur interdite ?</p>${qs(frac(`x − ${a}`, `x + ${b}`))}`, choix: [[M('−' + b)], [M(b), `Pour x = ${b}, le dénominateur vaut ${2 * b}, pas 0.`], [M(a), 'Cette valeur annule le numérateur. C’est permis.'], [M(0), `Pour x = 0, le dénominateur vaut ${b}, pas 0.`]],
      exp: [E(`x + ${b}`, 0), E('x', '−' + b)], eq: [(t) => t + b, () => 0], sol: [-b] }; });

  /* ---------- Isoler ---------- */
  const iso = (id, f, v, bon, faux, exp, note = '') => q('isol', id, 'qcm', () => ({ q: `<p>Exprime ${M(`<em>${v}</em>`)} en fonction des autres lettres.${note}</p>${qs(f)}`, choix: [[M(`${v} = ${bon}`)], ...faux.map(([h, m]) => [M(`${v} = ${h}`), m])], exp }));
  const POS = ' Toutes les grandeurs sont positives.';
  iso('vitesse', 'd = v × t', 't', frac('d', 'v'), [[frac('v', 'd'), 'C’est l’inverse. Vérifie avec 100 km à 50 km/h : ça doit faire 2 h.'], ['d × v', 'v multiplie t : pour l’enlever, on divise.'], ['d − v', 'Entre v et t, c’est une multiplication, pas une addition.']], [E('d', 'v × t'), `On divise les deux membres par ${M('v')}.`, E('t', frac('d', 'v'))], POS);
  iso('ohm', 'U = R × I', 'I', frac('U', 'R'), [['U × R', 'R multiplie I : pour l’enlever, on divise.'], [frac('R', 'U'), 'C’est l’inverse.'], ['U − R', 'Entre R et I, c’est une multiplication, pas une addition.']], [E('U', 'R × I'), `On divise les deux membres par ${M('R')}.`, E('I', frac('U', 'R'))], POS);
  iso('masse', 'ρ = ' + frac('m', 'V'), 'V', frac('m', 'ρ'), [['m × ρ', 'On multiplie d’abord par V : ρ × V = m. Ensuite, on divise.'], [frac('ρ', 'm'), 'C’est l’inverse.']], [E('ρ × V', 'm'), `On divise par ${M('ρ')}.`, E('V', frac('m', 'ρ'))], POS);
  iso('perimetre', 'P = 2(L + ℓ)', 'ℓ', frac('P', '2') + ' − L', [[frac('P − L', '2'), 'L’ordre compte : on divise d’abord par 2, puis on enlève L.'], ['P − 2 − L', 'Le 2 multiplie : on divise par 2, on ne soustrait pas 2.'], [frac('P', '2') + ' + L', 'L est ajouté : pour l’enlever, on soustrait.']], [E(frac('P', '2'), 'L + ℓ'), E(frac('P', '2') + ' − L', 'ℓ')]);
  iso('cylindre', 'V = π r<sup>2</sup> h', 'h', frac('V', 'π r<sup>2</sup>'), [[frac('V', 'π r'), 'r est au carré : on divise par r².'], ['V − π r<sup>2</sup>', 'h est multiplié par πr² : on divise.'], [frac('π r<sup>2</sup>', 'V'), 'C’est l’inverse.']], [E('V', '(π r<sup>2</sup>) × h'), `On divise par ${M('π r<sup>2</sup>')}.`, E('h', frac('V', 'π r<sup>2</sup>'))], POS);
  iso('disque', 'S = π r<sup>2</sup>', 'r', `√(${frac('S', 'π')})`, [[frac('S', 'π'), 'C’est r². Il reste à prendre la racine carrée.'], [frac('√S', 'π'), 'La racine porte sur tout le quotient, π compris.'], [frac('S', '2π'), 'r², ce n’est pas 2r.']], [E('r<sup>2</sup>', frac('S', 'π')), `${M('r')} est positif, donc on prend la racine carrée.`, E('r', `√(${frac('S', 'π')})`)], POS);
  iso('cinetique', `E = ${frac(1, 2)} m v<sup>2</sup>`, 'v', `√(${frac('2E', 'm')})`, [[frac('2E', 'm'), 'C’est v². Il reste à prendre la racine carrée.'], [`√(${frac('E', '2m')})`, 'Pour enlever ½, on multiplie par 2.'], [frac('√(2E)', 'm'), 'La racine porte aussi sur m.']], [E('2E', 'm v<sup>2</sup>'), E(frac('2E', 'm'), 'v<sup>2</sup>'), E('v', `√(${frac('2E', 'm')})`)], POS);
  q('isol', 'y1', 'trou', (R) => { const a = R.nz(-6, 6), b = R.int(1, 9);
    return { q: `<p>Exprime y en fonction de x.</p>${eqs(`${cx(a)} + y`, n(b))}${qs('y = [[0]]x + [[1]]')}`, champs: [F(-a), F(b)], err: [[[a, 1], `${cx(a)} change de côté, donc de signe.`]],
      exp: [E(`${cx(a)} + y`, n(b)), E('y', n(b) + (a > 0 ? ' − ' + cx(a) : ' + ' + cx(-a))), E('y', lin(-a, b))], xy: (t) => [a * t + (-a * t + b), b] }; });
  q('isol', 'y2', 'trou', (R) => { let a, b, c; do { a = R.int(1, 9); b = R.int(2, 6); c = R.int(1, 5) * b; } while (a % b === 0);
    return { q: `<p>Exprime y en fonction de x. Les fractions s’écrivent comme −3/2.</p>${eqs(`${cx(a)} + ${b}y`, c)}${qs('y = [[0]]x + [[1]]')}`, champs: [F(-a, b), F(c / b)], err: [[[a, b], `${cx(a)} change de côté, donc de signe.`], [[-a, 1], `Il faut aussi diviser par ${b}.`]],
      exp: [E(b + 'y', `${c} − ${cx(a)}`), `On divise tous les termes par ${b}.`, E('y', `${Q(-a, b)}x + ${c / b}`)], xy: (t) => [a * t + b * (-a / b * t + c / b), c] }; });
  q('isol', 'valeur', 'trou', (R) => { const l = R.int(2, 9), L = l + R.int(1, 8), P = 2 * (L + l);
    return { q: `<p>Un rectangle a un périmètre de ${P} cm et une longueur de ${L} cm. Calcule sa largeur ℓ.</p>${qs('P = 2(L + ℓ)')}${qs('ℓ = [[0]] cm')}`, champs: [F(l)], err: [[[P - L, 1], 'Il y a deux longueurs et deux largeurs : divise d’abord le périmètre par 2.'], [[P - 2 * L, 1], 'Il reste deux largeurs : divise encore par 2.']],
      exp: [E(P, `2(${L} + ℓ)`), E(P / 2, `${L} + ℓ`), E('ℓ', `${P / 2} − ${L}`), E('ℓ', l + ' cm')], eq: [(t) => 2 * (L + t), () => P], sol: [l] }; });

  /* ---------- Problèmes ---------- */
  q('prob', 'moyenne', 'trou', (R) => { let a, b, c, m, x; do { a = R.int(7, 17); b = R.int(7, 17); c = R.int(7, 17); m = R.int(10, 14); x = 4 * m - a - b - c; } while (x < 8 || x > 19);
    return { q: `<p>Tu as eu ${a}, ${b} et ${c} à trois contrôles de même coefficient. Quelle note te faut-il au quatrième pour avoir ${m} de moyenne ?</p>${qs('[[0]] sur 20')}`, champs: [F(x)], err: [[[m, 1], `Vérifie : (${a} + ${b} + ${c} + ${m}) ÷ 4 = ${n((a + b + c + m) / 4)}.`]].filter(() => x !== m),
      exp: [`On note ${M('x')} la quatrième note.`, E(frac(`${a} + ${b} + ${c} + x`, 4), m), E(`${a + b + c} + x`, `4 × ${m}`), E('x', `${4 * m} − ${a + b + c}`), E('x', x)], eq: [(t) => (a + b + c + t) / 4, () => m], sol: [x] }; });
  q('prob', 'ages', 'trou', (R) => { const e = R.int(5, 14), x = R.int(3, 15), p = 2 * (e + x) - x;
    return p < e + 20 ? { q: `<p>Un enfant a ${e} ans et un de ses parents a ${e + 24} ans. Dans combien d’années l’âge du parent sera-t-il le double de celui de l’enfant ?</p>${qs('Dans [[0]] ans')}`, champs: [F(24 - e)],
      exp: [`On note ${M('x')} le nombre d’années.`, E(`${e + 24} + x`, `2(${e} + x)`), E(`${e + 24} + x`, `${2 * e} + 2x`), E(`${e + 24} − ${2 * e}`, 'x'), E('x', 24 - e), `Vérification : ${48} ans et ${24} ans.`], eq: [(t) => e + 24 + t, (t) => 2 * (e + t)], sol: [24 - e] }
      : { q: `<p>Un enfant a ${e} ans et un de ses parents a ${p} ans. Dans combien d’années l’âge du parent sera-t-il le double de celui de l’enfant ?</p>${qs('Dans [[0]] ans')}`, champs: [F(x)], err: [[[p - 2 * e + x, 1], 'Les deux vieillissent : ajoute x aux deux âges.']].filter(([v]) => v[0] !== x),
      exp: [`On note ${M('x')} le nombre d’années.`, E(`${p} + x`, `2(${e} + x)`), E(`${p} + x`, `${2 * e} + 2x`), E(`${p} − ${2 * e}`, 'x'), E('x', x), `Vérification : ${p + x} ans et ${e + x} ans.`], eq: [(t) => p + t, (t) => 2 * (e + t)], sol: [x] }; });
  q('prob', 'tarifs', 'trou', (R) => { const x = R.int(5, 15), d = R.int(2, 5), b = R.int(4, 8), a = b + d, A = d * x;
    return { q: `<p>Une salle de sport propose deux tarifs.<br>Tarif A : ${a} € par séance.<br>Tarif B : un abonnement de ${A} €, puis ${b} € par séance.<br>Pour combien de séances les deux tarifs sont-ils égaux ?</p>${qs('[[0]] séances')}`, champs: [F(x)],
      exp: [`On note ${M('x')} le nombre de séances.`, E(a + 'x', `${A} + ${b}x`), E(`${a}x − ${b}x`, A), E(d + 'x', A), E('x', x), `Vérification : ${a * x} € avec les deux tarifs.`], eq: [(t) => a * t, (t) => A + b * t], sol: [x] }; });
  q('prob', 'rectangle', 'trou', (R) => { const l = R.int(3, 14), k = R.int(2, 9), P = 2 * (2 * l + k);
    return { q: `<p>La longueur d’un rectangle mesure ${k} cm de plus que sa largeur. Son périmètre est ${P} cm. Combien mesure sa <strong>longueur</strong> ?</p>${qs('[[0]] cm')}`, champs: [F(l + k)], err: [[[l, 1], 'Ça, c’est la largeur. On demande la longueur.']],
      exp: [`On note ${M('x')} la largeur, en cm. La longueur est ${M('x + ' + k)}.`, E(`2(x + x + ${k})`, P), E(`4x + ${2 * k}`, P), E('4x', 4 * l), E('x', l), `La longueur mesure ${M(`${l} + ${k} = ${l + k} cm`)}.`], eq: [(t) => 2 * (t + t - k), () => P], sol: [l + k] }; });
  q('prob', 'traduire', 'qcm', (R) => { let a, b, c; do { a = R.int(3, 7); b = R.int(2, 9); c = R.int(10, 25); } while (b === c);
    return { q: `<p>« Je pense à un nombre. Je le multiplie par ${a}, puis j’ajoute ${b}. J’obtiens le double de ce nombre, plus ${c}. »<br>Quelle équation traduit cette phrase ?</p>`, choix: [[E(`${a}x + ${b}`, `2x + ${c}`)], [E(`${a}(x + ${b})`, `2x + ${c}`), `On multiplie d’abord x par ${a}, et seulement ensuite on ajoute ${b}.`], [E(`${a}x + ${b}`, `2(x + ${c})`), `C’est le double du nombre, puis on ajoute ${c}.`], [E(`${a}x + ${b}`, `${c}`), 'Il manque le double du nombre à droite.']],
      exp: [`« Je le multiplie par ${a}, puis j’ajoute ${b} » : ${M(`${a}x + ${b}`)}`, `« Le double, plus ${c} » : ${M(`2x + ${c}`)}`, E(`${a}x + ${b}`, `2x + ${c}`)] }; });
  q('prob', 'aire', 'trou', (R) => { const a = R.int(3, 15);
    return { q: `<p>Un carré a pour côté x cm, avec x &gt; 0. Un rectangle mesure x cm sur ${a} cm. Pour quelle valeur de x ont-ils la même aire ?</p>${qs('x = [[0]]')}`, champs: [F(a)], err: [[[0, 1], 'Le côté du carré est strictement positif : 0 ne convient pas.']],
      exp: [`Aire du carré : ${M(c2)}. Aire du rectangle : ${M(a + 'x')}.`, E(c2, a + 'x'), E(`x(x − ${a})`, 0), M(`x = 0 ou x = ${a}`), `Comme ${M('x > 0')}, ${E('x', a)}.`], eq: [(t) => t * t, (t) => a * t], sol: [a] }; });
  q('prob', 'remise', 'trou', (R) => { const r = R.un([10, 20, 25, 50]), x = R.int(2, 9) * 20, y = x * (100 - r) / 100;
    return { q: `<p>Après une remise de ${r} %, un vêtement coûte ${y} €. Quel était son prix de départ ?</p>${qs('[[0]] €')}`, champs: [F(x)], err: [[[y * (100 + r), 100], `La remise porte sur le prix de départ, pas sur ${y} €. On ne peut pas ajouter ${r} % à ${y} €.`]],
      exp: [`On note ${M('x')} le prix de départ. Il reste ${100 - r} % du prix.`, E(n((100 - r) / 100) + 'x', y), E('x', `${y} ÷ ${n((100 - r) / 100)}`), E('x', x + ' €')], eq: [(t) => t * (100 - r) / 100, () => y], sol: [x] }; });
  q('prob', 'achats', 'trou', (R) => { const x = R.int(8, 20), k = R.int(5, 15), a = R.int(2, 4), b = R.int(2, 3), T0 = a * x + b * (x + k);
    return { q: `<p>Un pull coûte ${k} € de plus qu’un t-shirt. ${a} t-shirts et ${b} pulls coûtent ${T0} €. Combien coûte un <strong>pull</strong> ?</p>${qs('[[0]] €')}`, champs: [F(x + k)], err: [[[x, 1], 'Ça, c’est le prix du t-shirt. On demande le pull.']],
      exp: [`On note ${M('x')} le prix d’un t-shirt. Un pull coûte ${M('x + ' + k)}.`, E(`${a}x + ${b}(x + ${k})`, T0), E(`${a + b}x + ${b * k}`, T0), E(`${a + b}x`, T0 - b * k), E('x', x), `Un pull coûte ${M(`${x} + ${k} = ${x + k} €`)}.`], eq: [(t) => a * (t - k) + b * t, () => T0], sol: [x + k] }; });

  const chap = { id: 'equations-2de', matiere: 'maths', niveau: '2de', titre: 'Équations', intro: 'Du premier degré aux équations avec quotient, avec des problèmes comme en contrôle.', series, questions: T, controle: { deg1: 2, prod: 2, carre: 2, quot: 2, isol: 1, prob: 1, minutes: 20 } };
  if (typeof module !== 'undefined') module.exports = chap; else (window.CHAPITRES = window.CHAPITRES || []).push(chap);
})();
