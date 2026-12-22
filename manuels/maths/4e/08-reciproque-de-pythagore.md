---
titre: Démontrer qu’un triangle est rectangle
niveau: 4e
matiere: maths
numero: 8
objectifs: Utiliser la réciproque du théorème de Pythagore | Démontrer qu’un triangle n’est pas rectangle | Choisir la bonne propriété | Rédiger une démonstration
---

## Le cours

### 1. La réciproque du théorème de Pythagore

::: prop Réciproque du théorème de Pythagore
Si, dans un triangle, le carré de la longueur du plus grand côté est **égal** à la somme des carrés des longueurs des deux autres côtés, alors ce triangle est **rectangle** et ce plus grand côté est son hypoténuse.
:::

Dans un triangle $ABC$ : si $BC^2 = AB^2 + AC^2$, alors $ABC$ est rectangle en $A$.

### 2. Quand il n’y a pas égalité

::: prop
Si, dans un triangle, le carré de la longueur du plus grand côté **n’est pas égal** à la somme des carrés des longueurs des deux autres côtés, alors ce triangle **n’est pas rectangle**.
:::

::: rappel Pourquoi ?
Si le triangle était rectangle, il y aurait égalité d’après le théorème de Pythagore. On utilise la **contraposée** du théorème.
:::

### 3. Méthode

::: methode Savoir si un triangle est rectangle
1. On repère le **plus grand côté**.
2. On calcule **séparément** le carré de sa longueur, puis la somme des carrés des deux autres longueurs.
3. On **compare** les deux résultats.
4. On **conclut** : s’il y a égalité, le triangle est rectangle ; sinon, il ne l’est pas.
:::

::: exemple Triangle rectangle
$ABC$ est un triangle tel que $AB = 4{,}5$ cm, $AC = 6$ cm et $BC = 7{,}5$ cm. Est-il rectangle ?
Le plus grand côté est $[BC]$.
- $BC^2 = 7{,}5^2 = 56{,}25$
- $AB^2 + AC^2 = 4{,}5^2 + 6^2 = 20{,}25 + 36 = 56{,}25$

Donc $BC^2 = AB^2 + AC^2$.
D’après la réciproque du théorème de Pythagore, le triangle $ABC$ est rectangle en $A$.
:::

::: exemple Triangle non rectangle
$DEF$ est un triangle tel que $DE = 5$ cm, $EF = 7$ cm et $DF = 9$ cm. Est-il rectangle ?
Le plus grand côté est $[DF]$.
- $DF^2 = 9^2 = 81$
- $ED^2 + EF^2 = 5^2 + 7^2 = 25 + 49 = 74$

Donc $DF^2 \neq ED^2 + EF^2$. Le triangle $DEF$ n’est pas rectangle.
:::

::: attention
- On ne commence jamais par écrire l’égalité : on ne sait pas encore si elle est vraie.
- On ne travaille pas avec des valeurs approchées : $\sqrt{41} \approx 6{,}4$, mais $6{,}4^2 = 40{,}96$ n’est pas égal à $41$.
:::

::: astuce Quelle propriété choisir ?
- On sait que le triangle est rectangle et on cherche une **longueur** : théorème de Pythagore.
- On connaît les **trois longueurs** et on cherche si le triangle est rectangle : réciproque ou contraposée.
:::

## Exercices

### Niveau 1 · Comparer

#### Exercice {Échauffement}
Un triangle a pour côtés $6$ cm, $8$ cm et $10$ cm. Recopier et compléter.
1. Le plus grand côté mesure $\ldots$ cm et son carré est $\ldots$
2. La somme des carrés des deux autres côtés est $\ldots$
3. Ces deux nombres sont $\ldots$ : le triangle $\ldots$ rectangle.

::: corrige
1. Le plus grand côté mesure $10$ cm et son carré est $100$.
2. La somme des carrés des deux autres côtés est $36 + 64 = 100$.
3. Ces deux nombres sont égaux : le triangle est rectangle.
:::

#### Exercice Rectangle ou non ?
Les longueurs sont données en centimètres. Ces triangles sont-ils rectangles ?
1. $5$ ; $12$ ; $13$
2. $4$ ; $5$ ; $6$
3. $8$ ; $17$ ; $15$
4. $7$ ; $7$ ; $10$

::: corrige
1. $13^2 = 169$ et $5^2 + 12^2 = 25 + 144 = 169$. **Oui.**
2. $6^2 = 36$ et $4^2 + 5^2 = 16 + 25 = 41$. **Non.**
3. $17^2 = 289$ et $8^2 + 15^2 = 64 + 225 = 289$. **Oui.**
4. $10^2 = 100$ et $7^2 + 7^2 = 49 + 49 = 98$. **Non.**
:::

#### Exercice En quel point ?
Ces triangles sont rectangles. En quel point ?
1. $RST$ avec $ST^2 = RS^2 + RT^2$
2. $KLM$ avec $KM^2 = LK^2 + LM^2$
3. $UVW$ avec $UV^2 = UW^2 + VW^2$

::: corrige
1. L’hypoténuse est $[ST]$ : $RST$ est rectangle en $R$.
2. L’hypoténuse est $[KM]$ : $KLM$ est rectangle en $L$.
3. L’hypoténuse est $[UV]$ : $UVW$ est rectangle en $W$.
:::

### Niveau 2 · Rédiger

#### Exercice {Échauffement}
$ABC$ est un triangle tel que $AB = 2{,}8$ cm, $BC = 9{,}6$ cm et $AC = 10$ cm. Démontrer qu’il est rectangle et préciser en quel point.

::: corrige
Le plus grand côté est $[AC]$.
- $AC^2 = 10^2 = 100$
- $BA^2 + BC^2 = 2{,}8^2 + 9{,}6^2 = 7{,}84 + 92{,}16 = 100$

Donc $AC^2 = BA^2 + BC^2$. D’après la réciproque du théorème de Pythagore, $ABC$ est rectangle en $B$.
:::

#### Exercice Attention aux unités
$MNP$ est un triangle tel que $MN = 21$ mm, $NP = 2{,}9$ cm et $MP = 0{,}2$ dm. Est-il rectangle ?

::: corrige
On convertit en millimètres : $MN = 21$ mm, $NP = 29$ mm et $MP = 20$ mm. Le plus grand côté est $[NP]$.
- $NP^2 = 29^2 = 841$
- $MN^2 + MP^2 = 21^2 + 20^2 = 441 + 400 = 841$

Donc $NP^2 = MN^2 + MP^2$. D’après la réciproque du théorème de Pythagore, $MNP$ est rectangle en $M$.
:::

#### Exercice Quelle propriété ?
Pour chaque question, dire si on utilise le théorème de Pythagore, sa réciproque ou sa contraposée. On ne demande pas de calculer.
1. $ABC$ est rectangle en $B$, $AB = 3$ cm et $BC = 7$ cm. Calculer $AC$.
2. $DE = 9$ cm, $EF = 12$ cm et $DF = 15$ cm. Démontrer que $DEF$ est rectangle.
3. $GH = 4$ cm, $HI = 6$ cm et $GI = 8$ cm. Démontrer que $GHI$ n’est pas rectangle.

::: corrige
1. Le **théorème de Pythagore** : on cherche une longueur dans un triangle rectangle.
2. La **réciproque** : on veut démontrer que le triangle est rectangle.
3. La **contraposée** : on veut démontrer que le triangle n’est pas rectangle.
:::

### Niveau 3 · Dans des figures

#### Exercice Le parallélogramme {Échauffement}
$ABCD$ est un parallélogramme tel que $AB = 7{,}2$ cm, $BC = 5{,}4$ cm et $AC = 9$ cm.
1. Démontrer que le triangle $ABC$ est rectangle.
2. En déduire la nature du quadrilatère $ABCD$.

::: corrige
1. Le plus grand côté est $[AC]$. $AC^2 = 9^2 = 81$ et $BA^2 + BC^2 = 7{,}2^2 + 5{,}4^2 = 51{,}84 + 29{,}16 = 81$. Donc $AC^2 = BA^2 + BC^2$. D’après la réciproque du théorème de Pythagore, $ABC$ est rectangle en $B$.
2. $ABCD$ est un parallélogramme qui a un angle droit : c’est un **rectangle**.
:::

#### Exercice Deux étapes
$H$ est un point de $[BC]$ tel que $(AH) \perp (BC)$. On donne $AH = 12$ cm, $BH = 9$ cm et $HC = 16$ cm.

<figure class="fig"><svg viewBox="0 0 248 164" width="248" height="164" font-family="Inter"><polygon points="96.0,24.0 24.0,120.0 224.0,120.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><line x1="96.0" y1="24.0" x2="96.0" y2="120.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M96.0 110.0l10.0 0.0l-0.0 10.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="93.5" y="16.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="11.5" y="128.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="236.7" y="127.7" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="96.0" y="141.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text><text x="60.0" y="144.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">9 cm</text><text x="160.0" y="144.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">16 cm</text><text x="124.0" y="84.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">12 cm</text></svg></figure>


1. Calculer $AB$ et $AC$.
2. Le triangle $ABC$ est-il rectangle ? Justifier.

::: corrige
1. $ABH$ est rectangle en $H$ : $AB^2 = 12^2 + 9^2 = 144 + 81 = 225$, donc $AB = 15$ cm.
$ACH$ est rectangle en $H$ : $AC^2 = 12^2 + 16^2 = 144 + 256 = 400$, donc $AC = 20$ cm.
2. $BC = 9 + 16 = 25$ cm. C’est le plus grand côté. $BC^2 = 25^2 = 625$ et $AB^2 + AC^2 = 225 + 400 = 625$. Donc $BC^2 = AB^2 + AC^2$. D’après la réciproque du théorème de Pythagore, $ABC$ est rectangle en $A$.
:::

### Niveau 4 · Comme au contrôle

#### Exercice L’étagère {Contrôle}
Malik fixe une étagère $[RS]$ contre un mur vertical. Les points $R$ et $T$ sont sur le mur, l’un au-dessus de l’autre. Malik mesure $RS = 48$ cm, $RT = 36$ cm et $ST = 61$ cm.

<figure class="fig"><svg viewBox="0 0 205 196" width="205" height="196" font-family="Inter"><line x1="51.0" y1="24.0" x2="51.0" y2="171.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="51.0" y1="52.8" x2="180.6" y2="52.8" stroke="#0A0F1F" stroke-width="1.8"/><line x1="180.6" y1="52.8" x2="51.0" y2="150.0" stroke="#0A0F1F" stroke-width="1.8"/><text x="38.0" y="57.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">R</text><text x="193.6" y="57.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">S</text><text x="38.0" y="159.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">T</text><text x="115.8" y="44.2" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">48 cm</text><text x="24.0" y="105.4" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">36 cm</text><text x="141.0" y="116.2" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">61 cm</text></svg></figure>


L’étagère $[RS]$ est-elle horizontale ? Justifier.

::: corrige
Le mur est vertical : l’étagère est horizontale si le triangle $RST$ est rectangle en $R$. Le plus grand côté est $[ST]$.
- $ST^2 = 61^2 = 3\,721$
- $RS^2 + RT^2 = 48^2 + 36^2 = 2\,304 + 1\,296 = 3\,600$

Donc $ST^2 \neq RS^2 + RT^2$. $RST$ n’est pas rectangle : l’étagère **n’est pas horizontale**.
:::

#### Exercice La corde à nœuds {Contrôle}
Au Moyen Âge, les bâtisseurs traçaient des angles droits avec une corde à $13$ nœuds régulièrement espacés, soit $12$ intervalles égaux. Ils réunissaient le premier et le dernier nœud.
1. Ils formaient un triangle dont les côtés mesuraient $3$, $4$ et $5$ intervalles. Démontrer que ce triangle est rectangle.
2. Peut-on obtenir un autre triangle rectangle avec cette corde, si l’un de ses côtés mesure $2$ intervalles et les autres un nombre entier d’intervalles ?

::: corrige
1. $5^2 = 25$ et $3^2 + 4^2 = 9 + 16 = 25$. D’après la réciproque du théorème de Pythagore, le triangle est rectangle.
2. Les deux autres côtés ont une somme de $10$ intervalles. Pour que le triangle existe, leur différence doit être inférieure à $2$ : la seule possibilité est $5$ et $5$. $5^2 = 25$ et $2^2 + 5^2 = 29$ : le triangle n’est pas rectangle. La réponse est **non**.
:::

#### Exercice Le terrain {Contrôle}
Un terrain a la forme d’un quadrilatère $ABCD$. On donne $AB = 60$ m, $BC = 80$ m, $CD = 75$ m, $AD = 125$ m et l’angle $\widehat{ABC}$ est droit.

<figure class="fig"><svg viewBox="0 0 255 201" width="255" height="201" font-family="Inter"><polygon points="24.0,100.8 81.6,24.0 168.0,88.8 231.0,177.3" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><line x1="24.0" y1="100.8" x2="168.0" y2="88.8" stroke="#2F5BFF" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M75.6 32.0l8.0 6.0l6.0 -8.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="11.0" y="106.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="74.9" y="17.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="180.7" y="91.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="241.4" y="190.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text x="39.0" y="56.8" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">60 m</text><text x="136.5" y="49.3" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">80 m</text><text x="216.0" y="128.8" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">75 m</text><text x="117.0" y="157.3" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">125 m</text></svg></figure>


1. Calculer la longueur de la diagonale $[AC]$.
2. Démontrer que le triangle $ACD$ est rectangle.
3. Calculer l’aire du terrain.

::: corrige
1. $ABC$ est rectangle en $B$ : $AC^2 = 60^2 + 80^2 = 3\,600 + 6\,400 = 10\,000$, donc $AC = 100$ m.
2. Dans $ACD$, le plus grand côté est $[AD]$. $AD^2 = 125^2 = 15\,625$ et $CA^2 + CD^2 = 100^2 + 75^2 = 10\,000 + 5\,625 = 15\,625$. Donc $AD^2 = CA^2 + CD^2$. D’après la réciproque du théorème de Pythagore, $ACD$ est rectangle en $C$.
3. $\dfrac{60 \times 80}{2} + \dfrac{100 \times 75}{2} = 2\,400 + 3\,750 = 6\,150$. L’aire est $6\,150$ m².
:::

#### Exercice Défi
Un triangle a pour côtés $n$, $n + 1$ et $n + 2$, où $n$ est un nombre entier supérieur ou égal à $2$. En testant les valeurs de $2$ à $6$, trouver celles pour lesquelles il est rectangle.

::: corrige
- $n = 2$ : $4^2 = 16$ et $2^2 + 3^2 = 13$. Non.
- $n = 3$ : $5^2 = 25$ et $3^2 + 4^2 = 25$. **Oui.**
- $n = 4$ : $6^2 = 36$ et $4^2 + 5^2 = 41$. Non.
- $n = 5$ : $7^2 = 49$ et $5^2 + 6^2 = 61$. Non.
- $n = 6$ : $8^2 = 64$ et $6^2 + 7^2 = 85$. Non.

Seul $n = 3$ convient.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Rectangle ou non 1
Dans chaque cas, dire si le triangle est rectangle. Justifier.
1. $KD = 22$ cm, $FK = 29$ cm et $DF = 20$ cm
2. $SA = 5$ cm, $KA = 4$ cm et $KS = 3$ cm
3. $LB = 1{,}8$ cm, $DL = 8{,}2$ cm et $DB = 7{,}8$ cm
4. $BE = 26$ cm, $TB = 10$ cm et $ET = 24$ cm
5. $SF = 11$ cm, $SA = 10$ cm et $FA = 14{,}5$ cm
6. $TR = 7{,}5$ cm, $CT = 8{,}5$ cm et $RC = 4$ cm

::: corrige
1. $FK^2 = 841$ et $DF^2 + DK^2 = 400 + 484 = 884$. Pas d’égalité : triangle **non rectangle**.
2. $SA^2 = 25$ et $KS^2 + KA^2 = 9 + 16 = 25$. Égalité : triangle **rectangle** en $K$.
3. $DL^2 = 67{,}24$ et $BL^2 + BD^2 = 3{,}24 + 60{,}84 = 64{,}08$. Pas d’égalité : triangle **non rectangle**.
4. $BE^2 = 676$ et $TB^2 + TE^2 = 100 + 576 = 676$. Égalité : triangle **rectangle** en $T$.
5. $FA^2 = 210{,}25$ et $SA^2 + SF^2 = 100 + 121 = 221$. Pas d’égalité : triangle **non rectangle**.
6. $CT^2 = 72{,}25$ et $RC^2 + RT^2 = 16 + 56{,}25 = 72{,}25$. Égalité : triangle **rectangle** en $R$.
:::

#### Exercice Rectangle ou non 2
Dans chaque cas, dire si le triangle est rectangle. Justifier.
1. $LT = 3{,}4$ cm, $LR = 1{,}6$ cm et $RT = 3$ cm
2. $RC = 2{,}5$ cm, $CB = 5{,}5$ cm et $RB = 6{,}5$ cm
3. $MD = 3{,}2$ cm, $MR = 1{,}6$ cm et $RD = 3{,}4$ cm
4. $TD = 2{,}9$ cm, $DM = 2{,}1$ cm et $MT = 2$ cm
5. $EK = 6{,}5$ cm, $EA = 6$ cm et $AK = 2{,}5$ cm
6. $CA = 2{,}5$ cm, $AB = 1{,}5$ cm et $BC = 1{,}5$ cm

::: corrige
1. $LT^2 = 11{,}56$ et $RL^2 + RT^2 = 2{,}56 + 9 = 11{,}56$. Égalité : triangle **rectangle** en $R$.
2. $RB^2 = 42{,}25$ et $CR^2 + CB^2 = 6{,}25 + 30{,}25 = 36{,}5$. Pas d’égalité : triangle **non rectangle**.
3. $RD^2 = 11{,}56$ et $MR^2 + MD^2 = 2{,}56 + 10{,}24 = 12{,}8$. Pas d’égalité : triangle **non rectangle**.
4. $TD^2 = 8{,}41$ et $MT^2 + MD^2 = 4 + 4{,}41 = 8{,}41$. Égalité : triangle **rectangle** en $M$.
5. $EK^2 = 42{,}25$ et $AK^2 + AE^2 = 6{,}25 + 36 = 42{,}25$. Égalité : triangle **rectangle** en $A$.
6. $CA^2 = 6{,}25$ et $BC^2 + BA^2 = 2{,}25 + 2{,}25 = 4{,}5$. Pas d’égalité : triangle **non rectangle**.
:::

#### Exercice Rectangle ou non 3
Dans chaque cas, dire si le triangle est rectangle. Justifier.
1. $FC = 4$ cm, $CR = 8{,}5$ cm et $FR = 8$ cm
2. $RK = 1{,}6$ cm, $KB = 0{,}8$ cm et $BR = 1{,}7$ cm
3. $FM = 1{,}2$ cm, $TF = 1{,}5$ cm et $MT = 0{,}9$ cm
4. $DA = 9$ cm, $AC = 41$ cm et $CD = 40$ cm
5. $FA = 2{,}2$ cm, $TF = 1$ cm et $TA = 2{,}6$ cm
6. $RS = 3{,}5$ cm, $CS = 3{,}7$ cm et $RC = 1{,}2$ cm

::: corrige
1. $CR^2 = 72{,}25$ et $FC^2 + FR^2 = 16 + 64 = 80$. Pas d’égalité : triangle **non rectangle**.
2. $BR^2 = 2{,}89$ et $KB^2 + KR^2 = 0{,}64 + 2{,}56 = 3{,}2$. Pas d’égalité : triangle **non rectangle**.
3. $TF^2 = 2{,}25$ et $MT^2 + MF^2 = 0{,}81 + 1{,}44 = 2{,}25$. Égalité : triangle **rectangle** en $M$.
4. $AC^2 = 1\,681$ et $DA^2 + DC^2 = 81 + 1\,600 = 1\,681$. Égalité : triangle **rectangle** en $D$.
5. $TA^2 = 6{,}76$ et $FT^2 + FA^2 = 1 + 4{,}84 = 5{,}84$. Pas d’égalité : triangle **non rectangle**.
6. $CS^2 = 13{,}69$ et $RC^2 + RS^2 = 1{,}44 + 12{,}25 = 13{,}69$. Égalité : triangle **rectangle** en $R$.
:::

#### Exercice Rectangle ou non 4
Dans chaque cas, dire si le triangle est rectangle. Justifier.
1. $LC = 5{,}6$ cm, $LT = 3{,}3$ cm et $CT = 6{,}5$ cm
2. $LT = 1{,}4$ cm, $LM = 5$ cm et $MT = 4{,}6$ cm
3. $LA = 16$ cm, $LD = 12$ cm et $DA = 20$ cm
4. $ST = 2{,}8$ cm, $RT = 1{,}6$ cm et $SR = 3{,}4$ cm
5. $RT = 7$ cm, $MR = 12$ cm et $MT = 9$ cm
6. $TM = 1{,}1$ cm, $DT = 6$ cm et $DM = 6{,}1$ cm

::: corrige
1. $CT^2 = 42{,}25$ et $LT^2 + LC^2 = 10{,}89 + 31{,}36 = 42{,}25$. Égalité : triangle **rectangle** en $L$.
2. $LM^2 = 25$ et $TL^2 + TM^2 = 1{,}96 + 21{,}16 = 23{,}12$. Pas d’égalité : triangle **non rectangle**.
3. $DA^2 = 400$ et $LD^2 + LA^2 = 144 + 256 = 400$. Égalité : triangle **rectangle** en $L$.
4. $SR^2 = 11{,}56$ et $TR^2 + TS^2 = 2{,}56 + 7{,}84 = 10{,}4$. Pas d’égalité : triangle **non rectangle**.
5. $MR^2 = 144$ et $TR^2 + TM^2 = 49 + 81 = 130$. Pas d’égalité : triangle **non rectangle**.
6. $DM^2 = 37{,}21$ et $TM^2 + TD^2 = 1{,}21 + 36 = 37{,}21$. Égalité : triangle **rectangle** en $T$.
:::
