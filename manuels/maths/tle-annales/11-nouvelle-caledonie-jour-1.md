---
titre: Nouvelle-Calédonie 2026, jour 1
niveau: Bac spécialité
matiere: maths
numero: 11
type: sujet
epreuve: bac
objectifs: Plan médiateur et droites | Dénombrement et probabilités | Vrai ou faux | Logarithme, convexité et aire
---

<p class="src">Baccalauréat général, épreuve de spécialité mathématiques, session 2026. Sujet recopié d’après la transcription de l’APMEP.</p>

#### Exercice Un plan et deux droites {4 points}
Dans l’espace muni d’un repère orthonormé, on considère les points
$$A(-3 \,;\, 0 \,;\, -1),\qquad B(2 \,;\, 2 \,;\, 0),\qquad C\left(-1 \,;\, \dfrac{1}{2} \,;\, 3\right)\quad\text{ et }\quad D(-6 \,;\, 0 \,;\, -1).$$
On note $I$ le milieu du segment $[AB]$.
On note $\mathcal{P}$ le plan orthogonal à la droite $(AB)$ passant par le point $I$.

1. a. Montrer que le point $I$ a pour coordonnées $\left(-\dfrac{1}{2} \,;\, 1 \,;\, -\dfrac{1}{2}\right)$.
   b. Montrer que le plan $\mathcal{P}$ admet pour équation $5x + 2y+ z+ 1 = 0$.
   c. Les points $C$ et $D$ appartiennent-ils au plan $\mathcal{P}$ ? Justifier.
2. a. Donner une représentation paramétrique de la droite $\Delta$ passant par le point $D$ et orthogonale au plan $\mathcal{P}$.
   b. On note $H$ le projeté orthogonal du point $D$ sur le plan $\mathcal{P}$.
      Déterminer les coordonnées du point $H$.
   c. Calculer la distance du point $D$ au plan $\mathcal{P}$.
3. On admet qu’une représentation paramétrique de la droite $(CI)$ est
   $$\begin{cases} x = -1+t\\ y = \dfrac{1}{2}+t\\ z = 3-7t \end{cases} \quad (t \in \mathbb{R}).$$
   On considère la droite $(d)$ dont une représentation paramétrique est
   $$\begin{cases} x = -1+5s\\ y = 2-12s\\ z = -s \end{cases} \quad (s \in \mathbb{R}).$$
   Montrer que les droites $(d)$ et $(CI)$ se coupent orthogonalement.

::: corrige
1. a. $\left(\dfrac{-3 + 2}{2} \,;\, \dfrac{0 + 2}{2} \,;\, \dfrac{-1 + 0}{2}\right)$ donne bien $I\left(-\dfrac{1}{2} \,;\, 1 \,;\, -\dfrac{1}{2}\right)$.
   b. $\overrightarrow{AB}\begin{pmatrix} 5 \\ 2 \\ 1 \end{pmatrix}$ est normal à $\mathcal{P}$ : une équation est de la forme $5x + 2y + z + d = 0$.
      Avec $I$, $-\dfrac{5}{2} + 2 - \dfrac{1}{2} + d = 0$, donc $d = 1$. Une équation est $5x + 2y + z + 1 = 0$.
   c. Pour $C$ : $5 \times (-1) + 2 \times \dfrac{1}{2} + 3 + 1 = 0$, donc $C$ appartient à $\mathcal{P}$.
      Pour $D$ : $5 \times (-6) + 0 - 1 + 1 = -30 \neq 0$, donc $D$ n’appartient pas à $\mathcal{P}$.
2. a. $\Delta$ est dirigée par le vecteur $\begin{pmatrix} 5 \\ 2 \\ 1 \end{pmatrix}$, normal à $\mathcal{P}$, et passe par $D(-6 \,;\, 0 \,;\, -1)$ :
      $\begin{cases} x = -6 + 5t \\ y = 2t \\ z = -1 + t \end{cases}$, avec $t \in \mathbb{R}$.
   b. $H$ est le point d’intersection de $\Delta$ et de $\mathcal{P}$ : $5(-6 + 5t) + 2 \times 2t + (-1 + t) + 1 = 0$, soit $30t - 30 = 0$ et $t = 1$.
      Donc $H(-1 \,;\, 2 \,;\, 0)$.
   c. $\overrightarrow{DH}\begin{pmatrix} 5 \\ 2 \\ 1 \end{pmatrix}$, donc $DH = \sqrt{25 + 4 + 1} = \sqrt{30}$. La distance de $D$ à $\mathcal{P}$ est $\sqrt{30}$.
3. $(CI)$ est dirigée par $\vec{u}\begin{pmatrix} 1 \\ 1 \\ -7 \end{pmatrix}$ et $(d)$ par $\vec{v}\begin{pmatrix} 5 \\ -12 \\ -1 \end{pmatrix}$. $\vec{u} \cdot \vec{v} = 5 - 12 + 7 = 0$ : les droites sont orthogonales.
   Il reste à montrer qu’elles ont un point commun. $-1 + t = -1 + 5s$ donne $t = 5s$. Alors $\dfrac{1}{2} + 5s = 2 - 12s$, donc $17s = \dfrac{3}{2}$, $s = \dfrac{3}{34}$ et $t = \dfrac{15}{34}$.
   On vérifie la troisième coordonnée : $3 - 7 \times \dfrac{15}{34} = \dfrac{102 - 105}{34} = -\dfrac{3}{34}$, qui est bien égal à $-s$.
   Les droites $(d)$ et $(CI)$ se coupent orthogonalement.

*À revoir : chapitre 15 (orthogonalité et distances), chapitre 16 (représentations paramétriques et équations cartésiennes).*
:::

#### Exercice La fête du village {6 points}
*Les trois parties peuvent être traitées de façon indépendante.*

Un village organise une fête.
**Partie A**
Les organisateurs de la fête recherchent $3$ personnes pour tenir la buvette.
$15$ villageois se portent volontaires pour cette mission.

1. Combien existe-t-il de manières de choisir les $3$ personnes qui tiendront la buvette parmi les $15$ villageois volontaires ?
2. Parmi les $15$ villageois volontaires, il y a $5$ hommes et $10$ femmes.
   Les organisateurs souhaitent à présent que parmi les $3$ personnes qui tiendront la buvette, il y ait $1$ homme et $2$ femmes.
   En respectant le souhait des organisateurs, combien existe-t-il de manières de choisir les $3$ personnes qui tiendront la buvette parmi les $15$ villageois volontaires ?

**Partie B**
Les participants à la fête peuvent habiter le village ou non, consommer une boisson ou non.
On dispose des informations suivantes :
- $20$ % des participants à la fête habitent le village. Parmi eux, les trois quarts ont consommé une boisson ;
- la moitié des participants ont consommé une boisson.

On choisit au hasard un participant à la fête et on note les évènements suivants :
- $V$ : « le participant habite le village » ;
- $B$ : « le participant consomme une boisson ».
1. L’arbre pondéré ci-dessous représente la situation.
   Recopier cet arbre et compléter les pointillés.

   <figure class="fig"><svg viewBox="0 0 280 146" width="280" height="146" font-family="Inter"><text x="245.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><text x="245.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><line x1="245.0" y1="47.0" x2="254.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">V</text><text x="245.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><text x="245.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><line x1="245.0" y1="115.0" x2="254.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">V</text><line x1="119.0" y1="98.0" x2="128.6" y2="98.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="73.0" x2="113.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="58.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="14.0" y1="73.0" x2="113.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="96.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="39.0" x2="239.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="39.0" x2="239.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="107.0" x2="239.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><line x1="140.0" y1="107.0" x2="239.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/></svg></figure>


2. Déterminer la probabilité que le participant habite le village et consomme une boisson.
3. On note $P_{\overline{V}}(B)$ la probabilité que le participant consomme une boisson sachant qu’il n’habite pas le village.
   Montrer que $P_{\overline{V}}(B)=\dfrac{7}{16}$.

**Partie C**

1. Le *jeu de l’anneau* consiste à lancer $5$ fois un anneau en direction d’un piquet. À chaque fois que l’anneau tombe sur le piquet, on dit que le lancer est *réussi*.
   On suppose que la probabilité qu’un lancer donné soit réussi est égale à $0{,}2$ et que les lancers sont indépendants les uns des autres.

   On note $N$ la variable aléatoire qui compte le nombre de lancers réussis.
   a. Donner la loi suivie par la variable aléatoire $N$ et donner ses paramètres.
   b. Déterminer la probabilité $P(N = 3)$ en écrivant la formule qui permet d’obtenir le résultat.
   c. Lorsque le lancer est réussi, le joueur marque $10$ points, lorsqu’il est manqué, le joueur ne marque aucun point.
      On note $X$ la variable aléatoire qui compte le nombre de points marqués par le joueur sur l’ensemble des $5$ lancers.
      Montrer que l’espérance et la variance de la variable aléatoire $X$ sont $E(X)=10$ et $V(X)=80$.
2. Le *jeu des quatre dés* consiste à lancer quatre dés équilibrés à six faces numérotées de $1$ à $6$. Le nombre de points marqués par le joueur est égal à la somme des chiffres affichés par les dés. Ainsi, si tous les dés affichent la face « $4$ », le joueur marque $16$ points.

   On note $Y$ la variable aléatoire qui compte le nombre de points marqués par le joueur pour ce jeu.
   Déterminer la probabilité $P(Y = 24)$.
3. On admet que l’espérance et la variance de la variable aléatoire $Y$ sont
   $$E(Y) = 14\quad \text{ et } \quad V(Y) = \dfrac{35}{3}.$$
   Un joueur joue successivement au *jeu de l’anneau* puis au *jeu des quatre dés*. Si, sur l’ensemble des deux jeux, le joueur marque au moins $44$ points, il gagne une peluche.
   En appliquant l’inégalité de Bienaymé-Tchebychev, démontrer que la probabilité que le joueur gagne une peluche est inférieure ou égale à $0{,}25$.

::: corrige
**Partie A**

1. On choisit $3$ personnes parmi $15$, sans ordre : $\dbinom{15}{3} = \dfrac{15 \times 14 \times 13}{3 \times 2 \times 1} = 455$ manières.
2. On choisit $1$ homme parmi $5$, puis $2$ femmes parmi $10$ : $\dbinom{5}{1} \times \dbinom{10}{2} = 5 \times 45 = 225$ manières.

**Partie B**

1. Les trois quarts des habitants du village ont consommé une boisson : $P_V(B) = 0{,}75$.

<figure class="fig"><svg viewBox="0 0 280 146" width="280" height="146" font-family="Inter"><text x="245.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><text x="245.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><line x1="245.0" y1="47.0" x2="254.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">V</text><text x="245.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><text x="245.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><line x1="245.0" y1="115.0" x2="254.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">V</text><line x1="119.0" y1="98.0" x2="128.6" y2="98.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="73.0" x2="113.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="58.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,2</text><line x1="14.0" y1="73.0" x2="113.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="96.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,8</text><line x1="140.0" y1="39.0" x2="239.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,75</text><line x1="140.0" y1="39.0" x2="239.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,25</text><line x1="140.0" y1="107.0" x2="239.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><line x1="140.0" y1="107.0" x2="239.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/></svg></figure>


2. $P(V \cap B) = 0{,}2 \times 0{,}75 = 0{,}15$
3. $P(B) = P(V \cap B) + P(\overline{V} \cap B)$, donc $P(\overline{V} \cap B) = 0{,}5 - 0{,}15 = 0{,}35$.
   $P_{\overline{V}}(B) = \dfrac{P(\overline{V} \cap B)}{P(\overline{V})} = \dfrac{0{,}35}{0{,}8} = \dfrac{35}{80} = \dfrac{7}{16}$

**Partie C**

1. a. On répète $5$ fois, de manière identique et indépendante, une épreuve de Bernoulli de probabilité de succès $0{,}2$. $N$ suit la loi binomiale de paramètres $5$ et $0{,}2$.
   b. $P(N = 3) = \dbinom{5}{3} \times 0{,}2^3 \times 0{,}8^2 = 10 \times 0{,}008 \times 0{,}64 = 0{,}0512$
   c. $X = 10N$. Or $E(N) = 5 \times 0{,}2 = 1$ et $V(N) = 5 \times 0{,}2 \times 0{,}8 = 0{,}8$.
      Donc $E(X) = 10 \times 1 = 10$ et $V(X) = 10^2 \times 0{,}8 = 80$.
2. $Y = 24$ uniquement si les quatre dés affichent $6$. Les dés sont indépendants : $P(Y = 24) = \left(\dfrac{1}{6}\right)^4 = \dfrac{1}{1\,296}$.
3. On note $T = X + Y$ le total des points. $E(T) = 10 + 14 = 24$. Les deux jeux sont indépendants, donc $V(T) = 80 + \dfrac{35}{3} = \dfrac{275}{3}$.
   Si $T \geqslant 44$, alors $T - 24 \geqslant 20$, donc $|T - 24| \geqslant 20$. D’après l’inégalité de Bienaymé-Tchebychev :
   $P(T \geqslant 44) \leqslant P(|T - 24| \geqslant 20) \leqslant \dfrac{V(T)}{20^2} = \dfrac{275}{1\,200} \approx 0{,}23$
   La probabilité que le joueur gagne une peluche est bien inférieure ou égale à $0{,}25$.

*À revoir : chapitre 10 (combinatoire), chapitre 11 (loi binomiale), chapitre 12 (sommes de variables aléatoires), chapitre 13 (concentration).*
:::

#### Exercice Vrai ou faux {4 points}
*Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse. Justifier chaque réponse. Une réponse non justifiée ne rapporte aucun point.*

Les quatre questions sont indépendantes.

1. On considère l’équation différentielle
   $$(E)\qquad y'- y = 0.$$
   On note $f$ la fonction solution de l’équation différentielle $(E)$ telle que $f(1) = 1$.
   **Affirmation :** $f(0)=\mathrm{e}^{-1}$.
2. On considère la suite $(S_n)$ définie pour tout entier naturel $n$ non nul par
   $$S_n=\dfrac{1}{2}+\left(\dfrac{1}{2}\right)^2+\left(\dfrac{1}{2}\right)^3+\cdots+\left(\dfrac{1}{2}\right)^n.$$
   **Affirmation :** La suite $(S_n)$ diverge.
3. On considère la suite $(u_n)$ définie pour tout entier naturel $n$, par
   $$u_n=\dfrac{n+\cos n}{n+1}.$$
   **Affirmation :** La suite $(u_n)$ converge vers $1$.
4. On considère la suite $(v_n)$ définie par $v_0=6$ et, pour tout entier naturel $n$, par
   $$v_{n+1}=4v_n-6.$$
   **Affirmation :** Pour tout entier naturel $n$, on a $v_n = 2 + 4^{n+1}$.

::: corrige
1. **Affirmation vraie.** Les solutions de $(E)$ sont les fonctions $x \mapsto C\mathrm{e}^x$, où $C$ est un réel. $f(1) = 1$ donne $C\mathrm{e} = 1$, donc $C = \mathrm{e}^{-1}$ et $f(0) = C = \mathrm{e}^{-1}$.
2. **Affirmation fausse.** $S_n$ est la somme de $n$ termes consécutifs d’une suite géométrique de raison $\dfrac{1}{2}$, dont le premier est $\dfrac{1}{2}$ :
   $S_n = \dfrac{1}{2} \times \dfrac{1 - \left(\frac{1}{2}\right)^n}{1 - \frac{1}{2}} = 1 - \left(\dfrac{1}{2}\right)^n$. Donc $(S_n)$ converge vers $1$.
3. **Affirmation vraie.** $-1 \leqslant \cos n \leqslant 1$, donc $\dfrac{n - 1}{n + 1} \leqslant u_n \leqslant \dfrac{n + 1}{n + 1} = 1$.
   $\dfrac{n - 1}{n + 1} = \dfrac{1 - \frac{1}{n}}{1 + \frac{1}{n}}$ tend vers $1$. D’après le théorème des gendarmes, $(u_n)$ converge vers $1$.
4. **Affirmation vraie.** On le démontre par récurrence.
   **Initialisation.** $2 + 4^{0+1} = 6 = v_0$ : la propriété est vraie au rang $0$.
   **Hérédité.** On suppose que $v_n = 2 + 4^{n+1}$ pour un entier naturel $n$. Alors $v_{n+1} = 4\left(2 + 4^{n+1}\right) - 6 = 8 + 4^{n+2} - 6 = 2 + 4^{n+2}$ : la propriété est vraie au rang $n + 1$.
   **Conclusion.** Pour tout entier naturel $n$, $v_n = 2 + 4^{n+1}$.

*À revoir : chapitre 1 (récurrence), chapitre 2 (limites de suites), chapitre 8 (équations différentielles).*
:::

#### Exercice Une aire entre une courbe et sa tangente {6 points}
On considère la fonction $f$ définie sur l’intervalle $]0 \,;\, +\infty[$ par
$$f(x) = 1 + \dfrac{\ln(x)}{x}.$$
On admet que la fonction $f$ est deux fois dérivable sur l’intervalle $]0 \,;\, +\infty[$.
On note $f'$ sa fonction dérivée et $f''$ sa fonction dérivée seconde.
On note $\mathcal{C}_f$ la courbe de la fonction $f$ dans un repère orthonormé.
**Partie A**

1. a. Calculer la valeur exacte de $f(1)$ et de $f(\mathrm{e})$.
   b. Déterminer la limite de la fonction $f$ en $0$.
   c. Justifier que la courbe $\mathcal{C}_f$ admet une asymptote horizontale dont on donnera une équation.
2. a. Montrer que, pour tout réel $x$ de l’intervalle $]0 \,;\, +\infty[$, on a
      $$f'(x)=\dfrac{1-\ln(x)}{x^2}.$$
   b. Dresser le tableau de variations de la fonction $f$ sur l’intervalle $]0 \,;\, +\infty[$.
3. a. Montrer que, pour tout réel $x$ de l’intervalle $]0 \,;\, +\infty[$ on a
      $$f''(x)=\dfrac{2\ln(x)-3}{x^3}.$$
      En déduire que, sur l’intervalle $]0 \,;\, 2]$, la fonction $f$ est concave.
   b. On note $T$ la tangente à la courbe $\mathcal{C}_f$ au point d’abscisse $1$.
      Montrer qu’une équation de la tangente $T$ est $y = x$.
   c. En déduire que, pour tout réel $x$ de l’intervalle $]0 \,;\, 2]$, on a $f(x)\leqslant x$.

**Partie B**
On note $\mathcal{A}$ l’aire, en unités d’aire, de la surface située entre la droite $\Delta$ d’équation $y = x$, la courbe $\mathcal{C}_f$, et les droites d’équation $x = 1$ et $x = 2$.
La figure ci-dessous représente la situation.

<figure class="fig"><svg viewBox="0 0 308 288" width="308" height="288" font-family="Inter"><line x1="38.0" y1="12.0" x2="38.0" y2="264.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="122.0" y1="12.0" x2="122.0" y2="264.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="206.0" y1="12.0" x2="206.0" y2="264.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="290.0" y1="12.0" x2="290.0" y2="264.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="264.0" x2="290.0" y2="264.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="180.0" x2="290.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="96.0" x2="290.0" y2="96.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="290.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="264.0" x2="299.0" y2="264.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="264.0" x2="38.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M294.0 260.0L300.0 264.0L294.0 268.0M34.0 8.0L38.0 2.0L42.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="122.0,180.0 123.0,179.0 124.1,177.9 125.2,176.8 126.2,175.8 127.2,174.8 128.3,173.7 129.3,172.7 130.4,171.6 131.4,170.5 132.5,169.5 133.6,168.5 134.6,167.4 135.7,166.3 136.7,165.3 137.8,164.2 138.8,163.2 139.8,162.2 140.9,161.1 141.9,160.0 143.0,159.0 144.1,158.0 145.1,156.9 146.2,155.8 147.2,154.8 148.2,153.8 149.3,152.7 150.3,151.7 151.4,150.6 152.4,149.5 153.5,148.5 154.6,147.5 155.6,146.4 156.7,145.3 157.7,144.3 158.8,143.2 159.8,142.2 160.8,141.2 161.9,140.1 162.9,139.1 164.0,138.0 165.1,136.9 166.1,135.9 167.2,134.8 168.2,133.8 169.2,132.8 170.3,131.7 171.3,130.7 172.4,129.6 173.5,128.6 174.5,127.5 175.5,126.5 176.6,125.4 177.7,124.3 178.7,123.3 179.8,122.2 180.8,121.2 181.8,120.2 182.9,119.1 184.0,118.0 185.0,117.0 186.0,116.0 187.1,114.9 188.2,113.8 189.2,112.8 190.2,111.8 191.3,110.7 192.3,109.7 193.4,108.6 194.5,107.5 195.5,106.5 196.5,105.5 197.6,104.4 198.7,103.3 199.7,102.3 200.8,101.2 201.8,100.2 202.8,99.2 203.9,98.1 205.0,97.0 206.0,96.0 206.0,150.9 205.0,151.0 203.9,151.1 202.8,151.1 201.8,151.2 200.8,151.3 199.7,151.4 198.7,151.5 197.6,151.6 196.5,151.7 195.5,151.8 194.5,152.0 193.4,152.1 192.3,152.2 191.3,152.3 190.2,152.4 189.2,152.6 188.2,152.7 187.1,152.8 186.0,153.0 185.0,153.1 184.0,153.3 182.9,153.4 181.8,153.6 180.8,153.8 179.8,154.0 178.7,154.1 177.7,154.3 176.6,154.5 175.5,154.7 174.5,154.9 173.5,155.1 172.4,155.3 171.3,155.5 170.3,155.8 169.2,156.0 168.2,156.2 167.2,156.5 166.1,156.8 165.1,157.0 164.0,157.3 162.9,157.6 161.9,157.9 160.8,158.2 159.8,158.5 158.8,158.8 157.7,159.1 156.7,159.5 155.6,159.8 154.6,160.2 153.5,160.5 152.4,160.9 151.4,161.3 150.3,161.7 149.3,162.2 148.2,162.6 147.2,163.0 146.2,163.5 145.1,164.0 144.1,164.5 143.0,165.0 141.9,165.5 140.9,166.1 139.8,166.7 138.8,167.2 137.8,167.8 136.7,168.5 135.7,169.1 134.6,169.8 133.6,170.5 132.5,171.2 131.4,172.0 130.4,172.7 129.3,173.5 128.3,174.3 127.2,175.2 126.2,176.1 125.2,177.0 124.1,178.0 123.0,179.0 122.0,180.0" fill="#C9D6FF" fill-opacity=".8"/><polyline points="85.6,264.0 85.9,262.7 86.8,258.7 87.6,254.8 88.5,251.1 89.3,247.6 90.2,244.3 91.1,241.1 91.9,238.0 92.8,235.1 93.6,232.3 94.5,229.6 95.3,227.0 96.2,224.5 97.1,222.1 97.9,219.8 98.8,217.6 99.6,215.4 100.5,213.4 101.3,211.4 102.2,209.5 103.1,207.7 103.9,205.9 104.8,204.2 105.6,202.6 106.5,201.0 107.4,199.5 108.2,198.0 109.1,196.6 109.9,195.2 110.8,193.9 111.6,192.6 112.5,191.4 113.4,190.2 114.2,189.0 115.1,187.9 115.9,186.8 116.8,185.7 117.6,184.7 118.5,183.7 119.4,182.8 120.2,181.8 121.1,180.9 121.9,180.1 122.8,179.2 123.6,178.4 124.5,177.6 125.4,176.8 126.2,176.1 127.1,175.4 127.9,174.6 128.8,174.0 129.6,173.3 130.5,172.6 131.4,172.0 132.2,171.4 133.1,170.8 133.9,170.2 134.8,169.7 135.7,169.1 136.5,168.6 137.4,168.1 138.2,167.6 139.1,167.1 139.9,166.6 140.8,166.1 141.7,165.7 142.5,165.3 143.4,164.8 144.2,164.4 145.1,164.0 145.9,163.6 146.8,163.2 147.7,162.9 148.5,162.5 149.4,162.1 150.2,161.8 151.1,161.4 151.9,161.1 152.8,160.8 153.7,160.5 154.5,160.2 155.4,159.9 156.2,159.6 157.1,159.3 157.9,159.0 158.8,158.8 159.7,158.5 160.5,158.3 161.4,158.0 162.2,157.8 163.1,157.5 163.9,157.3 164.8,157.1 165.7,156.9 166.5,156.7 167.4,156.4 168.2,156.2 169.1,156.0 170.0,155.9 170.8,155.7 171.7,155.5 172.5,155.3 173.4,155.1 174.2,155.0 175.1,154.8 176.0,154.6 176.8,154.5 177.7,154.3 178.5,154.2 179.4,154.0 180.2,153.9 181.1,153.7 182.0,153.6 182.8,153.5 183.7,153.3 184.5,153.2 185.4,153.1 186.2,153.0 187.1,152.8 188.0,152.7 188.8,152.6 189.7,152.5 190.5,152.4 191.4,152.3 192.2,152.2 193.1,152.1 194.0,152.0 194.8,151.9 195.7,151.8 196.5,151.7 197.4,151.6 198.2,151.6 199.1,151.5 200.0,151.4 200.8,151.3 201.7,151.2 202.5,151.2 203.4,151.1 204.2,151.0 205.1,151.0 206.0,150.9 206.8,150.8 207.7,150.8 208.5,150.7 209.4,150.6 210.3,150.6 211.1,150.5 212.0,150.5 212.8,150.4 213.7,150.4 214.5,150.3 215.4,150.3 216.3,150.2 217.1,150.2 218.0,150.1 218.8,150.1 219.7,150.0 220.5,150.0 221.4,150.0 222.3,149.9 223.1,149.9 224.0,149.8 224.8,149.8 225.7,149.8 226.5,149.7 227.4,149.7 228.3,149.7 229.1,149.6 230.0,149.6 230.8,149.6 231.7,149.6 232.5,149.5 233.4,149.5 234.3,149.5 235.1,149.5 236.0,149.4 236.8,149.4 237.7,149.4 238.6,149.4 239.4,149.4 240.3,149.3 241.1,149.3 242.0,149.3 242.8,149.3 243.7,149.3 244.6,149.3 245.4,149.3 246.3,149.2 247.1,149.2 248.0,149.2 248.8,149.2 249.7,149.2 250.6,149.2 251.4,149.2 252.3,149.2 253.1,149.2 254.0,149.1 254.8,149.1 255.7,149.1 256.6,149.1 257.4,149.1 258.3,149.1 259.1,149.1 260.0,149.1 260.8,149.1 261.7,149.1 262.6,149.1 263.4,149.1 264.3,149.1 265.1,149.1 266.0,149.1 266.8,149.1 267.7,149.1 268.6,149.1 269.4,149.1 270.3,149.1 271.1,149.1 272.0,149.1 272.9,149.1 273.7,149.1 274.6,149.1 275.4,149.1 276.3,149.1 277.1,149.1 278.0,149.1 278.9,149.1 279.7,149.1 280.6,149.2 281.4,149.2 282.3,149.2 283.1,149.2 284.0,149.2 284.9,149.2 285.7,149.2 286.6,149.2 287.4,149.2 288.3,149.2 289.1,149.2 290.0,149.2" fill="none" stroke="#FF5A4E" stroke-width="2.3" stroke-linejoin="round"/><line x1="38.0" y1="264.0" x2="273.2" y2="28.8" stroke="#2F5BFF" stroke-width="1.9"/><line x1="122.0" y1="264.0" x2="122.0" y2="180.0" stroke="#0A0F1F" stroke-width="1.9"/><line x1="206.0" y1="150.9" x2="206.0" y2="96.0" stroke="#0A0F1F" stroke-width="1.9"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="278.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="122.0" y="278.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="206.0" y="278.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="290.0" y="278.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="184.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="100.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="187.5" y="140.3" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">A</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="264.8" y="133.6" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700"><tspan font-style="italic">C</tspan><tspan dy="4" font-size="10" font-style="italic">f</tspan></text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="222.8" y="53.8" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">Δ</text></svg></figure>


1. On considère l’intégrale
   $$I= \int_1^2 \dfrac{\ln(x)}{x} \,\mathrm{d}x.$$
   Montrer que $I=\dfrac{1}{2}\big(\ln(2)\big)^2$.
2. En déduire la valeur exacte de l’aire $\mathcal{A}$.

::: corrige
**Partie A**

1. a. $f(1) = 1 + \dfrac{\ln(1)}{1} = 1$ et $f(\mathrm{e}) = 1 + \dfrac{\ln(\mathrm{e})}{\mathrm{e}} = 1 + \dfrac{1}{\mathrm{e}}$.
   b. En $0$, $\ln(x)$ tend vers $-\infty$ et $\dfrac{1}{x}$ tend vers $+\infty$. Donc $\lim\limits_{x \to 0} f(x) = -\infty$.
   c. Par croissances comparées, $\lim\limits_{x \to +\infty} \dfrac{\ln(x)}{x} = 0$, donc $\lim\limits_{x \to +\infty} f(x) = 1$.
      La droite d’équation $y = 1$ est asymptote horizontale à $\mathcal{C}_f$ en $+\infty$.
2. a. $f'(x) = \dfrac{\dfrac{1}{x} \times x - \ln(x) \times 1}{x^2} = \dfrac{1 - \ln(x)}{x^2}$
   b. $f'(x)$ est du signe de $1 - \ln(x)$ : positif sur $]0 \,;\, \mathrm{e}]$, négatif sur $[\mathrm{e} \,;\, +\infty[$.

<figure class="fig"><svg viewBox="0 0 378 132" width="378" height="132" font-family="Inter"><rect x="4" y="4" width="370" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="374.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">0</text><text x="222.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">e</text><text x="352.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><line x1="90.0" y1="36.0" x2="90.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="94.0" y1="36.0" x2="94.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.2"/><text x="112.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−∞</text><text x="222.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">1 + 1/e</text><text x="352.0" y="101.3" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">1</text><line x1="123.6" y1="102.9" x2="195.9" y2="68.4" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="198.6,67.2 191.6,67.3 194.1,72.5" fill="#2F5BFF"/><line x1="255.8" y1="66.5" x2="336.7" y2="91.5" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="339.5,92.4 334.3,87.8 332.6,93.3" fill="#2F5BFF"/></svg></figure>


3. a. $f''(x) = \dfrac{-\dfrac{1}{x} \times x^2 - \big(1 - \ln(x)\big) \times 2x}{x^4} = \dfrac{-x - 2x + 2x\ln(x)}{x^4} = \dfrac{2\ln(x) - 3}{x^3}$
      Sur $]0 \,;\, 2]$, $2\ln(x) - 3 \leqslant 2\ln(2) - 3 < 0$ et $x^3 > 0$, donc $f''(x) < 0$ : $f$ est concave.
   b. $f(1) = 1$ et $f'(1) = 1$. $T$ a pour équation $y = 1 \times (x - 1) + 1$, soit $y = x$.
   c. $f$ est concave sur $]0 \,;\, 2]$, donc $\mathcal{C}_f$ y est en dessous de sa tangente $T$ : $f(x) \leqslant x$.

**Partie B**

1. $x \mapsto \dfrac{\ln(x)}{x}$ est de la forme $u'u$, avec $u(x) = \ln(x)$. Une primitive est $\dfrac{1}{2}u^2$.
   $$I = \left[\dfrac{1}{2}\big(\ln(x)\big)^2\right]_1^2 = \dfrac{1}{2}\big(\ln(2)\big)^2 - 0 = \dfrac{1}{2}\big(\ln(2)\big)^2$$
2. Sur $[1 \,;\, 2]$, la droite $\Delta$ est au-dessus de $\mathcal{C}_f$, donc :
   $$\mathcal{A} = \int_1^2 \big(x - f(x)\big)\,\mathrm{d}x = \int_1^2 (x - 1)\,\mathrm{d}x - I = \left[\dfrac{x^2}{2} - x\right]_1^2 - I = \dfrac{1}{2} - \dfrac{1}{2}\big(\ln(2)\big)^2$$
   L’aire vaut $\dfrac{1}{2} - \dfrac{1}{2}\big(\ln(2)\big)^2$ unité d’aire, soit environ $0{,}26$.

*À revoir : chapitre 3 (limites de fonctions), chapitre 5 (convexité), chapitre 6 (logarithme), chapitre 9 (calcul intégral).*
:::

