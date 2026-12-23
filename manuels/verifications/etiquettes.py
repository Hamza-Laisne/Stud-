"""Étiquettes en gras (noms de points, de courbes) posées sur un trait foncé ou coloré, ou coupées par le bord.
Usage : python3 verifications/etiquettes.py maths/<dossier> …"""
import re, sys, glob
GRIS = {'#C9CFDF', '#D3DAEE', '#9AA6C0', '#fff', 'none', '#FFF'}
def at(s, n, d=None):
    m = re.search(r'(?<![\w-])%s="([^"]*)"' % n, s); return m[1] if m else d
def coupe(b, p, q):
    """longueur du segment dans la boîte b (Liang-Barsky)"""
    x0, y0, x1, y1 = b; dx, dy = q[0]-p[0], q[1]-p[1]; a, z = 0, 1
    for P, Q in ((-dx, p[0]-x0), (dx, x1-p[0]), (-dy, p[1]-y0), (dy, y1-p[1])):
        if P == 0:
            if Q < 0: return 0
        else:
            t = Q/P
            if P < 0: a = max(a, t)
            else: z = min(z, t)
    return max(0, z-a)*(dx*dx+dy*dy)**.5
tot = 0
for d in sys.argv[1:]:
    for f in sorted(glob.glob(d+'/*.md')):
        for k, sv in enumerate(re.findall(r'<svg.*?</svg>', open(f).read(), re.S), 1):
            W, H = map(float, at(sv, 'viewBox').split()[2:]); seg = []
            for m in re.findall(r'<line[^>]*>', sv):
                if at(m, 'x1') and at(m, 'stroke') not in GRIS: seg.append(((float(at(m,'x1')), float(at(m,'y1'))), (float(at(m,'x2')), float(at(m,'y2')))))
            for m in re.findall(r'<poly(?:line|gon)[^>]*>', sv):
                if at(m, 'stroke', 'none') in GRIS: continue
                P = [tuple(map(float, c.split(','))) for c in at(m, 'points').split()]
                if m.startswith('<polygon'): P.append(P[0])
                seg += list(zip(P, P[1:]))
            for m, t in re.findall(r'<text([^>]*)>(.*?)</text>', sv, re.S):
                t = re.sub('<[^>]*>', '', t)
                if 'transform' in m or not t.strip(): continue
                s = float(at(m, 'font-size', 12)); x, y = float(at(m, 'x')), float(at(m, 'y'))
                w = sum(.3 if c in "il.,;:'’ I|" else .62 for c in t)*s; a = at(m, 'text-anchor', 'start')
                x0 = x - (w/2 if a == 'middle' else w if a == 'end' else 0)
                if x0 < -1 or x0+w > W+1 or y-s*.72 < -1 or y > H+1: print(f'{f} fig {k} : « {t} » coupée par le bord'); tot += 1
                if float(at(m, 'font-weight', '400') if at(m,'font-weight','400').isdigit() else 700) < 700 or re.fullmatch(r'[−\-\d,./%π ]+', t): continue
                l = sum(coupe((x0+1, y-s*.66, x0+w-1, y-1), p, q) for p, q in seg)
                if l > 3: print(f'{f} fig {k} : « {t} » sur un trait ({l:.0f})'); tot += 1
print(tot, 'à regarder')
