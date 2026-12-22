"""Génère des séries d'entraînement (énoncés + corrigés calculés) au format des fiches.
Usage : python3 manuels/outils/series.py <type> <nb_series> <graine>  → affiche le Markdown."""
import random, sys
from decimal import Decimal as D

def f(x):
    s = format(D(x).normalize(), 'f')
    if '.' in s: e, d = s.split('.')
    else: e, d = s, ''
    e = '{:,}'.format(int(e)).replace(',', '\\,') if e not in ('-0',) else e
    return e + ('{,}' + d if d else '')

def dec(r, a, b, nd):
    return D(r.randint(a * 10**nd, b * 10**nd)) / D(10**nd)

GEN = {}
def gen(nom):
    def w(fn): GEN[nom] = fn; return fn
    return w

@gen('addsub')
def _(r):
    a, b = dec(r, 1, 99, r.choice([1, 2])), dec(r, 1, 60, r.choice([0, 1, 2]))
    if r.random() < .5: return f'{f(a)} + {f(b)}', a + b
    a, b = max(a, b), min(a, b); return f'{f(a)} - {f(b)}', a - b

@gen('puiss10')
def _(r):
    a = dec(r, 0, 99, r.choice([0, 1, 2])) or D(7)
    k = r.choice(['10', '100', '1000', '0.1', '0.01', '0.001'])
    return f'{f(a)} \\times {f(k)}', a * D(k)

@gen('produit')
def _(r):
    a, b = dec(r, 1, 30, r.choice([1, 2])), dec(r, 1, 12, r.choice([0, 1]))
    return f'{f(a)} \\times {f(b)}', a * b

@gen('euclide')
def _(r):
    b = r.randint(3, 99); a = r.randint(b * 3, 9999)
    q, rr = divmod(a, b)
    return f'{f(a)} \\div {b}', f'\\text{{quotient }} {q},\\ \\text{{reste }} {rr}\\quad ({f(a)} = {b} \\times {q} + {rr})'

@gen('divdec')
def _(r):
    b = r.randint(2, 9)
    while True:
        q = dec(r, 0, 40, r.choice([1, 2, 3]))
        a = q * b
        if q and len(str(a.normalize()).split('.')[-1]) <= 3: break
    return f'{f(a)} \\div {b}', q

@gen('fracde')
def _(r):
    b = r.choice([2, 3, 4, 5, 6, 8, 10]); a = r.randint(1, b - 1); n = b * r.randint(2, 15)
    return f'\\dfrac{{{a}}}{{{b}}} \\text{{ de }} {n}', D(n) / b * a

@gen('fracdec')
def _(r):
    b = r.choice([2, 4, 5, 8, 10, 20, 25]); a = r.randint(1, 3 * b)
    return f'\\dfrac{{{a}}}{{{b}}}', D(a) / b

from fractions import Fraction as F
def fr(x):
    x = F(x)
    return str(x.numerator) if x.denominator == 1 else f'\\dfrac{{{x.numerator}}}{{{x.denominator}}}'

@gen('fracadd')
def _(r):
    d = r.choice([2, 3, 4, 5, 6, 8, 10, 12]); k = r.choice([1, 1, 2, 3]); d2 = d * k
    a, b = r.randint(1, 2 * d), r.randint(1, 2 * d2)
    x, y = F(a, d), F(b, d2)
    if r.random() < .5 or x <= y: return f'{fr_raw(a, d)} + {fr_raw(b, d2)}', fr(x + y)
    return f'{fr_raw(a, d)} - {fr_raw(b, d2)}', fr(x - y)
def fr_raw(a, b): return f'\\dfrac{{{a}}}{{{b}}}'

@gen('simplif')
def _(r):
    a, b = r.randint(1, 9), r.randint(2, 12)
    while F(a, b).denominator == 1: a, b = r.randint(1, 9), r.randint(2, 12)
    k = r.randint(2, 9)
    return fr_raw(a * k, b * k), fr(F(a, b))

@gen('fracent')
def _(r):
    b = r.choice([3, 4, 5, 6, 7, 8, 9, 10]); a = r.randint(1, b - 1); k = r.randint(2, 12)
    return f'{k} \\times {fr_raw(a, b)}', fr(k * F(a, b))

@gen('pctde')
def _(r):
    p = r.choice([1, 5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 80, 12, 35]); n = r.choice([20, 40, 50, 60, 80, 120, 150, 200, 240, 300, 360, 500, 1000, 45, 90])
    return f'{p}\\,\\% \\text{{ de }} {f(n)}', D(n) * p / 100

@gen('proportion')
def _(r):
    tout = r.choice([2, 4, 5, 10, 20, 25, 50]); part = r.randint(1, tout)
    return f'{part} \\text{{ sur }} {tout}', f'{f(D(part) * 100 / tout)}\\,\\%'

def tf(x): return f(x).replace('{,}', ',').replace('\\,', '\u202f')

@gen('prop4')
def _(r):
    u = D(r.choice([15, 25, 4, 12, 35, 8, 6, 45, 125, 2])) / (10 if r.random() < .5 else 1)
    a = r.randint(2, 9); b = r.choice([x for x in range(2, 16) if x != a])
    obj = r.choice(['cahiers', 'baguettes', 'places de cinéma', 'mètres de tissu', 'kg de cerises'])
    return f'§{a} {obj} coûtent {tf(u * a)} €. Prix de {b} {obj} ?', f'§{tf(u)} € l’unité, donc {tf(u * b)} €.'

@gen('echelle')
def _(r):
    e = r.choice([100, 200, 500, 1000, 25000, 50000, 100000]); c = dec(r, 1, 15, 1)
    reel = c * e
    return f'§Échelle 1/{tf(e)} : {tf(c)} cm sur le plan.', f'§{tf(c)} × {tf(e)} = {tf(reel)} cm, soit {tf(reel / 100)} m.'

@gen('priorites')
def _(r):
    a, b, c = r.randint(2, 20), r.randint(2, 9), r.randint(2, 9)
    forms = [(f'{a} + {b} \\times {c}', a + b * c), (f'({a} + {b}) \\times {c}', (a + b) * c),
             (f'{a * c + b * c} - {b} \\times {c}', a * c), (f'{a * b} \\div {b} + {c}', a + c),
             (f'{(a + c) * b} \\div ({a} + {c})', b), (f'{b} \\times {c} - {b} + {a}', b * c - b + a),
             (f'{a} \\times ({b + c} - {c})', a * b)]
    q, v = r.choice(forms); return q, D(v)

UL = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm']
@gen('convlong')
def _(r):
    i, j = r.sample(range(7), 2); x = dec(r, 0, 99, r.choice([0, 1, 2])) or D(4)
    y = x * D(10) ** (j - i)
    return f'§{tf(x)} {UL[i]} = … {UL[j]}', f'§{tf(x)} {UL[i]} = {tf(y)} {UL[j]}'

@gen('cercle')
def _(r):
    import math
    v = r.randint(1, 40) if r.random() < .7 else dec(r, 1, 20, 1)
    if r.random() < .5:
        return f'§Rayon {tf(v)} cm', f'§2 × π × {tf(v)} = {tf(2 * v)}π cm ≈ {tf(D(str(round(2 * float(v) * math.pi, 1))))} cm'
    return f'§Diamètre {tf(v)} cm', f'§π × {tf(v)} = {tf(v)}π cm ≈ {tf(D(str(round(float(v) * math.pi, 1))))} cm'

UA = ['km²', 'hm²', 'dam²', 'm²', 'dm²', 'cm²', 'mm²']
@gen('convaire')
def _(r):
    i = r.randint(0, 6); j = r.choice([k for k in (i - 2, i - 1, i + 1, i + 2) if 0 <= k <= 6]); x = dec(r, 0, 99, r.choice([0, 1, 2])) or D(3)
    y = x * D(100) ** (j - i)
    return f'§{tf(x)} {UA[i]} = … {UA[j]}', f'§{tf(x)} {UA[i]} = {tf(y)} {UA[j]}'

@gen('convaire6')
def _(r):
    U = ['m²', 'dm²', 'cm²']; i = r.randint(0, 1); a, b = (i, i + 1) if r.random() < .5 else (i + 1, i)
    x = dec(r, 0, 99, r.choice([0, 1, 1, 2])) if b > a else D(r.randint(3, 980))
    x = x or D(3); y = x * 100 if b > a else x / 100
    return f'§{tf(x)} {U[a]} = … {U[b]}', f'§{tf(x)} {U[a]} = {tf(y)} {U[b]}'

@gen('couches6')
def _(r):
    a, b, c = r.randint(3, 9), r.randint(2, 7), r.randint(2, 8)
    return f'§{a} cubes en longueur, {b} en largeur, {c} couches', f'§{a} × {b} × {c} = {a * b * c} cubes, soit {a * b * c} cm³'

@gen('airerect')
def _(r):
    L, l = dec(r, 1, 20, r.choice([0, 1])), dec(r, 1, 12, r.choice([0, 1]))
    if r.random() < .3: return f'§Carré de côté {tf(L)} cm', f'§{tf(L)} × {tf(L)} = {tf(L * L)} cm²'
    return f'§Rectangle de {tf(L)} cm sur {tf(l)} cm', f'§{tf(L)} × {tf(l)} = {tf(L * l)} cm²'

@gen('volpave')
def _(r):
    a, b, c = r.randint(2, 15), r.randint(2, 12), dec(r, 1, 10, r.choice([0, 0, 1]))
    return f'§Pavé de {a} cm × {b} cm × {tf(c)} cm', f'§{a} × {b} × {tf(c)} = {tf(a * b * c)} cm³'

def hm(m, horaire=True):
    h, mn = divmod(m, 60)
    if horaire: return f'{h % 24} h {mn:02d}'
    return f'{h} h {mn:02d} min' if h else f'{mn} min'

@gen('duree')
def _(r):
    a = r.randint(6 * 60, 20 * 60); d = r.randint(10, 300)
    return f'§De {hm(a)} à {hm(a + d)}', f'§{hm(d, False)}'

@gen('horfin')
def _(r):
    a = r.randint(6 * 60, 21 * 60); d = r.randint(15, 200)
    if r.random() < .5: return f'§Début {hm(a)}, durée {hm(d, False)} : fin ?', f'§{hm(a + d)}'
    return f'§Fin {hm(a + d)}, durée {hm(d, False)} : début ?', f'§{hm(a)}'

@gen('natangle')
def _(r):
    a = r.choice([r.randint(1, 89), r.randint(91, 179), 90, 180, r.randint(1, 179)])
    n = 'droit' if a == 90 else 'plat' if a == 180 else 'aigu' if a < 90 else 'obtus'
    s = 180 - a
    return f'§{a}°', f'§{n} ; supplémentaire : {s}°'

@gen('secantes')
def _(r):
    a = r.randint(5, 175)
    if a == 90: a = 91
    return f'§Un des angles mesure {a}°.', f'§{a}° (opposé par le sommet), {180 - a}° et {180 - a}° (supplémentaires).'

@gen('bissect')
def _(r):
    a = r.choice(range(10, 180, 2))
    if r.random() < .5: return f'§L’angle mesure {a}°. Mesure de chacun des deux angles obtenus ?', f'§{a} ÷ 2 = {tf(D(a) / 2)}°'
    return f'§Chacun des deux angles obtenus mesure {a // 2}°. Mesure de l’angle de départ ?', f'§{a // 2} × 2 = {a // 2 * 2}°'

@gen('equid')
def _(r):
    x = dec(r, 2, 12, 1); y = x if r.random() < .5 else x + dec(r, 1, 3, 1) * r.choice([1, -1])
    if y <= 0: y = x
    rep = 'oui, car il est à égale distance de A et de B' if x == y else 'non, car il n’est pas à égale distance de A et de B'
    return f'§MA = {tf(x)} cm et MB = {tf(y)} cm. M est-il sur la médiatrice de [AB] ?', f'§{rep[0].upper() + rep[1:]}.'

@gen('angtri')
def _(r):
    k = r.random()
    if k < .5:
        a = r.randint(10, 120); b = r.randint(10, 170 - a)
        return f'§Deux angles mesurent {a}° et {b}°. Troisième angle ?', f'§180 − ({a} + {b}) = {180 - a - b}°'
    if k < .75:
        s = r.choice(range(20, 170, 2))
        return f'§Triangle isocèle, angle au sommet principal {s}°. Angles à la base ?', f'§(180 − {s}) ÷ 2 = {(180 - s) // 2}° chacun'
    b = r.randint(10, 89)
    return f'§Triangle isocèle, un angle à la base mesure {b}°. Angle au sommet ?', f'§180 − 2 × {b} = {180 - 2 * b}°'

@gen('symconserv')
def _(r):
    k = r.random()
    if k < .35:
        x = dec(r, 1, 15, 1); return f'§[AB] mesure {tf(x)} cm. Longueur de [A′B′] ?', f'§{tf(x)} cm (la symétrie conserve les longueurs).'
    if k < .7:
        a = r.randint(5, 175); return f'§L’angle ABC mesure {a}°. Mesure de l’angle A′B′C′ ?', f'§{a}° (la symétrie conserve les angles).'
    x = dec(r, 1, 9, 1); return f'§Un cercle a un rayon de {tf(x)} cm. Rayon de son symétrique ?', f'§{tf(x)} cm (un cercle de même rayon).'

@gen('symcarreaux')
def _(r):
    n = r.randint(1, 9); c = r.choice(['gauche', 'droite']); o = 'droite' if c == 'gauche' else 'gauche'
    return f'§A est à {n} carreau{"x" if n > 1 else ""} à {c} de l’axe vertical. Où est A′ ?', f'§À {n} carreau{"x" if n > 1 else ""} à {o} de l’axe, sur la même ligne.'

@gen('effectifs')
def _(r):
    vals = r.choice([['A', 'B', 'C', 'D'], ['rouge', 'bleu', 'vert'], ['1', '2', '3', '4', '5']])
    n = r.randint(10, 18); L = [r.choice(vals) for _ in range(n)]
    cnt = ' ; '.join(f'{v} : {L.count(v)}' for v in vals)
    m = max(vals, key=L.count)
    return f'§Valeurs relevées : {" ; ".join(L)}.', f'§{cnt}. Effectif total : {n}.'

@gen('urne')
def _(r):
    cols = r.sample(['rouge', 'bleue', 'verte', 'jaune', 'noire'], 3)
    nb = [r.randint(1, 9) for _ in cols]; tot = sum(nb); i = r.randrange(3)
    pl = lambda n, w: f'{n} {w}' + ('s' if n > 1 else '')
    p = F(nb[i], tot)
    desc = f'{pl(nb[0], "boule " + cols[0]) if nb[0] == 1 else str(nb[0]) + " boules " + cols[0] + "s"}, {pl(nb[1], cols[1])}, {pl(nb[2], cols[2])}'
    return f'§Sac : {desc}. Probabilité de tirer une boule {cols[i]} ?', f'\\dfrac{{{nb[i]}}}{{{tot}}}' + (f' = {fr(p)}' if p.denominator != tot else '')

@gen('progcalc')
def _(r):
    ops = r.sample([('ajouter', 2, 9), ('multiplier par', 2, 5), ('soustraire', 1, 3)], 3)
    x = r.randint(4, 12); v = D(x); etapes = []  # jamais de nombre négatif en 6e
    for o, a, b in ops:
        k = r.randint(a, b); etapes.append(f'{o} {k}')
        v = v + k if o == 'ajouter' else v * k if o.startswith('mult') else v - k
    return f'§Choisir {x} ; ' + ' ; '.join(etapes) + '.', f'§{tf(v)}'

# ---------- 5e ----------
@gen('priorites5')
def _(r):
    a, b, c, d = r.randint(2, 12), r.randint(2, 9), r.randint(2, 9), r.randint(2, 6)
    forms = [(f'{a} + {b} \\times ({c} + {d})', a + b * (c + d)),
             (f'({a} + {b}) \\times ({c} + {d})', (a + b) * (c + d)),
             (f'{a * b} \\div {b} - {c} + {d}', a - c + d if a >= c else None),
             (f'{b} \\times [{a} + {c} \\times ({d} + 1)]', b * (a + c * (d + 1))),
             (f'{(a + c) * d} \\div {d} \\times {b}', (a + c) * b),
             (f'{a * 10} - {b} \\times {c} - {d}', a * 10 - b * c - d if a * 10 >= b * c + d else None),
             (f'\\dfrac{{{a * b + c * b}}}{{{a} + {c}}}', b),
             (f'{a} \\times {b} + {c} \\times {d}', a * b + c * d),
             (f'({a * d + 10} - {d} \\times {a}) \\times {b}', 10 * b)]
    q, v = r.choice([x for x in forms if x[1] is not None]); return q, D(v)

@gen('distrib')
def _(r):
    k = r.choice([3, 4, 5, 6, 7, 8, 9, 11, 12, 15, 25]); n = r.choice([99, 101, 102, 98, 21, 19, 1001, 999, 49, 51])
    if r.random() < .5: return f'{k} \\times {n}', D(k * n)
    a = r.choice([7, 13, 17, 23, 36, 47]); b, c = r.choice([(8, 2), (6, 4), (93, 7), (75, 25), (12, 8), (35, 65)])
    if r.random() < .5: return f'{a} \\times {b} + {a} \\times {c}', D(a * (b + c))
    return f'{a} \\times {b + c + 10} - {a} \\times {c + 10}', D(a * b)

@gen('divpardec')
def _(r):
    b = r.choice(['0.5', '0.2', '0.25', '1.5', '2.5', '0.4', '1.2', '0.8', '0.05', '0.3', '0.6'])
    q = D(r.randint(2, 40)); a = q * D(b)
    return f'{f(a)} \\div {f(b)}', q

@gen('div39')
def _(r):
    n = r.randint(100, 99999)
    if r.random() < .5: n = n - n % 9 + r.choice([0, 0, 3, 6])
    s = sum(map(int, str(n)))
    t3 = 'oui' if n % 3 == 0 else 'non'; t9 = 'oui' if n % 9 == 0 else 'non'
    return f'§${f(n)}$ est-il divisible par $3$ ? par $9$ ?', f'§Somme des chiffres : ${s}$. Par $3$ : {t3} ; par $9$ : {t9}.'

@gen('diviseurs')
def _(r):
    n = r.choice([12, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48, 50, 54, 56, 60, 63, 64, 72, 75, 80, 84, 90, 96, 100, 13, 17, 29, 31, 37])
    d = [k for k in range(1, n + 1) if n % k == 0]
    return f'§Liste des diviseurs de ${n}$.', '§' + ' ; '.join(f'${k}$' for k in d) + (' ($' + str(n) + '$ est premier).' if len(d) == 2 else '.')

@gen('multiple')
def _(r):
    b = r.choice([3, 4, 6, 7, 8, 9, 11, 12, 13, 15, 25]); a = b * r.randint(3, 40) + (0 if r.random() < .5 else r.randint(1, b - 1))
    q, rr = divmod(a, b)
    rep = f'oui : ${a} = {b} \\times {q}$.' if rr == 0 else f'non : ${a} = {b} \\times {q} + {rr}$, le reste n’est pas nul.'
    return f'§${a}$ est-il un multiple de ${b}$ ?', '§' + rep[0].upper() + rep[1:]

def rel(r, m=20, nd=None):
    """Relatif non nul, entier ou décimal."""
    nd = r.choice([0, 0, 1]) if nd is None else nd
    x = D(0)
    while x == 0: x = D(r.randint(-m * 10**nd, m * 10**nd)) / D(10**nd)
    return x
def par_(x): return f'({f(x)})' if x < 0 else f(x)
def sg(x): return f'({"+" if x > 0 else ""}{f(x)})'

@gen('comprel')
def _(r):
    a = rel(r, 12); b = r.choice([-a, a + r.choice([-1, 1]) * D(r.randint(1, 9)) / 10, rel(r, 12)])
    if b == a: b = -a
    return f'{f(a)} \\ \\ldots\\ {{{f(b)}}}', f'{f(a)} {"<" if a < b else ">"} {f(b)}'

@gen('addrel')
def _(r):
    a, b = rel(r), rel(r); return f'{sg(a)} + {sg(b)}', a + b

@gen('sousrel')
def _(r):
    a, b = rel(r), rel(r); return f'{sg(a)} - {sg(b)}', f'{sg(a)} + {sg(-b)} = {f(a - b)}'

@gen('sommealg')
def _(r):
    L = [D(r.choice([-1, 1]) * r.randint(1, 15)) for _ in range(4)]
    q = f(L[0]) + ''.join(f' {"+" if x > 0 else "-"} {f(abs(x))}' for x in L[1:])
    p, n = sum(x for x in L if x > 0), -sum(x for x in L if x < 0)
    return q, (f'{f(p)} - {f(n)} = {f(sum(L))}' if p and n else sum(L))

from math import gcd
@gen('fracadd5')
def _(r):
    while True:
        d, e = r.choice([2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15]), r.choice([2, 3, 4, 5, 6, 7, 8, 9, 10, 12])
        a, b = r.randint(1, 2 * d - 1), r.randint(1, 2 * e - 1)
        if d != e and gcd(a, d) == 1 and gcd(b, e) == 1: break
    x, y = F(a, d), F(b, e); m = d * e // gcd(d, e)
    if r.random() < .5 or x <= y: op, v = '+', x + y
    else: op, v = '-', x - y
    na, nb = a * m // d, b * m // e; t = na + nb if op == '+' else na - nb
    fin = '' if gcd(t, m) == 1 else f' = {fr(v)}'
    return f'{fr_raw(a, d)} {op} {fr_raw(b, e)}', f'{fr_raw(na, m)} {op} {fr_raw(nb, m)} = {fr_raw(t, m)}{fin}'

@gen('compfrac')
def _(r):
    while True:
        d, e = r.sample([2, 3, 4, 5, 6, 7, 8, 9, 10, 12], 2); a, b = r.randint(1, d + 3), r.randint(1, e + 3)
        if gcd(a, d) == 1 and gcd(b, e) == 1 and F(a, d) != F(b, e) and abs(F(a, d) - F(b, e)) < F(1, 2): break
    m = d * e // gcd(d, e); sg_ = '<' if F(a, d) < F(b, e) else '>'
    return f'{fr_raw(a, d)} \\ \\ldots\\ {fr_raw(b, e)}', f'{fr_raw(a, d)} {sg_} {fr_raw(b, e)} \\quad \\text{{car }} {fr_raw(a * m // d, m)} {sg_} {fr_raw(b * m // e, m)}'

@gen('carrecube')
def _(r):
    a, b, c = r.randint(2, 9), r.randint(2, 6), r.randint(2, 5)
    F_ = [(f'{a}^2 + {b}', a * a + b), (f'{b} \\times {a}^2', b * a * a), (f'{b}^3 - {c}', b**3 - c), (f'({b} + {c})^2', (b + c)**2),
          (f'{b}^2 + {c}^2', b * b + c * c), (f'{c}^3 + {a}^2', c**3 + a * a), (f'2 \\times {c}^3', 2 * c**3), (f'{a + 3}^2 - {a}^2', (a + 3)**2 - a * a),
          (f'(0{{,}}{a})^2', D(a * a) / 100), (f'10^3 - {a}^2 \\times 10', 1000 - a * a * 10)]
    q, v = r.choice(F_); return q, D(v)

@gen('substit')
def _(r):
    a, b, x = r.randint(2, 9), r.randint(1, 12), r.randint(2, 10)
    F_ = [(f'{a}x + {b}', a * x + b, f'{a} \\times {x} + {b}'), (f'{a}(x + {b})', a * (x + b), f'{a} \\times ({x} + {b})'),
          (f'x^2 + {b}', x * x + b, f'{x}^2 + {b}'), (f'{a * 12} - {a}x', a * 12 - a * x, f'{a * 12} - {a} \\times {x}'), (f'{b}x^2', b * x * x if b > 1 else None, f'{b} \\times {x}^2')]
    q, v, d = r.choice([z for z in F_ if z[1] is not None]); return f'{q} \\quad \\text{{pour }} x = {x}', f'{d} = {f(D(v))}'

@gen('develop')
def _(r):
    k, a, b = r.randint(2, 9), r.choice([1, 1, 2, 3, 4, 5]), r.randint(1, 9); s = r.choice('+-'); ax = 'x' if a == 1 else f'{a}x'
    if r.random() < .7: return f'{k}({ax} {s} {b})', f'{k * a}x {s} {k * b}'
    return f'{k}({b} {s} {ax})', f'{k * b} {s} {k * a}x'

@gen('factor')
def _(r):
    k = r.randint(2, 9)
    while True:
        a, b = r.randint(1, 7), r.randint(1, 9)
        if gcd(a, b) == 1: break
    s = r.choice('+-'); ax = 'x' if a == 1 else f'{a}x'
    return f'{k * a}x {s} {k * b}', f'{k}({ax} {s} {b})'

@gen('reduire')
def _(r):
    a, b, c, d = r.randint(2, 9), r.randint(1, 12), r.randint(1, 9), r.randint(1, 12); s1, s2 = r.choice('+-'), r.choice('+-')
    if s1 == '-' and c >= a: a, c = c + 2, a
    A = a + c if s1 == '+' else a - c
    if s2 == '-' and d >= b: b, d = d + 1, b
    B = b + d if s2 == '+' else b - d
    X = lambda k: 'x' if k == 1 else f'{k}x'
    return f'{X(a)} + {b} {s1} {X(c)} {s2} {d}', f'{X(A)}' + (f' + {B}' if B else '')

@gen('equa')
def _(r):
    x = r.choice([D(r.randint(-9, 15)), D(r.randint(1, 40)) / 2]); a, b = r.randint(2, 9), r.randint(1, 15); t = r.randint(0, 3)
    if t == 0: return f'x + {b} = {f(x + b)}', f'x = {f(x + b)} - {b} = {f(x)}'
    if t == 1: return f'x - {b} = {f(x - b)}', f'x = {f(x - b)} + {b} = {f(x)}'
    x = abs(x) or D(4)
    if t == 2: return f'{a}x = {f(a * x)}', f'x = {f(a * x)} \\div {a} = {f(x)}'
    return f'{f(x + b)} = {b} + x', f'x = {f(x + b)} - {b} = {f(x)}'

@gen('vitesse')
def _(r):
    v = r.choice([4, 5, 12, 15, 18, 20, 24, 30, 50, 60, 70, 80, 90, 100, 110]); h2 = r.randint(1, 7); h = D(h2) / 2
    hh = f'{h2 // 2} h' + (' 30 min' if h2 % 2 else '') if h2 > 1 else '30 min'; d = v * h; t = r.randint(0, 2)
    if t == 0: return f'§Distance parcourue en {hh} à la vitesse moyenne de ${v}$ km/h ?', f'§${f(h)} \\times {v} = {f(d)}$ km'
    if t == 1: return f'§Vitesse moyenne si on parcourt ${f(d)}$ km en {hh} ?', f'§${f(d)} \\div {f(h)} = {v}$ km/h'
    return f'§Durée pour parcourir ${f(d)}$ km à la vitesse moyenne de ${v}$ km/h ?', f'§${f(d)} \\div {v} = {f(h)}$ h, soit {hh}'

@gen('tabval')
def _(r):
    a, b = r.randint(2, 9), r.randint(1, 15); xs = sorted(r.sample(range(0, 13), 3)); g, h = r.choice([(lambda x: a * x + b, f'{a}x + {b}'), (lambda x: a * x, f'{a}x'), (lambda x: a * (x + b), f'{a}(x + {b})'), (lambda x: x * x + b, f'x^2 + {b}')])
    return f'§${h}$ pour $x = {xs[0]}$, $x = {xs[1]}$ et $x = {xs[2]}$', '§' + ' ; '.join(f'${f(D(g(x)))}$' for x in xs)

@gen('angtriq')
def _(r):
    t = r.randint(0, 3)
    if t == 0:
        a = r.randint(20, 100); b = r.randint(15, 160 - a); return f'§Deux angles mesurent ${a}°$ et ${b}°$.', f'§$180 - {a} - {b} = {180 - a - b}$, soit ${180 - a - b}°$'
    if t == 1:
        a = r.randint(12, 78); return f'§Triangle rectangle ; un angle aigu mesure ${a}°$.', f'§$90 - {a} = {90 - a}$, soit ${90 - a}°$'
    if t == 2:
        a = r.randint(20, 80); return f'§Triangle isocèle ; un angle à la base mesure ${a}°$. Angle au sommet ?', f'§$180 - 2 \\times {a} = {180 - 2 * a}$, soit ${180 - 2 * a}°$'
    a = r.randrange(20, 140, 2); return f'§Triangle isocèle ; l’angle au sommet mesure ${a}°$. Angle à la base ?', f'§$(180 - {a}) \\div 2 = {(180 - a) // 2}$, soit ${(180 - a) // 2}°$'

@gen('airetripar')
def _(r):
    b, h = D(r.randint(4, 30)) / 2, D(r.randint(4, 24)) / 2
    if r.random() < .5: return f'§Triangle : base ${f(b)}$ cm, hauteur ${f(h)}$ cm', f'§${f(b)} \\times {f(h)} \\div 2 = {f(b * h / 2)}$ cm²'
    return f'§Parallélogramme : base ${f(b)}$ cm, hauteur ${f(h)}$ cm', f'§${f(b)} \\times {f(h)} = {f(b * h)}$ cm²'

@gen('volprisme')
def _(r):
    t = r.randint(0, 3)
    if t == 0: a, b, c = (r.randint(2, 12) for _ in range(3)); return f'§Pavé droit de ${a}$ cm, ${b}$ cm et ${c}$ cm', f'§${a} \\times {b} \\times {c} = {f(D(a * b * c))}$ cm³'
    if t == 1: A, h = D(r.randint(10, 90)) / 2, r.randint(2, 15); return f'§Prisme droit : aire de la base ${f(A)}$ cm², hauteur ${h}$ cm', f'§${f(A)} \\times {h} = {f(A * h)}$ cm³'
    if t == 2:
        a, b, h = r.randint(3, 10), r.randint(3, 10), r.randint(4, 12); return f'§Prisme droit de hauteur ${h}$ cm ; base : triangle rectangle dont les côtés de l’angle droit mesurent ${a}$ cm et ${b}$ cm', f'§${a} \\times {b} \\div 2 \\times {h} = {f(D(a * b * h) / 2)}$ cm³'
    a = r.randint(2, 12); return f'§Cube d’arête ${a}$ cm', f'§${a}^3 = {f(D(a**3))}$ cm³'

@gen('volcyl')
def _(r):
    R, h = r.randint(1, 10), r.randint(2, 15); k = R * R * h; import math
    if r.random() < .35: return f'§Aire d’un disque de rayon ${R}$ cm', f'§$\\pi \\times {R}^2 = {R * R if R > 1 else ""}\\pi \\approx {f(D(str(round(math.pi * R * R, 1))))}$ cm²'
    return f'§Volume d’un cylindre de rayon ${R}$ cm et de hauteur ${h}$ cm', f'§$\\pi \\times {R}^2 \\times {h} = {f(D(k))}\\pi \\approx {f(D(str(round(math.pi * k))))}$ cm³'

@gen('convvol')
def _(r):
    a = D(r.randint(2, 950)) / 10; Q = [('m³', 'dm³', 1000), ('dm³', 'cm³', 1000), ('L', 'cm³', 1000), ('m³', 'L', 1000), ('dm³', 'L', 1), ('cm³', 'mL', 1), ('cL', 'cm³', 10), ('hL', 'L', 100)]
    u, v, k = r.choice(Q)
    if r.random() < .5: return f'§${f(a)}$ {u} = … {v}', f'§${f(a * k)}$ {v}'
    return f'§${f(a * k)}$ {v} = … {u}', f'§${f(a)}$ {u}'

@gen('moyenne')
def _(r):
    n = r.choice([4, 5, 5, 8]); L = [r.randint(3, 20) for _ in range(n)]; S = sum(L)
    while S % (n if n != 5 else 1) and (S * 100) % n: L[0] += 1; S = sum(L)
    return '§' + ' ; '.join(f'${x}$' for x in L), f'§${S} \\div {n} = {f(D(S) / n)}$'

@gen('freq')
def _(r):
    N = r.choice([20, 25, 40, 50, 80, 200]); k = r.randint(1, N - 1); x = D(k) / N; fr_ = fr(F(k, N))
    return f'§${k}$ sur un effectif total de ${N}$', f'§${fr_} = {f(x)}$, soit ${f(x * 100)}\\,\\%$'

@gen('proba5')
def _(r):
    t = r.randint(0, 2)
    if t == 0:
        a, b, c = r.randint(1, 8), r.randint(1, 8), r.randint(1, 8); N = a + b + c
        return f'§Urne : ${a}$ boule{"s" if a > 1 else ""} rouge{"s" if a > 1 else ""}, ${b}$ bleue{"s" if b > 1 else ""}, ${c}$ verte{"s" if c > 1 else ""}. Probabilité de tirer une boule qui n’est pas rouge ?', f'§${fr_raw(b + c, N)}' + (f' = {fr(F(b + c, N))}' if gcd(b + c, N) > 1 else '') + '$'
    N = r.choice([6, 8, 10, 12, 20])
    if t == 1:
        k = r.randint(2, N - 1); q = N - k; return f'§Dé équilibré à ${N}$ faces numérotées de $1$ à ${N}$. Probabilité d’obtenir un nombre strictement plus grand que ${k}$ ?', f'§${fr_raw(q, N)}' + (f' = {fr(F(q, N))}' if gcd(q, N) > 1 else '') + '$'
    k = r.choice([2, 3, 4, 5]); q = N // k; return f'§Dé équilibré à ${N}$ faces numérotées de $1$ à ${N}$. Probabilité d’obtenir un multiple de ${k}$ ?', f'§${fr_raw(q, N)}' + (f' = {fr(F(q, N))}' if gcd(q, N) > 1 else '') + '$'

# ---------- 4e ----------
def fq(x):
    """Fraction signée, le signe devant le trait."""
    x = F(x); a = abs(x); t = str(a.numerator) if a.denominator == 1 else fr_raw(a.numerator, a.denominator)
    return ('-' if x < 0 else '') + t
def fpar(x): return f'\\left({fq(x)}\\right)' if x < 0 else fq(x)
def fraleat(r, m=9, signe=.4):
    while True:
        b = r.randint(2, m); a = r.randint(1, m + 3)
        if gcd(a, b) == 1: return F(a, b) * (-1 if r.random() < signe else 1)

@gen('mulrel')
def _(r):
    while True:
        a, b = rel(r, 12, r.choice([0, 0, 1])), rel(r, 10, 0)
        if min(abs(a), abs(b)) > 1 and min(a, b) < 0: break
    return f'{f(a)} \\times {par_(b)}', a * b

@gen('divrel')
def _(r):
    while True:
        b, q = rel(r, 10, 0), rel(r, 12, r.choice([0, 0, 1]))
        if min(abs(b), abs(q)) > 1 and min(b, q) < 0: break
    return f'{f(b * q)} \\div {par_(b)}', q

@gen('prodrel')
def _(r):
    L = [D(r.choice([-1, 1, -1]) * r.randint(2, 5)) for _ in range(r.choice([3, 4]))]
    if min(L) > 0: L[1] = -L[1]
    k = sum(x < 0 for x in L); p = D(1)
    for x in L: p *= x
    return f(L[0]) + ''.join(f' \\times {par_(x)}' for x in L[1:]), f'§${k}$ facteur{"s" if k > 1 else ""} négatif{"s" if k > 1 else ""} : le produit est {"négatif" if k % 2 else "positif"} et vaut ${f(p)}$.'

@gen('priorel')
def _(r):
    while True:
        a, b, c = rel(r, 12, 0), rel(r, 9, 0), rel(r, 9, 0)
        if min(abs(b), abs(c)) > 1 and min(b, c) < 0 and a + b: break
    t = r.randint(0, 2)
    if t == 0: return f'{f(a)} + {par_(b)} \\times {par_(c)}', f'{f(a)} + {par_(b * c)} = {f(a + b * c)}'
    if t == 1: return f'{f(a)} - {par_(b)} \\times {par_(c)}', f'{f(a)} - {par_(b * c)} = {f(a - b * c)}'
    d = a + b; return f'({f(a)} {"+" if b > 0 else "-"} {f(abs(b))}) \\times {par_(c)}', f'{f(d)} \\times {par_(c)} = {f(d * c)}'

@gen('facprem')
def _(r):
    while True:
        N = 1; P = []
        for p in r.choices([2, 2, 2, 3, 3, 5, 5, 7, 11, 13], k=r.choice([3, 4, 5])): N *= p; P.append(p)
        if 40 <= N <= 1500 and len(set(P)) > 1: break
    P.sort(); e = ' \\times '.join(str(p) if P.count(p) == 1 else f'{p}^{{{P.count(p)}}}' for p in sorted(set(P)))
    return f(N), f'{f(N)} = {e}'

@gen('irred')
def _(r):
    while True:
        a, b, k = r.randint(2, 15), r.randint(2, 15), r.choice([6, 10, 12, 14, 15, 18, 21, 22, 26, 30, 35])
        if gcd(a, b) == 1 and a * k < 400 and b * k < 400: return fr_raw(a * k, b * k), f'\\dfrac{{{a} \\times {k}}}{{{b} \\times {k}}} = {fr_raw(a, b)}'

@gen('fracaddrel')
def _(r):
    while True:
        a, b = fraleat(r), fraleat(r); op = r.choice([1, -1])
        if a.denominator != b.denominator and (a < 0 or b < 0 or op < 0): break
    m = a.denominator * b.denominator // gcd(a.denominator, b.denominator); u, v = a * m, b * m; t = u + op * v
    sig = lambda z: ('-' if z < 0 else '') + fr_raw(abs(int(z)), m); par = lambda z: f'\\left({sig(z)}\\right)' if z < 0 else sig(z)
    e = f'{sig(u)} {"+" if op > 0 else "-"} {par(v)} = {sig(t) if t else 0}'
    return f'{fq(a)} {"+" if op > 0 else "-"} {fpar(b)}', e + (f' = {fq(a + op * b)}' if t and gcd(int(abs(t)), m) > 1 else '')

@gen('fracmul')
def _(r):
    a, b = fraleat(r), fraleat(r, 9, .35); p = a * b; N, M = abs(a.numerator * b.numerator), a.denominator * b.denominator; s = '-' if p < 0 else ''
    return f'{fq(a)} \\times {fpar(b)}', f'{s}\\dfrac{{{abs(a.numerator)} \\times {abs(b.numerator)}}}{{{a.denominator} \\times {b.denominator}}} = {s}{fr_raw(N, M)}' + (f' = {fq(p)}' if gcd(N, M) > 1 else '')

@gen('fracdiv')
def _(r):
    a, b = fraleat(r), fraleat(r, 9, .35)
    if r.random() < .25: b = F(r.randint(2, 9))
    p = a / b; i = 1 / b; N, M = abs(a.numerator * i.numerator), a.denominator * i.denominator; s = '-' if p < 0 else ''
    return f'{fq(a)} \\div {fpar(b)}', f'{fq(a)} \\times {fpar(i)} = {s}{fr_raw(N, M)}' + (f' = {fq(p)}' if gcd(N, M) > 1 else '')

@gen('puis')
def _(r):
    a = r.choice([-5, -4, -3, -2, 2, 3, 4, 5, 10]); n = r.randint(2, 4 if abs(a) > 2 else 6); t = r.random()
    if a < 0 and t < .35: return f'{a}^{{{n}}}', f'-({" \\times ".join([str(-a)] * n)}) = {f(-(-a) ** n)}'
    return (f'({a})' if a < 0 else str(a)) + f'^{{{n}}}', ' \\times '.join([f'({a})' if a < 0 else str(a)] * n) + f' = {f(a ** n)}'

@gen('scient')
def _(r):
    m = D(r.randint(100, 999)) / 100; m = m if m % 1 else m + D('0.5'); k = r.choice([-6, -5, -4, -3, -2, 3, 4, 5, 6, 7])
    x = m * D(10) ** k; return f(x), f'{f(m)} \\times 10^{{{k}}}'

@gen('scientinv')
def _(r):
    m = D(r.randint(11, 99)) / 10; k = r.choice([-5, -4, -3, -2, -1, 2, 3, 4, 5, 6]); return f'{f(m)} \\times 10^{{{k}}}', m * D(10) ** k

@gen('puis10')
def _(r):
    a, b = r.randint(-6, 8), r.randint(-6, 6)
    while a == 0 or b == 0: a, b = r.randint(-6, 8), r.randint(-6, 6)
    if r.random() < .55: return f'10^{{{a}}} \\times 10^{{{b}}}', f'10^{{{a} + {par_(D(b))}}} = 10^{{{a + b}}}'
    return f'\\dfrac{{10^{{{a}}}}}{{10^{{{b}}}}}', f'10^{{{a} - {par_(D(b))}}} = 10^{{{a - b}}}'


def serie(typ, n, graine, par=8, titre='Série'):
    r = random.Random(graine); out = []
    for i in range(n):
        items, vus = [], set()
        for _ in range(par * 40):
            it = GEN[typ](r)
            if it[0] not in vus: vus.add(it[0]); items.append(it)
            if len(items) == par: break
        out.append(f'#### Exercice {titre} {i+1}\nCalculer :\n' + '\n'.join(f'{k+1}. ' + (q[1:] if q.startswith('§') else f'${q}$') for k, (q, _) in enumerate(items)))
        out.append('::: corrige\n' + '\n'.join(f'{k+1}. ' + (a[1:] if isinstance(a, str) and a.startswith('§') else f'${a if isinstance(a, str) else f(a)}$') for k, (_, a) in enumerate(items)) + '\n:::')
    return '\n\n'.join(out)

if __name__ == '__main__':
    t, n, g = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
    print(serie(t, n, g, titre=sys.argv[4] if len(sys.argv) > 4 else 'Série'))
