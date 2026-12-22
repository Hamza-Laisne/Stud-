---
titre: Orthogonalité et distances dans l’espace
niveau: Terminale spécialité
matiere: maths
numero: 15
objectifs: Calculer un produit scalaire dans l’espace | Démontrer une orthogonalité | Utiliser un vecteur normal à un plan | Calculer une distance avec un projeté orthogonal
---

## Le cours

### 1. Produit scalaire dans l’espace

::: def
$\vec{u}$ et $\vec{v}$ sont deux vecteurs de l’espace. On choisit des points $A$, $B$ et $C$ tels que $\vec{u} = \overrightarrow{AB}$ et $\vec{v} = \overrightarrow{AC}$. Ces points sont dans un même plan. Le **produit scalaire** $\vec{u} \cdot \vec{v}$ est celui de $\overrightarrow{AB}$ et $\overrightarrow{AC}$ dans ce plan. Si les vecteurs ne sont pas nuls :
$$\vec{u} \cdot \vec{v} = AB \times AC \times \cos(\widehat{BAC})$$
:::

::: prop
- **Symétrie** : $\vec{u} \cdot \vec{v} = \vec{v} \cdot \vec{u}$
- **Bilinéarité** : $\vec{u} \cdot (\vec{v} + \vec{w}) = \vec{u} \cdot \vec{v} + \vec{u} \cdot \vec{w}$ et $(k\vec{u}) \cdot \vec{v} = k(\vec{u} \cdot \vec{v})$
- **Norme** : $\vec{u} \cdot \vec{u} = \|\vec{u}\|^2$
- **Orthogonalité** : $\vec{u}$ et $\vec{v}$ sont orthogonaux si, et seulement si, $\vec{u} \cdot \vec{v} = 0$.
:::

::: def Base et repère orthonormés
Une base $(\vec{i} \,;\, \vec{j} \,;\, \vec{k})$ est **orthonormée** si ses vecteurs sont orthogonaux deux à deux et ont tous pour norme $1$. Un repère est orthonormé si sa base l’est.
:::

::: thm Dans une base orthonormée
Si $\vec{u}\begin{pmatrix} x \\ y \\ z \end{pmatrix}$ et $\vec{v}\begin{pmatrix} x' \\ y' \\ z' \end{pmatrix}$, alors $\vec{u} \cdot \vec{v} = xx' + yy' + zz'$ et $\|\vec{u}\| = \sqrt{x^2 + y^2 + z^2}$.

Dans un repère orthonormé, $AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}$.
:::

::: methode Calculer un angle
Exemple : dans un repère orthonormé, $\overrightarrow{AB}\begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}$ et $\overrightarrow{AC}\begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix}$.
1. On calcule le produit scalaire avec les coordonnées : $\overrightarrow{AB} \cdot \overrightarrow{AC} = 0 + 0 + 1 = 1$.
2. On calcule les longueurs : $AB = \sqrt{2}$ et $AC = \sqrt{2}$.
3. On en déduit $\cos(\widehat{BAC}) = \dfrac{1}{\sqrt{2} \times \sqrt{2}} = \dfrac{1}{2}$, donc $\widehat{BAC} = 60$°.
:::

### 2. Formules de polarisation

::: prop
- $\|\vec{u} + \vec{v}\|^2 = \|\vec{u}\|^2 + 2\vec{u} \cdot \vec{v} + \|\vec{v}\|^2$
- $\|\vec{u} - \vec{v}\|^2 = \|\vec{u}\|^2 - 2\vec{u} \cdot \vec{v} + \|\vec{v}\|^2$
- $\vec{u} \cdot \vec{v} = \dfrac{1}{2}\left(\|\vec{u} + \vec{v}\|^2 - \|\vec{u}\|^2 - \|\vec{v}\|^2\right)$
- $\vec{u} \cdot \vec{v} = \dfrac{1}{4}\left(\|\vec{u} + \vec{v}\|^2 - \|\vec{u} - \vec{v}\|^2\right)$
:::

### 3. Droites orthogonales, vecteur normal

::: def
- Deux droites sont **orthogonales** si leurs vecteurs directeurs sont orthogonaux. Elles sont **perpendiculaires** si, en plus, elles sont sécantes.
- Une droite est **orthogonale à un plan** si elle est orthogonale à toutes les droites de ce plan.
- Un **vecteur normal** à un plan est un vecteur directeur d’une droite orthogonale à ce plan.
:::

::: thm
Une droite est orthogonale à un plan si, et seulement si, elle est orthogonale à **deux droites sécantes** de ce plan. Un vecteur non nul $\vec{n}$ est donc normal à un plan dirigé par $\vec{u}$ et $\vec{v}$ si, et seulement si, $\vec{n} \cdot \vec{u} = 0$ et $\vec{n} \cdot \vec{v} = 0$.
:::

::: exemple Démonstration
Si $\vec{n} \cdot \vec{u} = 0$ et $\vec{n} \cdot \vec{v} = 0$, on prend un vecteur quelconque du plan : $\vec{w} = x\vec{u} + y\vec{v}$. Par bilinéarité, $\vec{n} \cdot \vec{w} = x(\vec{n} \cdot \vec{u}) + y(\vec{n} \cdot \vec{v}) = 0$. Donc $\vec{n}$ est orthogonal à tous les vecteurs du plan. La réciproque est évidente.
:::

<figure class="fig"><svg viewBox="0 0 354 169" width="354" height="169" font-family="Inter"><polygon points="26.0,143.2 246.8,143.2 327.9,81.4 107.1,81.4" fill="#EEF2FF" fill-opacity=".55"/><line x1="26.0" y1="143.2" x2="246.8" y2="143.2" stroke="#0A0F1F" stroke-width="1.8"/><line x1="246.8" y1="143.2" x2="327.9" y2="81.4" stroke="#0A0F1F" stroke-width="1.8"/><line x1="327.9" y1="81.4" x2="107.1" y2="81.4" stroke="#0A0F1F" stroke-width="1.8"/><line x1="107.1" y1="81.4" x2="26.0" y2="143.2" stroke="#0A0F1F" stroke-width="1.8"/><line x1="154.2" y1="122.6" x2="154.2" y2="29.0" stroke="#FF5A4E" stroke-width="2.3"/><polygon points="154.2,26.0 150.6,34.2 157.9,34.2" fill="#FF5A4E"/><line x1="154.2" y1="122.6" x2="221.7" y2="128.2" stroke="#2F5BFF" stroke-width="2.3"/><polygon points="224.7,128.5 216.8,124.1 216.2,131.5" fill="#2F5BFF"/><line x1="154.2" y1="122.6" x2="175.3" y2="103.4" stroke="#2F5BFF" stroke-width="2.3"/><polygon points="177.5,101.4 168.9,104.2 173.9,109.7" fill="#2F5BFF"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="144.2" y="136.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="167.2" y="38.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">n</text><path d="M161.6 24.5H172.8M168.8 21.5L172.8 24.5L168.8 27.5" fill="none" stroke="#FF5A4E" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="220.7" y="114.5" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">u</text><path d="M215.1 101.0H226.3M222.3 98.0L226.3 101.0L222.3 104.0" fill="none" stroke="#2F5BFF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="192.5" y="105.4" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">v</text><path d="M186.9 91.9H198.1M194.1 88.9L198.1 91.9L194.1 94.9" fill="none" stroke="#2F5BFF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="66.0" y="134.2" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">P</text></svg><figcaption>Le vecteur n est normal au plan P</figcaption></figure>


::: prop Plans parallèles, plans perpendiculaires
$\mathcal{P}$ et $\mathcal{P}'$ ont pour vecteurs normaux $\vec{n}$ et $\vec{n'}$.
- Les plans sont **parallèles** si, et seulement si, $\vec{n}$ et $\vec{n'}$ sont colinéaires.
- Les plans sont **perpendiculaires** si, et seulement si, $\vec{n}$ et $\vec{n'}$ sont orthogonaux.
:::

### 4. Projeté orthogonal et distance

::: def
- Le **projeté orthogonal** de $A$ sur un plan $\mathcal{P}$ est le point d’intersection $H$ de $\mathcal{P}$ et de la droite passant par $A$ et orthogonale à $\mathcal{P}$.
- Le projeté orthogonal de $A$ sur une droite $d$ est le point $H$ de $d$ tel que $\overrightarrow{AH}$ est orthogonal à $d$ (si $A$ est sur $d$, $H = A$).
:::

::: thm
Le projeté orthogonal $H$ de $A$ sur $\mathcal{P}$ est le point de $\mathcal{P}$ le plus proche de $A$. La **distance** de $A$ à $\mathcal{P}$ est $AH$. Il en est de même pour une droite.
:::

::: exemple Démonstration
$M$ est un point de $\mathcal{P}$ différent de $H$. $\overrightarrow{AM} = \overrightarrow{AH} + \overrightarrow{HM}$, donc $AM^2 = AH^2 + 2\overrightarrow{AH} \cdot \overrightarrow{HM} + HM^2$. $\overrightarrow{AH}$ est orthogonal à $\mathcal{P}$ et $\overrightarrow{HM}$ est un vecteur de $\mathcal{P}$ : leur produit scalaire est nul. Donc $AM^2 = AH^2 + HM^2 > AH^2$, et $AM > AH$.
:::

<figure class="fig"><svg viewBox="0 0 344 180" width="344" height="180" font-family="Inter"><polygon points="26.0,153.9 256.0,153.9 317.8,106.8 87.8,106.8" fill="#EEF2FF" fill-opacity=".55"/><line x1="26.0" y1="153.9" x2="256.0" y2="153.9" stroke="#0A0F1F" stroke-width="1.8"/><line x1="256.0" y1="153.9" x2="317.8" y2="106.8" stroke="#0A0F1F" stroke-width="1.8"/><line x1="317.8" y1="106.8" x2="87.8" y2="106.8" stroke="#0A0F1F" stroke-width="1.8"/><line x1="87.8" y1="106.8" x2="26.0" y2="153.9" stroke="#0A0F1F" stroke-width="1.8"/><line x1="133.2" y1="26.0" x2="133.2" y2="131.8" stroke="#FF5A4E" stroke-width="2.2"/><line x1="133.2" y1="26.0" x2="247.4" y2="128.9" stroke="#2F5BFF" stroke-width="2.2"/><line x1="133.2" y1="131.8" x2="247.4" y2="128.9" stroke="#0A0F1F" stroke-width="1.8"/><line x1="133.2" y1="118.0" x2="147.5" y2="117.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="147.5" y1="117.6" x2="147.5" y2="131.4" stroke="#0A0F1F" stroke-width="1.8"/><circle cx="247.4" cy="128.9" r="3.2" fill="#FF5A4E"/><circle cx="133.2" cy="131.8" r="3.2" fill="#FF5A4E"/><circle cx="133.2" cy="26.0" r="3.2" fill="#FF5A4E"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="120.2" y="142.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="120.2" y="31.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="259.4" y="142.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">M</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="66.0" y="144.9" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">P</text></svg><figcaption>AH est la plus courte distance de A au plan P</figcaption></figure>


::: methode Montrer qu’un point est le projeté sur un plan
Pour montrer que $H$ est le projeté orthogonal de $A$ sur $\mathcal{P}$, on vérifie deux choses :
1. $H$ est dans le plan $\mathcal{P}$ ;
2. $\overrightarrow{AH}$ est normal à $\mathcal{P}$ : il est orthogonal à deux vecteurs non colinéaires du plan.
:::

::: rappel Volumes
- Pyramide, tétraèdre : $\dfrac{\text{aire de la base} \times \text{hauteur}}{3}$
- Pavé, prisme : $\text{aire de la base} \times \text{hauteur}$
:::

## Exercices

*Dans tout ce chapitre, les repères sont orthonormés.*

### Niveau 1 · Produit scalaire, normes

#### Exercice Dans un cube {Échauffement}
$ABCDEFGH$ est un cube d’arête $4$.

<figure class="fig"><svg viewBox="0 0 201 191" width="201" height="191" font-family="Inter"><line x1="26.0" y1="164.6" x2="70.1" y2="131.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="70.1" y1="131.0" x2="175.1" y2="131.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="70.1" y1="131.0" x2="70.1" y2="26.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="26.0" y1="164.6" x2="131.0" y2="164.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="131.0" y1="164.6" x2="175.1" y2="131.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="59.6" x2="131.0" y2="59.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="131.0" y1="59.6" x2="175.1" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="175.1" y1="26.0" x2="70.1" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="70.1" y1="26.0" x2="26.0" y2="59.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="164.6" x2="26.0" y2="59.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="131.0" y1="164.6" x2="131.0" y2="59.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="175.1" y1="131.0" x2="175.1" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="16.5" y="178.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="136.2" y="181.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="186.8" y="141.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="58.1" y="128.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="14.3" y="59.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="122.0" y="53.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">F</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="184.6" y="22.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="64.9" y="19.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text></svg></figure>


Calculer chaque produit scalaire.
1. $\overrightarrow{AB} \cdot \overrightarrow{AC}$
2. $\overrightarrow{AB} \cdot \overrightarrow{CG}$
3. $\overrightarrow{AB} \cdot \overrightarrow{GE}$
4. $\overrightarrow{AG} \cdot \overrightarrow{AB}$
5. $\overrightarrow{BG} \cdot \overrightarrow{BE}$. En déduire l’angle $\widehat{EBG}$.

::: corrige
On peut utiliser un repère d’origine $A$ : $B(4 \,;\, 0 \,;\, 0)$, $D(0 \,;\, 4 \,;\, 0)$ et $E(0 \,;\, 0 \,;\, 4)$.
1. $\overrightarrow{AC}(4 \,;\, 4 \,;\, 0)$ : $4 \times 4 + 0 + 0 = 16$
2. $(AB)$ et $(CG)$ sont orthogonales : $0$.
3. $\overrightarrow{GE}(-4 \,;\, -4 \,;\, 0)$ : $4 \times (-4) = -16$
4. $\overrightarrow{AG}(4 \,;\, 4 \,;\, 4)$ : $4 \times 4 = 16$
5. $\overrightarrow{BG}(0 \,;\, 4 \,;\, 4)$ et $\overrightarrow{BE}(-4 \,;\, 0 \,;\, 4)$ : le produit scalaire est $16$. $BG = BE = \sqrt{32}$, donc $\cos(\widehat{EBG}) = \dfrac{16}{32}$, soit $\dfrac{1}{2}$, et $\widehat{EBG} = 60$°.
:::

#### Exercice Avec des coordonnées {Échauffement}
$\vec{u}\begin{pmatrix} 2 \\ -1 \\ 3 \end{pmatrix}$ et $\vec{v}\begin{pmatrix} 1 \\ 4 \\ 1 \end{pmatrix}$.
1. Calculer $\vec{u} \cdot \vec{v}$, $\|\vec{u}\|$ et $\|\vec{v}\|$.
2. Calculer $\|\vec{u} + \vec{v}\|^2$ de deux façons.
3. Déterminer le réel $m$ pour lequel $\vec{w}\begin{pmatrix} m \\ 5 \\ 1 \end{pmatrix}$ est orthogonal à $\vec{u}$.

::: corrige
1. $\vec{u} \cdot \vec{v} = 2 - 4 + 3 = 1$, $\|\vec{u}\| = \sqrt{4 + 1 + 9} = \sqrt{14}$ et $\|\vec{v}\| = \sqrt{1 + 16 + 1} = \sqrt{18} = 3\sqrt{2}$.
2. $\vec{u} + \vec{v}$ a pour coordonnées $(3 \,;\, 3 \,;\, 4)$ : $9 + 9 + 16 = 34$. Avec la formule : $14 + 2 \times 1 + 18 = 34$.
3. $2m - 5 + 3 = 0$, donc $m = 1$.
:::

#### Exercice Nature d’un triangle {Échauffement}
$A(1 \,;\, 2 \,;\, 0)$, $B(3 \,;\, 3 \,;\, 2)$ et $C(2 \,;\, 4 \,;\, -2)$.
1. Calculer $\overrightarrow{AB} \cdot \overrightarrow{AC}$, $AB$ et $AC$.
2. Quelle est la nature du triangle $ABC$ ? Calculer son aire.
3. Donner la mesure de l’angle $\widehat{ABC}$.

::: corrige
1. $\overrightarrow{AB}(2 \,;\, 1 \,;\, 2)$ et $\overrightarrow{AC}(1 \,;\, 2 \,;\, -2)$ : $\overrightarrow{AB} \cdot \overrightarrow{AC} = 2 + 2 - 4 = 0$. $AB = \sqrt{9} = 3$ et $AC = \sqrt{9} = 3$.
2. $ABC$ est rectangle et isocèle en $A$. Son aire est $\dfrac{3 \times 3}{2} = 4{,}5$.
3. $\widehat{ABC} = 45$°
:::

#### Exercice Un vecteur normal {Échauffement}
$A(1 \,;\, 0 \,;\, 1)$, $B(2 \,;\, 1 \,;\, 3)$, $C(0 \,;\, 2 \,;\, 2)$ et $\vec{n}\begin{pmatrix} 1 \\ 1 \\ -1 \end{pmatrix}$.
1. Montrer que les points $A$, $B$ et $C$ ne sont pas alignés.
2. Montrer que $\vec{n}$ est un vecteur normal au plan $(ABC)$.
3. $D(3 \,;\, 2 \,;\, -1)$. La droite $(AD)$ est-elle orthogonale au plan $(ABC)$ ?

::: corrige
1. $\overrightarrow{AB}(1 \,;\, 1 \,;\, 2)$ et $\overrightarrow{AC}(-1 \,;\, 2 \,;\, 1)$ ne sont pas colinéaires : leurs abscisses sont opposées, mais pas leurs ordonnées.
2. $\vec{n} \cdot \overrightarrow{AB} = 1 + 1 - 2 = 0$ et $\vec{n} \cdot \overrightarrow{AC} = -1 + 2 - 1 = 0$. $\vec{n}$ est orthogonal à deux vecteurs non colinéaires du plan.
3. $\overrightarrow{AD}(2 \,;\, 2 \,;\, -2) = 2\vec{n}$ : oui.
:::

### Niveau 2 · Orthogonalité, projetés

#### Exercice Sans coordonnées
1. $\|\vec{u}\| = 3$, $\|\vec{v}\| = 4$ et $\vec{u} \cdot \vec{v} = -2$.
   a. Calculer $\|\vec{u} + \vec{v}\|^2$ et $\|\vec{u} - \vec{v}\|^2$.
   b. Calculer $(\vec{u} + 2\vec{v}) \cdot (\vec{u} - \vec{v})$.
   c. $\vec{u} = \overrightarrow{AB}$ et $\vec{v} = \overrightarrow{AC}$. Calculer l’angle $\widehat{BAC}$, au degré près.
2. $\|\vec{u}\| = 2$, $\|\vec{v}\| = 5$ et $\|\vec{u} + \vec{v}\| = 6$. Calculer $\vec{u} \cdot \vec{v}$.

::: corrige
1. a. $\|\vec{u} + \vec{v}\|^2 = 9 - 4 + 16 = 21$ et $\|\vec{u} - \vec{v}\|^2 = 9 + 4 + 16 = 29$.
   b. $\|\vec{u}\|^2 - \vec{u} \cdot \vec{v} + 2\vec{v} \cdot \vec{u} - 2\|\vec{v}\|^2 = 9 + 2 - 4 - 32 = -25$
   c. $\cos(\widehat{BAC}) = \dfrac{-2}{3 \times 4} = -\dfrac{1}{6}$, donc $\widehat{BAC} \approx 100$°.
2. $\vec{u} \cdot \vec{v} = \dfrac{36 - 4 - 25}{2} = 3{,}5$
:::

#### Exercice Des angles dans un cube
$ABCDEFGH$ est un cube d’arête $1$. On utilise le repère $(A \,;\, \overrightarrow{AB} \,;\, \overrightarrow{AD} \,;\, \overrightarrow{AE})$, qui est orthonormé.
1. Calculer l’angle $\widehat{BAG}$, au dixième de degré.
2. Les diagonales $[AG]$ et $[BH]$ se coupent en $O$, centre du cube. Calculer $\overrightarrow{OG} \cdot \overrightarrow{OH}$, puis l’angle $\widehat{GOH}$, au dixième de degré.
3. Quelle est la nature du triangle $BDE$ ? Calculer son aire exacte.

::: corrige
1. $\overrightarrow{AB}(1 \,;\, 0 \,;\, 0)$ et $\overrightarrow{AG}(1 \,;\, 1 \,;\, 1)$ : $\cos(\widehat{BAG}) = \dfrac{1}{1 \times \sqrt{3}}$, donc $\widehat{BAG} \approx 54{,}7$°.
2. $O\left(\dfrac{1}{2} \,;\, \dfrac{1}{2} \,;\, \dfrac{1}{2}\right)$, $\overrightarrow{OG}\left(\dfrac{1}{2} \,;\, \dfrac{1}{2} \,;\, \dfrac{1}{2}\right)$ et $\overrightarrow{OH}\left(-\dfrac{1}{2} \,;\, \dfrac{1}{2} \,;\, \dfrac{1}{2}\right)$ : le produit scalaire est $\dfrac{1}{4}$. $OG^2 = OH^2 = \dfrac{3}{4}$, donc $\cos(\widehat{GOH}) = \dfrac{1}{4} \div \dfrac{3}{4} = \dfrac{1}{3}$ et $\widehat{GOH} \approx 70{,}5$°.
3. Ses côtés sont des diagonales de carrés d’arête $1$ : ils mesurent $\sqrt{2}$, et le triangle est équilatéral. Sa hauteur est $\sqrt{2} \times \dfrac{\sqrt{3}}{2}$ et son aire est $\dfrac{1}{2} \times \sqrt{2} \times \sqrt{2} \times \dfrac{\sqrt{3}}{2} = \dfrac{\sqrt{3}}{2}$.
:::

#### Exercice Une diagonale et un plan
$ABCDEFGH$ est un cube d’arête $1$, avec le repère $(A \,;\, \overrightarrow{AB} \,;\, \overrightarrow{AD} \,;\, \overrightarrow{AE})$. $I$ est le point de coordonnées $\left(\dfrac{1}{3} \,;\, \dfrac{1}{3} \,;\, \dfrac{1}{3}\right)$.

<figure class="fig"><svg viewBox="0 0 237 224" width="237" height="224" font-family="Inter"><polygon points="156.0,197.6 80.6,156.0 26.0,67.6" fill="#DCE5FF" fill-opacity=".55"/><line x1="26.0" y1="197.6" x2="80.6" y2="156.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="80.6" y1="156.0" x2="210.6" y2="156.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="80.6" y1="156.0" x2="80.6" y2="26.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="156.0" y1="197.6" x2="80.6" y2="156.0" stroke="#2F5BFF" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="80.6" y1="156.0" x2="26.0" y2="67.6" stroke="#2F5BFF" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="26.0" y1="197.6" x2="210.6" y2="26.0" stroke="#FF5A4E" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="26.0" y1="197.6" x2="156.0" y2="197.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="156.0" y1="197.6" x2="210.6" y2="156.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="67.6" x2="156.0" y2="67.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="156.0" y1="67.6" x2="210.6" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="210.6" y1="26.0" x2="80.6" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="80.6" y1="26.0" x2="26.0" y2="67.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="197.6" x2="26.0" y2="67.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="156.0" y1="197.6" x2="156.0" y2="67.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="210.6" y1="156.0" x2="210.6" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="156.0" y1="197.6" x2="26.0" y2="67.6" stroke="#2F5BFF" stroke-width="2.2"/><circle cx="87.5" cy="140.4" r="3.2" fill="#FF5A4E"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="16.5" y="211.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="161.8" y="214.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="222.5" y="166.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="68.6" y="153.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="14.5" y="66.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="147.0" y="61.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">F</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="220.1" y="22.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="75.9" y="18.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="101.5" y="152.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">I</text></svg></figure>


1. Montrer que la droite $(AG)$ est orthogonale au plan $(BDE)$.
2. On admet que $I$ est dans le plan $(BDE)$. Montrer que $I$ est le projeté orthogonal de $A$ sur ce plan.
3. En déduire la distance de $A$ au plan $(BDE)$.
4. L’aire du triangle $BDE$ est $\dfrac{\sqrt{3}}{2}$. Calculer le volume du tétraèdre $ABDE$ de deux façons.

::: corrige
1. $\overrightarrow{AG}(1 \,;\, 1 \,;\, 1)$, $\overrightarrow{BD}(-1 \,;\, 1 \,;\, 0)$ et $\overrightarrow{BE}(-1 \,;\, 0 \,;\, 1)$. $\overrightarrow{AG} \cdot \overrightarrow{BD} = -1 + 1 = 0$ et $\overrightarrow{AG} \cdot \overrightarrow{BE} = -1 + 1 = 0$. $\overrightarrow{BD}$ et $\overrightarrow{BE}$ ne sont pas colinéaires : $(AG)$ est orthogonale au plan.
2. $\overrightarrow{AI} = \dfrac{1}{3}\overrightarrow{AG}$ est normal au plan, et $I$ est dans le plan.
3. $AI = \dfrac{1}{3} \times \sqrt{3} = \dfrac{\sqrt{3}}{3}$
4. Avec la base $BDE$ : $\dfrac{1}{3} \times \dfrac{\sqrt{3}}{2} \times \dfrac{\sqrt{3}}{3} = \dfrac{1}{6}$. Avec la base $ABD$, d’aire $\dfrac{1}{2}$, et la hauteur $AE = 1$ : $\dfrac{1}{3} \times \dfrac{1}{2} \times 1 = \dfrac{1}{6}$.
:::

#### Exercice Projeter sur une droite
$A(2 \,;\, 5 \,;\, 2)$ et $B(1 \,;\, 0 \,;\, 3)$. $d$ est la droite passant par $B$ et de vecteur directeur $\vec{u}\begin{pmatrix} 1 \\ 2 \\ 2 \end{pmatrix}$.
1. $H$ est le projeté orthogonal de $A$ sur $d$. Justifier qu’il existe un réel $t$ tel que $H(1 + t \,;\, 2t \,;\, 3 + 2t)$.
2. Traduire l’orthogonalité de $\overrightarrow{AH}$ et $\vec{u}$ par une équation d’inconnue $t$. La résoudre.
3. En déduire les coordonnées de $H$ et la distance de $A$ à $d$.

::: corrige
1. $H$ est sur $d$, donc $\overrightarrow{BH} = t\vec{u}$.
2. $\overrightarrow{AH}(t - 1 \,;\, 2t - 5 \,;\, 2t + 1)$. $\overrightarrow{AH} \cdot \vec{u} = (t - 1) + 2(2t - 5) + 2(2t + 1) = 9t - 9$. Il est nul pour $t = 1$.
3. $H(2 \,;\, 2 \,;\, 5)$, $\overrightarrow{AH}(0 \,;\, -3 \,;\, 3)$ et $AH = \sqrt{18} = 3\sqrt{2}$.
:::

#### Exercice Vrai ou faux ?
Justifier chaque réponse.
1. Deux droites orthogonales à une même troisième droite sont parallèles.
2. Une droite orthogonale à deux droites d’un plan est toujours orthogonale à ce plan.
3. Si une droite est orthogonale à un plan, elle est orthogonale à toutes les droites de ce plan.
4. $\|\vec{u} + \vec{v}\| = \|\vec{u} - \vec{v}\|$ si, et seulement si, $\vec{u}$ et $\vec{v}$ sont orthogonaux.
5. Deux plans perpendiculaires à un même troisième plan sont parallèles.

::: corrige
1. Faux : dans un cube, $(AB)$ et $(AD)$ sont orthogonales à $(AE)$, mais elles sont sécantes.
2. Faux : il faut que les deux droites soient sécantes. Dans un cube, $(AD)$ est orthogonale à $(AB)$ et à $(DC)$, qui sont dans le plan $(ABC)$, mais $(AD)$ est contenue dans ce plan.
3. Vrai : c’est la définition.
4. Vrai : $\|\vec{u} + \vec{v}\|^2 - \|\vec{u} - \vec{v}\|^2 = 4\vec{u} \cdot \vec{v}$. Les normes sont égales si, et seulement si, $\vec{u} \cdot \vec{v} = 0$.
5. Faux : dans un cube, les plans $(ABF)$ et $(BCG)$ sont perpendiculaires au plan $(ABC)$, mais ils sont sécants.
:::

### Niveau 3 · Démontrer, calculer

#### Exercice Le plan médiateur
$A(1 \,;\, 2 \,;\, -1)$ et $B(3 \,;\, 0 \,;\, 3)$. $I$ est le milieu de $[AB]$. Le **plan médiateur** de $[AB]$ est le plan passant par $I$ et orthogonal à $(AB)$.
1. Calculer les coordonnées de $I$ et de $\overrightarrow{AB}$.
2. $C(0 \,;\, 1 \,;\, 2)$. Montrer que $C$ est dans le plan médiateur de $[AB]$.
3. Vérifier que $CA = CB$.
4. $M$ est un point de l’espace. Montrer que $MB^2 - MA^2 = 2\overrightarrow{MI} \cdot \overrightarrow{AB}$. En déduire que le plan médiateur est l’ensemble des points équidistants de $A$ et de $B$.

::: corrige
1. $I(2 \,;\, 1 \,;\, 1)$ et $\overrightarrow{AB}(2 \,;\, -2 \,;\, 4)$
2. $\overrightarrow{IC}(-2 \,;\, 0 \,;\, 1)$ : $\overrightarrow{IC} \cdot \overrightarrow{AB} = -4 + 0 + 4 = 0$. $(IC)$ est orthogonale à $(AB)$, donc $C$ est dans le plan médiateur.
3. $CA^2 = 1 + 1 + 9 = 11$ et $CB^2 = 9 + 1 + 1 = 11$.
4. $MB^2 - MA^2 = (\overrightarrow{MB} - \overrightarrow{MA}) \cdot (\overrightarrow{MB} + \overrightarrow{MA}) = \overrightarrow{AB} \cdot 2\overrightarrow{MI}$, car $I$ est le milieu de $[AB]$. $MA = MB$ équivaut donc à $\overrightarrow{MI} \cdot \overrightarrow{AB} = 0$, c’est-à-dire à : $M$ est dans le plan médiateur.
:::

#### Exercice Un volume calculé de deux façons
$O(0 \,;\, 0 \,;\, 0)$, $A(3 \,;\, 0 \,;\, 0)$, $B(0 \,;\, 3 \,;\, 0)$ et $C(0 \,;\, 0 \,;\, 6)$.

<figure class="fig"><svg viewBox="0 0 214 266" width="214" height="266" font-family="Inter"><polygon points="26.0,240.4 188.0,210.8 95.6,26.0" fill="#EEF2FF" fill-opacity=".55"/><line x1="95.6" y1="210.8" x2="26.0" y2="240.4" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="95.6" y1="210.8" x2="188.0" y2="210.8" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="95.6" y1="210.8" x2="95.6" y2="26.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="26.0" y1="240.4" x2="188.0" y2="210.8" stroke="#0A0F1F" stroke-width="1.8"/><line x1="188.0" y1="210.8" x2="95.6" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="240.4" x2="95.6" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="84.6" y="209.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">O</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="16.4" y="254.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="199.9" y="221.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="95.1" y="18.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text></svg></figure>


1. Calculer le volume du tétraèdre $OABC$.
2. Montrer que $\cos(\widehat{BAC}) = \dfrac{1}{\sqrt{10}}$. En déduire $\sin(\widehat{BAC})$, puis l’aire du triangle $ABC$.
3. En déduire la distance de $O$ au plan $(ABC)$.
4. Vérifier que $H\left(\dfrac{4}{3} \,;\, \dfrac{4}{3} \,;\, \dfrac{2}{3}\right)$ est le projeté orthogonal de $O$ sur le plan $(ABC)$. (On montrera que $\overrightarrow{AH} = \dfrac{4}{9}\overrightarrow{AB} + \dfrac{1}{9}\overrightarrow{AC}$.)

::: corrige
1. Base $OAB$ : aire $\dfrac{3 \times 3}{2} = 4{,}5$. Hauteur : $OC = 6$. Volume : $\dfrac{4{,}5 \times 6}{3} = 9$.
2. $\overrightarrow{AB}(-3 \,;\, 3 \,;\, 0)$ et $\overrightarrow{AC}(-3 \,;\, 0 \,;\, 6)$. $AB = \sqrt{18} = 3\sqrt{2}$, $AC = \sqrt{45} = 3\sqrt{5}$ et $\overrightarrow{AB} \cdot \overrightarrow{AC} = 9$. $\cos(\widehat{BAC}) = \dfrac{9}{9\sqrt{10}} = \dfrac{1}{\sqrt{10}}$. $\sin^2(\widehat{BAC}) = 1 - \dfrac{1}{10} = \dfrac{9}{10}$, donc $\sin(\widehat{BAC}) = \dfrac{3}{\sqrt{10}}$. L’aire est $\dfrac{1}{2} \times AB \times AC \times \sin(\widehat{BAC}) = \dfrac{1}{2} \times 9\sqrt{10} \times \dfrac{3}{\sqrt{10}} = 13{,}5$.
3. $\dfrac{13{,}5 \times d}{3} = 9$, donc $d = \dfrac{27}{13{,}5} = 2$.
4. $\dfrac{4}{9}\overrightarrow{AB} + \dfrac{1}{9}\overrightarrow{AC}$ a pour coordonnées $\left(-\dfrac{4}{3} - \dfrac{1}{3} \,;\, \dfrac{4}{3} \,;\, \dfrac{2}{3}\right)$, soit $\left(-\dfrac{5}{3} \,;\, \dfrac{4}{3} \,;\, \dfrac{2}{3}\right)$ : ce sont celles de $\overrightarrow{AH}$, donc $H$ est dans le plan. $\overrightarrow{OH} \cdot \overrightarrow{AB} = -4 + 4 = 0$ et $\overrightarrow{OH} \cdot \overrightarrow{AC} = -4 + 4 = 0$ : $\overrightarrow{OH}$ est normal au plan. De plus, $OH = \sqrt{\dfrac{16 + 16 + 4}{9}} = 2$.
:::

#### Exercice Le tétraèdre régulier
$ABCD$ est un tétraèdre régulier d’arête $a$ : toutes ses faces sont des triangles équilatéraux.
1. Calculer $\overrightarrow{AB} \cdot \overrightarrow{AC}$ et $\overrightarrow{AB} \cdot \overrightarrow{AD}$ en fonction de $a$.
2. En déduire que les droites $(AB)$ et $(CD)$ sont orthogonales.
3. $I$ est le milieu de $[AB]$ et $J$ est le milieu de $[CD]$. On admet que $\overrightarrow{IJ} = \dfrac{1}{2}\left(\overrightarrow{AC} + \overrightarrow{AD} - \overrightarrow{AB}\right)$. Montrer que $(IJ)$ est orthogonale à $(AB)$.
4. Montrer que $IJ = \dfrac{a\sqrt{2}}{2}$.

::: corrige
1. Les angles mesurent $60$° : les deux produits scalaires valent $a \times a \times \cos(60^\circ) = \dfrac{a^2}{2}$.
2. $\overrightarrow{AB} \cdot \overrightarrow{CD} = \overrightarrow{AB} \cdot (\overrightarrow{AD} - \overrightarrow{AC}) = \dfrac{a^2}{2} - \dfrac{a^2}{2} = 0$
3. $\overrightarrow{IJ} \cdot \overrightarrow{AB} = \dfrac{1}{2}\left(\dfrac{a^2}{2} + \dfrac{a^2}{2} - a^2\right) = 0$
4. On développe le carré, avec $\overrightarrow{AC} \cdot \overrightarrow{AD} = \dfrac{a^2}{2}$ : $IJ^2 = \dfrac{1}{4}\left(3a^2 + 2 \times \dfrac{a^2}{2} - 2 \times \dfrac{a^2}{2} - 2 \times \dfrac{a^2}{2}\right) = \dfrac{1}{4} \times 2a^2 = \dfrac{a^2}{2}$. Donc $IJ = \dfrac{a}{\sqrt{2}} = \dfrac{a\sqrt{2}}{2}$.
:::

#### Exercice Démonstrations du cours
1. $\mathcal{P}$ est un plan dirigé par $\vec{u}$ et $\vec{v}$. $\vec{n}$ est un vecteur non nul, orthogonal à $\vec{u}$ et à $\vec{v}$. Démontrer que $\vec{n}$ est orthogonal à tous les vecteurs de $\mathcal{P}$.
2. $H$ est le projeté orthogonal de $A$ sur $\mathcal{P}$. Démontrer que $H$ est le point de $\mathcal{P}$ le plus proche de $A$.
3. Démontrer que $\vec{u} \cdot \vec{v} = \dfrac{1}{4}\left(\|\vec{u} + \vec{v}\|^2 - \|\vec{u} - \vec{v}\|^2\right)$.

::: corrige
1. Voir le cours, partie 3.
2. Voir le cours, partie 4.
3. $\|\vec{u} + \vec{v}\|^2 = \|\vec{u}\|^2 + 2\vec{u} \cdot \vec{v} + \|\vec{v}\|^2$ et $\|\vec{u} - \vec{v}\|^2 = \|\vec{u}\|^2 - 2\vec{u} \cdot \vec{v} + \|\vec{v}\|^2$. La différence est $4\vec{u} \cdot \vec{v}$.
:::

### Niveau 4 · Problèmes

#### Exercice Un triangle dans un cube {Bac}
$ABCDEFGH$ est un cube d’arête $2$ et $I$ est le milieu de $[AB]$. On utilise le repère orthonormé d’origine $A$ dans lequel $B(2 \,;\, 0 \,;\, 0)$, $D(0 \,;\, 2 \,;\, 0)$ et $E(0 \,;\, 0 \,;\, 2)$.

<figure class="fig"><svg viewBox="0 0 230 217" width="230" height="217" font-family="Inter"><polygon points="78.5,151.0 88.5,191.0 151.0,66.0" fill="#DCE5FF" fill-opacity=".55"/><line x1="26.0" y1="191.0" x2="78.5" y2="151.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="78.5" y1="151.0" x2="203.5" y2="151.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="78.5" y1="151.0" x2="78.5" y2="26.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="78.5" y1="151.0" x2="88.5" y2="191.0" stroke="#2F5BFF" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="78.5" y1="151.0" x2="151.0" y2="66.0" stroke="#2F5BFF" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="26.0" y1="191.0" x2="151.0" y2="191.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="151.0" y1="191.0" x2="203.5" y2="151.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="66.0" x2="151.0" y2="66.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="151.0" y1="66.0" x2="203.5" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="203.5" y1="26.0" x2="78.5" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="78.5" y1="26.0" x2="26.0" y2="66.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="191.0" x2="26.0" y2="66.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="151.0" y1="191.0" x2="151.0" y2="66.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="203.5" y1="151.0" x2="203.5" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="88.5" y1="191.0" x2="151.0" y2="66.0" stroke="#2F5BFF" stroke-width="2.2"/><circle cx="88.5" cy="191.0" r="3.2" fill="#FF5A4E"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="16.1" y="204.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="157.1" y="207.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="215.7" y="160.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="66.5" y="148.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="14.9" y="64.3" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="142.0" y="60.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">F</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="212.7" y="21.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="74.1" y="18.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="88.5" y="210.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">I</text></svg></figure>


1. Donner les coordonnées de $I$ et de $F$. Montrer que le triangle $DIF$ est isocèle en $I$.
2. $M$ est le milieu de $[DF]$. Calculer $IM$ et $DF$. En déduire que l’aire du triangle $DIF$ est $\sqrt{6}$.
3. Montrer que $\vec{n}\begin{pmatrix} 2 \\ 1 \\ -1 \end{pmatrix}$ est un vecteur normal au plan $(DIF)$.
4. $K$ est le point défini par $\overrightarrow{DK} = \dfrac{2}{3}\overrightarrow{DF}$. Calculer ses coordonnées. Montrer que $K$ est le projeté orthogonal de $E$ sur le plan $(DIF)$.
5. En déduire le volume du tétraèdre $EDIF$.

::: corrige
1. $I(1 \,;\, 0 \,;\, 0)$ et $F(2 \,;\, 0 \,;\, 2)$. $ID^2 = 1 + 4 = 5$ et $IF^2 = 1 + 4 = 5$ : $ID = IF$.
2. $M(1 \,;\, 1 \,;\, 1)$ : $IM = \sqrt{0 + 1 + 1} = \sqrt{2}$. $DF = \sqrt{4 + 4 + 4} = 2\sqrt{3}$. Le triangle est isocèle en $I$, donc $[IM]$ est une hauteur. L’aire est $\dfrac{2\sqrt{3} \times \sqrt{2}}{2} = \sqrt{6}$.
3. $\overrightarrow{DI}(1 \,;\, -2 \,;\, 0)$ : $\vec{n} \cdot \overrightarrow{DI} = 2 - 2 = 0$. $\overrightarrow{IF}(1 \,;\, 0 \,;\, 2)$ : $\vec{n} \cdot \overrightarrow{IF} = 2 - 2 = 0$. $\overrightarrow{DI}$ et $\overrightarrow{IF}$ ne sont pas colinéaires.
4. $\overrightarrow{DF}(2 \,;\, -2 \,;\, 2)$, donc $K\left(\dfrac{4}{3} \,;\, \dfrac{2}{3} \,;\, \dfrac{4}{3}\right)$. $K$ est sur $(DF)$, donc dans le plan. $\overrightarrow{EK}\left(\dfrac{4}{3} \,;\, \dfrac{2}{3} \,;\, -\dfrac{2}{3}\right) = \dfrac{2}{3}\vec{n}$ est normal au plan.
5. $EK = \dfrac{2}{3}\sqrt{6}$. Le volume est $\dfrac{1}{3} \times \sqrt{6} \times \dfrac{2\sqrt{6}}{3} = \dfrac{12}{9} = \dfrac{4}{3}$.
:::

#### Exercice Une tente {Bac}
Une tente a la forme d’une pyramide $SABCD$. Sa base $ABCD$ est un rectangle de centre $O$, avec $AB = 4$ m et $BC = 2$ m. Le sommet $S$ est à $2$ m au-dessus de $O$. Dans un repère orthonormé d’origine $O$ et d’unité $1$ m, $A(1 \,;\, -2 \,;\, 0)$, $B(1 \,;\, 2 \,;\, 0)$, $C(-1 \,;\, 2 \,;\, 0)$ et $S(0 \,;\, 0 \,;\, 2)$.
1. Calculer le volume de la tente. Arrondir au dixième de m³.
2. Montrer que $SA = 3$ m. Quelle est la longueur des autres arêtes issues de $S$ ?
3. Calculer l’angle $\widehat{ASB}$, au degré près.
4. Calculer l’aire de toile des quatre faces latérales. Donner la valeur exacte, puis l’arrondi au dixième de m².
5. On veut tendre une corde entre $O$ et la face $SAB$, la plus courte possible. Montrer que le point d’attache est $H(0{,}8 \,;\, 0 \,;\, 0{,}4)$. Calculer la longueur de la corde, au centimètre près. (On vérifiera que $\overrightarrow{SH} = 0{,}8\overrightarrow{SJ}$, où $J$ est le milieu de $[AB]$.)

::: corrige
1. $\dfrac{4 \times 2 \times 2}{3} = \dfrac{16}{3} \approx 5{,}3$ m³
2. $\overrightarrow{SA}(1 \,;\, -2 \,;\, -2)$ : $SA = \sqrt{1 + 4 + 4} = 3$ m. Par symétrie, $SB = SC = SD = 3$ m.
3. $\overrightarrow{SB}(1 \,;\, 2 \,;\, -2)$ : $\overrightarrow{SA} \cdot \overrightarrow{SB} = 1 - 4 + 4 = 1$. $\cos(\widehat{ASB}) = \dfrac{1}{9}$, donc $\widehat{ASB} \approx 84$°.
4. Chaque face est un triangle isocèle, dont la hauteur issue de $S$ passe par le milieu de la base. Pour $SAB$ : le milieu de $[AB]$ est $J(1 \,;\, 0 \,;\, 0)$, $SJ = \sqrt{5}$ et l’aire est $\dfrac{4\sqrt{5}}{2} = 2\sqrt{5}$. Pour $SBC$ : le milieu de $[BC]$ est $(0 \,;\, 2 \,;\, 0)$, la hauteur est $\sqrt{8} = 2\sqrt{2}$ et l’aire est $\dfrac{2 \times 2\sqrt{2}}{2} = 2\sqrt{2}$. En tout : $2 \times 2\sqrt{5} + 2 \times 2\sqrt{2} = 4\sqrt{5} + 4\sqrt{2} \approx 14{,}6$ m².
5. $\overrightarrow{SJ}(1 \,;\, 0 \,;\, -2)$ et $\overrightarrow{SH}(0{,}8 \,;\, 0 \,;\, -1{,}6) = 0{,}8\overrightarrow{SJ}$ : $H$ est sur le segment $[SJ]$, donc sur la face $SAB$. $\overrightarrow{OH}(0{,}8 \,;\, 0 \,;\, 0{,}4)$ : $\overrightarrow{OH} \cdot \overrightarrow{SA} = 0{,}8 - 0{,}8 = 0$ et $\overrightarrow{OH} \cdot \overrightarrow{SB} = 0{,}8 - 0{,}8 = 0$. $H$ est le projeté orthogonal de $O$ sur le plan $(SAB)$ : c’est le point le plus proche. $OH = \sqrt{0{,}64 + 0{,}16} = \sqrt{0{,}8} \approx 0{,}89$ m, soit $89$ cm.
:::

#### Exercice Programmer le produit scalaire {Algorithmique}
On représente un point ou un vecteur par la liste de ses trois coordonnées, dans un repère orthonormé.
1. Compléter ces fonctions.

```
from math import sqrt

def vecteur(A, B):
    return [B[i] - A[i] for i in range(3)]

def scalaire(u, v):
    return ...

def norme(u):
    return ...
```

2. Que renvoie `scalaire([1, 2, -1], [3, 0, 2])` ?
3. Écrire une fonction `rectangle(A, B, C)` qui renvoie `True` si le triangle $ABC$ est rectangle en $A$, et `False` sinon.
4. Que calcule la fonction suivante ?

```
def mystere(A, B, C):
    u, v = vecteur(A, B), vecteur(A, C)
    return scalaire(u, v) / (norme(u) * norme(v))
```

::: corrige
1. Fonctions complétées :

```
from math import sqrt

def vecteur(A, B):
    return [B[i] - A[i] for i in range(3)]

def scalaire(u, v):
    return u[0] * v[0] + u[1] * v[1] + u[2] * v[2]

def norme(u):
    return sqrt(scalaire(u, u))
```

2. $1 \times 3 + 2 \times 0 + (-1) \times 2 = 1$
3. On teste si $\overrightarrow{AB} \cdot \overrightarrow{AC} = 0$ :

```
def rectangle(A, B, C):
    return scalaire(vecteur(A, B), vecteur(A, C)) == 0
```

4. Elle calcule $\dfrac{\overrightarrow{AB} \cdot \overrightarrow{AC}}{AB \times AC}$ : c’est $\cos(\widehat{BAC})$.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
$A(2 \,;\, 0 \,;\, 1)$, $B(3 \,;\, 2 \,;\, 3)$, $C(0 \,;\, -1 \,;\, 3)$ et $D(6 \,;\, -4 \,;\, 3)$.
1. Montrer que le triangle $ABC$ est rectangle et isocèle en $A$. Calculer son aire.
2. Montrer que $\vec{n}\begin{pmatrix} 2 \\ -2 \\ 1 \end{pmatrix}$ est un vecteur normal au plan $(ABC)$.
3. Montrer que $A$ est le projeté orthogonal de $D$ sur le plan $(ABC)$.
4. Calculer le volume du tétraèdre $ABCD$.
5. Démontrer que le projeté orthogonal d’un point sur un plan est le point de ce plan le plus proche.

::: corrige
1. $\overrightarrow{AB}(1 \,;\, 2 \,;\, 2)$ et $\overrightarrow{AC}(-2 \,;\, -1 \,;\, 2)$ : $\overrightarrow{AB} \cdot \overrightarrow{AC} = -2 - 2 + 4 = 0$. $AB = AC = \sqrt{9} = 3$. L’aire est $\dfrac{3 \times 3}{2} = 4{,}5$.
2. $\vec{n} \cdot \overrightarrow{AB} = 2 - 4 + 2 = 0$ et $\vec{n} \cdot \overrightarrow{AC} = -4 + 2 + 2 = 0$. $\overrightarrow{AB}$ et $\overrightarrow{AC}$ ne sont pas colinéaires.
3. $\overrightarrow{AD}(4 \,;\, -4 \,;\, 2) = 2\vec{n}$ est normal au plan, et $A$ est dans le plan.
4. $AD = \sqrt{16 + 16 + 4} = 6$. Le volume est $\dfrac{4{,}5 \times 6}{3} = 9$.
5. Voir la démonstration du cours, partie 4.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. $ABCDEFGH$ est un cube d’arête $3$. Calculer $\overrightarrow{AB} \cdot \overrightarrow{AG}$ et $\overrightarrow{AC} \cdot \overrightarrow{EB}$.
2. $\|\vec{u}\| = \sqrt{2}$, $\|\vec{v}\| = 3$ et $\vec{u} \cdot \vec{v} = 1$. Calculer $\|2\vec{u} - \vec{v}\|^2$.
3. $\mathcal{P}$ est le plan passant par $B(1 \,;\, 0 \,;\, -1)$ et de vecteur normal $\vec{n}\begin{pmatrix} 2 \\ 1 \\ 2 \end{pmatrix}$. $A(6 \,;\, 0 \,;\, 3)$ et $H(2 \,;\, -2 \,;\, -1)$.
   a. Montrer que $H$ est dans le plan $\mathcal{P}$.
   b. Montrer que $H$ est le projeté orthogonal de $A$ sur $\mathcal{P}$.
   c. Calculer la distance de $A$ à $\mathcal{P}$.

::: corrige
1. Dans un repère d’origine $A$, $\overrightarrow{AB}(3 \,;\, 0 \,;\, 0)$ et $\overrightarrow{AG}(3 \,;\, 3 \,;\, 3)$ : le produit scalaire est $9$. $\overrightarrow{AC}(3 \,;\, 3 \,;\, 0)$ et $\overrightarrow{EB}(3 \,;\, 0 \,;\, -3)$ : le produit scalaire est $9$.
2. $4\|\vec{u}\|^2 - 4\vec{u} \cdot \vec{v} + \|\vec{v}\|^2 = 8 - 4 + 9 = 13$
3. a. $\overrightarrow{BH}(1 \,;\, -2 \,;\, 0)$ : $\overrightarrow{BH} \cdot \vec{n} = 2 - 2 = 0$. $B$ est dans $\mathcal{P}$, donc $H$ aussi.
   b. $\overrightarrow{AH}(-4 \,;\, -2 \,;\, -4) = -2\vec{n}$ est normal à $\mathcal{P}$, et $H$ est dans $\mathcal{P}$.
   c. $AH = \sqrt{16 + 4 + 16} = 6$
:::

#### Exercice Défi : couper une sphère {Approfondissement}
La **sphère** de centre $\Omega$ et de rayon $R$ est l’ensemble des points $M$ tels que $\Omega M = R$.
1. $A$ et $B$ sont deux points distincts, et $I$ est le milieu de $[AB]$. Montrer que, pour tout point $M$, $\overrightarrow{MA} \cdot \overrightarrow{MB} = MI^2 - IA^2$. En déduire que l’ensemble des points $M$ tels que $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$ est la sphère de diamètre $[AB]$.
2. $\mathcal{P}$ est un plan et $H$ est le projeté orthogonal de $\Omega$ sur $\mathcal{P}$. On suppose que $\Omega H < R$. Montrer que l’intersection de la sphère et de $\mathcal{P}$ est un cercle. Préciser son centre et son rayon.
3. Que se passe-t-il si $\Omega H = R$ ? si $\Omega H > R$ ?
4. Une boule de rayon $5$ cm est coupée par un plan situé à $3$ cm de son centre. Calculer l’aire exacte de la section.

::: corrige
1. $\overrightarrow{MA} \cdot \overrightarrow{MB} = (\overrightarrow{MI} + \overrightarrow{IA}) \cdot (\overrightarrow{MI} - \overrightarrow{IA}) = MI^2 - IA^2$, car $\overrightarrow{IB} = -\overrightarrow{IA}$. Il est nul si, et seulement si, $MI = IA$ : c’est la sphère de centre $I$ et de rayon $IA$, donc de diamètre $[AB]$.
2. Pour $M$ dans $\mathcal{P}$, $\Omega M^2 = \Omega H^2 + HM^2$. $M$ est sur la sphère si, et seulement si, $HM^2 = R^2 - \Omega H^2$, qui est strictement positif. L’intersection est le cercle de $\mathcal{P}$ de centre $H$ et de rayon $\sqrt{R^2 - \Omega H^2}$.
3. Si $\Omega H = R$, alors $HM = 0$ : le seul point commun est $H$ (le plan est tangent à la sphère). Si $\Omega H > R$, il n’y a aucun point commun.
4. Le rayon de la section est $\sqrt{25 - 9} = 4$ cm : son aire est $16\pi$ cm².
:::

### Niveau 5 · Entraînement intensif

#### Exercice Produits scalaires
Calculer $\vec{u} \cdot \vec{v}$. Les vecteurs sont-ils orthogonaux ?
1. $\vec{u} \begin{pmatrix} -1 \\ 2 \\ -2 \end{pmatrix}$ et $\vec{v} \begin{pmatrix} -4 \\ 0 \\ 1 \end{pmatrix}$
2. $\vec{u} \begin{pmatrix} 0 \\ -4 \\ -1 \end{pmatrix}$ et $\vec{v} \begin{pmatrix} 2 \\ -1 \\ 4 \end{pmatrix}$
3. $\vec{u} \begin{pmatrix} 1 \\ 4 \\ 4 \end{pmatrix}$ et $\vec{v} \begin{pmatrix} 1 \\ 2 \\ 2 \end{pmatrix}$
4. $\vec{u} \begin{pmatrix} 3 \\ -3 \\ 2 \end{pmatrix}$ et $\vec{v} \begin{pmatrix} 4 \\ 2 \\ -3 \end{pmatrix}$
5. $\vec{u} \begin{pmatrix} 2 \\ 0 \\ 1 \end{pmatrix}$ et $\vec{v} \begin{pmatrix} 0 \\ 1 \\ -4 \end{pmatrix}$
6. $\vec{u} \begin{pmatrix} 3 \\ 0 \\ -2 \end{pmatrix}$ et $\vec{v} \begin{pmatrix} -1 \\ 2 \\ 2 \end{pmatrix}$
7. $\vec{u} \begin{pmatrix} 2 \\ 2 \\ -1 \end{pmatrix}$ et $\vec{v} \begin{pmatrix} -1 \\ -1 \\ -4 \end{pmatrix}$
8. $\vec{u} \begin{pmatrix} 2 \\ -4 \\ -3 \end{pmatrix}$ et $\vec{v} \begin{pmatrix} 1 \\ -1 \\ 2 \end{pmatrix}$
9. $\vec{u} \begin{pmatrix} 1 \\ -3 \\ -4 \end{pmatrix}$ et $\vec{v} \begin{pmatrix} -4 \\ -1 \\ 0 \end{pmatrix}$
10. $\vec{u} \begin{pmatrix} -3 \\ -2 \\ 0 \end{pmatrix}$ et $\vec{v} \begin{pmatrix} -2 \\ 3 \\ 0 \end{pmatrix}$

::: corrige
1. $\vec{u} \cdot \vec{v} = 4 + 0 - 2 = 2$ ; non orthogonaux
2. $\vec{u} \cdot \vec{v} = 0 + 4 - 4 = 0$ ; orthogonaux
3. $\vec{u} \cdot \vec{v} = 1 + 8 + 8 = 17$ ; non orthogonaux
4. $\vec{u} \cdot \vec{v} = 12 - 6 - 6 = 0$ ; orthogonaux
5. $\vec{u} \cdot \vec{v} = 0 + 0 - 4 = -4$ ; non orthogonaux
6. $\vec{u} \cdot \vec{v} = -3 + 0 - 4 = -7$ ; non orthogonaux
7. $\vec{u} \cdot \vec{v} = -2 - 2 + 4 = 0$ ; orthogonaux
8. $\vec{u} \cdot \vec{v} = 2 + 4 - 6 = 0$ ; orthogonaux
9. $\vec{u} \cdot \vec{v} = -4 + 3 + 0 = -1$ ; non orthogonaux
10. $\vec{u} \cdot \vec{v} = 6 - 6 + 0 = 0$ ; orthogonaux
:::
