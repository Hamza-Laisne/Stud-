---
titre: Amérique du Nord 2026, jour 2
niveau: Bac spécialité
matiere: maths
numero: 4
type: sujet
epreuve: bac
objectifs: Loi binomiale et concentration | Suites et Python | Géométrie dans l’espace | Logarithme et intégration par parties
---

<p class="src">Baccalauréat général, épreuve de spécialité mathématiques, session 2026. Sujet recopié d’après la transcription de l’APMEP.</p>

#### Exercice Le stock de tomates {4 points}
Un supermarché dispose d’un stock de tomates provenant de deux fournisseurs $A$ et $B$.
Il a été constaté que :
- $91$ % du stock de tomates est commercialisable ;
- $60$ % du stock de tomates provient du fournisseur $A$ ;
- parmi les tomates provenant du fournisseur $A$, la proportion de tomates commercialisables est de $95$ %.

On choisit au hasard une tomate dans le stock.
On désigne par :
- $A$ l’évènement « La tomate provient du fournisseur $A$ » ;
- $B$ l’évènement « La tomate provient du fournisseur $B$ » ;
- $C$ l’évènement « La tomate est commercialisable ».

Pour un évènement quelconque $E$, on note $P(E)$ la probabilité de $E$.
**Partie A**

1. Recopier l’arbre ci-dessous en complétant les pointillés.

   <figure class="fig"><svg viewBox="0 0 280 146" width="280" height="146" font-family="Inter"><text x="245.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><text x="245.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><line x1="245.0" y1="47.0" x2="254.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><text x="245.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><text x="245.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><line x1="245.0" y1="115.0" x2="254.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><line x1="14.0" y1="73.0" x2="113.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="58.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="14.0" y1="73.0" x2="113.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="96.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="39.0" x2="239.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="39.0" x2="239.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="107.0" x2="239.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><line x1="140.0" y1="107.0" x2="239.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/></svg></figure>


2. a. Déterminer la probabilité que la tomate choisie soit commercialisable et provienne du fournisseur $A$.
   b. Démontrer que $P_B(C) = 0{,}85$.
   c. La tomate choisie est non commercialisable. Le responsable des achats estime qu’il y a deux fois moins de chance qu’elle provienne du fournisseur $A$ que du fournisseur $B$. A-t-il raison ?

**Partie B**
On rappelle que $9$ % des tomates du stock ne sont pas commercialisables.

1. On prend $15$ tomates dans le stock au hasard et de manière indépendante. On considère que le stock est suffisamment important pour qu’on puisse assimiler ce prélèvement à un tirage aléatoire avec remise.
   On note $X$ la variable aléatoire égale au nombre de tomates non commercialisables dans cet échantillon de $15$ tomates.
   a. On admet que la variable aléatoire $X$ suit une loi binomiale. En préciser les paramètres.
   b. Déterminer la probabilité qu’exactement deux tomates soient non commercialisables.
      *On donnera la valeur arrondie au millième.*
   c. Déterminer la probabilité qu’au plus deux tomates soient non commercialisables.
      *On donnera la valeur arrondie au millième.*
2. On constitue désormais un échantillon de $n$ tomates, toujours dans les mêmes conditions, où $n$ désigne un entier naturel non nul.
   On note $X_n$ la variable aléatoire égale au nombre de tomates non commercialisables et $F_n$ la variable aléatoire égale à la fréquence de tomates non commercialisables dans cet échantillon de $n$ tomates.
   On a donc <span class="hf">$F_n = \dfrac{X_n}{n}$</span>.
   On admet que la variable aléatoire $X_n$ suit la loi binomiale de paramètres $n$ et $0{,}09$.
   a. Calculer l’espérance $E(F_n)$ et exprimer la variance $V(F_n)$ en fonction de $n$.
   b. Démontrer que $P(0{,}04 < F_n < 0{,}14) \geqslant 1 - \dfrac{32{,}76}{n}$.
   c. Le responsable des achats prélève dans le stock un échantillon de $500$ tomates. Il s’aperçoit que $55$ tomates ne sont pas commercialisables.
      Est-ce conforme à ce qu’il pouvait attendre ? Justifier la réponse.

::: corrige
**Partie A**

1. Les données de l’énoncé et leurs compléments à $1$ donnent :

<figure class="fig"><svg viewBox="0 0 280 146" width="280" height="146" font-family="Inter"><text x="245.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><text x="245.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><line x1="245.0" y1="47.0" x2="254.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><text x="245.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><text x="245.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><line x1="245.0" y1="115.0" x2="254.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><line x1="14.0" y1="73.0" x2="113.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="58.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,6</text><line x1="14.0" y1="73.0" x2="113.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="96.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,4</text><line x1="140.0" y1="39.0" x2="239.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,95</text><line x1="140.0" y1="39.0" x2="239.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,05</text><line x1="140.0" y1="107.0" x2="239.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><line x1="140.0" y1="107.0" x2="239.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/></svg></figure>


2. a. $P(A \cap C) = 0{,}6 \times 0{,}95 = 0{,}57$
   b. $P(C) = P(A \cap C) + P(B \cap C)$, donc $P(B \cap C) = 0{,}91 - 0{,}57 = 0{,}34$.
      $P_B(C) = \dfrac{P(B \cap C)}{P(B)} = \dfrac{0{,}34}{0{,}4} = 0{,}85$
   c. $P(\overline{C}) = 1 - 0{,}91 = 0{,}09$ et $P(A \cap \overline{C}) = 0{,}6 \times 0{,}05 = 0{,}03$.
      $P_{\overline{C}}(A) = \dfrac{0{,}03}{0{,}09} = \dfrac{1}{3}$, donc $P_{\overline{C}}(B) = \dfrac{2}{3}$. La première probabilité est la moitié de la seconde : le responsable a raison.

**Partie B**

1. a. $X$ suit la loi binomiale de paramètres $n = 15$ et $p = 0{,}09$.
   b. $P(X = 2) = \dbinom{15}{2} \times 0{,}09^2 \times 0{,}91^{13} \approx 0{,}250$
   c. À la calculatrice, $P(X \leqslant 2) \approx 0{,}853$.
2. a. $E(F_n) = \dfrac{E(X_n)}{n} = \dfrac{0{,}09n}{n} = 0{,}09$ et $V(F_n) = \dfrac{V(X_n)}{n^2} = \dfrac{n \times 0{,}09 \times 0{,}91}{n^2} = \dfrac{0{,}0819}{n}$.
   b. L’évènement $(0{,}04 < F_n < 0{,}14)$ s’écrit $|F_n - 0{,}09| < 0{,}05$. D’après l’inégalité de Bienaymé-Tchebychev :
      $P(|F_n - 0{,}09| \geqslant 0{,}05) \leqslant \dfrac{V(F_n)}{0{,}05^2} = \dfrac{0{,}0819}{0{,}0025n} = \dfrac{32{,}76}{n}$
      Donc $P(0{,}04 < F_n < 0{,}14) \geqslant 1 - \dfrac{32{,}76}{n}$.
   c. Pour $n = 500$, $1 - \dfrac{32{,}76}{500} \approx 0{,}934$ : la fréquence est strictement comprise entre $0{,}04$ et $0{,}14$ avec une probabilité d’au moins $0{,}934$.
      La fréquence observée est $\dfrac{55}{500} = 0{,}11$. Elle est dans cet intervalle : c’est conforme à ce que le responsable pouvait attendre.

*À revoir : chapitre 11 (loi binomiale), chapitre 13 (concentration).*
:::

#### Exercice Une suite et la somme de ses carrés {6 points}
**Partie A : étude du sens de variation d’une fonction**
On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$f(x) = \dfrac{2x}{\sqrt{1 + x^2}}$$

1. Résoudre l’équation $f(x) = x$.
2. a. On admet que la fonction $f$ est dérivable sur $\mathbb{R}$.
      Vérifier que, pour tout réel $x$, on a $f'(x) = \dfrac{2}{(1+x^2)\sqrt{1 + x^2}}$
   b. En déduire le sens de variation de la fonction $f$ sur $\mathbb{R}$.

**Partie B : étude de la convergence d’une suite récurrente**
La suite $(u_n)$ est définie par $u_0 = 1$ et, pour tout entier naturel $n$, $u_{n+1} = f(u_n)$.

1. Démontrer par récurrence que, pour tout entier naturel $n$, on a $1 \leqslant u_n \leqslant u_{n+1} < \sqrt 3$.
2. En déduire que la suite $(u_n)$ converge et déterminer sa limite.
3. Le but de cette question est de retrouver par une autre méthode les résultats de la question **2.** de la **partie B**.
   Pour tout entier naturel $n$, on pose :
   $$v_n = \dfrac{u_n^2}{3 - u_n^2}$$
   On admet que la suite $(v_n)$ est bien définie.
   a. Démontrer que la suite $(v_n)$ est une suite géométrique de raison $4$ dont on précisera le premier terme.
   b. En déduire une expression de $v_n$ en fonction de $n$ puis que $u_n = \sqrt{\dfrac{1{,}5 \times 4^n}{1 + 0{,}5 \times 4^n}}$ pour tout entier naturel $n$.
   c. En déduire la limite de la suite $(u_n)$.

**Partie C : étude de la convergence de la somme de termes**
Pour tout entier naturel $n$ non nul, on pose $S_n = u_0^2 + u_1^2 + \ldots + u_{n-1}^2$.

1. Recopier et compléter le script Python ci-dessous afin que celui-ci permette de lister les $p$ premiers termes de la suite $(S_n)$.

   ```
   from math import *
   def termes(p):
       u = ...
       S = 0
       L = []
       for i in range(p):
           S = ...
           u = ...
           L.append(S)
       return L
   ```

   Remarque : on rappelle qu’en langage Python,
   - la commande `L = []` crée une liste vide ;
   - la commande `L.append(S)` ajoute, à la fin de la liste `L`, l’élément supplémentaire `S`.
2. On rappelle que, pour tout entier naturel $k$, on a $1 \leqslant u_k \leqslant \sqrt 3$.
   Démontrer que, pour tout entier naturel $n$ non nul, on a $n \leqslant S_n \leqslant 3n$.
3. En déduire les limites respectives de $S_n$ et de $\dfrac{S_n}{n^2}$ lorsque $n$ tend vers $+ \infty$.

::: corrige
**Partie A**

1. $f(x) = x \iff x\left(\dfrac{2}{\sqrt{1 + x^2}} - 1\right) = 0 \iff x = 0 \text{ ou } \sqrt{1 + x^2} = 2 \iff x = 0 \text{ ou } x^2 = 3$
   Les solutions sont $-\sqrt{3}$, $0$ et $\sqrt{3}$.
2. a. $f = \dfrac{u}{v}$, avec $u(x) = 2x$, $u'(x) = 2$, $v(x) = \sqrt{1 + x^2}$ et $v'(x) = \dfrac{2x}{2\sqrt{1 + x^2}} = \dfrac{x}{\sqrt{1 + x^2}}$.
      $$f'(x) = \dfrac{2\sqrt{1 + x^2} - \dfrac{2x^2}{\sqrt{1 + x^2}}}{1 + x^2} = \dfrac{2(1 + x^2) - 2x^2}{(1 + x^2)\sqrt{1 + x^2}} = \dfrac{2}{(1 + x^2)\sqrt{1 + x^2}}$$
   b. Pour tout réel $x$, $f'(x) > 0$ : $f$ est strictement croissante sur $\mathbb{R}$.

**Partie B**

1. On note $P(n)$ la propriété « $1 \leqslant u_n \leqslant u_{n+1} < \sqrt{3}$ ».
   **Initialisation.** $u_0 = 1$ et $u_1 = \dfrac{2}{\sqrt{2}} = \sqrt{2}$, donc $1 \leqslant u_0 \leqslant u_1 < \sqrt{3}$ : $P(0)$ est vraie.
   **Hérédité.** On suppose que $1 \leqslant u_n \leqslant u_{n+1} < \sqrt{3}$ pour un entier naturel $n$. Comme $f$ est strictement croissante, $f(1) \leqslant f(u_n) \leqslant f(u_{n+1}) < f(\sqrt{3})$.
   Or $f(1) = \sqrt{2} \geqslant 1$ et $f(\sqrt{3}) = \sqrt{3}$. Donc $1 \leqslant u_{n+1} \leqslant u_{n+2} < \sqrt{3}$ : $P(n + 1)$ est vraie.
   **Conclusion.** Pour tout entier naturel $n$, $1 \leqslant u_n \leqslant u_{n+1} < \sqrt{3}$.
2. $(u_n)$ est croissante et majorée par $\sqrt{3}$ : elle converge vers un réel $\ell$, et $1 \leqslant \ell \leqslant \sqrt{3}$.
   $f$ est continue, donc $f(\ell) = \ell$. D’après la question 1 de la partie A, la seule solution comprise entre $1$ et $\sqrt{3}$ est $\sqrt{3}$ : $\ell = \sqrt{3}$.
3. a. $u_{n+1}^2 = \dfrac{4u_n^2}{1 + u_n^2}$, donc $3 - u_{n+1}^2 = \dfrac{3 + 3u_n^2 - 4u_n^2}{1 + u_n^2} = \dfrac{3 - u_n^2}{1 + u_n^2}$.
      $v_{n+1} = \dfrac{u_{n+1}^2}{3 - u_{n+1}^2} = \dfrac{4u_n^2}{3 - u_n^2} = 4v_n$ : $(v_n)$ est géométrique de raison $4$. Son premier terme est $v_0 = \dfrac{1}{3 - 1} = 0{,}5$.
   b. $v_n = 0{,}5 \times 4^n$. De plus, $v_n(3 - u_n^2) = u_n^2$, donc $3v_n = u_n^2(1 + v_n)$ et $u_n^2 = \dfrac{3v_n}{1 + v_n}$.
      Comme $u_n > 0$, $u_n = \sqrt{\dfrac{3 \times 0{,}5 \times 4^n}{1 + 0{,}5 \times 4^n}} = \sqrt{\dfrac{1{,}5 \times 4^n}{1 + 0{,}5 \times 4^n}}$.
   c. En divisant par $4^n$, $u_n = \sqrt{\dfrac{1{,}5}{\frac{1}{4^n} + 0{,}5}}$. Or $\dfrac{1}{4^n}$ tend vers $0$ : la fraction tend vers $\dfrac{1{,}5}{0{,}5} = 3$.
      La fonction racine carrée est continue en $3$, donc $\lim\limits_{n \to +\infty} u_n = \sqrt{3}$.

**Partie C**

1. On ajoute $u_i^2$ à `S` avant de calculer le terme suivant de la suite.
   ```
   from math import *
   def termes(p):
       u = 1
       S = 0
       L = []
       for i in range(p):
           S = S + u ** 2
           u = 2 * u / sqrt(1 + u ** 2)
           L.append(S)
       return L
   ```
2. Pour tout entier naturel $k$, $1 \leqslant u_k \leqslant \sqrt{3}$, donc $1 \leqslant u_k^2 \leqslant 3$.
   $S_n$ est la somme de $n$ termes tous compris entre $1$ et $3$ : $n \leqslant S_n \leqslant 3n$.
3. $S_n \geqslant n$ et $\lim\limits_{n \to +\infty} n = +\infty$ : par comparaison, $\lim\limits_{n \to +\infty} S_n = +\infty$.
   En divisant par $n^2 > 0$, $\dfrac{1}{n} \leqslant \dfrac{S_n}{n^2} \leqslant \dfrac{3}{n}$. Les deux bornes tendent vers $0$ : d’après le théorème des gendarmes, $\lim\limits_{n \to +\infty} \dfrac{S_n}{n^2} = 0$.

*À revoir : chapitre 1 (récurrence), chapitre 2 (limites de suites), chapitre 4 (continuité), chapitre 5 (dérivation).*
:::

#### Exercice Volume d’un tétraèdre {5 points}
L’espace est muni d’un repère orthonormé $(O \,;\, \vec{\imath},\vec{\jmath},\vec{k})$.
On considère :
- les points $A(4 \,;\, 2 \,;\, 2)$, $B(5 \,;\, -2 \,;\, 3)$ et $C(1 \,;\, 1 \,;\, 1)$ ;
- la droite $\Delta$ dont une représentation paramétrique est donnée par
   $$\begin{cases} x = 1 + 2t\\ y = 1 + t\\ z = 1 + 2t \end{cases} \text{ avec } t \in \mathbb{R}$$
- le plan $\mathcal{P}$ contenant le point $A$ et perpendiculaire à la droite $\Delta$.
1. Vérifier que la droite $\Delta$ contient le point $C(1 \,;\, 1 \,;\, 1)$ mais pas le point $A$.
2. a. Démontrer qu’une équation cartésienne du plan $\mathcal{P}$ est $2x + y + 2z - 14 = 0$.
   b. Vérifier que le plan $\mathcal{P}$ contient le point $B$ mais pas le point $C$.
3. On considère le point $D(3 \,;\, 2 \,;\, 3)$.
   a. Démontrer que le point $D$ est le projeté orthogonal du point $C$ sur le plan $\mathcal{P}$.
   b. Justifier que les points $A$, $B$, $C$ et $D$ ne sont pas coplanaires.
   c. Calculer le produit scalaire $\overrightarrow{AB} \cdot \overrightarrow{AD}$.
   d. Calculer le volume du tétraèdre $ABCD$.
      On rappelle que le volume d’un tétraèdre est donné par $V = \dfrac13 \times B \times h$ où $B$ est l’aire d’une base du tétraèdre et $h$ la hauteur relative à cette base.
4. On appelle $H$ le projeté orthogonal du point $A$ sur la droite $(BC)$.
   a. Vérifier que les coordonnées du point $H$ sont $\left(\dfrac{73}{29} \,;\, \dfrac{-4}{29} \,;\, \dfrac{51}{29}\right)$.
   b. Démontrer que l’aire du triangle $ABC$ est $\dfrac{3\sqrt{22}}{2}$.
   c. En déduire la distance du point $D$ au plan $(ABC)$.

::: corrige
1. Pour $t = 0$, on obtient le point $(1 \,;\, 1 \,;\, 1)$ : $C$ appartient à $\Delta$.
   Si $A$ était sur $\Delta$, on aurait $1 + 2t = 4$, donc $t = 1{,}5$, et $1 + t = 2$, donc $t = 1$ : c’est impossible. $A$ n’appartient pas à $\Delta$.
2. a. $\Delta$ est dirigée par $\vec{u}\begin{pmatrix} 2 \\ 1 \\ 2 \end{pmatrix}$, qui est donc normal à $\mathcal{P}$. Une équation est de la forme $2x + y + 2z + d = 0$.
      Avec $A(4 \,;\, 2 \,;\, 2)$, $8 + 2 + 4 + d = 0$, donc $d = -14$. Une équation est $2x + y + 2z - 14 = 0$.
   b. Pour $B$ : $2 \times 5 - 2 + 2 \times 3 - 14 = 0$, donc $B$ appartient à $\mathcal{P}$.
      Pour $C$ : $2 + 1 + 2 - 14 = -9 \neq 0$, donc $C$ n’appartient pas à $\mathcal{P}$.
3. a. $2 \times 3 + 2 + 2 \times 3 - 14 = 0$, donc $D$ appartient à $\mathcal{P}$. De plus, $\overrightarrow{CD}\begin{pmatrix} 2 \\ 1 \\ 2 \end{pmatrix} = \vec{u}$ est normal à $\mathcal{P}$.
      $D$ est le projeté orthogonal de $C$ sur $\mathcal{P}$.
   b. $\overrightarrow{AB}\begin{pmatrix} 1 \\ -4 \\ 1 \end{pmatrix}$ et $\overrightarrow{AD}\begin{pmatrix} -1 \\ 0 \\ 1 \end{pmatrix}$ ne sont pas colinéaires : $A$, $B$ et $D$ définissent un plan, qui est $\mathcal{P}$.
      $C$ n’appartient pas à $\mathcal{P}$, donc les quatre points ne sont pas coplanaires.
   c. $\overrightarrow{AB} \cdot \overrightarrow{AD} = 1 \times (-1) + (-4) \times 0 + 1 \times 1 = 0$
   d. Le triangle $ABD$ est rectangle en $A$. $AB = \sqrt{1 + 16 + 1} = 3\sqrt{2}$ et $AD = \sqrt{2}$ : son aire est $\dfrac{3\sqrt{2} \times \sqrt{2}}{2} = 3$.
      La hauteur issue de $C$ est $CD = \sqrt{4 + 1 + 4} = 3$. Donc $V = \dfrac{1}{3} \times 3 \times 3 = 3$.
4. a. On note $H'$ le point de coordonnées proposées. $\overrightarrow{BC}\begin{pmatrix} -4 \\ 3 \\ -2 \end{pmatrix}$ et $\overrightarrow{CH'}\left(\dfrac{44}{29} \,;\, -\dfrac{33}{29} \,;\, \dfrac{22}{29}\right)$, donc $\overrightarrow{CH'} = -\dfrac{11}{29}\overrightarrow{BC}$ : $H'$ appartient à $(BC)$.
      $\overrightarrow{AH'}\left(-\dfrac{43}{29} \,;\, -\dfrac{62}{29} \,;\, -\dfrac{7}{29}\right)$, donc $\overrightarrow{AH'} \cdot \overrightarrow{BC} = \dfrac{172 - 186 + 14}{29} = 0$. Donc $H' = H$.
   b. $BC = \sqrt{16 + 9 + 4} = \sqrt{29}$ et $AH = \dfrac{\sqrt{43^2 + 62^2 + 7^2}}{29} = \dfrac{\sqrt{5\,742}}{29} = \sqrt{\dfrac{5\,742}{841}} = \sqrt{\dfrac{198}{29}}$.
      L’aire est $\dfrac{BC \times AH}{2} = \dfrac{1}{2}\sqrt{29 \times \dfrac{198}{29}} = \dfrac{\sqrt{198}}{2} = \dfrac{3\sqrt{22}}{2}$.
   c. On note $d$ la distance de $D$ au plan $(ABC)$. $V = \dfrac{1}{3} \times \dfrac{3\sqrt{22}}{2} \times d = 3$.
      Donc $d = \dfrac{6}{\sqrt{22}} = \dfrac{3\sqrt{22}}{11}$, soit environ $1{,}28$.

*À revoir : chapitre 14 (plans de l’espace), chapitre 15 (orthogonalité et distances), chapitre 16 (équations cartésiennes).*
:::

#### Exercice Une double intégration par parties {5 points}
On considère la fonction $f$ définie sur l’intervalle $]0 \,;\, +\infty[$ par
$$f(x) = x(\ln x)^2.$$
On admet que la fonction $f$ est dérivable sur l’intervalle $]0 \,;\, +\infty[$. On note $f'$ sa fonction dérivée.

1. Déterminer la limite de la fonction $f$ en $+\infty$.
2. Pour tout réel $x > 0$, on pose $g(x) = x\ln x$.
   a. Démontrer que pour tout réel $x > 0$, on a $f(x) = 4\left(g\left(\sqrt x\right)\right)^2$.
   b. En déduire $\lim\limits_{x \to 0} f(x)$.
3. Dans cette question, on étudie les variations de la fonction $f$ sur l’intervalle $]0 \,;\, +\infty[$.
   a. Démontrer que sur l’intervalle $]0 \,;\, +\infty[$, $f'(x) = (\ln x)(2 + \ln x)$.
   b. En déduire les variations de la fonction $f$ sur l’intervalle $]0 \,;\, +\infty[$.
   c. Donner la valeur exacte du maximum de la fonction $f$ sur l’intervalle $]0 \,;\, 1]$.
4. On considère l’équation $f(x) = 2$.
   a. Justifier que, sur l’intervalle $]0 \,;\, +\infty[$, cette équation admet une unique solution.
      On note $\alpha$ cette solution.
   b. Donner un encadrement de $\alpha$ d’amplitude $0{,}1$.
5. Soit $a$ un nombre réel appartenant à l’intervalle $]0 \,;\, 1]$.
   a. Donner une interprétation géométrique de $\int_a^1 f(x) \,\mathrm{d}x$.
   b. À l’aide d’une intégration par parties, justifier que :
      $$\int_a^1 f(x) \,\mathrm{d}x = - \dfrac{a^2}{2}(\ln a)^2 - \int_a^1 x \ln x \,\mathrm{d}x.$$
   c. En utilisant à nouveau une intégration par parties, démontrer que :
      $$\int_a^1 f(x) \,\mathrm{d}x = - \dfrac{a^2}{2}(\ln a)^2 + \dfrac{a^2}{2} \ln a + \dfrac14 - \dfrac{a^2}{4}.$$
   d. Déterminer la limite de $\int_a^1 f(x) \,\mathrm{d}x$ quand $a$ tend vers $0$.

::: corrige
1. $\lim\limits_{x \to +\infty} x = +\infty$ et $\lim\limits_{x \to +\infty} (\ln x)^2 = +\infty$. Par produit, $\lim\limits_{x \to +\infty} f(x) = +\infty$.
2. a. $g(\sqrt{x}) = \sqrt{x}\ln(\sqrt{x}) = \dfrac{1}{2}\sqrt{x}\ln x$, donc $4\big(g(\sqrt{x})\big)^2 = 4 \times \dfrac{1}{4} \times x(\ln x)^2 = f(x)$.
   b. Quand $x$ tend vers $0$, $\sqrt{x}$ tend vers $0$. Par croissances comparées, $\lim\limits_{X \to 0} X\ln X = 0$, donc $g(\sqrt{x})$ tend vers $0$.
      Ainsi, $\lim\limits_{x \to 0} f(x) = 4 \times 0^2 = 0$.
3. a. $f = uv$, avec $u(x) = x$ et $v(x) = (\ln x)^2$. $u'(x) = 1$ et $v'(x) = 2 \times \dfrac{1}{x} \times \ln x$.
      $f'(x) = (\ln x)^2 + x \times \dfrac{2\ln x}{x} = (\ln x)^2 + 2\ln x = (\ln x)(2 + \ln x)$
   b. $\ln x \geqslant 0 \iff x \geqslant 1$ et $2 + \ln x \geqslant 0 \iff x \geqslant \mathrm{e}^{-2}$.
      Le produit est positif sur $]0 \,;\, \mathrm{e}^{-2}]$, négatif sur $[\mathrm{e}^{-2} \,;\, 1]$ et positif sur $[1 \,;\, +\infty[$. $f$ est donc croissante sur $]0 \,;\, \mathrm{e}^{-2}]$, décroissante sur $[\mathrm{e}^{-2} \,;\, 1]$ et croissante sur $[1 \,;\, +\infty[$.
   c. Sur $]0 \,;\, 1]$, le maximum est atteint en $\mathrm{e}^{-2}$ : $f(\mathrm{e}^{-2}) = \mathrm{e}^{-2} \times (-2)^2 = 4\mathrm{e}^{-2}$.
4. a. Sur $]0 \,;\, 1]$, $f(x) \leqslant 4\mathrm{e}^{-2} \approx 0{,}54$ : l’équation $f(x) = 2$ n’y a pas de solution.
      Sur $[1 \,;\, +\infty[$, $f$ est continue et strictement croissante, $f(1) = 0$ et $\lim\limits_{x \to +\infty} f(x) = +\infty$. D’après le théorème des valeurs intermédiaires, l’équation y admet une unique solution.
      Sur $]0 \,;\, +\infty[$, l’équation $f(x) = 2$ a donc une unique solution $\alpha$.
   b. $f(2{,}4) \approx 1{,}84 < 2$ et $f(2{,}5) \approx 2{,}10 > 2$, donc $2{,}4 < \alpha < 2{,}5$.
5. a. Sur $[a \,;\, 1]$, $f$ est positive : l’intégrale est l’aire, en unités d’aire, du domaine délimité par la courbe de $f$, l’axe des abscisses et les droites d’équation $x = a$ et $x = 1$.
   b. On pose $u(x) = (\ln x)^2$ et $v'(x) = x$. Alors $u'(x) = \dfrac{2\ln x}{x}$ et $v(x) = \dfrac{x^2}{2}$.
      $$\int_a^1 f(x)\,\mathrm{d}x = \left[\dfrac{x^2}{2}(\ln x)^2\right]_a^1 - \int_a^1 \dfrac{x^2}{2} \times \dfrac{2\ln x}{x}\,\mathrm{d}x = -\dfrac{a^2}{2}(\ln a)^2 - \int_a^1 x\ln x\,\mathrm{d}x$$
   c. On pose $u(x) = \ln x$ et $v'(x) = x$. Alors $u'(x) = \dfrac{1}{x}$ et $v(x) = \dfrac{x^2}{2}$.
      $$\int_a^1 x\ln x\,\mathrm{d}x = \left[\dfrac{x^2}{2}\ln x\right]_a^1 - \int_a^1 \dfrac{x}{2}\,\mathrm{d}x = -\dfrac{a^2}{2}\ln a - \left[\dfrac{x^2}{4}\right]_a^1 = -\dfrac{a^2}{2}\ln a - \dfrac{1}{4} + \dfrac{a^2}{4}$$
      En remplaçant, $\displaystyle\int_a^1 f(x)\,\mathrm{d}x = -\dfrac{a^2}{2}(\ln a)^2 + \dfrac{a^2}{2}\ln a + \dfrac{1}{4} - \dfrac{a^2}{4}$.
   d. Quand $a$ tend vers $0$, $a^2(\ln a)^2 = (a\ln a)^2$ tend vers $0$, $a^2\ln a = a \times a\ln a$ tend vers $0$ et $a^2$ tend vers $0$.
      L’intégrale tend vers $\dfrac{1}{4}$.

*À revoir : chapitre 3 (limites de fonctions), chapitre 4 (continuité), chapitre 6 (logarithme), chapitre 9 (intégration par parties).*
:::

