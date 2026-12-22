"""Génère des séries d'entraînement (énoncés + corrigés calculés) au format des fiches.
Usage : python3 manuels/outils/series.py <type> <nb_series> <graine>  → affiche le Markdown."""
import random, re, sys
from decimal import Decimal as D

def f(x):
    s = format(D(x).normalize(), 'f')
    if '.' in s: e, d = s.split('.')
    else: e, d = s, ''
    e = '{:,}'.format(int(e)).replace(',', '\\,') if e not in ('-0',) else e
    if len(d) > 3: d = '\\,'.join(d[i:i + 3] for i in range(0, len(d), 3))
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
    return f"{f(a)} \\div {b}", f"{f(a)} = {b} \\times {f(q)} + {rr}$ : quotient ${f(q)}$, reste ${rr}"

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
    from math import gcd
    while True:
        d = r.choice([2, 3, 4, 5, 6, 7, 8, 9, 10, 12]); d2 = d * r.choice([1, 2, 2, 3, 4])
        if d2 > 30: continue
        a, b = r.randint(1, 2 * d), r.randint(1, 2 * d2)
        if gcd(a, d) > 1 or gcd(b, d2) > 1: continue
        if r.random() < .5: a, b, d, d2 = b, a, d2, d
        x, y = F(a, d), F(b, d2)
        if r.random() < .5: return f'{fr_raw(a, d)} + {fr_raw(b, d2)}', fr(x + y)
        if x > y: return f'{fr_raw(a, d)} - {fr_raw(b, d2)}', fr(x - y)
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
    tout = r.choice([5, 10, 20, 20, 25, 25, 50, 50, 200, 500, 1000]); part = r.randint(1, tout - 1) if tout < 200 else tout // 100 * r.randint(3, 97)
    return f'{part} \\text{{ sur }} {f(tout)}', f'{f(D(part) * 100 / tout)}\\,\\%'

def tf(x): return f(x).replace('{,}', ',').replace('\\,', '\u202f')

def prix(x): x = D(x); return tf(x) if x == x.to_integral() else f'{x:.2f}'.replace('.', ',')
# objet au pluriel, prix unitaires réalistes, quantités possibles
OBJ = [('baguettes', ['1.05', '1.10', '1.15', '1.20', '1.30'], range(2, 11)), ('cahiers', ['1.50', '1.80', '2.40', '2.75', '3.20'], range(2, 13)),
       ('places de cinéma', ['6', '7.50', '8', '8.50', '9.20'], range(2, 9)), ('mètres de tissu', ['4.50', '6', '7.80', '9', '12.50'], range(2, 10)),
       ('kg de cerises', ['5.50', '6.40', '7', '7.80'], range(2, 7)), ('kg de pommes', ['1.90', '2.20', '2.50', '2.80'], range(2, 10)),
       ('stylos', ['0.90', '1.20', '1.45', '2.10'], range(2, 13)), ('tickets de manège', ['2.50', '3', '3.50'], range(2, 11))]
@gen('prop4')
def _(r):
    obj, P, Q = r.choice(OBJ); u = D(r.choice(P)); a, b = r.sample(list(Q), 2)
    de = lambda n: f'{n} {obj}'
    return f'§{de(a)} coûtent {prix(u * a)} €. Prix de {de(b)} ?', f'§{prix(u * a)} ÷ {a} = {prix(u)} et {prix(u)} × {b} = {prix(u * b)} : {de(b)} coûtent {prix(u * b)} €.'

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
    i, j = r.choice([(0, 3), (3, 0), (3, 5), (5, 3), (3, 6), (6, 3), (5, 6), (6, 5), (4, 5), (5, 4), (4, 6), (3, 4), (4, 3), (1, 3), (3, 1), (2, 3), (3, 2), (0, 1), (1, 0), (2, 1), (0, 2)])
    x = dec(r, 1, 99, r.choice([0, 1, 1, 2])) if j > i else dec(r, 2, 99, r.choice([0, 0, 1])) if i - j < 3 else D(r.randint(12, 9800))
    if j > i and i == 0: x = dec(r, 1, 40, r.choice([1, 2]))
    y = x * D(10) ** (j - i)
    return f'§{tf(x)} {UL[i]} = … {UL[j]}', f'§{tf(x)} {UL[i]} = {tf(y)} {UL[j]}'

@gen('cercle')
def _(r):
    import math
    while True:  # on évite un arrondi au dixième qui tombe sur un entier (27,0)
        v = r.randint(2, 40) if r.random() < .7 else dec(r, 1, 20, 1)
        if all(round(k * float(v) * math.pi, 1) % 1 for k in (1, 2)): break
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
    if not mn: return f'{h % 24 if horaire else h} h'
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
    a = r.choice([r.randint(1, 89), r.randint(91, 179), 90, r.randint(1, 179)])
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
    if t == 0: return f'§Quelle distance parcourt-on en {hh} à la vitesse moyenne de ${v}$ km/h ?', f'§${f(h)} \\times {v} = {f(d)}$ km'
    if t == 1: return f'§Quelle est la vitesse moyenne si on parcourt ${f(d)}$ km en {hh} ?', f'§${f(d)} \\div {f(h)} = {v}$ km/h'
    return f'§Combien de temps faut-il pour parcourir ${f(d)}$ km à la vitesse moyenne de ${v}$ km/h ?', f'§${f(d)} \\div {v} = {f(h)}$ h' + (f', soit {hh}' if h2 % 2 else '')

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


import math
def ar(x, nd): return D(str(round(x, nd))) + 0
def f1(x): return f'{x:.1f}'.replace('.', '{,}')
TRIP = [(3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25), (20, 21, 29), (9, 40, 41)]
@gen('pyth')
def _(r):
    A, B, C = r.sample(['A', 'B', 'C', 'D', 'E', 'F', 'K', 'L', 'M', 'R', 'S', 'T'], 3); h, p, q = B + C, A + B, A + C; t = r.randint(0, 3)
    if t < 2:
        a, b, c = r.choice(TRIP); k = r.choice([D(1), D(2), D(3), D('0.5'), D('0.1'), D('1.5')]); a, b, c = a * k, b * k, c * k
        if t == 0: return f'§Triangle ${A}{B}{C}$ rectangle en ${A}$, ${p} = {f(a)}$ cm et ${q} = {f(b)}$ cm. Calculer ${h}$.', f'§${h}^2 = {f(a)}^2 + {f(b)}^2 = {f(c * c)}$, donc ${h} = {f(c)}$ cm.'
        return f'§Triangle ${A}{B}{C}$ rectangle en ${A}$, ${h} = {f(c)}$ cm et ${p} = {f(a)}$ cm. Calculer ${q}$.', f'§${q}^2 = {f(c)}^2 - {f(a)}^2 = {f(b * b)}$, donc ${q} = {f(b)}$ cm.'
    while True:
        a, b = r.randint(2, 12), r.randint(2, 12); u = a * a + b * b if t == 2 else abs(a * a - b * b)
        if u and math.isqrt(u) ** 2 != u: break
    v = f1(math.sqrt(u)); nd = ' Arrondir au millimètre.'
    if t == 2: return f'§Triangle ${A}{B}{C}$ rectangle en ${A}$, ${p} = {a}$ cm et ${q} = {b}$ cm. Calculer ${h}$.' + nd, f'§${h}^2 = {a}^2 + {b}^2 = {u}$, donc ${h} = \\sqrt{{{u}}} \\approx {v}$ cm.'
    a, b = max(a, b), min(a, b); return f'§Triangle ${A}{B}{C}$ rectangle en ${A}$, ${h} = {a}$ cm et ${p} = {b}$ cm. Calculer ${q}$.' + nd, f'§${q}^2 = {a}^2 - {b}^2 = {u}$, donc ${q} = \\sqrt{{{u}}} \\approx {v}$ cm.'

@gen('recip')
def _(r):
    A, B, C = r.sample(['A', 'B', 'C', 'D', 'E', 'F', 'K', 'L', 'M', 'R', 'S', 'T'], 3); a, b, c = r.choice(TRIP); k = r.choice([D(1), D(2), D('0.5'), D('0.2'), D('0.1')])
    if r.random() < .5: b += r.choice([-1, 1]) if b + 1 < c else -1
    a, b, c = a * k, b * k, c * k; ok = a * a + b * b == c * c; L = [f'{A}{B} = {f(a)}', f'{A}{C} = {f(b)}', f'{B}{C} = {f(c)}']; r.shuffle(L)
    return f'§${L[0]}$ cm, ${L[1]}$ cm et ${L[2]}$ cm', f'§${B}{C}^2 = {f(c * c)}$ et ${A}{B}^2 + {A}{C}^2 = {f(a * a)} + {f(b * b)} = {f(a * a + b * b)}$. ' + (f'Égalité : triangle **rectangle** en ${A}$.' if ok else 'Pas d’égalité : triangle **non rectangle**.')

def poln(L):
    """Écrit un polynôme [(coef, 'x^2'), …]."""
    o = ''
    for c, v in L:
        if c == 0: continue
        a = abs(c); t = (f(D(a)) if a != 1 or not v else '') + v
        o += (('-' if c < 0 else '') if not o else (' - ' if c < 0 else ' + ')) + t
    return o or '0'
def nz(r, a, b):
    while True:
        x = r.randint(a, b)
        if x: return x
@gen('develop4')
def _(r):
    k, a, b = nz(r, -7, 9), nz(r, -6, 8), nz(r, -9, 9)
    if k == 1: k = 4
    if r.random() < .4: return f'{poln([(k, "x")])}({poln([(a, "x"), (b, "")])})', poln([(k * a, 'x^2'), (k * b, 'x')])
    if k == -1: k = -3
    return f'{k}({poln([(a, "x"), (b, "")])})', poln([(k * a, 'x'), (k * b, '')])

@gen('devred')
def _(r):
    k, a, b, c, d = nz(r, -6, 8), nz(r, -5, 7), nz(r, -9, 9), nz(r, -9, 9), nz(r, -12, 12)
    if abs(k) == 1: k *= 3
    u = poln([(k * a, 'x'), (k * b, '')])
    if r.random() < .5: return f'{k}({poln([(a, "x"), (b, "")])}) {"+" if c > 0 else "-"} {poln([(abs(c), "x")])}', f'{u} {"+" if c > 0 else "-"} {poln([(abs(c), "x")])} = {poln([(k * a + c, "x"), (k * b, "")])}'
    q = r.randint(2, 6); return f'{k}({poln([(a, "x"), (b, "")])}) + {q}({poln([(c, "x"), (d, "")])})', f'{u} {"+" if q * c > 0 else "-"} {poln([(abs(q * c), "x"), (q * d if q * c > 0 else q * d, "")])} = {poln([(k * a + q * c, "x"), (k * b + q * d, "")])}'

@gen('factor4')
def _(r):
    while True:
        k, a, b = r.randint(2, 9), r.randint(1, 9), nz(r, -9, 9)
        if gcd(a, abs(b)) == 1: break
    if r.random() < .35: return poln([(k * a, 'x^2'), (k * b, 'x')]), f'{k}x({poln([(a, "x"), (b, "")])})'
    return poln([(k * a, 'x'), (k * b, '')]), f'{k}({poln([(a, "x"), (b, "")])})'

@gen('equa4')
def _(r):
    x = r.choice([D(r.randint(-9, 9)), D(r.randint(-9, 9)), D(r.randint(-9, 9)) / 2]); a, b = nz(r, -7, 9), nz(r, -12, 15)
    if abs(a) == 1: a *= 3
    c = a * x + b; return f'{poln([(a, "x"), (b, "")])} = {f(c)}', f'{poln([(a, "x")])} = {f(c - b)}, \\text{{ donc }} x = {f(x)}'

@gen('equa4b')
def _(r):
    x = r.choice([D(r.randint(-9, 9)), D(r.randint(-9, 9)), D(r.randint(-9, 9)) / 2])
    while True:
        a, c, b = nz(r, 2, 9), nz(r, -5, 7), nz(r, -12, 15); d = (a - c) * x + b
        if a - c > 1 and d == int(d) and d: break
    d = int(d); return f'{poln([(a, "x"), (b, "")])} = {poln([(c, "x"), (d, "")])}', f'{poln([(a - c, "x")])} = {d - b}, \\text{{ donc }} x = {f(x)}'

@gen('prop4e')
def _(r):
    while True:
        a, k, c = r.randint(2, 12), D(r.randint(3, 40)) / r.choice([2, 4, 5, 10]), r.randint(2, 20)
        if a != c and k != int(k): break
    b, x = a * k, c * k; L_ = [(a, c, b, x), (b, x, a, c)]; p, q, u, v = r.choice(L_)
    return f'\\dfrac{{{f(p)}}}{{{f(u)}}} = \\dfrac{{{f(q)}}}{{x}}', f'x = {f(u)} \\times {f(q)} \\div {f(p)} = {f(v)}'

@gen('convvit')
def _(r):
    t = r.randint(0, 3); m = D(r.randint(2, 70)) / 2
    if t == 0: return f'§${f(m * D("3.6"))}$ km/h en m/s', f'§${f(m * D("3.6"))} \\div 3{{,}}6 = {f(m)}$ m/s'
    if t == 1: return f'§${f(m)}$ m/s en km/h', f'§${f(m)} \\times 3{{,}}6 = {f(m * D("3.6"))}$ km/h'
    q = D(r.randint(1, 60)) / 1000
    if t == 2: return f'§${f(q)}$ m³/s en L/min', f'§${f(q)} \\times 1\\,000 \\times 60 = {f(q * 60000)}$ L/min'
    return f'§${f(q * 60000)}$ L/min en m³/s', f'§${f(q * 60000)} \\div 60 \\div 1\\,000 = {f(q)}$ m³/s'

@gen('thales')
def _(r):
    while True:
        am, k = D(r.randint(4, 24)) / 2, D(r.choice([150, 200, 250, 300, 400])) / 100; an, mn = D(r.randint(4, 24)) / 2, D(r.randint(4, 20)) / 2; ab, ac, bc = am * k, an * k, mn * k
        if max(ab, ac, bc) < min(ab + ac, ab + bc, ac + bc) and an != am: break
    t = r.randint(0, 2); e = '\\dfrac{AM}{AB} = \\dfrac{AN}{AC} = \\dfrac{MN}{BC}'
    if t == 0: return f'§$AM = {f(am)}$ cm, $AB = {f(ab)}$ cm et $AN = {f(an)}$ cm. Calculer $AC$.', f'§$AC = {f(ab)} \\times {f(an)} \\div {f(am)} = {f(ac)}$ cm'
    if t == 1: return f'§$AM = {f(am)}$ cm, $AB = {f(ab)}$ cm et $BC = {f(bc)}$ cm. Calculer $MN$.', f'§$MN = {f(am)} \\times {f(bc)} \\div {f(ab)} = {f(mn)}$ cm'
    return f'§$AN = {f(an)}$ cm, $AC = {f(ac)}$ cm et $MN = {f(mn)}$ cm. Calculer $BC$.', f'§$BC = {f(ac)} \\times {f(mn)} \\div {f(an)} = {f(bc)}$ cm'

@gen('cosi')
def _(r):
    A, B, C = r.sample(['A', 'B', 'C', 'D', 'E', 'F', 'K', 'M', 'R', 'S', 'T'], 3); d, h = f'{A}{B}', f'{B}{C}'; ang = f'\\widehat{{{A}{B}{C}}}'; t = r.randint(0, 2); w = r.randint(15, 75); c = math.cos(math.radians(w)); p = f'§Triangle ${A}{B}{C}$ rectangle en ${A}$. '
    if t == 0: H = r.randint(4, 20); return p + f'${h} = {H}$ cm et ${ang} = {w}°$. Calculer ${d}$.', f'§${d} = {H} \\times \\cos({w}°) \\approx {f1(H * c)}$ cm'
    if t == 1: x = r.randint(3, 12); return p + f'${d} = {x}$ cm et ${ang} = {w}°$. Calculer ${h}$.', f'§${h} = {x} \\div \\cos({w}°) \\approx {f1(x / c)}$ cm'
    H = r.randint(6, 20); x = r.randint(2, H - 1); return p + f'${d} = {x}$ cm et ${h} = {H}$ cm. Calculer ${ang}$.', f'§$\\cos({ang}) = {fr_raw(x, H)}$, donc ${ang} \\approx {f(ar(math.degrees(math.acos(x / H)), 0))}°$'

@gen('agrand')
def _(r):
    k = r.choice([D(2), D(3), D(4), D(5), D(10), D('1.5'), D('0.5'), D('0.1'), D('0.2')]); g = 'agrandissement' if k > 1 else 'réduction'; t = r.randint(0, 2); x = r.randint(2, 20)
    if t == 0: return f'§Une longueur de ${x}$ cm ; {g} de rapport ${f(k)}$', f'§${x} \\times {f(k)} = {f(x * k)}$ cm'
    x *= 4; e = t + 1; return f'§{"Une aire" if t == 1 else "Un volume"} de ${x}$ cm{"²³"[t - 1]} ; {g} de rapport ${f(k)}$', f'§${x} \\times {f(k)}^{e} = {f(x * k ** e)}$ cm{"²³"[t - 1]}'

@gen('volpyr')
def _(r):
    t = r.randint(0, 2); h = r.randint(2, 15)
    if t == 0: B = r.randint(4, 40) * 3; return f'§Pyramide : aire de la base ${B}$ cm², hauteur ${h}$ cm', f'§$\\dfrac{{{B} \\times {h}}}{{3}} = {f(D(B * h) / 3)}$ cm³'
    if t == 1: a, h = r.randint(2, 12), r.randint(1, 6) * 3; return f'§Pyramide à base carrée de côté ${a}$ cm, hauteur ${h}$ cm', f'§$\\dfrac{{{a}^2 \\times {h}}}{{3}} = {f(D(a * a * h) / 3)}$ cm³'
    a, b, h = r.randint(2, 12), r.randint(2, 12), r.randint(1, 6) * 3; b += (a == b); return f'§Pyramide à base rectangulaire de ${a}$ cm sur ${b}$ cm, hauteur ${h}$ cm', f'§$\\dfrac{{{a} \\times {b} \\times {h}}}{{3}} = {f(D(a * b * h) / 3)}$ cm³'

@gen('volcone')
def _(r):
    R, h = r.randint(1, 10), r.randint(1, 6) * 3; k = R * R * h // 3
    return f'§Cône de rayon ${R}$ cm et de hauteur ${h}$ cm', f'§$\\dfrac{{\\pi \\times {R}^2 \\times {h}}}{{3}} = {f(D(k)) if k > 1 else ""}\\pi \\approx {f(ar(math.pi * k, 0))}$ cm³'

@gen('mediane')
def _(r):
    N = r.randint(7, 12); L_ = [r.randint(4, 30) for _ in range(N)]; S = sorted(L_); q = '§' + ' ; '.join(f'${x}$' for x in L_); o = '§' + ' ; '.join(f'${x}$' for x in S)
    if N % 2: return q, o + f'. $N = {N}$ : la médiane est la ${(N + 1) // 2}$e valeur, ${S[N // 2]}$.'
    a, b = S[N // 2 - 1], S[N // 2]; return q, o + f'. $N = {N}$ : $({a} + {b}) \\div 2 = {f(D(a + b) / 2)}$. Une médiane est ${f(D(a + b) / 2)}$.'

@gen('procontr')
def _(r):
    t = r.randint(0, 2)
    if t == 0: p = D(r.randint(1, 99)) / 100; return f'p = {f(p)}', f'1 - {f(p)} = {f(1 - p)}'
    if t == 1: b = r.randint(3, 20); a = r.randint(1, b - 1); return f'p = {fr(F(a, b))}', f'1 - {fr(F(a, b))} = {fr(1 - F(a, b))}'
    p = r.randint(1, 99); return f'p = {p}\\,\\%', f'100\\,\\% - {p}\\,\\% = {100 - p}\\,\\%'

@gen('pourcent4')
def _(r):
    t = r.randint(0, 2)
    if t == 0: p, q = r.choice([5, 8, 12, 15, 20, 30, 35, 45, 60, 75]), r.randint(2, 30) * 10; return f'§${p}\\,\\%$ de ${q}$', f'§$\\dfrac{{{p}}}{{100}} \\times {q} = {f(D(p * q) / 100)}$'
    if t == 1: N = r.choice([20, 25, 40, 50, 80, 200]); k = r.randint(1, N - 1); return f'§Quel pourcentage représentent ${k}$ sur ${N}$ ?', f'§$\\dfrac{{{k}}}{{{N}}} \\times 100 = {f(D(k * 100) / N)}$, soit ${f(D(k * 100) / N)}\\,\\%$'
    p, q = r.choice([5, 10, 15, 20, 25, 30, 40]), r.randint(2, 20) * 10; h = r.random() < .5; m = D(p * q) / 100
    return f'§${q}$ € {"augmentés" if h else "diminués"} de ${p}\\,\\%$', f'§$\\dfrac{{{p}}}{{100}} \\times {q} = {f(m)}$ et ${q} {"+" if h else "-"} {f(m)} = {f(q + m if h else q - m)}$, soit ${f(q + m if h else q - m)}$ €'

def cle(q):
    """Deux questions de même clé sont considérées comme identiques."""
    q = re.sub(r'\s+', ' ', q.lstrip('§').strip('$ .'))
    return q
CLES = {'fracadd': lambda q, a: ' '.join(sorted(q.split(' '))), 'bissect': lambda q, a: max(map(int, re.findall(r'\d+', a))), 'cercle': lambda q, a: q.split(' ', 1)[1], 'symcarreaux': lambda q, a: q}

def refaire(fichier, titres, typ, graine, exclus=()):
    """Remplace sur place les questions des séries citées (énoncé et corrigé), sans doublon dans le chapitre."""
    s = open(fichier, encoding='utf-8').read(); r = random.Random(graine); k = CLES.get(typ, lambda q, a: cle(q))
    reste = s
    for t in titres: reste = re.sub(r'(#### Exercice ' + re.escape(t) + r'\n).*?\n:::\n', '', reste, flags=re.S)
    vus = set(exclus); ecrit = lambda x: x[1:] if isinstance(x, str) and x.startswith('§') else f'${x if isinstance(x, str) else f(x)}$'
    for t in titres:
        m = re.search(r'(#### Exercice ' + re.escape(t) + r'\n[^\n]*\n)(.*?)(\n+::: corrige\n)(.*?)(\n:::)', s, re.S); n = len(re.findall(r'^\d+\. ', m[2], re.M)); Q = []
        while len(Q) < n:
            q, a = GEN[typ](r); c = k(q, a)
            if c in vus or q.lstrip('§') in reste: continue
            vus.add(c); Q.append((q, a))
        num = lambda i: '\n'.join(f'{j + 1}. {ecrit(x[i])}' for j, x in enumerate(Q))
        s = s[:m.start()] + m[1] + num(0) + m[3] + num(1) + m[5] + s[m.end():]
    open(fichier, 'w', encoding='utf-8').write(s)

# ---------- 2de ----------
def _iv(a, b, t): return f"{'[' if t[0]=='f' else ']'}{a if a is not None else '-' + chr(92) + 'infty'} \\,;\\, {b if b is not None else '+' + chr(92) + 'infty'}{']' if t[1]=='f' else '['}"
def iv(a, b, t): return _iv(a, b, ('o' if a is None else t[0]) + ('o' if b is None else t[1]))

@gen('ineqint')
def _(r):
    a = r.randint(-12, 9); b = a + r.randint(1, 12); s = r.choice(['ff', 'oo', 'fo', 'of']); q = r.randint(0, 3); i = lambda c: '\\leqslant' if c == 'f' else '<'; g = lambda c: '\\geqslant' if c == 'f' else '>'
    if q < 2: return f'{a} {i(s[0])} x {i(s[1])} {b}', iv(a, b, s)
    if q == 2: return f'x {g(s[0])} {a}', iv(a, None, s)
    return f'x {i(s[1])} {b}', iv(None, b, s)

@gen('capcup')
def _(r):
    while True:
        a, c = r.randint(-9, 5), r.randint(-9, 5); b, d = a + r.randint(2, 9), c + r.randint(2, 9)
        if len({a, b, c, d}) == 4 and max(a, c) < min(b, d): break
    s, t = r.choice(['ff', 'oo', 'fo', 'of']), r.choice(['ff', 'oo', 'fo', 'of'])
    lo, hi = max((a, s[0]), (c, t[0])), min((b, s[1]), (d, t[1])); l2, h2 = min((a, s[0]), (c, t[0])), max((b, s[1]), (d, t[1]))
    return f'§$I = {iv(a, b, s)}$ et $J = {iv(c, d, t)}$', f'§$I \\cap J = {iv(lo[0], hi[0], lo[1] + hi[1])}$ et $I \\cup J = {iv(l2[0], h2[0], l2[1] + h2[1])}$'

def _xa(a): return '|x|' if a == 0 else f'|x - {a}|' if a > 0 else f'|x + {-a}|'
@gen('absint')
def _(r):
    a, k = r.randint(-12, 12), r.randint(1, 9); return f'{_xa(a)} \\leqslant {k}', iv(a - k, a + k, 'ff')
@gen('intabs')
def _(r):
    a, k = r.randint(-12, 12), r.randint(1, 9); return f'x \\in {iv(a - k, a + k, "ff")}', f'{_xa(a)} \\leqslant {k}'

@gen('puisreg')
def _(r):
    a = r.choice([2, 3, 5, 7, 10, 11]); m, n_ = r.randint(-9, 9), r.randint(-9, 9); m, n_ = m or 4, n_ or -3; q = r.randint(0, 2)
    if q == 0: v = m + n_; e = f'{a}^{{{m}}} \\times {a}^{{{n_}}}'
    elif q == 1: v = m - n_; e = f'\\dfrac{{{a}^{{{m}}}}}{{{a}^{{{n_}}}}}'
    else: m = r.randint(2, 6); n_ = r.choice([-4, -3, -2, 2, 3, 4]); v = m * n_; e = f'\\left({a}^{{{m}}}\\right)^{{{n_}}}'
    return e, f'{a}^{{{v}}}'

@gen('racsimp')
def _(r):
    a, b = r.randint(2, 12), r.choice([2, 3, 5, 6, 7, 10, 11]); return f'\\sqrt{{{a*a*b}}}', f'\\sqrt{{{a*a} \\times {b}}} = {a}\\sqrt{{{b}}}'

@gen('racsom')
def _(r):
    b = r.choice([2, 3, 5, 7]); p, q = r.sample(range(2, 9), 2); k = r.choice([1, 1, 2, 3]); s = r.choice([1, -1]); v = p + s * k * q
    if v in (0, 1, -1): v = p + k * q; s = 1
    kq = '' if k == 1 else str(k)
    return f"\\sqrt{{{p*p*b}}} {'+' if s > 0 else '-'} {kq}\\sqrt{{{q*q*b}}}", f"{p}\\sqrt{{{b}}} {'+' if s > 0 else '-'} {k*q}\\sqrt{{{b}}} = {v}\\sqrt{{{b}}}"

def _s(c, t, first=False):
    """monôme signé"""
    if c == 0: return ''
    k = '' if abs(c) == 1 and t else str(abs(c)); return ('-' if c < 0 else '') + k + t if first else (' - ' if c < 0 else ' + ') + k + t
def poly2(a, b, c, x='x'):
    o = ''
    for k, t in ((a, x + '^2'), (b, x), (c, '')): o += _s(k, t, not o)
    return o or '0'
def aff(a, b, x='x'): return poly2(0, a, b, x)

@gen('idrdev')
def _(r):
    a, b = r.choice([1, 1, 1, 2, 3, 4, 5]), r.randint(1, 9); q = r.randint(0, 2)
    if a > 1 and b % a == 0: b += 1
    if q == 0: return f'({aff(a, b)})^2', poly2(a*a, 2*a*b, b*b)
    if q == 1: return f'({aff(a, -b)})^2', poly2(a*a, -2*a*b, b*b)
    return f'({aff(a, b)})({aff(a, -b)})', poly2(a*a, 0, -b*b)
@gen('idrfac')
def _(r):
    q, rep = GEN['idrdev'](r); return rep, q
@gen('dbldist')
def _(r):
    z = lambda m: r.choice([-1, 1]) * r.randint(1, m); a, b, c, d = r.choice([1, 2, 3, 4]), z(7), r.choice([1, 1, 2, 3, -1, -2]), z(7)
    return f'({aff(a, b)})({aff(c, d)})', poly2(a*c, a*d + b*c, b*d)

def _sol(n_, d): v = F(n_, d); return fr(v) if v >= 0 else '-' + fr(-v)
@gen('equcd')
def _(r):
    while True:
        a, c, b, d = r.randint(-7, 9), r.randint(-7, 9), r.randint(-12, 12), r.randint(-12, 12)
        if a and c and b and d and abs(a - c) > 1 and F(d - b, a - c).denominator <= 6: return f'{aff(a, b)} = {aff(c, d)}', f'x = {_sol(d - b, a - c)}'
@gen('prodnul')
def _(r):
    while True:
        a, b, c, d = r.randint(1, 5), r.randint(-9, 9), r.choice([-1, 1, 2, 3, 4]), r.randint(-9, 9); u, v = F(-b, a), F(-d, c)
        if b and d and u != v: break
    return f'({aff(a, b)})({aff(c, d)}) = 0', f'§$x = {_sol(-b, a)}$ ou $x = {_sol(-d, c)}$'
@gen('ineq1')
def _(r):
    while True:
        a, c, b, d = r.randint(-7, 9), r.choice([0, 0, r.randint(-6, 6)]), r.randint(-12, 12), r.randint(-12, 12)
        if a and b and d and abs(a - c) > 1 and F(d - b, a - c).denominator <= 5: break
    s = r.choice(['<', '>', '\\leqslant', '\\geqslant']); f_ = 'f' if 'q' in s else 'o'; v = _sol(d - b, a - c); inf = (s in ('<', '\\leqslant')) == (a - c > 0)
    I = iv(None, v, 'o' + f_) if inf else iv(v, None, f_ + 'o')
    if 'dfrac' in v: I = '\\left' + I[0] + I[1:-1] + '\\right' + I[-1]
    return f'{aff(a, b)} {s} {aff(c, d)}', I

@gen('affdeux')
def _(r):
    while True:
        a, b = r.choice([F(k) for k in range(-6, 7) if k] + [F(1, 2), F(-1, 2), F(3, 2)]), r.randint(-9, 9); u, v = r.sample(range(-6, 8), 2)
        if a.denominator == 1 or (u % 2 == 0 and v % 2 == 0): break
    u, v = sorted((u, v)); f = lambda x: int(a * x + b); k = '' if a == 1 else '-' if a == -1 else str(a) if a.denominator == 1 else fr(a) if a > 0 else '-' + fr(-a)
    return f'§$f({u}) = {f(u)}$ et $f({v}) = {f(v)}$', f"f(x) = {k}x{_s(b, '')}"

@gen('carineq')
def _(r):
    k = r.choice([4, 9, 16, 25, 36, 49, 64, 81, 100, 2, 3, 5, 6, 7, 10]); c = int(k ** .5 + 1e-9); v = str(c) if c * c == k else f'\\sqrt{{{k}}}'; q = r.choice(['=', '<', '>', '\\leqslant', '\\geqslant'])
    if q == '=': return f'x^2 = {k}', f'S = \\{{-{v} \\,;\\, {v}\\}}'
    if q in ('<', '\\leqslant'): return f'x^2 {q} {k}', 'S = ' + iv('-' + v, v, 'oo' if q == '<' else 'ff')
    o = 'o' if q == '>' else 'f'; return f'x^2 {q} {k}', 'S = ' + iv(None, '-' + v, 'o' + o) + ' \\,\\cup\\, ' + iv(v, None, o + 'o')

def _sg(r, quot):
    while True:
        a, c = r.choice([1, 1, 2, 3, -1, -2]), r.choice([1, 1, 2, -1]); p, q = r.sample(range(-9, 10), 2)
        if p and q: break
    b, d = -a * p, -c * q; s = r.choice(['<', '>', '\\leqslant', '\\geqslant']); e = f'\\dfrac{{{aff(a, b)}}}{{{aff(c, d)}}}' if quot else f'({aff(a, b)})({aff(c, d)})'
    lo, hi = min(p, q), max(p, q); f_ = 'f' if 'q' in s else 'o'; t = lambda v: 'o' if quot and v == q else f_
    dehors = (a * c > 0) == (s in ('>', '\\geqslant'))
    return f'{e} {s} 0', 'S = ' + (iv(None, lo, 'o' + t(lo)) + ' \\,\\cup\\, ' + iv(hi, None, t(hi) + 'o') if dehors else iv(lo, hi, t(lo) + t(hi)))
@gen('signprod')
def _(r): return _sg(r, False)
@gen('signquot')
def _(r): return _sg(r, True)

def _v(a, b=''): return f'\\overrightarrow{{{a}{b}}}'
def _dv(n_, x, y): return f'{n_}\\dbinom{{{x}}}{{{y}}}'
def _pt(n_, x, y): return f'{n_}({x} \\,;\\, {y})'
def sq(m):
    a = max(k for k in range(1, int(m ** .5) + 1) if m % (k * k) == 0); b = m // (a * a); return str(a) if b == 1 else ('' if a == 1 else str(a)) + f'\\sqrt{{{b}}}'

@gen('chasles')
def _(r):
    P = r.sample('ABCDEFGHKMNPRST', 4); q = r.randint(0, 3)
    if q == 0: return f'{_v(P[1], P[2])} + {_v(P[0], P[1])}', _v(P[0], P[2])
    if q == 1: return f'{_v(P[0], P[1])} - {_v(P[2], P[1])}', f'{_v(P[0], P[1])} + {_v(P[1], P[2])} = {_v(P[0], P[2])}'
    t = [_v(P[0], P[1]), _v(P[1], P[2]), _v(P[2], P[3])]; r.shuffle(t)
    if q == 2: return ' + '.join(t), _v(P[0], P[3])
    return f'{_v(P[0], P[1])} - {_v(P[0], P[2])}', f'{_v(P[2], P[0])} + {_v(P[0], P[1])} = {_v(P[2], P[1])}'

@gen('coordvec')
def _(r):
    while True:
        a, b, c, d = [r.randint(-8, 8) for _ in range(4)]
        if a != c and b != d: break
    x, y = c - a, d - b
    return f'§${_pt("A", a, b)}$ et ${_pt("B", c, d)}$', f'§${_dv(_v("AB"), x, y)}$ ; milieu $\\left({_sol(a + c, 2)} \\,;\\, {_sol(b + d, 2)}\\right)$ ; $AB = \\sqrt{{{x*x+y*y}}}' + ('' if sq(x*x+y*y) == f'\\sqrt{{{x*x+y*y}}}' else f' = {sq(x*x+y*y)}') + '$'

@gen('coli')
def _(r):
    z = lambda m: r.choice([-1, 1]) * r.randint(1, m); a, b = z(5), z(5); k, l = r.choice([-3, -2, 2, 3, 4]), r.choice([1, 2])
    if r.random() < .5: u, v = (a * l, b * l), (a * k, b * k)
    else: u, v = (a, b), (z(9), z(9))
    d = u[0] * v[1] - v[0] * u[1]; q = lambda n_: f'({n_})' if n_ < 0 else str(n_)
    return f'§${_dv(chr(92)+"vec{u}", *u)}$ et ${_dv(chr(92)+"vec{v}", *v)}$', f'§${u[0]} \\times {q(v[1])} - {q(v[0])} \\times {q(u[1])} = {d}$ : ' + ('colinéaires' if d == 0 else 'non colinéaires')

@gen('droite2')
def _(r):
    while True:
        m = r.choice([F(k) for k in range(-5, 6) if k] + [F(1, 2), F(-1, 2), F(3, 2), F(1, 3), F(-2, 3)]); p = r.randint(-8, 8); a, c = sorted(r.sample(range(-6, 7), 2))
        if all((m * t).denominator == 1 for t in (a, c)): break
    f = lambda x: int(m * x + p); k = '' if m == 1 else '-' if m == -1 else _sol(m.numerator, m.denominator)
    return f'§${_pt("A", a, f(a))}$ et ${_pt("B", c, f(c))}$', f"y = {k}x{_s(p, '')}"

@gen('inter2')
def _(r):
    while True:
        m, n_ = r.sample([k for k in range(-5, 6) if k], 2); x, y = r.randint(-5, 5), r.randint(-9, 9); p, q = y - m * x, y - n_ * x
        if abs(p) < 16 and abs(q) < 16: break
    return f'§$y = {aff(m, p)}$ et $y = {aff(n_, q)}$', f'({x} \\,;\\, {y})'

def de(x):
    x = F(x); return f(D(x.numerator) / D(x.denominator))
def _pc(x): return ('+' if x > 0 else '-') + de(abs(x))
@gen('evolsucc')
def _(r):
    while True:
        a, b = [r.choice([5, 10, 15, 20, 25, 30, 40, 50, 60]) * r.choice([1, -1]) for _ in range(2)]; m = (100 + a) * (100 + b)
        if m != 10000: break
    h = lambda t, d: f"{'Une' if d else 'une'} {'hausse' if t > 0 else 'baisse'} de ${abs(t)}$ %"
    c = lambda t: de(F(100 + t, 100)); return f'§{h(a, 1)}, puis {h(b, 0)}', f'§${c(a)} \\times {c(b)} = {de(F(m, 10000))}$ : ${_pc(F(m, 100) - 100)}$ %'

@gen('evolprix')
def _(r):
    while True:
        p = r.choice([20, 25, 40, 50, 60, 75, 80, 120, 150, 200, 240, 300, 400]); t = r.choice([5, 10, 15, 20, 25, 30, 40]) * r.choice([1, -1]); f = F(p * (100 + t), 100)
        if (f * 2).denominator == 1: break
    e = lambda x: de(x) if F(x).denominator == 1 else de(x) + '0'; c = de(F(100 + t, 100)); h = 'augmente' if t > 0 else 'baisse'
    if r.random() < .5: return f'§Un prix de ${p}$ € {h} de ${abs(t)}$ %. Prix final ?', f'§${p} \\times {c} = {e(f)}$ €'
    return f"§Après une {'hausse' if t > 0 else 'baisse'} de ${abs(t)}$ %, un prix est de ${e(f)}$ €. Prix initial ?", f'§$\\dfrac{{{e(f)}}}{{{c}}} = {p}$ €'

@gen('statserie')
def _(r):
    while True:
        n_ = r.choice([7, 8, 9, 10, 11, 12]); v = sorted(r.randint(2, 20) for _ in range(n_)); m = F(sum(v), n_)
        if (m * 10).denominator == 1: break
    c = lambda k: v[-(-k * n_ // 4) - 1]; me = F(v[(n_ - 1) // 2] + v[n_ // 2], 2)
    return '§' + ' ; '.join(f'${x}$' for x in v), f'§Moyenne ${de(m)}$ ; $Me = {de(me)}$ ; $Q_1 = {c(1)}$ ; $Q_3 = {c(3)}$'

@gen('probaf')
def _(r):
    while True:
        a, b, i_ = [F(r.randint(1, 80), 100) for _ in range(3)]; u = a + b - i_
        if i_ < min(a, b) and u < 1 and F(5, 100) < i_: break
    q = r.randint(0, 3); d = {'A': a, 'B': b, 'A \\cap B': i_, 'A \\cup B': u}; k = list(d)[q]; e = [f'$P({x}) = {de(y)}$' for x, y in d.items() if x != k]
    c = [f'{de(u)} + {de(i_)} - {de(b)}', f'{de(u)} + {de(i_)} - {de(a)}', f'{de(a)} + {de(b)} - {de(u)}', f'{de(a)} + {de(b)} - {de(i_)}'][q]
    return f'§{e[0]}, {e[1]} et {e[2]}. $P({k})$ ?', f'P({k}) = {c} = {de(d[k])}'

@gen('pourcpourc')
def _(r):
    while True:
        a, b, n_ = r.choice([20, 25, 30, 40, 50, 60, 75, 80]), r.choice([10, 15, 20, 25, 30, 40, 45, 50, 60, 70]), r.choice([200, 300, 400, 500, 600, 800, 1000]); x = F(a * n_, 100); y = x * b / 100
        if x.denominator == y.denominator == 1: break
    return f'§Sur ${de(n_)}$ élèves, ${a}$ % sont internes et, parmi eux, ${b}$ % font du sport.', f'§${int(x)}$ internes, dont ${int(y)}$ font du sport : ${de(y / n_ * 100)}$ % des élèves'

def _fi(a, b): x = F(a, b); return str(x.numerator) if x.denominator == 1 else f'\\dfrac{{{x.numerator}}}{{{x.denominator}}}'
@gen('condtab')
def _(r):
    while True:
        i_ = r.randint(4, 40); a, b = i_ + r.randint(3, 40), i_ + r.randint(3, 40)
        if a != b and max(F(i_, a).denominator, F(i_, b).denominator) < 13: break
    return f'§$A$ a ${a}$ éléments, $B$ a ${b}$ éléments et $A \\cap B$ a ${i_}$ éléments.', f'§$P_A(B) = {_fi(i_, a)}$ et $P_B(A) = {_fi(i_, b)}$'

@gen('arbprod')
def _(r):
    a, b, c = [F(r.choice([1, 2, 3, 4, 5, 6, 7, 8, 9, 5, 15, 35]), 10) for _ in range(3)]; a, b, c = [x if x < 1 else x / 10 for x in (a, b, c)]
    return f'§$P(A) = {de(a)}$, $P_A(B) = {de(b)}$ et $P_{{\\overline{{A}}}}(B) = {de(c)}$', f'§${de(a)} \\times {de(b)} = {de(a*b)}$ et ${de(1-a)} \\times {de(c)} = {de((1-a)*c)}$'

@gen('pyth')
def _(r):
    a, b, c = r.randint(2, 12), r.randint(2, 5), r.randint(1, 9); q = r.randint(0, 5); C = lambda *l: '§' + ' puis '.join(f'`{x}`' for x in l); R = lambda v: f'§`x` vaut ${v}$'
    if q == 0: return C(f'x = {a}', f'x = {b} * x', f'x = x - {c}'), R(a * b - c)
    if q == 1: a += 20; return C(f'x = {a} % {b + 1}', f'x = x + {c}'), R(a % (b + 1) + c)
    if q == 2: a += 20; return C(f'x = {a} // {b + 1}', 'x = x ** 2'), R((a // (b + 1)) ** 2)
    if q == 3: return C(f'a = {a}', f'x = a + {c}', f'a = {b}', 'x = x + a'), R(a + b + c)
    if q == 4: return C(f'x = {b}', f'x = x ** 2 + {c}'), R(b * b + c)
    return C(f'x = {a}', f'y = x + {b}', 'x = x * y'), R(a * (a + b))

@gen('ensemb')
def _(r):
    while True:
        A, B = [sorted(r.sample(range(1, 11), r.randint(4, 5))) for _ in range(2)]
        if A != B: break
    s = lambda X: '\\{' + ' \\,;\\, '.join(map(str, X)) + '\\}' if X else '\\varnothing'
    return f'§$A = {s(A)}$ et $B = {s(B)}$', f'§$A \\cap B = {s(sorted(set(A) & set(B)))}$ et $A \\cup B = {s(sorted(set(A) | set(B)))}$'

def serie(typ, n, graine, par=8, titre='Série'):
    r = random.Random(graine); out = []
    for i in range(n):
        items, vus = [], set()
        for _ in range(par * 40):
            it = GEN[typ](r)
            if it[0] not in vus: vus.add(it[0]); items.append(it)
            if len(items) == par: break
        out.append(f'#### Exercice {titre}{f" {i+1}" if n > 1 else ""}\nCalculer :\n' + '\n'.join(f'{k+1}. ' + (q[1:] if q.startswith('§') else f'${q}$') for k, (q, _) in enumerate(items)))
        out.append('::: corrige\n' + '\n'.join(f'{k+1}. ' + (a[1:] if isinstance(a, str) and a.startswith('§') else f'${a if isinstance(a, str) else f(a)}$') for k, (_, a) in enumerate(items)) + '\n:::')
    return '\n\n'.join(out)

if __name__ == '__main__':
    t, n, g = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
    print(serie(t, n, g, titre=sys.argv[4] if len(sys.argv) > 4 else 'Série'))
