import re, sys, json
sys.path.insert(0,'/home/user/Stud-/manuels/outils'); import figures
OUT='/home/user/Stud-/manuels/maths/1re-annales/'
CH={1:'suites numériques',2:'suites arithmétiques',3:'suites géométriques',4:'fonctions du second degré',5:'équations du second degré',6:'nombre dérivé et tangente',7:'fonction dérivée',8:'variations et optimisation',9:'fonction exponentielle',10:'trigonométrie',11:'produit scalaire',12:'géométrie repérée',13:'probabilités conditionnelles',14:'variables aléatoires',16:'algorithmique et Python'}
def m1(s):
    s=re.sub(r'(?<=\d),(?=\d)','{,}',s); s=re.sub(r'(?<=\d) (?=\d{3}(?!\d))',r'\\,',s); s=re.sub(r'\s*;\s*',r' \\,;\\, ',s)
    s=s.replace('<=',r'\leqslant').replace('>=',r'\geqslant').replace('*',r'\times '); s=re.sub(r'\\f(?=\{)',r'\\dfrac',s); s=re.sub(r'\\v(?=\{)',r'\\overrightarrow',s)
    s=re.sub(r'\\e(?![A-Za-z])',r'\\mathrm{e}',s); s=re.sub(r'\\R(?![A-Za-z])',r'\\mathbb{R}',s); s=re.sub(r'\\C(?![A-Za-z])',r'\\mathcal{C}',s); s=re.sub(r'~([A-Z])',r'\\overline{\1}',s)
    return re.sub(r' {2,}',' ',s)
def M(t):
    parts=re.split(r'(```.*?```|\$\$.*?\$\$|\$[^$]*\$)',t,flags=re.S)
    return ''.join(m1(p) if p.startswith('$') else (p if p.startswith('```') else re.sub(r'(\d) h (?=\d\d)|(\d) h(?= |\b)',lambda m:(m[1]+'\u00a0h\u00a0' if m[1] else m[2]+'\u00a0h'),p.replace("'",'’'))) for p in parts)
def ev(e):
    r=eval(e,dict(vars(figures)))
    r=re.sub(r'font-size="12.5"([^>]*)>…<',r'font-size="24"\1>…<',r)
    return re.sub(r'>(𝒞|T|x|D)_(\w)<',r'>\1<tspan dy="4" font-size="9.5">\2</tspan><',r)
def fini(t):
    segs=re.split(r'(\[\[fig: .*?\]\]\n)',t,flags=re.S)
    t=''.join(ev(s[7:-3].replace('\n',' '))+'\n\n' if s.startswith('[[fig: ') else M(s) for s in segs)
    t=re.sub(r'^!! ?(.*)$',lambda m:'<div class="doc">\n\n**Aide aux calculs**\n'+m[1].replace(' // ','\n')+'\n\n</div>',t,flags=re.M)
    return t
INDEX=[]
P1='*Aucune justification n’est demandée et une seule réponse est possible par question. Pour chaque question, reporter son numéro sur la copie et indiquer la réponse. Une réponse fausse ou l’absence de réponse n’enlève aucun point.*'
def sujet(num,fic,titre,obj,src,qs,corps,L='ABCD',points=True):
    o='';c='::: corrige\n'; n=0
    for bloc in re.split(r'^\?\? ?',qs,flags=re.M)[1:]:
        n+=1; txt=[];fig=tab=bas='';expl=[];col=4
        for l in bloc.rstrip().split('\n'):
            if l.startswith('@fig '): fig=ev(l[5:])
            elif l.startswith('@tab '): fig=M(l[5:])
            elif l.startswith('@bas '): bas=ev(l[5:])
            elif l.startswith('@btab '): bas=M(l[6:])
            elif l.startswith('=='):
                col=2 if l[2]=='2' else 1 if l[2]=='1' else 4; body,rep=l[3:].rsplit(' == ',1); ops=[x.strip() for x in body.split(' | ')]; assert len(ops)==4,(fic,n,ops); rep=rep.strip(); assert rep in L
            elif l.startswith('>> '): expl.append(M(l[3:]))
            elif expl: expl.append('   '+M(l))
            else: txt.append(M(l))
        cell=[f'<td><b>{a}.</b> '+(ev(x[2:]) if x.startswith('F:') else M(x))+'</td>' for a,x in zip(L,ops)]
        tab='<table class="tab qcm">'+''.join('<tr>'+''.join(cell[i:i+col])+'</tr>' for i in range(0,4,col))+'</table>'
        T='\n'.join(txt).strip()
        # texte après « @@ » : à placer sous la figure
        T,_,suite=T.partition('\n@@\n')
        if fig: o+=f'\n<div class="q"><div class="qf"><div>\n\n**Question {n}**\n{T}\n\n</div>{fig}</div>\n\n{suite}\n\n{tab}\n\n</div>\n'
        else: o+=f'\n<div class="q">\n\n**Question {n}**\n{T}\n\n'+(bas+'\n\n' if bas else '')+(suite+'\n\n' if suite else '')+tab+'\n\n</div>\n'
        c+=f'{n}. **Réponse {rep}.** '+'\n'.join(expl)+'\n'
    def rev(m):
        k=[int(x) for x in m[1].split()]; INDEX.append((num,len([1 for z in corps[:m.start()].split('#### Exercice')])-1,k)); return '*À revoir : '+', '.join(f'chapitre {x} ({CH[x]})' for x in k)+'.*'
    corps=re.sub(r'^@rev (.*)$',rev,corps,flags=re.M)
    s=f'---\ntitre: {titre}\nniveau: Épreuve 1re\nmatiere: maths\nnumero: {num}\ntype: sujet\nobjectifs: {obj}\n---\n\n<p class="src">{src}</p>\n\n## Partie 1 : automatismes\n\n*6 points · sans calculatrice.*\n{P1}\n\n#### Exercice Questions à choix multiples {{6 points}}\n{o}\n{c}:::\n\n## Partie 2 : exercices\n\n*14 points · sans calculatrice.*\n*La qualité de rédaction, la clarté et la précision des raisonnements sont prises en compte. Les traces de recherche, même incomplètes, sont valorisées.*\n\n'+fini(corps.strip()+'\n')
    open(OUT+fic+'.md','w').write(s)
SRC=lambda d:f'Voie générale, élèves qui suivent la spécialité mathématiques, {d}. Sujet recopié d’après la transcription de l’APMEP.'
def lisse(P):   # courbe lisse par points (Catmull-Rom)
    Q=[P[0]]+P+[P[-1]]; R=[]
    for i in range(1,len(Q)-2):
        a,b,c,d=Q[i-1:i+3]
        for k in range(20):
            t=k/20; R.append(tuple(.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3) for j in (0,1)))
    return R+[P[-1]]
def bez(S):     # enchaînement de courbes de Bézier
    return [tuple((1-t)**3*s[0][j]+3*(1-t)**2*t*s[1][j]+3*(1-t)*t*t*s[2][j]+t**3*s[3][j] for j in (0,1)) for s in S for t in [k/24 for k in range(25)]]
def sans(x0,x1,y0,y1,f,col,pts,txt,ux,uy):   # courbe sans graduations
    F=figures; X=lambda x:8+(x-x0)*ux; Y=lambda y:8+(y1-y)*uy
    P=[(x0+(x1-x0)*k/200) for k in range(201)]; Q=[(x,f(x)) for x in P if y0<=f(x)<=y1]
    o=[F.L(X(x0),Y(0),X(x1),Y(0),w=1.8),F.L(X(0),Y(y0),X(0),Y(y1),w=1.8),'<path d="M'+'L'.join(f'{X(a):.1f} {Y(b):.1f}' for a,b in Q)+f'" fill="none" stroke="{col}" stroke-width="2.4"/>',F.T(X(0)-9,Y(0)+13,'O',s=12)]
    for n,a,b,dx,dy in pts: o+=[F.rond(X(a),Y(b),3,F.INK),F.T(X(a)+dx,Y(b)+dy,n,s=13)]
    for t,a,b,c in txt: o.append(F.T(X(a),Y(b),t,c,s=14))
    return F.svg(16+(x1-x0)*ux,16+(y1-y0)*uy,o)
