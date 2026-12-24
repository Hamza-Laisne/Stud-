---
titre: Polynésie 2026, jour 2
niveau: Bac spécialité
matiere: maths
numero: 15
type: sujet
epreuve: bac
objectifs: Loi binomiale et concentration | Logarithme, suite et Python | Droite et plans de l’espace | Vrai ou faux
---

<p class="src">Baccalauréat général, épreuve de spécialité mathématiques, session 2026. Sujet recopié d’après la transcription de l’APMEP.</p>

#### Exercice Les études d’ingénieur {5 points}
Dans cet exercice, on s’intéresse à la part des filles et des garçons s’orientant vers des études scientifiques après avoir suivi un enseignement de spécialité mathématiques en terminale.
Les parties A et B peuvent être traitées de façon indépendante.
**Partie A**
Dans une académie donnée, la population est constituée d’élèves de terminale ayant choisi la spécialité mathématiques. On souhaite analyser leurs choix d’orientation, notamment vers les études supérieures en ingénierie.
Les répartitions sont les suivantes :
- $40$ % sont des filles ; $60$ % sont des garçons ;
- parmi les filles, $33{,}75$ % envisagent des études d’ingénieur ;
- parmi les garçons, $54{,}25$ % envisagent des études d’ingénieur.

On interroge uniformément au hasard un élève de terminale ayant choisi la spécialité mathématiques de cette académie et on considère les évènements suivants :
- $F$ : « L’élève est une fille » ;
- $I$ : « L’élève envisage des études d’ingénieur ».

Pour un évènement $E$ quelconque, on note $\overline{E}$ l’évènement contraire et $P(E)$ la probabilité de $E$.

1. Représenter cette situation à l’aide d’un arbre pondéré.
2. Calculer la probabilité que l’élève choisi au hasard soit une fille envisageant des études d’ingénieur.
3. Démontrer que la probabilité que l’élève choisi au hasard envisage des études d’ingénieur est égale à $0{,}4605$.
4. L’élève interrogé envisage des études d’ingénieur. Quelle est la probabilité qu’il s’agisse d’une fille ?
   *Donner une valeur approchée du résultat à $10^{-3}$ près.*

**Partie B**
Dans cette partie, on considère un entier naturel $n$ non nul.
On interroge uniformément au hasard dans cette académie $n$ filles en terminale, qu’elles suivent ou non la spécialité mathématiques. On suppose que ce nombre de filles est suffisamment important pour assimiler ce prélèvement à des tirages indépendants avec remise.
On note $X$ la variable aléatoire qui modélise le nombre de filles envisageant de devenir ingénieure, qu’elles suivent ou non la spécialité mathématiques.
On admet que la probabilité qu’une fille souhaite devenir ingénieure est égale à $0{,}15$.

1. a. Justifier que $X$ suit une loi binomiale.
   b. Exprimer en fonction de $n$ l’espérance de $X$.
2. En résolvant une inéquation, déterminer le plus petit nombre de lycéennes qu’il faut interroger pour que la probabilité de l’évènement « Au moins une fille parmi celles interrogées souhaite devenir ingénieure » soit supérieure ou égale à $0{,}99$.
3. Dans cette question, on choisit un échantillon de $n = 29$ filles.
   Déterminer la probabilité qu’au moins le quart des filles interrogées souhaite devenir ingénieure. *Donner une valeur approchée du résultat à $10^{-3}$ près.*

**Partie C**
On s’intéresse à dix académies françaises de tailles comparables numérotées de $1$ à $10$.
On considère $X_1$ la variable aléatoire qui, à un échantillon de $1\,500$ lycéennes de l’académie n° $1$ associe le nombre de filles envisageant de devenir ingénieure.
On définit de la même façon les variables aléatoires $X_2, \ldots, X_{10}$ pour les académies $2$ à $10$.
On admet que les variables aléatoires $X_1, X_2, \ldots, X_{10}$ sont indépendantes entre elles et qu’elles admettent la même espérance égale à $225$ et la même variance égale à $191{,}25$.
On considère la variable aléatoire $S = X_1 + X_2 + \cdots + X_{10}$.

1. Que représente la variable aléatoire $S$ pour les $15\,000$ lycéennes interrogées sur l’ensemble des dix académies ?
2. Calculer l’espérance et la variance de $S$.
3. On considère l’ensemble des $15\,000$ lycéennes formé par les échantillons issus des dix académies.
   Argumenter pour dire si l’affirmation suivante est vraie, fausse ou si on ne peut pas savoir : « La probabilité que le nombre total de filles envisageant de devenir ingénieure soit strictement compris entre $2\,000$ et $2\,500$ est supérieure à $0{,}95$ ».

::: corrige
**Partie A**

1. Les branches issues d’un même nœud ont pour somme $1$ :

<figure class="fig"><svg viewBox="0 0 320 158" width="320" height="158" font-family="Inter"><text x="285.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">I</text><text x="285.0" y="65.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">I</text><line x1="285.0" y1="51.0" x2="294.6" y2="51.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="139.0" y="46.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">F</text><text x="285.0" y="103.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">I</text><text x="285.0" y="141.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">I</text><line x1="285.0" y1="127.0" x2="294.6" y2="127.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="139.0" y="122.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">F</text><line x1="139.0" y1="108.0" x2="148.6" y2="108.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="79.0" x2="133.0" y2="41.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="81.2" y="61.7" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,4</text><line x1="14.0" y1="79.0" x2="133.0" y2="117.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="81.2" y="104.3" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,6</text><line x1="160.0" y1="41.0" x2="279.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="227.2" y="34.4" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,3375</text><line x1="160.0" y1="41.0" x2="279.0" y2="60.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="227.2" y="55.6" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,6625</text><line x1="160.0" y1="117.0" x2="279.0" y2="98.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="227.2" y="110.4" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,5425</text><line x1="160.0" y1="117.0" x2="279.0" y2="136.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="227.2" y="131.6" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,4575</text></svg></figure>


2. $P(F \cap I) = 0{,}4 \times 0{,}3375 = 0{,}135$
3. $F$ et $\overline{F}$ forment une partition de l’univers. D’après la formule des probabilités totales :
   $P(I) = 0{,}135 + 0{,}6 \times 0{,}5425 = 0{,}135 + 0{,}3255 = 0{,}4605$
4. $P_I(F) = \dfrac{P(F \cap I)}{P(I)} = \dfrac{0{,}135}{0{,}4605} \approx 0{,}293$

**Partie B**

1. a. On répète $n$ fois, de manière identique et indépendante, une épreuve de Bernoulli dont le succès « la fille interrogée souhaite devenir ingénieure » a pour probabilité $0{,}15$. $X$ compte les succès : elle suit la loi binomiale de paramètres $n$ et $0{,}15$.
   b. $E(X) = 0{,}15n$
2. $P(X \geqslant 1) = 1 - P(X = 0) = 1 - 0{,}85^n$, donc :
   $1 - 0{,}85^n \geqslant 0{,}99 \iff 0{,}85^n \leqslant 0{,}01 \iff n \geqslant \dfrac{\ln 0{,}01}{\ln 0{,}85}$, car $\ln 0{,}85 < 0$.
   Or $\dfrac{\ln 0{,}01}{\ln 0{,}85} \approx 28{,}3$ : il faut interroger au moins $29$ lycéennes.
3. $\dfrac{29}{4} = 7{,}25$ : « au moins le quart » signifie $X \geqslant 8$. À la calculatrice, $P(X \geqslant 8) = 1 - P(X \leqslant 7) \approx 0{,}059$.

**Partie C**

1. $S$ est le nombre total de filles qui envisagent de devenir ingénieure parmi les $15\,000$ lycéennes interrogées.
2. $E(S) = 10 \times 225 = 2\,250$. Les variables sont indépendantes, donc $V(S) = 10 \times 191{,}25 = 1\,912{,}5$.
3. L’évènement $(2\,000 < S < 2\,500)$ s’écrit $|S - 2\,250| < 250$. D’après l’inégalité de Bienaymé-Tchebychev, $P(|S - 2\,250| \geqslant 250) \leqslant \dfrac{1\,912{,}5}{250^2} = 0{,}0306$.
   Donc $P(2\,000 < S < 2\,500) \geqslant 1 - 0{,}0306 = 0{,}9694 > 0{,}95$ : l’affirmation est **vraie**.

*À revoir : chapitre 11 (loi binomiale), chapitre 12 (sommes de variables aléatoires), chapitre 13 (concentration).*
:::

#### Exercice Une suite avec un logarithme {5 points}
**Partie A**
On considère la fonction $f$ définie pour tout $x \in [4 \,;\, 10]$ par
$$f(x) = \ln(8x^3 - 1).$$
On admet que la fonction $f$ est dérivable sur $[4 \,;\, 10]$ et on note $f'$ sa fonction dérivée.

1. Montrer que, pour tout $x \in [4 \,;\, 10]$, on a :
   $$f'(x) = \dfrac{24x^2}{(2x-1)(4x^2+2x+1)}.$$
2. a. En déduire que $f$ est croissante sur $[4 \,;\, 10]$.
   b. Montrer que, pour tout $x \in [4 \,;\, 10]$, on a :
      $$4 \leqslant f(x) \leqslant 10.$$
3. On définit la fonction $g$ définie pour tout $x \in [4 \,;\, 10]$ par $g(x) = f(x) - x$.
   On admet que $g$ est strictement décroissante sur son ensemble de définition.
   a. Montrer que, sur l’intervalle $[4 \,;\, 10]$, l’équation $g(x) = 0$ admet une unique solution $\alpha$.
   b. Déterminer un encadrement à $10^{-3}$ près de $\alpha$.

**Partie B**
On admet qu’on peut définir la suite $(u_n)$ par $u_0 = 5$ et pour tout entier naturel $n$, par $u_{n+1} = f(u_n)$, où $f$ est la fonction étudiée à la partie A.

1. Donner une valeur approchée de $u_1$ à $10^{-1}$ près.
2. a. Montrer, à l’aide d’un raisonnement par récurrence que, pour tout $n \in \mathbb{N}$, on a :
      $$4 \leqslant u_n \leqslant u_{n+1} \leqslant 10.$$
   b. En déduire que la suite $(u_n)$ converge.
3. Montrer que la suite $(u_n)$ converge vers le nombre $\alpha$, défini dans la partie A.

**Partie C**

Dans cette partie, on admet que $8{,}4 \leqslant \alpha \leqslant 8{,}5$.
On a créé, en langage Python, la fonction `alpha` suivante.
On précise qu’en langage Python, l’instruction `log` correspond à $\ln$.

```
def f(x):
    return log(8*x**3 - 1)

def alpha(a):
    n = 0
    u = 5
    while u < a:
        u = f(u)
        n = n + 1
    return n
```

1. On admet que `alpha(8.499)` renvoie la valeur $11$.
   Interpréter ce résultat dans le contexte de l’exercice.
2. Un utilisateur exécute `alpha(8.6)`.
   Expliquer pourquoi aucune valeur n’est alors renvoyée.

::: corrige
**Partie A**

1. $f$ est de la forme $\ln(u)$, avec $u(x) = 8x^3 - 1$ et $u'(x) = 24x^2$ : $f'(x) = \dfrac{24x^2}{8x^3 - 1}$.
   On développe : $(2x - 1)\left(4x^2 + 2x + 1\right) = 8x^3 + 4x^2 + 2x - 4x^2 - 2x - 1 = 8x^3 - 1$.
   Donc $f'(x) = \dfrac{24x^2}{(2x - 1)\left(4x^2 + 2x + 1\right)}$.
2. a. Pour $x \in [4 \,;\, 10]$, $24x^2 > 0$, $2x - 1 > 0$ et $4x^2 + 2x + 1 > 0$. Donc $f'(x) > 0$ : $f$ est strictement croissante sur $[4 \,;\, 10]$.
   b. $f$ est croissante, donc, pour tout $x \in [4 \,;\, 10]$, $f(4) \leqslant f(x) \leqslant f(10)$. Or $f(4) = \ln(511) \approx 6{,}24$ et $f(10) = \ln(7\,999) \approx 8{,}99$. Donc $4 \leqslant f(x) \leqslant 10$.
3. a. $g$ est continue et strictement décroissante sur $[4 \,;\, 10]$. $g(4) = \ln(511) - 4 \approx 2{,}24 > 0$ et $g(10) = \ln(7\,999) - 10 \approx -1{,}01 < 0$. D’après le théorème des valeurs intermédiaires, l’équation $g(x) = 0$ admet une unique solution $\alpha$ sur $[4 \,;\, 10]$.
   b. $g(8{,}499) \approx 0{,}0001 > 0$ et $g(8{,}500) \approx -0{,}0006 < 0$, donc $8{,}499 < \alpha < 8{,}500$.

**Partie B**

1. $u_1 = f(5) = \ln(999) \approx 6{,}9$
2. a. On note $P(n)$ la propriété « $4 \leqslant u_n \leqslant u_{n+1} \leqslant 10$ ».
      **Initialisation.** $u_0 = 5$ et $u_1 \approx 6{,}9$, donc $4 \leqslant u_0 \leqslant u_1 \leqslant 10$ : $P(0)$ est vraie.
      **Hérédité.** On suppose que $4 \leqslant u_n \leqslant u_{n+1} \leqslant 10$ pour un entier naturel $n$. $f$ est croissante sur $[4 \,;\, 10]$, donc $f(4) \leqslant f(u_n) \leqslant f(u_{n+1}) \leqslant f(10)$. D’après la partie A, $f(4) \geqslant 4$ et $f(10) \leqslant 10$, donc $4 \leqslant u_{n+1} \leqslant u_{n+2} \leqslant 10$ : $P(n + 1)$ est vraie.
      **Conclusion.** Pour tout $n \in \mathbb{N}$, $4 \leqslant u_n \leqslant u_{n+1} \leqslant 10$.
   b. $(u_n)$ est croissante et majorée par $10$, donc elle converge.
3. On note $\ell$ la limite de $(u_n)$. Comme $4 \leqslant u_n \leqslant 10$, on a $4 \leqslant \ell \leqslant 10$. $f$ est continue sur $[4 \,;\, 10]$, donc $f(\ell) = \ell$, c’est-à-dire $g(\ell) = 0$. Or $\alpha$ est l’unique solution de cette équation sur $[4 \,;\, 10]$ : $\ell = \alpha$.

**Partie C**

1. $n = 11$ est le plus petit entier tel que $u_n \geqslant 8{,}499$. Comme la suite est croissante, tous les termes sont supérieurs ou égaux à $8{,}499$ à partir du rang $11$.
2. $(u_n)$ est croissante et converge vers $\alpha$, donc $u_n \leqslant \alpha \leqslant 8{,}5$ pour tout $n$. La condition `u < 8.6` est donc toujours vraie : la boucle ne s’arrête jamais et aucune valeur n’est renvoyée.

*À revoir : chapitre 1 (récurrence), chapitre 2 (limites de suites), chapitre 4 (continuité), chapitre 6 (logarithme).*
:::

#### Exercice Une droite, deux plans et un triangle {5 points}
Dans l’espace muni d’un repère orthonormé $(O \,;\, \vec{\imath},\vec{\jmath},\vec{k})$, on considère les points :
$A(-1 \,;\, 1 \,;\, 1)$, $B(1 \,;\, -6 \,;\, -1)$ et $C(-5 \,;\, 2 \,;\, 3)$.

1. a. Démontrer que les points $A$, $B$ et $C$ ne sont pas alignés.
   b. Démontrer que le vecteur $\vec{n}\begin{pmatrix} 6 \\ -2 \\ 13 \end{pmatrix}$ est normal au plan $(ABC)$.
   c. En déduire que le plan $(ABC)$ admet pour équation cartésienne :
      $$6x - 2y + 13z - 5 = 0.$$
2. On considère le plan $(P)$ d’équation cartésienne $8x - 2y - 4z + 18 = 0$.
   On admet que deux plans sont perpendiculaires si leurs vecteurs normaux respectifs sont orthogonaux.
   Démontrer que les plans $(ABC)$ et $(P)$ sont perpendiculaires.
3. Soit $(d)$ une droite dont une représentation paramétrique est :
   $$\begin{cases} x = -4 + t \\ y = -11 + 6t \\ z = 2 - t \end{cases} \quad \text{ avec } t \in \mathbb{R}$$
   Démontrer que la droite $(d)$ intersecte le plan $(ABC)$ en un unique point qu’on nommera $E$, et qui a pour coordonnées $E(-3 \,;\, -5 \,;\, 1)$.
4. Soit $H(-2 \,;\, 1 \,;\, 0)$.
   a. Montrer que $H$ est le projeté orthogonal de $A$ sur $(d)$.
   b. En déduire la distance du point $A$ à la droite $(d)$.
   c. Montrer que le triangle $AHE$ est rectangle et que son aire est égale à $\sqrt{19}$ unités d’aire.

::: corrige
1. a. $\overrightarrow{AB}\begin{pmatrix} 2 \\ -7 \\ -2 \end{pmatrix}$ et $\overrightarrow{AC}\begin{pmatrix} -4 \\ 1 \\ 2 \end{pmatrix}$. $\dfrac{-4}{2} = -2$ mais $\dfrac{1}{-7} \neq -2$ : ces vecteurs ne sont pas colinéaires, donc $A$, $B$ et $C$ ne sont pas alignés.
   b. $\vec{n} \cdot \overrightarrow{AB} = 12 + 14 - 26 = 0$ et $\vec{n} \cdot \overrightarrow{AC} = -24 - 2 + 26 = 0$.
      $\vec{n}$ est orthogonal à deux vecteurs non colinéaires du plan $(ABC)$ : il est normal à ce plan.
   c. Une équation est de la forme $6x - 2y + 13z + d = 0$. Avec $A(-1 \,;\, 1 \,;\, 1)$, $-6 - 2 + 13 + d = 0$, donc $d = -5$. On obtient $6x - 2y + 13z - 5 = 0$.
2. Un vecteur normal à $(P)$ est $\vec{m}\begin{pmatrix} 8 \\ -2 \\ -4 \end{pmatrix}$. $\vec{n} \cdot \vec{m} = 48 + 4 - 52 = 0$ : les plans $(ABC)$ et $(P)$ sont perpendiculaires.
3. On remplace $x$, $y$ et $z$ dans l’équation du plan $(ABC)$ :
   $6(-4 + t) - 2(-11 + 6t) + 13(2 - t) - 5 = 0 \iff -19t + 19 = 0 \iff t = 1$
   Il y a une seule solution, donc un unique point commun. Pour $t = 1$, on obtient $E(-3 \,;\, -5 \,;\, 1)$.
4. a. Pour $t = 2$, on obtient $x = -2$, $y = 1$ et $z = 0$ : $H$ appartient à $(d)$.
      $\overrightarrow{AH}\begin{pmatrix} -1 \\ 0 \\ -1 \end{pmatrix}$ et $(d)$ est dirigée par $\vec{u}\begin{pmatrix} 1 \\ 6 \\ -1 \end{pmatrix}$ : $\overrightarrow{AH} \cdot \vec{u} = -1 + 0 + 1 = 0$. Donc $H$ est le projeté orthogonal de $A$ sur $(d)$.
   b. La distance du point $A$ à la droite $(d)$ est $AH = \sqrt{1 + 0 + 1} = \sqrt{2}$.
   c. $E$ et $H$ sont deux points de $(d)$, et $(AH)$ est perpendiculaire à $(d)$ : le triangle $AHE$ est rectangle en $H$.
      $\overrightarrow{HE}\begin{pmatrix} -1 \\ -6 \\ 1 \end{pmatrix}$, donc $HE = \sqrt{1 + 36 + 1} = \sqrt{38}$. L’aire est $\dfrac{\sqrt{2} \times \sqrt{38}}{2} = \dfrac{\sqrt{76}}{2} = \dfrac{2\sqrt{19}}{2} = \sqrt{19}$ unités d’aire.

*À revoir : chapitre 15 (orthogonalité et distances), chapitre 16 (équations cartésiennes, représentations paramétriques).*
:::

#### Exercice Vrai ou faux {5 points}
Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse.
*Justifier chaque réponse. Une réponse non justifiée ne rapporte aucun point.*

1. On considère la fonction $f$ définie pour tout $x \in \mathbb{R}$ par $f(x) = x \mathrm{e}^{(x^2)}$.
   **Affirmation 1 :** $f$ est concave sur $]-\infty \,;\, 0]$.
2. Un refuge spécialisé accueille $24$ rapaces numérotés de $1$ à $24$. Le refuge travaille avec trois vétérinaires. Afin d’administrer un soin à tous les oiseaux, le directeur veut donc former trois groupes, numérotés de $1$ à $3$, constitués chacun de $8$ rapaces.
   **Affirmation 2 :** Le nombre de façons de répartir les rapaces dans les groupes $1$ à $3$ est :
   $$\dfrac{24!}{(8!)^3}$$
3. Soit $f$ une fonction définie et dérivable sur $\mathbb{R}$, solution de l’équation différentielle :
   $$y' = -y + 1$$
   **Affirmation 3 :** La fonction $g$ définie pour tout $x \in \mathbb{R}$ par $g(x) = f(x) - 1$ vérifie
   $$g' = -g.$$
4. La suite $(u_n)$ est définie pour tout entier naturel $n$ non nul par :
   $$u_n = \dfrac{\sin(n)}{n}$$
   **Affirmation 4 :** La suite $(u_n)$ n’admet pas de limite.
5. On a tracé ci-dessous la parabole d’équation $y = -x^2 + 4x + 1$ et la droite d’équation $y = x + 1$.

   <figure class="fig"><svg viewBox="0 0 236 240" width="236" height="240" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="216.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="48.0" y1="12.0" x2="48.0" y2="216.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="82.0" y1="12.0" x2="82.0" y2="216.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="116.0" y1="12.0" x2="116.0" y2="216.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="150.0" y1="12.0" x2="150.0" y2="216.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="184.0" y1="12.0" x2="184.0" y2="216.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="218.0" y1="12.0" x2="218.0" y2="216.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="216.0" x2="218.0" y2="216.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="182.0" x2="218.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="148.0" x2="218.0" y2="148.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="114.0" x2="218.0" y2="114.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="80.0" x2="218.0" y2="80.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="46.0" x2="218.0" y2="46.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="218.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="182.0" x2="227.0" y2="182.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="48.0" y1="216.0" x2="48.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M222.0 178.0L228.0 182.0L222.0 186.0M44.0 8.0L48.0 2.0L52.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="48.0,148.0 49.3,142.9 50.5,138.0 51.8,133.1 53.1,128.4 54.4,123.7 55.7,119.1 56.9,114.6 58.2,110.3 59.5,106.0 60.8,101.8 62.0,97.7 63.3,93.7 64.6,89.8 65.8,86.0 67.1,82.3 68.4,78.6 69.7,75.1 71.0,71.7 72.2,68.4 73.5,65.1 74.8,62.0 76.0,58.9 77.3,56.0 78.6,53.1 79.9,50.4 81.2,47.7 82.4,45.2 83.7,42.7 85.0,40.3 86.2,38.0 87.5,35.8 88.8,33.8 90.1,31.8 91.3,29.9 92.6,28.1 93.9,26.4 95.2,24.8 96.4,23.2 97.7,21.8 99.0,20.5 100.3,19.3 101.6,18.1 102.8,17.1 104.1,16.2 105.4,15.3 106.7,14.6 107.9,13.9 109.2,13.4 110.5,12.9 111.8,12.5 113.0,12.3 114.3,12.1 115.6,12.0 116.8,12.0 118.1,12.1 119.4,12.3 120.7,12.6 121.9,13.0 123.2,13.5 124.5,14.1 125.8,14.8 127.1,15.6 128.3,16.5 129.6,17.4 130.9,18.5 132.2,19.7 133.4,20.9 134.7,22.3 136.0,23.7 137.2,25.3 138.5,26.9 139.8,28.7 141.1,30.5 142.3,32.4 143.6,34.4 144.9,36.6 146.2,38.8 147.4,41.1 148.7,43.5 150.0,46.0 150.0,46.0 148.7,47.3 147.4,48.6 146.2,49.8 144.9,51.1 143.6,52.4 142.3,53.7 141.1,54.9 139.8,56.2 138.5,57.5 137.2,58.8 136.0,60.0 134.7,61.3 133.4,62.6 132.2,63.8 130.9,65.1 129.6,66.4 128.3,67.7 127.1,68.9 125.8,70.2 124.5,71.5 123.2,72.8 121.9,74.1 120.7,75.3 119.4,76.6 118.1,77.9 116.8,79.2 115.6,80.4 114.3,81.7 113.0,83.0 111.8,84.2 110.5,85.5 109.2,86.8 107.9,88.1 106.7,89.3 105.4,90.6 104.1,91.9 102.8,93.2 101.6,94.4 100.3,95.7 99.0,97.0 97.7,98.3 96.4,99.6 95.2,100.8 93.9,102.1 92.6,103.4 91.3,104.7 90.1,105.9 88.8,107.2 87.5,108.5 86.2,109.8 85.0,111.0 83.7,112.3 82.4,113.6 81.2,114.8 79.9,116.1 78.6,117.4 77.3,118.7 76.0,119.9 74.8,121.2 73.5,122.5 72.2,123.8 71.0,125.1 69.7,126.3 68.4,127.6 67.1,128.9 65.8,130.2 64.6,131.4 63.3,132.7 62.0,134.0 60.8,135.2 59.5,136.5 58.2,137.8 56.9,139.1 55.7,140.3 54.4,141.6 53.1,142.9 51.8,144.2 50.5,145.4 49.3,146.7 48.0,148.0" fill="#C9D6FF" fill-opacity=".8"/><polyline points="32.7,216.0 33.5,211.9 34.4,207.8 35.2,203.8 36.1,199.8 37.0,195.8 37.8,191.9 38.6,188.0 39.5,184.1 40.4,180.3 41.2,176.6 42.0,172.8 42.9,169.2 43.8,165.5 44.6,161.9 45.5,158.4 46.3,154.9 47.1,151.4 48.0,148.0 48.8,144.6 49.7,141.3 50.5,138.0 51.4,134.7 52.2,131.5 53.1,128.4 54.0,125.2 54.8,122.2 55.7,119.1 56.5,116.1 57.3,113.2 58.2,110.3 59.0,107.4 59.9,104.6 60.8,101.8 61.6,99.0 62.5,96.3 63.3,93.7 64.2,91.1 65.0,88.5 65.8,86.0 66.7,83.5 67.5,81.0 68.4,78.6 69.2,76.3 70.1,74.0 71.0,71.7 71.8,69.5 72.7,67.3 73.5,65.1 74.3,63.0 75.2,61.0 76.0,58.9 76.9,57.0 77.8,55.0 78.6,53.1 79.5,51.3 80.3,49.5 81.2,47.7 82.0,46.0 82.8,44.3 83.7,42.7 84.6,41.1 85.4,39.5 86.2,38.0 87.1,36.6 87.9,35.1 88.8,33.8 89.7,32.4 90.5,31.1 91.3,29.9 92.2,28.7 93.1,27.5 93.9,26.4 94.8,25.3 95.6,24.2 96.4,23.2 97.3,22.3 98.2,21.4 99.0,20.5 99.8,19.7 100.7,18.9 101.6,18.1 102.4,17.4 103.2,16.8 104.1,16.2 104.9,15.6 105.8,15.1 106.7,14.6 107.5,14.1 108.3,13.7 109.2,13.4 110.1,13.0 110.9,12.8 111.8,12.5 112.6,12.3 113.4,12.2 114.3,12.1 115.2,12.0 116.0,12.0 116.8,12.0 117.7,12.1 118.6,12.2 119.4,12.3 120.2,12.5 121.1,12.8 121.9,13.0 122.8,13.4 123.7,13.7 124.5,14.1 125.3,14.6 126.2,15.1 127.1,15.6 127.9,16.2 128.8,16.8 129.6,17.4 130.4,18.1 131.3,18.9 132.2,19.7 133.0,20.5 133.8,21.4 134.7,22.3 135.6,23.2 136.4,24.2 137.2,25.3 138.1,26.4 138.9,27.5 139.8,28.7 140.7,29.9 141.5,31.1 142.3,32.4 143.2,33.8 144.1,35.1 144.9,36.6 145.8,38.0 146.6,39.5 147.4,41.1 148.3,42.7 149.2,44.3 150.0,46.0 150.9,47.7 151.7,49.5 152.6,51.3 153.4,53.1 154.2,55.0 155.1,57.0 155.9,58.9 156.8,61.0 157.6,63.0 158.5,65.1 159.4,67.3 160.2,69.5 161.1,71.7 161.9,74.0 162.8,76.3 163.6,78.6 164.4,81.0 165.3,83.5 166.1,86.0 167.0,88.5 167.9,91.1 168.7,93.7 169.6,96.3 170.4,99.0 171.2,101.8 172.1,104.6 172.9,107.4 173.8,110.3 174.6,113.2 175.5,116.1 176.4,119.1 177.2,122.2 178.1,125.2 178.9,128.4 179.8,131.5 180.6,134.7 181.4,138.0 182.3,141.3 183.1,144.6 184.0,148.0 184.9,151.4 185.7,154.9 186.6,158.4 187.4,161.9 188.2,165.5 189.1,169.2 189.9,172.8 190.8,176.6 191.6,180.3 192.5,184.1 193.4,188.0 194.2,191.9 195.1,195.8 195.9,199.8 196.8,203.8 197.6,207.8 198.4,211.9 199.3,216.0" fill="none" stroke="#FF5A4E" stroke-width="2.3" stroke-linejoin="round"/><polyline points="14.0,182.0 14.9,181.1 15.7,180.3 16.5,179.4 17.4,178.6 18.2,177.8 19.1,176.9 20.0,176.1 20.8,175.2 21.6,174.4 22.5,173.5 23.4,172.6 24.2,171.8 25.0,170.9 25.9,170.1 26.8,169.2 27.6,168.4 28.5,167.6 29.3,166.7 30.1,165.9 31.0,165.0 31.9,164.1 32.7,163.3 33.5,162.4 34.4,161.6 35.2,160.8 36.1,159.9 37.0,159.1 37.8,158.2 38.6,157.4 39.5,156.5 40.4,155.6 41.2,154.8 42.0,153.9 42.9,153.1 43.8,152.2 44.6,151.4 45.5,150.6 46.3,149.7 47.1,148.9 48.0,148.0 48.8,147.2 49.7,146.3 50.5,145.4 51.4,144.6 52.2,143.8 53.1,142.9 54.0,142.1 54.8,141.2 55.7,140.3 56.5,139.5 57.3,138.7 58.2,137.8 59.0,136.9 59.9,136.1 60.8,135.2 61.6,134.4 62.5,133.6 63.3,132.7 64.2,131.8 65.0,131.0 65.8,130.2 66.7,129.3 67.5,128.4 68.4,127.6 69.2,126.8 70.1,125.9 71.0,125.1 71.8,124.2 72.7,123.3 73.5,122.5 74.3,121.7 75.2,120.8 76.0,119.9 76.9,119.1 77.8,118.2 78.6,117.4 79.5,116.6 80.3,115.7 81.2,114.8 82.0,114.0 82.8,113.2 83.7,112.3 84.6,111.4 85.4,110.6 86.2,109.8 87.1,108.9 87.9,108.1 88.8,107.2 89.7,106.3 90.5,105.5 91.3,104.7 92.2,103.8 93.1,102.9 93.9,102.1 94.8,101.2 95.6,100.4 96.4,99.6 97.3,98.7 98.2,97.8 99.0,97.0 99.8,96.2 100.7,95.3 101.6,94.4 102.4,93.6 103.2,92.8 104.1,91.9 104.9,91.1 105.8,90.2 106.7,89.3 107.5,88.5 108.3,87.7 109.2,86.8 110.1,85.9 110.9,85.1 111.8,84.2 112.6,83.4 113.4,82.6 114.3,81.7 115.2,80.8 116.0,80.0 116.8,79.2 117.7,78.3 118.6,77.4 119.4,76.6 120.2,75.8 121.1,74.9 121.9,74.1 122.8,73.2 123.7,72.3 124.5,71.5 125.3,70.7 126.2,69.8 127.1,68.9 127.9,68.1 128.8,67.2 129.6,66.4 130.4,65.6 131.3,64.7 132.2,63.8 133.0,63.0 133.8,62.2 134.7,61.3 135.6,60.4 136.4,59.6 137.2,58.8 138.1,57.9 138.9,57.1 139.8,56.2 140.7,55.3 141.5,54.5 142.3,53.7 143.2,52.8 144.1,51.9 144.9,51.1 145.8,50.2 146.6,49.4 147.4,48.6 148.3,47.7 149.2,46.8 150.0,46.0 150.9,45.1 151.7,44.3 152.6,43.4 153.4,42.6 154.2,41.8 155.1,40.9 155.9,40.1 156.8,39.2 157.6,38.4 158.5,37.5 159.4,36.6 160.2,35.8 161.1,34.9 161.9,34.1 162.8,33.2 163.6,32.4 164.4,31.6 165.3,30.7 166.1,29.9 167.0,29.0 167.9,28.1 168.7,27.3 169.6,26.4 170.4,25.6 171.2,24.8 172.1,23.9 172.9,23.1 173.8,22.2 174.6,21.4 175.5,20.5 176.4,19.6 177.2,18.8 178.1,17.9 178.9,17.1 179.8,16.2 180.6,15.4 181.4,14.6 182.3,13.7 183.1,12.9 184.0,12.0 184.0,12.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="82.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="116.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="150.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="184.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="218.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="54.0" y="220.0" fill="#0A0F1F" font-size="10.5" text-anchor="start" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="42.0" y="148.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="42.0" y="118.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="42.0" y="84.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="42.0" y="50.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="42.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="54.0" y="196.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="700">O</text></svg></figure>


   **Affirmation 5 :** L’aire du domaine grisé est égale à $6{,}5$ unités d’aire.

::: corrige
1. **Affirmation 1 : vraie.** $f'(x) = \mathrm{e}^{(x^2)} + x \times 2x\,\mathrm{e}^{(x^2)} = \left(1 + 2x^2\right)\mathrm{e}^{(x^2)}$, puis :
   $f''(x) = 4x\,\mathrm{e}^{(x^2)} + \left(1 + 2x^2\right) \times 2x\,\mathrm{e}^{(x^2)} = 2x\left(2x^2 + 3\right)\mathrm{e}^{(x^2)}$
   $2x^2 + 3 > 0$ et $\mathrm{e}^{(x^2)} > 0$ : $f''(x)$ est du signe de $x$. Sur $]-\infty \,;\, 0]$, $f''(x) \leqslant 0$, donc $f$ est concave.
2. **Affirmation 2 : vraie.** On choisit les $8$ rapaces du groupe $1$ parmi $24$, puis les $8$ du groupe $2$ parmi les $16$ restants. Les $8$ derniers forment le groupe $3$.
   $$\dbinom{24}{8} \times \dbinom{16}{8} = \dfrac{24!}{8! \times 16!} \times \dfrac{16!}{8! \times 8!} = \dfrac{24!}{(8!)^3}$$
3. **Affirmation 3 : vraie.** $g'(x) = f'(x) = -f(x) + 1 = -\big(f(x) - 1\big) = -g(x)$
4. **Affirmation 4 : fausse.** Pour tout entier $n \geqslant 1$, $-1 \leqslant \sin(n) \leqslant 1$, donc $-\dfrac{1}{n} \leqslant u_n \leqslant \dfrac{1}{n}$. Or $-\dfrac{1}{n}$ et $\dfrac{1}{n}$ tendent vers $0$. D’après le théorème des gendarmes, $(u_n)$ converge vers $0$.
5. **Affirmation 5 : fausse.** $-x^2 + 4x + 1 = x + 1 \iff -x^2 + 3x = 0 \iff x = 0$ ou $x = 3$. Entre $0$ et $3$, la parabole est au-dessus de la droite. L’aire est :
   $$\int_0^3 \big((-x^2 + 4x + 1) - (x + 1)\big)\,\mathrm{d}x = \int_0^3 (-x^2 + 3x)\,\mathrm{d}x = \left[-\dfrac{x^3}{3} + \dfrac{3x^2}{2}\right]_0^3 = -9 + \dfrac{27}{2} = 4{,}5$$
   L’aire est égale à $4{,}5$ unités d’aire.

*À revoir : chapitre 2 (limites de suites), chapitre 5 (convexité), chapitre 8 (équations différentielles), chapitre 9 (calcul intégral), chapitre 10 (combinatoire).*
:::

