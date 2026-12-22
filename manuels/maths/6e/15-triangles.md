---
titre: Les triangles
niveau: 6e
matiere: maths
numero: 15
objectifs: Construire un triangle | Connaître les triangles particuliers | Utiliser la somme des angles d’un triangle | Construire le cercle circonscrit
---

## Le cours

### 1. Vocabulaire et codage

::: def Triangle
Un **triangle** est un polygone à trois côtés. Il a trois **sommets** et trois **angles**. Le triangle $ABC$ a pour côtés $[AB]$, $[BC]$ et $[AC]$.
:::

::: methode Le codage
Sur une figure, on **code** :
- les longueurs égales par des petits traits identiques ;
- les angles égaux par des arcs identiques ;
- les angles droits par un petit carré.

Avant de construire, on fait toujours une **figure à main levée** sur laquelle on reporte les informations de l’énoncé.
:::

### 2. Les triangles particuliers

<figure class="fig"><svg viewBox="0 0 360 120" width="360" height="120"><g stroke="#0A0F1F" stroke-width="2" fill="#FFF3D1"><polygon points="10,100 100,100 10,30"/><polygon points="130,100 210,100 170,20"/><polygon points="250,100 340,100 295,22"/></g><path d="M10 90 L20 90 L20 100" fill="none" stroke="#0A0F1F" stroke-width="1.5"/><g stroke="#2F5BFF" stroke-width="2"><line x1="146" y1="58" x2="154" y2="62"/><line x1="186" y1="62" x2="194" y2="58"/><line x1="268" y1="58" x2="276" y2="64"/><line x1="314" y1="64" x2="322" y2="58"/><line x1="295" y1="96" x2="295" y2="104"/></g><g font-family="Inter" font-size="12"><text x="14" y="116">rectangle</text><text x="146" y="116">isocèle</text><text x="262" y="116">équilatéral</text></g></svg><figcaption>Un triangle rectangle, un triangle isocèle, un triangle équilatéral.</figcaption></figure>

::: def Triangles particuliers
- Un triangle **rectangle** a un **angle droit**. Le côté opposé à l’angle droit est l’**hypoténuse**.
- Un triangle **isocèle** a **deux côtés de même longueur**. Le point commun à ces deux côtés est le **sommet principal** ; le troisième côté est la **base**.
- Un triangle **équilatéral** a **trois côtés de même longueur**.
:::

::: prop Angles des triangles particuliers
- Dans un triangle **isocèle**, les deux **angles à la base** ont la même mesure. Et inversement : si un triangle a deux angles de même mesure, il est isocèle.
- Dans un triangle **équilatéral**, les trois angles ont la même mesure : $60°$.
:::

### 3. La somme des angles d’un triangle

::: thm
Dans **tout** triangle, la somme des mesures des trois angles est égale à $180°$.
:::

::: methode Calculer le troisième angle
Dans un triangle $ABC$, $\widehat{A} = 50°$ et $\widehat{B} = 70°$.
$$\widehat{C} = 180° - (50° + 70°) = 180° - 120° = 60°.$$
:::

::: exemple Triangle isocèle
$ABC$ est isocèle en $A$ et $\widehat{A} = 40°$. Les angles à la base sont égaux et se partagent $180 - 40 = 140°$ : $\widehat{B} = \widehat{C} = 70°$.
:::

::: exemple Pourquoi $60°$ dans un triangle équilatéral ?
Les trois angles sont égaux et leur somme vaut $180°$ : chacun mesure $180 \div 3 = 60°$.
:::

### 4. Construire un triangle

::: methode Trois longueurs connues (au compas)
Construire $ABC$ avec $AB = 6$ cm, $AC = 4$ cm, $BC = 5$ cm :
1. On trace $[AB]$ de $6$ cm.
2. On trace un arc de centre $A$ et de rayon $4$ cm.
3. On trace un arc de centre $B$ et de rayon $5$ cm.
4. $C$ est un point d’intersection des deux arcs.
:::

::: attention Quand est-ce possible ?
La construction est possible seulement si la plus grande longueur est **plus petite** que la somme des deux autres. Avec $2$ cm, $3$ cm et $7$ cm, c’est impossible, car $2 + 3 < 7$ (les arcs ne se coupent pas).
:::

::: methode Deux côtés et l’angle compris
Construire $ABC$ avec $AB = 5$ cm, $AC = 4$ cm et $\widehat{BAC} = 50°$ : on trace $[AB]$, on construit l’angle de $50°$ en $A$, puis on place $C$ à $4$ cm de $A$ sur le côté obtenu.
:::

::: methode Un côté et les deux angles adjacents
Construire $ABC$ avec $AB = 6$ cm, $\widehat{A} = 40°$ et $\widehat{B} = 65°$ : on trace $[AB]$, on construit les deux angles ; $C$ est le point d’intersection des deux demi-droites.
:::

### 5. Médiatrices et cercle circonscrit

::: prop
Les trois **médiatrices** des côtés d’un triangle se coupent en un même point $O$ (elles sont **concourantes**).

**Pourquoi ?** $O$ est sur la médiatrice de $[AB]$ donc $OA = OB$ ; il est sur la médiatrice de $[BC]$ donc $OB = OC$. Alors $OA = OC$ : $O$ est aussi sur la médiatrice de $[AC]$.
:::

::: def Cercle circonscrit
Comme $OA = OB = OC$, le cercle de centre $O$ passant par $A$ passe aussi par $B$ et $C$ : c’est le **cercle circonscrit** au triangle.
:::

::: methode Construire le cercle circonscrit
On trace deux médiatrices (la troisième est inutile) ; leur intersection est le centre $O$ ; on trace le cercle de centre $O$ passant par $A$.
:::

## Exercices

### Niveau 1 · Reconnaître

#### Exercice {Échauffement}
Quelle est la nature du triangle ?
1. $AB = 5$ cm, $BC = 5$ cm, $AC = 7$ cm.
2. $EF = FG = EG = 4$ cm.
3. $\widehat{K} = 90°$.
4. $RS = 3$ cm, $ST = 4$ cm, $RT = 6$ cm.

::: corrige
1. Isocèle en $B$.
2. Équilatéral.
3. Rectangle en $K$.
4. Quelconque (pas de côtés égaux et rien n’indique d’angle droit).
:::

#### Exercice Vocabulaire
$MNP$ est isocèle en $M$.
1. Quels côtés sont égaux ?
2. Quelle est la base ?
3. Quels angles sont égaux ?

::: corrige
1. $[MN]$ et $[MP]$ : $MN = MP$.
2. $[NP]$.
3. Les angles à la base : $\widehat{N} = \widehat{P}$.
:::

#### Exercice Vrai ou faux
Dire si chaque affirmation est vraie ou fausse. Justifier.
1. Un triangle équilatéral est aussi isocèle.
2. Un triangle peut avoir deux angles droits.
3. Un triangle rectangle peut être isocèle.
4. Un triangle peut avoir un angle de $100°$ et un angle de $90°$.

::: corrige
1. **Vrai** : il a (au moins) deux côtés égaux.
2. **Faux** : $90 + 90 = 180$, il ne resterait rien pour le troisième angle.
3. **Vrai** : par exemple avec des angles de $90°$, $45°$ et $45°$.
4. **Faux** : $100 + 90 = 190 > 180$.
:::

### Niveau 2 · Somme des angles

#### Exercice {Échauffement}
Calculer le troisième angle du triangle :
1. $60°$ et $80°$
2. $35°$ et $90°$
3. $120°$ et $25°$
4. $45°$ et $45°$
5. $12{,}5°$ et $100°$

::: corrige
1. $40°$
2. $55°$
3. $35°$
4. $90°$
5. $67{,}5°$
:::

#### Exercice Triangles isocèles
$ABC$ est isocèle en $A$. Calculer les angles manquants :
1. $\widehat{A} = 30°$
2. $\widehat{B} = 50°$
3. $\widehat{A} = 90°$
4. $\widehat{C} = 72°$

::: corrige
1. $\widehat{B} = \widehat{C} = (180 - 30) \div 2 = 75°$.
2. $\widehat{C} = 50°$ et $\widehat{A} = 180 - 100 = 80°$.
3. $\widehat{B} = \widehat{C} = 45°$.
4. $\widehat{B} = 72°$ et $\widehat{A} = 180 - 144 = 36°$.
:::

#### Exercice Le triangle rectangle
Dans un triangle rectangle, un angle mesure $28°$. Calculer le troisième angle. Que remarque-t-on sur la somme des deux angles aigus ?

::: corrige
$180 - 90 - 28 = 62°$. Les deux angles aigus ont pour somme $90°$ (toujours, dans un triangle rectangle).
:::

#### Exercice Quelle nature ?
Un triangle a deux angles de $70°$ et $40°$. Quelle est sa nature ? Justifier.

::: corrige
Le troisième angle mesure $180 - 70 - 40 = 70°$. Il a deux angles égaux : il est isocèle.
:::

#### Exercice Les points alignés {Approfondissement}
$ABC$ est un triangle équilatéral et $ACD$ est un triangle isocèle en $C$, avec $\widehat{ACD} = 120°$, construit de l’autre côté de $(AC)$. Calculer $\widehat{BCD}$. Les points $B$, $C$ et $D$ sont-ils alignés ?

::: corrige
$\widehat{BCA} = 60°$ (triangle équilatéral). Les angles $\widehat{BCA}$ et $\widehat{ACD}$ sont adjacents : $\widehat{BCD} = 60 + 120 = 180°$. C’est un angle plat : $B$, $C$ et $D$ sont alignés.
:::

### Niveau 3 · Constructions

#### Exercice {Échauffement}
Construire le triangle $ABC$ tel que $AB = 7$ cm, $BC = 5$ cm et $AC = 4$ cm. Mesurer ses angles et vérifier que leur somme est proche de $180°$.

::: corrige
On trace $[AB]$, puis un arc de centre $A$ de rayon $4$ cm et un arc de centre $B$ de rayon $5$ cm. On trouve environ $\widehat{A} \approx 44°$, $\widehat{B} \approx 34°$, $\widehat{C} \approx 102°$ ; somme : $180°$.
:::

#### Exercice Possible ou pas ?
Peut-on construire un triangle dont les côtés mesurent :
1. $3$ cm, $4$ cm et $5$ cm ?
2. $2$ cm, $5$ cm et $8$ cm ?
3. $4$ cm, $4$ cm et $8$ cm ?

::: corrige
1. Oui : $3 + 4 = 7 > 5$.
2. Non : $2 + 5 = 7 < 8$.
3. Non (triangle « aplati ») : $4 + 4 = 8$, les trois points sont alignés.
:::

#### Exercice Un angle et deux côtés
1. Construire $EFG$ tel que $EF = 5$ cm, $EG = 5$ cm et $\widehat{FEG} = 40°$.
2. Quelle est sa nature ? Calculer ses autres angles, puis vérifier au rapporteur.

::: corrige
1. On trace $[EF]$, l’angle de $40°$ en $E$, puis on place $G$ à $5$ cm de $E$.
2. Isocèle en $E$ : $\widehat{F} = \widehat{G} = (180 - 40) \div 2 = 70°$.
:::

#### Exercice Un côté et deux angles
Construire $RST$ tel que $RS = 6$ cm, $\widehat{R} = 60°$ et $\widehat{S} = 60°$. Quelle est sa nature ? Justifier.

::: corrige
$\widehat{T} = 180 - 120 = 60°$. Les trois angles sont égaux : le triangle est équilatéral (tous ses côtés mesurent $6$ cm).
:::

#### Exercice Le cercle circonscrit
Construire un triangle $ABC$ avec $AB = 6$ cm, $BC = 7$ cm, $AC = 5$ cm, puis son cercle circonscrit. Mesurer le rayon.

::: corrige
On trace les médiatrices de $[AB]$ et de $[BC]$ ; leur intersection $O$ est le centre. Le rayon mesure environ $3{,}6$ cm.
:::

### Niveau 4 · Comme au contrôle

#### Exercice Le toit {Contrôle}
La façade d’une maison a un toit en forme de triangle isocèle $ABC$, de sommet principal $A$. L’angle au sommet mesure $110°$.
1. Calculer les deux autres angles.
2. Faire une figure à main levée codée.

::: corrige
1. $\widehat{B} = \widehat{C} = (180 - 110) \div 2 = 35°$.
2. Figure avec deux traits identiques sur $[AB]$ et $[AC]$, et deux arcs identiques sur les angles $\widehat{B}$ et $\widehat{C}$.
:::

#### Exercice Bilan {Contrôle}
$ABC$ est un triangle tel que $\widehat{A} = 48°$ et $\widehat{B} = 84°$.
1. Calculer $\widehat{C}$.
2. Le triangle est-il isocèle ? Justifier.
3. Le triangle est-il rectangle ? Justifier.

::: corrige
1. $\widehat{C} = 180 - 48 - 84 = 48°$.
2. Oui : $\widehat{A} = \widehat{C}$, il est isocèle en $B$.
3. Non : aucun angle ne mesure $90°$.
:::

#### Exercice Défi
Un triangle isocèle a un angle de $40°$. Quelles peuvent être les mesures de ses deux autres angles ? (Il y a deux possibilités.)

::: corrige
- Si $40°$ est l’angle au sommet principal : les deux autres mesurent $(180 - 40) \div 2 = 70°$.
- Si $40°$ est un angle à la base : l’autre angle à la base mesure $40°$ et le troisième $180 - 80 = 100°$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Angles du triangle 1
Calculer les angles demandés :
1. Triangle isocèle, angle au sommet principal 72°. Angles à la base ?
2. Deux angles mesurent 46° et 57°. Troisième angle ?
3. Triangle isocèle, angle au sommet principal 138°. Angles à la base ?
4. Deux angles mesurent 19° et 127°. Troisième angle ?
5. Deux angles mesurent 61° et 103°. Troisième angle ?
6. Deux angles mesurent 33° et 103°. Troisième angle ?

::: corrige
1. (180 − 72) ÷ 2 = 54° chacun
2. 180 − (46 + 57) = 77°
3. (180 − 138) ÷ 2 = 21° chacun
4. 180 − (19 + 127) = 34°
5. 180 − (61 + 103) = 16°
6. 180 − (33 + 103) = 44°
:::

#### Exercice Angles du triangle 2
Calculer les angles demandés :
1. Triangle isocèle, angle au sommet principal 54°. Angles à la base ?
2. Deux angles mesurent 32° et 54°. Troisième angle ?
3. Deux angles mesurent 63° et 17°. Troisième angle ?
4. Deux angles mesurent 66° et 23°. Troisième angle ?
5. Deux angles mesurent 104° et 29°. Troisième angle ?
6. Deux angles mesurent 101° et 42°. Troisième angle ?

::: corrige
1. (180 − 54) ÷ 2 = 63° chacun
2. 180 − (32 + 54) = 94°
3. 180 − (63 + 17) = 100°
4. 180 − (66 + 23) = 91°
5. 180 − (104 + 29) = 47°
6. 180 − (101 + 42) = 37°
:::

#### Exercice Angles du triangle 3
Calculer les angles demandés :
1. Triangle isocèle, un angle à la base mesure 69°. Angle au sommet ?
2. Deux angles mesurent 23° et 97°. Troisième angle ?
3. Triangle isocèle, un angle à la base mesure 74°. Angle au sommet ?
4. Triangle isocèle, angle au sommet principal 120°. Angles à la base ?
5. Triangle isocèle, un angle à la base mesure 25°. Angle au sommet ?
6. Triangle isocèle, un angle à la base mesure 73°. Angle au sommet ?

::: corrige
1. 180 − 2 × 69 = 42°
2. 180 − (23 + 97) = 60°
3. 180 − 2 × 74 = 32°
4. (180 − 120) ÷ 2 = 30° chacun
5. 180 − 2 × 25 = 130°
6. 180 − 2 × 73 = 34°
:::

#### Exercice Angles du triangle 4
Calculer les angles demandés :
1. Deux angles mesurent 65° et 84°. Troisième angle ?
2. Triangle isocèle, un angle à la base mesure 39°. Angle au sommet ?
3. Triangle isocèle, un angle à la base mesure 89°. Angle au sommet ?
4. Deux angles mesurent 16° et 87°. Troisième angle ?
5. Triangle isocèle, angle au sommet principal 140°. Angles à la base ?
6. Deux angles mesurent 35° et 37°. Troisième angle ?

::: corrige
1. 180 − (65 + 84) = 31°
2. 180 − 2 × 39 = 102°
3. 180 − 2 × 89 = 2°
4. 180 − (16 + 87) = 77°
5. (180 − 140) ÷ 2 = 20° chacun
6. 180 − (35 + 37) = 108°
:::
