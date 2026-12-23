"""Remplace dans une fiche les balises, sur place :
[[fig: expression Python utilisant figures.py]]      → dessin SVG
[[serie: type | nb | graine | par | titre | consigne]] → série d'entraînement calculée
Usage : python3 manuels/outils/completer.py fiche.md …"""
import re, sys, os
sys.path.insert(0, os.path.dirname(__file__))
import figures, figpc, figsuj, series, series1re, seriestle
for p in sys.argv[1:]:
    s = open(p, encoding='utf-8').read()
    s = re.sub(r'\[\[fig: (.*?)\]\]\n', lambda m: eval(m[1].replace('\n', ' '), {**vars(figures), **vars(figpc), **vars(figsuj)}) + '\n\n', s, flags=re.S)
    def ser(m):
        t, nb, g, par, ti, co = [x.strip() for x in m[1].split('|', 5)]
        return series.serie(t, int(nb), int(g), par=int(par), titre=ti).replace('Calculer :', co)
    s = re.sub(r'\[\[serie: (.*?)\]\]', ser, s)
    assert '[[fig' not in s and '[[serie' not in s, 'balise restante dans ' + p
    open(p, 'w', encoding='utf-8').write(s)
