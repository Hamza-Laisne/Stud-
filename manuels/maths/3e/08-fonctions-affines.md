---
titre: Fonctions affines
niveau: 3e
matiere: maths
numero: 8
objectifs: Reconnaître une fonction affine et ses coefficients | Représenter une fonction affine et lire ses coefficients | Déterminer une fonction affine | Comparer des tarifs avec des fonctions
---

## Le cours

### 1. Définition

::: def
$a$ et $b$ sont deux nombres fixés. Une **fonction affine** est une fonction de la forme :
$$f : x \longmapsto ax + b$$
- Si $b = 0$, $f(x) = ax$ : c’est une fonction **linéaire**.
- Si $a = 0$, $f(x) = b$ : c’est une fonction **constante**.
:::

::: exemple
- $f(x) = 3x - 5$ est affine, avec $a = 3$ et $b = -5$.
- $g(x) = 4 - x$ est affine, avec $a = -1$ et $b = 4$.
- $h(x) = x^2 + 1$ n’est pas affine.
:::

::: exemple Une situation
Un taxi facture $3$ € de prise en charge, puis $1{,}50$ € par kilomètre. Le prix de $x$ kilomètres est $p(x) = 1{,}5x + 3$. Le prix n’est pas proportionnel à la distance, mais $p$ est une fonction affine.
:::

### 2. Représentation graphique

::: prop
La représentation graphique de la fonction affine $f : x \longmapsto ax + b$ est une **droite**.
- $a$ est le **coefficient directeur** : quand on avance de $1$ en abscisse, l’ordonnée varie de $a$.
- $b$ est l’**ordonnée à l’origine** : la droite coupe l’axe des ordonnées au point $(0 \,;\, b)$.
:::

<figure class="fig"><svg viewBox="0 0 188 270" width="188" height="270" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="40.0" y1="12.0" x2="40.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="66.0" y1="12.0" x2="66.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="92.0" y1="12.0" x2="92.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="118.0" y1="12.0" x2="118.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="144.0" y1="12.0" x2="144.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="170.0" y1="12.0" x2="170.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="246.0" x2="170.0" y2="246.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="220.0" x2="170.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="194.0" x2="170.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="168.0" x2="170.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="142.0" x2="170.0" y2="142.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="116.0" x2="170.0" y2="116.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="90.0" x2="170.0" y2="90.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="64.0" x2="170.0" y2="64.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="38.0" x2="170.0" y2="38.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="170.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="168.0" x2="179.0" y2="168.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="92.0" y1="246.0" x2="92.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M174.0 164.0L180.0 168.0L174.0 172.0M88.0 8.0L92.0 2.0L96.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><line x1="118.0" y1="90.0" x2="144.0" y2="90.0" stroke="#FF5A4E" stroke-width="1.8"/><line x1="144.0" y1="90.0" x2="144.0" y2="38.0" stroke="#FF5A4E" stroke-width="1.8"/><polyline points="40.0,246.0 157.0,12.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="182.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="40.0" y="182.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="62.0" y="182.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="118.0" y="182.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="144.0" y="182.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="170.0" y="182.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="250.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="224.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="198.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="120.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="94.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="68.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="42.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="182.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><circle cx="92.0" cy="142.0" r="3.8" fill="#2F5BFF"/><text x="99.0" y="136.0" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700"></text><text x="154.0" y="64.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">f</text></svg></figure>


::: exemple Lire les coefficients
La droite coupe l’axe des ordonnées en $1$, donc $b = 1$. Quand on avance de $1$, on monte de $2$, donc $a = 2$. La droite représente $f : x \longmapsto 2x + 1$.
:::

::: methode Tracer la droite
On calcule deux images, on place les deux points, puis on trace la droite. Un troisième point permet de vérifier.
Pour $f(x) = 2x + 1$ : $f(0) = 1$ et $f(2) = 5$, donc la droite passe par $(0 \,;\, 1)$ et $(2 \,;\, 5)$.
:::

### 3. Déterminer une fonction affine

::: prop
Si $f$ est affine et si $x_1 \neq x_2$, alors :
$$a = \dfrac{f(x_2) - f(x_1)}{x_2 - x_1}$$
Les variations des images sont proportionnelles aux variations de $x$.
:::

::: exemple
$f$ est affine, $f(2) = 7$ et $f(5) = 13$.

$a = \dfrac{13 - 7}{5 - 2} = \dfrac{6}{3} = 2$, donc $f(x) = 2x + b$.

On utilise $f(2) = 7$ : $2 \times 2 + b = 7$, donc $b = 3$.
$f(x) = 2x + 3$. Vérification : $f(5) = 2 \times 5 + 3 = 13$.
:::

### 4. Comparer deux tarifs

::: methode
On traduit chaque tarif par une fonction, puis :
- **avec un graphique** : le tarif le plus avantageux est celui dont la droite est en dessous. Le point d’intersection donne l’égalité des tarifs ;
- **par le calcul** : on résout l’équation $f(x) = g(x)$.
:::

## Exercices

### Niveau 1 · Reconnaître et calculer

#### Exercice {Échauffement}
Dire si chaque fonction est affine. Si oui, donner $a$ et $b$. Préciser si elle est linéaire ou constante.
1. $f(x) = -2x + 7$
2. $g(x) = 5$
3. $h(x) = \dfrac{x}{3}$
4. $k(x) = \dfrac{3}{x} + 1$
5. $m(x) = 2(x - 4) + 8$

::: corrige
1. Oui : $a = -2$ et $b = 7$.
2. Oui : $a = 0$ et $b = 5$. Elle est constante.
3. Oui : $a = \dfrac{1}{3}$ et $b = 0$. Elle est linéaire.
4. Non : on divise par $x$.
5. Oui : $m(x) = 2x - 8 + 8 = 2x$, donc $a = 2$ et $b = 0$. Elle est linéaire.
:::

#### Exercice Images et antécédents
On considère $f : x \longmapsto -4x + 6$.
1. Calculer $f(0)$, $f(3)$ et $f(-1{,}5)$.
2. Calculer l’antécédent de $-10$.
3. Calculer l’antécédent de $0$.

::: corrige
1. $f(0) = 6$ ; $f(3) = -12 + 6 = -6$ ; $f(-1{,}5) = 6 + 6 = 12$.
2. $-4x + 6 = -10$, donc $-4x = -16$ et $x = 4$.
3. $-4x + 6 = 0$, donc $-4x = -6$ et $x = \dfrac{3}{2}$.
:::

#### Exercice Traduire une situation
Pour chaque situation, écrire la fonction, puis dire si elle est linéaire, affine ou constante.
1. Un forfait mobile à $12$ € par mois, sans limite. Prix en fonction de la durée d’appel $x$, en minutes.
2. Une bougie de $20$ cm qui perd $1{,}5$ cm par heure. Hauteur en fonction du temps $x$, en heures.
3. Des croissants à $1{,}10$ € l’unité. Prix en fonction du nombre $x$ de croissants.

::: corrige
1. $f(x) = 12$ : fonction constante.
2. $g(x) = 20 - 1{,}5x$ : fonction affine, avec $a = -1{,}5$ et $b = 20$.
3. $h(x) = 1{,}1x$ : fonction linéaire de coefficient $1{,}1$.
:::

### Niveau 2 · Droites

#### Exercice Lire $a$ et $b$ {Échauffement}

<figure class="fig"><svg viewBox="0 0 240 244" width="240" height="244" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="40.0" y1="12.0" x2="40.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="66.0" y1="12.0" x2="66.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="92.0" y1="12.0" x2="92.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="118.0" y1="12.0" x2="118.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="144.0" y1="12.0" x2="144.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="170.0" y1="12.0" x2="170.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="196.0" y1="12.0" x2="196.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="222.0" y1="12.0" x2="222.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="220.0" x2="222.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="194.0" x2="222.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="168.0" x2="222.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="142.0" x2="222.0" y2="142.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="116.0" x2="222.0" y2="116.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="90.0" x2="222.0" y2="90.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="64.0" x2="222.0" y2="64.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="38.0" x2="222.0" y2="38.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="222.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="116.0" x2="231.0" y2="116.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="118.0" y1="220.0" x2="118.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M226.0 112.0L232.0 116.0L226.0 120.0M114.0 8.0L118.0 2.0L122.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="79.0,220.0 183.0,12.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round"/><polyline points="92.0,12.0 222.0,142.0" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round"/><polyline points="14.0,168.0 222.0,168.0" fill="none" stroke="#0E9F7A" stroke-width="2.4" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="40.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="66.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="144.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="170.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="196.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="222.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="224.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="198.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="124.0" y="165.0" fill="#0A0F1F" font-size="10.5" text-anchor="start" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="94.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="68.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="46.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="130.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><text x="160.5" y="24.6" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">(d₁)</text><text x="78.6" y="27.6" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">(d₂)</text><text x="203.8" y="183.6" fill="#0E9F7A" font-size="13" text-anchor="middle" font-weight="700">(d₃)</text></svg></figure>


Déterminer l’expression de la fonction affine représentée par chaque droite.

::: corrige
- $(d_1)$ coupe l’axe des ordonnées en $-1$ et monte de $2$ quand on avance de $1$ : $f_1(x) = 2x - 1$.
- $(d_2)$ coupe l’axe des ordonnées en $3$ et descend de $1$ quand on avance de $1$ : $f_2(x) = -x + 3$.
- $(d_3)$ est horizontale : $f_3(x) = -2$.
:::

#### Exercice Tracer
Dans un même repère, tracer les droites qui représentent :
1. $f : x \longmapsto 3x - 2$
2. $g : x \longmapsto -\dfrac{1}{2}x + 1$

::: corrige
1. $f(0) = -2$ et $f(2) = 4$ : la droite passe par $(0 \,;\, -2)$ et $(2 \,;\, 4)$.
2. $g(0) = 1$ et $g(4) = -1$ : la droite passe par $(0 \,;\, 1)$ et $(4 \,;\, -1)$.

<figure class="fig"><svg viewBox="0 0 208 212" width="208" height="212" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="36.0" y1="12.0" x2="36.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="58.0" y1="12.0" x2="58.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="80.0" y1="12.0" x2="80.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="102.0" y1="12.0" x2="102.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="124.0" y1="12.0" x2="124.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="146.0" y1="12.0" x2="146.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="168.0" y1="12.0" x2="168.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="190.0" y1="12.0" x2="190.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="188.0" x2="190.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="166.0" x2="190.0" y2="166.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="144.0" x2="190.0" y2="144.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="122.0" x2="190.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="100.0" x2="190.0" y2="100.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="78.0" x2="190.0" y2="78.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="56.0" x2="190.0" y2="56.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="34.0" x2="190.0" y2="34.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="190.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="100.0" x2="199.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="102.0" y1="188.0" x2="102.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M194.0 96.0L200.0 100.0L194.0 104.0M98.0 8.0L102.0 2.0L106.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="87.3,188.0 146.0,12.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round"/><polyline points="14.0,34.0 190.0,122.0" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="114.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="36.0" y="114.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="58.0" y="114.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="80.0" y="114.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="124.0" y="114.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="146.0" y="114.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="168.0" y="94.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="190.0" y="114.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="108.0" y="192.0" fill="#0A0F1F" font-size="10.5" text-anchor="start" font-weight="500">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="108.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="start" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="96.0" y="148.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="96.0" y="126.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="96.0" y="86.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="96.0" y="60.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="96.0" y="38.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="96.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="96.0" y="114.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><text x="129.8" y="27.4" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">f</text><text x="181.2" y="137.4" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">g</text></svg></figure>

:::

#### Exercice Associer
Associer chaque fonction à sa droite, sans calculer d’image si possible.
$f(x) = x + 2$ ; $g(x) = -2x + 2$ ; $h(x) = x - 3$

<figure class="fig"><svg viewBox="0 0 240 244" width="240" height="244" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="40.0" y1="12.0" x2="40.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="66.0" y1="12.0" x2="66.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="92.0" y1="12.0" x2="92.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="118.0" y1="12.0" x2="118.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="144.0" y1="12.0" x2="144.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="170.0" y1="12.0" x2="170.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="196.0" y1="12.0" x2="196.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="222.0" y1="12.0" x2="222.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="220.0" x2="222.0" y2="220.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="194.0" x2="222.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="168.0" x2="222.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="142.0" x2="222.0" y2="142.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="116.0" x2="222.0" y2="116.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="90.0" x2="222.0" y2="90.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="64.0" x2="222.0" y2="64.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="38.0" x2="222.0" y2="38.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="222.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="116.0" x2="231.0" y2="116.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="118.0" y1="220.0" x2="118.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M226.0 112.0L232.0 116.0L226.0 120.0M114.0 8.0L118.0 2.0L122.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="92.0,12.0 196.0,220.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round"/><polyline points="92.0,220.0 222.0,90.0" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round"/><polyline points="14.0,168.0 170.0,12.0" fill="none" stroke="#0E9F7A" stroke-width="2.4" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="40.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="70.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="170.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="196.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="222.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="224.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="194.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="172.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="94.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="64.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="124.0" y="42.0" fill="#0A0F1F" font-size="10.5" text-anchor="start" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="112.0" y="130.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><text x="79.0" y="30.2" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">(d₁)</text><text x="203.8" y="82.2" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">(d₂)</text><text x="170.4" y="41.0" fill="#0E9F7A" font-size="13" text-anchor="middle" font-weight="700">(d₃)</text></svg></figure>


::: corrige
- $f$ : ordonnée à l’origine $2$, et la droite monte ($a = 1$). C’est $(d_3)$.
- $g$ : ordonnée à l’origine $2$, et la droite descend ($a = -2$). C’est $(d_1)$.
- $h$ : ordonnée à l’origine $-3$. C’est $(d_2)$.
:::

#### Exercice Point et droite
La droite $(d)$ représente $f : x \longmapsto 5x - 4$.
1. Les points $A(2 \,;\, 6)$ et $B(-1 \,;\, -1)$ sont-ils sur $(d)$ ?
2. En quel point $(d)$ coupe-t-elle l’axe des ordonnées ? l’axe des abscisses ?

::: corrige
1. $f(2) = 6$ : $A$ est sur $(d)$. $f(-1) = -9 \neq -1$ : $B$ n’est pas sur $(d)$.
2. $f(0) = -4$ : elle coupe l’axe des ordonnées en $(0 \,;\, -4)$.
   $5x - 4 = 0$ donne $x = 0{,}8$ : elle coupe l’axe des abscisses en $(0{,}8 \,;\, 0)$.
:::

### Niveau 3 · Déterminer une fonction affine

#### Exercice Avec deux images {Échauffement}
Déterminer la fonction affine $f$.
1. $f(0) = 4$ et $f(1) = 7$
2. $f(1) = 2$ et $f(4) = 14$
3. $f(-2) = 5$ et $f(2) = -3$

::: corrige
1. $b = f(0) = 4$ et $a = 7 - 4 = 3$ : $f(x) = 3x + 4$.
2. $a = \dfrac{14 - 2}{4 - 1} = 4$, puis $4 \times 1 + b = 2$, donc $b = -2$ : $f(x) = 4x - 2$.
3. $a = \dfrac{-3 - 5}{2 - (-2)} = \dfrac{-8}{4} = -2$, puis $-2 \times 2 + b = -3$, donc $b = 1$ : $f(x) = -2x + 1$.
:::

#### Exercice Le ressort
On suspend une masse à un ressort. Sa longueur, en centimètres, est une fonction affine de la masse, en grammes.

| Masse (g) | $50$ | $80$ | $200$ |
|:-:|:-:|:-:|:-:|
| Longueur (cm) | $14$ | $15{,}2$ | $20$ |

1. Vérifier que les accroissements sont proportionnels.
2. Déterminer la fonction affine $L$ qui donne la longueur en fonction de la masse $x$.
3. Quelle est la longueur du ressort sans masse ?
4. Quelle masse faut-il suspendre pour obtenir une longueur de $17$ cm ?

::: corrige
1. $\dfrac{15{,}2 - 14}{80 - 50} = \dfrac{1{,}2}{30} = 0{,}04$ et $\dfrac{20 - 15{,}2}{200 - 80} = \dfrac{4{,}8}{120} = 0{,}04$ : c’est vérifié.
2. $a = 0{,}04$, puis $0{,}04 \times 50 + b = 14$, donc $b = 12$ : $L(x) = 0{,}04x + 12$.
3. $L(0) = 12$ : sans masse, il mesure $12$ cm.
4. $0{,}04x + 12 = 17$, donc $x = 5 \div 0{,}04 = 125$ : il faut $125$ g.
:::

#### Exercice Degrés Celsius et Fahrenheit
La température en degrés Fahrenheit est une fonction affine de la température en degrés Celsius. L’eau gèle à $0$ °C, soit $32$ °F. Elle bout à $100$ °C, soit $212$ °F.
1. Déterminer cette fonction $F$.
2. Convertir $25$ °C en °F.
3. Convertir $14$ °F en °C.
4. Pour quelle température lit-on le même nombre sur les deux thermomètres ?

::: corrige
1. $b = 32$ et $a = \dfrac{212 - 32}{100 - 0} = 1{,}8$ : $F(x) = 1{,}8x + 32$.
2. $F(25) = 45 + 32 = 77$ : $77$ °F.
3. $1{,}8x + 32 = 14$, donc $1{,}8x = -18$ et $x = -10$ : $-10$ °C.
4. $1{,}8x + 32 = x$, donc $0{,}8x = -32$ et $x = -40$ : à $-40$ °C, soit $-40$ °F.
:::

### Niveau 4 · Comme au brevet

#### Exercice Le cinéma {Brevet}
Un cinéma propose trois tarifs.
- **Tarif 1** : $9$ € par séance.
- **Tarif 2** : une carte à $24$ €, puis $5$ € par séance.
- **Tarif 3** : un abonnement annuel de $72$ €, avec entrée libre.

On note $x$ le nombre de séances dans l’année.

<figure class="fig"><svg viewBox="0 0 473 250" width="473" height="250" font-family="Inter"><line x1="38.0" y1="26.0" x2="38.0" y2="226.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="66.0" y1="26.0" x2="66.0" y2="226.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="94.0" y1="26.0" x2="94.0" y2="226.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="122.0" y1="26.0" x2="122.0" y2="226.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="150.0" y1="26.0" x2="150.0" y2="226.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="178.0" y1="26.0" x2="178.0" y2="226.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="206.0" y1="26.0" x2="206.0" y2="226.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="234.0" y1="26.0" x2="234.0" y2="226.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="262.0" y1="26.0" x2="262.0" y2="226.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="290.0" y1="26.0" x2="290.0" y2="226.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="318.0" y1="26.0" x2="318.0" y2="226.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="346.0" y1="26.0" x2="346.0" y2="226.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="374.0" y1="26.0" x2="374.0" y2="226.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="226.0" x2="374.0" y2="226.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="206.0" x2="374.0" y2="206.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="186.0" x2="374.0" y2="186.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="166.0" x2="374.0" y2="166.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="146.0" x2="374.0" y2="146.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="126.0" x2="374.0" y2="126.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="106.0" x2="374.0" y2="106.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="86.0" x2="374.0" y2="86.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="66.0" x2="374.0" y2="66.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="46.0" x2="374.0" y2="46.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="26.0" x2="374.0" y2="26.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="226.0" x2="383.0" y2="226.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="226.0" x2="38.0" y2="17.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M378.0 222.0L384.0 226.0L378.0 230.0M34.0 22.0L38.0 16.0L42.0 22.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="38.0,226.0 349.1,26.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round"/><polyline points="38.0,178.0 374.0,58.0" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round"/><polyline points="38.0,82.0 374.0,82.0" fill="none" stroke="#0E9F7A" stroke-width="2.4" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="240.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="66.0" y="240.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="94.0" y="240.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="122.0" y="240.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="150.0" y="240.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="178.0" y="240.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="206.0" y="240.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="234.0" y="240.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">7</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="262.0" y="240.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">8</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="290.0" y="240.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">9</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="318.0" y="240.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">10</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="346.0" y="240.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">11</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="374.0" y="240.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">12</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="210.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">10</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="190.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">20</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">30</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="150.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">40</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">50</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="110.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">60</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="90.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">70</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="70.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">80</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="50.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">90</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="30.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">100</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="471.0" y="219.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="600">Nombre de séances</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="46.0" y="12.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="600">Prix (€)</text><text x="301.2" y="34.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">(d₁)</text><text x="357.2" y="53.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">(d₂)</text><text x="71.6" y="76.0" fill="#0E9F7A" font-size="13" text-anchor="middle" font-weight="700">(d₃)</text></svg></figure>


1. Exprimer le prix payé avec chaque tarif en fonction de $x$. On note $f$, $g$ et $h$ ces fonctions.
2. Associer chaque fonction à sa représentation graphique. Justifier.
3. Lire le nombre de séances pour lequel les tarifs 1 et 2 sont égaux. Vérifier par le calcul.
4. À partir de combien de séances l’abonnement est-il le plus avantageux ?

::: corrige
1. $f(x) = 9x$, $g(x) = 5x + 24$ et $h(x) = 72$.
2. $f$ est linéaire : c’est la droite qui passe par l’origine, $(d_1)$. $h$ est constante : c’est la droite horizontale, $(d_3)$. $g$ est affine, avec l’ordonnée à l’origine $24$ : c’est $(d_2)$.
3. On lit $6$ séances. $9x = 5x + 24$ donne $4x = 24$, donc $x = 6$. Le prix est alors $54$ €.
4. $5x + 24 = 72$ donne $5x = 48$ et $x = 9{,}6$. À partir de $10$ séances, l’abonnement est le plus avantageux.
:::

#### Exercice La citerne {Brevet}
Une citerne contient $1\,500$ L d’eau. On la vide avec une pompe. Au bout de $20$ minutes, il reste $1\,020$ L. Le débit de la pompe est constant.
1. Combien de litres la pompe enlève-t-elle par minute ?
2. On note $V(t)$ le volume restant, en litres, au bout de $t$ minutes. Montrer que $V(t) = 1\,500 - 24t$.
3. Quel volume reste-t-il au bout d’une demi-heure ?
4. Au bout de combien de temps la citerne est-elle vide ? Donner la réponse en heures, minutes et secondes.

::: corrige
1. $\dfrac{1\,500 - 1\,020}{20} = \dfrac{480}{20} = 24$ : $24$ L par minute.
2. Au bout de $t$ minutes, la pompe a enlevé $24t$ litres. Il reste $1\,500 - 24t$ litres.
3. $V(30) = 1\,500 - 720 = 780$ : il reste $780$ L.
4. $1\,500 - 24t = 0$ donne $t = 1\,500 \div 24 = 62{,}5$ : la citerne est vide au bout de $1$ h $2$ min $30$ s.
:::

#### Exercice Automatismes {Brevet}
Répondre sans calculatrice.
1. $f(x) = 5x - 3$. Calculer $f(-2)$.
2. $f(x) = 2x + 9$. Quel est l’antécédent de $1$ ?
3. Quelle est l’ordonnée à l’origine de la droite qui représente $f(x) = 4 - 7x$ ?
4. $f$ est affine, $f(0) = 1$ et $f(1) = 5$. Donner l’expression de $f(x)$.
5. Vrai ou faux : la droite qui représente $f(x) = -x + 6$ monte.

::: corrige
1. $-10 - 3 = -13$
2. $2x + 9 = 1$, donc $x = -4$.
3. $4$
4. $b = 1$ et $a = 5 - 1 = 4$ : $f(x) = 4x + 1$.
5. Faux : son coefficient directeur est $-1$, elle descend.
:::

#### Exercice Aires et fonctions {Brevet}
$ABCD$ est un rectangle avec $AB = 10$ cm et $AD = 6$ cm. $M$ est un point de $[AB]$. On pose $AM = x$, en centimètres.

<figure class="fig"><svg viewBox="0 0 310 206" width="310" height="206" font-family="Inter"><polygon points="24.0,182.4 264.0,182.4 264.0,38.4 24.0,38.4" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><line x1="24.0" y1="38.4" x2="105.6" y2="182.4" stroke="#0A0F1F" stroke-width="1.8"/><path d="M24.0 172.4l10.0 0.0l-0.0 10.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="12.4" y="193.3" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="275.8" y="192.7" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="274.8" y="36.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="13.7" y="35.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text x="105.6" y="201.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">M</text><text x="69.6" y="175.6" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="600">x</text><text x="144.0" y="28.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">10 cm</text><text x="285.6" y="114.4" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">6 cm</text></svg></figure>


1. Montrer que l’aire du triangle $AMD$, en cm², est $3x$.
2. Montrer que l’aire du trapèze $MBCD$ est $60 - 3x$.
3. Pour quelle valeur de $x$ l’aire du trapèze est-elle le triple de celle du triangle ?

::: corrige
1. $AMD$ est rectangle en $A$ : son aire est $\dfrac{AM \times AD}{2} = \dfrac{6x}{2} = 3x$.
2. L’aire du rectangle est $10 \times 6 = 60$ cm². L’aire du trapèze est donc $60 - 3x$.
3. $60 - 3x = 3 \times 3x$ donne $60 = 12x$, donc $x = 5$ : $M$ est le milieu de $[AB]$.
:::

#### Exercice Défi
Les points $A(1 \,;\, 5)$, $B(4 \,;\, 11)$ et $C(50 \,;\, 103)$ sont-ils alignés ?

::: corrige
On cherche la fonction affine $f$ dont la droite passe par $A$ et $B$.

$a = \dfrac{11 - 5}{4 - 1} = 2$, puis $2 \times 1 + b = 5$, donc $b = 3$ : $f(x) = 2x + 3$.

$f(50) = 103$ : $C$ est aussi sur cette droite. Les trois points sont alignés.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Lire les coefficients
Donner $a$ et $b$, en écrivant $f(x)$ sous la forme $ax + b$.
1. $f(x) = 5 + 8x$
2. $f(x) = 8 + 9x$
3. $f(x) = 7x - 9$
4. $f(x) = 2(3x - 1)$
5. $f(x) = -2 + 3x$
6. $f(x) = -5x - 7$
7. $f(x) = 3(3x - 3)$
8. $f(x) = 5(2x + 3)$
9. $f(x) = 5(3x - 1)$
10. $f(x) = 4(x - 3)$

::: corrige
1. $a = 8$ et $b = 5$
2. $a = 9$ et $b = 8$
3. $a = 7$ et $b = -9$
4. $a = 6$ et $b = -2$
5. $a = 3$ et $b = -2$
6. $a = -5$ et $b = -7$
7. $a = 9$ et $b = -9$
8. $a = 10$ et $b = 15$
9. $a = 15$ et $b = -5$
10. $a = 4$ et $b = -12$
:::

#### Exercice Déterminer une fonction affine 1
Déterminer la fonction affine $f$.
1. $f(-1) = -7$ et $f(2) = -4$
2. $f(3) = 6$ et $f(4) = 10$
3. $f(-3) = 4$ et $f(1) = 8$
4. $f(1) = -5$ et $f(4) = -14$
5. $f(1) = -14$ et $f(2) = -19$
6. $f(3) = 5$ et $f(7) = 21$

::: corrige
1. $a = \dfrac{-4 - (-7)}{2 - (-1)} = 1$ et $b = -7 - (-1) = -6$ : $f(x) = x - 6$
2. $a = \dfrac{10 - 6}{4 - 3} = 4$ et $b = 6 - 12 = -6$ : $f(x) = 4x - 6$
3. $a = \dfrac{8 - 4}{1 - (-3)} = 1$ et $b = 4 - (-3) = 7$ : $f(x) = x + 7$
4. $a = \dfrac{-14 - (-5)}{4 - 1} = -3$ et $b = -5 - (-3) = -2$ : $f(x) = -3x - 2$
5. $a = \dfrac{-19 - (-14)}{2 - 1} = -5$ et $b = -14 - (-5) = -9$ : $f(x) = -5x - 9$
6. $a = \dfrac{21 - 5}{7 - 3} = 4$ et $b = 5 - 12 = -7$ : $f(x) = 4x - 7$
:::

#### Exercice Déterminer une fonction affine 2
Déterminer la fonction affine $f$.
1. $f(2) = -2$ et $f(5) = -17$
2. $f(1) = -5$ et $f(2) = -3$
3. $f(2) = 6$ et $f(5) = 9$
4. $f(3) = 23$ et $f(6) = 38$
5. $f(-2) = -9$ et $f(2) = 3$
6. $f(3) = -10$ et $f(5) = -16$

::: corrige
1. $a = \dfrac{-17 - (-2)}{5 - 2} = -5$ et $b = -2 - (-10) = 8$ : $f(x) = -5x + 8$
2. $a = \dfrac{-3 - (-5)}{2 - 1} = 2$ et $b = -5 - 2 = -7$ : $f(x) = 2x - 7$
3. $a = \dfrac{9 - 6}{5 - 2} = 1$ et $b = 6 - 2 = 4$ : $f(x) = x + 4$
4. $a = \dfrac{38 - 23}{6 - 3} = 5$ et $b = 23 - 15 = 8$ : $f(x) = 5x + 8$
5. $a = \dfrac{3 - (-9)}{2 - (-2)} = 3$ et $b = -9 - (-6) = -3$ : $f(x) = 3x - 3$
6. $a = \dfrac{-16 - (-10)}{5 - 3} = -3$ et $b = -10 - (-9) = -1$ : $f(x) = -3x - 1$
:::

