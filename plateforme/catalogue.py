# Fabrique catalogue.js : la liste des chapitres, lue dans les manuels. python3 plateforme/catalogue.py
import json, pathlib, re
R = pathlib.Path(__file__).resolve().parent; out = {}
for m in ('maths', 'physique-chimie'):
    out[m] = {}
    for d, nom in (('6e', '6e'), ('5e', '5e'), ('4e', '4e'), ('3e', '3e'), ('2de', '2de'), ('1re-spe', '1re'), ('tle-spe', 'Terminale')):
        L = []
        for f in sorted((R.parent / 'manuels' / m / d).glob('*.md')):
            t = f.read_text(encoding='utf-8')[:900]; a = re.search(r'^titre: (.+)$', t, re.M); b = re.search(r'^numero: (\d+)', t, re.M)
            if a and b: L.append((int(b[1]), a[1].strip()))
        out[m][nom] = [t for _, t in sorted(L)]
(R / 'catalogue.js').write_text('// Fabriqué par catalogue.py à partir des manuels\nconst CATALOGUE = ' + json.dumps(out, ensure_ascii=False, indent=1) + ';\n', encoding='utf-8')
print({m: {n: len(l) for n, l in v.items()} for m, v in out.items()})
