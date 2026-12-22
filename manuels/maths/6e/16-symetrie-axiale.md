---
titre: La symétrie axiale
niveau: 6e
matiere: maths
numero: 16
objectifs: Connaître la définition du symétrique d’un point | Construire le symétrique d’une figure | Utiliser la conservation des longueurs et des angles | Trouver les axes de symétrie d’une figure
---

## Le cours

### 1. Figures symétriques

::: def
Deux figures sont **symétriques par rapport à une droite** $(d)$ si elles se **superposent** quand on plie la feuille le long de $(d)$. La droite $(d)$ est l’**axe de symétrie**.
:::

### 2. Le symétrique d’un point

::: def Symétrique d’un point
Le **symétrique** d’un point $M$ par rapport à une droite $(d)$ est le point $M'$ tel que $(d)$ est la **médiatrice** du segment $[MM']$.
Si $M$ est **sur** $(d)$, alors son symétrique est **lui-même**.
:::

<figure class="fig"><svg viewBox="0 0 260 150" width="260" height="150"><line x1="130" y1="5" x2="130" y2="145" stroke="#2F5BFF" stroke-width="2"/><line x1="60" y1="75" x2="200" y2="75" stroke="#0A0F1F" stroke-width="1.5" stroke-dasharray="4 3"/><path d="M130 65 L140 65 L140 75" fill="none" stroke="#0A0F1F" stroke-width="1.5"/><g stroke="#0A0F1F" stroke-width="2"><line x1="92" y1="70" x2="98" y2="80"/><line x1="162" y1="70" x2="168" y2="80"/></g><g fill="#0A0F1F"><circle cx="60" cy="75" r="3.5"/><circle cx="200" cy="75" r="3.5"/></g><g font-family="Inter" font-size="13"><text x="44" y="70">M</text><text x="204" y="70">M′</text><text x="136" y="140" fill="#2F5BFF">(d)</text></g></svg><figcaption>$(d)$ est perpendiculaire à $[MM']$ et passe par son milieu.</figcaption></figure>

::: methode Construire le symétrique d’un point
- **À l’équerre et à la règle graduée** : on trace la perpendiculaire à $(d)$ passant par $M$ ; elle coupe $(d)$ en $H$ ; on place $M'$ de l’autre côté, avec $HM' = HM$.
- **Au compas seul** : on pique en deux points $A$ et $B$ de $(d)$ et on trace les arcs de centre $A$ passant par $M$ et de centre $B$ passant par $M$. Ils se recoupent en $M'$.
- **Sur quadrillage** : on compte les carreaux jusqu’à l’axe et on en compte autant de l’autre côté.
:::

::: prop
Si $M'$ est le symétrique de $M$, alors $M$ est le symétrique de $M'$.
:::

### 3. Ce que conserve la symétrie

::: prop La symétrie axiale conserve…
- les **longueurs** : le symétrique d’un segment est un segment de **même longueur** ;
- les **angles** : le symétrique d’un angle est un angle de **même mesure** ;
- l’**alignement** : le symétrique d’une droite est une droite ;
- les **cercles** : le symétrique d’un cercle est un cercle de **même rayon** (de centre le symétrique du centre) ;
- les **aires** et les **périmètres**.
:::

::: methode Construire le symétrique d’une figure
On construit les symétriques des **points importants** (sommets, centres), puis on les relie de la même façon. Pour un cercle : on construit le symétrique du centre et on garde le même rayon.
:::

### 4. Axes de symétrie d’une figure

::: def
Une droite est un **axe de symétrie d’une figure** si le symétrique de la figure par rapport à cette droite est la figure elle-même (en pliant, les deux moitiés se superposent).
:::

::: formule Axes de symétrie des figures usuelles
| Figure | Nombre d’axes |
|---|---|
| segment | $2$ (sa médiatrice et la droite qui le porte) |
| angle | $1$ (sa bissectrice) |
| triangle isocèle (non équilatéral) | $1$ |
| triangle équilatéral | $3$ |
| rectangle (non carré) | $2$ |
| carré | $4$ |
| cercle | une infinité (toutes les droites qui passent par son centre) |
:::

## Exercices

### Niveau 1 · Comprendre

#### Exercice {Échauffement}
Compléter :
1. Le symétrique de $M$ par rapport à $(d)$ est le point $M'$ tel que $(d)$ est la … de $[MM']$.
2. Si un point est sur l’axe, son symétrique est …
3. Le symétrique d’un segment de $5$ cm est un segment de …
4. Le symétrique d’un angle de $40°$ est un angle de …

::: corrige
1. médiatrice
2. lui-même
3. $5$ cm
4. $40°$
:::

#### Exercice Les lettres
Parmi les lettres majuscules A, B, C, H, N, O, S, T, X, Z, lesquelles ont :
1. un axe de symétrie vertical ?
2. un axe de symétrie horizontal ?
3. aucun axe de symétrie ?

::: corrige
1. A, H, O, T, X.
2. B, C, H, O, X.
3. N, S, Z.
:::

#### Exercice Vrai ou faux
Dire si chaque affirmation est vraie ou fausse. Justifier.
1. Le symétrique d’un carré est un carré de même côté.
2. Le symétrique d’un triangle rectangle est un triangle rectangle.
3. Une figure et sa symétrique ont toujours le même périmètre.
4. Un triangle quelconque a toujours un axe de symétrie.

::: corrige
1. **Vrai** (longueurs et angles conservés).
2. **Vrai** (l’angle droit est conservé).
3. **Vrai**.
4. **Faux** : un triangle qui n’est pas isocèle n’a aucun axe de symétrie.
:::

### Niveau 2 · Utiliser les propriétés

#### Exercice {Échauffement}
Le triangle $A'B'C'$ est le symétrique du triangle $ABC$ par rapport à $(d)$. On sait que $AB = 4$ cm, $BC = 6$ cm et $\widehat{ABC} = 35°$.
1. Que vaut $A'B'$ ? Et $B'C'$ ?
2. Que vaut $\widehat{A'B'C'}$ ?
Justifier.

::: corrige
1. $A'B' = 4$ cm et $B'C' = 6$ cm, car la symétrie axiale conserve les longueurs.
2. $\widehat{A'B'C'} = 35°$, car la symétrie axiale conserve les angles.
:::

#### Exercice Le cercle
Le cercle $\mathcal{C}'$ est le symétrique du cercle $\mathcal{C}$ de centre $O$ et de rayon $3$ cm.
1. Quel est le rayon de $\mathcal{C}'$ ?
2. Quel est son centre ?

::: corrige
1. $3$ cm.
2. Le point $O'$, symétrique de $O$ par rapport à l’axe.
:::

#### Exercice Sur l’axe
Le point $P$ est sur l’axe $(d)$. $A'$ est le symétrique de $A$ par rapport à $(d)$, et $PA = 5$ cm. Que vaut $PA'$ ? Justifier de deux façons.

::: corrige
1. Le symétrique de $P$ est $P$ et celui de $A$ est $A'$ : le segment $[PA]$ a pour symétrique $[PA']$, de même longueur. Donc $PA' = 5$ cm.
2. $(d)$ est la médiatrice de $[AA']$ et $P$ est sur $(d)$, donc $PA = PA'$.
:::

### Niveau 3 · Construire

#### Exercice {Échauffement}
Sur papier quadrillé, tracer un axe vertical. Placer un point $A$ à $3$ carreaux à gauche de l’axe et un point $B$ à $5$ carreaux à gauche et $2$ carreaux plus bas. Construire leurs symétriques.

::: corrige
$A'$ est à $3$ carreaux à droite de l’axe, sur la même ligne que $A$. $B'$ est à $5$ carreaux à droite de l’axe, sur la même ligne que $B$.
:::

#### Exercice Au compas seul
Expliquer pourquoi la construction au compas seul donne bien le symétrique de $M$.

::: corrige
On a $AM' = AM$ (même arc de centre $A$) et $BM' = BM$. Donc $A$ est sur la médiatrice de $[MM']$, et $B$ aussi. La médiatrice de $[MM']$ est donc la droite $(AB)$, c’est-à-dire $(d)$ : $M'$ est le symétrique de $M$.
:::

#### Exercice Le triangle
Tracer une droite $(d)$ et un triangle $EFG$ d’un même côté de $(d)$. Construire son symétrique à l’équerre et à la règle graduée. Vérifier en mesurant que les côtés ont les mêmes longueurs.

::: corrige
On construit $E'$, $F'$, $G'$, symétriques de $E$, $F$, $G$, puis on trace le triangle $E'F'G'$. Ses côtés ont les mêmes longueurs que ceux de $EFG$.
:::

#### Exercice L’axe coupe la figure
Tracer un segment $[AB]$ qui coupe la droite $(d)$. Construire son symétrique. Que remarque-t-on au point où $[AB]$ coupe $(d)$ ?

::: corrige
Le point d’intersection $I$ est sur l’axe : il est son propre symétrique. Le segment $[A'B']$ passe donc aussi par $I$.
:::

### Niveau 4 · Axes de symétrie

#### Exercice {Échauffement}
Donner le nombre d’axes de symétrie :
1. d’un carré ;
2. d’un rectangle ;
3. d’un triangle équilatéral ;
4. d’un cercle ;
5. d’un triangle isocèle non équilatéral.

::: corrige
1. $4$
2. $2$
3. $3$
4. une infinité
5. $1$
:::

#### Exercice Les panneaux
Un panneau « stop » a la forme d’un octogone régulier (huit côtés égaux et huit angles égaux). Combien a-t-il d’axes de symétrie ? Les décrire.

::: corrige
$8$ axes : $4$ passent par deux sommets opposés, et $4$ passent par les milieux de deux côtés opposés.
:::

#### Exercice Compléter une figure
Sur papier quadrillé, dessiner la moitié d’un sapin d’un côté d’un axe vertical, puis le compléter pour que l’axe soit un axe de symétrie du sapin entier.

::: corrige
Pour chaque sommet de la demi-figure, on place son symétrique (même nombre de carreaux de l’autre côté de l’axe), puis on relie les points dans le même ordre.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Bilan {Contrôle}
$ABC$ est un triangle isocèle en $A$ avec $AB = 5$ cm et $\widehat{BAC} = 40°$. $(d)$ est la médiatrice de $[BC]$.
1. Le point $A$ est-il sur $(d)$ ? Justifier.
2. Quel est le symétrique de $B$ par rapport à $(d)$ ? Et celui de $A$ ?
3. En déduire que $(d)$ est un axe de symétrie du triangle et que $\widehat{ABC} = \widehat{ACB}$.

::: corrige
1. Oui : $AB = AC$, donc $A$ est équidistant de $B$ et $C$ ; il est sur la médiatrice de $[BC]$.
2. $(d)$ est la médiatrice de $[BC]$, donc le symétrique de $B$ est $C$. $A$ est sur $(d)$ : il est son propre symétrique.
3. Le triangle $ABC$ a pour symétrique $ACB$ : c’est le même triangle, donc $(d)$ est un axe de symétrie. L’angle $\widehat{ABC}$ a pour symétrique $\widehat{ACB}$ ; la symétrie conserve les angles, donc ils sont égaux.
:::

#### Exercice Défi
Le chemin le plus court : une rivière est une droite $(d)$. Une ferme $F$ et une maison $M$ sont du même côté de la rivière. Un fermier part de $F$, va remplir un seau à la rivière, puis va en $M$. Où doit-il puiser l’eau pour que son trajet soit le plus court possible ? (Indice : utiliser le symétrique $M'$ de $M$.)

::: corrige
Pour tout point $P$ de la rivière, $PM = PM'$ (car $P$ est sur l’axe). Le trajet $FP + PM$ est donc égal à $FP + PM'$. Le chemin le plus court de $F$ à $M'$ est le segment $[FM']$ : le fermier doit puiser au point où $[FM']$ coupe la rivière.
:::

### Niveau 6 · Entraînement intensif

#### Exercice Ce que conserve la symétrie 1
A′, B′, C′ sont les symétriques de A, B, C par rapport à une droite. Répondre en justifiant :
1. L’angle ABC mesure 145°. Mesure de l’angle A′B′C′ ?
2. [AB] mesure 13,2 cm. Longueur de [A′B′] ?
3. [AB] mesure 13,3 cm. Longueur de [A′B′] ?
4. L’angle ABC mesure 17°. Mesure de l’angle A′B′C′ ?
5. L’angle ABC mesure 20°. Mesure de l’angle A′B′C′ ?

::: corrige
1. 145° (la symétrie conserve les angles).
2. 13,2 cm (la symétrie conserve les longueurs).
3. 13,3 cm (la symétrie conserve les longueurs).
4. 17° (la symétrie conserve les angles).
5. 20° (la symétrie conserve les angles).
:::

#### Exercice Ce que conserve la symétrie 2
A′, B′, C′ sont les symétriques de A, B, C par rapport à une droite. Répondre en justifiant :
1. L’angle ABC mesure 164°. Mesure de l’angle A′B′C′ ?
2. Un cercle a un rayon de 8,6 cm. Rayon de son symétrique ?
3. L’angle ABC mesure 6°. Mesure de l’angle A′B′C′ ?
4. Un cercle a un rayon de 4,3 cm. Rayon de son symétrique ?
5. L’angle ABC mesure 170°. Mesure de l’angle A′B′C′ ?

::: corrige
1. 164° (la symétrie conserve les angles).
2. 8,6 cm (un cercle de même rayon).
3. 6° (la symétrie conserve les angles).
4. 4,3 cm (un cercle de même rayon).
5. 170° (la symétrie conserve les angles).
:::

#### Exercice Ce que conserve la symétrie 3
A′, B′, C′ sont les symétriques de A, B, C par rapport à une droite. Répondre en justifiant :
1. Un cercle a un rayon de 6,1 cm. Rayon de son symétrique ?
2. L’angle ABC mesure 94°. Mesure de l’angle A′B′C′ ?
3. Un cercle a un rayon de 6,9 cm. Rayon de son symétrique ?
4. L’angle ABC mesure 111°. Mesure de l’angle A′B′C′ ?
5. [AB] mesure 2,2 cm. Longueur de [A′B′] ?

::: corrige
1. 6,1 cm (un cercle de même rayon).
2. 94° (la symétrie conserve les angles).
3. 6,9 cm (un cercle de même rayon).
4. 111° (la symétrie conserve les angles).
5. 2,2 cm (la symétrie conserve les longueurs).
:::

#### Exercice Sur quadrillage 1
Placer le symétrique :
1. A est à 1 carreau à droite de l’axe vertical. Où est A′ ?
2. A est à 3 carreaux à gauche de l’axe vertical. Où est A′ ?
3. A est à 5 carreaux à droite de l’axe vertical. Où est A′ ?
4. A est à 8 carreaux à droite de l’axe vertical. Où est A′ ?
5. A est à 3 carreaux à droite de l’axe vertical. Où est A′ ?

::: corrige
1. À 1 carreau à gauche de l’axe, sur la même ligne.
2. À 3 carreaux à droite de l’axe, sur la même ligne.
3. À 5 carreaux à gauche de l’axe, sur la même ligne.
4. À 8 carreaux à gauche de l’axe, sur la même ligne.
5. À 3 carreaux à gauche de l’axe, sur la même ligne.
:::

#### Exercice Sur quadrillage 2
Placer le symétrique :
1. A est à 4 carreaux à gauche de l’axe vertical. Où est A′ ?
2. A est à 7 carreaux à droite de l’axe vertical. Où est A′ ?
3. A est à 8 carreaux à gauche de l’axe vertical. Où est A′ ?
4. A est à 6 carreaux à gauche de l’axe vertical. Où est A′ ?
5. A est à 2 carreaux à gauche de l’axe vertical. Où est A′ ?

::: corrige
1. À 4 carreaux à droite de l’axe, sur la même ligne.
2. À 7 carreaux à gauche de l’axe, sur la même ligne.
3. À 8 carreaux à droite de l’axe, sur la même ligne.
4. À 6 carreaux à droite de l’axe, sur la même ligne.
5. À 2 carreaux à droite de l’axe, sur la même ligne.
:::
