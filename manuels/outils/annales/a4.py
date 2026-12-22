from gen import *
R6=lambda f,a,b:f"F:plan({a},{b},-4,4,px=2,py=2,f=[(lambda x:{f},CORAL)],u=19)"
BIJOU=ev("svg(190,250,['<path d=\"M35 112 a60 60 0 0 0 120 0\" fill=\"none\" stroke=\"#0A0F1F\" stroke-width=\"3\"/>','<rect x=\"35\" y=\"40\" width=\"120\" height=\"72\" fill=\"#FFC531\" stroke=\"#0A0F1F\" stroke-width=\"3\"/>','<path d=\"M35 112 a60 60 0 0 1 120 0\" fill=\"none\" stroke=\"#0A0F1F\" stroke-width=\"3\"/>','<path d=\"M95 112 L131 160 A60 60 0 0 1 59 160 Z\" fill=\"#FFC531\" stroke=\"#0A0F1F\" stroke-width=\"3\" stroke-linejoin=\"round\"/>','<circle cx=\"95\" cy=\"33\" r=\"6\" fill=\"none\" stroke=\"#0A0F1F\" stroke-width=\"3\"/>'])").replace('height="250"','height="185"').replace('0 0 190 250','0 0 190 185')
CIRC='[(5*math.cos(math.radians(a)),5*math.sin(math.radians(a))) for a in range(0,361,3)]'
SCHEMA=ev(f"plan(-6,6,-6,7,f=[({CIRC},CORAL)],seg=[((0,0),(-3,-4),CORAL),((0,0),(3,-4),CORAL),((-5,0),(-5,6),CORAL),((-5,6),(5,6),CORAL),((5,6),(5,0),CORAL)],pts={{'A':(-3,-4),'B':(3,-4),'C':(5,0),'D':(5,6),'E':(-5,6),'F':(-5,0)}},noms={{'A':(-9,-7),'B':(9,-7),'C':(9,-8),'D':(9,7),'E':(-9,7),'F':(-9,-8)}},u=19)")
def feuille():
    U=['10 000','10 500','11 040','11 623,2','12 253,056','12 933,30048','13 667,96452','14 461,40168','15 318,31381','16 243,77892','17 243,28123','18 322,74373','19 488,56323','20 747,64829','22 107,46015','23 576,05696','25 162,14152','26 875,11284','28 725,12187','30 723,13162']
    R=[('1','<b>n</b>','<b>Un</b>')]+[(str(i+2),str(i),u.replace(' ','&#8239;')) for i,u in enumerate(U)]+[('','','')]
    t=lambda L:'<table class="tab" style="margin:0;font-size:.86em;line-height:1.1"><tr><td class="c"></td><td class="c">A</td><td class="c">B</td></tr>'+''.join(f'<tr><td class="c">{a}</td><td>{b}</td><td>{c}</td></tr>' for a,b,c in L if a)+'</table>'
    return '<div style="display:flex;gap:26px;justify-content:center;margin:8px 0">'+t(R[:11])+t(R[11:])+'</div>'
sujet(11,'11-amerique-du-sud','Amérique du Sud 2026','Suites et Python | Produit scalaire et droites | Exponentielle et coût minimal',SRC('session 2026'),r'''
?? Une valeur exacte de $\f{5}{6} - \f{1}{3}$ est :
== $\f{5}{18}$ | $\f{1}{2}$ | $\f{4}{3}$ | $\f{5}{2}$ == B
>> $\f{5}{6} - \f{2}{6} = \f{3}{6} = \f{1}{2}$
?? On développe $(2x + 3)^2$. Le résultat est :
== $2x^2 + 12x + 9$ | $4x^2 + 6x + 9$ | $4x^2 + 9$ | $4x^2 + 12x + 9$ == D
>> $(2x)^2 + 2 * 2x * 3 + 3^2 = 4x^2 + 12x + 9$
?? Soit $f$ une fonction définie sur $[-4 ; 5]$ de représentation graphique $\C_f$ dans le repère ci-contre.
On note $\mathcal{S}$ l'ensemble des solutions de l'inéquation $f(x) < 3$. On a alors, avec la précision permise par le graphique :
@fig plan(-5,6,-2,6,f=[(lambda x:(x+2)*(x-1)*(x-5)*(x+6)/45+3,CORAL,(-4,5))],pts={'':(-4,-1),' ':(5,3)},textes=[(-3.4,2.4,'𝒞_f',CORAL)],u=22)
==2 $\mathcal{S} = [-4 ; -2] \cup [1 ; 5]$ | $\mathcal{S} = ]1 ; 5[$ | $\mathcal{S} = [-4 ; -2[ \cup ]1 ; 5[$ | $\mathcal{S} = ]-2 ; 1[$ == C
>> La courbe est strictement en dessous de la droite d'équation $y = 3$ entre $-4$ (compris) et $-2$ (non compris), puis entre $1$ et $5$ (non compris).
?? Dans un repère orthonormé, on considère les points $R(1 ; 2025)$ et $S(2026 ; 2)$. Le coefficient directeur de la droite $(RS)$ vaut :
== $-\f{2025}{2023}$ | $-1$ | $-\f{2023}{2025}$ | $\f{2023}{2025}$ == C
>> $\f{2 - 2025}{2026 - 1} = -\f{2023}{2025}$
?? Le prix d'un article est diminué de $20$ % puis augmenté de $25$ %. Globalement :
==2 Il augmente de $5$ %. | Il diminue de $5$ %. | Il augmente de $10$ %. | Il reste inchangé. == D
>> $0,8 * 1,25 = 1$ : le prix ne change pas.
?? Soit $R$ le polynôme du second degré défini par $R(x) = \f{1}{4}(5 + x)(2x - 1)$. Alors la représentation graphique de $R$ dans un repère est :
==2 GA | GB | GC | GD == C
>> Les racines sont $-5$ et $\f{1}{2}$, et le coefficient de $x^2$ est $\f{1}{4} * 2 = \f{1}{2}$, positif : la parabole est tournée vers le haut.
?? *Pour les questions 7 et 8, on utilisera les données suivantes.*
Au sein d'un lycée de $600$ élèves, chaque élève peut suivre une seule option facultative au maximum : Latin ou Cinéma. On donne les effectifs des différents groupes en fonction de leur niveau de classe dans le tableau suivant :
@@
La proportion d'élèves du lycée qui suivent l'option Cinéma est :
@btab <table class="tab"><tr><th></th><th>Seconde</th><th>Première</th><th>Terminale</th></tr><tr><td><b>Latin</b></td><td>$15$</td><td>$20$</td><td>$22$</td></tr><tr><td><b>Cinéma</b></td><td>$25$</td><td>$22$</td><td>$28$</td></tr><tr><td><b>Pas d'option</b></td><td>$140$</td><td>$138$</td><td>$190$</td></tr></table>
== $10$ % | $12,5$ % | $25$ % | $75$ % == B
>> $25 + 22 + 28 = 75$ élèves suivent l'option Cinéma, et $\f{75}{600} = \f{1}{8} = 12,5$ %.
?? On définit les évènements $C$ : « L'élève suit l'option Cinéma » et $S$ : « L'élève est en classe de Seconde ». On choisit au hasard un élève de l'établissement.
On note $P_S(C)$ la probabilité qu'un élève suive l'option Cinéma sachant qu'il est en classe de Seconde. On peut alors affirmer que $P_S(C)$ vaut :
== $\f{5}{36}$ | $\f{1}{20}$ | $\f{1}{3}$ | $\f{5}{28}$ == A
>> Il y a $15 + 25 + 140 = 180$ élèves en Seconde, dont $25$ suivent l'option Cinéma : $\f{25}{180} = \f{5}{36}$.
'''.replace('GA',R6('-.25*(x+5)*(2*x-1)',-7,3)).replace('GB',R6('-.25*(x-5)*(2*x+1)',-3,7)).replace('GC',R6('.25*(x+5)*(2*x-1)',-7,3)).replace('GD',R6('.25*(x-5)*(2*x+1)',-3,7)),r'''
#### Exercice Le grand hamster d'Alsace {5 points}
On s'intéresse dans cet exercice à l'évolution de la population du grand hamster d'Alsace dans son milieu naturel.
Si rien n'est fait, une étude a démontré que le nombre de hamsters dans ce milieu devrait baisser de $5$ % chaque année. En 2025, on avait recensé $3 200$ individus.

**Partie A**

!! $0,05 * 3 200 = 160$ ; $0,5 * 3 200 = 1 600$ // $1,05 * 3 200 = 3 360$ ; $0,95 * 3 200 = 3 040$

1. D'après l'étude, combien y aurait-il de hamsters dans ce milieu en 2026 ?
2. On définit $(u_n)$ la suite qui représente le nombre de hamsters qu'il y aurait en $2025 + n$ d'après l'étude.
   a. Quelle est la nature de cette suite ?
   b. Donner l'expression de $u_n$ en fonction de $n$, pour tout $n$ entier naturel.
   c. Donner le calcul permettant selon ce modèle de prévoir le nombre de hamsters dans ce milieu en 2040. *On ne demande pas d'effectuer ce calcul.*

**Partie B**
Une association, qui cherche à préserver la biodiversité de ce milieu, décide de réintroduire chaque année $300$ hamsters adultes.
On admet que, pour tout $n$ entier naturel, le nombre de hamsters en $2025 + n$ dans ce milieu est modélisé par la suite $(v_n)$ définie par :
$$v_0 = 3 200 \quad \text{et} \quad v_{n+1} = 0,95 * v_n + 300$$

!! *(arrondis au millième)* // $\f{3 200}{3 473} \approx 0,921$ ; $\f{3 340}{3 200} \approx 1,044$ ; $\f{3 473}{3 340} \approx 1,040$ ; $\f{3 473}{3 200} \approx 1,085$

1. a. Calculer $v_1$.
   b. On admet que $v_2 = 3 473$. Quel calcul permet d'obtenir ce résultat ?
2. La suite $(v_n)$ est-elle géométrique ? Justifier votre réponse.
3. À l'aide du tableau ci-dessous, conjecturer la limite de la suite $(v_n)$ et interpréter cette conjecture dans le contexte de l'exercice.

   <table class="tab mini"><tr><td><b>$n$</b></td><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td><td>$10$</td><td>$50$</td><td>$100$</td><td>$140$</td><td>$150$</td></tr><tr><td><b>$v_n$ arrondi à l'unité</b></td><td>$3 200$</td><td>$3 340$</td><td>$3 473$</td><td>$3 599$</td><td>$3 719$</td><td>$3 833$</td><td>$4 324$</td><td>$5 785$</td><td>$5 983$</td><td>$5 998$</td><td>$5 999$</td></tr></table>
4. Une personne de l'association utilise la fonction ci-dessous écrite en langage Python.
   ```
   def stop(S):
       n = 0
       v = 3200
       while v < S:
           v = 0.95*v + 300
           n = n + 1
       return n
   ```
   La commande `stop(5000)` renvoie la valeur $21$. Interpréter ce résultat dans le contexte de l'exercice.

::: corrige
**Partie A**

1. Baisser de $5$ %, c'est multiplier par $0,95$ : $0,95 * 3 200 = 3 040$. Il y aurait $3 040$ hamsters en 2026.
2. a. Chaque année, le nombre de hamsters est multiplié par $0,95$ : $(u_n)$ est une suite géométrique de raison $0,95$ et de premier terme $u_0 = 3 200$.
   b. $u_n = 3 200 * 0,95^n$
   c. $2040 = 2025 + 15$ : le calcul est $u_{15} = 3 200 * 0,95^{15}$.

**Partie B**

1. a. $v_1 = 0,95 * 3 200 + 300 = 3 040 + 300 = 3 340$
   b. $v_2 = 0,95 * v_1 + 300 = 0,95 * 3 340 + 300$
2. $\f{v_1}{v_0} = \f{3 340}{3 200} \approx 1,044$ et $\f{v_2}{v_1} = \f{3 473}{3 340} \approx 1,040$. Ces quotients sont différents : la suite $(v_n)$ n'est pas géométrique.
3. Quand $n$ devient grand, $v_n$ semble se rapprocher de $6 000$ : on conjecture que la limite de $(v_n)$ est $6 000$.
   Avec la réintroduction, la population de hamsters augmenterait et se stabiliserait autour de $6 000$ individus au bout d'un grand nombre d'années.
4. La boucle s'arrête dès que `v` atteint ou dépasse $5 000$ : $21$ est le plus petit entier $n$ tel que $v_n >= 5 000$.
   $2025 + 21 = 2046$ : selon ce modèle, c'est en 2046 que la population atteindra $5 000$ hamsters pour la première fois.

@rev 3 1 16
:::

#### Exercice Le pendentif d'or {9 points}
**L'exercice est constitué de deux parties indépendantes.**
<div class="qf"><div>

Un créateur souhaite façonner un pendentif en or dont le croquis est représenté ci-contre. Il est composé de deux parties :
- un rectangle en or en partie haute ;
- un demi-disque en partie basse dont seul le secteur angulaire central sera constitué d'or.

</div>BIJOU</div>

**Partie A**
<div class="qf"><div>

Il a tracé dans le repère orthonormé ci-contre le schéma de son bijou en respectant les proportions voulues (une unité de longueur ne correspond pas à $1$ cm).
On admet que les points $A$, $B$, $C$ et $D$ ont pour coordonnées respectives $A(-3 ; -4)$, $B(3 ; -4)$, $C(5 ; 0)$ et $D(5 ; 6)$. Le quadrilatère $CDEF$ est un rectangle.

</div>SCHEMA</div>

1. Justifier que le point $A$ appartient bien au cercle de centre $O$ et de rayon $5$.
2. On admet que la droite $(AD)$ a pour équation $5x - 4y - 1 = 0$. Donner, sans justification, les coordonnées d'un vecteur directeur et d'un vecteur normal de cette droite.
3. Pour l'aider à construire son bijou, l'artisan s'interroge sur la position des points $A$, $O$, $B$ et $D$.
   a. Les points $A$, $O$ et $D$ sont-ils alignés ? Justifier.
   b. Les droites $(AD)$ et $(OB)$ sont-elles perpendiculaires ? Justifier.
4. Afin de pouvoir calculer la surface d'or à façonner, le bijoutier a besoin de connaître la mesure du secteur angulaire central, c'est-à-dire de $\widehat{AOB}$.
   a. Calculer le produit scalaire $\v{OA} \cdot \v{OB}$.
   b. Déterminer une valeur approchée arrondie au degré près de l'angle $\widehat{AOB}$. On s'aidera du tableau de valeurs ci-dessous.

   <table class="tab"><tr><td>Valeur du cosinus</td><td>$-\f{19}{25}$</td><td>$\f{7}{25}$</td><td>$\f{13}{25}$</td><td>$\f{3}{5}$</td><td>$\f{24}{25}$</td></tr><tr><td>Angle géométrique correspondant, arrondi au degré près</td><td>$139$°</td><td>$74$°</td><td>$59$°</td><td>$53$°</td><td>$16$°</td></tr></table>

**Partie B : étude du coût de production minimal**
Le bijoutier peut produire entre $0$ et $60$ pendentifs par mois. On admet que l'on peut modéliser le **coût unitaire** de production d'un pendentif par la fonction $f$ définie sur $]0 ; 6]$ par :
$$f(x) = (x - 6)\,\e^{0,2x} + 8$$
où $x$ est exprimé en dizaines de pendentifs et $f(x)$ en milliers d'euros.
Par exemple : $f(3) \approx 2,534$ signifie que pour une production de $30$ pendentifs, chacun des pendentifs a coûté $2 534$ euros pour sa production.
Quel que soit le nombre d'unités produites, chaque pendentif sera mis en vente au prix unitaire de $8 500$ €.
1. Dans cette question, on admet que le bijoutier produit $60$ pendentifs.
   a. Quel sera alors le coût unitaire d'un pendentif ?
   b. Si le bijoutier vend l'ensemble de sa production, combien gagnerait-il une fois les coûts de production déduits ?
2. On admet que $f$ est dérivable sur $]0 ; 6]$ et on appelle $f'$ la dérivée de $f$. Montrer que, pour tout réel $x$ appartenant à $]0 ; 6]$, on a : $f'(x) = 0,2(x - 1)\,\e^{0,2x}$.
3. Étudier le signe de $f'(x)$ pour tout $x$ dans l'intervalle $]0 ; 6]$ et en déduire les variations de $f$ sur $]0 ; 6]$.
4. a. Quel nombre de pendentifs doit fabriquer le bijoutier pour que le coût unitaire soit le plus faible possible ?
   b. Préciser alors la valeur exacte de ce coût unitaire minimal.

::: corrige
**Partie A**

1. $OA = \sqrt{(-3)^2 + (-4)^2} = \sqrt{25} = 5$ : le point $A$ appartient au cercle de centre $O$ et de rayon $5$.
2. La droite d'équation $ax + by + c = 0$ a pour vecteur directeur $\vec{u}(-b ; a)$ et pour vecteur normal $\vec{n}(a ; b)$. Ici, $\vec{u}(4 ; 5)$ et $\vec{n}(5 ; -4)$.
3. a. Les coordonnées de $O(0 ; 0)$ ne vérifient pas l'équation de $(AD)$ : $5 * 0 - 4 * 0 - 1 = -1$, qui est différent de $0$.
      Les points $A$, $O$ et $D$ ne sont pas alignés.
   b. $\vec{u}(4 ; 5)$ dirige $(AD)$ et $\v{OB}(3 ; -4)$ dirige $(OB)$.
      $\vec{u} \cdot \v{OB} = 4 * 3 + 5 * (-4) = -8$. Le produit scalaire n'est pas nul : les droites ne sont pas perpendiculaires.
4. a. $\v{OA}(-3 ; -4)$ et $\v{OB}(3 ; -4)$, donc $\v{OA} \cdot \v{OB} = -3 * 3 + (-4) * (-4) = 7$.
   b. $OA = 5$, et $OB = \sqrt{3^2 + (-4)^2} = 5$. Or $\v{OA} \cdot \v{OB} = OA * OB * \cos\widehat{AOB}$, donc $\cos\widehat{AOB} = \f{7}{5 * 5} = \f{7}{25}$.
      D'après le tableau, $\widehat{AOB}$ mesure environ $74$°.

**Partie B**

1. a. $60$ pendentifs, c'est $6$ dizaines : $f(6) = (6 - 6)\,\e^{1,2} + 8 = 8$. Le coût unitaire est de $8 000$ €.
   b. Il gagne $8 500 - 8 000 = 500$ € par pendentif, donc $60 * 500 = 30 000$ € en tout.
2. On pose $u(x) = x - 6$ et $v(x) = \e^{0,2x}$. On a $u'(x) = 1$ et $v'(x) = 0,2\,\e^{0,2x}$. La dérivée de la constante $8$ est nulle.
   $f'(x) = \e^{0,2x} + (x - 6) * 0,2\,\e^{0,2x} = (1 + 0,2x - 1,2)\,\e^{0,2x} = (0,2x - 0,2)\,\e^{0,2x} = 0,2(x - 1)\,\e^{0,2x}$
3. $0,2 > 0$ et $\e^{0,2x} > 0$ : $f'(x)$ est du signe de $x - 1$. Il est négatif sur $]0 ; 1[$, nul en $1$ et positif sur $]1 ; 6]$.
   $f$ est strictement décroissante sur $]0 ; 1]$ et strictement croissante sur $[1 ; 6]$.
4. a. $f$ admet un minimum en $1$, et $x = 1$ correspond à une dizaine : le bijoutier doit fabriquer $10$ pendentifs.
   b. $f(1) = (1 - 6)\,\e^{0,2} + 8 = 8 - 5\,\e^{0,2}$ : le coût unitaire minimal est de $8 - 5\,\e^{0,2}$ milliers d'euros, soit environ $1 893$ €.

@rev 12 11 7 8 9
:::
'''.replace('BIJOU',BIJOU).replace('SCHEMA',SCHEMA))

sujet(12,'12-nouvelle-caledonie','Nouvelle-Calédonie 2026','Suites | Second degré et exponentielle | Produit scalaire et distances',SRC('session 2026')+' Les mots entre crochets ont été adaptés à ce livret. Dans l’aide aux calculs, une valeur inexacte de la transcription ($3\,668$) a été corrigée ($3\,968$).',r'''
?? Le triple de l'inverse de $4$ est égal à :
== $\f{3}{4}$ | $\f{4}{3}$ | $-12$ | $\f{1}{12}$ == A
>> L'inverse de $4$ est $\f{1}{4}$, et $3 * \f{1}{4} = \f{3}{4}$.
?? Le nombre $\f{4^2 * 4^{-1}}{4^3}$ est égal à :
== $\f{1}{8}$ | $\f{1}{16}$ | $-8$ | $-\f{1}{16}$ == B
>> $4^{2 - 1 - 3} = 4^{-2} = \f{1}{16}$
?? La solution de l'équation $\f{3}{x} = 12$ sur $\mathbb{R}_+^{\ast}$ est :
== $\f{1}{4}$ | $-\f{1}{4}$ | $4$ | $-4$ == A
>> $12x = 3$, donc $x = \f{3}{12} = \f{1}{4}$.
?? On a représenté ci-contre une droite $(d)$ dans un repère orthonormé. Une équation de $(d)$ est :
@fig plan(-1,8,-3,6,f=[(lambda x:x-2,BLUE)],textes=[(7,4.2,'(d)',BLUE)],u=20)
==2 $y = 2x - 2$ | $y = -x - 2$ | $y = x - 2$ | $y = x + 2$ == C
>> La droite coupe l'axe des ordonnées à $-2$ et monte de $1$ quand on avance de $1$.
?? L'expression factorisée de $(2x - 5)^2 - (x + 1)^2$ est :
==2 $(x - 4)(3x - 4)$ | $(x - 6)(3x - 4)$ | $(x - 6)^2$ | $3x^2 - 22x + 24$ == B
>> $(2x - 5 - x - 1)(2x - 5 + x + 1) = (x - 6)(3x - 4)$. La réponse D est égale à cette expression, mais elle n'est pas factorisée.
?? Un objet coûte $1 200$ €. Après une réduction de $21$ %, l'objet coûte :
== $948$ € | $1 000$ € | $1 179$ € | $252$ € == A
>> $1 200 * 0,79 = 948$
?? Une diminution de $50$ % est compensée par une augmentation de :
== $50$ % | $100$ % | $150$ % | $200$ % == B
>> Diminuer de $50$ %, c'est diviser par $2$. Il faut multiplier par $2$ pour revenir au départ, soit une augmentation de $100$ %.
?? On lance un dé équilibré à $12$ faces numérotées chacune de $1$ à $12$. La probabilité de ne pas obtenir un multiple de $3$ est :
== $\f{1}{2}$ | $\f{4}{12}$ | $\f{2}{3}$ | $\f{3}{12}$ == C
>> Les multiples de $3$ sont $3$, $6$, $9$ et $12$ : il reste $8$ faces sur $12$, et $\f{8}{12} = \f{2}{3}$.
?? Dans l'arbre pondéré ci-contre, la valeur $0,8$ représente :
@fig arbre([('A','0,1',[('B','0,8'),('~B','0,2')]),('~A','0,9',[('B','0,4'),('~B','0,6')])],h=28)
== $P_A(B)$ | $P_B(A)$ | $P(B)$ | $P(A \cap B)$ == A
>> $0,8$ est écrit sur la branche qui va de $A$ à $B$ : c'est la probabilité de $B$ sachant que $A$ est réalisé.
''',r'''
#### Exercice Les rhinocéros blancs {5 points}
En 2022, en Afrique du Sud, le nombre de rhinocéros blancs était estimé à $10 500$ individus. Du fait du braconnage, on estime que $4$ % des rhinocéros blancs sont tués tous les ans en Afrique du Sud.
Un vaste plan de réintroduction de l'espèce est mené depuis 2022 : on réintroduit $200$ rhinocéros par an (d'après la Fondation 30 Millions d'Amis).
On estime que ce plan est efficace et permet de protéger l'espèce si le nombre d'individus ne descend pas en dessous de $9 000$.

!! $0,04 * 10 500 = 420$ ; $0,96 * 10 500 = 10 080$ ; $1,04 * 10 500 = 10 920$ // $0,96 * 5 000 = 4 800$ ; $\f{4 800}{0,96} = 5 000$ // $5 500 * 0,96^3 \approx 4 866$ ; $5 500 * 0,96^8 \approx 3 968$ ; $5 500 * 0,96^{15} \approx 2 981$

1. En utilisant ces informations, calculer le nombre de rhinocéros blancs en 2023.

On modélise l'évolution du nombre de rhinocéros par la suite $(u_n)$, définie pour tout entier $n >= 0$ par :
$$u_0 = 10 500 \quad \text{et} \quad u_{n+1} = 0,96\,u_n + 200$$
où $u_n$ représente le nombre de rhinocéros pour l'année $2022 + n$.

2. On définit, pour tout entier $n >= 0$, la suite $(v_n)$ par $v_n = u_n - 5 000$.
   a. Calculer $v_0$.
   b. Démontrer que pour tout entier $n >= 0$, $v_{n+1} = 0,96\,v_n$.
   c. Exprimer alors $v_n$ en fonction de $n$.
   d. En déduire que, pour tout entier $n >= 0$, $u_n = 5 500 * 0,96^n + 5 000$.
3. Certains scientifiques indiquent que ce plan ne sera pas efficace et ne permettra pas de protéger l'espèce. À l'aide du modèle précédent, que peut-on penser de cette affirmation ? Justifier.

::: corrige
1. $4$ % des rhinocéros sont tués et $200$ sont réintroduits : $0,96 * 10 500 + 200 = 10 080 + 200 = 10 280$. Il y a $10 280$ rhinocéros blancs en 2023.
2. a. $v_0 = u_0 - 5 000 = 10 500 - 5 000 = 5 500$
   b. $v_{n+1} = u_{n+1} - 5 000 = 0,96\,u_n + 200 - 5 000 = 0,96\,u_n - 4 800 = 0,96(u_n - 5 000) = 0,96\,v_n$
   c. La suite $(v_n)$ est géométrique de raison $0,96$ et de premier terme $5 500$ : $v_n = 5 500 * 0,96^n$.
   d. $v_n = u_n - 5 000$, donc $u_n = v_n + 5 000 = 5 500 * 0,96^n + 5 000$.
3. $u_8 = 5 500 * 0,96^8 + 5 000 \approx 3 968 + 5 000$, soit environ $8 968$ rhinocéros en 2030.
   Ce nombre est inférieur à $9 000$ : selon ce modèle, l'affirmation des scientifiques est exacte, le plan ne suffit pas à protéger l'espèce.

@rev 3 1
:::

#### Exercice Une fonction et sa dérivée {5 points}
<i class="saut"></i>

**Partie A**
Soit $g$ la fonction définie sur $\R$ par $g(x) = 2x^2 + 4x - 6$.
1. Dresser, en justifiant, le tableau de variations de $g$ sur $\R$.
2. a. Résoudre dans $\R$ l'équation $g(x) = 0$.
   b. En déduire le tableau de signes de la fonction $g$ sur $\R$.

**Partie B**
Soit $f$ la fonction définie sur $\R$ par $f(x) = (2x^2 - 6)\,\e^x$.
1. On admet que $f$ est dérivable sur $\R$. Démontrer que $f'(x) = (2x^2 + 4x - 6)\,\e^x$.
2. À l'aide de la **partie A**, dresser le tableau de variations de $f$. *Il n'est pas demandé de calculer les images.*
3. Déterminer une équation de la tangente à la courbe représentative de $f$ au point d'abscisse $0$.

::: corrige
**Partie A**

1. $g$ est une fonction du second degré avec $a = 2 > 0$. L'abscisse du sommet est $-\f{b}{2a} = -\f{4}{4} = -1$, et $g(-1) = 2 - 4 - 6 = -8$.
   $g$ est décroissante sur $]-\infty ; -1]$ et croissante sur $[-1 ; +\infty[$.

[[fig: tvar(['-∞','-1','+∞'],[('',1),('-8',0),('',1)],nom='g')]]
2. a. $\Delta = 4^2 - 4 * 2 * (-6) = 64$. Les solutions sont $\f{-4 - 8}{4} = -3$ et $\f{-4 + 8}{4} = 1$.
   b. $a > 0$ : $g(x)$ est positif à l'extérieur des racines et négatif entre elles.

[[fig: tsigne(['-∞','-3','1','+∞'],[('g(x)','+0-0+')])]]

**Partie B**

1. On pose $u(x) = 2x^2 - 6$ et $v(x) = \e^x$. On a $u'(x) = 4x$ et $v'(x) = \e^x$.
   $f'(x) = 4x\,\e^x + (2x^2 - 6)\,\e^x = (2x^2 + 4x - 6)\,\e^x$
2. $f'(x) = g(x)\,\e^x$ et $\e^x > 0$ : $f'(x)$ est du signe de $g(x)$.

[[fig: tvar(['-∞','-3','1','+∞'],[('',0),('',.8),('',.1),('',1)])]]
3. $f(0) = -6\,\e^0 = -6$ et $f'(0) = -6\,\e^0 = -6$. La tangente a pour équation $y = f'(0)(x - 0) + f(0)$, soit $y = -6x - 6$.

@rev 4 5 7 8 9 6
:::

#### Exercice La nature d'un quadrilatère {4 points}
Dans un repère orthonormé $(O ; \vec{\imath}, \vec{\jmath})$, on donne les points $A(3 ; 5)$, $B(-3 ; 7)$, $C(-5 ; 2)$ et $D(1 ; 0)$.
1. a. Placer les points $A$, $B$, $C$ et $D$ dans le repère [ci-dessous].
   b. Que peut-on conjecturer sur la nature du quadrilatère $ABCD$ ?
2. a. Démontrer que $\v{AD} = \v{BC}$.
   b. Calculer $\v{AD} \cdot \v{DC}$.
   c. Calculer les distances $AD$ et $DC$.
3. À l'aide des résultats obtenus à la question 2, conclure sur la nature du quadrilatère $ABCD$.

[[fig: plan(-6,7,-3,9,u=27)]]

::: corrige
1. a. On place les points (figure ci-dessous).
   b. $ABCD$ semble être un parallélogramme.

[[fig: plan(-6,4,-1,8,seg=[((3,5),(-3,7),BLUE),((-3,7),(-5,2),BLUE),((-5,2),(1,0),BLUE),((1,0),(3,5),BLUE)],pts={'A':(3,5),'B':(-3,7),'C':(-5,2),'D':(1,0)},noms={'A':(9,-7),'B':(-9,-7),'C':(-9,-7),'D':(9,-7)},u=23)]]
2. a. $\v{AD}(1 - 3 ; 0 - 5)$, soit $\v{AD}(-2 ; -5)$, et $\v{BC}(-5 - (-3) ; 2 - 7)$, soit $\v{BC}(-2 ; -5)$. Donc $\v{AD} = \v{BC}$.
   b. $\v{DC}(-5 - 1 ; 2 - 0)$, soit $\v{DC}(-6 ; 2)$. Donc $\v{AD} \cdot \v{DC} = -2 * (-6) + (-5) * 2 = 12 - 10 = 2$.
   c. $AD = \sqrt{(-2)^2 + (-5)^2} = \sqrt{29}$ et $DC = \sqrt{(-6)^2 + 2^2} = \sqrt{40} = 2\sqrt{10}$.
3. $\v{AD} = \v{BC}$ : $ABCD$ est un parallélogramme.
   $\v{AD} \cdot \v{DC} = 2$ n'est pas nul : les côtés $[AD]$ et $[DC]$ ne sont pas perpendiculaires, donc $ABCD$ n'est pas un rectangle.
   $AD$ et $DC$ sont différentes : $ABCD$ n'est pas un losange.
   $ABCD$ est donc un parallélogramme, mais ce n'est ni un rectangle, ni un losange.

@rev 11 12
:::
''')
SRC0=lambda n:f'Sujet zéro n° {n} publié par le ministère pour préparer l’épreuve, élèves qui suivent la spécialité mathématiques. Sujet recopié d’après la transcription de l’APMEP. Le nombre de points de chaque exercice n’est pas précisé.'
sujet(13,'13-sujet-zero-1','Sujet zéro n° 1','Produit scalaire, droite et cercle | Second degré, suite et variations',SRC0(1),r'''
?? L'inverse du double de $5$ est égal à :
== $\f{2}{5}$ | $\f{1}{10}$ | $\f{5}{2}$ | $10$ == b
>> Le double de $5$ est $10$, et l'inverse de $10$ est $\f{1}{10}$.
?? On considère la relation $F = a + \f{b}{cd}$. Lorsque $a = \f{1}{2}$, $b = 3$, $c = 4$, $d = -\f{1}{4}$, la valeur de $F$ est égale à :
== $-\f{5}{2}$ | $-\f{3}{2}$ | $\f{5}{2}$ | $\f{3}{2}$ == a
>> $cd = 4 * \left(-\f{1}{4}\right) = -1$, donc $F = \f{1}{2} - 3 = -\f{5}{2}$.
?? Le prix d'un article est multiplié par $0,975$. Cela signifie que le prix de cet article a connu :
==2 une baisse de $2,5$ % | une augmentation de $97,5$ % | une baisse de $25$ % | une augmentation de $0,975$ % == a
>> $1 - 0,975 = 0,025$, soit une baisse de $2,5$ %.
?? Le prix d'un article est noté $P$, avec $P \neq 0$. Ce prix augmente de $10$ % puis baisse de $10$ %.
À l'issue de ces deux variations, le nouveau prix est noté $P_1$. On peut affirmer que :
== $P_1 = P$ | $P_1 > P$ | $P_1 < P$ | Cela dépend de $P$ == c
>> $P_1 = P * 1,1 * 0,9 = 0,99P$ : le prix a baissé de $1$ %.
?? On lance un dé à $4$ faces. La probabilité d'obtenir chacune des faces est donnée dans le tableau ci-dessous :
@@
On peut affirmer que :
@btab <table class="tab"><tr><td>Face numéro 1</td><td>Face numéro 2</td><td>Face numéro 3</td><td>Face numéro 4</td></tr><tr><td>$0,5$</td><td>$\f{1}{6}$</td><td>$0,2$</td><td>$x$</td></tr></table>
== $x = \f{2}{15}$ | $x = \f{2}{3}$ | $x = 0,4$ | $x = 0,1$ == a
>> La somme des probabilités est $1$ : $x = 1 - \f{1}{2} - \f{1}{6} - \f{1}{5} = \f{30 - 15 - 5 - 6}{30} = \f{4}{30} = \f{2}{15}$.
?? On considère $x$, $y$, $u$ des réels non nuls tels que $\f{1}{x} + \f{1}{y} = \f{1}{u}$. On peut affirmer que :
== $u = \f{xy}{x + y}$ | $u = \f{x + y}{xy}$ | $u = xy$ | $u = x + y$ == a
>> $\f{1}{u} = \f{y + x}{xy}$. On prend l'inverse : $u = \f{xy}{x + y}$.
?? On a représenté ci-contre la parabole d'équation $y = x^2$. On note $(\mathcal{J})$ l'inéquation, sur $\R$, $x^2 >= 10$.
L'inéquation $(\mathcal{J})$ est équivalente à :
@fig plan(-4,4,0,15,py=5,f=[(lambda x:x*x,CORAL)],ux=24,uy=34)
==2 $-\sqrt{10} <= x <= \sqrt{10}$ | $x <= -\sqrt{10}$ ou $x >= \sqrt{10}$ | $x >= \sqrt{10}$ | $x = \sqrt{10}$ ou $x = -\sqrt{10}$ == b
>> La parabole est au-dessus de la droite d'équation $y = 10$, ou la coupe, à l'extérieur des deux abscisses $-\sqrt{10}$ et $\sqrt{10}$.
?? On a représenté ci-contre une droite $\mathcal{D}$ dans un repère orthonormé. Une équation de la droite $\mathcal{D}$ est :
@fig plan(-3,6,-2,4,f=[(lambda x:2-2*x/3,BLUE)],textes=[(-1.75,2.6,'𝒟',BLUE)],u=22)
==2 $y = -\f{3}{2}x + 2$ | $y = \f{2}{3}x + 2$ | $2x - 3y - 6 = 0$ | $\f{x}{3} + \f{y}{2} - 1 = 0$ == d
>> La droite passe par $(3 ; 0)$ et $(0 ; 2)$. Ces coordonnées vérifient l'équation d : $\f{3}{3} + 0 - 1 = 0$ et $0 + \f{2}{2} - 1 = 0$.
?? On considère trois fonctions définies sur $\R$ :
- $f_1 : x \longmapsto x^2 - (1 - x)^2$
- $f_2 : x \longmapsto \f{x}{2} - \left(1 + \f{1}{\sqrt{2}}\right)$
- $f_3 : x \longmapsto \f{5 - \frac{2}{3}x}{0,7}$

Parmi ces trois fonctions, celles qui sont des fonctions affines sont :
==2 aucune | toutes | uniquement la fonction $f_1$ | uniquement les fonctions $f_2$ et $f_3$ == b
>> $f_1(x) = x^2 - (1 - 2x + x^2) = 2x - 1$. Les fonctions $f_2$ et $f_3$ sont aussi de la forme $x \longmapsto ax + b$.
?? On a représenté ci-contre une parabole $\mathcal{P}$. Une seule des quatre fonctions ci-dessous est susceptible d'être représentée par la parabole $\mathcal{P}$. Laquelle ?
@fig SANS(-3.5,3.5,-3,12,lambda x:10-x*x,CORAL,[],[('𝒫',2.95,5.6,CORAL)],24,11)
==2 $x \longmapsto x^2 - 10$ | $x \longmapsto -x^2 - 10$ | $x \longmapsto -x^2 + 10$ | $x \longmapsto -x^2 + 10x$ == c
>> La parabole est tournée vers le bas et coupe l'axe des ordonnées au-dessus de l'origine : le coefficient de $x^2$ est négatif et l'image de $0$ est positive.
?? On a représenté ci-contre la courbe $\C$ d'une fonction $f$. Les points $A$, $B$, $R$ et $S$ appartiennent à la courbe $\C$. Leurs abscisses sont notées respectivement $x_A$, $x_B$, $x_R$ et $x_S$.
L'inéquation $x * f(x) > 0$ est vérifiée par :
@fig SANS(-3.5,3.5,-4.5,3,lambda x:(x**3-2*x*x-5*x+6)/6,BLUE,[('A',-3,-4,10,4),('B',-1.44,.97,-9,-5),('R',.4,.624,9,-5),('S',2.4,-.616,9,12)],[('𝒞',3.25,1.7,BLUE)],24,21)
==2 $x_A$ et $x_B$ | $x_A$ et $x_R$ | $x_A$ et $x_S$ | $x_A$, $x_B$ et $x_S$ == b
>> $x$ et $f(x)$ doivent être de même signe. C'est le cas pour $A$ (les deux sont négatifs) et pour $R$ (les deux sont positifs), mais pas pour $B$ ni pour $S$.
?? Voici une série de notes avec les coefficients associés.
@@
On note $m$ la moyenne de cette série. Que doit valoir $x$ pour que $m = 15$ ?
@btab <table class="tab"><tr><td>Note</td><td>$10$</td><td>$8$</td><td>$16$</td></tr><tr><td>Coefficient</td><td>$1$</td><td>$2$</td><td>$x$</td></tr></table>
== impossible | $x = 10^{-3}$ | $x = 3$ | $x = 19$ == d
>> $\f{10 + 16 + 16x}{3 + x} = 15$, donc $26 + 16x = 45 + 15x$, puis $x = 19$.
'''.replace('SANS(','__import__("gen").sans('),r'''
#### Exercice Un carré, une droite et un cercle
On considère la figure suivante, représentée dans un repère orthonormé $(O ; \vec{\imath}, \vec{\jmath})$.

[[fig: plan(-1,5,-1,5,f=[([(2+.5*math.cos(math.radians(a)),2+.5*math.sin(math.radians(a))) for a in range(0,361,5)],CORAL)],seg=[((4,0),(4,4),INK),((4,4),(0,4),INK),((0,4),(1.92,1.44),INK),((0,0),(4,3),INK),((2.08,1.56),(1.96,1.72),INK),((1.96,1.72),(1.8,1.6),INK)],pts={'A':(4,0),'B':(4,4),'C':(0,4),'I':(4,3),'H':(1.92,1.44),'D':(2,2)},noms={'A':(9,-8),'B':(9,-7),'C':(9,-8),'I':(9,0),'H':(4,12),'D':(0,-25)},textes=[(1.05,2.05,'ℰ',CORAL)],u=48)]]
On dispose des données suivantes :
- le quadrilatère $OABC$ est un carré de côté $4$ ;
- on a $A(4 ; 0)$, $B(4 ; 4)$, $C(0 ; 4)$, $I(4 ; 3)$ ;
- le point $H$ est le projeté orthogonal du point $C$ sur la droite $(OI)$ ;
- on note $\mathcal{E}$ le cercle de centre $D(2 ; 2)$ et de rayon $0,5$.

1. a. Déterminer les coordonnées des vecteurs $\v{OI}$ et $\v{OC}$.
   b. En déduire le produit scalaire $\v{OI} \cdot \v{OC}$.
2. a. Exprimer le produit scalaire $\v{OI} \cdot \v{OC}$ en fonction des longueurs $OH$ et $OI$.
   b. Calculer la longueur $OI$.
   c. En déduire que $OH = 2,4$.
3. a. Déterminer une équation cartésienne de la droite $(CH)$.
   b. Justifier qu'une équation du cercle $\mathcal{E}$ est : $x^2 + y^2 - 4x - 4y + 7,75 = 0$.
   c. Le point $M(1,5 ; 2)$ appartient-il à l'intersection du cercle $\mathcal{E}$ et de la droite $(CH)$ ? Justifier.

!! $0,5^2 = 0,25$ ; $1,5^2 = 2,25$ ; $2,5^2 = 6,25$

::: corrige
1. a. $O$ est l'origine du repère : $\v{OI}(4 ; 3)$ et $\v{OC}(0 ; 4)$.
   b. $\v{OI} \cdot \v{OC} = 4 * 0 + 3 * 4 = 12$
2. a. $H$ est le projeté orthogonal de $C$ sur $(OI)$, et $H$ est sur la demi-droite $[OI)$ : $\v{OI} \cdot \v{OC} = \v{OI} \cdot \v{OH} = OI * OH$.
   b. $OI = \sqrt{4^2 + 3^2} = \sqrt{25} = 5$
   c. $5 * OH = 12$, donc $OH = \f{12}{5} = 2,4$.
3. a. $(CH)$ est perpendiculaire à $(OI)$ : $\v{OI}(4 ; 3)$ est un vecteur normal de $(CH)$. Une équation est donc de la forme $4x + 3y + c = 0$.
      $C(0 ; 4)$ appartient à la droite : $4 * 0 + 3 * 4 + c = 0$, donc $c = -12$. Une équation de $(CH)$ est $4x + 3y - 12 = 0$.
   b. Le cercle de centre $D(2 ; 2)$ et de rayon $0,5$ a pour équation $(x - 2)^2 + (y - 2)^2 = 0,25$.
      On développe : $x^2 - 4x + 4 + y^2 - 4y + 4 - 0,25 = 0$, soit $x^2 + y^2 - 4x - 4y + 7,75 = 0$.
   c. Pour le cercle : $2,25 + 4 - 4 * 1,5 - 4 * 2 + 7,75 = 14 - 14 = 0$.
      Pour la droite : $4 * 1,5 + 3 * 2 - 12 = 6 + 6 - 12 = 0$.
      Les coordonnées de $M$ vérifient les deux équations : $M$ appartient à l'intersection du cercle $\mathcal{E}$ et de la droite $(CH)$.

@rev 11 12
:::

#### Exercice Une parabole, une suite et un quotient
On se place dans un repère $(O ; \vec{\imath}, \vec{\jmath})$ orthogonal.
1. On considère la fonction $g$ définie pour tout réel $x$ par $g(x) = x^2 - 5x + 4$. On note $\mathcal{P}$ la courbe représentative de la fonction $g$.
   a. Étudier le signe de la fonction $g$ sur $\R$.
   b. On considère un entier naturel $n$ quelconque. On note $A_n$ le point de la courbe $\mathcal{P}$ d'abscisse $n$. On note $a_n$ le coefficient directeur de la droite $(A_nA_{n+1})$. Justifier que pour tout entier naturel $n$, on a $a_n = 2n - 4$.
   c. Quelle est la nature de la suite $(a_n)$ ?
2. On considère la fonction $f$ définie pour tout réel $x$ de l'intervalle $[0,5 ; 8]$ par $f(x) = x - 5 + \f{4}{x}$. On note $\C$ la courbe représentative de la fonction $f$.
   a. Vérifier que pour tout réel $x$ de l'intervalle $[0,5 ; 8]$, on a $f(x) = \f{g(x)}{x}$.
   b. À l'aide de la question 1. a., déterminer la position de la courbe $\C$ par rapport à l'axe des abscisses.
   c. On admet que la fonction $f$ est dérivable sur l'intervalle $[0,5 ; 8]$. Montrer que, pour tout réel $x$ de l'intervalle $[0,5 ; 8]$, on a : $f'(x) = \f{(x - 2)(x + 2)}{x^2}$.
   d. En déduire le tableau de variations de la fonction $f$ sur l'intervalle $[0,5 ; 8]$.
   e. Réaliser un schéma de l'allure de la courbe $\C$ sur lequel apparaîtront les résultats des questions **2. b.** et **2. d.**

::: corrige
1. a. $\Delta = (-5)^2 - 4 * 1 * 4 = 9$. Les racines sont $\f{5 - 3}{2} = 1$ et $\f{5 + 3}{2} = 4$.
      Le coefficient de $x^2$ est positif : $g(x)$ est positif sur $]-\infty ; 1]$ et sur $[4 ; +\infty[$, négatif sur $[1 ; 4]$.
   b. Les points $A_n$ et $A_{n+1}$ ont pour abscisses $n$ et $n + 1$, donc $a_n = \f{g(n + 1) - g(n)}{(n + 1) - n} = g(n + 1) - g(n)$.
      $g(n + 1) = (n + 1)^2 - 5(n + 1) + 4 = n^2 + 2n + 1 - 5n - 5 + 4 = n^2 - 3n$
      $a_n = n^2 - 3n - (n^2 - 5n + 4) = 2n - 4$
   c. $a_{n+1} - a_n = 2(n + 1) - 4 - (2n - 4) = 2$ : la suite $(a_n)$ est arithmétique de raison $2$ et de premier terme $a_0 = -4$.
2. a. $\f{g(x)}{x} = \f{x^2 - 5x + 4}{x} = x - 5 + \f{4}{x} = f(x)$
   b. Sur $[0,5 ; 8]$, $x > 0$ : $f(x)$ est du signe de $g(x)$.
      $\C$ est au-dessus de l'axe des abscisses sur $[0,5 ; 1[$ et sur $]4 ; 8]$, en dessous sur $]1 ; 4[$. Elle coupe l'axe pour $x = 1$ et $x = 4$.
   c. $f'(x) = 1 - \f{4}{x^2} = \f{x^2 - 4}{x^2} = \f{(x - 2)(x + 2)}{x^2}$
   d. Sur $[0,5 ; 8]$, $x^2 > 0$ et $x + 2 > 0$ : $f'(x)$ est du signe de $x - 2$, donc négatif avant $2$ et positif après.
      $f(0,5) = 0,5 - 5 + 8 = 3,5$ ; $f(2) = 2 - 5 + 2 = -1$ ; $f(8) = 8 - 5 + 0,5 = 3,5$.

[[fig: tvar(['0,5','2','8'],[('3,5',1),('-1',0),('3,5',1)])]]
   e. La courbe coupe l'axe des abscisses en $1$ et en $4$, et son point le plus bas est $(2 ; -1)$.

[[fig: plan(-1,9,-2,4,f=[(lambda x:x-5+4/x if x>0 else None,CORAL,(.5,8))],pts={' ':(1,0),'  ':(4,0),'   ':(2,-1)},textes=[(6.3,2.7,'𝒞',CORAL)],u=30)]]

@rev 5 2 7 8
:::
''',L='abcd')
sujet(14,'14-sujet-zero-2','Sujet zéro n° 2','Suite et feuille de calcul | Second degré, exponentielle et tangente',SRC0(2)+' Une décimale fausse du tableau de l’exercice 1 a été corrigée (ligne 8).',r'''
?? On considère l'arbre de probabilité ci-contre. On cherche la probabilité de l'évènement $B$. On a :
@fig arbre([('A','0,4',[('B','0,3'),('~B','')]),('~A','',[('B',''),('~B','0,9')])],h=28)
== $p(B) = 0,18$ | $p(B) = 0,12$ | $p(B) = 0,66$ | $p(B) = 0,3$ == A
>> $P(~A) = 0,6$ et $P_{~A}(B) = 1 - 0,9 = 0,1$. Donc $p(B) = 0,4 * 0,3 + 0,6 * 0,1 = 0,18$.
?? Une tablette coûte $200$ euros. Son prix diminue de $30$ %. Le prix après cette diminution est :
== $140$ euros | $170$ euros | $194$ euros | $197$ euros == A
>> $200 * 0,7 = 140$
?? Une réduction de $50$ % suivie d'une augmentation de $50$ % équivaut à :
==2 une réduction de $50$ % | une réduction de $25$ % | une augmentation de $25$ % | une augmentation de $75$ % == B
>> $0,5 * 1,5 = 0,75$ : c'est une réduction de $25$ %.
?? Dans un lycée, le quart des élèves sont internes, parmi eux, la moitié sont des filles.
La proportion des filles internes par rapport à l'ensemble des élèves du lycée est égale à :
== $4$ % | $12,5$ % | $25$ % | $50$ % == B
>> La moitié de $25$ %, c'est $12,5$ %.
?? On considère le nombre $N = \f{10^7}{5^2}$. On a :
== $N = 2^5$ | $N = 20 000$ | $N = \f{1}{10^5}$ | $N = 4 * 10^5$ == D
>> $\f{10^7}{25} = \f{100}{25} * 10^5 = 4 * 10^5$
?? Un appareil a besoin d'une énergie de $7,5 * 10^6$ joules pour se mettre en route. À combien de kilowatts-heures (kWh) cela correspond-il ?
*Données :* $1$ kWh $= 3,6 * 10^6$ J
== $0,5$ kWh | $2,08$ kWh | $5,3$ kWh | $20,35$ kWh == B
>> $\f{7,5 * 10^6}{3,6 * 10^6} = \f{7,5}{3,6}$, un peu plus de $2$ car $2 * 3,6 = 7,2$.
?? Le plan est muni d'un repère orthogonal. On note $d$ la droite passant par les points $A(0 ; -1)$ et $B(2 ; 5)$. Le coefficient directeur de la droite $d$ est égal à :
== $-\f{1}{2}$ | $2$ | $3$ | $\f{1}{3}$ == C
>> $\f{5 - (-1)}{2 - 0} = \f{6}{2} = 3$
?? On a représenté ci-contre une droite $D$. Parmi les quatre équations ci-dessous, la seule susceptible de représenter la droite $D$ est :
@fig __import__("gen").sans(-1.4,1.6,-1.4,1.4,lambda x:-2*x,BLUE,[],[('D',-.85,1.05,BLUE)],52,44)
==2 $2x - y = 0$ | $2x + y + 1 = 0$ | $y = x^2 - (x + 1)^2 + 1$ | $y = 2x - 1$ == C
>> $x^2 - (x + 1)^2 + 1 = -2x$ : cette droite passe par l'origine et descend. Les droites A et D montent, et la droite B ne passe pas par l'origine.
?? On note $\mathcal{S}$ l'ensemble des solutions de l'équation $x^2 = 10$ sur $\R$. On a :
== $\mathcal{S} = \{-5 ; 5\}$ | $\mathcal{S} = \{-\sqrt{5} ; \sqrt{5}\}$ | $\mathcal{S} = \{-\sqrt{10} ; \sqrt{10}\}$ | $\mathcal{S} = \varnothing$ == C
>> $10 > 0$ : l'équation a deux solutions, $-\sqrt{10}$ et $\sqrt{10}$.
?? La fonction $f$ définie sur $\R$ par $f(x) = (3x - 15)(x + 2)$ admet pour tableau de signes :
==2 F:tsigne(['-∞','-2','5','+∞'],[('f(x)','+0-0+')],G=54,pas=58) | F:tsigne(['-∞','-2','5','+∞'],[('f(x)','-0+0-')],G=54,pas=58) | F:tsigne(['-∞','-5','2','+∞'],[('f(x)','+0-0+')],G=54,pas=58) | F:tsigne(['-∞','-5','2','+∞'],[('f(x)','-0+0-')],G=54,pas=58) == A
>> Les racines sont $5$ et $-2$. Le coefficient de $x^2$ est $3$, positif : $f(x)$ est positif à l'extérieur des racines et négatif entre elles.
?? L'expression développée de $(2x + 0,5)^2$ est :
== $4x^2 + x + 0,25$ | $4x^2 + 4x + 2$ | $4x^2 + 2x + 0,25$ | $4x^2 + 2x + 1$ == C
>> $(2x)^2 + 2 * 2x * 0,5 + 0,5^2 = 4x^2 + 2x + 0,25$
?? Lorsqu'un point mobile suit une trajectoire circulaire de rayon $R$, en mètres (m), son accélération centripète $a$ (en m/s²) s'exprime en fonction de la vitesse $v$ (en m/s) de la manière suivante : $a = \f{v^2}{R}$.
L'expression permettant, à partir de cette formule, d'exprimer la vitesse $v$ est :
== $v = aR^2$ | $v = \sqrt{aR}$ | $v = \sqrt{\f{a}{R}}$ | $v = \f{a^2}{R}$ == B
>> $v^2 = aR$. Une vitesse est positive : $v = \sqrt{aR}$.
''',r'''
#### Exercice La nouvelle école maternelle
En 2020, une ville comptait $10 000$ habitants. On modélise l'évolution du nombre d'habitants de cette ville par la suite $(u_n)$ définie ainsi :
$$u_0 = 10 000 \quad \text{et} \quad u_{n+1} = 1,08\,u_n - 300, \quad n \in \mathbb{N}$$
où $u_n$ représente le nombre d'habitants pour l'année $2020 + n$.

!! $10 000 - 3 750 = 6 250$ ; $1,08 * 4 050 = 4 374$ // $\f{4 050}{1,08} = 3 750$ ; $3 750 * 1,08 = 4 050$

1. Indiquer ce que représente $u_1$ et calculer sa valeur.
2. On considère la suite $(v_n)$ définie pour tout entier naturel $n$ par $v_n = u_n - 3 750$.
   a. Déterminer $v_0$.
   b. Démontrer que pour tout entier naturel $n$, on a $v_{n+1} = 1,08\,v_n$.
   c. En déduire la nature de la suite $(v_n)$.
   d. Pour tout entier naturel $n$, exprimer $v_n$ en fonction de $n$.
   e. En déduire que pour tout entier naturel $n$, on a $u_n = 6 250 * 1,08^n + 3 750$.
3. Le tableau ci-dessous, extrait d'une feuille automatisée de calcul, a été obtenu par recopie vers le bas après avoir saisi la formule suivante dans la cellule B2 : `= 6250*1,08^A2 + 3750`.

FEUILLE

   La municipalité envisage d'ouvrir une nouvelle école maternelle dès que la population atteindra $19 000$ habitants. La construction d'un tel établissement nécessitant deux ans, déterminer l'année à partir de laquelle la construction de l'école doit commencer.

::: corrige
1. $u_1$ représente le nombre d'habitants de la ville en 2021.
   $u_1 = 1,08 * 10 000 - 300 = 10 800 - 300 = 10 500$
2. a. $v_0 = u_0 - 3 750 = 10 000 - 3 750 = 6 250$
   b. $v_{n+1} = u_{n+1} - 3 750 = 1,08\,u_n - 300 - 3 750 = 1,08\,u_n - 4 050 = 1,08(u_n - 3 750) = 1,08\,v_n$
   c. La suite $(v_n)$ est géométrique de raison $1,08$ et de premier terme $v_0 = 6 250$.
   d. $v_n = 6 250 * 1,08^n$
   e. $v_n = u_n - 3 750$, donc $u_n = v_n + 3 750 = 6 250 * 1,08^n + 3 750$.
3. Dans le tableau, $u_{11} \approx 18 323$ et $u_{12} \approx 19 489$ : la population atteint $19 000$ habitants pour $n = 12$, soit en 2032.
   La construction dure deux ans : elle doit commencer en 2030.

@rev 3 1
:::

#### Exercice Une fonction et sa tangente horizontale
Le plan est muni d'un repère orthogonal.

**Partie A**
On considère la fonction $P$ définie sur l'intervalle $[-5 ; 3]$ par $P(x) = 2x^2 + x - 10$.
1. a. Déterminer les racines de $P$.
   b. En déduire l'axe de symétrie de la parabole d'équation $y = P(x)$.
2. Établir le tableau de signes de la fonction $P$ sur l'intervalle $[-5 ; 3]$.

**Partie B**
On considère la fonction $f$ définie et dérivable sur l'intervalle $[-5 ; 3]$ dont on donne ci-dessous la courbe représentative $\C_f$.

[[fig: plan(-6,4,-15,25,py=5,f=[(lambda x:(4*x*x-14*x+8)*math.exp(.5*x),CORAL,(-5,3)),(lambda x:-10.873,BLUE)],pts={'A':(2,-10.873)},noms={'A':(0,14)},textes=[(-4.3,18.6,'𝒞_f',CORAL),(-4.5,-9.4,'T',BLUE)],ux=48,uy=26)]]
La tangente $T$ à la courbe $\C_f$ au point $A$ d'abscisse $2$ est horizontale.
1. Donner la valeur du nombre dérivé $f'(2)$.
2. Résoudre, avec la précision permise par le graphique, l'inéquation $f'(x) < 0$.
3. On sait que la fonction $f$ a pour expression sur l'intervalle $[-5 ; 3]$ : $f(x) = (4x^2 - 14x + 8)\,\e^{0,5x}$.
   Démontrer que, pour tout $x$ appartenant à l'intervalle $[-5 ; 3]$, on a : $f'(x) = P(x)\,\e^{0,5x}$.
4. En utilisant les résultats de la **partie A**, dresser le tableau de variation de la fonction $f$ sur l'intervalle $[-5 ; 3]$. (Il n'est pas demandé de calculer les images.)

::: corrige
**Partie A**

1. a. $\Delta = 1^2 - 4 * 2 * (-10) = 81$. Les racines sont $\f{-1 - 9}{4} = -\f{5}{2}$ et $\f{-1 + 9}{4} = 2$.
   b. L'axe de symétrie passe par le milieu des racines : $\f{-2,5 + 2}{2} = -0,25$. C'est la droite d'équation $x = -\f{1}{4}$.
2. Le coefficient de $x^2$ est $2$, positif : $P(x)$ est positif à l'extérieur des racines et négatif entre elles.

[[fig: tsigne(['-5','-2,5','2','3'],[('P(x)','+0-0+')])]]

**Partie B**

1. La tangente en $A$ est horizontale, donc son coefficient directeur est nul : $f'(2) = 0$.
2. $f'(x) < 0$ là où $f$ est strictement décroissante. On lit que la courbe descend entre $-2,5$ et $2$ : l'ensemble des solutions est $]-2,5 ; 2[$.
3. On pose $u(x) = 4x^2 - 14x + 8$ et $v(x) = \e^{0,5x}$. On a $u'(x) = 8x - 14$ et $v'(x) = 0,5\,\e^{0,5x}$.
   $f'(x) = (8x - 14)\,\e^{0,5x} + (4x^2 - 14x + 8) * 0,5\,\e^{0,5x} = (8x - 14 + 2x^2 - 7x + 4)\,\e^{0,5x}$
   $f'(x) = (2x^2 + x - 10)\,\e^{0,5x} = P(x)\,\e^{0,5x}$
4. $\e^{0,5x} > 0$ : $f'(x)$ est du signe de $P(x)$.

[[fig: tvar(['-5','-2,5','2','3'],[('',.5),('',1),('',0),('',.5)])]]

@rev 5 4 6 7 8 9
:::
'''.replace('FEUILLE',feuille()))
json.dump(INDEX,open('i4.json','w'))
