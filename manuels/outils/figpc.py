import re
"""Schémas de physique-chimie : circuits, verrerie, particules, molécules, forces, énergie, ondes, optique, pH."""
import math, random
from figures import *
from figures import _ell, _halo
EAU, METAL, ORANGE = '#BFDBFF', '#D9DEEA', '#F28C28'

def rnd(x, y, r, f='#fff', c=INK, w=1.7): return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{f}" stroke="{c}" stroke-width="{w}"/>'
def ch(d, c=INK, w=1.7, f='none', dash=''): return f'<path d="{d}" fill="{f}" stroke="{c}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"' + (f' stroke-dasharray="{dash}"' if dash else '') + '/>'
def H(x, y, t, c=INK, s=12, a='middle', w=600): return _halo(T(x, y, t, c, s, a, w))

# ---------- Électricité ----------
DEMI = {'pile': 5, 'gen': 14, 'lampe': 13, 'moteur': 13, 'A': 13, 'V': 13, 'ohm': 13, 'R': 19, 'inter_o': 15, 'inter_f': 15, 'diode': 9, 'diode_inv': 9, 'del': 9, 'C': 5, 'fil': 0, 'pv': 13, 'capteur': 19}
def dipole(k, x, y, t='', dessus=True):
    """Symbole normalisé centré en (x, y) sur un fil horizontal. Pile : la grande barre est la borne +, à gauche."""
    o = []; d = DEMI[k]; t = re.sub(r'_(\w)', r'<tspan dy="3" font-size="74%">\1</tspan>', t)
    if k == 'pile': o = [L(x - 5, y - 15, x - 5, y + 15, w=1.8), L(x + 5, y - 8, x + 5, y + 8, w=4), T(x - 15, y - 8, '+', CORAL, 13, w=700), T(x + 15, y - 8, '−', BLUE, 13, w=700)]
    elif k == 'C': o = [L(x - 5, y - 14, x - 5, y + 14, w=2.4), L(x + 5, y - 14, x + 5, y + 14, w=2.4)]
    elif k == 'gen': o = [rnd(x, y, 14), T(x, y + 5, 'G', s=14, w=700)]
    elif k == 'lampe': r = 13; q = r * .707; o = [rnd(x, y, r), L(x - q, y - q, x + q, y + q), L(x - q, y + q, x + q, y - q)]
    elif k in ('moteur', 'A', 'V', 'ohm'): o = [rnd(x, y, 13), T(x, y + 5, {'moteur': 'M', 'ohm': 'Ω'}.get(k, k), s=14, w=700)]
    elif k == 'R': o = [rect(x - 19, y - 7.5, 38, 15, '#fff')]
    elif k == 'inter_f': o = [L(x - 15, y, x + 15, y), rnd(x - 13, y, 2.6, INK), rnd(x + 13, y, 2.6, INK)]
    elif k == 'inter_o': o = [L(x - 13, y, x + 10, y - 14), rnd(x - 13, y, 2.6, INK), rnd(x + 13, y, 2.6, INK)]
    elif k in ('diode', 'del', 'diode_inv'):
        s = -1 if k == 'diode_inv' else 1
        o = [L(x - 9, y, x + 9, y), f'<polygon points="{x-9*s:.1f},{y-9:.1f} {x-9*s:.1f},{y+9:.1f} {x+9*s:.1f},{y:.1f}" fill="{INK}" stroke="{INK}"/>', L(x + 9 * s, y - 10, x + 9 * s, y + 10, w=2.2)]
        if k == 'del': o += [fleche(x + 1, y - 13, x + 8, y - 24, w=1.3, t=5), fleche(x + 9, y - 13, x + 16, y - 24, w=1.3, t=5)]
    if k == 'pv': o = [rnd(x, y, 13), L(x - 13, y, x - 3, y), L(x + 3, y, x + 13, y), L(x - 3, y - 7, x - 3, y + 7, w=1.6), L(x + 3, y - 4, x + 3, y + 4, w=3), fleche(x - 23, y - 22, x - 12, y - 12, w=1.3, t=5), fleche(x - 14, y - 27, x - 4, y - 16, w=1.3, t=5)]
    if k == 'capteur': o = [rect(x - 19, y - 7.5, 38, 15, '#fff'), fleche(x - 16, y - 24, x - 6, y - 10, w=1.3, t=5), fleche(x - 5, y - 24, x + 5, y - 10, w=1.3, t=5)]
    if t: o.append(T(x, y + (-(28 if k == 'del' else 20) if dessus else 29), t, BLUE, 12, w=700))
    return ''.join(o)

def _comp(c): return (c, '') if isinstance(c, str) else (c[0], c[1])
def circuit(*lignes, volt=(), courant=(), noeuds=(), W=250, h=66, leg='', vh=40):
    """Une ligne = une branche horizontale (liste de dipôles 'k' ou ('k', texte)) ; la 1re porte le générateur, les suivantes sont en dérivation.
    volt : (ligne, rang[, texte]) = voltmètre branché aux bornes du dipôle ; courant : (ligne, côté 'g'/'d', texte) ; noeuds : lettres (gauche, droite) des nœuds."""
    o = []; x0, x1 = 34, 34 + W; sup = {v[0] for v in volt}; y = 34; ys = []
    for i in range(len(lignes)): y += (vh if i in sup and i == 0 else 0); ys.append(y); y += h + (vh if i in sup and i else 0) + (vh if i + 1 in () else 0)
    # voltmètre de la 1re ligne au-dessus, des autres au-dessous
    o += [L(x0, ys[0], x0, ys[-1]), L(x1, ys[0], x1, ys[-1])]; bas = ys[-1] + (vh if len(lignes) - 1 in sup and len(lignes) > 1 else 0)
    for i, (li, Y) in enumerate(zip(lignes, ys)):
        m = len(li); X = [x0 + W * (j + 1) / (m + 1) for j in range(m)] if m > 1 else [x0 + W / 2]; p = x0
        for j, (c, x) in enumerate(zip(li, X)):
            k, t = _comp(c); o += [L(p, Y, x - DEMI[k], Y), dipole(k, x, Y, t, dessus=not (i == 0 and i in sup and any(v[0] == i and v[1] == j for v in volt)))]; p = x + DEMI[k]
        o.append(L(p, Y, x1, Y))
        for v in volt:
            if v[0] != i: continue
            x = X[v[1]]; s = -1 if i == 0 else 1; e = 30; o += [ch(f'M{x-e:.1f} {Y}V{Y+s*vh}H{x-13:.1f}M{x+13:.1f} {Y+s*vh}H{x+e:.1f}V{Y}'), dipole('V', x, Y + s * vh), rnd(x - e, Y, 2.8, INK), rnd(x + e, Y, 2.8, INK)]
            if len(v) > 2: o.append(T(x + e + 5, Y + s * vh + 4, v[2], BLUE, 12, 'start', 700))
        for c in courant:
            if c[0] != i: continue
            sens = -1 if i == 0 else 1  # la borne + est à gauche : le courant part à gauche, revient par la droite
            xf = x0 + 22 if c[1] == 'g' else x1 - 22
            o += [f'<polygon points="{xf+6*sens:.1f},{Y} {xf-5*sens:.1f},{Y-6} {xf-5*sens:.1f},{Y+6}" fill="{CORAL}"/>', T(xf, Y - 11, c[2], CORAL, 12.5, w=700) if len(c[2]) < 6 else T(x0 + 7 if c[1] == 'g' else x1 - 7, Y - 11, c[2], CORAL, 12.5, 'start' if c[1] == 'g' else 'end', 700)]
    if len(ys) > 2 or noeuds:
        for Y in ys[1:-1]: o += [rnd(x0, Y, 3.4, INK), rnd(x1, Y, 3.4, INK)]
        if noeuds: o += [T(x0 - 9, ys[1] + 4, noeuds[0], s=13, a='end', w=700), T(x1 + 9, ys[1] + 4, noeuds[1], s=13, a='start', w=700)]
    return svg(W + 68, bas + 36, o, leg)

def symboles(liste, leg=''):
    """Planche de symboles normalisés : liste de (dipôle, nom), 4 par ligne."""
    o = []
    for i, (k, t) in enumerate(liste):
        x, y = 74 + 146 * (i % 4), 40 + 82 * (i // 4); o += [L(x - 40, y, x - DEMI[k], y), L(x + DEMI[k], y, x + 40, y), dipole(k, x, y), T(x, y + 37, t, s=12, w=500)]
    return svg(74 + 146 * (min(4, len(liste)) - 1) + 74, 40 + 82 * ((len(liste) - 1) // 4) + 48, o, leg)

# ---------- Verrerie et mesures ----------
def becher(x, y, w=64, h=76, niv=.6, coul=EAU, t='', grains=(), inclin=0):
    """Bécher posé en (x, y) = milieu du fond ; niv = part remplie ; grains = [(dx, dy, r, couleur)]."""
    g, d, hy = x - w / 2, x + w / 2, y - h * niv
    o = [f'<path d="M{g+1:.1f} {hy:.1f}H{d-1:.1f}V{y-5:.1f}Q{d-1:.1f} {y-1:.1f} {d-6:.1f} {y-1:.1f}H{g+6:.1f}Q{g+1:.1f} {y-1:.1f} {g+1:.1f} {y-5:.1f}Z" fill="{coul}"/>' if niv else '', L(g, hy, d, hy, BLUE if coul == EAU else INK, 1.3) if niv else '',
         ch(f'M{g-6:.1f} {y-h:.1f}L{g:.1f} {y-h+6:.1f}V{y-6:.1f}Q{g:.1f} {y:.1f} {g+6:.1f} {y:.1f}H{d-6:.1f}Q{d:.1f} {y:.1f} {d:.1f} {y-6:.1f}V{y-h:.1f}')]
    o += [rnd(x + a, y + b, r, c, w=1) for a, b, r, c in grains]
    if t: o.append(T(x, y + 19, t, s=12, w=600))
    return ''.join(o)

def eprouvette(x, y, vmax, val, pas, gros, h=150, w=30, coul=EAU, t='', unite='mL', objet=None):
    """Éprouvette graduée ; pas = petite graduation, gros = graduation chiffrée ; ménisque creux dont le bas est au volume val."""
    Y = lambda v: y - 8 - (h - 26) * v / vmax; g, d = x - w / 2, x + w / 2; m = Y(val)
    o = [f'<path d="M{g:.1f} {m-4:.1f}Q{x:.1f} {m+4:.1f} {d:.1f} {m-4:.1f}V{y-4:.1f}H{g:.1f}Z" fill="{coul}" stroke="{BLUE}" stroke-width="1.2"/>', ch(f'M{g-4:.1f} {y-h:.1f}L{g:.1f} {y-h+5:.1f}V{y-4:.1f}H{d:.1f}V{y-h:.1f}M{g-13:.1f} {y:.1f}V{y-4:.1f}H{d+13:.1f}V{y:.1f}Z')]
    if objet: o.append(rnd(x, y - 4 - objet, objet, '#9AA3BF'))
    for i in range(1, round(vmax / pas) + 1):
        v = i * pas; G = abs(v / gros - round(v / gros)) < 1e-6; o.append(L(d, Y(v), d - (13 if G else 7), Y(v), w=1.2 if G else .9))
        if G: o.append(T(d + 6, Y(v) + 3.8, n(round(v, 3)), s=10.5, a='start'))
    o.append(T(d + 6, y - h + 2, unite, s=11, a='start', w=700))
    if t: o.append(T(x, y + 18, t, s=12, w=600))
    return ''.join(o)

def balance(x, y, val, dessus=True):
    """Balance électronique : plateau, afficheur ; (x, y) = milieu du bas. Un objet se pose en y − 40."""
    return rect(x - 48, y - 30, 96, 30, METAL) + rect(x - 40, y - 40, 80, 5, '#fff') + L(x, y - 35, x, y - 30, w=5) + rect(x - 32, y - 24, 64, 18, '#E8F7D8') + T(x, y - 10.5, val, s=12, w=700)

def thermometre(x, y, t, t0=-10, t1=110, pas=10, h=150):
    Y = lambda v: y - 16 - (h - 26) * (v - t0) / (t1 - t0)
    o = [f'<rect x="{x-5}" y="{y-h}" width="10" height="{h-8}" rx="5" fill="#fff" stroke="{INK}" stroke-width="1.5"/>', rnd(x, y - 7, 8, CORAL), L(x, y - 10, x, Y(t), CORAL, 4)]
    for i in range(round((t1 - t0) / pas) + 1): v = t0 + i * pas; o += [L(x + 5, Y(v), x + 10, Y(v), w=1)] + ([T(x + 13, Y(v) + 3.6, n(v), s=10, a='start')] if i % 2 == 1 or t1 - t0 <= 5 * pas else [])
    return ''.join(o) + T(x, y - h - 5, '°C', s=11, w=700)

def planche(W, H_, *corps, leg=''): return svg(W, H_, corps, leg)

# ---------- Matière ----------
def particules(etat, x=0, y=0, w=104, h=100, coul=(BLUE,), r=6.2, seed=1, nb=None):
    """Modèle particulaire dans un récipient fermé : 'solide' (rangées serrées), 'liquide' (serrées, en désordre), 'gaz' (dispersées)."""
    R_ = random.Random(seed); P = []; o = [ch(f'M{x} {y}H{x+w}V{y+h}H{x}Z', f='#FBFCFF')]
    if etat == 'solide':
        for i in range(4): P += [(x + w / 2 + (j - 2) * 2 * r, y + h - 1.5 - r - i * 2 * r) for j in range(5)]
    elif etat == 'liquide':
        for i in range(3):
            m = int((w - 4) // (2 * r + 1.4)) - (i % 2); g = (w - 2 * r * m) / (m + 1)
            P += [(x + g + r + j * (2 * r + g) + R_.uniform(-.6, .6), y + h - 1.8 - r - i * (2 * r - .6) + R_.uniform(-.7, .4)) for j in range(m)]
    else:
        k = 0
        while len(P) < (nb or 9) and k < 9000:
            k += 1; a, b = R_.uniform(x + r + 4, x + w - r - 4), R_.uniform(y + r + 4, y + h - r - 4)
            if all(math.hypot(a - c, b - d) > 3.3 * r for c, d in P): P.append((a, b))
    o += [rnd(a, b, r, coul[i % len(coul)], w=1) for i, (a, b) in enumerate(P)]
    return ''.join(o)
def trois_etats(leg=''):
    return svg(430, 134, [particules(e, 14 + 147 * i, 8) + T(14 + 147 * i + 52, 126, e[0].upper() + e[1:], s=12.5, w=700) for i, e in enumerate(('solide', 'liquide', 'gaz'))], leg)

ATOME = {'H': ('#fff', 8.5), 'C': ('#333A4D', 12), 'O': ('#F0574B', 11.5), 'N': ('#4B74F5', 11.5), 'S': ('#FFD54A', 14), 'Cl': ('#4CC38A', 13), 'Fe': ('#B98B62', 14), 'Cu': ('#E39A5B', 14), 'Na': ('#A78BDA', 13), 'Al': ('#C3C9D8', 14), 'Zn': ('#9FB0C8', 14)}
_h = lambda R, *a: [('H', R * math.cos(math.radians(t)), -R * math.sin(math.radians(t))) for t in a]
MOL = {'H2': [('H', -7, 0), ('H', 7, 0)], 'O2': [('O', -9.5, 0), ('O', 9.5, 0)], 'N2': [('N', -9.5, 0), ('N', 9.5, 0)], 'Cl2': [('Cl', -11, 0), ('Cl', 11, 0)], 'HCl': [('H', -14, 0), ('Cl', 3, 0)],
       'H2O': _h(15, 218, 322) + [('O', 0, -1)], 'CO2': [('O', -18, 0), ('O', 18, 0), ('C', 0, 0)], 'CO': [('O', 10, 0), ('C', -9, 0)], 'CH4': _h(16, 90, 200, 340) + [('C', 0, 0)] + _h(9, 262), 'NH3': _h(15, 200, 340) + [('N', 0, -2)] + _h(9, 270),
       'C3H8': [('H', -20 + a, b) for a, b in ((-15, 5), (-6, -15), (-6, 16))] + [('H', 20 + a, b) for a, b in ((15, 5), (6, -15), (6, 16))] + [('H', -5, -19), ('H', 5, 15)] + [('C', -20, 2), ('C', 20, 2), ('C', 0, -4)],
       'SO2': [('O', -17, 7), ('O', 17, 7), ('S', 0, -3)]}
for a in ATOME: MOL.setdefault(a, [(a, 0, 0)])
def _mol(m, x, y): return ''.join(rnd(x + a, y + b, ATOME[s][1], ATOME[s][0], w=1.3) for s, a, b in MOL[m])
def _form(m):
    s = ''; bas = False
    for c in m: s += (f'<tspan dy="3.5" font-size="78%">{c}</tspan>' if c.isdigit() else (f'<tspan dy="-3.5">{c}</tspan>' if bas else c)); bas = c.isdigit()
    return s
def _demi(m): return max(abs(a) + ATOME[s][1] for s, a, b in MOL[m]), max(abs(b) + ATOME[s][1] for s, a, b in MOL[m])
def molecules(noms, leg='', formule=True, par=6):
    """Modèles moléculaires éclatés compacts, avec leur nom : [('H2O', 'eau'), …]."""
    o = []; pas = 98
    for i, z in enumerate(noms):
        m, t = z if isinstance(z, tuple) else (z, ''); x, y = 49 + pas * (i % par), 34 + 86 * (i // par); o.append(_mol(m, x, y))
        if formule: o.append(T(x, y + 40, _form(m), s=13, w=700))
        if t: o.append(T(x, y + (56 if formule else 42), t, s=11))
    return svg(pas * min(par, len(noms)), 34 + 86 * ((len(noms) - 1) // par) + 62, o, leg)
def reaction(gauche, droite, leg='', mots=None):
    """Bilan avec modèles : [(nombre, 'CH4'), …] → […]."""
    o = []; x = 12; y = 46
    def cote_(L_):
        nonlocal x
        for i, (k, m) in enumerate(L_):
            if i: o.append(T(x + 9, y + 6, '+', s=20, w=700)); x += 24
            d, hh = _demi(m); c = 1 if k == 1 else 1 if k <= 2 else 2; r = math.ceil(k / c)
            for j in range(k): o.append(_mol(m, x + d + (j // r) * (2 * d + 6), y + ((j % r) - (r - 1) / 2) * (2 * hh + 4)))
            l = c * 2 * d + (c - 1) * 6; o.append(T(x + l / 2, y + 58, (f'{k} ' if k > 1 else '') + _form(m), s=13, w=700)); x += l + 6
    cote_(gauche); o.append(fleche(x + 4, y, x + 48, y, w=2.4, t=10)); x += 60; cote_(droite)
    return svg(x + 8, y + 66, o, leg)

def ph(pts=(), leg=''):
    """Échelle de pH de 0 à 14 ; pts = [(valeur, nom)]."""
    C = ['#D93A2B', '#E8562C', '#F0742F', '#F59333', '#F9B43B', '#F6D04A', '#DCD94F', '#6FBF56', '#45AE77', '#2F9D94', '#2B86B0', '#2C6CBE', '#3355B8', '#4340A6', '#4F2F92']; u = 36; x0 = 20; y = 58
    X = lambda v: x0 + u * (v + .5); o = [f'<rect x="{x0+u*i}" y="{y}" width="{u}" height="24" fill="{c}"/>' for i, c in enumerate(C)]
    o += [T(X(i), y + 17, str(i), '#fff' if i not in (4, 5, 6) else INK, 13, w=700) for i in range(15)] + [ch(f'M{x0} {y}H{x0+15*u}V{y+24}H{x0}Z')]
    o += [T(X(3), y + 46, 'solution acide', CORAL, 12.5, w=700), T(X(7), y + 46, 'neutre', MINT, 12.5, w=700), T(X(11), y + 46, 'solution basique', BLUE, 12.5, w=700)]
    niv = []
    for v, t in sorted(pts):
        k = 0; l = len(t) * 3.6 + 5
        while any(kk == k and abs(X(v) - a) < l + b for a, b, kk in niv): k += 1
        niv.append((X(v), l, k)); yy = y - 12 - 17 * k; o += [L(X(v), y, X(v), yy + 3, w=1.2), T(X(v), yy, t, s=11.5, w=600)]
    top = max([k for *_, k in niv] or [0]); dy = 17 * max(0, top - 1)
    return f'<figure class="fig"><svg viewBox="0 {-dy} {2*x0+15*u} {112+dy}" width="{2*x0+15*u}" height="{112+dy}" font-family="Inter">{"".join(o)}</svg>' + (f'<figcaption>{leg}</figcaption>' if leg else '') + '</figure>'

def atome(x, y, Z, N, R=62, ne=None, nom=''):
    """Modèle d’un atome (ou d’un ion si ne ≠ Z) : noyau de Z protons et N neutrons, nuage d’électrons. Pas à l’échelle."""
    ne = Z if ne is None else ne; o = [f'<circle cx="{x}" cy="{y}" r="{R}" fill="#E8EEFC" stroke="#9FB4E8" stroke-width="1.2" stroke-dasharray="4 4"/>']
    A = Z + N; r = 6.4; L_ = ['p'] * Z + ['n'] * N; L_ = [L_[(i * 7) % A] if math.gcd(7, A) == 1 else L_[(i * 5) % A] for i in range(A)]
    for i, k in enumerate(L_):
        d = 0 if A == 1 else 8 * math.sqrt(i + .35); a = i * 2.39996; X, Y = x + d * math.cos(a), y + d * math.sin(a)
        o.append(rnd(X, Y, r, CORAL if k == 'p' else '#B9BFCC', w=1) + (T(X, Y + 3.6, '+', '#fff', 10.5, w=700) if k == 'p' else ''))
    for i in range(ne):
        a = i * 2.39996 + .5; d = R * (.62 + .24 * ((i * 3) % 4) / 3); X, Y = x + d * math.cos(a), y + d * math.sin(a); o.append(rnd(X, Y, 5.4, BLUE, w=1) + T(X, Y + 3.7, '−', '#fff', 10.5, w=700))
    return ''.join(o) + (T(x, y + R + 18, nom, s=13, w=700) if nom else '')

# ---------- Énergie ----------
def chaine(*et, leg=''):
    """Chaîne d'énergie : textes alternés 'R:nom' (réservoir, ovale), 'C:nom' (convertisseur, rectangle), '>texte' (transfert), 'v:texte' (perte vers le bas après un convertisseur). « | » coupe la ligne."""
    o = []; x = 8; y = 12 + 13 * max([2] + [e.count('|') + 1 for e in et if e[0] == '>']); bas = 0; dern = None
    for e in et:
        if e[:2] in ('R:', 'C:'):
            li = e[2:].split('|'); w = max(66, max(len(l) for l in li) * 6.7 + 20); hh = 44
            o.append(f'<rect x="{x:.1f}" y="{y-hh/2}" width="{w:.1f}" height="{hh}" rx="{22 if e[0]=="R" else 5}" fill="{"#FFF3D0" if e[0]=="R" else "#E3F8F1"}" stroke="{INK}" stroke-width="1.7"/>')
            o += [T(x + w / 2, y + 4.4 + 14 * (i - (len(li) - 1) / 2), l, s=12, w=700) for i, l in enumerate(li)]; dern = x + w / 2; x += w
        elif e[0] == '>':
            li = e[1:].split('|'); w = max(len(l) for l in li) * 6 + 22; o.append(fleche(x + 3, y, x + w - 3, y, CORAL, 2.2, 9)); o += [T(x + w / 2 - 2, y - 8 - 13 * (len(li) - 1 - i), l, CORAL, 11, w=600) for i, l in enumerate(li)]; x += w
        elif e[:2] == 'v:': li = e[2:].split('|'); o.append(fleche(dern, y + 24, dern, y + 56, CORAL, 2.2, 9)); o += [T(dern, y + 71 + 13 * i, l, CORAL, 11, w=600) for i, l in enumerate(li)]; bas = max(bas, 40 + 13 * len(li))
    return svg(x + 8, y + 32 + bas, o, leg)

# ---------- Mouvement et forces ----------
def chrono(xs, u=1, y=0, lab=(), leg='', ech=None, dt='', objet='rond'):
    """Positions successives sur une ligne droite (abscisses en px/u) ; ech = (longueur en unités, texte)."""
    X = [26 + a * u for a in xs]; o = [L(12, 34, X[-1] + 24, 34, GRIS, 1.4)] + [rnd(x, 34, 5.2, BLUE, w=1.2) for x in X]
    o += [T(x, 20, t, s=11.5, w=700) for x, t in zip(X, lab)]
    if ech: l = ech[0] * u; o += [L(26, 62, 26 + l, 62, w=1.6), L(26, 57, 26, 67), L(26 + l, 57, 26 + l, 67), T(26 + l + 8, 66, ech[1], s=11.5, a='start', w=600)]
    if dt: o.append(T(X[-1] + 20, 66, dt, s=11.5, a='end', w=600))
    return svg(X[-1] + 34, 76 if ech or dt else 48, o, leg)
def force(x, y, dx, dy, nom, c=CORAL, ou=None, s=13, point=True):
    """Force : flèche issue du point d'application (x, y), nom avec flèche au-dessus. ou = décalage du nom par rapport au bout."""
    d = math.hypot(dx, dy) or 1; a, b = ou or (dy / d * 18 + 4, -dx / d * 18 + (4 if abs(dx) > abs(dy) else 0))
    m = nom.split('_'); t = m[0] + (f'<tspan dy="4" font-size="74%">{m[1]}</tspan>' if len(m) > 1 else ''); X, Y = x + dx * (.62 if not ou else 1) + a, y + dy * (.62 if not ou else 1) + b
    return fleche(x, y, x + dx, y + dy, c, 2.6, 10) + (rnd(x, y, 3, c, c) if point else '') + T(X, Y, t, c, s + 1, 'start', 700) + ch(f'M{X-1:.1f} {Y-13:.1f}H{X+11:.1f}M{X+7.5:.1f} {Y-16:.1f}L{X+11:.1f} {Y-13:.1f}L{X+7.5:.1f} {Y-10:.1f}', c, 1.3)
def sol(x0, x1, y, k=9): return L(x0, y, x1, y, w=1.8) + ''.join(L(x, y, x - 6, y + 7, w=1) for x in range(int(x0) + 8, int(x1) + 1, k))
def dynamo(x, y, val, l=70):
    """Dynamomètre vertical accroché en (x, y) ; renvoie le dessin ; le crochet du bas est en y + l + 26."""
    return rnd(x, y + 5, 5) + rect(x - 11, y + 10, 22, l, '#fff') + ''.join(L(x - 11, y + 10 + l * i / 10, x - (3 if i % 5 else -1), y + 10 + l * i / 10, w=.9) for i in range(1, 10)) + L(x, y + 10 + l, x, y + l + 18, w=1.8) + ch(f'M{x} {y+l+18}q7 4 0 9q-6 1 -6 -4') + T(x + 18, y + 10 + l / 2 + 4, val, BLUE, 12.5, 'start', 700)

# ---------- Ondes ----------
def oscillo(f, tmax, ymax, ndx=10, ndy=8, lx='', ly='', leg='', u=26, c=BLUE, pts=600, etiq=()):
    """Écran d'oscilloscope : f(t) sur ndx × ndy divisions, t de 0 à tmax, y de −ymax à ymax."""
    W, H_ = ndx * u, ndy * u; x0, y0 = 16, 10; o = [rect(x0, y0, W, H_, '#F6F9FF')]
    o += [L(x0 + i * u, y0, x0 + i * u, y0 + H_, GRIS, 1) for i in range(1, ndx)] + [L(x0, y0 + i * u, x0 + W, y0 + i * u, GRIS, 1) for i in range(1, ndy)]
    o += [L(x0, y0 + H_ / 2, x0 + W, y0 + H_ / 2, INK, 1.3), L(x0 + W / 2, y0, x0 + W / 2, y0 + H_, INK, 1)]
    P = [(x0 + W * i / pts, y0 + H_ / 2 - H_ / 2 * max(-1, min(1, f(tmax * i / pts) / ymax))) for i in range(pts + 1)]; o.append(ch('M' + 'L'.join(f'{a:.1f} {b:.1f}' for a, b in P), c, 2.2))
    o += [H(x0 + W * a, y0 + H_ * b, t, CORAL, 12) for a, b, t in etiq]
    if lx or ly: o.append(T(x0 + W / 2, y0 + H_ + 19, ' · '.join(z for z in (lx, ly) if z), s=11.5, w=600))
    return svg(W + 32, H_ + (38 if lx or ly else 20), o, leg)

# ---------- Optique ----------
def rayon(x1, y1, x2, y2, c=ORANGE, w=2, f=.55):
    """Rayon lumineux : trait plein avec une flèche au milieu."""
    d = math.atan2(y2 - y1, x2 - x1); a, b = x1 + (x2 - x1) * f, y1 + (y2 - y1) * f; p = lambda s: f'{a-9*math.cos(d+s):.1f},{b-9*math.sin(d+s):.1f}'
    return L(x1, y1, x2, y2, c, w) + f'<polygon points="{a:.1f},{b:.1f} {p(.4)} {p(-.4)}" fill="{c}"/>'
def soleil(x, y, r=14): return ''.join(L(x + (r + 4) * math.cos(a), y + (r + 4) * math.sin(a), x + (r + 11) * math.cos(a), y + (r + 11) * math.sin(a), '#E0A100', 2) for a in [k * math.pi / 4 for k in range(8)]) + rnd(x, y, r, YEL)
def lentille(f, OA, AB, u=16, x0=None, x1=None, hy=5, leg='', rayons=True, quad_=True):
    """Lentille mince convergente (cm) : f' = f, OA < 0, AB > 0. Construit l'image avec les 3 rayons ; renvoie la figure (échelle 1 unité = u px)."""
    OI = 1 / (1 / f + 1 / OA); g = OI / OA; AI = AB * g; x0 = x0 if x0 is not None else min(OA, -f) - 2; x1 = x1 if x1 is not None else max(OI, f) + 2
    X = lambda v: 16 + (v - x0) * u; Y = lambda v: 14 + (hy - v) * u; W, H_ = (x1 - x0) * u + 32, 2 * hy * u + 28; o = []
    if quad_: o += [L(X(i), Y(hy), X(i), Y(-hy), '#E3E7F1', .9) for i in range(math.ceil(x0), math.floor(x1) + 1)] + [L(X(x0), Y(j), X(x1), Y(j), '#E3E7F1', .9) for j in range(-hy, hy + 1)]
    o += [fleche(X(x0), Y(0), X(x1) + 8, Y(0), w=1.3), fleche(X(0), Y(0), X(0), Y(hy) - 3, BLUE, 2.2, 9), fleche(X(0), Y(0), X(0), Y(-hy) + 3, BLUE, 2.2, 9)]
    if rayons:
        if OI > 0:
            o += [rayon(X(OA), Y(AB), X(0), Y(AB)), rayon(X(0), Y(AB), X(OI), Y(AI)), rayon(X(OA), Y(AB), X(OI), Y(AI), f=.3), rayon(X(OA), Y(AB), X(0), Y(AI)), rayon(X(0), Y(AI), X(OI), Y(AI))]
        else:
            q = min(x1, 2.2 * f); o += [rayon(X(OA), Y(AB), X(0), Y(AB)), rayon(X(0), Y(AB), X(q), Y(AB - AB / f * q)), rayon(X(OA), Y(AB), X(q), Y(AB / OA * q), f=.7), L(X(OI), Y(AI), X(0), Y(AB), ORANGE, 1.4, '5 4'), L(X(OI), Y(AI), X(OA), Y(AB), ORANGE, 1.4, '5 4')]
    o += [fleche(X(OA), Y(0), X(OA), Y(AB), INK, 2.6, 9), fleche(X(OI), Y(0), X(OI), Y(AI), CORAL, 2.6, 9)]
    for v, t in ((-f, 'F'), (f, 'F′')): o += [L(X(v), Y(0) - 4, X(v), Y(0) + 4, w=2), H(X(v), Y(0) + 17, t)]
    o += [H(X(0) - 10, Y(0) + 17, 'O'), H(X(OA), Y(0) + 17, 'A'), H(X(OA) - (11 if OI < 0 else 0), Y(AB) - (0 if OI < 0 else 6), 'B'), H(X(OI), Y(0) + (-8 if AI < 0 else 17), 'A′', CORAL), H(X(OI), Y(AI) + (17 if AI < 0 else -6), 'B′', CORAL)]
    return svg(W, H_, o, leg)
def refraction(n1, n2, i1, m1='air', m2='eau', leg='', R=92, reflechi=False, noms=('i₁', 'i₂'), monte=False):
    """Rayon qui change de milieu, angles exacts (loi de Snell-Descartes). monte=True : le milieu de départ est en bas, le rayon monte."""
    s = n1 * math.sin(math.radians(i1)) / n2; x, y = 130, 104; a = math.radians(i1); q = -1 if monte else 1; V = lambda dy: y + q * dy
    coul = lambda m: EAU if m == 'eau' else '#fff' if m in ('air', 'vide') else '#DCEBEA'
    o = [f'<rect x="10" y="{y if (k > 0) == (q > 0) else 10}" width="240" height="94" fill="{coul(m)}"/>' for k, m in ((-1, m1), (1, m2)) if coul(m) != '#fff']
    o += [L(10, y, 250, y, w=1.7), L(x, 10, x, y + 92, INK, 1.2, '5 4'), rayon(x - R * math.sin(a), V(-R * math.cos(a)), x, y)]
    arc = lambda t0, t1, r: ch(f'M{x+r*math.sin(t0):.1f} {V(-r*math.cos(t0)):.1f}A{r} {r} 0 0 {1 if (t1 > t0) == (q > 0) else 0} {x+r*math.sin(t1):.1f} {V(-r*math.cos(t1)):.1f}', BLUE, 1.4)
    o += [arc(-a, 0, 34), T(x - 47 * math.sin(a / 2), V(-47 * math.cos(a / 2)) + 4, noms[0], BLUE, 13, w=700)]
    if s < 1: b = math.asin(s); o += [rayon(x, y, x + R * math.sin(b), V(R * math.cos(b))), arc(math.pi - b, math.pi, 40), T(x + 54 * math.sin(b / 2) + (2 if b > .5 else 6), V(54 * math.cos(b / 2)) + 4, noms[1], BLUE, 13, w=700)]
    if reflechi or s >= 1: o.append(rayon(x, y, x + R * math.sin(a), V(-R * math.cos(a))))
    h, k = (m2, m1) if monte else (m1, m2)
    return svg(260, 204, o + [T(20, 26, h, s=12.5, a='start', w=700), T(20, 188, k, s=12.5, a='start', w=700)], leg)

def graphe(x, y, series, lx='', ly='', W=360, Hh=170, leg='', etiq=(), points=True, dec=None):
    """Graphique : x = (min, max, pas), y = (min, max, pas) ; series = [[(x, y), …], …] (ou (liste, options 'c'=couleur, 'pts'=bool, 'trait'=bool, 'nom'=texte)).
    Les nombres de l'axe horizontal sont toujours écrits sous le cadre ; etiq = [(x, y, texte[, ancre])]."""
    gx = max(34, 9 + 7.4 * max(len(n(round(y[0] + k * y[2], 6))) for k in range(round((y[1] - y[0]) / y[2]) + 1))); hy = 34
    X = lambda v: gx + W * (v - x[0]) / (x[1] - x[0]); Y = lambda v: hy + Hh * (y[1] - v) / (y[1] - y[0]); o = []
    for k in range(round((x[1] - x[0]) / x[2]) + 1): v = round(x[0] + k * x[2], 6); o += [L(X(v), hy, X(v), hy + Hh, GRIS, 1), T(X(v), hy + Hh + 16, n(int(v) if v == int(v) else v), s=12)]
    for k in range(round((y[1] - y[0]) / y[2]) + 1): v = round(y[0] + k * y[2], 6); o += [L(gx, Y(v), gx + W, Y(v), GRIS, 1), T(gx - 6, Y(v) + 4, n(int(v) if v == int(v) else v), s=12, a='end')]
    base = 0 if y[0] <= 0 <= y[1] else y[0]; o += [fleche(gx, Y(base), gx + W + 14, Y(base)), fleche(gx, hy + Hh, gx, hy - 12), T(gx + 8, hy - 14, ly, s=12, a='start', w=600), T(gx + W + 10, hy + Hh + 33, lx, s=12, a='end', w=600)]
    for i, z in enumerate(series):
        z, op = z if isinstance(z, tuple) and isinstance(z[1], dict) else (z, {}); c = op.get('c', (BLUE, CORAL, MINT)[i % 3])
        if op.get('trait', True): o.append(ch('M' + 'L'.join(f'{X(a):.1f} {Y(b):.1f}' for a, b in z), c, 2.4, dash=op.get('dash', '')))
        if op.get('pts', points): o += [rnd(X(a), Y(b), 3.4, c, c) for a, b in z]
        if op.get('nom'): a, b = z[-1]; o.append(H(X(a) - 4, Y(b) - 9, op['nom'], c, 12.5, 'end', 700))
    for e in etiq: o.append(H(X(e[0]), Y(e[1]), e[2], e[4] if len(e) > 4 else CORAL, 12.5, e[3] if len(e) > 3 else 'middle', 700))
    return svg(gx + W + 26, hy + Hh + 40, o, leg)

def danger(liste, leg='', par=4):
    """Pictogrammes de danger (losange rouge, dessin noir) avec leur nom."""
    o = []; N = '#0A0F1F'
    F = {'flamme': f'<path d="M0 17C-13 17 -14 3 -7 -4C-6 1 -3 2 -3 -1C-5 -9 1 -14 4 -20C3 -11 13 -4 12 5C12 13 7 17 0 17Z" fill="{N}"/><path d="M0 14C-5 14 -5 7 0 2C5 7 5 14 0 14Z" fill="#fff"/>' + L(-12, 20, 12, 20, N, 2.4),
         'comburant': rnd(0, 9, 8.5, '#fff', N, 2.6) + f'<path d="M0 2C-8 0 -7 -7 -3 -10C-2 -7 0 -8 -1 -12C-1 -16 2 -18 3 -20C3 -14 9 -10 7 -4C6 0 3 2 0 2Z" fill="{N}"/>' + L(-10, 21, 10, 21, N, 2.4),
         'crane': f'<ellipse cx="0" cy="-7" rx="11" ry="10" fill="{N}"/><rect x="-6" y="0" width="12" height="8" fill="{N}"/>' + rnd(-4.3, -6, 2.8, '#fff', '#fff', 0) + rnd(4.3, -6, 2.8, '#fff', '#fff', 0) + L(-2, 3, -2, 8, '#fff', 1) + L(2, 3, 2, 8, '#fff', 1) + L(-13, 9, 13, 19, N, 3.4) + L(13, 9, -13, 19, N, 3.4),
         'exclam': f'<path d="M-4.5 -18H4.5L3 7H-3Z" fill="{N}"/>' + rnd(0, 14, 4, N, N, 0),
         'corrosif': f'<g transform="translate(-9,-13) rotate(35)"><rect x="-4" y="-9" width="8" height="16" fill="#fff" stroke="{N}" stroke-width="2"/></g><g transform="translate(10,-13) rotate(-35)"><rect x="-4" y="-9" width="8" height="16" fill="#fff" stroke="{N}" stroke-width="2"/></g>' + ''.join(rnd(a, b, 1.6, N, N, 0) for a, b in ((-12, -1), (-11, 5), (11, -1), (10, 5))) + f'<path d="M-22 9H-13Q-11 13 -8 9H-2V15H-22Z" fill="{N}"/><path d="M3 11Q8 9 10 12T20 9L21 14Q14 17 3 16Z" fill="{N}"/>',
         'sante': rnd(0, -16, 5, N, N, 0) + f'<path d="M-13 18V0Q-13 -9 -4 -9H4Q13 -9 13 0V18Z" fill="{N}"/><path d="M0 -6L2.5 1L9 0L4 5L8 12L1 9L-2 16L-3 8L-10 8L-4.5 3.5L-7 -3L-1.5 0Z" fill="#fff"/>',
         'gaz': f'<g transform="rotate(35)"><path d="M-7 18V-9Q-7 -15 -2.5 -16V-20H2.5V-16Q7 -15 7 -9V18Z" fill="{N}"/></g>',
         'poisson': f'<path d="M-4 12Q4 2 15 11L21 6V17L15 13Q5 21 -4 12Z" fill="{N}"/>' + rnd(1, 11, 1.2, '#fff', '#fff', 0) + ch('M-14 17V-16M-14 -2L-21 -9M-14 -6L-5 -14M-14 6L-20 2', N, 2.6) + L(-22, 18, 6, 18, N, 2)}
    for i, (k, t) in enumerate(liste):
        x, y = 72 + 140 * (i % par), 44 + 112 * (i // par); o.append(f'<g transform="translate({x},{y})"><path d="M0 -37L37 0L0 37L-37 0Z" fill="#fff" stroke="#D93A2B" stroke-width="5" stroke-linejoin="round"/><g transform="scale(.86)">{F[k]}</g></g>')
        o += [T(x, y + 55 + 14 * j, l, s=12, w=600) for j, l in enumerate(t.split('|'))]
    return svg(72 + 140 * (min(par, len(liste)) - 1) + 72, 44 + 112 * ((len(liste) - 1) // par) + 76, o, leg)

def lune(x, y, r, p):
    """Lune vue de la France : |p| = part éclairée du disque (0 nouvelle, 1 pleine) ; p > 0 croissante (droite éclairée), p < 0 décroissante (gauche)."""
    k = abs(p); c = '#FFF3D0'; o = rnd(x, y, r, c if k == 1 else '#2B3350')
    if 0 < k < 1:
        d = 1 if p > 0 else 0; rx = abs(2 * k - 1) * r; f = d if k > .5 else 1 - d
        o += f'<path d="M{x} {y-r}A{r} {r} 0 0 {d} {x} {y+r}A{rx:.1f} {r} 0 0 {f} {x} {y-r}Z" fill="{c}"/>'
    return o + f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="{INK}" stroke-width="1.7"/>'

def doi(centre, autres, leg=''):
    """Diagramme objet-interactions : objet étudié au centre ; autres = [(nom, 'c' contact | 'd' distance)], 1 à 4 objets (gauche, droite, haut, bas)."""
    n_ = len(autres); haut = n_ > 2; H_ = 70 + (74 if n_ > 2 else 0) + (74 if n_ > 3 else 0); cy = 109 if haut else 35
    rx = lambda t: max(42, 4.1 * len(t) + 12); noms = [a[0] for a in autres]
    dg = rx(centre) + rx(noms[0]) + 58; dd = rx(centre) + rx(noms[1]) + 58 if n_ > 1 else 0
    cx = 8 + dg + rx(noms[0]); W = cx + (dd + rx(noms[1]) if n_ > 1 else rx(centre)) + 8
    P = [(cx - dg, cy), (cx + dd, cy), (cx, cy - 74), (cx, cy + 74)]; o = []
    ov = lambda x, y, t, f: f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{max(42, 4.1 * len(t) + 12):.1f}" ry="19" fill="{f}" stroke="{INK}" stroke-width="1.6"/>' + T(x, y + 4.4, t, s=12.5, w=700)
    for (t, k), (x, y) in zip(autres, P):
        if y == cy: s = 1 if x > cx else -1; a, b, c, d = cx + s * (rx(centre) + 4), cy, x - s * (rx(t) + 4), cy
        else: s = 1 if y > cy else -1; a, b, c, d = cx, cy + s * 23, cx, y - s * 23
        q = CORAL if k == 'c' else BLUE; m = math.atan2(d - b, c - a); f = lambda X, Y, r: f'<polygon points="{X:.1f},{Y:.1f} ' + ' '.join(f'{X + 9 * math.cos(r + z):.1f},{Y + 9 * math.sin(r + z):.1f}' for z in (.42, -.42)) + f'" fill="{q}"/>'
        e = 7; o += [L(a + e * math.cos(m), b + e * math.sin(m), c - e * math.cos(m), d - e * math.sin(m), q, 2, '5 4' if k == 'd' else ''), f(a, b, m), f(c, d, m + math.pi), ov(x, y, t, '#fff')]
    return svg(W, H_, o + [ov(cx, cy, centre, YEL)], leg)

def oeil(x, y, d=-1, t=''):
    """Œil vu de profil, tourné vers la gauche (d = -1) ou la droite (d = 1)."""
    return ch(f'M{x - 13*d:.0f} {y - 11}Q{x + 6*d:.0f} {y - 9} {x + 13*d:.0f} {y}Q{x + 6*d:.0f} {y + 9} {x - 13*d:.0f} {y + 11}', w=1.9, f='#fff') + f'<ellipse cx="{x + 6*d:.1f}" cy="{y}" rx="3" ry="6" fill="{INK}"/>' + (T(x, y + 28, t, s=12.5, w=600) if t else '')

def ombre(xs=40, xb=200, r=30, xe=400, leg='', noms=True, lettres=('ombre propre', 'cône d’ombre', 'ombre portée'), dy=92):
    """Ombre d'une balle éclairée par une source ponctuelle S, avec un écran vertical (tangentes exactes)."""
    a = math.asin(r / (xb - xs)); h = (xe - xs) * math.tan(a); tx, ty = xb - r * math.sin(a), r * math.cos(a); y = dy
    o = [f'<polygon points="{tx:.1f},{y - ty:.1f} {xe},{y - h:.1f} {xe},{y + h:.1f} {tx:.1f},{y + ty:.1f}" fill="#D5D9E6"/>', rnd(xb, y, r, '#FFF3D0'),
         f'<path d="M{tx:.1f} {y - ty:.1f}A{r} {r} 0 1 1 {tx:.1f} {y + ty:.1f}Z" fill="#7C859E" stroke="{INK}" stroke-width="1.7"/>',
         rayon(xs, y, xe, y - h, f=.25), rayon(xs, y, xe, y + h, f=.25), L(xe, y - dy + 12, xe, y + dy - 12, w=3), L(xe, y - h, xe, y + h, '#4A5270', 7), rnd(xs, y, 7, YEL)]
    if noms: o += [T(xs, y + 27, 'source', s=12.5, w=700), T(xe + 12, y - dy + 22, 'écran', s=12.5, a='start', w=700)]
    q = lettres
    o += [L(xb + r * .55, y + 4, xb + 14, y + dy - 14, w=1), T(xb + 14, y + dy - 2, q[0], s=12.5, w=700), T((xb + r + xe) / 2 + 2, y + 4.5, q[1], s=12.5, w=700), T(xe + 12, y + 4.5, q[2], s=12.5, a='start', w=700), T(xb, y - r - 22, 'balle', s=12.5, w=700)]
    return svg(xe + 110, 2 * dy + 6, o, leg)

def eclipse(k, leg='', noms=('Soleil', 'Lune', 'Terre')):
    """k = 'soleil' ou 'lune' ; schéma sans échelle, cône d'ombre exact pour les rayons dessinés."""
    y = 62; S_ = (54, 32); L_, T_ = ((300, 9), (404, 24)) if k == 'soleil' else ((390, 9), (300, 24)); A, B = (L_, T_) if k == 'soleil' else (T_, L_)
    m = (S_[1] - A[1]) / (A[0] - S_[0]); c = math.sqrt(1 - m * m); tg = m / c
    px, py = A[0] + A[1] * m, A[1] * c; sx, sy = S_[0] + S_[1] * m, S_[1] * c; X = B[0] - B[1] * .96 if k == 'soleil' else 446
    q = py - (X - px) * tg; o = [f'<polygon points="{px:.1f},{y - py:.1f} {X:.1f},{y - q:.1f} {X:.1f},{y + q:.1f} {px:.1f},{y + py:.1f}" fill="#AEB5C8"/>', L(sx, y - sy, X, y - q, ORANGE, 1.6), L(sx, y + sy, X, y + q, ORANGE, 1.6), rnd(*S_[:1], y, S_[1], YEL)]
    d = lambda P, f: rnd(P[0], y, P[1], '#4A5270') if (k == 'lune' and f == 'L') else rnd(P[0], y, P[1], '#FFF8DE' if f == 'L' else '#CFE0FF') + f'<path d="M{P[0]} {y - P[1]}A{P[1]} {P[1]} 0 0 1 {P[0]} {y + P[1]}Z" fill="#7C859E"/>' + f'<circle cx="{P[0]}" cy="{y}" r="{P[1]}" fill="none" stroke="{INK}" stroke-width="1.7"/>'
    o += [d(L_, 'L'), d(T_, 'T')] + [T(x, 116, t, s=13, w=700) for x, t in ((S_[0], noms[0]), (L_[0], noms[1]), (T_[0], noms[2]))]
    return svg(470, 124, o, leg)

def decibels(pts, leg=''):
    """Échelle de niveau sonore de 0 à 140 dB ; pts = [(valeur, texte)]."""
    X = lambda v: 24 + v * 3.1; o = [f'<rect x="{X(a):.1f}" y="62" width="{X(b) - X(a):.1f}" height="16" fill="{c}"/>' for a, b, c in ((0, 80, '#BFE8D4'), (80, 120, '#FFD98A'), (120, 140, '#FF9C90'))]
    o += [f'<rect x="{X(0)}" y="62" width="{X(140) - X(0)}" height="16" fill="none" stroke="{INK}" stroke-width="1.6"/>'] + [L(X(v), 78, X(v), 84, w=1.3) + T(X(v), 98, str(v), s=12) for v in range(0, 141, 20)] + [T(X(140) + 12, 98, 'dB', s=12.5, a='start', w=700)]
    for i, (v, t) in enumerate(pts): h = 14 if i % 2 else 36; o += [L(X(v), h + 5, X(v), 62, w=1.1), T(X(v), h, t, s=12, w=600)]
    return svg(500, 106, o, leg)

# ---------- Lycée : chromatographie, verrerie jaugée ----------
def ccm(depots, leg='', H_=170):
    """Chromatogramme : depots = [(nom, [hauteurs de 0 à 1 entre la ligne de dépôt et le front])]."""
    u = 46; W = u * len(depots) + 24; x0, y0 = 34, 12; yd, yf = y0 + H_ - 24, y0 + 20; o = [rect(x0, y0, W, H_, '#FBFBF7')]
    o += [L(x0, yf, x0 + W, yf, GRIS, 1.4, '5 4'), L(x0, yd, x0 + W, yd, INK, 1.2), T(x0 + W + 8, yf + 4, 'front du solvant', s=11.5, a='start', w=600), T(x0 + W + 8, yd + 4, 'ligne de dépôt', s=11.5, a='start', w=600)]
    for i, (nom, h) in enumerate(depots):
        x = x0 + 12 + u * (i + .5); o += [L(x, yd - 3, x, yd + 3, INK, 1.4), T(x, y0 + H_ + 17, nom, s=13, w=700)]
        o += [f'<ellipse cx="{x}" cy="{yd - (yd - yf) * a:.1f}" rx="8" ry="5.5" fill="#9A7BD0" stroke="{INK}" stroke-width="1"/>' for a in h]
    return svg(x0 + W + 122, y0 + H_ + 28, o, leg)
def fiole(x, y, niv=1, coul='#A9C8FF', t=''):
    """Fiole jaugée posée en (x, y) ; niv = 1 : ménisque au trait de jauge, .5 : à moitié, 0 : vide."""
    f = f'M{x-5} {y-96}V{y-52}Q{x-30} {y-36} {x-30} {y-16}Q{x-30} {y} {x-22} {y}H{x+22}Q{x+30} {y} {x+30} {y-16}Q{x+30} {y-36} {x+5} {y-52}V{y-96}'
    q = {1: f'M{x-5} {y-76}V{y-52}Q{x-30} {y-36} {x-30} {y-16}Q{x-30} {y} {x-22} {y}H{x+22}Q{x+30} {y} {x+30} {y-16}Q{x+30} {y-36} {x+5} {y-52}V{y-76}Z', .5: f'M{x-29} {y-22}Q{x-31} {y} {x-22} {y}H{x+22}Q{x+31} {y} {x+29} {y-22}Z'}.get(niv, '')
    return (ch(q, coul, 0, coul) if q else '') + ch(f) + L(x - 9, y - 76, x + 9, y - 76, CORAL, 1.8) + (T(x, y + 17, t, s=11.5, w=600) if t else '')
def teintes(vals, coul=((226, 236, 255), (38, 70, 190)), leg=''):
    """Échelle de teintes : vals = [(nom, valeur de 0 à 1)] ; la couleur se fonce avec la valeur."""
    o = []
    for i, (nom, v) in enumerate(vals):
        c = '#%02X%02X%02X' % tuple(round(a + (b - a) * v) for a, b in zip(*coul)); o.append(becher(44 + 74 * i, 92, 52, 66, .75, c)); o.append(T(44 + 74 * i, 112, nom, s=12.5, w=700))
    return svg(74 * len(vals) + 14, 120, o, leg)
PERIODE = [('H', 1, 1), ('He', 2, 8), ('Li', 3, 1), ('Be', 4, 2), ('B', 5, 3), ('C', 6, 4), ('N', 7, 5), ('O', 8, 6), ('F', 9, 7), ('Ne', 10, 8), ('Na', 11, 1), ('Mg', 12, 2), ('Al', 13, 3), ('Si', 14, 4), ('P', 15, 5), ('S', 16, 6), ('Cl', 17, 7), ('Ar', 18, 8)]
def periodique(leg='', cache=(), marque=()):
    """Trois premières lignes du tableau périodique (colonnes 1, 2 et 13 à 18), blocs s et p en couleur ; cache = symboles remplacés par « ? » ou {symbole: texte}."""
    o = []; u, h = 46, 44; X = lambda c: 44 + u * (c - 1) + (22 if c > 2 else 0); cache = cache if isinstance(cache, dict) else {k: '?' for k in cache}
    for c, t in zip(range(1, 9), (1, 2, 13, 14, 15, 16, 17, 18)): o.append(T(X(c) + u / 2, 14, str(t), '#5B6478', 11.5))
    for l in range(3): o.append(T(24, 24 + h * l + 27, str(l + 1), '#5B6478', 11.5))
    for s, z, c in PERIODE:
        l = 0 if z < 3 else 1 if z < 11 else 2; x, y = X(c), 24 + h * l
        o.append(f'<rect x="{x}" y="{y}" width="{u}" height="{h}" fill="{"#FFF0C4" if c < 3 or s == "He" else "#DDE8FF"}" stroke="{INK}" stroke-width="{2.6 if s in marque else 1.1}"/>')
        if s in cache: o.append(T(x + u / 2, y + 29, cache[s], CORAL, 17, w=700))
        else: o += [T(x + u / 2, y + 31, s, s=16, w=700), T(x + 5, y + 12, str(z), s=10, a='start')]
    o += [rect(44, 166, 14, 12, '#FFF0C4'), T(64, 176.5, 'bloc s', s=11.5, a='start', w=600), rect(120, 166, 14, 12, '#DDE8FF'), T(140, 176.5, 'bloc p', s=11.5, a='start', w=600)]
    return svg(X(8) + u + 12, 184, o, leg)

# ---------- Lycée : schémas de Lewis, montage à reflux ----------
# (atomes : symbole, x, y, directions des doublets non liants en degrés ; liaisons : i, j, ordre)
LEWIS = {
 'H2': ([('H', 0, 0, []), ('H', 1, 0, [])], [(0, 1, 1)]),
 'HCl': ([('H', 0, 0, []), ('Cl', 1, 0, [90, 0, -90])], [(0, 1, 1)]),
 'Cl2': ([('Cl', 0, 0, [90, 180, -90]), ('Cl', 1, 0, [90, 0, -90])], [(0, 1, 1)]),
 'O2': ([('O', 0, 0, [130, -130]), ('O', 1, 0, [50, -50])], [(0, 1, 2)]),
 'N2': ([('N', 0, 0, [180]), ('N', 1, 0, [0])], [(0, 1, 3)]),
 'H2O': ([('H', 0, 0, []), ('O', 1, 0, [90, -90]), ('H', 2, 0, [])], [(0, 1, 1), (1, 2, 1)]),
 'CO2': ([('O', 0, 0, [130, -130]), ('C', 1, 0, []), ('O', 2, 0, [50, -50])], [(0, 1, 2), (1, 2, 2)]),
 'NH3': ([('H', 0, 0, []), ('N', 1, 0, [90]), ('H', 2, 0, []), ('H', 1, 1, [])], [(0, 1, 1), (1, 2, 1), (1, 3, 1)]),
 'CH4': ([('H', 0, 1, []), ('C', 1, 1, []), ('H', 2, 1, []), ('H', 1, 0, []), ('H', 1, 2, [])], [(0, 1, 1), (1, 2, 1), (1, 3, 1), (1, 4, 1)]),
 'CH2O': ([('H', 0, 0, []), ('C', 1, 0, []), ('O', 2, 0, [50, -50]), ('H', 1, 1, [])], [(0, 1, 1), (1, 2, 2), (1, 3, 1)]),
 'CH4O': ([('H', 0, 1, []), ('C', 1, 1, []), ('H', 1, 0, []), ('H', 1, 2, []), ('O', 2, 1, [90, -90]), ('H', 3, 1, [])], [(0, 1, 1), (1, 2, 1), (1, 3, 1), (1, 4, 1), (4, 5, 1)]),
 'HF': ([('H', 0, 0, []), ('F', 1, 0, [90, 0, -90])], [(0, 1, 1)]),
 'C2H6O': ([('H', 0, 1, []), ('C', 1, 1, []), ('H', 1, 0, []), ('H', 1, 2, []), ('C', 2, 1, []), ('H', 2, 0, []), ('H', 2, 2, []), ('O', 3, 1, [90, -90]), ('H', 4, 1, [])], [(0, 1, 1), (1, 2, 1), (1, 3, 1), (1, 4, 1), (4, 5, 1), (4, 6, 1), (4, 7, 1), (7, 8, 1)]),
 'HCN': ([('H', 0, 0, []), ('C', 1, 0, []), ('N', 2, 0, [0])], [(0, 1, 1), (1, 2, 3)])}
def lewis(noms, leg='', u=46):
    """Schémas de Lewis côte à côte : noms = [(clé de LEWIS, légende)]."""
    o = []; x0 = 34; hm = max(max(a[2] for a in LEWIS[k][0]) for k, _ in noms); base = 30 + hm * u
    for k, nom in noms:
        at, li = LEWIS[k]; lx = max(a[1] for a in at); ly = max(a[2] for a in at); l = max(lx * u, 6.6 * len(nom) - 24); dx = x0 + (l - lx * u) / 2; dy = 30 + (hm - ly) * u / 2
        P = [(dx + a[1] * u, dy + a[2] * u) for a in at]
        for i, j, n_ in li:
            (xa, ya), (xb, yb) = P[i], P[j]; d = math.hypot(xb - xa, yb - ya); ux, uy = (xb - xa) / d, (yb - ya) / d
            for e in {1: (0,), 2: (-3, 3), 3: (-5, 0, 5)}[n_]: o.append(L(xa + 12 * ux - e * uy, ya + 12 * uy + e * ux, xb - 12 * ux - e * uy, yb - 12 * uy + e * ux, INK, 2))
        for (s, _, _, dn), (x, y) in zip(at, P):
            o.append(T(x, y + 6, s, s=17, w=700))
            for g in dn:
                r = math.radians(g); cx, cy = x + 14 * math.cos(r), y - 13 * math.sin(r); o.append(L(cx - 7 * math.sin(r), cy - 7 * math.cos(r), cx + 7 * math.sin(r), cy + 7 * math.cos(r), CORAL, 2.6))
        o.append(T(x0 + l / 2, base + 40, nom, s=12, w=600)); x0 += l + 74
    return svg(x0 - 40, base + 50, o, leg)
def reflux(noms=('réfrigérant à eau', 'sortie de l’eau', 'entrée de l’eau', 'ballon', 'mélange réactionnel', 'chauffe-ballon', 'support élévateur'), leg=''):
    """Montage de chauffage à reflux légendé ; noms : les sept légendes, de haut en bas."""
    x = 150; o = [rect(x - 13, 24, 26, 118, '#DCEBFF'), L(x - 5, 10, x - 5, 150), L(x + 5, 10, x + 5, 150)]
    o += [rect(x + 13, 36, 20, 8, '#DCEBFF'), rect(x + 13, 122, 20, 8, '#DCEBFF'), fleche(x + 35, 40, x + 58, 40, BLUE, 1.8, 6), fleche(x + 58, 126, x + 36, 126, BLUE, 1.8, 6)]
    o += [f'<path d="M{x-42} 203H{x+42}A42 42 0 0 1 {x-42} 203Z" fill="#FFE3A8"/>', ch(f'M{x-8} 142V162A42 42 0 1 0 {x+8} 162V142'), L(x - 41, 203, x + 41, 203, INK, 1.2)]
    o += [ch(f'M{x-62} 210H{x-46}A46 46 0 0 0 {x+46} 210H{x+62}V262H{x-62}Z', f=METAL), rnd(x - 48, 250, 4, CORAL, w=1), rect(x - 54, 262, 108, 6, '#fff'), L(x - 44, 268, x + 44, 292), L(x + 44, 268, x - 44, 292), rect(x - 54, 292, 108, 6, '#fff')]
    o += [L(40, 298, 40, 10, METAL, 5), L(40, 80, x - 13, 80, INK, 2), L(40, 152, x - 8, 152, INK, 2), L(20, 299, 300, 299, INK, 1.7)]
    for t, y, xa, ya in zip(noms, (72, 34, 120, 172, 200, 236, 284), (x + 13, None, None, x + 35, x + 26, x + 62, x + 54), (76, 0, 0, 176, 212, 240, 280)):
        o.append(T(272 if xa else 216, y + (10 if not xa else 4), t, s=12, a='start', w=600))
        if xa: o.append(L(xa, ya, 266, y, GRIS, 1.2))
    return svg(420, 306, o, leg)

# ---------- Lycée : positions successives et vecteurs dans un quadrillage ----------
def traj(P, vec=(), cols=16, rows=10, u=22, lab=(), leg='', ech='', autres=()):
    """Positions P (en carreaux, y vers le haut) ; vec = [(x, y, dx, dy, nom, couleur, (décalage du nom))] ; ech = texte de l'échelle ; lab = [(nom, dx, dy)]."""
    X = lambda v: 12 + v * u; Y = lambda v: 12 + (rows - v) * u
    o = [L(X(i), Y(0), X(i), Y(rows), '#DDE1EC', .9) for i in range(cols + 1)] + [L(X(0), Y(j), X(cols), Y(j), '#DDE1EC', .9) for j in range(rows + 1)]
    o += [f(X, Y) for f in autres] + [rnd(X(x), Y(y), 4.2, INK, INK) for x, y in P]
    for x, y, dx, dy, nom, c, ou in vec: o.append(force(X(x), Y(y), dx * u, -dy * u, nom, c, ou=ou, point=False))
    o += [H(X(x) + l[1], Y(y) + l[2], l[0], s=13) for (x, y), l in zip(P, lab)]
    if ech: o.append(T(12, Y(0) + 20, ech, s=12, a='start', w=600))
    return svg(cols * u + 24, rows * u + (42 if ech else 24), o, leg)

# ---------- Lycée : spectres, prisme, œil réduit ----------
def _coul(l):
    """Couleur d'écran proche de celle d'une radiation de longueur d'onde l (nm)."""
    P = ((400, (92, 0, 150)), (440, (40, 30, 230)), (480, (0, 150, 240)), (510, (0, 200, 90)), (560, (150, 225, 0)), (585, (255, 220, 0)), (610, (255, 130, 0)), (650, (240, 20, 10)), (800, (120, 0, 0)))
    for (a, c), (b, d) in zip(P, P[1:]):
        if l <= b: t = max(0, (l - a) / (b - a)); return '#' + ''.join(f'{round(u + (v - u) * t):02X}' for u, v in zip(c, d))
    return '#780000'
def spectres(liste, leg='', a=400, b=800, W=400, val=False):
    """Spectres d'émission l'un sous l'autre : (nom, None) = continu, (nom, (min, max)) = continu entre deux bornes, (nom, [λ, …]) = raies. Axe commun en nm."""
    x0 = 24 + max([7.3 * len(z[0]) for z in liste] + [0]); X = lambda l: x0 + (l - a) / (b - a) * W; o = []; y = 14
    for nom, r in liste:
        o.append(f'<rect x="{x0}" y="{y}" width="{W}" height="34" fill="#0A0F1F"/>')
        if isinstance(r, list): o += [L(X(l), y, X(l), y + 34, _coul(l), 3) for l in r] + ([T(X(l) + (9 if any(0 < l - q < 22 for q in r) else 0) - (9 if any(0 < q - l < 22 for q in r) else 0), y + 47, str(l), s=11, w=700) for l in r] if val else [])
        else:
            u, v = r or (a, b); o += [f'<rect x="{X(l):.1f}" y="{y}" width="{min(W/(b-a)*2+1, x0+W-X(l)):.1f}" height="34" fill="{_coul(l)}"/>' for l in range(u, v, 2)]
        o.append(T(x0 - 9, y + 21, nom, s=12.5, a='end', w=700)); y += 60 if val else 46
    o += [fleche(x0, y + 2, x0 + W + 18, y + 2, w=1.4)] + [L(X(l), y - 2, X(l), y + 6, w=1.3) + T(X(l), y + 20, str(l), s=11.5) for l in range(a, b + 1, 50)] + [T(x0 + W + 16, y + 38, 'longueur d’onde (nm)', s=12, a='end', w=600)]
    return svg(x0 + W + 30, y + 46, o, leg)
def prisme(leg=''):
    """Dispersion de la lumière blanche par un prisme (rouge le moins dévié, violet le plus)."""
    o = [f'<polygon points="170,30 110,150 230,150" fill="#DCEBEA" stroke="{INK}" stroke-width="1.8"/>', rayon(14, 118, 137, 96, '#8A93A8', 3), T(52, 92, 'lumière blanche', s=12.5, w=700)]
    for i, (c, l) in enumerate(((650, 'rouge'), (600, ''), (580, ''), (520, ''), (470, ''), (410, 'violet'))):
        y = 98.5 + i * 1.1; x = 170 + (y - 30) / 2; e = y + (380 - x) * math.tan(math.radians(19 + 2 * i))
        o += [L(137, 96, x, y, _coul(c), 1.6), L(x, y, 380, e, _coul(c), 2.4)]
        if l: o.append(T(394, e + 4, l, _coul(c), 12.5, 'start', 700))
    return svg(460, 226, o + [L(384, 140, 384, 216, w=3), T(170, 170, 'prisme', s=12.5, w=700), T(394, 142, 'écran', s=12, a='start', w=600)], leg)
def oeil_reduit(leg=''):
    """L'œil réel et l'œil réduit côte à côte, avec leurs légendes."""
    o = [rnd(110, 96, 62, '#F6F9FF', INK, 2), ch('M56 66Q22 96 56 126', w=2), f'<ellipse cx="68" cy="96" rx="8" ry="21" fill="#BFE0FF" stroke="{INK}" stroke-width="1.7"/>', L(59, 60, 59, 80, MINT, 5), L(59, 112, 59, 132, MINT, 5), ch('M139 41A62 62 0 0 1 139 151', CORAL, 4)]
    o += [L(64, 62, 78, 22, w=.9), T(80, 18, 'iris (pupille au centre)', s=12, w=600), L(76, 104, 96, 122, w=.9), T(100, 134, 'cristallin', s=12, w=600), L(170, 96, 182, 96, w=.9), T(186, 100, 'rétine', s=12, a='start', w=600), T(110, 186, 'œil réel', s=13, w=700)]
    x = 330; o += [L(x - 34, 96, x + 130, 96, w=1, d='6 4'), L(x - 8, 48, x - 8, 80, MINT, 5), L(x - 8, 112, x - 8, 144, MINT, 5), fleche(x, 96, x, 50, BLUE, 2.2, 9), fleche(x, 96, x, 142, BLUE, 2.2, 9), L(x + 90, 48, x + 90, 144, CORAL, 4)]
    o += [T(x - 14, 38, 'diaphragme', s=12, a='end', w=600), T(x + 8, 38, 'lentille', s=12, a='start', w=600), T(x + 98, 72, 'écran', s=12, a='start', w=600), T(x + 40, 186, 'œil réduit', s=13, w=700)]
    return svg(480, 198, o, leg)

# ---------- Première : ions en schéma de Lewis, géométrie, formules, montages ----------
LEWIS.update({
 'H+': ([('H', 0, 0, [])], []), 'Cl-': ([('Cl', 0, 0, [90, 0, -90, 180])], []), 'HO-': ([('O', 0, 0, [90, 180, -90]), ('H', 1, 0, [])], [(0, 1, 1)]),
 'O2-': ([('O', 0, 0, [90, 0, -90, 180])], []), 'Na+': ([('Na', 0, 0, [])], []),
 'H3O+': ([('H', 0, 0, []), ('O', 1, 0, [90]), ('H', 2, 0, []), ('H', 1, 1, [])], [(0, 1, 1), (1, 2, 1), (1, 3, 1)]),
 'NH4+': ([('H', 0, 1, []), ('N', 1, 1, []), ('H', 2, 1, []), ('H', 1, 0, []), ('H', 1, 2, [])], [(0, 1, 1), (1, 2, 1), (1, 3, 1), (1, 4, 1)]),
 'BH3': ([('H', 0, 0, []), ('B', 1, 0, []), ('H', 2, 0, []), ('H', 1, 1, [])], [(0, 1, 1), (1, 2, 1), (1, 3, 1)]),
 'CCl4': ([('Cl', 0, 1, [90, 180, -90]), ('C', 1, 1, []), ('Cl', 2, 1, [90, 0, -90]), ('Cl', 1, 0, [90, 0, 180]), ('Cl', 1, 2, [0, 180, -90])], [(0, 1, 1), (1, 2, 1), (1, 3, 1), (1, 4, 1)]),
 'PH3': ([('H', 0, 0, []), ('P', 1, 0, [90]), ('H', 2, 0, []), ('H', 1, 1, [])], [(0, 1, 1), (1, 2, 1), (1, 3, 1)]),
 'H2S': ([('H', 0, 0, []), ('S', 1, 0, [90, -90]), ('H', 2, 0, [])], [(0, 1, 1), (1, 2, 1)]),
 'CH3Cl': ([('H', 0, 1, []), ('C', 1, 1, []), ('Cl', 2, 1, [90, 0, -90]), ('H', 1, 0, []), ('H', 1, 2, [])], [(0, 1, 1), (1, 2, 1), (1, 3, 1), (1, 4, 1)])})
CHARGE = {'H+': (0, '+'), 'Cl-': (0, '−'), 'HO-': (0, '−'), 'O2-': (0, '2−'), 'Na+': (0, '+'), 'H3O+': (1, '+'), 'NH4+': (1, '+')}
LACUNE = {'H+': (0, 0), 'BH3': (1, 90)}
_lewis = lewis
def lewis(noms, leg='', u=46):
    """Schémas de Lewis (2de) + charges, écrites dans un rond en haut à droite de l'atome, et lacunes, dessinées par un rectangle vide."""
    s = _lewis(noms, leg, u)
    if not any(k in CHARGE or k in LACUNE for k, _ in noms): return s
    o = []; x0 = 34; hm = max(max(a[2] for a in LEWIS[k][0]) for k, _ in noms)
    for k, nom in noms:
        at, _ = LEWIS[k]; lx = max(a[1] for a in at); ly = max(a[2] for a in at); l = max(lx * u, 6.6 * len(nom) - 24); dx = x0 + (l - lx * u) / 2; dy = 30 + (hm - ly) * u / 2
        if k in CHARGE: i, q = CHARGE[k]; x, y = dx + at[i][1] * u + 21, dy + at[i][2] * u - 16; o += [rnd(x + (3 if k == 'H+' else 0), y - (3 if k == 'H+' else 0), 7.5 if len(q) == 1 else 9, '#fff', BLUE, 1.2), T(x + (3 if k == 'H+' else 0), y + 4 - (3 if k == 'H+' else 0), q, BLUE, 11, w=700)]
        if k in LACUNE: i, g = LACUNE[k]; x, y = dx + at[i][1] * u, dy + at[i][2] * u; o.append(rect(x - 8, y - 19, 16, 6, '#fff') if g == 90 else rect(x + 12, y - 5, 6, 14, '#fff'))
        x0 += l + 74
    return s.replace('</svg>', ''.join(o) + '</svg>')
def _coin(x1, y1, x2, y2, plein=True):
    """Liaison vers l'avant (triangle plein) ou vers l'arrière (hachures), pointe en (x1, y1)."""
    d = math.atan2(y2 - y1, x2 - x1); nx, ny = -math.sin(d), math.cos(d)
    if plein: return f'<polygon points="{x1:.1f},{y1:.1f} {x2+4.5*nx:.1f},{y2+4.5*ny:.1f} {x2-4.5*nx:.1f},{y2-4.5*ny:.1f}" fill="{INK}"/>'
    return ''.join(L(x1 + (x2 - x1) * t + 4.5 * t * nx, y1 + (y2 - y1) * t + 4.5 * t * ny, x1 + (x2 - x1) * t - 4.5 * t * nx, y1 + (y2 - y1) * t - 4.5 * t * ny, INK, 1.5) for t in (.2, .36, .52, .68, .84, 1))
def geom(liste, leg='', partielles=False):
    """Géométrie des entités : liste = [(forme, atome central, atomes liés, nom)] ; formes : lineaire, coudee, pyramide, tetraedre, triangle.
    partielles=(charge du centre, charge des autres) ajoute δ+ / δ−."""
    F = {'lineaire': [(-52, 0, 0), (52, 0, 0)], 'coudee': [(-41, 31, 0), (41, 31, 0)], 'triangle': [(0, -50, 0), (-44, 26, 0), (44, 26, 0)],
         'pyramide': [(-46, 22, 0), (6, 46, 1), (44, 24, 2)], 'tetraedre': [(0, -50, 0), (-46, 18, 0), (12, 44, 1), (46, 16, 2)]}
    o = []; pas = 150
    for i, (f, c, ex, nom) in enumerate(liste):
        x, y = 76 + pas * i, 74; P = F[f]; ex = [ex] * len(P) if isinstance(ex, str) else ex
        for (a, b, k), e in zip(P, ex):
            d = math.hypot(a, b); ux, uy = a / d, b / d; x1, y1, x2, y2 = x + 13 * ux, y + 13 * uy, x + a - 13 * ux, y + b - 13 * uy
            dbl = e.startswith('='); e = e.lstrip('=')
            if k: o.append(_coin(x1, y1, x2, y2, k == 1))
            elif dbl: o += [L(x1 - 3 * uy, y1 + 3 * ux, x2 - 3 * uy, y2 + 3 * ux, INK, 2), L(x1 + 3 * uy, y1 - 3 * ux, x2 + 3 * uy, y2 - 3 * ux, INK, 2)]
            else: o.append(L(x1, y1, x2, y2, INK, 2))
            o.append(T(x + a, y + b + 6, e, s=17, w=700))
            if partielles: o.append(T(x + a + (0 if f == 'lineaire' else 16 if a >= 0 else -16), y + b + (-14 if f == 'lineaire' else 0), partielles[1], CORAL, 12.5, w=700))
        o.append(T(x, y + 6, c, s=17, w=700))
        if partielles: o.append(T(x + (15 if f == 'tetraedre' else 0), y - (11 if f == 'tetraedre' else 14), partielles[0], CORAL, 12.5, w=700))
        o.append(T(x, 152, nom, s=12, w=600))
    return svg(pas * len(liste) + 4, 162, o, leg)
def _ind(t): return re.sub(r'(\d+)', r'<tspan dy="4" font-size="72%">\1</tspan><tspan dy="-4">​</tspan>', t)
def fsd(liste, leg='', u=58, v=44):
    """Formules semi-développées côte à côte : [([(groupe, colonne, ligne)], [(i, j, ordre)], nom)]. Un groupe entouré s'écrit avec * devant."""
    o = []; x0 = 10; hm = max(max(a[2] for a in z[0]) for z in liste)
    for at, li, nom in liste:
        l = max(a[1] for a in at) * u + 50; l = max(l, 6.8 * len(nom)); d0 = x0 + (l - max(a[1] for a in at) * u) / 2
        P = [(d0 + a[1] * u, 26 + a[2] * v) for a in at]; larg = [(4.6 if len(a[0].lstrip('*')) > 1 else 6) * len(re.sub(r'\d', '', a[0].lstrip('*'))) + 2.6 * len(re.findall(r'\d', a[0])) + 3 for a in at]
        for i, j, n_ in li:
            (xa, ya), (xb, yb) = P[i], P[j]; d = math.hypot(xb - xa, yb - ya); ux, uy = (xb - xa) / d, (yb - ya) / d; h = abs(ux) > .5
            a1 = (larg[i] + 3) if h else 13; b1 = (larg[j] + 3) if h else 13
            for e in {1: (0,), 2: (-3, 3)}[n_]: o.append(L(xa + a1 * ux - e * uy, ya + a1 * uy + e * ux, xb - b1 * ux - e * uy, yb - b1 * uy + e * ux, INK, 2))
        for (t, _, _), (x, y) in zip(at, P): o.append(T(x, y + 5.5, _ind(t.lstrip('*')), CORAL if t[0] == '*' else INK, 16, w=700))
        o.append(T(x0 + l / 2, 26 + hm * v + 36, nom, s=12, w=600)); x0 += l + 34
    return svg(x0 - 20, 26 + hm * v + 46, o, leg)
def titrage(leg='', noms=('burette graduée', 'solution titrante', 'erlenmeyer', 'solution à titrer', 'agitateur magnétique'), coul=('#C9A2E8', '#EAF3FF')):
    """Montage de titrage légendé."""
    x = 130; o = [L(46, 14, 46, 262, METAL, 5), L(24, 263, 270, 263, INK, 1.7), L(46, 70, x - 8, 70, INK, 2), f'<rect x="{x-7}" y="34" width="14" height="96" fill="{coul[0]}"/>', ch(f'M{x-7} 14V132L{x-2} 140V164H{x+2}V140L{x+7} 132V14')]
    o += [L(x - 7, y, x - (0 if (y - 34) % 24 == 0 else 3), y, INK, 1) for y in range(34, 131, 8)] + [rect(x - 9, 143, 18, 6, INK), ch(f'M{x-29} 216H{x+29}L{x+38} 236H{x-38}Z', coul[1], 0, coul[1]), ch(f'M{x-11} 172V188L{x-38} 236H{x+38}L{x+11} 188V172'), f'<rect x="{x-9}" y="230" width="18" height="5" rx="2.5" fill="{CORAL}"/>', rect(x - 46, 238, 92, 24, METAL), rnd(x + 30, 250, 4, INK)]
    for t, y, xa in zip(noms, (30, 90, 186, 226, 252), (x + 8, x + 8, x + 12, x + 32, x + 47)): o += [T(212, y + 4, t, s=12, a='start', w=600)] + ([L(xa, y, 206, y, GRIS, 1.2)])
    return svg(360, 270, o, leg)
def ampoule(haut, bas, leg='', c=('#FFE3A8', '#CFE4FF')):
    """Ampoule à décanter : haut et bas = texte des deux phases."""
    x = 80; o = [ch(f'M{x-31} 62H{x+31}Q{x+36} 86 {x+27} 104H{x-27}Q{x-36} 86 {x-31} 62Z', c[0], 0, c[0]), ch(f'M{x-27} 104H{x+27}L{x+4} 146V160H{x-4}V146Z', c[1], 0, c[1]), ch(f'M{x-7} 26V34Q{x-36} 46 {x-34} 78Q{x-32} 96 {x-27} 104L{x-4} 146V182L{x+4} 186V146L{x+27} 104Q{x+32} 96 {x+34} 78Q{x+36} 46 {x+7} 34V26'), rect(x - 9, 16, 18, 10, METAL), L(x - 27, 104, x + 27, 104, INK, 1.3), rect(x - 12, 160, 24, 7, INK)]
    o += [L(x + 32, 82, 136, 82, GRIS, 1.2), T(142, 86, haut, s=12, a='start', w=600), L(x + 16, 124, 136, 124, GRIS, 1.2), T(142, 128, bas, s=12, a='start', w=600), T(142, 168, 'robinet', s=12, a='start', w=600), L(x + 13, 164, 136, 164, GRIS, 1.2)]
    return svg(150 + 7 * max(len(haut), len(bas)), 194, o, leg)
def ir(bandes, leg='', W=430, base=95):
    """Spectre infrarouge schématique : bandes = [(nombre d'onde, demi-largeur, creux en %[, texte])] ; axe décroissant de 4000 à 500 cm⁻¹."""
    P = [(v, base - max([0] + [d * math.exp(-((v - c) / w) ** 2) for c, w, d, *_ in bandes])) for v in range(4000, 499, -5)]
    return graphe((4000, 500, -500), (0, 100, 20), [(P, {'pts': False, 'c': INK})], lx='nombre d’onde σ (cm⁻¹)', ly='transmittance (%)', W=W, Hh=150, leg=leg, etiq=[(b[0], max(3, base - b[2] - 13), b[3]) for b in bandes if len(b) > 3])
def gauss(*pics, a=400, b=800, pas=4, f=0): return [(l, f + sum(h * math.exp(-((l - c) / w) ** 2) for c, w, h in pics)) for l in range(a, b + 1, pas)]
def niveaux(liste, trans=(), leg='', H_=220, W=300, bas=None, haut=0):
    """Diagramme de niveaux d'énergie : liste = [(énergie en eV, nom)] ; trans = [(départ, arrivée, texte)] (indices de liste)."""
    lo = bas if bas is not None else min(e for e, _ in liste); Y = lambda e: 26 + (haut - e) / (haut - lo) * (H_ - 50); o = [fleche(70, H_ - 8, 70, 8, w=1.4), T(78, 14, 'E (eV)', s=12, a='start', w=600)]
    et, der = {}, -99
    for e, nom in sorted(liste, reverse=True): der = max(Y(e), der + 14); et[e] = der
    for e, nom in liste: o += [L(74, Y(e), 74 + W - 90, Y(e), BLUE, 2.2), L(74 + W - 90, Y(e), 74 + W - 80, et[e], GRIS, 1.1, ''), T(64, et[e] + 4, n(e), s=12, a='end'), T(74 + W - 76, et[e] + 4, nom, s=12, a='start', w=600)]
    for k, (i, j, t) in enumerate(trans): x = 110 + 52 * k; o += [fleche(x, Y(liste[i][0]), x, Y(liste[j][0]), CORAL, 2, 8), H(x + 6, (Y(liste[i][0]) + Y(liste[j][0])) / 2 + 4, t, CORAL, 12, 'start', 700)]
    return svg(max(W + 104, round(W + 6 + 7.3 * max(len(t) for _, t in liste))), H_, o, leg)
def syntheses(k='add', leg='', lettres=None):
    """Trois disques : synthèse additive (rouge, vert, bleu) ou soustractive (filtres cyan, magenta, jaune). lettres remplace les noms : {région: texte}."""
    N = {'R': ('rouge', '#E8231A'), 'V': ('vert', '#12A84B'), 'B': ('bleu', '#2340E0'), 'J': ('jaune', '#FFE600'), 'M': ('magenta', '#E61CB4'), 'C': ('cyan', '#19C8F0'), 'W': ('blanc', '#FFFFFF'), 'N': ('noir', '#111111')}
    a, b, c, ab, bc, ca, m = ('R', 'V', 'B', 'J', 'C', 'M', 'W') if k == 'add' else ('C', 'M', 'J', 'B', 'R', 'V', 'N'); r = 62; P = [(130, 82), (97, 139), (163, 139)]; i = f's{k}{random.Random(str(lettres)).randrange(9999)}'
    cl = ''.join(f'<clipPath id="{i}{q}"><circle cx="{x}" cy="{y}" r="{r}"/></clipPath>' for q, (x, y) in enumerate(P)); C = lambda q, col, extra='': f'<circle cx="{P[q][0]}" cy="{P[q][1]}" r="{r}" fill="{N[col][1]}"{extra}/>'
    o = [f'<defs>{cl}</defs>', f'<rect x="8" y="6" width="244" height="208" fill="{"#111" if k == "add" else "#fff"}" stroke="{INK}"/>', C(0, a), C(1, b), C(2, c)]
    o += [f'<g clip-path="url(#{i}0)">{C(1, ab)}{C(2, ca)}</g>', f'<g clip-path="url(#{i}1)">{C(2, bc)}</g>', f'<g clip-path="url(#{i}0)"><g clip-path="url(#{i}1)">{C(2, m)}</g></g>']
    for (x, y), q in zip(((130, 50), (64, 164), (196, 164), (95, 104), (130, 170), (165, 104), (130, 124)), (a, b, c, ab, bc, ca, m)):
        t = (lettres or {}).get(q, N[q][0]); g = t == 'magenta'; o.append(T(x + (5 if g else 0), y, t, '#111' if q in 'JCWVM' else '#fff', (9 if k == 'add' else 10.5) if g else 11.5, w=700))
    return svg(260, 220, o, leg)
def _ion(x, y, r, t, c): return [rnd(x, y, r, c, INK, 1.3), T(x, y + 4.5, t, '#fff' if c != '#BFE3C5' else INK, 12.5, w=700)]
def cristal(plus='Na⁺', moins='Cl⁻', n_=5, m_=4, leg='', signes=False):
    """Coupe d'un cristal ionique : les ions de signes contraires alternent."""
    o = []
    for j in range(m_):
        for i in range(n_):
            p = (i + j) % 2 == 0; o += _ion(30 + i * 38, 28 + j * 38, 14 if p else 21, plus if p else moins, CORAL if p else MINT)
    return svg(60 + (n_ - 1) * 38, 54 + (m_ - 1) * 38, o, leg)
def _eau(x, y, ang, r=1, d=False):
    """Molécule d'eau : ang = direction (degrés) vers laquelle pointe le milieu des deux H."""
    o = []; P = []
    for s in (-52, 52): a = math.radians(ang + s); P.append((x + 17 * r * math.cos(a), y + 17 * r * math.sin(a)))
    for a, b in P: o.append(rnd(a, b, 7.5 * r, '#fff', INK, 1.2))
    o.append(rnd(x, y, 11.5 * r, CORAL, INK, 1.2))
    if d:
        a = math.radians(ang + 180); o.append(T(x + 24 * r * math.cos(a), y + 24 * r * math.sin(a) + 4, 'δ−', CORAL, 11, w=700))
    return o
def solvate(leg='', ions=('Na⁺', 'Cl⁻')):
    """Solvatation : le cation est entouré par les O, l'anion par les H des molécules d'eau."""
    o = []
    for k, (t, c, x) in enumerate(((ions[0], MINT, 95), (ions[1], ORANGE, 295))):
        r0 = 52 if k == 0 else 56
        for i in range(6): a = 60 * i + 30; o += _eau(x + r0 * math.cos(math.radians(a)), 88 + r0 * math.sin(math.radians(a)), a if k == 0 else a + 180 + 52)
        o += [rnd(x, 88, 19, c, INK, 1.4), T(x, 92.5, t, '#fff' if k == 0 else INK, 13, w=700)]
    return svg(390, 172, o, leg)
def ponth(leg=''):
    """Liaison hydrogène entre deux molécules d'eau, dessinée avec les atomes et les doublets."""
    o = [T(60, 85, 'H', s=17, w=700), T(110, 57, 'O', s=17, w=700), T(170, 57, 'H', s=17, w=700), L(70, 72, 98, 57, INK, 2), L(121, 51, 159, 51, INK, 2), L(104, 38, 117, 38, CORAL, 2.4), L(121, 62, 113, 68, CORAL, 2.4),
         L(182, 51, 252, 51, BLUE, 2.4, '5 5'), T(217, 100, 'liaison hydrogène', BLUE, 12, w=700), T(270, 57, 'O', s=17, w=700), L(257, 45, 257, 58, CORAL, 2.4), L(264, 38, 277, 38, CORAL, 2.4), T(322, 34, 'H', s=17, w=700), T(322, 85, 'H', s=17, w=700), L(282, 46, 311, 32, INK, 2), L(282, 58, 311, 75, INK, 2),
         T(170, 76, 'δ+', CORAL, 12, w=700), T(268, 80, 'δ−', CORAL, 12, w=700)]
    return svg(360, 112, o, leg)
def savon(leg='', noms=('tête hydrophile', 'chaîne carbonée lipophile')):
    o = [ch('M40 52' + ''.join(f'L{52+i*15} {40 if i % 2 == 0 else 52}' for i in range(14)), INK, 2.2), rnd(262, 46, 15, BLUE, INK, 1.4), T(262, 51, '−', '#fff', 17, w=700), T(276, 82, noms[0], BLUE, 12, w=700), T(124, 82, noms[1], INK, 12, w=700)]
    return svg(330, 96, o, leg)
def micelle(leg='', centre='graisse', dehors='eau'):
    x = y = 105; o = [rect(4, 4, 202, 202, '#EAF3FF'), rnd(x, y, 34, YEL, INK, 1.3), T(x, y + 4, centre, INK, 12, w=700), T(24, 24, dehors, BLUE, 13, w=700, a='start')]
    for i in range(12):
        a = math.radians(30 * i + 15); c, s = math.cos(a), math.sin(a); p = (-s, c); P = [(x + (28 + 8 * k) * c + (3.5 if k % 2 else -3.5) * p[0], y + (28 + 8 * k) * s + (3.5 if k % 2 else -3.5) * p[1]) for k in range(6)]
        o += [ch('M' + 'L'.join(f'{u:.1f} {v:.1f}' for u, v in P), INK, 1.7), rnd(x + 76 * c, y + 76 * s, 8.5, BLUE, INK, 1.2)]
    return svg(210, 210, o, leg)
def buchner(leg='', noms=('entonnoir Büchner', 'papier filtre et solide', 'vers la trompe à vide', 'fiole à vide', 'filtrat')):
    x = 110; o = [ch(f'M{x-34} 14V50H{x+34}V14', f='#fff'), rect(x - 33, 40, 66, 9, YEL), ch(f'M{x-34} 50L{x-7} 72V104M{x+34} 50L{x+7} 72V104'), rect(x - 13, 78, 26, 12, METAL), f'<path d="M{x-46} 160H{x+46}L{x+58} 192H{x-58}Z" fill="#CFE4FF"/>', ch(f'M{x-15} 82V104L{x-58} 192H{x+58}L{x+15} 104V100H{x+46}M{x+15} 82V92H{x+46}'), fleche(x + 48, 96, x + 74, 96, BLUE, 1.8, 6)]
    o += [L(x + 34, 24, 204, 24, GRIS, 1.2), L(x + 33, 45, 204, 45, GRIS, 1.2), L(x + 33, 142, 204, 142, GRIS, 1.2), L(x + 50, 176, 204, 176, GRIS, 1.2)]
    o += [T(210 if k != 2 else 190, y + 4, t, s=12, a='start', w=600) for k, (t, y) in enumerate(zip(noms, (24, 45, 96, 142, 176)))]
    return svg(360, 200, o, leg)
def distillation(leg='', noms=('thermomètre', 'colonne à distiller', 'réfrigérant', 'ballon', 'mélange', 'chauffe-ballon', 'distillat')):
    x = 150; o = [rect(x - 8, 66, 16, 78, '#EAF3FF'), *[L(x - 8, 74 + 10 * k, x + (2 if k % 2 else 8), 78 + 10 * k, METAL, 1.4) for k in range(7)], ch(f'M{x-8} 66V34M{x+8} 66V52L{x+20} 56M{x+8} 34V40L{x+22} 45'), rect(x - 2.5, 12, 5, 34, '#fff'), rnd(x, 47, 4, CORAL, CORAL),
      f'<path d="M{x+20} 42L{x+132} 84L{x+126} 100L{x+14} 58Z" fill="#DCEBFF" stroke="{INK}" stroke-width="1.7"/>', L(x + 18, 50, x + 150, 99.5, INK, 1.3), ch(f'M{x+150} 99.5V112'),
      f'<path d="M{x-34} 172H{x+34}A34 34 0 0 1 {x-34} 172Z" fill="#FFE3A8"/>', ch(f'M{x-8} 138V139A34 34 0 1 0 {x+8} 139V138'), L(x - 33, 172, x + 33, 172, INK, 1.2), ch(f'M{x-54} 180H{x-39}A39 39 0 0 0 {x+39} 180H{x+54}V222H{x-54}Z', f=METAL), rnd(x - 44, 212, 3.5, CORAL, w=1)]
    a = x + 150; o += [f'<path d="M{a-14} 170H{a+14}V188H{a-14}Z" fill="#CFE4FF"/>', ch(f'M{a-14} 122V188H{a+14}V122'), L(20, 222.5, a + 46, 222.5, INK, 1.7), rect(a - 20, 189, 40, 33, '#F1F1EC')]
    lab = [(x - 4, 22, 92, 22), (x - 8, 104, 92, 104), (x + 78, 62, x + 100, 40), (x - 34, 166, 78, 150), (x - 18, 190, 78, 178), (x - 54, 206, 78, 206), (a + 14, 180, a + 28, 180)]
    for k, (t, (p, q, r_, s_)) in enumerate(zip(noms, lab)):
        o += [L(p, q, r_, s_, GRIS, 1.2), T(r_ + (6 if k in (2, 6) else -6), s_ + 4, t, s=12, a='start' if k in (2, 6) else 'end', w=600)]
    return f'{svg(420, 232, ["<g transform=\"translate(40 0) scale(.96)\">", *o, "</g>"], leg)}'
def _vecnom(x, y, nom, c=MINT, s=13):
    """Nom de vecteur centré en x, flèche au-dessus ; « _ » sépare l'indice."""
    m = nom.split('_'); t = m[0] + (f'<tspan dy="4" font-size="74%">{m[1]}</tspan>' if len(m) > 1 else ''); X = x - 5 - 3 * len(m[1] if len(m) > 1 else ''); Y = y
    return [T(X, Y, t, c, s + 1, 'start', 700), ch(f'M{X-1:.1f} {Y-13:.1f}H{X+11:.1f}M{X+7.5:.1f} {Y-16:.1f}L{X+11:.1f} {Y-13:.1f}L{X+7.5:.1f} {Y-10:.1f}', c, 1.4)]
def champ(kind='+', leg='', nom=''):
    """Lignes de champ : '+' (sortant), '-' (rentrant), 'g' (gravitation autour d'un astre), 'u' (uniforme entre deux plaques), 'gu' (pesanteur uniforme)."""
    o = []
    if kind in ('u', 'gu'):
        W = 260
        if kind == 'u': o += [rect(20, 16, 10, 150, '#FFD9D2'), rect(230, 16, 10, 150, '#D9E3FF')] + [T(25, 32 + 26 * i, '+', CORAL, 14, w=700) for i in range(6)] + [T(235, 32 + 26 * i, '−', BLUE, 14, w=700) for i in range(6)] + [fleche(40, 28 + 26 * i, 222, 28 + 26 * i, INK, 1.8, 8) for i in range(6)] + [T(130, 184, nom, INK, 13, w=700)]
        else: o += [fleche(40 + 36 * i, 20, 40 + 36 * i, 142, INK, 1.8, 8) for i in range(6)] + [sol(16, 244, 152)]
        return svg(W, 192 if kind == 'u' and nom else 176, o, leg)
    x = y = 110; r = {'+': 17, '-': 17, 'g': 30}[kind]
    for i in range(12):
        a = math.radians(30 * i); c, s = math.cos(a), math.sin(a)
        if kind == '+': o += [L(x + r * c, y + r * s, x + 96 * c, y + 96 * s, INK, 1.7, ''), fleche(x + 40 * c, y + 40 * s, x + 66 * c, y + 66 * s, INK, 1.7, 8)]
        else: o += [L(x + r * c, y + r * s, x + 96 * c, y + 96 * s, INK, 1.7, ''), fleche(x + 80 * c, y + 80 * s, x + (r + 34) * c, y + (r + 34) * s, INK, 1.7, 8)]
    o += [rnd(x, y, r, {'+': CORAL, '-': BLUE, 'g': '#8FC7F2'}[kind]), T(x, y + 6, nom or {'+': '+', '-': '−', 'g': 'Terre'}[kind], '#fff' if kind != 'g' else INK, 18 if kind != 'g' else 12, w=700)]
    return svg(220, 220, o, leg)
def paire(a, b, sens, leg='', d=170, noms=('', ''), long=52, etiq=('', ''), dist='d'):
    """Deux corps ponctuels A et B et les forces qu'ils exercent l'un sur l'autre ; a, b = '+', '−' ou nom ; sens = 'att' ou 'rep'."""
    x1, x2, y = 90, 90 + d, 50; col = lambda t: CORAL if t == '+' else BLUE if t == '−' else '#8FC7F2'; k = 1 if sens == 'att' else -1; o = []
    for x, t, nom, s, e in ((x1, a, noms[0], k, etiq[0]), (x2, b, noms[1], -k, etiq[1])):
        o += [rnd(x, y, 14, col(t)), T(x, y + 5.5, t, '#fff', 17, w=700), T(x, y - 22, nom, INK, 13, w=700), fleche(x + 14 * s, y, x + (14 + long) * s, y, MINT, 2.6, 9)]
        if e: o += _vecnom(x + (14 + long / 2) * s, y - 12, e)
    if dist: o += [fleche(x1 + 40, y + 40, x1 + 2, y + 40, GRIS, 1.4, 7), fleche(x2 - 40, y + 40, x2 - 2, y + 40, GRIS, 1.4, 7), L(x1 + 40, y + 40, x2 - 40, y + 40, GRIS, 1.4, ''), H((x1 + x2) / 2, y + 44, dist, INK, 13)]
    return svg(180 + d, 104, o, leg)
def em(leg='', noms=None, visible=True):
    """Échelle logarithmique des ondes électromagnétiques : longueurs d'onde de 1e-12 m à 1e3 m, fréquences au-dessus. noms : liste des sept noms (None = noms usuels)."""
    noms = noms or ['rayons γ', 'rayons X', 'UV', 'visible', 'infrarouge', 'micro-ondes', 'ondes radio']; bor = [-12, -11, -8, -6.4, -6.1, -3, 0, 3]; X = lambda p: 24 + (p + 12) * 37.5; o = []
    col = ['#C9B8F0', '#D9CCF7', '#E9DDFB', None, '#FFD3C4', '#FFE9B8', '#D5EFE0']
    o.append('<defs><linearGradient id="emv"><stop offset="0" stop-color="#6A2BD9"/><stop offset=".3" stop-color="#2F5BFF"/><stop offset=".5" stop-color="#12A84B"/><stop offset=".7" stop-color="#FFE600"/><stop offset="1" stop-color="#E8231A"/></linearGradient></defs>')
    for i, t in enumerate(noms):
        a, b = X(bor[i]), X(bor[i + 1]); o.append(f'<rect x="{a:.1f}" y="52" width="{b-a:.1f}" height="34" fill="{col[i] or "url(#emv)"}" stroke="{INK}" stroke-width="1.1"/>')
        if i in (0, 3): o += [L((a + b) / 2, 52, (a + b) / 2, 38, INK, 1.1, ''), T((a + b) / 2, 32, t, INK, 12, w=700)]
        else: o.append(T((a + b) / 2, 73, t, INK, 12, w=700))
    sup = lambda e: str(e).translate(str.maketrans('-0123456789', '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'))
    for e in (-12, -9, -6, -3, 0, 3): o += [L(X(e), 86, X(e), 93, INK, 1.2, ''), T(X(e), 108, '1' if e == 0 else '10' + sup(e), INK, 12)]
    o += [fleche(24, 122, 586, 122, INK, 1.3, 8), T(305, 139, 'longueur d’onde dans le vide λ (m)', INK, 12, w=600), fleche(586, 12, 24, 12, INK, 1.3, 8), T(420, 30, 'fréquence croissante', INK, 12, w=600)]
    return svg(610, 146, o, leg)
