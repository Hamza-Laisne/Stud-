"""Stud+ · logo « étiquette » (décembre 2026).

Construction :
- « stud+ » en Bricolage Grotesque ExtraBold (la typo des posts), vectorisé, approche +6/1000 ;
- la barre du t est découpée dans la lettre et passe en corail : le « − » ;
- le « + » est celui de la police, agrandi (x1.18) pour peser autant que les lettres ;
- l'étiquette : rectangle arrondi, contour épais, ombre nette décalée en bas à droite, penchée de -3°.

Police : font/BricolageGrotesque-ExtraBold.ttf (SIL OFL).
Usage : python3 -I generer-logo-etiquette.py <dossier_sortie>"""
import os, sys, math
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'sortie')
os.makedirs(OUT, exist_ok=True)
INK, BLUE, YEL, CORAL, WHITE = '#0A0F1F', '#2F5BFF', '#FFC531', '#FF5B4A', '#FFFFFF'

f = TTFont(os.path.join(HERE, 'font', 'BricolageGrotesque-ExtraBold.ttf'))
gs = f.getGlyphSet(); cm = f.getBestCmap()
TRACK, GAP, PSCALE = 6, 46, 1.15

def glyph(ch, x, y=0, k=1.0, cx=0, cy=0):
    """Chemin SVG d'un glyphe (y vers le bas), placé en x ; mise à l'échelle k autour de (cx, cy)."""
    pen = SVGPathPen(gs)
    # coordonnées police (y vers le haut) -> SVG : x' = x + cx + k(u-cx), y' = y - (cy + k(v-cy))
    tp = TransformPen(pen, (k, 0, 0, -k, x + cx - k * cx, y - cy + k * cy))
    gs[cm[ord(ch)]].draw(tp)
    return pen.getCommands()

def bounds(ch):
    bp = BoundsPen(gs); gs[cm[ord(ch)]].draw(bp); return bp.bounds

# Mot
x = 0; word = ''; tx = None
for ch in 'stud':
    if ch == 't': tx = x
    word += glyph(ch, x)
    x += gs[cm[ord(ch)]].width + TRACK
d_right = x - TRACK - gs[cm[ord('d')]].width + bounds('d')[2]
pb = bounds('+'); pcx, pcy = (pb[0] + pb[2]) / 2, (pb[1] + pb[3]) / 2
px = d_right + GAP + (pcx - pb[0]) * PSCALE - pcx      # bord gauche du + agrandi à GAP du d
YC = -264                                              # centre du + : milieu de la hauteur d'x (528/2)
plus = glyph('+', px, YC + pcy, PSCALE, pcx, pcy)
p_right = px + pcx + (pb[2] - pcx) * PSCALE
# Barre du t (zone y 398..528 de la police) : rectangle de découpe
TB = (tx - 10, -528, 380, 130)
dtop = -(bounds('d')[3]); bot = 12                      # haut du d, dépassement des rondes
W = p_right

def word_svg(ink, bar, plc, uid):
    clip = f'<clipPath id="tb{uid}"><rect x="{TB[0]}" y="{TB[1]}" width="{TB[2]}" height="{TB[3]}"/></clipPath>'
    t_only = glyph('t', tx)
    return (f'<defs>{clip}</defs><path d="{word}" fill="{ink}"/>'
            f'<path d="{t_only}" fill="{bar}" clip-path="url(#tb{uid})"/><path d="{plus}" fill="{plc}"/>')

PADX, PADT, PADB, BORDER, RAD, SHADOW, ROT = 230, 150, 175, 56, 150, 95, -3

def sticker(bg, border, shadow, ink, bar, plc, uid, w=None, content=None):
    w = W if w is None else w
    x0, y0 = -PADX, dtop - PADT
    sw, sh = w + 2 * PADX, (bot + PADB) - (dtop - PADT)
    r = ((f'<rect x="{x0 + SHADOW}" y="{y0 + SHADOW}" width="{sw}" height="{sh}" rx="{RAD}" fill="{shadow}"/>' if bg != 'none' else '')
         + f'<rect x="{x0}" y="{y0}" width="{sw}" height="{sh}" rx="{RAD}" fill="{bg}" stroke="{border}" stroke-width="{BORDER}"/>')
    cxs, cys = x0 + sw / 2, y0 + sh / 2
    body = f'<g transform="rotate({ROT} {cxs:.0f} {cys:.0f})">{r}{content or word_svg(ink, bar, plc, uid)}</g>'
    # boîte englobante de l'étiquette tournée (+ ombre + contour)
    m = BORDER / 2 + 4
    pts = [(x0 - m, y0 - m), (x0 + sw + SHADOW + m, y0 - m), (x0 - m, y0 + sh + SHADOW + m), (x0 + sw + SHADOW + m, y0 + sh + SHADOW + m)]
    a = math.radians(ROT); rx = [cxs + (p[0]-cxs)*math.cos(a) - (p[1]-cys)*math.sin(a) for p in pts]; ry = [cys + (p[0]-cxs)*math.sin(a) + (p[1]-cys)*math.cos(a) for p in pts]
    vb = f'{min(rx):.0f} {min(ry):.0f} {max(rx)-min(rx):.0f} {max(ry)-min(ry):.0f}'
    return body, vb

def svg(body, vb, title='Stud+'):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="img" aria-label="{title}">'
            f'<title>{title}</title>{body}</svg>\n')

def logo(*a):
    b, vb = sticker(*a); return svg(b, vb)

FILES = {
    'logo-stud-plus':             logo(YEL, INK, INK, INK, CORAL, BLUE, 'a'),        # fond blanc ou clair
    'logo-stud-plus-fond-sombre': logo(YEL, WHITE, WHITE, INK, CORAL, BLUE, 'b'),    # fond encre
    'logo-stud-plus-blanc':       logo(YEL, INK, INK, INK, CORAL, BLUE, 'c'),        # fond bleu
    'logo-stud-plus-sur-jaune':   logo(WHITE, INK, INK, INK, CORAL, BLUE, 'd'),      # fond jaune
    'logo-stud-plus-sur-corail':  logo(YEL, INK, INK, INK, INK, BLUE, 'e'),          # fond corail
    'logo-stud-plus-encre':       logo(WHITE, INK, INK, INK, INK, INK, 'f'),         # une couleur
    'logo-stud-plus-blanc-uni':   logo('none', WHITE, WHITE, WHITE, WHITE, WHITE, 'g'),  # une couleur, négatif
}
# Version sans étiquette (petits usages : barre du site, documents)
mvb = f'-10 {dtop - 10:.0f} {W + 20:.0f} {bot - dtop + 20:.0f}'
FILES['logo-stud-plus-mot'] = svg(word_svg(INK, CORAL, BLUE, 'h'), mvb)
FILES['logo-stud-plus-mot-blanc'] = svg(word_svg(WHITE, CORAL, YEL, 'i'), mvb)

# Icône « s+ » : petite étiquette sur fond plein (photo de profil, favicon)
sw_ = gs[cm[ord('s')]].width
ipx = bounds('s')[2] + GAP + (pcx - pb[0]) * PSCALE - pcx
iplus = glyph('+', ipx, YC + pcy, PSCALE, pcx, pcy)
iW = ipx + pcx + (pb[2] - pcx) * PSCALE
def icon(bg, st_bg, border, shadow, plc, uid, size=1000, fill=0.74):
    content = f'<path d="{glyph("s", 0)}" fill="{INK}"/><path d="{iplus}" fill="{plc}"/>'
    b, vb = sticker(st_bg, border, shadow, INK, INK, plc, uid, w=iW, content=content)
    vx, vy, vw, vh = map(float, vb.split())
    k = size * fill / max(vw, vh)
    tx_ = (size - vw * k) / 2 - vx * k; ty_ = (size - vh * k) / 2 - vy * k
    return svg(f'<rect width="{size}" height="{size}" fill="{bg}"/><g transform="translate({tx_:.1f} {ty_:.1f}) scale({k:.4f})">{b}</g>', f'0 0 {size} {size}')
FILES['icone-stud-plus'] = icon(BLUE, YEL, INK, INK, BLUE, 'j')
FILES['icone-stud-plus-sombre'] = icon(INK, YEL, WHITE, WHITE, BLUE, 'k')
FILES['icone-stud-plus-blanc'] = icon(WHITE, YEL, INK, INK, BLUE, 'l')

for n, s in FILES.items():
    open(os.path.join(OUT, n + '.svg'), 'w').write(s)
print(len(FILES), 'fichiers dans', OUT)
