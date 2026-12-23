#!/usr/bin/env python3
"""Recalcule depuis l'énoncé les séries de 6e que les autres scripts laissent.
Usage : python3 verifications/series-6e.py [-r] fichiers.md   (-r : liste ce qui n'est pas reconnu)"""
import re,sys
from fractions import Fraction as F
from collections import Counter
ok=Counter();bad=0;reste=[]
def cl(s):
    s=re.sub(r'<[^<>]+>','',s)
    return re.sub(r'\\(?:text|mathrm)\{([^{}]*)\}',r'\1',s).replace('\\,','').replace('{,}','.').replace('$','').replace('\u202f','').replace('\xa0',' ')
def num(s): return F(re.sub(r'\s','',s).replace(',','.'))
N=r'(\d+(?: \d{3})*(?:[.,]\d+)?)'
def frac(s):
    v=re.findall(r'\\d?frac\{(\d+)\}\{(\d+)\}',s); return [F(int(a),int(b)) for a,b in v]
def calc(q,r,cons):
    q,r=cl(q).strip(),cl(r).strip()
    m=re.match(N+r' ?\\div ?'+N+'$',q)
    if m and '\\times' in r and '+' in r:
        e=re.match(N+r' = '+N+r' \\times '+N+r' \+ '+N,r)
        if e:
            a,b=num(m[1]),num(m[2]);qq,rr=divmod(a,b); t=[num(x) for x in e.groups()]
            s=[num(x) for x in re.findall(r'; '+N,r)]
            return 'division euclidienne',t==[a,b,qq,rr] and (not s or s==[qq,rr])
    m=re.match(N+r'\\%\s*(?:de|d’)\s*'+N+'$',q)
    if m: return '% de',re.findall(N,r)and num(re.findall(N,r)[-1])==num(m[1])*num(m[2])/100
    m=re.match(N+r'\s+sur\s+'+N+'$',q)
    if m: return 'sur → %',num(re.findall(N+r'\\%',r)[-1])==num(m[1])/num(m[2])*100
    m=re.match(r'Sac : (.*?)\. Probabilité de tirer une boule (\w+)',q)
    if m:
        d={}
        for n,c in re.findall(r'(\d+) (?:boules? )?(\w+)',m[1]): d[c.rstrip('s')]=int(n)
        v=F(d[m[2].rstrip('s')],sum(d.values())); f=frac(r)
        return 'probabilité',all(x==v for x in f) and bool(f) and re.findall(r'frac\{(\d+)\}\{(\d+)\}',r)[-1]==(str(v.numerator),str(v.denominator))
    m=re.match(r'Choisir '+N+' ;(.*)',q)
    if m:
        x=num(m[1])
        for op,k in re.findall(r'(ajouter|soustraire|multiplier par|diviser par) '+N,m[2]):
            k=num(k); x={'a':x+k,'s':x-k,'m':x*k,'d':x/k if k else 0}[op[0]]
        return 'programme',num(re.match(N,r)[1])==x
    m=re.match(r'(?:d’un )?[Rr]ectangle de '+N+' c?m sur '+N,q)
    if m and 'aire' in cons.lower(): return 'aire',num(re.findall(N+r' c?m²',r)[-1])==num(m[1])*num(m[2])
    m=re.match(r'(?:d’un )?[Cc]arré de côté '+N,q)
    if m and 'aire' in cons.lower(): return 'aire',num(re.findall(N+r' c?m²',r)[-1])==num(m[1])**2
    m=re.match(r'(\d+)°$',q)
    if m and 'nature' in cons.lower():
        a=int(m[1]); w='aigu' if a<90 else 'droit' if a==90 else 'plat' if a==180 else 'obtus'
        s=re.search(r'supplémentaire : (\d+)',r); return 'nature',r.startswith(w) and (not s or int(s[1])==180-a)
    m=re.match(r'MA = '+N+' cm et MB = '+N,q)
    if m: return 'médiatrice',(num(m[1])==num(m[2]))==r.startswith('Oui')
    m=re.match(r'A est à (\d+) carreaux? à (droite|gauche)',q)
    if m: return 'quadrillage',re.match(r'À '+m[1]+r' carreaux? à '+('gauche' if m[2]=='droite' else 'droite'),r) is not None
    m=re.match(r'(?:L’angle ABC mesure|\[AB\] mesure|Un cercle a un rayon de) '+N,q)
    if m and '′' in cons+q: return 'symétrie',num(re.match(N,r)[1])==num(m[1])
    f=frac(q)
    m=re.fullmatch(r'\\d?frac\{\d+\}\{\d+\}\s+de\s+'+N,q)
    if m: return 'fraction de',num(re.findall(N,r)[-1])==f[0]*num(m[1])
    if f and re.fullmatch(r'\\d?frac\{\d+\}\{\d+\}',q):
        p=re.findall(N+r'\\%',r); g=frac(r); d=re.fullmatch(N,r)
        if p: return 'fraction',num(p[-1])==f[0]*100
        if d and 'arrond' in cons.lower():
            k=len(d[1].split('.')[-1]) if '.' in d[1] else 0; return 'arrondi',abs(num(d[1])-f[0])<=F(1,2*10**k)
        if d: return 'fraction',num(d[1])==f[0]
        if '<' in r:
            e=re.search(r'(\d+) < .*< (\d+)',r); return 'encadrement',int(e[1])<f[0]<int(e[2]) and int(e[2])-int(e[1])==1
        if r and re.search(r'frac',r):
            for part in r.split('='):
                part=re.sub(r'\\d?frac\{(\d+)\}\{(\d+)\}',r'F(\1,\2)',part).replace('\\times','*').strip()
                if not re.fullmatch(r'[F(),\d\s+*-]+',part): return None
                if eval(part,{'F':F})!=f[0]: return 'nombre mixte',False
            return 'nombre mixte',True
    m=re.fullmatch(N,q)
    if m:
        d=re.fullmatch(N,r)
        if d and 'arrond' in cons.lower():
            k=len(d[1].split('.')[-1]) if '.' in d[1] else 0; return 'arrondi',abs(num(d[1])-num(q))<=F(1,2*10**k)
        g=frac(r)
        if g and '+' not in r: return 'fraction',all(x==num(q) for x in g)
    return None
args=[a for a in sys.argv[1:] if a!='-r']
for f in args:
    t=re.sub(r'<svg.*?</svg>','',open(f,encoding='utf8').read(),flags=re.S); n=0
    for ex in re.split(r'^#### ',t,flags=re.M)[1:]:
        n+=1
        if '::: corrige' not in ex: continue
        e,c=ex.split('::: corrige',1); it=lambda x:dict(re.findall(r'^(\d+)\. (.*)$',x,re.M)); E,C=it(e),it(c)
        for k in E:
            if k not in C: continue
            try: v=calc(E[k],C[k],e)
            except Exception as x: v=('?',False)
            if v is None: reste.append(f'{f[-28:]} {n}.{k} {E[k][:90]} → {C[k][:90]}')
            elif v[1]: ok[v[0]]+=1
            else: bad+=1; print('ERREUR',v[0],f[-30:],n,k,E[k][:100],'|',C[k][:100])
print(dict(ok),sum(ok.values()),'justes,',bad,'à voir')
if '-r' in sys.argv: print('\n'.join(reste))
