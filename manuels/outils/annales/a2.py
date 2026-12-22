from gen import *
SPAN='<span style="white-space:nowrap">'
branches=lambda x,n:[figures.L(x,150,x,106,w=2),figures.L(x,106,x-28,66,w=2),figures.L(x,106,x+28,66,w=2)]+[figures.rond(a,b,2.6,figures.INK) for a,b in ((x,150),(x,106),(x-28,66),(x+28,66))]+([z for b in (-28,28) for d in (-15,13) for z in (figures.L(x+b,66,x+b+d,34,w=2),figures.rond(x+b+d,34,2.6,figures.INK))] if n>0 else [])+([z for b in (-43,-15,13,41) for d in (-7,7) for z in (figures.L(x+b,34,x+b+d,8,w=1.8),figures.rond(x+b+d,8,2.4,figures.INK))] if n>1 else [])
MURIER=figures.svg(600,204,[figures.L(20,150,580,150,w=2)]+branches(110,0)+branches(300,1)+branches(490,2)+[figures.T(68,92,'branche',s=11,a='end'),figures.T(152,92,'branche',s=11,a='start'),figures.T(104,132,'tronc',s=11,a='end')]+[figures.T(x,170+15*i,t,s=12,w=600 if i<1 else 400) for x,l in ((110,('au moment de la plantation','(année 0)')),(300,('un an après la plantation','(année 1)')),(490,('deux ans après la plantation','(année 2)'))) for i,t in enumerate(l)])
sujet(4,'04-centres-etrangers','Centres étrangers 2026','Suites et programme Python | Produit scalaire | Tangente et variations',SRC('session 2026'),r'''
?? Soient $A$ et $B$ deux évènements. On donne l'arbre de probabilités ci-contre. On peut alors affirmer que $P(~A \cap B)$ est égale à :
@fig arbre([('A','0,4',[('B','0,2'),('~B','0,8')]),('~A','0,6',[('B','0,7'),('~B','0,3')])],h=28)
== $1,3$ | $0,42$ | $0,7$ | $0,18$ == b
>> On multiplie le long du chemin : $0,6 * 0,7 = 0,42$.
?? Dans un lycée, $150$ élèves de première générale suivent la spécialité Mathématiques, ce qui représente $\f{3}{5}$ de l'ensemble des élèves de première générale.
Le nombre d'élèves en première générale dans ce lycée est :
== $90$ | $200$ | $250$ | $300$ == c
>> $150 \div \f{3}{5} = 150 * \f{5}{3} = 250$
?? On considère les nombres $A = \f{1}{3}$ et $B = \f{5}{6}$. Le nombre $\f{A}{B} + 1$ est égal à :
== $\f{7}{5}$ | $\f{3}{5}$ | $\f{23}{18}$ | $\f{7}{3}$ == a
>> $\f{A}{B} = \f{1}{3} * \f{6}{5} = \f{2}{5}$, puis $\f{2}{5} + 1 = \f{7}{5}$.
?? Dans un repère orthonormé $(O ; \vec{\imath}, \vec{\jmath})$, la droite $d$ d'équation réduite $y = \f{1}{3}x + 1$ est représentée par :
== F:plan(-4,2,-1,5,f=[(lambda x:x+3,BLUE)],u=17) | F:plan(-3,3,-2,4,f=[(lambda x:3*x+1,BLUE)],u=17) | F:plan(-2,4,-2,4,f=[(lambda x:x/3+1,BLUE)],u=17) | F:plan(-3,3,-2,4,f=[(lambda x:2*x+1,BLUE)],u=17) == c
>> La droite coupe l'axe des ordonnées à $1$ et monte de $1$ quand on avance de $3$ : c'est la droite c. Celles de b et d montent trop vite, et celle de a coupe l'axe à $3$.
?? La forme développée de $\left(x^3 - 1\right)^2$ est :
== $x^6 - 1$ | $x^6 - 2x^3 + 1$ | $x^5 - 2x^3 + 1$ | $x^6 + 2x^3 - 1$ == b
>> $\left(x^3\right)^2 - 2 * x^3 * 1 + 1^2 = x^6 - 2x^3 + 1$
?? L'évolution globale correspondant à une hausse de $20$ % puis une baisse de $50$ % est une baisse de :
== $10$ % | $30$ % | $40$ % | $60$ % == c
>> $1,2 * 0,5 = 0,6$ et $1 - 0,6 = 0,4$ : c'est une baisse de $40$ %.
?? Ce tableau donne les résultats partiels d'un sondage dans une classe de première comptant $25$ élèves :
@@
On interroge un élève de cette classe au hasard. La probabilité que ce soit un élève qui suive la spécialité Mathématiques sachant qu'il est âgé de plus de 16 ans est :
@btab <table class="tab"><tr><th></th><th>16 ans ou moins</th><th>Plus de 16 ans</th></tr><tr><td><b>Suivent la spécialité Mathématiques</b></td><td>$8$</td><td></td></tr><tr><td><b>Ne suivent pas la spécialité Mathématiques</b></td><td>$7$</td><td>$4$</td></tr></table>
== $\f{3}{7}$ | $\f{6}{25}$ | $6$ | $\f{3}{5}$ == d
>> La case vide vaut $25 - 8 - 7 - 4 = 6$. Parmi les $6 + 4 = 10$ élèves de plus de 16 ans, $6$ suivent la spécialité : $\f{6}{10} = \f{3}{5}$.
?? Soient $x$ et $y$ deux réels strictement positifs tels que $x = \f{5}{2 + y}$. On peut affirmer que :
== $y = \f{10}{2x - 5}$ | $y = \f{5}{2 + x}$ | $y = 5 - 2x$ | $y = \f{5}{x} - 2$ == d
>> $x(2 + y) = 5$, donc $2 + y = \f{5}{x}$ et $y = \f{5}{x} - 2$.
''',r'''
#### Exercice Les mûriers platanes {5 points}
Un maire souhaite végétaliser sa ville. Pour cela, il décide de planter des mûriers platanes dans les différents parcs. Ces arbres sont réputés pour leurs qualités d'ombrage et de résistance à la sécheresse.

**Partie A**
Au moment de la plantation, un mûrier platane mesure $1$ mètre. On suppose que, chaque année, la hauteur de l'arbre augmente de $40$ cm.
Pour tout entier naturel $n$, on note $u_n$ la hauteur de l'arbre, en mètres, $n$ années après sa plantation. Ainsi $u_0 = 1$.
1. a. Calculer $u_1$.
   b. Quelle sera la hauteur de l'arbre deux années après sa plantation ?
2. Quelle est la nature de la suite $(u_n)$ ? Justifier.
3. Pour tout entier naturel $n$, exprimer $u_n$ en fonction de $n$.
4. Au bout de combien d'années le mûrier atteindra-t-il $9$ mètres de haut ?

**Partie B**
Au moment de la plantation, l'arbre possède un tronc et deux branches. Un an après la plantation, on observe $4$ nouvelles branches. Deux ans après la plantation, on observe $8$ nouvelles branches. Chaque année, le nombre de nouvelles branches double comme représenté sur le schéma ci-dessous.

MURIER

Pour tout entier naturel $n$, on note $v_n$ le nombre de nouvelles branches $n$ années après la plantation. À la plantation, l'arbre possède $2$ branches, ainsi on pose $v_0 = 2$.
1. Quelle est la nature de la suite $(v_n)$ ? Justifier.
2. a. Un an après la plantation, l'arbre a produit $4$ nouvelles branches. Il possède alors un nombre total de branches égal à $6$. Montrer que, trois ans après sa plantation, l'arbre possède un nombre total de branches égal à $30$.
   b. On donne le programme ci-dessous écrit en langage Python. *Rappel :* `for i in range(n)` permet de répéter `n` fois un ensemble d'instructions.
   ```
   v = 2
   total = 2
   for i in range(10):
       v = 2 * v
       total = total + v
   print(total)
   ```
   La valeur affichée par ce programme est $4 094$. Dans le contexte de l'exercice, que représente la valeur $4 094$ affichée par ce programme ?

::: corrige
**Partie A**

1. a. $40$ cm $= 0,4$ m, donc $u_1 = 1 + 0,4 = 1,4$.
   b. $u_2 = 1,4 + 0,4 = 1,8$ : l'arbre mesurera $1,8$ m.
2. Chaque année, la hauteur augmente de $0,4$ m : $u_{n+1} = u_n + 0,4$. La suite $(u_n)$ est arithmétique de raison $0,4$.
3. $u_n = u_0 + n * 0,4 = 1 + 0,4n$
4. On résout $1 + 0,4n = 9$ : $0,4n = 8$, donc $n = \f{8}{0,4} = 20$. Le mûrier atteindra $9$ m au bout de $20$ ans.

**Partie B**

1. Chaque année, le nombre de nouvelles branches double : $v_{n+1} = 2v_n$. La suite $(v_n)$ est géométrique de raison $2$ et de premier terme $v_0 = 2$.
2. a. $v_0 = 2$, $v_1 = 4$, $v_2 = 8$ et $v_3 = 16$. Le nombre total de branches au bout de trois ans est $2 + 4 + 8 + 16 = 30$.
   b. Au départ, `total` vaut $v_0$. La boucle est répétée $10$ fois : elle ajoute $v_1$, puis $v_2$, et ainsi de suite jusqu'à $v_{10}$.
      $4 094$ est donc le nombre total de branches de l'arbre dix ans après sa plantation.

@rev 2 3 16
:::

#### Exercice Un angle en radians {3 points}
On se place dans le plan muni d'un repère orthonormé. On considère les points $A(-1 ; 5)$, $B(3 ; 5)$ et $C(4 ; 0)$.
1. a. Calculer les coordonnées des vecteurs $\v{AB}$ et $\v{AC}$.
   b. En déduire la valeur du produit scalaire $\v{AB} \cdot \v{AC}$.
2. a. Montrer que $AC = 5\sqrt{2}$. On admet que $AB = 4$.
   b. Écrire l'expression permettant de calculer le produit scalaire $\v{AB} \cdot \v{AC}$ en fonction de l'angle $\widehat{BAC}$.
   c. En déduire une mesure, en radian, de l'angle $\widehat{BAC}$.

!! $\f{1}{\sqrt{2}} = \f{\sqrt{2}}{2}$ ; $\f{5}{\sqrt{50}} = \f{\sqrt{2}}{2}$

::: corrige
1. a. $\v{AB}(3 - (-1) ; 5 - 5)$, soit $\v{AB}(4 ; 0)$, et $\v{AC}(4 - (-1) ; 0 - 5)$, soit $\v{AC}(5 ; -5)$.
   b. $\v{AB} \cdot \v{AC} = 4 * 5 + 0 * (-5) = 20$
2. a. $AC = \sqrt{5^2 + (-5)^2} = \sqrt{50} = \sqrt{25 * 2} = 5\sqrt{2}$
   b. $\v{AB} \cdot \v{AC} = AB * AC * \cos\widehat{BAC} = 20\sqrt{2} * \cos\widehat{BAC}$
   c. $20\sqrt{2} * \cos\widehat{BAC} = 20$, donc $\cos\widehat{BAC} = \f{1}{\sqrt{2}} = \f{\sqrt{2}}{2}$. L'angle $\widehat{BAC}$ mesure $\f{\pi}{4}$ radian.

@rev 11 10
:::

#### Exercice Une courbe et ses tangentes {6 points}
Soit $f$ une fonction définie sur $]0 ; +\infty[$. On a tracé dans le repère ci-dessous la courbe $\C_f$ représentative de la fonction $f$ et la droite $T_A$ tangente à la courbe $\C_f$ au point $A$ de coordonnées $(1 ; 20)$. La droite $T_A$ passe par le point $B$ de coordonnées $(3 ; 10)$.

[[fig: plan(0,7,0,50,py=10,f=[(lambda x:4*x+7+9/x if x>.05 else None,BLUE,(.1,7)),(lambda x:25-5*x,CORAL,(0,5))],pts={'A':(1,20),'B':(3,10)},noms={'A':(9,-8),'B':(-9,9)},textes=[(.75,44,'𝒞_f',BLUE),(4.75,6,'T_A',CORAL)],ux=56,uy=38)]]
1. a. Donner $f(1)$.
   b. Déterminer la valeur de $f'(1)$.
   c. Justifier que l'équation réduite de la tangente $T_A$ à $\C_f$ au point $A$ est $y = -5x + 25$.

Pour la suite de l'exercice, la fonction $f$ est définie sur $]0 ; +\infty[$ par $f(x) = \f{4x^2 + 7x + 9}{x}$. On admet que $f$ est dérivable sur cet intervalle.

2. a. Démontrer que pour tout $x \in ]0 ; +\infty[$, on a $f'(x) = \f{(2x - 3)(2x + 3)}{x^2}$.
   b. Étudier le signe de $f'(x)$ sur $]0 ; +\infty[$.
   c. En déduire les variations de la fonction $f$ sur $]0 ; +\infty[$.
3. Existe-t-il une tangente à $\C_f$ parallèle à la droite d'équation $y = 3x + 5$ ? Justifier votre réponse.

::: corrige
1. a. Le point $A(1 ; 20)$ appartient à $\C_f$ : $f(1) = 20$.
   b. $f'(1)$ est le coefficient directeur de la tangente $T_A$, qui passe par $A(1 ; 20)$ et $B(3 ; 10)$ :
      $f'(1) = \f{10 - 20}{3 - 1} = -5$
   c. $T_A$ a pour équation $y = f'(1)(x - 1) + f(1)$, soit $y = -5(x - 1) + 20 = -5x + 25$.
2. a. $f$ est un quotient. On pose $u(x) = 4x^2 + 7x + 9$ et $v(x) = x$ : $u'(x) = 8x + 7$ et $v'(x) = 1$.
      $$f'(x) = \f{(8x + 7) * x - (4x^2 + 7x + 9) * 1}{x^2} = \f{4x^2 - 9}{x^2} = \f{(2x - 3)(2x + 3)}{x^2}$$
   b. Pour $x > 0$, on a $x^2 > 0$ et $2x + 3 > 0$ : $f'(x)$ est du signe de $2x - 3$.
      $f'(x)$ est négatif sur $]0 ; 1,5[$, nul en $1,5$ et positif sur $]1,5 ; +\infty[$.
   c. $f$ est strictement décroissante sur $]0 ; 1,5]$ et strictement croissante sur $[1,5 ; +\infty[$.
3. Deux droites sont parallèles quand elles ont le même coefficient directeur. On cherche donc $x > 0$ tel que $f'(x) = 3$.
   $\f{4x^2 - 9}{x^2} = 3$ équivaut à $4x^2 - 9 = 3x^2$, soit $x^2 = 9$. Comme $x > 0$, $x = 3$.
   La tangente à $\C_f$ au point d'abscisse $3$ est donc parallèle à la droite d'équation $y = 3x + 5$ : la réponse est oui.

@rev 6 7 8
:::
'''.replace('MURIER',MURIER),L='abcd')

sujet(5,'05-antilles-guyane-juin','Antilles-Guyane 2026','Suite géométrique et Python | Probabilités et variable aléatoire | Produit scalaire, exponentielle',SRC('session 2026'),r'''
?? Une forme factorisée de l'expression $9x^2 - \f{1}{9}$ est :
==2 $\left(3x - \f{1}{3}\right)^2$ | $\left(3x - \f{1}{3}\right)\left(3x + \f{1}{3}\right)$ | $\left(9x - \f{1}{3}\right)^2$ | $\left(9x - \f{1}{3}\right)\left(9x + \f{1}{3}\right)$ == B
>> $9x^2 - \f{1}{9} = (3x)^2 - \left(\f{1}{3}\right)^2$ : on utilise $a^2 - b^2 = (a - b)(a + b)$.
?? On considère la relation $E = \f{x - y}{zt}$. Lorsque $x = 3$, $y = -2$, $z = -3$, $t = -4$, on a :
== $E = \f{1}{12}$ | $E = -\f{5}{12}$ | $E = \f{5}{12}$ | $E = -\f{1}{12}$ == C
>> $E = \f{3 - (-2)}{-3 * (-4)} = \f{5}{12}$
?? On considère une fonction $f$ définie sur l'intervalle $[-5 ; 9]$. On a représenté ci-contre sa courbe représentative dans un repère orthogonal.
On note $A = \f{f(-4)}{f(-1)}$. Laquelle de ces propositions est vraie ?
@fig plan(-5,9,-3,3,f=[(LISSE,CORAL)],u=20)
==2 $A = 0$ | $A < 0$ | $A > 0$ | On ne peut pas connaître le signe de $A$. == B
>> $f(-4)$ est positif et $f(-1)$ est négatif : leur quotient est négatif.
?? On considère l'inéquation sur $\R$ : $(I)$ $-2x + 2 >= 0$. On note $S$ l'ensemble des solutions de l'inéquation $(I)$. On peut affirmer que :
== $S = ]-\infty ; 1]$ | $S = [1 ; +\infty[$ | $S = [-1 ; +\infty[$ | $S = ]-\infty ; -1]$ == A
>> $-2x >= -2$. On divise par $-2$, qui est négatif : $x <= 1$.
?? On considère ci-dessous le tableau de signes d'une fonction $f$ définie sur $\R$.
@@
Une expression possible de $f(x)$ est :
@bas tsigne(['-∞','-3','2','+∞'],[('signe de f(x)','+0-0+')],G=112)
==2 $f(x) = (x + 3)(2 - x)$ | $f(x) = (x + 2)(x - 3)$ | $f(x) = (x - 2)(x + 3)$ | $f(x) = (x + 2)(3 + x)$ == C
>> Les racines sont $-3$ et $2$, et $f(x)$ est positif à l'extérieur : le coefficient de $x^2$ est positif. Seule la réponse C convient.
?? Le prix d'un article baisse de $50$ % puis augmente de $40$ %. Ces deux variations sont équivalentes à :
== une baisse de $0$ % | une baisse de $70$ % | une baisse de $10$ % | une baisse de $30$ % == D
>> $0,5 * 1,4 = 0,7$ : c'est une baisse de $30$ %.
?? On s'intéresse aux adhérents d'une association. On sait que $40$ % d'entre eux sont des hommes et qu'il y a $30$ femmes. Le nombre total d'adhérents de cette association est égal à :
== $70$ | $40$ | $75$ | $50$ == D
>> Les $30$ femmes représentent $60$ % des adhérents : $\f{30}{0,6} = 50$.
?? On considère un réel $a$ quelconque, différent de $0$. Une seule de ces égalités est vraie. Laquelle ?
== $\f{a^8}{a^{-5}} = a^3$ | $\f{a^{30}}{a^2} = a^{15}$ | $\left(a^{10}\right)^3 = a^{13}$ | $\f{a * a^5}{a^2} = a^4$ == D
>> $\f{a * a^5}{a^2} = a^{1 + 5 - 2} = a^4$. Les autres valent $a^{13}$, $a^{28}$ et $a^{30}$.
'''.replace('LISSE','__import__("gen").lisse([(-5,3),(-3,0),(-1,-2),(2,0),(4,2),(6,0),(9,-2)])'),r'''
#### Exercice La valeur d'une voiture {5 points}
On s'intéresse à l'évolution de la valeur d'une voiture. En janvier 2025, la valeur de la voiture est égale à $10 000$ euros. On suppose qu'ensuite, chaque année, la valeur diminue de $10$ %.
Pour tout entier naturel $n$, on note $u_n$ la valeur de la voiture, en euros, au mois de janvier de l'année $2025 + n$. On a donc $u_0 = 10 000$.
1. a. Calculer la valeur de la voiture en janvier 2026.
   b. Justifier que pour tout entier naturel $n$, on a $u_{n+1} = 0,9\,u_n$.
2. En déduire la nature de la suite $(u_n)$ et préciser sa raison.
3. a. Pour tout entier naturel $n$, exprimer le terme $u_n$ en fonction de $n$.
   b. En déduire la valeur de la voiture en janvier 2030. On pourra s'aider de l'aide aux calculs ci-dessous.
4. On considère le programme Python ci-dessous. Recopier et compléter ce programme afin qu'il renvoie, après exécution, la plus petite valeur de $n$ telle que $u_n < A$, où $A$ est un nombre réel strictement positif.
   ```
   def seuil(A):
       N = 0
       U = 10000
       while ......... :
           U = .........
           N = N + 1
       return N
   ```
5. L'exécution de ce programme, pour plusieurs valeurs de $A$, donne les résultats suivants :
   ```
   >>> seuil(7500)
   3
   >>> seuil(5000)
   7
   >>> seuil(2500)
   14
   >>> seuil(2000)
   16
   ```
   a. Interpréter, dans le contexte de l'exercice, le résultat obtenu lors de l'appel `seuil(5000)`.
   b. Déterminer, en expliquant la démarche, l'année à partir de laquelle la voiture aura perdu plus des trois quarts de sa valeur initiale.

!! $0,9^4 = 0,6561$ ; $0,9^5 = 0,59049$ ; $0,9^6 = 0,531441$

::: corrige
1. a. $10 000 * 0,9 = 9 000$ : en janvier 2026, la voiture vaut $9 000$ €.
   b. Diminuer de $10$ %, c'est multiplier par $1 - 0,1 = 0,9$. Donc, pour tout entier naturel $n$, $u_{n+1} = 0,9\,u_n$.
2. On passe d'un terme au suivant en multipliant toujours par $0,9$ : la suite $(u_n)$ est géométrique de raison $0,9$.
3. a. $u_n = u_0 * 0,9^n = 10 000 * 0,9^n$
   b. $2030 = 2025 + 5$, et $u_5 = 10 000 * 0,9^5 = 10 000 * 0,59049 = 5 904,9$.
      En janvier 2030, la voiture vaut $5 904,90$ €.
4. On continue tant que la valeur n'est pas strictement inférieure à $A$, c'est-à-dire tant que `U >= A`.
   ```
   def seuil(A):
       N = 0
       U = 10000
       while U >= A:
           U = 0.9 * U
           N = N + 1
       return N
   ```
5. a. $7$ est le plus petit entier $n$ tel que $u_n < 5 000$, et $2025 + 7 = 2032$ : c'est en janvier 2032 que la valeur de la voiture sera pour la première fois inférieure à $5 000$ €.
   b. Quand la voiture a perdu plus des trois quarts de sa valeur, il lui reste moins du quart de sa valeur initiale, c'est-à-dire moins de $\f{10 000}{4} = 2 500$ €.
      `seuil(2500)` renvoie $14$, et $2025 + 14 = 2039$ : c'est à partir de 2039.

@rev 3 16
:::

#### Exercice Les spectateurs du cinéma {5 points}
On s'intéresse à l'ensemble des spectateurs d'un cinéma. On désigne par le terme JEUNE un spectateur âgé de 18 ans ou moins. On désigne par le terme ABONNÉ un spectateur ayant souscrit un abonnement à ce cinéma. Une étude a permis d'établir les résultats suivants :
- $60$ % des spectateurs sont abonnés ;
- parmi les spectateurs abonnés, $40$ % sont jeunes ;
- parmi les spectateurs n'étant pas abonnés, $20$ % sont jeunes.

On interroge au hasard un spectateur et on considère les évènements suivants :
- $A$ : « le spectateur est abonné » ;
- $J$ : « le spectateur est jeune ».

1. Reproduire et compléter l'arbre pondéré ci-dessous décrivant la situation.

[[fig: arbre([('A','…',[('J','…'),('~J','…')]),('~A','…',[('J','…'),('~J','…')])])]]
2. Calculer la probabilité $P(A \cap J)$ et interpréter le résultat dans le contexte de l'exercice.
3. Démontrer que $P(J) = 0,32$.
4. On considère l'affirmation suivante : « Si on interroge un spectateur jeune au hasard, il y a plus d'une chance sur deux qu'il soit abonné. » Cette affirmation est-elle exacte ? Justifier.
5. Le prix d'une place de cinéma est fixé selon les règles suivantes :
   - un spectateur non abonné paie sa place $5$ euros, quel que soit son âge ;
   - un spectateur abonné et n'étant pas jeune paie sa place $2$ euros ;
   - un spectateur abonné et jeune ne paie pas sa place : c'est gratuit.

   On note $X$ la variable aléatoire qui, à un spectateur choisi au hasard, donne le prix qu'il doit payer pour sa place de cinéma.
   a. Déterminer la loi de probabilité de la variable aléatoire $X$.
   b. Calculer l'espérance de la variable aléatoire $X$ et interpréter le résultat dans le contexte de l'exercice.

::: corrige
1. On complète l'arbre avec les données de l'énoncé.

[[fig: arbre([('A','0,6',[('J','0,4'),('~J','0,6')]),('~A','0,4',[('J','0,2'),('~J','0,8')])])]]
2. $P(A \cap J) = 0,6 * 0,4 = 0,24$ : $24$ % des spectateurs sont à la fois abonnés et jeunes.
3. $A$ et $~A$ forment une partition de l'univers. D'après la formule des probabilités totales :
   $P(J) = P(A \cap J) + P(~A \cap J) = 0,24 + 0,4 * 0,2 = 0,24 + 0,08 = 0,32$
4. $P_J(A) = \f{P(A \cap J)}{P(J)} = \f{0,24}{0,32} = \f{24}{32} = 0,75$
   $0,75 > 0,5$ : l'affirmation est exacte.
5. a. $P(X = 0) = P(A \cap J) = 0,24$ ; $P(X = 2) = P(A \cap ~J) = 0,6 * 0,6 = 0,36$ ; $P(X = 5) = P(~A) = 0,4$.

   <table class="tab"><tr><td><b>$k$</b></td><td>$0$</td><td>$2$</td><td>$5$</td></tr><tr><td><b>$P(X = k)$</b></td><td>$0,24$</td><td>$0,36$</td><td>$0,4$</td></tr></table>

   b. $E(X) = 0 * 0,24 + 2 * 0,36 + 5 * 0,4 = 0,72 + 2 = 2,72$
      Sur un grand nombre de spectateurs, une place est payée en moyenne $2,72$ €.

@rev 13 14
:::

#### Exercice Vrai ou faux {4 points}
<i class="saut"></i>

Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse, en justifiant la réponse. Une réponse non justifiée n'est pas prise en compte. *Les deux questions sont indépendantes.*
1. Dans le plan rapporté à un repère orthonormé, on considère les points $A(2 ; 0)$, $B(3 ; 2)$ et $C(0 ; 4)$.
   **Affirmation :** les droites $(AB)$ et $(AC)$ sont perpendiculaires.
2. On considère la fonction $f$ définie sur $\R$ par $f(x) = (3x - 1)\e^x$. On note $\C$ sa courbe représentative dans un repère orthogonal du plan. On admet que la fonction $f$ est dérivable sur $\R$.
   a. **Affirmation :** la fonction $f$ est croissante sur $\R$.
   b. **Affirmation :** la tangente à la courbe $\C$ au point d'abscisse $0$ a pour équation $y = 2x - 1$.

::: corrige
1. **Faux.** $\v{AB}(1 ; 2)$ et $\v{AC}(-2 ; 4)$, donc $\v{AB} \cdot \v{AC} = 1 * (-2) + 2 * 4 = 6$.
   Le produit scalaire n'est pas nul : les droites $(AB)$ et $(AC)$ ne sont pas perpendiculaires.
2. a. **Faux.** On dérive le produit : $f'(x) = 3\e^x + (3x - 1)\e^x = (3x + 2)\e^x$.
      Comme $\e^x > 0$, $f'(x)$ est du signe de $3x + 2$. Pour $x < -\f{2}{3}$, $f'(x)$ est négatif : $f$ est décroissante sur $\left]-\infty ; -\f{2}{3}\right]$.
   b. **Vrai.** $f(0) = -1 * \e^0 = -1$ et $f'(0) = 2\e^0 = 2$. La tangente a pour équation $y = f'(0)(x - 0) + f(0)$, soit $y = 2x - 1$.

@rev 11 6 7 8 9
:::
''')
_T=[('0','1,00'),('1','1,03'),('2','1,05'),('3','1,08'),('4','1,10'),('5','1,13'),('6','1,16'),('7','1,19'),('8','1,22'),('9','1,25'),('10','1,28'),('11','1,31'),('12','1,34'),('13','1,38'),('14','1,41'),('15','1,45'),('16','1,48'),('17','1,52'),('18','1,56'),('19','1,60'),('20','1,64'),('21','1,68')]
def tabl(L): return '<table class="tab mini"><tr><td><b>$n$</b></td>'+''.join(f'<td>${a}$</td>' for a,_ in L)+'</tr><tr><td><b>$1,025^n$</b></td>'+''.join(f'<td>${b}$</td>' for _,b in L)+'</tr></table>'
sujet(6,'06-polynesie-juin','Polynésie 2026','Probabilités et suite géométrique | Fonction exponentielle | Tangente commune',SRC('session 2026'),r'''
?? Un article coûte $40$ € et subit une augmentation de $30$ %. Combien coûte-t-il après cette augmentation ?
== $40,30$ € | $52$ € | $12$ € | $70$ € == B
>> $40 * 1,3 = 52$
?? On considère l'équation $(-0,5x + 3)(-5x - 4) = 0$. Les solutions de cette équation sont :
== $\f{0,5}{3}$ et $\f{5}{4}$ | $\f{0,5}{3}$ et $-0,8$ | $6$ et $0,8$ | $6$ et $-0,8$ == D
>> $-0,5x + 3 = 0$ donne $x = \f{3}{0,5} = 6$, et $-5x - 4 = 0$ donne $x = -\f{4}{5} = -0,8$.
?? Un entraîneur choisit $8$ joueurs dans une équipe. Cela représente $20$ % de l'équipe. Combien y a-t-il de joueurs dans l'équipe ?
== $16$ | $20$ | $40$ | $32$ == C
>> $20$ %, c'est un cinquième : $8 * 5 = 40$.
?? On peut calculer l'énergie cinétique d'un objet en mouvement. Cette énergie est notée $E_C$ et elle est donnée par la formule $E_C = \f{1}{2}mv^2$ (où $E_C$ s'exprime en joules, $m$ représente la masse de l'objet en kg et $v$ sa vitesse en m/s).
L'expression permettant d'exprimer la vitesse $v$ en fonction de $E_C$ et de $m$ est :
== $v = \f{{E_C}^2}{2m}$ | $v = \sqrt{\f{2E_C}{m}}$ | $v = \sqrt{\f{E_C}{2m}}$ | $v = \sqrt{2mE_C}$ == B
>> $2E_C = mv^2$, donc $v^2 = \f{2E_C}{m}$. Une vitesse est positive : $v = \sqrt{\f{2E_C}{m}}$.
?? On a représenté ci-contre la courbe de la fonction inverse définie sur $\R^{\ast}$ par $f(x) = \f{1}{x}$. L'ensemble des solutions de l'inéquation $\f{1}{x} >= 2$ est :
@fig plan(-3,3,-3,3,f=[(lambda x:1/x,CORAL,(-3,-.33334)),(lambda x:1/x,CORAL,(.33334,3))],u=26)
==2 $\left]0 ; \f{1}{2}\right]$ | $]0 ; 2]$ | $[2 ; +\infty[$ | $]-\infty ; 0[ \cup \left[\f{1}{2} ; +\infty\right[$ == A
>> $\f{1}{x} = 2$ pour $x = \f{1}{2}$. La courbe est au-dessus de la droite d'équation $y = 2$, ou la coupe, pour $0 < x <= \f{1}{2}$.
?? Le nombre $2^9 * 5^7$ est égal à :
== $10^{16}$ | $4 * 10^7$ | $10^{63}$ | $4 * 10^{14}$ == B
>> $2^9 * 5^7 = 2^2 * 2^7 * 5^7 = 4 * 10^7$
?? Parmi les équations réduites de droites proposées, laquelle est celle de la droite $(d)$ tracée dans le repère ci-dessous ?
@bas plan(-2,9,-1,7,f=[(lambda x:5.2-.6*x,CORAL)],textes=[(-1.55,5.35,'(d)',CORAL)],ux=26,uy=22)
== $y = -5,2x + 8,6$ | $y = 0,6x + 5,2$ | $y = 5,2x + 8,6$ | $y = -0,6x + 5,2$ == D
>> La droite descend : le coefficient directeur est négatif. Elle coupe l'axe des ordonnées un peu au-dessus de $5$ : l'ordonnée à l'origine est $5,2$. Seule la réponse D convient.
?? Quelle est la forme factorisée de l'expression $16x^2 - (x + 1)^2$ ?
== $(3x - 1)^2$ | $(3x - 1)(5x + 1)$ | $(15x - 1)^2$ | $(15x - 1)(17x + 1)$ == B
>> $(4x)^2 - (x + 1)^2 = (4x - x - 1)(4x + x + 1) = (3x - 1)(5x + 1)$
''',r'''
#### Exercice Le club de vacances {8 points}
**Partie A**
Un club de vacances propose deux types d'activités à ses clients : des randonnées le matin et des activités nautiques l'après-midi. On sait que :
- un quart des clients participent aux randonnées ;
- parmi les clients ayant choisi de faire une randonnée le matin, la moitié s'inscrit aussi aux activités nautiques de l'après-midi ;
- parmi les clients n'ayant pas choisi de faire une randonnée le matin, un tiers s'inscrit aux activités nautiques de l'après-midi.

On choisit un client du club de vacances au hasard et on note :
- $R$ l'évènement : « le client participe à la randonnée » ;
- $N$ l'évènement : « le client participe aux activités nautiques ».

1. Recopier et compléter l'arbre de probabilité représentant la situation.

[[fig: arbre([('R','…',[('N','…'),('~N','…')]),('~R','…',[('N','…'),('~N','…')])])]]
2. Montrer que la probabilité que le client participe aux activités nautiques est de $\f{3}{8}$.
3. Sachant que le client a participé aux activités nautiques de l'après-midi, quelle est la probabilité qu'il ait fait la randonnée du matin ?
4. Les évènements $R$ et $N$ sont-ils indépendants ? Justifier.

**Partie B**
En 2025, le club a accueilli $400$ clients. Son directeur projette la fréquentation du club dans les années à venir en modélisant le nombre de clients du club les années suivantes par la suite $(u_n)$ définie par $u_0 = 400$ et, pour tout entier naturel $n$, $u_{n+1} = 1,025\,u_n$, où $u_n$ représente le nombre de clients du club pour l'année $2025 + n$.
1. Donner la nature de la suite $(u_n)$ en précisant sa raison.
2. Selon ce modèle, quel est le taux d'évolution annuel de la fréquentation de ce club de vacances ?
3. a. Recopier et compléter la fonction `seuil`, codée en Python, afin qu'elle renvoie la plus petite valeur de $n$ telle que $u_n$ soit supérieure ou égale à $k$, où $k$ est un entier naturel non nul.
   ```
   def seuil(k):
       u = 400
       n = 0
       while ......... :
           n = .........
           u = .........
       return .........
   ```
   b. Le tableau ci-dessous a été extrait d'une feuille automatisée de calcul donnant les valeurs arrondies au centième de $1,025^n$ pour certaines valeurs de $n$.

   TAB1

   TAB2

   Déterminer la valeur renvoyée par `seuil(600)`, où `seuil` est la fonction codée en Python donnée en **3. a.** Interpréter ce résultat dans le contexte de l'exercice.

!! $400 * 1,5 = 600$

::: corrige
**Partie A**

1. On complète l'arbre avec les données de l'énoncé.

[[fig: arbre([('R','1/4',[('N','1/2'),('~N','1/2')]),('~R','3/4',[('N','1/3'),('~N','2/3')])],h=42)]]
2. $R$ et $~R$ forment une partition de l'univers. D'après la formule des probabilités totales :
   $P(N) = P(R \cap N) + P(~R \cap N) = \f{1}{4} * \f{1}{2} + \f{3}{4} * \f{1}{3} = \f{1}{8} + \f{1}{4} = \f{3}{8}$
3. $P_N(R) = \f{P(R \cap N)}{P(N)} = \f{1}{8} \div \f{3}{8} = \f{1}{8} * \f{8}{3} = \f{1}{3}$
4. $P_R(N) = \f{1}{2}$ et $P(N) = \f{3}{8}$. Ces deux nombres sont différents : $R$ et $N$ ne sont pas indépendants.

**Partie B**

1. On passe d'un terme au suivant en multipliant par $1,025$ : la suite $(u_n)$ est géométrique de raison $1,025$.
2. $1,025 = 1 + \f{2,5}{100}$ : la fréquentation augmente de $2,5$ % par an.
3. a. On continue tant que `u` est strictement inférieur à `k`.
   ```
   def seuil(k):
       u = 400
       n = 0
       while u < k:
           n = n + 1
           u = 1.025 * u
       return n
   ```
   b. $u_n = 400 * 1,025^n$. Comme $400 * 1,5 = 600$, on a $u_n >= 600$ quand $1,025^n >= 1,5$.
      Dans le tableau, $1,025^{16} \approx 1,48$ et $1,025^{17} \approx 1,52$ : `seuil(600)` renvoie $17$.
      $2025 + 17 = 2042$ : selon ce modèle, c'est en 2042 que le club accueillera pour la première fois au moins $600$ clients.

@rev 13 3 16
:::

#### Exercice Deux courbes qui se raccordent {6 points}
<i class="saut"></i>

**Partie A**
On considère la fonction $f$ définie sur $\R$ par $f(x) = \left(\f{1}{2}x + 1\right)\e^{-x}$. On note $(\C_f)$ sa courbe représentative dans un repère orthonormé. On admet que la fonction $f$ est dérivable sur $\R$ et on désigne par $f'$ sa fonction dérivée.
1. Démontrer que, pour tout réel $x$, $f'(x) = \left(-\f{1}{2}x - \f{1}{2}\right)\e^{-x}$.
2. Étudier les variations de la fonction $f$ sur $\R$.
3. L'affirmation « Pour tout réel $x$, $f(x) <= 2$ » est-elle vraie ou fausse ? Justifier.
4. Déterminer l'équation réduite de la tangente à $(\C_f)$ au point d'abscisse $0$.

!! $\e^1 \approx 2,7$ ; $\e^{-1} \approx 0,4$ ; $\e^2 \approx 7,4$

**Partie B**
Soit $g$ la fonction polynôme du second degré définie par $g(x) = 0,5x^2 + bx + c$, où $b$ et $c$ sont deux réels. On crée la courbe représentée ci-dessous, constituée des deux éléments suivants :
- une partie de la courbe $(\C_f)$ représentative de la fonction $f$ définie dans la **partie A** sur l'intervalle $[-2 ; 0]$ ;
- une partie de la courbe $(\C_g)$ représentative de la fonction $g$ sur l'intervalle $[0 ; 3]$.

[[fig: plan(-3,4,-1,5,f=[(lambda x:(x/2+1)*math.exp(-x),CORAL,(-2,0)),(lambda x:x*x/2-x/2+1,BLUE,(0,3))],pts={'M':(0,1)},noms={'M':(9,-9)},textes=[(-1.35,1.75,'𝒞_f',CORAL),(2.05,2.85,'𝒞_g',BLUE)],u=38)]]
Le but de cette partie est de déterminer les valeurs des réels $b$ et $c$.
1. Le point $M(0 ; 1)$ appartient aux deux courbes $(\C_f)$ et $(\C_g)$. Démontrer que $c = 1$.
2. Au point $M(0 ; 1)$, les courbes $(\C_f)$ et $(\C_g)$ admettent la même tangente. Déterminer la valeur de $b$.

::: corrige
**Partie A**

1. On pose $u(x) = \f{1}{2}x + 1$ et $v(x) = \e^{-x}$. On a $u'(x) = \f{1}{2}$ et $v'(x) = -\e^{-x}$.
   $$f'(x) = \f{1}{2}\e^{-x} - \left(\f{1}{2}x + 1\right)\e^{-x} = \left(-\f{1}{2}x - \f{1}{2}\right)\e^{-x}$$
2. Pour tout réel $x$, $\e^{-x} > 0$ : $f'(x)$ est du signe de $-\f{1}{2}x - \f{1}{2}$, c'est-à-dire de $-(x + 1)$.
   $f'(x)$ est positif sur $]-\infty ; -1[$, nul en $-1$ et négatif sur $]-1 ; +\infty[$.
   $f$ est strictement croissante sur $]-\infty ; -1]$ et strictement décroissante sur $[-1 ; +\infty[$.
3. D'après la question 2, $f$ admet un maximum en $-1$ : $f(-1) = \left(-\f{1}{2} + 1\right)\e^1 = \f{\e}{2} \approx 1,35$.
   Pour tout réel $x$, $f(x) <= \f{\e}{2}$, et $\f{\e}{2} < 2$ : l'affirmation est vraie.
4. $f(0) = 1 * \e^0 = 1$ et $f'(0) = -\f{1}{2}\e^0 = -\f{1}{2}$. La tangente a pour équation $y = f'(0)(x - 0) + f(0)$, soit $y = -\f{1}{2}x + 1$.

**Partie B**

1. $M(0 ; 1)$ appartient à $(\C_g)$, donc $g(0) = 1$. Or $g(0) = 0,5 * 0^2 + b * 0 + c = c$. Donc $c = 1$.
2. Les deux courbes ont la même tangente en $M$, donc $g'(0) = f'(0) = -\f{1}{2}$.
   Pour tout réel $x$, $g'(x) = 0,5 * 2x + b = x + b$, donc $g'(0) = b$. On obtient $b = -\f{1}{2}$.

@rev 6 7 8 9
:::
'''.replace('TAB1',tabl(_T[:11])).replace('TAB2',tabl(_T[11:])))
json.dump(INDEX,open('i2.json','w'))
