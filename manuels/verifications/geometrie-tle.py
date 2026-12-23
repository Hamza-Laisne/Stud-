"""Recalcule les résultats de géométrie dans l’espace des chapitres 14 à 16 de terminale."""
from sympy import *
M=Matrix; n=0
def ck(l,a,b=0):
    global n; n+=1
    if isinstance(a,bool) or isinstance(b,bool) : ok=bool(a)==b
    elif isinstance(a,MatrixBase): ok=(a-b).applyfunc(simplify).is_zero_matrix
    else: ok=simplify(a-b)==0
    if not ok: print('ÉCART',l,a,b)
def proj(A,nv,d):
    A,nv=M(A),M(nv); return A-nv*(A.dot(nv)+d)/nv.dot(nv)
def inter(A,u,nv,d):
    A,u,nv=M(A),M(u),M(nv); return A-u*(A.dot(nv)+d)/u.dot(nv)
def plan(A,B,C):
    v=(M(B)-M(A)).cross(M(C)-M(A)); return v,-v.dot(M(A))
def col(l,a,b): ck(l,M(a).cross(M(b)),zeros(3,1))
def vol(A,B,C,D): return abs((M(B)-M(A)).cross(M(C)-M(A)).dot(M(D)-M(A)))/6
# ch14
ck('D',M([1,2,-1])+M([-1,4,2])-M([3,0,4]),M([-3,6,-3]))
col('ABC',M([7,8,-1])-M([1,-1,2]),[2,3,-1]); col('E',M([-3,-7,4])-M([1,-1,2]),[2,3,-1])
ck('w',2*M([1,2,-1])+M([2,-1,3]),M([4,3,1])); ck('base',Matrix([[1,2,1],[2,-1,1],[-1,3,1]]).det()!=0,True)
ck('a',M([1,2,-1])+M([2,-1,3])+2*M([1,1,1]),M([5,3,4])); ck('w2',3*M([1,0,2])+2*M([-1,1,1]),M([1,2,8]))
v,d=plan([1,0,2],[2,1,1],[0,3,1]); ck('E hors',v.dot(M([3,1,0]))+d!=0,True); ck('D dans',v.dot(M([2,5,-1]))+d,0)
v,d=plan([0,1,1],[1,3,0],[2,0,2]); ck('E hors2',v.dot(M([1,1,1]))+d!=0,True); ck('para',M([1,3,0])-M([0,1,1]),M([2,0,2])-M([1,-2,3]))
# ch15
ck('vol OABC',vol([0,0,0],[3,0,0],[0,3,0],[0,0,6]),9); v,d=plan([3,0,0],[0,3,0],[0,0,6]); ck('H',proj([0,0,0],v,d),M([Rational(4,3),Rational(4,3),Rational(2,3)]))
v,d=plan([0,2,0],[1,0,0],[2,0,2]); col('n',v,[2,1,-1]); ck('K',proj([0,0,2],v,d),M([Rational(4,3),Rational(2,3),Rational(4,3)])); ck('EDIF',vol([0,0,2],[0,2,0],[1,0,0],[2,0,2]),Rational(4,3)); ck('aire',v.norm()/2,sqrt(6))
v,d=plan([0,0,2],[1,-2,0],[1,2,0]); ck('tente H',proj([0,0,0],v,d),M([Rational(4,5),0,Rational(2,5)]))
v,d=plan([2,0,1],[3,2,3],[0,-1,3]); col('n c1',v,[2,-2,1]); ck('proj D',proj([6,-4,3],v,d),M([2,0,1])); ck('vol',vol([2,0,1],[3,2,3],[0,-1,3],[6,-4,3]),9)
nv=M([2,1,2]); d=-nv.dot(M([1,0,-1])); ck('H c2',proj([6,0,3],nv,d),M([2,-2,-1]))
A,B,u=M([2,5,2]),M([1,0,3]),M([1,2,2]); ck('H dr',B+u*(A-B).dot(u)/9,M([2,2,5]))
ck('med',(M([0,1,2])-M([2,1,1])).dot(M([2,-2,4])),0)
v,d=plan([1,0,1],[2,1,3],[0,2,2]); col('n ech',v,[1,1,-1])
# ch16
ck('c1',inter([1,0,3],[1,2,-1],[2,1,1],-8),M([2,2,2])); ck('c4',proj([3,3,4],[1,2,2],-8),M([2,1,2]))
for t in(0,1,2):
    q=M([Rational(3,2)-3*t,Rational(3,2)+t,2*t]); ck('int',q.dot(M([1,1,1])),3); ck('int',q.dot(M([1,-1,2])),0)
    q=M([2,-1+t,t]); ck('i2',q.dot(M([1,1,-1])),1); ck('i2',q.dot(M([2,-1,1])),5)
    q=M([1-3*t,1,t]); ck('i3',q.dot(M([1,-2,3])),-1); ck('i3',q.dot(M([1,1,3])),2)
    q=M([3+t,1-2*t,1]); ck('d3',q.dot(M([2,1,1])),8)
ck('d1',inter([1,2,0],[1,-1,3],[2,1,1],-8),M([2,1,3])); ck('pr',proj([5,1,4],[2,-1,2],-8),M([3,2,2]))
A,B,u=M([6,1,0]),M([1,0,1]),M([1,2,-2]); ck('prd',B+u*(A-B).dot(u)/9,M([2,2,-1]))
v,d=plan([1,0,2],[2,1,0],[0,2,1]); col('3pts',v,[1,1,1]); ck('3plans',Matrix([[1,1,-1],[2,-1,1],[1,1,1]]).solve(M([1,5,5])),M([2,1,2]))
v,d=plan([3,0,0],[1,-2,1],[0,0,3]); col('tet',v,[2,-1,2]); ck('H',proj([5,-2,6],v,d),M([1,0,2])); ck('vol',vol([3,0,0],[1,-2,1],[0,0,3],[5,-2,6]),9)
ck('ctl1',inter([1,-1,2],[2,1,-1],[1,2,-1],-7),M([5,1,0])); ck('ctl1b',proj([4,5,1],[1,2,-1],-7),M([3,3,2]))
v,d=plan([1,1,0],[0,2,1],[2,3,1]); col('ctl2',v,[1,-2,3]); ck('H',proj([4,-3,1],v,d),M([3,-1,-2])); ck('sph',proj([1,2,-2],[2,2,-1],1),M([-1,0,-1]))
t=symbols('t'); e=(10-2*t)**2+(2-t)**2+(-3+t/2)**2; ck('MN',expand(e-(Rational(21,4)*t**2-47*t+113)),0); ck('min',e.subs(t,Rational(94,21)),Rational(164,21))
print(n,'contrôles de géométrie')
