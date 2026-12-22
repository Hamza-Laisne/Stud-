---
titre: Théorème de Thalès et triangles emboîtés
niveau: 4e
matiere: maths
numero: 14
objectifs: Reconnaître une configuration de triangles emboîtés | Calculer une longueur avec le théorème de Thalès | Démontrer que deux droites sont parallèles, ou non | Résoudre des problèmes concrets
---

## Le cours

### 1. La configuration

::: def
Deux triangles $AMN$ et $ABC$ sont **emboîtés** si $M$ est un point de $[AB]$ et $N$ un point de $[AC]$. Ils ont le sommet $A$ en commun.
:::

<figure class="fig"><svg viewBox="0 0 191 136" width="191" height="136" font-family="Inter"><polygon points="61.4,24.0 24.0,112.4 166.8,112.4" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><line x1="39.0" y1="77.0" x2="124.6" y2="77.0" stroke="#0A0F1F" stroke-width="1.8"/><text x="61.4" y="16.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="12.0" y="123.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="178.8" y="123.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="25.0" y="78.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">M</text><text x="138.6" y="78.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">N</text></svg></figure>


### 2. Le théorème de Thalès

::: prop Théorème de Thalès
Dans un triangle $ABC$, si $M$ est un point de $[AB]$, $N$ un point de $[AC]$ et si les droites $(MN)$ et $(BC)$ sont **parallèles**, alors :
$$\dfrac{AM}{AB} = \dfrac{AN}{AC} = \dfrac{MN}{BC}$$
:::

::: astuce
Les longueurs du **petit triangle** $AMN$ sont aux numérateurs et celles du **grand triangle** $ABC$ aux dénominateurs. Les longueurs des côtés des deux triangles sont **proportionnelles**.
:::

::: attention
On utilise toujours les longueurs mesurées **à partir de $A$** : $\dfrac{AM}{AB}$, et non $\dfrac{AM}{MB}$.
:::

### 3. Calculer une longueur

::: methode
1. On vérifie que les points sont bien placés et que les droites sont **parallèles**.
2. On écrit l’égalité des **trois rapports**.
3. On **remplace** par les longueurs connues.
4. On utilise les deux rapports utiles et on calcule la **quatrième proportionnelle**.
:::

::: exemple
Sur la figure ci-dessus, $(MN) \mathrel{//} (BC)$, $AM = 3$ cm, $AB = 5$ cm, $AC = 6$ cm et $BC = 7$ cm. Calculer $AN$ et $MN$.
$M$ est un point de $[AB]$, $N$ est un point de $[AC]$ et $(MN) \mathrel{//} (BC)$.
D’après le théorème de Thalès : $\dfrac{AM}{AB} = \dfrac{AN}{AC} = \dfrac{MN}{BC}$, donc $\dfrac{3}{5} = \dfrac{AN}{6} = \dfrac{MN}{7}$.
- $AN = \dfrac{3 \times 6}{5} = 3{,}6$ cm
- $MN = \dfrac{3 \times 7}{5} = 4{,}2$ cm
:::

### 4. Démontrer que deux droites sont parallèles

::: prop Réciproque du théorème de Thalès
$M$ est un point de $[AB]$ et $N$ un point de $[AC]$.
Si $\dfrac{AM}{AB} = \dfrac{AN}{AC}$, alors les droites $(MN)$ et $(BC)$ sont **parallèles**.
:::

::: prop Quand les rapports sont différents
$M$ est un point de $[AB]$ et $N$ un point de $[AC]$.
Si $\dfrac{AM}{AB} \neq \dfrac{AN}{AC}$, alors les droites $(MN)$ et $(BC)$ **ne sont pas parallèles**.
:::

::: exemple
$M$ est un point de $[AB]$ et $N$ un point de $[AC]$, avec $AM = 4$ cm, $AB = 10$ cm, $AN = 6$ cm et $AC = 15$ cm. $(MN)$ et $(BC)$ sont-elles parallèles ?
- $\dfrac{AM}{AB} = \dfrac{4}{10} = 0{,}4$
- $\dfrac{AN}{AC} = \dfrac{6}{15} = 0{,}4$

Donc $\dfrac{AM}{AB} = \dfrac{AN}{AC}$. D’après la réciproque du théorème de Thalès, $(MN)$ et $(BC)$ sont parallèles.
:::

::: histoire
On raconte que Thalès, savant grec du VIe siècle avant J.-C., aurait calculé la hauteur d’une pyramide d’Égypte en mesurant seulement des ombres.
:::

## Exercices

### Niveau 1 · Écrire les rapports

#### Exercice {Échauffement}
Dans chaque figure, les droites en rouge sont parallèles. Écrire l’égalité des trois rapports.

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 191 136" width="191" height="136" font-family="Inter"><polygon points="61.4,24.0 24.0,112.4 166.8,112.4" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><line x1="39.0" y1="77.0" x2="124.6" y2="77.0" stroke="#FF5A4E" stroke-width="2.4"/><line x1="24.0" y1="112.4" x2="166.8" y2="112.4" stroke="#FF5A4E" stroke-width="2.4"/><text x="61.4" y="16.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">R</text><text x="12.0" y="123.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">T</text><text x="178.8" y="123.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">V</text><text x="25.0" y="78.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">S</text><text x="138.6" y="78.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">U</text></svg><figcaption>1.</figcaption></figure><figure class="fig"><svg viewBox="0 0 178 149" width="178" height="149" font-family="Inter"><line x1="24.0" y1="106.8" x2="153.6" y2="124.8" stroke="#0A0F1F" stroke-width="1.8"/><line x1="24.0" y1="106.8" x2="139.2" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><text x="11.4" y="115.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text><text x="164.4" y="137.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">F</text><text x="146.4" y="18.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text><text x="88.8" y="134.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">I</text><text x="77.6" y="57.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">J</text><line x1="153.6" y1="124.8" x2="139.2" y2="24.0" stroke="#FF5A4E" stroke-width="2.4"/><line x1="88.8" y1="115.8" x2="81.6" y2="65.4" stroke="#FF5A4E" stroke-width="2.4"/></svg><figcaption>2.</figcaption></figure></div>


::: corrige
1. Le point $S$ est sur $[RT]$, le point $U$ est sur $[RV]$ et $(SU) \mathrel{//} (TV)$ : $\dfrac{RS}{RT} = \dfrac{RU}{RV} = \dfrac{SU}{TV}$
2. Le point $I$ est sur $[EF]$, le point $J$ est sur $[EG]$ et $(IJ) \mathrel{//} (FG)$ : $\dfrac{EI}{EF} = \dfrac{EJ}{EG} = \dfrac{IJ}{FG}$
:::

#### Exercice Compléter
$M$ est un point de $[AB]$, $N$ un point de $[AC]$ et $(MN) \mathrel{//} (BC)$. On donne $AM = 2$ cm, $MB = 6$ cm et $AN = 3$ cm.
1. Calculer $AB$.
2. Calculer le rapport $\dfrac{AM}{AB}$.
3. En déduire $AC$.

::: corrige
1. $AB = AM + MB = 2 + 6 = 8$ cm
2. $\dfrac{AM}{AB} = \dfrac{2}{8} = 0{,}25$
3. D’après le théorème de Thalès, $\dfrac{AN}{AC} = 0{,}25$, donc $AC = \dfrac{3}{0{,}25} = 12$ cm.
:::

#### Exercice Trouver l’erreur
$M$ est un point de $[AB]$, $N$ un point de $[AC]$ et $(MN) \mathrel{//} (BC)$. On donne $AM = 4$ cm, $MB = 2$ cm et $BC = 9$ cm. Jules écrit : « $\dfrac{4}{2} = \dfrac{MN}{9}$, donc $MN = 18$ cm. »
1. Pourquoi ce résultat est-il impossible ?
2. Corriger son calcul.

::: corrige
1. $[MN]$ est un côté du petit triangle : il doit être plus court que $[BC]$, qui mesure $9$ cm.
2. $AB = 4 + 2 = 6$ cm. $\dfrac{4}{6} = \dfrac{MN}{9}$, donc $MN = \dfrac{4 \times 9}{6} = 6$ cm.
:::

### Niveau 2 · Calculer une longueur

#### Exercice {Échauffement}
$M$ est un point de $[AB]$, $N$ un point de $[AC]$ et $(MN) \mathrel{//} (BC)$. On donne $AM = 6$ cm, $AB = 9$ cm, $AN = 8$ cm et $BC = 10{,}5$ cm. Calculer $AC$ et $MN$.

::: corrige
D’après le théorème de Thalès : $\dfrac{AM}{AB} = \dfrac{AN}{AC} = \dfrac{MN}{BC}$, donc $\dfrac{6}{9} = \dfrac{8}{AC} = \dfrac{MN}{10{,}5}$.
- $AC = \dfrac{9 \times 8}{6} = 12$ cm
- $MN = \dfrac{6 \times 10{,}5}{9} = 7$ cm
:::

#### Exercice Une longueur à soustraire
$S$ est un point de $[RT]$, $V$ un point de $[RU]$ et $(SV) \mathrel{//} (TU)$. On donne $RS = 5$ cm, $RT = 8$ cm et $RU = 12$ cm.
1. Calculer $RV$.
2. En déduire $VU$.

::: corrige
1. D’après le théorème de Thalès : $\dfrac{RS}{RT} = \dfrac{RV}{RU}$, donc $\dfrac{5}{8} = \dfrac{RV}{12}$ et $RV = \dfrac{5 \times 12}{8} = 7{,}5$ cm.
2. $VU = RU - RV = 12 - 7{,}5 = 4{,}5$ cm
:::

#### Exercice Des droites perpendiculaires
$ABC$ est rectangle en $B$. $M$ est un point de $[AB]$ et $N$ un point de $[AC]$ tels que $(MN) \perp (AB)$. On donne $AB = 8$ cm, $BC = 6$ cm et $AM = 5$ cm.

<figure class="fig"><svg viewBox="0 0 211 170" width="211" height="170" font-family="Inter"><polygon points="24.0,146.4 187.2,146.4 187.2,24.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><line x1="126.0" y1="146.4" x2="126.0" y2="69.9" stroke="#0A0F1F" stroke-width="1.8"/><path d="M177.2 146.4l0.0 -10.0l10.0 -0.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><path d="M116.0 146.4l0.0 -10.0l10.0 -0.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="11.8" y="156.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="197.9" y="158.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="194.6" y="18.3" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="126.0" y="166.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">M</text><text x="118.0" y="62.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">N</text></svg></figure>


1. Pourquoi les droites $(MN)$ et $(BC)$ sont-elles parallèles ?
2. Calculer $MN$.
3. Calculer $AC$, puis $AN$.

::: corrige
1. $(MN)$ et $(BC)$ sont toutes les deux perpendiculaires à $(AB)$ : elles sont parallèles entre elles.
2. D’après le théorème de Thalès : $\dfrac{AM}{AB} = \dfrac{AN}{AC} = \dfrac{MN}{BC}$. $\dfrac{5}{8} = \dfrac{MN}{6}$, donc $MN = \dfrac{5 \times 6}{8} = 3{,}75$ cm.
3. $ABC$ est rectangle en $B$. D’après le théorème de Pythagore : $AC^2 = 8^2 + 6^2 = 100$, donc $AC = 10$ cm. $\dfrac{5}{8} = \dfrac{AN}{10}$, donc $AN = \dfrac{5 \times 10}{8} = 6{,}25$ cm.
:::

### Niveau 3 · Parallèles ou non ?

#### Exercice {Échauffement}
$M$ est un point de $[AB]$ et $N$ un point de $[AC]$. Dans chaque cas, les droites $(MN)$ et $(BC)$ sont-elles parallèles ?
1. $AM = 3$, $AB = 12$, $AN = 2$ et $AC = 8$
2. $AM = 5$, $AB = 8$, $AN = 6$ et $AC = 10$

::: corrige
1. $\dfrac{AM}{AB} = \dfrac{3}{12} = 0{,}25$ et $\dfrac{AN}{AC} = \dfrac{2}{8} = 0{,}25$. Les rapports sont égaux. D’après la réciproque du théorème de Thalès, les droites sont **parallèles**.
2. $\dfrac{AM}{AB} = \dfrac{5}{8} = 0{,}625$ et $\dfrac{AN}{AC} = \dfrac{6}{10} = 0{,}6$. Les rapports sont différents : les droites **ne sont pas parallèles**.
:::

#### Exercice Sans valeur approchée
$M$ est un point de $[AB]$ et $N$ un point de $[AC]$, avec $AM = 7$ cm, $AB = 9$ cm, $AN = 21$ cm et $AC = 27$ cm. Démontrer que $(MN)$ et $(BC)$ sont parallèles.

::: corrige
$\dfrac{AM}{AB} = \dfrac{7}{9}$ et $\dfrac{AN}{AC} = \dfrac{21}{27} = \dfrac{7}{9}$. Donc $\dfrac{AM}{AB} = \dfrac{AN}{AC}$. D’après la réciproque du théorème de Thalès, $(MN)$ et $(BC)$ sont parallèles.
:::

#### Exercice Les milieux
$ABC$ est un triangle, $I$ est le milieu de $[AB]$ et $J$ le milieu de $[AC]$.
1. Démontrer que $(IJ)$ et $(BC)$ sont parallèles.
2. Exprimer $IJ$ en fonction de $BC$.

::: corrige
1. $I$ est le milieu de $[AB]$, donc $\dfrac{AI}{AB} = \dfrac{1}{2}$. De même, $\dfrac{AJ}{AC} = \dfrac{1}{2}$.

   Les rapports sont égaux : d’après la réciproque du théorème de Thalès, $(IJ)$ et $(BC)$ sont parallèles.
2. D’après le théorème de Thalès, $\dfrac{IJ}{BC} = \dfrac{AI}{AB} = \dfrac{1}{2}$. Donc $IJ = \dfrac{1}{2} \times BC$.
:::

### Niveau 4 · Comme au contrôle

#### Exercice L’arbre et le bâton {Contrôle}
Pour calculer la hauteur d’un arbre, Zoé plante verticalement un bâton de $1{,}5$ m. Elle place son œil au sol, au point $O$, de façon à aligner le haut du bâton et le haut de l’arbre. Elle mesure $OB = 2$ m et $OP = 12$ m.

<figure class="fig"><svg viewBox="0 0 252 187" width="252" height="187" font-family="Inter"><line x1="24.0" y1="163.4" x2="228.0" y2="163.4" stroke="#0A0F1F" stroke-width="1.8"/><line x1="228.0" y1="163.4" x2="228.0" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="24.0" y1="163.4" x2="228.0" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="88.6" y1="163.4" x2="88.6" y2="119.2" stroke="#0A0F1F" stroke-width="1.8"/><path d="M218.0 163.4l0.0 -10.0l10.0 -0.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><path d="M78.6 163.4l0.0 -10.0l10.0 -0.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="11.7" y="172.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">O</text><text x="240.2" y="173.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">P</text><text x="236.9" y="19.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text><text x="88.6" y="183.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="79.6" y="114.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="112.4" y="148.7" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">1,5 m</text></svg></figure>


1. Pourquoi $(AB)$ et $(HP)$ sont-elles parallèles ?
2. Calculer la hauteur $HP$ de l’arbre.

::: corrige
1. Le bâton et l’arbre sont verticaux : $(AB)$ et $(HP)$ sont perpendiculaires au sol, donc elles sont parallèles.
2. $B$ est un point de $[OP]$, $A$ un point de $[OH]$ et $(AB) \mathrel{//} (HP)$.

   D’après le théorème de Thalès : $\dfrac{OB}{OP} = \dfrac{OA}{OH} = \dfrac{AB}{HP}$. 

   $\dfrac{2}{12} = \dfrac{1{,}5}{HP}$, donc $HP = \dfrac{12 \times 1{,}5}{2} = 9$. L’arbre mesure $9$ m de haut.
:::

#### Exercice Les ombres {Contrôle}
À la même heure, un poteau vertical de $3$ m a une ombre de $4{,}2$ m et un immeuble a une ombre de $35$ m. Les rayons du soleil sont considérés comme parallèles. Calculer la hauteur de l’immeuble.

::: corrige
Avec les rayons du soleil parallèles, on peut emboîter le triangle formé par le poteau et son ombre dans celui de l’immeuble. D’après le théorème de Thalès, les longueurs sont proportionnelles.

$\dfrac{4{,}2}{35} = \dfrac{3}{h}$
$h = \dfrac{35 \times 3}{4{,}2} = 25$. L’immeuble mesure $25$ m de haut.
:::

#### Exercice La table à repasser {Contrôle}
Les pieds d’une table à repasser se croisent en $O$ et sont posés sur le sol en $C$ et en $D$. On fixe une barre $[EF]$ entre les pieds, avec $E$ sur $[OC]$ et $F$ sur $[OD]$. On donne $OE = 36$ cm, $OC = 60$ cm, $OF = 33$ cm et $OD = 55$ cm.
1. La barre est-elle parallèle au sol ?
2. Au sol, $CD = 80$ cm. Calculer la longueur de la barre.

::: corrige
1. $\dfrac{OE}{OC} = \dfrac{36}{60} = 0{,}6$ et $\dfrac{OF}{OD} = \dfrac{33}{55} = 0{,}6$. Les rapports sont égaux. D’après la réciproque du théorème de Thalès, $(EF)$ et $(CD)$ sont parallèles : la barre est **parallèle au sol**.
2. D’après le théorème de Thalès : $\dfrac{EF}{CD} = 0{,}6$, donc $EF = 0{,}6 \times 80 = 48$ cm.
:::

#### Exercice Défi
Avec une règle non graduée et un compas, expliquer comment partager un segment $[AB]$ en trois segments de même longueur. Justifier avec le théorème de Thalès.

::: corrige
On trace une demi-droite d’origine $A$, non portée par la droite $(AB)$. Avec le compas, on y reporte trois fois la même longueur : on obtient $C$, $D$ et $E$ tels que $AC = CD = DE$. On trace $(EB)$, puis les parallèles à $(EB)$ passant par $C$ et par $D$. Elles coupent $[AB]$ en $F$ et en $G$.

D’après le théorème de Thalès dans le triangle $AEB$ : $\dfrac{AF}{AB} = \dfrac{AC}{AE} = \dfrac{1}{3}$ et $\dfrac{AG}{AB} = \dfrac{AD}{AE} = \dfrac{2}{3}$.

Les segments $[AF]$, $[FG]$ et $[GB]$ mesurent donc chacun un tiers de $AB$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Calculs de longueurs 1
$M$ est un point de $[AB]$, $N$ un point de $[AC]$ et $(MN) \mathrel{//} (BC)$.
1. $AM = 8{,}5$ cm, $AB = 12{,}75$ cm et $AN = 10{,}5$ cm. Calculer $AC$.
2. $AM = 3$ cm, $AB = 4{,}5$ cm et $BC = 11{,}25$ cm. Calculer $MN$.
3. $AM = 5{,}5$ cm, $AB = 8{,}25$ cm et $AN = 9$ cm. Calculer $AC$.
4. $AM = 5{,}5$ cm, $AB = 11$ cm et $BC = 17$ cm. Calculer $MN$.
5. $AM = 11$ cm, $AB = 16{,}5$ cm et $AN = 10{,}5$ cm. Calculer $AC$.
6. $AM = 7{,}5$ cm, $AB = 22{,}5$ cm et $AN = 5{,}5$ cm. Calculer $AC$.

::: corrige
1. $AC = 12{,}75 \times 10{,}5 \div 8{,}5 = 15{,}75$ cm
2. $MN = 3 \times 11{,}25 \div 4{,}5 = 7{,}5$ cm
3. $AC = 8{,}25 \times 9 \div 5{,}5 = 13{,}5$ cm
4. $MN = 5{,}5 \times 17 \div 11 = 8{,}5$ cm
5. $AC = 16{,}5 \times 10{,}5 \div 11 = 15{,}75$ cm
6. $AC = 22{,}5 \times 5{,}5 \div 7{,}5 = 16{,}5$ cm
:::

#### Exercice Calculs de longueurs 2
$M$ est un point de $[AB]$, $N$ un point de $[AC]$ et $(MN) \mathrel{//} (BC)$.
1. $AM = 4$ cm, $AB = 8$ cm et $BC = 15$ cm. Calculer $MN$.
2. $AN = 8{,}5$ cm, $AC = 21{,}25$ cm et $MN = 8$ cm. Calculer $BC$.
3. $AM = 3$ cm, $AB = 7{,}5$ cm et $BC = 11{,}25$ cm. Calculer $MN$.
4. $AN = 2$ cm, $AC = 5$ cm et $MN = 6$ cm. Calculer $BC$.
5. $AN = 8{,}5$ cm, $AC = 25{,}5$ cm et $MN = 9{,}5$ cm. Calculer $BC$.
6. $AM = 10$ cm, $AB = 15$ cm et $AN = 4{,}5$ cm. Calculer $AC$.

::: corrige
1. $MN = 4 \times 15 \div 8 = 7{,}5$ cm
2. $BC = 21{,}25 \times 8 \div 8{,}5 = 20$ cm
3. $MN = 3 \times 11{,}25 \div 7{,}5 = 4{,}5$ cm
4. $BC = 5 \times 6 \div 2 = 15$ cm
5. $BC = 25{,}5 \times 9{,}5 \div 8{,}5 = 28{,}5$ cm
6. $AC = 15 \times 4{,}5 \div 10 = 6{,}75$ cm
:::

#### Exercice Calculs de longueurs 3
$M$ est un point de $[AB]$, $N$ un point de $[AC]$ et $(MN) \mathrel{//} (BC)$.
1. $AM = 7{,}5$ cm, $AB = 11{,}25$ cm et $BC = 12$ cm. Calculer $MN$.
2. $AM = 11{,}5$ cm, $AB = 17{,}25$ cm et $AN = 9{,}5$ cm. Calculer $AC$.
3. $AM = 11$ cm, $AB = 22$ cm et $BC = 15$ cm. Calculer $MN$.
4. $AM = 11{,}5$ cm, $AB = 46$ cm et $BC = 40$ cm. Calculer $MN$.
5. $AM = 7$ cm, $AB = 10{,}5$ cm et $BC = 6{,}75$ cm. Calculer $MN$.
6. $AM = 6$ cm, $AB = 9$ cm et $BC = 7{,}5$ cm. Calculer $MN$.

::: corrige
1. $MN = 7{,}5 \times 12 \div 11{,}25 = 8$ cm
2. $AC = 17{,}25 \times 9{,}5 \div 11{,}5 = 14{,}25$ cm
3. $MN = 11 \times 15 \div 22 = 7{,}5$ cm
4. $MN = 11{,}5 \times 40 \div 46 = 10$ cm
5. $MN = 7 \times 6{,}75 \div 10{,}5 = 4{,}5$ cm
6. $MN = 6 \times 7{,}5 \div 9 = 5$ cm
:::

#### Exercice Calculs de longueurs 4
$M$ est un point de $[AB]$, $N$ un point de $[AC]$ et $(MN) \mathrel{//} (BC)$.
1. $AM = 5{,}5$ cm, $AB = 8{,}25$ cm et $BC = 12{,}75$ cm. Calculer $MN$.
2. $AM = 11$ cm, $AB = 44$ cm et $AN = 7$ cm. Calculer $AC$.
3. $AM = 11$ cm, $AB = 33$ cm et $AN = 9{,}5$ cm. Calculer $AC$.
4. $AM = 4$ cm, $AB = 8$ cm et $BC = 12$ cm. Calculer $MN$.
5. $AM = 4$ cm, $AB = 16$ cm et $AN = 6$ cm. Calculer $AC$.
6. $AM = 9$ cm, $AB = 22{,}5$ cm et $BC = 11{,}25$ cm. Calculer $MN$.

::: corrige
1. $MN = 5{,}5 \times 12{,}75 \div 8{,}25 = 8{,}5$ cm
2. $AC = 44 \times 7 \div 11 = 28$ cm
3. $AC = 33 \times 9{,}5 \div 11 = 28{,}5$ cm
4. $MN = 4 \times 12 \div 8 = 6$ cm
5. $AC = 16 \times 6 \div 4 = 24$ cm
6. $MN = 9 \times 11{,}25 \div 22{,}5 = 4{,}5$ cm
:::
