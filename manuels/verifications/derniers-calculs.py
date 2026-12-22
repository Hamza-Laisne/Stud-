"""Recalcule les séries que les autres scripts laissent : multiples, divisibilité par 3 et 9,
moyennes, médianes, triangles rectangles ou non. Usage : derniers-calculs.py fichiers.md"""
import re,sys,statistics as st
num=lambda s:float(s.replace('{,}','.').replace('\\,','').replace('$',''))
ok=bad=0
def test(c,m):
    global ok,bad
    if c: ok+=1
    else: bad+=1; print('ERREUR',m)
for f in sys.argv[1:]:
    t=open(f,encoding='utf8').read()
    for b in re.split(r'^#### Exercice',t,flags=re.M)[1:]:
        ti=b.split('\n')[0].strip()
        if '::: corrige' not in b: continue
        e,c=b.split('::: corrige',1); c=c.split('\n:::')[0]
        it=lambda x:re.findall(r'^\d+\. (.*)$',x,re.M)
        P=list(zip(it(e),it(c)))
        for q,r in P:
            w=f'{f[-40:]} | {ti} | {q[:60]} | {r[:80]}'
            m=re.match(r'\$([\d\\,]+)\$ est-il un multiple de \$(\d+)\$ \?$',q)
            if m:
                a,d=int(num(m[1])),int(m[2]); test((a%d==0)==r.startswith('Oui'),w)
                g=re.search(r'\$([\d\\,]+) = (\d+) \\times (\d+)(?: \+ (\d+))?\$',r); test(g and num(g[1])==a and int(g[2])*int(g[3])+int(g[4] or 0)==a and int(g[4] or 0)==a%d,w)
            m=re.match(r'\$([\d\\,]+)\$ est-il divisible par \$3\$ \? par \$9\$',q)
            if m:
                a=int(num(m[1])); g=re.match(r'Somme : \$(\d+)\$\. Par \$3\$ : (oui|non) ; par \$9\$ : (oui|non)',r)
                test(g and int(g[1])==sum(map(int,str(a))) and (g[2]=='oui')==(a%3==0) and (g[3]=='oui')==(a%9==0),w)
            if re.match(r'Moyennes|Médianes',ti):
                v=[num(x) for x in re.findall(r'\$[^$]+\$',q)]
                if ti[1]=='o':
                    n,d,x=re.match(r'\$([\d\\,]+) \\div (\d+) = ([\d{,}]+)\$',r).groups()
                    test(num(n)==sum(v) and int(d)==len(v) and abs(num(x)-sum(v)/len(v))<1e-9,w)
                else:
                    l=[num(x) for x in re.findall(r'\$([\d{,}]+)\$',r.split('$N')[0])]; x=num(re.findall(r'\$([\d{,}]+)\$',r)[-1])
                    test(l==sorted(v) and x==st.median(v),w)
            if ti.startswith('Rectangle ou non') and len(re.findall(r'[A-Z]{2} = ',q))==3:
                S=[(set(x[0]),num(x[1])) for x in re.findall(r'\$([A-Z]{2}) = ([\d{,}]+)\$',q)]; S.sort(key=lambda x:x[1])
                y=abs(S[2][1]**2-S[0][1]**2-S[1][1]**2)<1e-9; test(y==('non rectangle' not in r) and S[2][1]<S[0][1]+S[1][1],w)
                if y: test(re.search(r'en \$([A-Z])\$',r)[1]==(S[0][0]&S[1][0]).pop(),w)
print(ok,'recalculs justes,',bad,'erreur(s)')
