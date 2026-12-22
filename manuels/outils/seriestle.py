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
# ---------- Chapitres 9 à 16 ----------
def sg_(c): return ('+ ' if c >= 0 else '- ') + str(abs(c))
def I_(a, b, f): return f'\\displaystyle\\int_{{{a}}}^{{{b}}} {f} \\, \\mathrm{{d}}x'
@gen('tle_int')
def _(r):
    k = r.randint(0, 7); a, b, c = nz(r, -4, 6), nz(r, -6, 8), nz(r, -5, 7)
    if k in (0, 1):
        u = r.randint(-2, 1); v = u + r.randint(1, 3); G = lambda x: F(a, 3) * x**3 + F(b, 2) * x**2 + c * x; return I_(u, v, f'({poly2(a, b, c)})'), q_(G(v) - G(u))
    if k == 2:
        m = r.choice([2, 3, 4, -1, -2, -3]); ans = f'\\dfrac{{{E_}^{{{m}}} - 1}}{{{m}}}' if m > 0 else (f'1 - {E_}^{{-1}}' if m == -1 else f'\\dfrac{{1 - {E_}^{{{m}}}}}{{{-m}}}'); return I_(0, 1, ex(m)), ans
    if k == 3:
        m = r.choice([2, 3, 5, 7]); d = r.randint(1, 6); return I_(1, m, f'\\dfrac{{{d}}}{{x}}'), ('' if d == 1 else str(d)) + f'\\ln {m}'
    if k == 4: a, b = nz(r, -5, 5), nz(r, -5, 5); return I_(0, '\\frac{\\pi}{2}', f'({som((a, chr(92) + "cos x"), (b, chr(92) + "sin x"))})'), str(a + b)
    if k == 5: d = r.randint(1, 6); q = F(d + 1, d); return I_(0, 1, f'\\dfrac{{2x}}{{{poly2(1, 0, d)}}}'), ('\\ln 2' if d == 1 else f'\\ln\\left({fr(q)}\\right)')
    if k == 6: d, m = r.randint(2, 9), r.randint(2, 4); return I_(1, m, f'\\dfrac{{{d}}}{{x^2}}'), q_(F(d) - F(d, m))
    m = r.randint(2, 4); return I_(0, 1, f'x(x^2 + 1)^{m}'), q_(F(2**(m + 1) - 1, 2 * (m + 1)))
@gen('tle_ipp')
def _(r):
    k = r.randint(0, 4); b = nz(r, -4, 6)
    if k == 0: return I_(0, 1, f'({aff(1, b)}){E_}^x'), som((b, E_), (1 - b, ''))
    if k == 1: n_ = r.randint(1, 4); return I_(1, E_, f'{"x" if n_ == 1 else "x^" + str(n_)}\\ln x'), f'\\dfrac{{{"" if n_ == 1 else n_}{E_}^{n_+1} + 1}}{{{(n_+1)**2}}}'
    if k == 2: return I_(0, '\\pi', f'({aff(1, b)})\\sin x'), f'\\pi {sg_(2 * b)}'
    if k == 3: return I_(0, '\\frac{\\pi}{2}', f'({aff(1, b)})\\cos x'), '\\dfrac{\\pi}{2}' + (f' {sg_(b - 1)}' if b != 1 else '')
    return I_(0, 1, f'({aff(1, b)}){E_}^{{-x}}'), som((-(b + 2), E_ + '^{-1}'), (b + 1, ''))
@gen('tle_comb')
def _(r):
    k = r.randint(0, 4)
    if k == 0: n_ = r.randint(4, 12); j = r.randint(0, min(4, n_)); return f'\\dbinom{{{n_}}}{{{j}}}', nb(math.comb(n_, j))
    if k == 1: n_ = r.randint(9, 30); j = n_ - r.randint(1, 2); return f'\\dbinom{{{n_}}}{{{j}}}', f'\\dbinom{{{n_}}}{{{n_-j}}} = {nb(math.comb(n_, j))}'
    if k == 2: n_ = r.randint(6, 40); j = r.randint(1, 2); return f'\\dfrac{{{n_}!}}{{{n_-j}!}}', (f'{n_}' if j == 1 else f'{n_} \\times {n_-1} = {nb(n_*(n_-1))}')
    if k == 3: n_ = r.randint(7, 14); j = r.randint(2, 3); return f'\\dfrac{{{n_}!}}{{{j}! \\times {n_-j}!}}', f'\\dbinom{{{n_}}}{{{j}}} = {nb(math.comb(n_, j))}'
    n_ = r.randint(5, 11); j = r.randint(2, 4); return f'\\dbinom{{{n_}}}{{{j-1}}} + \\dbinom{{{n_}}}{{{j}}}', f'\\dbinom{{{n_+1}}}{{{j}}} = {nb(math.comb(n_+1, j))}'
@gen('tle_choix')
def _(r):
    k = r.randint(0, 6); n_, j = r.randint(6, 12), r.randint(2, 4)
    if k == 0: return f'§On tire successivement et avec remise {j} boules dans une urne de {n_} boules numérotées. Combien y a-t-il de tirages ?', f'§${n_}^{j} = {nb(n_**j)}$'
    if k == 1: return f'§On tire successivement et sans remise {j} boules dans une urne de {n_} boules numérotées. Combien y a-t-il de tirages ?', f'§${" \\times ".join(str(n_-i) for i in range(j))} = {nb(math.perm(n_, j))}$'
    if k == 2: return f'§On tire simultanément {j} boules dans une urne de {n_} boules numérotées. Combien y a-t-il de tirages ?', f'§$\\dbinom{{{n_}}}{{{j}}} = {nb(math.comb(n_, j))}$'
    if k == 3: m = r.randint(4, 7); return f'§De combien de façons peut-on ranger {m} livres différents sur une étagère ?', f'§${m}! = {nb(math.factorial(m))}$'
    if k == 4: m = r.randint(4, 9); return f'§Combien de parties un ensemble de {m} éléments a-t-il ?', f'§$2^{m} = {2**m}$'
    if k == 5: n_ = r.randint(15, 30); return f'§Une classe de {n_} élèves élit un délégué et un suppléant. Combien y a-t-il de résultats possibles ?', f'§${n_} \\times {n_-1} = {n_*(n_-1)}$'
    n_ = r.randint(15, 30); return f'§On choisit 2 élèves dans une classe de {n_} pour distribuer des documents. Combien y a-t-il de choix ?', f'§$\\dbinom{{{n_}}}{{2}} = {math.comb(n_, 2)}$'
def P_(n_, p, k): return math.comb(n_, k) * float(p)**k * (1 - float(p))**(n_ - k)
def d3(x, k=3): return format(x + 0.0, f'.{k}f').replace('.', '{,}')
def net(x, k=3): y = abs(x * 10**k - math.floor(x * 10**k) - .5); return y > .01 and x > 10**-k
@gen('tle_bin')
def _(r):
    while True:
        n_, p = r.randint(4, 12), F(r.choice([1, 2, 3, 4, 5, 6, 7, 8, 9]), 10); k = r.randint(1, n_ - 1); x = P_(n_, p, k)
        if net(x) and x > .01: break
    A = f'X \\sim \\mathcal{{B}}({n_} \\,;\\, {dec(p)})'; pw = lambda b, e: f'{dec(b)}^{{{e}}}' if e > 1 else dec(b)
    return f'§$X$ suit la loi $\\mathcal{{B}}({n_} \\,;\\, {dec(p)})$. Calculer $P(X = {k})$.', f'§$\\dbinom{{{n_}}}{{{k}}} \\times {pw(p, k)} \\times {pw(1-p, n_-k)} \\approx {d3(x)}$'
@gen('tle_binc')
def _(r):
    while True:
        n_, p = r.choice([10, 12, 15, 20, 25, 30, 40, 50]), F(r.choice([10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80]), 100); m = float(n_ * p); s = math.sqrt(m * (1 - float(p))); a = round(m + r.uniform(-1.3, .4) * s); b = a + r.randint(2, 5); c_ = lambda k: sum(P_(n_, p, i) for i in range(k + 1))
        if a < 1 or b >= n_: continue
        k = r.randint(0, 3); x = [c_(a), 1 - c_(a - 1), c_(b) - c_(a - 1), 1 - c_(a)][k]
        if net(x) and .02 < x < .98: break
    q = [f'X \\leqslant {a}', f'X \\geqslant {a}', f'{a} \\leqslant X \\leqslant {b}', f'X > {a}'][k]; t = ['', f'1 - P(X \\leqslant {a-1}) ', f'P(X \\leqslant {b}) - P(X \\leqslant {a-1}) ', f'1 - P(X \\leqslant {a}) '][k]
    return f'§$X$ suit la loi $\\mathcal{{B}}({n_} \\,;\\, {dec(p)})$. Calculer $P({q})$.', f'§$P({q})$ ' + (f'$= {t.strip()}$ ' if t else '') + f'$\\approx {d3(x)}$'
@gen('tle_ev')
def _(r):
    k = r.randint(0, 5); m1, v1, m2, v2 = nz(r, -4, 12), r.randint(1, 9), nz(r, -4, 12), r.randint(1, 9); a, b = r.choice([-3, -2, -1, 2, 3, 4, 5]), nz(r, -9, 9); d = f'$E(X) = {m1}$, $V(X) = {v1}$'
    if k == 0: return f'§{d}. Calculer $E({som((a, "X"), (b, ""))})$ et $V({som((a, "X"), (b, ""))})$.', f'§${a*m1 + b}$ et ${a*a*v1}$'
    if k in (1, 2): return f'§{d}, $E(Y) = {m2}$, $V(Y) = {v2}$, $X$ et $Y$ indépendantes. Calculer $E(X {"+" if k == 1 else "-"} Y)$ et $V(X {"+" if k == 1 else "-"} Y)$.', f'§${m1 + (m2 if k == 1 else -m2)}$ et ${v1 + v2}$'
    if k == 3: n_ = r.randint(5, 40); return f'§{d}. $S$ est la somme d’un échantillon de taille {n_} de la loi de $X$. Calculer $E(S)$ et $V(S)$.', f'§${n_*m1}$ et ${n_*v1}$'
    if k == 4: n_ = r.choice([10, 20, 25, 50, 100]); return f'§{d}. $M$ est la moyenne d’un échantillon de taille {n_} de la loi de $X$. Calculer $E(M)$ et $V(M)$.', f'§${m1}$ et ${dec(F(v1, n_))}$'
    n_, p = r.choice([10, 20, 25, 40, 50, 100, 200]), F(r.randint(1, 9), 10); return f'§$X$ suit la loi $\\mathcal{{B}}({n_} \\,;\\, {dec(p)})$. Calculer $E(X)$ et $V(X)$.', f'§${dec(n_*p)}$ et ${dec(n_*p*(1-p))}$'
def frs(x):
    x = F(x); s = '-' if x < 0 else ''; x = abs(x)
    return s + (nb(x.numerator) if x.denominator == 1 else f'\\dfrac{{{nb(x.numerator)}}}{{{nb(x.denominator)}}}')
@gen('tle_conc')
def _(r):
    k = r.randint(0, 2); m, v = r.randint(5, 60), r.randint(1, 12)
    if k == 0:
        while True:
            d = r.randint(2, 10); q = F(v, d*d)
            if q < 1: break
        return f'§$E(X) = {m}$ et $V(X) = {v}$. Majorer $P(|X - {m}| \\geqslant {d})$.', f'§$\\dfrac{{{v}}}{{{d}^2}} = {frs(q)}$' if q.numerator != v else f'§$\\dfrac{{{v}}}{{{d}^2}} = {frs(q)}$'
    n_ = r.choice([50, 100, 200, 400, 500, 1000]); d = r.choice([F(1, 2), F(1), F(2)]); q = F(v) / (n_ * d * d); t = dec(d)
    while q >= 1: n_ *= 2; q = F(v) / (n_ * d * d)
    if k == 1: return f'§$E(X) = {m}$, $V(X) = {v}$. $M$ est la moyenne d’un échantillon de taille {nb(n_).replace(chr(92) + ",", " ")} de la loi de $X$. Majorer $P(|M - {m}| \\geqslant {t})$.', f'§$\\dfrac{{{v}}}{{{nb(n_)} \\times {t}^2}} = {frs(q)}$'
    ri = F(r.choice([1, 2, 5, 10]), 100); N = F(v) / (d * d * ri); N = -(-N.numerator // N.denominator)
    return f'§$E(X) = {m}$, $V(X) = {v}$. $M_n$ est la moyenne d’un échantillon de taille $n$. Donner une taille $n$ telle que $P(|M_n - {m}| \\geqslant {t}) \\leqslant {dec(ri)}$.', f'§$\\dfrac{{{v}}}{{n \\times {t}^2}} \\leqslant {dec(ri)}$ équivaut à $n \\geqslant {nb(N)}$ : $n = {nb(N)}$ convient.'
def tri_(r, m=4):
    while True:
        u = [r.randint(-m, m) for _ in range(3)]
        if sum(x != 0 for x in u) > 1 and math.gcd(*u) == 1: return u
def co3(u): return f'({u[0]} \\,;\\, {u[1]} \\,;\\, {u[2]})'
def ve3(u): return f'\\begin{{pmatrix}} {u[0]} \\\\ {u[1]} \\\\ {u[2]} \\end{{pmatrix}}'
def dot(u, v): return sum(a * b for a, b in zip(u, v))
def eqp(n_, d): return som((n_[0], 'x'), (n_[1], 'y'), (n_[2], 'z'), (d, '')) + ' = 0'
def par3(A, u, t='t'):
    f_ = lambda a, b: som((a, ''), (b, t)); return f'\\begin{{cases}} x = {f_(A[0], u[0])} \\\\ y = {f_(A[1], u[1])} \\\\ z = {f_(A[2], u[2])} \\end{{cases}}'
@gen('tle_ps')
def _(r):
    u, v = tri_(r), tri_(r)
    if r.random() < .4:   # orthogonaux
        while dot(u, v): v = tri_(r)
    p = dot(u, v); pr = lambda x: f'({x})' if x < 0 else str(x)
    q = [a * b for a, b in zip(u, v)]; s = str(q[0]) + ''.join(f' - {-x}' if x < 0 else f' + {x}' for x in q[1:])
    return f'§$\\vec{{u}} {ve3(u)}$ et $\\vec{{v}} {ve3(v)}$', f'§$\\vec{{u}} \\cdot \\vec{{v}} = {s} = {p}$ ; ' + ('orthogonaux' if not p else 'non\u00a0orthogonaux')
@gen('tle_param')
def _(r):
    A, u = [r.randint(-5, 6) for _ in range(3)], tri_(r); B = [a + b for a, b in zip(A, u)]
    return f'§$A{co3(A)}$ et $B{co3(B)}$', f'§$\\overrightarrow{{AB}} {ve3(u)}$ : ${par3(A, u)}$, $t \\in \\mathbb{{R}}$'
@gen('tle_plan')
def _(r):
    A, n_ = [r.randint(-4, 5) for _ in range(3)], tri_(r); d = -dot(A, n_); return f'§$A{co3(A)}$ et $\\vec{{n}} {ve3(n_)}$', eqp(n_, d)
@gen('tle_inter')
def _(r):
    while True:
        A, u, n_ = [r.randint(-3, 5) for _ in range(3)], tri_(r, 3), tri_(r, 3); s = dot(u, n_); t = nz(r, -3, 3)
        if s: break
    M = [a + t * b for a, b in zip(A, u)]; d = -dot(M, n_)
    return f'§$d$ : ${par3(A, u)}$ et $\\mathcal{{P}}$ : ${eqp(n_, d)}$', f'§En remplaçant : ${som((s, "t"), (-s*t, ""))} = 0$, donc $t = {t}$ et le point est ${co3(M)}$.'
@gen('tle_coord')
def _(r):
    A, u = [r.randint(-6, 7) for _ in range(3)], tri_(r, 6); B = [a + b for a, b in zip(A, u)]
    return f'§$A{co3(A)}$ et $B{co3(B)}$', f'§$\\overrightarrow{{AB}} {ve3(u)}$ ; milieu $\\left({" \\,;\\, ".join(frs(F(a + b, 2)) for a, b in zip(A, B))}\\right)$'
@gen('tle_cop')
def _(r):
    while True:
        u, v = tri_(r, 3), tri_(r, 3); a, b = nz(r, -3, 3), nz(r, -3, 3)
        if any(u[i] * v[j] != u[j] * v[i] for i in range(3) for j in range(3)): break
    w = [a * x + b * y for x, y in zip(u, v)]; cop = r.random() < .55
    if not cop: i = r.randrange(3); w[i] += r.choice([-2, -1, 1, 2])
    D = u[0] * (v[1] * w[2] - v[2] * w[1]) - u[1] * (v[0] * w[2] - v[2] * w[0]) + u[2] * (v[0] * w[1] - v[1] * w[0])
    q = f'§$\\vec{{u}} {ve3(u)}$, $\\vec{{v}} {ve3(v)}$ et $\\vec{{w}} {ve3(w)}$'
    if D == 0 and not cop: return _(r)
    return q, '§' + (f'coplanaires : $\\vec{{w}} = {som((a, chr(92) + "vec{u}"), (b, chr(92) + "vec{v}"))}$' if D == 0 else 'non coplanaires')
