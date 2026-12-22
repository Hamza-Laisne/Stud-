"""Recalcule les séries « Entraînement intensif » de 2de à partir des énoncés seuls, puis compare au corrigé."""
import re, glob, math, statistics
from fractions import Fraction as Fr
import sympy as sp
x = sp.symbols('x'); R = sp.Rational
def cv(s):
    s = s.replace('\\,', '').replace('{,}', '.').replace('\\left', '').replace('\\right', '').replace('\\times', '*').replace('$', '').strip(' ;.:')
    for _ in range(6):
        s = re.sub(r'\\dfrac\{([^{}]*)\}\{([^{}]*)\}', r'((\1)/(\2))', s); s = re.sub(r'\\sqrt\{([^{}]*)\}', r'sqrt(\1)', s); s = re.sub(r'\^\{([^{}]*)\}', r'^(\1)', s)
    s = s.replace('^', '**'); s = re.sub(r'(\d|\))(?=\(|x|sqrt)', r'\1*', s); s = re.sub(r'x(?=\()', 'x*', s); return s
def ex(s): return sp.nsimplify(sp.sympify(cv(s), locals={'x': x}, evaluate=True), rational=True)
eq = lambda a, b: sp.simplify(a - b) == 0
def ens(s):
    """« S = … » ou intervalle(s) → ensemble sympy."""
    s = s.replace('$', '').replace('S =', '').replace('\\left', '').replace('\\right', '').replace('\\,', '').strip(' .')
    if 'varnothing' in s: return sp.EmptySet
    if s.startswith('\\{'): return sp.FiniteSet(*[ex(t) for t in s.replace('\\{', '').replace('\\}', '').split(';')])
    r = sp.EmptySet
    for p in s.split('\\cup'):
        p = p.strip(); a, b = p[1:-1].split(';'); v = lambda t: -sp.oo if '-\\infty' in t else sp.oo if '\\infty' in t else ex(t)
        r = sp.Union(r, sp.Interval(v(a), v(b), p[0] == ']', p[-1] == '['))
    return r
def ineq(s):
    s = s.strip('$'); m = re.match(r'(.*?)(\\leqslant|\\geqslant|<|>|=)(.*)', s); A, B = ex(m[1]), ex(m[3]); D = sp.together(A - B)
    n, d = sp.fraction(D); o = m[2]; pts = sorted(set(sp.roots(sp.Poly(n, x)).keys() if n.has(x) else []) | set(sp.roots(sp.Poly(d, x)).keys() if d.has(x) else []), key=float); pts = [p for p in pts if p.is_real]
    ok = lambda v: {'<': v < 0, '>': v > 0, '=': v == 0, '\\leqslant': v <= 0, '\\geqslant': v >= 0}[o]; r = sp.EmptySet; B_ = [-sp.oo] + pts + [sp.oo]
    for a, b in zip(B_, B_[1:]):
        t = (a + b) / 2 if a.is_finite and b.is_finite else (b - 1 if b.is_finite else a + 1 if a.is_finite else sp.Integer(0))
        if ok(sp.N(D.subs(x, t))): r = sp.Union(r, sp.Interval.open(a, b))
    for p in pts:
        if sp.simplify(d.subs(x, p)) != 0 and ok(sp.simplify(n.subs(x, p)) / d.subs(x, p)): r = sp.Union(r, sp.FiniteSet(p))
    return r
M = lambda s: re.findall(r'\$([^$]*)\$', s)
P2 = lambda s: tuple(ex(t) for t in re.search(r'\(([^()]*?)\\,;\\,([^()]*?)\)', s).groups())
pts = lambda s: [tuple(ex(t) for t in g) for g in re.findall(r'[AB]\(([^;$]*)\\,;\\,\s*([^;$]*)\)', s)]
vecs = lambda s: [tuple(ex(t) for t in g) for g in re.findall(r'\\dbinom\{([^{}]*)\}\{([^{}]*)\}', s)]
last = lambda c: c.strip().strip('$').split('=')[-1]
fval = lambda s: [float(t.replace('\\,', '').replace('{,}', '.')) for t in re.findall(r'-?\d[\d\\,{}]*', s)]
def verif(ch, ti, e, c):
    if ti.startswith('Décomposer en'): n = int(M(e)[0].replace('\\,', '')); d = sp.factorint(n); g = {int(a.split('^')[0]): int(re.sub(r'\D', '', a.split('^')[1])) if '^' in a else 1 for a in M(c)[0].split('=')[1].split('\\times')}; return g == d
    if ti.startswith('Fractions irr'): r = ex(M(e)[0]); L = last(M(c)[0]); a, b = map(int, re.findall(r'\d+', L)); return all(eq(ex(q), r) for q in M(c)[0].split('=')) and math.gcd(a, b) == 1
    if ti.startswith('De l’inégalité'):
        s = M(e)[0]; q = re.split(r'(<|>|\\leqslant|\\geqslant)', s)
        if len(q) == 3: r = sp.Interval(ex(q[2]), sp.oo, q[1] == '>') if q[1] in ('>', '\\geqslant') else sp.Interval(-sp.oo, ex(q[2]), True, q[1] == '<')
        else: r = sp.Interval(ex(q[0]), ex(q[4]), q[1] == '<', q[3] == '<')
        return r == ens(M(c)[0])
    if ti.startswith('Intersection et réunion') and ch == 2: I, J = [ens(m.split('=')[1]) for m in M(e)]; a, b = [ens(m.split('=')[1]) for m in M(c)]; return a == I.intersect(J) and b == I.union(J)
    if ti.startswith('Intersection et réunion') and ch == 22:
        S = lambda m: set() if 'varnothing' in m else set(re.findall(r'\d+', m)); A, B = [S(m) for m in M(e)]; a, b = [S(m) for m in M(c)]; return a == A & B and b == A | B
    if ti.startswith('Inéquations avec valeur'): m = M(e)[0]; a, r = re.match(r'\|x ([+-] \d+)\| \\leqslant (\d+)', m).groups(); a = -int(a.replace(' ', '')); return ens(M(c)[0]) == sp.Interval(a - int(r), a + int(r))
    if ti.startswith('Écrire avec une valeur'): m = M(c)[0]; a, r = re.match(r'\|x ([+-] \d+)\| \\leqslant (\d+)', m).groups(); a = -int(a.replace(' ', '')); return ens(M(e)[0].split('\\in')[1]) == sp.Interval(a - int(r), a + int(r))
    if ti.startswith('Règles sur les p'):
        s = cv(M(e)[0]); t = cv(M(c)[0]); b = re.match(r'\d+', t)[0]; return eq(sp.sympify(s), sp.sympify(t)) and set(re.findall(r'(?<![\d(*-])\d+(?=\*\*)', s)) <= {b}
    if 'racine' in ti:
        r = ex(M(e)[0]); q = M(c)[0].split('='); b = int(re.search(r'sqrt\{([\d]+)\}', q[-1])[1]); return all(eq(ex(t), r) for t in q) and all(k == 1 for k in sp.factorint(b).values())
    if ti.startswith(('Double', 'Développer')): a = sp.expand(ex(M(e)[0])); b = ex(M(c)[0]); return sp.expand(a - b) == 0 and sp.expand(b) == b
    if ti.startswith('Factoriser'): a = ex(M(e)[0]); b = ex(M(c)[0]); return sp.expand(a - b) == 0 and not b.is_Add
    if ti.startswith('Premier degré'): a, b = M(e)[0].split('='); return sp.solve(ex(a) - ex(b), x) == [ex(M(c)[0].split('=')[1])]
    if ti.startswith('Produit nul'): return set(sp.solve(ex(M(e)[0].split('=')[0]), x)) == {ex(m.split('=')[1]) for m in M(c)}
    if ti.startswith(('Inéquations', 'Équations et')): return ineq(M(e)[0]) == ens(M(c)[0])
    if ti.startswith('Trouver une fonction'):
        p = [(ex(a), ex(b)) for a, b in re.findall(r'f\(([^)]*)\) = ([^$]*)', e)]; f = ex(M(c)[0].split('=')[1]); return all(f.subs(x, a) == b for a, b in p) and len(p) == 2
    if ti.startswith('Relation de Chasles'):
        def V(m):
            d = {}
            for s, a in re.findall(r'([+-]?)\s*\\overrightarrow\{([A-Z]{2})\}', m):
                k = -1 if s == '-' else 1; d[a[1]] = d.get(a[1], 0) + k; d[a[0]] = d.get(a[0], 0) - k
            return {u: v for u, v in d.items() if v}
        return all(V(q) == V(M(e)[0]) for q in M(c)[0].split('=')) and M(c)[0].split('=')[-1].count('overrightarrow') == 1
    if ti.startswith('Coordonnées, milieu'):
        A, B = pts(e); v = vecs(c)[0]; m = re.search(r'milieu \$\\left\((.*)\\right\)\$', c)[1].split('\\,;\\,'); d = c.split('AB = ')[1].strip('$ '); D = sp.sqrt((B[0]-A[0])**2 + (B[1]-A[1])**2)
        return v == (B[0]-A[0], B[1]-A[1]) and tuple(ex(t) for t in m) == ((A[0]+B[0])/2, (A[1]+B[1])/2) and all(eq(ex(t), D) for t in d.split('='))
    if ti.startswith('Déterminant'): u, v = vecs(e); d = u[0]*v[1] - v[0]*u[1]; return all(eq(ex(t), d) for t in M(c)[0].split('=')) and (('non col' in c) == (d != 0))
    if ti.startswith('Équation réduite'): A, B = pts(e); f = ex(M(c)[0].split('=')[1]); return f.subs(x, A[0]) == A[1] and f.subs(x, B[0]) == B[1]
    if ti.startswith('Point d’inter'): f, g = [ex(m.split('=')[1]) for m in M(e)]; a, b = P2(M(c)[0]); return f.subs(x, a) == b == g.subs(x, a) and f != g
    if ti.startswith('Évolutions succ'):
        k = 1
        for s, t in re.findall(r'(hausse|baisse) de \$(\d+)\$', e): k *= 1 + (1 if s == 'hausse' else -1) * R(t) / 100
        q, t = c.split(' : '); t = fval(M(t)[0])[0] * (-1 if '-' in M(t)[0] and not re.match(r'-\d', M(t)[0]) else 1); return all(eq(ex(z), k) for z in M(q)[0].split('=')) and abs(t - float(k - 1) * 100) < 1e-9
    if ti.startswith('Valeur initiale'):
        t = fval(M(re.search(r'(?:hausse|baisse|augmente|baisse) de \$(\d+)\$ %', e)[0])[0].join('  '))[0]; s = 1 if re.search('hausse|augmente', e) else -1; k = 1 + s * t / 100
        p = float(re.search(r'\$([^$]*)\$ €', e)[1].replace('{,}', '.')); v = float(last(M(c)[0]).replace('{,}', '.')); return abs(v - (p / k if 'Prix initial' in e else p * k)) < 1e-9
    if ti.startswith('Moyenne, méd'):
        L = [int(t) for t in M(e)]; n = len(L); g = [float(m.split('=')[-1].replace('{,}', '.')) for m in M(c)]; return L == sorted(L) and all(abs(a - b) < 1e-9 for a, b in zip(g, (sum(L)/n, statistics.median(L), L[math.ceil(n/4)-1], L[math.ceil(3*n/4)-1])))
    if ti.startswith('Des pourcentages'): N, a, b = [int(t) for t in M(e)]; return [int(t) for t in M(c)] == [N*a//100, N*a*b//10000, a*b//100] and N*a*b % 10000 == 0
    if ti.startswith('Avec la formule'):
        K = {'P(A)': 'a', 'P(B)': 'b', 'P(A \\cap B)': 'i', 'P(A \\cup B)': 'u'}; d = {}
        for m in M(e):
            if '=' in m: k, v = m.split(' = '); d[K[k]] = R(v.replace('{,}', '.'))
            else: q = K[m]
        s = sp.symbols('a b i u'); r = sp.solve((s[0]+s[1]-s[2]-s[3]).subs(dict(zip(s, [d.get(k, w) for k, w in zip('abiu', s)]))))[0]
        V = {**d, q: r}; ok = V['i'] <= min(V['a'], V['b']) and V['u'] <= 1 and V['u'] >= max(V['a'], V['b']); return ok and K[M(c)[0].split(' = ')[0]] == q and all(eq(ex(t), r) for t in M(c)[0].split(' = ')[1:])
    if ti.startswith('Probabilités cond'): a, b, i = [int(t) for t in M(e) if t.isdigit()]; g = [M(c)[0], M(c)[1]]; fr = lambda m: Fr(*map(int, re.findall(r'\{(\d+)\}', m.split('=')[1]))); irr = all(math.gcd(*map(int, re.findall(r'\{(\d+)\}', m.split('=')[1]))) == 1 for m in g); return fr(g[0]) == Fr(i, a) and fr(g[1]) == Fr(i, b) and irr and i <= min(a, b)
    if ti.startswith('Avec un arbre'): a, b, d = [ex(m.split('=')[1]) for m in M(e)]; return all(eq(ex(t), a*b) for t in M(c)[0].split('=')) and all(eq(ex(t), (1-a)*d) for t in M(c)[1].split('='))
    if ti.startswith('Valeur finale'): g = {}; [exec(i, g) for i in re.findall(r'`([^`]*)`', e)]; return g['x'] == int(M(c)[0])
    return None
tot = bad = 0; inconnu = set()
for f in sorted(glob.glob('maths/2de/*.md')):
    ch = int(re.search(r'/(\d\d)-', f)[1]); t = open(f).read()
    if '### Niveau 5' not in t: continue
    for ti, corps in re.findall(r'#### Exercice ([^\n]*)\n(.*?)(?=\n#### |\Z)', t.split('### Niveau 5')[1], re.S):
        en, co = corps.split('::: corrige'); g = lambda s: re.findall(r'^\d+\. (.*)$', s, re.M); E, C = g(en), g(co)
        if len(E) != len(C): print('NOMBRE', f, ti, len(E), len(C)); bad += 1
        for i, (e, c) in enumerate(zip(E, C), 1):
            try: r = verif(ch, ti, e, c)
            except Exception as err: r = f'{type(err).__name__} {err}'
            tot += 1
            if r is None: inconnu.add((ch, ti))
            elif r is not True and not (hasattr(r, 'is_Boolean') and r == True): bad += 1; print('À REVOIR', ch, ti, i, '|', e, '|', c, '|', r)
print(tot, 'questions de série recalculées,', bad, 'à revoir ;', 'types non traités :', inconnu)
