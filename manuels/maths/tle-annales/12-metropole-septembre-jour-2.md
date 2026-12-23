---
titre: Métropole septembre 2026, jour 2
niveau: Bac spécialité
matiere: maths
numero: 12
type: sujet
epreuve: bac
objectifs: Loi binomiale, suite et Python | Fonction exponentielle et aire | Vrai ou faux | Tétraèdre et distance minimale
---

<p class="src">Baccalauréat général, épreuve de spécialité mathématiques, session 2026. Sujet recopié d’après la transcription de l’APMEP.</p>

#### Exercice Les lancers francs {5 points}
**Partie A**
Une joueuse de basket constate qu’elle réussit $60$ % de ses lancers francs au cours d’une séance d’entraînement.
En se basant sur ces statistiques, on modélise la situation comme une succession d’épreuves aléatoires indépendantes.

1. Cette joueuse effectue cinq lancers consécutifs.
   a. Soit $X$ la variable aléatoire donnant le nombre de lancers réussis.
      Justifier que $X$ suit une loi binomiale dont on précisera les paramètres.
   b. Donner une valeur approchée à $10^{-2}$ près de $P(X \geqslant 4)$.
      Interpréter ce résultat dans le contexte de l’exercice.
2. On suppose maintenant que cette sportive doit effectuer $n$ lancers, où $n$ est un entier naturel non nul.
   Soit $Y$ la variable aléatoire donnant le nombre de lancers réussis.
   On admet que la variable aléatoire $Y$ suit la loi binomiale de paramètres $n$ et $p = 0{,}6$.
   a. Montrer que $P(Y \geqslant 1)=1 - 0{,}4^n$.
   b. En déduire le nombre $n$ de lancers à partir duquel la probabilité d’en réussir au moins un dépasse $0{,}9999$.
   c. Recopier et compléter le script de la fonction Python suivante afin qu’elle permette de retrouver le résultat de la question **2. b.**

   ```
   def basket():
       p = 0.6
       n = 1
       while ... :
           n = n + 1
           p = ...
       return ...
   ```

**Partie B**
Pour un autre joueur, on remarque que :
- lorsqu’il a réussi un lancer franc, il réussit le suivant avec une probabilité de $0{,}7$ ;
- lorsqu’il a raté un lancer franc, il réussit le suivant avec une probabilité de $0{,}4$.

On considère que la probabilité de réussir son premier lancer est de $0{,}5$.
On note $G_1$ l’évènement : « le joueur réussit son premier lancer franc ».
On a donc $P(G_1) = 0{,}5$.
On note $G_2$ l’évènement : « le joueur réussit son deuxième lancer franc ».

1. Calculer $P(G_2)$.
   On pourra utiliser un arbre de probabilité.

Soit $n$ un entier naturel non nul.
On note $G_n$ l’évènement « le joueur réussit le $n$-ième lancer franc » et $p_n$ la probabilité de $G_n$.
On définit ainsi une suite $(p_n)$ de réels.
On admet que pour tout $n \geqslant 1$, $p_{n+1} = 0{,}3p_n + 0{,}4$.

2. a. En utilisant un raisonnement par récurrence, démontrer que pour tout $n \geqslant 1$, $p_n \leqslant p_{n+1}$.
   b. Quel argument permet d’affirmer que la suite $(p_n)$ est majorée ?
   c. En déduire que la suite $(p_n)$ est convergente.
3. On admet que la limite de $(p_n)$ quand $n$ tend vers $+\infty$ est $\dfrac47$.
   Interpréter cette valeur dans le contexte de l’exercice.

::: corrige
**Partie A**

1. a. On répète $5$ fois, de manière identique et indépendante, une épreuve de Bernoulli dont le succès « le lancer est réussi » a pour probabilité $0{,}6$. $X$ compte les succès : elle suit la loi binomiale de paramètres $n = 5$ et $p = 0{,}6$.
   b. $P(X \geqslant 4) = \dbinom{5}{4} \times 0{,}6^4 \times 0{,}4 + 0{,}6^5 = 0{,}2592 + 0{,}07776 \approx 0{,}34$
      La probabilité que la joueuse réussisse au moins $4$ lancers sur $5$ est d’environ $0{,}34$.
2. a. L’évènement contraire de $(Y \geqslant 1)$ est $(Y = 0)$ : $P(Y \geqslant 1) = 1 - P(Y = 0) = 1 - 0{,}4^n$.
   b. $1 - 0{,}4^n > 0{,}9999 \iff 0{,}4^n < 0{,}0001 \iff n > \dfrac{\ln 0{,}0001}{\ln 0{,}4}$, car $\ln 0{,}4 < 0$.
      Or $\dfrac{\ln 0{,}0001}{\ln 0{,}4} \approx 10{,}05$ : il faut au moins $11$ lancers.
   c. On continue tant que la probabilité ne dépasse pas $0{,}9999$.
   ```
   def basket():
       p = 0.6
       n = 1
       while p <= 0.9999:
           n = n + 1
           p = 1 - 0.4 ** n
       return n
   ```

**Partie B**

1. $G_1$ et $\overline{G_1}$ forment une partition de l’univers. D’après la formule des probabilités totales :
   $P(G_2) = 0{,}5 \times 0{,}7 + 0{,}5 \times 0{,}4 = 0{,}35 + 0{,}2 = 0{,}55$
2. a. Pour tout entier $n \geqslant 1$, on note $H(n)$ la propriété « $p_n \leqslant p_{n+1}$ ».
      **Initialisation.** $p_1 = 0{,}5$ et $p_2 = 0{,}55$, donc $p_1 \leqslant p_2$ : $H(1)$ est vraie.
      **Hérédité.** On suppose que $p_n \leqslant p_{n+1}$ pour un entier $n \geqslant 1$. On multiplie par $0{,}3 > 0$, puis on ajoute $0{,}4$ : $0{,}3p_n + 0{,}4 \leqslant 0{,}3p_{n+1} + 0{,}4$, soit $p_{n+1} \leqslant p_{n+2}$. $H(n + 1)$ est vraie.
      **Conclusion.** Pour tout $n \geqslant 1$, $p_n \leqslant p_{n+1}$.
   b. $p_n$ est une probabilité, donc $p_n \leqslant 1$ : la suite est majorée par $1$.
   c. $(p_n)$ est croissante et majorée, donc elle est convergente.
3. $\dfrac{4}{7} \approx 0{,}57$. Après un grand nombre de lancers, la probabilité que le joueur réussisse un lancer franc est proche de $0{,}57$.

*À revoir : chapitre 1 (récurrence), chapitre 2 (limites de suites), chapitre 11 (loi binomiale).*
:::

#### Exercice Une fonction et sa tangente {5 points}
Soit $f$ la fonction dérivable sur $\mathbb{R}$ définie par
$$f(x) = (3x- 1)\mathrm{e}^{-x} +2.$$
On note $\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé $(O \,;\, \vec{\imath},\vec{\jmath})$.

1. Déterminer la limite de la fonction $f$ en $- \infty$.
2. Déterminer la limite de la fonction $f$ en $+ \infty$.
   Interpréter graphiquement ce résultat.
3. On note $f'$ la fonction dérivée de $f$.
   a. Vérifier que, pour tout nombre réel $x$, $f'(x) = (4 - 3x)\mathrm{e}^{-x}$.
   b. Étudier le signe de la dérivée et en déduire le tableau de variations de la fonction $f$ sur $\mathbb{R}$.
4. a. Démontrer que l’équation $f(x) = 0$ admet une unique solution sur $\mathbb{R}$.
      On notera $\alpha$ cette solution.
   b. Donner une valeur approchée de $\alpha$ à $10^{-2}$ près.
   c. En déduire le tableau de signes de la fonction $f$ sur $\mathbb{R}$.
   d. Soit la fonction $F$ définie sur $\mathbb{R}$ par : $F(x) = (-3x - 2)\mathrm{e}^{-x} + 2x$.
      On admet que la fonction $F$ est une primitive de $f$.
      Calculer, en unités d’aire, l’aire du domaine limité par la courbe $\mathcal{C}_f$, l’axe des abscisses et les droites d’équation $x = 0$ et $x = 2$.
5. On admet que la droite d’équation $y = 4x + 1$ est la tangente à la courbe $\mathcal{C}_f$ au point d’abscisse $0$.
   Vérifier que, pour tout réel $x$, $(3x - 1)\mathrm{e}^{-x} + 2 \leqslant 4x + 1$.

::: corrige
1. En $-\infty$, $3x - 1$ tend vers $-\infty$ et $\mathrm{e}^{-x}$ tend vers $+\infty$. Par produit puis par somme, $\lim\limits_{x \to -\infty} f(x) = -\infty$.
2. $f(x) = 3\,\dfrac{x}{\mathrm{e}^x} - \mathrm{e}^{-x} + 2$. Par croissances comparées, $\dfrac{x}{\mathrm{e}^x}$ tend vers $0$ en $+\infty$, et $\mathrm{e}^{-x}$ tend vers $0$. Donc $\lim\limits_{x \to +\infty} f(x) = 2$.
   La droite d’équation $y = 2$ est asymptote horizontale à $\mathcal{C}_f$ en $+\infty$.
3. a. $f'(x) = 3\mathrm{e}^{-x} + (3x - 1) \times \left(-\mathrm{e}^{-x}\right) = (3 - 3x + 1)\mathrm{e}^{-x} = (4 - 3x)\mathrm{e}^{-x}$
   b. $\mathrm{e}^{-x} > 0$ : $f'(x)$ est du signe de $4 - 3x$, positif jusqu’à $\dfrac{4}{3}$, puis négatif.
      Le maximum est $M = f\left(\dfrac{4}{3}\right) = 3\mathrm{e}^{-\frac{4}{3}} + 2 \approx 2{,}79$.

<figure class="fig"><svg viewBox="0 0 378 132" width="378" height="132" font-family="Inter"><rect x="4" y="4" width="370" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="374.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−∞</text><text x="222.0" y="18.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">4</text><line x1="216.8" y1="21.0" x2="227.2" y2="21.0" stroke="#0A0F1F" stroke-width="1.1"/><text x="222.0" y="33.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">3</text><text x="352.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><text x="92.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−∞</text><text x="222.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M</text><text x="352.0" y="88.9" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">2</text><line x1="107.9" y1="110.4" x2="207.1" y2="63.1" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="209.8,61.8 202.8,62.0 205.2,67.2" fill="#2F5BFF"/><line x1="234.6" y1="58.7" x2="336.5" y2="80.6" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="339.4,81.2 333.8,77.1 332.6,82.6" fill="#2F5BFF"/></svg></figure>


4. a. Sur $\left]-\infty \,;\, \dfrac{4}{3}\right]$, $f$ est continue et strictement croissante. Sa limite en $-\infty$ est $-\infty$ et $f\left(\dfrac{4}{3}\right) > 0$. D’après le théorème des valeurs intermédiaires, l’équation $f(x) = 0$ y admet une unique solution.
      Sur $\left[\dfrac{4}{3} \,;\, +\infty\right[$, $f$ est décroissante et tend vers $2$, donc $f(x) \geqslant 2 > 0$ : il n’y a pas de solution.
      L’équation $f(x) = 0$ admet donc une unique solution $\alpha$ sur $\mathbb{R}$.
   b. À la calculatrice, $\alpha \approx -0{,}21$.
   c. $f$ est négative avant $\alpha$ et positive après.
      <figure class="fig"><svg viewBox="0 0 364 72" width="364" height="72" font-family="Inter"><rect x="4" y="4" width="356" height="64" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="100.0" y1="4.0" x2="100.0" y2="68.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="360.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="52.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="120.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−∞</text><text x="230.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">α</text><text x="340.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><text x="52.0" y="57.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="400">f(x)</text><text x="175.0" y="58.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="600">−</text><line x1="230.0" y1="36.0" x2="230.0" y2="68.0" stroke="#C9CFDF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="5" x="230.0" y="57.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="285.0" y="58.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="600">+</text></svg></figure>

   d. $\alpha < 0$, donc $f$ est positive sur $[0 \,;\, 2]$. L’aire est $\displaystyle\int_0^2 f(x)\,\mathrm{d}x = F(2) - F(0)$.
      $F(2) = -8\mathrm{e}^{-2} + 4$ et $F(0) = -2$. L’aire vaut $6 - 8\mathrm{e}^{-2}$ unités d’aire, soit environ $4{,}92$.
5. On étudie la convexité : $f''(x) = -3\mathrm{e}^{-x} - (4 - 3x)\mathrm{e}^{-x} = (3x - 7)\mathrm{e}^{-x}$. Donc $f$ est concave sur $\left]-\infty \,;\, \dfrac{7}{3}\right]$.
   Sur cet intervalle, qui contient $0$, $\mathcal{C}_f$ est en dessous de sa tangente au point d’abscisse $0$ : $f(x) \leqslant 4x + 1$.
   Pour $x \geqslant \dfrac{7}{3}$, $4x + 1 \geqslant \dfrac{31}{3} > 10$, alors que $f(x) \leqslant M < 3$. Donc $f(x) \leqslant 4x + 1$ aussi.
   Pour tout réel $x$, $(3x - 1)\mathrm{e}^{-x} + 2 \leqslant 4x + 1$.

*À revoir : chapitre 3 (limites de fonctions), chapitre 4 (continuité), chapitre 5 (convexité), chapitre 9 (calcul intégral).*
:::

#### Exercice Vrai ou faux {5 points}
Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse.
Chaque réponse doit être justifiée. Une réponse non justifiée ne rapporte aucun point.
Les affirmations sont indépendantes.

1. On considère l’équation différentielle $(E)$ : $y' - 2y = (x- 3)\mathrm{e}^x$, où $y$ est une fonction de la variable $x$, définie et dérivable sur $\mathbb{R}$.
   **Affirmation 1 :** La fonction $f$ définie sur $\mathbb{R}$ par : $f(x) = (x - 2)\mathrm{e}^x$ est solution de l’équation différentielle $(E)$.
2. Soit $f$ la fonction définie sur $\mathbb{R}$, par $f(x) = (2x + 1) \cos (x)$.
   On intègre par parties $\displaystyle\int_0^{\pi} f(x) \,\mathrm{d}x$.
   **Affirmation 2 :**
   $$\int_0^{\pi} f(x) \,\mathrm{d}x = - 4\pi$$
3. On considère l’inéquation suivante sur $]7 \,;\, +\infty[$ :
   $$\ln \left(2x^2 - 6x - 56\right) \geqslant \ln(4x - 8)$$
   **Affirmation 3 :** L’ensemble des solutions de cette inéquation est l’intervalle $[8 \,;\, +\infty[$.
4. On considère la suite $(u_n)$ définie par $u_0 = 1$ et, pour tout entier naturel $n$,
   $$u_{n+1} = \dfrac{ 3u_n}{5u_n + 3}$$
   On admet que $u_n \ne 0$ pour tout entier naturel $n$.
   On considère la suite $(v_n)$ définie pour tout entier naturel $n$ par $v_n = \dfrac{2}{u_n}$.
   **Affirmation 4 :** La suite $(v_n)$ est une suite arithmétique.
5. On lance $3\,600$ fois un dé équilibré à six faces numérotées de $1$ à $6$.
   **Affirmation 5 :** La probabilité que le nombre d’apparitions du $6$ soit strictement compris entre $450$ et $750$ est minorée par $0{,}97$.

::: corrige
1. **Affirmation 1 : fausse.** $f'(x) = \mathrm{e}^x + (x - 2)\mathrm{e}^x = (x - 1)\mathrm{e}^x$, donc $f'(x) - 2f(x) = (x - 1 - 2x + 4)\mathrm{e}^x = (3 - x)\mathrm{e}^x$.
   En $x = 0$, on obtient $3$, alors que $(0 - 3)\mathrm{e}^0 = -3$ : $f$ n’est pas solution de $(E)$.
2. **Affirmation 2 : fausse.** On pose $u(x) = 2x + 1$ et $v'(x) = \cos(x)$. Alors $u'(x) = 2$ et $v(x) = \sin(x)$.
   $$\int_0^{\pi} f(x)\,\mathrm{d}x = \big[(2x + 1)\sin(x)\big]_0^{\pi} - \int_0^{\pi} 2\sin(x)\,\mathrm{d}x = 0 - \big[-2\cos(x)\big]_0^{\pi} = -(2 + 2) = -4$$
3. **Affirmation 3 : vraie.** Pour $x > 7$, $2x^2 - 6x - 56 = 2(x - 7)(x + 4) > 0$ et $4x - 8 > 0$. La fonction $\ln$ est strictement croissante, donc l’inéquation équivaut à :
   $2x^2 - 6x - 56 \geqslant 4x - 8 \iff 2x^2 - 10x - 48 \geqslant 0 \iff x^2 - 5x - 24 \geqslant 0 \iff (x - 8)(x + 3) \geqslant 0$
   Pour $x > 7$, $x + 3 > 0$ : il faut $x \geqslant 8$. L’ensemble des solutions est $[8 \,;\, +\infty[$.
4. **Affirmation 4 : vraie.** $v_{n+1} = \dfrac{2}{u_{n+1}} = \dfrac{2(5u_n + 3)}{3u_n} = \dfrac{10}{3} + \dfrac{2}{u_n} = v_n + \dfrac{10}{3}$
   $(v_n)$ est arithmétique de raison $\dfrac{10}{3}$.
5. **Affirmation 5 : vraie.** Soit $X$ le nombre d’apparitions du $6$. $X$ suit la loi $\mathcal{B}\left(3\,600 \,;\, \dfrac{1}{6}\right)$, donc $E(X) = 600$ et $V(X) = 3\,600 \times \dfrac{1}{6} \times \dfrac{5}{6} = 500$.
   L’évènement $(450 < X < 750)$ s’écrit $|X - 600| < 150$. D’après l’inégalité de Bienaymé-Tchebychev, sa probabilité est supérieure ou égale à $1 - \dfrac{500}{150^2} \approx 0{,}978$, donc à $0{,}97$.

*À revoir : chapitre 2 (suites), chapitre 6 (logarithme), chapitre 8 (équations différentielles), chapitre 9 (intégration par parties), chapitre 13 (concentration).*
:::

#### Exercice Un tétraèdre et une distance minimale {5 points}
L’espace est muni d’un repère orthonormé $(O \,;\, \vec{\imath},\vec{\jmath},\vec{k})$ d’unité $1$ cm.
**Partie A**
On considère les points de l’espace $R(1 \,;\, 0 \,;\, 6)$, $S(1 \,;\, 3 \,;\, 2)$, $T(3{,}5 \,;\, 7 \,;\, 5)$ et $A(-2{,}5 \,;\, 8 \,;\, 4{,}5)$.

1. Démontrer que les points $R$, $S$ et $T$ ne sont pas alignés.
2. a. Démontrer que le vecteur $\vec{n} \begin{pmatrix} -10 \\ 4 \\ 3\end{pmatrix}$ est un vecteur normal au plan $(RST)$.
   b. En déduire une équation cartésienne du plan $(RST)$.
3. a. Vérifier que le point $A$ n’appartient pas au plan $(RST)$.
   b. On note $d_1$ la droite passant par le point $A$ et orthogonale au plan $(RST)$.
      Déterminer une représentation paramétrique de la droite $d_1$.
   c. Soit le point $H$ projeté orthogonal de $A$ sur $(RST)$.
      Vérifier que ses coordonnées sont $(2{,}5 \,;\, 6 \,;\, 3)$.
4. a. Démontrer que le triangle $RST$ est rectangle en $S$.
   b. Vérifier que le volume du tétraèdre $ARST$ est égal à $\dfrac{625}{24}$ cm³.
      On rappelle que le volume du tétraèdre est donné par la formule :
      $$V= \dfrac{1}{3} \times \text{aire de la base} \times \text{hauteur}$$

**Partie B**
Soit $M(x \,;\, y \,;\, z)$ un point de la droite $d_2$ de représentation paramétrique :
$$\begin{cases}x=-4{,}5 +s \\ y=4-4s \\ z=5{,}5-2s \end{cases} \quad \text{avec } s \in \mathbb{R}$$

1. Démontrer que $AM^2 = 21s^2 + 24s + 21$.
2. Déterminer les coordonnées du point $M$ de la droite $d_2$ pour lesquelles la distance $AM$ est minimale.

::: corrige
**Partie A**

1. $\overrightarrow{RS}\begin{pmatrix} 0 \\ 3 \\ -4 \end{pmatrix}$ et $\overrightarrow{RT}\begin{pmatrix} 2{,}5 \\ 7 \\ -1 \end{pmatrix}$. La première coordonnée de $\overrightarrow{RS}$ est nulle et pas celle de $\overrightarrow{RT}$ ; comme $\overrightarrow{RS} \neq \vec{0}$, ces vecteurs ne sont pas colinéaires.
   $R$, $S$ et $T$ ne sont pas alignés.
2. a. $\vec{n} \cdot \overrightarrow{RS} = 0 + 12 - 12 = 0$ et $\vec{n} \cdot \overrightarrow{RT} = -25 + 28 - 3 = 0$.
      $\vec{n}$ est orthogonal à deux vecteurs non colinéaires du plan $(RST)$ : il est normal à ce plan.
   b. Une équation est de la forme $-10x + 4y + 3z + d = 0$. Avec $R(1 \,;\, 0 \,;\, 6)$, $-10 + 18 + d = 0$, donc $d = -8$.
      Une équation est $-10x + 4y + 3z - 8 = 0$.
3. a. $-10 \times (-2{,}5) + 4 \times 8 + 3 \times 4{,}5 - 8 = 25 + 32 + 13{,}5 - 8 = 62{,}5 \neq 0$ : $A$ n’appartient pas au plan $(RST)$.
   b. $d_1$ passe par $A$ et est dirigée par $\vec{n}$ : $\begin{cases} x = -2{,}5 - 10t \\ y = 8 + 4t \\ z = 4{,}5 + 3t \end{cases}$, avec $t \in \mathbb{R}$.
   c. Pour $t = -0{,}5$, on obtient $x = 2{,}5$, $y = 6$ et $z = 3$ : ce point est sur $d_1$.
      De plus, $-10 \times 2{,}5 + 4 \times 6 + 3 \times 3 - 8 = -25 + 24 + 9 - 8 = 0$ : il est dans le plan $(RST)$. C’est donc bien $H(2{,}5 \,;\, 6 \,;\, 3)$.
4. a. $\overrightarrow{SR}\begin{pmatrix} 0 \\ -3 \\ 4 \end{pmatrix}$ et $\overrightarrow{ST}\begin{pmatrix} 2{,}5 \\ 4 \\ 3 \end{pmatrix}$, donc $\overrightarrow{SR} \cdot \overrightarrow{ST} = 0 - 12 + 12 = 0$ : $RST$ est rectangle en $S$.
   b. $SR = \sqrt{9 + 16} = 5$ et $ST = \sqrt{6{,}25 + 16 + 9} = \sqrt{31{,}25} = \dfrac{5\sqrt{5}}{2}$. L’aire de $RST$ est $\dfrac{1}{2} \times 5 \times \dfrac{5\sqrt{5}}{2} = \dfrac{25\sqrt{5}}{4}$ cm².
      $\overrightarrow{AH} = -0{,}5\vec{n}$, donc $AH = 0{,}5\sqrt{100 + 16 + 9} = 0{,}5\sqrt{125} = \dfrac{5\sqrt{5}}{2}$ cm.
      $V = \dfrac{1}{3} \times \dfrac{25\sqrt{5}}{4} \times \dfrac{5\sqrt{5}}{2} = \dfrac{125 \times 5}{24} = \dfrac{625}{24}$ cm³

**Partie B**

1. $\overrightarrow{AM}\begin{pmatrix} -2 + s \\ -4 - 4s \\ 1 - 2s \end{pmatrix}$, donc $AM^2 = (s - 2)^2 + (4 + 4s)^2 + (1 - 2s)^2$.
   $AM^2 = s^2 - 4s + 4 + 16s^2 + 32s + 16 + 4s^2 - 4s + 1 = 21s^2 + 24s + 21$
2. $AM$ est minimale quand $AM^2$ l’est. Le trinôme $21s^2 + 24s + 21$ a un coefficient dominant positif : il est minimal pour $s = -\dfrac{24}{2 \times 21} = -\dfrac{4}{7}$.
   $x = -\dfrac{9}{2} - \dfrac{4}{7} = -\dfrac{71}{14}$, $y = 4 + \dfrac{16}{7} = \dfrac{44}{7}$ et $z = \dfrac{11}{2} + \dfrac{8}{7} = \dfrac{93}{14}$.
   Le point cherché est $M\left(-\dfrac{71}{14} \,;\, \dfrac{44}{7} \,;\, \dfrac{93}{14}\right)$.

*À revoir : chapitre 15 (orthogonalité et distances), chapitre 16 (représentations paramétriques et équations cartésiennes).*
:::

