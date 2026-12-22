#!/usr/bin/env python3
"""Recalcule : conversions (a u = b v), « x de y », « x sur y », longueurs de cercle, divisions euclidiennes, échelles."""
import re, sys, math
from fractions import Fraction as F
from decimal import Decimal, ROUND_HALF_UP
P={'k':F(1000),'h':F(100),'da':F(10),'':F(1),'d':F(1,10),'c':F(1,100),'m':F(1,1000)}
U={}
for p,v in P.items():
    U[p+'m']=('L',v);U[p+'m²']=('A',v**2);U[p+'m³']=('V',v**3);U[p+'g']=('M',v);U[p+'L']=('V',v/1000)
U.update({'t':('M',F(10**6)),'ha':('A',F(10**4)),'a':('A',F(100)),'h':('T',F(3600)),'min':('T',F(60)),'s':('T',F(1)),'jours':('T',F(86400)),'km/h':('S',F(1000,3600)),'m/s':('S',F(1))})
u='('+'|'.join(sorted(map(re.escape,U),key=len,reverse=True))+')(?![\\w²³/])'
def n(s): return F(s.replace('\\,','').replace('{,}','.').replace(',','.').replace('$','').replace('\u202f','').replace('\xa0','').replace(' ',''))
NB=r'(\d[\d\\,{}\u202f\xa0]*(?: \d{3})*)'
nb=er=0
def bad(f,l,m): 
    global er; er+=1; print('ERREUR',f.split('maths/')[-1],l.strip()[:140],'|',m)
def items(b): return {m[0]:m[1] for m in re.findall(r'^(\d+)\. (.*)',b,re.M)}
for f in sys.argv[1:]:
    t=re.sub(r'<svg.*?</svg>','',open(f).read(),flags=re.S)
    for l in t.split('\n'):
        for m in re.finditer(r'(?<![\d,}×÷+\-–] )(?<![\w,}])\$?'+NB+r'\$?\s*'+u+r'\s*\$?=\$?\s*'+NB+r'\$?\s*'+u,l):
            try:a,b=n(m[1]),n(m[3])
            except Exception: continue
            x,y=U[m[2]],U[m[4]]
            if x[0]!=y[0]: continue
            nb+=1
            if a*x[1]!=b*y[1]: bad(f,l,m[0])
    for ex in re.split(r'^#### ',t,flags=re.M)[1:]:
        p=re.split(r'^::: corrige.*$',ex,flags=re.M)
        if len(p)<2: continue
        en,co=items(p[0]),items(p[1])
        for k,q in en.items():
            r=co.get(k,''); Q=q.replace('$','').replace('\\,\\%','%').replace('\\%','%').replace('\\text','').strip()
            R=r.replace('$','').replace('\\,\\%','%').replace('\\%','%')
            m=re.fullmatch(r'(?:\\d?frac\{(\d+)\}\{(\d+)\}|'+NB+r'\s*%)\s*(?:\{ ?de ?\}|de)\s*'+NB+r'(?: ?(€|kg|g|L|m|km|cm))?[ .;]*',Q)
            if m:
                v=(F(int(m[1]),int(m[2])) if m[1] else n(m[3])/100)*n(m[4]); z=re.findall(NB,re.sub(r'\\d?frac\{\d+\}\{\d+\}','',R))
                nb+=1
                if not z or not any(abs(n(c.rstrip(',')) - v)<F(1,10**9) for c in (z[-1],z[0])): bad(f,q+' -> '+r,float(v))
                continue
            m=re.fullmatch(NB+r'\s*(?:\{ ?sur ?\}|sur)\s*'+NB+r'[ .;]*',Q)
            if m:
                v=n(m[1])/n(m[2])*100; z=re.findall(NB+r'\s*%',R); nb+=1
                if not z or n(z[-1])!=v: bad(f,q+' -> '+r,float(v))
                continue
            m=re.fullmatch(r'(Rayon|Diamètre) '+NB+r' ?cm.*',Q)
            if m and 'longueur' in p[0].lower():
                d=n(m[2])*(2 if m[1]=='Rayon' else 1); v=Decimal(str(float(d)*math.pi)).quantize(Decimal('0.1'),ROUND_HALF_UP); z=re.findall(r'(?:≈|approx)\s*'+NB,R); nb+=1
                if not z or n(z[-1])!=F(v): bad(f,q+' -> '+r,v)
                continue
            m=re.fullmatch(NB+r'\s*\\div\s*'+NB+r'[ .;]*',Q)
            if m and 'uclidienne' in p[0]:
                a,b=int(n(m[1])),int(n(m[2])); z=re.search(r'=\s*'+NB+r'\s*\\times\s*'+NB+r'\s*(?:\+\s*'+NB+')?',R); nb+=1
                if not z or {int(n(z[1])),int(n(z[2]))}!={b,a//b} or int(n(z[3] or '0'))!=a%b: bad(f,q+' -> '+r,divmod(a,b))
                continue
            m=re.match(r'Échelle 1/([\d \u202f\\,]+) ?: '+NB+r' cm',Q)
            if m:
                v=n(m[1].rstrip(', '))*n(m[2]); z=re.search(r'=\s*'+NB+r' cm, soit '+NB+r' (k?m)',R); nb+=1
                if not z or n(z[1])!=v or n(z[2])*(1000 if z[3]=='km' else 1)*100!=v: bad(f,q+' -> '+r,float(v))
print(nb,'recalculs,',er,'à voir')
