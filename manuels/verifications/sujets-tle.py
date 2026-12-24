#!/usr/bin/env python3
"""Recalcule les résultats numériques des corrigés de bac (maths/tle-annales), sujet par sujet.
Usage : python3 verifications/sujets-tle.py"""
from math import *
from fractions import Fraction as F
import mpmath
from sympy import symbols, diff, simplify, Rational as Q, log as sln, exp as sexp, sqrt as sq, integrate, cos as scos, sin as ssin, S as Sy, oo, limit
ok = ko = 0
def v(nom, a, b, tol=1e-9):
    """a : valeur recalculée ; b : valeur écrite dans le corrigé."""
    global ok, ko
    if isinstance(a, (tuple, list)): r = len(a) == len(b) and all(abs(float(x) - float(y)) < tol for x, y in zip(a, b))
    elif isinstance(a, bool) or isinstance(a, str): r = a == b
    else: r = abs(float(a) - float(b)) < tol
    ok += r; ko += not r
    if not r: print('ÉCART', nom, a, b)
def arr(nom, a, b, d):
    """b est-il l'arrondi de a à d décimales ?"""
    v(nom, floor(float(a) * 10**d + .5) / 10**d, b)
def bi(n, p, k): return exp(lgamma(n + 1) - lgamma(k + 1) - lgamma(n - k + 1) + k * log(p) + (n - k) * log(1 - p))
def cdf(n, p, k): return sum(bi(n, p, i) for i in range(k + 1))
V = lambda A, B: [float(y) - float(x) for x, y in zip(A, B)]
dot = lambda a, b: sum(p * q for p, q in zip(a, b)); no = lambda a: sqrt(dot(a, a))
quad = lambda f, a, b: float(mpmath.quad(f, [a, b]))
def brentq(f, a, b):
    """dichotomie"""
    assert f(a) * f(b) < 0
    for _ in range(200):
        m = (a + b) / 2
        if f(a) * f(m) <= 0: b = m
        else: a = m
    return a
def simp(nom, e): v(nom, bool(simplify(e) == 0), True)
x, n, t = symbols('x n t', positive=True)
def seuil(u, f, test, i=0):
    while not test(u): u = f(u, i); i += 1
    return i

P = lambda n, c, A: abs(dot(n, A) + c) < 1e-9          # A est-il dans le plan n·X + c = 0 ?
milieu = lambda A, B: [(a + b) / 2 for a, b in zip(A, B)]
def suite(u, f, n_):
    for i in range(n_): u = f(u, i)
    return u
def V2(vals, ps):
    m = sum(a * b for a, b in zip(vals, ps)); return m, sum(a * a * b for a, b in zip(vals, ps)) - m * m
def proj(A, n, c):
    k = -(dot(n, A) + c) / dot(n, n); return [a + k * b for a, b in zip(A, n)]
def aire(A, B, C):
    u, w = V(A, B), V(A, C); return sqrt(dot(u, u) * dot(w, w) - dot(u, w)**2) / 2
def vol(A, B, C, D):
    a, b, c = V(A, B), V(A, C), V(A, D)
    return abs(a[0]*(b[1]*c[2]-b[2]*c[1]) - a[1]*(b[0]*c[2]-b[2]*c[0]) + a[2]*(b[0]*c[1]-b[1]*c[0])) / 6
def croit(nom, f, a, b, sens=1, N=400):
    q = [f(a + (b - a) * i / N) for i in range(N + 1)]; v(nom, all(sens * (y - z) > 0 for z, y in zip(q, q[1:])), True)
D = lambda f, a, h=1e-5: (f(a + h) - f(a - h)) / (2 * h)
D2 = lambda f, a, h=1e-4: (f(a + h) - 2 * f(a) + f(a - h)) / h**2
X = symbols('X', real=True)

# ---- 1. Métropole, jour 1
v('1.1.2', .3 * .8, .24); v('1.1.3', .24 / .75, .32); arr('1.1.4', .51 / .7, .73, 2)
m, w = V2([0, 70, 100, 170], [.19, .06, .51, .24]); v('1.1B1', (m, w), (96, 3114)); v('somme', .19 + .06 + .51 + .24, 1)
v('1.1B2', (.6 * (96 + 104), .36 * (3114 + 1686)), (120, 1728)); v('1.1B3', 1728 / 36 / .15, 320)
A, B, C = (3, 0, 2), (2, 1, -3), (1.5, -3, -1)
v('1.2.1', V(A, B), (-1, 1, -5)); v('1.2.1 milieu', P((-1, 1, -5), -.5, milieu(A, B)), True)
v('1.2.3', (dot(V(C, A), V(C, B)), no(V(C, A)), no(V(C, B))), (6.75, 4.5, 4.5)); arr('angle', degrees(acos(6.75 / 20.25)), 70.5, 1)
v('1.2.4', (perm(8, 3), comb(8, 4)), (336, 70))
T = lambda t: 26 - 8 * exp(-.035 * t); v('1.3 T', (T(0), D(T, 3)), (18, -.035 * T(3) + .91), 1e-6)
arr('1.3 t', log(.75) / -.035, 8.22, 2); arr('minutes', 10 * log(.75) / -.035, 82, 0)
f = lambda u, i: .965 * u + .35 + .07 * exp(-.1 * i); v('u1', suite(20, f, 1), 19.72); arr('u7', suite(20, f, 7), 18.12, 2); arr('u8', suite(20, f, 8), 17.87, 2)
v('seuil', seuil(20, f, lambda u: u <= 18), 8); v('l', .35 / .035, 10)
f = lambda x: 1 + 4 * log(x + 1) / (x + 1); v('1.4 f\'', (D(f, 0), D(f, e - 1)), (4, 0), 1e-6); v('max', f(e - 1), 1 + 4 / e); arr('f(2)', f(2), 2.46, 2)
arr('1.4 sol', brentq(lambda x: f(x) - 1.5, 2, 100), 25.1, 1); v('aire', quad(lambda x: 1 + 4 * mpmath.log(x + 1) / (x + 1), 0, 2), 2 + 2 * log(3)**2)

# ---- 2. Métropole, jour 2
A, B, C, E = (2, 1, 1), (3, -2, 0), (0, -1, 1), (0, 0, 2); n_ = (1, -1, 4)
v('2.1 plan', all(P(n_, -5, K) for K in (A, B, C)), True); H = proj(E, n_, -5); v('H', H, (-1/6, 1/6, 4/3)); v('isocèle', (no(V(B, A)), no(V(B, C))), (sqrt(11),) * 2)
v('aire', aire(A, B, C), 3 * sqrt(2)); v('vol', vol(A, B, C, E), 1); v('BCD', aire(B, C, E), 3 * sqrt(2) / 2); v('k', P(n_, -5, (0, 0, 1.25)), True)
g = lambda u, i: .995 * u + 6; v('V1 V2', (suite(0, g, 1), suite(0, g, 2)), (6, 11.97)); v('fixe', 6 / .005, 1200)
t0 = 200 * log(24 / 23); v('v(t0)', 1200 * (1 - exp(-.005 * t0)), 50); arr('t0', t0, 8.512, 3); arr('min', (t0 - 8) * 60, 31, 0)
v('2.3.1', .52 * .32 / .2, .832); arr('2.3.2', cdf(5000, .062, 340), .96, 2); v('E V', (5000 * .062, 310 * .938), (310, 290.78)); arr('BT', 290.78 / 6400, .0454, 4); v('équipes', comb(4, 2) * comb(6, 3), 120)
f = lambda x: (2 * x - 1) * exp(3 - 2 * x); v('2.4', (f(.5), f(0), f(1)), (0, -e**3, e)); v('f\'', (D(f, .5), D(f, 1)), (2 * e**2, 0), 1e-5); arr('α', brentq(lambda x: f(x) - .15, 1, 9), 3.3, 1)
I = quad(lambda x: (2 * x - 1) * mpmath.exp(3 - 2 * x), .5, 3.3); v('I', I, e**2 / 2 - 3.3 * exp(-3.6)); arr('I', I, 3.604, 3); arr('volume', .4 * I, 1.44, 2)

# ---- 3. Amérique du Nord, jour 1
v('3.1', (.25 * .45, .1125 + .18 + .12), (.1125, .4125)); arr('PH(E)', .1125 / .4125, .273, 3); arr('P0', .5875**8, .014, 3); arr('ln', log(.001) / log(.5875), 12.99, 2)
v('n', next(k for k in range(99) if 1 - .5875**k >= .999), 13); ps = [.1375, .1125, .42, .18, .03, .12]; v('loi', (.25 * .55, .1125, .6 * .7, .6 * .3, .15 - .12, .12), ps); m, w = V2([5, 7, 10, 12, 16, 18], ps); v('E', m, 10.475); arr('V', w, 13.70, 2); v('somme', sum(ps), 1)
h = lambda u, i: 4 - 4 / u; v('3.2', (suite(4, h, 1), suite(4, h, 9)), (3, 2.2)); arr('u10', suite(4, h, 10), 2.18, 2); v('pop', seuil(4., h, lambda u: u < 2.2 - 1e-12), 10)
p = lambda t: 2 * exp(-t) + 2; v('p', (p(0), D(p, 1)), (4, 2 - p(1)), 1e-6)
O, S_, A, B, C, Dd = (0, 0, 0), (0, 0, 2), (-1, -1, 0), (-1, 1, 0), (1, 1, 0), (1, -1, 0)
v('3.3', dot(V(S_, C), V(S_, B)), 4); arr('BSC', degrees(acos(4 / 6)), 48.2, 1); v('plan', all(P((0, 2, 1), -2, K) for K in (S_, B, C)), True)
H = proj(O, (0, 2, 1), -2); v('H', H, (0, .8, .4)); v('OH', no(H), 2 * sqrt(5) / 5); v('volumes', (4 * 2 / 3, vol(O, C, B, S_), aire(S_, B, C)), (8/3, 2/3, sqrt(5)))
f = lambda x: 5 * log(x * x + 1) - 3 * x; v('3.4', (D(f, 1/3), D(f, 3), D(f, 1), f(1)), (0, 0, 2, 5 * log(2) - 3), 1e-6); fs = 5 * sln(X**2 + 1) - 3 * X; simp('f"', diff(fs, X, 2) - (10 - 10 * X**2) / (X**2 + 1)**2); simp('f\'', diff(fs, X) - (-3 * X**2 + 10 * X - 3) / (X**2 + 1))
v('inégalité', all(log(x * x + 1) <= x + log(2) - 1 + 1e-12 for x in [1 + i / 20 for i in range(400)]), True)

# ---- 4. Amérique du Nord, jour 2
v('4.1', (.57, .34 / .4, .03 / .09), (.6 * .95, .85, 1/3)); arr('P2', bi(15, .09, 2), .250, 3); arr('≤2', cdf(15, .09, 2), .853, 3); v('BT', (.09 * .91, .0819 / .0025), (.0819, 32.76)); arr('934', 1 - 32.76 / 500, .934, 3); v('freq', 55 / 500, .11)
f = lambda u, i=0: 2 * u / sqrt(1 + u * u); v('4.2', (f(sqrt(3)), f(1)), (sqrt(3), sqrt(2))); fs = 2 * X / sq(1 + X**2); simp('f\'', diff(fs, X) - 2 / ((1 + X**2) * sq(1 + X**2)))
v('u_n', [suite(1, f, k) for k in range(8)], [sqrt(1.5 * 4**k / (1 + .5 * 4**k)) for k in range(8)])
A, B, C, E = (4, 2, 2), (5, -2, 3), (1, 1, 1), (3, 2, 3); v('4.3 plan', [P((2, 1, 2), -14, K) for K in (A, B, E, C)] == [True] * 3 + [False], True); v('CD', V(C, E), (2, 1, 2)); v('rect', dot(V(A, B), V(A, E)), 0); v('vol', (vol(A, B, C, E), aire(A, B, E)), (3, 3))
bc = V(B, C); k = dot(V(B, A), bc) / dot(bc, bc); H = [b + k * c for b, c in zip(B, bc)]; v('CH', V(C, H), (44/29, -33/29, 22/29)); v('AH', V(A, H), (-43/29, -62/29, -7/29)); v('5742', (43**2 + 62**2 + 49, 5742 * 29), (5742, 198 * 841)); v('aire', aire(A, B, C), 3 * sqrt(22) / 2); arr('d', 9 / aire(A, B, C), 1.28, 2)
f = lambda x: x * log(x)**2; v('4.4', (f(exp(-2)), D(f, exp(-2)), D(f, 1)), (4 * exp(-2), 0, 0), 1e-6); arr('f2,4', f(2.4), 1.84, 2); arr('f2,5', f(2.5), 2.10, 2)
for a in (.1, .3, .7): v('intégrale', quad(lambda x: x * mpmath.log(x)**2, a, 1), -a*a/2 * log(a)**2 + a*a/2 * log(a) + .25 - a*a/4)

# ---- 5. Centres étrangers, jour 1
v('5.1', (.6 * .1, .54 + .114 + .238), (.06, .892)); arr('PB', .006 / .108, .056, 3); arr('P6', bi(75, .108, 6), .120, 3); arr('>8', 1 - cdf(75, .108, 8), .422, 3); v('EV', (75 * .108, 75 * .108 * .892, 7.2252 / 4, 1.8063 / .05), (8.1, 7.2252, 1.8063, 36.126))
f = lambda x: 4 * exp(-x) + cos(x) + sin(x); v('5.2.1', [D(f, a) + f(a) for a in (0, 1, 2)], [2 * cos(a) for a in (0, 1, 2)], 1e-6); arr('5.2.3', (2e6 + sin(1e6)) / (1e6 + 1), 2, 3); v('5.2.4', suite(1, lambda u, i: u + 2 * (i + 1) + 1, 9), 100); v('5.2.5', sum(exp(-i) for i in range(80)), e / (e - 1))
I_, J, K, C = (.5, 0, 1), (0, .5, 1), (0, 0, .5), (1, 1, 0); v('5.3', (dot(I_, J), dot(V(K, C), I_), dot(V(K, C), J)), (1, 0, 0)); arr('angle', degrees(acos(1 / 1.25)), 36.9, 1); L_ = proj(C, (1, 1, -.5), 0); v('L', L_, (1/9, 1/9, 4/9)); v('CL', no(V(C, L_)), 4/3)
fs = sln(x) / x**2; simp('f\'', diff(fs, x) - (1 - 2 * sln(x)) / x**3); simp('f"', diff(fs, x, 2) - (6 * sln(x) - 5) / x**4); f = lambda x: log(x) / x**2; v('5.4', (f(sqrt(e)), f(exp(5/6))), (1 / (2 * e), 5/6 * exp(-5/3))); arr('1,30', exp(5/6) - 1, 1.30, 2); arr('0,18', 1 / (2 * e), .18, 2)
for k in (2, 5, 9): v('I_n', quad(lambda x: mpmath.log(x) / x**2, 1, k), (k - 1 - log(k)) / k)

# ---- 6. Asie, jour 1
v('6.1', .5 * .8 + .5 / 3, 17/30); pn = lambda k: suite(.5, lambda u, i: 7/15 * u + 1/3, k - 1); v('p_n', [pn(k) for k in range(1, 9)], [5/8 - (7/15)**(k - 1) / 8 for k in range(1, 9)]); arr('2,11', log(.2) / log(7/15), 2.11, 2); v('n', next(k for k in range(1, 50) if pn(k) >= .6), 4)
v('6.2', (suite(1, lambda u, i: u + 2 * i + 3, 9), 3**16, comb(16, 3)), (100, 43046721, 560)); v('6.2.1', (1e8 - 1) / sqrt(1e16 - 1), 1, 1e-6); v('6.2.4', quad(lambda x: mpmath.exp(3 * x), 0, 1), (e**3 - 1) / 3); v('6.2.3', [bi(3, a, 1) for a in (.1, .4)], [3*a - 6*a*a + 3*a**3 for a in (.1, .4)])
A, B, C, E, G = (0, 0, 1), (1, 2, 3), (3, 3, 1), (2, -2, 2), (5, 1, 2); v('6.3', [P((1, 0, 1), -4, K) for K in (B, C, E, G)] == [True] * 3 + [False], True); v('P', [a + .5 * b for a, b in zip(A, V(A, G))], milieu(E, C))
g = lambda x: x * cos(x) - sin(x); v('6.4', (g(0), g(pi), g(2 * pi)), (0, -pi, 2 * pi)); al = brentq(g, pi, 2 * pi); v('α>π', al > pi, True); croit('f décr', lambda x: sin(x) / x, .01, al - .01, -1); croit('f cr', lambda x: sin(x) / x, al + .01, 2 * pi)

# ---- 7. Polynésie, jour 1
v('7.1', (.05 / .2, 1 - .6 - .25, .8 * .75 + .2 * .6), (.25, .15, .72)); pr = lambda k: F(comb(5, 2) + comb(k, 2), comb(k + 5, 2)); v('p', [pr(k) for k in range(2, 15)], [(20 + k * (k - 1)) / ((k + 5) * (k + 4)) for k in range(2, 15)]); v('valeurs', [k for k in range(0, 200) if pr(k) < F(1, 2)], [3, 4, 5, 6, 7, 8]); arr('r1', (11 - sqrt(41)) / 2, 2.3, 1); arr('r2', (11 + sqrt(41)) / 2, 8.7, 1)
v('7.2.3', quad(lambda x: x * mpmath.sin(x), 0, pi), pi); simp('g"', diff(X * sexp(X), X, 2) - (X + 2) * sexp(X)); h = lambda x: -1.5 * exp(2 * x) + 2.5; v('h', (h(0), D(h, .3)), (1, 2 * h(.3) - 5), 1e-6); v('5!', factorial(5), 120)
f = lambda u, i=0: log(3 * u * u + 1); arr('ln13', f(2), 2.56, 2); arr('ln49', f(4), 3.89, 2); gs = sln(3 * X**2 + 1) - X; simp('g\'', diff(gs, X) - (-3 * X**2 + 6 * X - 1) / (3 * X**2 + 1)); arr('rac', 1 - sqrt(6) / 3, .18, 2); arr('rac', 1 + sqrt(6) / 3, 1.82, 2); arr('g2', f(2) - 2, .56, 2); arr('g4', f(4) - 4, -.11, 2); arr('α', brentq(lambda x: f(x) - x, 2, 4), 3.78, 2); arr('lim', suite(2, f, 90), 3.78, 2)
A, B, C, E, n_ = (1, 2, -1), (0, 3, 2), (-2, 4, 0), (8, 2, -11), (5, 8, -1); v('7.4', all(P(n_, -22, K) for K in (A, B, C)), True); v('D', dot(n_, E) - 22, 45); H = proj(E, n_, -22); v('E', H, (5.5, -2, -10.5)); v('DE', no(V(E, H)), 3 * sqrt(10) / 2); v('vol', vol(A, B, C, E), 7.5); H = (-2/3, 10/3, 4/3); v('H', (dot(V(A, H), V(B, C)), no(V(A, H)), no(V(B, C)), H[0], H[1], H[2]), (0, sqrt(10), 3, -2/3, 3 + 1/3, 2 - 2/3))

# ---- 8. Antilles-Guyane, jour 1
v('8.1', (.2 * .85, (.35 - .17 - .03) / .75), (.17, .2)); arr('3/7', .15 / .35, .43, 2); v('EV', V2([0, 10, 16], [.2, .05, .75]), (12.5, 40.75)); v('S', (12 * 12.5, 12 * 40.75, 489 / 2500), (150, 489, .1956))
q = lambda t: 10/3 - 7/3 * exp(-.3 * t); v('8.2', (q(0), D(q, 2)), (1, 1 - .3 * q(2)), 1e-6); v('q=3', q(10 * log(7) / 3), 3); arr('6,5', 10 * log(7) / 3, 6.5, 1); f = lambda u, i: .7 * u + .75; v('u_n', [suite(1, f, k) for k in range(9)], [2.5 - 1.5 * .7**k for k in range(9)]); arr('7,59', -log(15) / log(.7), 7.59, 2); v('n', seuil(1, f, lambda u: u > 2.4), 8)
s2 = sqrt(2); S_, A, B, C = (-1, s2, -4), (2, s2, -1), (1, s2, 0), (2, 0, -1); v('8.3', (dot(V(S_, A), V(A, B)), dot(V(S_, A), V(A, C))), (0, 0)); v('d // P', dot((-1, s2, -1), (1, 0, -1)), 0); v('H', proj(S_, (1, 0, -1), 1), (-3, s2, -2)); v('SB', V(S_, B), (2, 0, 4))
f = lambda x: x * log(2 * x - 1); v('8.4', (f(1), D(f, 1)), (0, 2), 1e-6); fs = X * sln(2 * X - 1); simp('f"', diff(fs, X, 2) - 4 * (X - 1) / (2 * X - 1)**2); v('int', quad(lambda x: x * x / (2 * x - 1), 1, 2), 1 + log(3) / 8); aa = quad(lambda x: x * mpmath.log(2 * x - 1), 1, 2); v('A', aa, 15 / 8 * log(3) - 1); arr('A', aa, 1.06, 2); a_ = symbols('a', positive=True); simp('f_a"', diff(X * sln(a_ * X - 1), X, 2) - a_ * (a_ * X - 2) / (a_ * X - 1)**2)

# ---- 9. Métropole septembre, jour 1
v('9.1', (.6 * .95, .57 + .3), (.57, .87)); arr('0,7', .57 / .87, .7, 1); arr('95^200', .95**200, .000035, 6); arr('≥190', 1 - cdf(200, .95, 189), .6, 1); v('EV', (120 * .85, 120 * .85 * .15, 72, 80 * .9 * .1, 22.5 / 100), (102, 15.3, 80 * .9, 7.2, .225))
f = lambda u, i=0: 2 * u / (u + 3); v('u_n', [suite(1, f, k) for k in range(12)], [1 / (2 * 1.5**k - 1) for k in range(12)]); simp('f\'', diff(2 * X / (X + 3), X) - 6 / (X + 3)**2); v('seuil', seuil(1, f, lambda u: u <= 1e-3), 16); arr('15,3', log(500.5) / log(1.5), 15.3, 1)
A, B, C, E = (1, 2, 3), (2, 0, 1), (0, 1, 2), (0, 4, -1); v('9.3', (dot(V(C, E), V(A, B)), dot(V(C, E), V(A, C))), (0, 0)); v('M', dot((1, -2, 3), (2, 2, -1)) + 4, -1); v('E∈P1', P((1, -2, 3), 4, (1, 1, -1)), True); v('H', proj((2, 0, -2), (1, 2, -2), 3), (1, -2, 0))
f = lambda t: 4 * t * exp(-1.5 * t); v('9.4', [2 * D(f, a) + 3 * f(a) for a in (.5, 2)], [8 * exp(-1.5 * a) for a in (.5, 2)], 1e-6); v('max', (D(f, 2/3), f(2/3)), (0, 8 / (3 * e)), 1e-6)
for a, b, d in ((1, .89, 2), (3, .13, 2), (1.76, .502, 3), (1.77, .498, 3), (2, .40, 2)): arr('f', f(a), b, d)
I = quad(lambda t: 4 * t * mpmath.exp(-1.5 * t), 1, 3); v('I', I, 40/9 * exp(-1.5) - 88/9 * exp(-4.5)); arr('I', I, .883, 3); arr('m', I / 2, .44, 2)

# ---- 10. Amérique du Sud, jour 1
v('10.1', .69 * .068 + .26 * .075 + .05 * .24, .07842); arr('041', .038 / .92158, .041, 3); arr('56,7', log(.01) / log(.922), 56.7, 1); v('n', next(k for k in range(999) if 1 - .922**k >= .99), 57); v('V', (.078 * .922, .071916 / .01, 7.2 / 500), (.071916, 7.1916, .0144))
A, B, C, E = (3, -2, 2), (6, 1, 5), (6, -2, -1), (0, 4, -1); v('10.2', (dot(V(A, B), V(A, C)), dot(V(A, E), V(A, B)), dot(V(A, E), V(A, C)), dot(V(E, B), V(E, C))), (0, 0, 0, 54)); v('vol', (vol(A, B, C, E), aire(B, C, E), 81 / aire(B, C, E)), (27, 27, 3)); v('angle', acos(54 / (9 * 6 * s2)), pi / 4)
v('Δ', all(P((1, 1, 1), -3, (a + 1, 2 - 2 * a, a)) and P((1, 0, -1), -1, (a + 1, 2 - 2 * a, a)) for a in (0, 1, 5)), True); f = lambda x: -1.5 * exp(3 * (1 - x)) + 1.5; v('QCM4', (f(1), D(f, 1) + 3 * f(1)), (0, 4.5), 1e-6)
f = lambda x, i=0: x * (2 - log(x)); v('10.4', (f(e**2), f(e**3), f(e)), (0, -e**3, e)); arr('20,1', -e**3, -20.1, 1); arr('8,3', f(8.3), -.96, 2); arr('8,4', f(8.4), -1.08, 2); arr('0,43', f(.1), .43, 2); al = brentq(lambda x: f(x) + 1, e**2, e**3); v('lnα', log(al), 2 + 1 / al); v('L', suite(.1, f, 60), e, 1e-6)
v('int', quad(lambda x: x * mpmath.log(x), e**2, al), (al**2 * (2 * log(al) - 1) - 3 * e**4) / 4, 1e-7); v('aire', -quad(lambda x: x * (2 - mpmath.log(x)), e**2, al), (al * (2 - al) + e**4) / 4, 1e-7)

# ---- 11. Nouvelle-Calédonie, jour 1
A, B, C, E = (-3, 0, -1), (2, 2, 0), (-1, .5, 3), (-6, 0, -1); I_ = milieu(A, B); v('11.1', I_, (-.5, 1, -.5)); v('plan', (P((5, 2, 1), 1, I_), P((5, 2, 1), 1, C), P((5, 2, 1), 1, E)) == (True, True, False), True); H = proj(E, (5, 2, 1), 1); v('H', H, (-1, 2, 0)); v('DH', no(V(E, H)), sqrt(30)); s, r = 3/34, 15/34; v('point commun', (-1 + r, .5 + r, 3 - 7 * r), (-1 + 5 * s, 2 - 12 * s, -s)); v('CI', V(C, I_), (.5, .5, -3.5))
v('11.2', (comb(15, 3), 5 * comb(10, 2), .35 / .8, 6**4), (455, 225, 7/16, 1296)); v('N=3', bi(5, .2, 3), .0512); v('X', (10 * 5 * .2, 100 * 5 * .2 * .8), (10, 80)); m, w = V2(range(1, 7), [1/6] * 6); v('Y', (4 * m, 4 * w), (14, 35/3)); v('T', 80 + 35/3, 275/3); arr('0,23', 275 / 1200, .23, 2)
v('11.3', [suite(6, lambda u, i: 4 * u - 6, k) for k in range(6)], [2 + 4**(k + 1) for k in range(6)]); v('S_n', sum(.5**k for k in range(1, 11)), 1 - .5**10)
fs = 1 + sln(x) / x; simp('f\'', diff(fs, x) - (1 - sln(x)) / x**2); simp('f"', diff(fs, x, 2) - (2 * sln(x) - 3) / x**3); aa = quad(lambda x: x - 1 - mpmath.log(x) / x, 1, 2); v('A', aa, .5 - log(2)**2 / 2); arr('A', aa, .26, 2)

# ---- 12. Métropole septembre, jour 2
arr('12.1', bi(5, .6, 4) + bi(5, .6, 5), .34, 2); v('termes', (bi(5, .6, 4), .6**5), (.2592, .07776)); arr('10,05', log(.0001) / log(.4), 10.05, 2); v('n', next(k for k in range(1, 99) if 1 - .4**k > .9999), 11); v('G2', .5 * .7 + .5 * .4, .55); v('lim', .4 / .7, 4/7)
f = lambda x: (3 * x - 1) * exp(-x) + 2; fs = (3 * X - 1) * sexp(-X) + 2; simp('f\'', diff(fs, X) - (4 - 3 * X) * sexp(-X)); simp('f"', diff(fs, X, 2) - (3 * X - 7) * sexp(-X)); v('max', f(4/3), 3 * exp(-4/3) + 2); arr('max', f(4/3), 2.79, 2); arr('α', brentq(f, -3, 1), -.21, 2); v('aire', quad(lambda x: (3 * x - 1) * mpmath.exp(-x) + 2, 0, 2), 6 - 8 * exp(-2)); arr('aire', 6 - 8 * exp(-2), 4.92, 2); v('tangente', all(f(i / 50) <= 4 * i / 50 + 1 + 1e-12 for i in range(-300, 600)), True)
v('12.3.2', quad(lambda x: (2 * x + 1) * mpmath.cos(x), 0, pi), -4); v('12.3.3', [k / 100 for k in range(701, 1500) if log(2 * (k / 100)**2 - 6 * k / 100 - 56) >= log(4 * k / 100 - 8) - 1e-12][0], 8); g = lambda u, i: 3 * u / (5 * u + 3); v('v_n', 2 / suite(1, g, 5) - 2 / suite(1, g, 4), 10/3); arr('0,978', 1 - 500 / 22500, .978, 3)
R, S_, T_, A, n_ = (1, 0, 6), (1, 3, 2), (3.5, 7, 5), (-2.5, 8, 4.5), (-10, 4, 3); v('12.4', all(P(n_, -8, K) for K in (R, S_, T_)), True); v('A', dot(n_, A) - 8, 62.5); v('H', proj(A, n_, -8), (2.5, 6, 3)); v('rect', dot(V(S_, R), V(S_, T_)), 0); v('vol', vol(A, R, S_, T_), 625/24); v('aire', aire(R, S_, T_), 25 * sqrt(5) / 4)
M = lambda s: (-4.5 + s, 4 - 4 * s, 5.5 - 2 * s); v('AM²', [no(V(A, M(s)))**2 for s in (0, 1, -2)], [21 * s * s + 24 * s + 21 for s in (0, 1, -2)]); v('M', M(-4/7), (-71/14, 44/7, 93/14))
# ---- 13. Centres étrangers, jour 2
A, B, C, H = (1, 0, 3), (2, 1, -1), (1, 1, 1), (0, 2, 1); n_ = (4, 4, 2); v('13.1', all(P(n_, -10, K) for K in (A, B, C, H)), True); v('BAH', degrees(acos(dot(V(A, B), V(A, H)) / no(V(A, B)) / no(V(A, H)))), 45); v('S', (P(n_, -10 - dot(n_, (4, 6, 3)) + 10, (4, 6, 3)), no(V(H, (4, 6, 3)))) == (True, 6.0), True)
pr = .21 * .7 + .46**2 + .33 * .15; v('13.2', (.46**2, pr), (.2116, .4081)); arr('M∩R', .2116, .212, 3); arr('S|R', .33 * .15 / pr, .121, 3); arr('X≥50', 1 - cdf(100, .41, 49), .043, 3); v('V', 100 * .41 * .59, 24.19); arr('Y', 1 - 24.19 / 2400, .9899, 4)
f = lambda x: log(3 * x * x + 2 * x); g = lambda x: f(x) - x; al = brentq(g, 2, 10); arr('13.3 α', al, 4.05, 2); arr('g(2)', g(2), .77, 2); arr('g(4,045)', g(4.045), .001, 3); arr('g(4,05)', g(4.05), -.002, 3); a, b, k = 2, 10, 0
while b - a > .01: a, b, k = f(a), f(b), k + 1
v('algo', k, 9); arr('a9', a, 4.044, 3); arr('b9', b, 4.05, 3)
f = lambda x: (x * x - 3 * x + 2) * exp(-x); fs = (X**2 - 3 * X + 2) * sexp(-X); simp('13.4 E', diff(fs, X) + fs - (2 * X - 3) * sexp(-X)); simp('f\'', diff(fs, X) - (-X**2 + 5 * X - 5) * sexp(-X)); simp('f"', diff(fs, X, 2) - (X**2 - 7 * X + 10) * sexp(-X)); simp('ordonnée', fs - X * diff(fs, X) - (X**3 - 4 * X**2 + 2 * X + 2) * sexp(-X)); v('I', quad(lambda x: (x * x - 3 * x + 2) * mpmath.exp(-x), 0, 1), 1 - 1 / e)
p3 = lambda a: a**3 - 4 * a * a + 2 * a + 2; rr = [brentq(p3, a, b) for a, b in ((-2, 0), (.3, 2.3), (2.4, 9))]
for a, b in zip(rr, (-.48, 1.31, 3.17)): arr('racine', a, b, 2)
arr('T', f(rr[0]) / rr[0], -12.4, 1); arr('T', f(rr[1]) / rr[1], -.04, 2); arr('T', f(rr[2]) / rr[2], .03, 2); arr('P(a1)', p3((4 - sqrt(10)) / 3), 2.27, 2); arr('P(a2)', p3((4 + sqrt(10)) / 3), -2.42, 2)

# ---- 14. Asie, jour 2
f = lambda u, i=0: (u - 2) / (2 * u - 3); v('14.1', [suite(F(0), f, k) for k in range(8)], [F(2 * k, 2 * k + 1) for k in range(8)]); v('seuil', seuil(0, f, lambda u: not u < 1 - .0001), 5000); simp('f\'', diff((X - 2) / (2 * X - 3), X) - 1 / (2 * X - 3)**2)
arr('14.2', bi(16, .492, 5), .073, 3); arr('X≥6', 1 - cdf(16, .492, 5), .883, 3); v('E', 16 * .492, 7.872); f = lambda x: 3 * x * x - 2 * x**3; v('f(,8)', f(.8), .896); arr('f(,81)', f(.81), .905, 3); v('Y≥2', bi(3, .7, 2) + bi(3, .7, 3), f(.7))
A, B, C, E = (1, 2, 3), (-1, 3, 1), (2, 1, 6), (3, -2, -1); n_ = (1, 4, 1); v('14.3', all(P(n_, -12, K) for K in (A, B, C)), True); v('H', proj(E, n_, -12), (4, 2, 0)); v('cos', dot(V(A, B), V(A, C)) / no(V(A, B)) / no(V(A, C)), -3 * sqrt(11) / 11); v('aire', aire(A, B, C), 3 * s2 / 2); v('vol', vol(A, B, C, E), 3)
simp('14.4', diff((3 - X / 2)**5, X, 2) - 5 * (3 - X / 2)**3); v('jetons', (comb(32, 5), comb(28, 5), comb(32, 5) - comb(28, 5)), (201376, 98280, 103096)); v('P_B', (3/5 * .3) / (.1 + 3/5 * .3), 9/14); h = sexp(-X) * ssin(X); simp('E', diff(h, X) + h - sexp(-X) * scos(X))

# ---- 15. Polynésie, jour 2
v('15.1', (.4 * .3375, .6 * .5425, .135 + .3255), (.135, .3255, .4605)); arr('P_I(F)', .135 / .4605, .293, 3); arr('28,3', log(.01) / log(.85), 28.3, 1); v('n', next(k for k in range(999) if 1 - .85**k >= .99), 29); arr('X≥8', 1 - cdf(29, .15, 7), .059, 3); v('S', 1912.5 / 250**2, .0306)
f = lambda x, i=0: log(8 * x**3 - 1); g = lambda x: f(x) - x; simp('15.2', 24 * X**2 / (8 * X**3 - 1) - 24 * X**2 / ((2 * X - 1) * (4 * X**2 + 2 * X + 1))); arr('f(4)', f(4), 6.24, 2); arr('f(10)', f(10), 8.99, 2); arr('g(4)', g(4), 2.24, 2); arr('g(10)', g(10), -1.01, 2); arr('8,499', g(8.499), .0001, 4); arr('8,5', g(8.5), -.0006, 4); arr('u1', f(5), 6.9, 1); v('alpha', seuil(5, f, lambda u: not u < 8.499), 11); v('borne', suite(5, f, 300) < 8.5, True)
A, B, C, H, E = (-1, 1, 1), (1, -6, -1), (-5, 2, 3), (-2, 1, 0), (-3, -5, 1); n_ = (6, -2, 13); v('15.3', all(P(n_, -5, K) for K in (A, B, C, E)), True); v('perp', (dot(n_, (8, -2, -4)), dot(V(A, H), (1, 6, -1))), (0, 0)); v('AH', (no(V(A, H)), no(V(H, E)), aire(A, H, E)), (s2, sqrt(38), sqrt(19)))
simp('15.4', diff(X * sexp(X**2), X, 2) - 2 * X * (2 * X**2 + 3) * sexp(X**2)); v('groupes', comb(24, 8) * comb(16, 8), factorial(24) // factorial(8)**3); v('aire', quad(lambda x: -x * x + 3 * x, 0, 3), 4.5)

# ---- 16. Antilles-Guyane, jour 2
v('16.1', .96 * .94 + .04 * .35, .9164); arr('P_A2', .014 / .9164, .0153, 4); arr('X=4', bi(50, .04, 4), .09, 2); arr('X≥1', 1 - .96**50, .87, 2); v('V', (50 * .04 * .96, 1.92 / 25, .0768 / 25), (1.92, .0768, .003072)); v('lim', suite(.96, lambda p, i: .59 * p + .35, 200), 35/41); v('p2', .59 * .96 + .35, .9164)
A, B, C, E, H, L_ = (0, 0, 0), (4.5, 0, 0), (2.25, 3, 0), (1.5, 1, 3), (1.5, 1, 0), (-2.5, -2, 0); n_ = (4, 3, 3); v('16.2', (no(V(C, A)), no(V(C, B)), aire(A, B, C), vol(A, B, C, E)), (3.75, 3.75, 6.75, 6.75)); v('BCD', all(P(n_, -18, K) for K in (B, C, E)), True); v('DL', V(E, L_), (-4, -3, -3)); arr('LDH', degrees(acos(dot(V(E, L_), V(E, H)) / no(V(E, L_)) / no(V(E, H)))), 59.04, 2)
v('16.3', exp(-2 * log(2)), .25); fs = 2 * X - sexp(3 * X); simp('E2', diff(fs, X) - 3 * fs - 2 + 6 * X)
f = lambda x: 1 - x + 2 * (1 + log(x)) / x; arr('16.4 zéro', brentq(f, .2, 1), .3, 1); arr('zéro', brentq(f, 1, 3), 2.5, 1); fs = 1 - X + (1 + sln(X)) / X; simp('f1\'', diff(fs, X) + 1 + sln(X) / X**2); simp('f1"', diff(fs, X, 2) - (2 * sln(X) - 1) / X**3); d = lambda x: -1 - log(x) / x**2; v('min', d(sqrt(e)), -1 - 1 / (2 * e)); arr('α', brentq(d, .4, 1.6), .653, 3); u = .5
while d(u) > 0: u += .01
arr('prog', u, .66, 2); kk = (e - 1)**2 / 3; arr('k', kk, .98, 2); v('moyenne', quad(lambda x: 1 - x + kk * (1 + mpmath.log(x)) / x, 1, e), 0)

# ---- 17. Amérique du Sud, jour 2
Z = [10 * a + b for a in range(10) for b in range(10) if a != b]; v('17.1', (len(Z), sum(z // 10 <= 5 and z % 10 <= 5 for z in Z), sum(max(z // 10, z % 10) >= 8 for z in Z)), (90, 30, 34)); v('E(Z)', V2(Z, [1/90] * 90)[0], 49.5); arr('V(Z)', V2(Z, [1/90] * 90)[1], 815, 0); v('X=2', bi(5, 1/3, 2), 80/243); arr('X=2', 80/243, .329, 3); arr('11,4', log(.01) / log(2/3), 11.4, 1); v('n', next(k for k in range(1, 99) if 1 - (2/3)**k >= .99), 12); v('BT', 815 / 1600, .509375)
f = lambda u, i=0: log(3 + exp(u)); v('17.2', [suite(0, f, k) for k in range(6)], [log(1 + 3 * k) for k in range(6)]); f = lambda u, i=0: log(3 + exp(u)) - 1; v('u2', suite(0, f, 2), log(3 + 4 / e) - 1); arr('u1', f(0), .39, 2); arr('f(1)', f(1), .74, 2); v('ℓ', suite(0, f, 200), log(3 / (e - 1)))
f = lambda t: 800 / (1 + 7 * exp(-.3 * t)); K = Q(3, 10); fs = 800 / (1 + 7 * sexp(-K * X)); simp('17.3', diff(fs, X) - 1680 * sexp(-K * X) / (1 + 7 * sexp(-K * X))**2); simp('f"', diff(fs, X, 2) - 504 * sexp(-K * X) * (7 * sexp(-K * X) - 1) / (1 + 7 * sexp(-K * X))**3); v('f=500', f((log(35) - log(3)) / .3), 500); arr('8,2', (log(35) - log(3)) / .3, 8.2, 1); aa = quad(lambda t: 800 / (1 + 7 * mpmath.exp(-.3 * t)), 0, 10); v('int', aa, 8000/3 * log((exp(3) + 7) / 8), 1e-6); arr('moy', aa / 10, 325, 0); arr('6,5', 10/3 * log(7), 6.5, 1)
v('17.4', vol((6, 6, 0), (6, 3, 0), (3, 6, 0), (6, 6, 6)), 9); v('K', P((1, -2, 3), 4, (5, 3, -1)), True); v('RS', V((2, -1, 3), (4, 2, 2)), (2, 3, -1)); v('D//Q', (dot((2, -1, 3), (2, 7, 1)), dot((2, -1, 3), (-4, 6, 3)) - 5), (0, -10)); M_, N_, P_ = (0, 1, 2), (3, 0, 2), (3, 1, 0); arr('MNP', degrees(acos(dot(V(N_, M_), V(N_, P_)) / no(V(N_, M_)) / no(V(N_, P_)))), 81.9, 1)

# ---- 18. Nouvelle-Calédonie, jour 2
v('18.1', (.6 * .18, .12 - .108, .012 / .4, .18 / .03), (.108, .012, .03, 6)); arr('X≥2', 1 - cdf(20, .12, 1), .711, 3); arr('54,04', log(.001) / log(.88), 54.04, 2); v('n', next(k for k in range(1, 99) if 1 - .88**k >= .999), 55); v('C', (sqrt(10000), 10000 / 200**2), (100, .25))
A, B, E_, D_ = (1, 0, 1), (2, 2, 3), (3, 2, 1), (1, 1, 3); l = lambda t: (4 * t - 3, 5 * t - 5, t + 1); v('18.2', l(1), (1, 0, 2)); v('F', l(1.5), (3, 2.5, 2.5)); v('ABDE', all(P((2, -2, 1), -3, K) for K in (A, B, D_, E_)), True); O_, H = (1.5, 1.5, 1.5), (1.5, 1, 2); v('H', (no(V(O_, H)), dot(V(O_, H), V(A, B))), (s2 / 2, 0)); v('mil', milieu(A, B), H)
from itertools import permutations
v('18.3', len(set(permutations('AABCDE'))), 360); f = 20 * (1 - sexp(-X / 5)); simp('E', diff(f, X) + f / 5 - 4); v('u', suite(0, lambda u, i: .75 * u + 2, 200), 8); v('I', [quad(lambda x: x * mpmath.cos(x), -a, a) for a in (1, 2.5)], (0, 0))
f = lambda x: log(1 + exp(x)); fs = sln(1 + sexp(X)); simp('18.4', diff(fs, X, 2) - sexp(X) / (1 + sexp(X))**2); arr('f(-4,6)', f(-4.6), .010002, 6); arr('f(-4,7)', f(-4.7), .0091, 4); x_, y_ = 0, log(2)
while y_ >= .01: x_ = x_ - .1; y_ = f(x_)
v('seuil', x_, -4.7); v('affiché', str(x_), '-4.699999999999999')
print(f'{ok + ko} vérifications : {ok} justes, {ko} écarts')
