"""Figures SVG des manuels : droites graduées, repères, figures de géométrie, diagrammes."""
import math, re
INK, BLUE, CORAL, MINT, YEL, GRIS = '#0A0F1F', '#2F5BFF', '#FF5A4E', '#0E8F70', '#FFC531', '#C9CFDF'

def n(x):
    s = f'{x:.4f}'.rstrip('0').rstrip('.') if isinstance(x, float) else str(x)
    return ('0' if s == '-0' else s).replace('.', ',').replace('-', '−')

def T(x, y, t, c=INK, s=13, a='middle', w=400, i=False):
    if t.startswith('C_') and len(t) in (3, 4): t = f'<tspan font-style="italic">C</tspan><tspan dy="4" font-size="{s * .75:.0f}" font-style="italic">{t[2:]}</tspan>'
    return f'<text x="{x:.1f}" y="{y:.1f}" fill="{c}" font-size="{s}" text-anchor="{a}" font-weight="{w}"{" font-style=%sitalic%s" % (chr(34), chr(34)) if i else ""}>{t}</text>'

def L(x1, y1, x2, y2, c=INK, w=1.6, d=''):
    return f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{c}" stroke-width="{w}"{f" stroke-dasharray=%s{d}%s" % (chr(34), chr(34)) if d else ""}/>'

def svg(w, h, corps, leg=''):
    return (f'<figure class="fig"><svg viewBox="0 0 {w:.0f} {h:.0f}" width="{w:.0f}" height="{h:.0f}" font-family="Inter">{"".join(corps)}</svg>'
            + (f'<figcaption>{leg}</figcaption>' if leg else '') + '</figure>')

def cote(*figs):
    """Plusieurs figures côte à côte, trois par ligne au plus (réduites si besoin pour tenir dans la page)."""
    lar = [float(re.search(r'width="([\d.]+)"', f)[1]) for f in figs]
    k = min([1] + [(610 - 26 * (len(lar[i:i+3]) - 1)) / sum(lar[i:i+3]) for i in range(0, len(lar), 3)])
    if k < 1: figs = [re.sub(r'(<svg viewBox="[^"]*") width="([\d.]+)" height="([\d.]+)"', lambda m: f'{m[1]} width="{float(m[2])*k:.0f}" height="{float(m[3])*k:.0f}"', f) for f in figs]
    return '<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end">' + ''.join(figs) + '</div>'

def droite(a, b, pas=1, pts=None, lab=None, u=36, leg=''):
    """Droite graduée de a à b ; pts = {nom: abscisse} ; lab = abscisses écrites (toutes par défaut)."""
    k = round((b - a) / pas); X = lambda v: 24 + (v - a) / pas * u; w = X(b) + 34; y = 34
    o = [L(6, y, w - 8, y), f'<path d="M{w-14:.1f} {y-5}L{w-5:.1f} {y}L{w-14:.1f} {y+5}" fill="none" stroke="{INK}" stroke-width="1.6"/>']
    for i in range(k + 1):
        v = round(a + i * pas, 6); v = int(v) if v == int(v) else v
        o.append(L(X(v), y - 5, X(v), y + 5, w=2.4 if v == 0 else 1.4))
        if lab is None or v in lab: o.append(T(X(v), y + 21, n(v), w=700 if v == 0 else 400, s=12))
    for nom, v in (pts or {}).items():
        o += [f'<circle cx="{X(v):.1f}" cy="{y}" r="4.2" fill="{BLUE}"/>', T(X(v), y - 13, nom, BLUE, 14, w=700)]
    return svg(w, 62, o, leg)

def frise(etapes, sauts, larg=None, leg=''):
    """Frise d'horaires : etapes = horaires écrits sous l'axe, sauts = durées écrites sur les flèches."""
    larg = larg or [150] * len(sauts); X = [40]
    for l in larg: X.append(X[-1] + l)
    y = 62; o = [L(12, y, X[-1] + 40, y), f'<path d="M{X[-1]+34} {y-5}L{X[-1]+43} {y}L{X[-1]+34} {y+5}" fill="none" stroke="{INK}" stroke-width="1.6"/>']
    for x, e in zip(X, etapes): o += [L(x, y - 6, x, y + 6, w=2), T(x, y + 24, e, s=13, w=600)]
    for x, z, t in zip(X, X[1:], sauts):
        o += [f'<path d="M{x+3} {y-9}Q{(x+z)/2} {y-48} {z-4} {y-10}" fill="none" stroke="{BLUE}" stroke-width="1.8"/>',
              f'<path d="M{z-13} {y-13}L{z-3} {y-9}L{z-6} {y-19}" fill="none" stroke="{BLUE}" stroke-width="1.8"/>', T((x + z) / 2, y - 37, t, BLUE, 13, w=700)]
    return svg(X[-1] + 50, 96, o, leg)

def boite(x, y, txt, s=11, a='middle', w=500):
    """rectangle occupé par un texte (approché)"""
    l = sum(.33 if c in "()., ;:'|₁₂₃il" else .62 for c in txt) * s * (1.05 if w >= 600 else 1)
    g = x - (l if a == 'end' else l / 2 if a == 'middle' else 0)
    return g, y - .76 * s, g + l, y + .08 * s

def ecart(bt, poly):
    """distance entre un rectangle et une ligne brisée (0 si elle le traverse)"""
    d = 1e9
    for (xa, ya), (xb, yb) in zip(poly, poly[1:]):
        m = max(1, int(math.hypot(xb - xa, yb - ya) / 1.5))
        for i in range(m + 1):
            x, y = xa + (xb - xa) * i / m, ya + (yb - ya) * i / m
            d = min(d, math.hypot(max(bt[0] - x, 0, x - bt[2]), max(bt[1] - y, 0, y - bt[3])))
    return d

def placer(cands, polys, pris, s=10.5, mini=1.8, w=500):
    """première position (x, y, txt, ancre) dont le texte ne touche ni un tracé ni un autre texte ; None sinon"""
    for x, y, t, a in cands:
        b = boite(x, y, t, s, a, w)
        if all(ecart(b, q) >= mini for q in polys) and all(b[2] < p[0] or p[2] < b[0] or b[3] < p[1] or p[3] < b[1] for p in pris):
            pris.append(b); return x, y, t, a

def _pi(k):
    """k × π/2 en toutes lettres : π/2, π, 3π/2, 2π…"""
    a = abs(k); return ('−' if k < 0 else '') + (('' if a == 2 else str(a // 2)) + 'π' if a % 2 == 0 else ('' if a == 1 else str(a)) + 'π/2')

def repere(x0, x1, y0, y1, pts=None, u=22, courbe=None, nuage=None, px=1, py=1, lx='', ly='', leg='', seg=None, ux=None, uy=None, pas_lab=1, polys=(), pris=None, nu=False):
    """Repère orthogonal. px, py : valeur d'une graduation. courbe : liste de points reliés ; nuage : points sans nom."""
    ux, uy = ux or u, uy or u
    G, B = (38 if x0 >= 0 else 14), 24
    top = 26 if ly else 12
    X = lambda v: G + (v - x0) / px * ux; Y = lambda v: top + (y1 - v) / py * uy
    W, H = X(x1) + (18 if not lx else max(18, 7 * len(lx) - 20)), Y(y0) + B
    o = []
    for i in range(round((x1 - x0) / px) + 1): o.append(L(X(x0 + i * px), Y(y1), X(x0 + i * px), Y(y0), GRIS, .8))
    for j in range(round((y1 - y0) / py) + 1): o.append(L(X(x0), Y(y0 + j * py), X(x1), Y(y0 + j * py), GRIS, .8))
    ax, ay = max(x0, 0), max(y0, 0)
    o += [L(X(x0), Y(ay), X(x1) + 9, Y(ay), w=1.8), L(X(ax), Y(y0), X(ax), Y(y1) - 9, w=1.8)]
    o += [f'<path d="M{X(x1)+4:.1f} {Y(ay)-4:.1f}L{X(x1)+10:.1f} {Y(ay):.1f}L{X(x1)+4:.1f} {Y(ay)+4:.1f}M{X(ax)-4:.1f} {Y(y1)-4:.1f}L{X(ax):.1f} {Y(y1)-10:.1f}L{X(ax)+4:.1f} {Y(y1)-4:.1f}" fill="none" stroke="{INK}" stroke-width="1.6"/>']
    base, o = o, []; f = lambda v: n(int(v) if v == int(v) else float(v))
    if abs(px / math.pi * 2 - round(px / math.pi * 2)) < 1e-9 and px > 1: f = lambda v: _pi(round(2 * v / math.pi)) if round(v, 9) in {round(x0 + i * px, 9) for i in range(99)} else n(int(v) if v == int(v) else float(v))   # graduations en multiples de π
    traces = list(polys) + ([[(X(a), Y(b)) for a, b in courbe]] if courbe else []) + [[(X(a[0]), Y(a[1])), (X(b[0]), Y(b[1]))] for a, b in seg or []]
    pris = [] if pris is None else pris
    def mettre(c, s=10.5, w=500):
        if nu: return   # repère sans graduations écrites
        r = placer(c, traces, pris, s, w=w)
        if r: o.append(T(r[0], r[1], r[2], s=s, a=r[3], w=w))
        else: print('  ! graduation sans place :', c[0][2])
    for i in range(0, round((x1 - x0) / px) + 1, pas_lab):
        v = x0 + i * px
        if abs(v) < 1e-9: v = 0
        if v != 0 or x0 >= 0: mettre([(X(v) + d, Y(ay) + h, f(v), 'middle') for h, d in ((14, 0), (14, 4), (14, -4), (14, 7), (14, -7), (-6, 0), (-6, 5), (-6, -5), (-6, 8), (-6, -8)) + (((14, 13), (14, -13), (14, 16), (14, -16), (-6, 14), (-6, -14), (-6, 18), (-6, -18)) if px > 1.5 and px != int(px) else ())])
    for j in range(round((y1 - y0) / py) + 1):
        v = y0 + j * py
        if v != 0: mettre([(X(ax) - 6, Y(v) + 4 + d, f(v), 'end') for d in (0, -4, 4)] + [(X(ax) + e, Y(v) + 4 + d, f(v), 'start') for e in (6, 3) for d in (0, -4, 4, -7, 7)] + [(X(ax) - 3, Y(v) + 4 + d, f(v), 'end') for d in (0, -4, 4, -7, 7)])
    serre = [(X(0) - 5, Y(0) - 5, 'O', 'end'), (X(0) + 5, Y(0) - 5, 'O', 'start')] if ux < 27 else []   # peu de place : on évite « −1O », qui se lit « −10 »
    if x0 < 0: mettre(serre + [(X(0) - 6, Y(0) + 14, 'O', 'end'), (X(0) + 6, Y(0) + 14, 'O', 'start'), (X(0) - 6, Y(0) - 6, 'O', 'end'), (X(0) + 6, Y(0) - 6, 'O', 'start'), (X(0) - 5, Y(0) + 20, 'O', 'end'), (X(0) + 5, Y(0) + 20, 'O', 'start')], 11, 700)
    if lx: o.append(T(W - 2, Y(ay) - 7, lx, s=11, a='end', w=600))
    if ly: o.append(T(X(ax) + 8, 12, ly, s=11, a='start', w=600))
    grad, o = [_halo(t).replace('stroke-width="4"', 'stroke-width="2.4"') for t in o], base   # les nombres passent par-dessus les tracés, sur fond blanc
    for (a, b) in seg or []: o.append(L(X(a[0]), Y(a[1]), X(b[0]), Y(b[1]), CORAL, 1.8))
    if courbe: o.append(f'<polyline points="{" ".join("%.1f,%.1f" % (X(a), Y(b)) for a, b in courbe)}" fill="none" stroke="{BLUE}" stroke-width="2.4" stroke-linejoin="round"/>')
    o += grad
    for a, b in nuage or []: o.append(f'<circle cx="{X(a):.1f}" cy="{Y(b):.1f}" r="3.8" fill="{CORAL}"/>')
    for nom, (a, b) in (pts or {}).items():
        o += [f'<circle cx="{X(a):.1f}" cy="{Y(b):.1f}" r="3.8" fill="{BLUE}"/>', T(X(a) + 7, Y(b) + (16 if b < 0 else -6), nom, BLUE, 13, 'start', 700)]
    return svg(W, H, o, leg)

def geo(P, segs=(), pol=(), droit=(), egal=(), angles=(), cercles=(), noms=None, textes=(), pointilles=(), droites=(), points=(), k=30, m=24, leg='', fill=None):
    """Figure de géométrie. P = {nom: (x, y)} (y vers le haut, unité = k px).
    segs/pointilles/droites : 'AB' ou ('A','B') ; pol : 'ABC' ; droit : 'ABC' (angle droit en B) ;
    egal : ('AB', nb de traits) ; angles : ('ABC', texte, couleur) ; cercles : ('O', rayon) ; textes : (x, y, texte, couleur)."""
    cx = [p[0] for p in P.values()] + [P[c][0] + s * r for c, r in cercles for s in (-1, 1)] + [t[0] + s * max(0, 3.6 * len(re.sub('<[^>]+>', '', str(t[2]))) - 18) / k for t in textes for s in (-1, 1)]
    cy = [p[1] for p in P.values()] + [P[c][1] + s * r for c, r in cercles for s in (-1, 1)] + [t[1] for t in textes]
    x0, y1 = min(cx), max(cy); W = (max(cx) - x0) * k + 2 * m; H = (y1 - min(cy)) * k + 2 * m
    X = lambda p: (m + (p[0] - x0) * k, m + (y1 - p[1]) * k)
    Q = {a: X(p) for a, p in P.items()}; o = []
    pr = lambda s: s if isinstance(s, (tuple, list)) else tuple(s)
    for s in pol: o.append(f'<polygon points="{" ".join("%.1f,%.1f" % Q[a] for a in pr(s))}" fill="{fill or "#EEF2FF"}" stroke="{INK}" stroke-width="1.8" stroke-linejoin="round"/>')
    for c, r in cercles: o.append(f'<circle cx="{Q[c][0]:.1f}" cy="{Q[c][1]:.1f}" r="{r*k:.1f}" fill="none" stroke="{BLUE}" stroke-width="1.6"/>')
    for t in angles:
        s, txt = t[0], t[1]; col = t[2] if len(t) > 2 else CORAL; r = t[3] if len(t) > 3 else 20
        a, b, c = pr(s); B = Q[b]
        t1, t2 = (math.atan2(Q[z][1] - B[1], Q[z][0] - B[0]) for z in (a, c))
        d = (t2 - t1 + math.pi) % (2 * math.pi) - math.pi
        o.append(f'<path d="M{B[0]:.1f} {B[1]:.1f}L{B[0]+r*math.cos(t1):.1f} {B[1]+r*math.sin(t1):.1f}A{r} {r} 0 0 {1 if d > 0 else 0} {B[0]+r*math.cos(t2):.1f} {B[1]+r*math.sin(t2):.1f}Z" fill="{col}" fill-opacity=".28" stroke="{col}" stroke-width="1.4"/>')
        if txt: q = r + 14; o.append(T(B[0] + q * math.cos(t1 + d / 2), B[1] + q * math.sin(t1 + d / 2) + 4, txt, col if col != YEL else INK, 12, w=600))
    for s in segs: a, b = pr(s); o.append(L(*Q[a], *Q[b], w=1.8))
    for s in pointilles: a, b = pr(s); o.append(L(*Q[a], *Q[b], BLUE, 1.5, '5 4'))
    for s in droites:
        a, b = pr(s); dx, dy = Q[b][0] - Q[a][0], Q[b][1] - Q[a][1]; l = math.hypot(dx, dy); e = 18
        o.append(L(Q[a][0] - e * dx / l, Q[a][1] - e * dy / l, Q[b][0] + e * dx / l, Q[b][1] + e * dy / l, w=1.6))
    for s in droit:
        a, b, c = pr(s); B = Q[b]; v = []
        for z in (a, c): l = math.hypot(Q[z][0] - B[0], Q[z][1] - B[1]); v.append((10 * (Q[z][0] - B[0]) / l, 10 * (Q[z][1] - B[1]) / l))
        o.append(f'<path d="M{B[0]+v[0][0]:.1f} {B[1]+v[0][1]:.1f}l{v[1][0]:.1f} {v[1][1]:.1f}l{-v[0][0]:.1f} {-v[0][1]:.1f}" fill="none" stroke="{CORAL}" stroke-width="1.6"/>')
    for s, q in egal:
        a, b = pr(s); mx, my = (Q[a][0] + Q[b][0]) / 2, (Q[a][1] + Q[b][1]) / 2; dx, dy = Q[b][0] - Q[a][0], Q[b][1] - Q[a][1]; l = math.hypot(dx, dy); dx, dy = dx / l, dy / l
        for i in range(q):
            t = (i - (q - 1) / 2) * 5; o.append(L(mx + t * dx - 5 * dy + 2 * dx, my + t * dy + 5 * dx + 2 * dy, mx + t * dx + 5 * dy - 2 * dx, my + t * dy - 5 * dx - 2 * dy, CORAL, 1.7))
    gx, gy = sum(q[0] for q in Q.values()) / len(Q), sum(q[1] for q in Q.values()) / len(Q)
    for a in points: o.append(f'<circle cx="{Q[a][0]:.1f}" cy="{Q[a][1]:.1f}" r="3" fill="{INK}"/>')
    for a, q in Q.items():
        nom = (noms or {}).get(a, a)
        if not nom: continue
        dec = None
        if isinstance(nom, tuple): nom, dec = nom[0], nom[1:]
        l = math.hypot(q[0] - gx, q[1] - gy) or 1
        dx, dy = dec if dec else (13 * (q[0] - gx) / l, 13 * (q[1] - gy) / l)
        if l < 4 and not dec: dx, dy = 9, -8
        o.append(T(q[0] + dx, q[1] + dy + 5, nom, w=700, s=14))
    for t in textes: x, y = X(t); o.append(T(x, y + 4, t[2], t[3] if len(t) > 3 else INK, 12.5, w=600))
    return svg(W, H, o, leg)

def barres(cats, vals, py=1, ly='', leg='', u=18, coul=BLUE):
    ym = math.ceil(max(vals) / py) * py; G = 40; Y = lambda v: 26 + (ym - v) / py * u; w = 56; W = G + w * len(cats) + 12; o = []
    for j in range(round(ym / py) + 1): o += [L(G, Y(j * py), W - 6, Y(j * py), GRIS, .8), T(G - 6, Y(j * py) + 4, n(j * py), s=10.5, a='end')]
    for i, (c, v) in enumerate(zip(cats, vals)):
        o += [f'<rect x="{G+i*w+12}" y="{Y(v):.1f}" width="32" height="{Y(0)-Y(v):.1f}" fill="{coul}"/>', T(G + i * w + 28, Y(0) + 15, c, s=11)]
    o += [L(G, Y(0), W, Y(0), w=1.8), L(G, 18, G, Y(0), w=1.8)]
    if ly: o.append(T(4, 12, ly, s=11, a='start', w=600))
    return svg(W, Y(0) + 24, o, leg)

def camembert(parts, R=62, leg=''):
    """parts = [(nom, valeur)]"""
    tot = sum(v for _, v in parts); cols = [BLUE, YEL, CORAL, '#17C39A', '#9AA6D6', '#7A4FE0']; t = -math.pi / 2; o = []; c = R + 6
    for i, (nom, v) in enumerate(parts):
        d = 2 * math.pi * v / tot; e = t + d
        o.append(f'<path d="M{c} {c}L{c+R*math.cos(t):.2f} {c+R*math.sin(t):.2f}A{R} {R} 0 {1 if d > math.pi else 0} 1 {c+R*math.cos(e):.2f} {c+R*math.sin(e):.2f}Z" fill="{cols[i]}" stroke="#fff" stroke-width="2"/>')
        yl = c - 11 * len(parts) + 22 * i + 11
        o += [f'<rect x="{2*c+14}" y="{yl-10}" width="13" height="13" rx="3" fill="{cols[i]}"/>', T(2 * c + 34, yl + 1, nom, s=12, a='start')]; t = e
    return svg(2 * c + 44 + 7.5 * max(len(p[0]) for p in parts), 2 * c, o, leg)

# ---------- Aides de géométrie ----------
def pol_(O, r, deg): return (O[0] + r * math.cos(math.radians(deg)), O[1] + r * math.sin(math.radians(deg)))
def mil(A, B): return ((A[0] + B[0]) / 2, (A[1] + B[1]) / 2)
def proj(P, A, B):
    """Pied de la perpendiculaire à (AB) passant par P."""
    dx, dy = B[0] - A[0], B[1] - A[1]; t = ((P[0] - A[0]) * dx + (P[1] - A[1]) * dy) / (dx * dx + dy * dy)
    return (A[0] + t * dx, A[1] + t * dy)
def tri(ab, ac, bc, noms='ABC'):
    """Triangle défini par ses trois côtés, [BC] horizontal en bas."""
    x = (ab * ab + bc * bc - ac * ac) / (2 * bc); y = math.sqrt(ab * ab - x * x)
    return {noms[0]: (x, y), noms[1]: (0, 0), noms[2]: (bc, 0)}
def centre(A, B, C):
    d = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1])); s = [p[0]**2 + p[1]**2 for p in (A, B, C)]
    return ((s[0] * (B[1] - C[1]) + s[1] * (C[1] - A[1]) + s[2] * (A[1] - B[1])) / d, (s[0] * (C[0] - B[0]) + s[1] * (A[0] - C[0]) + s[2] * (B[0] - A[0])) / d)
def secante(haut, bas, marques, noms=('A', 'B'), leg='', droites_=('(d)', '(d′)')):
    """Deux droites coupées par une sécante. haut/bas : angle entre chaque droite et la sécante (côté haut-droit), en degrés.
    marques : (sommet 0 = droite du haut, 1 = droite du bas ; position 'hd','hg','bd','bg' ; texte ; couleur)."""
    B = (0, 0); A = pol_(B, 2.6, bas); i = bas - haut
    P = {'B': B, 'A': A, 'S': pol_(A, 1.7, bas), 'T': pol_(B, 1.7, bas + 180), 'b1': (3.6, 0), 'b0': (-2.6, 0), 'a1': pol_(A, 3.6 - A[0], i), 'a0': pol_(A, 2.6 + A[0], i + 180)}
    ang = []
    for s, pos, t, col in marques:
        O, d, g, h, b = ('A', 'a1', 'a0', 'S', 'B') if s == 0 else ('B', 'b1', 'b0', 'A', 'T')
        ang.append(((h if pos[0] == 'h' else b, O, d if pos[1] == 'd' else g), t, col))
    nn = {k: '' for k in P}; dx = 13
    nn['A'], nn['B'] = (noms[0], -dx, -10), (noms[1], dx, 13)
    if any(s == 0 and p == 'hg' for s, p, _, _ in marques): nn['A'] = (noms[0], 14, 14)
    if any(s == 1 and p == 'bd' for s, p, _, _ in marques): nn['B'] = (noms[1], -14, -10)
    m_ = {(s, p) for s, p, _, _ in marques}   # la lettre va dans un secteur libre et large
    if (1, 'bd') in m_ and (1, 'hg') in m_: nn['B'] = (noms[1], -17, 13)
    elif bas > 100 and (1, 'bg') not in m_: nn['B'] = (noms[1], -14, 13)
    if haut > 110 and (0, 'hd') not in m_: nn['A'] = (noms[0], 14, -10)
    return geo(P, segs=[('a0', 'a1'), ('b0', 'b1'), ('S', 'T')], angles=ang, noms=nn, textes=[(P['a1'][0] + .45, P['a1'][1], droites_[0]), (4.05, 0, droites_[1])], k=30, m=16, leg=leg)

# ---------- Solides ----------
def _q(pts): return ' '.join('%.1f,%.1f' % p for p in pts)
def solide(face, off=(38, -28), haut=None, cot=(), leg='', m=26, caches=(0,)):
    """Prisme en perspective cavalière. face : sommets de la face avant (px, y vers le bas), dans l'ordre ;
    caches : indices des sommets dont l'arête fuyante est cachée. cot : (x, y, texte)."""
    arr = [(x + off[0], y + off[1]) for x, y in face]; k = len(face)
    P = face + arr; x0, y0 = min(p[0] for p in P) - m, min(p[1] for p in P) - m
    W, H = max(p[0] for p in P) - x0 + m + 14, max(p[1] for p in P) - y0 + m
    S = lambda p: (p[0] - x0, p[1] - y0); F, A = [S(p) for p in face], [S(p) for p in arr]
    o = []
    for i in range(k):
        j = (i + 1) % k; cache = i in caches or j in caches
        if not cache: o.append(f'<polygon points="{_q([F[i], F[j], A[j], A[i]])}" fill="#DCE5FF" stroke="{INK}" stroke-width="1.7" stroke-linejoin="round"/>')
    o.append(f'<polygon points="{_q(F)}" fill="#EEF2FF" stroke="{INK}" stroke-width="1.7" stroke-linejoin="round"/>')
    for i in range(k):
        j = (i + 1) % k
        if i in caches: o.append(L(*F[i], *A[i], w=1.3, d='5 4'))
        if i in caches or j in caches: o.append(L(*A[i], *A[j], w=1.3, d='5 4'))
    for x, y, t in cot: p = S((x, y)); o.append(T(p[0], p[1], t, BLUE, 12.5, w=600))
    return svg(W, H, o, leg)
def pave(L_, h, p=(38, -28), tl='', th='', tp='', leg=''):
    c = []
    if tl: c.append((L_ / 2, h + 17, tl))
    if th: c.append((-20 - 2 * len(th) / 3, h / 2 + 4, th))
    if tp: c.append((L_ + p[0] / 2 + 14 + 2.4 * len(tp), h + p[1] / 2 + 10, tp))
    return solide([(0, h), (0, 0), (L_, 0), (L_, h)], p, cot=c, leg=leg, m=40, caches=(0,))
def cylindre(r, h, tr='', th='', leg=''):
    e = r * .3; m = 30; cx, y1, y2 = m + r, 14 + e, 14 + e + h; o = []
    o.append(f'<path d="M{cx-r} {y1}V{y2}A{r} {e} 0 0 0 {cx+r} {y2}V{y1}Z" fill="#EEF2FF" stroke="{INK}" stroke-width="1.7"/>')
    o.append(f'<path d="M{cx-r} {y2}A{r} {e} 0 0 1 {cx+r} {y2}" fill="none" stroke="{INK}" stroke-width="1.3" stroke-dasharray="5 4"/>')
    o.append(f'<ellipse cx="{cx}" cy="{y1}" rx="{r}" ry="{e}" fill="#DCE5FF" stroke="{INK}" stroke-width="1.7"/>')
    o += [L(cx, y1, cx + r, y1, CORAL, 1.8), f'<circle cx="{cx}" cy="{y1}" r="2.4" fill="{INK}"/>']
    if tr: o.append(T(cx + r + 8, y1 - 2, tr, CORAL, 12.5, 'start', 600))
    if th: o.append(T(cx + r + 8, (y1 + y2) / 2 + 8, th, BLUE, 12.5, 'start', 600))
    return svg(2 * m + 2 * r + 7 * max(len(tr), len(th)), y2 + e + 12, o, leg)
def rect(x, y, w, h, f='#EEF2FF'): return f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" fill="{f}" stroke="{INK}" stroke-width="1.7"/>'
def poly(pts, f='#EEF2FF'): return f'<polygon points="{_q(pts)}" fill="{f}" stroke="{INK}" stroke-width="1.7" stroke-linejoin="round"/>'
def rond(x, y, r, f='#FFF3D0'): return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{f}" stroke="{INK}" stroke-width="1.7"/>'

def cubes(H, leg='', u=22, d=(11, -9)):
    """Assemblage de cubes. H : rangées de l'arrière vers l'avant, chacune donnant la hauteur des colonnes de gauche à droite."""
    n_, m = len(H), 12; o = []; hm = max(map(max, H))
    W = len(H[0]) * u + n_ * d[0] + 2 * m; Ht = hm * u - n_ * d[1] + 2 * m
    for r, rang in enumerate(H):
        k = n_ - 1 - r
        for c, h in enumerate(rang):
            for z in range(h):
                x, y = m + c * u + k * d[0], Ht - m - (z + 1) * u + k * d[1]; dx, dy = d
                for pts, fd in (([(x, y), (x + u, y), (x + u, y + u), (x, y + u)], '#EEF2FF'), ([(x, y), (x + dx, y + dy), (x + u + dx, y + dy), (x + u, y)], '#FFC531'), ([(x + u, y), (x + u + dx, y + dy), (x + u + dx, y + u + dy), (x + u, y + u)], '#B9C8FF')):
                    o.append(f'<polygon points="{_q(pts)}" fill="{fd}" stroke="{INK}" stroke-width="1.3" stroke-linejoin="round"/>')
    return svg(W, Ht, o, leg)

# ---------- Programmes par blocs ----------
COUL = {'ev': '#FFBF00', 'mvt': '#4C97FF', 'ap': '#9966FF', 'cap': '#5CB1D6', 'var': '#FF8C1A', 'rep': '#E09A00', 'sty': '#0FBD8C'}
def blocs(prog, leg=''):
    """prog : liste de (type, texte) ou ('rep', texte, [sous-programme])."""
    o = []; large = [0]
    def larg(t): return 22 + 7.3 * len(t)
    def pose(P, x, y):
        for b in P:
            c = COUL[b[0]]; w = larg(b[1]); large[0] = max(large[0], x + w); fc = INK if b[0] == 'ev' else '#fff'
            if b[0] == 'rep':
                y0 = y; o.append(None); i = len(o) - 1; o.append(T(x + 11, y + 18, b[1], '#fff', 12.5, 'start', 600)); y = pose(b[2], x + 14, y + 28)
                o[i] = f'<path d="M{x} {y0+4}q0 -4 4 -4h{w-8:.0f}q4 0 4 4v20q0 4 -4 4h-{w-18:.0f}v{y-y0-28}h{w-18:.0f}q4 0 4 4v8q0 4 -4 4h-{w-8:.0f}q-4 0 -4 -4z" fill="{c}" stroke="#A66F00" stroke-width="1"/>'; y += 17
            else:
                r = 11 if b[0] == 'ev' else 4
                o.extend([f'<rect x="{x}" y="{y}" width="{w:.0f}" height="27" rx="{r}" fill="{c}" stroke="rgba(10,15,31,.35)" stroke-width="1"/>', T(x + 11, y + 18, b[1], fc, 12.5, 'start', 600)]); y += 28
        return y
    y = pose(prog, 6, 6)
    return svg(large[0] + 8, y + 6, o, leg)

# ---------- 4e ----------
def _ell(cx, cy, r, e, bas=True):
    return (f'<path d="M{cx-r} {cy}A{r} {e} 0 0 0 {cx+r} {cy}" fill="none" stroke="{INK}" stroke-width="1.7"/>'
            f'<path d="M{cx-r} {cy}A{r} {e} 0 0 1 {cx+r} {cy}" fill="none" stroke="{INK}" stroke-width="1.3" stroke-dasharray="5 4"/>')
def _halo(t): return t.replace('<text ', '<text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" ')
def cone(r, h, tr='', th='', tg='', noms=True, leg=''):
    """Cône de révolution : rayon tr, hauteur th, génératrice tg."""
    e = r * .3; mg, md = 30 + 7 * len(tg), 34; cx, y0, y1 = mg + r, 24, 24 + h
    o = [f'<path d="M{cx} {y0}L{cx-r} {y1}A{r} {e} 0 0 0 {cx+r} {y1}Z" fill="#EEF2FF" stroke="none"/>', _ell(cx, y1, r, e), L(cx, y0, cx - r, y1), L(cx, y0, cx + r, y1),
         L(cx, y0, cx, y1, BLUE, 1.5, '5 4'), L(cx, y1, cx + r, y1, CORAL, 1.6, '5 4'), f'<path d="M{cx} {y1-9}h9v9" fill="none" stroke="{CORAL}" stroke-width="1.4"/>', f'<circle cx="{cx}" cy="{y1}" r="2.4" fill="{INK}"/>']
    if noms: o += [T(cx, y0 - 8, 'S', w=700, s=14), T(cx - 11, y1 + 5, 'O', w=700, s=13)]
    if tr: o.append(T(cx + r / 2 + 2, y1 + e + 15, tr, CORAL, 12.5, w=600))
    if th: o.append(T(cx + 5, y0 + h * .62, th, BLUE, 12.5, 'start', 600))
    if tg: o.append(T(cx - r / 2 - 8, y0 + h / 2, tg, INK, 12.5, 'end', 600))
    return svg(mg + 2 * r + md, y1 + e + 22, o, leg)
def pyramide(a, h, p=(44, -26), ta='', tb='', th='', leg='', noms='SABCD', deco=0):
    """Pyramide à base rectangulaire en perspective cavalière ; deco décale le sommet."""
    m = 34; A, B = (m, h + 40), (m + a, h + 40); C, D = (B[0] + p[0], B[1] + p[1]), (A[0] + p[0], A[1] + p[1])
    O = ((A[0] + C[0]) / 2, (A[1] + C[1]) / 2); S = (O[0] + deco, O[1] - h); dy = 24 - S[1]
    A, B, C, D, O, S = [(q[0], q[1] + dy) for q in (A, B, C, D, O, S)]
    o = [poly([S, A, B]), poly([S, B, C], '#DCE5FF'), L(*A, *D, w=1.3, d='5 4'), L(*D, *C, w=1.3, d='5 4'), L(*S, *D, w=1.3, d='5 4')]
    if th: o += [L(*S, *O, BLUE, 1.5, '5 4'), f'<circle cx="{O[0]}" cy="{O[1]}" r="2.4" fill="{INK}"/>', T(O[0] + 6, S[1] + (O[1] - S[1]) * .62, th, BLUE, 12.5, 'start', 600)]
    if noms:
        for q, t, dx, d2 in ((S, noms[0], 0, -8), (A, noms[1], -10, 10), (B, noms[2], 6, 15), (C, noms[3], 12, 4), (D, noms[4], -11, -2)): o.append(T(q[0] + dx, q[1] + d2, t, w=700, s=14))
    if ta: o.append(T((A[0] + B[0]) / 2, A[1] + 17, ta, INK, 12.5, w=600))
    if tb: o.append(T((B[0] + C[0]) / 2 + 9, (B[1] + C[1]) / 2 + 14, tb, INK, 12.5, 'start', 600))
    return svg(C[0] + 24 + 6 * len(tb), A[1] + 28, o, leg)
def pave3d(X_, Y_, Z_, pts=None, u=34, noms=None, leg=''):
    """Repère de l'espace porté par un pavé droit : x vers l'avant (oblique), y vers la droite, z vers le haut."""
    ox, oy = 36 + X_ * u * .5, 30 + Z_ * u; Q = lambda x, y, z: (ox + y * u - x * u * .5, oy - z * u + x * u * .38)
    F = [[(X_,0,0),(X_,Y_,0),(X_,Y_,Z_),(X_,0,Z_)], [(X_,Y_,0),(0,Y_,0),(0,Y_,Z_),(X_,Y_,Z_)], [(X_,0,Z_),(X_,Y_,Z_),(0,Y_,Z_),(0,0,Z_)]]; o = []
    for f_, c in zip(F, ('#EEF2FF', '#DCE5FF', '#F7F9FF')): o.append(poly([Q(*p) for p in f_], c).replace('/>', ' fill-opacity=".75"/>'))
    for p in ((X_,0,0), (0,Y_,0), (0,0,Z_)): o.append(L(*Q(0,0,0), *Q(*p), w=1.3, d='5 4'))
    for p, q, t, dx, dy in (((X_,0,0),(X_+.9,0,0),'x',-9,9), ((0,Y_,0),(0,Y_+.8,0),'y',6,-7), ((0,0,Z_),(0,0,Z_+.6),'z',10,2)): a, b = Q(*p), Q(*q); o += [L(*a, *b, BLUE, 1.8), T(b[0] + dx, b[1] + dy, t, BLUE, 13, w=700, i=True)]
    for ax, N, dx, dy in (('x', X_, -9, 0), ('y', Y_, 3, 14), ('z', Z_, -8, 4)):
        for i in range(1, N + 1): c = Q(*[(i if ax == k else 0) for k in 'xyz']); o += [f'<circle cx="{c[0]:.1f}" cy="{c[1]:.1f}" r="2.1" fill="{BLUE}"/>', T(c[0] + (-7 if ax == 'y' and i < N else dx), c[1] + dy, str(i), BLUE, 10.5)]
    c = Q(0, 0, 0); o.append(T(c[0] - 8, c[1] - 5, 'O', w=700, s=12))
    for nom, p in (pts or {}).items(): c = Q(*p); o += [f'<circle cx="{c[0]:.1f}" cy="{c[1]:.1f}" r="3.6" fill="{CORAL}"/>', _halo(T(c[0] - 13, c[1] + 18, nom, CORAL, 13.5, w=700))]
    return svg(ox + (Y_ + .8) * u + 24, oy + (X_ + .9) * u * .38 + 20, o, leg)
def quad(W, H, figs=(), fleches=(), noms=(), u=18, leg=''):
    """Quadrillage W×H carreaux (y vers le haut) ; figs = [(points, couleur)], fleches = [(A, B)], noms = [(x, y, texte)]."""
    X = lambda p: (8 + p[0] * u, 8 + (H - p[1]) * u); o = [L(8 + i * u, 8, 8 + i * u, 8 + H * u, '#D3DAEE', .9) for i in range(W + 1)] + [L(8, 8 + j * u, 8 + W * u, 8 + j * u, '#D3DAEE', .9) for j in range(H + 1)]
    for pts, c in figs: o.append(poly([X(p) for p in pts], c))
    for A, B in fleches:
        a, b = X(A), X(B); t = math.atan2(b[1] - a[1], b[0] - a[0]); o += [L(*a, *b, CORAL, 2.2), f'<path d="M{b[0]+9*math.cos(t+2.7):.1f} {b[1]+9*math.sin(t+2.7):.1f}L{b[0]:.1f} {b[1]:.1f}L{b[0]+9*math.cos(t-2.7):.1f} {b[1]+9*math.sin(t-2.7):.1f}" fill="none" stroke="{CORAL}" stroke-width="2.2"/>']
    for x, y, t in noms: q = X((x, y)); o.append(T(q[0], q[1] + 5, t, w=700, s=13.5))
    return svg(W * u + 16, H * u + 16, o, leg)
def emboite(am, mb, haut=2.6, bc=4.2, ap=1.1, noms='AMBNC', textes=(), leg='', k=34):
    """Triangles emboîtés : M sur [AB], N sur [AC], (MN) // (BC). am, mb : longueurs qui fixent la position de M."""
    t = am / (am + mb); a, m_, b, n_, c = noms; P = {a: (ap, haut), b: (0, 0), c: (bc, 0)}
    P[m_] = tuple(P[a][i] + t * (P[b][i] - P[a][i]) for i in (0, 1)); P[n_] = tuple(P[a][i] + t * (P[c][i] - P[a][i]) for i in (0, 1))
    return geo(P, pol=[(a, b, c)], segs=[(m_, n_)], noms={a: (a, 0, -13), m_: (m_, -14, -4), b: (b, -12, 6), n_: (n_, 14, -4), c: (c, 12, 6)}, textes=textes, k=k, leg=leg)

# ---------- Lycée ----------
def TX(x, y, t, c=INK, s=13, a='middle', w=500):
    """Texte où « p/q » (nombres) devient une fraction superposée, « vec:AB » une flèche au-dessus des lettres."""
    t = str(t).replace('-', '−')
    m = re.fullmatch(r'(−?)([\w√]+)/([\w√]+)', t)
    if m:
        l = max(len(m[2]), len(m[3])) * 7.4 + 3; g = 9 if m[1] else 0; x0 = x + (0 if a == 'middle' else (l + g) / 2 if a == 'start' else -(l + g) / 2) + g / 2
        return (T(x0 - l / 2 - 5, y, '−', c, s, w=w) if g else '') + T(x0, y - 7, m[2], c, s - 1, w=w) + L(x0 - l / 2, y - 4, x0 + l / 2, y - 4, c, 1.1) + T(x0, y + 8.5, m[3], c, s - 1, w=w)
    if t.startswith('vec:'):
        t = t[4:]; l = len(t) * 8.2 + 3
        return T(x, y, t, c, s, w=700) + f'<path d="M{x-l/2:.1f} {y-13.5:.1f}H{x+l/2:.1f}M{x+l/2-4:.1f} {y-16.5:.1f}L{x+l/2:.1f} {y-13.5:.1f}L{x+l/2-4:.1f} {y-10.5:.1f}" fill="none" stroke="{c}" stroke-width="1.2"/>'
    return T(x, y, t, c, s, a, w)

def fleche(x1, y1, x2, y2, c=INK, w=1.6, t=7):
    d = math.atan2(y2 - y1, x2 - x1); p = [(x2 - t * math.cos(d + s), y2 - t * math.sin(d + s)) for s in (.42, -.42)]
    return L(x1, y1, x2 - 3 * math.cos(d), y2 - 3 * math.sin(d), c, w) + f'<polygon points="{x2:.1f},{y2:.1f} {p[0][0]:.1f},{p[0][1]:.1f} {p[1][0]:.1f},{p[1][1]:.1f}" fill="{c}"/>'

def interv(lignes, x0=0, x1=10, pas=1, u=30, leg='', lab=None):
    """Droites graduées portant des intervalles. lignes : liste de listes de (a, b, 'ff') ; a ou b = None pour l'infini ;
    f = crochet fermé, o = ouvert. lab : abscisses écrites {valeur: texte}."""
    o = []; X = lambda v: 26 + (v - x0) / pas * u; W = X(x1) + 34; h = 56
    for i, li in enumerate(lignes):
        y = 26 + i * h; o += [L(8, y, W - 10, y), f'<path d="M{W-16:.1f} {y-5}L{W-7:.1f} {y}L{W-16:.1f} {y+5}" fill="none" stroke="{INK}" stroke-width="1.6"/>']
        for k in range(round((x1 - x0) / pas) + 1): o.append(L(X(x0 + k * pas), y - 4, X(x0 + k * pas), y + 4, w=1.2))
        for a, b, t in li:
            xa, xb = (8 if a is None else X(a)), (W - 10 if b is None else X(b)); o.append(L(xa, y, xb, y, BLUE, 4.5))
            for v, q, s in ((a, t[0], 1), (b, t[1], -1)):
                if v is not None: e = 6 * s * (1 if q == 'f' else -1); o.append(f'<path d="M{X(v)+e:.1f} {y-11}H{X(v):.1f}V{y+11}H{X(v)+e:.1f}" fill="none" stroke="{CORAL}" stroke-width="2.6"/>')
        L_ = lab if lab is not None else {x0 + k * pas: n(x0 + k * pas) for k in range(round((x1 - x0) / pas) + 1)}
        for v, t in L_.items(): o.append(TX(X(v), y + 27, t, s=11.5))
    return svg(W, 26 + len(lignes) * h - 14, o, leg)

def _cadre(W, hs, G):
    H = sum(hs); o = [f'<rect x="4" y="4" width="{W-8}" height="{H}" fill="#fff" stroke="{INK}" stroke-width="1.6"/>', L(G, 4, G, 4 + H, w=1.4)]; y = 4
    for h in hs[:-1]: y += h; o.append(L(4, y, W - 4, y, w=1.4))
    return o

def tsigne(xs, lignes, G=100, pas=74, leg=''):
    """Tableau de signes. xs : valeurs de la ligne x ('-∞', …) ; lignes : (nom, 'signes') où signes alterne
    signe d'intervalle et marque sous chaque valeur intérieure : '+0-|+' → 0 (zéro), | (trait), " (double barre)."""
    W = G + pas * (len(xs) - 1) + 44; X = lambda i: G + 20 + i * pas; hs = [32] + [32] * len(lignes); o = _cadre(W, hs, G); o.append(T(G / 2 + 2, 25, 'x', i=True, s=14))
    for i, v in enumerate(xs): o.append(TX(X(i), 25, v))
    for j, (nom, sg) in enumerate(lignes):
        y = 36 + 32 * j; o.append(T(G / 2 + 2, y + 21, nom.replace('-', '−'), s=13)); assert len(sg) == 2 * len(xs) - 3, (nom, sg)
        for k, c in enumerate(sg):
            x = X(k / 2 + .5)
            if k % 2 == 0: o.append(T(x, y + 22, {'+': '+', '-': '−', '/': ''}[c], s=17, w=600))
            elif c == '"': o += [L(x - 2, y, x - 2, y + 32, w=1.2), L(x + 2, y, x + 2, y + 32, w=1.2)]
            else:
                o.append(L(x, y, x, y + 32, GRIS if c == '|' else GRIS, 1.2))
                if c == '0': o.append(T(x, y + 21, '0', s=13, w=600).replace('<text ', '<text paint-order="stroke" stroke="#fff" stroke-width="5" '))
    return svg(W, sum(hs) + 8, o, leg)

def tvar(xs, vals, nom='f', G=70, pas=84, leg='', barres=()):
    """Tableau de variations. vals : (texte, niveau 0 bas … 1 haut) pour chaque x, texte '' si rien ; barres : indices des doubles barres
    (la valeur est alors un couple (niveau à gauche, niveau à droite), suivi si besoin des deux limites écrites de part et d'autre)."""
    dem = lambda i: 22 if i in barres else max(22, 9 + 3.9 * max(len(str(vals[i][0]).split('/')[0]), len(str(xs[i]).split('/')[0])))
    mg, md = dem(0), dem(len(xs) - 1) + 4
    W = G + pas * (len(xs) - 1) + mg + md; X = lambda i: G + mg + i * pas; o = _cadre(W, [32, 92], G); o += [T(G / 2 + 2, 25, 'x', i=True, s=14), T(G / 2 + 2, 88, nom, s=14, i=True)]; Y = lambda q: 118 - 62 * q
    for i, v in enumerate(xs): o.append(TX(X(i), 25, v))
    P = []
    for i, v in enumerate(vals):
        if i in barres: o += [L(X(i) - 2, 36, X(i) - 2, 128, w=1.2), L(X(i) + 2, 36, X(i) + 2, 128, w=1.2)]; P.append((X(i), Y(v[0]), Y(v[1]), 9 if len(v) == 2 else 30)); [o.append(TX(X(i) + d, Y(q) + 5, t, w=600)) for d, q, t in ((-20, v[0], v[2]), (20, v[1], v[3])) if t] if len(v) > 2 else 0; continue
        t, q = v; P.append((X(i), Y(q), Y(q), (4 + 3.7 * (max(map(len, t.split('/'))) if re.fullmatch('-?[\\w√]+/[\\w√]+', t) else len(t)), 16 if '/' in t and ' ' not in t else 9) if t != '' else 3))
        if t != '': o.append(TX(X(i), Y(q) + 5, t, w=600))
    for (xa, _, ya, ra), (xb, yb, _, rb) in zip(P, P[1:]):
        d = math.hypot(xb - xa, yb - ya); ux, uy = (xb - xa) / d, (yb - ya) / d; ra, rb = (z + 5 if not isinstance(z, tuple) else 5 + min(z[0] / (abs(ux) or 1e-9), z[1] / (abs(uy) or 1e-9)) for z in (ra, rb))
        o.append(fleche(xa + ra * ux, ya + ra * uy, xb - rb * ux, yb - rb * uy, BLUE, 1.7))
    return svg(W, 132, o, leg)

def plan(x0, x1, y0, y1, f=(), pts=None, vec=(), seg=(), pointilles=(), textes=(), u=22, leg='', noms=None, base='', **kw):
    """Repère avec plusieurs courbes. f : (fonction ou liste de points, couleur[, (a, b)]) ; vec : (A, B, nom, couleur[, dx, dy]) ;
    seg/pointilles : (A, B, couleur) ; textes : (x, y, texte, couleur) ; noms : {point: (dx, dy)}."""
    px, py = kw.get('px', 1), kw.get('py', 1); ux, uy = kw.get('ux') or u, kw.get('uy') or u; G0 = 38 if x0 >= 0 else 14; top = 26 if kw.get('ly') else 12
    X = lambda v: G0 + (v - x0) / px * ux; Y = lambda v: top + (y1 - v) / py * uy; o = []; polys = []
    for z in kw.pop('zones', ()):   # (fonction du haut, fonction du bas, a, b[, couleur]) : aire entre deux courbes
        h, b_, a, b = z[:4]; xs_ = [a + (b - a) * i / 80 for i in range(81)]
        o.append(f'<polygon points="{_q([(X(v), Y(h(v))) for v in xs_] + [(X(v), Y(b_(v))) for v in reversed(xs_)])}" fill="{z[4] if len(z) > 4 else "#C9D6FF"}" fill-opacity=".8"/>')
    for a, b, h in kw.pop('rects', ()): o.append(f'<rect x="{X(a):.1f}" y="{Y(max(h, 0)):.1f}" width="{X(b)-X(a):.1f}" height="{abs(Y(0)-Y(h)):.1f}" fill="#FFE3A3" stroke="{INK}" stroke-width="1"/>')
    for c in f:
        g, col = c[0], c[1]; a, b = c[2] if len(c) > 2 else (x0, x1); lst = []; cur = []
        if callable(g):
            N = 240
            for i in range(N + 1):
                v = a + (b - a) * i / N
                try: w = g(v)
                except ZeroDivisionError: w = None
                if w is None or not (y0 - 1e-9 <= w <= y1 + 1e-9):
                    if cur and w is not None:   # prolonge jusqu'au bord
                        s, t = v - (b - a) / N, v; bord = y1 if w > y1 else y0
                        for _ in range(30):
                            m_ = (s + t) / 2
                            if y0 <= g(m_) <= y1: s = m_
                            else: t = m_
                        if abs(g(s) - bord) < .2 * py: cur.append((s, bord))
                    if len(cur) > 1: lst.append(cur)
                    cur = []
                else:
                    if not cur and i:
                        s, t = v - (b - a) / N, v
                        for _ in range(30):
                            m_ = (s + t) / 2
                            try: ok = y0 <= g(m_) <= y1
                            except ZeroDivisionError: ok = False
                            if ok: t = m_
                            else: s = m_
                        cur.append((t, g(t)))
                    cur.append((v, w))
            if len(cur) > 1: lst.append(cur)
        else: lst = [list(g)]
        for q in lst:
            P = [(X(p[0]), Y(p[1])) for p in q]; polys.append(P); o.append(f'<polyline points="{_q(P)}" fill="none" stroke="{col}" stroke-width="2.3" stroke-linejoin="round"/>')
    for a, b, col in seg: polys.append([(X(a[0]), Y(a[1])), (X(b[0]), Y(b[1]))]); o.append(L(*polys[-1][0], *polys[-1][1], col, 1.9))
    for a, b, col in pointilles: polys.append([(X(a[0]), Y(a[1])), (X(b[0]), Y(b[1]))]); o.append(L(*polys[-1][0], *polys[-1][1], col, 1.6, '5 4'))
    ap = []
    for v in vec:
        a, b, nom, col = v[:4]; P = [(X(a[0]), Y(a[1])), (X(b[0]), Y(b[1]))]; polys.append(P); o.append(fleche(*P[0], *P[1], col, 2.2, 9))
        if nom:
            l = math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1]) or 1; dx, dy = v[4:6] if len(v) > 5 else (-(P[1][1] - P[0][1]) / l * -13, -(P[1][0] - P[0][0]) / l * 13)
            x, y = (P[0][0] + P[1][0]) / 2 + dx, (P[0][1] + P[1][1]) / 2 + dy + 5; ap.append(_halo(TX(x, y, 'vec:' + nom, col, 13))); pr = boite(x, y - 3, nom, 13); kw.setdefault('pris', []).append(pr)
    for nom, (a, b) in (pts or {}).items():
        dx, dy = (noms or {}).get(nom, (8, -7)); ap += [f'<circle cx="{X(a):.1f}" cy="{Y(b):.1f}" r="3.4" fill="{INK}"/>']
        lib = nom.strip()
        if lib: ap.append(_halo(T(X(a) + dx, Y(b) + dy + (4 if dy > 0 else 0), lib, INK, 13, 'middle', 700))); kw.setdefault('pris', []).append(boite(X(a) + dx, Y(b) + dy, lib, 13))
        polys.append([(X(a) - 3, Y(b)), (X(a) + 3, Y(b))])
    for x, y, t, c in textes: ap.append(_halo(TX(X(x), Y(y) + 4, t, c, 13, w=700))); kw.setdefault('pris', []).append(boite(X(x), Y(y) + 4, str(t), 13))
    s = repere(x0, x1, y0, y1, u=u, polys=polys, leg=leg, **kw); i = s.index('<text') if '<text' in s else s.index('</svg>'); s = s[:i] + ''.join(o) + s[i:]
    return s.replace('</svg>', ''.join(ap) + '</svg>')

def arbre(noeuds, L_=100, h=34, leg='', titre=None):
    """Arbre pondéré. noeuds : [(nom, proba, [enfants…]), …]. Les noms « ~A » sont surmontés d'une barre."""
    o = []; F = [0]
    def nm(x, y, t):
        b = t.startswith('~'); t = t.lstrip('~'); return T(x, y + 5, t, w=700, s=14, a='start') + (L(x, y - 9, x + 9.6 * len(t), y - 9, w=1.4) if b else '')
    prof = lambda N: 1 + max((prof(k[2]) if len(k) > 2 and k[2] else 0) for k in N)
    def pose(N, d):
        ys = []
        for k in N:
            if len(k) > 2 and k[2]: e = pose(k[2], d + 1); y = (e[0] + e[-1]) / 2
            else: e = []; y = 22 + F[0] * h; F[0] += 1
            x = 14 + (d + 1) * L_ + d * 26; o.append(nm(x + 5, y, k[0]))
            for z in e: branche(x + 26, y, z)
            ys.append(y if True else 0); lab[(d, y)] = k[1]; dep[(d, y)] = x
        return ys
    lab, dep = {}, {}; br = []
    def branche(x, y, z): br.append((x, y, z))
    r = pose(noeuds, 0); y0 = (r[0] + r[-1]) / 2
    B = [(14, y0, z, 0) for z in r] + [(x, y, z, round((x - 26 - 14 + 26) / (L_ + 26))) for x, y, z in br]
    for x, y, z, d in B:
        x2 = x + L_; o.append(L(x, y, x2 - 1, z, w=1.5)); t = lab[(d, z)]
        if t != '':
            q = .7 if '/' in str(t) else .56; mx, my = x + q * L_, y + q * (z - y); o.append(TX(mx, my + 4, t, BLUE, 12.5, w=700).replace('<text ', '<text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" ') if '/' not in str(t) else f'<rect x="{mx-9:.1f}" y="{my-15:.1f}" width="18" height="30" fill="#fff"/>' + TX(mx, my + 4, t, BLUE, 12.5, w=700))
    p = prof(noeuds); W = 14 + p * L_ + p * 26 + 14
    return svg(W, 22 + F[0] * h - h + 22, o, leg)

def histo(classes, vals, lx='', ly='', py=1, uy=18, u=46, leg='', pas=1):
    """Histogramme à classes de même amplitude. classes : bornes ; vals : hauteurs."""
    ym = math.ceil(max(vals) / py) * py; G = 44; top = 26; Y = lambda v: top + (ym - v) / py * uy; W = G + u * len(vals) + 26 + 4 * len(lx) * 0; o = []
    for j in range(round(ym / py) + 1): o += [L(G, Y(j * py), G + u * len(vals) + 8, Y(j * py), GRIS, .8), T(G - 6, Y(j * py) + 4, n(j * py), s=10.5, a='end')]
    for i, v in enumerate(vals): o.append(f'<rect x="{G+u*i}" y="{Y(v):.1f}" width="{u}" height="{Y(0)-Y(v):.1f}" fill="#C9D6FF" stroke="{INK}" stroke-width="1.5"/>')
    for i, c in enumerate(classes): o.append(T(G + u * i, Y(0) + 15, n(c), s=10.5))
    o += [L(G, Y(0), G + u * len(vals) + 12, Y(0), w=1.7), L(G, Y(0), G, 18, w=1.7), T(6, 11, ly, s=11, a='start', w=600), T(G + u * len(vals) / 2, Y(0) + 31, lx, s=11, w=600)]
    return svg(max(W, 12 + 6.4 * len(ly)), Y(0) + 38, o, leg)

def boites(series, x0, x1, pas=1, u=30, leg='', G=90):
    """Boîtes à moustaches : series = [(nom, (min, Q1, Me, Q3, max)), …]."""
    X = lambda v: G + (v - x0) / pas * u; o = []; H = 14 + 46 * len(series)
    for i in range(round((x1 - x0) / pas) + 1): v = x0 + i * pas; o += [L(X(v), 10, X(v), H, GRIS, .8), T(X(v), H + 15, n(v), s=10.5)]
    for j, (nom, (a, q1, m, q3, b)) in enumerate(series):
        y = 34 + 46 * j; o += [T(G - 14, y + 5, nom, s=12, a='end', w=600), L(X(a), y, X(q1), y, w=1.7), L(X(q3), y, X(b), y, w=1.7)] + [L(X(v), y - 8, X(v), y + 8, w=1.7) for v in (a, b)]
        o += [f'<rect x="{X(q1):.1f}" y="{y-13}" width="{X(q3)-X(q1):.1f}" height="26" fill="#C9D6FF" stroke="{INK}" stroke-width="1.7"/>', L(X(m), y - 13, X(m), y + 13, CORAL, 2.6)]
    o.append(L(G, H, X(x1), H, w=1.6))
    return svg(X(x1) + 22, H + 22, o, leg)

def venn(a='A', b='B', na='', nab='', nb='', hors='', noms=('E',), leg=''):
    o = [f'<rect x="4" y="4" width="272" height="150" rx="10" fill="#fff" stroke="{INK}" stroke-width="1.6"/>', T(20, 24, noms[0], w=700)]
    for x, c, t, d in ((112, BLUE, a, -44), (168, CORAL, b, 44)): o += [f'<circle cx="{x}" cy="84" r="52" fill="{c}" fill-opacity=".13" stroke="{c}" stroke-width="1.8"/>', T(x + d, 38, t, c, 15, w=700)]
    for x, y, t in ((86, 89, na), (140, 89, nab), (194, 89, nb), (252, 142, hors)): o.append(T(x, y, n(t), s=14, w=600))
    return svg(280, 158, o, leg)

def quadri(nx, ny, vec=(), pts=None, seg=(), u=26, leg='', noms=None):
    """Quadrillage sans axes, origine en bas à gauche. vec : (A, B, nom, couleur, dx, dy) ; pts : {nom: (x, y)} ; noms : {nom: (dx, dy)}."""
    X = lambda v: 10 + v * u; Y = lambda v: 10 + (ny - v) * u; o = [L(X(i), Y(0), X(i), Y(ny), GRIS, .8) for i in range(nx + 1)] + [L(X(0), Y(j), X(nx), Y(j), GRIS, .8) for j in range(ny + 1)]; ap = []
    for a, b, c in seg: o.append(L(X(a[0]), Y(a[1]), X(b[0]), Y(b[1]), c, 1.7))
    for a, b, nom, c, dx, dy in vec:
        o.append(fleche(X(a[0]), Y(a[1]), X(b[0]), Y(b[1]), c, 2.2, 9))
        if nom: ap.append(_halo(TX((X(a[0]) + X(b[0])) / 2 + dx, (Y(a[1]) + Y(b[1])) / 2 + dy + 5, 'vec:' + nom, c, 13)))
    for nom, (a, b) in (pts or {}).items():
        dx, dy = (noms or {}).get(nom, (8, -7)); ap += [f'<circle cx="{X(a):.1f}" cy="{Y(b):.1f}" r="3.2" fill="{INK}"/>', _halo(T(X(a) + dx, Y(b) + dy + (4 if dy > 0 else 0), nom, INK, 13, 'middle', 700))]
    return svg(20 + nx * u, 20 + ny * u, o + ap, leg)

def arbre_cours():
    """Arbre pondéré du cours : toutes les branches portent P(A), P(Ā), P_A(B)…"""
    def lab(cx, y, ind, ev):
        """P, indice éventuel, (évènement) ; « ~ » = évènement contraire."""
        o = []; bi, i = ind.startswith('~'), ind.lstrip('~'); be, e = ev.startswith('~'), ev.lstrip('~')
        w = 9 + (8 if i else 0) + 5 + 9.5 + 5; x = cx - w / 2; o.append(f'<rect x="{x-4:.1f}" y="{y-13:.1f}" width="{w+8:.1f}" height="21" fill="#fff"/>')
        o.append(T(x, y + 4, 'P', BLUE, 13, 'start', 700)); x += 9
        if i:
            o.append(T(x, y + 7.5, i, BLUE, 9.5, 'start', 700))
            if bi: o.append(L(x, y - 2, x + 6.8, y - 2, BLUE, 1.1))
            x += 8
        o.append(T(x, y + 4, '(', BLUE, 13, 'start', 700)); x += 5; o.append(T(x, y + 4, e, BLUE, 13, 'start', 700))
        if be: o.append(L(x, y - 8, x + 9, y - 8, BLUE, 1.2))
        o.append(T(x + 9.5, y + 4, ')', BLUE, 13, 'start', 700)); return ''.join(o)
    def nom(x, y, t):
        b = t.startswith('~'); t = t.lstrip('~'); return T(x, y + 5, t, w=700, s=14, a='start') + (L(x, y - 9, x + 9.6, y - 9, w=1.4) if b else '')
    o = []; ys = [20, 64, 108, 152]; m = [42, 130]
    B = [(14, 86, 154, m[0], '', 'A'), (14, 86, 154, m[1], '', '~A')] + [(182, m[j // 2], 332, ys[j], '~A' if j > 1 else 'A', '~B' if j % 2 else 'B') for j in range(4)]
    for x, y, x2, z, i, e in B: o += [L(x, y, x2, z, w=1.5), lab(x + .54 * (x2 - x), y + .54 * (z - y), i, e)]
    o += [nom(160, m[0], 'A'), nom(160, m[1], '~A')] + [nom(338, ys[j], '~B' if j % 2 else 'B') for j in range(4)]
    return svg(362, 172, o, '')

# ---------- 1re ----------
def nuage(vals, y0, y1, d=0, x1=None, **k):
    """Représentation graphique d'une suite : points (d+i ; vals[i])."""
    x1 = x1 if x1 is not None else d + len(vals)
    return plan(0, x1, y0, y1, pts={' ' * (i + 1): (d + i, v) for i, v in enumerate(vals)}, **k)

def allumettes(k, u=30, leg=''):
    """Rangée de k carrés en allumettes."""
    X = lambda i: 12 + i * u; o = []; e = 3
    def al(x1, y1, x2, y2): return L(x1, y1, x2, y2, BLUE, 3) + f'<circle cx="{x2:.1f}" cy="{y2:.1f}" r="2.6" fill="{CORAL}"/>'
    for i in range(k): o += [al(X(i) + e, 12, X(i + 1) - e, 12), al(X(i) + e, 12 + u, X(i + 1) - e, 12 + u)]
    for i in range(k + 1): o.append(al(X(i), 12 + e, X(i), 12 + u - e))
    return svg(X(k) + 12, u + 24, o, leg)

def boules(lignes, u=20, leg=''):
    """Points rangés : lignes = nombres de points de chaque rangée, centrées."""
    W = max(lignes) * u + 16; o = []
    for j, q in enumerate(lignes):
        for i in range(q): o.append(f'<circle cx="{W/2 + (i - (q - 1) / 2) * u:.1f}" cy="{16 + j * u:.1f}" r="6.5" fill="{BLUE}"/>')
    return svg(max(W, 70), len(lignes) * u + 14, o, leg)

def trigo(pts=(), R=92, axes=True, arc=None, leg='', proj_=(), extra=(), reper=True):
    """Cercle trigonométrique. pts : (angle en degrés, étiquette[, couleur[, rayon de l'étiquette]]) ; arc : (a, b) en degrés ;
    proj_ : angles dont on trace le cosinus et le sinus ; extra : (x, y, texte, couleur) en unités du cercle."""
    m = 46; C = m + R; X = lambda x: C + x * R; Y = lambda y: C + 8 - y * R; o = []
    o += [fleche(X(-1.28), Y(0), X(1.36), Y(0)), fleche(X(0), Y(-1.28), X(0), Y(1.36)), f'<circle cx="{X(0):.1f}" cy="{Y(0):.1f}" r="{R}" fill="none" stroke="{INK}" stroke-width="1.7"/>']
    ap = [_halo(T(X(0) - 10, Y(0) + 15, 'O', w=700, s=13))]
    if reper: ap += [_halo(T(X(1) + 10, Y(0) + 15, 'I', w=700, s=13)), _halo(T(X(0) - 10, Y(1) - 6, 'J', w=700, s=13))]
    if arc:
        a, b = (math.radians(t) for t in arc)
        o.append(f'<path d="M{X(math.cos(a)):.1f} {Y(math.sin(a)):.1f}A{R} {R} 0 {int(abs(b-a) > math.pi)} {0 if b > a else 1} {X(math.cos(b)):.1f} {Y(math.sin(b)):.1f}" fill="none" stroke="{CORAL}" stroke-width="3.6"/>')
    for d in proj_:
        c, s = math.cos(math.radians(d)), math.sin(math.radians(d))
        o += [L(X(c), Y(s), X(c), Y(0), BLUE, 1.5, '5 4'), L(X(c), Y(s), X(0), Y(s), BLUE, 1.5, '5 4'), L(X(0), Y(0), X(c), Y(s), INK, 1.4)]
    for p in pts:
        d, t = p[0], p[1]; col = p[2] if len(p) > 2 else INK; r = p[3] if len(p) > 3 else 1.21; c, s = math.cos(math.radians(d)), math.sin(math.radians(d))
        ap.append(f'<circle cx="{X(c):.1f}" cy="{Y(s):.1f}" r="3.6" fill="{col}"/>')
        if t: ap.append(_halo(TX(X(c * r), Y(s * r) + 5, t, col, 13, w=700)))
    for x, y, t, c in extra: ap.append(_halo(TX(X(x), Y(y) + 4, t, c, 13, w=700)))
    return svg(2 * C + 8, 2 * C + 10, o + ap, leg)

def esp(P, segs='', caches='', faces=(), vec=(), noms=None, points='', k=90, p=(.42, .32), leg='', textes=()):
    """Figure de l'espace en perspective cavalière. P : {nom: (x, y, z)} avec x vers la droite, y vers le fond, z vers le haut.
    segs / caches (pointillés) : 'AB BC' ou liste (A, B, couleur) ; faces : ('ABCD', couleur) ; vec : (A, B, nom, couleur) ; noms : {A: (dx, dy)}."""
    R = {n_: (x + p[0] * y, z + p[1] * y) for n_, (x, y, z) in P.items()}; xm, ym = min(q[0] for q in R.values()), max(q[1] for q in R.values()); M = 26
    Q = {n_: (M + (x - xm) * k, M + (ym - y) * k) for n_, (x, y) in R.items()}; o = []; ap = []
    li = lambda s: [(w[0], w[1], INK) for w in s.split()] if isinstance(s, str) else s
    for f_, c in faces: o.append(f'<polygon points="{_q([Q[a] for a in f_])}" fill="{c}" fill-opacity=".55"/>')
    for a, b, c in li(caches): o.append(L(*Q[a], *Q[b], c, 1.4, '5 4'))
    for a, b, c in li(segs): o.append(L(*Q[a], *Q[b], c, 1.8 if c == INK else 2.2))
    for v in vec:
        a, b, nom, c = v[:4]; o.append(fleche(*Q[a], *Q[b], c, 2.3, 9)); dx, dy = v[4:6] if len(v) > 5 else (0, -9)
        if nom: ap.append(_halo(TX((Q[a][0] + Q[b][0]) / 2 + dx, (Q[a][1] + Q[b][1]) / 2 + dy + 5, 'vec:' + nom, c, 13)))
    gx, gy = sum(q[0] for q in Q.values()) / len(Q), sum(q[1] for q in Q.values()) / len(Q)
    for a, q in Q.items():
        if a.startswith('_'): continue
        l = math.hypot(q[0] - gx, q[1] - gy) or 1; dx, dy = (noms or {}).get(a, (13 * (q[0] - gx) / l, 13 * (q[1] - gy) / l))
        ap.append(_halo(T(q[0] + dx, q[1] + dy + 5, a, w=700, s=14)))
    for a in points: ap.insert(0, f'<circle cx="{Q[a][0]:.1f}" cy="{Q[a][1]:.1f}" r="3.2" fill="{CORAL}"/>')
    for a, dx, dy, t, c in textes: ap.append(_halo(TX(Q[a][0] + dx, Q[a][1] + dy, t, c, 13, w=600)))
    return svg(max(q[0] for q in Q.values()) + M, max(q[1] for q in Q.values()) + M, o + ap, leg)
CUBE = {'A': (0, 0, 0), 'B': (1, 0, 0), 'C': (1, 1, 0), 'D': (0, 1, 0), 'E': (0, 0, 1), 'F': (1, 0, 1), 'G': (1, 1, 1), 'H': (0, 1, 1)}
def cube(plus=None, dim=(1, 1, 1), segs=(), caches=(), k=105, **kw):
    """Cube (ou pavé) ABCDEFGH, avec des points et des tracés en plus."""
    P = {a: tuple(c * d for c, d in zip(q, dim)) for a, q in CUBE.items()}; P.update(plus or {}); kw['noms'] = {'F': (-9, -11), 'D': (-12, -8), **(kw.get('noms') or {})}; w = lambda s: [(x[0], x[1], INK) for x in s.split()]
    return esp(P, w('AB BC EF FG GH HE AE BF CG') + list(segs), w('AD DC DH') + list(caches), k=k, **kw)

def grille(nx, ny, chemin=(), pts=(), k=34, leg=''):
    """Grille de carreaux avec un chemin (liste de points) ; pts : (nom, x, y, dx, dy)."""
    m = 26; X = lambda x: m + x * k; Y = lambda y: m + (ny - y) * k; o = [L(X(i), Y(0), X(i), Y(ny), '#9AA6C0', 1.1) for i in range(nx + 1)] + [L(X(0), Y(j), X(nx), Y(j), '#9AA6C0', 1.1) for j in range(ny + 1)]
    if chemin: o.append(f'<polyline points="{_q([(X(a), Y(b)) for a, b in chemin])}" fill="none" stroke="{CORAL}" stroke-width="3" stroke-linejoin="round"/>')
    for n_, a, b, dx, dy in pts: o += [f'<circle cx="{X(a):.1f}" cy="{Y(b):.1f}" r="3.8" fill="{INK}"/>', _halo(T(X(a) + dx, Y(b) + dy + 5, n_, w=700, s=14))]
    return svg(2 * m + nx * k, 2 * m + ny * k, o, leg)

def galton(n_=5, r=5, leg=''):
    """Planche de Galton : n_ rangées de clous, et n_ + 1 cases."""
    d = 30; W = (n_ + 1) * d + 24; o = []; c = W / 2
    for i in range(n_):
        for j in range(i + 1): o.append(f'<circle cx="{c + (j - i / 2) * d:.1f}" cy="{34 + i * 24}" r="4" fill="{INK}"/>')
    y = 34 + n_ * 24
    for j in range(n_ + 2): o.append(L(c + (j - (n_ + 1) / 2) * d, y - 6, c + (j - (n_ + 1) / 2) * d, y + 26, w=1.6))
    o += [L(c - (n_ + 1) / 2 * d, y + 26, c + (n_ + 1) / 2 * d, y + 26, w=1.8)] + [T(c + (j - n_ / 2) * d, y + 42, str(j), s=12, w=600) for j in range(n_ + 1)]
    o.append(f'<circle cx="{c:.1f}" cy="14" r="6.5" fill="{CORAL}"/>')
    return svg(W, y + 50, o, leg)

def esquisse(f, y0, y1, c=BLUE, x0=-3, x1=3, u=22, leg=''):
    """Allure d'une courbe : axe des abscisses seul, sans graduation."""
    X = lambda v: 10 + (v - x0) * u; Y = lambda v: 10 + (y1 - v) * u; P = [(x0 + (x1 - x0) * i / 300, f(x0 + (x1 - x0) * i / 300)) for i in range(301)]
    return svg(X(x1) + 20, Y(y0) + 10, [fleche(4, Y(0), X(x1) + 14, Y(0)), T(X(x1) + 12, Y(0) + 15, 'x', i=True, s=13), f'<polyline points="{_q([(X(a), Y(b)) for a, b in P if y0 <= b <= y1])}" fill="none" stroke="{c}" stroke-width="2.4"/>'], leg)

def logo(num, u=48):
    """Logo du sujet de bac Métropole 2026 (jour 2) : f(x) = (2x − 1)e^(3 − 2x) et sa symétrique, de 0,5 à 3,3."""
    f = lambda x: (2 * x - 1) * math.exp(3 - 2 * x); al = 3.312; N = 120; xs = [.5 + (al - .5) * i / N for i in range(N + 1)]
    if num == 1:
        X = lambda x: 14 + (x - .5) * u; Y = lambda y: 14 + (2.75 - y) * u; h, b = [(X(x), Y(f(x))) for x in xs], [(X(x), Y(-f(x))) for x in xs]; o = []
        o.append(f'<polygon points="{_q(h + b[::-1])}" fill="#E9EDF7" stroke="{CORAL}" stroke-width="2.4" stroke-linejoin="round"/>')
        xa = X(al) + 13; o += [L(xa, Y(.15), xa, Y(-.15), w=1.4), L(xa - 4, Y(.15), xa + 4, Y(.15), w=1.4), L(xa - 4, Y(-.15), xa + 4, Y(-.15), w=1.4), T(xa + 10, Y(0) + 5, '0,3 cm', s=13, a='start', w=600)]
        return svg(X(al) + 76, Y(-2.75) + 14, o, 'Fig. 1')
    X = lambda x: 30 + x * u; Y = lambda y: 22 + (3 - y) * u; o = [f'<polygon points="{_q([(X(x), Y(f(x))) for x in xs] + [(X(x), Y(-f(x))) for x in xs[::-1]])}" fill="#E9EDF7"/>']
    o += [L(X(i), Y(3), X(i), Y(-3), GRIS, .8) for i in range(5)] + [L(X(0), Y(j), X(4), Y(j), GRIS, .8) for j in range(-3, 4)] + [fleche(X(0) - 8, Y(0), X(4) + 14, Y(0)), fleche(X(0), Y(-3), X(0), Y(3) - 14)]
    for s, d in ((1, ''), (-1, ' stroke-dasharray="6 5"')): o.append(f'<polyline points="{_q([(X(x), Y(s * f(x))) for x in xs])}" fill="none" stroke="{BLUE}" stroke-width="2.4"{d}/>')
    o += [T(X(0) - 9, Y(0) + 16, 'O', w=700, s=12), T(X(1), Y(0) + 17, '1', s=12), T(X(0) - 9, Y(1) + 4, '1', s=12), T(X(al) + 4, Y(0) + 24, 'α', s=15, w=700), T(X(2.15), Y(1.55), 'C_f', BLUE, 14, w=700)]
    return svg(X(4) + 22, Y(-3) + 12, o, 'Fig. 2')

def bezier(*arcs, n_=24):
    """Points d'une courbe faite d'arcs de Bézier cubiques, pour plan(f=[(bezier(…), couleur)])."""
    return [tuple(sum(c * P[k][j] for k, c in enumerate(((1 - t)**3, 3 * t * (1 - t)**2, 3 * t * t * (1 - t), t**3))) for j in (0, 1)) for P in arcs for t in [i / n_ for i in range(n_ + 1)]]

def termes(f, u0, n_, ymax, ux=36, uy=46):
    """Représentation graphique des termes d'une suite récurrente u(n+1) = f(u(n)), pour n de 0 à n_."""
    u = u0; P = []
    for i in range(n_ + 1): P.append((i, u)); u = f(u)
    s = plan(0, n_, 0, ymax, ux=ux, uy=uy, textes=[(n_ - .3, .4, 'n', INK), (.6, ymax - .25, 'uₙ', INK)])
    X = lambda v: 38 + v * ux; Y = lambda v: 12 + (ymax - v) * uy
    return s.replace('</svg>', ''.join(f'<circle cx="{X(a):.1f}" cy="{Y(b):.1f}" r="3.6" fill="{CORAL}"/>' for a, b in P) + '</svg>')
