"""Générateurs de séries pour la 1re spécialité (complète series.py)."""
from series import gen, GEN, F, fr, poly2, aff, _s, nz, sq, f as nb
import math
def q_(x):
    x = F(x); return fr(x) if x >= 0 else '-' + fr(-x)
def rec(a, b): return aff(a, b, 'u_n')

@gen('suite_rec')
def _(r):
    while True:
        a, b, u = r.choice([-3, -2, -1, 2, 3, 4, 5]), nz(r, -9, 9), nz(r, -5, 8); L = [u]
        for _ in range(3): L.append(a * L[-1] + b)
        if len(set(L)) == 4 and max(map(abs, L)) < 700: break
    return f'§$u_0 = {u}$ et $u_{{n+1}} = {rec(a, b)}$', f'§$u_1 = {nb(L[1])}$, $u_2 = {nb(L[2])}$, $u_3 = {nb(L[3])}$'
@gen('suite_var')
def _(r):
    k = r.randint(0, 3)
    if k == 0:
        a, b = nz(r, -9, 9), nz(r, -9, 9); return f'u_n = {aff(a, b, "n")}', f'§$u_{{n+1}} - u_n = {a}$ : suite strictement {"croissante" if a > 0 else "décroissante"}.'
    if k in (1, 2):
        s = r.choice([1, -1]); a, b, c = s * r.randint(1, 4), s * r.randint(0, 6), r.randint(-9, 9); d = aff(2 * a, a + b, 'n')
        return f'u_n = {poly2(a, b, c, "n")}', f'§$u_{{n+1}} - u_n = {d} {">" if s > 0 else "<"} 0$ : suite strictement {"croissante" if s > 0 else "décroissante"}.'
    a, b, c = nz(r, -8, 8), r.randint(1, 5), r.randint(-6, 6)
    fr_ = f'\\dfrac{{{abs(a)}}}{{n + {b}}}'
    return f'u_n = {str(c) + (" + " if a > 0 else " - ") if c else ("" if a > 0 else "-")}{fr_}', f'§$u_{{n+1}} - u_n = {"-" if a > 0 else ""}\\dfrac{{{abs(a)}}}{{(n + {b})(n + {b+1})}} {"<" if a > 0 else ">"} 0$ : suite strictement {"décroissante" if a > 0 else "croissante"}.'
@gen('ari_terme')
def _(r):
    p = r.choice([0, 0, 1, r.randint(2, 9)]); u, R = r.randint(-15, 20), nz(r, -9, 9)
    return f'§$u_{{{p}}} = {u}$ et $r = {R}$', f'u_n = {_s(u - p * R, "", True)}{_s(R, "n", u == p * R)}'
@gen('ari_deux')
def _(r):
    while True:
        p, k, R, u0 = r.randint(1, 6), r.randint(2, 9), F(nz(r, -14, 14), r.choice([1, 1, 2])), r.randint(-20, 20); a, b = u0 + p * R, u0 + (p + k) * R
        if a.denominator == 1 and b.denominator == 1: return f'§$u_{{{p}}} = {a}$ et $u_{{{p+k}}} = {b}$', f'§$r = {q_(R)}$ et $u_0 = {u0}$'
@gen('ari_somme')
def _(r):
    a, R, n_ = r.randint(1, 20), r.choice([2, 3, 4, 5, 6, 7, 10, -2, -3, -4]), r.choice([10, 12, 15, 16, 20, 21, 25, 30, 40])
    b = a + (n_ - 1) * R; w = lambda x: nb(x) if x >= 0 else f'({nb(x)})'
    return f'{a} + {w(a + R)} + {w(a + 2*R)} + \\dots + {w(b)}', f'§{n_} termes : ${n_} \\times \\dfrac{{{a} + {w(b)}}}{{2}} = {nb(F(n_ * (a + b), 2).numerator)}$' if n_ * (a + b) % 2 == 0 else None
def puis(q): return f'{q}' if q.denominator == 1 and q > 0 else f'\\left({q_(q)}\\right)' if q.denominator > 1 else f'({q})'
@gen('geo_terme')
def _(r):
    q = r.choice([F(2), F(3), F(-2), F(5), F(10), F(-1), F(1, 2), F(1, 3), F(-3)]); u = r.randint(1, 9) * r.choice([1, 1, -1]) if q.denominator == 1 else r.choice([16, 32, 48, 80]) if q == F(1, 2) else r.choice([81, 162, 243])
    return f'§$u_0 = {u}$ et $q = {q_(q)}$', f'§$u_n = {u} \\times {puis(q)}^n$ et $u_4 = {nb((u * q**4).numerator)}$'
@gen('geo_somme')
def _(r):
    q, a = r.choice([2, 2, 3, 4, 5, 10]), r.randint(1, 9); n_ = r.randint(6, 10) if q == 2 else r.randint(5, 7) if q == 3 else r.randint(4, 6) if q == 10 else 5
    return f'{a} + {nb(a*q)} + {nb(a*q*q)} + \\dots + {nb(a*q**(n_-1))}', f'§{n_} termes : ${str(a) + " " + chr(92) + "times " if a > 1 else ""}\\dfrac{{{q}^{{{n_}}} - 1}}{{{q} - 1}} = {nb(a*(q**n_-1)//(q-1))}$'
@gen('ari_ou_geo')
def _(r):
    k = r.randint(0, 6); a, b, q = r.randint(2, 9), nz(r, -9, 9), r.choice([2, 3, 4, 5])
    if k == 0: return f'u_n = {aff(-a if b < 0 else a, b, "n")}', f'§Arithmétique de raison ${-a if b < 0 else a}$.'
    if k == 1: return f'u_n = {a} \\times {q}^n', f'§Géométrique de raison ${q}$.'
    if k == 2: return f'§$u_0 = {a}$ et $u_{{n+1}} = {aff(1, b, "u_n")}$', f'§Arithmétique de raison ${b}$.'
    if k == 3: return f'§$u_0 = {a}$ et $u_{{n+1}} = -{q}u_n$', f'§Géométrique de raison $-{q}$.'
    if k == 4: return f'u_n = \\dfrac{{{a}}}{{{q}^n}}', f'§Géométrique de raison $\\dfrac{{1}}{{{q}}}$.'
    if k == 5: L = [aff(1, b, 'n^2').replace('n^2', 'n^2') and poly2(1, 0, b, 'n').replace(' ', ' ')]; v = [i * i + b for i in range(3)]; return f'u_n = {L[0]}', f'§Ni l’une ni l’autre : $u_0 = {v[0]}$, $u_1 = {v[1]}$ et $u_2 = {v[2]}$.'
    u = [a, 2 * a + q, 2 * (2 * a + q) + q]; return f'§$u_0 = {a}$ et $u_{{n+1}} = 2u_n + {q}$', f'§Ni l’une ni l’autre : $u_1 = {u[1]}$ et $u_2 = {u[2]}$.'
def fac(a, u, v=None):
    """a(x-u)(x-v) ou a(x-u)^2 en LaTeX, entiers"""
    p = lambda t: 'x' if t == 0 else f'({aff(1, -t)})'
    c = '' if a == 1 else '-' if a == -1 else str(a)
    return c + (p(u) + '^2' if v is None or u == v else (p(u) + p(v) if u == 0 or v != 0 else p(v) + p(u)))
@gen('canonique')
def _(r):
    a, al, be = r.choice([1, 1, 1, 1, -1, 2, 3, -2]), nz(r, -7, 7), r.randint(-9, 9)
    return poly2(a, -2*a*al, a*al*al + be), fac(a, al) + _s(be, '')
@gen('fac_sp')
def _(r):
    while True:
        u, v = nz(r, -9, 9), nz(r, -9, 9)
        if u != v and u + v: return poly2(1, -u - v, u * v), fac(1, max(u, v), min(u, v))
def ens(*v): return '\\{' + ' \\,;\\, '.join(v) + '\\}' if not any('dfrac' in t for t in v) else '\\left\\{' + ' \\,;\\, '.join(v) + '\\right\\}'
def solens(x1, x2, a, s):
    """solution de a(x-x1)(x-x2) s 0"""
    large = 'q' in s; pos = '>' in s or 'geq' in s; ext = pos == (a > 0); A, B = q_(x1), q_(x2); fr2 = 'dfrac' in A + B
    l, m = ('\\left', '\\right') if fr2 else ('', '')
    if ext: return f'{l}]-\\infty \\,;\\, {A}{m}{"]" if large else "["} \\,\\cup\\, {l}{"[" if large else "]"}{B} \\,;\\, +\\infty{m}['
    return f'{l}{"[" if large else "]"}{A} \\,;\\, {B}{m}{"]" if large else "["}'
SG = ['<', '>', '\\leqslant', '\\geqslant']
@gen('signe_fac')
def _(r):
    while True:
        a, u, v, s = r.choice([1, 1, 2, -1, -2, 3, -3]), r.randint(-7, 7), r.randint(-7, 7), r.choice(SG)
        if u < v: return f'{fac(a, u, v)} {s} 0', 'S = ' + solens(F(u), F(v), a, s)
def tri2(r):
    """trinôme à racines rationnelles : a, b, c, x1 < x2"""
    while True:
        d = r.choice([1, 1, 1, 2, 3]); m = r.choice([1, 1, 1, -1, 2]) ; p, q = nz(r, -7, 7), nz(r, -6, 6); x1, x2 = sorted([F(p, d), F(q)])
        a, b, c = m * d, -m * (p + d * q), m * p * q
        if x1 != x2 and math.gcd(p, d) == 1 and max(abs(b), abs(c)) < 45 and abs(a) < 5 and b: return a, b, c, x1, x2
@gen('eq2')
def _(r):
    k = r.random()
    if k < .18:
        while True:
            a, b, c = r.choice([1, 1, 2, 3, -1]), nz(r, -7, 7), nz(r, -9, 9); D = b*b - 4*a*c
            if D < 0: return poly2(a, b, c) + ' = 0', f'§$\\Delta = {D} < 0$ ; $S = \\varnothing$'
    if k < .3:
        a, u = r.choice([1, 1, 4, 9, 2]), nz(r, -6, 6); t = {1: 1, 4: 2, 9: 3, 2: 1}[a]
        if t == 1: return poly2(a, -2*a*u, a*u*u) + ' = 0', f'§$\\Delta = 0$ ; $S = \\{{{u}\\}}$'
        w = r.choice([1, -1, 5]); return poly2(a, -2*t*w, w*w) + ' = 0', f'§$\\Delta = 0$ ; $S = {ens(q_(F(w, t)))}$'
    if k < .5:
        while True:
            h, m = r.randint(-5, 5), r.choice([2, 3, 5, 6, 7])
            b, c = -2*h, h*h - m
            if h and c: break
        return poly2(1, b, c) + ' = 0', f'§$\\Delta = {b*b-4*c}$ ; $S = \\{{{h} - \\sqrt{{{m}}} \\,;\\, {h} + \\sqrt{{{m}}}\\}}$'
    a, b, c, u, v = tri2(r); return poly2(a, b, c) + ' = 0', f'§$\\Delta = {b*b-4*a*c}$ ; $S = {ens(q_(u), q_(v))}$'
@gen('ineq2')
def _(r):
    s = r.choice(SG)
    if r.random() < .2:
        while True:
            a, b, c = r.choice([1, -1, 2]), nz(r, -5, 5), nz(r, -9, 9); D = b*b - 4*a*c
            if D < 0: vrai = ('>' in s or 'geq' in s) == (a > 0); return f'{poly2(a, b, c)} {s} 0', f'§$\\Delta = {D} < 0$ ; $S = {"" + chr(92) + "mathbb{R}" if vrai else chr(92) + "varnothing"}$'
    a, b, c, u, v = tri2(r); return f'{poly2(a, b, c)} {s} 0', f'§Racines ${q_(u)}$ et ${q_(v)}$ ; $S = {solens(u, v, a, s)}$'
def fa(a): return f'({a})' if a < 0 else str(a)
def dte(m, p): return 'y = ' + (aff(m, p) if m else str(p) if not isinstance(p, F) else q_(p))
@gen('nb_derive')
def _(r):
    A, B, C, a = r.choice([1, 1, 1, 2, 3, -1]), r.randint(-6, 6), r.randint(-5, 9), nz(r, -3, 5); d = 2*A*a + B
    return f'§$f(x) = {poly2(A, B, C)}$ et $a = {a}$', f'§Taux : ${(str(d) if d else "") + _s(A, "h", not d)}$ ; $f\'({a}) = {d}$'
@gen('eq_tangente')
def _(r):
    a, y, m = r.randint(-5, 6), r.randint(-9, 9), nz(r, -5, 6)
    return f'§$a = {a}$, $f({a}) = {y}$ et $f\'({a}) = {m}$', dte(m, y - m*a)
def pol(c, v='x'):
    """c : coefficients par degré décroissant"""
    s, d = '', len(c) - 1
    for i, a in enumerate(c):
        k = d - i; s += _s(a, f'{v}^{k}' if k > 1 else v if k else '', not s)
    return s or '0'
def dpol(c): return [a * (len(c) - 1 - i) for i, a in enumerate(c[:-1])]
def mpol(a, b):
    o = [0] * (len(a) + len(b) - 1)
    for i, x in enumerate(a):
        for j, y in enumerate(b): o[i + j] += x * y
    return o
@gen('der_poly')
def _(r):
    n_ = r.choice([2, 3, 3, 4]); c = [nz(r, -5, 6)] + [r.randint(-9, 9) for _ in range(n_)]; return f'f(x) = {pol(c)}', f"f'(x) = {pol(dpol(c))}"
@gen('der_prod')
def _(r):
    a = [nz(r, -4, 5), nz(r, -7, 7)]; b = r.choice([[nz(r, 1, 4), nz(r, -7, 7)], [1, 0, nz(r, -6, 6)], [nz(r, 1, 3), nz(r, -5, 5), 0]])
    return f'f(x) = ({pol(a)})({pol(b)})', f"f'(x) = {pol(dpol(mpol(a, b)))}"
@gen('der_quot')
def _(r):
    while True:
        u = r.choice([[0, nz(r, -5, 7), r.randint(-7, 7)], [1, 0, r.randint(-5, 5)]]); v = [nz(r, 1, 4), nz(r, -7, 7)]
        while u[0] == 0: u = u[1:]
        p, q = mpol(dpol(u), v), mpol(u, dpol(v)); L = max(len(p), len(q)); N = [a - b for a, b in zip([0]*(L-len(p)) + p, [0]*(L-len(q)) + q)]
        while len(N) > 1 and N[0] == 0: N = N[1:]
        if any(N) and (len(u) > 2 or u[0]*v[1] - u[1]*v[0]):
            t = pol(N); neg = len(N) == 1 and N[0] < 0
            return f'f(x) = \\dfrac{{{pol(u)}}}{{{pol(v)}}}', f"f'(x) = {'-' if neg else ''}\\dfrac{{{str(-N[0]) if neg else t}}}{{({pol(v)})^2}}"
@gen('der_tan')
def _(r):
    c = r.choice([[1, r.randint(-6, 6), r.randint(-5, 9)], [nz(r, -3, 3), r.randint(-6, 6), r.randint(-5, 5)], [1, 0, r.randint(-6, 6), r.randint(-4, 4)]]); a = r.choice([-2, -1, 0, 1, 2, 3])
    ev = lambda c: sum(k * a**(len(c)-1-i) for i, k in enumerate(c)); y, m = ev(c), ev(dpol(c))
    return f'§$f(x) = {pol(c)}$ et $a = {a}$', f"§$f({a}) = {y}$ et $f'({a}) = {m}$ : ${dte(m, y - m*a)}$"
@gen('var_cub')
def _(r):
    while True:
        s, u, v, d = r.choice([1, 1, -1]), r.randint(-4, 3), r.randint(-2, 5), r.randint(-5, 9)
        if u < v and (u + v) % 2 == 0: break
    c = [s, -3*s*(u+v)//2, 3*s*u*v, d]; ev = lambda x: ((c[0]*x + c[1])*x + c[2])*x + c[3]
    A, B = (ev(u), ev(v)); m = lambda a: 'maximum' if a else 'minimum'; k = '3' if s > 0 else '-3'; w = ('croissante', 'décroissante') if s > 0 else ('décroissante', 'croissante')
    return f'f(x) = {pol(c)}', f"§$f'(x) = {fac(3*s, u, v)}$. $f$ est {w[0]} sur $]-\\infty \\,;\\, {u}]$, {w[1]} sur $[{u} \\,;\\, {v}]$ et {w[0]} sur $[{v} \\,;\\, +\\infty[$. {m(s>0).capitalize()} local : $f({u}) = {A}$ ; {m(s<0)} local : $f({v}) = {B}$."
@gen('parite')
def _(r):
    k = r.randint(0, 6); a, b, c = nz(r, -5, 6), nz(r, -7, 7), nz(r, -9, 9)
    if k == 0: return f'f(x) = {pol([a, 0, b, 0, c])}', '§Paire.'
    if k == 1: return f'f(x) = {pol([a, 0, b, 0])}', '§Impaire.'
    if k == 2: return f'f(x) = {pol([a, 0, c])}', '§Paire.'
    if k == 3: return f'f(x) = \\dfrac{{{pol([abs(a), 0])}}}{{x^2 + {abs(b)}}}', '§Impaire.'
    if k == 4: return f'f(x) = \\dfrac{{{abs(a)}}}{{x^2 + {abs(b)}}}', '§Paire.'
    if k == 5: return f'f(x) = {pol([a, b, 0])}', f'§Ni l’une ni l’autre : $f(1) = {a+b}$ et $f(-1) = {a-b}$.'
    return f'f(x) = {pol([a, 0, 0, c])}', f'§Ni l’une ni l’autre : $f(1) = {a+c}$ et $f(-1) = {c-a}$.'
def E_(a, v=''): return '\\mathrm{e}' if (a == '1') else f'\\mathrm{{e}}^{{{a}}}'
@gen('exp_simp')
def _(r):
    k = r.randint(0, 6); a, b, c = nz(r, -7, 9), nz(r, -7, 9), nz(r, -6, 6)
    if a == 1: a = 2
    if k == 0: return f'{E_(str(a))} \\times {E_(str(b))}', f'\\mathrm{{e}}^{{{a+b}}}' if a + b not in (0, 1) else ('\\mathrm{e}^0 = 1' if a + b == 0 else '\\mathrm{e}^1 = \\mathrm{e}')
    if k == 1: return f'\\dfrac{{{E_(str(a))}}}{{{E_(str(b))}}}', f'\\mathrm{{e}}^{{{a-b}}}' if a - b not in (0, 1) else ('\\mathrm{e}^0 = 1' if a == b else '\\mathrm{e}^1 = \\mathrm{e}')
    if k == 2: n_ = r.choice([2, 3, 4, 5]); return f'\\left(\\mathrm{{e}}^{{{a}}}\\right)^{{{n_}}}', f'\\mathrm{{e}}^{{{a*n_}}}'
    if k == 3: m, n_ = r.randint(1, 5), r.randint(1, 5); return f'\\mathrm{{e}}^{{{aff(m, b)}}} \\times \\mathrm{{e}}^{{{aff(n_, c)}}}', f'\\mathrm{{e}}^{{{aff(m+n_, b+c)}}}'
    if k == 4: m, n_ = r.randint(3, 6), r.randint(1, 2); return f'\\dfrac{{\\mathrm{{e}}^{{{aff(m, b)}}}}}{{\\mathrm{{e}}^{{{aff(n_, c)}}}}}', f'\\mathrm{{e}}^{{{aff(m-n_, b-c)}}}'
    if k == 5: m, n_ = r.choice([-1, 2, 3, -2]), r.choice([2, 3]); return f'\\left(\\mathrm{{e}}^{{{aff(m, 0)}}}\\right)^{n_} \\times \\mathrm{{e}}^{{{aff(1, b)}}}', f'\\mathrm{{e}}^{{{aff(m*n_+1, b)}}}'
    return f'\\dfrac{{1}}{{\\mathrm{{e}}^{{{a}}}}}', f'\\mathrm{{e}}^{{{-a}}}'
@gen('exp_eq')
def _(r):
    k = r.randint(0, 5); a = r.choice([2, 3, 4, 5, -1, -2]); x = nz(r, -5, 6); b = -a * x
    if k == 0: return f'\\mathrm{{e}}^{{{aff(a, b)}}} = 1', f'S = \\{{{x}\\}}'
    if k == 1: return f'\\mathrm{{e}}^{{{aff(a, b+1)}}} = \\mathrm{{e}}', f'S = \\{{{x}\\}}'
    if k == 2: c = nz(r, -4, 4); c = c if c != a else a + 1 ; c = c or 1; return (f'\\mathrm{{e}}^{{{aff(a, 0)}}} = \\mathrm{{e}}^{{{aff(c, (a-c)*x)}}}', f'S = \\{{{x}\\}}') if a != c else None
    if k == 3: s = r.choice(SG); return f'\\mathrm{{e}}^{{{aff(a, b)}}} {s} 1', 'S = ' + demi(x, s, a)
    if k == 4: s = r.choice(SG); d = nz(r, 2, 7); return f'\\mathrm{{e}}^{{{aff(a, b+d)}}} {s} \\mathrm{{e}}^{{{d}}}', 'S = ' + demi(x, s, a)
    n_ = r.randint(1, 9); return (f'\\mathrm{{e}}^{{{aff(a, b)}}} = -{n_}', '§$S = \\varnothing$ (une exponentielle est strictement positive)')
def demi(x, s, a):
    g = '>' in s or 'geq' in s; L_ = 'q' in s
    return f'{"[" if L_ else "]"}{x} \\,;\\, +\\infty[' if g == (a > 0) else f']-\\infty \\,;\\, {x}{"]" if L_ else "["}'
@gen('exp_der')
def _(r):
    k = r.randint(0, 4); a, b, c = nz(r, -5, 7), nz(r, -7, 7), nz(r, -5, 5); c = c if c != 1 else 2
    ex = lambda t: f'\\mathrm{{e}}^{{{aff(t, 0)}}}'
    if k == 0: return f'f(x) = {_s(a, ex(c), True)}', f"f'(x) = {_s(a*c, ex(c), True)}"
    if k == 1: return f'f(x) = ({aff(a, b)})\\mathrm{{e}}^x', f"f'(x) = " + (f'({aff(a, a+b)})' if a + b else aff(a, 0)) + '\\mathrm{e}^x'
    if k == 2: return f'f(x) = {_s(a, ex(1), True)}{_s(b, "x")}{_s(c, "")}', f"f'(x) = {_s(a, ex(1), True)}{_s(b, '')}"
    if k == 3: return f'f(x) = ({poly2(1, b, c)})\\mathrm{{e}}^x', f"f'(x) = ({poly2(1, b+2, b+c)})\\mathrm{{e}}^x"
    return f'f(x) = {ex(c)}{_s(a, "x^2")}', f"f'(x) = {_s(c, ex(c), True)}{_s(2*a, 'x')}"
def pis(q):
    q = F(q)
    if q == 0: return '0'
    s = '-' if q < 0 else ''; q = abs(q); h = ('' if q.numerator == 1 else str(q.numerator)) + '\\pi'
    return s + (h if q.denominator == 1 else f'\\dfrac{{{h}}}{{{q.denominator}}}')
@gen('rad_conv')
def _(r):
    if r.random() < .5: d = r.choice([15, 20, 36, 40, 45, 50, 75, 80, 108, 135, 150, 160, 240, 270, 300, 315, 330]); return f'{d}^\\circ', f'§${pis(F(d, 180))}$ rad'
    q = r.choice([F(a, b) for b in (3, 4, 5, 6, 9, 10, 12) for a in range(1, 2*b) if math.gcd(a, b) == 1]); return f'§${pis(q)}$ rad', f'{int(q*180)}^\\circ'
RM = {0: '0', 1: '\\dfrac{1}{2}', 2: '\\dfrac{\\sqrt{2}}{2}', 3: '\\dfrac{\\sqrt{3}}{2}', 4: '1'}
def vr(d, f):
    v = math.cos(math.radians(d)) if f == 'cos' else math.sin(math.radians(d)); k = round(4 * v * v); return ('-' if v < -1e-9 else '') + RM[k]
@gen('trig_val')
def _(r):
    d = r.choice([a for a in range(-330, 780, 15) if (a % 30 == 0 or a % 45 == 0) and a not in (0, 30, 45, 60, 90)]); f = r.choice(['cos', 'sin']); t = pis(F(d, 180))
    return f'\\{f}\\left({t}\\right)' if 'dfrac' in t or d < 0 else f'\\{f}({t})', vr(d, f)
def cp(x, y): return f'({x} \\,;\\, {y})'
@gen('ps_coord')
def _(r):
    a, b, c, d = (r.randint(-7, 8) for _ in range(4))
    if (a, b) == (0, 0) or (c, d) == (0, 0): a, d = 3, 2
    return f'§$\\vec{{u}}{cp(a, b)}$ et $\\vec{{v}}{cp(c, d)}$', str(a*c + b*d)
@gen('ps_trois')
def _(r):
    while True:
        a, b, c = r.randint(2, 12), r.randint(2, 12), r.randint(2, 14)
        if a + b > c and abs(a - b) < c: break
    return f'§$AB = {a}$, $AC = {b}$ et $BC = {c}$', f'\\dfrac{{1}}{{2}}({a*a} + {b*b} - {c*c}) = {fr(F(a*a+b*b-c*c, 2)) if a*a+b*b >= c*c else "-" + fr(F(c*c-a*a-b*b, 2))}'
@gen('ps_norme')
def _(r):
    a, b = r.randint(1, 8), r.randint(1, 8); p = r.randint(-a*b + 1, a*b - 1) if a*b > 1 else 0; N = lambda t: f'\\left\\lVert\\vec{{{t}}}\\right\\rVert'
    return f'§${N("u")} = {a}$, ${N("v")} = {b}$ et $\\vec{{u}} \\cdot \\vec{{v}} = {p}$', f'§${a*a+b*b+2*p}$ et ${a*a+b*b-2*p}$'
def eqd(a, b, c):
    s = _s(a, 'x', True) if a else ''; s += _s(b, 'y', not s); return s + _s(c, '') + ' = 0'
@gen('normal_eq')
def _(r):
    a, b, x, y = nz(r, -6, 7), nz(r, -6, 7), r.randint(-6, 6), r.randint(-6, 6)
    return f'§$A{cp(x, y)}$ et $\\vec{{n}}{cp(a, b)}$', eqd(a, b, -a*x - b*y)
@gen('cercle_can')
def _(r):
    a, b, R2 = r.randint(-6, 6), r.randint(-6, 6), r.choice([1, 4, 9, 16, 25, 36, 2, 3, 5, 7, 10])
    if a == b == 0: a = 3
    e = 'x^2 + y^2' + _s(-2*a, 'x') + _s(-2*b, 'y') + _s(a*a + b*b - R2, '') + ' = 0'; k = int(R2 ** .5)
    return e, f'§Centre ${cp(a, b)}$, rayon ${k if k*k == R2 else chr(92) + "sqrt{" + str(R2) + "}"}$'
@gen('projete')
def _(r):
    while True:
        a, b, k = nz(r, -3, 4), nz(r, -3, 3), nz(r, -2, 2); hx, hy = r.randint(-5, 5), r.randint(-5, 5)
        if math.gcd(a, b) == 1: break
    return f'§$d$ : ${eqd(a, b, -a*hx - b*hy)}$ et $C{cp(hx + k*a, hy + k*b)}$', f'H{cp(hx, hy)}'
def dc(q):
    """Fraction décimale -> écriture française."""
    from decimal import Decimal
    q = F(q); d = Decimal(q.numerator) / Decimal(q.denominator); s = format(d.normalize(), 'f'); return s.replace('.', '{,}')
@gen('pr_totale')
def _(r):
    a, b, c = r.randint(1, 9), r.randint(1, 9), r.randint(1, 9)
    if b == c: c = b % 9 + 1
    p, q, s = F(a, 10), F(b, 10), F(c, 10)
    return f'§$P(A) = {dc(p)}$, $P_A(B) = {dc(q)}$ et $P_{{\\overline{{A}}}}(B) = {dc(s)}$', f'{dc(p)} \\times {dc(q)} + {dc(1-p)} \\times {dc(s)} = {dc(p*q+(1-p)*s)}'
@gen('pr_indep')
def _(r):
    a, b = F(r.randint(1, 9), 10), F(r.randint(1, 9), 10); v = a * b; ok = r.random() < .5; i = v
    if not ok:
        i = v + r.choice([-1, 1]) * F(r.randint(1, 4), 100)
        if i <= 0 or i >= min(a, b) or a + b - i > 1: return None
    return f'§$P(A) = {dc(a)}$, $P(B) = {dc(b)}$ et $P(A \\cap B) = {dc(i)}$', f'§${dc(a)} \\times {dc(b)} = {dc(v)}$ : {"oui" if ok else "non"}.'
@gen('pr_bern')
def _(r):
    n_ = r.choice([2, 3, 3, 4]); p = r.choice([F(1, 2), F(1, 3), F(1, 4), F(1, 5), F(2, 5), F(3, 4), F(2, 3)]); k = r.randint(0, 2); e = f'§$n = {n_}$ et $p = {fr(p)}$ : probabilité '
    from math import comb
    if k == 0: return e + f'd’avoir {n_} succès', fr(p ** n_)
    if k == 1: return e + 'd’avoir au moins un succès', fr(1 - (1 - p) ** n_)
    return e + 'd’avoir exactement un succès', fr(n_ * p * (1 - p) ** (n_ - 1))
def loi(r):
    X = sorted(r.sample(range(-5, 11), 3)); a = r.randint(1, 6); b = r.randint(1, 9 - a); P = [F(a, 10), F(b, 10), F(10 - a - b, 10)]
    return X, P, '§' + ', '.join(f'$P(X = {x}) = {dc(p)}$' for x, p in zip(X[:2], P[:2])) + f' et $P(X = {X[2]}) = {dc(P[2])}$'
@gen('va_esp')
def _(r): X, P, t = loi(r); return t, 'E(X) = ' + dc(sum(x * p for x, p in zip(X, P)))
@gen('va_var')
def _(r): X, P, t = loi(r); m = sum(x * p for x, p in zip(X, P)); return t, f'§$E(X) = {dc(m)}$ et $V(X) = {dc(sum(x*x*p for x, p in zip(X, P)) - m*m)}$'
