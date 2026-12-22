#!/usr/bin/env python3
"""Recalcule les résultats des 14 sujets officiels de 1re (maths/1re-annales) à partir des données des énoncés.
   Usage : python3 verifications/annales-1re.py"""
from sympy import *
x, t, k, r = symbols('x t k r', real=True); n = symbols('n', integer=True); Q = Rational; E1 = exp; ok = []
def v(nom, c):
    ok.append(bool(c)); print('' if c else f'✗ ERREUR {nom}\n', end='')
def eg(nom, a, b=0): v(nom, simplify(a - b) == 0)
P = lambda a, b: Matrix([a, b]); d = lambda a, b: (a.T * b)[0]
def signe(nom, f, neg):   # ensemble où f < 0
    v(nom, solveset(f < 0, x, S.Reals) == neg)
def suite(u, f, stop):
    i = 0
    while not stop(u): u = f(u); i += 1
    return i
# 1 Métropole
eg('1.5', nsimplify(min((5,50,500,5000), key=lambda c: abs(c-150000/3200))), 50); eg('1.6', Q(2400,100), 24); eg('1.8', Integer(10)**(201-4-200), Q(1,1000))
eg('1.1', Q(6,10)*Q(1,4), Q(15,100)); eg('1.1b', (Q(2,10)-Q(15,100))/Q(4,10), Q(1,8)); f = E1(x)-1; eg('1.2', diff(f,x).subs(x,0)*3+f.subs(x,0), 3)
K, Pp, M = P(1,0), P(4,0), P(x,3); eg('1.3', d(Pp-K, M-K), 3*x-3); s = 1+sqrt(3); eg('1.3b', sqrt((s-1)**2+9)-(2*s-2)); eg('1.3c', d(Pp-K, M-K).subs(x,s)/(3*sqrt((s-1)**2+9)), Q(1,2))
# 2 Métropole secours
a, b, c = symbols('a b c', positive=True); eg('2.1', 1/(1/a+1/b), a*b/(a+b)); eg('2.2', Integer(2)**(5+3-7), 2); eg('2.4', Q(7-3,3-1), 2); eg('2.5', Q(60,4), 15); eg('2.6', 10**2, 100)
eg('2.8', (sqrt(98)+2*sqrt(8))/sqrt(2), 11); signe('2.9', (2*x-4)*(-x+1), Union(Interval.open(-oo,1), Interval.open(2,oo)))
L = [0]*10+[1]*6+[2]*4+[3]*6+[4]*4; eg('2.11', Q(L[14]+L[15],2), 1)
v('2.12', [expand(e-(4*x**2-1)) == 0 for e in ((2*x-1)*(1+2*x), (1-2*x)**2+4*x-2, (2*x-1)**2, 4*(x+1)**2-5-8*x)] == [True,True,False,True])
f = E1(x)*(x**2-6*x+9); eg('2.ex1', diff(f,x), E1(x)*(x**2-4*x+3)); v('2.ex1b', f.subs(x,0) == 9 and diff(f,x).subs(x,0) == 3); signe('2.ex1c', x**2-4*x+3, Interval.open(1,3)); eg('2.ex1d', f.subs(x,1), 4*E)
cartes = lambda N: sum(3*i for i in range(1,N+1))-N; v('2.ex2', all(cartes(N) == (3*N*N+N)//2 for N in range(1,30)) and (cartes(5), cartes(6)) == (40,57))
F, D, E_ = P(4,0), P(0,3), P(5,6); v('2.ex3', d(D-F,E_-F) == 14 and (D-F).norm() == 5 and (E_-F).norm() == sqrt(37) and Q(50-6-3,50) == Q(82,100))
# 3 Amérique du Nord
eg('3.1', Q(1,2)+Q(3,2)*4, Q(13,2)); signe('3.4', (x+5)*(x+8), Interval.open(-8,-5)); eg('3.5', Q(len(set('SINGE') & set('AEIOUY')), len(set('SINGE'))), Q(2,5)); eg('3.7', (x+2)**2-(1-x)**2, 6*x+3); eg('3.9', Q(2*9,27*8), Q(1,12))
eg('3.ex1', -2*Q(1,10)*Q(9,10)+2*Q(1,100), -Q(16,100)); eg('3.ex1b', 2*(x/10)**2-2*(x/10)*(1-x/10), (4*x**2-20*x)/100); v('3.ex1c', set(solve(4*x**2-20*x)) == {0,5})
u, i, c_ = 0, 0, .15
while u < 7000: u += c_*2000; i += 1; c_ *= 1.06
v('3.ex2', i == 16); f = (4*x-4)*E1(-x/2)+5; eg('3.ex3', diff(f,x), (-2*x+6)*E1(-x/2)); eg('3.ex3b', f.subs(x,3), 8*E1(-Q(3,2))+5)
# 4 Centres étrangers
eg('4.1', Q(6,10)*Q(7,10), Q(42,100)); eg('4.2', 150/Q(3,5), 250); eg('4.3', Q(1,3)/Q(5,6)+1, Q(7,5)); eg('4.5', (x**3-1)**2, x**6-2*x**3+1); eg('4.6', Q(12,10)/2, Q(6,10)); eg('4.7', Q(25-8-7-4, 25-8-7), Q(3,5)); eg('4.8', 5/(2+(5/a-2)), a)
eg('4.ex1', 1+Q(4,10)*20, 9); v('4.ex1b', 2+4+8+16 == 30 and sum(2**(j+1) for j in range(11)) == 4094)
A, B, C = P(-1,5), P(3,5), P(4,0); v('4.ex2', d(B-A,C-A) == 20 and (C-A).norm() == 5*sqrt(2) and acos(20/(4*5*sqrt(2))) == pi/4)
f = (4*x**2+7*x+9)/x; eg('4.ex3', diff(f,x), (2*x-3)*(2*x+3)/x**2); v('4.ex3b', f.subs(x,1) == 20 and diff(f,x).subs(x,1) == -5 and set(solve(diff(f,x)-3)) == {3,-3})
# 5 Antilles-Guyane
eg('5.1', (3*x-Q(1,3))*(3*x+Q(1,3)), 9*x**2-Q(1,9)); eg('5.2', Q(3+2,12), Q(5,12)); v('5.4', solveset(-2*x+2 >= 0, x, S.Reals) == Interval(-oo,1)); eg('5.6', Q(14,10)/2, Q(7,10)); eg('5.7', 30/Q(6,10), 50); eg('5.8', a*a**5/a**2, a**4)
v('5.ex1', all(suite(10000., lambda u: .9*u, lambda u: u < S_) == R for S_, R in ((7500,3),(5000,7),(2500,14),(2000,16)))); eg('5.ex1b', 10000*Q(9,10)**5, Q(59049,10))
eg('5.ex2', Q(24,100)+Q(4,10)*Q(2,10), Q(32,100)); eg('5.ex2b', Q(24,32), Q(3,4)); eg('5.ex2c', 2*Q(36,100)+5*Q(4,10), Q(272,100))
A, B, C = P(2,0), P(3,2), P(0,4); eg('5.ex3', d(B-A,C-A), 6); f = (3*x-1)*E1(x); eg('5.ex3b', diff(f,x), (3*x+2)*E1(x)); v('5.ex3c', f.subs(x,0) == -1 and diff(f,x).subs(x,0) == 2)
# 6 Polynésie
v('6.2', set(solve((-Q(1,2)*x+3)*(-5*x-4))) == {6,-Q(4,5)}); eg('6.6', 2**9*5**7, 4*10**7); eg('6.8', 16*x**2-(x+1)**2, (3*x-1)*(5*x+1)); v('6.5', solveset(1/x >= 2, x, S.Reals) == Interval.Lopen(0,Q(1,2)))
eg('6.ex1', Q(1,8)+Q(3,4)/3, Q(3,8)); eg('6.ex1b', Q(1,8)/Q(3,8), Q(1,3)); v('6.ex1c', suite(400., lambda u: 1.025*u, lambda u: u >= 600) == 17)
f = (x/2+1)*E1(-x); eg('6.ex2', diff(f,x), (-x/2-Q(1,2))*E1(-x)); v('6.ex2b', f.subs(x,-1) == E/2 and E/2 < 2 and diff(f,x).subs(x,0) == -Q(1,2))
# 7 Asie
v('7.7', solve(Eq(a, 3+5/r), r)[0].equals(5/(a-3))); L = [0]*3+[10]+[20]*2+[30]*2+[100]*2; v('7.8', Q(L[4]+L[5],2) == 20 and Q(sum(L),10) == 31); eg('7.5', Q(12+6,100), Q(18,100))
v('7.ex1', suite(1100., lambda u: .99*u, lambda u: u < 1020) == 8); s = solve(1050*E1(-x/100)+50-1020, x)[0]; v('7.ex1b', 7.9 < N(s) < 8)
A, B, D = P(3,1), P(6,Q(1,2)), P(4,2); v('7.ex2', d(B-A,B-A) == Q(37,4) and d(D-A,B-A) == Q(5,2)); M = P(x,3/x); eg('7.ex2b', d(D-A,M-A), (x**2-4*x+3)/x); v('7.ex2c', set(solve(x**2-4*x+3)) == {1,3})
# 8 Polynésie septembre
f = 2*x**2-3*x+1; v('8.5', [f.subs(x,q) for q in (-1,-3,2,3)] == [6,28,3,10]); eg('8.6', (Q(1,2)+Q(1,3))*Q(2,5), Q(1,3)); eg('8.7', Q(11,10)*Q(8,10), Q(88,100))
eg('8.ex1', Q(3,10)+Q(1,10), Q(4,10)); eg('8.ex1b', Q(1,10)/Q(4,10), Q(1,4)); f = (x**2+x+1)*E1(-x); eg('8.ex2', diff(f,x), x*(1-x)*E1(-x)); v('8.ex2b', [round(float(f.subs(x,q)),3) for q in range(3,14)] == [.647,.385,.209,.107,.052,.024,.011,.005,.002,.001,0])
v('8.ex3', suite(1000., lambda u: .8*u+300, lambda u: u > 1400) == 8); g = lambda m: 1500-500*Q(4,5)**m; v('8.ex3b', g(0) == 1000 and round(g(5)) == 1336 and all(g(m+1) == Q(4,5)*g(m)+300 for m in range(9)))
# 9 Métropole septembre
v('9.4', [Q(3,4)+Q(1,6) > 1, Q(7,9) > Q(5,7), Q(5,3) < Q(3,5), Q(5,8)-Q(1,4) > Q(1,2)] == [False,True,False,False]); eg('9.6', Q(36+34,5), 14); eg('9.8', Q(5,15), Q(1,3))
eg('9.ex1', Q(14,100)+Q(12,100), Q(26,100)); eg('9.ex1b', Q(14,26), Q(7,13)); v('9.ex2', solveset(x*(1-x)-4, x, S.Reals) == EmptySet); Kk, L_, D = P(3,0), P(4,2), P(0,3); eg('9.ex2b', d(D-Kk, L_-Kk), 3)
f = (4*x+1)*E1(-x); eg('9.ex3', diff(f,x), (3-4*x)*E1(-x)); v('9.ex3b', 10*60+50+45 == 11*60+35)
# 10 Antilles-Guyane septembre
signe('10.7', (2*x-6)*(1-x), Union(Interval.open(-oo,1), Interval.open(3,oo))); eg('10.8', Q(8,10)*Q(7,10), Q(56,100)); f = x**2+2*x-3; eg('10.ex1', f, (x+1)**2-4); eg('10.ex1b', f-(x+3), (x+3)*(x-2))
eg('10.ex2', Q(30,66), Q(5,11)); eg('10.ex2b', (Q(66,100)-Q(3,10))/Q(4,10), Q(9,10)); eg('10.ex3', diff(x*E1(x),x), (1+x)*E1(x)); eg('10.ex3b', 50+24*Q(1,4), 56)
# 11 Amérique du Sud
eg('11.1', Q(5,6)-Q(1,3), Q(1,2)); f = Q(1,45)*(x+2)*(x-1)*(x-5)*(x+6)+3; v('11.3', solveset(f < 3, x, Interval(-4,5)) == Union(Interval.Ropen(-4,-2), Interval.open(1,5)))
eg('11.4', Q(2-2025,2026-1), -Q(2023,2025)); eg('11.5', Q(8,10)*Q(125,100), 1); T = [15,20,22,25,22,28,140,138,190]; v('11.7', sum(T) == 600 and Q(sum(T[3:6]),600) == Q(1,8) and Q(25, 15+25+140) == Q(5,36))
u = [3200.]
for _ in range(151): u.append(.95*u[-1]+300)
v('11.ex1', [round(u[m]) for m in (0,1,2,3,4,5,10,50,100,140,150)] == [3200,3340,3473,3599,3719,3833,4324,5785,5983,5998,5999]); v('11.ex1b', suite(3200., lambda u: .95*u+300, lambda u: u >= 5000) == 21)
v('11.ex1c', [round(q,3) for q in (3200/3473,3340/3200,3473/3340,3473/3200)] == [.921,1.044,1.040,1.085])
A, B, D = P(-3,-4), P(3,-4), P(5,6); v('11.ex2', A.norm() == 5 and all(5*p[0]-4*p[1]-1 == 0 for p in (A,D)) and d(P(4,5),B) == -8 and d(A,B) == 7 and round(deg(N(acos(Q(7,25))))) == 74)
v('11.ex2b', [round(float(deg(acos(q)))) for q in (-.76,.28,.52,.6,.96)] == [139,74,59,53,16]); f = (x-6)*E1(x/5)+8; eg('11.ex2c', diff(f,x), (x-1)*E1(x/5)/5); v('11.ex2d', f.subs(x,6) == 8 and round(float(f.subs(x,3)),3) == 2.534 and round(1000*float(f.subs(x,1))) == 1893)
# 12 Nouvelle-Calédonie
eg('12.2', Integer(4)**-2, Q(1,16)); eg('12.5', (2*x-5)**2-(x+1)**2, (x-6)*(3*x-4)); eg('12.6', 1200*Q(79,100), 948); eg('12.8', Q(sum(j%3 != 0 for j in range(1,13)),12), Q(2,3))
g = lambda m: 5500*Q(96,100)**m+5000; v('12.ex1', g(0) == 10500 and g(1) == 10280 and all(g(m+1) == Q(96,100)*g(m)+200 for m in range(9)) and g(8) < 9000 < g(7) and [round(5500*.96**m) for m in (3,8,15)] == [4866,3968,2981])
g = 2*x**2+4*x-6; v('12.ex2', g.subs(x,-1) == -8 and set(solve(g)) == {-3,1}); f = (2*x**2-6)*E1(x); eg('12.ex2b', diff(f,x), g*E1(x)); v('12.ex2c', f.subs(x,0) == -6 == diff(f,x).subs(x,0))
A, B, C, D = P(3,5), P(-3,7), P(-5,2), P(1,0); v('12.ex3', D-A == C-B == P(-2,-5) and d(D-A,C-D) == 2 and (D-A).norm() == sqrt(29) and (C-D).norm() == 2*sqrt(10))
# 13 Sujet zéro 1
eg('13.2', Q(1,2)+3/(4*-Q(1,4)), -Q(5,2)); eg('13.5', 1-Q(1,2)-Q(1,6)-Q(1,5), Q(2,15)); eg('13.6', 1/(1/a+1/b), a*b/(a+b)); eg('13.9', x**2-(1-x)**2, 2*x-1); v('13.12', solve(Eq(26+16*x, 15*(3+x))) == [19])
f = (x**3-2*x**2-5*x+6)/6; v('13.11', [(q*f.subs(x,q) > 0) for q in (-3,-1.44,.4,2.4)] == [True,False,True,False])
I_, C, H = P(4,3), P(0,4), P(Q(192,100),Q(144,100)); v('13.ex1', d(I_,C) == 12 and H.norm() == Q(12,5) and d(I_,H-C) == 0); v('13.ex1b', all(4*p[0]+3*p[1] == 12 for p in (C,H,P(Q(3,2),2)))); y = symbols('y', real=True); eq = x**2+y**2-4*x-4*y+Q(31,4); eg('13.ex1c', eq, (x-2)**2+(y-2)**2-Q(1,4)); eg('13.ex1d', eq.subs({x:Q(3,2),y:2}))
g = x**2-5*x+4; signe('13.ex2', g, Interval.open(1,4)); eg('13.ex2b', g.subs(x,n+1)-g.subs(x,n), 2*n-4); f = x-5+4/x; eg('13.ex2c', f, g/x); eg('13.ex2d', diff(f,x), (x-2)*(x+2)/x**2); v('13.ex2e', [f.subs(x,q) for q in (Q(1,2),2,8)] == [Q(7,2),-1,Q(7,2)])
# 14 Sujet zéro 2
eg('14.1', Q(4,10)*Q(3,10)+Q(6,10)*Q(1,10), Q(18,100)); eg('14.5', Q(10**7,25), 4*10**5); v('14.6', round(7.5/3.6,2) == 2.08); eg('14.7', Q(6,2), 3); eg('14.8', x**2-(x+1)**2+1, -2*x); signe('14.10', (3*x-15)*(x+2), Interval.open(-2,5)); eg('14.11', (2*x+Q(1,2))**2, 4*x**2+2*x+Q(1,4))
g = lambda m: 6250*Q(108,100)**m+3750; v('14.ex1', all(g(m+1) == Q(108,100)*g(m)-300 for m in range(20)) and min(m for m in range(20) if g(m) >= 19000) == 12 and g(1) == 10500)
import re, os; md = open(os.path.dirname(os.path.abspath(__file__))+'/../maths/1re-annales/14-sujet-zero-2.md').read()
tab = {int(p): float(q.replace('&#8239;','').replace(',','.')) for p, q in re.findall(r'<td>(\d+)</td><td>([\d&#;,]+)</td>', md)}; v('14.tableau', len(tab) == 20 and all(abs(tab[m]-float(g(m))) < 1e-5 for m in tab))
p = 2*x**2+x-10; v('14.ex2', set(solve(p)) == {-Q(5,2),2}); f = (4*x**2-14*x+8)*E1(x/2); eg('14.ex2b', diff(f,x), p*E1(x/2))
print(sum(ok), 'contrôles justes sur', len(ok))
