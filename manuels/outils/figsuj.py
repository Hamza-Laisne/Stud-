"""Figures des sujets officiels de physique-chimie (redessinées d'après les sujets du ministère)."""
import math, random
from figures import *
from figures import _halo
from figpc import *
from figpc import _txt
NOIR = '#5B6478'
def bras(x, y, d, w=2.2, c=INK): return ch(f'M{x} {y}h{d}', c, w)
def leg_(x1, y1, x2, y2, t, a='start'):
    """Étiquette reliée par une flèche fine : le texte est en (x1, y1), la pointe en (x2, y2)."""
    dx = -5 if a == 'start' else 5
    return fleche(x1 + dx, y1 - 4, x2, y2, NOIR, 1.2, 5) + ''.join(T(x1, y1 + 14 * i, l, s=12, a=a, w=600) for i, l in enumerate(t.split('|')))
def grosse(x, y, w, h=34, ang=0, t='', f='#fff'):
    """Grosse flèche creuse partant de (x, y) vers la droite, tournée de ang degrés."""
    k = h * .27; p = h * .62
    return f'<g transform="translate({x:.1f},{y:.1f}) rotate({ang})"><path d="M0 {-k:.1f}H{w-p:.1f}V{-h/2:.1f}L{w} 0L{w-p:.1f} {h/2:.1f}V{k:.1f}H0Z" fill="{f}" stroke="{INK}" stroke-width="1.6"/></g>' + (T(x + (w - p) / 2 * math.cos(math.radians(ang)), y + (w - p) / 2 * math.sin(math.radians(ang)) + 4.5, t, s=13, w=700) if t else '')

# ---------- Tableau périodique avec A et Z ----------
ELT = [('Hydrogène', 'H', 1, 1, 0, 0), ('Hélium', 'He', 4, 2, 0, 7), ('Lithium', 'Li', 7, 3, 1, 0), ('Béryllium', 'Be', 9, 4, 1, 1), ('Bore', 'B', 11, 5, 1, 2), ('Carbone', 'C', 12, 6, 1, 3), ('Azote', 'N', 14, 7, 1, 4), ('Oxygène', 'O', 16, 8, 1, 5), ('Fluor', 'F', 19, 9, 1, 6), ('Néon', 'Ne', 20, 10, 1, 7), ('Sodium', 'Na', 23, 11, 2, 0), ('Magnésium', 'Mg', 24, 12, 2, 1), ('Aluminium', 'Al', 27, 13, 2, 2), ('Silicium', 'Si', 28, 14, 2, 3), ('Phosphore', 'P', 31, 15, 2, 4), ('Soufre', 'S', 32, 16, 2, 5), ('Chlore', 'Cl', 35, 17, 2, 6), ('Argon', 'Ar', 40, 18, 2, 7)]
def _el(x, y, w, h, nom, s, A='', Z='', f='#fff'):
    o = rect(x, y, w, h, f) + T(x + w / 2, y + 13, nom, NOIR, 9.6, w=600); X = x + w / 2 - 4
    return o + (T(X, y + 25, str(A), s=9.5, a='end', w=600) + T(X, y + 38, str(Z), s=9.5, a='end', w=600) if A else '') + T(X + 2 if A else x + w / 2, y + 36, s, s=18, a='start' if A else 'middle', w=700)
def _cle(x, y): return T(x, y + 12, 'X', s=34, w=700) + T(x - 21, y - 5, 'A', s=15, w=700) + T(x - 21, y + 15, 'Z', s=15, w=700) + leg_(x - 52, y - 6, x - 30, y - 10, 'nombre de nucléons', 'end') + leg_(x - 52, y + 14, x - 30, y + 10, 'numéro atomique', 'end') + leg_(x + 39, y + 4, x + 15, y, 'symbole de|l’élément')
def extrait(leg=''):
    w, h = 60, 44; o = [_el(6 + w * c, 6 + h * l, w, h, nom, s, A, Z, '#F5F8FF') for nom, s, A, Z, l, c in ELT]
    return svg(12 + 8 * w, 12 + 3 * h, o + [_cle(262, 26)], leg)
def cle(leg=''): return svg(330, 50, [_cle(190, 24)], leg)

# ---------- États de la matière (molécules en triangles) ----------
def _tri(x, y, a, r=6.2): return '<polygon points="' + ' '.join(f'{x+r*math.cos(math.radians(a+120*k-90)):.1f},{y+r*math.sin(math.radians(a+120*k-90)):.1f}' for k in range(3)) + f'" fill="#C3C9D8" stroke="{INK}" stroke-width="1"/>'
def etats3(leg=''):
    o = []; R_ = random.Random(4); W = 128
    for i, l in enumerate('ABC'): o += [rect(6 + W * i, 6, W, 22, '#EEF2FF'), T(6 + W * i + W / 2, 22, l, s=14, w=700), rect(6 + W * i, 28, W, 112, '#fff')]
    P = []
    while len(P) < 19:
        a, b = R_.uniform(20, 120), R_.uniform(41, 128)
        if all(math.hypot(a - c, b - d) > 17 for c, d in P): P.append((a, b))
    o += [_tri(a, b, R_.uniform(0, 120)) for a, b in P]
    o += [_tri(6 + W + 27 + 12.4 * j, 49 + 14 * k, 0, 7) for k in range(6) for j in range(7)]
    for k in range(6):
        for j in range(6): o.append(_tri(6 + 2 * W + 31 + 13.4 * j + R_.uniform(-1.3, 1.3), 48 + 14.4 * k + R_.uniform(-1.3, 1.3), R_.uniform(0, 120), 7.2))
    return svg(12 + 3 * W, 146, o, leg)

# ---------- Métropole 2026 ----------
def cuve():
    o = [L(75, 40, 151, 40), rnd(165, 40, 14), T(165, 45, 'G', s=14, w=700), L(179, 40, 255, 40), T(143, 32, '−', BLUE, 16, w=700), T(188, 32, '+', CORAL, 16, w=700), T(165, 70, 'générateur', s=12, w=600),
         L(75, 40, 75, 77), dipole('lampe', 75, 90), T(95, 94, 'lampe', s=12, a='start', w=600), L(75, 103, 75, 128), L(75, 128, 125, 128), L(255, 40, 255, 128), L(255, 128, 205, 128),
         f'<path d="M95 160H235V212H95Z" fill="{EAU}"/>', ch('M95 138V212H235V138'), L(95, 160, 235, 160, BLUE, 1.2), L(125, 128, 125, 200, w=4), L(205, 128, 205, 200, w=4)]
    o += [leg_(62, 153, 122, 146, 'électrode*', 'end'), leg_(282, 153, 208, 146, 'électrode*'), leg_(282, 179, 236, 178, 'cuve'), leg_(282, 205, 222, 200, 'solution testée')]
    return svg(380, 220, o)
def flotteur():
    return svg(380, 206, [f'<circle cx="170" cy="118" r="66" fill="#DDE8FF" stroke="{INK}" stroke-width="1.7"/>', f'<circle cx="170" cy="118" r="82" fill="none" stroke="{INK}" stroke-width="1.3" stroke-dasharray="4 4"/>', T(170, 124, 'Terre', s=16, w=700), L(170, 14, 170, 82, NOIR, 1.2, '7 4'),
        T(170, 41, '×', CORAL, 18, w=800), T(170, 57, '×', BLUE, 18, w=800), leg_(120, 28, 163, 34, 'satellite', 'end'), leg_(98, 56, 163, 52, 'flotteur', 'end'), leg_(272, 66, 238, 74, 'trajectoire|du satellite')])

# ---------- Amérique du Nord 2026 ----------
def monza(leg=''):
    d = 'M250 118H82C66 118 62 112 59 98L46 52C38 36 40 20 60 18C72 17 74 26 78 38C86 60 112 76 128 90C134 96 140 86 148 90H262C284 90 286 116 262 118Z'
    return svg(320, 152, [ch(d, INK, 8), ch(d, '#fff', 4.6), L(214, 108, 214, 130, CORAL, 1.8), L(118, 108, 118, 130, CORAL, 1.8), T(214, 145, 'A', CORAL, 13, w=700), T(118, 145, 'B', CORAL, 13, w=700), fleche(204, 140, 128, 140, w=1.4)], leg)
def h2(k):
    if k == 'V': return graphe((0, 800, 100), (0, 2000, 200), [([(0, 0), (800, 1920)], {'pts': False})], 'volume de dihydrogène consommé (L)', 'énergie (kWh)', W=280, Hh=190)
    return graphe((0, 60, 4), (0, 2000, 200), [([(0, 0), (59.4, 2000)], {'pts': False})], 'masse de dihydrogène consommé (kg)', 'énergie (kWh)', W=280, Hh=190)

# ---------- Centres étrangers 2026 ----------
def grele(): return graphe((0, 15, 1), (0, 30, 5), [([(i / 10, 25.2 * math.tanh(9.8 * i / 252)) for i in range(151)], {'pts': False})], 't (s)', 'v (m/s)', W=360, Hh=160)

# ---------- Métropole 2025 ----------
def _ep(x, y, v, obj, nom):
    Y = lambda V: y - V * 1.5; o = [f'<rect x="{x-13}" y="{Y(v)}" width="26" height="{y-Y(v)}" fill="{EAU}"/>', ch(f'M{x-15} {y-130}L{x-13} {y-124}V{y}H{x+13}V{y-130}M{x-24} {y}H{x+24}'), L(x - 13, Y(v), x + 13, Y(v), BLUE, 1.6)]
    if obj: o.append(rect(x - 6, y - 24, 12, 24, '#9AA3BF'))
    return ''.join(o + [L(x + 13, Y(V), x + (3 if V % 10 == 0 else 8), Y(V), w=1) for V in range(5, 80, 5)] + [T(x - 20, Y(v) + 4, nom[0], BLUE, 12.5, 'end', 700), rect(x - 37, y + 10, 74, 20, '#E8F7D8'), T(x, y + 24.5, nom[1], s=12, w=700)])
def alu():
    V = lambda k: f'<tspan font-style="italic">V</tspan><tspan dy="3" font-size="75%">{k}</tspan>'
    W_ = lambda k, v: V(k) + f'<tspan dy="-3"> = {v} mL</tspan>'
    o = [balance(140, 160, ''), T(140, 149, 'm = 40,5 g', s=11, w=700), rect(134, 96, 12, 24, '#9AA3BF'), leg_(74, 86, 131, 104, 'cylindre|d’aluminium', 'end'), leg_(62, 150, 90, 146, 'balance', 'end'), _ep(268, 160, 50, 0, (V(1), W_(1, 50))), _ep(374, 160, 65, 1, (V(2), W_(2, 65))), leg_(418, 60, 390, 64, 'éprouvette|graduée')]
    return svg(490, 196, o)
def iss():
    return svg(420, 200, [f'<path d="M2 16Q82 100 2 184Z" fill="#FFF3D0"/>', ch('M2 16Q82 100 2 184', '#E0A100', 2), T(5, 104, 'Soleil', s=10.5, w=700, a='start'), f'<circle cx="226" cy="100" r="54" fill="#DDE8FF" stroke="{INK}" stroke-width="1.7"/>', T(226, 105, 'Terre', s=15, w=700), f'<circle cx="226" cy="100" r="72" fill="none" stroke="{BLUE}" stroke-width="1.5" stroke-dasharray="5 4"/>', rect(291, 92, 14, 8, METAL), rect(295, 83, 6, 26, '#9FB4E8'), leg_(336, 100, 308, 96, 'ISS'), leg_(332, 150, 290, 134, 'trajectoire|de l’ISS')], 'Ce schéma n’est pas à l’échelle.')

# ---------- Amérique du Nord 2025 ----------
def balle():
    ys = [26, 34, 58, 98, 154]; o = [f'<path d="M100 12H200V178H100Z" fill="#F4F6FB"/>'] + [rnd(154, y, 5.5, '#fff') + T(168, y + 4, str(i + 1), s=11.5, w=700) for i, y in enumerate(ys)]
    o += [fleche(126, 90, 126, 27, w=1.8), fleche(126, 90, 126, 153, w=1.8), T(114, 95, 'h', s=15, w=700, i=True), leg_(214, 30, 178, 26, 'altitude|maximale'), rect(116, 161, 76, 7, '#E39A5B'), leg_(214, 169, 194, 165, 'raquette')]
    return svg(300, 182, o, 'Chronophotographie de la balle dans la phase de descente')

# ---------- Centres étrangers 2025 ----------
def _trac(x, y, fl=''):
    o = [ch(f'M{x+8} {y+42}V{y+24}H{x+34}V{y+4}H{x+62}V{y+42}Z', NOIR, 1.5, '#fff'), rect(x + 38, y + 8, 20, 16, '#EAF3FF'), rnd(x + 16, y + 46, 9, '#fff', NOIR), rnd(x + 50, y + 42, 14, '#fff', NOIR), ch(f'M{x+62} {y+32}H{x+90}', NOIR, 3), ch(f'M{x+90} {y+12}L{x+94} {y+4}H{x+158}L{x+162} {y+12}V{y+38}H{x+90}Z', NOIR, 1.5, '#fff')] + [rnd(x + a, y + 46, 9, '#fff', NOIR) for a in (110, 130, 150)]
    F = {'A': (78, 32, 126, 32), 'B': (90, 32, 42, 32), 'C': (126, 24, 126, -14), 'D': (126, 24, 126, 72)}
    if fl: a, b, c, d = F[fl]; o.append(fleche(x + a, y + b, x + c, y + d, CORAL, 2.8, 10))
    return ''.join(o)
def epandeur(): return svg(210, 88, [_trac(14, 8), T(46, 82, 'tracteur', s=12, w=600), T(146, 82, 'remorque-épandeur', s=12, w=600)])
def actions4():
    o = []
    for i, l in enumerate('ABCD'): x, y = 6 + 196 * (i % 2), 6 + 104 * (i // 2); o += [rect(x, y, 196, 104, '#fff'), _trac(x + 20, y + 24, l), T(x + 13, y + 95, l, s=15, w=700)]
    return svg(404, 220, o)
def champ18():
    F = lambda x1, x2, y: L(x1, y, x2, y, w=2, d='14 7') + fleche((x1 + x2) / 2, y, (x1 + x2) / 2 + (12 if x2 > x1 else -12), y, w=2, t=11)
    o = [rect(6, 6, 380, 214, '#F6FBF3'), F(330, 60, 196), F(60, 330, 158), F(60, 330, 32), ch('M60 196C28 196 28 158 60 158', INK, 2, dash='14 7'), ch('M330 158C362 158 362 124 330 124', INK, 2, dash='14 7'), ch('M60 32C28 32 28 66 60 66', INK, 2, dash='14 7'), L(330, 124, 290, 124, w=2, d='3 5'), L(60, 66, 100, 66, w=2, d='3 5'),
         L(60, 24, 60, 204, NOIR, 1, '2 3'), L(330, 24, 330, 204, NOIR, 1, '2 3'), fleche(195, 95, 62, 95, w=1.3), fleche(195, 95, 328, 95, w=1.3), T(195, 88, 'longueur ℓ = 250 m', s=13, w=700)]
    o += [T(150, 188, '1<tspan dy="-4" font-size="70%">er</tspan><tspan dy="4"> passage</tspan>', s=12, w=600), T(150, 150, '2<tspan dy="-4" font-size="70%">e</tspan><tspan dy="4"> passage</tspan>', s=12, w=600), T(150, 25, '18<tspan dy="-4" font-size="70%">e</tspan><tspan dy="4"> passage (dernier)</tspan>', s=12, w=600), T(346, 214, 'début', s=12, w=700), T(350, 25, 'fin', s=12, w=700)]
    return svg(392, 226, o, 'Parcours du tracteur dans le champ (vue de dessus ; échelle non respectée)')

# ---------- Asie 2025 ----------
def voilier(app=False):
    o = [L(60, 40, 162, 40), dipole('lampe', 175, 40), L(188, 40, 290, 40), L(60, 40, 60, 80), rect(52, 80, 16, 40, '#fff'), L(60, 120, 60, 170), L(290, 40, 290, 97), L(278, 97, 302, 97, w=4), L(268, 107, 312, 107, w=1.8), T(320, 95, '−', BLUE, 15, w=700), T(320, 120, '+', CORAL, 15, w=700), L(290, 107, 290, 170), L(60, 170, 160, 170), L(190, 170, 290, 170), L(160, 170, 190, 170), rnd(162, 170, 3, INK), rnd(188, 170, 3, INK)]
    if app: o += [L(60, 66, 20, 66), L(20, 66, 20, 87), dipole('V', 20, 100).replace('', ''), L(20, 113, 20, 134), L(20, 134, 60, 134), rnd(60, 66, 2.8, INK), rnd(60, 134, 2.8, INK), rnd(108, 170, 13), T(108, 175, 'A', s=14, w=700)]
    return svg(340, 192, o)
def ohm47(): return graphe((0, .22, .02), (0, 10, 1), [([(0, 0), (.2, 9.4)], {'pts': False})], 'intensité I (A)', 'tension U (V)', W=400, Hh=200)

# ---------- Métropole 2024 ----------
_vp = lambda t: math.hypot(2, 1.96 - 9.8 * t)
def plongeon(k):
    t = [i / 10 for i in range(17)] + [1.62]; e = k == 'E'; f = (lambda x: 35 * _vp(x) ** 2) if e else _vp; m = 8000 if e else 16
    tr = [(i / 100, f(i / 100)) for i in range(163)]
    return graphe((0, 1.7, .1), (0, m, 1000 if e else 2), [(tr, {'pts': False}), ([(a, f(a)) for a in t], {'trait': False, 'c': BLUE}), ([(1.62, 0), (1.62, f(1.62))], {'pts': False, 'c': NOIR, 'dash': '5 4'})], 't (s)', 'E_c (J)' if e else 'v (m/s)', W=430, Hh=150 if e else 150, etiq=[(1.5, f(1.62) * 1.05, 'impact')])

# ---------- Amérique du Nord 2024 ----------
def smartphone():
    E = [('Lithium', 'Li', 7, 3), ('Cobalt', 'Co', '', ''), ('Carbone', 'C', 12, 6), ('Fluor', 'F', 19, 9), ('Manganèse', 'Mn', '', ''), ('Vanadium', 'V', '', ''), ('Phosphore', 'P', '', ''), ('Aluminium', 'Al', 27, 13)]
    P = lambda y, f: f'<path d="M30 {y}L100 {y-24}L160 {y-4}L90 {y+20}Z" fill="{f}" stroke="{INK}" stroke-width="1.4"/>'
    o = [P(150, '#8C94A8'), P(124, '#C9E7D6'), f'<path d="M66 120L98 109L122 117L90 128Z" fill="#FFD54A" stroke="{INK}" stroke-width="1.2"/>', P(92, '#C3C9D8'), P(66, '#5B6478'), P(40, '#EAF3FF')]
    o += [leg_(186, 34, 152, 36, 'dalle tactile et vitre'), leg_(186, 62, 152, 62, 'écran'), leg_(186, 120, 154, 120, 'carte et composants'), leg_(186, 150, 154, 148, 'boîtier'), leg_(186, 91, 112, 118, 'batterie')]
    for i, e in enumerate(E): o.append(_el(342 + 64 * (i % 4) - 0, 46 + 48 * (i // 4), 62, 46, *e, '#F5F8FF'))
    return svg(602, 178, o + [T(469, 34, 'éléments présents dans la batterie', s=12, w=700)])
def anneau(cx, cy, R, r, parts, fr=()):
    tot = sum(p[0] for p in parts); a = -math.pi / 2; o = []
    for v, f, t, X, Y, an in parts:
        b = a + 2 * math.pi * v / tot; g = int(b - a > math.pi); P = lambda q, z: f'{cx+q*math.cos(z):.2f} {cy+q*math.sin(z):.2f}'
        o.append(f'<path d="M{P(R,a)}A{R} {R} 0 {g} 1 {P(R,b)}L{P(r,b)}A{r} {r} 0 {g} 0 {P(r,a)}Z" fill="{f}" stroke="#fff" stroke-width="1.5"/>')
        if t:
            m = (a + b) / 2; li = t.split('|'); o += [T(X, Y + 15 * i, l, s=12, a=an, w=600 if i == 0 else 700) for i, l in enumerate(li)]
            if X is not None and an != 'middle': o.append(L(cx + (R + 1) * math.cos(m), cy + (R + 1) * math.sin(m), X + (-4 if an == 'start' else 4), Y + 2, NOIR, 1))
        a = b
    return ''.join(o)
def empreinte():
    return svg(380, 172, [anneau(190, 92, 66, 34, [(83, BLUE, 'production|83 %', 284, 140, 'start'), (2, CORAL, 'transport|2 %', 92, 66, 'end'), (14, YEL, 'utilisation|14 %', 118, 16, 'end'), (1, INK, 'fin de vie|1 %', 226, 14, 'start')]), T(190, 89, '50 kg', s=14, w=700), T(190, 106, 'éq CO₂', s=13, w=700)])
def conv(nom, k='haut'):
    """Diagramme de conversion : une entrée (1), deux sorties (2 et 3). k = 'haut' (deux sorties à droite) ou 'pertes' (la 3e vers le bas)."""
    if k == 'pertes': return svg(330, 158, [grosse(14, 62, 92, t='1'), f'<ellipse cx="160" cy="62" rx="52" ry="34" fill="#E3F8F1" stroke="{INK}" stroke-width="1.7"/>', T(160, 67, nom, s=14, w=700), grosse(214, 62, 92, t='2'), grosse(160, 98, 48, 30, 90, '3'), T(182, 138, 'pertes', s=12, a='start', w=600), T(48, 34, 'énergie', s=12, w=600), T(248, 34, 'énergie', s=12, w=600), T(182, 120, 'énergie', s=12, a='start', w=600)])
    return svg(350, 132, [grosse(12, 66, 92, t='1'), f'<ellipse cx="166" cy="66" rx="61" ry="32" fill="#E3F8F1" stroke="{INK}" stroke-width="1.7"/>', T(166, 71, nom, s=14, w=700), grosse(224, 48, 106, 36, -14, '2'), grosse(224, 84, 106, 36, 14, '3')])

# ---------- Asie 2024 ----------
def lignes_taxi():
    P = {'CDG': (300, 34), 'LB': (240, 74), 'AU': (208, 154), 'IS': (146, 162), 'SC': (62, 182)}; o = [rect(4, 4, 412, 206, '#F6F8FD'), ch('M20 210C40 176 70 150 104 160S150 190 176 172S196 140 226 160S250 200 300 206', '#A9C8FF', 7)]
    o += [L(*P['CDG'], *P['LB'], INK, 1.8, '3 5'), L(*P['LB'], *P['AU'], INK, 1.8, '3 5'), L(*P['IS'], *P['SC'], INK, 1.8, '3 5')] + [rnd(*p, 7) + rnd(*p, 3, CORAL, CORAL) for p in P.values()]
    o += [H(300, 20, 'Paris-Charles-de-Gaulle'), H(254, 78, 'Le Bourget', a='start'), H(222, 150, 'quai d’Austerlitz', a='start'), H(128, 147, 'Issy-les-Moulineaux'), H(62, 202, 'Saint-Cyr-l’École'), rnd(330, 178, 6), rnd(330, 178, 2.6, CORAL, CORAL), T(344, 182, 'vertiport', s=12, a='start'), L(320, 198, 340, 198, INK, 1.8, '3 5'), T(346, 202, 'ligne', s=12, a='start')]
    return svg(420, 214, o, 'Les trois lignes prévues (plan simplifié, pas à l’échelle)')
def taxi_poids():
    o = [rect(70, 44, 60, 26, '#EAF3FF'), L(40, 34, 160, 34, w=2), L(100, 34, 100, 44), L(60, 28, 60, 34), L(140, 28, 140, 34), L(46, 28, 74, 28, w=1.4), L(126, 28, 154, 28, w=1.4), ch('M78 70L72 80M122 70L128 80'), sol(20, 66, 80), sol(134, 180, 80), force(100, 57, 0, 114, 'P', ou=(10, -30)), L(186, 57, 186, 171, NOIR, 1.2), L(181, 57, 191, 57, NOIR, 1.2), L(181, 171, 191, 171, NOIR, 1.2), T(196, 118, '7,6 cm', s=12.5, a='start', w=700)]
    return svg(250, 180, o, 'Schéma réduit : sur la copie, la flèche mesure 7,6 cm.')

# ---------- Amérique du Sud 2024 ----------
def cogenerateur():
    B = lambda x, y, w, h, t, f: rect(x, y, w, h, f) + ''.join(T(x + w / 2, y + h / 2 + 4.5 + 15 * (i - (len(t.split('|')) - 1) / 2), l, s=12, w=700) for i, l in enumerate(t.split('|')))
    o = [f'<rect x="104" y="20" width="290" height="156" fill="none" stroke="{INK}" stroke-width="1.4" stroke-dasharray="6 4"/>', H(249, 24, 'Le cogénérateur', s=13, w=700), B(130, 66, 96, 64, 'chambre de|combustion', '#FFE3A8'), B(272, 42, 104, 46, 'échangeur|thermique', '#FFD9D4'), B(272, 112, 104, 46, 'turbine /|alternateur', '#DDE8FF'),
         fleche(84, 84, 128, 84, w=2.4, t=9), fleche(84, 114, 128, 114, w=2.4, t=9), T(78, 81, 'entrée du', s=12, a='end', w=600), T(78, 95, 'méthane', s=12, a='end', w=600), T(78, 122, 'entrée d’air', s=12, a='end', w=600), fleche(226, 84, 270, 66, w=2.4, t=9), fleche(226, 112, 270, 134, w=2.4, t=9), fleche(376, 65, 420, 65, w=2.4, t=9), fleche(376, 135, 420, 135, w=2.4, t=9), T(426, 62, 'production', s=12, a='start', w=600), T(426, 76, 'd’eau chaude', s=12, a='start', w=600), T(426, 132, 'production', s=12, a='start', w=600), T(426, 146, 'd’électricité', s=12, a='start', w=600)]
    return svg(512, 184, o)
def puissance(): return graphe((2010, 2019, 1), (0, 180, 20), [([(2010, 29), (2011, 36), (2012, 56), (2013, 65), (2014, 85), (2015, 108), (2016, 119), (2017, 132), (2018, 147), (2019, 170)], {'trait': False})], 'année', 'puissance (MW)', W=400, Hh=190)
def elec2019():
    o = [anneau(120, 100, 70, 46, [(20.2, '#17C39A', 'renouvelables|20,2 %', 214, 22, 'start'), (79.8, '#9AA3BF', 'non renouvelables|79,8 %', 90, 190, 'middle')]), T(120, 90, '537,7 TWh', s=13, w=700), T(120, 106, 'produits en France', s=9.6, w=600), T(120, 120, 'en 2019', s=11, w=600), grosse(206, 100, 46, 30, 0, '', '#E3F8F1'),
         anneau(366, 100, 62, 42, [(34.1, BLUE, 'éolien|6,3 % (34,1 TWh)', 440, 52, 'start'), (11.6, YEL, 'solaire|2,2 % (11,6 TWh)', 440, 118, 'start'), (7.7, CORAL, 'bioénergies|1,4 % (7,7 TWh)', 424, 170, 'start'), (55.5, '#17C39A', 'hydraulique|10,3 % (55,5 TWh)', 366, 13, 'middle')]), T(366, 96, '108,9 TWh', s=13, w=700), T(366, 112, 'renouvelables', s=10, w=600)]
    return svg(552, 212, o, 'Production d’électricité en France en 2019 (source : RTE). 1 TWh = 10⁶ MWh.')

# ---------- Métropole 2023 ----------
def dilat():
    o = [rnd(130, 170, 40, EAU), f'<path d="M113 134V96H147V134" fill="{EAU}"/>', ch('M113 134V88M147 134V88'), rect(108, 84, 44, 14, '#B98B62'), f'<rect x="137" y="54" width="6" height="66" fill="{EAU}"/>', ch('M137 120V20M143 120V20', INK, 1.4), L(137, 54, 143, 54, BLUE, 2), f'<rect x="118" y="6" width="7" height="150" rx="3" fill="#fff" stroke="{INK}" stroke-width="1.4"/>', L(121.5, 156, 121.5, 70, CORAL, 3), rnd(121.5, 156, 6, CORAL)]
    o += [balance(130, 252, '386 g')[:0], rect(76, 218, 108, 30, METAL), rect(84, 210, 92, 8, '#fff'), rect(98, 224, 64, 18, '#E8F7D8'), T(130, 237.5, '386 g', s=12, w=700)]
    o += [leg_(196, 18, 127, 18, 'thermomètre'), leg_(196, 40, 145, 38, 'tube en verre'), leg_(196, 62, 145, 55, 'niveau de l’eau'), leg_(196, 134, 149, 128, 'ballon'), leg_(196, 174, 160, 172, 'eau'), leg_(200, 238, 186, 234, 'balance')]
    return svg(300, 254, o)
def rho_eau():
    R_ = {5: 999.92, 6: 999.90, 7: 999.86, 8: 999.81, 9: 999.74, 10: 999.66, 11: 999.56, 12: 999.45, 13: 999.33, 14: 999.20, 15: 999.05, 16: 998.90, 17: 998.73, 18: 998.55, 19: 998.36, 20: 998.16, 21: 997.95, 22: 997.73, 23: 997.50, 24: 997.25, 25: 997.0}
    s = graphe((0, 30, 5), (996.5, 1000.5, .5), [(sorted(R_.items()), {})], 'température (°C)', 'masse volumique (kg/m³)', W=340, Hh=240)
    f = lambda i: 0; X = lambda v: gx + 340 * v / 30; gx = max(34, 9 + 7.4 * 6); q = [L(X(v), 34, X(v), 274, '#E4E8F2', .8) for v in range(1, 30) if v % 5] + [L(gx, 34 + 6 * j, gx + 340, 34 + 6 * j, '#E4E8F2', .8) for j in range(1, 40) if j % 5]
    i = s.index('>', s.index('<svg')) + 1; return s[:i] + ''.join(q) + s[i:]
def altimetrie():
    o = [rect(150, 14, 40, 26, METAL), rect(118, 18, 26, 14, BLUE), rect(196, 18, 26, 14, BLUE), L(144, 25, 150, 25), L(190, 25, 196, 25), rnd(163, 27, 5), rnd(177, 27, 5), leg_(250, 30, 226, 26, 'satellite'), fleche(170, 90, 170, 44, w=1.6), fleche(170, 90, 170, 140, w=1.6), T(180, 90, 'distance', s=12.5, a='start', w=700), T(180, 105, 'altimétrique', s=12.5, a='start', w=700),
         f'<path d="M88 142Q94 168 104 174Q130 188 160 178T240 180Q268 178 280 168V142Z" fill="{EAU}"/>', L(88, 142, 280, 142, BLUE, 1.6), ch('M40 124H80Q86 130 88 142Q94 168 104 174Q130 188 160 178T240 180Q268 178 280 168', INK, 3), T(32, 128, 'continent', s=12, a='end', w=600)[:0], leg_(66, 112, 66, 121, '')[:0], T(58, 116, 'continent', s=12, w=600), T(140, 164, 'mer', s=13, w=700), leg_(304, 142, 282, 142, 'surface|de la mer')]
    return svg(380, 196, o)

# ---------- Amérique du Nord 2023 ----------
def piste():
    o = [ch(f'M110 {30+6*k}H270A{84-6*k} {84-6*k} 0 0 1 270 {198-6*k}H110A{84-6*k} {84-6*k} 0 0 1 110 {30+6*k}Z', INK, 1) for k in range(9)]
    o += [fleche(190, 16, 110, 16, w=1.4), fleche(190, 16, 270, 16, w=1.4), H(190, 20, '100 m', s=13, w=700), L(270, 150, 270, 198, CORAL, 2.4)]
    for k in range(1, 9):
        r = 36 + 6 * (k - 1) + 3; th = math.pi / 2 - (0 if k == 1 else 2 * math.pi * 7.5 * (k - 1) / (42 + 7.5 * (k - 1)) / 3.4); a, b = math.cos(th), math.sin(th)
        o += [L(270 + (r - 3) * a, 114 + (r - 3) * b, 270 + (r + 3) * a, 114 + (r + 3) * b, CORAL, 2.4)]
    o += [rnd(236, 174, 5.5, INK), leg_(150, 226, 232, 179, 'starter', 'end'), T(270, 214, 'ligne d’arrivée', s=12, w=600), leg_(200, 126, 268, 151, 'ligne de départ|coureur n° 1', 'end'), ch('M290 134A28 28 0 0 0 298 104', BLUE, 1.8), fleche(298.2, 106, 296.5, 96, BLUE, 1.8, 8), T(228, 92, 'sens de la course', BLUE, 11.5, w=700), leg_(368, 168, 344, 140, 'ligne de départ|coureur n° 8')]
    return svg(462, 234, o)
def vit400():
    M = [7.53, 8.96, 8.81, 8.47, 8.17, 8.05, 7.58, 6.90]; N = [7.08, 8.59, 8.26, 7.85, 7.67, 7.70, 7.53, 7.35]; R_ = [6.84, 8.19, 7.99, 7.59, 7.43, 7.40, 7.18, 7.05]; X = lambda i: 50 + 58 * i; Y = lambda v: 40 + 190 * (9 - v) / 3; o = []
    for v in range(0, 31): o.append(L(50, 230 - v * 190 / 30, 456, 230 - v * 190 / 30, GRIS if v % 10 else NOIR, .7 if v % 10 else 1.1))
    o += [T(43, Y(v) + 4, str(v), s=12, a='end') for v in (6, 7, 8, 9)] + [L(50, 40, 50, 230, w=1.6), L(50, 230, 456, 230, w=1.6), T(30, 28, 'vitesse moyenne (m/s)', s=12, a='start', w=600), T(253, 272, 'intervalle parcouru (m)', s=12, w=600)]
    for i in range(8):
        o += [L(X(i), 40, X(i), 230, GRIS, 1), T(X(i), 248, f'{50*i} à {50*i+50}', s=10.8), rect(X(i) - 5, Y(M[i]) - 5, 10, 10, '#fff'), rnd(X(i), Y(R_[i]), 4.6, YEL), f'<path d="M{X(i)} {Y(N[i])-6}l6 6l-6 6l-6 -6Z" fill="{BLUE}"/>']
    o += [rect(82, 286, 10, 10, '#fff'), T(98, 295.5, 'niveau mondial', s=12, a='start'), f'<path d="M216 285l6 6l-6 6l-6 -6Z" fill="{BLUE}"/>', T(228, 295.5, 'niveau national', s=12, a='start'), rnd(345, 291, 4.6, YEL), T(355, 295.5, 'niveau régional', s=12, a='start')]
    return svg(486, 304, o)

# ---------- Sujet de référence ----------
def clous():
    o = []
    for i, l in enumerate('ABCD'):
        x = 60 + 122 * i; o += [T(x, 14, l, s=14, w=700)]
        if i: o.append(f'<path d="M{x-11} {112 if i < 3 else 86}H{x+11}V146A11 11 0 0 1 {x-11} 146Z" fill="{EAU if i != 2 else "#A9D9E8"}"/>')
        if i == 3: o.append(f'<rect x="{x-11}" y="74" width="22" height="13" fill="#FFE08A" stroke="{INK}" stroke-width=".8"/>')
        if i == 0: o += [rnd(x + a, 150 - b, 3.2, '#CFE4FF', w=.9) for a, b in ((-5, 0), (3, 0), (-1, 5), (6, 4), (-7, 6))]
        o += [ch(f'M{x-11} 32V146A11 11 0 0 0 {x+11} 146V32'), f'<path d="M{x-9} 22H{x+9}L{x+11} 36H{x-11}Z" fill="#B98B62" stroke="{INK}" stroke-width="1.2"/>', L(x - 6, 142, x + 6, 98, '#5B6478', 3.4), L(x + 2, 96.5, x + 10, 99, '#5B6478', 3)]
        o.append(leg_(x + 26, 107 if i < 3 else 112, x + 8, 100 if i < 3 else 108, 'clou en fer'))
        for t, yy, yp in {0: [('absorbeur|d’humidité', 142, 148)], 1: [('eau', 144, 138)], 2: [('eau salée', 144, 138)], 3: [('huile', 74, 80), ('eau privée|de dioxygène', 138, 136)]}[i]: o.append(leg_(x + 26, yy, x + 13 if t != 'eau' else x + 12, yp, t))
    return svg(536, 166, o)

def off(nom, w, h, leg='', k=.92, corps=''):
    """Figure d'origine d'un sujet officiel (image fig/nom.png de w × h points), avec un dessin éventuel par-dessus."""
    return (f'<figure class="fig off"><svg viewBox="0 0 {w} {h}" style="width:{w*k:.0f}pt;max-width:100%;overflow:visible" font-family="Inter"><image href="fig:{nom}.png" width="{w}" height="{h}"/>{corps}</svg>'
            + (f'<figcaption>{leg}</figcaption>' if leg else '') + '</figure>')
