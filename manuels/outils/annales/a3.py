from gen import *
sujet(7,'07-asie','Asie 2026','Suite, exponentielle et Python | Cercle et produit scalaire',SRC('session 2026'),r'''
?? On considère la fonction $f$ définie sur $[-5 ; 4]$ représentée dans le repère ci-contre.
Sur $[-5 ; 4]$, l'équation $f(x) = -1$ admet :
@fig plan(-5,4,-5,6,f=[(__import__('gen').bez([((-5,-2),(-4.5,-1),(-4.5,-1),(-4,2)),((-4,2),(-3.5,5),(-3,6.5),(-2,5)),((-2,5),(-1,3.5),(-.5,3.5),(0,3)),((0,3),(.5,2.5),(.8,1.8),(1,1)),((1,1),(1.5,-1),(1.75,-2),(2,-3)),((2,-3),(2.1,-3.4),(2.5,-5.5),(3,-4)),((3,-4),(3.5,-2.5),(3.5,-1),(4,2))]),CORAL)],ux=23,uy=17)
==2 zéro solution. | une seule solution. | deux solutions. | trois solutions. == D
>> La droite d'équation $y = -1$ coupe la courbe en trois points : l'équation a trois solutions.
?? Multiplier un nombre par $0,6$ revient à le diminuer de :
== $4$ % | $6$ % | $40$ % | $60$ % == C
>> $1 - 0,6 = 0,4$, soit une diminution de $40$ %.
?? L'équation réduite de la droite représentée dans le repère ci-dessous est :
@bas plan(-1,8,-1,3,f=[(lambda x:2-x/3,CORAL)],u=26)
== $y = -2x + 6$ | $y = 6x + 2$ | $y = -\f{1}{3}x + 2$ | $y = -3x + 2$ == C
>> La droite coupe l'axe des ordonnées à $2$ et passe par $(6 ; 0)$ : elle descend de $2$ quand on avance de $6$. Son coefficient directeur est $-\f{2}{6} = -\f{1}{3}$.
?? Un club de sport possède $200$ adhérents répartis comme l'indique le tableau ci-dessous :
@@
On choisit au hasard un adhérent du club. On note les évènements suivants :
- $E$ : « La personne choisie est un enfant. »
- $V$ : « La personne choisie pratique le volley-ball. »

On note $P_E(V)$ la probabilité que la personne choisie pratique le volley-ball sachant que c'est un enfant. La probabilité $P_E(V)$ est égale à :
@btab <table class="tab"><tr><th></th><th>Volley-ball</th><th>Basket-ball</th><th>Total</th></tr><tr><td>Enfant</td><td>$80$</td><td>$50$</td><td>$130$</td></tr><tr><td>Adulte</td><td>$30$</td><td>$40$</td><td>$70$</td></tr><tr><td>Total</td><td>$110$</td><td>$90$</td><td>$200$</td></tr></table>
== $\f{8}{13}$ | $\f{8}{11}$ | $\f{8}{20}$ | $\f{11}{13}$ == A
>> Parmi les $130$ enfants, $80$ font du volley-ball : $\f{80}{130} = \f{8}{13}$.
?? Soient $A$ et $B$ deux évènements. En s'appuyant sur l'arbre pondéré ci-contre, calculer $P(B)$.
@fig arbre([('A','0,4',[('B','0,3'),('~B','0,7')]),('~A','0,6',[('B','0,1'),('~B','0,9')])],h=28)
== $0,4$ | $0,18$ | $0,72$ | $0,03$ == B
>> $P(B) = 0,4 * 0,3 + 0,6 * 0,1 = 0,12 + 0,06 = 0,18$
?? On a représenté une fonction affine $f$ et une fonction polynôme du second degré $g$ définies sur $\R$.
L'ensemble $S$ des solutions de l'inéquation $f(x) < g(x)$ est :
@fig plan(-3,5,-2,4,f=[(lambda x:.5-x,CORAL),(lambda x:.5*(x-1)**2-2,BLUE)],u=26)
==2 $S = ]-2 ; 2[$ | $S = ]-\infty ; -2[ \cup ]2 ; +\infty[$ | $S = ]-1 ; 0,5[ \cup ]3 ; +\infty[$ | $S = ]-1 ; 3[$ == B
>> La droite et la parabole se coupent aux points d'abscisses $-2$ et $2$. La droite est sous la parabole à l'extérieur de ces deux valeurs.
?? Pour $y$ réel non nul, on définit $x$ par $x = 3 + \f{5}{y}$. On peut affirmer que :
== $y = \f{x}{8}$ | $y = \f{x - 3}{5}$ | $y = \f{8}{x}$ | $y = \f{5}{x - 3}$ == D
>> $x - 3 = \f{5}{y}$, donc $y(x - 3) = 5$ et $y = \f{5}{x - 3}$.
?? On considère la série statistique suivante :
@@
On note $M_e$ sa médiane et $\overline{x}$ sa moyenne. On peut affirmer que :
@btab <table class="tab"><tr><td>Valeur</td><td>$0$</td><td>$10$</td><td>$20$</td><td>$30$</td><td>$100$</td></tr><tr><td>Effectif</td><td>$3$</td><td>$1$</td><td>$2$</td><td>$2$</td><td>$2$</td></tr></table>
== $M_e = \overline{x}$ | $M_e > \overline{x}$ | $M_e < \overline{x}$ | $M_e > 30$ == C
>> L'effectif total est $10$. La $5$e et la $6$e valeur sont égales à $20$ : $M_e = 20$. La moyenne est $\f{10 + 40 + 60 + 200}{10} = 31$, et $20 < 31$.
''',r'''
#### Exercice Le niveau du lac {7 points}
Un lac qui alimente une région en électricité voit son niveau d'eau baisser depuis le début des années 2000. En 2020, le niveau du lac était d'environ $1 100$ mètres au-dessus du niveau de la mer.
En dessous de $1 020$ mètres, le niveau du lac est insuffisant pour permettre la production d'énergie hydroélectrique.

**Partie A : étude d'un modèle discret**
Dans cette partie, on estime que le niveau du lac, mesuré au-dessus du niveau de la mer, baisse de $1$ % tous les ans.
On définit la suite $(u_n)$ telle que $u_n$ représente le niveau du lac en mètres $n$ années après 2020, c'est-à-dire en $2020 + n$. On a alors $u_0 = 1 100$.

!! $1 100 * 0,99 = 1 089$ ; $1 100 * 0,01 = 11$ ; $1 100 * 0,9 = 990$

1. Calculer $u_1$ et interpréter ce résultat.
2. a. Pour tout entier naturel $n$, exprimer $u_{n+1}$ en fonction de $u_n$.
   b. En déduire la nature de la suite $(u_n)$. On précisera sa raison.
   c. Pour tout entier naturel $n$, en déduire une expression de $u_n$ en fonction de $n$.
3. Écrire le calcul qui permet d'estimer le niveau du lac en 2028. On ne demande pas d'effectuer ce calcul.
4. Recopier et compléter le programme écrit en langage Python ci-dessous afin qu'il affiche le nombre d'années après 2020 à partir duquel le niveau du lac sera insuffisant pour produire de l'énergie hydroélectrique.
   ```
   u = 1100
   n = 0
   while ......... :
       n = n + 1
       u = .........
   print(n)
   ```

**Partie B : étude d'un modèle continu**
Dans cette partie, l'évolution du niveau du lac est modélisée par une fonction $f$ définie sur l'intervalle $[0 ; +\infty[$ par :
$$f(t) = 1 050\,\e^{-0,01t} + 50$$
où $f(t)$ est le niveau du lac en mètres et $t$ le temps écoulé en années, depuis 2020.
1. Le modèle proposé est-il cohérent avec le niveau du lac en 2020 ? Justifier votre réponse.
2. Montrer que, pour tout réel $t$ de l'intervalle $[0 ; +\infty[$, $f'(t) = -10,5\,\e^{-0,01t}$.
3. En déduire le sens de variation de la fonction $f$ sur l'intervalle $[0 ; +\infty[$. Justifier.
4. On donne ci-dessous $\C_f$ la courbe représentative de la fonction $f$ dans un repère orthogonal.
   Lire, avec la précision permise par le graphique, l'année à partir de laquelle le niveau du lac sera insuffisant pour produire de l'énergie hydroélectrique.

[[fig: plan(0,10,1000,1110,py=10,f=[(lambda x:1050*math.exp(-.01*x)+50,CORAL,(0,9.75))],textes=[(2.2,1084,'𝒞_f',CORAL)],ux=46,uy=17)]]

::: corrige
**Partie A**

1. Baisser de $1$ %, c'est multiplier par $0,99$ : $u_1 = 1 100 * 0,99 = 1 089$. En 2021, le niveau du lac est estimé à $1 089$ mètres.
2. a. Pour tout entier naturel $n$, $u_{n+1} = 0,99\,u_n$.
   b. On passe d'un terme au suivant en multipliant toujours par $0,99$ : la suite $(u_n)$ est géométrique de raison $0,99$.
   c. $u_n = u_0 * 0,99^n = 1 100 * 0,99^n$
3. $2028 = 2020 + 8$ : le niveau du lac en 2028 est $u_8 = 1 100 * 0,99^8$.
4. La production est possible tant que le niveau est supérieur ou égal à $1 020$ m.
   ```
   u = 1100
   n = 0
   while u >= 1020:
       n = n + 1
       u = 0.99 * u
   print(n)
   ```

**Partie B**

1. $f(0) = 1 050 * \e^0 + 50 = 1 050 + 50 = 1 100$ : c'est bien le niveau du lac en 2020. Le modèle est cohérent.
2. La dérivée de $t \mapsto \e^{-0,01t}$ est $t \mapsto -0,01\,\e^{-0,01t}$, et celle de la constante $50$ est nulle.
   $f'(t) = 1 050 * (-0,01)\,\e^{-0,01t} = -10,5\,\e^{-0,01t}$
3. Pour tout $t$ de $[0 ; +\infty[$, $\e^{-0,01t} > 0$ et $-10,5 < 0$, donc $f'(t) < 0$ : $f$ est strictement décroissante sur $[0 ; +\infty[$.
4. La courbe passe sous la droite d'équation $y = 1 020$ un peu avant $t = 8$ (vers $7,9$). Or $2020 + 8 = 2028$ : le niveau du lac sera insuffisant à partir de 2028.

@rev 3 16 9 8
:::

#### Exercice Un seul angle droit {7 points}
On se place dans un repère orthonormé $(O ; \vec{\imath}, \vec{\jmath})$ pour l'ensemble de l'exercice.

**Partie A : étude d'un cercle**
*Cette partie est indépendante des parties B et C qui suivent.*
<div class="qf"><div>

On considère le cercle $\C$ de centre $A(3 ; 1)$ et de rayon $r = \f{\sqrt{37}}{2}$.

</div>CERCLE</div>

!! $9,25 = \f{37}{4}$ ; $8,75 = \f{35}{4}$ ; $0,5^2 = 0,25$

1. Justifier que le cercle $\C$ admet pour équation : $(x - 3)^2 + (y - 1)^2 = \f{37}{4}$.
2. Démontrer que le point $B(6 ; 0,5)$ appartient au cercle $\C$.

Pour la suite de l'exercice, on considère la figure ci-dessous et les données suivantes :
- l'équation de la courbe $\mathcal{H}$ est $y = \f{3}{x}$ pour $x$ strictement positif ;
- les coordonnées des points sont : $A(3 ; 1)$, $B(6 ; 0,5)$ et $D(4 ; 2)$.

[[fig: plan(-1,10,-1,4,f=[(lambda x:3/x if x>0 else None,CORAL,(.75,10))],pts={'A':(3,1),'B':(6,.5),'D':(4,2)},noms={'A':(-9,9),'B':(7,-8),'D':(8,-8)},textes=[(8.6,.72,'ℋ',CORAL)],u=33)]]
On considère un point $M$ mobile sur la courbe $\mathcal{H}$, d'abscisse $x > 0$. L'objectif des deux parties suivantes est de démontrer qu'il n'existe qu'un seul point $M$ tel que l'angle $\widehat{DAM}$ soit droit.

**Partie B : étude d'un cas particulier**
1. Justifier que le point $B$ appartient à la courbe $\mathcal{H}$.
2. a. Déterminer les coordonnées des vecteurs $\v{AD}$ et $\v{AB}$.
   b. En déduire le produit scalaire $\v{AD} \cdot \v{AB}$.
   c. L'angle $\widehat{DAB}$ est-il droit ? Justifier.

**Partie C : étude du cas général**
1. Résoudre dans $\R$ l'équation $x^2 - 4x + 3 = 0$.
2. On rappelle que $M$ est un point sur la courbe $\mathcal{H}$ d'abscisse $x > 0$. Démontrer qu'il n'existe qu'un seul point $M$ tel que l'angle $\widehat{DAM}$ est droit.

::: corrige
**Partie A**

1. Un cercle de centre $A(3 ; 1)$ et de rayon $r$ a pour équation $(x - 3)^2 + (y - 1)^2 = r^2$. Ici, $r^2 = \left(\f{\sqrt{37}}{2}\right)^2 = \f{37}{4}$.
2. $(6 - 3)^2 + (0,5 - 1)^2 = 9 + 0,25 = 9,25 = \f{37}{4}$. Les coordonnées de $B$ vérifient l'équation : $B$ appartient au cercle $\C$.

**Partie B**

1. $\f{3}{6} = 0,5$ : les coordonnées de $B(6 ; 0,5)$ vérifient $y = \f{3}{x}$, donc $B$ appartient à $\mathcal{H}$.
2. a. $\v{AD}(4 - 3 ; 2 - 1)$, soit $\v{AD}(1 ; 1)$, et $\v{AB}(6 - 3 ; 0,5 - 1)$, soit $\v{AB}(3 ; -0,5)$.
   b. $\v{AD} \cdot \v{AB} = 1 * 3 + 1 * (-0,5) = 2,5$
   c. Le produit scalaire n'est pas nul : l'angle $\widehat{DAB}$ n'est pas droit.

**Partie C**

1. $\Delta = (-4)^2 - 4 * 1 * 3 = 4$. Les solutions sont $\f{4 - 2}{2} = 1$ et $\f{4 + 2}{2} = 3$.
2. Le point $M$ a pour coordonnées $\left(x ; \f{3}{x}\right)$, donc $\v{AM}\left(x - 3 ; \f{3}{x} - 1\right)$.
   $$\v{AD} \cdot \v{AM} = 1 * (x - 3) + 1 * \left(\f{3}{x} - 1\right) = x - 4 + \f{3}{x} = \f{x^2 - 4x + 3}{x}$$
   Ce produit scalaire est nul quand $x^2 - 4x + 3 = 0$, c'est-à-dire $x = 1$ ou $x = 3$.
   Si $x = 3$, alors $M$ est confondu avec $A$ : l'angle $\widehat{DAM}$ n'existe pas. Il reste $x = 1$.
   Il existe donc un seul point $M$ tel que l'angle $\widehat{DAM}$ est droit : $M(1 ; 3)$.

@rev 12 11 5
:::
'''.replace('CERCLE',ev("plan(-1,7,-3,5,f=[([(3+3.0414*math.cos(math.radians(a)),1+3.0414*math.sin(math.radians(a))) for a in range(0,361,3)],CORAL)],pts={'A':(3,1),'B':(6,.5)},noms={'A':(0,-9),'B':(-10,-3)},textes=[(5.75,3.4,'𝒞',CORAL)],u=16)")))

sujet(8,'08-polynesie-septembre','Polynésie 2026 (septembre)','Probabilités conditionnelles | Fonction exponentielle | Suite et Python',SRC('session de septembre 2026')+' Dans le tableau de l’exercice 2, une valeur mal arrondie ($0{,}025$) a été corrigée ($0{,}024$).',r'''
?? On note $S$ l'ensemble des solutions dans $\R$ de l'équation $(2x - 6)(x + 4) = 0$. On a :
== $S = \{4 ; 6\}$ | $S = \{-4 ; 6\}$ | $S = \{3 ; 4\}$ | $S = \{-4 ; 3\}$ == D
>> $2x - 6 = 0$ donne $x = 3$, et $x + 4 = 0$ donne $x = -4$.
?? On lance un dé cubique équilibré numéroté de $1$ à $6$. Quelle est la probabilité d'obtenir un nombre strictement supérieur à $4$ ?
== $\f{1}{2}$ | $\f{1}{3}$ | $\f{1}{4}$ | $\f{1}{5}$ == B
>> Les résultats possibles sont $5$ et $6$ : $\f{2}{6} = \f{1}{3}$.
?? La seule égalité vraie est :
==2 $3^{-5} * 6^{-5} = 18^{-10}$ | $\left(3^{-5}\right)^2 = 3^{-3}$ | $\f{3}{3^5} = 3^{-4}$ | $\f{3^{-2}}{3^8} = 3^{-6}$ == C
>> $\f{3}{3^5} = 3^{1 - 5} = 3^{-4}$. Les autres valent $18^{-5}$, $3^{-10}$ et $3^{-10}$.
?? On a représenté ci-dessous quatre droites dans un repère orthonormé.
@@
Parmi les quatre affirmations suivantes, laquelle est vraie ?
@bas plan(-6,6,-3,6,f=[([(3,-3),(3,6)],CORAL),(lambda x:-x,INK),(lambda x:3,BLUE),(lambda x:x+1,'#2E9E6B')],textes=[(2.35,5.3,'D_1',CORAL),(-3.7,5,'D_2',INK),(-5.4,3.75,'D_3',BLUE),(-3.9,-1.6,'D_4','#2E9E6B')],u=19)
==2 La droite $D_1$ a pour équation $y = 3$ | La droite $D_2$ a pour coefficient directeur $1$ | La droite $D_3$ a pour coefficient directeur $3$ | La droite $D_4$ a pour équation $y = x + 1$ == D
>> $D_4$ coupe l'axe des ordonnées à $1$ et monte de $1$ quand on avance de $1$. $D_1$ a pour équation $x = 3$, le coefficient directeur de $D_2$ est $-1$ et celui de $D_3$ est $0$.
?? Soit $\C_f$ la courbe représentative de la fonction $f$ définie sur $\R$ par $f(x) = 2x^2 - 3x + 1$.
Parmi les quatre points suivants, lequel appartient à $\C_f$ ?
== $E(-1 ; 2)$ | $H(-3 ; 28)$ | $G(2 ; 1)$ | $K(3 ; 4)$ == B
>> $f(-3) = 2 * 9 + 9 + 1 = 28$. Pour les autres : $f(-1) = 6$, $f(2) = 3$ et $f(3) = 10$.
?? On considère le nombre $E = \left(\f{1}{2} + \f{1}{3}\right) * \f{2}{5}$. Une écriture simplifiée de $E$ est :
== $\f{4}{25}$ | $\f{1}{3}$ | $\f{2}{30}$ | $\f{4}{5}$ == B
>> $\f{1}{2} + \f{1}{3} = \f{5}{6}$, puis $\f{5}{6} * \f{2}{5} = \f{2}{6} = \f{1}{3}$.
?? Le prix d'un pantalon a augmenté de $10$ % puis a baissé de $20$ %. Quelle évolution globale a subi le prix du pantalon ?
==2 une baisse de $15$ % | une augmentation de $8,8$ % | une baisse de $12$ % | une baisse de $10$ % == C
>> $1,1 * 0,8 = 0,88$ et $1 - 0,88 = 0,12$ : c'est une baisse de $12$ %.
?? L'accélération gravitationnelle $g$ (en m/s²) d'un astre est donnée par la formule $g = \f{Gm}{r^2}$, où $G$ est la constante gravitationnelle universelle (en N·m²/kg²), $m$ est la masse de l'astre (en kg) et $r$ le rayon de l'astre (en m).
L'expression permettant, à partir de cette formule, d'exprimer le rayon $r$ est :
== $r = \f{Gm}{g^2}$ | $r = \sqrt{Gmg}$ | $r = \sqrt{\f{Gm}{g}}$ | $r = \sqrt{\f{g}{Gm}}$ == C
>> $g r^2 = Gm$, donc $r^2 = \f{Gm}{g}$. Un rayon est positif : $r = \sqrt{\f{Gm}{g}}$.
''',r'''
#### Exercice Une pièce et deux urnes {4 points}
Un joueur participe à un jeu. Il dispose d'une pièce de monnaie équilibrée et de deux urnes A et B qui contiennent chacune des jetons dorés et des jetons argentés. Il doit commencer par lancer la pièce de monnaie.
- S'il obtient le côté pile, il pioche un jeton dans l'urne A. Il a alors $60$ % de chances de tirer un jeton doré.
- S'il obtient le côté face, il pioche un jeton dans l'urne B. Il a alors $80$ % de chances de tirer un jeton argenté.

On considère l'expérience aléatoire qui consiste à lancer la pièce de monnaie puis à tirer un jeton dans une des deux urnes. On considère les évènements suivants :
- $A$ : le joueur pioche dans l'urne A ;
- $B$ : le joueur pioche dans l'urne B ;
- $D$ : le jeton obtenu est doré ;
- $~D$ : le jeton obtenu est argenté.

1. Construire un arbre pondéré traduisant la situation.
2. Calculer $P(A \cap D)$, puis interpréter le résultat obtenu.
3. Montrer que $P(D) = 0,4$.
4. Le joueur a obtenu un jeton doré. Quelle est la probabilité qu'il l'ait pioché dans l'urne B ?

::: corrige
1. La pièce est équilibrée : chaque urne a une probabilité $0,5$. Dans l'urne B, la probabilité d'un jeton doré est $1 - 0,8 = 0,2$.

[[fig: arbre([('A','0,5',[('D','0,6'),('~D','0,4')]),('B','0,5',[('D','0,2'),('~D','0,8')])])]]
2. $P(A \cap D) = 0,5 * 0,6 = 0,3$ : la probabilité que le joueur pioche dans l'urne A et obtienne un jeton doré est $0,3$.
3. $A$ et $B$ forment une partition de l'univers. D'après la formule des probabilités totales :
   $P(D) = P(A \cap D) + P(B \cap D) = 0,3 + 0,5 * 0,2 = 0,3 + 0,1 = 0,4$
4. $P_D(B) = \f{P(B \cap D)}{P(D)} = \f{0,1}{0,4} = \f{1}{4}$

@rev 13
:::

#### Exercice La concentration du médicament {5 points}
On injecte à un patient un médicament. Après l'injection, on mesure la concentration de ce médicament dans le sang, en grammes par litre (g/L), pendant $13$ heures.
Cette concentration est modélisée par la fonction $f$ définie sur l'intervalle $[0 ; 13]$ par $f(t) = (t^2 + t + 1)\,\e^{-t}$, où $t$ représente le nombre d'heures écoulées depuis l'injection.
1. Déterminer $f(0)$ et interpréter ce résultat dans le contexte de l'exercice.
2. a. Justifier que pour tout réel $t$ dans $[0 ; 13]$, on a : $f'(t) = t(-t + 1)\,\e^{-t}$.
   b. Étudier le signe de $t(-t + 1)$ sur $[0 ; 13]$.
   c. En déduire le tableau de variations de $f$ sur $[0 ; 13]$. Il n'est pas demandé de calculer les images.
3. On estime que le médicament n'est plus actif lorsque sa concentration est strictement inférieure à $0,1$ g/L. Il convient alors de faire une nouvelle injection du médicament. En utilisant le tableau de valeurs approchées ci-dessous, déterminer le nombre d'heures maximal $t_0$ ($t_0$ est un entier naturel) pendant lequel le médicament reste actif.

   <table class="tab mini"><tr><td><b>$t$</b></td><td>$3$</td><td>$4$</td><td>$5$</td><td>$6$</td><td>$7$</td><td>$8$</td><td>$9$</td><td>$10$</td><td>$11$</td><td>$12$</td><td>$13$</td></tr><tr><td><b>$f(t)$</b></td><td>$0,647$</td><td>$0,385$</td><td>$0,209$</td><td>$0,107$</td><td>$0,052$</td><td>$0,024$</td><td>$0,011$</td><td>$0,005$</td><td>$0,002$</td><td>$0,001$</td><td>$0$</td></tr></table>

::: corrige
1. $f(0) = (0 + 0 + 1) * \e^0 = 1$ : juste après l'injection, la concentration du médicament dans le sang est de $1$ g/L.
2. a. On pose $u(t) = t^2 + t + 1$ et $v(t) = \e^{-t}$. On a $u'(t) = 2t + 1$ et $v'(t) = -\e^{-t}$.
      $f'(t) = (2t + 1)\,\e^{-t} - (t^2 + t + 1)\,\e^{-t} = (-t^2 + t)\,\e^{-t} = t(-t + 1)\,\e^{-t}$
   b. Sur $[0 ; 13]$, $t$ est positif ou nul, donc $t(-t + 1)$ est du signe de $-t + 1$ pour $t > 0$.
      $t(-t + 1)$ est nul en $0$ et en $1$, positif sur $]0 ; 1[$ et négatif sur $]1 ; 13]$.
   c. $\e^{-t} > 0$ : $f'(t)$ a le même signe que $t(-t + 1)$.

[[fig: tvar(['0','1','13'],[('',0),('',1),('',0)])]]
3. $f$ est décroissante sur $[1 ; 13]$. D'après le tableau, $f(6) \approx 0,107 >= 0,1$ et $f(7) \approx 0,052 < 0,1$. Donc $t_0 = 6$ : le médicament reste actif pendant au moins $6$ heures, mais il ne l'est plus au bout de $7$ heures.

@rev 7 8 9
:::

#### Exercice Les donateurs de l'association {5 points}
Les activités d'une association sont financées grâce à des donateurs. On réalise une estimation du nombre de donateurs de la manière suivante. Chaque année,
- $80$ % des donateurs de l'année précédente renouvellent leur don ;
- $300$ nouveaux donateurs effectuent un don.

En 2025, l'association comptait $1 000$ donateurs. Pour tout entier naturel $n$, on modélise par $u_n$ le nombre de donateurs pour l'année $2025 + n$. Ainsi, on a $u_0 = 1 000$.

**Partie A**
1. a. Déterminer le nombre de donateurs prévu en 2026.
   b. Justifier que pour tout entier naturel $n$, on a : $u_{n+1} = 0,8\,u_n + 300$.
2. On donne $u_5 \approx 1 336$. Que représente cette valeur dans le contexte de l'exercice ?
3. On considère la suite d'instructions Python ci-dessous :
   ```
   u = 1000
   i = 0
   while u <= 1400:
       u = 0.8 * u + 300
       i = i + 1
   ```
   À la fin de l'exécution de ce script, la variable `i` contient la valeur $8$. Comment peut-on l'interpréter dans le cadre de l'exercice ?

**Partie B**
On considère la suite $(v_n)$ définie sur $\mathbb{N}$ par $v_n = u_n - 1 500$.
1. Démontrer que $(v_n)$ est une suite géométrique. Préciser sa raison et son premier terme.
2. a. Exprimer $v_n$ en fonction de $n$.
   b. En déduire, pour tout entier naturel $n$, que : $u_n = 1 500 - 500 * 0,8^n$.

!! $\f{1 200}{0,8} = 1 500$ ; $0,8 * 1 500 = 1 200$

::: corrige
**Partie A**

1. a. $0,8 * 1 000 + 300 = 1 100$ : l'association prévoit $1 100$ donateurs en 2026.
   b. L'année $2025 + n$, il y a $u_n$ donateurs. L'année suivante, $80$ % d'entre eux restent, soit $0,8\,u_n$, et $300$ nouveaux arrivent. Donc $u_{n+1} = 0,8\,u_n + 300$.
2. $2025 + 5 = 2030$ : selon ce modèle, l'association comptera environ $1 336$ donateurs en 2030.
3. La boucle s'arrête dès que `u` dépasse $1 400$. La valeur $8$ est donc le plus petit entier $n$ tel que $u_n > 1 400$.
   $2025 + 8 = 2033$ : c'est en 2033 que le nombre de donateurs dépassera $1 400$ pour la première fois.

**Partie B**

1. Pour tout entier naturel $n$ :
   $v_{n+1} = u_{n+1} - 1 500 = 0,8\,u_n + 300 - 1 500 = 0,8\,u_n - 1 200 = 0,8(u_n - 1 500) = 0,8\,v_n$
   La suite $(v_n)$ est géométrique de raison $0,8$ et de premier terme $v_0 = 1 000 - 1 500 = -500$.
2. a. $v_n = v_0 * 0,8^n = -500 * 0,8^n$
   b. $v_n = u_n - 1 500$, donc $u_n = v_n + 1 500 = 1 500 - 500 * 0,8^n$.

@rev 3 1 16
:::
''')
P3=lambda f,a,b:f"F:plan({a},{b},-30,40,py=10,f=[(lambda x:{f},CORAL)],ux=24,uy=16)"
MONTG=figures.svg(290,200,['<path d="M4 142 Q40 98 74 104 Q104 112 150 190" fill="none" stroke="#0A0F1F" stroke-width="4"/>']+[f'<path d="M{a} {y} q8 -5 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke="{figures.BLUE}" stroke-width="2.4"/>' for a,y in ((140,166),(146,175),(151,184))]+['<path d="M44 40 a25 25 0 1 1 50 0 q0 16 -17 30 h-16 q-17 -14 -17 -30z" fill="#FF6B5E" stroke="#0A0F1F" stroke-width="1.6"/>','<path d="M61 70 l3 10 M77 70 l-3 10" stroke="#0A0F1F" stroke-width="1.4"/>','<rect x="62" y="80" width="14" height="10" fill="#FFC531" stroke="#0A0F1F" stroke-width="1.4"/>','<path d="M80 86 H282" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/>','<path d="M226 164 V92" stroke="#0A0F1F" stroke-width="1.8"/><path d="M226 87 l-4 9 h8z" fill="#0A0F1F"/>',figures.T(209,130,'f(t)',s=13)])
sujet(9,'09-metropole-septembre','Métropole 2026 (septembre)','Probabilités conditionnelles | Suites, second degré, produit scalaire | Fonction exponentielle',SRC('session de septembre 2026'),r'''
?? Un prix, noté $P$, baisse de $3$ %. Le nouveau prix est égal à :
== $\f{P}{0,70}$ | $\f{P}{1,03}$ | $0,97 * P$ | $P - 0,97$ == C
>> Baisser de $3$ %, c'est multiplier par $1 - 0,03 = 0,97$.
?? Une forme développée de $(3x - 1)^2$ est :
== $9x^2 + 1$ | $6x - 2$ | $3x^2 - 6x + 1$ | $9x^2 - 6x + 1$ == D
>> $(3x)^2 - 2 * 3x * 1 + 1^2 = 9x^2 - 6x + 1$
?? On considère la fonction $f$ définie sur $\R$ par $f(x) = -5(x - 1)(x + 3)$. La représentation graphique de la fonction $f$ est :
==2 PA | PB | PC | PD == C
>> $f$ s'annule en $1$ et en $-3$, et le coefficient de $x^2$ est $-5$, négatif : la parabole est tournée vers le bas. La courbe B n'est pas une parabole, et la courbe D coupe l'axe en $-1$ et $3$.
?? Parmi les quatre propositions suivantes, une seule est vraie. Laquelle ?
== $\f{3}{4} + \f{1}{6} > 1$ | $\f{7}{9} > \f{5}{7}$ | $\f{5}{3} < \f{3}{5}$ | $\f{5}{8} - \f{1}{4} > \f{1}{2}$ == B
>> $\f{7}{9} = \f{49}{63}$ et $\f{5}{7} = \f{45}{63}$. Les autres sont fausses : $\f{3}{4} + \f{1}{6} = \f{11}{12}$, $\f{5}{3} > 1 > \f{3}{5}$ et $\f{5}{8} - \f{1}{4} = \f{3}{8}$.
?? On donne ci-contre la courbe représentative $\C$ d'une fonction $f$ définie sur l'intervalle $[-4 ; 10]$.
Avec la précision permise par le graphique, on peut affirmer que l'ensemble solution de l'inéquation $f(x) <= 10$ est :
@fig plan(-4,10,0,30,py=5,f=[(__import__('gen').bez([((-4,15),(-3.333,10),(-2.667,5),(-2,5)),((-2,5),(-1.083,5),(-.167,30),(.75,30)),((.75,30),(1.5,30),(2.25,15),(3,15)),((3,15),(4.167,15),(5.333,26),(6.5,26)),((6.5,26),(7.333,26),(8.167,2.5),(9,2.5)),((9,2.5),(9.333,2.5),(9.667,8.333),(10,15))]),CORAL)],textes=[(-3.2,21,'𝒞',CORAL)],ux=21,uy=24)
==1 $S = [-1 ; 8]$ | $S = [-4 ; -3,2] \cup [-1 ; 8] \cup [9,7 ; 10]$ | $S = [-3,2 ; -1,2] \cup [8 ; 9,7]$ | $S = \{-3,2 ; -1 ; 8 ; 9,7\}$ == C
>> On cherche les abscisses des points de la courbe situés sur la droite d'équation $y = 10$ ou en dessous : ils forment deux intervalles, autour de $-2$ et autour de $9$.
?? On considère un réel $x$. Un élève a obtenu les notes suivantes :
@@
Quelle doit être la valeur du réel $x$ pour que la moyenne pondérée de l'élève soit égale à $14$ ?
@btab <table class="tab"><tr><td>Note</td><td>$12$</td><td>$10$</td><td>$14$</td><td>$x$</td></tr><tr><td>Coefficient</td><td>$1$</td><td>$1$</td><td>$1$</td><td>$2$</td></tr></table>
== $11$ | $14$ | $17$ | $20$ == C
>> $\f{12 + 10 + 14 + 2x}{5} = 14$, donc $36 + 2x = 70$, puis $x = 17$.
?? On considère un réel non nul $a$. Une écriture simplifiée de $\f{\left(a^5\right)^2}{a^{-10}}$ est :
== $a^{20}$ | $0$ | $a^{-20}$ | $1$ == A
>> $\f{a^{10}}{a^{-10}} = a^{10 + 10} = a^{20}$
?? Dans un repère orthonormé, on considère une droite passant par les points de coordonnées $(0 ; -5)$ et $(15 ; 0)$. Une équation de cette droite est :
== $y = \f{1}{3}x - 5$ | $y = \f{1}{3}x + 5$ | $y = 3x - 5$ | $y = 3x + 5$ == A
>> L'ordonnée à l'origine est $-5$ et le coefficient directeur est $\f{0 - (-5)}{15 - 0} = \f{1}{3}$.
'''.replace('PA',P3('5*(x-1)*(x+3)',-5,4)).replace('PB',P3('5*(x+3)*x*(x-1)',-4,4)).replace('PC',P3('-5*(x+3)*(x-1)',-5,4)).replace('PD',P3('-5*(x+1)*(x-3)',-4,5)),r'''
#### Exercice Les patients du médecin {5 points}
Un médecin reçoit de nombreux patients. On dispose des informations suivantes :
- $70$ % des patients sont des enfants, les autres sont des adultes ;
- lorsque le patient est un enfant, le médecin prescrit des médicaments dans $20$ % des cas ;
- lorsque le patient est un adulte, le médecin prescrit des médicaments dans $40$ % des cas.

On choisit au hasard un patient reçu par ce médecin. On considère les évènements suivants :
- $E$ : « le patient est un enfant » ;
- $M$ : « le médecin prescrit des médicaments ».

1. Reproduire et compléter l'arbre pondéré ci-dessous.

[[fig: arbre([('E','…',[('M','…'),('~M','…')]),('~E','…',[('M','…'),('~M','…')])])]]
2. Calculer la probabilité $P(~E \cap M)$ et interpréter le résultat dans le contexte de l'exercice.
3. Montrer que la probabilité que le médecin prescrive des médicaments au patient est égale à $0,26$.
4. Les évènements $E$ et $M$ sont-ils indépendants ? Justifier.
5. On sait que le médecin a prescrit des médicaments au patient. Quelle est la probabilité que le patient soit un enfant ? On donnera le résultat sous la forme d'une fraction irréductible.

::: corrige
1. On complète l'arbre avec les données de l'énoncé.

[[fig: arbre([('E','0,7',[('M','0,2'),('~M','0,8')]),('~E','0,3',[('M','0,4'),('~M','0,6')])])]]
2. $P(~E \cap M) = 0,3 * 0,4 = 0,12$ : dans $12$ % des cas, le patient est un adulte et le médecin lui prescrit des médicaments.
3. $E$ et $~E$ forment une partition de l'univers. D'après la formule des probabilités totales :
   $P(M) = P(E \cap M) + P(~E \cap M) = 0,7 * 0,2 + 0,12 = 0,14 + 0,12 = 0,26$
4. $P_E(M) = 0,2$ et $P(M) = 0,26$. Ces deux nombres sont différents : $E$ et $M$ ne sont pas indépendants.
5. $P_M(E) = \f{P(E \cap M)}{P(M)} = \f{0,14}{0,26} = \f{14}{26} = \f{7}{13}$

@rev 13
:::

#### Exercice Vrai ou faux {5 points}
<i class="saut"></i>

*Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse, en justifiant la réponse. Une réponse non justifiée n'est pas prise en compte. Les trois questions sont indépendantes.*
1. On considère la suite $(v_n)$ définie pour tout entier naturel $n$ par $v_n = 3 * \left(\f{1}{4}\right)^n$.
   **Affirmation :** la suite $(v_n)$ est croissante.
2. **Affirmation :** il n'existe pas de réel $x$ vérifiant $x(1 - x) = 4$.
3. On considère un rectangle $ABCD$ tel que $AB = 4$ et $AD = 3$. Les points $K$ et $L$ sont tels que $\v{AK} = \f{3}{4}\v{AB}$ et $\v{CL} = \f{1}{3}\v{CB}$.

[[fig: geo({'A':(0,0),'B':(4,0),'C':(4,3),'D':(0,3),'K':(3,0),'L':(4,2)},pol=['ABCD'],points='KL',k=30)]]
   **Affirmation :** le produit scalaire $\v{KD} \cdot \v{KL}$ est égal à $3$.

::: corrige
1. **Faux.** $v_0 = 3$ et $v_1 = 3 * \f{1}{4} = \f{3}{4}$ : $v_1 < v_0$, donc la suite n'est pas croissante.
2. **Vrai.** $x(1 - x) = 4$ équivaut à $x - x^2 = 4$, soit $x^2 - x + 4 = 0$.
   $\Delta = (-1)^2 - 4 * 1 * 4 = -15$. Le discriminant est négatif : l'équation n'a pas de solution réelle.
3. **Vrai.** On se place dans le repère orthonormé d'origine $A$ tel que $B(4 ; 0)$ et $D(0 ; 3)$.
   $AK = \f{3}{4} * 4 = 3$, donc $K(3 ; 0)$. $CL = \f{1}{3} * 3 = 1$, donc $L(4 ; 2)$.
   $\v{KD}(-3 ; 3)$ et $\v{KL}(1 ; 2)$, donc $\v{KD} \cdot \v{KL} = -3 * 1 + 3 * 2 = 3$.

@rev 3 5 11
:::

#### Exercice La montgolfière {4 points}
<div class="qf"><div>

Une montgolfière décolle d'un village de montagne. L'évolution de l'altitude de cette montgolfière en fonction du temps peut être modélisée par la fonction $f$ définie sur l'intervalle $[0 ; 5]$ par
$$f(t) = \f{4t + 1}{\e^t},$$
où $f(t)$ désigne l'altitude, en kilomètres, par rapport au niveau de la mer, et $t$ désigne le temps, en heures, écoulé depuis le décollage.

</div>MONTG</div>

1. Déterminer l'altitude de la montgolfière au moment du décollage.
2. On admet que la fonction $f$ est dérivable sur l'intervalle $[0 ; 5]$ et on note $f'$ sa fonction dérivée. Montrer que, pour tout réel $t$ de l'intervalle $[0 ; 5]$, on a $f'(t) = \f{3 - 4t}{\e^t}$.
3. Étudier le signe de $f'(t)$ sur l'intervalle $[0 ; 5]$. En déduire que la fonction $f$ admet un maximum pour $t = \f{3}{4}$.
4. On sait que la montgolfière a décollé à 10 h 50. À quelle heure commence-t-elle à perdre de l'altitude ?

::: corrige
1. $f(0) = \f{4 * 0 + 1}{\e^0} = 1$ : au décollage, la montgolfière est à $1$ km d'altitude.
2. $f$ est un quotient. On pose $u(t) = 4t + 1$ et $v(t) = \e^t$ : $u'(t) = 4$ et $v'(t) = \e^t$.
   $$f'(t) = \f{4\e^t - (4t + 1)\e^t}{\left(\e^t\right)^2} = \f{\e^t(3 - 4t)}{\left(\e^t\right)^2} = \f{3 - 4t}{\e^t}$$
3. $\e^t > 0$ : $f'(t)$ est du signe de $3 - 4t$, qui est positif quand $t < \f{3}{4}$, nul en $\f{3}{4}$ et négatif quand $t > \f{3}{4}$.

   $f$ est donc croissante sur $\left[0 ; \f{3}{4}\right]$ puis décroissante sur $\left[\f{3}{4} ; 5\right]$ : elle admet un maximum pour $t = \f{3}{4}$.
4. $\f{3}{4}$ h, c'est $45$ min. La montgolfière commence à perdre de l'altitude $45$ min après 10 h 50, soit à 11 h 35.

@rev 7 8 9
:::
'''.replace('MONTG',MONTG))
TS=lambda xs,s:f"F:tsigne({xs!r},[('f(x)','{s}')],G=54,pas=58)"
sujet(10,'10-antilles-guyane-septembre','Antilles-Guyane 2026 (septembre)','Parabole et droite | Probabilités conditionnelles | Exponentielle, suite arithmétique',SRC('session de septembre 2026'),r'''
?? On considère deux réels quelconques $a$ et $b$ ainsi que le réel $E$ défini par $E = -(a - b) + a - b$. On peut affirmer que :
== $E = 0$ | $E = 2a$ | $E = 2b$ | $E = -2b$ == A
>> $-(a - b) + (a - b) = -a + b + a - b = 0$
?? On note $S$ l'ensemble des solutions de l'équation $x^2 = 6$ dans $\R$. On peut affirmer que :
== $S = \{-\sqrt{3} ; \sqrt{3}\}$ | $S = \{-3 ; 3\}$ | $S = \varnothing$ | $S = \{-\sqrt{6} ; \sqrt{6}\}$ == D
>> $6 > 0$ : l'équation $x^2 = 6$ a deux solutions, $-\sqrt{6}$ et $\sqrt{6}$.
?? Une expression développée de $(3x - 5)^2$ est :
== $9x^2 + 25$ | $9x^2 - 25$ | $3x^2 - 30x + 25$ | $9x^2 - 30x + 25$ == D
>> $(3x)^2 - 2 * 3x * 5 + 5^2 = 9x^2 - 30x + 25$
?? On a représenté ci-contre une droite dans un repère orthonormé. Une équation de cette droite est :
@fig plan(-2,7,-1,4,f=[(lambda x:3-x/2,CORAL)],u=26)
==2 $y = -\f{1}{2}x + 3$ | $y = -2x + 3$ | $y = -6x + 3$ | $y = \f{3}{6}x + 3$ == A
>> La droite passe par $(0 ; 3)$ et $(6 ; 0)$ : son coefficient directeur est $-\f{3}{6} = -\f{1}{2}$.
?? La moitié de $2^{10}$ est égale à :
== $1^{10}$ | $2^5$ | $2^9$ | $\left(\f{1}{2}\right)^{10}$ == C
>> $\f{2^{10}}{2} = 2^{10 - 1} = 2^9$
?? On considère la formule $a = \f{1}{2}bx^2$, où $a$, $b$ et $x$ sont des réels strictement positifs. On peut affirmer que :
== $x = \f{\sqrt{2a}}{2b}$ | $x = \sqrt{\f{2a}{b}}$ | $x = \f{2a}{b}$ | $x = \sqrt{\f{a}{2b}}$ == B
>> $2a = bx^2$, donc $x^2 = \f{2a}{b}$. Comme $x > 0$, $x = \sqrt{\f{2a}{b}}$.
?? On considère la fonction $f$ définie sur $\R$ par $f(x) = (2x - 6)(-x + 1)$. Le tableau de signes sur $\R$ de la fonction $f$ est :
==2 T1 | T2 | T3 | T4 == C
>> Les racines sont $3$ et $1$. Le coefficient de $x^2$ est $2 * (-1) = -2$, négatif : $f(x)$ est négatif à l'extérieur des racines et positif entre elles.
?? Un prix baisse de $20$ % puis encore de $30$ %. Ces deux baisses sont équivalentes à une baisse de :
== $44$ % | $50$ % | $56$ % | $60$ % == A
>> $0,8 * 0,7 = 0,56$ et $1 - 0,56 = 0,44$ : c'est une baisse de $44$ %.
'''.replace('T1',TS(['-∞','-1','3','+∞'],'+0-0+')).replace('T2',TS(['-∞','1','3','+∞'],'+0-0+')).replace('T3',TS(['-∞','1','3','+∞'],'-0+0-')).replace('T4',TS(['-∞','-3','1','+∞'],'-0+0-')),r'''
#### Exercice Une parabole et une droite {5 points}
On considère la fonction $f$ définie sur $\R$ par $f(x) = x^2 + 2x - 3$. La courbe représentative de la fonction $f$ dans un repère orthogonal se note $\mathcal{P}$.
1. La courbe $\mathcal{P}$ est une parabole. Déterminer les coordonnées de son sommet.
2. On considère la fonction $g$ définie sur $\R$ par $g(x) = x^2 + x - 6$.
   a. Justifier que $-3$ et $2$ sont racines de la fonction $g$.
   b. Déterminer le tableau de signes de la fonction $g$ sur $\R$.
3. On considère la fonction $h$ définie sur $\R$ par $h(x) = x + 3$. La courbe représentative de la fonction $h$ se note $\mathcal{D}$.
   Vérifier que pour tout réel $x$, on a $f(x) - h(x) = g(x)$.
4. En déduire la position relative des courbes $\mathcal{P}$ et $\mathcal{D}$. On déterminera les coordonnées des éventuels points d'intersection.
5. Réaliser un schéma donnant l'allure des courbes $\mathcal{P}$ et $\mathcal{D}$ sur lequel figureront les résultats établis à la question **1.** et à la question **4.**

::: corrige
1. L'abscisse du sommet est $-\f{b}{2a} = -\f{2}{2} = -1$, et $f(-1) = 1 - 2 - 3 = -4$. Le sommet a pour coordonnées $(-1 ; -4)$.
2. a. $g(-3) = 9 - 3 - 6 = 0$ et $g(2) = 4 + 2 - 6 = 0$ : $-3$ et $2$ sont racines de $g$.
   b. Le coefficient de $x^2$ est $1$, positif : $g(x)$ est positif à l'extérieur des racines et négatif entre elles.

[[fig: tsigne(['-∞','-3','2','+∞'],[('g(x)','+0-0+')])]]
3. $f(x) - h(x) = x^2 + 2x - 3 - (x + 3) = x^2 + x - 6 = g(x)$
4. La position des courbes dépend du signe de $f(x) - h(x)$, c'est-à-dire de $g(x)$.
   - Sur $]-\infty ; -3[$ et sur $]2 ; +\infty[$, $g(x) > 0$ : $\mathcal{P}$ est au-dessus de $\mathcal{D}$.
   - Sur $]-3 ; 2[$, $g(x) < 0$ : $\mathcal{P}$ est en dessous de $\mathcal{D}$.
   - Les courbes se coupent pour $x = -3$ et $x = 2$. Comme $h(-3) = 0$ et $h(2) = 5$, les points d'intersection sont $(-3 ; 0)$ et $(2 ; 5)$.
5. On place le sommet $S(-1 ; -4)$ et les points d'intersection $A(-3 ; 0)$ et $B(2 ; 5)$.

[[fig: plan(-5,4,-5,8,f=[(lambda x:x*x+2*x-3,CORAL),(lambda x:x+3,BLUE)],pts={'S':(-1,-4),'A':(-3,0),'B':(2,5)},noms={'S':(0,-10),'A':(-9,8),'B':(-9,8)},textes=[(-4.35,5.2,'𝒫',CORAL),(3.6,5.9,'𝒟',BLUE)],ux=30,uy=19)]]

@rev 4 5
:::

#### Exercice Les fourgons et les camions {5 points}
Une société de transport possède deux types de véhicules : des fourgons et des camions. Certains véhicules sont en bon état, les autres sont en mauvais état. On sait que :
- $60$ % des véhicules sont des fourgons, et parmi eux, $50$ % sont en bon état ;
- $40$ % des véhicules sont des camions.

On sait par ailleurs que $66$ % de l'ensemble des véhicules sont en bon état. Un véhicule est choisi au hasard. On considère les évènements :
- $F$ : « le véhicule est un fourgon » ;
- $B$ : « le véhicule est en bon état ».

La probabilité de l'évènement $B$ sachant que l'évènement $~F$ est réalisé est notée $x$, où $x$ est un réel.
1. Recopier et compléter l'arbre pondéré ci-dessous.

[[fig: arbre([('F','…',[('B','…'),('~B','…')]),('~F','…',[('B','x'),('~B','1 − x')])])]]
2. Montrer que la probabilité que le véhicule choisi soit un fourgon en bon état est égale à $0,3$.
3. On sait que le véhicule choisi est en bon état. Déterminer la probabilité que ce soit un fourgon. On donnera le résultat sous la forme d'une fraction irréductible.
4. Montrer que le réel $x$ est solution de l'équation $0,4x + 0,3 = 0,66$.
5. Résoudre l'équation et interpréter ce résultat dans le contexte de l'énoncé.

::: corrige
1. On complète l'arbre avec les données de l'énoncé.

[[fig: arbre([('F','0,6',[('B','0,5'),('~B','0,5')]),('~F','0,4',[('B','x'),('~B','1 − x')])])]]
2. $P(F \cap B) = 0,6 * 0,5 = 0,3$
3. $66$ % des véhicules sont en bon état : $P(B) = 0,66$.
   $P_B(F) = \f{P(F \cap B)}{P(B)} = \f{0,3}{0,66} = \f{30}{66} = \f{5}{11}$
4. $F$ et $~F$ forment une partition de l'univers. D'après la formule des probabilités totales, $P(B) = P(F \cap B) + P(~F \cap B)$, donc $0,66 = 0,3 + 0,4x$.
5. $0,4x = 0,66 - 0,3 = 0,36$, donc $x = \f{0,36}{0,4} = 0,9$ : $90$ % des camions sont en bon état.

@rev 13
:::

#### Exercice Vrai ou faux {4 points}
Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse, en justifiant la réponse. Une réponse non justifiée n'est pas prise en compte. *Les deux questions sont indépendantes.*
1. On considère la fonction $f$ définie sur l'intervalle $[0 ; +\infty[$ par $f(x) = x\,\e^x$. On admet que la fonction $f$ est dérivable sur l'intervalle $[0 ; +\infty[$.
   **Affirmation :** la fonction $f$ est croissante sur l'intervalle $[0 ; +\infty[$.
2. On considère la suite arithmétique $(u_n)$ telle que $u_2 = 50$ et $u_6 = 51$.
   **Affirmation :** on a $u_{26} = 56$.

::: corrige
1. **Vrai.** On dérive le produit : $f'(x) = 1 * \e^x + x\,\e^x = (1 + x)\,\e^x$.
   Pour $x >= 0$, on a $1 + x > 0$ et $\e^x > 0$, donc $f'(x) > 0$ : $f$ est croissante sur $[0 ; +\infty[$.
2. **Vrai.** On note $r$ la raison. $u_6 = u_2 + 4r$, donc $51 = 50 + 4r$ et $r = \f{1}{4}$.
   $u_{26} = u_2 + 24r = 50 + 24 * \f{1}{4} = 50 + 6 = 56$

@rev 9 8 2
:::
''')
json.dump(INDEX,open('i3.json','w'))
