---
titre: Cosinus d’un angle aigu
niveau: 4e
matiere: maths
numero: 15
objectifs: Connaître la définition du cosinus | Calculer la longueur d’un côté | Calculer la mesure d’un angle | Résoudre des problèmes concrets
---

## Le cours

### 1. Vocabulaire et définition

::: rappel
Dans un triangle rectangle, un angle aigu est formé par l’**hypoténuse** et par un côté de l’angle droit, appelé le **côté adjacent** à cet angle.
:::

::: def
Dans un triangle rectangle, le **cosinus** d’un angle aigu est égal au quotient :
$$\cos(\text{angle}) = \dfrac{\text{longueur du côté adjacent à cet angle}}{\text{longueur de l’hypoténuse}}$$
:::

<figure class="fig"><svg viewBox="0 0 200 163" width="200" height="163" font-family="Inter"><polygon points="176.0,122.8 24.0,122.8 176.0,24.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><path d="M24.0 122.8L44.0 122.8A20 20 0 0 0 40.8 111.9Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><path d="M166.0 122.8l0.0 -10.0l10.0 -0.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="186.9" y="134.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="11.6" y="131.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="183.9" y="18.7" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="100.0" y="142.8" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="600">côté adjacent</text><text x="75.3" y="60.3" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="600">hypoténuse</text></svg></figure>


$ABC$ est rectangle en $A$ : $\cos(\widehat{ABC}) = \dfrac{BA}{BC}$.

::: prop
- Le cosinus d’un angle aigu est un nombre compris entre $0$ et $1$. Il n’a **pas d’unité**.
- Il ne dépend que de la mesure de l’angle, et non de la taille du triangle.
:::

### 2. Avec la calculatrice

::: methode
- On vérifie que la calculatrice est réglée en **degrés**.
- Pour calculer un cosinus, on utilise la touche `cos`.
- Pour retrouver un angle à partir de son cosinus, on utilise la touche `arccos` ou `cos⁻¹`.
:::

::: exemple
- $\cos(60°) = 0{,}5$ et $\cos(25°) \approx 0{,}906$.
- Si $\cos(\widehat{A}) = 0{,}8$, alors $\widehat{A} \approx 37°$.
:::

### 3. Calculer une longueur

::: exemple Le côté adjacent
$ABC$ est rectangle en $A$, avec $BC = 8$ cm et $\widehat{ABC} = 35°$. Calculer $AB$, au millimètre près.
Dans le triangle $ABC$ rectangle en $A$ : $\cos(\widehat{ABC}) = \dfrac{BA}{BC}$.
$\cos(35°) = \dfrac{BA}{8}$
$BA = 8 \times \cos(35°) \approx 6{,}6$ cm
:::

::: exemple L’hypoténuse
$DEF$ est rectangle en $D$, avec $DE = 5$ cm et $\widehat{DEF} = 40°$. Calculer $EF$, au millimètre près.
Dans le triangle $DEF$ rectangle en $D$ : $\cos(\widehat{DEF}) = \dfrac{ED}{EF}$.
$\cos(40°) = \dfrac{5}{EF}$
$EF = \dfrac{5}{\cos(40°)} \approx 6{,}5$ cm
:::

### 4. Calculer un angle

::: exemple
$GHI$ est rectangle en $G$, avec $HG = 3$ cm et $HI = 7$ cm. Calculer $\widehat{GHI}$, au degré près.
Dans le triangle $GHI$ rectangle en $G$ : $\cos(\widehat{GHI}) = \dfrac{HG}{HI} = \dfrac{3}{7}$.
Avec la calculatrice, $\widehat{GHI} \approx 65°$.
:::

::: attention
On ne peut utiliser le cosinus que dans un triangle **rectangle**, et seulement pour un angle **aigu**.
:::

## Exercices

### Niveau 1 · Le vocabulaire

#### Exercice {Échauffement}
$RST$ est un triangle rectangle en $S$.
1. Quelle est son hypoténuse ?
2. Quel est le côté adjacent à l’angle $\widehat{SRT}$ ?
3. Quel est le côté adjacent à l’angle $\widehat{STR}$ ?
4. Écrire $\cos(\widehat{SRT})$ et $\cos(\widehat{STR})$ sous forme de quotients.

::: corrige
1. $[RT]$
2. $[RS]$
3. $[TS]$
4. $\cos(\widehat{SRT}) = \dfrac{RS}{RT}$ et $\cos(\widehat{STR}) = \dfrac{TS}{TR}$
:::

#### Exercice Avec la calculatrice
Donner une valeur approchée au millième près.
1. $\cos(20°)$
2. $\cos(45°)$
3. $\cos(78°)$
4. $\cos(5°)$

::: corrige
1. $0{,}940$
2. $0{,}707$
3. $0{,}208$
4. $0{,}996$
:::

#### Exercice Retrouver l’angle
Donner la mesure de l’angle aigu, au degré près.
1. $\cos(\widehat{A}) = 0{,}5$
2. $\cos(\widehat{B}) = 0{,}9$
3. $\cos(\widehat{C}) = \dfrac{2}{3}$
4. $\cos(\widehat{D}) = 0{,}15$

::: corrige
1. $60°$
2. $26°$
3. $48°$
4. $81°$
:::

#### Exercice Vrai ou faux
Dire si chaque affirmation est vraie ou fausse. Justifier.
1. Il existe un angle aigu dont le cosinus est égal à $1{,}2$.
2. Si on double toutes les longueurs d’un triangle rectangle, les cosinus de ses angles aigus doublent.
3. Plus un angle aigu est grand, plus son cosinus est petit.

::: corrige
1. **Faux** : le côté adjacent est plus court que l’hypoténuse, donc le cosinus est inférieur à $1$.
2. **Faux** : les angles ne changent pas, donc les cosinus non plus.
3. **Vrai** : par exemple, $\cos(20°) \approx 0{,}94$ et $\cos(78°) \approx 0{,}21$.
:::

### Niveau 2 · Calculer

#### Exercice Un côté adjacent {Échauffement}
$ABC$ est rectangle en $B$, avec $AC = 12$ cm et $\widehat{BAC} = 50°$. Calculer $AB$, au millimètre près.

::: corrige
Dans le triangle $ABC$ rectangle en $B$ : $\cos(\widehat{BAC}) = \dfrac{AB}{AC}$, donc $\cos(50°) = \dfrac{AB}{12}$.
$AB = 12 \times \cos(50°) \approx 7{,}7$ cm
:::

#### Exercice Une hypoténuse
$KLM$ est rectangle en $K$, avec $KL = 4{,}5$ cm et $\widehat{KLM} = 28°$. Calculer $LM$, au millimètre près.

::: corrige
Dans le triangle $KLM$ rectangle en $K$ : $\cos(\widehat{KLM}) = \dfrac{LK}{LM}$, donc $\cos(28°) = \dfrac{4{,}5}{LM}$.
$LM = \dfrac{4{,}5}{\cos(28°)} \approx 5{,}1$ cm
:::

#### Exercice Les deux angles
$RST$ est rectangle en $R$, avec $RS = 6$ cm et $ST = 9$ cm.
1. Calculer $\widehat{RST}$, au degré près.
2. En déduire $\widehat{RTS}$, au degré près.

::: corrige
1. Dans le triangle $RST$ rectangle en $R$ : $\cos(\widehat{RST}) = \dfrac{SR}{ST} = \dfrac{6}{9}$, donc $\widehat{RST} \approx 48°$.
2. Les deux angles aigus d’un triangle rectangle ont une somme de $90°$ : $\widehat{RTS} \approx 90° - 48° = 42°$.
:::

#### Exercice Trouver l’erreur
$ABC$ est rectangle en $A$, avec $AB = 7$ cm et $\widehat{ABC} = 32°$. Emma écrit : « $BC = 7 \times \cos(32°) \approx 5{,}9$ cm. »
1. Comment voit-on que son résultat est faux ?
2. Corriger son calcul. Arrondir au dixième.

::: corrige
1. $[BC]$ est l’hypoténuse : elle doit être plus longue que $[AB]$, qui mesure $7$ cm.
2. $\cos(32°) = \dfrac{7}{BC}$, donc $BC = \dfrac{7}{\cos(32°)} \approx 8{,}3$ cm.
:::

### Niveau 3 · Dans des figures

#### Exercice Un angle à trouver d’abord {Échauffement}
$ABC$ est rectangle en $A$, avec $\widehat{ACB} = 62°$ et $BC = 10$ cm.
1. Calculer $\widehat{ABC}$.
2. Calculer $AB$, au millimètre près.

::: corrige
1. $\widehat{ABC} = 90° - 62° = 28°$
2. $\cos(28°) = \dfrac{BA}{10}$, donc $AB = 10 \times \cos(28°) \approx 8{,}8$ cm.
:::

#### Exercice Le triangle isocèle
$ABC$ est isocèle en $A$, avec $AB = AC = 9$ cm et $\widehat{ABC} = 70°$. $H$ est le pied de la hauteur issue de $A$.
1. Calculer $BH$, au millimètre près.
2. En déduire $BC$, au millimètre près.

::: corrige
1. $ABH$ est rectangle en $H$ : $\cos(70°) = \dfrac{BH}{9}$, donc $BH = 9 \times \cos(70°) \approx 3{,}1$ cm.
2. $H$ est le milieu de $[BC]$, donc $BC = 2 \times 9 \times \cos(70°) \approx 6{,}2$ cm.
:::

#### Exercice Le rectangle
$ABCD$ est un rectangle, avec $AB = 8$ cm et $BC = 6$ cm.
1. Calculer la longueur de la diagonale $[AC]$.
2. Calculer la mesure de l’angle $\widehat{BAC}$, au degré près.

::: corrige
1. $ABC$ est rectangle en $B$. D’après le théorème de Pythagore : $AC^2 = 8^2 + 6^2 = 100$, donc $AC = 10$ cm.
2. $\cos(\widehat{BAC}) = \dfrac{AB}{AC} = \dfrac{8}{10}$, donc $\widehat{BAC} \approx 37°$.
:::

### Niveau 4 · Comme au contrôle

#### Exercice L’échelle {Contrôle}
Une échelle de $5$ m est appuyée contre un mur vertical. Pour que l’échelle soit stable, l’angle entre l’échelle et le sol doit être compris entre $65°$ et $75°$.

<figure class="fig"><svg viewBox="0 0 132 186" width="132" height="186" font-family="Inter"><path d="M57.0 162.0L77.0 162.0A20 20 0 0 0 64.8 143.6Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><line x1="24.0" y1="162.0" x2="108.0" y2="162.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="108.0" y1="42.0" x2="57.0" y2="162.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="108.0" y1="162.0" x2="108.0" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M98.0 162.0l0.0 -10.0l10.0 -0.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="118.0" y="179.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">M</text><text x="120.0" y="49.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text><text x="53.0" y="183.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">P</text><text x="70.5" y="97.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">5 m</text></svg></figure>


1. Le pied de l’échelle est à $1{,}8$ m du mur. L’échelle est-elle stable ?
2. À quelle distance du mur faut-il placer le pied pour que l’angle mesure $75°$ ? Arrondir au centimètre.

::: corrige
1. Le triangle $PMH$ est rectangle en $M$ : $\cos(\widehat{MPH}) = \dfrac{PM}{PH} = \dfrac{1{,}8}{5} = 0{,}36$, donc $\widehat{MPH} \approx 69°$. L’angle est compris entre $65°$ et $75°$ : l’échelle est **stable**.
2. $\cos(75°) = \dfrac{PM}{5}$, donc $PM = 5 \times \cos(75°) \approx 1{,}29$. Il faut placer le pied à environ $1{,}29$ m du mur.
:::

#### Exercice La rampe {Contrôle}
Une rampe $[AB]$ mesure $4{,}10$ m. Elle permet d’accéder à un quai de chargement. La distance horizontale $AH$ est de $4$ m.

<figure class="fig"><svg viewBox="0 0 264 113" width="264" height="113" font-family="Inter"><polygon points="24.0,72.6 240.0,72.6 240.0,24.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><path d="M24.0 72.6L68.0 72.6A44 44 0 0 0 66.9 62.9Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><path d="M230.0 72.6l0.0 -10.0l10.0 -0.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="11.1" y="79.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="252.7" y="80.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text><text x="251.9" y="23.7" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="132.0" y="92.8" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">4 m</text><text x="128.4" y="35.2" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">4,10 m</text></svg></figure>


1. Calculer la mesure de l’angle $\widehat{HAB}$, au degré près.
2. Calculer la hauteur $BH$ du quai.

::: corrige
1. $AHB$ est rectangle en $H$ : $\cos(\widehat{HAB}) = \dfrac{AH}{AB} = \dfrac{4}{4{,}1}$, donc $\widehat{HAB} \approx 13°$.
2. D’après le théorème de Pythagore : $AB^2 = HA^2 + HB^2$.
   $BH^2 = 4{,}1^2 - 4^2 = 16{,}81 - 16 = 0{,}81$, donc $BH = 0{,}9$. Le quai mesure $0{,}90$ m de haut, soit $90$ cm.
:::

#### Exercice Le téléphérique {Contrôle}
Le câble d’un téléphérique est tendu en ligne droite entre deux stations $D$ et $S$. Il forme un angle de $24°$ avec l’horizontale. Sur une carte, la distance horizontale entre les stations est de $1\,500$ m.
1. Calculer la longueur du câble, au mètre près.
2. La cabine avance à $6$ m/s. Combien de temps dure la montée, à la minute près ?

::: corrige
1. On note $H$ le point situé à la verticale de $S$, à la hauteur de $D$. $DHS$ est rectangle en $H$ : $\cos(24°) = \dfrac{1\,500}{DS}$, donc $DS = \dfrac{1\,500}{\cos(24°)} \approx 1\,642$. Le câble mesure environ $1\,642$ m.
2. $1\,642 \div 6 \approx 274$ s et $274 \div 60 \approx 4{,}6$. La montée dure environ $5$ min.
:::

#### Exercice Défi
$ABC$ est un triangle équilatéral de côté $c$. En traçant une hauteur, démontrer que $\cos(60°) = \dfrac{1}{2}$.

::: corrige
On note $H$ le pied de la hauteur issue de $A$. Le triangle est équilatéral, donc $H$ est le milieu de $[BC]$ et $BH = \dfrac{c}{2}$.
Le triangle $ABH$ est rectangle en $H$ et $\widehat{ABH} = 60°$ : $\cos(60°) = \dfrac{BH}{BA} = \dfrac{c}{2} \div c = \dfrac{1}{2}$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Longueurs et angles 1
Arrondir les longueurs au millimètre et les angles au degré.
1. Triangle $SDF$ rectangle en $S$. $DF = 14$ cm et $\widehat{SDF} = 58°$. Calculer $SD$.
2. Triangle $TSE$ rectangle en $T$. $TS = 12$ cm et $\widehat{TSE} = 41°$. Calculer $SE$.
3. Triangle $TKB$ rectangle en $T$. $TK = 12$ cm et $KB = 14$ cm. Calculer $\widehat{TKB}$.
4. Triangle $BAT$ rectangle en $B$. $BA = 8$ cm et $\widehat{BAT} = 21°$. Calculer $AT$.
5. Triangle $REC$ rectangle en $R$. $RE = 5$ cm et $EC = 7$ cm. Calculer $\widehat{REC}$.
6. Triangle $DTM$ rectangle en $D$. $DT = 4$ cm et $TM = 9$ cm. Calculer $\widehat{DTM}$.

::: corrige
1. $SD = 14 \times \cos(58°) \approx 7{,}4$ cm
2. $SE = 12 \div \cos(41°) \approx 15{,}9$ cm
3. $\cos(\widehat{TKB}) = \dfrac{12}{14}$, donc $\widehat{TKB} \approx 31°$
4. $AT = 8 \div \cos(21°) \approx 8{,}6$ cm
5. $\cos(\widehat{REC}) = \dfrac{5}{7}$, donc $\widehat{REC} \approx 44°$
6. $\cos(\widehat{DTM}) = \dfrac{4}{9}$, donc $\widehat{DTM} \approx 64°$
:::

#### Exercice Longueurs et angles 2
Arrondir les longueurs au millimètre et les angles au degré.
1. Triangle $ADS$ rectangle en $A$. $DS = 6$ cm et $\widehat{ADS} = 57°$. Calculer $AD$.
2. Triangle $DFE$ rectangle en $D$. $FE = 15$ cm et $\widehat{DFE} = 38°$. Calculer $DF$.
3. Triangle $FBR$ rectangle en $F$. $FB = 6$ cm et $BR = 8$ cm. Calculer $\widehat{FBR}$.
4. Triangle $DCS$ rectangle en $D$. $DC = 6$ cm et $\widehat{DCS} = 69°$. Calculer $CS$.
5. Triangle $FCM$ rectangle en $F$. $FC = 7$ cm et $CM = 14$ cm. Calculer $\widehat{FCM}$.
6. Triangle $CED$ rectangle en $C$. $ED = 16$ cm et $\widehat{CED} = 61°$. Calculer $CE$.

::: corrige
1. $AD = 6 \times \cos(57°) \approx 3{,}3$ cm
2. $DF = 15 \times \cos(38°) \approx 11{,}8$ cm
3. $\cos(\widehat{FBR}) = \dfrac{6}{8}$, donc $\widehat{FBR} \approx 41°$
4. $CS = 6 \div \cos(69°) \approx 16{,}7$ cm
5. $\cos(\widehat{FCM}) = \dfrac{7}{14}$, donc $\widehat{FCM} = 60°$
6. $CE = 16 \times \cos(61°) \approx 7{,}8$ cm
:::

#### Exercice Longueurs et angles 3
Arrondir les longueurs au millimètre et les angles au degré.
1. Triangle $ERC$ rectangle en $E$. $ER = 4$ cm et $RC = 8$ cm. Calculer $\widehat{ERC}$.
2. Triangle $MTF$ rectangle en $M$. $MT = 12$ cm et $\widehat{MTF} = 65°$. Calculer $TF$.
3. Triangle $FDS$ rectangle en $F$. $DS = 11$ cm et $\widehat{FDS} = 19°$. Calculer $FD$.
4. Triangle $CBT$ rectangle en $C$. $CB = 6$ cm et $BT = 11$ cm. Calculer $\widehat{CBT}$.
5. Triangle $TBR$ rectangle en $T$. $BR = 14$ cm et $\widehat{TBR} = 43°$. Calculer $TB$.
6. Triangle $CTB$ rectangle en $C$. $TB = 17$ cm et $\widehat{CTB} = 27°$. Calculer $CT$.

::: corrige
1. $\cos(\widehat{ERC}) = \dfrac{4}{8}$, donc $\widehat{ERC} = 60°$
2. $TF = 12 \div \cos(65°) \approx 28{,}4$ cm
3. $FD = 11 \times \cos(19°) \approx 10{,}4$ cm
4. $\cos(\widehat{CBT}) = \dfrac{6}{11}$, donc $\widehat{CBT} \approx 57°$
5. $TB = 14 \times \cos(43°) \approx 10{,}2$ cm
6. $CT = 17 \times \cos(27°) \approx 15{,}1$ cm
:::

#### Exercice Longueurs et angles 4
Arrondir les longueurs au millimètre et les angles au degré.
1. Triangle $ABC$ rectangle en $A$. $AB = 4$ cm et $\widehat{ABC} = 26°$. Calculer $BC$.
2. Triangle $BTF$ rectangle en $B$. $BT = 2$ cm et $TF = 17$ cm. Calculer $\widehat{BTF}$.
3. Triangle $CRB$ rectangle en $C$. $CR = 11$ cm et $\widehat{CRB} = 29°$. Calculer $RB$.
4. Triangle $EMC$ rectangle en $E$. $MC = 17$ cm et $\widehat{EMC} = 37°$. Calculer $EM$.
5. Triangle $MDE$ rectangle en $M$. $MD = 8$ cm et $\widehat{MDE} = 34°$. Calculer $DE$.
6. Triangle $FRM$ rectangle en $F$. $FR = 6$ cm et $\widehat{FRM} = 63°$. Calculer $RM$.

::: corrige
1. $BC = 4 \div \cos(26°) \approx 4{,}5$ cm
2. $\cos(\widehat{BTF}) = \dfrac{2}{17}$, donc $\widehat{BTF} \approx 83°$
3. $RB = 11 \div \cos(29°) \approx 12{,}6$ cm
4. $EM = 17 \times \cos(37°) \approx 13{,}6$ cm
5. $DE = 8 \div \cos(34°) \approx 9{,}6$ cm
6. $RM = 6 \div \cos(63°) \approx 13{,}2$ cm
:::

#### Exercice Longueurs et angles 5
Arrondir les longueurs au millimètre et les angles au degré.
1. Triangle $ACF$ rectangle en $A$. $AC = 7$ cm et $\widehat{ACF} = 29°$. Calculer $CF$.
2. Triangle $RFD$ rectangle en $R$. $RF = 3$ cm et $\widehat{RFD} = 52°$. Calculer $FD$.
3. Triangle $SFB$ rectangle en $S$. $SF = 7$ cm et $\widehat{SFB} = 50°$. Calculer $FB$.
4. Triangle $TBS$ rectangle en $T$. $BS = 14$ cm et $\widehat{TBS} = 74°$. Calculer $TB$.
5. Triangle $SDK$ rectangle en $S$. $DK = 14$ cm et $\widehat{SDK} = 52°$. Calculer $SD$.
6. Triangle $RFK$ rectangle en $R$. $FK = 14$ cm et $\widehat{RFK} = 59°$. Calculer $RF$.

::: corrige
1. $CF = 7 \div \cos(29°) \approx 8{,}0$ cm
2. $FD = 3 \div \cos(52°) \approx 4{,}9$ cm
3. $FB = 7 \div \cos(50°) \approx 10{,}9$ cm
4. $TB = 14 \times \cos(74°) \approx 3{,}9$ cm
5. $SD = 14 \times \cos(52°) \approx 8{,}6$ cm
6. $RF = 14 \times \cos(59°) \approx 7{,}2$ cm
:::
