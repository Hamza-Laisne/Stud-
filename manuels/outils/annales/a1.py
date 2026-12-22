from gen import *
sujet(1,'01-metropole-juin','Métropole 2026','Probabilités conditionnelles | Second degré, suites, exponentielle | Produit scalaire',SRC('session 2026'),r'''
?? La forme développée de l'expression $(3x - 2)^2$ est :
== $9x^2 - 4$ | $3x^2 - 12x + 4$ | $9x^2 - 12x + 4$ | $6x - 4$ == c
>> $(3x)^2 - 2 * 3x * 2 + 2^2 = 9x^2 - 12x + 4$
?? Dans le repère $(O ; I ; J)$ ci-contre, la droite $(\Delta)$ a pour équation :
@fig plan(-2,4,-2,3,f=[(lambda x:2-x,CORAL)],pts={'I':(1,0),'J':(0,1)},noms={'I':(1,-9),'J':(-10,-2)},textes=[(2.9,.3,'(Δ)',CORAL)],u=29)
==2 $y = 2x + 2$ | $y = -2x + 2$ | $y = -x + 2$ | $y = x + 2$ == c
>> La droite coupe l'axe des ordonnées à $2$. Quand on avance de $1$, on descend de $1$ : le coefficient directeur est $-1$.
?? Dans une classe de première, $75$ % des élèves étudient le grec. Les autres élèves étudient le latin : ils sont $9$.
Le nombre d'élèves de cette classe de première est égal à :
== $24$ | $30$ | $34$ | $36$ == d
>> Les $9$ latinistes représentent $25$ % de la classe, c'est-à-dire un quart : $9 * 4 = 36$.
?? Le prix d'un article augmente de $15$ %. Cela signifie que le prix de l'article a été multiplié par :
== $\f{15}{100}$ | $1,15$ | $0,85$ | $1,115$ == b
>> $1 + \f{15}{100} = 1,15$
?? Parmi les réponses proposées, la valeur la plus proche de $\f{150 000}{3 200}$ est :
== $5$ | $50$ | $500$ | $5 000$ == b
>> $\f{150 000}{3 200} = \f{1 500}{32}$, et $\f{1 500}{30} = 50$ : c'est l'ordre de grandeur.
?? Une vidéo, d'une durée de $1$ minute et $40$ secondes, contient $2 400$ images. Le nombre d'images par seconde est égal à :
==2 $60$ images/seconde | $24$ images/seconde | $120$ images/seconde | $15$ images/seconde == b
>> $1$ min $40$ s, c'est $100$ s : $\f{2 400}{100} = 24$.
?? On considère une fonction $f$ définie sur $\R$ par $f(x) = 0,5(x - 3)^2 + 10$. On note $\C$ sa courbe représentative dans un repère.
Un seul des quatre points ci-dessous appartient à la courbe $\C$. Lequel ?
== $A(-3 ; 10)$ | $B(3 ; 10,5)$ | $C(3 ; 10)$ | $D(0 ; 19,5)$ == c
>> $f(3) = 0,5 * 0^2 + 10 = 10$. En effet, $f(-3) = 28$ et $f(0) = 14,5$ : les points $A$ et $D$ ne conviennent pas.
?? On considère le nombre $A = \f{10^{201} * 10^{-4}}{(10^2)^{100}}$. On peut affirmer que :
== $A = -0,001$ | $A = 0,0001$ | $A = 0,001$ | $A = 1 000$ == c
>> $A = \f{10^{197}}{10^{200}} = 10^{-3} = 0,001$
''',r'''
#### Exercice Le loueur de bicyclettes {5 points}
Un loueur de bicyclettes propose deux types de bicyclettes : des bicyclettes traditionnelles et des bicyclettes électriques. Il incite ses clients à prendre une assurance. On dispose des informations suivantes.
- $60$ % des clients ont loué une bicyclette traditionnelle, les autres ont loué une bicyclette électrique.
- Parmi ceux qui ont loué une bicyclette traditionnelle, $25$ % ont pris une assurance.
- $20$ % de l'ensemble des clients ont pris une assurance.

On choisit un client au hasard et on note les évènements :
- $T$ : « le client a loué une bicyclette traditionnelle » ;
- $A$ : « le client a pris une assurance ».

1. Recopier l'arbre pondéré ci-dessous et compléter les pointillés.

[[fig: arbre([('T','…',[('A','…'),('~A','…')]),('~T','…',[('A',''),('~A','')])])]]
2. Donner, par simple lecture de l'énoncé, la probabilité de l'évènement $A$.
3. Montrer que la probabilité que le client ait loué une bicyclette traditionnelle et qu'il ait pris une assurance est égale à $0,15$.
4. En déduire que la probabilité $P(~T \cap A)$ est égale à $0,05$.
5. Déterminer la probabilité que le client ait pris une assurance sachant qu'il a loué une bicyclette électrique. On donnera le résultat sous la forme d'une fraction irréductible.

::: corrige
1. On complète l'arbre avec les données de l'énoncé : $1 - 0,6 = 0,4$ et $1 - 0,25 = 0,75$.

[[fig: arbre([('T','0,6',[('A','0,25'),('~A','0,75')]),('~T','0,4',[('A',''),('~A','')])])]]
2. $20$ % de l'ensemble des clients ont pris une assurance : $P(A) = 0,2$.
3. $P(T \cap A) = P(T) * P_T(A) = 0,6 * 0,25 = 0,15$
4. $T$ et $~T$ forment une partition de l'univers. D'après la formule des probabilités totales, $P(A) = P(T \cap A) + P(~T \cap A)$.
   Donc $P(~T \cap A) = 0,2 - 0,15 = 0,05$.
5. $P_{~T}(A) = \f{P(~T \cap A)}{P(~T)} = \f{0,05}{0,4} = \f{5}{40} = \f{1}{8}$

@rev 13
:::

#### Exercice Vrai ou faux {5 points}
Pour chacune des affirmations suivantes, indiquer si elle est **vraie** ou **fausse**, en **justifiant** la réponse. Une réponse non justifiée n'est pas prise en compte. *Les trois questions sont indépendantes.*

1. On considère un réel $u$. On considère sur $\R$ l'équation $(E)$ : $x^2 + x - u^2 = 0$.
   **Affirmation :** quelle que soit la valeur du réel $u$, l'équation $(E)$ possède deux solutions réelles distinctes.
2. On considère la suite $(u_n)$ définie pour tout entier naturel $n$ par $u_n = 2^{-n}$.
   **Affirmation :** la suite $(u_n)$ est une suite géométrique de raison $\f{1}{2}$.
3. On considère la fonction $f$ définie sur $\R$ par $f(x) = \e^x - 1$. On note $\C$ la courbe représentative de la fonction $f$ dans un repère et $\mathcal{T}$ la tangente à la courbe $\C$ au point d'abscisse $0$. On note $A$ le point de coordonnées $(3 ; 3)$.
   **Affirmation :** le point $A$ appartient à la tangente $\mathcal{T}$.

::: corrige
1. **Vrai.** Le discriminant est $\Delta = 1^2 - 4 * 1 * (-u^2) = 1 + 4u^2$.
   Pour tout réel $u$, $4u^2 >= 0$, donc $\Delta >= 1 > 0$ : l'équation a toujours deux solutions réelles distinctes.
2. **Vrai.** Pour tout entier naturel $n$, $u_{n+1} = 2^{-(n+1)} = 2^{-n} * 2^{-1} = \f{1}{2}u_n$.
   La suite $(u_n)$ est géométrique de raison $\f{1}{2}$.
3. **Vrai.** Pour tout réel $x$, $f'(x) = \e^x$. On a $f(0) = \e^0 - 1 = 0$ et $f'(0) = \e^0 = 1$.
   La tangente $\mathcal{T}$ a pour équation $y = f'(0)(x - 0) + f(0)$, soit $y = x$. L'ordonnée de $A$ est égale à son abscisse : $A$ appartient à $\mathcal{T}$.

@rev 5 3 6 9
:::

#### Exercice Un angle et une équation {4 points}
Dans le plan muni d'un repère orthonormé, on considère les points $P(4 ; 0)$ et $K(1 ; 0)$. On considère le réel $x$ et on note $M$ le point de coordonnées $(x ; 3)$.

[[fig: plan(0,5,0,4,pts={'K':(1,0),'P':(4,0),'M':(2.3,3)},noms={'K':(8,-9),'P':(8,-9),'M':(0,-9)},u=36)]]
1. Donner les coordonnées du vecteur $\v{KP}$ ainsi que sa norme.
2. Exprimer en fonction de $x$ les coordonnées du vecteur $\v{KM}$ ainsi que sa norme.
3. Montrer que le produit scalaire $\v{KP} \cdot \v{KM}$ est égal à $3x - 3$.
4. Montrer que si l'angle $\widehat{PKM}$ est égal à $\f{\pi}{3}$, alors le réel $x$ est solution de l'équation $(E)$ :
   $$\sqrt{(x - 1)^2 + 9} = 2x - 2$$
5. Vérifier que le réel $1 + \sqrt{3}$ est solution de l'équation $(E)$.

::: corrige
1. $\v{KP}(4 - 1 ; 0 - 0)$, soit $\v{KP}(3 ; 0)$. Sa norme est $KP = \sqrt{3^2 + 0^2} = 3$.
2. $\v{KM}(x - 1 ; 3 - 0)$, soit $\v{KM}(x - 1 ; 3)$. Sa norme est $KM = \sqrt{(x - 1)^2 + 3^2} = \sqrt{(x - 1)^2 + 9}$.
3. Le repère est orthonormé : $\v{KP} \cdot \v{KM} = 3 * (x - 1) + 0 * 3 = 3x - 3$.
4. Si $\widehat{PKM} = \f{\pi}{3}$, alors $\v{KP} \cdot \v{KM} = KP * KM * \cos\f{\pi}{3} = 3 * \sqrt{(x - 1)^2 + 9} * \f{1}{2}$.
   Avec la question 3, on obtient $\f{3}{2}\sqrt{(x - 1)^2 + 9} = 3x - 3$.
   On multiplie les deux membres par $\f{2}{3}$ : $\sqrt{(x - 1)^2 + 9} = 2x - 2$. Le réel $x$ est bien solution de $(E)$.
5. On remplace $x$ par $1 + \sqrt{3}$ dans chaque membre.
   $\sqrt{(1 + \sqrt{3} - 1)^2 + 9} = \sqrt{3 + 9} = \sqrt{12} = 2\sqrt{3}$
   $2(1 + \sqrt{3}) - 2 = 2\sqrt{3}$
   Les deux membres sont égaux : $1 + \sqrt{3}$ est solution de $(E)$.

@rev 11 10
:::
''',L='abcd')

sujet(2,'02-metropole-secours','Métropole 2026 (secours)','Fonction exponentielle et dérivation | Suites et second degré | Produit scalaire',SRC('sujet de secours de la session 2026')+' La phrase entre crochets a été ajoutée pour que l’énoncé se comprenne seul.',r'''
?? La position $p$ d'un objet et la position $p'$ de son image au travers d'une lentille de distance focale $f$ sont liées par la relation $\f{1}{p'} - \f{1}{p} = \f{1}{f}$. On a alors :
== $p' = \f{fp}{f + p}$ | $p' = \f{p - f}{fp}$ | $p' = \f{p + f}{fp}$ | $p' = \f{fp}{f - p}$ == a
>> $\f{1}{p'} = \f{1}{f} + \f{1}{p} = \f{p + f}{fp}$. On prend l'inverse : $p' = \f{fp}{f + p}$.
?? L'expression $\f{2^5 * 2^3}{2^7}$ est égale à :
== $2^{15}$ | $2^8$ | $1$ | $2$ == d
>> $2^{5 + 3 - 7} = 2^1 = 2$
?? Un article coûte $80$ euros. Son prix augmente de $20$ %. Le nouveau prix est :
== $100$ euros | $64$ euros | $96$ euros | $16$ euros == c
>> $80 * 1,2 = 96$
?? Le plan est muni d'un repère. On considère la droite $d$ passant par les points $A(1 ; 3)$ et $B(3 ; 7)$. Le coefficient directeur de la droite $d$ est égal à :
== $\f{1}{2}$ | $4$ | $2$ | $-2$ == c
>> $\f{7 - 3}{3 - 1} = \f{4}{2} = 2$
?? Dans un lycée, $60$ % des élèves sont demi-pensionnaires. Parmi les demi-pensionnaires, un quart sont des garçons.
La proportion de garçons demi-pensionnaires par rapport à l'ensemble des élèves du lycée est égale à :
== $85$ % | $35$ % | $15$ % | $1,5$ % == c
>> Un quart de $60$ %, c'est $\f{60}{4} = 15$, soit $15$ %.
?? On considère la relation $V = \f{t^2}{u}$, où $t$ et $u$ sont des nombres réels non nuls. Lorsque $V = 20$ et $u = 5$, la valeur de $t$ est égale à :
== $10$ ou $-10$ | $5$ ou $-5$ | $\sqrt{10}$ ou $-\sqrt{10}$ | impossible == a
>> $t^2 = V * u = 20 * 5 = 100$, donc $t = 10$ ou $t = -10$.
?? Avec la précision permise par le graphique, une équation de la droite représentée ci-contre est :
@fig plan(-10,10,-10,10,f=[(lambda x:1.5*x-1,CORAL,(-6,7.3))],u=8,pas_lab=5)
== $y = -x + \f{2}{3}$ | $y = \f{2}{3}x - 1$ | $y = -x + \f{3}{2}$ | $y = \f{3}{2}x - 1$ == d
>> La droite coupe l'axe des ordonnées à $-1$. Quand on avance de $2$, on monte de $3$ : le coefficient directeur est $\f{3}{2}$.
?? $\f{\sqrt{98} + 2\sqrt{8}}{\sqrt{2}}$ est égal à :
== $8\sqrt{2}$ | $9$ | $11$ | $9\sqrt{2}$ == c
>> $\sqrt{98} = 7\sqrt{2}$ et $2\sqrt{8} = 4\sqrt{2}$. On obtient $\f{11\sqrt{2}}{\sqrt{2}} = 11$.
?? La fonction $f$ définie sur $\R$ par $f(x) = (2x - 4)(-x + 1)$ admet pour tableau de signes :
==2 F:tsigne(['-∞','-1','-2','+∞'],[('f(x)','+0-0+')],G=54,pas=58) | F:tsigne(['-∞','-1','-2','+∞'],[('f(x)','-0+0-')],G=54,pas=58) | F:tsigne(['-∞','1','2','+∞'],[('f(x)','-0+0-')],G=54,pas=58) | F:tsigne(['-∞','1','2','+∞'],[('f(x)','+0-0+')],G=54,pas=58) == c
>> Les racines sont $2$ et $1$. Le coefficient de $x^2$ est $2 * (-1) = -2$, négatif : $f(x)$ est négatif à l'extérieur des racines et positif entre elles.
?? Une fonction $f$ est représentée ci-dessous :
@@
Avec la précision permise par le graphique, l'ensemble des solutions de l'inéquation $f(x) >= 1$ est :
@bas plan(-5,7,-4,4,f=[(lambda x:-.0558*(x+2.3)*(x+.4)*(x-2.5)*(x-5.2),CORAL,(-3,6))],textes=[(-3.45,-3.5,'𝒞_f',CORAL)],ux=25,uy=18)
==2 $[-\infty ; -2] \cup [-3 ; 3] \cup [5 ; +\infty]$ | $[-2 ; -1] \cup [3 ; 5]$ | $[-\infty ; -2] \cup ]-3 ; 3[ \cup ]5 ; +\infty[$ | $[-2 ; -1] \cup ]3 ; 5[$ == b
>> La courbe est au-dessus de la droite d'équation $y = 1$, ou la coupe, pour $x$ compris entre $-2$ et $-1$, puis entre $3$ et $5$.
?? On considère ci-dessous une série statistique :
@@
La médiane de cette série est :
@btab <table class="tab"><tr><td><b>Valeurs</b></td><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td></tr><tr><td><b>Effectifs</b></td><td>$10$</td><td>$6$</td><td>$4$</td><td>$6$</td><td>$4$</td></tr></table>
== $2$ | $1$ | $1,6$ | $0$ == b
>> L'effectif total est $30$ : la médiane est entre la $15$e et la $16$e valeur. Les valeurs de la $11$e à la $16$e sont égales à $1$ : la médiane est $1$.
?? Parmi les expressions ci-dessous, laquelle **n'est pas égale** à $4x^2 - 1$ ?
==2 $(2x - 1)(1 + 2x)$ | $(1 - 2x)^2 + 4x - 2$ | $(2x - 1)^2$ | $4(x + 1)^2 - 5 - 8x$ == c
>> $(2x - 1)^2 = 4x^2 - 4x + 1$. En développant les trois autres expressions, on trouve bien $4x^2 - 1$.
''',r'''
#### Exercice L'antibiotique {6 points}
**Partie A : étude graphique**
[Les courbes $\C$ et $\C'$ ci-dessous représentent une fonction et sa dérivée.] On précise également que :
- $\C$ coupe l'axe des ordonnées au point de coordonnées $(0 ; 9)$ et tangente l'axe des abscisses au point de coordonnées $(3 ; 0)$ ;
- $\C'$ coupe l'axe des ordonnées au point de coordonnées $(0 ; 3)$ et l'axe des abscisses aux points de coordonnées $(1 ; 0)$ et $(3 ; 0)$.

[[fig: plan(-2,6,-12,15,py=3,f=[(lambda x:math.exp(x)*(x-3)**2,CORAL),(lambda x:math.exp(x)*(x*x-4*x+3),BLUE)],textes=[(-1.2,6.8,'𝒞',CORAL),(-1.2,1.2,'𝒞′',BLUE)],ux=44,uy=28)]]
1. Donner un argument graphique qui montre que c'est bien la courbe $\C'$ qui représente la dérivée de la fonction représentée par la courbe $\C$, et non l'inverse.
2. On note $f$ la fonction représentée par la courbe $\C$. Montrer qu'une équation de la tangente à la courbe $\C$ au point d'abscisse $0$ est $y = 3x + 9$.

**Partie B**
Afin d'établir l'efficacité d'un antibiotique, un biologiste étudie l'évolution d'une population de bactéries dans un milieu de culture. À l'instant $t = 0$, le milieu contient une population initiale de bactéries et l'antibiotique est introduit dans le milieu.
La densité de population bactérienne (en milliers de bactéries par millilitre) peut être modélisée par la fonction $f$ représentée par $\C$ dans la partie A et définie pour tout réel $t$ par :
$$f(t) = \e^t(t^2 - 6t + 9)$$
où $t$ représente le temps écoulé depuis le début de l'observation, exprimé en heures.
Données : $\e^1 \approx 2,7$ ; $\e^3 \approx 20,1$.

1. Montrer que pour tout réel $t$, on a $f(t) = \e^t(t - 3)^2$. En déduire le signe de la fonction $f$ sur $\R$.
2. Calculer $f(0)$ et interpréter cette valeur dans le contexte de l'exercice.
3. Montrer que la fonction dérivée de la fonction $f$ est définie, pour tout réel $t$, par $f'(t) = \e^t(t^2 - 4t + 3)$.
4. a. Étudier le signe de $f'$ sur $\R$.
   b. Dresser le tableau des variations complet de la fonction $f$ sur $[0 ; +\infty[$.

::: corrige
**Partie A**

1. Entre $1$ et $3$, la courbe $\C$ descend et la courbe $\C'$ est sous l'axe des abscisses. En dehors de cet intervalle, $\C$ monte et $\C'$ est au-dessus de l'axe. Le signe de la fonction représentée par $\C'$ correspond donc aux variations de la fonction représentée par $\C$.
   Dans l'autre sens, cela ne marche pas : la fonction représentée par $\C$ est toujours positive ou nulle, alors que $\C'$ descend par exemple entre $0$ et $2$.
2. On lit $f(0) = 9$ sur $\C$ et $f'(0) = 3$ sur $\C'$. La tangente a pour équation $y = f'(0)(x - 0) + f(0)$, soit $y = 3x + 9$.

**Partie B**

1. $(t - 3)^2 = t^2 - 6t + 9$, donc $f(t) = \e^t(t - 3)^2$.
   Pour tout réel $t$, $\e^t > 0$ et $(t - 3)^2 >= 0$, donc $f(t) >= 0$. La fonction $f$ est positive sur $\R$ et s'annule seulement en $3$.
2. $f(0) = \e^0 * 9 = 9$. Au moment où l'antibiotique est introduit, il y a $9$ milliers de bactéries par millilitre, soit $9 000$ bactéries par millilitre.
3. $f = u * v$ avec $u(t) = \e^t$ et $v(t) = t^2 - 6t + 9$. On a $u'(t) = \e^t$ et $v'(t) = 2t - 6$.
   $f'(t) = \e^t(t^2 - 6t + 9) + \e^t(2t - 6) = \e^t(t^2 - 4t + 3)$
4. a. $\e^t > 0$ : $f'(t)$ est du signe de $t^2 - 4t + 3$.
      $\Delta = (-4)^2 - 4 * 1 * 3 = 4$. Les racines sont $\f{4 - 2}{2} = 1$ et $\f{4 + 2}{2} = 3$.
      Le coefficient de $t^2$ est positif : $f'(t)$ est positif sur $]-\infty ; 1]$ et sur $[3 ; +\infty[$, négatif sur $[1 ; 3]$.
   b. $f(0) = 9$, $f(1) = 4\e \approx 10,8$ et $f(3) = 0$.

[[fig: tvar(['0','1','3','+∞'],[('9',.4),('4e',1),('0',0),('',1)])]]

@rev 6 7 8 9 5
:::

#### Exercice Le château de cartes {4 points}
<div class="qf"><div>

On considère un château de cartes à $N$ étages, représenté ci-contre dans le cas $N = 3$. On souhaite déterminer combien de cartes sont nécessaires pour construire un tel château.

</div>CHATEAU</div>

1. Combien de triangles « pointe en haut » peut-on dénombrer à l'étage 1 dans un château à $N$ étages ?
2. Combien de triangles « pointe en haut » sont nécessaires pour construire tout le château à $N$ étages ?
3. Justifier que le nombre de cartes nécessaires pour construire ce château à $N$ étages est égal à $\f{3N^2 + N}{2}$.
4. On dispose d'un paquet de $54$ cartes ; combien d'étages peut comporter au maximum un château construit avec ces cartes ? Justifier la réponse.

::: corrige
1. À l'étage 1, il y a $N$ triangles « pointe en haut ».
2. Il y a $N$ triangles à l'étage 1, puis un de moins à chaque étage, jusqu'à $1$ triangle au dernier étage. Le nombre de triangles est $1 + 2 + \dots + N = \f{N(N + 1)}{2}$.
3. Chaque triangle est formé de $3$ cartes : deux cartes inclinées et une carte horizontale en dessous. Cela ferait $3 * \f{N(N + 1)}{2}$ cartes.
   Mais les $N$ triangles de l'étage 1 sont posés sur la table : ils n'ont pas de carte horizontale. On enlève donc $N$ cartes.
   $$\f{3N(N + 1)}{2} - N = \f{3N^2 + 3N - 2N}{2} = \f{3N^2 + N}{2}$$
4. Pour $N = 5$, il faut $\f{3 * 25 + 5}{2} = 40$ cartes. Pour $N = 6$, il faut $\f{3 * 36 + 6}{2} = 57$ cartes.
   Le nombre de cartes augmente avec le nombre d'étages, et $40 <= 54 < 57$ : le château peut avoir au maximum $5$ étages.

@rev 2 1
:::

#### Exercice Le projecteur {4 points}
<div class="qf"><div>

Le plan est muni d'un repère orthonormé $(O ; \vec{\imath}, \vec{\jmath})$. Le rectangle $OABC$ représenté ci-contre modélise une scène de spectacle vue de dessus.
On place un projecteur au point $F$ qui permet d'éclairer la partie du plan délimitée par le polygone $ABEFD$.

</div>SCENE</div>

1. Donner sans justification les coordonnées des points $A$, $B$, $C$, $D$, $E$ et $F$ dans le repère $(O ; \vec{\imath}, \vec{\jmath})$.
2. Un visiteur affirme que la partie du plan éclairée par ce projecteur représente plus de $80$ % de l'aire totale de la scène. Cette affirmation est-elle exacte ?
3. Déterminer les coordonnées des vecteurs $\v{FD}$ et $\v{FE}$ et calculer le produit scalaire $\v{FD} \cdot \v{FE}$.
4. En déduire une valeur exacte du cosinus de l'angle $\widehat{DFE}$.
5. Expliquer comment construire à l'aide d'une équerre le point $M$ appartenant au segment $[DF]$ tel que $\v{FD} \cdot \v{FM} = 14$.

::: corrige
1. $A(0 ; 10)$, $B(5 ; 10)$, $C(5 ; 0)$, $D(0 ; 3)$, $E(5 ; 6)$ et $F(4 ; 0)$.
2. L'aire de la scène est $5 * 10 = 50$. La partie non éclairée est formée de deux triangles rectangles :
   - $ODF$, d'aire $\f{4 * 3}{2} = 6$ ;
   - $FCE$, d'aire $\f{1 * 6}{2} = 3$.

   La partie éclairée a pour aire $50 - 6 - 3 = 41$, et $\f{41}{50} = 0,82$. Elle représente $82$ % de la scène : l'affirmation est exacte.
3. $\v{FD}(0 - 4 ; 3 - 0)$, soit $\v{FD}(-4 ; 3)$, et $\v{FE}(5 - 4 ; 6 - 0)$, soit $\v{FE}(1 ; 6)$.
   $\v{FD} \cdot \v{FE} = -4 * 1 + 3 * 6 = 14$
4. $FD = \sqrt{(-4)^2 + 3^2} = 5$ et $FE = \sqrt{1^2 + 6^2} = \sqrt{37}$.
   $\v{FD} \cdot \v{FE} = FD * FE * \cos\widehat{DFE}$, donc $\cos\widehat{DFE} = \f{14}{5\sqrt{37}}$.
5. On sait que $\v{FD} \cdot \v{FE} = 14$. Si $M$ est le projeté orthogonal de $E$ sur la droite $(DF)$, alors $\v{FD} \cdot \v{FM} = \v{FD} \cdot \v{FE} = 14$.
   Avec l'équerre, on trace la perpendiculaire à $(DF)$ qui passe par $E$ : elle coupe $[DF]$ au point $M$ cherché.
   *Vérification :* $FD * FM = 14$ donne $FM = 2,8$, et $2,8 < 5$ : le point $M$ est bien sur le segment $[DF]$.

@rev 11 12
:::
'''.replace('CHATEAU',figures.svg(230,132,[figures.L(*[c for c in s],w=2.4) for s in
   [(20+36*i,122,20+36*i+18,90) for i in range(3)]+[(20+36*i+18,90,20+36*i+36,122) for i in range(3)]+[(40,87,72,87),(76,87,108,87)]
  +[(38+36*i,84,38+36*i+18,52) for i in range(2)]+[(38+36*i+18,52,38+36*i+36,84) for i in range(2)]+[(58,49,90,49)]+[(56,46,74,14),(74,14,92,46)]]
  +[figures.T(190,y,t,s=13) for y,t in ((112,'Étage 1'),(74,'Étage 2'),(36,'Étage 3'))])).replace('SCENE',ev("plan(0,6,0,11,seg=[((0,10),(5,10),INK),((5,10),(5,0),INK),((0,3),(4,0),BLUE),((4,0),(5,6),BLUE)],pts={'A':(0,10),'B':(5,10),'C':(5,0),'D':(0,3),'E':(5,6),'F':(4,0)},noms={'A':(10,-7),'B':(10,-7),'C':(9,-9),'D':(10,-9),'E':(10,2),'F':(-11,-9)},u=17)")),L='abcd')

sujet(3,'03-amerique-du-nord','Amérique du Nord 2026','Variable aléatoire | Lecture graphique, suites, Python | Fonction exponentielle',SRC('session 2026'),r'''
?? Le nombre $\f{1}{2} + \f{3}{2} * 4$ est égal à :
== $8$ | $\f{13}{2}$ | $4$ | $\f{16}{8}$ == B
>> La multiplication est prioritaire : $\f{1}{2} + 6 = \f{13}{2}$.
?? Le volume de la partie visible d'un iceberg est d'environ $10$ % de son volume total. Si la partie visible d'un iceberg est de $150$ km³, quel sera le volume total de cet iceberg ?
== $1 350$ km³ | $1 500$ km³ | $15$ km³ | $135$ km³ == B
>> $10$ % du volume total mesure $150$ km³ : le volume total est $150 * 10 = 1 500$ km³.
?? Le prix d'un article est multiplié par $0,845$. Cela signifie que le prix de cet article a :
==2 augmenté de $84,5$ % | baissé de $1,55$ % | augmenté de $15,5$ % | baissé de $15,5$ % == D
>> $1 - 0,845 = 0,155$ : le prix a baissé de $15,5$ %.
?? On considère la fonction $A$ définie pour tout réel $x$ par $A(x) = (x + 5)(x + 8)$. Le tableau de signes de $A(x)$ sur $\R$ est :
==2 F:tsigne(['-∞','-8','-5','+∞'],[('A(x)','-0+0-')],G=54,pas=58) | F:tsigne(['-∞','-5','+∞'],[('A(x)','-0+')],G=54,pas=87) | F:tsigne(['-∞','-8','-5','+∞'],[('A(x)','+0-0+')],G=54,pas=58) | F:tsigne(['-∞','5','8','+∞'],[('A(x)','+0-0+')],G=54,pas=58) == C
>> Les racines sont $-8$ et $-5$. Le coefficient de $x^2$ est $1$, positif : $A(x)$ est positif à l'extérieur des racines et négatif entre elles.
?? Un singe choisit une lettre au hasard parmi les lettres de l'alphabet. On note les évènements :
- $V$ : « Le singe choisit une voyelle » ;
- $M$ : « Le singe choisit une des lettres du mot SINGE ».

*Rappel :* l'alphabet est constitué de $26$ lettres dont les voyelles sont A, E, I, O, U, Y.
On note $P_M(V)$ la probabilité que le singe choisisse une voyelle sachant qu'il a choisi une lettre du mot SINGE. On peut alors affirmer que $P_M(V)$ vaut :
== $\f{6}{26}$ | $\f{2}{5}$ | $\f{2}{6}$ | $\f{5}{6}$ == B
>> Le mot SINGE a $5$ lettres différentes, dont $2$ voyelles : I et E.
?? Soit $f$ une fonction affine, dont on a tracé la représentation graphique dans le repère ci-contre. Une expression algébrique de $f$ est :
@fig plan(-1,4,-10,50,py=10,f=[(lambda x:30-10*x,BLUE)],pts={'':(3,0),' ':(0,30)},ux=34,uy=24)
==2 $f(x) = -x + 30$ | $f(x) = 30x + 3$ | $f(x) = -10x + 30$ | $f(x) = -\f{1}{10}x + 30$ == C
>> La droite passe par $(0 ; 30)$ et $(3 ; 0)$ : l'ordonnée à l'origine est $30$ et le coefficient directeur est $\f{0 - 30}{3 - 0} = -10$.
?? La forme développée et réduite de l'expression $(x + 2)^2 - (1 - x)^2$ vaut :
== $2x^2 + 3$ | $6x + 3$ | $2x + 5$ | $2x^2 + 2x + 3$ == B
>> $x^2 + 4x + 4 - (1 - 2x + x^2) = 6x + 3$
?? L'équation $2(x - 4) - (2x + 1) = 0$ admet :
==2 deux solutions : $4$ et $\f{1}{2}$ | deux solutions : $4$ et $-\f{1}{2}$ | aucune solution | une infinité de solutions == C
>> $2x - 8 - 2x - 1 = -9$. Ce nombre n'est jamais nul : l'équation n'a pas de solution.
?? On considère le nombre réel $E = \f{2 * 3^2}{27 * 2^3}$. On peut affirmer que $E$ est égal à :
== $\f{1}{9}$ | $\f{1}{12}$ | $12$ | $\f{1}{6}$ == B
>> $E = \f{2 * 9}{27 * 8} = \f{1}{3 * 4} = \f{1}{12}$
''',r'''
#### Exercice Le jeu de la fête foraine {6 points}
Durant une fête foraine, une urne contient dix boules. Chaque boule est soit verte, soit rouge, indiscernable au toucher. Un jeu est proposé aux personnes présentes à la fête foraine. Pour y participer, le joueur doit d'abord payer $1$ euro. Ensuite :
- le joueur tire une première boule qu'il donne au forain, celui-ci note sa couleur puis remet la boule dans l'urne ;
- le joueur tire une deuxième boule, le forain note la couleur de ce deuxième tirage et remet à nouveau la boule dans l'urne.

Voici les récompenses qu'il obtient :
- si le joueur a tiré deux boules rouges, il reçoit $3$ euros ;
- si le joueur a tiré deux boules vertes, il reçoit $1$ euro ;
- sinon, il ne reçoit pas d'argent.

**Partie A**
Dans cette partie, on considère que cette urne contient $1$ boule rouge et $9$ boules vertes. On note :
- $R_1$ l'évènement : « La première boule tirée est rouge » ;
- $R_2$ l'évènement : « La deuxième boule tirée est rouge ».

1. Recopier et compléter l'arbre pondéré ci-dessous représentant la situation.

[[fig: arbre([('R₁','…',[('R₂','…'),('~R₂','…')]),('~R₁','…',[('R₂','…'),('~R₂','…')])])]]
2. On note $X$ la variable aléatoire donnant le gain algébrique du joueur, c'est-à-dire la différence entre la somme reçue après les deux tirages et les frais de participation au jeu de $1$ euro.
   a. Donner les valeurs prises par la variable aléatoire $X$.
   b. Montrer que $P(X = -1) = \f{18}{100}$.
   c. Recopier et compléter le tableau suivant donnant la loi de probabilité de $X$.

   <table class="tab"><tr><td><b>$k$</b></td><td>&emsp;&emsp;&emsp;</td><td>&emsp;&emsp;&emsp;</td><td>&emsp;&emsp;&emsp;</td></tr><tr><td><b>$P(X = k)$</b></td><td></td><td></td><td></td></tr></table>

   d. Calculer l'espérance de $X$. Interpréter le résultat.

**Partie B**
Dans cette partie, on considère que cette urne contient maintenant $n$ boules rouges et $10 - n$ boules vertes, où $n$ est un nombre entier naturel avec $0 <= n <= 10$. On note $Y$ la variable aléatoire donnant le gain algébrique après les deux tirages.

1. Démontrer que $E(Y) = \f{4n^2 - 20n}{100}$. *On expliquera la démarche mise en œuvre. Toute démarche, même incomplète, sera prise en compte dans la notation.*
2. Pour combien de boules rouges dans l'urne le jeu est-il équitable entre le joueur et le forain ?

::: corrige
**Partie A**

1. La boule est remise dans l'urne : les probabilités sont les mêmes au deuxième tirage.

[[fig: arbre([('R₁','0,1',[('R₂','0,1'),('~R₂','0,9')]),('~R₁','0,9',[('R₂','0,1'),('~R₂','0,9')])])]]
2. a. Deux boules rouges : $3 - 1 = 2$. Deux boules vertes : $1 - 1 = 0$. Une boule de chaque couleur : $0 - 1 = -1$.
      $X$ prend les valeurs $-1$, $0$ et $2$.
   b. $P(X = -1) = P(R_1 \cap \overline{R_2}) + P(\overline{R_1} \cap R_2) = 0,1 * 0,9 + 0,9 * 0,1 = 0,18 = \f{18}{100}$
   c. $P(X = 0) = 0,9 * 0,9 = \f{81}{100}$ et $P(X = 2) = 0,1 * 0,1 = \f{1}{100}$.

   <table class="tab"><tr><td><b>$k$</b></td><td>$-1$</td><td>$0$</td><td>$2$</td></tr><tr><td><b>$P(X = k)$</b></td><td>$\f{18}{100}$</td><td>$\f{81}{100}$</td><td>$\f{1}{100}$</td></tr></table>

   d. $E(X) = -1 * \f{18}{100} + 0 * \f{81}{100} + 2 * \f{1}{100} = -\f{16}{100} = -0,16$
      Sur un grand nombre de parties, le joueur perd en moyenne $0,16$ € par partie : le jeu est à son désavantage.

**Partie B**

1. À chaque tirage, la probabilité d'obtenir une boule rouge est $\f{n}{10}$ et celle d'obtenir une boule verte est $\f{10 - n}{10}$.
   $$P(Y = 2) = \left(\f{n}{10}\right)^2 = \f{n^2}{100}$$
   $$P(Y = -1) = 2 * \f{n}{10} * \f{10 - n}{10} = \f{20n - 2n^2}{100}$$
   La valeur $0$ ne change pas l'espérance :
   $$E(Y) = 2 * \f{n^2}{100} - \f{20n - 2n^2}{100} = \f{2n^2 - 20n + 2n^2}{100} = \f{4n^2 - 20n}{100}$$
2. Le jeu est équitable quand $E(Y) = 0$, c'est-à-dire $4n^2 - 20n = 0$, soit $4n(n - 5) = 0$. On trouve $n = 0$ ou $n = 5$.
   Le jeu est équitable avec $5$ boules rouges. Il l'est aussi avec $0$ boule rouge : le joueur tire alors toujours deux boules vertes et récupère son euro.

@rev 13 14 5
:::

#### Exercice Les panneaux solaires {4 points}
Pour réduire sa facture d'électricité, Camille a décidé de faire poser des panneaux solaires sur le toit de sa maison. Elle souhaite analyser sa production et estimer le temps nécessaire pour rentabiliser cet investissement.
**Les deux parties suivantes sont indépendantes.**

**Partie A**
Lors d'une belle journée ensoleillée, la puissance électrique en kilowatts (kW) des panneaux solaires de Camille peut être modélisée en fonction de l'heure par une fonction $f$. On admet que $f$ est définie sur $[0 ; 24]$ et on donne sa courbe représentative $\C_f$ ci-dessous.

[[fig: plan(0,24,0,10,f=[(lambda x:8*math.exp(-.08*(x-13)**2),CORAL)],textes=[(8.1,2.5,'𝒞_f',CORAL)],u=23,lx='heure de la journée',ly='puissance électrique (en kW)')]]
Avec la précision permise par le graphique :
1. Donner la puissance électrique des panneaux solaires à 11 h 00.
2. Résoudre graphiquement l'inéquation $f(x) >= 5$ et interpréter ce résultat dans le contexte de l'énoncé.

**Partie B**
Le coût pour $1$ kilowattheure (kWh) consommé au tarif réglementé était de $0,15$ € en 2020. On admet que ce tarif réglementé augmente de $6$ % chaque année.
On note $c_n$ le coût en euros pour $1$ kWh consommé durant l'année $2020 + n$, avec $n$ un entier naturel. On a alors $c_0 = 0,15$.
1. Déterminer la nature de la suite $(c_n)$. On précisera sa raison.
2. Pour tout entier naturel $n$, exprimer $c_n$ en fonction de $n$.
3. Donner le calcul permettant d'obtenir le coût pour $1$ kWh consommé en 2030. Il n'est pas demandé d'effectuer ce calcul.
4. On admet que, chaque année depuis 2020, l'utilisation des panneaux solaires de Camille lui a permis d'éviter l'achat de $2 000$ kWh par an. L'installation des panneaux solaires en janvier 2020 a coûté à Camille $7 000$ €. On considère le programme Python ci-dessous.
   ```
   n = 0
   c = 0.15
   S = 0
   while S < 7000:
       S = S + c*2000
       n = n + 1
       c = 1.06*c
   print(n)
   ```
   a. Dans le contexte de l'énoncé, que représentent les variables `c` et `S` du programme ?
   b. On exécute le programme. Il affiche $16$. Interpréter ce résultat dans le contexte de l'énoncé.

::: corrige
**Partie A**

1. Le point de $\C_f$ d'abscisse $11$ a une ordonnée proche de $5,8$ : la puissance est d'environ $5,8$ kW à 11 h.
2. La courbe est au-dessus de la droite d'équation $y = 5$, ou la coupe, pour $x$ compris entre $10,6$ et $15,4$ environ. L'ensemble des solutions est environ $[10,6 ; 15,4]$.
   La puissance est d'au moins $5$ kW entre 10 h 35 et 15 h 25 environ.

**Partie B**

1. Augmenter de $6$ %, c'est multiplier par $1,06$ : $c_{n+1} = 1,06\,c_n$. La suite $(c_n)$ est géométrique de raison $1,06$.
2. $c_n = c_0 * 1,06^n = 0,15 * 1,06^n$
3. $2030 = 2020 + 10$ : le coût est $c_{10} = 0,15 * 1,06^{10}$ euros.
4. a. `c` représente le coût, en euros, d'un kWh pendant l'année considérée. `S` représente la somme totale, en euros, que Camille a économisée depuis 2020 grâce aux panneaux.
   b. Il faut $16$ années pour que les économies atteignent au moins $7 000$ € : l'installation est rentabilisée au bout de $16$ ans, soit à la fin de l'année 2035.

@rev 3 16
:::

#### Exercice Étude d'une fonction {4 points}
On considère la fonction $f$ définie sur $\R$ par :
$$f(x) = (4x - 4)\e^{-0,5x} + 5$$
On note $\C_f$ sa courbe représentative dans un repère orthonormé. On admet que $f$ est dérivable sur $\R$ et on note $f'$ sa fonction dérivée.
1. Montrer que, pour tout $x \in \R$, $f'(x) = (-2x + 6)\e^{-0,5x}$.
2. Étudier le signe de $f'(x)$ sur $\R$ puis en déduire les variations de la fonction $f$ sur $\R$.
3. La courbe $\C_f$ admet-elle des points pour lesquels la tangente est horizontale ? Si oui, on précisera les coordonnées exactes de ces éventuels points.

::: corrige
1. On pose $u(x) = 4x - 4$ et $v(x) = \e^{-0,5x}$. On a $u'(x) = 4$ et $v'(x) = -0,5\e^{-0,5x}$. La dérivée de la constante $5$ est nulle.
   $f'(x) = 4\e^{-0,5x} + (4x - 4) * (-0,5\e^{-0,5x}) = (4 - 2x + 2)\e^{-0,5x} = (-2x + 6)\e^{-0,5x}$
2. Pour tout réel $x$, $\e^{-0,5x} > 0$ : $f'(x)$ est du signe de $-2x + 6$.
   $-2x + 6 > 0$ équivaut à $x < 3$. Donc $f'(x)$ est positif sur $]-\infty ; 3[$, nul en $3$ et négatif sur $]3 ; +\infty[$.
   $f$ est strictement croissante sur $]-\infty ; 3]$ et strictement décroissante sur $[3 ; +\infty[$.
3. La tangente est horizontale quand $f'(x) = 0$, c'est-à-dire seulement pour $x = 3$.
   $f(3) = (12 - 4)\e^{-1,5} + 5 = 8\e^{-1,5} + 5$
   Il y a un seul point : il a pour coordonnées $(3 ; 8\e^{-1,5} + 5)$.

@rev 7 8 9
:::
''')
json.dump(INDEX,open('i1.json','w'))
