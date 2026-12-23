#!/usr/bin/env python3
"""Recalcule depuis l'énoncé les séries d'entraînement de 4e (niveau 5) et compare au corrigé.
usage : python3 series-4e.py maths/4e/*.md [-v]"""
import re, sys, math
from fractions import Fraction as F
import sympy as sp
V = '-v' in sys.argv
X = sp.Symbol('x'); ok = 0; ko = []; vus = {}; reste = []
def frac(s):
    while True:
        n = re.sub(r'\\d?frac\{([^{}]*)\}\{([^{}]*)\}', r'((\1)/(\2))', s)
        if n == s: return s
        s = n
def ex(s):
    s = s.replace('{,}', '.').replace('\\,', '').replace('\\left', '').replace('\\right', '').replace('\\pi', 'P').strip(' $')
    s = re.sub(r'\^\{([^{}]*)\}', r'**(\1)', s).replace('^', '**')
    s = frac(s).replace('\\times', '*').replace('\\div', '/').replace('{', '(').replace('}', ')')
    s = re.sub(r'(\d|\)|x)\s*(?=\(|x|P)', r'\1*', s)
    s = re.sub(r'(\d+\.\d+)', r'Rational("\1")', s)
    s = re.sub(r'(?<![\d."])(\d+)(?![\d."])', r'Integer(\1)', s)
    return sp.sympify(eval(s, {'x': X, 'P': sp.pi, 'Rational': sp.Rational, 'Integer': sp.Integer}))
M = lambda s: re.findall(r'\$([^$]*)\$', s)
q = lambda s: F(s.replace('{,}', '.').replace('\\,', '').replace('$', '').replace(' ', ''))
def arr(v, n):  # arrondi usuel, sur la valeur exacte à 40 chiffres
    return F(int(sp.floor(sp.N(v, 40)*10**n + sp.Rational(1, 2))), 10**n)
items = lambda b: [m[1].strip() for m in re.finditer(r'^\d+\. (.*)$', b, re.M)]
eq = lambda a, b: sp.simplify(a - b) == 0
def irr(s):
    g = re.fullmatch(r'\s*-?\\dfrac\{(\d+)\}\{(\d+)\}\s*', s)
    return not g or math.gcd(int(g[1]), int(g[2])) == 1 and g[2] != '1'
def duree(s):
    h = re.search(r'\$(\d+)\$ h', s); m = re.search(r'\$(\d+)\$ min', s)
    return F(int(h[1]) if h else 0) + F(int(m[1]) if m else 0, 60)
def lg(s): return {frozenset(a): q(v) for a, v in re.findall(r'\$([A-Z]{2}) = ([^$]*)\$', s)}
def test(intro, titre, e, r, n):
    z = M(r)
    if n == '02' and 'Décomposer' in intro:
        a, b = z[0].split('='); fs = [w.split('^') for w in b.split('\\times')]; ps = [(int(w[0]), int(w[1].strip('{} ')) if len(w) > 1 else 1) for w in fs]
        return ps == sorted(sp.factorint(int(q(e))).items()) and q(a) == q(e)
    if 'irréductible' in intro or 'simplifier si possible' in intro:
        p = z[0].split('='); return all(eq(ex(w), ex(e)) for w in p) and irr(p[-1])
    if 'signe du produit' in intro:
        k = len(re.findall(r'-\d', e)); v = ex(e); return int(z[0]) == k and ('positif' in r) == (v > 0) and ('négatif' in r.split(':')[1]) == (v < 0) and ex(z[-1].strip('.')) == v
    if 'seule puissance' in intro:
        p = z[-1].split('=') if 'puis' in r else z[0].split('='); return all(eq(ex(w), ex(e)) for w in p) and bool(re.fullmatch(r'\s*(\(?-?[\d{},]+\)?|\\left\(.*\\right\))\^(\{-?\d+\}|\d)\s*', p[-1]))
    if 'notation scientifique' in intro:
        p = z[0].split('=')[-1].split('\\times'); return eq(ex(z[0].split('=')[-1]), ex(e)) and 1 <= abs(ex(p[0])) < 10 and len(p) == 2
    if 'écriture décimale' in intro: return '^' not in z[0].split('=')[-1] and eq(ex(z[0].split('=')[-1]), ex(e))
    if 'Développer' in intro:
        p = z[0].split('='); d = p[-1]; return all(sp.expand(ex(w)-ex(e)) == 0 for w in p) and '(' not in d and len(sp.Add.make_args(sp.expand(ex(e)))) == len(re.findall(r'[^\s+-]+', d))
    if 'Factoriser' in intro:
        d = z[0].split('=')[-1].strip(); v = ex(d); a = sp.factor(ex(e)); c = sp.gcd_list(sp.Poly(ex(e), X).all_coeffs())
        inn = re.fullmatch(r'(-?\d*x?)\((.*)\)', d); g = sp.Poly(ex(inn[2]), X)
        return sp.expand(v-ex(e)) == 0 and sp.gcd_list(g.all_coeffs()) == 1 and g.eval(0) != 0
    if 'Résoudre' in intro:
        a, b = e.strip('$').split('='); S = sp.solve(ex(a)-ex(b), X); c = [w.split('=') for w in z if '=' in w]
        return all(sp.solve(ex(u)-ex(v), X) == S for u, v in c) and [ex(c[-1][1])] == S and c[-1][0].strip() == 'x'
    if intro.startswith('Calculer $x$'):
        a, b = e.strip('$').split('='); p = z[0].split('='); S = sp.solve(ex(a)-ex(b), X); return S == [ex(p[1])] == [ex(p[-1])]
    if n == '11':
        w = M(e)
        if y := re.match(r'\$([^$]*?)\\,\\%\$ de \$([^$]*)\$', e) or re.match(r'\$([^$]*?)\\,\\% \\text\{ de \} ([^$]*)\$', e): return q(z[0].split('=')[-1]) == q(y[1])*q(y[2])/100
    if n == '11' and (y := re.match(r'\$([^$]*)\$ € (diminués|augmentés) de \$([^$]*?)\\,\\%\$', e)):
        a, b = q(y[1]), q(y[3]); d = a*b/100; f = a-d if y[2][0] == 'd' else a+d; p, s = z[0].split('='), z[1].split('=')
        return eq(ex(p[0]), sp.Rational(d)) and q(p[1]) == d and eq(ex(s[0]), sp.Rational(f)) and q(s[1]) == f == q(z[2])
    if n == '11' and (y := re.match(r'Quel pourcentage représentent \$([^$]*)\$ sur \$([^$]*)\$', e)):
        v = q(y[1])/q(y[2])*100; p = z[0].split('='); return eq(ex(p[0]), sp.Rational(v)) and q(p[1]) == v == q(z[1].replace('\\,\\%', ''))
    if n == '07':
        t = re.search(r'Triangle \$[A-Z]{3}\$ rectangle en \$([A-Z])\$', e)[1]; L = lg(e); c = re.search(r'Calculer \$([A-Z]{2})\$', e)[1]
        car = sum(v*v for v in L.values()) if t not in c else abs(list(L.values())[0]**2 - list(L.values())[1]**2)
        if t in c: assert max(L.values()) == [v for k, v in L.items() if t not in k][0]
        else: assert all(t in k for k in L)
        p = z[0].split('='); rac = sp.sqrt(sp.Rational(car)); f = z[1]
        c1 = p[0].strip() == c+'^2' and eq(ex(p[1]), sp.Rational(car)) and q(p[2]) == car
        if rac.is_rational: return c1 and 'Arrondir' not in e and '\\approx' not in f and sp.Rational(q(f.split('=')[1])) == rac
        return c1 and 'Arrondir au millimètre' in e and q(re.search(r'sqrt\{(.*)\} \\approx', f)[1]) == car and q(f.split('\\approx')[1]) == arr(rac, 1)
    if n == '08':
        L = lg(e); g = max(L, key=L.get); a, b = [k for k in L if k != g]; s = L[a]**2 + L[b]**2; p = z[0].split('='); u = z[1].split('=')
        lettres = [frozenset(k) for k in re.findall(r'([A-Z]{2})\^2', z[1])]
        assert L[a]+L[b] > L[g]
        c = frozenset(p[0].strip()[:2]) == g and q(p[1]) == L[g]**2 and set(lettres) == {a, b} and [q(w) for w in u[1].split('+')] == [L[k]**2 for k in lettres] and q(u[-1]) == s
        if s == L[g]**2: return c and 'non' not in r and z[-1] == next(iter(a & b))
        return c and '**non rectangle**' in r
    if n == '12' and 'Convertir' in intro:
        y = re.match(r'\$([^$]*)\$ (\S+) en (\S+)', e); U = {'m³/s': F(1), 'L/min': F(1, 60000), 'm³/h': F(1, 3600), 'L/s': F(1, 1000), 'L/h': F(1, 3600000)}; W = {'m/s': F(1), 'km/h': F(1000, 3600), 'm/min': F(1, 60)}
        D = U if y[2] in U else W; return q(z[-1].split('=')[-1]) == q(y[1])*D[y[2]]/D[y[3]] and r.rstrip('.').endswith(y[3])
    if n == '12':
        v = re.search(r'\$([^$]*)\$ km/h', e); d = re.search(r'\$([^$]*)\$ km(?!/)', e)
        if e.startswith('Combien'):
            t = q(d[1])/q(v[1]); y = re.search(r'= ([^$]*)\$ h', r); c = q(y[1]) == t
            return c and (duree(r.split('soit')[1]) == t if 'soit' in r else t.denominator == 1)
        t = duree(e); y = q(z[-1].split('=')[-1]); c = all(q(k) == t for k in re.findall(r'\$= ([^$]*)\$ h', r))
        return c and (y == q(d[1])/t and r.endswith('km/h') if e.startswith('Quelle est') else y == q(v[1])*t and r.endswith('km'))
    if n == '14':
        L = {k: q(v) for k, v in re.findall(r'\$([A-Z]{2}) = ([^$]*)\$', e)}; c = re.search(r'Calculer \$([A-Z]{2})\$', e)[1]
        P = {'AM': 'AB', 'AN': 'AC', 'MN': 'BC'}; Q = {v: k for k, v in P.items()}; k = [L[a]/L[P[a]] for a in P if a in L and P[a] in L]
        assert len(k) == 1 and k[0] < 1 and len(L) == 3
        w = L[P[c]]*k[0] if c in P else L[Q[c]]/k[0]; p = z[0].split('='); 
        assert (abs(L.get('AB', 0)-L.get('AC', 0)) if 0 else 0) == 0
        return p[0].strip() == c and eq(ex(p[1]), sp.Rational(w)) and q(p[2]) == w
    if n == '15':
        t = re.search(r'Triangle \$([A-Z]{3})\$ rectangle en \$([A-Z])\$', e)[2]; L = {frozenset(a): q(v) for a, v in re.findall(r'\$([A-Z]{2}) = ([^$]*)\$', e)}
        a = re.search(r'widehat\{([A-Z])([A-Z])([A-Z])\} = (\d+)°', e); c = re.search(r'Calculer \$(.*)\$', e)[1]
        if a:
            s = a[2]; assert t in (a[1], a[3]); hyp = frozenset(set(a[1]+a[2]+a[3]) - {t}); adj = frozenset(s+t); co = sp.cos(sp.pi*int(a[4])/180)
            w = L[hyp]*co if frozenset(c) == adj else L[adj]/co; assert frozenset(c) in (adj, hyp)
            y = re.match(r'([A-Z]{2}) = ([^$]*?) (\\times|\\div) \\cos\((\d+)°\) \\approx (.*)', z[0]); v = list(L.values())[0]
            return y[1] == c and q(y[2]) == v and (y[3] == '\\times') == (frozenset(c) == adj) and y[4] == a[4] and q(y[5]) == arr(sp.N(w, 40), 1)
        s = c[len('\\widehat{')+1]; adj = frozenset(s+t); hyp = [k for k in L if k != adj][0]; assert t not in hyp and s in hyp and adj in L
        rap = sp.Rational(L[adj]/L[hyp]); w = sp.acos(rap)*180/sp.pi; y = re.search(r'(\\approx|=) (\d+)°', z[-1])
        exact = sp.N(w, 40) == round(sp.N(w, 20)) if rap != sp.Rational(1, 2) else True
        return eq(ex(z[0].split('=')[1]), rap) and int(y[2]) == arr(w, 0) and (y[1] == '=') == bool(exact)
    if n == '17':
        y = re.match(r'(?:Une|Un) (longueur|aire|volume) de \$([^$]*)\$ (\S+) ; (agrandissement|réduction) de rapport \$([^$]*)\$', e); k = q(y[5]); d = {'longueur': 1, 'aire': 2, 'volume': 3}[y[1]]
        p = z[0].split('='); return (k > 1) == (y[4][0] == 'a') and eq(ex(p[0]), sp.Rational(q(y[2])*k**d)) and q(p[1]) == q(y[2])*k**d and r.endswith(y[3])
    if n == '18':
        w = [q(k) for k in M(e)]; a = w[0]*w[1] if 'rectangulaire' in e else w[0]**2 if 'carrée' in e else w[0]
        if e.startswith('Cône'): p = re.split(r'=|\\approx', z[0]); v = sp.Rational(w[0]**2*w[1]/3)*sp.pi; return eq(ex(p[0]), v) and eq(ex(p[1]), v) and q(p[2]) == arr(v, 0)
        v = a*w[-1]/3; p = z[0].split('='); return eq(ex(p[0]), sp.Rational(v)) and q(p[1]) == v
    if n == '19' and 'médiane' in intro:
        L = sorted(q(w) for w in M(e)); N = len(L); m = L[N//2] if N % 2 else (L[N//2-1]+L[N//2])/2; a, b = r.split('. $N')
        w = M('$N'+b); return [q(k) for k in M(a)] == L and w[0] == f'N = {N}' and q(w[-1]) == m and (q(w[1]) == (N+1)//2 if N % 2 else eq(ex(w[1].split('=')[0]), sp.Rational(m)) and q(w[1].split('=')[1]) == m)
    if n == '19':
        L = [q(w) for w in M(e)]; p = z[0].split('='); return q(p[1]) == sum(L)/len(L) and p[0].split('\\div')[0].strip() == str(sum(L)) and p[0].split('\\div')[1].strip() == str(len(L))
    if n == '20' and 'contraire' in intro:
        w = M(e)[0].split('=')[1]; p = z[0].replace('\\,\\%', '/100') if '%' in w else z[0]; w = w.replace('\\,\\%', '/100'); a, b = p.split('='); return eq(ex(a), 1-ex(w)) and eq(ex(b), 1-ex(w)) and irr(b)
    if n == '20':
        if e.startswith('Urne'):
            c = {k[:4]: int(v) for v, k in re.findall(r'\$(\d+)\$ (?:boules? )?(rouge|bleue|verte)', e)}; assert len(c) == 3
            y = re.search(r'Probabilité de tirer une boule (qui n’est pas )?(rouge|bleue|verte)', e); f = c[y[2][:4]]; T = sum(c.values()); f = T-f if y[1] else f
        else:
            T = int(re.search(r'à \$(\d+)\$ faces', e)[1]); assert f'de $1$ à ${T}$' in e; k = int(M(e)[-1])
            f = len([i for i in range(1, T+1) if (i > k if 'strictement plus grand' in e else i % k == 0)]); assert 'multiple' in e or 'strictement' in e
        p = z[0].split('='); return all(eq(ex(w), sp.Rational(f, T)) for w in p) and irr(p[-1])
    if n == '21':
        w = M(e); p = ex(w[0]); return [p.subs(X, ex(k.split('=')[1])) for k in w[1:]] == [ex(k) for k in z]
    if intro.startswith('Calculer') or 'Donner le' in intro:
        p = re.sub(r'car.*', '', r); p = M(p)[0].split('='); return all(eq(ex(w), ex(e)) for w in p) and irr(p[-1])
for f in [a for a in sys.argv[1:] if a != '-v']:
    t = open(f).read(); n = f.split('/')[-1][:2]
    if '### Niveau 5' not in t: continue
    t = t[t.index('### Niveau 5'):]
    for m in re.finditer(r'#### Exercice ([^\n]*)\n(.*?)::: corrige\n(.*?)\n:::', t, re.S):
        titre, en, co = m.groups(); E, R = items(en), items(co); intro = en.split('\n1. ')[0].strip()
        if len(E) != len(R): ko.append(f'nombre de réponses {n} {titre}'); continue
        for i, (e, r) in enumerate(zip(E, R), 1):
            ou = f'{n} {titre} n°{i}'
            try: c = test(intro, titre, e, r, n)
            except Exception as err: ko.append(f'ILLISIBLE {ou} : {e} | {r} ({err!r})'); continue
            if c is None: reste.append(f'{ou} : {e} | {r}'); continue
            vus[n] = vus.get(n, 0)+1
            if c: ok += 1
            else: ko.append(f'KO {ou} : {e} | {r}')
            if V: print(bool(c), ou, e, '|', r)
print(ok, 'justes ;', len(ko), 'à voir ;', len(reste), 'non traités ;', vus)
print('\n'.join(ko)); print('NON TRAITÉS'); print('\n'.join(reste))
