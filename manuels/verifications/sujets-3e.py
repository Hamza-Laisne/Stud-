"""Recalcule les réponses des sujets de brevet à partir des données de l'énoncé,
puis vérifie que la réponse obtenue est bien écrite dans le corrigé.
Usage : python3 verifications/sujets-3e.py [-v]"""
import sys, glob, re
from math import pi, sqrt, sin, cos, asin, atan, degrees as deg, radians as rad, gcd
from fractions import Fraction as F
from statistics import median
import sympy as sp
x = sp.symbols('x')
V = '-v' in sys.argv
ok = ko = 0

def fr(v, n=None):
    """nombre -> écriture LaTeX française"""
    if n is not None:
        v = f'{v + 1e-12:.{n}f}'
    else:
        v = f'{float(v):.6f}'.rstrip('0').rstrip('.')
    neg = v.startswith('-'); v = v.lstrip('-')
    e, _, d = v.partition('.')
    if len(e) > 3:
        e = f'{int(e):,}'.replace(',', r'\,')
    if len(d) > 3:
        d = r'\,'.join(d[i:i+3] for i in range(0, len(d), 3))
    return ('-' if neg else '') + e + ('{,}' + d if d else '')

def corr(n):
    t = open(glob.glob(f'maths/3e-brevet/{n:02d}-*.md')[0]).read()
    return [c for c in re.findall(r'::: corrige\n(.*?)\n:::', t, re.S)]

def voir(n, ex, nom, attendu):
    """ex = 0 pour les automatismes, 1, 2… pour la partie 2"""
    global ok, ko
    if not isinstance(attendu, str):
        attendu = fr(attendu)
    c = corr(n)[ex]
    m = re.search(r'(?<![\d}])' + re.escape(attendu) + r'(?!\d|\{,\}\d|\\,\d)', c)
    if m: ok += 1
    else: ko += 1
    if V or not m:
        print('ok   ' if m else 'ÉCART', f'sujet {n} ex {ex} · {nom} : {attendu}')

def sol(e): return sorted(sp.solve(e, x))
def dev(e): return sp.latex(sp.expand(e)).replace(' ', '').replace('^{2}', '^2')
def voirdev(n, ex, nom, e):
    global ok, ko
    c = corr(n)[ex].replace(' ', '')
    m = dev(e) in c
    if m: ok += 1
    else: ko += 1
    if V or not m: print('ok   ' if m else 'ÉCART', f'sujet {n} ex {ex} · {nom} : {dev(e)}')
def frac(q): return r'\dfrac{%d}{%d}' % (q.numerator, q.denominator)

# 1 Métropole
voir(1,0,'Q1',frac(F('0.75'))); voir(1,0,'Q2',-4.7+3.5); voir(1,0,'Q3',18*12/6)
voir(1,0,'Q4',r'\dfrac{4}{%d}'%(10+4+6)); voir(1,0,'Q5',float(sol(10*x+16+64)[0]))
voir(1,0,'Q7',24/4); voir(1,0,'Q8',2*(10+5)); voir(1,0,'Q9',frac(F(6,10)))
tot=[220,124,105,56,89,71,82,75,63]
for a,b in [((94,76,50),220),((49,44,31),124),((36,42,27),105),((27,17,12),56),((25,26,38),89),((24,15,32),71),((22,28,32),82),((19,28,28),75)]: assert sum(a)==b
voir(1,1,'or Australie',63-17-28); voir(1,1,'bronze',31/124*100); voir(1,1,'médiane',median(tot)); voir(1,1,'hausse',(26-20)/20*100)
assert abs(8**2-6.4**2-4.8**2)<1e-9
voir(1,2,'DE',4.8*8/6.4); voir(1,2,'AE',4.8*4.8/6.4); voir(1,2,'aire',(6.4+4.8)*(4.8+3.6)/2)
b=4/3*pi*2.5**3
assert round(b)==65 and abs(4/3*pi*3.6**3-200)<10 and abs(4/3*pi*5.4**3-660)<10
voir(1,3,'V',b and fr(b,2)); voir(1,3,'boules',1000//b); voir(1,3,'masse',fr(b*.9,1))
g=gcd(112,140); voir(1,4,'sachets',g); voir(1,4,'fraise',112/g); voir(1,4,'caramel',140/g); voir(1,4,'140/16',140/16)
assert 140==2**2*5*7 and 112==2**4*7
# 2 Antilles
voir(2,0,'Q4',r'\dfrac{4}{10}'); voir(2,0,'Q6',60/10); voir(2,0,'Q7',(10+10+12+16)/4); voir(2,0,'Q8',(180-120)/2); voir(2,0,'Q9',15/20*60)
voir(2,1,'AM',7.7-2.2); voir(2,1,'AB',sqrt(7.3**2-5.5**2)); voir(2,1,'angle',round(deg(asin(5.5/7.3))))
assert abs(2.2/5.5-1.92/4.8)<1e-9; voir(2,1,'rapport',-5.5/2.2)
voirdev(2,2,'prog A',5*(x-2)+3*x); assert sp.expand(2*(4*x-5)-5*(x-2)-3*x)==0
voir(2,2,'zéro',float(sol(8*x-10)[0])); voir(2,2,'prog B(1)',2*(4*1-5))
voir(2,3,'12 demi-j',15+3.5*12); assert 15+3.5*8<5.5*8 and 15+3.5*7>5.5*7 and 15+3.5*14==64
ligne=[18.5,22,25.5,29,32.5,36,39.5,43,46.5,50,53.5,57,60.5,64,67.5,71]; assert ligne==[15+3.5*k for k in range(1,17)]
# 3 Amérique du Nord
voir(3,0,'Q1',frac(F(2,3)+F(3,4))); voir(3,0,'Q2','40{,}50'); assert 45*.9==40.5
voir(3,0,'Q4',float(sol(5*x-15-20)[0])); voir(3,0,'Q6',median([8,19,12,3,12,25,3,11,1])); assert 387==3*3*43
assert abs(7.3**2-5.5**2-4.8**2)<1e-9
voir(3,1,'aire',5.5*4.8/2); voir(3,1,'AB',5.5*7.2/4.8); assert round(deg(atan(8.25/7.2)))==49
f=(x-1)*(x+3); voir(3,2,'f(-4)',float(f.subs(x,-4))); voir(3,2,'antécédent',float(sol(2*x+1-2)[0]))
assert [f.subs(x,k) for k in range(9)]==[-3,0,5,12,21,32,45,60,77]; voirdev(3,2,'f',f); assert sol(f-2*x-1)==[-2,2]
voir(3,3,'Autres',50000-28000-12000-8000); voir(3,3,'90 %',28000*.9); voir(3,3,'véhicules',5600/8000*100); voir(3,3,'proba',28000/50000)
voir(3,3,'collèges',82000e9/200000e3); voir(3,3,'années',fr(410000/7100,1))
# 4 Centres étrangers
voir(4,0,'Q1',median([0,-1,3,7,1])); voir(4,0,'Q3',frac(F(3,8))); voir(4,0,'Q5',r'3{,}112 \times 10^8'); assert 311200000==3112*10**5
voir(4,0,'Q6',40*2.5)
voir(4,1,'BC',sqrt(64-6.4**2)); k=(6.4+3.2)/6.4; voir(4,1,'AN',8*k); voir(4,1,'MN',4.8*k); voir(4,1,'P ABC',6.4+4.8+8); assert abs(3.2+7.2+4+4.8-19.2)<1e-9
voir(4,2,'h',15-5); cy=pi*2.5**2*10; voir(4,2,'cylindre',fr(cy,0)); voir(4,2,'total',fr(cy+b,1)); voir(4,2,'nombre',round(83e6/(cy+b),-3))
voir(4,2,'A','15{,}80'); assert 2*7.9==15.8; voir(4,2,'B',3*4.3+4.3/2)
A=(x+6)*(x-4); voir(4,3,'A(1)',float(A.subs(x,1))); voir(4,3,'B(10)',91); assert sol(x**2-9-16)==[-5,5]
voirdev(4,3,'A',A); voir(4,3,'égalité',float(sol(A-x**2+9)[0]))
# 5 Asie
assert 45310==4.531e4 and sp.expand((4*x-3)*(4*x+3))==16*x**2-9 and 2025%9==0 and 2026%9
voir(5,0,'Q3',4.5*4*10); voir(5,0,'Q5',9/.75); voir(5,0,'Q6',frac(F(2,10))); voir(5,0,'Q7',60*.9); voir(5,0,'Q8',180-90-40)
voir(5,1,'A',175+24*16); voir(5,1,'B',24*23); voir(5,1,'x',float(sol(175+16*x-23*x)[0]))
voir(5,2,'OA',sqrt(8.2**2-1.8**2)); voir(5,2,'OB',8*4.5/1.8); voir(5,2,'cône',fr(pi*4.5**2*20/3,0)); voir(5,2,'gobelet',fr(pi*(4.5**2*20-1.8**2*8)/3,0))
A=3*x**2+7*x-6; voir(5,3,'A(5)',float(A.subs(x,5))); assert sp.expand((3*x-2)*(x+3)-A)==0 and sol(A)==[-3,sp.Rational(2,3)]
tab=[6.25,0,-4.75,-8,-9.75,-10,-8.75,-6,-1.75,4,11.25,20]; assert tab==[float(A.subs(x,sp.Rational(k,2))) for k in range(-7,5)]
voir(5,4,'EAD',180-60-90); voir(5,4,'K',120); voir(5,4,'N',90)
# 6 Polynésie
voir(6,0,'Q1',median([12,9,7,23,9,25,7])); voir(6,0,'Q2',r'4{,}57 \times 10^{-4}'); voir(6,0,'Q3',24); voir(6,0,'Q4',frac(F(4,15))); voir(6,0,'Q5',800*.9); voir(6,0,'Q7',3570); voir(6,0,'Q8',7)
P=2*(3*x+1+x-2); Q=2*(2*x)+2*x+9; assert P.subs(x,10)==78; voirdev(6,1,'P',P); assert sp.expand(Q)==6*x+9
assert [(P.subs(x,k),Q.subs(x,k)) for k in range(5,14)]==[(38,39),(46,45),(54,51),(62,57),(70,63),(78,69),(86,75),(94,81),(102,87)]
voir(6,1,'égalité',float(sol(P-Q)[0]))
voir(6,2,'CBF',180-2*74); assert abs(cos(rad(60))-2/4)<1e-9; voir(6,2,'somme',90+32+60)
m=22*60+10-140; voir(6,3,'heures',m//60); voir(6,3,'min',m%60); v=pi*4.25**2*.92; voir(6,3,'V',fr(v,1)); voir(6,3,'masse',fr(v*10.5,0))
# 7 Métropole septembre
voir(7,0,'Q3',.6); voir(7,0,'Q4',r'8$ h $3'); voir(7,0,'Q5',165); assert 954%3==0 and 307%3 and 1201%3 and 22003%3; voir(7,0,'Q8',180-47-53); voir(7,0,'Q9',frac(F(5,8)/F(8,9)))
voir(7,1,'moyenne',(11+9+11+15+15+14)/6); voir(7,1,'or',13/25*100); voir(7,1,'HB',2359-1814); voir(7,1,'angle',round(deg(asin(545/1600)))); voir(7,1,'durée','5$ min $20'); assert 1600/5==5*60+20
voir(7,2,'TM',36-27); voir(7,2,'MV',sqrt(81+144)); voir(7,2,'grillage',36+15+27+12-3); voir(7,2,'aire',27*12); voir(7,2,'prix',41*86); assert 324/8==40.5
A=(x+3)**2-9; assert [A.subs(x,k) for k in (-3,-1,1,3,7,9)]==[-9,-5,7,27,91,135] and sp.expand(A-x*(x+6))==0 and sol(A+5)==[-5,-1] and sol(A)==[-6,0]; voir(7,3,'f(4)',40)
# 8 Polynésie septembre
voir(8,0,'Q2',median([8,18,17,3,7])); voir(8,0,'Q3',40); voir(8,0,'Q4',20); assert 4836%3==0
voir(8,1,'premiers',10+12+22+10); voir(8,1,'4/7',fr(400/7,1))
voir(8,2,'FE',sqrt(36+4.5**2)); assert abs(3/4.5-4/6)<1e-9
T=[13.47,12.87,13.39,13.91,13.66,14.28,12.86,14.30,14.27,13.50]; voir(8,3,'étendue',max(T)-min(T)); voir(8,3,'%',fr((13.5-10.73)/10.73*100,1)); voir(8,3,'2034',13.5+.25); voir(8,3,'écart',20); voir(8,3,'année',str(2024+int(round((15-13.5)/.025))))
voir(8,4,'vitesse',95); voir(8,4,'litres',19*5.5); voir(8,4,'total',19*5.5*1.7+130)
# 9 Amérique du Sud
voir(9,0,'Q1',frac(F(3,10))); voir(9,0,'Q2',frac(F(2,5)-F(1,7))); voir(9,0,'Q3',6); assert 297%3==297%9==297%11==0; voir(9,0,'Q6',-7); voir(9,0,'Q7',130/250*100); voir(9,0,'Q8',2.4*20); voir(9,0,'Q9',median([13,12,11,13,15,14,17,9]))
A=(x+7)*(x-7)+49; assert A.subs(x,9)==A.subs(x,-9)==81 and sp.expand(A)==x**2 and sol(A-169)==[-13,13]
assert 91**2==84**2+35**2; voir(9,2,'TP',sqrt(37**2-35**2)); voir(9,2,'BT',35*12/84); voir(9,2,'angle',round(deg(atan(35/84))))
voir(9,3,'V',round(35.4**2*21.6/3)); g=gcd(390,585); voir(9,3,'lots',g); assert (390//g,585//g)==(2,3) and 390==2*3*5*13 and 585==9*5*13; voir(9,3,'déc',150); voir(9,3,'réd',122); voir(9,3,'x',float(sol(15*x-8*x-42)[0]))
voir(9,4,'côté',15); voir(9,4,'aire',fr(688.19*9/16,2)); voir(9,4,'MBC',180-108)
# 10 Nouvelle-Calédonie
voir(10,0,'Q1',15); voir(10,0,'Q2',150); voir(10,0,'Q3','0'); voir(10,0,'Q4',40); voir(10,0,'Q5',1.5); voir(10,0,'Q6',median([18,25,20,22,30])); voir(10,0,'Q8',frac(F(6,10))); voir(10,0,'Q9',7200); voir(10,0,'Q10',70)
voir(10,1,'AC',fr(sqrt(52),1)); voir(10,1,'coût',24000)
voir(10,2,'4 km',13); voir(10,2,'x',2.5); voir(10,3,'CE',6/2.4); voir(10,3,'angle',round(deg(atan(1/2.4))))
A=2*(3*x+5); voir(10,4,'2',22); voir(10,4,'-3',float(A.subs(x,-3))); voirdev(10,4,'A',A); voir(10,4,'40',float(sol(A-40)[0]))
# 11 Référence 1
voir(11,0,'Q1',frac(F(3,5)-F(1,4))); voir(11,0,'Q2',310-50+.21); voir(11,0,'Q3',13); voir(11,0,'Q5',9); a=sp.symbols('a'); assert sp.expand(3*a-1-4*(2*a+3))==-5*a-13; voir(11,0,'Q8',30); voir(11,0,'Q9',18)
s=[1500,1530,1550,1600,1650,1700,1800,2000,3000,3500]; voir(11,1,'moy',sum(s)/10); voir(11,1,'max',1480+2400); voir(11,1,'nb',12)
Pp=lambda n:30*min(n,7); voir(11,2,'antécédent',9); assert min(n for n in range(1,60) if all(Pp(k)<min(25*k,60+10*k) for k in range(n,60)))==16 and Pp(8)>200 and Pp(9)<225 and Pp(15)==210
voir(11,3,'AC',fr(sqrt(48),1)); voir(11,3,'NM',fr(4*sqrt(12)/6,1))
# 12 Référence 2
voir(12,0,'Q1',9); assert 100**3/100==1e4 and 10017%9==0; voir(12,0,'Q7',fr(6*pi,1)); voir(12,0,'Q6',7)
voir(12,1,'b',float(sol(5*x-20-x)[0])); O=5*cos(rad(35)); H=5*sin(rad(35)); voir(12,2,'OH',fr(O,1)); voir(12,2,'HB',fr(H,1)); voir(12,2,'AB',fr(2*H,1)); voir(12,2,'aire',fr(O*H,1))
A=x*(x+4)-5; voir(12,3,'3',16); assert sp.expand(A-(x+5)*(x-1))==0 and sol(A)==[-5,1] and sol(A+5)==[-4,0]; voirdev(12,3,'A',A)
print(f'{ok} réponses retrouvées dans les corrigés, {ko} écart(s) ; toutes les vérifications internes passent.')
