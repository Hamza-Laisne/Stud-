"""Exercices dont l'énoncé commence directement par une question numérotée, une figure ou un tableau
(donc sans phrase de consigne), et énoncés qui parlent d'une figure absente."""
import re,sys
for f in sys.argv[1:]:
    t=open(f).read(); t=t[t.find('## Exercices'):]
    for n,b in enumerate(re.split(r'^#### Exercice',t,flags=re.M)[1:],1):
        ti,_,c=b.partition('\n'); e=c.split('::: corrige')[0].strip()
        fig='<svg' in e or '```' in e or '::: ' in e
        if re.match(r'1\. |\||<|```|:::',e): print(f'{f[6:]} [{n}]{ti} SANS CONSIGNE :: {e.splitlines()[0][:110]}')
        if re.search(r'figure|schéma|graphique|diagramme|dessin|programme suivant|tableau',e,re.I) and not fig and '|' not in e:
            m=re.search(r'[^.\n]*(figure|schéma|graphique|diagramme|dessin|programme suivant|tableau)[^.\n]*',e,re.I)
            print(f'{f[6:]} [{n}]{ti} FIGURE ? :: {m.group(0).strip()[:150]}')
