"""Exécute les programmes Python du manuel de terminale tels qu'ils sont imprimés et compare aux résultats annoncés."""
import re, glob, os, math, random
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../maths/tle-spe/'); nb = bad = 0
def ck(l, a, b, e=1e-9):
    global nb, bad; nb += 1
    if not (abs(a - b) <= e if isinstance(b, float) else a == b): bad += 1; print('!!!', l, a, b)
def env(n):
    """Tous les programmes complets (sans « ... ») du chapitre, dans l'ordre."""
    g = {}
    for c in re.findall(r'\n```\n(.*?)\n```', open(glob.glob(f'{D}{n:02d}-*.md')[0]).read(), re.S):
        if '...' in c: compile(c, 'x', 'exec'); continue
        exec(c, g)
    return g
random.seed(3)
ck('forêt', env(1)['seuil'](), 14)
g = env(2); ck('héron 0,3', g['heron'](.3), 1.5); ck('héron 0,01', g['heron'](.01), 17 / 12)
g = env(4); a, b = g['dichotomie'](lambda x: x ** 3 + x - 5, 1, 2, .001); ck('dicho', a <= 1.515980 <= b and b - a <= .001, True); ck('newton', g['newton'](1), 2.36); ck('newton 3', g['newton'](3), 2.095, 5e-4)
g = env(6); ck('livret', g['annees'](), 14); ck('briggs', g['briggs'](2, 3), .72, .005)
ck('cos', [round(env(7)['terme'](n), 2) for n in (1, 2, 3)], [.54, .86, .65]); ck('euler', round(env(8)['euler'](100), 2), 2.7)
g = env(9); s, t = g['rectangles'](4); ck('s', s, .635, 5e-4); ck('S', t, .760, 5e-4); s, t = g['rectangles'](500); ck('ampl', t - s, .001); ck('mc', g['monte_carlo'](200000), 1 / 3, .01)
g = env(10); ck('pascal', [g['pascal'](4), sum(g['pascal'](10))], [[1, 4, 6, 4, 1], 1024])
ck('paires', g['paires'](list('ABCD')), [["A", "B"], ["A", "C"], ["A", "D"], ["B", "C"], ["B", "D"], ["C", "D"]]); ck('p20', len(g['paires'](range(20))), 190); ck('trip', len(g['triplets'](range(7))), 35)
g = env(11); ck('galton', sum(g['galton'](1000)), 1000); ck('seuil', g['seuil'](100, .5, .975), 60); ck('cumul', g['cumul'](20, .4, 20), 1.0)
g = env(12); ck('écart type', g['ecart_type']([g['moyenne'](100) for i in range(2000)]), .17, .01)
import contextlib, io
o = io.StringIO()
src = [c for c in re.findall(r'\n```\n(.*?)\n```', open(glob.glob(D + '13-*.md')[0]).read(), re.S)]
g = {}
for c in src:
    if 'def ecart' in c: c = c.replace('s = ...', 's = s + proba(n, p, k)').replace('return ...', 'return n * p * (1 - p) / d ** 2')
    if '...' in c: continue
    with contextlib.redirect_stdout(o): exec(c, g)
ck('écart', g['ecart'](100, .6, 10), .052, 5e-4); ck('borne', g['borne'](100, .6, 10), .24); print('boucle du chapitre 13 : d =', o.getvalue().strip())
f = g['frequence'](4000); print('marche, fréquence :', f); ck('freq < 0,25', f < .25, True)
g = env(14); ck('col', g['colineaires']([1, 2, 3], [2, 4, 5]), False); ck('alignés', [g['alignes']([1, -1, 2], [3, 2, 1], [7, 8, -1]), g['alignes']([1, -1, 2], [3, 2, 1], [5, 5, 1])], [True, False])
g = env(15); ck('scal', g['scalaire']([1, 2, -1], [3, 0, 2]), 1); ck('rect', g['rectangle']([1, 2, 0], [3, 3, 2], [2, 4, -2]), True); ck('cos', g['mystere']([0, 0, 0], [1, 0, 0], [1, 1, 1]), 1 / math.sqrt(3))
t = open(glob.glob(D + '16-*.md')[0]).read(); c = [c for c in re.findall(r'\n```\n(.*?)\n```', t, re.S) if 'def intersection' in c][0]
l = 'return [A[0] + t * u[0], A[1] + t * u[1], A[2] + t * u[2]]'; assert l in t
g = {}; exec(c.replace('return [...]', l), g); ck('inter', g['intersection']([1, 2, 0], [1, -1, 3], [2, 1, 1, -8]), [2.0, 1.0, 3.0]); ck('proj', g['intersection']([5, 1, 4], [2, -1, 2], [2, -1, 2, -8]), [3.0, 2.0, 2.0])
print(nb, 'contrôles,', bad, 'écart(s)')
