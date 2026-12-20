import sys,os
src=open('/home/user/Stud-/brand/outils/generer-logo.py').read()
src=src[:src.index("FILES = {")]
sys.argv=['x','/tmp/claude-0/s/038128846656/scratchpad/moins/out']
g={'__file__':'/home/user/Stud-/brand/outils/generer-logo.py','__name__':'m'}
exec(src,g)
from fontTools.pens.boundsPen import BoundsPen
contours,to_svg,rect,gs,cm=g['contours'],g['to_svg'],g['rect'],g['gs'],g['cm']
word,tbar,pl,W,ASC,BASE,STEM,BAR=g['word'],g['tbar'],g['pl'],g['W'],g['ASC'],g['BASE'],g['STEM'],g['BAR']
INK,BLUE,YEL,CORAL,WHITE=g['INK'],g['BLUE'],g['YEL'],g['CORAL'],g['WHITE']
# t position
ADV=g['ADVANCE'];TR=g['TRACK'];K=g['KERN']
tx=ADV['s']+TR+K['st']
bp=BoundsPen(gs)
for op,a in contours('t')[1]: getattr(bp,op)(*a)
x0,y0,x1,y1=bp.bounds
by0,by1=BASE-y1,BASE-y0  # svg coords
bp2=BoundsPen(gs)
for op,a in contours('t')[0]: getattr(bp2,op)(*a)
sx0,_,sx1,_=bp2.bounds
L=730*0.62; top=BASE-730
def rr(x,y,w,h,r): return f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{r:.1f}"'
def S(body,vb): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}">{body}</svg>'
VB0=BASE-ASC; H=ASC+18
out={}
def v_detache(ink,bar,plc,bg):
    # bar: rounded, wider, with knockout ring of background colour
    cx=tx+(x0+x1)/2; w=(x1-x0)*1.2; h=BAR*1.05; y=(by0+by1)/2-h/2
    knock=rr(cx-w/2-38,y-38,w+76,h+76,(h+76)/2)+f' fill="{bg}"/>'
    m=rr(cx-w/2,y,w,h,h/2)+f' fill="{bar}"/>'
    return S(f'<path d="{word}" fill="{ink}"/>{knock}{m}<path d="{pl}" fill="{plc}"/>',f'-40 {VB0} {W+80:.0f} {H}')
def v_cadre(ink,mc,plc,bg):
    # minus identical to plus arm, before the word, at plus centre height
    cy=top+L/2; gap=STEM*0.6
    m=f'<path d="{rect(-gap-L,cy-BAR/2,L,BAR)}" fill="{mc}"/>'
    return S(f'{m}<path d="{word}" fill="{ink}"/><path d="{tbar}" fill="{ink}"/><path d="{pl}" fill="{plc}"/>',f'{-gap-L-10:.0f} {VB0} {W+gap+L+20:.0f} {H}')
def v_cadre_ligne(ink,mc,plc,bg):
    # minus and plus both centred on x-height line, plus moved to x-height centre
    xh=530; cy=BASE-xh/2; gap=STEM*1.0
    d_right=W-STEM*0.6-L
    m=f'<path d="{rect(-gap-L*.8,cy-BAR/2,L*.8,BAR)}" fill="{mc}"/>'
    cx=d_right+gap+L*.8/2
    p=rect(cx-STEM/2,cy-L*.8/2,STEM,L*.8)+rect(cx-L*.8/2,cy-BAR/2,L*.8,BAR)
    return S(f'{m}<path d="{word}" fill="{ink}"/><path d="{tbar}" fill="{ink}"/><path d="{p}" fill="{plc}"/>',f'{-gap-L*.8-10:.0f} {VB0} {d_right+gap+L*.8+gap+L*.8+20:.0f} {H}')
def keys(ink,bg,dark=False):
    k1=rr(0,0,420,420,96)+f' fill="{CORAL}"/>'+f'<rect x="100" y="185" width="220" height="50" rx="10" fill="{WHITE}"/>'
    k2=rr(470,0,420,420,96)+f' fill="{BLUE if not dark else YEL}"/>'
    c=WHITE if not dark else INK
    k2+=f'<rect x="570" y="185" width="220" height="50" rx="10" fill="{c}"/><rect x="655" y="100" width="50" height="220" rx="10" fill="{c}"/>'
    return k1+k2
def v_touches(ink,bg,dark=False):
    sc=730/420
    return S(f'<g transform="translate(0 {top}) scale({sc:.3f})">{keys(ink,bg,dark)}</g><g transform="translate({890*sc+180} 0)"><path d="{word}" fill="{ink}"/><path d="{tbar}" fill="{ink}"/></g>',f'-10 {VB0} {890*sc+180+W-STEM*0.6-L+20:.0f} {H}')
def v_fleche(ink,bg,dark=False):
    cy=top+L/2; a=YEL if dark else BLUE
    m=f'<rect x="0" y="{cy-BAR/2}" width="{L}" height="{BAR}" rx="20" fill="{CORAL}"/>'
    ar=f'<path d="M{L+80} {cy} H{L+330} M{L+220} {cy-110} L{L+330} {cy} L{L+220} {cy+110}" stroke="{ink}" stroke-width="70" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
    px=L+420
    p=rect(px+L/2-STEM/2,top,STEM,L)+rect(px,cy-BAR/2,L,BAR)
    sh=px+L+200
    return S(f'{m}{ar}<path d="{p}" fill="{a}"/><g transform="translate({sh} 0)"><path d="{word}" fill="{ink}"/><path d="{tbar}" fill="{ink}"/></g>',f'-10 {VB0} {sh+W-STEM*0.6-L+20:.0f} {H}')
variants=[
 ('Moins détaché','La barre du t sort de la lettre : arrondie, plus longue, séparée du t par un liseré.',lambda g:v_detache(*(([INK,CORAL,BLUE,'#fff'],[WHITE,CORAL,YEL,'#0A0F1F'],[WHITE,YEL,YEL,'#2F5BFF'])[g]))),
 ('− stud +','Un vrai « − » corail devant, le « + » bleu derrière. Même taille, même épaisseur : impossible de le rater.',lambda g:v_cadre(*(([INK,CORAL,BLUE,'#fff'],[WHITE,CORAL,YEL,'#0A0F1F'],[WHITE,CORAL,YEL,'#2F5BFF'])[g]))),
 ('− stud + au milieu','Les deux signes centrés sur la hauteur des lettres, comme une opération.',lambda g:v_cadre_ligne(*(([INK,CORAL,BLUE,'#fff'],[WHITE,CORAL,YEL,'#0A0F1F'],[WHITE,CORAL,YEL,'#2F5BFF'])[g]))),
 ('Touches de calculatrice','Une touche « − » corail et une touche « + » bleue, puis le nom.',lambda g:v_touches((INK,WHITE,WHITE)[g],None,g>0)),
 ('Du − au +','Le moins, une flèche, le plus : le message en un coup d’œil.',lambda g:v_fleche((INK,WHITE,WHITE)[g],None,g>0)),
 ('Sans le moins','On garde seulement le « + », et la barre du t reste noire.',lambda g:S(f'<path d="{word}" fill="{(INK,WHITE,WHITE)[g]}"/><path d="{tbar}" fill="{(INK,WHITE,WHITE)[g]}"/><path d="{pl}" fill="{(BLUE,YEL,YEL)[g]}"/>',f'0 {VB0} {W:.0f} {H}')),
]
import json
cards=[]
for i,(n,d,fn) in enumerate(variants):
    cards.append(dict(n=n,d=d,w=fn(0),k=fn(1),b=fn(2)))
json.dump(cards,open('cards.json','w'))
print('ok',x0,x1,by0,by1,sx0,sx1)
