# recalcul indépendant depuis les énoncés
from sympy import *; from statistics import *; from fractions import Fraction as F; import math, itertools
x,n,k=symbols('x n k',real=True); R=Rational
def ck(l,a,b=True):
    ok = a==b if not isinstance(a,Expr) else simplify(a-b)==0
    print('OK ' if ok else '!!!',l,'' if ok else (a,b))
ck('01',(factorint(540),factorint(504),factorint(221)),({2:2,3:3,5:1},{2:3,3:2,7:1},{13:1,17:1})); ck('01b',R(540,504),R(15,14)); ck('01c',expand((n+3)**2-n**2),6*n+9); ck('01d',18%6+18%9==0 and 18%54>0)
I=Interval.Lopen(-1,6);J=Interval(-oo,4); ck('02',(I&J,I|J),(Interval.Lopen(-1,4),Interval(-oo,6)))
sv=lambda e:solveset(e,x,S.Reals)
ck('03',sv(abs(x-2)<=5),Interval(-3,7)); ck('03b',sv(abs(x+4)<=2),Interval(-6,-2)); ck('03c',sv(abs(x-8)<=3),Interval(5,11)); ck('03d',5.47<30**.5<5.48 and round(30**.5,1)==5.5)
ck('04',R(7,12)/R(14,9)+R(1,4),R(5,8)); ck('04b',R(81**2,27)/3**7,R(1,9)); ck('04c',R(45,10)*10**3*6*R(1,10**8),R(27,10)*R(1,10**4)); ck('04d',sqrt(75)+sqrt(27)-2*sqrt(3),6*sqrt(3)); ck('04e',sqrt(6)*sqrt(10)/2,sqrt(15)); ck('04f',15/sqrt(5),3*sqrt(5))
ck('05',(5*x-2)**2,25*x**2-20*x+4); ck('05b',(2*x+3)*(4-x),-2*x**2+5*x+12); ck('05c',(3*x+5)**2,9*x**2+30*x+25); ck('05d',(x-3)*(2*x+5)+(x-3)**2,(x-3)*(3*x+2)); ck('05e',3/(x-2)-1/x,(2*x+2)/(x*(x-2))); ck('05f',104**2-96**2,1600); ck('05g',(x+4)**2-(x-4)**2,16*x)
E=lambda a,b=0:solveset(Eq(a,b),x,S.Reals)
ck('06',[E(4*(x-3),7*x+6),E((5*x-1)*(2*x+9)),E(x**2,28),E(x**2,-4),E(x**2,6*x),E((3*x+1)/(x-2),5),E(38+x,2*(10+x))],[FiniteSet(-6),FiniteSet(R(1,5),R(-9,2)),FiniteSet(2*sqrt(7),-2*sqrt(7)),S.EmptySet,FiniteSet(0,6),FiniteSet(R(11,2)),FiniteSet(18)])
ck('07',R(5,8)<R(7,11)); ck('07b',[sv(7*x-4>10),sv(2-5*x<=3*x+10)],[Interval.open(2,oo),Interval(-1,oo)]); ck('07c',min(i for i in range(2000) if 4500+8*i<14*i),751)
D=Interval.Ropen(-1,4); ck('07d',(imageset(Lambda(x,2*x-5),D),imageset(Lambda(x,3-x),D)),(Interval.Ropen(-7,3),Interval.Lopen(-1,4)))
f=(x+3)**2-9; ck('08a',f,x**2+6*x); ck('08a2',(f.subs(x,2),f.subs(x,-4),E(f),E(f,16)),(16,-8,FiniteSet(0,-6),FiniteSet(2,-8)))
P=Piecewise((x/5,x<=10),(2,x<=25),(2+4*(x-25)/20,x<=45),(6-6*(x-45)/30,True)); ck('08b',(P.subs(x,35),P.subs(x,55),P.subs(x,75)),(4,4,0))
ck('08c',(E(x*x-3*x,x*x+2*x-10),E(x*x-3*x,-3*x+25)),(FiniteSet(2),FiniteSet(5,-5)))
h=-5*x*x+10*x+15; ck('08d',(h.subs(x,0),E(h,15),h.subs(x,3),E(h,20)),(15,FiniteSet(0,2),0,FiniteSet(1)))
f=-x*x+2*x+3; ck('08e',(f.subs(x,-2),f.subs(x,R(1,2)),f.subs(x,2),E(f),sv(f>=3)),(-5,R(15,4),3,FiniteSet(-1,3),Interval(0,2)))
f=x/2+1; ck('09',(f.subs(x,2),f.subs(x,6),E(f),E(f,4-x),sv(f>4-x)),(2,4,FiniteSet(-2),FiniteSet(2),Interval.open(2,oo)))
ck('10a',2*(x-5)**2+50,2*x*x-20*x+100); ck('10b',100-4*x*(10-x)/2,2*x*x-20*x+100); ck('10c',7-(x-4)**2,-x*x+8*x-9)
for e,v,a,m in [(5-(x+1)**2,5,-1,maximum),(3*(x-4)**2-2,-2,4,minimum),(x*x+9,9,0,minimum),(-2*x*x-7,-7,0,maximum)]: ck('10d',(m(e,x,S.Reals),e.subs(x,a)),(v,v))
ck('11',(sv(x**2>9),sv(abs(x)<=2),sv(1/x>=R(1,2)),E(x*x,x)),(Union(Interval.open(-oo,-3),Interval.open(3,oo)),Interval(-2,2),Interval.Lopen(0,2),FiniteSet(0,1))); ck('11b',3.1**2<3.2**2 and -1/5>-1/3)
ck('12',(sv((4-x)*(3*x+6)<=0),sv((2*x-8)/(x+1)>0),sv((x+2)**2>=5*(x+2))),(Union(Interval(-oo,-2),Interval(4,oo)),Union(Interval.open(-oo,-1),Interval.open(4,oo)),Union(Interval(-oo,-2),Interval(3,oo))))
A,B,C=Matrix([-2,-1]),Matrix([4,1]),Matrix([-4,5]); ck('14',(list(A+C-B),(B-A).dot(B-A),(C-A).dot(C-A),(C-B).dot(C-B),(B-A).dot(C-A)),([-10,3],40,40,80,0)); ck('14b',3*3-(-4.5)*-2,0.0)
ck('15',(-3*1+8,-3*3+8,2*-1+4-2,E(-3*x+8,2*x-2),-3*2+2),(5,-1,0,FiniteSet(2),-4))
ck('16',(R(420,1200),R(-6000,80000),R(104,100)*R(1025,1000),600*R(1066,1000),68/R(8,10),1/R(8,10)),(R(35,100),R(-75,1000),R(1066,1000),R(6396,10),85,R(5,4)))
def ser(v,e): return sorted(sum(([a]*b for a,b in zip(v,e)),[]))
def ind(l): N=len(l); return F(sum(map(F,l)),N),median(l),l[math.ceil(N/4)-1],l[math.ceil(3*N/4)-1],pstdev(l)
print(ind(ser(range(7),[4,7,9,8,6,4,2])),'att 105/40 2.5 1 4'); print(ind(ser([6,8,10,12,14,15],[2,4,6,5,4,4])),'att 11.2 12 10 14 2.8')
print(pstdev([6.1,6.3,6.4,6.5,6.7]),pstdev([5.8,6.2,6.4,6.6,7]),(24*11+26*13)/50,(24*11+16)/25,(8*35+22*45+14*55+6*65)/50)
ck('18',(132+108,33+99,36+72,99+72,33+36,69/240),(240,132,108,171,69,.2875)); ck('18b',[a/2 for a in(46,24,10,80,34,70,16,120,80,94,26)],[23,12,5,40,17,35,8,60,40,47,13]); ck('18c',(54/90,66/110,54/120,90/200),(.6,.6,.45,.45)); ck('18d',(34+46,58+62,34+58,46+62,92+80-34),(80,120,92,108,138)); ck('18e',(.85*200,.9*120,round(278/3.2,1),round(3000/42,1)),(170,108,86.9,71.4)); ck('18f',(120-45,280-145,45+135,75+145,round(13500/280,1),120+180-45),(75,135,180,220,48.2,255))
s=[a+b for a in range(1,5) for b in range(1,5)]; ck('19',(s.count(5),sum(i>=7 for i in s)),(4,3)); ck('19b',R(1)-R(70,100),R(3,10))
ck('20',(700*.05,300*.1,round(35/65,2),935),(35,30,.54,665+270))
def prix(n):
    if n<10: return 5*n
    else: return 4*n
def my(a,b):
    q=0
    while a>=b: a=a-b;q=q+1
    return q,a
def somme3(n):
    s=0
    for i in range(1,n+1): s=s+3*i
    return s
ck('21',(prix(8),prix(10),prix(12),my(23,5),somme3(4)),(40,40,48,(4,3),30))
U=set(range(1,13));A={i for i in U if i%3==0};B={i for i in U if 12%i==0}; print(A,B,A&B,A|B,U-B)
