"""Remplace la n-ième figure SVG d’un chapitre : python3 outils/refig.py fiche.md n "expression figures.py"."""
import re, sys, os
sys.path.insert(0, os.path.dirname(__file__))
import figures, figpc
f, k, e = sys.argv[1], int(sys.argv[2]), sys.argv[3]; s = open(f).read(); m = list(re.finditer(r'<figure class="fig">.*?</figure>', s, re.S))[k - 1]
n = eval(e, dict(vars(figures), **vars(figpc))); n = n if n.startswith('<figure') else f'<figure class="fig">{n}</figure>'
open(f, 'w').write(s[:m.start()] + n + s[m.end():]); print('figure', k, 'remplacée ; avant :', s[max(0, m.start() - 90):m.start()].strip()[-80:])
