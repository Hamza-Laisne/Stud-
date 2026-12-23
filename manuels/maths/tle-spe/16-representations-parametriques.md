---
titre: Représentations paramétriques et équations cartésiennes
niveau: Terminale spécialité
matiere: maths
numero: 16
objectifs: Utiliser une représentation paramétrique de droite | Déterminer une équation cartésienne de plan | Calculer des intersections | Calculer un projeté orthogonal et une distance
---

## Le cours

*Dans tout ce chapitre, on utilise un repère orthonormé de l’espace.*

### 1. Représentation paramétrique d’une droite

::: thm
$d$ est la droite passant par $A(x_A \,;\, y_A \,;\, z_A)$ et de vecteur directeur $\vec{u}\begin{pmatrix} a \\ b \\ c \end{pmatrix}$. Un point $M(x \,;\, y \,;\, z)$ est sur $d$ si, et seulement si, il existe un réel $t$ tel que :
$$\begin{cases} x = x_A + at \\ y = y_A + bt \\ z = z_A + ct \end{cases}$$
Ce système est une **représentation paramétrique** de $d$. Le réel $t$ est le **paramètre**.
:::

::: exemple Démonstration
$M$ est sur $d$ si, et seulement si, il existe un réel $t$ tel que $\overrightarrow{AM} = t\vec{u}$, soit $x - x_A = at$, $y - y_A = bt$ et $z - z_A = ct$.
:::

::: methode Écrire et utiliser une représentation paramétrique
Exemple : $A(1 \,;\, 2 \,;\, 0)$ et $B(3 \,;\, 1 \,;\, 4)$.
1. **Un vecteur directeur** de $(AB)$ est $\overrightarrow{AB}\begin{pmatrix} 2 \\ -1 \\ 4 \end{pmatrix}$.
2. **Une représentation paramétrique** est $\begin{cases} x = 1 + 2t \\ y = 2 - t \\ z = 4t \end{cases}$, avec $t \in \mathbb{R}$.
3. **Un point est-il sur la droite ?** Pour $C(5 \,;\, 0 \,;\, 8)$ : $5 = 1 + 2t$ donne $t = 2$. On vérifie : $2 - 2 = 0$ et $4 \times 2 = 8$. Oui, $C$ est sur $(AB)$.
:::

::: attention
Une droite a une infinité de représentations paramétriques : on peut changer de point et de vecteur directeur. Quand on étudie deux droites, on utilise deux lettres différentes, $t$ et $s$, pour les paramètres.
:::

### 2. Équation cartésienne d’un plan

::: thm
- Un plan de vecteur normal $\vec{n}\begin{pmatrix} a \\ b \\ c \end{pmatrix}$ a une équation de la forme $ax + by + cz + d = 0$, où $d$ est un réel. C’est une **équation cartésienne** du plan.
- Réciproquement, si $a$, $b$ et $c$ ne sont pas tous nuls, l’ensemble des points $M(x \,;\, y \,;\, z)$ tels que $ax + by + cz + d = 0$ est un plan de vecteur normal $\vec{n}\begin{pmatrix} a \\ b \\ c \end{pmatrix}$.
:::

::: exemple Démonstration
**Sens direct.** Le plan passe par un point $A(x_A \,;\, y_A \,;\, z_A)$. $M$ est dans le plan si, et seulement si, $\overrightarrow{AM} \cdot \vec{n} = 0$, soit $a(x - x_A) + b(y - y_A) + c(z - z_A) = 0$. On développe et on pose $d = -ax_A - by_A - cz_A$.
**Réciproque.** L’un des nombres $a$, $b$ ou $c$ n’est pas nul, par exemple $a$. Le point $A\left(-\dfrac{d}{a} \,;\, 0 \,;\, 0\right)$ vérifie l’équation. Alors $ax + by + cz + d = a\left(x + \dfrac{d}{a}\right) + by + cz = \overrightarrow{AM} \cdot \vec{n}$. L’équation équivaut à $\overrightarrow{AM} \cdot \vec{n} = 0$ : c’est le plan passant par $A$ et de vecteur normal $\vec{n}$.
:::

::: methode Déterminer une équation de plan
Exemple : le plan passant par $A(2 \,;\, 1 \,;\, -1)$ et de vecteur normal $\vec{n}\begin{pmatrix} 3 \\ -1 \\ 2 \end{pmatrix}$.
1. L’équation est de la forme $3x - y + 2z + d = 0$.
2. $A$ est dans le plan : $3 \times 2 - 1 + 2 \times (-1) + d = 0$, soit $3 + d = 0$, donc $d = -3$.
3. Une équation du plan est $3x - y + 2z - 3 = 0$.
:::

### 3. Intersections

::: methode Une droite et un plan
Exemple : $d$ : $\begin{cases} x = 1 + t \\ y = 2t \\ z = 3 - t \end{cases}$ et $\mathcal{P}$ : $2x + y + z - 8 = 0$.
1. **Position relative** : $\vec{u}\begin{pmatrix} 1 \\ 2 \\ -1 \end{pmatrix}$ et $\vec{n}\begin{pmatrix} 2 \\ 1 \\ 1 \end{pmatrix}$. $\vec{u} \cdot \vec{n} = 2 + 2 - 1 = 3 \neq 0$ : $d$ et $\mathcal{P}$ sont sécants.
2. **On remplace** $x$, $y$ et $z$ dans l’équation du plan : $2(1 + t) + 2t + (3 - t) - 8 = 0$, soit $3t - 3 = 0$, donc $t = 1$.
3. **On calcule le point** avec $t = 1$ : $(2 \,;\, 2 \,;\, 2)$.
:::

::: prop
$\vec{u}$ est un vecteur directeur de $d$ et $\vec{n}$ est un vecteur normal à $\mathcal{P}$.
- Si $\vec{u} \cdot \vec{n} \neq 0$, $d$ et $\mathcal{P}$ sont sécants.
- Si $\vec{u} \cdot \vec{n} = 0$, $d$ est parallèle à $\mathcal{P}$. On teste un point de $d$ : s’il est dans $\mathcal{P}$, $d$ est contenue dans $\mathcal{P}$ ; sinon, ils n’ont aucun point commun.
:::

::: methode Deux plans sécants
Exemple : $\mathcal{P}$ : $x + y + z - 3 = 0$ et $\mathcal{Q}$ : $x - y + 2z = 0$.
1. Les vecteurs normaux $\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$ et $\begin{pmatrix} 1 \\ -1 \\ 2 \end{pmatrix}$ ne sont pas colinéaires : les plans sont sécants suivant une droite.
2. On pose $z = 2t$ et on résout $\begin{cases} x + y = 3 - 2t \\ x - y = -4t \end{cases}$ : on obtient $2x = 3 - 6t$ et $2y = 3 + 2t$.
3. L’intersection est la droite $\begin{cases} x = 1{,}5 - 3t \\ y = 1{,}5 + t \\ z = 2t \end{cases}$, avec $t \in \mathbb{R}$.
:::

### 4. Projeté orthogonal et distance

::: methode Projeter un point sur un plan
Exemple : $A(3 \,;\, 3 \,;\, 4)$ et $\mathcal{P}$ : $x + 2y + 2z - 8 = 0$.
1. La droite passant par $A$ et orthogonale à $\mathcal{P}$ a pour vecteur directeur $\vec{n}\begin{pmatrix} 1 \\ 2 \\ 2 \end{pmatrix}$ : $\begin{cases} x = 3 + t \\ y = 3 + 2t \\ z = 4 + 2t \end{cases}$
2. On cherche son intersection avec $\mathcal{P}$ : $(3 + t) + 2(3 + 2t) + 2(4 + 2t) - 8 = 0$, soit $9t + 9 = 0$, donc $t = -1$.
3. Le projeté est $H(2 \,;\, 1 \,;\, 2)$. La distance de $A$ à $\mathcal{P}$ est $AH = \sqrt{1 + 4 + 4} = 3$.
:::

::: methode Projeter un point sur une droite
1. On écrit les coordonnées du projeté $H$ en fonction du paramètre $t$ de la droite.
2. On traduit $\overrightarrow{AH} \cdot \vec{u} = 0$ : on obtient une équation du premier degré.
3. On calcule $t$, puis $H$, puis $AH$.
:::

## Exercices

### Niveau 1 · Lire et écrire

#### Exercice Lire une représentation paramétrique {Échauffement}
$d$ a pour représentation paramétrique $\begin{cases} x = 1 + 2t \\ y = -t \\ z = 3 + 4t \end{cases}$, avec $t \in \mathbb{R}$.
1. Donner un vecteur directeur de $d$ et les coordonnées de deux points de $d$.
2. $A(5 \,;\, -2 \,;\, 11)$ est-il sur $d$ ?
3. $B(-1 \,;\, 1 \,;\, 0)$ est-il sur $d$ ?

::: corrige
1. $\vec{u}\begin{pmatrix} 2 \\ -1 \\ 4 \end{pmatrix}$. Pour $t = 0$ : $(1 \,;\, 0 \,;\, 3)$. Pour $t = 1$ : $(3 \,;\, -1 \,;\, 7)$.
2. $5 = 1 + 2t$ donne $t = 2$. Alors $-t = -2$ et $3 + 4t = 11$ : oui.
3. $-1 = 1 + 2t$ donne $t = -1$. Alors $-t = 1$, mais $3 + 4t = -1 \neq 0$ : non.
:::

#### Exercice Écrire une représentation paramétrique {Échauffement}
$A(1 \,;\, 2 \,;\, -1)$ et $B(4 \,;\, 0 \,;\, 3)$.
1. Donner une représentation paramétrique de la droite $(AB)$.
2. Le point $C(7 \,;\, -2 \,;\, 7)$ est-il sur $(AB)$ ?
3. Donner une représentation paramétrique de la droite parallèle à $(AB)$ passant par $D(0 \,;\, 1 \,;\, 1)$.

::: corrige
1. $\overrightarrow{AB}\begin{pmatrix} 3 \\ -2 \\ 4 \end{pmatrix}$ : $\begin{cases} x = 1 + 3t \\ y = 2 - 2t \\ z = -1 + 4t \end{cases}$, avec $t \in \mathbb{R}$
2. $7 = 1 + 3t$ donne $t = 2$. $2 - 4 = -2$ et $-1 + 8 = 7$ : oui.
3. $\begin{cases} x = 3t \\ y = 1 - 2t \\ z = 1 + 4t \end{cases}$, avec $t \in \mathbb{R}$
:::

#### Exercice Écrire une équation de plan {Échauffement}
$\mathcal{P}$ est le plan passant par $A(2 \,;\, -1 \,;\, 3)$ et de vecteur normal $\vec{n}\begin{pmatrix} 1 \\ 4 \\ -2 \end{pmatrix}$.
1. Déterminer une équation cartésienne de $\mathcal{P}$.
2. $B(0 \,;\, 0 \,;\, 4)$ et $C(1 \,;\, 1 \,;\, 1)$ sont-ils dans $\mathcal{P}$ ?

::: corrige
1. $x + 4y - 2z + d = 0$. Avec $A$ : $2 - 4 - 6 + d = 0$, donc $d = 8$. Une équation est $x + 4y - 2z + 8 = 0$.
2. $B$ : $0 + 0 - 8 + 8 = 0$, oui. $C$ : $1 + 4 - 2 + 8 = 11 \neq 0$, non.
:::

#### Exercice Lire des équations de plans {Échauffement}
$\mathcal{P}$ : $2x - y + 5z - 3 = 0$, $\mathcal{Q}$ : $-4x + 2y - 10z + 1 = 0$ et $\mathcal{R}$ : $x + 2y - 3 = 0$.
1. Donner un vecteur normal à chaque plan.
2. $\mathcal{P}$ et $\mathcal{Q}$ sont-ils parallèles ? Sont-ils confondus ?
3. Montrer que $\mathcal{P}$ et $\mathcal{R}$ sont perpendiculaires.

::: corrige
1. $\vec{n_1}\begin{pmatrix} 2 \\ -1 \\ 5 \end{pmatrix}$, $\vec{n_2}\begin{pmatrix} -4 \\ 2 \\ -10 \end{pmatrix}$ et $\vec{n_3}\begin{pmatrix} 1 \\ 2 \\ 0 \end{pmatrix}$
2. $\vec{n_2} = -2\vec{n_1}$ : ils sont parallèles. $(0 \,;\, -3 \,;\, 0)$ est dans $\mathcal{P}$, mais pas dans $\mathcal{Q}$, car $-6 + 1 \neq 0$ : ils ne sont pas confondus.
3. $\vec{n_1} \cdot \vec{n_3} = 2 - 2 + 0 = 0$ : les vecteurs normaux sont orthogonaux.
:::

### Niveau 2 · Intersections, projetés

#### Exercice Une droite et un plan
$\mathcal{P}$ : $2x + y + z - 8 = 0$. Étudier la position relative de chaque droite (de paramètre $t \in \mathbb{R}$) et de $\mathcal{P}$. Donner le point d’intersection s’il est unique.
1. $d_1$ : $\begin{cases} x = 1 + t \\ y = 2 - t \\ z = 3t \end{cases}$
2. $d_2$ : $\begin{cases} x = t \\ y = -2t \\ z = 1 \end{cases}$
3. $d_3$ : $\begin{cases} x = 3 + t \\ y = 1 - 2t \\ z = 1 \end{cases}$

::: corrige
1. On remplace : $2(1 + t) + (2 - t) + 3t - 8 = 4t - 4$. Il est nul pour $t = 1$ : $d_1$ et $\mathcal{P}$ sont sécants au point $(2 \,;\, 1 \,;\, 3)$.
2. $2t - 2t + 1 - 8 = -7 \neq 0$ : aucun point commun. $d_2$ est parallèle à $\mathcal{P}$.
3. $2(3 + t) + (1 - 2t) + 1 - 8 = 0$ pour tout $t$ : $d_3$ est contenue dans $\mathcal{P}$.
:::

#### Exercice Projeter sur un plan
$A(5 \,;\, 1 \,;\, 4)$ et $\mathcal{P}$ : $2x - y + 2z - 8 = 0$.
1. Donner une représentation paramétrique de la droite passant par $A$ et orthogonale à $\mathcal{P}$.
2. Déterminer les coordonnées du projeté orthogonal $H$ de $A$ sur $\mathcal{P}$.
3. Calculer la distance de $A$ à $\mathcal{P}$.

::: corrige
1. Un vecteur directeur est $\vec{n}\begin{pmatrix} 2 \\ -1 \\ 2 \end{pmatrix}$ : $\begin{cases} x = 5 + 2t \\ y = 1 - t \\ z = 4 + 2t \end{cases}$, avec $t \in \mathbb{R}$
2. $2(5 + 2t) - (1 - t) + 2(4 + 2t) - 8 = 9t + 9 = 0$ donne $t = -1$ : $H(3 \,;\, 2 \,;\, 2)$.
3. $\overrightarrow{AH}(-2 \,;\, 1 \,;\, -2)$ : $AH = \sqrt{4 + 1 + 4} = 3$.
:::

#### Exercice Projeter sur une droite
$A(6 \,;\, 1 \,;\, 0)$ et $d$ : $\begin{cases} x = 1 + t \\ y = 2t \\ z = 1 - 2t \end{cases}$, avec $t \in \mathbb{R}$.
1. $A$ est-il sur $d$ ?
2. $M$ est le point de $d$ de paramètre $t$. Exprimer $\overrightarrow{AM} \cdot \vec{u}$ en fonction de $t$, où $\vec{u}$ est un vecteur directeur de $d$.
3. En déduire le projeté orthogonal $H$ de $A$ sur $d$, puis la distance de $A$ à $d$.

::: corrige
1. $6 = 1 + t$ donne $t = 5$, mais $2 \times 5 = 10 \neq 1$ : non.
2. $\overrightarrow{AM}(t - 5 \,;\, 2t - 1 \,;\, 1 - 2t)$ et $\vec{u}(1 \,;\, 2 \,;\, -2)$ : $\overrightarrow{AM} \cdot \vec{u} = (t - 5) + 2(2t - 1) - 2(1 - 2t) = 9t - 9$.
3. Il est nul pour $t = 1$ : $H(2 \,;\, 2 \,;\, -1)$. $\overrightarrow{AH}(-4 \,;\, 1 \,;\, -1)$ : $AH = \sqrt{18} = 3\sqrt{2}$.
:::

#### Exercice Position de deux droites
$d_1$ : $\begin{cases} x = 1 + t \\ y = 2t \\ z = 3 - t \end{cases}$, avec $t \in \mathbb{R}$. Étudier la position relative de $d_1$ et de chaque droite (de paramètre $s \in \mathbb{R}$). Donner le point d’intersection s’il existe.
1. $d_2$ : $\begin{cases} x = 1 + s \\ y = 3 - s \\ z = 2s \end{cases}$
2. $d_3$ : $\begin{cases} x = 2s \\ y = 4s \\ z = -2s \end{cases}$
3. $d_4$ : $\begin{cases} x = 1 \\ y = s \\ z = s \end{cases}$

::: corrige
1. Les vecteurs directeurs $(1 \,;\, 2 \,;\, -1)$ et $(1 \,;\, -1 \,;\, 2)$ ne sont pas colinéaires. $1 + t = 1 + s$ donne $s = t$, puis $2t = 3 - t$ donne $t = 1$. On vérifie la cote : $3 - 1 = 2$ et $2 \times 1 = 2$. Les droites sont sécantes en $(2 \,;\, 2 \,;\, 2)$.
2. $(2 \,;\, 4 \,;\, -2) = 2(1 \,;\, 2 \,;\, -1)$ : elles sont parallèles. $O(0 \,;\, 0 \,;\, 0)$ est sur $d_3$. Est-il sur $d_1$ ? $0 = 1 + t$ donne $t = -1$, mais $2t = -2 \neq 0$. Elles sont strictement parallèles.
3. $(1 \,;\, 2 \,;\, -1)$ et $(0 \,;\, 1 \,;\, 1)$ ne sont pas colinéaires. $1 + t = 1$ donne $t = 0$. Alors $y = 0$ donne $s = 0$ et $z = 3$ donne $s = 3$ : c’est impossible. Elles n’ont aucun point commun : elles ne sont pas coplanaires.
:::

#### Exercice Vrai ou faux ?
Justifier chaque réponse.
1. $\begin{cases} x = 1 + 2t \\ y = t \\ z = -t \end{cases}$ et $\begin{cases} x = 3 - 4s \\ y = 1 - 2s \\ z = -1 + 2s \end{cases}$ sont deux représentations de la même droite.
2. Dans l’espace, $x + y = 1$ est l’équation d’une droite.
3. Le plan d’équation $x + y + z = 0$ passe par l’origine du repère.
4. La distance de $A(1 \,;\, 1 \,;\, 1)$ au plan d’équation $x + y + z = 0$ est $3$.
5. Les plans d’équations $x - y = 0$ et $x + y + 3z = 1$ sont perpendiculaires.

::: corrige
1. Vrai : $(-4 \,;\, -2 \,;\, 2) = -2(2 \,;\, 1 \,;\, -1)$, donc les droites sont parallèles, et le point $(3 \,;\, 1 \,;\, -1)$ de la seconde est sur la première (pour $t = 1$).
2. Faux : c’est l’équation d’un plan, de vecteur normal $(1 \,;\, 1 \,;\, 0)$.
3. Vrai : $0 + 0 + 0 = 0$.
4. Faux : $\overrightarrow{OA}(1 \,;\, 1 \,;\, 1)$ est normal au plan et $O$ est dans le plan. Le projeté de $A$ est $O$, et la distance est $OA = \sqrt{3}$.
5. Vrai : $(1 \,;\, -1 \,;\, 0)$ et $(1 \,;\, 1 \,;\, 3)$ ont pour produit scalaire $1 - 1 + 0 = 0$.
:::

### Niveau 3 · Combiner les méthodes

#### Exercice Un plan passant par trois points
$A(1 \,;\, 0 \,;\, 2)$, $B(2 \,;\, 1 \,;\, 0)$ et $C(0 \,;\, 2 \,;\, 1)$.
1. Montrer que $A$, $B$ et $C$ définissent un plan.
2. $\vec{n}\begin{pmatrix} a \\ b \\ c \end{pmatrix}$ est un vecteur normal à ce plan. Écrire un système vérifié par $a$, $b$ et $c$.
3. En choisissant $c = 1$, déterminer un vecteur normal au plan.
4. En déduire une équation cartésienne du plan $(ABC)$.

::: corrige
1. $\overrightarrow{AB}(1 \,;\, 1 \,;\, -2)$ et $\overrightarrow{AC}(-1 \,;\, 2 \,;\, -1)$ ne sont pas colinéaires.
2. $\vec{n} \cdot \overrightarrow{AB} = 0$ et $\vec{n} \cdot \overrightarrow{AC} = 0$ : $\begin{cases} a + b - 2c = 0 \\ -a + 2b - c = 0 \end{cases}$
3. Avec $c = 1$ : $a + b = 2$ et $-a + 2b = 1$. On additionne : $3b = 3$, donc $b = 1$ et $a = 1$. $\vec{n}\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$ convient.
4. $x + y + z + d = 0$, avec $A$ : $3 + d = 0$. Une équation est $x + y + z - 3 = 0$. (On vérifie : $B$ et $C$ ont bien une somme de coordonnées égale à $3$.)
:::

#### Exercice L’intersection de deux plans
$\mathcal{P}$ : $x + y - z - 1 = 0$ et $\mathcal{Q}$ : $2x - y + z - 5 = 0$.
1. Montrer que $\mathcal{P}$ et $\mathcal{Q}$ sont perpendiculaires.
2. Déterminer une représentation paramétrique de leur droite d’intersection $\Delta$.
3. $\mathcal{R}$ : $x + y + z - 5 = 0$. Déterminer le point commun aux trois plans.

::: corrige
1. $(1 \,;\, 1 \,;\, -1) \cdot (2 \,;\, -1 \,;\, 1) = 2 - 1 - 1 = 0$ : les vecteurs normaux sont orthogonaux.
2. On additionne les deux équations : $3x - 6 = 0$, donc $x = 2$. La première donne alors $y = z - 1$. En posant $z = t$ : $\begin{cases} x = 2 \\ y = -1 + t \\ z = t \end{cases}$, avec $t \in \mathbb{R}$.
3. On remplace dans l’équation de $\mathcal{R}$ : $2 + (-1 + t) + t - 5 = 0$, soit $2t = 4$, donc $t = 2$. Le point est $(2 \,;\, 1 \,;\, 2)$.
:::

#### Exercice Deux plans dans un cube
$ABCDEFGH$ est un cube d’arête $1$, avec le repère $(A \,;\, \overrightarrow{AB} \,;\, \overrightarrow{AD} \,;\, \overrightarrow{AE})$.

<figure class="fig"><svg viewBox="0 0 237 224" width="237" height="224" font-family="Inter"><polygon points="156.0,197.6 80.6,156.0 26.0,67.6" fill="#DCE5FF" fill-opacity=".55"/><polygon points="210.6,156.0 156.0,67.6 80.6,26.0" fill="#FFE1DC" fill-opacity=".55"/><line x1="26.0" y1="197.6" x2="80.6" y2="156.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="80.6" y1="156.0" x2="210.6" y2="156.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="80.6" y1="156.0" x2="80.6" y2="26.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="156.0" y1="197.6" x2="80.6" y2="156.0" stroke="#2F5BFF" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="80.6" y1="156.0" x2="26.0" y2="67.6" stroke="#2F5BFF" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="210.6" y1="156.0" x2="80.6" y2="26.0" stroke="#FF5A4E" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="26.0" y1="197.6" x2="156.0" y2="197.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="156.0" y1="197.6" x2="210.6" y2="156.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="67.6" x2="156.0" y2="67.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="156.0" y1="67.6" x2="210.6" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="210.6" y1="26.0" x2="80.6" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="80.6" y1="26.0" x2="26.0" y2="67.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="197.6" x2="26.0" y2="67.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="156.0" y1="197.6" x2="156.0" y2="67.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="210.6" y1="156.0" x2="210.6" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="156.0" y1="197.6" x2="26.0" y2="67.6" stroke="#2F5BFF" stroke-width="2.2"/><line x1="210.6" y1="156.0" x2="156.0" y2="67.6" stroke="#FF5A4E" stroke-width="2.2"/><line x1="156.0" y1="67.6" x2="80.6" y2="26.0" stroke="#FF5A4E" stroke-width="2.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="16.5" y="211.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="161.2" y="214.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="222.3" y="166.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="68.6" y="153.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="14.3" y="67.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="173.0" y="76.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">F</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="220.1" y="22.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="75.4" y="19.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text></svg></figure>


1. Vérifier que $x + y + z - 1 = 0$ est une équation du plan $(BDE)$.
2. Déterminer une équation du plan $(CFH)$. Que peut-on en déduire pour les deux plans ?
3. Donner une représentation paramétrique de la droite $(AG)$. Calculer les coordonnées de ses points d’intersection $I$ et $J$ avec les deux plans.
4. Montrer que $AI = IJ = JG$.

::: corrige
1. $B(1 \,;\, 0 \,;\, 0)$, $D(0 \,;\, 1 \,;\, 0)$ et $E(0 \,;\, 0 \,;\, 1)$ vérifient l’équation. Ces points ne sont pas alignés, donc c’est bien le plan $(BDE)$.
2. $C(1 \,;\, 1 \,;\, 0)$, $F(1 \,;\, 0 \,;\, 1)$ et $H(0 \,;\, 1 \,;\, 1)$ vérifient $x + y + z - 2 = 0$ : c’est une équation du plan. Les deux plans ont le même vecteur normal $(1 \,;\, 1 \,;\, 1)$ : ils sont parallèles.
3. $\begin{cases} x = t \\ y = t \\ z = t \end{cases}$, avec $t \in \mathbb{R}$. $3t - 1 = 0$ donne $I\left(\dfrac{1}{3} \,;\, \dfrac{1}{3} \,;\, \dfrac{1}{3}\right)$. $3t - 2 = 0$ donne $J\left(\dfrac{2}{3} \,;\, \dfrac{2}{3} \,;\, \dfrac{2}{3}\right)$.
4. $\overrightarrow{AI} = \overrightarrow{IJ} = \overrightarrow{JG} = \dfrac{1}{3}\overrightarrow{AG}$. Les trois longueurs valent $\dfrac{\sqrt{3}}{3}$.
:::

#### Exercice Une formule pour la distance
$\mathcal{P}$ : $ax + by + cz + d = 0$ est un plan de vecteur normal $\vec{n}$, et $A(x_A \,;\, y_A \,;\, z_A)$ est un point. $H$ est le projeté orthogonal de $A$ sur $\mathcal{P}$.
1. Justifier qu’il existe un réel $t$ tel que $\overrightarrow{AH} = t\vec{n}$.
2. Montrer que $t = -\dfrac{ax_A + by_A + cz_A + d}{a^2 + b^2 + c^2}$.
3. En déduire que $AH = \dfrac{|ax_A + by_A + cz_A + d|}{\sqrt{a^2 + b^2 + c^2}}$.
4. Calculer la distance de $A(1 \,;\, 2 \,;\, 3)$ au plan d’équation $2x + 2y - z + 6 = 0$.

::: corrige
1. $\overrightarrow{AH}$ est normal à $\mathcal{P}$ (ou nul) : il est colinéaire à $\vec{n}$.
2. $H(x_A + ta \,;\, y_A + tb \,;\, z_A + tc)$ est dans $\mathcal{P}$ : $a(x_A + ta) + b(y_A + tb) + c(z_A + tc) + d = 0$. Donc $t(a^2 + b^2 + c^2) = -(ax_A + by_A + cz_A + d)$. On divise par $a^2 + b^2 + c^2$, qui n’est pas nul.
3. $AH = |t| \times \|\vec{n}\| = \dfrac{|ax_A + by_A + cz_A + d|}{a^2 + b^2 + c^2} \times \sqrt{a^2 + b^2 + c^2}$, et on simplifie.
4. $\dfrac{|2 + 4 - 3 + 6|}{\sqrt{4 + 4 + 1}} = \dfrac{9}{3} = 3$
:::

### Niveau 4 · Problèmes

#### Exercice Le volume d’un tétraèdre {Bac}
$A(3 \,;\, 0 \,;\, 0)$, $B(1 \,;\, -2 \,;\, 1)$, $C(0 \,;\, 0 \,;\, 3)$ et $D(5 \,;\, -2 \,;\, 6)$.
1. a. Montrer que $\widehat{BAC} = 45$°.
   b. En déduire que l’aire du triangle $ABC$ est $4{,}5$.
2. Montrer que $\vec{n}\begin{pmatrix} 2 \\ -1 \\ 2 \end{pmatrix}$ est normal au plan $(ABC)$. En déduire une équation cartésienne de ce plan.
3. $\Delta$ est la droite passant par $D$ et orthogonale au plan $(ABC)$. Donner une représentation paramétrique de $\Delta$.
4. Déterminer les coordonnées du projeté orthogonal $H$ de $D$ sur le plan $(ABC)$.
5. Calculer $DH$, puis le volume du tétraèdre $ABCD$.

::: corrige
1. a. $\overrightarrow{AB}(-2 \,;\, -2 \,;\, 1)$ et $\overrightarrow{AC}(-3 \,;\, 0 \,;\, 3)$ : $\overrightarrow{AB} \cdot \overrightarrow{AC} = 6 + 0 + 3 = 9$, $AB = \sqrt{9} = 3$ et $AC = \sqrt{18} = 3\sqrt{2}$. $\cos(\widehat{BAC}) = \dfrac{9}{9\sqrt{2}} = \dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}$, donc $\widehat{BAC} = 45$°.
   b. $\dfrac{1}{2} \times AB \times AC \times \sin(45^\circ) = \dfrac{1}{2} \times 3 \times 3\sqrt{2} \times \dfrac{\sqrt{2}}{2} = 4{,}5$
2. $\vec{n} \cdot \overrightarrow{AB} = -4 + 2 + 2 = 0$ et $\vec{n} \cdot \overrightarrow{AC} = -6 + 6 = 0$ ; $\overrightarrow{AB}$ et $\overrightarrow{AC}$ ne sont pas colinéaires. $2x - y + 2z + d = 0$, avec $A$ : $6 + d = 0$. Une équation est $2x - y + 2z - 6 = 0$.
3. $\begin{cases} x = 5 + 2t \\ y = -2 - t \\ z = 6 + 2t \end{cases}$, avec $t \in \mathbb{R}$
4. $2(5 + 2t) - (-2 - t) + 2(6 + 2t) - 6 = 9t + 18 = 0$ donne $t = -2$ : $H(1 \,;\, 0 \,;\, 2)$.
5. $\overrightarrow{DH}(-4 \,;\, 2 \,;\, -4)$ : $DH = \sqrt{36} = 6$. Le volume est $\dfrac{4{,}5 \times 6}{3} = 9$.
:::

#### Exercice Deux drones {Bac}
Dans un repère orthonormé d’unité $1$ hm (cent mètres), deux drones volent en ligne droite. À l’instant $t$, en minutes, avec $t \geqslant 0$, ils sont aux points $M(t \,;\, 2t \,;\, 4)$ et $N(10 - t \,;\, 2 + t \,;\, 1 + 0{,}5t)$.
1. Quelle est l’altitude du premier drone, en mètres ? Que peut-on dire de sa trajectoire ?
2. À quel instant les deux drones sont-ils à la même altitude ?
3. Montrer que les deux trajectoires ont un point commun, et donner ses coordonnées. (On utilisera deux paramètres différents.)
4. Les drones entrent-ils en collision ?
5. Montrer que $MN^2 = 5{,}25t^2 - 47t + 113$.
6. À quel instant les drones sont-ils le plus proches ? Calculer cette distance, au mètre près.

::: corrige
1. $4$ hm $= 400$ m. Son altitude est constante : il vole dans un plan horizontal.
2. $1 + 0{,}5t = 4$ donne $t = 6$ min.
3. On résout $\begin{cases} t = 10 - s \\ 2t = 2 + s \\ 4 = 1 + 0{,}5s \end{cases}$. La troisième équation donne $s = 6$, puis $t = 4$. La deuxième est vérifiée : $8 = 8$. Le point commun est $(4 \,;\, 8 \,;\, 4)$.
4. Le premier drone y passe à $t = 4$ min et le second à $6$ min : ils n’entrent pas en collision.
5. $\overrightarrow{MN}(10 - 2t \,;\, 2 - t \,;\, -3 + 0{,}5t)$. $MN^2 = (100 - 40t + 4t^2) + (4 - 4t + t^2) + (9 - 3t + 0{,}25t^2) = 5{,}25t^2 - 47t + 113$.
6. $5{,}25 > 0$ : le minimum est atteint pour $t = \dfrac{47}{2 \times 5{,}25} = \dfrac{94}{21} \approx 4{,}48$ min. $MN^2$ vaut alors $113 - \dfrac{47^2}{4 \times 5{,}25} = \dfrac{164}{21}$, donc $MN = \sqrt{\dfrac{164}{21}} \approx 2{,}79$ hm. La distance minimale est d’environ $279$ m.
:::

#### Exercice Programmer une intersection {Algorithmique}
La droite $\Delta$ passe par $A$ et a pour vecteur directeur $\vec{u}$. Le plan $\mathcal{P}$ a pour équation $ax + by + cz + d = 0$ : on le représente par la liste `P = [a, b, c, d]`.
1. Montrer que, si $\vec{u} \cdot \vec{n} \neq 0$, le paramètre du point d’intersection est $t = -\dfrac{ax_A + by_A + cz_A + d}{\vec{u} \cdot \vec{n}}$.
2. Compléter la fonction, qui renvoie les coordonnées du point d’intersection.

```
def intersection(A, u, P):
    s = P[0] * u[0] + P[1] * u[1] + P[2] * u[2]
    if s == 0:
        return "parallèles"
    t = -(P[0] * A[0] + P[1] * A[1] + P[2] * A[2] + P[3]) / s
    return [...]
```

3. Que renvoie `intersection([1, 2, 0], [1, -1, 3], [2, 1, 1, -8])` ?
4. Comment utiliser cette fonction pour calculer le projeté orthogonal d’un point `A` sur le plan `P` ?

::: corrige
1. On remplace $x$, $y$ et $z$ par $x_A + tu_1$, $y_A + tu_2$ et $z_A + tu_3$ dans l’équation : $ax_A + by_A + cz_A + d + t(\vec{u} \cdot \vec{n}) = 0$, d’où $t$.
2. La dernière ligne est `return [A[0] + t * u[0], A[1] + t * u[1], A[2] + t * u[2]]`.
3. $s = 2 - 1 + 3 = 4$ et $t = -\dfrac{2 + 2 + 0 - 8}{4} = 1$ : elle renvoie `[2.0, 1.0, 3.0]`.
4. La droite passant par $A$ et orthogonale au plan est dirigée par $\vec{n}$ : on appelle `intersection(A, [P[0], P[1], P[2]], P)`.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
$\Delta$ est la droite passant par $A(1 \,;\, -1 \,;\, 2)$ et de vecteur directeur $\vec{u}\begin{pmatrix} 2 \\ 1 \\ -1 \end{pmatrix}$. $\mathcal{P}$ : $x + 2y - z - 7 = 0$.
1. Donner une représentation paramétrique de $\Delta$. Le point $C(-3 \,;\, -3 \,;\, 4)$ est-il sur $\Delta$ ?
2. Montrer que $\Delta$ et $\mathcal{P}$ sont sécants et déterminer leur point d’intersection.
3. Démontrer que le plan passant par $A(x_A \,;\, y_A \,;\, z_A)$ et de vecteur normal $\vec{n}\begin{pmatrix} a \\ b \\ c \end{pmatrix}$ a une équation de la forme $ax + by + cz + d = 0$.
4. Déterminer le projeté orthogonal $H$ de $B(4 \,;\, 5 \,;\, 1)$ sur $\mathcal{P}$, puis la distance de $B$ à $\mathcal{P}$.

::: corrige
1. $\begin{cases} x = 1 + 2t \\ y = -1 + t \\ z = 2 - t \end{cases}$, avec $t \in \mathbb{R}$. $-3 = 1 + 2t$ donne $t = -2$. $-1 - 2 = -3$ et $2 + 2 = 4$ : oui.
2. $(1 + 2t) + 2(-1 + t) - (2 - t) - 7 = 5t - 10 = 0$ donne une solution unique, $t = 2$ : le point est $(5 \,;\, 1 \,;\, 0)$.
3. Voir la démonstration du cours, partie 2.
4. La droite passant par $B$ et orthogonale à $\mathcal{P}$ a pour représentation $\begin{cases} x = 4 + t \\ y = 5 + 2t \\ z = 1 - t \end{cases}$, avec $t \in \mathbb{R}$. On remplace : $(4 + t) + 2(5 + 2t) - (1 - t) - 7 = 6t + 6 = 0$ donne $t = -1$ : $H(3 \,;\, 3 \,;\, 2)$. $BH = \sqrt{1 + 4 + 1} = \sqrt{6}$.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
$A(1 \,;\, 1 \,;\, 0)$, $B(0 \,;\, 2 \,;\, 1)$, $C(2 \,;\, 3 \,;\, 1)$ et $D(4 \,;\, -3 \,;\, 1)$.
1. Montrer que $\vec{n}\begin{pmatrix} 1 \\ -2 \\ 3 \end{pmatrix}$ est normal au plan $(ABC)$. En déduire que ce plan a pour équation $x - 2y + 3z + 1 = 0$.
2. Déterminer le projeté orthogonal $H$ de $D$ sur le plan $(ABC)$ et calculer la distance $DH$.
3. $\mathcal{Q}$ : $x + y + 3z - 2 = 0$. Montrer que les plans $(ABC)$ et $\mathcal{Q}$ sont sécants. Déterminer une représentation paramétrique de leur intersection.
4. La droite $\begin{cases} x = 2 + s \\ y = 1 + s \\ z = s \end{cases}$ est-elle parallèle au plan $(ABC)$ ?

::: corrige
1. $\overrightarrow{AB}(-1 \,;\, 1 \,;\, 1)$ et $\overrightarrow{AC}(1 \,;\, 2 \,;\, 1)$ ne sont pas colinéaires. $\vec{n} \cdot \overrightarrow{AB} = -1 - 2 + 3 = 0$ et $\vec{n} \cdot \overrightarrow{AC} = 1 - 4 + 3 = 0$. $x - 2y + 3z + d = 0$, avec $A$ : $1 - 2 + d = 0$, donc $d = 1$.
2. La droite passant par $D$ et dirigée par $\vec{n}$ : $\begin{cases} x = 4 + t \\ y = -3 - 2t \\ z = 1 + 3t \end{cases}$, avec $t \in \mathbb{R}$. On remplace : $(4 + t) - 2(-3 - 2t) + 3(1 + 3t) + 1 = 14t + 14 = 0$ donne $t = -1$ : $H(3 \,;\, -1 \,;\, -2)$. $DH = \sqrt{1 + 4 + 9} = \sqrt{14}$.
3. $(1 \,;\, -2 \,;\, 3)$ et $(1 \,;\, 1 \,;\, 3)$ ne sont pas colinéaires : les plans sont sécants. On soustrait les équations : $3y - 3 = 0$, donc $y = 1$. Alors $x = 1 - 3z$. En posant $z = t$ : $\begin{cases} x = 1 - 3t \\ y = 1 \\ z = t \end{cases}$, avec $t \in \mathbb{R}$.
4. Son vecteur directeur est $(1 \,;\, 1 \,;\, 1)$. $\vec{n} \cdot \vec{v} = 1 - 2 + 3 = 2 \neq 0$, où $\vec{v}$ est ce vecteur : non, elle est sécante au plan.
:::

#### Exercice Défi : une sphère {Approfondissement}
$\mathcal{S}$ est l’ensemble des points $M(x \,;\, y \,;\, z)$ tels que $x^2 + y^2 + z^2 - 2x - 4y + 4z - 16 = 0$.
1. Montrer que l’équation équivaut à $(x - 1)^2 + (y - 2)^2 + (z + 2)^2 = 25$. En déduire que $\mathcal{S}$ est une sphère. Préciser son centre $\Omega$ et son rayon.
2. $\mathcal{P}$ : $2x + 2y - z + 1 = 0$. Déterminer le projeté orthogonal $H$ de $\Omega$ sur $\mathcal{P}$ et la distance de $\Omega$ à $\mathcal{P}$.
3. En déduire que $\mathcal{S}$ et $\mathcal{P}$ se coupent suivant un cercle. Donner son centre et son rayon.
4. Vérifier que $T(4 \,;\, 6 \,;\, -2)$ est sur $\mathcal{S}$. Déterminer une équation du plan tangent à $\mathcal{S}$ en $T$ (le plan passant par $T$ et orthogonal à $(\Omega T)$).

::: corrige
1. On développe : $x^2 - 2x + 1 + y^2 - 4y + 4 + z^2 + 4z + 4 = 25$ équivaut à $x^2 + y^2 + z^2 - 2x - 4y + 4z - 16 = 0$. L’équation signifie $\Omega M^2 = 25$, avec $\Omega(1 \,;\, 2 \,;\, -2)$ : c’est la sphère de centre $\Omega$ et de rayon $5$.
2. La droite passant par $\Omega$ et orthogonale à $\mathcal{P}$ : $\begin{cases} x = 1 + 2t \\ y = 2 + 2t \\ z = -2 - t \end{cases}$, avec $t \in \mathbb{R}$. On remplace : $2(1 + 2t) + 2(2 + 2t) - (-2 - t) + 1 = 9t + 9 = 0$ donne $t = -1$ : $H(-1 \,;\, 0 \,;\, -1)$. $\Omega H = \sqrt{4 + 4 + 1} = 3$.
3. $3 < 5$. Pour $M$ dans $\mathcal{P}$, $\Omega M^2 = \Omega H^2 + HM^2$ : $M$ est sur $\mathcal{S}$ si, et seulement si, $HM^2 = 25 - 9 = 16$. L’intersection est le cercle de $\mathcal{P}$ de centre $H$ et de rayon $4$.
4. $(4 - 1)^2 + (6 - 2)^2 + (-2 + 2)^2 = 9 + 16 = 25$ : $T$ est sur $\mathcal{S}$. $\overrightarrow{\Omega T}(3 \,;\, 4 \,;\, 0)$ est normal au plan tangent : $3x + 4y + d = 0$, avec $T$ : $12 + 24 + d = 0$. Une équation est $3x + 4y - 36 = 0$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Des représentations paramétriques
Donner une représentation paramétrique de la droite $(AB)$.
1. $A(1 \,;\, 2 \,;\, 6)$ et $B(5 \,;\, 2 \,;\, 3)$
2. $A(3 \,;\, 3 \,;\, -1)$ et $B(3 \,;\, 1 \,;\, 2)$
3. $A(2 \,;\, -1 \,;\, -2)$ et $B(5 \,;\, 0 \,;\, -1)$
4. $A(0 \,;\, 3 \,;\, -3)$ et $B(4 \,;\, 3 \,;\, 0)$
5. $A(0 \,;\, -5 \,;\, 1)$ et $B(0 \,;\, -4 \,;\, 3)$
6. $A(3 \,;\, 2 \,;\, 5)$ et $B(3 \,;\, 4 \,;\, 8)$

::: corrige
1. $\overrightarrow{AB} \begin{pmatrix} 4 \\ 0 \\ -3 \end{pmatrix}$ : $\begin{cases} x = 1 + 4t \\ y = 2 \\ z = 6 - 3t \end{cases}$, $t \in \mathbb{R}$
2. $\overrightarrow{AB} \begin{pmatrix} 0 \\ -2 \\ 3 \end{pmatrix}$ : $\begin{cases} x = 3 \\ y = 3 - 2t \\ z = -1 + 3t \end{cases}$, $t \in \mathbb{R}$
3. $\overrightarrow{AB} \begin{pmatrix} 3 \\ 1 \\ 1 \end{pmatrix}$ : $\begin{cases} x = 2 + 3t \\ y = -1 + t \\ z = -2 + t \end{cases}$, $t \in \mathbb{R}$
4. $\overrightarrow{AB} \begin{pmatrix} 4 \\ 0 \\ 3 \end{pmatrix}$ : $\begin{cases} x = 4t \\ y = 3 \\ z = -3 + 3t \end{cases}$, $t \in \mathbb{R}$
5. $\overrightarrow{AB} \begin{pmatrix} 0 \\ 1 \\ 2 \end{pmatrix}$ : $\begin{cases} x = 0 \\ y = -5 + t \\ z = 1 + 2t \end{cases}$, $t \in \mathbb{R}$
6. $\overrightarrow{AB} \begin{pmatrix} 0 \\ 2 \\ 3 \end{pmatrix}$ : $\begin{cases} x = 3 \\ y = 2 + 2t \\ z = 5 + 3t \end{cases}$, $t \in \mathbb{R}$
:::

#### Exercice Des équations de plans
Donner une équation cartésienne du plan passant par $A$ et de vecteur normal $\vec{n}$.
1. $A(0 \,;\, 0 \,;\, 3)$ et $\vec{n} \begin{pmatrix} -1 \\ -4 \\ 2 \end{pmatrix}$
2. $A(2 \,;\, 5 \,;\, 5)$ et $\vec{n} \begin{pmatrix} 1 \\ 4 \\ 4 \end{pmatrix}$
3. $A(1 \,;\, -1 \,;\, 4)$ et $\vec{n} \begin{pmatrix} 1 \\ 0 \\ 2 \end{pmatrix}$
4. $A(1 \,;\, 1 \,;\, 3)$ et $\vec{n} \begin{pmatrix} 0 \\ -2 \\ 3 \end{pmatrix}$
5. $A(0 \,;\, -3 \,;\, -4)$ et $\vec{n} \begin{pmatrix} 0 \\ -2 \\ -1 \end{pmatrix}$
6. $A(4 \,;\, 1 \,;\, 2)$ et $\vec{n} \begin{pmatrix} 4 \\ 0 \\ 3 \end{pmatrix}$
7. $A(2 \,;\, -4 \,;\, 4)$ et $\vec{n} \begin{pmatrix} 0 \\ -3 \\ -2 \end{pmatrix}$
8. $A(-2 \,;\, 4 \,;\, 1)$ et $\vec{n} \begin{pmatrix} 1 \\ -1 \\ 1 \end{pmatrix}$

::: corrige
1. $-x - 4y + 2z - 6 = 0$
2. $x + 4y + 4z - 42 = 0$
3. $x + 2z - 9 = 0$
4. $-2y + 3z - 7 = 0$
5. $-2y - z - 10 = 0$
6. $4x + 3z - 22 = 0$
7. $-3y - 2z - 4 = 0$
8. $x - y + z + 5 = 0$
:::

#### Exercice Une droite et un plan sécants
Déterminer les coordonnées du point d’intersection de $d$ et $\mathcal{P}$.
1. $d$ : $\begin{cases} x = 5 - 3t \\ y = -3 + 2t \\ z = 3 + t \end{cases}$ et $\mathcal{P}$ : $2x + 3y + 2z - 5 = 0$
2. $d$ : $\begin{cases} x = -2t \\ y = -1 + t \\ z = 2 - 2t \end{cases}$ et $\mathcal{P}$ : $-3x - y - 11 = 0$
3. $d$ : $\begin{cases} x = -2 + 2t \\ y = 1 + t \\ z = -3 + 2t \end{cases}$ et $\mathcal{P}$ : $-2x + 3y - 2z - 3 = 0$
4. $d$ : $\begin{cases} x = 3 - t \\ y = 3 + 2t \\ z = -2 \end{cases}$ et $\mathcal{P}$ : $2x - y + 2z + 9 = 0$
5. $d$ : $\begin{cases} x = 3 + t \\ y = 2 - t \\ z = 2 + 3t \end{cases}$ et $\mathcal{P}$ : $2y - z - 17 = 0$
6. $d$ : $\begin{cases} x = -2 - 3t \\ y = -3 \\ z = 1 + t \end{cases}$ et $\mathcal{P}$ : $-2x + 2y - 3z + 11 = 0$

::: corrige
1. En remplaçant : $2t + 2 = 0$, donc $t = -1$ et le point est $(8 \,;\, -5 \,;\, 2)$.
2. En remplaçant : $5t - 10 = 0$, donc $t = 2$ et le point est $(-4 \,;\, 1 \,;\, -2)$.
3. En remplaçant : $-5t + 10 = 0$, donc $t = 2$ et le point est $(2 \,;\, 3 \,;\, 1)$.
4. En remplaçant : $-4t + 8 = 0$, donc $t = 2$ et le point est $(1 \,;\, 7 \,;\, -2)$.
5. En remplaçant : $-5t - 15 = 0$, donc $t = -3$ et le point est $(0 \,;\, 5 \,;\, -7)$.
6. En remplaçant : $3t + 6 = 0$, donc $t = -2$ et le point est $(4 \,;\, -3 \,;\, -1)$.
:::
