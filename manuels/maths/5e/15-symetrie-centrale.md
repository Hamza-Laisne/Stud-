---
titre: Symétrie centrale
niveau: 5e
matiere: maths
numero: 15
objectifs: Comprendre la symétrie centrale comme un demi-tour | Construire le symétrique d’un point ou d’une figure | Utiliser les propriétés de la symétrie centrale | Reconnaître un centre de symétrie
---

## Le cours

### 1. Le demi-tour

::: def
Deux figures sont **symétriques par rapport à un point** $O$ si elles se superposent lorsqu’on fait tourner l’une d’un **demi-tour** autour de $O$. Cette transformation s’appelle la **symétrie centrale** de centre $O$.
:::

<figure class="fig"><svg viewBox="0 0 312 162" width="312" height="162" font-family="Inter"><polygon points="24.0,24.0 41.6,103.2 112.0,68.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><polygon points="288.0,138.4 270.4,59.2 200.0,94.4" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><line x1="24.0" y1="24.0" x2="288.0" y2="138.4" stroke="#2F5BFF" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="41.6" y1="103.2" x2="270.4" y2="59.2" stroke="#2F5BFF" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="112.0" y1="68.0" x2="200.0" y2="94.4" stroke="#2F5BFF" stroke-width="1.5" stroke-dasharray="5 4"/><circle cx="156.0" cy="81.2" r="3" fill="#0A0F1F"/><text x="12.1" y="23.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="28.8" y="110.7" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="113.5" y="59.3" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="156.0" y="106.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">O</text><text x="301.0" y="148.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A′</text><text x="278.4" y="50.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B′</text><text x="192.0" y="114.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C′</text></svg><figcaption>A′B′C′ est le symétrique de ABC par rapport à O.</figcaption></figure>


::: prop Symétrique d’un point
Le symétrique d’un point $A$ par rapport à $O$ est le point $A'$ tel que $O$ soit le **milieu** du segment $[AA']$.
Le symétrique de $O$ est $O$ lui-même.
:::

::: attention
Ne pas confondre avec la symétrie **axiale** :
- symétrie axiale : on **plie** le long d’une droite ;
- symétrie centrale : on fait **un demi-tour** autour d’un point.
:::

### 2. Construire un symétrique

::: methode Le symétrique d’un point
1. On trace la demi-droite $[AO)$, qui part de $A$ et passe par $O$.
2. Au compas, on prend l’écart $OA$ et on le reporte de l’autre côté de $O$.
3. On note $A'$ le point obtenu, et on code $OA = OA'$.
:::

::: methode Le symétrique d’une figure
- D’un **segment** : on construit les symétriques des deux extrémités et on les relie.
- D’une **droite** : on construit les symétriques de deux de ses points.
- D’un **cercle** : on construit le symétrique du centre, et on garde le même rayon.
- D’un **polygone** : on construit les symétriques des sommets et on les relie dans le même ordre.

Sur un quadrillage, on compte les carreaux de $A$ à $O$, puis on refait **le même déplacement** à partir de $O$.
:::

### 3. Les propriétés

::: prop
La symétrie centrale **conserve** :
- les longueurs ;
- les mesures d’angles ;
- les aires et les périmètres ;
- l’alignement et les milieux.
:::

::: prop
- Le symétrique d’une **droite** est une droite qui lui est **parallèle**.
- Le symétrique d’un **segment** est un segment parallèle et de même longueur.
- Le symétrique d’un **cercle** est un cercle de même rayon.
:::

::: exemple
Si $ABC$ et $A'B'C'$ sont symétriques par rapport à $O$ et si $AB = 4$ cm, $\widehat{ABC} = 62°$, alors $A'B' = 4$ cm, $\widehat{A'B'C'} = 62°$, et $(AB)$ est parallèle à $(A'B')$.
:::

### 4. Centre de symétrie d’une figure

::: def
Un point $O$ est le **centre de symétrie** d’une figure si la figure est inchangée par un demi-tour autour de $O$.
:::

::: exemple
- Un parallélogramme a un centre de symétrie : le point d’intersection de ses diagonales.
- Un cercle a un centre de symétrie : son centre.
- Un triangle n’a **jamais** de centre de symétrie.
- Les lettres N, S et Z ont un centre de symétrie, mais pas d’axe de symétrie.
:::

::: histoire
La symétrie centrale est partout : dans les cartes à jouer, qui se lisent à l’endroit dans les deux sens, dans les hélices à deux pales, et dans de nombreux pavages de l’art du Moyen Âge.
:::

## Exercices

### Niveau 1 · Reconnaître

#### Exercice {Échauffement}
Dans chaque cas, les deux figures sont-elles symétriques par rapport à une droite, ou par rapport à un point ?

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 168 108" width="168" height="108" font-family="Inter"><polygon points="24.0,24.0 24.0,84.0 69.0,84.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><polygon points="144.0,24.0 144.0,84.0 99.0,84.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/></svg><figcaption>Figure 1</figcaption></figure><figure class="fig"><svg viewBox="0 0 168 108" width="168" height="108" font-family="Inter"><polygon points="24.0,24.0 24.0,84.0 69.0,84.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><polygon points="144.0,84.0 144.0,24.0 99.0,24.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/></svg><figcaption>Figure 2</figcaption></figure></div>


::: corrige
1. Par rapport à une droite (verticale, entre les deux figures) : l’une est l’image de l’autre dans un miroir.
2. Par rapport à un point : on passe de l’une à l’autre par un demi-tour.
:::

#### Exercice Les lettres
Voici des lettres majuscules : A, H, I, M, N, O, S, T, X, Z.
1. Lesquelles ont un centre de symétrie ?
2. Lesquelles ont au moins un axe de symétrie ?
3. Lesquelles ont les deux ?

::: corrige
1. H, I, N, O, S, X, Z.
2. A, H, I, M, O, T, X.
3. H, I, O, X.
:::

#### Exercice Les figures usuelles
Pour chaque figure, dire si elle a un centre de symétrie et combien elle a d’axes de symétrie.
1. Un rectangle (non carré)
2. Un losange (non carré)
3. Un carré
4. Un parallélogramme quelconque
5. Un triangle équilatéral

::: corrige
1. Un centre ; $2$ axes.
2. Un centre ; $2$ axes.
3. Un centre ; $4$ axes.
4. Un centre ; aucun axe.
5. Pas de centre ; $3$ axes.
:::

### Niveau 2 · Construire

#### Exercice {Échauffement}
Dans un repère d’origine $O$, donner les coordonnées du symétrique de chaque point par rapport à $O$.
1. $A(3\,;\,2)$
2. $B(-4\,;\,1)$
3. $C(0\,;\,-5)$

::: corrige
1. $A'(-3\,;\,-2)$
2. $B'(4\,;\,-1)$
3. $C'(0\,;\,5)$

Les deux coordonnées sont remplacées par leurs opposés.
:::

#### Exercice Sur quadrillage
Construire le symétrique du triangle $ABC$ par rapport à $O$. Donner les coordonnées des sommets obtenus.

<figure class="fig"><svg viewBox="0 0 320 228" width="320" height="228" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="38.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="62.0" y1="12.0" x2="62.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="86.0" y1="12.0" x2="86.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="110.0" y1="12.0" x2="110.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="134.0" y1="12.0" x2="134.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="158.0" y1="12.0" x2="158.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="182.0" y1="12.0" x2="182.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="206.0" y1="12.0" x2="206.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="230.0" y1="12.0" x2="230.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="254.0" y1="12.0" x2="254.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="278.0" y1="12.0" x2="278.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="302.0" y1="12.0" x2="302.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="204.0" x2="302.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="180.0" x2="302.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="156.0" x2="302.0" y2="156.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="132.0" x2="302.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="108.0" x2="302.0" y2="108.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="84.0" x2="302.0" y2="84.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="60.0" x2="302.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="36.0" x2="302.0" y2="36.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="302.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="108.0" x2="311.0" y2="108.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="158.0" y1="204.0" x2="158.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M306.0 104.0L312.0 108.0L306.0 112.0M154.0 8.0L158.0 2.0L162.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><line x1="38.0" y1="36.0" x2="134.0" y2="60.0" stroke="#FF5A4E" stroke-width="1.8"/><line x1="134.0" y1="60.0" x2="86.0" y2="132.0" stroke="#FF5A4E" stroke-width="1.8"/><line x1="86.0" y1="132.0" x2="38.0" y2="36.0" stroke="#FF5A4E" stroke-width="1.8"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="62.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="110.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="134.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="182.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="206.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="230.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="254.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="278.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="302.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="152.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="152.0" y="184.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="152.0" y="160.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="152.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="152.0" y="88.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="152.0" y="64.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="152.0" y="40.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="152.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="152.0" y="122.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><circle cx="38.0" cy="36.0" r="3.8" fill="#2F5BFF"/><text x="45.0" y="30.0" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">A</text><circle cx="134.0" cy="60.0" r="3.8" fill="#2F5BFF"/><text x="141.0" y="54.0" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">B</text><circle cx="86.0" cy="132.0" r="3.8" fill="#2F5BFF"/><text x="93.0" y="148.0" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">C</text></svg></figure>


::: corrige
$A'(5\,;\,-3)$ ; $B'(1\,;\,-2)$ ; $C'(3\,;\,1)$.

<figure class="fig"><svg viewBox="0 0 320 228" width="320" height="228" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="38.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="62.0" y1="12.0" x2="62.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="86.0" y1="12.0" x2="86.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="110.0" y1="12.0" x2="110.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="134.0" y1="12.0" x2="134.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="158.0" y1="12.0" x2="158.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="182.0" y1="12.0" x2="182.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="206.0" y1="12.0" x2="206.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="230.0" y1="12.0" x2="230.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="254.0" y1="12.0" x2="254.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="278.0" y1="12.0" x2="278.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="302.0" y1="12.0" x2="302.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="204.0" x2="302.0" y2="204.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="180.0" x2="302.0" y2="180.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="156.0" x2="302.0" y2="156.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="132.0" x2="302.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="108.0" x2="302.0" y2="108.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="84.0" x2="302.0" y2="84.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="60.0" x2="302.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="36.0" x2="302.0" y2="36.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="302.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="108.0" x2="311.0" y2="108.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="158.0" y1="204.0" x2="158.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M306.0 104.0L312.0 108.0L306.0 112.0M154.0 8.0L158.0 2.0L162.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><line x1="38.0" y1="36.0" x2="134.0" y2="60.0" stroke="#FF5A4E" stroke-width="1.8"/><line x1="134.0" y1="60.0" x2="86.0" y2="132.0" stroke="#FF5A4E" stroke-width="1.8"/><line x1="86.0" y1="132.0" x2="38.0" y2="36.0" stroke="#FF5A4E" stroke-width="1.8"/><line x1="278.0" y1="180.0" x2="182.0" y2="156.0" stroke="#FF5A4E" stroke-width="1.8"/><line x1="182.0" y1="156.0" x2="230.0" y2="84.0" stroke="#FF5A4E" stroke-width="1.8"/><line x1="230.0" y1="84.0" x2="278.0" y2="180.0" stroke="#FF5A4E" stroke-width="1.8"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="62.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="110.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="134.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="182.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="206.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="230.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="254.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="278.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="302.0" y="122.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="152.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="152.0" y="184.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="152.0" y="160.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="152.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="152.0" y="88.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="152.0" y="64.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="152.0" y="40.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="152.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="152.0" y="122.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><circle cx="38.0" cy="36.0" r="3.8" fill="#2F5BFF"/><text x="45.0" y="30.0" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">A</text><circle cx="134.0" cy="60.0" r="3.8" fill="#2F5BFF"/><text x="141.0" y="54.0" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">B</text><circle cx="86.0" cy="132.0" r="3.8" fill="#2F5BFF"/><text x="93.0" y="148.0" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">C</text><circle cx="278.0" cy="180.0" r="3.8" fill="#2F5BFF"/><text x="285.0" y="196.0" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">A′</text><circle cx="182.0" cy="156.0" r="3.8" fill="#2F5BFF"/><text x="189.0" y="172.0" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">B′</text><circle cx="230.0" cy="84.0" r="3.8" fill="#2F5BFF"/><text x="237.0" y="78.0" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">C′</text></svg></figure>

:::

#### Exercice Un centre décalé
Dans un repère, on considère $I(2\,;\,1)$ et $A(-1\,;\,3)$. Trouver les coordonnées du symétrique $A'$ de $A$ par rapport à $I$.

::: corrige
Pour aller de $A$ à $I$, on avance de $3$ et on descend de $2$. On refait le même déplacement à partir de $I$ : $2 + 3 = 5$ et $1 - 2 = -1$. $A'(5\,;\,-1)$.
:::

#### Exercice Sur feuille blanche
1. Construire un triangle $ABC$ tel que $AB = 5$ cm, $BC = 6$ cm et $AC = 4$ cm. Placer un point $O$ à l’extérieur du triangle.
2. Construire son symétrique $A'B'C'$ par rapport à $O$.
3. Construire le symétrique, par rapport à $O$, du cercle de centre $A$ et de rayon $2$ cm.

::: corrige
1. On construit $ABC$ au compas.
2. On trace $[AO)$, $[BO)$ et $[CO)$, puis on reporte $OA$, $OB$ et $OC$ de l’autre côté de $O$. On vérifie que $A'B' = 5$ cm, $B'C' = 6$ cm et $A'C' = 4$ cm.
3. C’est le cercle de centre $A'$ et de rayon $2$ cm.
:::

#### Exercice Retrouver le centre
Un segment $[EF]$ a pour symétrique $[E'F']$. Le point $O$ a été effacé. Comment le retrouver ?

::: corrige
$O$ est le milieu de $[EE']$ et aussi le milieu de $[FF']$. Il suffit de construire le milieu de $[EE']$ ; si $[EE']$ et $[FF']$ ne sont pas sur la même droite, on peut aussi prendre leur point d’intersection.
:::

### Niveau 3 · Utiliser les propriétés

#### Exercice {Échauffement}
$RST$ et $R'S'T'$ sont symétriques par rapport à $O$. On sait que $RS = 7$ cm, $S'T' = 4$ cm et $\widehat{RST} = 85°$.
1. Donner $R'S'$, $ST$ et $\widehat{R'S'T'}$.
2. Que peut-on dire des droites $(RS)$ et $(R'S')$ ? Pourquoi ?

::: corrige
1. $R'S' = 7$ cm, $ST = 4$ cm et $\widehat{R'S'T'} = 85°$ : la symétrie centrale conserve les longueurs et les angles.
2. Elles sont parallèles : le symétrique d’une droite par rapport à un point est une droite parallèle.
:::

#### Exercice Vrai ou faux
Justifier chaque réponse.
1. Le symétrique d’un carré de côté $3$ cm est un carré de côté $3$ cm.
2. Si $A'$ est le symétrique de $A$ par rapport à $O$, alors $A$ est le symétrique de $A'$ par rapport à $O$.
3. Si $OA = OB$, alors $B$ est le symétrique de $A$ par rapport à $O$.

::: corrige
1. **Vrai** : les longueurs et les angles sont conservés.
2. **Vrai** : dans les deux cas, $O$ est le milieu de $[AA']$.
3. **Faux** : il faut aussi que $A$, $O$ et $B$ soient alignés, avec $O$ entre $A$ et $B$. Sinon, $A$ et $B$ sont seulement sur un même cercle de centre $O$.
:::

#### Exercice Démontrer
$A$, $B$ et $O$ sont trois points non alignés. $C$ est le symétrique de $A$ par rapport à $O$ et $D$ est le symétrique de $B$ par rapport à $O$.
1. Que représente $O$ pour les segments $[AC]$ et $[BD]$ ?
2. En déduire la nature de $ABCD$.

::: corrige
1. $O$ est le milieu de $[AC]$ et le milieu de $[BD]$.
2. Les diagonales de $ABCD$ se coupent en leur milieu : $ABCD$ est un parallélogramme.
:::

### Niveau 4 · Comme au contrôle

#### Exercice Bilan {Contrôle}
Dans un repère d’origine $O$, on place $A(1\,;\,1)$, $B(4\,;\,1)$ et $C(4\,;\,3)$.
1. Quelle est la nature du triangle $ABC$ ? Calculer son aire (en unités d’aire).
2. Donner les coordonnées des symétriques $A'$, $B'$ et $C'$ par rapport à $O$.
3. Sans calcul, donner l’aire de $A'B'C'$. Justifier.
4. Démontrer que $BCB'C'$ est un parallélogramme.

::: corrige
1. $[AB]$ est horizontal et $[BC]$ est vertical : $ABC$ est rectangle en $B$. $AB = 3$ et $BC = 2$ : son aire est $3 \times 2 \div 2 = 3$.
2. $A'(-1\,;\,-1)$ ; $B'(-4\,;\,-1)$ ; $C'(-4\,;\,-3)$.
3. $3$ : la symétrie centrale conserve les aires.
4. $O$ est le milieu de $[BB']$ et de $[CC']$, qui sont les diagonales de $BCB'C'$ : c’est un parallélogramme.
:::

#### Exercice Le motif {Contrôle}
Un graphiste veut un logo qui a un centre de symétrie. Il a dessiné la moitié supérieure : un demi-cercle de rayon $3$ cm posé sur un segment horizontal $[AB]$ de $10$ cm. Le centre du demi-cercle est à $4$ cm de $A$. Le centre de symétrie est le milieu $O$ de $[AB]$.
1. Où se trouve le centre du second demi-cercle ? Est-il au-dessus ou au-dessous de $[AB]$ ?
2. Le logo a-t-il un axe de symétrie ?

::: corrige
1. $O$ est à $5$ cm de $A$. Le centre du premier demi-cercle est à $1$ cm de $O$, du côté de $A$. Son symétrique est à $1$ cm de $O$, du côté de $B$ : il est à $6$ cm de $A$. Le second demi-cercle est **au-dessous** de $[AB]$.
2. Non : un pli le long de $(AB)$ ou de sa médiatrice ne superpose pas les deux demi-cercles.
:::

#### Exercice Défi
On construit le symétrique $B$ de $A$ par rapport à $I$, puis le symétrique $C$ de $B$ par rapport à $J$. On sait que $IJ = 4$ cm et que $A$, $I$ et $J$ ne sont pas alignés.
1. Faire une figure et mesurer $AC$.
2. Placer le symétrique $D$ de $I$ par rapport à $J$. Démontrer que $BICD$ est un parallélogramme.
3. En déduire que $CD = AI$, puis démontrer que $AIDC$ est un parallélogramme et que $AC = 8$ cm.

::: corrige
1. On mesure $AC = 8$ cm.
2. $J$ est le milieu de $[BC]$ et de $[ID]$, diagonales de $BICD$ : c’est un parallélogramme.
3. Ses côtés opposés $[BI]$ et $[CD]$ sont parallèles et de même longueur : $CD = BI$. Or $I$ est le milieu de $[AB]$, donc $AI = BI = CD$. De plus, $(AI)$ est la droite $(BI)$, donc $(AI)$ est parallèle à $(CD)$. Le quadrilatère $AIDC$ a deux côtés opposés parallèles et de même longueur : c’est un parallélogramme. Donc $AC = ID$. Comme $J$ est le milieu de $[ID]$ : $ID = 2 \times 4 = 8$ cm, et $AC = 8$ cm.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Coordonnées 1
Donner les coordonnées du symétrique de chaque point par rapport à l’origine $O$.
1. $(5\,;\,-2)$
2. $(-1\,;\,-6)$
3. $(0\,;\,4)$
4. $(-3{,}5\,;\,2)$
5. $(7\,;\,0)$
6. $(0\,;\,0)$

::: corrige
1. $(-5\,;\,2)$
2. $(1\,;\,6)$
3. $(0\,;\,-4)$
4. $(3{,}5\,;\,-2)$
5. $(-7\,;\,0)$
6. $(0\,;\,0)$
:::

#### Exercice Coordonnées 2
Donner les coordonnées du symétrique de chaque point par rapport à $I(1\,;\,2)$.
1. $(3\,;\,3)$
2. $(0\,;\,0)$
3. $(1\,;\,6)$
4. $(-2\,;\,2)$
5. $(4\,;\,-1)$

::: corrige
1. De $(3\,;\,3)$ à $I$ : $2$ vers la gauche, $1$ vers le bas. Symétrique : $(-1\,;\,1)$.
2. $1$ vers la droite, $2$ vers le haut. Symétrique : $(2\,;\,4)$.
3. $4$ vers le bas. Symétrique : $(1\,;\,-2)$.
4. $3$ vers la droite. Symétrique : $(4\,;\,2)$.
5. $3$ vers la gauche, $3$ vers le haut. Symétrique : $(-2\,;\,5)$.
:::

#### Exercice Construction sur quadrillage
Construire le symétrique du quadrilatère $ABCD$ par rapport à $O$.

<figure class="fig"><svg viewBox="0 0 296 256" width="296" height="256" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="232.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="36.0" y1="12.0" x2="36.0" y2="232.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="58.0" y1="12.0" x2="58.0" y2="232.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="80.0" y1="12.0" x2="80.0" y2="232.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="102.0" y1="12.0" x2="102.0" y2="232.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="124.0" y1="12.0" x2="124.0" y2="232.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="146.0" y1="12.0" x2="146.0" y2="232.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="168.0" y1="12.0" x2="168.0" y2="232.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="190.0" y1="12.0" x2="190.0" y2="232.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="212.0" y1="12.0" x2="212.0" y2="232.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="234.0" y1="12.0" x2="234.0" y2="232.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="256.0" y1="12.0" x2="256.0" y2="232.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="278.0" y1="12.0" x2="278.0" y2="232.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="232.0" x2="278.0" y2="232.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="210.0" x2="278.0" y2="210.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="188.0" x2="278.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="166.0" x2="278.0" y2="166.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="144.0" x2="278.0" y2="144.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="122.0" x2="278.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="100.0" x2="278.0" y2="100.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="78.0" x2="278.0" y2="78.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="56.0" x2="278.0" y2="56.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="34.0" x2="278.0" y2="34.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="278.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="122.0" x2="287.0" y2="122.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="146.0" y1="232.0" x2="146.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M282.0 118.0L288.0 122.0L282.0 126.0M142.0 8.0L146.0 2.0L150.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><line x1="190.0" y1="34.0" x2="256.0" y2="56.0" stroke="#FF5A4E" stroke-width="1.8"/><line x1="256.0" y1="56.0" x2="234.0" y2="100.0" stroke="#FF5A4E" stroke-width="1.8"/><line x1="234.0" y1="100.0" x2="190.0" y2="100.0" stroke="#FF5A4E" stroke-width="1.8"/><line x1="190.0" y1="100.0" x2="190.0" y2="34.0" stroke="#FF5A4E" stroke-width="1.8"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="36.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="58.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="80.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="102.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="124.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="168.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="190.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="212.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="234.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="256.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="278.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="236.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="214.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="192.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="148.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="104.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="82.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="60.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="38.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="136.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><circle cx="190.0" cy="34.0" r="3.8" fill="#2F5BFF"/><text x="197.0" y="28.0" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">A</text><circle cx="256.0" cy="56.0" r="3.8" fill="#2F5BFF"/><text x="263.0" y="50.0" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">B</text><circle cx="234.0" cy="100.0" r="3.8" fill="#2F5BFF"/><text x="241.0" y="94.0" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">C</text><circle cx="190.0" cy="100.0" r="3.8" fill="#2F5BFF"/><text x="197.0" y="94.0" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">D</text></svg></figure>


::: corrige
$A'(-2\,;\,-4)$ ; $B'(-5\,;\,-3)$ ; $C'(-4\,;\,-1)$ ; $D'(-2\,;\,-1)$.

<figure class="fig"><svg viewBox="0 0 296 256" width="296" height="256" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="232.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="36.0" y1="12.0" x2="36.0" y2="232.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="58.0" y1="12.0" x2="58.0" y2="232.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="80.0" y1="12.0" x2="80.0" y2="232.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="102.0" y1="12.0" x2="102.0" y2="232.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="124.0" y1="12.0" x2="124.0" y2="232.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="146.0" y1="12.0" x2="146.0" y2="232.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="168.0" y1="12.0" x2="168.0" y2="232.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="190.0" y1="12.0" x2="190.0" y2="232.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="212.0" y1="12.0" x2="212.0" y2="232.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="234.0" y1="12.0" x2="234.0" y2="232.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="256.0" y1="12.0" x2="256.0" y2="232.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="278.0" y1="12.0" x2="278.0" y2="232.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="232.0" x2="278.0" y2="232.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="210.0" x2="278.0" y2="210.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="188.0" x2="278.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="166.0" x2="278.0" y2="166.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="144.0" x2="278.0" y2="144.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="122.0" x2="278.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="100.0" x2="278.0" y2="100.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="78.0" x2="278.0" y2="78.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="56.0" x2="278.0" y2="56.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="34.0" x2="278.0" y2="34.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="278.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="122.0" x2="287.0" y2="122.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="146.0" y1="232.0" x2="146.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M282.0 118.0L288.0 122.0L282.0 126.0M142.0 8.0L146.0 2.0L150.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><line x1="190.0" y1="34.0" x2="256.0" y2="56.0" stroke="#FF5A4E" stroke-width="1.8"/><line x1="256.0" y1="56.0" x2="234.0" y2="100.0" stroke="#FF5A4E" stroke-width="1.8"/><line x1="234.0" y1="100.0" x2="190.0" y2="100.0" stroke="#FF5A4E" stroke-width="1.8"/><line x1="190.0" y1="100.0" x2="190.0" y2="34.0" stroke="#FF5A4E" stroke-width="1.8"/><line x1="102.0" y1="210.0" x2="36.0" y2="188.0" stroke="#FF5A4E" stroke-width="1.8"/><line x1="36.0" y1="188.0" x2="58.0" y2="144.0" stroke="#FF5A4E" stroke-width="1.8"/><line x1="58.0" y1="144.0" x2="102.0" y2="144.0" stroke="#FF5A4E" stroke-width="1.8"/><line x1="102.0" y1="144.0" x2="102.0" y2="210.0" stroke="#FF5A4E" stroke-width="1.8"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="36.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="58.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="80.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="102.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="124.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="168.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="190.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="212.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="234.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="256.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="278.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="400">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="236.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="214.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="192.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="148.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="104.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="82.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="60.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="38.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="136.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><circle cx="190.0" cy="34.0" r="3.8" fill="#2F5BFF"/><text x="197.0" y="28.0" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">A</text><circle cx="256.0" cy="56.0" r="3.8" fill="#2F5BFF"/><text x="263.0" y="50.0" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">B</text><circle cx="234.0" cy="100.0" r="3.8" fill="#2F5BFF"/><text x="241.0" y="94.0" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">C</text><circle cx="190.0" cy="100.0" r="3.8" fill="#2F5BFF"/><text x="197.0" y="94.0" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">D</text><circle cx="102.0" cy="210.0" r="3.8" fill="#2F5BFF"/><text x="109.0" y="226.0" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">A′</text><circle cx="36.0" cy="188.0" r="3.8" fill="#2F5BFF"/><text x="43.0" y="204.0" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">B′</text><circle cx="58.0" cy="144.0" r="3.8" fill="#2F5BFF"/><text x="65.0" y="160.0" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">C′</text><circle cx="102.0" cy="144.0" r="3.8" fill="#2F5BFF"/><text x="109.0" y="160.0" fill="#2F5BFF" font-size="13" text-anchor="start" font-weight="700">D′</text></svg></figure>

:::
