"""Générateurs de séries pour la terminale spécialité (complète series.py et series1re.py)."""
from series import gen, F, fr, poly2, aff, _s, nz, f as nb
from series1re import q_, puis, ens
import math
def dec(x):
    """nombre décimal exact en LaTeX"""
    x = F(x); t = format(float(x), '.10f').rstrip('0').rstrip('.'); assert F(t) == x, x; return t.replace('.', '{,}')
def lim(var='n', vers='+\\infty'): return f'\\displaystyle\\lim_{{{var} \\to {vers}}}'
INF = {1: '+\\infty', -1: '-\\infty'}
RAIS = [(F(2), '2', '2'), (F(3), '3', '3'), (F(5), '5', '5'), (F(-2), '-2', '(-2)'), (F(1, 2), '0{,}5', '0{,}5'), (F(4, 5), '0{,}8', '0{,}8'), (F(9, 10), '0{,}9', '0{,}9'), (F(1, 5), '0{,}2', '0{,}2'), (F(3, 5), '0{,}6', '0{,}6'), (F(3, 4), '0{,}75', '0{,}75')]
def _ag(r):
    while True:
        a, t, p = r.choice(RAIS); l, c = r.randint(-12, 40), nz(r, -9, 9); b = l * (1 - a)
        if b and l and (b * 10).denominator == 1: return a, t, p, l, c, b
def _rec(a, t, b): return f'u_{{n+1}} = {t}u_n {"+" if b > 0 else "-"} {dec(abs(b))}'
def _exp(l, c, p): return f'{l} {"+" if c > 0 else "-"} {str(abs(c)) + " " + chr(92) + "times " if abs(c) > 1 else ""}{p}^n'
@gen('tle_ag')
def _(r):
    a, t, p, l, c, b = _ag(r); return f'§$u_0 = {l + c}$ et ${_rec(a, t, b)}$', f'§$\\ell = {l}$ ; $u_n = {_exp(l, c, p)}$'
@gen('tle_rec')
def _(r):
    a, t, p, l, c, b = _ag(r); e = _exp(l, c, p); e1 = e[:-1] + '{n+1}'; al = dec(a * l) if a * l > 0 else f'({dec(a * l)})'
    sg = '+' if c > 0 else '-'; k = f'{abs(c)} \\times ' if abs(c) > 1 else ''
    par = t if a > 0 else f'({t})'
    return f'§$u_0 = {l + c}$ et ${_rec(a, t, b)}$. Formule : $u_n = {e}$.', f'§Initialisation : ${l} {sg} {abs(c)} = {l + c} = u_0$. Hérédité : $u_{{n+1}} = {par}\\left({e}\\right) {"+" if b > 0 else "-"} {dec(abs(b))} = {dec(a * l)} {sg} {k}{p}^{{n+1}} {"+" if b > 0 else "-"} {dec(abs(b))} = {e1}$.'
@gen('tle_limsuite')
def _(r):
    k = r.randint(0, 5); a, c = nz(r, -7, 7), r.randint(1, 6); b, d = nz(r, -9, 9), r.randint(1, 9)
    if k == 0: return f'u_n = \\dfrac{{{aff(a, b, "n")}}}{{{aff(c, d, "n")}}}', f'§On factorise par $n$ en haut et en bas : ${lim()} u_n = {q_(F(a, c))}$'
    if k == 1:
        b = -b if a * b > 0 else b; return f'u_n = {poly2(a, b, d, "n")}', f'§On factorise par $n^2$ : ${lim()} u_n = {INF[1 if a > 0 else -1]}$'
    if k == 2: return f'u_n = \\dfrac{{{poly2(a, 0, d, "n")}}}{{{aff(c, d, "n")}}}', f'§On factorise par $n^2$ en haut et par $n$ en bas : ${lim()} u_n = {INF[1 if a > 0 else -1]}$'
    if k == 3: return f'u_n = \\dfrac{{{aff(a, b, "n")}}}{{{poly2(c, 0, d, "n")}}}', f'§On factorise par $n$ en haut et par $n^2$ en bas : ${lim()} u_n = 0$'
    if k == 4:
        q, t, p = r.choice(RAIS)
        if q < 0: q, t, p = F(7, 10), '0{,}7', '0{,}7'
        s = '+' if a > 0 else '-'; w = f'{abs(a)} \\times ' if abs(a) > 1 else ''
        return f'u_n = {b} {s} {w}{p}^n', f'§${lim()} {p}^n = {"+" + chr(92) + "infty" if q > 1 else 0}$, donc ${lim()} u_n = {INF[1 if a > 0 else -1] if q > 1 else b}$'
    p, q = sorted(r.sample([2, 3, 4, 5, 7], 2)); s = r.choice([1, -1])
    return f'u_n = {q}^n - {p}^n' if s > 0 else f'u_n = {p}^n - {q}^n', f'§On factorise par ${q}^n$ : ${lim()} u_n = {INF[s]}$'
@gen('tle_limfct')
def _(r):
    k = r.randint(0, 5); v = r.choice([1, -1]); a, c = nz(r, -7, 7), r.randint(1, 6); b, d = nz(r, -9, 9), r.randint(1, 9); V = INF[v]; sg = lambda x: INF[1 if x > 0 else -1]
    if k == 0: return f'{lim("x", V)} \\dfrac{{{aff(a, b)}}}{{{aff(c, d)}}}', f'{q_(F(a, c))}'
    if k == 1: return f'{lim("x", V)} ({_s(a, "x^3", True)}{_s(b, "x")}{_s(d, "")})', sg(a * v)
    if k == 2: return f'{lim("x", V)} \\dfrac{{{poly2(a, b, d)}}}{{{aff(c, d)}}}', sg(a * v)
    if k == 3:
        p = nz(r, -5, 5); n_ = nz(r, -8, 8); s = r.choice(['+', '-']); return f'\\displaystyle\\lim_{{x \\to {p}^{s}}} \\dfrac{{{n_}}}{{{aff(1, -p)}}}', sg(n_ * (1 if s == '+' else -1))
    if k == 4:
        n_ = r.randint(1, 4); return f'{lim("x", V)} {"x" if n_ == 1 else f"x^{n_}"}\\mathrm{{e}}^x', '+\\infty' if v > 0 else '0'
    e, m = nz(r, -4, 4), r.choice([2, 3]); s = '+' if b > 0 else '-'
    if e * v < 0: return f'{lim("x", V)} ({"" if abs(a) == 1 and a > 0 else "-" if a == -1 else a}\\mathrm{{e}}^{{{aff(e, 0)}}} {s} {abs(b)})', f'{b}'
    return f'{lim("x", V)} ({"" if abs(a) == 1 and a > 0 else "-" if a == -1 else a}\\mathrm{{e}}^{{{aff(e, 0)}}} {s} {abs(b)})', sg(a)
@gen('tle_tvi')
def _(r):
    while True:
        a, p, c, m = r.choice([1, 1, 2]), r.randint(1, 6), nz(r, -30, 30), r.randint(-3, 2); g = lambda x: a * x**3 + p * x + c
        if g(m) < 0 < g(m + 1): break
    j = next(i for i in range(100) if g(F(100 * m + i, 100)) < 0 <= g(F(100 * m + i + 1, 100)))
    return f'§$f(x) = {_s(a, "x^3", True)}{_s(p, "x")}{_s(c, "")}$ sur $[{m} \\,;\\, {m + 1}]$', f'§$f\'(x) = {3*a}x^2 + {p} > 0$, $f({m}) = {g(m)}$ et $f({m + 1}) = {g(m + 1)}$ ; ${dec(F(100*m+j, 100))} < \\alpha < {dec(F(100*m+j+1, 100))}$'
# ---------- Chapitres 5 à 8 ----------
E_ = '\\mathrm{e}'
def ex(a, b=0, x='x'): return f'{E_}^{{{aff(a, b, x)}}}'
def co(c, t):
    """coefficient c (entier ou fraction) devant t, sans « 1 × »"""
    c = F(c); return t if c == 1 else '-' + t if c == -1 else q_(c) + t
def som(*L):
    """somme de termes (coefficient, texte)"""
    o = ''
    for c, t in L:
        c = F(c)
        if not c: continue
        u = t if t and abs(c) == 1 else q_(abs(c)) + t
        o += (('-' if c < 0 else '') if not o else (' - ' if c < 0 else ' + ')) + u
    return o or '0'
@gen('tle_compo')
def _(r):
    k = r.randint(0, 4); a, b, m = nz(r, -5, 5), nz(r, -9, 9), r.randint(3, 6)
    if k == 0: a = a if abs(a) > 1 else 2; return f'f(x) = ({aff(a, b)})^{m}', f"f'(x) = {m*a}({aff(a, b)})^{m-1}"
    if k == 1: return f'f(x) = {E_}^{{{poly2(a, b, 0)}}}', f"f'(x) = ({aff(2*a, b)}){E_}^{{{poly2(a, b, 0)}}}"
    if k == 2:
        a, b = r.randint(1, 5), r.randint(1, 9); return f'f(x) = \\sqrt{{{poly2(a, 0, b)}}}', f"f'(x) = \\dfrac{{{aff(a, 0)}}}{{\\sqrt{{{poly2(a, 0, b)}}}}}"
    if k == 3:
        a, b, c = r.randint(1, 5), r.randint(1, 9), r.randint(1, 6); return f'f(x) = \\dfrac{{{c}}}{{{poly2(a, 0, b)}}}', f"f'(x) = -\\dfrac{{{aff(2*a*c, 0)}}}{{({poly2(a, 0, b)})^2}}"
    a = a if abs(a) > 1 else -2; return f'f(x) = ({aff(1, b)}){ex(a)}', f"f'(x) = ({aff(a, a*b + 1)}){ex(a)}"
@gen('tle_inflex')
def _(r):
    a, p, c, d = nz(r, -2, 2), nz(r, -3, 3), r.randint(-6, 6), r.randint(-5, 9); b = -3 * a * p; y = a*p**3 + b*p*p + c*p + d
    G, D_ = f'$]-\\infty \\,;\\, {p}]$', f'$[{p} \\,;\\, +\\infty[$'
    if a < 0: G, D_ = D_, G
    return f'f(x) = {som((a, "x^3"), (b, "x^2"), (c, "x"), (d, ""))}', f"§$f''(x) = {aff(6*a, 2*b)}$ ; concave sur {G}, convexe sur {D_} ; $({p} \\,;\\, {y})$"
@gen('tle_lneq')
def _(r):
    k = r.randint(0, 6)
    if k == 0: a, b, m = r.randint(2, 5), nz(r, -9, 9), r.choice([-3, -2, 2, 3, 4]); return f'\\ln({aff(a, b)}) = {m}', f'§Pour $x > {q_(F(-b, a))}$ : $x = \\dfrac{{{E_}^{{{m}}} {"-" if b > 0 else "+"} {abs(b)}}}{{{a}}}$'
    if k == 1: a, m = nz(r, -5, 5), r.choice([2, 3, 5, 6, 7, 10]); return f'{ex(a)} = {m}', f'x = {"" if a > 0 else "-"}' + (f'\\ln {m}' if abs(a) == 1 else f'\\dfrac{{\\ln {m}}}{{{abs(a)}}}')
    if k == 2: a, m = r.randint(2, 5), r.choice([2, 3, 5, 6, 7, 10]); return f'{ex(-a)} < {m}', f'x > -\\dfrac{{\\ln {m}}}{{{a}}}'
    if k == 3: b, c = nz(r, -9, 9), r.randint(2, 9); return f'\\ln({aff(1, b)}) \\leqslant \\ln {c}', f'§Pour $x > {-b}$ : $S = \\, ]{-b} \\,;\\, {c - b}]$'
    if k == 4:
        p = r.randint(2, 7); q = r.randint(1, p - 1); s, t = p, -q; b = -(s + t); c = -s * t
        # x(x + b) = c, racines p et -q
        return f'\\ln x + \\ln({aff(1, b)}) = \\ln {c}', f'§Pour $x > {max(0, -b)}$ : $x = {p}$'
    if k == 5: m = r.choice([-2, -1, 2, 3, 4]); return f'\\ln x > {m}', f'x > {E_}^{{{m}}}'
    a, b = r.choice([(2, 3), (2, 5), (3, 5), (4, 5), (3, 7), (2, 7), (5, 7)]); return f'{E_}^{{2x}} - {a+b}{E_}^x + {a*b} = 0', f'§$x = \\ln {a}$ ou $x = \\ln {b}$'
@gen('tle_lnder')
def _(r):
    k = r.randint(0, 5); a, b, c = nz(r, -6, 6), nz(r, -9, 9), r.randint(1, 9); a = abs(a) if k == 2 else a
    if k == 0: return f'f(x) = {som((a, "x^2"), (b, chr(92) + "ln x"))}', f"f'(x) = {aff(2*a, 0)} {'+' if b > 0 else '-'} \\dfrac{{{abs(b)}}}{{x}}"
    if k == 1: a = abs(a); return f'f(x) = \\ln({poly2(a, 0, c)})', f"f'(x) = \\dfrac{{{aff(2*a, 0)}}}{{{poly2(a, 0, c)}}}"
    if k == 2: return f'f(x) = \\ln({aff(a, b)})', f"f'(x) = {'-' if a < 0 and b < 0 else ''}\\dfrac{{{abs(a) if a < 0 and b < 0 else a}}}{{{aff(a, b)}}}"
    if k == 3: n_ = r.randint(2, 4); X = 'x' if n_ == 2 else f'x^{n_-1}'; return f'f(x) = x^{n_}\\ln x', f"f'(x) = {X}({n_}\\ln x + 1)"
    if k == 4: a = r.randint(1, 5); return f'f(x) = \\dfrac{{{aff(1, a, chr(92) + "ln x")}}}{{x}}', f"f'(x) = \\dfrac{{{som((1 - a, ''), (-1, chr(92) + 'ln x'))}}}{{x^2}}"
    return f'f(x) = ({aff(a, b)})\\ln x', f"f'(x) = {som((a, chr(92) + 'ln x'))} + \\dfrac{{{aff(a, b)}}}{{x}}"
def pi_(q):
    q = F(q); n_, d = abs(q.numerator), q.denominator; s = '-' if q < 0 else ''
    if not n_: return '0'
    t = ('' if n_ == 1 else str(n_)) + '\\pi'; return s + (t if d == 1 else f'\\dfrac{{{t}}}{{{d}}}')
VAL = {F(1, 6): ('\\dfrac{\\sqrt{3}}{2}', '\\dfrac{1}{2}'), F(1, 4): ('\\dfrac{\\sqrt{2}}{2}',) * 2, F(1, 3): ('\\dfrac{1}{2}', '\\dfrac{\\sqrt{3}}{2}')}
@gen('tle_trigeq')
def _(r):
    a = r.choice(list(VAL)); k = r.randint(0, 5); n_ = r.choice([0, 1]); I = lambda u, v, t='ff': f"\\left{'[' if t[0] == 'f' else ']'}{pi_(u)} \\,;\\, {pi_(v)}\\right{']' if t[1] == 'f' else '['}"
    c, s = VAL[a]; b = 1 - a if n_ else a
    if k == 0: return f'\\cos x = {"-" if n_ else ""}{c}', f'§$x = {pi_(-b)}$ ou $x = {pi_(b)}$'
    if k == 1: u, v = (a, 1 - a) if not n_ else (a - 1, -a); return f'\\sin x = {"-" if n_ else ""}{s}', f'§$x = {pi_(u)}$ ou $x = {pi_(v)}$'
    if k == 2: return f'\\cos x \\geqslant {"-" if n_ else ""}{c}', 'S = ' + I(-b, b)
    if k == 3: return f'\\cos x < {"-" if n_ else ""}{c}', f'S = {I(-1, -b, "fo")} \\cup {I(b, 1, "of")}'
    if k == 4:
        return (f'\\sin x > {s}', 'S = \\, ' + I(a, 1 - a, 'oo')) if not n_ else (f'\\sin x \\leqslant -{s}', 'S = ' + I(a - 1, -a))
    return (f'\\sin x < {s}', f'S = {I(-1, a, "fo")} \\cup {I(1 - a, 1, "of")}') if not n_ else (f'\\sin x \\geqslant -{s}', f'S = {I(-1, a - 1)} \\cup {I(-a, 1)}')
@gen('tle_trigder')
def _(r):
    k = r.randint(0, 5); a, b = nz(r, -6, 6), nz(r, -6, 6); C, S_ = '\\cos x', '\\sin x'
    if k == 0: return f'f(x) = {som((a, C), (b, S_))}', f"f'(x) = {som((-a, S_), (b, C))}"
    if k in (1, 2):
        a = r.randint(2, 6); f1, f2, s = ('\\cos', '\\sin', -1) if k == 1 else ('\\sin', '\\cos', 1); return f'f(x) = {f1}({aff(a, b)})', f"f'(x) = {som((s*a, f2 + '(' + aff(a, b) + ')'))}"
    if k == 3: return f'f(x) = ({aff(a, b)}){S_}', f"f'(x) = {som((a, S_))} + ({aff(a, b)}){C}"
    if k == 4: n_ = r.randint(2, 5); return f'f(x) = {r.choice(["(" + chr(92) + "sin x)"])}^{n_}', f"f'(x) = {n_}{C} \\times {S_ if n_ == 2 else '(' + S_ + ')^' + str(n_-1)}"
    a = r.choice([-3, -2, 2, 3]); return f'f(x) = {ex(a)}{C}', f"f'(x) = {ex(a)}({som((a, C), (-1, S_))})"
@gen('tle_prim')
def _(r):
    k = r.randint(0, 8); a, b, c = nz(r, -6, 6), nz(r, -9, 9), r.randint(1, 9); L_ = '\\ln'
    if k == 0: return f'f(x) = {poly2(a, b, c)}', f'F(x) = {som((F(a, 3), "x^3"), (F(b, 2), "x^2"), (c, "x"))}'
    if k == 1: a = r.choice([-4, -3, -2, 2, 3, 4, 5]); return f'f(x) = {ex(a)}', f'F(x) = {som((F(1, a), ex(a)))}'
    if k == 2: a = r.randint(2, 6); return f'f(x) = \\cos({aff(a, b)})', f'F(x) = \\dfrac{{1}}{{{a}}}\\sin({aff(a, b)})'
    if k == 3: a = r.randint(2, 6); return f'f(x) = \\sin({aff(a, b)})', f'F(x) = -\\dfrac{{1}}{{{a}}}\\cos({aff(a, b)})'
    if k == 4: a = r.randint(1, 5); return f'f(x) = \\dfrac{{{2*a}x}}{{{poly2(a, 0, c)}}}', f'F(x) = \\ln({poly2(a, 0, c)})'
    if k == 5: a = r.choice([2, 3, 4, 5]); return f'f(x) = {2*a}x{E_}^{{{a}x^2}}' , f'F(x) = {E_}^{{{a}x^2}}'
    if k == 6: a = r.randint(2, 9); n_ = r.randint(2, 4); q = F(-a, n_ - 1); return f'f(x) = \\dfrac{{{a}}}{{x^{n_}}}', f'F(x) = {"-" if q < 0 else ""}\\dfrac{{{abs(q.numerator)}}}{{{q.denominator if q.denominator > 1 else ""}x{"" if n_ == 2 else "^" + str(n_-1)}}}'
    if k == 7: n_ = r.randint(2, 4); return f'f(x) = 2x({poly2(1, 0, c)})^{n_}', f'F(x) = \\dfrac{{1}}{{{n_+1}}}({poly2(1, 0, c)})^{n_+1}'
    a, b = r.choice([2, 3, 4, 6]), r.randint(1, 9); return f'f(x) = \\dfrac{{{b}}}{{x}} + \\dfrac{{{a}}}{{\\sqrt{{x}}}}', f'F(x) = {som((b, chr(92) + "ln x"))} + {2*a}\\sqrt{{x}}'
@gen('tle_eqd')
def _(r):
    a, y0 = r.choice([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]), nz(r, -6, 9); s = nz(r, -6, 8) if r.random() < .7 else 0; s = s + 1 if s == y0 else s; b = -a * s; C_ = y0 - s
    e = som((a, 'y'), (b, ''))
    return f"§$y' = {e}$ et $y(0) = {y0}$", f'y(x) = {som((C_, ex(a)), (s, ""))}'
