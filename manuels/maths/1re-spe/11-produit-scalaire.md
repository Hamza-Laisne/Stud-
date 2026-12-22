---
titre: Produit scalaire
niveau: 1re spécialité
matiere: maths
numero: 11
objectifs: Calculer un produit scalaire de plusieurs façons | Démontrer que deux droites sont perpendiculaires | Calculer un angle ou une longueur | Trouver un ensemble de points
---

## Le cours

### 1. Définition avec le cosinus

::: def
$\vec{u}$ et $\vec{v}$ sont deux vecteurs non nuls. On choisit trois points $A$, $B$ et $C$ tels que $\vec{u} = \overrightarrow{AB}$ et $\vec{v} = \overrightarrow{AC}$. Le **produit scalaire** de $\vec{u}$ et $\vec{v}$ est le **nombre** :
$$\vec{u} \cdot \vec{v} = AB \times AC \times \cos(\widehat{BAC})$$
Si $\vec{u}$ ou $\vec{v}$ est le vecteur nul, alors $\vec{u} \cdot \vec{v} = 0$.
:::

::: exemple
$AB = 4$, $AC = 3$ et $\widehat{BAC} = 60^\circ$ : $\overrightarrow{AB} \cdot \overrightarrow{AC} = 4 \times 3 \times \cos(60^\circ) = 12 \times \dfrac{1}{2} = 6$.
:::

::: attention
- Le produit scalaire de deux vecteurs est un **nombre**, pas un vecteur.
- Il est positif si l’angle est aigu, nul si l’angle est droit et négatif si l’angle est obtus.
- Les deux vecteurs doivent partir du **même point** : $\overrightarrow{AB} \cdot \overrightarrow{BC}$ n’utilise pas l’angle $\widehat{ABC}$. On écrit d’abord $\overrightarrow{AB} \cdot \overrightarrow{BC} = -\overrightarrow{BA} \cdot \overrightarrow{BC}$.
:::

### 2. Avec le projeté orthogonal

::: prop
$A$, $B$ et $C$ sont trois points avec $A \neq B$, et $H$ est le projeté orthogonal de $C$ sur la droite $(AB)$. Alors $\overrightarrow{AB} \cdot \overrightarrow{AC} = \overrightarrow{AB} \cdot \overrightarrow{AH}$. Donc :
- $\overrightarrow{AB} \cdot \overrightarrow{AC} = AB \times AH$ si $\overrightarrow{AB}$ et $\overrightarrow{AH}$ sont de même sens ;
- $\overrightarrow{AB} \cdot \overrightarrow{AC} = -AB \times AH$ s’ils sont de sens contraires.
:::

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 198 108" width="198" height="108" font-family="Inter"><line x1="24.0" y1="84.0" x2="174.0" y2="84.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="24.0" y1="84.0" x2="114.0" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="114.0" y1="24.0" x2="114.0" y2="84.0" stroke="#2F5BFF" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M114.0 74.0l10.0 0.0l-0.0 10.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="11.2" y="91.3" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="186.7" y="91.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="116.1" y="16.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="119.8" y="100.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text></svg><figcaption>AH et AB de même sens : produit positif</figcaption></figure><figure class="fig"><svg viewBox="0 0 198 108" width="198" height="108" font-family="Inter"><line x1="84.0" y1="84.0" x2="174.0" y2="84.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="84.0" y1="84.0" x2="24.0" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="24.0" y1="24.0" x2="24.0" y2="84.0" stroke="#2F5BFF" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="24.0" y1="84.0" x2="84.0" y2="84.0" stroke="#2F5BFF" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M24.0 74.0l10.0 0.0l-0.0 10.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="89.8" y="100.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="186.8" y="91.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="14.1" y="20.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="11.5" y="92.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text></svg><figcaption>AH et AB de sens contraires : produit négatif</figcaption></figure></div>



### 3. Orthogonalité et norme

::: def
Deux vecteurs $\vec{u}$ et $\vec{v}$ sont **orthogonaux** si $\vec{u} \cdot \vec{v} = 0$.
:::

::: prop
- Les droites $(AB)$ et $(CD)$ sont perpendiculaires si, et seulement si, $\overrightarrow{AB} \cdot \overrightarrow{CD} = 0$.
- Le produit $\vec{u} \cdot \vec{u}$ se note $\vec{u}^{\,2}$, et $\vec{u}^{\,2} = \left\lVert\vec{u}\right\rVert^2$. En particulier, $\overrightarrow{AB}^2 = AB^2$.
:::

### 4. Propriétés de calcul

::: prop
Pour tous vecteurs $\vec{u}$, $\vec{v}$, $\vec{w}$ et tout réel $k$ :
- **symétrie** : $\vec{u} \cdot \vec{v} = \vec{v} \cdot \vec{u}$ ;
- **bilinéarité** : $\vec{u} \cdot (\vec{v} + \vec{w}) = \vec{u} \cdot \vec{v} + \vec{u} \cdot \vec{w}$ et $(k\vec{u}) \cdot \vec{v} = k(\vec{u} \cdot \vec{v})$.
:::

On développe donc un produit scalaire comme un produit de nombres.

::: prop Identités remarquables
- $\left\lVert\vec{u} + \vec{v}\right\rVert^2 = \left\lVert\vec{u}\right\rVert^2 + 2\,\vec{u} \cdot \vec{v} + \left\lVert\vec{v}\right\rVert^2$
- $\left\lVert\vec{u} - \vec{v}\right\rVert^2 = \left\lVert\vec{u}\right\rVert^2 - 2\,\vec{u} \cdot \vec{v} + \left\lVert\vec{v}\right\rVert^2$
- $(\vec{u} + \vec{v}) \cdot (\vec{u} - \vec{v}) = \left\lVert\vec{u}\right\rVert^2 - \left\lVert\vec{v}\right\rVert^2$
:::

::: astuce Produit scalaire avec trois longueurs
De la deuxième égalité, on tire $\vec{u} \cdot \vec{v} = \dfrac{1}{2}\left(\left\lVert\vec{u}\right\rVert^2 + \left\lVert\vec{v}\right\rVert^2 - \left\lVert\vec{u} - \vec{v}\right\rVert^2\right)$.

Avec $\vec{u} = \overrightarrow{AB}$ et $\vec{v} = \overrightarrow{AC}$, on a $\vec{u} - \vec{v} = \overrightarrow{CB}$, donc $\overrightarrow{AB} \cdot \overrightarrow{AC} = \dfrac{1}{2}(AB^2 + AC^2 - BC^2)$.
:::

### 5. Dans une base orthonormée

::: prop
Dans une base orthonormée $(\vec{\imath} \,;\, \vec{\jmath})$, si $\vec{u}(x \,;\, y)$ et $\vec{v}(x' \,;\, y')$, alors :
$$\vec{u} \cdot \vec{v} = xx' + yy' \qquad \left\lVert\vec{u}\right\rVert = \sqrt{x^2 + y^2}$$
Les coordonnées de $\vec{u}$ sont des produits scalaires : $x = \vec{u} \cdot \vec{\imath}$ et $y = \vec{u} \cdot \vec{\jmath}$.
:::

::: exemple Démonstration
$\vec{u} \cdot \vec{v} = (x\vec{\imath} + y\vec{\jmath}) \cdot (x'\vec{\imath} + y'\vec{\jmath}) = xx'\,\vec{\imath}^{\,2} + xy'\,\vec{\imath} \cdot \vec{\jmath} + yx'\,\vec{\jmath} \cdot \vec{\imath} + yy'\,\vec{\jmath}^{\,2}$

Or $\vec{\imath}^{\,2} = \vec{\jmath}^{\,2} = 1$ et $\vec{\imath} \cdot \vec{\jmath} = 0$, donc $\vec{u} \cdot \vec{v} = xx' + yy'$.
:::

::: methode Calculer un angle avec des coordonnées
Exemple : $A(1 \,;\, 1)$, $B(4 \,;\, 2)$ et $C(2 \,;\, 4)$.
1. Coordonnées : $\overrightarrow{AB}(3 \,;\, 1)$ et $\overrightarrow{AC}(1 \,;\, 3)$.
2. Produit scalaire : $\overrightarrow{AB} \cdot \overrightarrow{AC} = 3 \times 1 + 1 \times 3 = 6$.
3. Longueurs : $AB = AC = \sqrt{10}$.
4. On écrit $6 = \sqrt{10} \times \sqrt{10} \times \cos(\widehat{BAC})$, donc $\cos(\widehat{BAC}) = \dfrac{6}{10} = 0{,}6$ et $\widehat{BAC} \approx 53^\circ$.
:::

### 6. Deux applications

::: thm Théorème d’Al-Kashi
Dans un triangle $ABC$, on note $a = BC$, $b = AC$ et $c = AB$. Alors :
$$a^2 = b^2 + c^2 - 2bc\cos(\widehat{A})$$
:::

::: exemple Démonstration
$a^2 = BC^2 = \left\lVert\overrightarrow{AC} - \overrightarrow{AB}\right\rVert^2 = AC^2 - 2\,\overrightarrow{AB} \cdot \overrightarrow{AC} + AB^2 = b^2 + c^2 - 2bc\cos(\widehat{A})$
:::

Si l’angle en $A$ est droit, son cosinus est nul et on retrouve le théorème de Pythagore.

::: prop Transformation de $\overrightarrow{MA} \cdot \overrightarrow{MB}$
$I$ est le milieu de $[AB]$. Pour tout point $M$ : $\overrightarrow{MA} \cdot \overrightarrow{MB} = MI^2 - \dfrac{AB^2}{4}$.

L’ensemble des points $M$ tels que $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$ est donc le **cercle de diamètre $[AB]$**.
:::

::: exemple Démonstration
$\overrightarrow{IB} = -\overrightarrow{IA}$, donc $\overrightarrow{MA} \cdot \overrightarrow{MB} = (\overrightarrow{MI} + \overrightarrow{IA}) \cdot (\overrightarrow{MI} - \overrightarrow{IA}) = MI^2 - IA^2$, et $IA = \dfrac{AB}{2}$.

$\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$ équivaut à $MI^2 = IA^2$, donc à $MI = IA$ : $M$ est sur le cercle de centre $I$ et de rayon $IA$.
:::

## Exercices

### Niveau 1 · Calculer un produit scalaire

#### Exercice Avec un angle {Échauffement}
Calculer $\overrightarrow{AB} \cdot \overrightarrow{AC}$.
1. $AB = 5$, $AC = 2$ et $\widehat{BAC} = 60^\circ$
2. $AB = 3$, $AC = 4$ et $\widehat{BAC} = 90^\circ$
3. $AB = 6$, $AC = \sqrt{2}$ et $\widehat{BAC} = 45^\circ$
4. $AB = 2$, $AC = 7$ et $\widehat{BAC} = 120^\circ$

::: corrige
1. $5 \times 2 \times \dfrac{1}{2} = 5$
2. $3 \times 4 \times 0 = 0$
3. $6 \times \sqrt{2} \times \dfrac{\sqrt{2}}{2} = 6$
4. $\cos(120^\circ) = -\dfrac{1}{2}$, donc $2 \times 7 \times \left(-\dfrac{1}{2}\right) = -7$.
:::

#### Exercice Avec des coordonnées {Échauffement}
Dans une base orthonormée, calculer $\vec{u} \cdot \vec{v}$ et dire si les vecteurs sont orthogonaux.
1. $\vec{u}(2 \,;\, 3)$ et $\vec{v}(4 \,;\, -1)$
2. $\vec{u}(6 \,;\, -4)$ et $\vec{v}(2 \,;\, 3)$
3. $\vec{u}(-1 \,;\, 5)$ et $\vec{v}(-3 \,;\, -2)$
4. $\vec{u}(\sqrt{2} \,;\, 1)$ et $\vec{v}(\sqrt{2} \,;\, -2)$

::: corrige
1. $2 \times 4 + 3 \times (-1) = 5$ : non.
2. $6 \times 2 + (-4) \times 3 = 0$ : oui.
3. $3 - 10 = -7$ : non.
4. $2 - 2 = 0$ : oui.
:::

#### Exercice Dans un carré
$ABCD$ est un carré de côté $4$ et de centre $O$.

<figure class="fig"><svg viewBox="0 0 184 184" width="184" height="184" font-family="Inter"><polygon points="24.0,160.0 160.0,160.0 160.0,24.0 24.0,24.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><line x1="24.0" y1="160.0" x2="160.0" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="160.0" y1="160.0" x2="24.0" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><circle cx="92.0" cy="92.0" r="3" fill="#0A0F1F"/><text x="14.8" y="174.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="169.2" y="174.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="169.2" y="19.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="14.8" y="19.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text x="92.0" y="115.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">O</text></svg></figure>



Calculer, en utilisant un projeté orthogonal.
1. $\overrightarrow{AB} \cdot \overrightarrow{AC}$
2. $\overrightarrow{AB} \cdot \overrightarrow{AO}$
3. $\overrightarrow{AB} \cdot \overrightarrow{AD}$
4. $\overrightarrow{AB} \cdot \overrightarrow{CD}$

::: corrige
1. $B$ est le projeté orthogonal de $C$ sur $(AB)$ : $\overrightarrow{AB} \cdot \overrightarrow{AC} = AB \times AB = 16$.
2. $O$ se projette au milieu de $[AB]$ : $4 \times 2 = 8$.
3. Les vecteurs sont orthogonaux : $0$.
4. $\overrightarrow{CD} = -\overrightarrow{AB}$, donc $\overrightarrow{AB} \cdot \overrightarrow{CD} = -AB^2 = -16$.
:::

#### Exercice Avec trois longueurs
$ABC$ est un triangle tel que $AB = 6$, $AC = 5$ et $BC = 7$.
1. Calculer $\overrightarrow{AB} \cdot \overrightarrow{AC}$.
2. En déduire $\cos(\widehat{BAC})$, puis l’angle $\widehat{BAC}$ au degré près.

::: corrige
1. $\dfrac{1}{2}(36 + 25 - 49) = 6$
2. $6 = 6 \times 5 \times \cos(\widehat{BAC})$, donc $\cos(\widehat{BAC}) = \dfrac{1}{5}$ et $\widehat{BAC} \approx 78^\circ$.
:::

### Niveau 2 · Propriétés de calcul

#### Exercice Développer {Échauffement}
$\left\lVert\vec{u}\right\rVert = 3$, $\left\lVert\vec{v}\right\rVert = 2$ et $\vec{u} \cdot \vec{v} = -1$. Calculer.
1. $\vec{u} \cdot (2\vec{v})$
2. $\vec{u} \cdot (\vec{u} + \vec{v})$
3. $\left\lVert\vec{u} + \vec{v}\right\rVert^2$, puis $\left\lVert\vec{u} + \vec{v}\right\rVert$
4. $(\vec{u} - \vec{v}) \cdot (2\vec{u} + 3\vec{v})$

::: corrige
1. $2 \times (-1) = -2$
2. $\left\lVert\vec{u}\right\rVert^2 + \vec{u} \cdot \vec{v} = 9 - 1 = 8$
3. $9 + 2 \times (-1) + 4 = 11$, donc $\left\lVert\vec{u} + \vec{v}\right\rVert = \sqrt{11}$.
4. $2\left\lVert\vec{u}\right\rVert^2 + 3\,\vec{u} \cdot \vec{v} - 2\,\vec{v} \cdot \vec{u} - 3\left\lVert\vec{v}\right\rVert^2 = 18 - 1 - 12 = 5$
:::

#### Exercice Utiliser la relation de Chasles
$ABCD$ est un rectangle avec $AB = 6$ et $AD = 4$. $E$ est le milieu de $[CD]$ et $F$ est le milieu de $[BC]$.

<figure class="fig"><svg viewBox="0 0 240 176" width="240" height="176" font-family="Inter"><polygon points="24.0,152.0 216.0,152.0 216.0,24.0 24.0,24.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><line x1="24.0" y1="152.0" x2="120.0" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="24.0" y1="152.0" x2="216.0" y2="88.0" stroke="#0A0F1F" stroke-width="1.8"/><circle cx="120.0" cy="24.0" r="3" fill="#0A0F1F"/><circle cx="216.0" cy="88.0" r="3" fill="#0A0F1F"/><text x="13.2" y="164.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="225.5" y="165.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="226.8" y="21.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="12.3" y="23.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text x="116.3" y="16.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text><text x="228.9" y="94.7" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">F</text></svg></figure>


1. Exprimer $\overrightarrow{AE}$ et $\overrightarrow{AF}$ en fonction de $\overrightarrow{AB}$ et $\overrightarrow{AD}$.
2. Calculer $\overrightarrow{AE} \cdot \overrightarrow{AF}$.
3. Calculer les longueurs $AE$ et $AF$, puis l’angle $\widehat{EAF}$ au degré près.

::: corrige
1. $\overrightarrow{AE} = \overrightarrow{AD} + \dfrac{1}{2}\overrightarrow{AB}$ et $\overrightarrow{AF} = \overrightarrow{AB} + \dfrac{1}{2}\overrightarrow{AD}$.
2. $\overrightarrow{AB} \cdot \overrightarrow{AD} = 0$, donc $\overrightarrow{AE} \cdot \overrightarrow{AF} = \dfrac{1}{2}AD^2 + \dfrac{1}{2}AB^2 = 8 + 18 = 26$.
3. $AE = \sqrt{16 + 9} = 5$ et $AF = \sqrt{36 + 4} = \sqrt{40}$. $\cos(\widehat{EAF}) = \dfrac{26}{5\sqrt{40}} \approx 0{,}822$, donc $\widehat{EAF} \approx 35^\circ$.
:::

#### Exercice Les diagonales d’un parallélogramme
$ABCD$ est un parallélogramme. On pose $\vec{u} = \overrightarrow{AB}$ et $\vec{v} = \overrightarrow{AD}$.
1. Exprimer $\overrightarrow{AC}$ et $\overrightarrow{DB}$ en fonction de $\vec{u}$ et $\vec{v}$.
2. Démontrer que $AC^2 + DB^2 = 2(AB^2 + AD^2)$.
3. Démontrer que les diagonales sont perpendiculaires si, et seulement si, $ABCD$ est un losange.

::: corrige
1. $\overrightarrow{AC} = \vec{u} + \vec{v}$ et $\overrightarrow{DB} = \vec{u} - \vec{v}$.
2. $\left\lVert\vec{u} + \vec{v}\right\rVert^2 + \left\lVert\vec{u} - \vec{v}\right\rVert^2 = 2\left\lVert\vec{u}\right\rVert^2 + 2\left\lVert\vec{v}\right\rVert^2$ : les doubles produits se simplifient.
3. $\overrightarrow{AC} \cdot \overrightarrow{DB} = \left\lVert\vec{u}\right\rVert^2 - \left\lVert\vec{v}\right\rVert^2 = AB^2 - AD^2$. Ce produit est nul si, et seulement si, $AB = AD$, c’est-à-dire si $ABCD$ est un losange.
:::

### Niveau 3 · Angles, longueurs, perpendiculaires

#### Exercice Un triangle rectangle ? {Échauffement}
Dans un repère orthonormé, $A(-1 \,;\, 2)$, $B(3 \,;\, 4)$ et $C(1 \,;\, -2)$.
1. Démontrer que le triangle $ABC$ est rectangle en $A$.
2. Est-il isocèle ?
3. Calculer son aire.

::: corrige
1. $\overrightarrow{AB}(4 \,;\, 2)$ et $\overrightarrow{AC}(2 \,;\, -4)$ : $\overrightarrow{AB} \cdot \overrightarrow{AC} = 8 - 8 = 0$. Le triangle est rectangle en $A$.
2. $AB = \sqrt{16 + 4} = \sqrt{20}$ et $AC = \sqrt{4 + 16} = \sqrt{20}$ : oui.
3. $\dfrac{AB \times AC}{2} = \dfrac{20}{2} = 10$
:::

#### Exercice Mesurer un angle
Dans un repère orthonormé, $A(0 \,;\, 1)$, $B(5 \,;\, 2)$ et $C(2 \,;\, 5)$. Calculer l’angle $\widehat{BAC}$ au degré près.

::: corrige
$\overrightarrow{AB}(5 \,;\, 1)$ et $\overrightarrow{AC}(2 \,;\, 4)$. $\overrightarrow{AB} \cdot \overrightarrow{AC} = 10 + 4 = 14$, $AB = \sqrt{26}$ et $AC = \sqrt{20}$. $\cos(\widehat{BAC}) = \dfrac{14}{\sqrt{26} \times \sqrt{20}} \approx 0{,}614$, donc $\widehat{BAC} \approx 52^\circ$.
:::

#### Exercice Avec Al-Kashi
1. $ABC$ est un triangle tel que $AB = 5$, $AC = 8$ et $\widehat{BAC} = 60^\circ$. Calculer $BC$.
2. $DEF$ est un triangle tel que $DE = 4$, $DF = 6$ et $EF = 9$. Calculer l’angle $\widehat{EDF}$ au degré près.

::: corrige
1. $BC^2 = 25 + 64 - 2 \times 5 \times 8 \times \dfrac{1}{2} = 49$, donc $BC = 7$.
2. $81 = 16 + 36 - 2 \times 4 \times 6 \times \cos(\widehat{EDF})$, donc $\cos(\widehat{EDF}) = \dfrac{52 - 81}{48} = -\dfrac{29}{48}$ et $\widehat{EDF} \approx 127^\circ$.
:::

#### Exercice Trouver une coordonnée
Dans une base orthonormée, déterminer le ou les réels $m$ tels que $\vec{u}$ et $\vec{v}$ soient orthogonaux.
1. $\vec{u}(m \,;\, 3)$ et $\vec{v}(6 \,;\, -4)$
2. $\vec{u}(m \,;\, 2)$ et $\vec{v}(m \,;\, -8)$
3. $\vec{u}(m \,;\, m + 1)$ et $\vec{v}(m \,;\, 1)$

::: corrige
1. $6m - 12 = 0$, donc $m = 2$.
2. $m^2 - 16 = 0$, donc $m = 4$ ou $m = -4$.
3. $m^2 + m + 1 = 0$. $\Delta = 1 - 4 = -3 < 0$ : il n’y a pas de solution.
:::

### Niveau 4 · Problèmes

#### Exercice Tirer une luge
Camille tire une luge sur $50$ m, sur un sol horizontal, avec une corde qui fait un angle de $30^\circ$ avec le sol. La force exercée a une intensité de $80$ N. Le travail d’une force $\vec{F}$ sur un déplacement $\overrightarrow{AB}$ est le produit scalaire $W = \vec{F} \cdot \overrightarrow{AB}$, exprimé en joules.
1. Calculer le travail de cette force, à $1$ J près.
2. Le poids $\vec{P}$ de la luge est vertical. Quel est son travail pendant le déplacement ? Pourquoi ?

::: corrige
1. $W = 80 \times 50 \times \cos(30^\circ) = 4\,000 \times \dfrac{\sqrt{3}}{2} = 2\,000\sqrt{3} \approx 3\,464$ J
2. Il est nul : le poids est vertical et le déplacement est horizontal, donc les vecteurs sont orthogonaux.
:::

#### Exercice Deux droites perpendiculaires
$ABCD$ est un carré de côté $1$. $I$ est le milieu de $[AB]$ et $J$ est le milieu de $[BC]$.

<figure class="fig"><svg viewBox="0 0 192 192" width="192" height="192" font-family="Inter"><polygon points="24.0,168.0 168.0,168.0 168.0,24.0 24.0,24.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><line x1="24.0" y1="24.0" x2="96.0" y2="168.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="24.0" y1="168.0" x2="168.0" y2="96.0" stroke="#0A0F1F" stroke-width="1.8"/><circle cx="96.0" cy="168.0" r="3" fill="#0A0F1F"/><circle cx="168.0" cy="96.0" r="3" fill="#0A0F1F"/><text x="13.4" y="180.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="177.2" y="182.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="175.6" y="18.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="14.8" y="19.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text x="93.5" y="185.7" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">I</text><text x="180.7" y="98.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">J</text></svg></figure>


Démontrer que les droites $(DI)$ et $(AJ)$ sont perpendiculaires :
1. en utilisant le repère orthonormé $(A \,;\, \overrightarrow{AB}, \overrightarrow{AD})$ ;
2. sans repère, avec la relation de Chasles.

::: corrige
1. $D(0 \,;\, 1)$, $I\left(\dfrac{1}{2} \,;\, 0\right)$, $A(0 \,;\, 0)$ et $J\left(1 \,;\, \dfrac{1}{2}\right)$. $\overrightarrow{DI}\left(\dfrac{1}{2} \,;\, -1\right)$ et $\overrightarrow{AJ}\left(1 \,;\, \dfrac{1}{2}\right)$ : $\overrightarrow{DI} \cdot \overrightarrow{AJ} = \dfrac{1}{2} - \dfrac{1}{2} = 0$.
2. $\overrightarrow{DI} = -\overrightarrow{AD} + \dfrac{1}{2}\overrightarrow{AB}$ et $\overrightarrow{AJ} = \overrightarrow{AB} + \dfrac{1}{2}\overrightarrow{AD}$. Comme $\overrightarrow{AB} \cdot \overrightarrow{AD} = 0$, il reste $-\dfrac{1}{2}AD^2 + \dfrac{1}{2}AB^2 = -\dfrac{1}{2} + \dfrac{1}{2} = 0$.
:::

#### Exercice Ensembles de points {Approfondissement}
$A$ et $B$ sont deux points tels que $AB = 6$. $I$ est le milieu de $[AB]$. Déterminer l’ensemble des points $M$ tels que :
1. $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$
2. $\overrightarrow{MA} \cdot \overrightarrow{MB} = 16$
3. $\overrightarrow{MA} \cdot \overrightarrow{MB} = -9$
4. $\overrightarrow{MA} \cdot \overrightarrow{MB} = -10$

::: corrige
$\overrightarrow{MA} \cdot \overrightarrow{MB} = MI^2 - \dfrac{36}{4} = MI^2 - 9$.
1. $MI^2 = 9$ : c’est le cercle de centre $I$ et de rayon $3$, c’est-à-dire le cercle de diamètre $[AB]$.
2. $MI^2 = 25$ : c’est le cercle de centre $I$ et de rayon $5$.
3. $MI^2 = 0$ : c’est le point $I$ seul.
4. $MI^2 = -1$ est impossible : l’ensemble est vide.
:::

#### Exercice Le lac {Bac}
Pour connaître la distance entre deux points $B$ et $C$ situés de part et d’autre d’un lac, un géomètre se place en un point $A$. Il mesure $AB = 300$ m, $AC = 500$ m et $\widehat{BAC} = 120^\circ$.
1. Calculer la distance $BC$.
2. Calculer l’angle $\widehat{ABC}$ au degré près.

::: corrige
1. $BC^2 = 300^2 + 500^2 - 2 \times 300 \times 500 \times \cos(120^\circ) = 90\,000 + 250\,000 + 150\,000 = 490\,000$. $BC = 700$ m.
2. $AC^2 = AB^2 + BC^2 - 2 \times AB \times BC \times \cos(\widehat{ABC})$, donc :

   $\cos(\widehat{ABC}) = \dfrac{90\,000 + 490\,000 - 250\,000}{2 \times 300 \times 700} = \dfrac{330\,000}{420\,000} = \dfrac{11}{14}$ et $\widehat{ABC} \approx 38^\circ$.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. Calculer $\overrightarrow{AB} \cdot \overrightarrow{AC}$ dans chaque cas.
   a. $AB = 4$, $AC = 5$ et $\widehat{BAC} = 135^\circ$
   b. $AB = 7$, $AC = 4$ et $BC = 5$
   c. $A(2 \,;\, -1)$, $B(5 \,;\, 1)$ et $C(0 \,;\, 3)$ dans un repère orthonormé
2. $\left\lVert\vec{u}\right\rVert = 2$, $\left\lVert\vec{v}\right\rVert = 5$ et $\vec{u} \cdot \vec{v} = 4$. Calculer $\left\lVert\vec{u} - \vec{v}\right\rVert$ et $(\vec{u} + \vec{v}) \cdot (\vec{u} - \vec{v})$.
3. Dans un repère orthonormé, $E(1 \,;\, 3)$, $F(4 \,;\, 1)$ et $G(5 \,;\, 9)$. Démontrer que le triangle $EFG$ est rectangle.
4. Démontrer le théorème d’Al-Kashi.

::: corrige
1. a. $4 \times 5 \times \left(-\dfrac{\sqrt{2}}{2}\right) = -10\sqrt{2}$
   b. $\dfrac{1}{2}(49 + 16 - 25) = 20$
   c. $\overrightarrow{AB}(3 \,;\, 2)$ et $\overrightarrow{AC}(-2 \,;\, 4)$ : $-6 + 8 = 2$.
2. $\left\lVert\vec{u} - \vec{v}\right\rVert^2 = 4 - 8 + 25 = 21$, donc $\left\lVert\vec{u} - \vec{v}\right\rVert = \sqrt{21}$. $(\vec{u} + \vec{v}) \cdot (\vec{u} - \vec{v}) = 4 - 25 = -21$.
3. $\overrightarrow{EF}(3 \,;\, -2)$ et $\overrightarrow{EG}(4 \,;\, 6)$ : $\overrightarrow{EF} \cdot \overrightarrow{EG} = 12 - 12 = 0$. Le triangle est rectangle en $E$.
4. Voir le cours : on développe $BC^2 = \left\lVert\overrightarrow{AC} - \overrightarrow{AB}\right\rVert^2$.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Dans un repère orthonormé, $A(-2 \,;\, 1)$, $B(4 \,;\, 3)$ et $C(1 \,;\, 6)$.
1. Calculer $\overrightarrow{AB} \cdot \overrightarrow{AC}$.
2. Calculer les longueurs $AB$ et $AC$, puis l’angle $\widehat{BAC}$ au degré près.
3. $H$ est le projeté orthogonal de $C$ sur la droite $(AB)$. Calculer $AH$ en utilisant $\overrightarrow{AB} \cdot \overrightarrow{AC}$.
4. En déduire $CH$, puis l’aire du triangle $ABC$.
5. Quel est l’ensemble des points $M$ du plan tels que $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$ ? Donner son centre et son rayon.

::: corrige
1. $\overrightarrow{AB}(6 \,;\, 2)$ et $\overrightarrow{AC}(3 \,;\, 5)$ : $18 + 10 = 28$.
2. $AB = \sqrt{40}$ et $AC = \sqrt{34}$. $\cos(\widehat{BAC}) = \dfrac{28}{\sqrt{40} \times \sqrt{34}} \approx 0{,}759$, donc $\widehat{BAC} \approx 41^\circ$.
3. $\overrightarrow{AB} \cdot \overrightarrow{AC} = AB \times AH$, car le produit est positif. $AH = \dfrac{28}{\sqrt{40}} = \dfrac{14}{\sqrt{10}}$, soit environ $4{,}43$.
4. $CH^2 = AC^2 - AH^2 = 34 - \dfrac{196}{10} = 14{,}4$, donc $CH = \sqrt{14{,}4}$.

   L’aire est $\dfrac{AB \times CH}{2} = \dfrac{\sqrt{40 \times 14{,}4}}{2} = \dfrac{\sqrt{576}}{2} = 12$.
5. C’est le cercle de diamètre $[AB]$. Son centre est le milieu de $[AB]$, de coordonnées $(1 \,;\, 2)$, et son rayon est $\dfrac{\sqrt{40}}{2} = \sqrt{10}$.
:::

#### Exercice Défi : les hauteurs sont concourantes {Approfondissement}
$ABC$ est un triangle non aplati.
1. Démontrer que, pour tout point $M$ du plan, $\overrightarrow{MA} \cdot \overrightarrow{BC} + \overrightarrow{MB} \cdot \overrightarrow{CA} + \overrightarrow{MC} \cdot \overrightarrow{AB} = 0$. On pourra écrire $\overrightarrow{BC} = \overrightarrow{MC} - \overrightarrow{MB}$, et faire de même pour les autres vecteurs.
2. $H$ est le point d’intersection des hauteurs issues de $A$ et de $B$. Que valent $\overrightarrow{HA} \cdot \overrightarrow{BC}$ et $\overrightarrow{HB} \cdot \overrightarrow{CA}$ ?
3. En déduire que la hauteur issue de $C$ passe aussi par $H$.

::: corrige
1. La somme est égale à $\overrightarrow{MA} \cdot \overrightarrow{MC} - \overrightarrow{MA} \cdot \overrightarrow{MB} + \overrightarrow{MB} \cdot \overrightarrow{MA} - \overrightarrow{MB} \cdot \overrightarrow{MC} + \overrightarrow{MC} \cdot \overrightarrow{MB} - \overrightarrow{MC} \cdot \overrightarrow{MA}$. Tous les termes se simplifient deux à deux : elle est nulle.
2. $H$ est sur la hauteur issue de $A$, donc $\overrightarrow{HA} \cdot \overrightarrow{BC} = 0$. De même, $\overrightarrow{HB} \cdot \overrightarrow{CA} = 0$.
3. On prend $M = H$ dans l’égalité : $\overrightarrow{HC} \cdot \overrightarrow{AB} = 0$. Si $H \neq C$, la droite $(HC)$ est perpendiculaire à $(AB)$ : c’est la hauteur issue de $C$, et elle passe par $H$. Si $H = C$, c’est évident.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Avec les coordonnées
Dans une base orthonormée, calculer $\vec{u} \cdot \vec{v}$.
1. $\vec{u}(-1 \,;\, 3)$ et $\vec{v}(8 \,;\, -1)$
2. $\vec{u}(5 \,;\, 6)$ et $\vec{v}(-2 \,;\, -1)$
3. $\vec{u}(6 \,;\, 0)$ et $\vec{v}(-2 \,;\, 7)$
4. $\vec{u}(6 \,;\, 5)$ et $\vec{v}(1 \,;\, 5)$
5. $\vec{u}(0 \,;\, 4)$ et $\vec{v}(8 \,;\, -6)$
6. $\vec{u}(3 \,;\, 0)$ et $\vec{v}(7 \,;\, 6)$
7. $\vec{u}(-5 \,;\, 6)$ et $\vec{v}(-4 \,;\, 2)$
8. $\vec{u}(-4 \,;\, 3)$ et $\vec{v}(7 \,;\, -1)$
9. $\vec{u}(3 \,;\, 0)$ et $\vec{v}(-7 \,;\, -7)$
10. $\vec{u}(6 \,;\, 2)$ et $\vec{v}(8 \,;\, 8)$
11. $\vec{u}(8 \,;\, -4)$ et $\vec{v}(-3 \,;\, -7)$
12. $\vec{u}(-2 \,;\, 8)$ et $\vec{v}(7 \,;\, -7)$

::: corrige
1. $-11$
2. $-16$
3. $-12$
4. $31$
5. $-24$
6. $21$
7. $32$
8. $-31$
9. $-21$
10. $64$
11. $4$
12. $-70$
:::

#### Exercice Avec trois longueurs
Calculer $\overrightarrow{AB} \cdot \overrightarrow{AC}$.
1. $AB = 9$, $AC = 12$ et $BC = 11$
2. $AB = 11$, $AC = 6$ et $BC = 13$
3. $AB = 9$, $AC = 8$ et $BC = 14$
4. $AB = 5$, $AC = 10$ et $BC = 9$
5. $AB = 5$, $AC = 9$ et $BC = 9$
6. $AB = 6$, $AC = 7$ et $BC = 5$
7. $AB = 5$, $AC = 11$ et $BC = 12$
8. $AB = 4$, $AC = 9$ et $BC = 10$

::: corrige
1. $\dfrac{1}{2}(81 + 144 - 121) = 52$
2. $\dfrac{1}{2}(121 + 36 - 169) = -6$
3. $\dfrac{1}{2}(81 + 64 - 196) = -\dfrac{51}{2}$
4. $\dfrac{1}{2}(25 + 100 - 81) = 22$
5. $\dfrac{1}{2}(25 + 81 - 81) = \dfrac{25}{2}$
6. $\dfrac{1}{2}(36 + 49 - 25) = 30$
7. $\dfrac{1}{2}(25 + 121 - 144) = 1$
8. $\dfrac{1}{2}(16 + 81 - 100) = -\dfrac{3}{2}$
:::

#### Exercice Avec les identités remarquables
Calculer $\left\lVert\vec{u} + \vec{v}\right\rVert^2$ et $\left\lVert\vec{u} - \vec{v}\right\rVert^2$.
1. $\left\lVert\vec{u}\right\rVert = 1$, $\left\lVert\vec{v}\right\rVert = 5$ et $\vec{u} \cdot \vec{v} = -4$
2. $\left\lVert\vec{u}\right\rVert = 8$, $\left\lVert\vec{v}\right\rVert = 6$ et $\vec{u} \cdot \vec{v} = -17$
3. $\left\lVert\vec{u}\right\rVert = 7$, $\left\lVert\vec{v}\right\rVert = 1$ et $\vec{u} \cdot \vec{v} = -5$
4. $\left\lVert\vec{u}\right\rVert = 5$, $\left\lVert\vec{v}\right\rVert = 3$ et $\vec{u} \cdot \vec{v} = 5$
5. $\left\lVert\vec{u}\right\rVert = 5$, $\left\lVert\vec{v}\right\rVert = 8$ et $\vec{u} \cdot \vec{v} = -3$
6. $\left\lVert\vec{u}\right\rVert = 5$, $\left\lVert\vec{v}\right\rVert = 7$ et $\vec{u} \cdot \vec{v} = 9$
7. $\left\lVert\vec{u}\right\rVert = 7$, $\left\lVert\vec{v}\right\rVert = 4$ et $\vec{u} \cdot \vec{v} = 2$
8. $\left\lVert\vec{u}\right\rVert = 7$, $\left\lVert\vec{v}\right\rVert = 5$ et $\vec{u} \cdot \vec{v} = -30$

::: corrige
1. $18$ et $34$
2. $66$ et $134$
3. $40$ et $60$
4. $44$ et $24$
5. $83$ et $95$
6. $92$ et $56$
7. $69$ et $61$
8. $14$ et $134$
:::
