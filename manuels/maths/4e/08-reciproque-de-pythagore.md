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
Malik fixe une étagère sur un mur vertical. Il mesure $RS = 48$ cm, $RT = 36$ cm et $ST = 61$ cm.

<figure class="fig"><svg viewBox="0 0 205 196" width="205" height="196" font-family="Inter"><line x1="51.0" y1="24.0" x2="51.0" y2="171.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="51.0" y1="52.8" x2="180.6" y2="52.8" stroke="#0A0F1F" stroke-width="1.8"/><line x1="180.6" y1="52.8" x2="51.0" y2="150.0" stroke="#0A0F1F" stroke-width="1.8"/><text x="38.0" y="57.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">R</text><text x="193.6" y="57.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">S</text><text x="38.0" y="159.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">T</text><text x="115.8" y="44.2" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">48 cm</text><text x="24.0" y="105.4" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">36 cm</text><text x="141.0" y="116.2" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">61 cm</text></svg></figure>


L’étagère $[RS]$ est-elle horizontale ? Justifier.

::: corrige
Le mur est vertical : l’étagère est horizontale si le triangle $RST$ est rectangle en $R$. Le plus grand côté est $[ST]$.
- $ST^2 = 61^2 = 3\,721$
- $RS^2 + RT^2 = 48^2 + 36^2 = 2\,304 + 1\,296 = 3\,600$

Donc $ST^2 \neq RS^2 + RT^2$. $RST$ n’est pas rectangle : l’étagère **n’est pas horizontale**.
:::

#### Exercice La corde à nœuds {Contrôle}
Au Moyen Âge, les bâtisseurs utilisaient une corde fermée, avec $13$ nœuds formant $12$ intervalles égaux, pour tracer des angles droits.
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
1. $RL = 7{,}5$ cm, $SL = 8{,}5$ cm et $RS = 4$ cm
2. $KS = 4$ cm, $SM = 8{,}5$ cm et $KM = 7{,}5$ cm
3. $ED = 8{,}5$ cm, $TD = 7{,}5$ cm et $TE = 4$ cm
4. $SA = 29$ cm, $KS = 20$ cm et $KA = 22$ cm
5. $LM = 1{,}8$ cm, $LC = 7{,}8$ cm et $MC = 8{,}2$ cm
6. $RL = 5$ cm, $MR = 3$ cm et $ML = 4$ cm

::: corrige
1. $SL^2 = 72{,}25$ et $RS^2 + RL^2 = 16 + 56{,}25 = 72{,}25$. Égalité : triangle **rectangle** en $R$.
2. $SM^2 = 72{,}25$ et $KS^2 + KM^2 = 16 + 56{,}25 = 72{,}25$. Égalité : triangle **rectangle** en $K$.
3. $ED^2 = 72{,}25$ et $TE^2 + TD^2 = 16 + 56{,}25 = 72{,}25$. Égalité : triangle **rectangle** en $T$.
4. $SA^2 = 841$ et $KS^2 + KA^2 = 400 + 484 = 884$. Pas d’égalité : triangle **non rectangle**.
5. $MC^2 = 67{,}24$ et $LM^2 + LC^2 = 3{,}24 + 60{,}84 = 64{,}08$. Pas d’égalité : triangle **non rectangle**.
6. $RL^2 = 25$ et $MR^2 + ML^2 = 9 + 16 = 25$. Égalité : triangle **rectangle** en $M$.
:::

#### Exercice Rectangle ou non 2
Dans chaque cas, dire si le triangle est rectangle. Justifier.
1. $DR = 11$ cm, $DT = 10$ cm et $TR = 14{,}5$ cm
2. $AF = 10$ cm, $AC = 24$ cm et $FC = 26$ cm
3. $AE = 8{,}5$ cm, $BE = 7{,}5$ cm et $BA = 4$ cm
4. $TL = 2{,}5$ cm, $LD = 6{,}5$ cm et $TD = 5{,}5$ cm
5. $LK = 1{,}6$ cm, $LE = 3{,}2$ cm et $KE = 3{,}4$ cm
6. $ML = 5{,}5$ cm, $DL = 6{,}5$ cm et $MD = 2{,}5$ cm

::: corrige
1. $TR^2 = 210{,}25$ et $DT^2 + DR^2 = 100 + 121 = 221$. Pas d’égalité : triangle **non rectangle**.
2. $FC^2 = 676$ et $AF^2 + AC^2 = 100 + 576 = 676$. Égalité : triangle **rectangle** en $A$.
3. $AE^2 = 72{,}25$ et $BA^2 + BE^2 = 16 + 56{,}25 = 72{,}25$. Égalité : triangle **rectangle** en $B$.
4. $LD^2 = 42{,}25$ et $TL^2 + TD^2 = 6{,}25 + 30{,}25 = 36{,}5$. Pas d’égalité : triangle **non rectangle**.
5. $KE^2 = 11{,}56$ et $LK^2 + LE^2 = 2{,}56 + 10{,}24 = 12{,}8$. Pas d’égalité : triangle **non rectangle**.
6. $DL^2 = 42{,}25$ et $MD^2 + ML^2 = 6{,}25 + 30{,}25 = 36{,}5$. Pas d’égalité : triangle **non rectangle**.
:::

#### Exercice Rectangle ou non 3
Dans chaque cas, dire si le triangle est rectangle. Justifier.
1. $RE = 2{,}5$ cm, $TE = 1{,}5$ cm et $TR = 1{,}5$ cm
2. $FK = 4$ cm, $TK = 5$ cm et $FT = 3$ cm
3. $SR = 1{,}6$ cm, $SF = 3$ cm et $RF = 3{,}4$ cm
4. $BE = 4$ cm, $BA = 8$ cm et $EA = 8{,}5$ cm
5. $CE = 0{,}8$ cm, $EL = 1{,}7$ cm et $CL = 1{,}6$ cm
6. $RB = 2{,}2$ cm, $RF = 1$ cm et $FB = 2{,}6$ cm

::: corrige
1. $RE^2 = 6{,}25$ et $TR^2 + TE^2 = 2{,}25 + 2{,}25 = 4{,}5$. Pas d’égalité : triangle **non rectangle**.
2. $TK^2 = 25$ et $FT^2 + FK^2 = 9 + 16 = 25$. Égalité : triangle **rectangle** en $F$.
3. $RF^2 = 11{,}56$ et $SR^2 + SF^2 = 2{,}56 + 9 = 11{,}56$. Égalité : triangle **rectangle** en $S$.
4. $EA^2 = 72{,}25$ et $BE^2 + BA^2 = 16 + 64 = 80$. Pas d’égalité : triangle **non rectangle**.
5. $EL^2 = 2{,}89$ et $CE^2 + CL^2 = 0{,}64 + 2{,}56 = 3{,}2$. Pas d’égalité : triangle **non rectangle**.
6. $FB^2 = 6{,}76$ et $RF^2 + RB^2 = 1 + 4{,}84 = 5{,}84$. Pas d’égalité : triangle **non rectangle**.
:::

#### Exercice Rectangle ou non 4
Dans chaque cas, dire si le triangle est rectangle. Justifier.
1. $TD = 3$ cm, $TC = 1{,}6$ cm et $CD = 3{,}4$ cm
2. $CK = 2{,}6$ cm, $MC = 1$ cm et $MK = 2{,}2$ cm
3. $TM = 2{,}9$ cm, $KT = 2$ cm et $KM = 2{,}1$ cm
4. $TF = 5$ cm, $BT = 1{,}4$ cm et $BF = 4{,}6$ cm
5. $SF = 1{,}5$ cm, $FB = 2{,}5$ cm et $SB = 1{,}5$ cm
6. $FS = 1{,}6$ cm, $SD = 3{,}4$ cm et $FD = 2{,}8$ cm

::: corrige
1. $CD^2 = 11{,}56$ et $TC^2 + TD^2 = 2{,}56 + 9 = 11{,}56$. Égalité : triangle **rectangle** en $T$.
2. $CK^2 = 6{,}76$ et $MC^2 + MK^2 = 1 + 4{,}84 = 5{,}84$. Pas d’égalité : triangle **non rectangle**.
3. $TM^2 = 8{,}41$ et $KT^2 + KM^2 = 4 + 4{,}41 = 8{,}41$. Égalité : triangle **rectangle** en $K$.
4. $TF^2 = 25$ et $BT^2 + BF^2 = 1{,}96 + 21{,}16 = 23{,}12$. Pas d’égalité : triangle **non rectangle**.
5. $FB^2 = 6{,}25$ et $SF^2 + SB^2 = 2{,}25 + 2{,}25 = 4{,}5$. Pas d’égalité : triangle **non rectangle**.
6. $SD^2 = 11{,}56$ et $FS^2 + FD^2 = 2{,}56 + 7{,}84 = 10{,}4$. Pas d’égalité : triangle **non rectangle**.
:::
