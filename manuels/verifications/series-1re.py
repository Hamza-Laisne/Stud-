"""Recalcule les séries « Entraînement intensif » de 1re à partir des énoncés seuls, puis compare au corrigé."""
import re, glob, math, os
import sympy as sp
src = open(os.path.join(os.path.dirname(__file__), 'series-2de.py')).read()
exec(src[:src.index('def verif(')])          # cv, ex, ens, ineq, M…
n, h = sp.symbols('n h'); R = sp.Rational
def tr(s):
    s = s.replace('\\mathrm{e}', 'E'); s = cv(s).replace('\\pi', 'pi'); s = re.sub(r'(?<=[\dxn)])(?=E\b)', '*', s); s = re.sub(r'(\d|\))(?=[nh])', r'\1*', s); s = re.sub(r'(\d)(?=pi)', r'\1*', s)
    s = re.sub(r'\(([^()]*)\)\((?=[^()])', r'(\1)*(', s); s = re.sub(r'E\*\*(-?\d+)', r'E**(\1)', s)
    return re.sub(r'E\*\*x', 'E**(x)', s)
def V(s): return sp.nsimplify(sp.sympify(tr(s), locals={'x': x, 'n': n, 'h': h, 'E': sp.E, 'pi': sp.pi}), rational=False) if 'E' in tr(s) else sp.sympify(re.sub(r'(\d+\.\d+)', r"Rational('\1')", tr(s)), locals={'x': x, 'n': n, 'h': h, 'pi': sp.pi, 'Rational': sp.Rational})
def z(a, b=0): return sp.simplify(sp.expand(a - b)) == 0
rhs = lambda m: m.split('=', 1)[1]
def coord(s): return [tuple(V(t) for t in g) for g in re.findall(r'\(([^();]*)\\,;\\,([^();]*)\)', s)]
def lin(m): u = V(m.split('=')[0]) if 'y' not in m else sp.sympify(re.sub(r'(\d)(?=[xy])', r'\1*', m.split('=')[0].replace('^', '**')), locals={'x': x, 'y': y}); return u
y = sp.symbols('y')
def signes(f, c):
    """Le corrigé de variations est comparé à l'étude complète refaite ici."""
    d = sp.diff(f, x); r = sorted(sp.solve(d, x)); a, b = r; up = sp.LC(sp.Poly(f, x)) > 0; w = ['croissante', 'décroissante']; w = w if up else w[::-1]
    T = lambda v: str(v)
    c2 = c.replace('$', '').replace('\\,', '')
    ok = z(V(M(c)[0].split('=')[1]), d)
    ok &= f'{w[0]} sur ]-\\infty ; {a}]' in c2 and f'{w[1]} sur [{a} ; {b}]' in c2 and f'{w[0]} sur [{b} ; +\\infty[' in c2
    lab = ['maximum', 'minimum'] if up else ['minimum', 'maximum']; c3 = c2.lower()
    return ok and all(f'{l} local : f({p}) = {f.subs(x, p)}' in c3 for l, p in zip(lab, r))
def verif(ch, ti, e, c):
    m, k = M(e), M(c)
    if ti.startswith('Termes'):
        u = int(rhs(m[0])); g = V(rhs(m[1]).replace('u_n', '*n').replace('= *', '=').replace(' *n', ' 1*n')); L = []
        for _ in range(3): u = g.subs(n, u); L.append(u)
        return [V(rhs(t)) for t in k] == L
    if ti == 'Sens de variation':
        u = V(rhs(m[0])); d = sp.factor(u.subs(n, n + 1) - u); s = k[0].split('=')[1]; val = V(re.split('[<>]', s)[0]); p = '>' in s
        return z(d, val) and all((d.subs(n, j) > 0) == p and d.subs(n, j) != 0 for j in range(300)) and ('croissante.' in c) and (('décroissante' in c) != p)
    if ch == 2 and ti == 'Terme général': i, u = re.match(r'u_\{(\d+)\} = (-?\d+)', m[0]).groups(); r = int(rhs(m[1])); return z(V(rhs(k[0])), int(u) + r * (n - int(i)))
    if ti.startswith('Raison'):
        (i, a), (j, b) = [map(int, re.match(r'u_\{(\d+)\} = (-?\d+)', t).groups()) for t in m]; r = R(b - a, j - i); return [V(rhs(t)) for t in k] == [r, a - i * r]
    if ti == 'Sommes':
        t = [int(re.sub(r'[()\\, ]', '', q)) for q in re.sub(r'\+ \\dots \+', '|', m[0]).replace(' + ', '|').split('|') if q.strip()]
        L = t[:1]
        while L[-1] != t[-1]: L.append(L[-1] + t[1] - t[0] if ch == 2 else L[-1] * t[1] // t[0]); assert len(L) < 99
        return L[:3] == t[:3] and c.startswith(f'{len(L)} termes') and all(V(q) == sum(L) for q in k[0].split('='))
    if ch == 3 and ti == 'Terme général': g = V(rhs(m[0])) * V(rhs(m[1])) ** n; w = V(rhs(k[0])); return all(sp.simplify(w.subs(n, j) - g.subs(n, j)) == 0 for j in range(6)) and V(rhs(k[1])) == g.subs(n, 4)
    if ti.startswith('Arithm'):
        if len(m) == 1: L = [V(rhs(m[0])).subs(n, j) for j in range(6)]
        else:
            L = [V(rhs(m[0]))]; g = V(re.sub(r'(?<=\d)u_n', '*n', rhs(m[1])).replace('-u_n', '-n').replace('u_n', 'n'))
            for _ in range(5): L.append(g.subs(n, L[-1]))
        a = len({sp.simplify(q - p) for p, q in zip(L, L[1:])}) == 1; g = all(p != 0 for p in L) and len({sp.simplify(q / p) for p, q in zip(L, L[1:])}) == 1
        if a and c.startswith('Arith'): return V(k[0]) == L[1] - L[0]
        if g and c.startswith('Géom'): return V(k[0]) == L[1] / L[0]
        return not a and not g and c.startswith('Ni') and all(V(rhs(t)) == L[int(re.search(r'u_(\d)', t)[1])] for t in k)
    if ti == 'Forme canonique': a = V(k[0]); return z(V(m[0]), a) and len(re.findall('x', k[0])) == 1
    if ti in ('Somme et produit', 'Factoriser'): return z(V(m[0]), V(k[0])) and not V(k[0]).is_Add
    if ti == 'Développer': return z(V(m[0]), V(k[0])) and sp.expand(V(k[0])) == V(k[0]) and '(' not in k[0]
    if ti.startswith('Signe'): return ineq(m[0]) == ens(k[0])
    if ti.startswith('Équations du'):
        P = sp.Poly(V(m[0].split('=')[0]), x); D = sp.discriminant(P); return V(re.split('[=<]', k[0])[1]) == D and sp.solveset(P.as_expr(), x, sp.S.Reals) == ens(k[1])
    if ti.startswith('Inéquations du'):
        d = sp.discriminant(sp.Poly(V(re.split(r'\\leqslant|\\geqslant|<|>', m[0])[0]), x))
        if 'mathbb' in k[-1]: return d < 0 and V(re.split('[=<]', k[0])[1]) == d and sp.solve_univariate_inequality(V(m[0].split('>')[0]) > 0, x, False) == sp.S.Reals
        return ineq(m[0]) == ens(k[-1]) and {V(t) for t in k[:-1]} == set(sp.solve(V(re.split(r'\\leqslant|\\geqslant|<|>', m[0])[0]), x))
    if ti == 'Nombre dérivé': f = V(rhs(m[0])); a = V(rhs(m[1])); t = sp.expand(sp.cancel((f.subs(x, a + h) - f.subs(x, a)) / h)); return z(V(k[0]), t) and V(rhs(k[1])) == t.subs(h, 0) and f"f'({a})" in k[1]
    if ti == 'Équations de tangentes': a, fa, d = [V(rhs(t)) for t in m]; return z(V(rhs(k[0])), d * (x - a) + fa)
    if ti in ('Polynômes', 'Quotients', 'Dérivées', 'Produits'): d = sp.diff(V(rhs(m[0])), x); g = V(rhs(k[0])); return z(d, g) and (ti != 'Produits' or sp.expand(g) == g)
    if ti == 'Tangentes': f = V(rhs(m[0])); a = V(rhs(m[1])); d = sp.diff(f, x).subs(x, a); return V(rhs(k[0])) == f.subs(x, a) and V(rhs(k[1])) == d and z(V(rhs(k[2])), d * (x - a) + f.subs(x, a))
    if ti.startswith('Variations'): return signes(V(rhs(m[0])), c)
    if ti == 'Parité':
        f = V(rhs(m[0])); g = f.subs(x, -x)
        if z(f, g): return c == 'Paire.'
        if z(f, -g): return c == 'Impaire.'
        return c.startswith('Ni') and [V(rhs(t)) for t in k] == [f.subs(x, 1), f.subs(x, -1)] and abs(f.subs(x, 1)) != abs(f.subs(x, -1))
    if ti == 'Simplifier' and len(k) == 2: k = k[1:]
    if ti == 'Simplifier': return z(sp.powsimp(sp.simplify(V(m[0]) / V(k[0]))), 1)
    if ti.startswith('Équations et'):
        A, o, B = re.match(r'(.*?) (=|<|>|\\leqslant|\\geqslant) (.*)', m[0]).groups(); L = lambda s: sp.Integer(0) if s == '1' else V(re.fullmatch(r'\\mathrm\{e\}\^\{(.*)\}', s)[1])
        if B.startswith('-'): return ens(k[0]) == sp.EmptySet and o in '=<\\leqslant'
        return ineq(f"{sp.sstr(L(A) - L(B)).replace('*x', 'x')} {o} 0") == ens(k[0])
    if ti == 'Conversions':
        if 'circ' in m[0]: return z(V(m[0].replace('^\\circ', '')) * sp.pi / 180, V(k[0])) and c.endswith('rad')
        return z(V(m[0]) * 180 / sp.pi, V(k[0].replace('^\\circ', ''))) and 'circ' in k[0]
    if ti == 'Valeurs exactes': f, a = re.match(r'\\(cos|sin)\\left\((.*)\\right\)', m[0]).groups(); return z(getattr(sp, f)(V(a)), V(k[0]))
    if ti == 'Avec les coordonnées': (a, b), (c_, d) = coord(e); return V(k[0]) == a * c_ + b * d
    if ti == 'Avec trois longueurs': a, b, d = [V(rhs(t)) for t in m]; return abs(a - b) < d < a + b and all(z(V(q), R(1, 2) * (a**2 + b**2 - d**2)) for q in k[0].split('='))
    if ti == 'Avec les identités remarquables': u, v, p = [V(rhs(t)) for t in m]; return abs(p) <= u * v and [V(t) for t in k] == [u**2 + v**2 + 2 * p, u**2 + v**2 - 2 * p]
    if ti == 'Équations de droites': (a, b), (p, q) = coord(e); return z(lin(k[0]), p * (x - a) + q * (y - b))
    if ti == 'Centre et rayon': (a, b), = coord(c); r = V(k[1]); return r > 0 and z(lin(m[0]), (x - a)**2 + (y - b)**2 - r**2)
    if ti == 'Projetés orthogonaux':
        d = lin(m[0] if 'x' in m[0] else m[1]); (a, b), = coord(e); (p, q), = coord(c); N = (d.coeff(x), d.coeff(y)); return d.subs({x: p, y: q}) == 0 and (p - a) * N[1] == (q - b) * N[0] and (p, q) != (a, b)
    if ti == 'Probabilités totales': a, b, d = [V(rhs(t)) for t in m]; return all(V(q) == a * b + (1 - a) * d for q in k[0].split('='))
    if ti == 'Indépendants ?': a, b, d = [V(rhs(t)) for t in m]; return max(0, a + b - 1) <= d <= min(a, b) and all(V(q) == a * b for q in k[0].split('=')) and (c.endswith('oui.') == (d == a * b)) and c.endswith(('oui.', 'non.'))
    if ti == 'Répétitions':
        N = int(rhs(m[0])); p = V(rhs(m[1])); w = e.split('avoir')[1].strip(); B = lambda j: math.comb(N, j) * p**j * (1 - p)**(N - j)
        r = 1 - B(0) if 'au moins un ' in w else B(1) if 'exactement un ' in w else B(0) if 'aucun' in w else B(int(re.search(r'(\d) succ', w)[1])); return V(k[0]) == r and '(' not in k[0]
    if ti in ('Espérances', 'Variances'):
        L = [(V(re.search(r'X = (-?\d+)', t)[1]), V(t.split(') =')[1])) for t in m]; E = sum(a * b for a, b in L); W = sum(b * (a - E)**2 for a, b in L)
        return sum(b for _, b in L) == 1 and [V(t.split(') =')[1]) for t in k] == [E, W][:len(k)] and len(k) == (1 if ti == 'Espérances' else 2)
    if ti.startswith('Évolutions'): f = 1; 
    if ti.startswith('Évolutions'):
        for w, t in re.findall(r'(hausse|baisse) de \$(\d+)\$', e): f *= 1 + R(int(t), 100) * (1 if w == 'hausse' else -1)
        return all(V(q) == f for q in k[0].split('=')) and V(k[1].lstrip('+')) == (f - 1) * 100 and (k[1][0] == '+') == (f > 1)
    if ti.startswith('Prix'):
        P, t = (V(m[0]), V(m[1])) if e.startswith('Un prix') else (V(m[1]), V(m[0])); f = 1 + t / 100 * (1 if re.search('augmente|hausse', e) else -1); r = P * f if 'final' in e else P / f; return all(V(q) == r for q in k[0].split('=')) and c.endswith('€')
    if ti == 'Produits nuls': return set(sp.solve(V(m[0].split('=')[0]), x)) == {V(rhs(t)) for t in k}
    if ti == 'Fonctions affines':
        (a, u), (b, v) = [(V(re.match(r'f\((-?\d+)\)', t)[1]), V(rhs(t))) for t in m]; g = V(rhs(k[0])); return g.subs(x, a) == u and g.subs(x, b) == v and sp.degree(g, x) == 1
tot = bad = 0
for f in sorted(glob.glob(os.path.join(os.path.dirname(__file__), '../maths/1re-spe/*.md'))):
    s = open(f).read(); ch = int(os.path.basename(f)[:2])
    if '### Niveau 5' not in s: continue
    for b in re.split(r'\n#### Exercice ', s[s.index('### Niveau 5'):])[1:]:
        e, c = b.split('::: corrige'); ti = e.split('\n')[0].split(', série')[0].strip()
        g = lambda t: [l.split('. ', 1)[1].strip() for l in t.split('\n') if re.match(r'\d+\. ', l)]
        E_, C_ = g(e), g(c); assert len(E_) == len(C_) == len(set(E_)), (ch, ti, 'doublon ou nombre')
        for i, (p, q) in enumerate(zip(E_, C_), 1):
            tot += 1
            try: r = verif(ch, ti, p, q)
            except Exception as err: r = f'{type(err).__name__} {err}'
            if r is not True and r != sp.true: bad += 1; print('!!!', ch, ti, i, '|', p, '=>', q, '|', r)
print(tot, 'questions recalculées,', bad, 'à revoir')
