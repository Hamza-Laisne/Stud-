"""Planche de contrôle : chaque figure à côté du titre et du texte qui l'entoure. planche-figures.py maths/1re-spe sortie.html"""
import re, glob, sys, html
o = ['<!doctype html><meta charset=utf8><style>body{font:11px Arial;width:1500px;columns:4}div{break-inside:avoid;border:1px solid #999;margin:0 0 8px;padding:5px}svg{max-width:330px!important;width:auto;height:auto;max-height:330px}b{color:#c00}</style>']; n = 0
net = lambda t: html.escape(re.sub(r'<[^>]*>', '', re.sub(r'<svg.*?</svg>', '', t, flags=re.S)))
for f in sorted(glob.glob(sys.argv[1] + '/*.md')):
    s = open(f).read()
    for m in re.finditer(r'<figure class="fig">.*?</figure>', s, re.S):
        t = re.findall(r'\n#{3,4} (.*)', s[:m.start()])[-1]; av = net(s[:m.start()])[-230:]; ap = net(s[m.end():m.end() + 9000])[:170]; n += 1
        o.append(f'<div><b>{f[-60:].split("/")[-1][:2]} {"CORRIGÉ" if s[:m.start()].count("::: corrige") > s[:m.start()].count("#### Exercice") - 1 and "Exercice" in t else ""} {html.escape(t)}</b><br>{av}{m[0]}{ap}</div>')
open(sys.argv[2], 'w').write('\n'.join(o)); print(n, 'figures')
