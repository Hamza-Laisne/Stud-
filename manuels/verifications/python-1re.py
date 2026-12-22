"""Exécute les programmes Python du manuel de 1re tels qu'ils sont imprimés et compare aux résultats annoncés ;
recalcule aussi les réponses des chapitres 9 à 16 sans regarder le corrigé."""
import re, glob, math, random, os, itertools
from fractions import Fraction as F
import sympy as sp
D = os.path.join(os.path.dirname(__file__), '../maths/1re-spe/'); nb = bad = 0
def ck(l, a, b):
    global nb, bad; nb += 1
    ok = abs(a - b) < 1e-9 if isinstance(a, float) or isinstance(b, float) else a == b
    if not ok: bad += 1; print('!!!', l, a, b)
def codes(n): return re.findall(r'\n```\n(.*?)\n```', open(glob.glob(f'{D}{n:02d}-*.md')[0]).read(), re.S)
def prog(n, nom, k=0, sub=()):
    c = [c for c in codes(n) if f'def {nom}(' in c][k]
    for a in sub: c = c.replace('...', a, 1)
    g = {}; exec(c, g); return g
g = prog(1, 'u')['u']; ck('u', [g(0), g(1), g(2)], [3, 5, 9])
ck('seuil', prog(1, 'seuil')['seuil'](), 9); ck('mystere', [prog(1, 'mystere')['mystere'](n) for n in (0, 2)], [5, 5.75])
ck('v', [prog(1, 'v')['v'](n) for n in range(4)], [2, 3, 8, 63]); ck('abonnés', prog(1, 'seuil', 2)['seuil'](), 16); a = prog(1, 'annees')['annees'](); print('années poissons :', a)
ck('somme 02', prog(2, 'somme')['somme'](2), 5 + 8 + 11); ck('m3', prog(2, 'mystere')['mystere'](3), 28); ck('m20', prog(2, 'mystere')['mystere'](20), -210); ck('1..n', prog(2, 'somme', 1)['somme'](100), 5050)
ck('331', round(prog(3, 'somme')['somme'](2), 9), 331.0); ck('rang(300)', prog(3, 'rang')['rang'](300), 2); ck('rang 4,001', prog(3, 'rang', 1)['rang'](), 11)
s = prog(5, 'solutions')['solutions']; ck('sol', [s(1, -3, 2), s(1, 0, 1), s(1, 2, 1)], [[1.0, 2.0], [], [-1.0]]); s = prog(5, 'nombre')['nombre']; ck('nb', [s(1, -3, 2), s(1, 0, 1), s(1, 2, 1)], [2, 0, 1])
ck('taux', [round(t, 4) for t in prog(6, 'taux')['L']], [3.31, 3.0301, 3.003, 3.0003])
w = prog(8, 'newton', 0, ['x - (x ** 2 - 2) / (2 * x)'])['newton']; ck('newton', w(1), 1.5); ck('newton2', w(2), 17 / 12)
w = prog(9, 'approx')['approx']; ck('approx', [round(w(10), 2), round(w(100), 2)], [2.59, 2.70]); h = prog(9, 'heures')['heures'](); ck('four', h, 6)
w = prog(10, 'archimede', 0, ['sqrt(2 - sqrt(4 - c ** 2))', '2 * n'])['archimede']; ck('archi', [round(w(0), 9), round(w(1), 2), round(w(8), 4)], [3.0, 3.11, 3.1416])
random.seed(1); ck('pi', abs(prog(13, 'estimation')['estimation'](200000) - math.pi) < .02, True); ck('gain', abs(prog(14, 'moyenne')['moyenne'](200000) - 1 / 6) < .03, True)
G = prog(14, 'moyenne', 1); exec([c for c in codes(14) if 'def proportion' in c][0], G); r = G['proportion'](600, 400); print('proportion :', r); ck('prop', .92 < r < .985, True)
A = {}; [exec(c, A) for c in codes(16)[2:]if c.startswith('L = [') and 'append(5)' not in c or c.startswith('pairs')]; ck('pairs', A['pairs'], [0, 2, 4, 6, 8]); ck('carrés', A['L'], [0, 1, 4, 9, 16])
P = {}
for c in codes(16):
    if c.startswith('def') and '...' not in c and 'somme1' not in c: exec(c, P)
T = {}; exec(codes(16)[0], T); ck('n', T['n'], 10); ck('|x|', T['f'](-3), 3)
ck('moy', P['moyenne']([8, 12, 15, 9]), 11.0); ck('au_dessus', P['au_dessus']([8, 12, 15, 9]), [12, 15]); ck('indice', P['indice_max']([1, 7, 3, 7]), 1); ck('mystere16', P['mystere']([12, 7, 10, 25, 11]), 3)
ck('croissante', [P['croissante'](l) for l in ([1, 2, 2], [2, 1])], [True, False]); ck('f', [P['f'](x) for x in range(-2, 5)], [11, 5, 1, -1, -1, 1, 5]); ck('suite', P['suite'](4), [2, 5, 14, 41, 122])
fib = prog(16, 'fibonacci', 0, ['F[k - 1] + F[k - 2]'])['fibonacci']; ck('fib', fib(10), [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55]); ck('div', P['diviseurs'](12), [1, 2, 3, 4, 6, 12]); ck('crible', P['crible'](200), P['premiers'](200)); ck('crible', P['crible'](100), list(sp.primerange(101)))
ck('E', P['esperance']([-1, 0, 4], [.5, .25, .25]), .5); ck('V', P['variance']([-1, 0, 4], [.5, .25, .25]), 4.25); c = P['compte']('banane'); ck('banane', [c[0], c[1], c[4], c[13]], [2, 1, 1, 2]); ck('pos', P['positifs']([5, -1, 0, 3]), 2); ck('term', P['termes'](1), [100, 95.0])
ck('ecarts', P['ecarts']([12, 15, 9, 14, 18, 17, 13]), [3, -6, 5, 4, -1, -4]); ck('tri', P['tri']([7, 3, 9, 1]), [1, 3, 7, 9]); L = [1, 5, 8]; L.append(5); L[0] = 3; L.remove(5); del L[1]; ck('pas', L, [3, 5])
L = [7, 3, 9, 1]; et = []
for i in range(3): k = min(range(i, 4), key=lambda j: L[j]); L[i], L[k] = L[k], L[i]; et.append(L[:])
ck('tri étapes', et, [[1, 3, 9, 7], [1, 3, 9, 7], [1, 3, 7, 9]])
# --- recalculs ---
x = sp.symbols('x', real=True); e = sp.exp; d = lambda f: sp.diff(f, x); Z = lambda l, a, b: ck(l, sp.simplify(a - b), 0)
Z('9.17', d(e(x) / (x**2 + 1)), (x - 1)**2 * e(x) / (x**2 + 1)**2); Z('9 xe-x', d(x * e(-x)), (1 - x) * e(-x)); Z('9 (x-2)', d((x - 2) * e(x)), (x - 1) * e(x)); Z('9 c1', d((3 - x) * e(x)), (2 - x) * e(x))
ck('médic', [round(8 * math.exp(-.25 * t), 2) for t in (4, 5, 6)], [2.94, 2.29, 1.79]); ck('%', [round((1 - math.exp(-.25)) * 100), round((math.exp(.4) - 1) * 100)], [22, 49]); ck('N3', round(5 * math.exp(1.2), 1), 16.6); ck('T', [round(20 + 180 * math.exp(-1)), round(20 + 180 * math.exp(-1.5))], [86, 60])
Z('cos pi/8', sp.cos(sp.pi / 8)**2, (2 + sp.sqrt(2)) / 4); ck('arcs', [round(4 * math.pi, 1), round(35 * math.pi / 2), round(20 * math.pi / 3, 1), round(6 * math.sqrt(2 - math.sqrt(3)), 2)], [12.6, 55, 20.9, 3.11])
def ang(A, B, C): u = [B[0] - A[0], B[1] - A[1]]; v = [C[0] - A[0], C[1] - A[1]]; return round(math.degrees(math.acos((u[0] * v[0] + u[1] * v[1]) / math.hypot(*u) / math.hypot(*v))))
al = lambda a, b, c: round(math.degrees(math.acos((a * a + b * b - c * c) / 2 / a / b)))
ck('angles', [ang((1, 1), (4, 2), (2, 4)), ang((0, 0), (3, 4), (6, 2)), ang((0, 1), (5, 2), (2, 5)), ang((-2, 1), (4, 3), (1, 6)), al(6, 5, 7), al(4, 6, 9), al(300, 700, 500)], [53, 35, 52, 41, 78, 127, 38]); ck('luge', round(4000 * math.cos(math.pi / 6)), 3464)
def pro(a, b, c, C): t = F(a * C[0] + b * C[1] + c, a * a + b * b); return (C[0] - a * t, C[1] - b * t)
ck('proj', [pro(1, 2, -6, (5, 3)), pro(1, 1, -4, (5, 3)), pro(1, -2, 5, (4, -3)), pro(2, -1, -1, (4, 2)), pro(1, 2, -8, (1, 1)), pro(1, -2, -4, (3, 5))], [(4, 1), (3, 1), (1, 3), (2, 3), (2, 3), (F(26, 5), F(3, 5))])
aire = lambda A, B, C: abs((B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0])) / 2; ck('aires', [aire((-1, 2), (3, 4), (1, -2)), aire((-1, 2), (3, 4), (4, -3)), aire((-2, 1), (4, 3), (1, 6))], [10.0, 15.0, 12.0])
y = sp.symbols('y'); cen = lambda E: (lambda p: (-p.coeff(x, 1) / 2, -p.coeff(y, 1) / 2, sp.sqrt((p.coeff(x, 1)**2 + p.coeff(y, 1)**2) / 4 - p.subs({x: 0, y: 0}))))(E); q = x**2 + y**2
ck('cercles', [cen(q - 4*x + 6*y - 3), cen(q - 2*x - 8*y + 8), cen(q + 6*x + 5), cen(q - x + 3*y)[2]**2, cen(q - 6*x + 4*y + 4), cen(q + 2*x - 8*y - 8)], [(2, -3, 4), (1, 4, 3), (-3, 0, 2), sp.Rational(5, 2), (3, -2, 3), (-1, 4, 5)])
B = lambda n, k, p: math.comb(n, k) * p**k * (1 - p)**(n - k); p = F
ck('13', [F(6, 10) * F(2, 100) + F(4, 10) * F(5, 100), B(3, 1, F(1, 4)), B(3, 2, F(6, 10)), B(4, 1, F(1, 3)), 1 - B(4, 0, F(1, 3)) - B(4, 1, F(1, 3)), B(4, 2, F(2, 3)), B(3, 1, F(8, 10))], [F(32, 1000), F(27, 64), F(432, 1000), F(32, 81), F(11, 27), F(8, 27), F(96, 1000)])
ck('test', [round(.019 / .0582, 2), round(.001 / .9418, 4), round(.07 / .085, 2), round(.26 / .54, 2), round(.08 / .19, 2)], [.33, .0011, .82, .48, .42])
def EV(L): m = sum(F(str(a)) * F(str(b)) for a, b in L); return m, sum(F(str(b)) * (F(str(a)) - m)**2 for a, b in L)
s6 = F(1, 6); ck('14', [EV([(-2, '1/2'), (1, '1/3'), (5, '1/6')]), EV([(1, .4), (2, .4), (5, .2)]), EV([(99, .01), (-1, .99)]), EV([(0, .87), (60, .1), (300, .03)]), EV([(6, '1/6'), (2, '1/6'), (-2, '2/3')]), EV([(0, .1), (1, .6), (2, .3)]), EV([(i, '1/6') for i in range(1, 7)])[1]], [(s6, F(233, 36)), (F(11, 5), F(54, 25)), (0, 99), (15, 2835), (0, F(28, 3)), (F(6, 5), F(9, 25)), F(35, 12)])
ck('max dés', sum(F(max(a, b), 16) for a in range(1, 5) for b in range(1, 5)), F(50, 16)); ck('QCM', 10 * (F(1, 4) * 2 - F(3, 4) * F(1, 2)), F(5, 4))
ck('15', [2 * 3 * 5 * 7 * 11 * 13 + 1, all(sp.isprime(n * n + n + 11) for n in range(10)), 10 * 10 + 21], [59 * 509, True, 121])
print(nb, 'contrôles,', bad, 'écart(s)')
