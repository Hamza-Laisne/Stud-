---
titre: Épreuve blanche n° 2
niveau: Épreuve 1re
matiere: maths
numero: 2
type: sujet
objectifs: Suites et modélisation, Python | Produit scalaire et cercle | Dérivation et optimisation, second degré
---

<p class="src">Sujet blanc écrit par Stud+, dans le format des sujets donnés en 2026 aux élèves qui suivent la spécialité mathématiques. Ce n’est pas un sujet officiel.</p>

## Partie 1 : automatismes

*6 points · sans calculatrice.*
*Aucune justification n’est demandée et une seule réponse est possible par question. Pour chaque question, reporter son numéro sur la copie et indiquer la réponse. Une réponse fausse ou l’absence de réponse n’enlève aucun point.*

#### Exercice Questions à choix multiples {6 points}

<div class="q">

**Question 1**
Le nombre $\dfrac{10^5 \times 10^{-2}}{10^{-4}}$ est égal à :

<table class="tab qcm"><tr><td><b>a.</b> $10^{-1}$</td><td><b>b.</b> $10^{11}$</td><td><b>c.</b> $10^{7}$</td><td><b>d.</b> $10^{3}$</td></tr></table>

</div>

<div class="q">

**Question 2**
Diminuer une quantité de $3{,}5$ % revient à la multiplier par :

<table class="tab qcm"><tr><td><b>a.</b> $0{,}965$</td><td><b>b.</b> $0{,}65$</td><td><b>c.</b> $0{,}035$</td><td><b>d.</b> $1{,}035$</td></tr></table>

</div>

<div class="q">

**Question 3**
L’ensemble des solutions de l’inéquation $-3x + 12 \geqslant 0$ est :

<table class="tab qcm"><tr><td><b>a.</b> $[4 \,;\, +\infty[$</td><td><b>b.</b> $]-\infty \,;\, 4]$</td><td><b>c.</b> $[-4 \,;\, +\infty[$</td><td><b>d.</b> $]-\infty \,;\, -4]$</td></tr></table>

</div>

<div class="q">

**Question 4**
Une forme factorisée de $(x + 3)^2 - 16$ est :

<table class="tab qcm"><tr><td><b>a.</b> $(x - 1)(x - 7)$</td><td><b>b.</b> $(x + 1)(x + 7)$</td><td><b>c.</b> $(x - 13)(x + 19)$</td><td><b>d.</b> $(x - 1)(x + 7)$</td></tr></table>

</div>

<div class="q">

**Question 5**
Dans un repère, le coefficient directeur de la droite qui passe par $A(-2 \,;\, 7)$ et $B(4 \,;\, -5)$ est :

<table class="tab qcm"><tr><td><b>a.</b> $2$</td><td><b>b.</b> $-\dfrac{1}{2}$</td><td><b>c.</b> $-2$</td><td><b>d.</b> $-6$</td></tr></table>

</div>

<div class="q"><div class="qf"><div>

**Question 6**
D’après l’arbre pondéré ci-contre, $P(B)$ est égale à :

</div>[[fig: arbre([('A','0,3',[('B','0,8'),('~B','0,2')]),('~A','0,7',[('B','0,1'),('~B','0,9')])],L_=80,h=28)]]
</div>

<table class="tab qcm"><tr><td><b>a.</b> $0{,}9$</td><td><b>b.</b> $0{,}31$</td><td><b>c.</b> $0{,}24$</td><td><b>d.</b> $0{,}08$</td></tr></table>

</div>

<div class="q">

**Question 7**
Un élève a obtenu $8$ (coefficient $1$) et $12$ (coefficient $2$). Quelle note doit-il obtenir au dernier contrôle, de coefficient $2$, pour que sa moyenne soit exactement $12$ ?

<table class="tab qcm"><tr><td><b>a.</b> $14$</td><td><b>b.</b> $12$</td><td><b>c.</b> $16$</td><td><b>d.</b> $13$</td></tr></table>

</div>

<div class="q"><div class="qf"><div>

**Question 8**
La parabole tracée ci-contre représente une fonction $f$. Pour tout réel $x$, $f(x)$ est égal à :

</div>[[fig: plan(-3,5,-5,5,f=[(lambda x:(x-1)**2-4,BLUE)],u=18)]]
</div>

<table class="tab qcm"><tr><td><b>a.</b> $(x - 1)(x + 3)$</td><td><b>b.</b> $-(x + 1)(x - 3)$</td><td><b>c.</b> $(x + 1)^2 - 4$</td><td><b>d.</b> $(x - 1)^2 - 4$</td></tr></table>

</div>

::: corrige
Chaque bonne réponse rapporte $0{,}75$ point.

1. **Réponse c.** $10^{5 - 2 - (-4)} = 10^{7}$
2. **Réponse a.** $1 - \dfrac{3{,}5}{100} = 1 - 0{,}035 = 0{,}965$
3. **Réponse b.** $-3x \geqslant -12$. On divise par $-3$, qui est négatif : $x \leqslant 4$.
4. **Réponse d.** $(x + 3)^2 - 4^2 = (x + 3 - 4)(x + 3 + 4) = (x - 1)(x + 7)$
5. **Réponse c.** $\dfrac{-5 - 7}{4 - (-2)} = \dfrac{-12}{6} = -2$
6. **Réponse b.** $P(B) = 0{,}3 \times 0{,}8 + 0{,}7 \times 0{,}1 = 0{,}24 + 0{,}07 = 0{,}31$
7. **Réponse a.** On cherche $x$ tel que $\dfrac{8 + 2 \times 12 + 2x}{5} = 12$ : $32 + 2x = 60$, donc $x = 14$.
8. **Réponse d.** Le sommet de la parabole a pour coordonnées $(1 \,;\, -4)$ et la parabole est tournée vers le haut : $f(x) = (x - 1)^2 - 4$.
:::

## Partie 2 : exercices

*14 points · sans calculatrice.*
*La qualité de rédaction, la clarté et la précision des raisonnements sont prises en compte. Les traces de recherche, même incomplètes, sont valorisées.*

#### Exercice La salle de sport {5 points}
Une salle de sport ouvre en 2025 avec $1\,000$ abonnés. On estime que, chaque année, $80$ % des abonnés renouvellent leur abonnement et que $500$ nouvelles personnes s’abonnent.
On note $u_n$ le nombre d’abonnés en $2025 + n$. On a donc $u_0 = 1\,000$ et, pour tout entier naturel $n$ :
$$u_{n+1} = 0{,}8\,u_n + 500$$
1. a. Calculer $u_1$ et $u_2$.
   b. La suite $(u_n)$ est-elle arithmétique ? Est-elle géométrique ? Justifier.
2. Pour tout entier naturel $n$, on pose $v_n = u_n - 2\,500$.
   a. Démontrer que la suite $(v_n)$ est géométrique. Préciser sa raison et son premier terme.
   b. En déduire que, pour tout entier naturel $n$, $u_n = 2\,500 - 1\,500 \times 0{,}8^n$.
3. La gérante veut savoir en quelle année la salle dépassera $2\,000$ abonnés. Elle écrit le programme suivant.
   ```
   u = 1000
   n = 0
   while ......... :
       u = .........
       n = n + 1
   print(n)
   ```
   a. Recopier et compléter les deux lignes incomplètes.
   b. Le programme affiche $5$. Interpréter ce résultat.
4. Le tableau suivant donne des valeurs de $u_n$ arrondies à l’unité.

   <table class="tab"><tr><td><b>$n$</b></td><td>$0$</td><td>$5$</td><td>$10$</td><td>$20$</td><td>$30$</td><td>$40$</td></tr><tr><td><b>$u_n$</b></td><td>$1\,000$</td><td>$2\,008$</td><td>$2\,339$</td><td>$2\,483$</td><td>$2\,498$</td><td>$2\,500$</td></tr></table>

   Conjecturer la limite de la suite $(u_n)$ et interpréter cette conjecture.

<div class="doc">

**Aide aux calculs**
$0{,}8 \times 1\,300 = 1\,040$ ; $0{,}8 \times 2\,500 = 2\,000$ ; $1{,}3 \times 1\,300 = 1\,690$

</div>

::: corrige
1. a. <span class="pt">0,75 pt</span>$u_1 = 0{,}8 \times 1\,000 + 500 = 1\,300$ et $u_2 = 0{,}8 \times 1\,300 + 500 = 1\,040 + 500 = 1\,540$.
   b. <span class="pt">0,75 pt</span>$u_1 - u_0 = 300$ et $u_2 - u_1 = 240$ : ces différences ne sont pas égales, la suite n’est pas arithmétique.
      $\dfrac{u_1}{u_0} = 1{,}3$. Si la suite était géométrique, sa raison serait $1{,}3$ et on aurait $u_2 = 1{,}3 \times 1\,300 = 1\,690$. Or $u_2 = 1\,540$ : la suite n’est pas géométrique.
2. a. <span class="pt">1 pt</span>Pour tout entier naturel $n$ :
      $v_{n+1} = u_{n+1} - 2\,500 = 0{,}8\,u_n + 500 - 2\,500 = 0{,}8\,u_n - 2\,000$
      Or $2\,000 = 0{,}8 \times 2\,500$, donc $v_{n+1} = 0{,}8\,(u_n - 2\,500) = 0{,}8\,v_n$.
      La suite $(v_n)$ est géométrique de raison $0{,}8$ et de premier terme $v_0 = 1\,000 - 2\,500 = -1\,500$.
   b. <span class="pt">0,75 pt</span>$v_n = v_0 \times 0{,}8^n = -1\,500 \times 0{,}8^n$. Comme $u_n = v_n + 2\,500$, on obtient $u_n = 2\,500 - 1\,500 \times 0{,}8^n$.
3. a. <span class="pt">0,75 pt</span>On continue tant que le nombre d’abonnés ne dépasse pas $2\,000$.
   ```
   u = 1000
   n = 0
   while u <= 2000:
       u = 0.8 * u + 500
       n = n + 1
   print(n)
   ```
   b. <span class="pt">0,5 pt</span>$5$ est le plus petit entier $n$ tel que $u_n > 2\,000$, et $2025 + 5 = 2030$ : d’après ce modèle, la salle dépassera $2\,000$ abonnés en 2030.
4. <span class="pt">0,5 pt</span>Quand $n$ devient grand, $u_n$ semble se rapprocher de $2\,500$. On conjecture que la limite de $(u_n)$ est $2\,500$ : à long terme, le nombre d’abonnés se stabiliserait autour de $2\,500$.

*À revoir : chapitre 1 (suites numériques), chapitre 3 (suites géométriques).*
:::

#### Exercice Un cercle et un rectangle {4 points}
Dans un repère orthonormé, on considère les points $A(-1 \,;\, 2)$, $B(5 \,;\, 4)$, $C(3 \,;\, 6)$ et $D(1 \,;\, 0)$. On note $K$ le milieu du segment $[AB]$ et $\mathcal{C}$ le cercle de diamètre $[AB]$.

[[fig: plan(-3,8,-1,7,f=[([(2+10**.5*math.cos(i*math.pi/60),3+10**.5*math.sin(i*math.pi/60)) for i in range(121)],CORAL)],seg=[((-1,2),(5,4),BLUE)],pts={'A':(-1,2),'B':(5,4),'C':(3,6),'D':(1,0),'K':(2,3)},noms={'A':(-12,2),'B':(13,-4),'C':(9,-9),'D':(10,-10),'K':(3,-12)},u=20)]]
1. a. Calculer le produit scalaire $\overrightarrow{CA} \cdot \overrightarrow{CB}$.
   b. En déduire la nature du triangle $ABC$.
2. a. Calculer les coordonnées du point $K$ et le rayon du cercle $\mathcal{C}$.
   b. En déduire une équation du cercle $\mathcal{C}$.
3. Montrer que le point $D$ appartient au cercle $\mathcal{C}$.
4. On admet que le point $C$ appartient au cercle $\mathcal{C}$. Déterminer une équation cartésienne de la tangente au cercle $\mathcal{C}$ au point $C$, c’est-à-dire de la droite perpendiculaire à $(KC)$ qui passe par $C$.
5. Montrer que le quadrilatère $ACBD$ est un rectangle.

::: corrige
1. a. <span class="pt">0,75 pt</span>$\overrightarrow{CA}(-1 - 3 \,;\, 2 - 6)$, soit $\overrightarrow{CA}(-4 \,;\, -4)$, et $\overrightarrow{CB}(5 - 3 \,;\, 4 - 6)$, soit $\overrightarrow{CB}(2 \,;\, -2)$.
      $\overrightarrow{CA} \cdot \overrightarrow{CB} = -4 \times 2 + (-4) \times (-2) = -8 + 8 = 0$
   b. <span class="pt">0,25 pt</span>Les vecteurs $\overrightarrow{CA}$ et $\overrightarrow{CB}$ sont orthogonaux : le triangle $ABC$ est rectangle en $C$.
2. a. <span class="pt">0,75 pt</span>$K\left(\dfrac{-1 + 5}{2} \,;\, \dfrac{2 + 4}{2}\right)$, soit $K(2 \,;\, 3)$.
      $[AB]$ est un diamètre, donc le rayon est $KA = \sqrt{(-1 - 2)^2 + (2 - 3)^2} = \sqrt{9 + 1} = \sqrt{10}$.
   b. <span class="pt">0,5 pt</span>Une équation de $\mathcal{C}$ est $(x - 2)^2 + (y - 3)^2 = 10$.
3. <span class="pt">0,5 pt</span>$(1 - 2)^2 + (0 - 3)^2 = 1 + 9 = 10$ : les coordonnées de $D$ vérifient l’équation de $\mathcal{C}$, donc $D$ appartient à $\mathcal{C}$.
4. <span class="pt">0,75 pt</span>La tangente en $C$ est perpendiculaire à $(KC)$ : le vecteur $\overrightarrow{KC}(1 \,;\, 3)$ est normal à cette droite.
   Elle a donc une équation de la forme $x + 3y + c = 0$. Elle passe par $C(3 \,;\, 6)$ : $3 + 18 + c = 0$, donc $c = -21$.
   Une équation de la tangente est $x + 3y - 21 = 0$.
5. <span class="pt">0,5 pt</span>Le milieu de $[CD]$ a pour coordonnées $\left(\dfrac{3 + 1}{2} \,;\, \dfrac{6 + 0}{2}\right) = (2 \,;\, 3)$ : c’est $K$, qui est aussi le milieu de $[AB]$.
   Les diagonales $[AB]$ et $[CD]$ du quadrilatère $ACBD$ ont le même milieu : c’est un parallélogramme. De plus, l’angle $\widehat{ACB}$ est droit (question 1) : $ACBD$ est un rectangle.

*À revoir : chapitre 11 (produit scalaire), chapitre 12 (géométrie repérée).*
:::

#### Exercice Le potager contre le mur {5 points}
Inès veut créer un potager rectangulaire de $72$ m² le long d’un mur. Elle doit poser une clôture sur les trois côtés qui ne sont pas contre le mur. On note $x$ la longueur, en mètres, de chacun des deux côtés perpendiculaires au mur, avec $x > 0$.

[[fig: svg(330,138,[rect(20,14,290,16,'#D5DAE8'),T(165,26,'mur',s=12,w=600),rect(75,30,180,78,'#E9F7EC'),T(165,74,'potager : 72 m²',s=13,w=600),T(62,74,'x',s=15,i=True,w=600),T(268,74,'x',s=15,i=True,w=600),T(165,127,'clôture',s=12,c=BLUE,w=600),L(75,30,75,108,BLUE,3),L(75,108,255,108,BLUE,3),L(255,108,255,30,BLUE,3)])]]
1. Montrer que la longueur totale de la clôture, en mètres, est $L(x) = 2x + \dfrac{72}{x}$.
2. On admet que la fonction $L$ est dérivable sur $]0 \,;\, +\infty[$. Montrer que, pour tout $x > 0$ :
   $$L'(x) = \dfrac{2(x - 6)(x + 6)}{x^2}$$
3. Étudier le signe de $L'(x)$ et dresser le tableau de variations de $L$ sur $]0 \,;\, +\infty[$. *On ne demande pas les limites.*
4. Quelles dimensions Inès doit-elle choisir pour que la clôture soit la plus courte possible ? Quelle est alors la longueur de la clôture ?
5. Inès a acheté $30$ m de clôture. Pour quelles valeurs de $x$ cette longueur est-elle suffisante ?

::: corrige
1. <span class="pt">1 pt</span>L’aire du potager est $72$ m² : le côté parallèle au mur mesure $\dfrac{72}{x}$ m.
   La clôture borde deux côtés de longueur $x$ et un côté de longueur $\dfrac{72}{x}$ : $L(x) = 2x + \dfrac{72}{x}$.
2. <span class="pt">1 pt</span>On dérive terme à terme. La dérivée de la fonction inverse est $x \mapsto -\dfrac{1}{x^2}$.
   $$L'(x) = 2 - \dfrac{72}{x^2} = \dfrac{2x^2 - 72}{x^2} = \dfrac{2(x^2 - 36)}{x^2} = \dfrac{2(x - 6)(x + 6)}{x^2}$$
3. <span class="pt">1,25 pt</span>Pour $x > 0$, on a $x^2 > 0$ et $x + 6 > 0$ : $L'(x)$ est du signe de $x - 6$.
   $L'(x)$ est négatif sur $]0 \,;\, 6[$, nul en $6$ et positif sur $]6 \,;\, +\infty[$.
   $L(6) = 12 + 12 = 24$

[[fig: tvar(['0','6','+∞'],[(1,1),('24',0),('',1)],nom='L',barres=(0,))]]
4. <span class="pt">0,75 pt</span>$L$ admet un minimum en $6$, qui vaut $24$.
   La clôture est la plus courte quand les côtés perpendiculaires au mur mesurent $6$ m et le côté parallèle au mur $\dfrac{72}{6} = 12$ m. Elle mesure alors $24$ m.
5. <span class="pt">1 pt</span>On résout $L(x) \leqslant 30$ pour $x > 0$. On multiplie par $x$, qui est strictement positif :
   $2x^2 + 72 \leqslant 30x$ équivaut à $2x^2 - 30x + 72 \leqslant 0$, puis à $x^2 - 15x + 36 \leqslant 0$.
   $\Delta = (-15)^2 - 4 \times 1 \times 36 = 225 - 144 = 81$. Les racines sont $\dfrac{15 - 9}{2} = 3$ et $\dfrac{15 + 9}{2} = 12$.
   Le coefficient de $x^2$ est positif : le trinôme est négatif ou nul entre ses racines.
   Les $30$ m de clôture suffisent quand $x$ est compris entre $3$ m et $12$ m.

*À revoir : chapitre 5 (second degré), chapitre 7 (fonction dérivée), chapitre 8 (variations et optimisation).*
:::
