"""Stud+ · logo « stud+ » (Sora Bold), décembre 2026.

Construction :
- lettres Sora Bold vectorisées, approche resserrée (-18 unités sur 1000) ;
- la barre du t est une forme séparée dans la police : elle porte le « − » corail de l'idée d'origine ;
- le « + » est dessiné comme une lettre de la police : fût vertical = fût du t (149), barre = barre du t (117),
  hauteur = 0,62 x hauteur du d, aligné en haut du d, écart = 0,6 x fût.

Police : Sora Bold (SIL Open Font License), dans font/Sora.ttf.
Usage : python3 -I generer-logo.py <dossier_sortie>"""
import os, sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.recordingPen import DecomposingRecordingPen

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'sortie')
os.makedirs(OUT, exist_ok=True)
INK, BLUE, YEL, CORAL, WHITE = '#0A0F1F', '#2F5BFF', '#FFC531', '#FF5B4A', '#FFFFFF'

f = TTFont(os.path.join(HERE, 'font', 'Sora.ttf'))
gs = f.getGlyphSet(); cm = f.getBestCmap()
BASE = 1000

def contours(ch):
    """Contours d'un glyphe, un par forme fermée."""
    rec = DecomposingRecordingPen(gs); gs[cm[ord(ch)]].draw(rec)
    out, cur = [], []
    for op, args in rec.value:
        cur.append((op, args))
        if op in ('closePath', 'endPath'):
            out.append(cur); cur = []
    return out

def to_svg(cmds, x):
    pen = SVGPathPen(gs); tp = TransformPen(pen, (1, 0, 0, -1, x, BASE))
    for op, args in cmds: getattr(tp, op)(*args)
    return pen.getCommands()

def rect(x, y, w, h):
    return f'M{x:.1f} {y:.1f}h{w:.1f}v{h:.1f}h{-w:.1f}Z'

TRACK = -18
KERN = {'st': 4, 'tu': -2}
ADVANCE = {c: gs[cm[ord(c)]].width for c in 'stud'}
STEM, BAR = 149, 117          # épaisseurs du t (fût, barre)

def build(text='stud', plus_h=0.62, gap=0.6):
    x = 0; prev = None; word = ''; tbar = ''
    for ch in text:
        if prev: x += KERN.get(prev + ch, 0)
        cs = contours(ch)
        if ch == 't':
            word += to_svg(cs[0], x); tbar = to_svg(cs[1], x)
        else:
            word += ''.join(to_svg(c, x) for c in cs)
        x += ADVANCE[ch] + TRACK; prev = ch
    d_right = x - TRACK - ADVANCE['d'] + 631
    asc = 730
    L = asc * plus_h
    cx = d_right + STEM * gap + L / 2
    top = BASE - asc
    cy = top + L / 2
    pl = rect(cx - STEM / 2, top, STEM, L) + rect(cx - L / 2, cy - BAR / 2, L, BAR)
    return word, tbar, pl, cx + L / 2, asc

word, tbar, pl, W, ASC = build()
VB = f'0 {BASE - ASC} {W:.0f} {ASC + 18}'   # boîte serrée (18 = dépassement des rondes sous la ligne)

def svg(body, vb=VB, title='Stud+'):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="img" aria-label="{title}">'
            f'<title>{title}</title>{body}</svg>\n')

def logo(word_c, bar_c, plus_c):
    return svg(f'<path d="{word}" fill="{word_c}"/><path d="{tbar}" fill="{bar_c}"/><path d="{pl}" fill="{plus_c}"/>')

FILES = {
    'logo-stud-plus': logo(INK, CORAL, BLUE),                 # fond blanc ou papier
    'logo-stud-plus-fond-sombre': logo(WHITE, CORAL, YEL),    # fond encre
    'logo-stud-plus-blanc': logo(WHITE, WHITE, YEL),          # fond bleu
    'logo-stud-plus-sur-jaune': logo(INK, INK, BLUE),         # fond jaune
    'logo-stud-plus-sur-corail': logo(INK, INK, WHITE),       # fond corail
    'logo-stud-plus-encre': logo(INK, INK, INK),              # une couleur (impression, tampon)
    'logo-stud-plus-blanc-uni': logo(WHITE, WHITE, WHITE),    # une couleur, en négatif
    'variante-pure': logo(INK, INK, BLUE),
    'variante-bleue': logo(INK, BLUE, BLUE),
}

# Icône « s+ » (photo de profil, favicon) : même s, même « + »
s_path = ''.join(to_svg(c, 0) for c in contours('s'))
Lm = 730 * 0.62
cxm = 525 + STEM * 0.5 + Lm / 2
topm = BASE - 730 + 60       # « + » un peu plus bas qu'en exposant pur : équilibre avec le s seul
plm = rect(cxm - STEM/2, topm, STEM, Lm) + rect(cxm - Lm/2, topm + Lm/2 - BAR/2, Lm, BAR)
mono_w, mono_top, mono_bot = cxm + Lm / 2, topm, BASE + 17

def icon(bg, s_c, p_c, size=1000, fill=0.56):
    h = mono_bot - mono_top
    k = size * fill / mono_w
    tx = (size - mono_w * k) / 2 - 28 * k
    ty = (size - h * k) / 2 - mono_top * k
    return svg(f'<rect width="{size}" height="{size}" fill="{bg}"/><g transform="translate({tx:.1f} {ty:.1f}) scale({k:.4f})">'
               f'<path d="{s_path}" fill="{s_c}"/><path d="{plm}" fill="{p_c}"/></g>', f'0 0 {size} {size}')

FILES['icone-stud-plus'] = icon(BLUE, WHITE, YEL)
FILES['icone-stud-plus-sombre'] = icon(INK, WHITE, YEL)
FILES['icone-stud-plus-blanc'] = icon(WHITE, INK, BLUE)

for n, s in FILES.items():
    open(os.path.join(OUT, n + '.svg'), 'w').write(s)
print(len(FILES), 'fichiers dans', OUT)
