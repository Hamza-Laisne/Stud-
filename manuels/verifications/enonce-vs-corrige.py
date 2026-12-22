#!/usr/bin/env python3
"""Résout chaque question calculable À PARTIR DE L'ÉNONCÉ, puis compare avec la réponse du corrigé.
Usage : python3 verifications/enonce-vs-corrige.py [-r] fichiers.md   (-r : affiche ce qui reste à relire à la main)"""
import re, sys
from sympy import sympify, simplify, expand, Eq, solve, Symbol, N, S
TAG = re.compile(r'</?[a-zA-Z][^<>]*>')
def conv(t):
    """LaTeX simple -> expression sympy, ou None"""
    t = t.strip().rstrip('.;:')
    t = t.replace('\\left','').replace('\\right','').replace('\\,','').replace('{,}','.').replace('\\ ','').replace('\\;','')
    t = re.sub(r'(?<=\d),(?=\d)', '.', t)
    for _ in range(4):
        t = re.sub(r'\\d?frac\{([^{}]*)\}\{([^{}]*)\}', r'((\1)/(\2))', t)
        t = re.sub(r'\\sqrt\{([^{}]*)\}', r'sqrt(\1)', t)
        t = re.sub(r'\^\{([^{}]*)\}', r'**(\1)', t)
    t = re.sub(r'\^(\w)', r'**\1', t)
    t = t.replace('\\times','*').replace('\\div','/').replace('\\cdot','*').replace('[','(').replace(']',')').replace('\\pi','pi').replace('\\%','')
    if '\\' in t or '{' in t or '<' in t or '>' in t: return None
    t = t.replace(' ','')
    f = []
    t = re.sub(r'sqrt', '@', t); t = re.sub(r'pi', '#', t)
    if re.search(r'[A-Z=;,:?…]|\.\.\.', t) or not t: return None
    if re.search(r'[a-z]{2,}', t): return None if re.search(r'[a-z]{3,}', t) else conv2(t)
    return conv2(t)
def conv2(t):
    t = re.sub(r'(?<=[\d)a-z#])(?=[a-z(#@])', '*', t)
    t = re.sub(r'(?<=\))(?=\d)', '*', t)
    t = t.replace('@','sqrt').replace('#','pi').replace('sqrt*(','sqrt(')
    try: return sympify(t, rational=True, locals={c:Symbol(c) for c in 'abcdefghijklmnopqrstuvwxyzESINQO'})
    except Exception: return None
def items(bloc):
    out, cur, pref = {}, None, None
    for l in bloc.split('\n'):
        m = re.match(r'(\d+)\. (.*)', l); s = re.match(r'   ?(?:-|[a-z]\.|\d+\.) (.*)', l)
        if m: cur = m.group(1); out[cur] = m.group(2)
        elif cur: out[cur] += '\n' + l.strip()
    return out
def maths(t): return re.findall(r'\$\$?(.+?)\$\$?', TAG.sub('', t), re.S)
def egal(a, b):
    try:
        d = simplify(a - b)
        if d == 0: return True
        if d.is_number and abs(N(d)) < 1e-9: return True
        return False
    except Exception: return None
def main(a):
    reste = '-r' in a; a = [x for x in a if x != '-r']; T = V = K = 0
    for f in a:
        src = re.sub(r'<svg.*?</svg>', '', open(f).read(), flags=re.S)
        ch = f.split('maths/')[-1].split('-')[0]; ok = tot = 0; laisse = []
        for i, ex in enumerate(re.split(r'^#### Exercice', src, flags=re.M)[1:], 1):
            p = re.split(r'^::: corrige.*$', ex, flags=re.M)
            if len(p) < 2: print('SANS CORRIGÉ', ch, i); continue
            en, co = items(p[0]), items(p[1].split('\n:::')[0]); man = []
            if en and co and set(en) != set(co): print(f'  NUMÉROTATION {ch} ex.{i} énoncé {sorted(en,key=int)} corrigé {sorted(co,key=int)}')
            for k in en:
                tot += 1; m = maths(en[k]); r = maths(co.get(k, ''))
                nu = re.sub(r'\$.+?\$', '', TAG.sub('', en[k])).strip(' .;:*')
                if len(m) != 1 or len(nu) > 3 or not r: man.append(k); continue
                q = re.sub(r'^\s*[A-Z]\s*=\s*', '', m[0]); e = conv(q)
                if e is not None and (not re.search(r'[+\-*:]|\\times|\\div|\\d?frac|\^|sqrt|\(', q.lstrip('-')) or re.search(r'\b[fgh]\\?(left)?\(', q)):
                    man.append(k)
                elif e is not None:
                    # réponse : le dernier membre de la dernière égalité, ou le premier si unique
                    cand = [conv(x) for g in r for x in re.split(r'=|\\approx|\\text\{[^}]*\}', g)]
                    cand = [c for c in cand if c is not None]
                    if not cand: man.append(k); continue
                    c0 = [conv(x) for x in re.split(r'=', r[0])]; c0 = [c for c in c0 if c is not None]
                    if any(egal(e, c) for c in ([c0[-1]] if c0 else []) + [cand[-1]]):
                        ok += 1
                    else:
                        man.append(k); print(f'  ÉCART {ch} ex.{i} q.{k} : {m[0]}  →  {N(e) if e.is_number else e}  |  corrigé : {" ; ".join(r)[:150]}')
                elif q.count('=') == 1 and re.search(r'[a-z]', re.sub(r'\\[a-z]+', '', q)):
                    g, d = map(conv, q.split('='))
                    if g is None or d is None: man.append(k); continue
                    v = list((g - d).free_symbols)
                    if len(v) != 1: man.append(k); continue
                    try: sol = solve(Eq(g, d), v[0])
                    except Exception: man.append(k); continue
                    vals = []
                    for x in ' = '.join(r).replace('\\quad',' = ').split('='):
                        c = conv(re.sub(r'\b[a-z]$', '', x.strip()))
                        if c is not None and c.is_number: vals.append(c)
                    if sol and all(any(egal(s, c) for c in vals) for s in sol): ok += 1
                    else: man.append(k); print(f'  ÉQUATION À VOIR {ch} ex.{i} q.{k} : {q} → {sol} | {" ; ".join(r)[:150]}')
                else: man.append(k)
            if not en: man = ['tout']
            if man: laisse.append(f'{i}:{",".join(man)}')
        print(f'{f.split("maths/")[-1]} : {ok}/{tot} questions résolues par programme depuis l’énoncé et identiques au corrigé'); T += tot; V += ok
        if reste: print('   à la main →', ' '.join(laisse))
    print(f'TOTAL {V}/{T}')
main(sys.argv[1:])
