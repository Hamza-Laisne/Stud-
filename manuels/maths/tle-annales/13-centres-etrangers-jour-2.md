---
titre: Centres étrangers 2026, jour 2
niveau: Bac spécialité
matiere: maths
numero: 13
type: sujet
epreuve: bac
objectifs: Géométrie dans l’espace | Loi binomiale et concentration | Logarithme, suites et Python | Équation différentielle, intégrale et tangentes
---

<p class="src">Baccalauréat général, épreuve de spécialité mathématiques, session 2026. Sujet recopié d’après la transcription de l’APMEP.</p>

#### Exercice Un plan et une droite orthogonale {4 points}
L’espace est muni d’un repère orthonormé $(O \,;\, \vec{\imath},\vec{\jmath},\vec{k})$.
On considère :
- les points de l’espace $A(1 \,;\, 0 \,;\, 3)$, $B(2 \,;\, 1 \,;\, -1)$, $C(1 \,;\, 1 \,;\, 1)$ et $H(0 \,;\, 2 \,;\, 1)$ ;
- le vecteur $\vec{n}\begin{pmatrix}4 \\ 4 \\ 2\end{pmatrix}$.
1. Démontrer que les points $A$, $B$ et $C$ définissent un plan de l’espace.
2. Démontrer que le vecteur $\vec{n}$ est un vecteur normal au plan $(ABC)$.
3. Déterminer une équation cartésienne du plan $(ABC)$.
4. Vérifier que le point $H$ appartient au plan $(ABC)$.
5. Déterminer la mesure en degré de l’angle $\widehat{BAH}$.
6. Déterminer une représentation paramétrique de la droite $(d)$ orthogonale au plan $(ABC)$ et passant par le point $H$.
7. Déterminer les coordonnées du point $S\left(x_{S} \,;\, y_{S} \,;\, z_{S}\right)$ de la droite $(d)$ tel que :
   - la distance entre le point $S$ et le plan $(ABC)$ est $6$ ;
   - son abscisse $x_{S}$ est positive.

::: corrige
1. $\overrightarrow{AB}\begin{pmatrix} 1 \\ 1 \\ -4 \end{pmatrix}$ et $\overrightarrow{AC}\begin{pmatrix} 0 \\ 1 \\ -2 \end{pmatrix}$. La première coordonnée de $\overrightarrow{AC}$ est nulle et pas celle de $\overrightarrow{AB}$ ; comme $\overrightarrow{AC} \neq \vec{0}$, ces vecteurs ne sont pas colinéaires.
   $A$, $B$ et $C$ ne sont pas alignés, donc ils définissent un plan.
2. $\vec{n} \cdot \overrightarrow{AB} = 4 + 4 - 8 = 0$ et $\vec{n} \cdot \overrightarrow{AC} = 0 + 4 - 4 = 0$.
   $\vec{n}$ est orthogonal à deux vecteurs non colinéaires du plan $(ABC)$ : il est normal à ce plan.
3. Une équation est de la forme $4x + 4y + 2z + d = 0$. Avec $A(1 \,;\, 0 \,;\, 3)$, $4 + 0 + 6 + d = 0$, donc $d = -10$.
   Une équation du plan $(ABC)$ est $4x + 4y + 2z - 10 = 0$, ou encore $2x + 2y + z - 5 = 0$.
4. $2 \times 0 + 2 \times 2 + 1 - 5 = 0$, donc $H$ appartient au plan $(ABC)$.
5. $\overrightarrow{AH}\begin{pmatrix} -1 \\ 2 \\ -2 \end{pmatrix}$, donc $\overrightarrow{AB} \cdot \overrightarrow{AH} = -1 + 2 + 8 = 9$. De plus, $AB = \sqrt{1 + 1 + 16} = \sqrt{18} = 3\sqrt{2}$ et $AH = \sqrt{1 + 4 + 4} = 3$.
   $\cos \widehat{BAH} = \dfrac{9}{3\sqrt{2} \times 3} = \dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}$, donc $\widehat{BAH} = 45°$.
6. $(d)$ passe par $H$ et est dirigée par $\vec{n}$ : $\begin{cases} x = 4t \\ y = 2 + 4t \\ z = 1 + 2t \end{cases}$, avec $t \in \mathbb{R}$.
7. $S$ est sur $(d)$, donc il existe un réel $t$ tel que $\overrightarrow{HS} = t\vec{n}$. $H$ est le projeté orthogonal de $S$ sur le plan $(ABC)$ : la distance de $S$ à ce plan est $HS = |t| \times \sqrt{16 + 16 + 4} = 6|t|$.
   $6|t| = 6$ donne $t = 1$ ou $t = -1$. Comme $x_S = 4t$ est positive, $t = 1$ : $S(4 \,;\, 6 \,;\, 3)$.

*À revoir : chapitre 15 (produit scalaire, distances), chapitre 16 (équations cartésiennes, représentations paramétriques).*
:::

#### Exercice Publier sur un réseau social {4 points}
Parmi les habitants âgés d’au moins $15$ ans vivant en France, on compte :
- $21$ % de personnes de $15$ à $29$ ans ;
- $46$ % de personnes de $30$ à $59$ ans ;
- $33$ % de personnes d’au moins $60$ ans.

On s’intéresse à l’utilisation d’un réseau social par les habitants âgés d’au moins $15$ ans vivant en France. On a ainsi pu observer que :
- $70$ % des personnes de $15$ à $29$ ans ont déjà publié sur ce réseau social ;
- $46$ % des personnes de $30$ à $59$ ans ont déjà publié sur ce réseau social ;
- $15$ % des personnes d’au moins $60$ ans ont déjà publié sur ce réseau social.

On interroge une personne âgée d’au moins $15$ ans vivant en France et on lui demande si elle a déjà publié sur ce réseau social.
On note :
- $J$ l’évènement : « la personne interrogée a entre $15$ et $29$ ans » ;
- $M$ l’évènement : « la personne interrogée a entre $30$ et $59$ ans » ;
- $S$ l’évènement : « la personne interrogée a au moins $60$ ans » ;
- $R$ l’évènement : « la personne interrogée a déjà publié sur ce réseau social ».

On note $\overline{R}$ l’évènement contraire de l’évènement $R$.
Dans tout l’exercice, les valeurs approchées seront arrondies au millième.
**Partie A**

1. Recopier et compléter l’arbre de probabilité.

   <figure class="fig"><svg viewBox="0 0 280 214" width="280" height="214" font-family="Inter"><text x="245.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><text x="245.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><line x1="245.0" y1="47.0" x2="254.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">J</text><text x="245.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><text x="245.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><line x1="245.0" y1="115.0" x2="254.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">M</text><text x="245.0" y="163.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><text x="245.0" y="197.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><line x1="245.0" y1="183.0" x2="254.6" y2="183.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="180.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><line x1="14.0" y1="107.0" x2="113.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="72.9" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="14.0" y1="107.0" x2="113.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="111.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="14.0" y1="107.0" x2="113.0" y2="175.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="149.1" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="39.0" x2="239.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="39.0" x2="239.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="107.0" x2="239.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="101.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="107.0" x2="239.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="120.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="175.0" x2="239.0" y2="158.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="169.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="175.0" x2="239.0" y2="192.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="188.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text></svg></figure>


2. Déterminer $P(M \cap R)$.
   Interpréter le résultat dans le contexte de l’exercice.
3. On interroge au hasard une personne âgée d’au moins $15$ ans vivant en France.
   a. Calculer la probabilité qu’elle ait déjà publié sur ce réseau social.
   b. On sait que cette personne a déjà publié sur ce réseau social.
      Déterminer la probabilité qu’elle ait au moins $60$ ans.

**Partie B**
Au cours d’un sondage, on interroge successivement, au hasard et de manière indépendante, $100$ personnes âgées d’au moins $15$ ans vivant en France et on leur demande si elles ont déjà publié sur ce réseau social.
La population du pays est suffisamment grande pour qu’on assimile le choix des personnes sondées à des tirages successifs avec remise.
On note $X$ la variable aléatoire qui donne le nombre de personnes ayant déjà publié sur ce réseau social parmi ces $100$ personnes interrogées.
Dans cette partie, on admet que la probabilité qu’une personne âgée d’au moins $15$ ans vivant en France ait déjà publié sur ce réseau social est $0{,}41$.

1. On admet que la variable aléatoire $X$ suit une loi binomiale.
   Donner ses paramètres.
2. Calculer la probabilité qu’au moins la moitié des $100$ personnes interrogées ait déjà publié sur ce réseau social.
3. Déterminer l’espérance de la variable aléatoire $X$ et interpréter le résultat dans le contexte de l’exercice.

**Partie C**
On effectue le sondage décrit dans la **partie B** dans $150$ villes françaises en respectant les mêmes conditions.
On note $X_{1}$, $X_{2}$, …, $X_{150}$ les variables aléatoires donnant le nombre de personnes ayant déjà publié sur ce réseau social parmi les $100$ personnes interrogées dans chacune des $150$ villes.
On considère $Y$ la variable aléatoire définie par :
$$Y=\dfrac{X_{1}+X_{2}+\cdots+X_{150}}{150}$$
Démontrer que la probabilité que la variable aléatoire $Y$ soit strictement comprise entre $37$ et $45$ est strictement supérieure à $98$ %.

::: corrige
**Partie A**

1. Les branches issues d’un même nœud ont pour somme $1$ :

<figure class="fig"><svg viewBox="0 0 280 214" width="280" height="214" font-family="Inter"><text x="245.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><text x="245.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><line x1="245.0" y1="47.0" x2="254.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">J</text><text x="245.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><text x="245.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><line x1="245.0" y1="115.0" x2="254.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">M</text><text x="245.0" y="163.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><text x="245.0" y="197.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><line x1="245.0" y1="183.0" x2="254.6" y2="183.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="180.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><line x1="14.0" y1="107.0" x2="113.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="72.9" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,21</text><line x1="14.0" y1="107.0" x2="113.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="111.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,46</text><line x1="14.0" y1="107.0" x2="113.0" y2="175.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="149.1" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,33</text><line x1="140.0" y1="39.0" x2="239.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,7</text><line x1="140.0" y1="39.0" x2="239.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,3</text><line x1="140.0" y1="107.0" x2="239.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="101.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,46</text><line x1="140.0" y1="107.0" x2="239.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="120.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,54</text><line x1="140.0" y1="175.0" x2="239.0" y2="158.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="169.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,15</text><line x1="140.0" y1="175.0" x2="239.0" y2="192.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="188.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,85</text></svg></figure>


2. $P(M \cap R) = 0{,}46 \times 0{,}46 = 0{,}2116$
   La probabilité que la personne ait entre $30$ et $59$ ans et ait déjà publié sur ce réseau social est d’environ $0{,}212$.
3. a. $J$, $M$ et $S$ forment une partition de l’univers. D’après la formule des probabilités totales :
      $P(R) = 0{,}21 \times 0{,}7 + 0{,}2116 + 0{,}33 \times 0{,}15 = 0{,}147 + 0{,}2116 + 0{,}0495 = 0{,}4081 \approx 0{,}408$
   b. $P_R(S) = \dfrac{P(S \cap R)}{P(R)} = \dfrac{0{,}0495}{0{,}4081} \approx 0{,}121$

**Partie B**

1. $X$ suit la loi binomiale de paramètres $n = 100$ et $p = 0{,}41$.
2. $P(X \geqslant 50) = 1 - P(X \leqslant 49) \approx 0{,}043$
3. $E(X) = 100 \times 0{,}41 = 41$. Si on répète un grand nombre de fois ce sondage auprès de $100$ personnes, il y a en moyenne $41$ personnes qui ont déjà publié sur ce réseau social.

**Partie C**

Les variables $X_1$, …, $X_{150}$ suivent la même loi que $X$. Les personnes sont choisies au hasard dans des villes différentes : on peut considérer que ces variables sont indépendantes.
$E(X_i) = 41$ et $V(X_i) = 100 \times 0{,}41 \times 0{,}59 = 24{,}19$.
$Y$ est la moyenne de ces $150$ variables, donc $E(Y) = 41$ et $V(Y) = \dfrac{24{,}19}{150}$.
L’évènement $(37 < Y < 45)$ s’écrit $|Y - 41| < 4$. D’après l’inégalité de Bienaymé-Tchebychev, $P(|Y - 41| \geqslant 4) \leqslant \dfrac{24{,}19}{150 \times 4^2}$, donc :
$$P(37 < Y < 45) \geqslant 1 - \dfrac{24{,}19}{2\,400} \approx 0{,}9899$$
Cette probabilité est bien strictement supérieure à $98$ %.

*À revoir : chapitre 11 (loi binomiale), chapitre 12 (sommes de variables aléatoires), chapitre 13 (concentration).*
:::

#### Exercice Deux suites qui se rapprochent {6 points}
**Partie A**
On note $f$ la fonction définie sur l’intervalle $\left[2 \,;\, +\infty\right[$ par
$$f(x)=\ln \left(3 x^{2}+ 2x\right).$$
On admet que la fonction $f$ est dérivable sur l’intervalle $\left[2 \,;\, +\infty \right[$ et on note $f'$ sa fonction dérivée.

1. Démontrer que la fonction $f$ est strictement croissante sur l’intervalle $[2 \,;\, +\infty[$.
2. On note $g$ la fonction définie sur l’intervalle $[2 \,;\, +\infty[$ par :
   $$g(x)=f(x)-x$$
   On admet que la fonction $g$ est strictement décroissante sur l’intervalle $[2 \,;\, +\infty[$ et que $\lim\limits_{x \to +\infty} g(x)=-\infty$.
   a. Démontrer que l’équation $g(x)=0$ admet une unique solution $\alpha$ sur l’intervalle $[2 \,;\, +\infty[$.
   b. Donner la valeur de $\alpha$ arrondie au centième.
   c. En déduire le tableau de signes de la fonction $g$ sur l’intervalle $[2 \,;\, +\infty[$.

**Partie B**
Dans cette partie, les réponses pourront s’appuyer sur les résultats de la **partie A**.
On définit une suite $(a_{n})$ par son premier terme $a_{0}>0$ et pour tout entier naturel $n$,
$$a_{n+1}=\ln \left(3 {a_{n}}^{2}+2 a_{n}\right)$$
On étudie le cas où $2 \leqslant a_{0} \leqslant \alpha$, où $\alpha$ est l’unique solution de l’équation $g(x)=0$.

1. Démontrer que, pour tout entier naturel $n$, on a $2 \leqslant a_{n} \leqslant \alpha$.
2. Démontrer que la suite $(a_{n})$ est croissante.
3. Démontrer que la suite $(a_{n})$ converge.
4. Démontrer que la limite de la suite $(a_{n})$ est $\alpha$.

**Partie C**
Dans cette partie, on prend $a_{0}=2$.
La suite $(a_{n})$ est ainsi définie par $a_{0}=2$ et pour tout entier naturel $n$,
$$a_{n+1}=\ln \left(3 {a_{n}}^{2}+2 a_{n}\right)$$
On note $(b_{n})$ la suite définie par $b_{0}=10$ et pour tout entier naturel $n$,
$$b_{n+1}=\ln \left(3 {b_{n}}^{2}+2 b_{n}\right)$$
On admet que la suite $\left(b_{n}\right)$ est strictement décroissante et qu’elle converge vers $\alpha$.

1. Justifier que, pour tout entier naturel $n$, on a $a_{n} \leqslant b_{n}$.
2. On considère le script ci-dessous écrit en langage Python.

   ```
   from math import *
   def algo(p):
       a = 2
       b = 10
       n = 0
       while b - a > 10**(-p):
           a = log(3*a**2 + 2*a)
           b = log(3*b**2 + 2*b)
           n = n + 1
       return (n, a)
   ```

   On rappelle qu’en langage Python :
   - la commande `log(c)` renvoie la valeur de $\ln (c)$ ;
   - la commande `a**2` renvoie la valeur de $a^{2}$.
   a. Donner les valeurs renvoyées par l’instruction `algo(2)`.
      *On arrondira si besoin les valeurs au millième.*
   b. Interpréter les valeurs renvoyées dans le contexte de l’exercice.

::: corrige
**Partie A**

1. Pour tout $x \geqslant 2$, $f'(x) = \dfrac{6x + 2}{3x^2 + 2x}$. Le numérateur et le dénominateur sont strictement positifs, donc $f'(x) > 0$ : $f$ est strictement croissante sur $[2 \,;\, +\infty[$.
2. a. $g$ est continue et strictement décroissante sur $[2 \,;\, +\infty[$. $g(2) = \ln(16) - 2 \approx 0{,}77 > 0$ et $g$ tend vers $-\infty$ en $+\infty$. D’après le théorème des valeurs intermédiaires, l’équation $g(x) = 0$ admet une unique solution $\alpha$ sur $[2 \,;\, +\infty[$.
   b. $g(4{,}045) \approx 0{,}001 > 0$ et $g(4{,}05) \approx -0{,}002 < 0$, donc $4{,}045 < \alpha < 4{,}05$ : $\alpha \approx 4{,}05$.
   c. $g$ est strictement décroissante et s’annule en $\alpha$ :
      <figure class="fig"><svg viewBox="0 0 344 72" width="344" height="72" font-family="Inter"><rect x="4" y="4" width="336" height="64" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="100.0" y1="4.0" x2="100.0" y2="68.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="340.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="52.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="120.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">2</text><text x="220.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">α</text><text x="320.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><text x="52.0" y="57.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="400">g(x)</text><text x="170.0" y="58.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="600">+</text><line x1="220.0" y1="36.0" x2="220.0" y2="68.0" stroke="#C9CFDF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="5" x="220.0" y="57.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="270.0" y="58.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="600">−</text></svg></figure>


**Partie B**

1. On note $P(n)$ la propriété « $2 \leqslant a_n \leqslant \alpha$ ». On remarque que $a_{n+1} = f(a_n)$ et que $f(\alpha) = \alpha$, car $g(\alpha) = 0$.
   **Initialisation.** On étudie le cas où $2 \leqslant a_0 \leqslant \alpha$ : $P(0)$ est vraie.
   **Hérédité.** On suppose que $2 \leqslant a_n \leqslant \alpha$ pour un entier naturel $n$. $f$ est croissante sur $[2 \,;\, +\infty[$, donc $f(2) \leqslant f(a_n) \leqslant f(\alpha)$, soit $\ln(16) \leqslant a_{n+1} \leqslant \alpha$. Or $\ln(16) \approx 2{,}77 \geqslant 2$, donc $P(n + 1)$ est vraie.
   **Conclusion.** Pour tout entier naturel $n$, $2 \leqslant a_n \leqslant \alpha$.
2. $a_{n+1} - a_n = f(a_n) - a_n = g(a_n)$. Comme $2 \leqslant a_n \leqslant \alpha$, d’après la question 2. c. de la partie A, $g(a_n) \geqslant 0$. Donc $a_{n+1} \geqslant a_n$ : la suite $(a_n)$ est croissante.
3. $(a_n)$ est croissante et majorée par $\alpha$, donc elle converge.
4. On note $\ell$ la limite de $(a_n)$. Comme $2 \leqslant a_n \leqslant \alpha$, on a $2 \leqslant \ell \leqslant \alpha$. $f$ est continue sur $[2 \,;\, +\infty[$, donc $\ell = f(\ell)$, c’est-à-dire $g(\ell) = 0$. Or $\alpha$ est l’unique solution de cette équation sur $[2 \,;\, +\infty[$ : $\ell = \alpha$.

**Partie C**

1. $a_0 = 2$ vérifie $2 \leqslant a_0 \leqslant \alpha$ : d’après la partie B, $a_n \leqslant \alpha$ pour tout entier naturel $n$.
   La suite $(b_n)$ est décroissante et converge vers $\alpha$, donc $b_n \geqslant \alpha$ pour tout $n$. Ainsi, $a_n \leqslant \alpha \leqslant b_n$.
2. a. À la calculatrice, $b_8 - a_8 > 0{,}01$, puis $a_9 \approx 4{,}044$ et $b_9 \approx 4{,}050$, donc $b_9 - a_9 \leqslant 0{,}01$. L’instruction renvoie $9$ et environ $4{,}044$.
   b. $n = 9$ est le premier rang pour lequel l’écart entre $a_n$ et $b_n$ est inférieur ou égal à $10^{-2}$. Comme $a_9 \leqslant \alpha \leqslant b_9$, le nombre $a_9 \approx 4{,}044$ est une valeur approchée de $\alpha$ à $10^{-2}$ près.

*À revoir : chapitre 1 (récurrence), chapitre 2 (limites de suites), chapitre 4 (continuité), chapitre 6 (logarithme).*
:::

#### Exercice Une fonction sous tous les angles {6 points}
**Partie A**
Sur le graphique ci-dessous, on a tracé trois courbes $\mathcal{C}_{1}$, $\mathcal{C}_{2}$ et $\mathcal{C}_{3}$.
Les courbes correspondent aux représentations graphiques de trois fonctions définies sur $\mathbb{R}$ : une fonction $f$, sa dérivée $f'$ et sa dérivée seconde $f''$.

<figure class="fig"><svg viewBox="0 0 500 306" width="500" height="306" font-family="Inter"><line x1="38.0" y1="12.0" x2="38.0" y2="282.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="112.0" y1="12.0" x2="112.0" y2="282.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="186.0" y1="12.0" x2="186.0" y2="282.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="260.0" y1="12.0" x2="260.0" y2="282.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="334.0" y1="12.0" x2="334.0" y2="282.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="408.0" y1="12.0" x2="408.0" y2="282.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="482.0" y1="12.0" x2="482.0" y2="282.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="282.0" x2="482.0" y2="282.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="252.0" x2="482.0" y2="252.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="222.0" x2="482.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="192.0" x2="482.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="162.0" x2="482.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="132.0" x2="482.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="102.0" x2="482.0" y2="102.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="72.0" x2="482.0" y2="72.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="42.0" x2="482.0" y2="42.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="482.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="192.0" x2="491.0" y2="192.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="282.0" x2="38.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M486.0 188.0L492.0 192.0L486.0 196.0M34.0 8.0L38.0 2.0L42.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="52.3,12.0 52.8,15.2 54.7,27.2 56.5,38.7 58.4,49.5 60.2,59.8 62.0,69.5 63.9,78.6 65.8,87.3 67.6,95.5 69.5,103.2 71.3,110.5 73.2,117.3 75.0,123.8 76.8,129.8 78.7,135.5 80.5,140.9 82.4,145.9 84.2,150.6 86.1,155.0 88.0,159.1 89.8,162.9 91.7,166.5 93.5,169.9 95.3,173.0 97.2,175.8 99.0,178.5 100.9,180.9 102.8,183.2 104.6,185.3 106.5,187.2 108.3,189.0 110.1,190.6 112.0,192.0 113.8,193.3 115.7,194.5 117.5,195.6 119.4,196.5 121.2,197.3 123.1,198.1 125.0,198.7 126.8,199.2 128.7,199.7 130.5,200.1 132.3,200.4 134.2,200.6 136.1,200.7 137.9,200.8 139.8,200.9 141.6,200.9 143.4,200.8 145.3,200.7 147.2,200.6 149.0,200.4 150.8,200.1 152.7,199.9 154.6,199.6 156.4,199.3 158.2,198.9 160.1,198.6 161.9,198.2 163.8,197.8 165.7,197.3 167.5,196.9 169.3,196.4 171.2,196.0 173.0,195.5 174.9,195.0 176.8,194.5 178.6,194.0 180.5,193.5 182.3,193.0 184.2,192.5 186.0,192.0 187.8,191.5 189.7,191.0 191.6,190.5 193.4,190.0 195.2,189.5 197.1,189.0 198.9,188.5 200.8,188.0 202.7,187.5 204.5,187.1 206.3,186.6 208.2,186.1 210.1,185.7 211.9,185.2 213.8,184.8 215.6,184.4 217.4,184.0 219.3,183.6 221.2,183.2 223.0,182.8 224.8,182.4 226.7,182.0 228.6,181.7 230.4,181.3 232.2,181.0 234.1,180.6 235.9,180.3 237.8,180.0 239.7,179.7 241.5,179.4 243.3,179.1 245.2,178.9 247.1,178.6 248.9,178.4 250.8,178.1 252.6,177.9 254.4,177.7 256.3,177.5 258.1,177.3 260.0,177.1 261.9,176.9 263.7,176.7 265.6,176.5 267.4,176.4 269.2,176.2 271.1,176.1 272.9,176.0 274.8,175.9 276.6,175.7 278.5,175.6 280.4,175.5 282.2,175.5 284.1,175.4 285.9,175.3 287.8,175.2 289.6,175.2 291.4,175.1 293.3,175.1 295.2,175.0 297.0,175.0 298.8,175.0 300.7,175.0 302.6,175.0 304.4,174.9 306.2,174.9 308.1,175.0 309.9,175.0 311.8,175.0 313.7,175.0 315.5,175.0 317.3,175.1 319.2,175.1 321.1,175.1 322.9,175.2 324.8,175.2 326.6,175.3 328.4,175.3 330.3,175.4 332.2,175.4 334.0,175.5 335.9,175.6 337.7,175.7 339.6,175.7 341.4,175.8 343.2,175.9 345.1,176.0 346.9,176.1 348.8,176.2 350.6,176.3 352.5,176.4 354.4,176.5 356.2,176.6 358.1,176.7 359.9,176.8 361.8,176.9 363.6,177.0 365.4,177.1 367.3,177.2 369.1,177.3 371.0,177.4 372.9,177.5 374.7,177.7 376.6,177.8 378.4,177.9 380.2,178.0 382.1,178.1 383.9,178.2 385.8,178.4 387.6,178.5 389.5,178.6 391.4,178.7 393.2,178.9 395.1,179.0 396.9,179.1 398.8,179.2 400.6,179.4 402.4,179.5 404.3,179.6 406.1,179.7 408.0,179.9 409.9,180.0 411.7,180.1 413.6,180.3 415.4,180.4 417.2,180.5 419.1,180.6 420.9,180.8 422.8,180.9 424.6,181.0 426.5,181.1 428.4,181.3 430.2,181.4 432.1,181.5 433.9,181.6 435.8,181.7 437.6,181.9 439.4,182.0 441.3,182.1 443.1,182.2 445.0,182.3 446.9,182.5 448.7,182.6 450.6,182.7 452.4,182.8 454.2,182.9 456.1,183.0 457.9,183.2 459.8,183.3 461.6,183.4 463.5,183.5 465.4,183.6 467.2,183.7 469.1,183.8 470.9,183.9 472.8,184.0 474.6,184.1 476.4,184.3 478.3,184.4 480.1,184.5 482.0,184.6" fill="none" stroke="#FF5A4E" stroke-width="2.3" stroke-linejoin="round"/><polyline points="102.0,282.0 102.8,279.0 104.6,271.9 106.5,265.2 108.3,258.9 110.1,252.9 112.0,247.2 113.8,241.8 115.7,236.7 117.5,232.0 119.4,227.5 121.2,223.2 123.1,219.2 125.0,215.4 126.8,211.9 128.7,208.6 130.5,205.4 132.3,202.5 134.2,199.8 136.1,197.2 137.9,194.8 139.8,192.6 141.6,190.5 143.4,188.6 145.3,186.8 147.2,185.2 149.0,183.6 150.8,182.2 152.7,180.9 154.6,179.8 156.4,178.7 158.2,177.7 160.1,176.8 161.9,176.0 163.8,175.3 165.7,174.6 167.5,174.1 169.3,173.6 171.2,173.2 173.0,172.8 174.9,172.5 176.8,172.2 178.6,172.0 180.5,171.9 182.3,171.8 184.2,171.7 186.0,171.7 187.8,171.7 189.7,171.8 191.6,171.9 193.4,172.0 195.2,172.1 197.1,172.3 198.9,172.5 200.8,172.7 202.7,173.0 204.5,173.2 206.3,173.5 208.2,173.8 210.1,174.1 211.9,174.4 213.8,174.8 215.6,175.1 217.4,175.5 219.3,175.9 221.2,176.2 223.0,176.6 224.8,177.0 226.7,177.4 228.6,177.8 230.4,178.2 232.2,178.6 234.1,179.0 235.9,179.4 237.8,179.8 239.7,180.2 241.5,180.6 243.3,181.0 245.2,181.4 247.1,181.8 248.9,182.2 250.8,182.6 252.6,183.0 254.4,183.4 256.3,183.8 258.1,184.2 260.0,184.5 261.9,184.9 263.7,185.3 265.6,185.6 267.4,186.0 269.2,186.3 271.1,186.7 272.9,187.0 274.8,187.4 276.6,187.7 278.5,188.0 280.4,188.3 282.2,188.6 284.1,188.9 285.9,189.2 287.8,189.5 289.6,189.8 291.4,190.1 293.3,190.3 295.2,190.6 297.0,190.9 298.8,191.1 300.7,191.4 302.6,191.6 304.4,191.8 306.2,192.1 308.1,192.3 309.9,192.5 311.8,192.7 313.7,192.9 315.5,193.1 317.3,193.3 319.2,193.5 321.1,193.7 322.9,193.8 324.8,194.0 326.6,194.2 328.4,194.3 330.3,194.5 332.2,194.6 334.0,194.7 335.9,194.9 337.7,195.0 339.6,195.1 341.4,195.3 343.2,195.4 345.1,195.5 346.9,195.6 348.8,195.7 350.6,195.8 352.5,195.9 354.4,196.0 356.2,196.1 358.1,196.1 359.9,196.2 361.8,196.3 363.6,196.3 365.4,196.4 367.3,196.5 369.1,196.5 371.0,196.6 372.9,196.6 374.7,196.7 376.6,196.7 378.4,196.8 380.2,196.8 382.1,196.8 383.9,196.9 385.8,196.9 387.6,196.9 389.5,196.9 391.4,197.0 393.2,197.0 395.1,197.0 396.9,197.0 398.8,197.0 400.6,197.0 402.4,197.0 404.3,197.0 406.1,197.1 408.0,197.1 409.9,197.1 411.7,197.0 413.6,197.0 415.4,197.0 417.2,197.0 419.1,197.0 420.9,197.0 422.8,197.0 424.6,197.0 426.5,197.0 428.4,197.0 430.2,196.9 432.1,196.9 433.9,196.9 435.8,196.9 437.6,196.9 439.4,196.8 441.3,196.8 443.1,196.8 445.0,196.8 446.9,196.7 448.7,196.7 450.6,196.7 452.4,196.6 454.2,196.6 456.1,196.6 457.9,196.5 459.8,196.5 461.6,196.5 463.5,196.4 465.4,196.4 467.2,196.4 469.1,196.3 470.9,196.3 472.8,196.3 474.6,196.2 476.4,196.2 478.3,196.2 480.1,196.1 482.0,196.1" fill="none" stroke="#0E8F70" stroke-width="2.3" stroke-linejoin="round"/><polyline points="118.6,12.0 119.4,16.7 121.2,26.9 123.1,36.6 125.0,45.8 126.8,54.7 128.7,63.1 130.5,71.1 132.3,78.8 134.2,86.1 136.1,93.1 137.9,99.7 139.8,106.1 141.6,112.1 143.4,117.8 145.3,123.3 147.2,128.5 149.0,133.4 150.8,138.1 152.7,142.6 154.6,146.8 156.4,150.8 158.2,154.6 160.1,158.2 161.9,161.6 163.8,164.9 165.7,167.9 167.5,170.8 169.3,173.6 171.2,176.1 173.0,178.6 174.9,180.9 176.8,183.0 178.6,185.0 180.5,187.0 182.3,188.7 184.2,190.4 186.0,192.0 187.8,193.5 189.7,194.8 191.6,196.1 193.4,197.3 195.2,198.4 197.1,199.5 198.9,200.4 200.8,201.3 202.7,202.1 204.5,202.9 206.3,203.6 208.2,204.2 210.1,204.8 211.9,205.3 213.8,205.7 215.6,206.2 217.4,206.5 219.3,206.9 221.2,207.1 223.0,207.4 224.8,207.6 226.7,207.8 228.6,207.9 230.4,208.0 232.2,208.1 234.1,208.2 235.9,208.2 237.8,208.2 239.7,208.2 241.5,208.2 243.3,208.1 245.2,208.1 247.1,208.0 248.9,207.9 250.8,207.7 252.6,207.6 254.4,207.5 256.3,207.3 258.1,207.1 260.0,206.9 261.9,206.7 263.7,206.5 265.6,206.3 267.4,206.1 269.2,205.9 271.1,205.7 272.9,205.4 274.8,205.2 276.6,205.0 278.5,204.7 280.4,204.5 282.2,204.2 284.1,204.0 285.9,203.7 287.8,203.5 289.6,203.2 291.4,203.0 293.3,202.7 295.2,202.4 297.0,202.2 298.8,201.9 300.7,201.7 302.6,201.4 304.4,201.2 306.2,200.9 308.1,200.7 309.9,200.4 311.8,200.2 313.7,200.0 315.5,199.7 317.3,199.5 319.2,199.2 321.1,199.0 322.9,198.8 324.8,198.6 326.6,198.3 328.4,198.1 330.3,197.9 332.2,197.7 334.0,197.5 335.9,197.3 337.7,197.1 339.6,196.9 341.4,196.7 343.2,196.5 345.1,196.3 346.9,196.1 348.8,196.0 350.6,195.8 352.5,195.6 354.4,195.4 356.2,195.3 358.1,195.1 359.9,195.0 361.8,194.8 363.6,194.7 365.4,194.5 367.3,194.4 369.1,194.2 371.0,194.1 372.9,193.9 374.7,193.8 376.6,193.7 378.4,193.6 380.2,193.4 382.1,193.3 383.9,193.2 385.8,193.1 387.6,193.0 389.5,192.9 391.4,192.8 393.2,192.7 395.1,192.6 396.9,192.5 398.8,192.4 400.6,192.3 402.4,192.2 404.3,192.2 406.1,192.1 408.0,192.0 409.9,191.9 411.7,191.9 413.6,191.8 415.4,191.7 417.2,191.7 419.1,191.6 420.9,191.5 422.8,191.5 424.6,191.4 426.5,191.4 428.4,191.3 430.2,191.3 432.1,191.2 433.9,191.2 435.8,191.1 437.6,191.1 439.4,191.0 441.3,191.0 443.1,191.0 445.0,190.9 446.9,190.9 448.7,190.9 450.6,190.8 452.4,190.8 454.2,190.8 456.1,190.7 457.9,190.7 459.8,190.7 461.6,190.7 463.5,190.7 465.4,190.6 467.2,190.6 469.1,190.6 470.9,190.6 472.8,190.6 474.6,190.6 476.4,190.5 478.3,190.5 480.1,190.5 482.0,190.5" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="206.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="206.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="186.0" y="206.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="334.0" y="186.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="482.0" y="206.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="286.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−0,6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="256.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−0,4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="226.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−0,2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="166.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">0,2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">0,4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="106.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">0,6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="76.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">0,8</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="46.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1,2</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="50.6" y="83.5" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">C₁</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="145.3" y="53.5" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">C₂</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="83.9" y="259.0" fill="#0E8F70" font-size="13" text-anchor="middle" font-weight="700">C₃</text></svg></figure>


Associer chacune des fonctions $f$, $f'$ et $f''$ à sa courbe représentative.
*Aucune justification n’est attendue.*
**Partie B**
On considère l’équation différentielle $(E)$ définie par
$$y'+y=(2 x-3) \mathrm{e}^{-x}$$
où $y$ est une fonction de la variable réelle $x$.

1. On considère la fonction $g$ définie sur $\mathbb{R}$ par
   $$g(x)=\left(x^{2}-3 x\right) \mathrm{e}^{-x}$$
   Démontrer que la fonction $g$ est une solution particulière de l’équation différentielle $(E)$.
2. Déterminer l’ensemble des solutions de l’équation différentielle $y'+y=0$.
3. En déduire l’ensemble des solutions de l’équation différentielle $(E)$.
4. Déterminer la solution $f$ de l’équation différentielle $(E)$ telle que $f(0)=2$.

**Partie C**
On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$f(x)=\mathrm{e}^{-x}\left(x^{2}-3 x+2\right)$$
et on note $\mathcal{C}_{f}$ sa courbe représentative dans un repère orthogonal.

1. Étudier le signe de la fonction $f$ sur $\mathbb{R}$.
2. a. Déterminer la limite de la fonction $f$ en $-\infty$.
   b. Déterminer la limite de la fonction $f$ en $+\infty$.
3. On note $I$ l’intégrale définie par $I = \displaystyle\int_{0}^{1} f(x) \,\mathrm{d}x$.
   a. À l’aide de deux intégrations par parties successives, démontrer que $I = 1 - \dfrac{1}{\mathrm{e}}$.
   b. Interpréter graphiquement ce résultat.

**Partie D**
On considère un réel $a$.
On note $\left(T_{a}\right)$ la tangente à la courbe $\mathcal{C}_{f}$ au point d’abscisse $a$.

1. Démontrer que le point d’intersection de la tangente $(T_{a})$ et de l’axe des ordonnées a pour ordonnée
   $$\left(a^{3}-4 a^{2}+2 a+2\right) \mathrm{e}^{-a}$$
2. Déterminer le nombre de tangentes à la courbe $\mathcal{C}_{f}$ passant par l’origine du repère.
   Le candidat explicitera les étapes de la démarche utilisée.

::: corrige
**Partie A**

$f$ est représentée par $\mathcal{C}_1$, $f'$ par $\mathcal{C}_3$ et $f''$ par $\mathcal{C}_2$.
*Pour comprendre :* $\mathcal{C}_3$ est en dessous de l’axe des abscisses quand $\mathcal{C}_1$ descend, puis au-dessus quand $\mathcal{C}_1$ monte. De même, $\mathcal{C}_2$ est au-dessus de l’axe quand $\mathcal{C}_3$ monte, puis en dessous quand $\mathcal{C}_3$ descend.

**Partie B**

1. $g'(x) = (2x - 3)\mathrm{e}^{-x} - \left(x^2 - 3x\right)\mathrm{e}^{-x}$, donc $g'(x) + g(x) = (2x - 3)\mathrm{e}^{-x}$ : $g$ est une solution particulière de $(E)$.
2. L’équation s’écrit $y' = -y$. Ses solutions sont les fonctions $x \mapsto C\mathrm{e}^{-x}$, avec $C \in \mathbb{R}$.
3. Les solutions de $(E)$ sont les fonctions $x \mapsto C\mathrm{e}^{-x} + \left(x^2 - 3x\right)\mathrm{e}^{-x} = \left(x^2 - 3x + C\right)\mathrm{e}^{-x}$, avec $C \in \mathbb{R}$.
4. $f(0) = C = 2$, donc $f(x) = \left(x^2 - 3x + 2\right)\mathrm{e}^{-x}$.

**Partie C**

1. $\mathrm{e}^{-x} > 0$ et $x^2 - 3x + 2 = (x - 1)(x - 2)$. Donc $f$ est positive sur $]-\infty \,;\, 1]$ et sur $[2 \,;\, +\infty[$, négative sur $[1 \,;\, 2]$, et elle s’annule en $1$ et en $2$.
2. a. En $-\infty$, $x^2 - 3x + 2 = x^2\left(1 - \dfrac{3}{x} + \dfrac{2}{x^2}\right)$ tend vers $+\infty$ et $\mathrm{e}^{-x}$ tend vers $+\infty$. Par produit, $\lim\limits_{x \to -\infty} f(x) = +\infty$.
   b. $f(x) = \dfrac{x^2}{\mathrm{e}^x} - 3\,\dfrac{x}{\mathrm{e}^x} + \dfrac{2}{\mathrm{e}^x}$. Par croissances comparées, $\lim\limits_{x \to +\infty} f(x) = 0$.
3. a. **Première intégration par parties.** On pose $u(x) = x^2 - 3x + 2$ et $v'(x) = \mathrm{e}^{-x}$. Alors $u'(x) = 2x - 3$ et $v(x) = -\mathrm{e}^{-x}$.
      $$I = \big[-(x^2 - 3x + 2)\mathrm{e}^{-x}\big]_0^1 + \int_0^1 (2x - 3)\mathrm{e}^{-x}\,\mathrm{d}x = 2 + \int_0^1 (2x - 3)\mathrm{e}^{-x}\,\mathrm{d}x$$
      **Seconde intégration par parties.** On pose $u(x) = 2x - 3$ et $v'(x) = \mathrm{e}^{-x}$. Alors $u'(x) = 2$ et $v(x) = -\mathrm{e}^{-x}$.
      $$\int_0^1 (2x - 3)\mathrm{e}^{-x}\,\mathrm{d}x = \big[-(2x - 3)\mathrm{e}^{-x}\big]_0^1 + \int_0^1 2\mathrm{e}^{-x}\,\mathrm{d}x = \left(\dfrac{1}{\mathrm{e}} - 3\right) + \left(2 - \dfrac{2}{\mathrm{e}}\right) = -1 - \dfrac{1}{\mathrm{e}}$$
      Donc $I = 2 - 1 - \dfrac{1}{\mathrm{e}} = 1 - \dfrac{1}{\mathrm{e}}$.
   b. $f$ est positive sur $[0 \,;\, 1]$ : $I$ est l’aire, en unités d’aire, du domaine compris entre $\mathcal{C}_f$, l’axe des abscisses et les droites d’équations $x = 0$ et $x = 1$.

**Partie D**

1. $f'(a) = (2a - 3)\mathrm{e}^{-a} - \left(a^2 - 3a + 2\right)\mathrm{e}^{-a} = \left(-a^2 + 5a - 5\right)\mathrm{e}^{-a}$. La tangente $(T_a)$ a pour équation $y = f'(a)(x - a) + f(a)$. Pour $x = 0$ :
   $y = f(a) - af'(a) = \left(a^2 - 3a + 2 + a^3 - 5a^2 + 5a\right)\mathrm{e}^{-a} = \left(a^3 - 4a^2 + 2a + 2\right)\mathrm{e}^{-a}$
2. $(T_a)$ passe par l’origine si et seulement si cette ordonnée est nulle. Comme $\mathrm{e}^{-a} > 0$, cela équivaut à $P(a) = 0$, avec $P(a) = a^3 - 4a^2 + 2a + 2$.
   **Variations de $P$.** $P'(a) = 3a^2 - 8a + 2$ a pour discriminant $64 - 24 = 40$. Ses racines sont :
   $a_1 = \dfrac{4 - \sqrt{10}}{3} \approx 0{,}28$ et $a_2 = \dfrac{4 + \sqrt{10}}{3} \approx 2{,}39$.
   $P$ est strictement croissante sur $]-\infty \,;\, a_1]$, strictement décroissante sur $[a_1 \,;\, a_2]$ et strictement croissante sur $[a_2 \,;\, +\infty[$.
   **Solutions.** $P$ tend vers $-\infty$ en $-\infty$ et vers $+\infty$ en $+\infty$, $P(a_1) \approx 2{,}27 > 0$ et $P(a_2) \approx -2{,}42 < 0$. $P$ est continue : d’après le théorème des valeurs intermédiaires, l’équation $P(a) = 0$ a une unique solution sur chacun des trois intervalles, donc trois solutions en tout. À la calculatrice, on trouve environ $-0{,}48$, $1{,}31$ et $3{,}17$.
   **Conclusion.** Les tangentes en ces trois points ont pour coefficients directeurs $f'(a) \approx -12{,}4$, $-0{,}04$ et $0{,}03$ : elles sont distinctes. Il y a donc trois tangentes à $\mathcal{C}_f$ qui passent par l’origine.

*À revoir : chapitre 3 (limites de fonctions), chapitre 4 (continuité), chapitre 5 (dérivation), chapitre 8 (équations différentielles), chapitre 9 (intégration par parties).*
:::

