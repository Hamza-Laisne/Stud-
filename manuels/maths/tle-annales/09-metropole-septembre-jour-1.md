---
titre: Métropole septembre 2026, jour 1
niveau: Bac spécialité
matiere: maths
numero: 9
type: sujet
epreuve: bac
objectifs: Probabilités et concentration | Suites et Python | Vrai ou faux dans l’espace | Équation différentielle et valeur moyenne
---

<p class="src">Baccalauréat général, épreuve de spécialité mathématiques, session 2026. Sujet recopié d’après la transcription de l’APMEP.</p>

#### Exercice Les délais de livraison {5 points}
Dans cet exercice, les résultats seront arrondis à $10^{-1}$ près.
Les parties A, B et C sont indépendantes les unes des autres et peuvent donc être traitées séparément.
**Partie A**
On s’intéresse au respect des délais de livraison de colis à domicile dans une agglomération. Une étude a permis d’établir que :
- lorsque le livreur est expérimenté, le délai de livraison est respecté pour $95$ % des colis ;
- lorsque le livreur est débutant, le délai de livraison est respecté pour $75$ % des colis.

Dans une entreprise qui emploie ses propres livreurs parmi lesquels $60$ % sont expérimentés et les autres sont débutants, on s’intéresse à une livraison choisie au hasard.
On note :
- $E$ l’évènement : « la livraison est effectuée par un livreur expérimenté » ;
- $R$ l’évènement : « le délai de livraison est respecté ».
1. Calculer $P(E \cap R)$.
   On pourra s’appuyer sur un arbre de probabilité.
2. Justifier que $P(R) = 0{,}87$.
   Interpréter ce résultat dans le contexte de l’exercice.
3. Sachant qu’un colis a été livré en respectant les délais de livraison, quelle est la probabilité qu’il ait été livré par un livreur expérimenté ?

**Partie B**
Dans le but d’améliorer le service livraison, l’entreprise analyse un échantillon de $200$ livraisons prises au hasard parmi celles effectuées par un livreur expérimenté sur une période donnée.
On rappelle que la probabilité qu’un livreur expérimenté respecte les délais de livraison est $95$ %.
On suppose que le nombre de colis est assez important pour que l’on puisse assimiler le choix de cet échantillon à des tirages successifs avec remise.
On note $X$ la variable aléatoire égale au nombre de colis livrés en respectant les délais de livraison parmi les livraisons de cet échantillon.

1. Justifier que la variable aléatoire $X$ suit une loi binomiale dont on précisera les paramètres.
2. L’évènement « tous les colis ont été livrés en respectant les délais de livraison » est-il un évènement impossible ? Justifier.
3. Donner $P(X \geqslant 190)$ puis interpréter ce résultat dans le contexte de l’exercice.

**Partie C**
Deux zones géographiques sont desservies sans que les livraisons dans l’une n’aient d’incidence sur celles dans l’autre :
- en zone $A$, les délais de livraison sont respectés dans $85$ % des cas ;
- en zone $B$, les délais de livraison sont respectés dans $90$ % des cas.

L’entreprise observe $120$ livraisons effectuées en zone $A$ et $80$ livraisons effectuées en zone $B$.
On note :
- $X_A$ la variable aléatoire comptabilisant le nombre de colis livrés respectant les délais de livraison en zone $A$ ;
- $X_B$ la variable aléatoire comptabilisant le nombre de colis livrés respectant les délais de livraison en zone $B$ ;
- $S = X_A + X_B$ la variable aléatoire donnant le nombre total de colis livrés respectant les délais de livraison.

On admet que $X_A$ suit une loi binomiale $\mathcal{B}(120 \,;\, 0{,}85)$ et que $X_B$ suit une loi binomiale $\mathcal{B}(80 \,;\, 0{,}90)$.

1. Calculer l’espérance et la variance des variables $X_A$ et $X_B$.
2. Calculer $E(S)$.
3. Quelle condition permet d’affirmer que $V(S) = 22{,}5$ ?
4. À l’aide d’une inégalité de Bienaymé-Tchebychev, minorer $P(S \in [165 \,;\, 183])$ et interpréter le résultat.

::: corrige
**Partie A**

1. $P(E \cap R) = 0{,}6 \times 0{,}95 = 0{,}57$, soit environ $0{,}6$.
2. $E$ et $\overline{E}$ forment une partition de l’univers. D’après la formule des probabilités totales :
   $P(R) = P(E \cap R) + P(\overline{E} \cap R) = 0{,}57 + 0{,}4 \times 0{,}75 = 0{,}57 + 0{,}3 = 0{,}87$
   Dans cette entreprise, le délai de livraison est respecté pour $87$ % des colis.
3. $P_R(E) = \dfrac{P(E \cap R)}{P(R)} = \dfrac{0{,}57}{0{,}87} \approx 0{,}7$

**Partie B**

1. On répète $200$ fois, de manière identique et indépendante, une épreuve de Bernoulli dont le succès « le délai est respecté » a pour probabilité $0{,}95$. $X$ compte les succès : elle suit la loi binomiale de paramètres $n = 200$ et $p = 0{,}95$.
2. $P(X = 200) = 0{,}95^{200} \approx 0{,}000\,035$. Cette probabilité est très faible, mais elle n’est pas nulle : l’évènement n’est pas impossible.
3. À la calculatrice, $P(X \geqslant 190) \approx 0{,}6$. La probabilité qu’au moins $190$ des $200$ colis soient livrés dans les délais est d’environ $0{,}6$.

**Partie C**

1. $E(X_A) = 120 \times 0{,}85 = 102$ et $V(X_A) = 120 \times 0{,}85 \times 0{,}15 = 15{,}3$.
   $E(X_B) = 80 \times 0{,}9 = 72$ et $V(X_B) = 80 \times 0{,}9 \times 0{,}1 = 7{,}2$.
2. $E(S) = E(X_A) + E(X_B) = 102 + 72 = 174$
3. $V(X_A) + V(X_B) = 15{,}3 + 7{,}2 = 22{,}5$. On a $V(S) = 22{,}5$ si $X_A$ et $X_B$ sont indépendantes. C’est le cas ici, car les livraisons dans une zone n’ont pas d’incidence sur celles dans l’autre.
4. $S$ prend des valeurs entières, donc l’évènement $S \in [165 \,;\, 183]$ s’écrit $|S - 174| < 10$. D’après l’inégalité de Bienaymé-Tchebychev :
   $P(|S - 174| \geqslant 10) \leqslant \dfrac{V(S)}{10^2} = \dfrac{22{,}5}{100} = 0{,}225$, donc $P(S \in [165 \,;\, 183]) \geqslant 1 - 0{,}225 = 0{,}775$, soit environ $0{,}8$.
   La probabilité que le nombre total de colis livrés dans les délais soit compris entre $165$ et $183$ est d’au moins $0{,}775$.

*À revoir : chapitre 11 (loi binomiale), chapitre 12 (sommes de variables aléatoires), chapitre 13 (inégalité de Bienaymé-Tchebychev).*
:::

#### Exercice Une suite homographique {5 points}
**Partie A**
Soit $f$ la fonction définie sur $]-3 \,;\, +\infty[$ par :
$$f(x) = \dfrac{2x}{x + 3}.$$
On admet que $f$ est dérivable sur $]-3 \,;\, +\infty[$.

1. Vérifier, en détaillant les calculs, que pour tout réel $x$ de $]-3 \,;\, +\infty[$, $f'(x) = \dfrac{6}{(x + 3)^2}$.
   En déduire que $f$ est croissante sur $]-3 \,;\, +\infty[$.

Soit $(u_n)$ la suite définie par $u_0 = 1$ et pour tout entier naturel $n$ par $u_{n+1} = f(u_n)$.

2. Démontrer, par récurrence, que pour tout entier $n$, on a : $0 \leqslant u_{n+1} \leqslant u_n \leqslant 1.$
3. En déduire que $(u_n)$ est convergente.

**Partie B**
On admet que pour tout entier naturel $n$, $u_n \ne 0$.
On note $(v_n)$ et $(w_n)$ les suites définies pour tout entier naturel $n$ par :
$$v_n = \dfrac{1}{u_n} \quad \text{ et } \quad w_n = v_n + 1.$$

1. Vérifier que, pour tout entier naturel $n$ : $v_{n+1} = \dfrac32 v_n + \dfrac12$.
2. Démontrer que $(w_n)$ est une suite géométrique dont on précisera les paramètres.
3. En déduire que, pour tout entier naturel $n$,
   $$u_n = \dfrac{1}{2\left(\frac32\right)^n - 1}.$$
4. Déterminer la limite de la suite $(u_n)$.
5. a. Recopier et compléter le script suivant de telle sorte que la fonction `seuil()` renvoie le plus petit entier $n$ tel que $u_n$ soit inférieur ou égal à $10^{-3}$.

   ```
   1  def seuil():
   2      n = 0
   3      u = 1
   4      while ... :
   5          n = n + 1
   6          u = ...
   7      return ...
   ```

   b. Quelle est la valeur renvoyée par la fonction `seuil()` ?

::: corrige
**Partie A**

1. $f'(x) = \dfrac{2(x + 3) - 2x \times 1}{(x + 3)^2} = \dfrac{2x + 6 - 2x}{(x + 3)^2} = \dfrac{6}{(x + 3)^2}$
   Pour tout $x > -3$, $f'(x) > 0$ : $f$ est croissante sur $]-3 \,;\, +\infty[$.
2. On note $P(n)$ la propriété « $0 \leqslant u_{n+1} \leqslant u_n \leqslant 1$ ».
   **Initialisation.** $u_0 = 1$ et $u_1 = \dfrac{2}{4} = 0{,}5$, donc $0 \leqslant u_1 \leqslant u_0 \leqslant 1$ : $P(0)$ est vraie.
   **Hérédité.** On suppose que $0 \leqslant u_{n+1} \leqslant u_n \leqslant 1$ pour un entier naturel $n$. $f$ est croissante sur $[0 \,;\, 1]$, donc $f(0) \leqslant f(u_{n+1}) \leqslant f(u_n) \leqslant f(1)$.
   Or $f(0) = 0$ et $f(1) = 0{,}5 \leqslant 1$. Donc $0 \leqslant u_{n+2} \leqslant u_{n+1} \leqslant 1$ : $P(n + 1)$ est vraie.
   **Conclusion.** Pour tout entier naturel $n$, $0 \leqslant u_{n+1} \leqslant u_n \leqslant 1$.
3. $(u_n)$ est décroissante et minorée par $0$, donc elle est convergente.

**Partie B**

1. $v_{n+1} = \dfrac{1}{u_{n+1}} = \dfrac{u_n + 3}{2u_n} = \dfrac{1}{2} + \dfrac{3}{2} \times \dfrac{1}{u_n} = \dfrac{3}{2}v_n + \dfrac{1}{2}$
2. $w_{n+1} = v_{n+1} + 1 = \dfrac{3}{2}v_n + \dfrac{3}{2} = \dfrac{3}{2}(v_n + 1) = \dfrac{3}{2}w_n$
   $(w_n)$ est géométrique de raison $\dfrac{3}{2}$ et de premier terme $w_0 = \dfrac{1}{u_0} + 1 = 2$.
3. $w_n = 2\left(\dfrac{3}{2}\right)^n$, donc $v_n = w_n - 1 = 2\left(\dfrac{3}{2}\right)^n - 1$ et $u_n = \dfrac{1}{v_n} = \dfrac{1}{2\left(\frac{3}{2}\right)^n - 1}$.
4. $\dfrac{3}{2} > 1$, donc $\left(\dfrac{3}{2}\right)^n$ tend vers $+\infty$ : le dénominateur tend vers $+\infty$ et $\lim\limits_{n \to +\infty} u_n = 0$.
5. a. On continue tant que $u_n > 10^{-3}$.
   ```
   def seuil():
       n = 0
       u = 1
       while u > 10 ** (-3):
           n = n + 1
           u = 2 * u / (u + 3)
       return n
   ```
   b. $u_n \leqslant 10^{-3} \iff 2\left(\dfrac{3}{2}\right)^n - 1 \geqslant 1\,000 \iff \left(\dfrac{3}{2}\right)^n \geqslant 500{,}5 \iff n \geqslant \dfrac{\ln 500{,}5}{\ln 1{,}5}$
      Or $\dfrac{\ln 500{,}5}{\ln 1{,}5} \approx 15{,}3$ : la fonction renvoie $16$.

*À revoir : chapitre 1 (récurrence), chapitre 2 (limites de suites), chapitre 5 (dérivation), chapitre 6 (logarithme).*
:::

#### Exercice Vrai ou faux dans l’espace {4 points}
Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse. Chaque réponse doit être justifiée. Une réponse non justifiée ne rapporte aucun point. Les affirmations sont indépendantes.
Pour toutes les questions, l’espace est muni d’un repère orthonormé.

1. Soit $\vec{u}\begin{pmatrix}1\\0\\2\end{pmatrix}$, $\vec{v}\begin{pmatrix}0\\1\\3\end{pmatrix}$ et $\vec{w}\begin{pmatrix}2\\1\\0\end{pmatrix}$ trois vecteurs de l’espace.
   **Affirmation 1 :** Les vecteurs $\vec{u},\vec{v}$ et $\vec{w}$ forment une base de l’espace.
2. Soit quatre points de l’espace :

   $A(1 \,;\, 2 \,;\, 3)$, $B(2 \,;\, 0 \,;\, 1)$, $C(0 \,;\, 1 \,;\, 2)$ et $D(0 \,;\, 4 \,;\, -1)$.

   On admet que les points $A$, $B$ et $C$ ne sont pas alignés.
   **Affirmation 2 :** La droite $(CD)$ est orthogonale au plan $(ABC)$.
3. Soit $d$ une droite de l’espace dont une représentation paramétrique est :
   $$\begin{cases} x=2t\\ y=-2 + 4t\\ z=- 2 + t \end{cases} \quad \text{ avec } t \in \mathbb{R}$$
   Soit $P_1$ le plan de vecteur normal $\vec{n}\begin{pmatrix}1\\-2\\3\end{pmatrix}$ et passant par $E(1 \,;\, 1 \,;\, -1)$.
   **Affirmation 3 :** L’intersection de la droite $d$ et du plan $P_1$ est le point $M(2 \,;\, 2 \,;\, -1)$.
4. Soit $N(2 \,;\, 0 \,;\, -2)$ et $H(1 \,;\, -2 \,;\, 0)$ deux points de l’espace.
   Soit $P_2$ le plan d’équation cartésienne $x + 2y - 2z + 3 = 0$.
   **Affirmation 4 :** La distance de $N$ au plan $P_2$ est $NH$.

::: corrige
1. **Affirmation 1 : vraie.** $\vec{u}$ et $\vec{v}$ ne sont pas colinéaires. On cherche deux réels $a$ et $b$ tels que $\vec{w} = a\vec{u} + b\vec{v}$.
   Les deux premières coordonnées donnent $a = 2$ et $b = 1$. La troisième donnerait alors $2 \times 2 + 3 \times 1 = 7$, et non $0$ : c’est impossible.
   Les trois vecteurs ne sont pas coplanaires : ils forment une base de l’espace.
2. **Affirmation 2 : vraie.** $\overrightarrow{CD}\begin{pmatrix} 0 \\ 3 \\ -3 \end{pmatrix}$, $\overrightarrow{AB}\begin{pmatrix} 1 \\ -2 \\ -2 \end{pmatrix}$ et $\overrightarrow{AC}\begin{pmatrix} -1 \\ -1 \\ -1 \end{pmatrix}$.
   $\overrightarrow{CD} \cdot \overrightarrow{AB} = 0 - 6 + 6 = 0$ et $\overrightarrow{CD} \cdot \overrightarrow{AC} = 0 - 3 + 3 = 0$.
   $\overrightarrow{CD}$ est orthogonal à deux vecteurs non colinéaires du plan $(ABC)$ : $(CD)$ est orthogonale à ce plan.
3. **Affirmation 3 : fausse.** Une équation de $P_1$ est de la forme $x - 2y + 3z + d = 0$. Avec $E(1 \,;\, 1 \,;\, -1)$, $1 - 2 - 3 + d = 0$, donc $d = 4$.
   Pour $M(2 \,;\, 2 \,;\, -1)$ : $2 - 4 - 3 + 4 = -1 \neq 0$. $M$ n’appartient pas à $P_1$.
4. **Affirmation 4 : vraie.** $1 + 2 \times (-2) - 2 \times 0 + 3 = 0$, donc $H$ appartient à $P_2$.
   $\overrightarrow{NH}\begin{pmatrix} -1 \\ -2 \\ 2 \end{pmatrix}$ est l’opposé du vecteur $\begin{pmatrix} 1 \\ 2 \\ -2 \end{pmatrix}$, normal à $P_2$. $H$ est donc le projeté orthogonal de $N$ sur $P_2$, et la distance de $N$ à $P_2$ est $NH$.

*À revoir : chapitre 14 (bases de l’espace), chapitre 15 (orthogonalité et distances), chapitre 16 (équations cartésiennes).*
:::

#### Exercice Un essai clinique {6 points}
On peut traiter indépendamment les parties A et B.
**Partie A**
On considère l’équation différentielle :
$$(E) :\quad 2 y' + 3y = 8 \mathrm{e}^{- \frac32t}$$
où $y$ est une fonction de la variable $t$, définie et dérivable sur $[0 \,;\, +\infty[$.

1. Résoudre dans l’intervalle $[0 \,;\, +\infty[$ l’équation différentielle
   $$(E') :\quad 2y' +3 y = 0.$$
2. Soit $f$ la fonction dérivable sur $[0 \,;\, +\infty[$, définie par
   $$f(t) = 4t\mathrm{e}^{- \frac32t}.$$
   On admet que cette fonction $f$ est une solution de l’équation différentielle $(E)$.
   On considère une fonction $g$ définie et dérivable sur $[0 \,;\, +\infty[$.
   Démontrer que : « $g$ est solution de $(E)$ » est équivalent à « $g - f$ est solution de $(E')$ ».
3. En déduire toutes les solutions de l’équation différentielle $(E)$.
4. Déterminer toutes les solutions de $(E)$ qui s’annulent en $0$.

**Partie B**
Un essai clinique est réalisé auprès de plusieurs patients volontaires afin de valider ou non l’efficacité d’un médicament.
On demande au patient d’avaler le médicament sous la forme d’un comprimé de $1$ mg puis on étudie la quantité de ce médicament présente dans le sang au cours du temps.
La quantité de ce médicament en fonction du temps écoulé après la prise du comprimé, en mg, est modélisée par la fonction $f$ dérivable sur $[0 \,;\, +\infty[$, définie par :
$$f(t) = 4t\mathrm{e}^{- \frac32t}, \quad t \text{ étant exprimé en heures}.$$

1. Déterminer $\lim\limits_{t \to +\infty} f(t)$.
   Interpréter ce résultat dans le contexte de l’exercice.
2. a. Vérifier en détaillant les calculs que pour tout réel $t$ positif, $f'(t) = (4 - 6t)\mathrm{e}^{- \frac32t}$.
   b. Étudier le signe de la dérivée et en déduire le tableau de variations de la fonction $f$ sur $[0 \,;\, +\infty[$.
   c. Au bout de combien de temps la quantité de ce médicament présente dans le sang est-elle maximale ?
3. Démontrer que l’équation $f(t) = 0{,}5$ admet une unique solution sur $[1 \,;\, 3]$.
   Donner un encadrement de cette solution, notée $\alpha$, à $10^{-2}$ près.
4. L’essai clinique sera validé si les deux conditions suivantes sont vérifiées :
   - Condition $1$ : $50$ % de la quantité du médicament est éliminée de l’organisme au plus tard $2$ heures après la prise du comprimé.
   - Condition $2$ : la quantité moyenne du médicament présente dans le corps du patient entre $1$ heure et $3$ heures après la prise du comprimé est inférieure à $0{,}40$ mg.

   La condition $1$ est-elle réalisée ?
   La condition $2$ est-elle réalisée ?

::: corrige
**Partie A**

1. $(E')$ s’écrit $y' = -\dfrac{3}{2}y$. Ses solutions sont les fonctions $t \mapsto C\mathrm{e}^{-\frac{3}{2}t}$, où $C$ est un réel.
2. $f$ est solution de $(E)$, donc $2f' + 3f = 8\mathrm{e}^{-\frac{3}{2}t}$. On a les équivalences suivantes :
   $g$ est solution de $(E) \iff 2g' + 3g = 8\mathrm{e}^{-\frac{3}{2}t} \iff 2g' + 3g = 2f' + 3f$
   $\iff 2(g - f)' + 3(g - f) = 0 \iff g - f$ est solution de $(E')$.
3. $g$ est solution de $(E)$ si, et seulement si, $g(t) - f(t) = C\mathrm{e}^{-\frac{3}{2}t}$. Les solutions de $(E)$ sont les fonctions $t \mapsto (4t + C)\mathrm{e}^{-\frac{3}{2}t}$, où $C$ est un réel.
4. En $0$, une telle solution vaut $C$. Elle s’annule en $0$ si, et seulement si, $C = 0$ : la seule solution est $f$.

**Partie B**

1. $f(t) = \dfrac{8}{3} \times \dfrac{3}{2}t \times \mathrm{e}^{-\frac{3}{2}t}$. On pose $X = \dfrac{3}{2}t$ : par croissances comparées, $X\mathrm{e}^{-X}$ tend vers $0$ quand $X$ tend vers $+\infty$. Donc $\lim\limits_{t \to +\infty} f(t) = 0$.
   À long terme, le médicament disparaît presque entièrement du sang.
2. a. $f'(t) = 4\mathrm{e}^{-\frac{3}{2}t} + 4t \times \left(-\dfrac{3}{2}\right)\mathrm{e}^{-\frac{3}{2}t} = (4 - 6t)\mathrm{e}^{-\frac{3}{2}t}$
   b. $\mathrm{e}^{-\frac{3}{2}t} > 0$ : $f'(t)$ est du signe de $4 - 6t$, positif jusqu’à $\dfrac{2}{3}$, puis négatif. $f(0) = 0$ et $f\left(\dfrac{2}{3}\right) = \dfrac{8}{3}\mathrm{e}^{-1} = \dfrac{8}{3\mathrm{e}}$.
      <figure class="fig"><svg viewBox="0 0 378 132" width="378" height="132" font-family="Inter"><rect x="4" y="4" width="370" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="374.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">0</text><text x="222.0" y="18.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">2</text><line x1="216.8" y1="21.0" x2="227.2" y2="21.0" stroke="#0A0F1F" stroke-width="1.1"/><text x="222.0" y="33.5" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="500">3</text><text x="352.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><text x="92.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><text x="222.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">8/(3e)</text><text x="352.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><line x1="104.2" y1="112.2" x2="188.6" y2="71.9" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="191.3,70.6 184.3,70.8 186.7,76.0" fill="#2F5BFF"/><line x1="252.7" y1="70.6" x2="337.1" y2="110.9" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="339.8,112.2 335.2,106.8 332.8,112.0" fill="#2F5BFF"/></svg></figure>

   c. La quantité est maximale au bout de $\dfrac{2}{3}$ d’heure, soit $40$ minutes.
3. Sur $[1 \,;\, 3]$, $f$ est continue et strictement décroissante. $f(1) = 4\mathrm{e}^{-1{,}5} \approx 0{,}89$ et $f(3) = 12\mathrm{e}^{-4{,}5} \approx 0{,}13$. Comme $f(3) < 0{,}5 < f(1)$, d’après le théorème des valeurs intermédiaires, l’équation $f(t) = 0{,}5$ admet une unique solution $\alpha$ sur $[1 \,;\, 3]$.
   À la calculatrice, $f(1{,}76) \approx 0{,}502$ et $f(1{,}77) \approx 0{,}498$, donc $1{,}76 < \alpha < 1{,}77$.
4. **Condition 1.** Le comprimé contient $1$ mg : la moitié est éliminée quand il reste au plus $0{,}5$ mg. $f(2) = 8\mathrm{e}^{-3} \approx 0{,}40 \leqslant 0{,}5$ : la condition est réalisée.
   **Condition 2.** La quantité moyenne est $m = \dfrac{1}{3 - 1}\displaystyle\int_1^3 4t\mathrm{e}^{-\frac{3}{2}t}\,\mathrm{d}t$. On intègre par parties, avec $u(t) = 4t$ et $v'(t) = \mathrm{e}^{-\frac{3}{2}t}$, donc $u'(t) = 4$ et $v(t) = -\dfrac{2}{3}\mathrm{e}^{-\frac{3}{2}t}$.
   $$\int_1^3 f(t)\,\mathrm{d}t = \left[-\dfrac{8}{3}t\mathrm{e}^{-\frac{3}{2}t}\right]_1^3 + \dfrac{8}{3}\int_1^3 \mathrm{e}^{-\frac{3}{2}t}\,\mathrm{d}t = \left[-\dfrac{8}{3}t\mathrm{e}^{-\frac{3}{2}t} - \dfrac{16}{9}\mathrm{e}^{-\frac{3}{2}t}\right]_1^3$$
   $$\int_1^3 f(t)\,\mathrm{d}t = \dfrac{40}{9}\mathrm{e}^{-1{,}5} - \dfrac{88}{9}\mathrm{e}^{-4{,}5} \approx 0{,}883$$
   Donc $m \approx 0{,}44$ mg, ce qui dépasse $0{,}40$ mg : la condition 2 n’est pas réalisée. L’essai clinique n’est pas validé.

*À revoir : chapitre 4 (continuité), chapitre 5 (dérivation), chapitre 8 (équations différentielles), chapitre 9 (valeur moyenne, intégration par parties).*
:::

