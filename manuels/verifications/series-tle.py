"""Recalcule les séries « Entraînement intensif » de terminale à partir des énoncés seuls, puis compare au corrigé.
N'utilise pas les générateurs : lecture du LaTeX, calcul formel (sympy), comparaison."""
import re, glob, os, math, itertools
import sympy as sp
x, n, t, y, z = sp.symbols('x n t y z', real=True); R = sp.Rational
ICI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def acc(s, i):
    p = 0
    for j in range(i, len(s)):
        p += (s[j] == '{') - (s[j] == '}')
        if not p: return s[i+1:j], j + 1
def py(s):
    """LaTeX -> texte sympy (multiplications implicites ajoutées)"""
    s = s.replace('{,}', '.').replace('\\,', '').replace('\\left', '').replace('\\right', '').replace('\\mathrm{e}', '@').replace('\\times', '*').replace('\\displaystyle', '')
    for c, f in (('\\dbinom', 'binomial({},{})'), ('\\dfrac', '(({})/({}))'), ('\\frac', '(({})/({}))')):
        while c in s: i = s.index(c); a, j = acc(s, i + len(c)); b, k = acc(s, j); s = s[:i] + f.format(py(a), py(b)) + s[k:]
    while '\\sqrt' in s: i = s.index('\\sqrt'); a, j = acc(s, i + 5); s = s[:i] + f'#({a})' + s[j:]
    s = s.replace('{', '(').replace('}', ')').replace('^', '**').replace('\\pi', 'p').replace('\\infty', 'oo').replace(' ', '')
    s = re.sub(r'(\d+)!', r'factorial(\1)', s)
    for f, c in (('\\ln', 'L'), ('\\cos', 'C'), ('\\sin', 'S')):
        s = re.sub(re.escape(f) + r'(\d+|x)', c + r'(\1)', s); s = s.replace(f, c)
    s = re.sub(r'(?<=[\dxyzntp@)])(?=[xyznt@LCSp#])', '*', s)
    s = re.sub(r'(?<=[\d)x@np])\(', '*(', s)
    return s
NS = dict(x=x, n=n, t=t, y=y, z=z, p=sp.pi, oo=sp.oo, L=sp.log, C=sp.cos, S=sp.sin, binomial=sp.binomial, factorial=sp.factorial, R=R)
def V(s):
    q = py(s); q = re.sub(r'\*\*(-\d+)', r'**(\1)', q); q = re.sub(r'(?<![\w.])(\d+(?:\.\d+)?)(?![\w.])', r"R('\1')", q); q = q.replace('@', 'EE').replace('#', 'RAC')
    q = re.sub(r'\*\*x(?!\w)', '**(x)', q); return eval(q, {**NS, 'EE': sp.E, 'RAC': sp.sqrt})
M = lambda s: re.findall(r'\$([^$]+)\$', s)
rhs = lambda m: m.split('=', 1)[1]
def zero(d):
    if sp.simplify(d) == 0: return True
    v = d.free_symbols; return bool(v) and all(abs(sp.N(d.subs({s: a for s in v}), 30)) < 1e-20 for a in (R(13, 10), R(27, 10), R(71, 10)))
def triplets(s): return [tuple(V(c) for c in g.split('\\,;\\,')) for g in re.findall(r'\(([^()]*(?:\\,;\\,[^()]*){2})\)', s.replace('\\left', '').replace('\\right', ''))]
def vecs(s): return [sp.Matrix([V(c) for c in g.split('\\\\')]) for g in re.findall(r'begin\{pmatrix\}(.*?)\\end', s)]
def cases(s): return [sp.Matrix([V(l.split('=')[1]) for l in g.split('\\\\')]) for g in re.findall(r'begin\{cases\}(.*?)\\end', s)]
def recur(m):
    u0 = V(rhs(m[0])); a, b = re.match(r'(.*?)u_n(.*)', rhs(m[1])).groups(); return u0, V(a), V(b) if b.strip() else 0
def geo(e, u0, a, b):
    u = u0
    for k in range(9):
        if sp.simplify(e.subs(n, k) - u) != 0: return False
        u = a * u + b
    return True
def ens(s):
    """réunion d'intervalles écrite en LaTeX"""
    s = s.replace('\\left', '').replace('\\right', '').replace('= \\, ', '= '); o = sp.S.EmptySet
    for g in re.findall(r'([\[\]])(.*?)\\,;\\,(.*?)([\[\]])', s): o |= sp.Interval(V(g[1]), V(g[2]), g[0] == ']', g[3] == '[')
    return o
def meme(I, cond, a, b):
    """l'ensemble I coïncide avec {x | cond(x)} sur ]a ; b[ : essai sur une grille fine et aux bornes"""
    pts = [a + (b - a) * R(k, 997) for k in range(998)] + [e for i in (I.args if isinstance(I, sp.Union) else [I]) for e in (i.start, i.end) if e.is_finite]
    return all(bool(I.contains(p)) == bool(cond(p)) for p in pts)
OPS = {'\\geqslant': lambda a, b: a >= b, '\\leqslant': lambda a, b: a <= b, '>': lambda a, b: a > b, '<': lambda a, b: a < b}
def coupe(s):
    for o in OPS:
        if o in s: a, b = s.split(o); return V(a), OPS[o], V(b)
def bino(N, p, k): return sum(math.comb(N, j) * p**j * (1 - p)**(N - j) for j in k)
def arr(v, d=3): return sp.floor(v * 10**d + R(1, 2)) / sp.Integer(10)**d
def nbs(s): return [R(q.replace('{,}', '.').replace('\\,', '')) for q in re.findall(r'-?\d+(?:\\,\d{3})*(?:\{,\}\d+)?', s)]
def verif(ch, ti, e, c):
    m, k = M(e), M(c)
    if ti in ('Suites arithmético-géométriques', 'Expression et suite auxiliaire'):
        u0, a, b = recur(m); return V(rhs(k[0])) == b / (1 - a) and geo(V(rhs(k[1])), u0, a, b)
    if ti == 'Démontrer une formule':
        u0, a, b = recur(m); f = V(rhs(m[2])); i, h = k; p = i.split('='); r = rhs(h).replace('n+1', '(n+1)').split('=')
        return geo(f, u0, a, b) and V(p[0]) == u0 == V(p[1]) and all(zero(V(q) - f.subs(n, n + 1)) for q in r)
    if ti.startswith('Limites, série'): return sp.limit(V(rhs(m[0])), n, sp.oo) == V(rhs(k[-1]))
    if ti.startswith('Calcul de limites'):
        g = re.match(r'.*?\\to (.*?)\} (.*)', m[0]); a = g[1]; d = '+-'
        if a.endswith('^+'): a, d = a[:-2], '+'
        elif a.endswith('^-'): a, d = a[:-2], '-'
        return sp.limit(V(g[2]), x, V(a.replace('+', '')), d) == V(k[0].replace('+\\infty', '\\infty'))
    if ti.startswith('Équation f(x)'):
        f = V(rhs(m[0])); a, b = [V(q) for q in m[1].strip('[]').split('\\,;\\,')]; d = V(rhs(k[0]).split('>')[0]); u, _, v = k[3].split('<'); u, v = V(u), V(v)
        return zero(sp.diff(f, x) - d) and all(d.subs(x, q) > 0 for q in (0, a, b)) and V(rhs(k[1])) == f.subs(x, a) and V(rhs(k[2])) == f.subs(x, b) and f.subs(x, a) * f.subs(x, b) < 0 and f.subs(x, u) < 0 < f.subs(x, v) and v - u == R(1, 100) and a <= u and v <= b
    if ti.startswith('Dériver'): return zero(sp.diff(V(rhs(m[0])), x) - V(rhs(k[0])))
    if ti.startswith('Convexité'):
        f = V(rhs(m[0])); d = V(rhs(k[0])); g = [ens(k[1]), ens(k[2])]; p = sp.solve(sp.diff(f, x, 2), x)[0]; X, Y = [V(q) for q in k[3].strip('()').split('\\,;\\,')]; neg = sp.solveset(sp.diff(f, x, 2) <= 0, x, sp.S.Reals)
        return zero(sp.diff(f, x, 2) - d) and g[0] == neg and g[1] == sp.solveset(sp.diff(f, x, 2) >= 0, x, sp.S.Reals) and (X, Y) == (p, f.subs(x, p))
    if ch == 6 and ti.startswith('Équations'):
        q = m[0]
        if '=' in q:
            f = V(q.split('=')[0]) - V(q.split('=')[1]); s = [V(w.split('=')[1]) for w in k if re.match(r'x =', w)]
            cond = [V(w.split('>')[1]) for w in k if '>' in w]
            ok = s and all(abs(sp.N(f.subs(x, w), 30)) < 1e-20 for w in s)
            lo = float(cond[0]) if cond else -30; F_ = sp.lambdify(x, f, 'math'); dom = [w.args[0] for w in f.atoms(sp.log) if w.has(x)]
            if dom: ok = ok and float(max(sp.solve(w, x)[0] for w in dom)) == lo
            P = [lo + 1e-9 + (60 if cond else 40) * j / 4001 for j in range(4001)]; val = [F_(w) for w in P]
            return ok and sum(a * b < 0 for a, b in zip(val, val[1:])) + sum(v == 0 for v in val) == len(s)
        a, o, b = coupe(q); f = sp.lambdify(x, a - b, 'math'); lo = -30; dom = [w.args[0] for w in a.atoms(sp.log)]
        if dom: lo = float(sp.solve(dom[0], x)[0])
        if k[0].startswith('x >') and len(k) == 1: I = sp.Interval.open(V(k[0].split('>')[1]), sp.oo)
        else: I = ens(rhs(k[1])); assert float(V(k[0].split('>')[1])) == lo
        inf, sup = float(I.start), float(I.end); pts = [lo + 1e-9 + j * .0137 for j in range(6000)]
        borne = [b_ for b_ in (I.start, I.end) if b_.is_finite and float(b_) > lo]
        return all(o(f(w), 0) == (inf < w < sup) for w in pts) and all(abs(sp.N((a - b).subs(x, b_), 30)) < 1e-20 for b_ in borne) and (('leq' in q) != I.right_open if I.end.is_finite else True)
    if ch == 7 and ti.startswith('Équations'):
        if '=' in m[0]: a, b = m[0].split('='); return {V(rhs(w)) for w in k} == set(sp.solveset(sp.Eq(V(a), V(b)), x, sp.Interval(-sp.pi, sp.pi)))
        a, o, b = coupe(m[0]); return meme(ens(k[0]), lambda p: o(a.subs(x, p), b), -sp.pi, sp.pi)
    if ti == 'Calculer des primitives': return zero(sp.diff(V(rhs(k[0])), x) - V(rhs(m[0])))
    if ti == 'Équations différentielles':
        w = V(rhs(k[0])); f = V(rhs(m[0])); f = f.subs(y, w); return zero(sp.diff(w, x) - f) and w.subs(x, 0) == V(rhs(m[1]))
    if ch == 9:
        g = re.match(r'\\displaystyle\\int_', m[0]); i = g.end(); a, i = acc(m[0], i); b, i = acc(m[0], i + 1); f = V(m[0][i:].split('\\, \\mathrm{d}x')[0]); v = V(k[0])
        import mpmath as mp; mp.mp.dps = 25; return abs(mp.quad(sp.lambdify(x, f, 'mpmath'), [sp.N(V(a), 25), sp.N((V(a) + V(b)) / 2, 25), sp.N(V(b), 25)]) - sp.N(v, 25)) < 1e-15
    if ti.startswith('Factorielles'): return all(V(q) == V(m[0]) for q in k[0].replace('\\,', '').split('='))
    if ch == 10:
        L = [int(q) for q in re.findall(r'\d+', re.sub(r'\$', '', e))]; v = [V(q) for q in M(c.replace('$$', '$'))[0].replace('\\,', '').split('=')]; r = attendu(e, L); return len(set(v)) == 1 and v[0] == r
    if ch == 11:
        N, p = re.search(r'B\}\((\d+) \\,;\\, (.*?)\)', m[1]).groups(); N, p = int(N), V(p); q = re.match(r'P\((.*)\)', m[2])[1]; q = q.replace('\\leqslant', '<=').replace('\\geqslant', '>='); 
        if re.match(r'X = ', q): K = [int(q[4:])]
        elif q.count('<=') == 2: a, _, b = q.split('<='); K = range(int(a), int(b) + 1)
        else: K = [j for j in range(N + 1) if eval(q, {'X': j})]
        v = bino(N, p, K); s = ''.join(k); ok = V(s.split('\\approx')[1]) == arr(v)
        if '\\dbinom' in s: ok &= V(s.split('\\approx')[0]) == v
        for part in s.split('\\approx')[0].split('=')[(1 if ti.startswith('À la') else 99):] if '- P' in s else []: pass
        if '- P' in s:
            w = s.split('\\approx')[0]; w = w[w.index(')') + 1:].lstrip(' ='); w = re.sub(r'P\(X \\leqslant (\d+)\)', lambda g: f'cdf({g[1]})', w); w = w.replace('P(X = 0)', 'cdf(0)'); ok &= eval(w, {'cdf': lambda a: bino(N, p, range(a + 1))}) == v
        return bool(ok)
    if ch == 12:
        d = {}; B = re.search(r'B\}\((\d+) \\,;\\, (.*?)\)', e)
        for q in m:
            g = re.match(r'([EV])\(([XY])\) = (.*)', q)
            if g: d[g[1] + g[2]] = V(g[3])
        if B: N, p = int(B[1]), V(B[2]); d = {'EX': N * p, 'VX': N * p * (1 - p)}
        g = re.search(r'\$([SM])\$ est la (somme|moyenne) d’un échantillon de taille (\d+)', e)
        if g: N = int(g[3]); s = g[2] == 'somme'; assert (g[1] == 'S') == s; return [V(w) for w in k] == [d['EX'] * (N if s else 1), d['VX'] * N if s else d['VX'] / N]
        q = [w for w in m if re.match(r'E\(', w) and '=' not in w][-1][2:-1]; X, Y = sp.symbols('X Y'); T = sp.expand(sp.sympify(re.sub(r'(\d)([XY])', r'\1*\2', q), locals={'X': X, 'Y': Y})); a, b, c0 = T.coeff(X), T.coeff(Y), T.subs({X: 0, Y: 0})
        if 'Y' in q: assert 'indépendantes' in e
        return [V(w) for w in k] == [a * d['EX'] + (b * d['EY'] if b else 0) + c0, a**2 * d['VX'] + (b**2 * d['VY'] if b else 0)]
    if ch == 13:
        W = V(re.search(r'V\(X\) = ([^$]*)', e)[1]); mu = V(re.search(r'E\(X\) = ([^$]*)', e)[1])
        q = [w for w in m if '|' in w][-1]; assert V(re.search(r'[XMn_]+ - (\d+)\|', q)[1]) == mu
        d = V(re.search(r'geqslant ([\d{},]*\d)\)?', q)[1]); g = re.search(r'taille ([\d\s\u202f\u00a0]+)', e)
        if 'Majorer' in e: N = int(re.sub(r'\D', '', g[1])) if g and re.sub(r'\D', '', g[1]) else 1; return all(V(w) == W / (N * d**2) for w in k[0].replace('\\,', '').split('='))
        r = V(re.search(r'leqslant ([\d{},]*\d)', q)[1]); w = nbs(k[-1])[-1]; return w == sp.ceiling(W / (d**2 * r))
    if ti == 'Vecteurs et milieux':
        A, B = [sp.Matrix(q) for q in triplets(e)]; return vecs(c) == [B - A] and sp.Matrix(triplets(c.split('milieu')[1])[0]) == (A + B) / 2
    if ti.startswith('Coplanaires'):
        u, v, w = vecs(e); D = sp.Matrix.hstack(u, v, w).det()
        if c.startswith('non'): return D != 0
        s = rhs(k[0]).replace('\\vec{u}', 'U').replace('\\vec{v}', 'W').replace(' ', ''); g = re.match(r'(-?\d*)U([+-]\d*)W$', s); f = lambda q: int(q + '1') if q in ('', '-', '+') else int(q)
        return D == 0 and f(g[1]) * u + f(g[2]) * v == w
    if ch == 15:
        u, v = vecs(e); p = u.dot(v); q = k[0].split('='); return V(q[1]) == V(q[2]) == p and (c.endswith('non\u00a0orthogonaux') or c.endswith('non orthogonaux')) == (p != 0) and 'orthogonaux' in c
    if ti.startswith('Des représentations'):
        A, B = [sp.Matrix(q) for q in triplets(e)]; g = cases(c)[0]; return vecs(c)[0] == B - A and g.subs(t, 0) == A and g.subs(t, 1) == B
    if ti.startswith('Des équations de plans'):
        A = triplets(e)[0]; N = vecs(e)[0]; f = V(k[0].split('=')[0]); return zero(f - (N[0] * (x - A[0]) + N[1] * (y - A[1]) + N[2] * (z - A[2])))
    if ti.startswith('Une droite et un plan'):
        g = cases(e)[0]; P = V(m[-1].split('=')[0]); f = sp.expand(P.subs({x: g[0], y: g[1], z: g[2]}, simultaneous=True)); s = sp.solve(f, t); return len(s) == 1 and zero(V(k[0].split('=')[0]) - f) and V(rhs(k[1])) == s[0] and sp.Matrix(triplets(c)[0]) == g.subs(t, s[0])
def attendu(e, L):
    f, C, P = math.factorial, math.comb, math.perm
    if 'parties' in e and 'ensemble' in e and len(L) == 1: return 2**L[0]
    if 'délégué' in e: return P(L[0], 2)
    if 'ranger' in e: return f(L[0])
    if 'sans remise' in e: return P(L[1], L[0]) if 'successivement' in e else None
    if 'avec remise' in e: return L[1]**L[0]
    if 'simultanément' in e or 'comité' in e or 'groupe' in e: return C(max(L), min(L))
    if 'anagramme' in e: return f(len(re.search(r'«\s*(\w+)\s*»|mot (\w+)', e)[1]))
    if 'élèves dans une classe' in e: return C(L[1], L[0])
    print('modèle inconnu :', e)
if __name__ == '__main__':
    ok = ko = 0
    for p in sorted(glob.glob(ICI + '/maths/tle-spe/*.md')):
        T = open(p).read(); ch = int(os.path.basename(p)[:2])
        for b in T[T.index('### Niveau 5'):].split('#### Exercice ')[1:]:
            q, c = b.split('::: corrige'); ti = q.split('\n')[0].strip(); L = lambda s: [re.sub(r'^\d+\. ', '', l) for l in s.split('\n') if re.match(r'\d+\. ', l)]; q, c = L(q), L(c); assert len(q) == len(c) and len(set(q)) == len(q), (ch, ti, 'doublon')
            for i, (e, s) in enumerate(zip(q, c), 1):
                try: r = verif(ch, ti, e, s)
                except Exception as err: r = repr(err)[:150]
                if r is True or r is sp.true: ok += 1
                else: ko += 1; print(f'✗ ch {ch} « {ti} » {i} : {e}  =>  {s}   [{r}]')
    print(ok, 'réponses recalculées et justes ;', ko, 'à regarder')
