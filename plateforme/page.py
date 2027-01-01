# Met à jour sommaire.js : la liste des chapitres, lue par l'accueil. python3 plateforme/page.py
import json, pathlib, subprocess
R = pathlib.Path(__file__).resolve().parent
js = "const fs=require('fs');console.log(JSON.stringify(fs.readdirSync('chapitres').filter(f=>f.endsWith('.js')).sort().map(f=>{const c=require('./chapitres/'+f);return{f:f.slice(0,-3),id:c.id,matiere:c.matiere,niveau:c.niveau,titre:c.titre,intro:c.intro,nb:c.nb}})))"
L = json.loads(subprocess.run(['node', '-e', js], cwd=R, capture_output=True, text=True, check=True).stdout)
(R / 'sommaire.js').write_text('// Fabriqué par page.py\nconst SOMMAIRE = [\n' + ''.join('  ' + json.dumps(c, ensure_ascii=False) + ',\n' for c in L) + '];\n')
print(len(L), 'chapitres')
