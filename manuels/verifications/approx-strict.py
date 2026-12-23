"""Recalcule la valeur exacte écrite juste avant chaque « ≈ » et compare à l'arrondi imprimé.
Usage : python3 approx-strict.py maths/tle-spe [-v]   (-v : liste aussi ce qui reste à contrôler à la main)"""
import re,glob,os,math,sys
def brace(s,i):
    d=0
    for j in range(i,len(s)):
        if s[j]=='{': d+=1
        if s[j]=='}':
            d-=1
            if d==0: return j
    raise ValueError
def conv(s):
    s=s.replace('{,}','.').replace('\\,','').replace('\\mathrm{e}','E_').replace('\\left','').replace('\\right','').replace('^\\circ','*D_').replace('°','*D_')
    while True:
        m=re.search(r'\\dfrac\{|\\frac\{|\\sqrt\{',s)
        if not m: break
        a=m.end()-1; b=brace(s,a)
        if 'sqrt' in m[0]: s=s[:m.start()]+'(S_('+s[a+1:b]+'))'+s[b+1:]
        else:
            c=brace(s,b+1); s=s[:m.start()]+'(('+s[a+1:b]+')/('+s[b+2:c]+'))'+s[c+1:]
    s=re.sub(r'\\(sin|cos|tan) ?([\d.]+)\*D_',r'\1_(\2*D_)',s)
    s=re.sub(r'\\(sin|cos|tan|ln)\s*\(',r'\1_(',s)
    s=re.sub(r'\\(sin|cos|ln)\s*([\d.]+)',r'\1_(\2)',s)
    s=s.replace('\\times','*').replace('\\div','/').replace('\\pi','P_').replace('^','**').replace('{','(').replace('}',')')
    s=re.sub(r'\s+','',s)
    s=re.sub(r'(?<=[\d)_])(?=[(SEPcstl])(?<!S_)(?<!sin_)(?<!cos_)(?<!tan_)(?<!ln_)','*',s)
    s=re.sub(r'(?<=[)])(?=\d)','*',s)
    if re.search(r'[a-zA-Z\\]',re.sub(r'S_|E_|P_|D_|sin_|cos_|tan_|ln_','',s)): raise ValueError(s)
    return eval(s,{'__builtins__':{}},dict(S_=math.sqrt,E_=math.e,P_=math.pi,D_=math.pi/180,sin_=math.sin,tan_=math.tan,cos_=math.cos,ln_=math.log))
def close(v,s):
    d=len(s.split('.')[1]) if '.' in s else 0
    return abs(v-float(s))<=0.5*10**-d*(1+1e-9)
ok=0;bad=[];nr=[]
for f in sorted(glob.glob(sys.argv[1]+'/*.md')):
    t=open(f).read(); n=os.path.basename(f)[:2]
    for b in re.finditer(r'\$\$?(.+?)\$\$?',t):
        x=b[1]
        if '\\approx' not in x: continue
        l,r=x.split('\\approx',1)
        m=re.match(r'\s*(-?)\s*((?:\d|\\,|\{,\})+)(\s*\\times 10\^\{?(-?\d+)\}?)?',r)
        if not m: nr.append((n,x));continue
        s=m[1]+m[2].replace('\\,','').replace('{,}','.')
        e=re.split(r'=|\\geqslant|\\leqslant|>|<',l)[-1]
        # angle : on reprend le cosinus, sinus ou tangente écrit juste avant
        if re.fullmatch(r'\s*\\widehat\{\w+\}\s*',e):
            k=list(re.finditer(r'\\(cos|sin|tan) ?\\?(?:\(|left\()? ?\\widehat\{\w+\}[^$]*?= ?([^$]+)\$',t[max(0,b.start()-420):b.start()]))
            try:
                q=re.split(r'=|\\approx',k[-1][2])
                try: v=conv(q[0])
                except Exception: v=conv(q[-1])
                v=math.degrees(getattr(math,'a'+k[-1][1])(v))
            except Exception: nr.append((n,x[-150:],t[max(0,b.start()-60):b.start()].replace('\n',' ')));continue
            if close(v,s): ok+=1
            else: bad.append((n,x[-150:],v))
            continue
        e=re.split(r'=|\\geqslant|\\leqslant|>|<',l)[-1]
        try: v=conv(e)
        except Exception as ex: nr.append((n,x[-150:],t[max(0,b.start()-60):b.start()].replace('\n',' ')));continue
        if m[4]: v/=10**int(m[4])
        if close(v,s): ok+=1
        else: bad.append((n,x[-150:],v))
print(ok,'calculées et justes');print('ÉCARTS');[print(*b,sep=' | ') for b in bad];print('À LA MAIN',len(nr));'-v' in sys.argv and [print(*b,sep=' | ') for b in nr]
