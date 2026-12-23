#!/usr/bin/env python3
"""Recalcule depuis l'énoncé les séries d'entraînement de 3e (niveau 5) et compare au corrigé.
usage : python3 series-3e.py maths/3e/*.md [-v]"""
import os
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'series-4e.py')).read().split('def test(')[0])
R_ = sp.Rational
W = lambda s: s.replace('^\\circ', '').replace('°', '')
def dec(s):  # décomposition en facteurs premiers écrite sous forme factorisée
    fs = [w.split('^') for w in s.split('\\times')]
    return [(int(w[0]), int(w[1].strip('{} ')) if len(w) > 1 else 1) for w in fs]
prem = lambda k: sorted(sp.factorint(int(k)).items())
def kv(e): return {frozenset(a) if len(a) == 2 else a: q(v) for a, v in re.findall(r"\$([A-Z]{2}'?|[mV]|\\rho|OM'|OM|k) = ([^$]*)\$", e)}
sols = lambda a, b: set(sp.solveset(a-b, X, sp.S.Reals))
def pr(e):  # membre droit de f(x) = …
    return ex(re.search(r'f\(x\) = ([^$]*)\$', e)[1])
def test(intro, titre, e, r, n):
    z = M(r)
    if n == '01':
        if 'Rendre' in intro:
            p = z[0].split('='); num, den = [int(k) for k in re.search(r'\{([\d\\,]+)\}\{([\d\\,]+)\}', e.replace('\\,', '')).groups()]
            a, b = re.search(r'dfrac\{([^{}]*)\}\{([^{}]*)\}', p[1]).groups(); L = lambda s: [int(k) for k in s.split('\\times')]
            return all(eq(ex(w), R_(num, den)) for w in p) and irr(p[-1]) and all(sp.isprime(k) for k in L(a)+L(b)) and math.prod(L(a)) == num and math.prod(L(b)) == den
        if intro.startswith('Décomposer en'):
            a, b = z[0].split('='); return q(a) == q(e) and dec(b) == prem(q(e))
        a, b = [int(q(k)) for k in M(e)]; c = [w.split('=') for w in z[:2]]
        return [q(w[0]) for w in c] == [a, b] and dec(c[0][1]) == prem(a) and dec(c[1][1]) == prem(b) and q(z[2]) == math.gcd(a, b) and q(z[3]) == math.lcm(a, b)
    if n == '02':
        p = z[0].split('='); c = all(eq(ex(w), ex(e)) for w in p)
        if 'irréductible' in intro: return c and irr(p[-1])
        w = p[-1].split('\\times'); return c and 1 <= ex(w[0]) < 10 and len(w) == 2 and '10^' in w[1]
    if n == '03':
        p = z[0].split('='); d = p[-1]; return all(sp.expand(ex(w)-ex(e)) == 0 for w in p) and '(' not in d and len(sp.Add.make_args(sp.expand(ex(e)))) == len(re.findall(r'[^\s+-]+', d))
    if n == '04':
        br = lambda s: ex(s.replace('[', '(').replace(']', ')')); p = z[0].split('=')
        c = all(sp.expand(br(w)-ex(e)) == 0 for w in p); d = p[-1].strip()
        if 'maximum' in intro:
            i = re.fullmatch(r'(-?\d*x?)\((.*)\)', d); g = sp.Poly(ex(i[2]), X); return c and sp.gcd_list(g.all_coeffs()) == 1 and g.eval(0) != 0
        i = re.fullmatch(r'\(([^()]*)\)\(([^()]*)\)', d); return c and all(sp.gcd_list(sp.Poly(ex(k), X).all_coeffs()) == 1 or 'Parenth' in titre for k in i.groups())
    if n == '05':
        a, b = e.strip('$').split('='); S = sols(ex(a), ex(b))
        if 'aucune' in r: return not S
        if 'Donner' in intro:
            c = re.split(r'\$ : ', r); et = [k for k in c if '=' in k]
            g = M('$'.join(['', c[-1].split(' et ')[0].strip('$ '), '']))+M('$'+c[-1].split(' et ')[1].strip('$ ')+'$')
            sq = lambda s: ex(re.sub(r'\\sqrt\{(\d+)\}', r'(\1)**(1/2)', s).replace('(1/2)', '\\dfrac{1}{2}')) if 'sqrt' in s else ex(s)
            v = [sq(k) for k in g]; return set(v) == S and len(v) == 2 and v[0] < v[1] and all(sols(*[ex(u) for u in w.split('=')]) == S for w in M(r) if '=' in w)
        w = [k.split('=') for k in z]; return all(sols(ex(u), ex(v)) == S for u, v in w) and {ex(w[-1][1])} == S and w[-1][0].strip() == 'x' and irr(w[-1][1])
    if n == '06':
        f = pr(e); a = q(M(e)[1])
        if 'image' in intro and 'antécédent' not in intro:
            p = z[0].split('='); v = f.subs(X, R_(a)); return q(p[0].strip()[2:-1]) == a and all(eq(ex(w), v) for w in p[1:]) and eq(ex(p[-1]), v)
        S = sols(f, R_(a)); w = [k.split('=') for k in z]; return len(S) == 1 and eq(ex(w[0][0]), f) and q(w[0][1]) == a and all(sols(ex(u), ex(v)) == S for u, v in w) and {ex(w[-1][1])} == S and w[-1][0].strip() == 'x' and irr(w[-1][1])
    if n == '07':
        pc = lambda s: q(re.search(r'de \$([^$]*)\$ %', s)[1])/100
        if titre.startswith('Trouver'):
            a, b = [q(k) for k in re.search(r'f\((.*)\) = ([^$]*)\$', e).groups()]; p = z[0].split('='); c = z[1].split('=')[1]
            return eq(ex(p[1]), R_(b/a)) and q(p[2]) == b/a and eq(ex(c), R_(b/a)*X)
        if titre.startswith('Coeff'): return q(z[0]) == 1+pc(e)*(1 if e.startswith('Augm') else -1)
        if titre.startswith('Retrouver'):
            k = q(M(e)[0]); return pc(r) == abs(k-1) and r.startswith('hausse' if k > 1 else 'baisse')
        k = 1+pc(e)*(1 if 'augmente' in e else -1); u = [q(v) for v in re.findall(r'\$([^$]*)\$ €', e)][0]; w = u*k if 'Nouveau' in e else u/k
        p = z[0].split('='); return ('devient' in e) == ('Ancien' in e) and eq(ex(p[0]), R_(w)) and q(p[1]) == w and r.endswith('€')
    if n == '08':
        if titre.startswith('Lire'):
            f = sp.Poly(pr(e), X); return [q(k.split('=')[1]) for k in z] == [F(int(f.coeff_monomial(X))), F(int(f.coeff_monomial(1)))]
        (a, b), (c, d) = [[q(k) for k in re.search(r'f\((.*)\) = (.*)', w).groups()] for w in M(e)]; m = (d-b)/(c-a); o = b-m*a
        P, Q, f = [w.split('=') for w in z]; return eq(ex(P[1]), R_(m)) and q(P[2]) == m and eq(ex(Q[1]), R_(o)) and q(Q[2]) == o and eq(ex(f[1]), R_(m)*X+R_(o))
    if n == '09':
        P = {'AM': 'AB', 'AN': 'AC', 'MN': 'BC'}; L = {k: q(v) for k, v in re.findall(r'\$([A-Z]{2}) = ([^$]*)\$', e)}
        if 'parallèles' in intro.split('Les droites')[-1]:
            k = [L['AM']/L['AB'], L['AN']/L['AC']]; assert max(k) < 1
            g = [(q(re.split(r'=|\\approx', w)[1]), 'approx' in w) for w in z]
            return all((v == t) if not a else (v == arr(R_(t), 3) and v != t) for (v, a), t in zip(g, k)) and ('non' in r) == (k[0] != k[1])
        c = re.search(r'Calculer \$([A-Z]{2})\$', e)[1]; Q = {v: k for k, v in P.items()}; k = [L[a]/L[P[a]] for a in P if a in L and P[a] in L]; assert len(k) == 1 and len(L) == 3 and (k[0] < 1 or 'Papillon' in e)
        w = L[P[c]]*k[0] if c in P else L[Q[c]]/k[0]; g = re.fullmatch(r'\\dfrac\{(..)\}\{(..)\} = \\dfrac\{(..)\}\{(..)\}', z[0]).groups(); T = {**L, c: w}
        p = z[1].split('='); return T[g[0]]/T[g[1]] == T[g[2]]/T[g[3]] and p[0].strip() == c and eq(ex(p[1]), R_(w)) and q(p[2]) == w
    if n == '10':
        if 'côtés' in intro:
            a, b = [sorted(q(k) for k in M(s)) for s in e.split(' et ')]; assert all(t[0]+t[1] > t[2] for t in (a, b)); k = [y/x for x, y in zip(a, b)]
            for w, t, x, y in zip(z, k, a, b):
                u = re.split(r'=|\\approx', w); 
                if ex(u[0]) != R_(y, x) and not eq(ex(u[0]), R_(y)/R_(x)): return False
                if not (q(u[1]) == t if 'approx' not in w else q(u[1]) == arr(R_(t), 2) != t): return False
            return len(z) == 3 and ('non' in r) == (len(set(k)) > 1)
        a, b = [[int(k) for k in re.findall(r'(\d+)°', s)] for s in e.split(' ; ')]; t = [180-sum(a), 180-sum(b)]
        return [int(W(k)) for k in z] == t and min(t) > 0 and ('non' in r) == (sorted(a+[t[0]]) != sorted(b+[t[1]]))
    if n == '11':
        L = {frozenset(a): q(v) for a, v in re.findall(r'\$([A-Z]{2}) = ([^$]*)\$', e)}; N = {'c': frozenset('AB'), 's': frozenset('AC'), 'h': frozenset('BC')}; D = {'cos': ('c', 'h'), 'sin': ('s', 'h'), 'tan': ('s', 'c')}
        fn, u, v = re.match(r'\\(cos|sin|tan) \\widehat\{ABC\} = \\dfrac\{((?:[^{}]|\{,\})*)\}\{((?:[^{}]|\{,\})*)\}', z[0]).groups(); T = getattr(sp, fn); num, den = [N[k] for k in D[fn]]
        if 'Calculer' in e:
            t = sp.pi*int(re.search(r'(\d+)°', e)[1])/180; c = frozenset(re.search(r'Calculer \$(..)\$', e)[1]); k = list(L)[0]; assert {num, den} == {c, k}
            w = L[k]*T(t) if c == num else L[k]/T(t); y = re.match(r'(..) = (.*) \\approx (.*)', z[1]); s = re.sub(r'\\(cos|sin|tan) (\d+)°', r'(TT)', y[2])
            assert f'\\{fn} {re.search(r"(\d+)°", e)[1]}°' in y[2]
            forme = s.replace('{,}', '.') in (f'{float(L[k]):g} \\times (TT)', '\\dfrac{%g}{(TT)}' % float(L[k])) and ('dfrac' in s) == (c == den)
            return frozenset(u) == num and frozenset(v) == den and frozenset(y[1]) == c and forme and q(y[3]) == arr(w, 1)
        assert set(L) == {num, den}; rr = R_(L[num])/R_(L[den]); w = getattr(sp, 'a'+fn)(rr)*180/sp.pi; assert fn == 'tan' or rr < 1
        return q(u) == L[num] and q(v) == L[den] and int(re.search(r'\\approx (\d+)°', z[1])[1]) == arr(w, 0)
    if n == '12':
        if titre.startswith('Trouver'):
            a = q(re.search(r"OM = ([^$]*)\$", e)[1]); b = q(re.search(r"OM' = ([^$]*)\$", e)[1]); k = b/a; p = z[0].split('=')
            return eq(ex(p[0]), R_(k)) and q(p[1]) == k and q(z[1].split('=')[1]) == (-k if 'part et d' in e else k)
        k = abs(q(re.search(r'k = ([^$]*)\$', e)[1])); u = [q(v) for v in re.findall(r'(?:= |: \$)([^$]*)\$ cm', e)][0]
        w = u*k*k if 'aire' in e else u*k if re.search(r"Calculer \$A'B'\$", e) else u/k; p = z[0].split('='); p = p[1:] if 'B' in p[0] else p
        return eq(ex(p[0]), R_(w)) and q(p[1]) == w and r.endswith('cm²' if 'aire' in e else 'cm')
    if n == '13':
        a = [int(k) for k in re.findall(r'\d+', e)][-1]; v = F(360, a) if 'n =' in e else F(6*a); p = W(z[0]).split('='); return eq(ex(p[0]), R_(v)) and q(p[1]) == v
    if n == '14':
        if titre.startswith('Retrouver'):
            d = 3 if 'volumes' in e else 2; u = q(M(e)[0]); k = q(z[1].split('=')[1]); a = z[0].split('='); return a[0].strip() == f'k^{d}' and q(a[1]) == u and k**d == u
        k = q(re.search(r'k = ([^$]*)\$', e)[1]); d = {'l': 1, 'a': 2, 'v': 3}[e.split(' ; ')[1][0]]; u = q(M(e)[1]); v = u*k**d; p = z[0].split('=')
        return eq(ex(p[0]), R_(v)) and q(p[1]) == v and r.endswith({1: 'cm', 2: 'cm²', 3: 'cm³'}[d])
    if n == '15':
        if titre.startswith('Volume'):
            u = q(M(e)[0]); y = u/2 if e.startswith('Dia') else u; w = R_(4, 3)*sp.pi*R_(y)**3; s = z[-1].replace('V =', ''); a, b = s.split('\\approx'); fr = a.split('=')
            c = f'\\times {str(float(y)).rstrip("0").rstrip(".").replace(".", "{,}")}^3' in fr[0] and '\\dfrac{4}{3}\\pi' in fr[0]
            return c and (len(z) == 1 or q(z[0].split('=')[1]) == y) and (len(fr) < 2 or eq(ex(fr[1]), w)) and q(b) == arr(w, 0)
        a, b = [q(k.split('=')[1]) for k in M(e)]; p = z[0].split('='); w = a*a-b*b; h = q(z[1].split('=')[1]); return eq(ex(p[1]), R_(w)) and q(p[2]) == w == h*h
    if n == '16':
        if 'masse' in intro:
            L = kv(e); c = re.search(r'Calculer \$(.*?)\$', e)[1]; w = {'V': lambda: L['m']/L['\\rho'], 'm': lambda: L['V']*L['\\rho'], '\\rho': lambda: L['m']/L['V']}[c](); p = z[0].split('=')
            return p[0].strip() == c and eq(ex(p[1]), R_(w)) and q(p[2]) == w and r.endswith({'V': 'cm³', 'm': ' g', '\\rho': 'g/cm³'}[c])
        y = re.match(r'\$([^$]*)\$ (\S+) en (\S+)', e); U = {'km/h': F(1000, 3600), 'm/s': F(1), 'm³/s': F(1), 'L/s': F(1, 1000), 'g/cm³': F(1000), 'kg/m³': F(1), 'g/m³': F(1, 1000), 'L/min': F(1), 'L/h': F(1, 60), 'L': F(1000), 'cm³': F(1), 'mL': F(1), 'km²': F(10**6), 'm²': F(1)}
        v = q(y[1])*U[y[2]]/U[y[3]]; p = z[0].split('='); return all(eq(ex(w), R_(v)) for w in p) and r.endswith(' '+y[3])
    if n == '17':
        if 'médiane' in intro:
            L = [q(k) for k in M(e)]; s = sorted(L); N = len(L); m = s[N//2] if N % 2 else (s[N//2-1]+s[N//2])/2
            a, b, c, d = re.match(r'Moyenne : (.*?)\. Dans l’ordre : (.*?)\. Médiane : (.*?)\. Étendue : (.*?)\.$', r).groups(); p = M(a)[0].split('='); u = M(d)[0].split('=')
            return p[0].strip() == f'{sum(L)} \\div {N}' and q(p[1]) == sum(L)/N and [q(k) for k in M(b)] == s and q(M(c)[0]) == m and u[0].strip() == f'{s[-1]} - {s[0]}' and q(u[1]) == s[-1]-s[0]
        a, b = [q(k) for k in M(e)]; p = z[0].split('='); return eq(ex(p[0]), R_(a/b)) and q(p[1]) == a/b and q(p[2]) == a/b*100 and r.endswith('%')
    if n == '18':
        if titre.startswith('Tirer'):
            c = {k[:4]: int(v) for v, k in re.findall(r'\$(\d+)\$ (rouge|bleue|verte)', e)}; T = sum(c.values()); y = re.search(r'boule (qui n’est pas )?(rouge|bleue|verte)', e); f = c[y[2][:4]]; f = T-f if y[1] else f; v = R_(f, T)
        elif titre.startswith('Év'): v = 1-ex(M(e)[0].split('=')[1])
        else:
            C = [(a, b) for a in range(1, 7) for b in range(1, 7)]; k = int((M(e) or ['0'])[-1])
            t = (lambda a, b: a+b == k) if 'somme' in e else (lambda a, b: a*b == k) if 'produit' in e else (lambda a, b: 6 not in (a, b)) if 'Aucun' in e else (lambda a, b: a % 2 == b % 2 == 0) if 'pairs' in e else None
            v = R_(sum(t(*c) for c in C), 36)
        p = z[0].split('='); return all(eq(ex(w), v) for w in p) and irr(p[-1])
    if n == '19':
        if titre.startswith('Tracer'):
            c = re.search(r'à \$(\d+)\$ côtés', e); N = int(c[1]) if c else {'Octo': 8, 'Hexa': 6, 'Carr': 4, 'Pent': 5}[e[:4]]; k = re.search(r'de \$(\d+)\$ pas', e)[1]
            return z == [str(N), k, f'360 \\div {N} = {360//N}'] and 360 % N == 0
        def run(s, x):
            s = s.strip().replace('`', '').replace('$', '')
            if y := re.fullmatch(r'mettre x à (-?\d+)', s): return int(y[1])
            if y := re.fullmatch(r'mettre x à x \* (-?\d+)', s): return x*int(y[1])
            if y := re.fullmatch(r'ajouter (-?\d+) à x', s): return x+int(y[1])
            raise ValueError(s)
        x = None
        for s in e.split(' ; '):
            if y := re.fullmatch(r'répéter \$(\d+)\$ fois : (.*)', s):
                for _ in range(int(y[1])): x = run(y[2], x)
            else: x = run(s, x)
        c = all(eq(ex(a), ex(b)) for w in z if '=' in w and 'x' not in w for a, b in [w.split('=')]); return c and q(z[-1].split('=')[-1]) == x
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
