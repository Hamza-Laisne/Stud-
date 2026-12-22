---
titre: Distances, cercles et disques
niveau: 6e
matiere: maths
numero: 12
objectifs: Connaître la distance entre deux points | Construire le milieu d’un segment | Définir cercle, disque, rayon, diamètre, corde | Résoudre des problèmes de distance à un point
---

## Le cours

### 1. Distance entre deux points

::: def Distance
La **distance** entre deux points $A$ et $B$ est la **longueur du segment** $[AB]$. On la note $AB$ (sans crochets).
:::

::: attention Notations
- $[AB]$ : le **segment** (un objet qu’on trace) ;
- $AB$ : sa **longueur** (un nombre) : $AB = 5$ cm ;
- $(AB)$ : la **droite** qui passe par $A$ et $B$ ;
- $[AB)$ : la **demi-droite** d’origine $A$ passant par $B$.
:::

::: prop Le plus court chemin
Le plus court chemin pour aller de $A$ à $B$ est le segment $[AB]$. Pour **tout** point $C$ :
$$AC + CB \geqslant AB.$$
L’égalité $AC + CB = AB$ n’a lieu que si $C$ est **sur le segment** $[AB]$.
:::

### 2. Le milieu d’un segment

::: def Milieu
Le **milieu** d’un segment $[AB]$ est le point $M$ du segment situé à la **même distance** de $A$ et de $B$ : $M \in [AB]$ et $MA = MB = \dfrac{AB}{2}$.
:::

::: methode Construire le milieu
- **À la règle graduée** : on mesure $AB$, on divise par $2$, on reporte depuis $A$.
- **Par pliage** : on plie la feuille pour que $A$ vienne sur $B$ ; le pli coupe $[AB]$ en son milieu.
- **Au compas** (règle non graduée) : voir le chapitre sur la médiatrice.
:::

### 3. Cercle et disque

<figure class="fig"><svg viewBox="0 0 330 156" width="330" height="156"><circle cx="80" cy="75" r="60" fill="none" stroke="#0A0F1F" stroke-width="2.5"/><circle cx="250" cy="75" r="60" fill="#FFC531" stroke="#0A0F1F" stroke-width="2.5"/><circle cx="80" cy="75" r="3" fill="#0A0F1F"/><circle cx="250" cy="75" r="3" fill="#0A0F1F"/><line x1="80" y1="75" x2="122" y2="32" stroke="#E5484D" stroke-width="2"/><line x1="20" y1="75" x2="140" y2="75" stroke="#2F5BFF" stroke-width="2"/><line x1="40" y1="120" x2="125" y2="115" stroke="#1E9E6A" stroke-width="2"/><g font-family="Inter" font-size="11"><text x="84" y="90">O</text><text x="128" y="28" fill="#E5484D">rayon</text><text x="27" y="89" fill="#2F5BFF">diamètre</text><text x="66" y="111" fill="#1E9E6A">corde</text><text x="226" y="152">le disque</text><text x="58" y="152">le cercle</text></g></svg><figcaption>Le cercle est la ligne ; le disque est toute la surface colorée, bord compris.</figcaption></figure>

::: def Cercle
Le **cercle** de centre $O$ et de rayon $2$ cm est l’ensemble des points situés **exactement** à $2$ cm de $O$.
- Si $M$ est sur ce cercle, alors $OM = 2$ cm.
- Si $OM = 2$ cm, alors $M$ est sur ce cercle.
:::

::: def Disque
Le **disque** de centre $O$ et de rayon $2$ cm est l’ensemble des points dont la distance à $O$ est **inférieure ou égale** à $2$ cm.
- Si $OM \leqslant 2$ cm, alors $M$ appartient au disque.
- Si $OM > 2$ cm, alors $M$ n’appartient pas au disque.
:::

::: def Rayon, diamètre, corde
- Un **rayon** : un segment qui joint le centre à un point du cercle (et aussi sa longueur).
- Une **corde** : un segment qui joint deux points du cercle.
- Un **diamètre** : une corde qui passe par le centre (et aussi sa longueur).
:::

::: prop
Le diamètre est le **double** du rayon : $\text{diamètre} = 2 \times \text{rayon}$. C’est la **plus longue** de toutes les cordes.
:::

## Exercices

### Niveau 1 · Vocabulaire et notations

#### Exercice {Échauffement}
Écrire avec les bonnes notations :
1. la droite passant par $E$ et $F$ ;
2. la longueur du segment d’extrémités $E$ et $F$ ;
3. la demi-droite d’origine $F$ passant par $E$ ;
4. le segment d’extrémités $E$ et $F$.

::: corrige
1. $(EF)$
2. $EF$
3. $[FE)$
4. $[EF]$
:::

#### Exercice Vrai ou faux
Dire si chaque affirmation est vraie ou fausse. Justifier.
1. $[AB]$ et $[BA]$ désignent le même segment.
2. $[AB)$ et $[BA)$ désignent la même demi-droite.
3. $AB = 4$ cm est une écriture correcte.
4. $[AB] = 4$ cm est une écriture correcte.

::: corrige
1. **Vrai**.
2. **Faux** : elles n’ont pas la même origine.
3. **Vrai**.
4. **Faux** : un segment n’est pas un nombre ; on écrit $AB = 4$ cm.
:::

#### Exercice Cercle ou disque ?
Pour chaque situation, s’agit-il plutôt d’un cercle ou d’un disque ?
1. Le bord d’une pièce de monnaie.
2. Une pizza.
3. Un anneau de rideau très fin.
4. La zone éclairée par une lampe au plafond, sur le sol.

::: corrige
1. Cercle.
2. Disque.
3. Cercle.
4. Disque.
:::

#### Exercice Rayon et diamètre
1. Un cercle a un rayon de $4{,}5$ cm. Quel est son diamètre ?
2. Un cercle a un diamètre de $13$ cm. Quel est son rayon ?
3. Une corde d’un cercle de rayon $3$ cm peut-elle mesurer $7$ cm ?

::: corrige
1. $9$ cm.
2. $6{,}5$ cm.
3. Non : la plus longue corde est le diamètre, qui mesure $6$ cm.
:::

### Niveau 2 · Distances et milieu

#### Exercice {Échauffement}
$M$ est le milieu de $[AB]$ et $AB = 9$ cm.
1. Combien mesure $AM$ ?
2. Combien mesure $MB$ ?
3. $M$ est aussi le milieu d’un autre segment $[CD]$, et $CM = 3{,}2$ cm. Combien mesure $CD$ ?

::: corrige
1. $4{,}5$ cm.
2. $4{,}5$ cm.
3. $6{,}4$ cm.
:::

#### Exercice Sur le segment ?
On sait que $AB = 10$ cm.
1. $AC = 4$ cm et $CB = 6$ cm. Le point $C$ est-il sur $[AB]$ ?
2. $AD = 5$ cm et $DB = 7$ cm. Le point $D$ est-il sur $[AB]$ ?
3. $AE = 5$ cm et $EB = 5$ cm. Que peut-on dire de $E$ ?

::: corrige
1. $AC + CB = 10 = AB$ : oui, $C$ est sur $[AB]$.
2. $AD + DB = 12 > AB$ : non.
3. $AE + EB = 10 = AB$, donc $E$ est sur $[AB]$, et $AE = EB$ : $E$ est le milieu de $[AB]$.
:::

#### Exercice Le trajet
Pour aller de chez lui ($M$) à l’école ($E$), Adam passe par la boulangerie ($B$). $MB = 450$ m et $BE = 600$ m. Sur la carte, la distance à vol d’oiseau $ME$ peut-elle être $1\,200$ m ? Et $800$ m ?

::: corrige
$MB + BE = 1\,050$ m $\geqslant ME$. Donc $ME$ ne peut pas valoir $1\,200$ m. $800$ m est possible (si la boulangerie n’est pas sur le chemin direct).
:::

#### Exercice Trois points
$A$, $B$ et $C$ sont trois points tels que $AB = 3$ cm, $BC = 5$ cm et $AC = 8$ cm. Que peut-on dire de ces trois points ?

::: corrige
$AB + BC = 8 = AC$ : le point $B$ est sur le segment $[AC]$. Les trois points sont alignés.
:::

### Niveau 3 · Cercles et disques, ensembles de points

#### Exercice {Échauffement}
On considère le cercle $\mathcal{C}$ de centre $O$ et de rayon $3$ cm. On sait que $OA = 3$ cm, $OB = 2$ cm et $OC = 4$ cm.
1. Quel point est sur le cercle $\mathcal{C}$ ?
2. Quels points sont dans le disque de centre $O$ et de rayon $3$ cm ?

::: corrige
1. $A$.
2. $A$ et $B$ (car $OA \leqslant 3$ et $OB \leqslant 3$).
:::

#### Exercice Justifier
$E$ est un point du cercle de centre $K$ et de rayon $5$ cm. $F$ est un point tel que $KF = 5$ cm.
1. Que vaut $KE$ ? Justifier.
2. Que peut-on dire du point $F$ ? Justifier.

::: corrige
1. $KE = 5$ cm, car tous les points du cercle sont à $5$ cm du centre.
2. $F$ est à $5$ cm de $K$, donc $F$ appartient au cercle de centre $K$ et de rayon $5$ cm.
:::

#### Exercice La chèvre
Une chèvre est attachée à un piquet $P$ par une corde de $8$ m, au milieu d’un grand pré.
1. Décrire la zone où elle peut brouter.
2. Un buisson est à $7{,}5$ m du piquet. Peut-elle le brouter ? Et un arbre à $9$ m ?
3. Quelle est la longueur de la clôture la plus courte qui entoure exactement cette zone ? (arrondir au mètre)

::: corrige
1. Le disque de centre $P$ et de rayon $8$ m.
2. Le buisson : oui ($7{,}5 \leqslant 8$). L’arbre : non ($9 > 8$).
3. Le cercle de rayon $8$ m : $2 \times \pi \times 8 = 16\pi \approx 50$ m.
:::

#### Exercice Le trésor
Un trésor est enterré à $3$ km du phare $A$ et à $4$ km du phare $B$. Les deux phares sont distants de $5$ km.
1. Sur quelles figures se trouve le trésor ?
2. Combien de positions sont possibles ? (Faire un dessin à l’échelle $1$ cm pour $1$ km.)

::: corrige
1. Sur le cercle de centre $A$ de rayon $3$ km et sur le cercle de centre $B$ de rayon $4$ km.
2. Ces deux cercles se coupent en deux points (car $3 + 4 > 5$) : deux positions possibles, de part et d’autre de la droite $(AB)$.
:::

#### Exercice Le téléphone
Une antenne relais couvre tous les points situés à $15$ km ou moins. Un village est à $14{,}8$ km, une ferme à $15$ km et un chalet à $15{,}2$ km. Lesquels reçoivent le réseau ?

::: corrige
La zone couverte est un disque de rayon $15$ km (bord compris). Le village et la ferme reçoivent le réseau ; pas le chalet.
:::

### Niveau 4 · Constructions

#### Exercice {Échauffement}
1. Tracer un segment $[AB]$ de $7$ cm et placer son milieu $I$.
2. Tracer le cercle de centre $I$ passant par $A$. Passe-t-il par $B$ ? Pourquoi ?
3. Quel est le rayon de ce cercle ?

::: corrige
1. $AI = IB = 3{,}5$ cm.
2. Oui : $IB = IA$, donc $B$ est sur le cercle de centre $I$ passant par $A$.
3. $3{,}5$ cm ; $[AB]$ est un diamètre.
:::

#### Exercice Reporter une longueur au compas
On donne un segment $[CD]$. Expliquer comment construire, sans règle graduée, un point $E$ de la demi-droite $[CD)$ tel que $CE = 2 \times CD$.

::: corrige
On prend l’écartement $CD$ au compas. On pique en $D$ et on trace un arc qui coupe la demi-droite $[CD)$ au-delà de $D$ : c’est le point $E$, avec $DE = CD$, donc $CE = 2 \times CD$.
:::

#### Exercice Le triangle de cercles
Tracer un segment $[AB]$ de $6$ cm. Tracer le cercle de centre $A$ de rayon $6$ cm et le cercle de centre $B$ de rayon $6$ cm. On appelle $C$ un de leurs points d’intersection.
1. Que valent $AC$ et $BC$ ? Justifier.
2. Que peut-on dire du triangle $ABC$ ?

::: corrige
1. $C$ est sur le cercle de centre $A$ de rayon $6$ cm, donc $AC = 6$ cm ; de même $BC = 6$ cm.
2. $AB = BC = AC = 6$ cm : le triangle $ABC$ est équilatéral.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Bilan {Contrôle}
On considère le cercle de centre $O$ et de rayon $2{,}5$ cm.
1. Quel est son diamètre ?
2. $[RS]$ est une corde de ce cercle. Peut-elle mesurer $6$ cm ? Justifier.
3. $T$ est un point tel que $OT = 2$ cm. Est-il sur le cercle ? Dans le disque ?
4. Calculer la longueur du cercle, arrondie au mm.

::: corrige
1. $5$ cm.
2. Non : la corde la plus longue est un diamètre, qui mesure $5$ cm.
3. $T$ n’est pas sur le cercle ($2 \neq 2{,}5$) mais il est dans le disque ($2 \leqslant 2{,}5$).
4. $5\pi \approx 15{,}7$ cm.
:::

#### Exercice Défi
Trois villes $A$, $B$ et $C$ veulent construire une piscine à $10$ km au plus de chacune d’elles. $AB = 12$ km, $BC = 14$ km, $AC = 16$ km. Décrire, avec des disques, la zone où l’on peut construire la piscine, puis la dessiner à l’échelle $1$ cm pour $2$ km.

::: corrige
La piscine doit être dans le disque de centre $A$ de rayon $10$ km, dans celui de centre $B$ et dans celui de centre $C$ : c’est la zone commune aux trois disques. À l’échelle, on trace un triangle de côtés $6$ cm, $7$ cm et $8$ cm, puis trois cercles de rayon $5$ cm : la zone cherchée est l’intersection des trois disques (elle n’est pas vide).
:::
