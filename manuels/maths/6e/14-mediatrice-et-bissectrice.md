---
titre: Médiatrice et bissectrice
niveau: 6e
matiere: maths
numero: 14
objectifs: Connaître la définition de la médiatrice | Utiliser la propriété des points équidistants | Construire une médiatrice au compas | Construire la bissectrice d’un angle
---

## Le cours

### 1. Droites perpendiculaires (rappel)

::: def
Deux droites sont **perpendiculaires** si elles se coupent en formant un **angle droit**. On note $(d) \perp (d')$. On vérifie avec l’**équerre**, et on code l’angle droit par un petit carré.
:::

### 2. La médiatrice d’un segment

::: def Médiatrice
La **médiatrice** d’un segment est la droite **perpendiculaire** à ce segment qui passe par son **milieu**.
:::

<figure class="fig"><svg viewBox="0 0 260 170" width="260" height="170"><line x1="130" y1="8" x2="130" y2="162" stroke="#2F5BFF" stroke-width="2"/><line x1="40" y1="95" x2="220" y2="95" stroke="#0A0F1F" stroke-width="2"/><path d="M130 85 L140 85 L140 95" fill="none" stroke="#0A0F1F" stroke-width="1.5"/><g stroke="#0A0F1F" stroke-width="2"><line x1="82" y1="90" x2="88" y2="100"/><line x1="172" y1="90" x2="178" y2="100"/></g><line x1="40" y1="95" x2="130" y2="30" stroke="#E5484D" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="220" y1="95" x2="130" y2="30" stroke="#E5484D" stroke-width="1.5" stroke-dasharray="4 3"/><g fill="#0A0F1F"><circle cx="40" cy="95" r="3"/><circle cx="220" cy="95" r="3"/><circle cx="130" cy="95" r="3"/><circle cx="130" cy="30" r="3"/></g><g font-family="Inter" font-size="13"><text x="26" y="112">A</text><text x="222" y="112">B</text><text x="134" y="112">I</text><text x="138" y="28">M</text><text x="136" y="160" fill="#2F5BFF">(d)</text></g></svg><figcaption>$(d)$ est la médiatrice de $[AB]$. Le point $M$ est sur $(d)$ : $MA = MB$.</figcaption></figure>

::: prop Propriété caractéristique
- Si un point est **sur la médiatrice** d’un segment, alors il est **à égale distance** des extrémités de ce segment.
- Si un point est **à égale distance** des extrémités d’un segment, alors il est **sur la médiatrice** de ce segment.

Autrement dit : la médiatrice d’un segment est l’**ensemble des points équidistants** de ses extrémités.
:::

::: prop
La médiatrice d’un segment est un **axe de symétrie** de ce segment. Un point qui n’est pas sur la médiatrice est plus proche de l’une des extrémités que de l’autre.
:::

### 3. Construire une médiatrice

::: methode À la règle graduée et à l’équerre
On place le milieu $I$ de $[AB]$, puis on trace la perpendiculaire à $(AB)$ passant par $I$.
:::

::: methode Au compas et à la règle non graduée
1. On pique en $A$ et on trace deux arcs de part et d’autre de $[AB]$, avec un écartement **plus grand que la moitié** de $AB$.
2. On pique en $B$ et on trace deux arcs **avec le même écartement**. Les arcs se coupent en deux points $M$ et $N$.
3. On trace la droite $(MN)$ : c’est la médiatrice de $[AB]$.

**Pourquoi ça marche ?** $MA = MB$ (même écartement de compas), donc $M$ est sur la médiatrice ; de même pour $N$. Deux points suffisent pour tracer une droite.
:::

### 4. La bissectrice d’un angle

::: def Bissectrice
La **bissectrice** d’un angle est la droite qui partage cet angle en **deux angles adjacents de même mesure**. C’est un **axe de symétrie** de l’angle.

En pratique, on trace souvent seulement la demi-droite qui part du sommet : on l’appelle aussi la bissectrice.
:::

<figure class="fig"><svg viewBox="0 0 240 140" width="240" height="140"><line x1="20" y1="120" x2="225" y2="120" stroke="#0A0F1F" stroke-width="2"/><line x1="20" y1="120" x2="116.4" y2="5.1" stroke="#0A0F1F" stroke-width="2"/><line x1="20" y1="120" x2="210.3" y2="31.3" stroke="#2F5BFF" stroke-width="2"/><path d="M80 120 A60 60 0 0 0 74.4 94.6" fill="none" stroke="#E5484D" stroke-width="2"/><path d="M74.4 94.6 A60 60 0 0 0 58.6 74" fill="none" stroke="#1E9E6A" stroke-width="2"/><g font-family="Inter" font-size="12"><text x="8" y="134">O</text><text x="86" y="114" fill="#E5484D">25°</text><text x="76" y="82" fill="#1E9E6A">25°</text><text x="172" y="72" fill="#2F5BFF">bissectrice</text></g></svg><figcaption>La bissectrice partage un angle de $50°$ en deux angles de $25°$.</figcaption></figure>

::: methode Construire la bissectrice au rapporteur
1. On mesure l’angle (par exemple $70°$).
2. On divise par $2$ ($35°$).
3. On construit, à partir d’un côté, l’angle de $35°$ : la demi-droite obtenue porte la bissectrice.
:::

::: methode Par pliage
On plie la feuille en faisant coïncider les deux côtés de l’angle : le pli est la bissectrice.
:::

## Exercices

### Niveau 1 · Définitions

#### Exercice {Échauffement}
Compléter :
1. La médiatrice d’un segment est la droite … à ce segment qui passe par son …
2. La bissectrice d’un angle partage cet angle en deux angles … de même …
3. Un point de la médiatrice de $[EF]$ est à la même … de $E$ et de $F$.

::: corrige
1. perpendiculaire ; milieu.
2. adjacents ; mesure.
3. distance.
:::

#### Exercice Vrai ou faux
Dire si chaque affirmation est vraie ou fausse. Justifier.
1. Toute droite qui passe par le milieu d’un segment est sa médiatrice.
2. Toute droite perpendiculaire à un segment est sa médiatrice.
3. La médiatrice d’un segment est un axe de symétrie de ce segment.
4. La bissectrice d’un angle de $90°$ forme deux angles de $45°$.

::: corrige
1. **Faux** : il faut aussi qu’elle soit perpendiculaire au segment.
2. **Faux** : il faut aussi qu’elle passe par le milieu.
3. **Vrai**.
4. **Vrai**.
:::

#### Exercice Calculs d’angles
La bissectrice d’un angle $\widehat{xOy}$ forme avec $[Ox)$ un angle de :
1. $30°$ si $\widehat{xOy} = \ldots$
2. … si $\widehat{xOy} = 130°$
3. … si $\widehat{xOy}$ est un angle plat.

::: corrige
1. $60°$
2. $65°$
3. $90°$
:::

### Niveau 2 · Utiliser la propriété

#### Exercice {Échauffement}
$(d)$ est la médiatrice de $[AB]$, et $AB = 8$ cm. Le point $M$ est sur $(d)$ et $MA = 5$ cm.
1. Que vaut $MB$ ? Justifier.
2. $(d)$ coupe $[AB]$ en $I$. Que vaut $AI$ ?

::: corrige
1. $M$ est sur la médiatrice de $[AB]$, donc $M$ est à égale distance de $A$ et de $B$ : $MB = MA = 5$ cm.
2. $I$ est le milieu de $[AB]$ : $AI = 4$ cm.
:::

#### Exercice Sur la médiatrice ?
On donne $AB = 6$ cm. Pour chaque point, dire s’il est sur la médiatrice de $[AB]$. Justifier.
1. $PA = 4$ cm et $PB = 4$ cm.
2. $QA = 3$ cm et $QB = 5$ cm.
3. $R$ est le milieu de $[AB]$.

::: corrige
1. Oui : $PA = PB$, donc $P$ est équidistant de $A$ et $B$ : il est sur la médiatrice.
2. Non : $QA \neq QB$.
3. Oui : $RA = RB = 3$ cm.
:::

#### Exercice Le parc
Deux amis habitent en $A$ et en $B$. Ils veulent se donner rendez-vous dans un endroit situé à la même distance de leurs deux maisons. Où peuvent-ils se retrouver ?

::: corrige
Sur n’importe quel point de la médiatrice du segment $[AB]$.
:::

#### Exercice Le triangle isocèle
$ABC$ est un triangle tel que $CA = CB$. Que peut-on dire du point $C$ par rapport au segment $[AB]$ ?

::: corrige
$C$ est équidistant de $A$ et de $B$, donc $C$ appartient à la médiatrice de $[AB]$.
:::

### Niveau 3 · Constructions

#### Exercice {Échauffement}
Tracer un segment $[EF]$ de $7$ cm. Construire sa médiatrice :
1. à la règle graduée et à l’équerre ;
2. puis au compas, et vérifier que les deux tracés coïncident.

::: corrige
1. On place le milieu $I$ de $[EF]$ ($EI = 3{,}5$ cm) et on trace la perpendiculaire à $(EF)$ passant par $I$.
2. Avec un écartement de compas plus grand que $3{,}5$ cm (par exemple $5$ cm), on trace des arcs depuis $E$ et depuis $F$ ; la droite passant par les deux points d’intersection est la même que la précédente.
:::

#### Exercice Expliquer la construction
Expliquer pourquoi, dans la construction au compas, l’écartement doit être plus grand que la moitié du segment.

::: corrige
Si l’écartement est plus petit que la moitié du segment, les arcs tracés depuis $A$ et depuis $B$ ne se rencontrent pas : on n’obtient aucun point.
:::

#### Exercice Retrouver le centre d’un cercle {Approfondissement}
On a tracé un cercle mais on a perdu son centre. On place trois points $A$, $B$ et $C$ sur le cercle.
1. Le centre $O$ est-il à égale distance de $A$ et de $B$ ? Pourquoi ?
2. En déduire une construction du centre.

::: corrige
1. Oui : $OA$ et $OB$ sont des rayons du cercle, donc $OA = OB$.
2. $O$ est donc sur la médiatrice de $[AB]$, et de même sur la médiatrice de $[BC]$. On trace ces deux médiatrices : leur point d’intersection est le centre $O$.
:::

#### Exercice Le milieu d’une corde
$[AB]$ est une corde d’un cercle de centre $O$. Expliquer comment trouver le milieu de $[AB]$ en utilisant seulement l’équerre.

::: corrige
$OA = OB$ (rayons), donc $O$ est sur la médiatrice de $[AB]$. La médiatrice est la perpendiculaire à $[AB]$ passant par $O$ : on la trace à l’équerre, et elle coupe $[AB]$ en son milieu.
:::

#### Exercice Bissectrices
Construire au rapporteur la bissectrice :
1. d’un angle de $80°$ ;
2. d’un angle de $150°$ ;
3. d’un angle droit.

::: corrige
On construit à partir d’un côté un angle de $40°$, puis de $75°$, puis de $45°$.
:::

### Niveau 4 · Comme au contrôle

#### Exercice Le puits {Contrôle}
Trois maisons $A$, $B$ et $C$ veulent creuser un puits commun, à la même distance des trois maisons.
1. Sur quelle droite doit se trouver le puits pour être à la même distance de $A$ et de $B$ ?
2. Et pour être à la même distance de $B$ et de $C$ ?
3. Expliquer comment placer le puits.

::: corrige
1. Sur la médiatrice de $[AB]$.
2. Sur la médiatrice de $[BC]$.
3. Le puits est au point d’intersection de ces deux médiatrices : il est alors à égale distance de $A$, $B$ et $C$.
:::

#### Exercice Angles et bissectrice {Contrôle}
$[Oz)$ est la bissectrice de l’angle $\widehat{xOy}$, et $\widehat{xOz} = 34°$.
1. Calculer $\widehat{zOy}$ et $\widehat{xOy}$.
2. $[Ot)$ est la demi-droite opposée à $[Ox)$. Calculer $\widehat{yOt}$.

::: corrige
1. $\widehat{zOy} = 34°$ ; $\widehat{xOy} = 68°$.
2. $\widehat{xOy}$ et $\widehat{yOt}$ forment un angle plat : $\widehat{yOt} = 180 - 68 = 112°$.
:::

#### Exercice Défi
Tracer un angle $\widehat{xOy}$ de $100°$ et sa bissectrice $[Oz)$. Tracer la bissectrice $[Ou)$ de $\widehat{xOz}$ et la bissectrice $[Ov)$ de $\widehat{zOy}$. Calculer $\widehat{uOv}$, puis recommencer avec un angle de $140°$. Que remarque-t-on ?

::: corrige
Avec $100°$ : $\widehat{xOz} = \widehat{zOy} = 50°$, donc $\widehat{uOz} = \widehat{zOv} = 25°$ et $\widehat{uOv} = 50°$.
Avec $140°$ : $\widehat{uOv} = 35 + 35 = 70°$. On remarque que $\widehat{uOv}$ est toujours la moitié de $\widehat{xOy}$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Bissectrice 1
On trace la bissectrice d’un angle. Répondre :
1. Chacun des deux angles obtenus mesure 84°. Mesure de l’angle de départ ?
2. L’angle mesure 172°. Mesure de chacun des deux angles obtenus ?
3. L’angle mesure 178°. Mesure de chacun des deux angles obtenus ?
4. Chacun des deux angles obtenus mesure 20°. Mesure de l’angle de départ ?
5. L’angle mesure 122°. Mesure de chacun des deux angles obtenus ?

::: corrige
1. 84 × 2 = 168°
2. 172 ÷ 2 = 86°
3. 178 ÷ 2 = 89°
4. 20 × 2 = 40°
5. 122 ÷ 2 = 61°
:::

#### Exercice Bissectrice 2
On trace la bissectrice d’un angle. Répondre :
1. L’angle mesure 56°. Mesure de chacun des deux angles obtenus ?
2. Chacun des deux angles obtenus mesure 74°. Mesure de l’angle de départ ?
3. Chacun des deux angles obtenus mesure 12°. Mesure de l’angle de départ ?
4. L’angle mesure 92°. Mesure de chacun des deux angles obtenus ?
5. L’angle mesure 96°. Mesure de chacun des deux angles obtenus ?

::: corrige
1. 56 ÷ 2 = 28°
2. 74 × 2 = 148°
3. 12 × 2 = 24°
4. 92 ÷ 2 = 46°
5. 96 ÷ 2 = 48°
:::

#### Exercice Bissectrice 3
On trace la bissectrice d’un angle. Répondre :
1. Chacun des deux angles obtenus mesure 43°. Mesure de l’angle de départ ?
2. L’angle mesure 26°. Mesure de chacun des deux angles obtenus ?
3. Chacun des deux angles obtenus mesure 60°. Mesure de l’angle de départ ?
4. L’angle mesure 12°. Mesure de chacun des deux angles obtenus ?
5. L’angle mesure 154°. Mesure de chacun des deux angles obtenus ?

::: corrige
1. 43 × 2 = 86°
2. 26 ÷ 2 = 13°
3. 60 × 2 = 120°
4. 12 ÷ 2 = 6°
5. 154 ÷ 2 = 77°
:::

#### Exercice Sur la médiatrice ? (1)
Répondre en justifiant :
1. MA = 9,4 cm et MB = 6,4 cm. M est-il sur la médiatrice de [AB] ?
2. MA = 4,1 cm et MB = 4,1 cm. M est-il sur la médiatrice de [AB] ?
3. MA = 6,4 cm et MB = 6,4 cm. M est-il sur la médiatrice de [AB] ?
4. MA = 5,3 cm et MB = 5,3 cm. M est-il sur la médiatrice de [AB] ?
5. MA = 5,7 cm et MB = 5,7 cm. M est-il sur la médiatrice de [AB] ?

::: corrige
1. Non, car il n’est pas à égale distance de A et de B.
2. Oui, car il est à égale distance de A et de B.
3. Oui, car il est à égale distance de A et de B.
4. Oui, car il est à égale distance de A et de B.
5. Oui, car il est à égale distance de A et de B.
:::

#### Exercice Sur la médiatrice ? (2)
Répondre en justifiant :
1. MA = 9,1 cm et MB = 9,1 cm. M est-il sur la médiatrice de [AB] ?
2. MA = 9,7 cm et MB = 8,6 cm. M est-il sur la médiatrice de [AB] ?
3. MA = 5,1 cm et MB = 3,1 cm. M est-il sur la médiatrice de [AB] ?
4. MA = 3,1 cm et MB = 5,6 cm. M est-il sur la médiatrice de [AB] ?
5. MA = 5,4 cm et MB = 5,4 cm. M est-il sur la médiatrice de [AB] ?

::: corrige
1. Oui, car il est à égale distance de A et de B.
2. Non, car il n’est pas à égale distance de A et de B.
3. Non, car il n’est pas à égale distance de A et de B.
4. Non, car il n’est pas à égale distance de A et de B.
5. Oui, car il est à égale distance de A et de B.
:::
