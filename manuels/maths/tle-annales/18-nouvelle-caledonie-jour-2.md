---
titre: Nouvelle-Calédonie 2026, jour 2
niveau: Bac spécialité
matiere: maths
numero: 18
type: sujet
epreuve: bac
objectifs: Loi binomiale et concentration | Droites, plan et sphère | Vrai ou faux | Logarithme, exponentielle et Python
---

<p class="src">Baccalauréat général, épreuve de spécialité mathématiques, session 2026. Sujet recopié d’après la transcription de l’APMEP.</p>

#### Exercice Des forages sur Mars {5 points}
*Les trois parties peuvent être traitées de façon indépendante.*

Une mission spatiale s’intéresse aux traces de vie microbienne sur la planète Mars.
Pour cela, elle réalise des forages. Lorsqu’un forage permet de détecter une trace potentielle de vie microbienne, on dit que le forage est fructueux.
**Partie A**
Pour réaliser les forages, la mission spatiale utilise parfois des instruments conçus par le CNES (Centre national d’études spatiales).
On dispose des informations suivantes :
- $60$ % des forages utilisent des instruments conçus par le CNES, et parmi eux, $18$ % sont fructueux ;
- sur l’ensemble de tous les forages, $12$ % sont fructueux.

On choisit un forage au hasard et on considère les évènements suivants :
- $C$ : « le forage utilise un instrument conçu par le CNES » ;
- $F$ : « le forage est fructueux ».
1. L’arbre pondéré ci-dessous représente la situation.
   Recopier cet arbre et compléter les pointillés.

   <figure class="fig"><svg viewBox="0 0 300 158" width="300" height="158" font-family="Inter"><text x="265.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">F</text><text x="265.0" y="65.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">F</text><line x1="265.0" y1="51.0" x2="274.6" y2="51.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="129.0" y="46.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><text x="265.0" y="103.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">F</text><text x="265.0" y="141.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">F</text><line x1="265.0" y1="127.0" x2="274.6" y2="127.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="129.0" y="122.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><line x1="129.0" y1="108.0" x2="138.6" y2="108.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="79.0" x2="123.0" y2="41.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="75.6" y="61.7" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="14.0" y1="79.0" x2="123.0" y2="117.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="75.6" y="104.3" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="150.0" y1="41.0" x2="259.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="34.4" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="150.0" y1="41.0" x2="259.0" y2="60.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="55.6" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="150.0" y1="117.0" x2="259.0" y2="98.0" stroke="#0A0F1F" stroke-width="1.5"/><line x1="150.0" y1="117.0" x2="259.0" y2="136.0" stroke="#0A0F1F" stroke-width="1.5"/></svg></figure>


2. Déterminer la probabilité que le forage utilise un instrument conçu par le CNES et qu’il soit fructueux.
3. Montrer que la probabilité $P\left(\overline{C} \cap F\right)$ est égale à $0{,}012$.
4. Un ingénieur affirme que la probabilité qu’un forage soit fructueux est six fois plus importante lorsque le forage utilise un instrument conçu par le CNES que lorsque ce n’est pas le cas.
   Cette affirmation est-elle exacte ?

**Partie B**
Les forages réalisés par la mission spatiale sont entreposés dans un laboratoire.
Un étudiant choisit, au hasard, dans ce laboratoire, un échantillon de $20$ forages.
On note $X$ la variable aléatoire qui compte le nombre de forages de cet échantillon qui sont fructueux.
On rappelle que, pour un forage donné, la probabilité qu’il soit fructueux est égale à $0{,}12$.

1. On admet que la variable aléatoire $X$ suit une loi binomiale.
   Donner ses paramètres.
2. Déterminer la probabilité, arrondie au millième, qu’au moins $10$ % des forages de cet échantillon soient fructueux.
3. On note $n$ un entier naturel.
   On considère désormais un échantillon aléatoire de $n$ forages.
   Déterminer la valeur minimale de $n$ pour que la probabilité qu’il y ait au moins un forage fructueux au sein de l’échantillon soit supérieure ou égale à $0{,}999$.

**Partie C**
On considère deux forages : un forage n° $1$ et un forage n° $2$.
On suppose que les coûts respectifs, en euros, de ces forages peuvent être modélisés par deux variables aléatoires indépendantes $C_1$ et $C_2$ ayant la même espérance, notée $\mu$, et le même écart type, noté $\sigma$.
On donne $\mu = 1\,000$ et $\sigma = \sqrt{5\,000}$.
On note $C$ la variable aléatoire définie par $C = C_1 + C_2$.

1. Montrer que l’écart type de la variable aléatoire $C$ est égal à $100$.
2. En appliquant l’inégalité de Bienaymé-Tchebychev, montrer que la probabilité que la somme des coûts des deux forages soit comprise entre $1\,800$ et $2\,200$ (en euros) est supérieure ou égale à $0{,}75$.

::: corrige
**Partie A**

1. $60$ % des forages utilisent un instrument du CNES, et $18$ % de ceux-ci sont fructueux :

<figure class="fig"><svg viewBox="0 0 300 158" width="300" height="158" font-family="Inter"><text x="265.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">F</text><text x="265.0" y="65.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">F</text><line x1="265.0" y1="51.0" x2="274.6" y2="51.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="129.0" y="46.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><text x="265.0" y="103.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">F</text><text x="265.0" y="141.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">F</text><line x1="265.0" y1="127.0" x2="274.6" y2="127.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="129.0" y="122.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><line x1="129.0" y1="108.0" x2="138.6" y2="108.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="79.0" x2="123.0" y2="41.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="75.6" y="61.7" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,6</text><line x1="14.0" y1="79.0" x2="123.0" y2="117.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="75.6" y="104.3" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,4</text><line x1="150.0" y1="41.0" x2="259.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="34.4" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,18</text><line x1="150.0" y1="41.0" x2="259.0" y2="60.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="55.6" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,82</text><line x1="150.0" y1="117.0" x2="259.0" y2="98.0" stroke="#0A0F1F" stroke-width="1.5"/><line x1="150.0" y1="117.0" x2="259.0" y2="136.0" stroke="#0A0F1F" stroke-width="1.5"/></svg></figure>


2. $P(C \cap F) = 0{,}6 \times 0{,}18 = 0{,}108$
3. $C$ et $\overline{C}$ forment une partition de l’univers. D’après la formule des probabilités totales, $P(F) = P(C \cap F) + P\left(\overline{C} \cap F\right)$. Donc $P\left(\overline{C} \cap F\right) = 0{,}12 - 0{,}108 = 0{,}012$.
4. $P_{\overline{C}}(F) = \dfrac{P\left(\overline{C} \cap F\right)}{P\left(\overline{C}\right)} = \dfrac{0{,}012}{0{,}4} = 0{,}03$ et $P_C(F) = 0{,}18 = 6 \times 0{,}03$ : l’affirmation est exacte.

**Partie B**

1. $X$ suit la loi binomiale de paramètres $n = 20$ et $p = 0{,}12$.
2. $10$ % de $20$ forages, c’est $2$ forages. $P(X \geqslant 2) = 1 - P(X \leqslant 1) \approx 0{,}711$
3. La probabilité qu’il y ait au moins un forage fructueux est $1 - (1 - 0{,}12)^n = 1 - 0{,}88^n$.
   $1 - 0{,}88^n \geqslant 0{,}999 \iff 0{,}88^n \leqslant 0{,}001 \iff n \geqslant \dfrac{\ln 0{,}001}{\ln 0{,}88}$, car $\ln 0{,}88 < 0$.
   Or $\dfrac{\ln 0{,}001}{\ln 0{,}88} \approx 54{,}04$ : la valeur minimale est $n = 55$.

**Partie C**

1. $C_1$ et $C_2$ sont indépendantes, donc $V(C) = V(C_1) + V(C_2) = 5\,000 + 5\,000 = 10\,000$. L’écart type de $C$ est $\sqrt{10\,000} = 100$.
2. $E(C) = 1\,000 + 1\,000 = 2\,000$. D’après l’inégalité de Bienaymé-Tchebychev, $P(|C - 2\,000| \geqslant 200) \leqslant \dfrac{10\,000}{200^2} = 0{,}25$.
   Donc $P(1\,800 < C < 2\,200) \geqslant 1 - 0{,}25 = 0{,}75$ : la probabilité que la somme des coûts soit comprise entre $1\,800$ € et $2\,200$ € est supérieure ou égale à $0{,}75$.

*À revoir : chapitre 11 (loi binomiale), chapitre 12 (sommes de variables aléatoires), chapitre 13 (concentration).*
:::

#### Exercice Droites, plan et sphère {5 points}
*Les deux parties peuvent être traitées de façon indépendante.*

Dans l’espace muni d’un repère orthonormé on considère les points $A(1 \,;\, 0 \,;\, 1)$, $B(2 \,;\, 2 \,;\, 3)$, $C(1 \,;\, 0 \,;\, 2)$, $D(1 \,;\, 1 \,;\, 3)$ et $E(3 \,;\, 2 \,;\, 1)$.
On considère la droite $\Delta$ de représentation paramétrique
$$\begin{cases} x = 4t - 3 \\ y = 5t - 5 \\ z = t + 1 \end{cases} \quad (t \in \mathbb{R})$$
On note $\vec{u}$ le vecteur de coordonnées $\begin{pmatrix} 2 \\ -2 \\ 1 \end{pmatrix}$.
**Partie A**

1. Vérifier que le point $C$ appartient à la droite $\Delta$.
2. On considère le plan $P$ ayant pour équation $x - 3 = 0$.
   Montrer que la droite $\Delta$ coupe le plan $P$ en un point $F$ dont on déterminera les coordonnées.
3. Montrer que le vecteur $\vec{u}$ est un vecteur normal au plan $(ABD)$.
   En déduire une équation cartésienne du plan $(ABD)$.
4. Montrer que le point $E$ appartient au plan $(ABD)$.
5. Les droites $(AB)$ et $(DE)$ sont-elles sécantes ?

**Partie B**
On considère une sphère $S$ de centre $\Omega\left(\dfrac32 \,;\, \dfrac32 \,;\, \dfrac32\right)$ et de rayon $\dfrac{\sqrt 2}{2}$.
On considère le point $H$ de coordonnées $\left(\dfrac32 \,;\, 1 \,;\, 2\right)$.

1. Vérifier que le point $H$ appartient à la droite $(AB)$ et à la sphère $S$.
2. Montrer que le point $H$ est le seul point commun à la droite $(AB)$ et à la sphère $S$.

::: corrige
**Partie A**

1. Pour $t = 1$, on obtient $x = 1$, $y = 0$ et $z = 2$ : $C$ appartient à $\Delta$.
2. $x - 3 = 0$ donne $4t - 3 - 3 = 0$, donc $t = \dfrac{3}{2}$. Il y a une seule solution : $\Delta$ coupe $P$ en un seul point $F$. Alors $y = \dfrac{15}{2} - 5 = \dfrac{5}{2}$ et $z = \dfrac{3}{2} + 1 = \dfrac{5}{2}$ : $F\left(3 \,;\, \dfrac{5}{2} \,;\, \dfrac{5}{2}\right)$.
3. $\overrightarrow{AB}\begin{pmatrix} 1 \\ 2 \\ 2 \end{pmatrix}$ et $\overrightarrow{AD}\begin{pmatrix} 0 \\ 1 \\ 2 \end{pmatrix}$ ne sont pas colinéaires, car la première coordonnée de $\overrightarrow{AD}$ est nulle et pas celle de $\overrightarrow{AB}$.
   $\vec{u} \cdot \overrightarrow{AB} = 2 - 4 + 2 = 0$ et $\vec{u} \cdot \overrightarrow{AD} = 0 - 2 + 2 = 0$ : $\vec{u}$ est normal au plan $(ABD)$.
   Une équation est de la forme $2x - 2y + z + d = 0$. Avec $A(1 \,;\, 0 \,;\, 1)$, $2 + 1 + d = 0$, donc $d = -3$. Une équation du plan $(ABD)$ est $2x - 2y + z - 3 = 0$.
4. $2 \times 3 - 2 \times 2 + 1 - 3 = 0$, donc $E$ appartient au plan $(ABD)$.
5. $A$, $B$, $D$ et $E$ sont dans le même plan : les droites $(AB)$ et $(DE)$ sont coplanaires. $\overrightarrow{DE}\begin{pmatrix} 2 \\ 1 \\ -2 \end{pmatrix}$ n’est pas colinéaire à $\overrightarrow{AB}$, car $\dfrac{2}{1} \neq \dfrac{1}{2}$ : ces droites ne sont pas parallèles. Elles sont donc sécantes.

**Partie B**

1. $\overrightarrow{AH}\begin{pmatrix} \frac{1}{2} \\ 1 \\ 1 \end{pmatrix} = \dfrac{1}{2}\overrightarrow{AB}$, donc $H$ appartient à $(AB)$.
   $\overrightarrow{\Omega H}\begin{pmatrix} 0 \\ -\frac{1}{2} \\ \frac{1}{2} \end{pmatrix}$, donc $\Omega H = \sqrt{\dfrac{1}{4} + \dfrac{1}{4}} = \dfrac{\sqrt{2}}{2}$. C’est le rayon : $H$ appartient à la sphère $S$.
2. $\overrightarrow{\Omega H} \cdot \overrightarrow{AB} = 0 - 1 + 1 = 0$ et $H \in (AB)$ : $H$ est le projeté orthogonal de $\Omega$ sur la droite $(AB)$.
   Si $M$ est un autre point de $(AB)$, alors $\Omega M > \Omega H = \dfrac{\sqrt{2}}{2}$, donc $M$ n’appartient pas à $S$. $H$ est le seul point commun à la droite $(AB)$ et à la sphère $S$.

*À revoir : chapitre 14 (vecteurs, droites et plans), chapitre 15 (orthogonalité et distances), chapitre 16 (équations cartésiennes, représentations paramétriques).*
:::

#### Exercice Vrai ou faux {5 points}
Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse. Chaque réponse doit être justifiée. Une réponse non justifiée ne rapporte aucun point.
Les quatre questions sont indépendantes.

1. On s’intéresse au nombre $N$ de mots de six lettres (ayant un sens ou non) que l’on peut écrire avec les lettres $A$, $B$, $C$, $D$, $E$, en utilisant exactement deux fois la lettre $A$, et exactement une fois chacune des autres lettres.
   Exemples : $AABCDE$ ; $BACADE$ ; $CDBAEA$.
   **Affirmation 1 :** $N = 120$.
2. On considère l’équation différentielle $(E)$ : $y' + 0{,}2y - 4 = 0$.
   **Affirmation 2 :** La solution de l’équation différentielle $(E)$ qui s’annule en $0$ est la fonction $f$ définie sur $\mathbb{R}$ par
   $$f(t) = 20 \left(1 - \mathrm{e}^{-0{,}2t}\right).$$
3. On considère la suite $(u_n)$ définie pour tout entier naturel $n$ par :
   $$\begin{cases} u_0 = 0 \\ u_{n+1} = 0{,}75u_n + 2 \end{cases}$$
   **Affirmation 3 :** Pour tout entier naturel $n$, on a
   $$0 \leqslant u_n < u_{n+1} \leqslant 10.$$
   **Affirmation 4 :** La suite $(u_n)$ converge vers $8$.
4. On considère un réel $u$. On note $I(u)$ l’intégrale définie par
   $$I(u) = \int_{-u}^{u} x \cos (x) \,\mathrm{d}x$$
   **Affirmation 5 :** $I(u) = 0$.

::: corrige
1. **Affirmation 1 : fausse.** On choisit les $2$ places des lettres $A$ parmi $6$, puis on range les $4$ autres lettres dans les $4$ places restantes : $N = \dbinom{6}{2} \times 4! = 15 \times 24 = 360$.
2. **Affirmation 2 : vraie.** $(E)$ s’écrit $y' = -0{,}2y + 4$. Ses solutions sont les fonctions $t \mapsto C\mathrm{e}^{-0{,}2t} + \dfrac{4}{0{,}2} = C\mathrm{e}^{-0{,}2t} + 20$. La condition $f(0) = 0$ donne $C = -20$, donc $f(t) = 20 - 20\mathrm{e}^{-0{,}2t} = 20\left(1 - \mathrm{e}^{-0{,}2t}\right)$.
3. **Affirmation 3 : vraie.** On démontre par récurrence la propriété $P(n)$ : « $0 \leqslant u_n < u_{n+1} \leqslant 10$ ».
   **Initialisation.** $u_0 = 0$ et $u_1 = 2$, donc $0 \leqslant u_0 < u_1 \leqslant 10$ : $P(0)$ est vraie.
   **Hérédité.** On suppose que $0 \leqslant u_n < u_{n+1} \leqslant 10$ pour un entier naturel $n$. On multiplie par $0{,}75 > 0$, puis on ajoute $2$ : $2 \leqslant u_{n+1} < u_{n+2} \leqslant 9{,}5$. Donc $0 \leqslant u_{n+1} < u_{n+2} \leqslant 10$ : $P(n + 1)$ est vraie.
   **Conclusion.** Pour tout entier naturel $n$, $0 \leqslant u_n < u_{n+1} \leqslant 10$.
   **Affirmation 4 : vraie.** $(u_n)$ est croissante et majorée par $10$, donc elle converge vers un réel $\ell$. La fonction $x \mapsto 0{,}75x + 2$ est continue, donc $\ell = 0{,}75\ell + 2$, soit $0{,}25\ell = 2$ et $\ell = 8$.
4. **Affirmation 5 : vraie.** On intègre par parties, avec $v(x) = x$ et $w'(x) = \cos(x)$. Alors $v'(x) = 1$ et $w(x) = \sin(x)$.
   $$I(u) = \big[x\sin(x)\big]_{-u}^{u} - \int_{-u}^{u} \sin(x)\,\mathrm{d}x = \big[x\sin(x) + \cos(x)\big]_{-u}^{u}$$
   Or $-u\sin(-u) + \cos(-u) = u\sin(u) + \cos(u)$, donc $I(u) = 0$.

*À revoir : chapitre 1 (récurrence), chapitre 2 (limites de suites), chapitre 8 (équations différentielles), chapitre 9 (intégration par parties), chapitre 10 (combinatoire).*
:::

#### Exercice Une fonction et son asymptote {5 points}
On considère la fonction $f$ définie sur $\mathbb{R}$ par
$$f(x) = \ln \left(1 + \mathrm{e}^x \right).$$
On note $\mathcal{C}$ la courbe représentative de la fonction $f$ dans un repère orthonormé.

1. a. Déterminer la limite de la fonction $f$ en $+\infty$.
   b. Déterminer la limite de la fonction $f$ en $-\infty$.
      Interpréter graphiquement le résultat.
2. On admet que la fonction $f$ est dérivable sur $\mathbb{R}$ et on note $f'$ sa fonction dérivée.
   a. Montrer que, pour tout réel $x$, on a
      $$f'(x) = \dfrac{\mathrm{e}^x}{\mathrm{e}^x + 1}$$
   b. Étudier le sens de variation de la fonction $f$ sur $\mathbb{R}$.
3. Déterminer les coordonnées des éventuels points d’intersection de la courbe $\mathcal{C}$ avec les axes du repère.
4. On admet que la fonction $f$ est deux fois dérivable sur $\mathbb{R}$ et on note $f''$ sa fonction dérivée seconde. On admet que, pour tout réel $x$, on a
   $$f''(x) = \dfrac{\mathrm{e}^x}{\left(\mathrm{e}^x + 1\right)^2}$$
   Étudier la convexité de la fonction $f$ sur $\mathbb{R}$.
5. Existe-t-il deux points distincts de la courbe $\mathcal{C}$ ayant des tangentes parallèles ?
6. On considère le programme ci-dessous écrit en langage Python.

   ```
   from math import exp
   from math import log
   def seuil():
       x = 0
       y = log(2)
       while y >= 0.01:
           x = x - 0.1
           y = log(1 + exp(x))
       return x
   ```

   On rappelle qu’en langage Python `log` désigne la fonction logarithme népérien et `exp` désigne la fonction exponentielle.
   Donner la valeur renvoyée par l’instruction `seuil()` et interpréter le résultat.

::: corrige
1. a. En $+\infty$, $1 + \mathrm{e}^x$ tend vers $+\infty$, donc $\lim\limits_{x \to +\infty} f(x) = +\infty$.
   b. En $-\infty$, $\mathrm{e}^x$ tend vers $0$, donc $1 + \mathrm{e}^x$ tend vers $1$ et $\lim\limits_{x \to -\infty} f(x) = \ln(1) = 0$.
      L’axe des abscisses est asymptote horizontale à $\mathcal{C}$ en $-\infty$.
2. a. $f$ est de la forme $\ln(u)$, avec $u(x) = 1 + \mathrm{e}^x$ et $u'(x) = \mathrm{e}^x$ : $f'(x) = \dfrac{\mathrm{e}^x}{\mathrm{e}^x + 1}$.
   b. $\mathrm{e}^x > 0$, donc $f'(x) > 0$ : $f$ est strictement croissante sur $\mathbb{R}$.
3. **Axe des ordonnées.** $f(0) = \ln(2)$ : le point d’intersection est $(0 \,;\, \ln 2)$.
   **Axe des abscisses.** Pour tout réel $x$, $1 + \mathrm{e}^x > 1$, donc $f(x) > 0$ : $\mathcal{C}$ ne coupe pas l’axe des abscisses.
4. $\mathrm{e}^x > 0$ et $\left(\mathrm{e}^x + 1\right)^2 > 0$, donc $f''(x) > 0$ : $f$ est convexe sur $\mathbb{R}$.
5. $f''(x) > 0$, donc $f'$ est strictement croissante sur $\mathbb{R}$. Si $a \neq b$, alors $f'(a) \neq f'(b)$ : les tangentes aux points d’abscisses $a$ et $b$ n’ont pas le même coefficient directeur, donc elles ne sont pas parallèles.
   Il n’existe pas deux points distincts de $\mathcal{C}$ ayant des tangentes parallèles.
6. Le programme part de $x = 0$ et recule par pas de $0{,}1$ tant que $f(x) \geqslant 0{,}01$. À la calculatrice, $f(-4{,}6) \approx 0{,}010002$ et $f(-4{,}7) \approx 0{,}0091$ : `seuil()` renvoie environ $-4{,}7$.
   Comme $f$ est croissante et positive, $0 < f(x) < 0{,}01$ pour tout $x \leqslant -4{,}7$. À partir de là, en allant vers $-\infty$, l’écart entre la courbe et son asymptote est inférieur à $0{,}01$.
   *Remarque :* l’ordinateur affiche `-4.699999999999999`, à cause des arrondis dans les calculs.

*À revoir : chapitre 3 (limites de fonctions), chapitre 5 (dérivation et convexité), chapitre 6 (logarithme).*
:::

