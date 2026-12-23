#!/usr/bin/env python3
"""Recalcule depuis l'énoncé les séries de 5e dont le corrigé ne donne que la réponse.
usage : python3 series-5e.py maths/5e/*.md [-v]"""
import re, sys
from fractions import Fraction as F
import sympy as sp
V = '-v' in sys.argv
ok = 0; ko = []; vus = {}
def num(s):
    s = s.replace('\\,', '').replace('{,}', '.').replace('{', '').replace('}', '').replace('$', '').replace(' ', '').replace('−', '-')
    return F(s)
def ex(s):
    s = re.sub(r'\\dfrac\{([^{}]*)\}\{([^{}]*)\}', r'((\1)/(\2))', s).replace('{,}', '.').replace('\\,', '')
    s = re.sub(r'^\s*[A-Z] =', '', s).replace('[', '(').replace(']', ')')
    s = s.replace('\\times', '*').replace('\\div', '/').replace('\\left', '').replace('\\right', '').replace('^', '**')
    s = re.sub(r'(\d|\)|\bx)\s*(?=\(|x|a)', r'\1*', s)
    return sp.nsimplify(sp.sympify(s, locals={'x': sp.Symbol('x'), 'a': sp.Symbol('x')}), rational=True)
def items(b):
    return [m.group(1).strip() for m in re.finditer(r'^\d+\. (.*)$', b, re.M)]
def note(c, ou, e, r, genre):
    global ok
    vus[genre] = vus.get(genre, 0) + 1
    if c: ok += 1
    else: ko.append(f'{genre} {ou} : {e}  |  {r}')
    if V: print('ok ' if c else 'KO ', genre, ou, e, '|', r)
def maths(s): return re.findall(r'\$([^$]*)\$', s)
for f in [a for a in sys.argv[1:] if a != '-v']:
    t = open(f).read(); nom = f.split('/')[-1][:2]
    for m in re.finditer(r'#### Exercice ([^\n]*)\n(.*?)::: corrige\n(.*?)\n:::', t, re.S):
        titre, en, co = m.groups(); E, R = items(en), items(co)
        intro = en.split('\n1.')[0]
        if len(E) != len(R): 
            if re.search(r'Compléter avec \$<|multiple|divisible par|Calculer :|Développer|Factoriser|Réduire|moyenne de chaque|liste de tous', intro): ko.append(f'nombre de réponses {nom} {titre}')
            continue
        for i, (e, r) in enumerate(zip(E, R), 1):
            ou = f'{nom} {titre} n°{i}'
            try:
                if x := re.match(r'\$([\d\\,]+)\$ est-il un multiple de \$(\d+)\$', e):
                    a, b = int(num(x[1])), int(x[2]); d = [int(num(z)) for z in re.split(r'=|\\times|\+', maths(r)[0])]
                    note(r.startswith('Oui') == (a % b == 0) and d[0] == a and d[1] == b and d[1]*d[2] + (d[3] if len(d) > 3 else 0) == a and (len(d) == 3 or 0 < d[3] < b), ou, e, r, 'multiple')
                elif x := re.match(r'\$([\d\\,]+)\$ est-il divisible par \$3\$ \? par \$9\$', e):
                    a = int(num(x[1])); s = sum(map(int, str(a))); y = re.match(r'Somme : \$(\d+)\$\. Par \$3\$ : (oui|non) ; par \$9\$ : (oui|non)', r)
                    note(int(y[1]) == s and (y[2] == 'oui') == (a % 3 == 0) and (y[3] == 'oui') == (a % 9 == 0), ou, e, r, 'divisible')
                elif 'liste de tous les diviseurs' in intro:
                    a = int(num(e)); L = [int(z) for z in maths(r.split('(')[0])]; D = [d for d in range(1, a+1) if a % d == 0]
                    note(L == D and ('premier' in r) == (len(D) == 2), ou, e, r, 'diviseurs')
                elif 'quotient et le reste' in intro:
                    a, b = [int(num(z)) for z in maths(e)[0].split('\\div')]; n = [int(num(z)) for z in maths(r)[1:]]
                    note(n == [a//b, a % b], ou, e, r, 'euclidienne')
                elif 'Compléter avec $<$' in intro:
                    g, d = re.split(r'\\ \\ldots\\ ', e.strip('$')); r1 = re.split(r'\s*\\quad', maths(r)[0])[0]; s = '<' if '<' in r1 else '>'
                    g1, d1 = r1.split(s); A, B = ex(g), ex(d.strip().strip('{}') if '\\d' not in d else d)
                    vrai = (A < B) if s == '<' else (A > B); same = ex(g1) == A and ex(d1) == B
                    suite = True
                    if 'car' in r:
                        z = r.split('car')[1].replace('}', '}', 1); c = re.findall(r'\\dfrac\{(\d+)\}\{(\d+)\}|(?<= )1(?= )', z)
                        q = [F(int(u), int(v)) for u, v in c if u]
                        suite = {q[0], q[-1]} == {F(str(A)), F(str(B))} and q[0] == F(str(A))
                    if 'même numérateur' in r: suite = sp.fraction and re.findall(r'dfrac\{(\d+)\}', g1)[0] == re.findall(r'dfrac\{(\d+)\}', d1)[0]
                    note(bool(vrai) and same and suite, ou, e, r, 'comparer')
                elif re.search(r'pour les trois valeurs données', intro):
                    z = maths(e); p = ex(z[0]); L = [ex(w.split('=')[1]) for w in z[1:]]; res = [ex(w) for w in maths(r)]
                    note([p.subs('x', v) for v in L] == res, ou, e, r, 'trois valeurs')
                elif 'pour la valeur donnée' in intro:
                    p, v = e.strip('$').split('\\quad'); v = ex(v.split('=')[1]); a, b = maths(r)[0].split('=')
                    note(ex(p).subs('x', v) == ex(a) == ex(b), ou, e, r, 'valeur')
                elif re.match(r'\s*(Développer|Factoriser|Réduire)', intro) and re.match(r'^\$[^$]*\$$', e):
                    d = maths(r)
                    if not d: 
                        if V: print('à la main', ou, e, r)
                        continue
                    a, b = sp.expand(ex(e.strip('$'))), ex(d[0].split('=')[-1]); c = sp.expand(b) == a
                    if 'plus possible' in intro:
                        u = sp.Poly(a, sp.Symbol('x')).all_coeffs(); g = sp.gcd_list(u); c = c and int(re.match(r'\$(\d+)\(', r)[1]) == g
                    note(c, ou, e, r, 'littéral')
                elif 'moyenne de chaque série' in intro:
                    L = [num(z) for z in maths(e)]; p = maths(r)[0].split('=')
                    note(num(p[-1]) == sum(L)/len(L) and ex(p[-2]) == sp.Rational(sum(L)/len(L)), ou, e, r, 'moyenne')
                elif 'fréquence sous forme' in intro:
                    a, b = [num(z) for z in maths(e)]; z = maths(r); y = z[0].split('='); g = re.findall(r'\{(\d+)\}', y[0]); q = F(int(g[0]), int(g[1]))
                    note(q == a/b and q.numerator == int(g[0]) and num(y[1]) == q and num(z[1].replace('\\%', ''))/100 == q, ou, e, r, 'fréquence')
                elif re.match(r'Calculer( et simplifier si possible)? ?:', intro) and re.match(r'^\$[^$%]*\$$', e) or 'Simplifier le plus possible' in intro and re.match(r'^\$\\dfrac', e):
                    if re.search(r'[a-z]', re.sub(r'\\[a-z]+', '', e)): continue
                    a = ex(e.strip('$')); p = maths(r)[0].split('='); c = all(ex(z) == a for z in p)
                    if g := re.fullmatch(r'\s*\\dfrac\{(\d+)\}\{(\d+)\}\s*', p[-1]): c = c and sp.gcd(int(g[1]), int(g[2])) == 1
                    note(c, ou, e, r, 'calcul')
                elif x := re.match(r'\$(\d+)\\,\\% \\text\{ de \} ([\d\\,]+)\$', e):
                    note(num(maths(r)[0]) == num(x[1])*num(x[2])/100, ou, e, r, 'pourcentage')
                elif x := re.match(r'Échelle 1/([\d\s]+) : ([\d,]+) cm', e):
                    k = int(re.sub(r'\D', '', x[1])); l = F(x[2].replace(',', '.'))*k; y = re.search(r'= ([\d\s]+) cm, soit ([\d,]+) (k?m)', r)
                    note(int(re.sub(r'\D', '', y[1])) == l and F(y[2].replace(',', '.'))*(100 if y[3] == 'm' else 100000) == l, ou, e, r, 'échelle')
                elif x := re.match(r'(Triangle isocèle|Triangle rectangle|Deux angles)(.*)', e):
                    n = [int(z) for z in re.findall(r'\$(\d+)°\$', x[2])]; v = int(maths(r)[-1].strip('°'))
                    w = 90-n[0] if 'rect' in x[1] else 180-sum(n) if 'Deux' in x[1] else 180-2*n[0] if 'à la base mesure' in x[2] else F(180-n[0], 2)
                    note(v == w, ou, e, r, 'angle')
                elif x := re.match(r'(Triangle|Parallélogramme) : base \$([^$]*)\$ cm, hauteur \$([^$]*)\$ cm', e):
                    w = num(x[2])*num(x[3])/(2 if x[1] == 'Triangle' else 1); note(num(maths(r)[0].split('=')[-1]) == w, ou, e, r, 'aire')
                elif x := re.match(r'\$\((-?[^;]*)\\,;\\,([^)]*)\)\$$', e):
                    z = re.findall(r'\((-?[^;()]*)\\,;\\,([^)]*)\)', r)[-1]; c = (1, 2) if 'I(1' in intro else (0, 0)
                    note((num(z[0]), num(z[1])) == (2*c[0]-num(x[1]), 2*c[1]-num(x[2])), ou, e, r, 'symétrique')
                elif x := re.match(r'Un des angles mesure (\d+)°', e):
                    note([int(z) for z in re.findall(r'(\d+)°', r)] == [int(x[1]), 180-int(x[1]), 180-int(x[1])], ou, e, r, 'sécantes')
                elif V and 'intensif' in t[:m.start()].split('### Niveau')[-1]: print('non traité', ou, e)
            except Exception as err: ko.append(f'ILLISIBLE {ou} : {e} | {r} ({err!r})')
print(ok, 'justes ;', len(ko), 'à voir ;', vus)
print('\n'.join(ko))
