#!/usr/bin/env python3
"""Recalcule tous les résultats des sujets blancs de 1re (maths/1re-epreuve) sans regarder les corrigés,
   vérifie le barème et exécute le programme. Usage : python3 verifications/sujets-1re.py"""
from sympy import *
import re, glob, os
x, t, p = symbols('x t p', real=True); Q = Rational; ok = []
def v(nom, c): ok.append(bool(c)); print('✓' if c else '✗ ERREUR', nom)
def une(nom, rep, bon, *opts):   # une seule proposition exacte, à la bonne lettre
    justes = [l for l, o in zip('abcd', opts) if o is not None and simplify(o - rep) == 0]; v(f'{nom} -> {justes}', justes == [bon])
# Sujet 1
une('S1 Q1', Q(6,10)*Q(15,10), 'b', Q(11,10), Q(9,10), Q(12,10), Q(8,10))
une('S1 Q2', expand((2*x-5)**2), 'd', 4*x**2-25, 4*x**2-10*x+25, 2*x**2-20*x+25, 4*x**2-20*x+25)
une('S1 Q3', Q(3,4)-Q(2,3)*Q(1,2), 'a', Q(5,12), Q(1,24), Q(1,12), Q(1,2))
une('S1 Q5', 45/Q(15,100), 'b', 675, 300, 450, 60); une('S1 Q6', Q(30,50), 'a', Q(3,5), Q(2,5), Q(1,4), Q(5,8))
C = symbols('C'); une('S1 Q7', solve(Eq(C, Q(5,9)*(x-32)), x)[0], 'd', Q(5,9)*C+32, Q(9,5)*(C+32), Q(9,5)*C-32, Q(9,5)*C+32)
v('S1 Q8', solveset(-x**2+2*x+3 >= 3, x, Interval(-2,4)) == Interval(0,2))
a = Q(4,10)*Q(1,10); b = Q(6,10)*Q(5,100); v('S1 P(R)', a+b == Q(7,100)); v('S1 P_R(D)', a/(a+b) == Q(4,7))
loi = {-2: a+b, 3: Q(6,10)*Q(95,100), 5: Q(4,10)*Q(9,10)}; v('S1 loi', list(loi.values()) == [Q(7,100), Q(57,100), Q(36,100)] and sum(loi.values()) == 1)
v('S1 E(X)', sum(k*q for k, q in loi.items()) == Q(337,100))
v('S1 somme', sum(3+4*k for k in range(11)) == 253); v('S1 trinôme', solveset(-x**2+6*x-10 < 0, x, S.Reals) == S.Reals)
v('S1 cos', solveset(cos(x)+Q(1,2), x, Interval.Lopen(-pi, pi)) == {-2*pi/3, 2*pi/3})
A, B, D = Matrix([1,2]), Matrix([4,3]), Matrix([2,-1]); v('S1 triangle', (B-A).dot(D-A) == 0 and (B-A).norm() == (D-A).norm() == sqrt(10))
f = 5*t*exp(-t/2); v('S1 dérivée', simplify(diff(f,t)-(5-Q(5,2)*t)*exp(-t/2)) == 0); v('S1 max', solve(diff(f,t),t) == [2] and abs(N(f.subs(t,2))-3.7) < .05)
v('S1 tangente', diff(f,t).subs(t,0) == 5); r = [nsolve(f-2, t, k) for k in (.5, 5)]; print('   seuils', r); v('S1 lecture', abs(r[0]-.5) < .1 and abs(r[1]-5.1) < .1 and 4.5 < r[1]-r[0] < 4.7)
# Sujet 2
une('S2 Q1', Integer(10)**7, 'c', Q(1,10), Integer(10)**11, Integer(10)**7, 1000); une('S2 Q2', 1-Q(35,1000), 'a', Q(965,1000), Q(65,100), Q(35,1000), Q(1035,1000))
v('S2 Q3', solveset(-3*x+12 >= 0, x, S.Reals) == Interval(-oo, 4)); une('S2 Q4', (x+3)**2-16, 'd', (x-1)*(x-7), (x+1)*(x+7), (x-13)*(x+19), (x-1)*(x+7))
une('S2 Q5', Q(-5-7, 4+2), 'c', 2, -Q(1,2), -2, -6); une('S2 Q6', Q(24+7,100), 'b', Q(9,10), Q(31,100), Q(24,100), Q(8,100))
une('S2 Q7', solve(Eq((8+24+2*x)/5, 12), x)[0], 'a', 14, 12, 16, 13); une('S2 Q8', (x-1)**2-4, 'd', (x-1)*(x+3), -(x+1)*(x-3), (x+1)**2-4, (x-1)**2-4)
u = [Integer(1000)]
for k in range(40): u.append(Q(8,10)*u[-1]+500)
v('S2 termes', u[1:3] == [1300, 1540]); v('S2 formule', all(u[k] == 2500-1500*Q(8,10)**k for k in range(41))); v('S2 tableau', [round(u[k]) for k in (0,5,10,20,30,40)] == [1000,2008,2339,2483,2498,2500])
v('S2 rang', min(k for k in range(41) if u[k] > 2000) == 5)
A, B, D, E_ = Matrix([-1,2]), Matrix([5,4]), Matrix([3,6]), Matrix([1,0]); K = (A+B)/2
v('S2 orthogonal', (A-D).dot(B-D) == 0); v('S2 cercle', K == Matrix([2,3]) and all((M-K).norm() == sqrt(10) for M in (A,B,D,E_))); v('S2 rectangle', (D+E_)/2 == K)
v('S2 tangente', D[0]+3*D[1]-21 == 0 and (D-K) == Matrix([1,3]))
Lx = 2*x+72/x; v('S2 dérivée', simplify(diff(Lx,x)-2*(x-6)*(x+6)/x**2) == 0); v('S2 min', Lx.subs(x,6) == 24); v('S2 clôture', solveset(Lx <= 30, x, Interval.open(0,oo)) == Interval(3,12))
# Sujet 3
une('S3 Q1', Q(90*40,60), 'b', 36, 60, 54, 225); une('S3 Q2', 1-1/Q(125,100), 'c', Q(25,100), Q(75,100), Q(20,100), Q(80,100)); v('S3 Q3', set(solve((x-3)*(2*x+8))) == {3,-4})
une('S3 Q4', 5/(Q(1,2)+Q(1,3)), 'a', 6, 25, Q(25,6), Q(5,6)); v('S3 Q5', solveset(x**2 >= 9, x, S.Reals) == Union(Interval(-oo,-3), Interval(3,oo)))
e = [4,3,6,5,2]; une('S3 Q6', Q(sum(k*n for k, n in enumerate(e)), sum(e)), 'b', Q(3,2), Q(19,10), 2, 4); v('S3 Q7', min([3,300,.3,30], key=lambda q: abs(q-602*.049)) == 30); v('S3 Q8', solveset(x**2-1 <= x+1, x, S.Reals) == Interval(-1,2))
P2, P1, P0 = Q(56,100), Q(14+18,100), Q(12,100); v('S3 probas', Q(56+18,100) == Q(74,100) and P2/Q(74,100) == Q(28,37) and P0+P1+P2 == 1 and P1+2*P2 == Q(144,100)); v('S3 p', solve(Eq(2*p-p**2, Q(84,100)), p) == [Q(3,5), Q(7,5)])
g = x**3-3*x**2-9*x+11; v('S3 dérivée', expand(diff(g,x)-3*(x+1)*(x-3)) == 0); v('S3 valeurs', [g.subs(x,k) for k in (-3,-1,3,5)] == [-16,16,-16,16]); v('S3 tangente', diff(g,x).subs(x,1) == -12 and g.subs(x,1) == 0)
v('S3 zéros', expand((x-1)*(x**2-2*x-11)-g) == 0 and set(solve(g)) == {1, 1-2*sqrt(3), 1+2*sqrt(3)})
A, D = Matrix([0,0]), Matrix([8,0]); B = Matrix([Q(5,2), 5*sqrt(3)/2]); v('S3 triangle', B.norm() == 5 and B.dot(D) == 20 and simplify((D-B).norm()) == 7 and simplify((A-B).dot(D-B)) == 5 and abs(N(10*sqrt(3))-17.3) < .05)
# Barème et programme
for q in sorted(glob.glob(os.path.dirname(os.path.abspath(__file__))+'/../maths/1re-epreuve/0[1-3]*.md')):
    s = open(q).read()
    for ti, n, c in re.findall(r'#### Exercice (.*?) \{(\d+) points\}.*?::: corrige\n(.*?)\n:::', s, re.S):
        if ti.startswith('Questions'): v(f'{os.path.basename(q)} QCM', len(re.findall(r'\*\*Réponse', c))*.75 == 6); continue
        tot = sum(float(k.replace(',', '.')) for k in re.findall(r'class="pt">([\d,]+) pt', c)); v(f'{os.path.basename(q)} {ti} : {tot} / {n}', tot == int(n))
    for prog in re.findall(r'```\n(.*?)```', s, re.S):
        if '....' not in prog:
            import textwrap, io, contextlib; o = io.StringIO()
            with contextlib.redirect_stdout(o): exec(textwrap.dedent(prog), {})
            v('programme affiche '+o.getvalue().strip(), o.getvalue().strip() == '5')
print(sum(ok), 'contrôles justes sur', len(ok))
