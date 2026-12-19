"""Génère les propositions de logo Stud+ en SVG (lettres vectorisées depuis Bricolage Grotesque 800).
Usage : python3 -I gen.py <dossier_sortie>"""
import sys, os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

HERE = os.path.dirname(os.path.abspath(__file__))
# Police : Bricolage Grotesque 800 (OFL), à télécharger dans font/brico800.ttf depuis Google Fonts.
OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)
f = TTFont(os.path.join(HERE, 'font', 'brico800.ttf'))
gs = f.getGlyphSet(); cmap = f.getBestCmap()
CAP = 660

def glyph(ch, x):
    pen = SVGPathPen(gs)
    # police : y vers le haut, ligne de base 0  ->  SVG : y vers le bas, ligne de base CAP
    gs[cmap[ord(ch)]].draw(TransformPen(pen, (1, 0, 0, -1, x, CAP)))
    return pen.getCommands()

def rrect(x, y, w, h, r):
    return f'M{x+r} {y}H{x+w-r}Q{x+w} {y} {x+w} {y+r}V{y+h-r}Q{x+w} {y+h} {x+w-r} {y+h}H{x+r}Q{x} {y+h} {x} {y+h-r}V{y+r}Q{x} {y} {x+r} {y}Z'

# --- Construction -------------------------------------------------------------
S_x = 0
T_x = 610            # le T commence juste après le S
T_w, BAR_h, STEM_w = 470, 150, 166
U_x = T_x + T_w + 4 - 37
D_x = U_x + 627 - 22
word_right = D_x + 596

S = glyph('S', S_x)
U = glyph('U', U_x)
D = glyph('D', D_x)
stem = rrect(T_x + (T_w - STEM_w) / 2, BAR_h - 30, STEM_w, CAP - BAR_h + 30, 6)
bar = rrect(T_x, 0, T_w, BAR_h, 26)

PL = 380                      # taille du « + »
cx, cy = word_right + 175, 10  # centre du « + », en exposant
a = PL * 0.34
plus = (rrect(cx - a / 2, cy - PL / 2, a, PL, 28) + rrect(cx - PL / 2, cy - a / 2, PL, a, 28))
PLUS_T = f'rotate(12 {cx} {cy})'
BAR_T = f'rotate(-4 {T_x + T_w/2} {BAR_h/2})'

def word_paths(c_word, c_bar, c_plus):
    return (f'<path d="{S}{stem}{U}{D}" fill="{c_word}"/>'
            f'<path d="{bar}" fill="{c_bar}" transform="{BAR_T}"/>'
            f'<path d="{plus}" fill="{c_plus}" transform="{PLUS_T}"/>')

def svg(body, vb, title='Stud+'):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="{vb}" role="img" aria-label="{title}">'
            f'<title>{title}</title>{body}</svg>\n')

# Couleurs
BLUE, BLUE_D, CORAL, CORAL_D, YEL, YEL_D, INK, WHITE = '#2F5BFF', '#1A37B5', '#FF5B4A', '#B3261E', '#FFC531', '#C08F00', '#0A0F1F', '#FFFFFF'

def extrude(word_c, bar_c, plus_c, depth=56, step=4, dx=1, dy=1):
    """Relief : copies décalées (couleur sombre), puis la face."""
    layers = []
    for i in range(depth, 0, -step):
        layers.append(f'<g transform="translate({i*dx} {i*dy})">{word_paths(word_c, bar_c, plus_c)}</g>')
    return ''.join(layers)

VB_FLAT = f'-40 -260 {word_right + 420} 1000'

# A · L'élan 3D : penché + relief (fidèle au dessin d'origine)
SK = 'skewX(-10)'
def A(face, side, bar_side=CORAL_D, plus_side=YEL_D, face_bar=CORAL, face_plus=YEL):
    return (f'<g transform="translate(140 0) {SK}">'
            + extrude(side, bar_side, plus_side)
            + word_paths(face, face_bar, face_plus) + '</g>')
VB_A = f'-40 -260 {word_right + 520} 1060'

# B · Pop : à plat, ombre pleine décalée
def B(face, shadow, face_bar=CORAL, face_plus=YEL):
    return (f'<g transform="translate(44 44)">{word_paths(shadow, shadow, shadow)}</g>'
            + word_paths(face, face_bar, face_plus))
VB_B = f'-40 -260 {word_right + 460} 1040'

files = {
    'A-elan-clair.svg': svg(A(BLUE, BLUE_D), VB_A),
    'A-elan-sombre.svg': svg(A(WHITE, '#7C98FF'), VB_A),
    'A-elan-sur-bleu.svg': svg(A(WHITE, INK), VB_A),
    'B-pop-clair.svg': svg(B(BLUE, INK), VB_B),
    'B-pop-sombre.svg': svg(B(WHITE, BLUE), VB_B),
    'B-pop-sur-bleu.svg': svg(B(WHITE, INK), VB_B),
    'P-plat-clair.svg': svg(word_paths(BLUE, CORAL, YEL), VB_FLAT),
    'P-plat-sombre.svg': svg(word_paths(WHITE, CORAL, YEL), VB_FLAT),
}

# Icônes (photo de profil) : le S et le « + », sur fond bleu, dans un carré (rogné en cercle par Instagram)
S_only = glyph('S', 0)
ip = 300; icx, icy = 700, 150; ia = ip * 0.34
iplus = rrect(icx - ia/2, icy - ip/2, ia, ip, 24) + rrect(icx - ip/2, icy - ia/2, ip, ia, 24)
ibar = rrect(-10, -150, 470, 120, 24)
def icon(bg, face, side, relief=True, skew=True):
    inner = ''
    def one(c_s, c_b, c_p):
        return (f'<path d="{S_only}" fill="{c_s}"/><path d="{iplus}" fill="{c_p}" transform="rotate(12 {icx} {icy})"/>')
    if relief:
        for i in range(48, 0, -4):
            inner += f'<g transform="translate({i} {i})">{one(side, side, YEL_D)}</g>'
    else:
        inner += f'<g transform="translate(36 36)">{one(side, side, side)}</g>'
    inner += one(face, CORAL, YEL)
    tr = 'skewX(-10)' if skew else ''
    return svg(f'<rect width="1000" height="1000" fill="{bg}"/><g transform="translate(250 250) scale(0.78) translate(60 120) {tr}">{inner}</g>', '0 0 1000 1000', 'Stud+')
files['A-icone.svg'] = icon(BLUE, WHITE, INK)
files['B-icone.svg'] = icon(BLUE, WHITE, INK, relief=False, skew=False)

for n, s in files.items():
    open(os.path.join(OUT, n), 'w').write(s)
print('\n'.join(files))

# ---------------------------------------------------------------------------
# A+ · L'élan 3D, effet bulle : lettres gonflées (trait rond), contour, relief doux, reflet
def bubble(face, outline, side, side2, bar=(CORAL, '#8F1D16', '#B3261E'), plu=(YEL, '#8A6400', '#C08F00'), glow=True, uid='a', gloss=True, shapes=None):
    shapes = shapes or [  # (d, transform, face, outline, side)
        (S, '', face, outline, side), (stem, '', face, outline, side),
        (bar_d := globals()['bar'], BAR_T, bar[0], bar[1], bar[2]),
        (U, '', face, outline, side), (D, '', face, outline, side),
        (plus, PLUS_T, plu[0], plu[1], plu[2]),
    ]
    INF, OUT = 56, 96          # gonflement, contour (largeurs de trait)
    defs = (f'<defs><linearGradient id="gl{uid}" x1="0" y1="0" x2="0" y2="1">'
            f'<stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".38" stop-color="#fff" stop-opacity=".12"/>'
            f'<stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>'
            f'<linearGradient id="sd{uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{side}"/><stop offset="1" stop-color="{side2}"/></linearGradient>'
            f'<filter id="bl{uid}" x="-20%" y="-20%" width="140%" height="160%"><feGaussianBlur stdDeviation="26"/></filter></defs>')
    ids = []
    for k, (d, t, *_r) in enumerate(shapes):
        defs_shape = f'<path id="{uid}{k}" d="{d}"' + (f' transform="{t}"' if t else '') + '/>'
        ids.append(defs_shape)
    defs = defs.replace('</defs>', ''.join(ids) + '</defs>')
    def P(k, fill, stroke, w):
        return f'<use href="#{uid}{k}" fill="{fill}" stroke="{stroke}" stroke-width="{w}" stroke-linejoin="round"/>'
    out = defs
    n = range(len(shapes))
    if glow:  # ombre portée douce
        out += f'<g filter="url(#bl{uid})" opacity=".28" transform="translate(70 90)">' + ''.join(P(k, INK, INK, OUT) for k in n) + '</g>'
    # relief : contour sombre, puis côtés ; une couche « relief » est définie une fois et répétée
    outline_layer = ''.join(P(k, shapes[k][3], shapes[k][3], OUT) for k in n)
    side_layer = ''.join(P(k, shapes[k][4], shapes[k][4], INF) for k in n)
    out = out.replace('</defs>', f'<g id="o{uid}">{outline_layer}</g><g id="s{uid}">{side_layer}</g></defs>')
    for i in range(60, 0, -3):
        out += f'<use href="#o{uid}" transform="translate({i*0.8:g} {i})"/>'
    for i in range(56, 0, -3):
        out += f'<use href="#s{uid}" transform="translate({i*0.8:g} {i})"/>'
    # faces, lettre par lettre (chaque lettre garde son contour sur la précédente)
    for k in n:
        out += P(k, shapes[k][3], shapes[k][3], OUT) + P(k, shapes[k][2], shapes[k][2], INF)
        if gloss: out += f'<use href="#{uid}{k}" fill="url(#gl{uid})"/>'
    return f'<g transform="translate(150 0) {SK}">{out}</g>'

VB_AB = f'-30 -260 {word_right + 800} 1170'
files2 = {
    'AB-bulle-clair.svg': svg(bubble(BLUE, '#14298A', '#1E3FC4', '#142C8C'), VB_AB),
    'AB-bulle-sombre.svg': svg(bubble(WHITE, '#0A0F1F', '#7C98FF', '#4F6FE0', uid='b'), VB_AB),
    'AB-bulle-sur-bleu.svg': svg(bubble(WHITE, '#0A0F1F', '#C9D5FF', '#9AAEFF', uid='c'), VB_AB),
    'AB-bulle-encre.svg': svg(bubble(INK, INK, INK, INK, bar=(INK, INK, INK), plu=(INK, INK, INK), glow=False, gloss=False, uid='d'), VB_AB),
}
for n, s in files2.items():
    open(os.path.join(OUT, n), 'w').write(s)
print('\n'.join(files2))

# Icône : le S bulle et son « + », sur fond bleu (photo de profil, favicon)
iS = glyph('S', 0)
ipl, icx2, icy2 = 300, 690, 40
ia2 = ipl * 0.34
iplus2 = rrect(icx2 - ia2/2, icy2 - ipl/2, ia2, ipl, 26) + rrect(icx2 - ipl/2, icy2 - ia2/2, ipl, ia2, 26)
ish = [(iS, '', WHITE, INK, '#C9D5FF'), (iplus2, f'rotate(12 {icx2} {icy2})', YEL, '#8A6400', '#C08F00')]
ic = bubble(WHITE, INK, '#C9D5FF', '#9AAEFF', uid='i', shapes=ish)
for name, bg in (('AB-icone-bleu.svg', BLUE), ('AB-icone-sombre.svg', INK)):
    open(os.path.join(OUT, name), 'w').write(svg(f'<rect width="1000" height="1000" fill="{bg}"/><g transform="translate(140 300) scale(0.72)">{ic}</g>', '0 0 1000 1000'))
