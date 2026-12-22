"""Vérifie toutes les chaînes d'égalités purement numériques d'un fichier de chapitre.
Usage : python3 manuels/verifications/egalites.py fichier.md ..."""
import re, sys
from fractions import Fraction as F

def num(expr):
    e = expr.strip()
    e = re.sub(r'\\[dt]?frac\{([^{}]+)\}\{([^{}]+)\}', r'((\1)/(\2))', e)
    e = e.replace('{,}', '.').replace('\\,', '').replace('\\times', '*').replace('\\div', '/')
    e = e.replace('\\left', '').replace('\\right', '').replace('−', '-').replace(' ', '')
    if not e or not re.fullmatch(r'[0-9.+\-*/()]+', e) or not re.search(r'\d', e): return None
    if re.search(r'\d\.\d+\.\d', e): return None
    e = re.sub(r'(\d+\.?\d*)', r'F("\1")', e)
    try: return eval(e, {'F': F})
    except Exception: return None

def verifier(chemin):
    txt = open(chemin, encoding='utf-8').read()
    # « $\dfrac{2}{5} = 40$ % » : la dernière valeur est un pourcentage
    txt = re.sub(r'(=\s*)\+?(-?\d[\d\\,]*(?:\{,\}[\d\\,]+)?)\$ ?%', r'\1(\2)/100$', txt)
    maths = re.findall(r'\$\$(.+?)\$\$|\$([^$]+)\$', txt, re.S)
    n = err = 0
    for a, b in maths:
        m = a or b
        for morceau in re.split(r'\\quad|\\qquad|;|\\text\{[^}]*\}|\\Rightarrow|\\approx|<|>|\\neq|\\geqslant|\\leqslant', m):
            parts = morceau.split('=')
            if len(parts) < 2: continue
            vals = [num(p) for p in parts]
            connus = [(p, v) for p, v in zip(parts, vals) if v is not None]
            for (p1, v1), (p2, v2) in zip(connus, connus[1:]):
                n += 1
                if v1 != v2:
                    err += 1; print(f'  ✗ {chemin.split("/")[-1]} : {p1.strip()} = {p2.strip()}   ({float(v1):g} ≠ {float(v2):g})')
    return n, err

tot = terr = 0
for c in sys.argv[1:]:
    n, e = verifier(c); tot += n; terr += e
print(f'{tot} égalités vérifiées, {terr} erreur(s).')
