# Met à jour la liste des chapitres dans index.html. python3 plateforme/page.py
import pathlib, re
R = pathlib.Path(__file__).resolve().parent; s = (R / 'index.html').read_text()
s = re.sub(r'<script src="chapitres/[^\n]*\n', '', s)
l = ''.join(f'<script src="chapitres/{f.name}"></script>\n' for f in sorted((R / 'chapitres').glob('*.js')))
(R / 'index.html').write_text(s.replace('<script src="app.js">', l + '<script src="app.js">'))
