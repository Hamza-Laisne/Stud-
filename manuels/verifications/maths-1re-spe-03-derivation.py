from sympy import *
x,h,a,q,t=symbols('x h a q t',real=True)
P=symbols('p',positive=True)
ok=[];ko=[]
def chk(nom,cond):
    (ok if simplify(cond)==True or cond==True else ko).append(nom)
def eq(nom,A,B): chk(nom, simplify(A-B)==0)
d=lambda f,v=x: diff(f,v)
lim0=lambda e:limit(e,h,0)
# Niveau 1
eq('1a',(9-1)/Integer(2),4); eq('1b',(0-4)/Integer(2),-2)
eq('3',simplify(((2+h)**2+1-5)/h),4+h); eq('3b',lim0(((2+h)**2+1-5)/h),4)
eq('4',lim0(((1+h)**3-1)/h),3)
f=2*x**2-3*x; eq('5',lim0((f.subs(x,-1+h)-f.subs(x,-1))/h),-7); eq('5b',expand(f.subs(x,-1+h)),5-7*h+2*h**2)
eq('6',simplify((1/(2+h)-Rational(1,2))/h),-1/(2*(2+h))); eq('6b',d(1/x).subs(x,2),-Rational(1,4))
eq('7',simplify((sqrt(4+h)-2)/h - 1/(sqrt(4+h)+2)),0); eq('7b',d(sqrt(x)).subs(x,4),Rational(1,4))
D=5*t**2; eq('8a',D.subs(t,3)-D.subs(t,2),25); eq('8b',expand((D.subs(t,2+h)-20)/h),20+5*h)
# Niveau 2
def tang(f,a0): return expand(d(f).subs(x,a0)*(x-a0)+f.subs(x,a0))
eq('11',-1*(x-2)+3,5-x)
eq('12a',tang(x**2,3),6*x-9); eq('12b',tang(1/x,1),2-x); eq('12c',tang(sqrt(x),4),x/4+1); eq('12d',tang(x**3-2*x,1),x-2)
f=x**2-4*x+1; eq('13a',tang(f,0),1-4*x); eq('13b',tang(f,2),-3)
f=x**3-3*x; chk('14',set(solve(d(f),x))=={1,-1}); eq('14b',f.subs(x,1),-2); eq('14c',f.subs(x,-1),2)
eq('15',tang(x**2,2),4*x-4)
eq('16a',tang(1/x,Rational(1,2)),-4*x+4); eq('16b',tang(1/x,-Rational(1,2)),-4*x-4)
eq('17',tang(x**2,a).subs(x,x),expand(2*a*x-a**2)); chk('17b',set(solve(-a**2+1,a))=={1,-1})
eq('18',tang(sqrt(x),4).subs(x,-4),0)
eq('19a',expand((x-1)**2*(x+2)),x**3-3*x+2); eq('19b',tang(x**3,1),3*x-2)
eq('20',simplify(tang(1/x,P)-(-x/P**2+2/P)),0)
f=x**2-4*x+3; chk('21',set(solve(tang(f,a).subs(x,0),a))=={sqrt(3),-sqrt(3)})
# Niveau 3
for n,(f,g) in {'22':(x**4,4*x**3),'23a':(3*x**2-5*x+1,6*x-5),'23b':(x**3/3-x**2+4,x**2-2*x),'23c':(2*x**5-4*x**3+x,10*x**4-12*x**2+1),
 '23d':(4/x,-4/x**2),'23e':(3*sqrt(x),3/(2*sqrt(x))),'23f':(-x**6/2+7*x,-3*x**5+7),
 '24a':(x**2+x+1,2*x+1),'24b':(-2*x**3+6*x,-6*x**2+6),'24c':(x**4/2-Rational(2,3)*x**3,2*x**3-2*x**2),'24d':((x**2-1)*5,10*x),'24e':(Rational(1,10)*x**10,x**9),'24f':((3*x**2-x)/2,3*x-Rational(1,2)),
 '25a':((2*x+1)*(x-3),4*x-5),'25b':((x**2+1)*(3*x-2),9*x**2-4*x+3),'25c':(x*sqrt(x),3*sqrt(x)/2),'25d':((1-x)*sqrt(x),(1-3*x)/(2*sqrt(x))),'25e':(x**3*(2*x-1),8*x**3-3*x**2),
 '26a':(1/(x**2+1),-2*x/(x**2+1)**2),'26b':(1/(3*x-6),-3/(3*x-6)**2),'26c':(1/(x**3+x),-(3*x**2+1)/(x**3+x)**2),'26d':(5/(2*x+1),-10/(2*x+1)**2),
 '27a':((2*x+1)/(x-1),-3/(x-1)**2),'27b':(x**2/(x+2),(x**2+4*x)/(x+2)**2),'27c':((3*x-1)/(x**2+1),(-3*x**2+2*x+3)/(x**2+1)**2),'27d':(sqrt(x)/(x+1),(1-x)/(2*sqrt(x)*(x+1)**2)),'27e':((x+1)/(x**2+3),(-x**2-2*x+3)/(x**2+3)**2),
 '28a':((3*x-1)**4,12*(3*x-1)**3),'28b':(sqrt(2*x+5),1/sqrt(2*x+5)),'28c':(1/(4-x),1/(4-x)**2),'28d':((1-2*x)**5,-10*(1-2*x)**4),'28e':(sqrt(1-x),-1/(2*sqrt(1-x))),
 '29a':(x**2-3*sqrt(x),2*x-3/(2*sqrt(x))),'29b':((x**2-3*x)*(x+4),3*x**2+2*x-12),'29c':((x**2-1)/(x+2),(x**2+4*x+1)/(x+2)**2),'29d':(-2/(x**2+4),4*x/(x**2+4)**2),'29e':((5*x+2)**3,15*(5*x+2)**2),
 '31':((x+1)**2,2*x+2)}.items():

    eq(n,d(f),g)
# Niveau 4
C=Rational(1,2)*q**2+10*q+200; eq('32a',d(C,q).subs(q,40),50); eq('32b',C.subs(q,41)-C.subs(q,40),Rational(101,2)); eq('32c',C.subs(q,41),Rational(2901,2))
H=-5*t**2+20*t+1; eq('33a',d(H,t).subs(t,0),20); eq('33b',H.subs(t,2),21)
R=q*(100-q); eq('34',R.subs(q,50),2500)
A,B=symbols('A B'); chk('35',solve([A+B-3,2*A+B-4],[A,B])=={A:1,B:2})
chk('37a',abs(2.005-sqrt(4.02).evalf())<1e-4); eq('37b',Rational(101,100)**3,Rational(1030301,1000000))
eq('38',limit(((1+h)**2-1)/h,h,0,'-'),2)
# Niveau 5-6
eq('42',d(1/x),-1/x**2); eq('43',d((3*x+1)**2),18*x+6)
eq('45-1',tang(x**2,-1),-2*x-1); eq('45-2',d((2*x-1)**3),6*(2*x-1)**2); eq('45-3',d(1/x**2),-2/x**3)
f=(x**2-1)/(x+2); eq('46a',tang(f,0),x/4-Rational(1,2)); chk('46b',set(solve(x**2+4*x+1,x))=={-2+sqrt(3),-2-sqrt(3)})
f=x**3-6*x**2+9*x+1; eq('47a',factor(d(f)),3*(x-1)*(x-3)); eq('47b',f.subs(x,1),5); eq('47c',f.subs(x,3),1); eq('47d',tang(f,0),9*x+1); chk('47e',set(solve(d(f)-9,x))=={0,4}); eq('47f',f.subs(x,4),5)
g=x-4*sqrt(x); eq('48a',simplify(d(g)-(sqrt(x)-2)/sqrt(x)),0); eq('48b',g.subs(x,4),-4); eq('48c',tang(g,1),-x-2)
print(len(ok),'vérifiés'); print('ERREURS:',ko)
