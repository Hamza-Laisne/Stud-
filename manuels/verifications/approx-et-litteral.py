"""Contrôle indépendant : valeurs approchées (≈), développements, factorisations, solutions d'équations.
Usage : python3 verifications/approx-et-litteral.py maths/4e"""
import re, sys, glob, math
def ev(t, x=None):
    t = t.replace('{,}', '.').replace('\\,', '').replace('\\left', '').replace('\\right', '').replace('−', '-').replace('°', '')
    if re.search(r'widehat|[A-Z]|\\text|\\ldots', t): return None
    for _ in range(4):
        t = re.sub(r'\\dfrac\{((?:[^{}]|\{[^{}]*\})*)\}\{((?:[^{}]|\{[^{}]*\})*)\}', r'((\1)/(\2))', t); t = re.sub(r'\\sqrt\{([^{}]*)\}', r'math.sqrt(\1)', t)
    t = re.sub(r'\\cos\(([^()]*)\)', r'math.cos(math.radians(\1))', t)
    t = t.replace('\\times', '*').replace('\\div', '/').replace('\\pi', 'PI').replace('^', '**').replace('{', '(').replace('}', ')')
    t = re.sub(r'(\d)\s*(PI|x|\()', r'\1*\2', t); t = re.sub(r'x\s*\(', 'x*(', t)
    try: return float(eval(t.strip(), {'math': math, 'PI': math.pi, 'x': x, 'n': x}))
    except Exception: return None
na = ea = nl = el = ne = ee = 0
for p in sorted(glob.glob(sys.argv[1] + '/*.md')):
    s = open(p, encoding='utf-8').read(); nom = p.split('/')[-1][:2]
    for m in re.findall(r'\$([^$]*\\approx[^$]*)\$', s):
        parts = re.split(r'=|\\approx', m); g, d = ev(parts[-2]), ev(parts[-1])
        if g is None or d is None: continue
        na += 1; dec = len(parts[-1].split('{,}')[1].strip(' °')) if '{,}' in parts[-1] else 0
        if abs(g - d) > .5 * 10 ** -dec + 1e-9 and abs(g - d) > .5 * 10 ** (len(str(int(d))) - 2): ea += 1; print('≈ ?', nom, m, g, d)
    for bl in re.split(r'#### Exercice', s)[1:]:
        if '::: corrige' not in bl: continue
        q, r = bl.split('::: corrige', 1); I = lambda b: re.findall(r'^(\d+)\. (.*)$', b, re.M)
        Q, R = dict(I(q)), dict(I(r))
        for k in Q:
            a, b = Q[k].strip(), R.get(k, '').strip()
            if not (a.startswith('$') and a.endswith('$') and a.count('$') == 2): continue
            a = a[1:-1]
            if a.count('=') == 1 and 'x' in a and 'dfrac' not in a:
                sol = re.findall(r'x = (-?[\d{},]+|-?\\dfrac\{\d+\}\{\d+\})(?=[.$, ]|$)', b)
                g, d = a.split('=')
                if sol and 'quation' in q:
                    v = ev(sol[-1]); G, D = ev(g, v), ev(d, v)
                    if None in (G, D): continue
                    ne += 1
                    if abs(G - D) > 1e-6: ee += 1; print('équation ?', nom, a, b)
            elif 'x' in a and re.search('évelopper|actoriser|éduire', q):
                e = b[1:-1].split('=')[-1] if b.startswith('$') and b.endswith('$') else None
                if not e or ev(a, 1.7) is None or ev(e, 1.7) is None: continue
                nl += 1
                if any(abs(ev(a, v) - ev(e, v)) > 1e-6 for v in (1.7, -2.3, 5)): el += 1; print('littéral ?', nom, a, b)
print(f'{na} valeurs approchées, {ea} à revoir · {nl} calculs littéraux, {el} à revoir · {ne} équations, {ee} à revoir')
