---
titre: Asie 2026, jour 2
niveau: Bac spécialité
matiere: maths
numero: 14
type: sujet
epreuve: bac
objectifs: Fonction, suite et Python | Loi binomiale et valeurs intermédiaires | Géométrie dans l’espace | Vrai ou faux
---

<p class="src">Baccalauréat général, épreuve de spécialité mathématiques, session 2026. Sujet recopié d’après la transcription de l’APMEP.</p>

#### Exercice Une suite et une fonction rationnelle {5 points}
**Partie A**
On considère la fonction $f$ définie sur $\left]-\infty \,;\, \dfrac{3}{2}\right[$ par : $$f(x) = \dfrac{x - 2}{2x - 3}$$

1. Justifier tous les éléments du tableau de variation ci-dessous.

<figure class="fig"><svg viewBox="0 0 288 132" width="288" height="132" font-family="Inter"><rect x="4" y="4" width="280" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="284.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−∞</text><text x="262.0" y="18.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">3</text><line x1="256.8" y1="21.0" x2="267.2" y2="21.0" stroke="#0A0F1F" stroke-width="1.1"/><text x="262.0" y="33.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">2</text><text x="92.0" y="106.7" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">1</text><line x1="86.8" y1="109.7" x2="97.2" y2="109.7" stroke="#0A0F1F" stroke-width="1.1"/><text x="92.0" y="122.2" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">2</text><line x1="260.0" y1="36.0" x2="260.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="264.0" y1="36.0" x2="264.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.2"/><text x="242.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">+∞</text><line x1="104.5" y1="104.8" x2="225.7" y2="67.3" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="228.6,66.4 221.6,65.5 223.3,71.0" fill="#2F5BFF"/></svg></figure>


2. En déduire que pour tout $x \in[0 \,;\, 1]$, on a :
   $$f(x) \in[0 \,;\, 1].$$

**Partie B**
On considère la suite $(u_{n})$ définie par :
$$\begin{cases} u_{0}= 0 \\ u_{n+1}=\dfrac{u_{n}-2}{2 u_{n}-3} \quad \text{pour tout entier naturel } n \end{cases}$$

1. En utilisant la fonction $f$, démontrer par récurrence que pour tout entier naturel $n$ :
   $$0 \leqslant u_{n} \leqslant u_{n+1} \leqslant 1.$$
2. En déduire que la suite $(u_{n})$ converge.
3. On note $\ell$ la limite de la suite $(u_{n})$.
   En admettant que $\ell$ est solution de l’équation $f(x)=x$ sur l’intervalle $[0 \,;\, 1]$, montrer que $\ell=1$.
4. On donne ci-dessous une fonction `seuil` écrite en langage Python.

   ```
   def seuil(h):
       n = 0
       u = 0
       while u < 1 - h:
           n = n + 1
           u = (u - 2) / (2*u - 3)
       return n
   ```

   L’appel `seuil(0.0001)` renvoie la valeur $5\,000$.
   Interpréter cette valeur dans le contexte de l’exercice.
5. a. Donner les quatre premiers termes de la suite $\left(u_{n}\right)$ sous forme de fractions irréductibles.
   b. Conjecturer l’expression de $u_{n}$ en fonction de $n$ et démontrer cette conjecture.

::: corrige
**Partie A**

1. **Sens de variation.** $f$ est dérivable sur $\left]-\infty \,;\, \dfrac{3}{2}\right[$ et $f'(x) = \dfrac{(2x - 3) - 2(x - 2)}{(2x - 3)^2} = \dfrac{1}{(2x - 3)^2} > 0$. $f$ est strictement croissante.
   **Limite en $-\infty$.** Pour $x < 0$, $f(x) = \dfrac{1 - \frac{2}{x}}{2 - \frac{3}{x}}$, donc $\lim\limits_{x \to -\infty} f(x) = \dfrac{1}{2}$.
   **Limite en $\dfrac{3}{2}$.** Quand $x$ tend vers $\dfrac{3}{2}$ avec $x < \dfrac{3}{2}$, $x - 2$ tend vers $-\dfrac{1}{2}$ et $2x - 3$ tend vers $0$ en restant négatif. Par quotient, $f(x)$ tend vers $+\infty$.
2. $f$ est croissante sur $[0 \,;\, 1]$, avec $f(0) = \dfrac{2}{3}$ et $f(1) = \dfrac{-1}{-1} = 1$. Donc, si $0 \leqslant x \leqslant 1$, alors $\dfrac{2}{3} \leqslant f(x) \leqslant 1$. En particulier, $f(x) \in [0 \,;\, 1]$.

**Partie B**

1. On note $P(n)$ la propriété « $0 \leqslant u_n \leqslant u_{n+1} \leqslant 1$ ».
   **Initialisation.** $u_0 = 0$ et $u_1 = f(0) = \dfrac{2}{3}$, donc $0 \leqslant u_0 \leqslant u_1 \leqslant 1$ : $P(0)$ est vraie.
   **Hérédité.** On suppose que $0 \leqslant u_n \leqslant u_{n+1} \leqslant 1$ pour un entier naturel $n$. $f$ est croissante sur $[0 \,;\, 1]$, donc $f(0) \leqslant f(u_n) \leqslant f(u_{n+1}) \leqslant f(1)$, soit $\dfrac{2}{3} \leqslant u_{n+1} \leqslant u_{n+2} \leqslant 1$. Comme $0 \leqslant \dfrac{2}{3}$, $P(n + 1)$ est vraie.
   **Conclusion.** Pour tout entier naturel $n$, $0 \leqslant u_n \leqslant u_{n+1} \leqslant 1$.
2. $(u_n)$ est croissante et majorée par $1$, donc elle converge.
3. Pour $x \in [0 \,;\, 1]$, $2x - 3 \neq 0$, donc :
   $f(x) = x \iff x - 2 = x(2x - 3) \iff 2x^2 - 4x + 2 = 0 \iff 2(x - 1)^2 = 0 \iff x = 1$
   L’équation a une seule solution, donc $\ell = 1$.
4. La fonction renvoie le plus petit entier $n$ tel que $u_n \geqslant 1 - 0{,}0001$. C’est donc à partir du rang $5\,000$ que $u_n \geqslant 0{,}9999$, c’est-à-dire que l’écart entre $u_n$ et sa limite $1$ est inférieur ou égal à $0{,}0001$.
5. a. $u_0 = 0$ et $u_1 = \dfrac{2}{3}$.
      $u_2 = \dfrac{\frac{2}{3} - 2}{\frac{4}{3} - 3} = \dfrac{-\frac{4}{3}}{-\frac{5}{3}} = \dfrac{4}{5}$ et $u_3 = \dfrac{\frac{4}{5} - 2}{\frac{8}{5} - 3} = \dfrac{-\frac{6}{5}}{-\frac{7}{5}} = \dfrac{6}{7}$.
   b. On conjecture que, pour tout entier naturel $n$, $u_n = \dfrac{2n}{2n + 1}$. On le démontre par récurrence.
      **Initialisation.** $\dfrac{2 \times 0}{2 \times 0 + 1} = 0 = u_0$ : la formule est vraie au rang $0$.
      **Hérédité.** On suppose que $u_n = \dfrac{2n}{2n + 1}$ pour un entier naturel $n$. On multiplie le numérateur et le dénominateur de $u_{n+1}$ par $2n + 1$ :
      $u_{n+1} = \dfrac{2n - 2(2n + 1)}{4n - 3(2n + 1)} = \dfrac{-2n - 2}{-2n - 3} = \dfrac{2n + 2}{2n + 3} = \dfrac{2(n + 1)}{2(n + 1) + 1}$
      La formule est vraie au rang $n + 1$.
      **Conclusion.** Pour tout entier naturel $n$, $u_n = \dfrac{2n}{2n + 1}$.

*À revoir : chapitre 1 (récurrence), chapitre 2 (limites de suites), chapitre 3 (limites de fonctions).*
:::

#### Exercice Les lancers francs {5 points}
*On pourra traiter indépendamment les deux parties de l’exercice.
On arrondira, si nécessaire, les résultats à $10^{-3}$ près.*
Dans cet exercice, on s’intéresse aux lancers francs effectués par un joueur lors de compétitions de basketball.
Pour modéliser la situation, on considère dans chaque partie du problème que les conditions dans lesquelles s’effectuent ces lancers sont identiques et que ces lancers sont indépendants deux à deux.
**Partie A**
Les statistiques de réussite des lancers francs d’un joueur sont de $49{,}2$ % lors d’une saison.
Dans cette partie, on assimilera cette fréquence à sa probabilité de réussite d’un lancer franc.
Au cours d’un match, ce joueur tente $16$ lancers francs.
On désigne par $X$ la variable aléatoire qui donne le nombre de lancers francs réussis par ce joueur lors de ce match.

1. Justifier que la variable aléatoire $X$ suit une loi binomiale dont on précisera les paramètres.
2. Déterminer l’espérance de la variable aléatoire $X$ et l’interpréter dans le contexte de cet exercice.
3. Calculer $P(X = 5)$.
4. Calculer la probabilité que le joueur réussisse au moins six lancers francs.

**Partie B**
On note $p$ la probabilité que le joueur réussisse un lancer franc, où $p$ est un réel tel que
$$0 \leqslant p \leqslant 1$$
On se place dans le cas où le joueur effectue $3$ lancers francs.
On désigne par $Y$ la variable aléatoire qui donne le nombre de lancers francs réussis par ce joueur.

1. Déterminer les valeurs prises par la variable aléatoire $Y$.
2. Exprimer $P(Y=2)$ en fonction de $p$.
3. Donner la loi de probabilité de $Y$.
   Présenter la réponse sous forme de tableau.
4. Montrer que
   $$P(Y \geqslant 2)= -2 p^{3}+3 p^{2}$$
5. On considère la fonction $f$ définie sur l’intervalle $[0 \,;\, 1]$ par
   $$f(x)= -2 x^{3}+3 x^{2}.$$
   a. Étudier le sens de variation de la fonction $f$ sur l’intervalle $[0 \,;\, 1]$ et dresser son tableau de variation en y faisant figurer les valeurs aux bornes de l’intervalle $[0 \,;\, 1]$.
   b. En déduire l’existence d’une unique valeur $\alpha$ dans l’intervalle $[0 \,;\, 1]$ telle que $f(\alpha)= 0{,}9$.
   c. Donner un encadrement d’amplitude $10^{-2}$ de cette valeur $\alpha$.
   d. Interpréter la valeur de $\alpha$ dans le contexte de l’exercice.

::: corrige
**Partie A**

1. On répète $16$ fois, de manière identique et indépendante, une épreuve de Bernoulli dont le succès « le lancer est réussi » a pour probabilité $0{,}492$. $X$ compte les succès : elle suit la loi binomiale de paramètres $n = 16$ et $p = 0{,}492$.
2. $E(X) = 16 \times 0{,}492 = 7{,}872$. Sur un grand nombre de matchs où il tente $16$ lancers francs, le joueur en réussit en moyenne environ $7{,}9$ par match.
3. $P(X = 5) = \dbinom{16}{5} \times 0{,}492^5 \times 0{,}508^{11} \approx 0{,}073$
4. $P(X \geqslant 6) = 1 - P(X \leqslant 5) \approx 0{,}883$

**Partie B**

1. $Y$ peut prendre les valeurs $0$, $1$, $2$ et $3$.
2. $Y$ suit la loi binomiale de paramètres $3$ et $p$ : $P(Y = 2) = \dbinom{3}{2}p^2(1 - p) = 3p^2(1 - p)$.
3. Avec la même formule, on obtient :

   | $k$ | $0$ | $1$ | $2$ | $3$ |
   |:-:|:-:|:-:|:-:|:-:|
   | $P(Y = k)$ | $(1 - p)^3$ | $3p(1 - p)^2$ | $3p^2(1 - p)$ | $p^3$ |

4. $P(Y \geqslant 2) = P(Y = 2) + P(Y = 3) = 3p^2(1 - p) + p^3 = 3p^2 - 3p^3 + p^3 = -2p^3 + 3p^2$
5. a. $f'(x) = -6x^2 + 6x = 6x(1 - x)$. Sur $[0 \,;\, 1]$, $f'(x) \geqslant 0$ et $f'$ ne s’annule qu’en $0$ et en $1$ : $f$ est strictement croissante.
      <figure class="fig"><svg viewBox="0 0 288 132" width="288" height="132" font-family="Inter"><rect x="4" y="4" width="280" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="284.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">0</text><text x="262.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">1</text><text x="92.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="262.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">1</text><line x1="104.4" y1="113.5" x2="246.8" y2="61.5" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="249.6,60.5 242.6,60.0 244.6,65.4" fill="#2F5BFF"/></svg></figure>

   b. $f$ est continue et strictement croissante sur $[0 \,;\, 1]$, $f(0) = 0$ et $f(1) = 1$. Comme $0 < 0{,}9 < 1$, d’après le théorème des valeurs intermédiaires, il existe une unique valeur $\alpha$ dans $[0 \,;\, 1]$ telle que $f(\alpha) = 0{,}9$.
   c. $f(0{,}80) = 0{,}896$ et $f(0{,}81) \approx 0{,}905$, donc $0{,}80 < \alpha < 0{,}81$.
   d. $f(p) = P(Y \geqslant 2)$. Pour avoir une probabilité de $0{,}9$ de réussir au moins deux lancers francs sur trois, le joueur doit réussir chaque lancer avec la probabilité $\alpha$, soit environ $0{,}80$.

*À revoir : chapitre 4 (continuité), chapitre 11 (loi binomiale).*
:::

#### Exercice Un tétraèdre {5 points}
Dans l’espace muni d’un repère orthonormé $(O \,;\, \vec{\imath},\vec{\jmath},\vec{k})$, on considère les points
$$A(1 \,;\, 2 \,;\, 3),\quad B(-1 \,;\, 3 \,;\, 1),\quad C(2 \,;\, 1 \,;\, 6) \quad \text{ et } \quad D(3 \,;\, -2 \,;\, -1).$$

1. a. Montrer que les points $A$, $B$ et $C$ définissent un plan.
   b. Montrer que le vecteur $\vec{n}\begin{pmatrix} 1 \\ 4 \\ 1 \end{pmatrix}$ est normal au plan $(ABC)$.
   c. En déduire une équation cartésienne du plan $(ABC)$.
2. a. Déterminer une équation paramétrique de la droite $(d)$, perpendiculaire au plan $(ABC)$ et passant par le point $D$.
   b. Déterminer les coordonnées du point $H$ qui est le projeté orthogonal du point $D$ sur le plan $(ABC)$.
   c. En déduire que la distance du point $D$ au plan $(ABC)$ est égale à $3\sqrt{2}$.
3. a. Montrer que
      $$\cos\left(\widehat{BAC}\right)=-\dfrac{3\sqrt{11}}{11}$$
   b. En déduire la valeur exacte de $\sin\left(\widehat{BAC}\right)$.
   c. Montrer que l’aire du triangle $ABC$ vaut $\dfrac{3\sqrt{2}}{2}$.
4. Déterminer le volume du tétraèdre $ABCD$.
   On rappelle que le volume $\mathcal{V}$ d’un tétraèdre est donné par la formule suivante :
   $$\mathcal{V}=\dfrac{1}{3}\times\mathcal{B}\times h$$
   où $\mathcal{B}$ est l’aire d’une base et $h$ la hauteur qui lui est associée.

::: corrige
1. a. $\overrightarrow{AB}\begin{pmatrix} -2 \\ 1 \\ -2 \end{pmatrix}$ et $\overrightarrow{AC}\begin{pmatrix} 1 \\ -1 \\ 3 \end{pmatrix}$. $\dfrac{-2}{1} \neq \dfrac{1}{-1}$ : ces vecteurs ne sont pas colinéaires. $A$, $B$ et $C$ ne sont pas alignés, donc ils définissent un plan.
   b. $\vec{n} \cdot \overrightarrow{AB} = -2 + 4 - 2 = 0$ et $\vec{n} \cdot \overrightarrow{AC} = 1 - 4 + 3 = 0$.
      $\vec{n}$ est orthogonal à deux vecteurs non colinéaires du plan $(ABC)$ : il est normal à ce plan.
   c. Une équation est de la forme $x + 4y + z + d = 0$. Avec $A(1 \,;\, 2 \,;\, 3)$, $1 + 8 + 3 + d = 0$, donc $d = -12$.
      Une équation du plan $(ABC)$ est $x + 4y + z - 12 = 0$.
2. a. $(d)$ passe par $D$ et est dirigée par $\vec{n}$ : $\begin{cases} x = 3 + t \\ y = -2 + 4t \\ z = -1 + t \end{cases}$, avec $t \in \mathbb{R}$.
   b. $H$ est le point commun à $(d)$ et au plan $(ABC)$. On remplace dans l’équation du plan :
      $(3 + t) + 4(-2 + 4t) + (-1 + t) - 12 = 0 \iff 18t - 18 = 0 \iff t = 1$
      Donc $H(4 \,;\, 2 \,;\, 0)$.
   c. $\overrightarrow{DH} = \vec{n}$, donc $DH = \sqrt{1 + 16 + 1} = \sqrt{18} = 3\sqrt{2}$. C’est la distance du point $D$ au plan $(ABC)$.
3. a. $\overrightarrow{AB} \cdot \overrightarrow{AC} = -2 - 1 - 6 = -9$, $AB = \sqrt{4 + 1 + 4} = 3$ et $AC = \sqrt{1 + 1 + 9} = \sqrt{11}$.
      $\cos\left(\widehat{BAC}\right) = \dfrac{-9}{3\sqrt{11}} = -\dfrac{3}{\sqrt{11}} = -\dfrac{3\sqrt{11}}{11}$
   b. $\sin^2\left(\widehat{BAC}\right) = 1 - \dfrac{9}{11} = \dfrac{2}{11}$. Un angle géométrique est compris entre $0$ et $\pi$ : son sinus est positif.
      Donc $\sin\left(\widehat{BAC}\right) = \sqrt{\dfrac{2}{11}} = \dfrac{\sqrt{22}}{11}$.
   c. L’aire est $\dfrac{1}{2} \times AB \times AC \times \sin\left(\widehat{BAC}\right) = \dfrac{1}{2} \times 3 \times \sqrt{11} \times \dfrac{\sqrt{2}}{\sqrt{11}} = \dfrac{3\sqrt{2}}{2}$.
4. On prend la base $ABC$ et la hauteur $DH$ : $\mathcal{V} = \dfrac{1}{3} \times \dfrac{3\sqrt{2}}{2} \times 3\sqrt{2} = \dfrac{1}{3} \times 9 = 3$ unités de volume.

*À revoir : chapitre 15 (produit scalaire, distances), chapitre 16 (équations cartésiennes, représentations paramétriques).*
:::

#### Exercice Vrai ou faux {5 points}
Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse en justifiant votre choix.
Une réponse non justifiée ne sera pas prise en compte dans l’évaluation.
Les quatre questions sont indépendantes.

1. On considère la fonction $f$ définie sur $\mathbb{R}$ par
   $$f(x)=\left(-\dfrac{1}{2} x+3\right)^{5}$$
   **Affirmation 1 :** La fonction $f$ est convexe sur $\mathbb{R}$.
2. Une urne contient $32$ jetons numérotés de $1$ à $32$ indiscernables au toucher.
   On tire simultanément $5$ jetons de cette urne.
   On appelle tirage la liste non ordonnée des numéros des cinq jetons tirés.
   **Affirmation 2 :** Le nombre de tirages possibles contenant au moins un multiple de $8$ est égal à $103\,096$.
3. On considère l’arbre de probabilités ci-dessous.

   <figure class="fig"><svg viewBox="0 0 300 164" width="300" height="164" font-family="Inter"><text x="265.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><text x="265.0" y="67.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><line x1="265.0" y1="53.0" x2="274.6" y2="53.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="129.0" y="47.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><text x="265.0" y="107.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><text x="265.0" y="147.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><line x1="265.0" y1="133.0" x2="274.6" y2="133.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="129.0" y="127.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><line x1="129.0" y1="113.0" x2="138.6" y2="113.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="82.0" x2="123.0" y2="42.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="82.0" y="39.0" width="18" height="30" fill="#fff"/><text x="91.0" y="51.0" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">2</text><line x1="85.8" y1="54.0" x2="96.2" y2="54.0" stroke="#2F5BFF" stroke-width="1.1"/><text x="91.0" y="66.5" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">5</text><line x1="14.0" y1="82.0" x2="123.0" y2="122.0" stroke="#0A0F1F" stroke-width="1.5"/><line x1="150.0" y1="42.0" x2="259.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="218.0" y="13.0" width="18" height="30" fill="#fff"/><text x="227.0" y="25.0" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">1</text><line x1="221.8" y1="28.0" x2="232.2" y2="28.0" stroke="#2F5BFF" stroke-width="1.1"/><text x="227.0" y="40.5" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">4</text><line x1="150.0" y1="42.0" x2="259.0" y2="62.0" stroke="#0A0F1F" stroke-width="1.5"/><line x1="150.0" y1="122.0" x2="259.0" y2="102.0" stroke="#0A0F1F" stroke-width="1.5"/><line x1="150.0" y1="122.0" x2="259.0" y2="142.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="218.0" y="121.0" width="18" height="30" fill="#fff"/><text x="227.0" y="133.0" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">7</text><line x1="218.1" y1="136.0" x2="235.9" y2="136.0" stroke="#2F5BFF" stroke-width="1.1"/><text x="227.0" y="148.5" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">10</text></svg></figure>


   **Affirmation 3 :** $P_{B}\left(\overline{A}\right)=\dfrac{9}{50}$.
4. On considère l’équation différentielle
   $$(E) : \quad y' + y =\mathrm{e}^{-x} \cos (x)$$
   où $y$ est une fonction de la variable $x$, dérivable sur $\mathbb{R}$.
   **Affirmation 4 :** La fonction $h$ définie sur $\mathbb{R}$ par $h(x)=\mathrm{e}^{-x} \sin (x)$ est solution de $(E)$ sur $\mathbb{R}$.
   **Affirmation 5 :** Les solutions de $(E)$ sur $\mathbb{R}$ sont les fonctions $k$ définies sur $\mathbb{R}$ par
   $$k(x)=C \mathrm{e}^{-x} \sin (x) \quad \text{où } C \text{ est une constante réelle.}$$

::: corrige
1. **Affirmation 1 : fausse.** $f'(x) = 5 \times \left(-\dfrac{1}{2}\right)\left(-\dfrac{1}{2}x + 3\right)^4 = -\dfrac{5}{2}\left(-\dfrac{1}{2}x + 3\right)^4$, puis :
   $f''(x) = -\dfrac{5}{2} \times 4 \times \left(-\dfrac{1}{2}\right)\left(-\dfrac{1}{2}x + 3\right)^3 = 5\left(-\dfrac{1}{2}x + 3\right)^3$
   Pour $x > 6$, $-\dfrac{1}{2}x + 3 < 0$, donc $f''(x) < 0$ : $f$ n’est pas convexe sur $\mathbb{R}$.
2. **Affirmation 2 : vraie.** Il y a $\dbinom{32}{5} = 201\,376$ tirages en tout. Les multiples de $8$ sont $8$, $16$, $24$ et $32$. Les tirages sans multiple de $8$ se font parmi les $28$ autres jetons : il y en a $\dbinom{28}{5} = 98\,280$.
   Le nombre de tirages avec au moins un multiple de $8$ est $201\,376 - 98\,280 = 103\,096$.
3. **Affirmation 3 : fausse.** $P(A \cap B) = \dfrac{2}{5} \times \dfrac{1}{4} = \dfrac{1}{10}$ et $P\left(\overline{A} \cap B\right) = \dfrac{3}{5} \times \dfrac{3}{10} = \dfrac{9}{50}$.
   D’après la formule des probabilités totales, $P(B) = \dfrac{1}{10} + \dfrac{9}{50} = \dfrac{14}{50}$. Donc $P_B\left(\overline{A}\right) = \dfrac{9}{50} \div \dfrac{14}{50} = \dfrac{9}{14}$.
   Le nombre $\dfrac{9}{50}$ est $P\left(\overline{A} \cap B\right)$.
4. **Affirmation 4 : vraie.** $h'(x) = -\mathrm{e}^{-x}\sin(x) + \mathrm{e}^{-x}\cos(x)$, donc $h'(x) + h(x) = \mathrm{e}^{-x}\cos(x)$.
   **Affirmation 5 : fausse.** Pour $C = 0$, la fonction $k$ est la fonction nulle : $k'(x) + k(x) = 0$, alors que $\mathrm{e}^{-x}\cos(x)$ n’est pas toujours nul. Ce n’est pas une solution de $(E)$.
   Les solutions de $(E)$ sont les fonctions $x \mapsto C\mathrm{e}^{-x} + \mathrm{e}^{-x}\sin(x)$, avec $C$ réel.

*À revoir : chapitre 5 (convexité), chapitre 8 (équations différentielles), chapitre 10 (combinatoire), chapitre 11 (probabilités conditionnelles).*
:::

