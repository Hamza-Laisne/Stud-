#!/usr/bin/env python3
"""Recalcule depuis l'énoncé : durées, horaires, angles (triangles, supplémentaires, bissectrices, sécantes), effectifs, volumes, prix proportionnels."""
import re,sys
from collections import Counter
from fractions import Fraction as F
def n(s): return F(re.sub(r'[\s$\\{}\u202f\xa0]','',s.replace('{,}','.')).replace(',','.'))
def items(b): return {m[0]:m[1] for m in re.findall(r'^(\d+)\. (.*)',b,re.M)}
c=Counter(); er=0
def ck(kind,ok,f,q,r,v):
    global er; c[kind]+=1
    if not ok: er+=1; print('ERREUR',kind,f.split('maths/')[-1],q,'|',r,'|',v)
def hm(s):
    s=s.replace('$',''); m=re.search(r'(\d+) h(?: (\d+))?',s)
    if m: return int(m[1])*60+int(m[2] or 0)
    m=re.search(r'(\d+) min',s); return int(m[1]) if m else None
for f in sys.argv[1:]:
    t=re.sub(r'<svg.*?</svg>','',open(f).read(),flags=re.S)
    for ex in re.split(r'^#### ',t,flags=re.M)[1:]:
        p=re.split(r'^::: corrige.*$',ex,flags=re.M)
        if len(p)<2: continue
        en,co=items(p[0]),items(p[1]); low=p[0].lower()
        for k,q in en.items():
            r=co.get(k,'').replace('$','').replace('{,}',','); q0=q.replace('$','').replace('{,}',','); d=[n(x) for x in re.findall(r'(\d+(?:,\d+)?) ?°',q0)]
            R=[n(x) for x in re.findall(r'(\d+(?:,\d+)?) ?°',r)]
            m=re.match(r'De (\d+ h(?: \d+)?) à (\d+ h(?: \d+)?)',q0)
            if m: v=hm(m[2])-hm(m[1]); ck('durée',hm(r)==v,f,q,r,v); continue
            m=re.match(r'(Début|Fin) (\d+ h(?: \d+)?), durée (.*?)(?: min)?(?: : .*)?\.?$',q0)
            if m:
                dd=m[3] if ' h' in m[3] else m[3]+' min'; v=(hm(m[2])+(1 if m[1]=='Début' else -1)*hm(dd))%1440; ck('horaire',hm(r)==v,f,q,r,v); continue
            if q0.startswith('Deux angles mesurent') and len(d)==2: ck('triangle',R and R[-1]==180-sum(d),f,q,r,180-sum(d)); continue
            if 'isocèle, angle au sommet' in q0: ck('isocèle',R and R[-1]==(180-d[0])/2,f,q,r,(180-d[0])/2); continue
            if 'isocèle, un angle à la base' in q0: ck('isocèle',R and R[-1]==180-2*d[0],f,q,r,180-2*d[0]); continue
            if 'bissectrice' in low and 'Chacun des deux angles' in q0: ck('bissectrice',R and R[-1]==2*d[0],f,q,r,2*d[0]); continue
            if 'bissectrice' in low and q0.startswith("L’angle mesure"): ck('bissectrice',R and R[-1]==d[0]/2,f,q,r,d[0]/2); continue
            if 'supplémentaire' in low and re.fullmatch(r'[\d,]+ ?°',q0.strip()):
                na='aigu' if d[0]<90 else 'droit' if d[0]==90 else 'obtus'; ck('supplémentaire',R and R[-1]==180-d[0] and (na in r or 'nature' not in low),f,q,r,180-d[0]); continue
            if q0.startswith('Un des angles mesure') and 'sécantes' in low: ck('sécantes',R==[d[0],180-d[0],180-d[0]],f,q,r,''); continue
            m=re.match(r'Valeurs relevées : (.*)\.',q0)
            if m:
                z=Counter(m[1].split(' ; ')); g=dict(re.findall(r'(\w+) : (\d+)',r.split('Effectif')[0])); tot=re.search(r'total : (\d+)',r)
                ck('effectifs',tot and {a:int(b) for a,b in g.items()}==dict(z) and int(tot[1])==sum(z.values()),f,q,r,dict(z)); continue
            m=re.match(r'(\d+) cubes en longueur, (\d+) en largeur, (\d+) couches',q0)
            if m: v=int(m[1])*int(m[2])*int(m[3]); ck('cubes',f'= {v} cubes, soit {v} cm³' in r,f,q,r,v); continue
            m=re.match(r'([\d,]+) .*? coûtent ([\d,]+) €\. Prix de ([\d,]+)',q0)
            if m: v=n(m[2])/n(m[1])*n(m[3]); z=re.findall(r'([\d,]+) €',r); ck('prix',z and n(z[-1])==v,f,q,r,float(v)); continue
print(dict(c),er,'à voir')
