"""Figures SVG des manuels : droites graduées, repères, figures de géométrie, diagrammes."""
import math
INK, BLUE, CORAL, MINT, YEL, GRIS = '#0A0F1F', '#2F5BFF', '#FF5A4E', '#0E8F70', '#FFC531', '#C9CFDF'

def n(x):
    s = f'{x:.4f}'.rstrip('0').rstrip('.') if isinstance(x, float) else str(x)
    return ('0' if s == '-0' else s).replace('.', ',').replace('-', '−')

def T(x, y, t, c=INK, s=13, a='middle', w=400, i=False):
    return f'<text x="{x:.1f}" y="{y:.1f}" fill="{c}" font-size="{s}" text-anchor="{a}" font-weight="{w}"{" font-style=%sitalic%s" % (chr(34), chr(34)) if i else ""}>{t}</text>'

def L(x1, y1, x2, y2, c=INK, w=1.6, d=''):
    return f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{c}" stroke-width="{w}"{f" stroke-dasharray=%s{d}%s" % (chr(34), chr(34)) if d else ""}/>'

def svg(w, h, corps, leg=''):
    return (f'<figure class="fig"><svg viewBox="0 0 {w:.0f} {h:.0f}" width="{w:.0f}" height="{h:.0f}" font-family="Inter">{"".join(corps)}</svg>'
            + (f'<figcaption>{leg}</figcaption>' if leg else '') + '</figure>')

def cote(*figs):
    """Plusieurs figures côte à côte."""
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

def repere(x0, x1, y0, y1, pts=None, u=22, courbe=None, nuage=None, px=1, py=1, lx='', ly='', leg='', seg=None, ux=None, uy=None, pas_lab=1):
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
    f = lambda v: n(int(v) if v == int(v) else float(v))
    for i in range(0, round((x1 - x0) / px) + 1, pas_lab):
        v = x0 + i * px
        if v != 0 or x0 >= 0: o.append(T(X(v), Y(ay) + 14, f(v), s=10.5))
    for j in range(round((y1 - y0) / py) + 1):
        v = y0 + j * py
        if v != 0: o.append(T(X(ax) - 6, Y(v) + 4, f(v), s=10.5, a='end'))
    if x0 < 0: o.append(T(X(0) - 6, Y(0) + 14, 'O', s=11, a='end', w=700))
    if lx: o.append(T(W - 2, Y(ay) - 7, lx, s=11, a='end', w=600))
    if ly: o.append(T(X(ax) + 8, 12, ly, s=11, a='start', w=600))
    for (a, b) in seg or []: o.append(L(X(a[0]), Y(a[1]), X(b[0]), Y(b[1]), CORAL, 1.8))
    if courbe: o.append(f'<polyline points="{" ".join("%.1f,%.1f" % (X(a), Y(b)) for a, b in courbe)}" fill="none" stroke="{BLUE}" stroke-width="2.4" stroke-linejoin="round"/>')
    for a, b in nuage or []: o.append(f'<circle cx="{X(a):.1f}" cy="{Y(b):.1f}" r="3.8" fill="{CORAL}"/>')
    for nom, (a, b) in (pts or {}).items():
        o += [f'<circle cx="{X(a):.1f}" cy="{Y(b):.1f}" r="3.8" fill="{BLUE}"/>', T(X(a) + 7, Y(b) - 6, nom, BLUE, 13, 'start', 700)]
    return svg(W, H, o, leg)

def geo(P, segs=(), pol=(), droit=(), egal=(), angles=(), cercles=(), noms=None, textes=(), pointilles=(), droites=(), points=(), k=30, m=24, leg='', fill=None):
    """Figure de géométrie. P = {nom: (x, y)} (y vers le haut, unité = k px).
    segs/pointilles/droites : 'AB' ou ('A','B') ; pol : 'ABC' ; droit : 'ABC' (angle droit en B) ;
    egal : ('AB', nb de traits) ; angles : ('ABC', texte, couleur) ; cercles : ('O', rayon) ; textes : (x, y, texte, couleur)."""
    cx = [p[0] for p in P.values()] + [P[c][0] + s * r for c, r in cercles for s in (-1, 1)] + [t[0] for t in textes]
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
