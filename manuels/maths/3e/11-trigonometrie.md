---
titre: Trigonométrie
niveau: 3e
matiere: maths
numero: 11
objectifs: Connaître cosinus, sinus et tangente d’un angle aigu | Calculer une longueur dans un triangle rectangle | Calculer un angle dans un triangle rectangle | Résoudre des problèmes
---

## Le cours

### 1. Vocabulaire

Dans un triangle rectangle, on choisit un angle aigu. L’**hypoténuse** est le côté opposé à l’angle droit. Les deux autres côtés sont le côté **adjacent** à l’angle choisi et le côté **opposé** à cet angle.

<figure class="fig"><svg viewBox="0 0 340 188" width="340" height="188" font-family="Inter"><polygon points="96.2,151.6 316.2,151.6 96.2,24.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><path d="M316.2 151.6L290.2 151.6A26 26 0 0 1 293.7 138.6Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><path d="M106.2 151.6l0.0 -10.0l-10.0 -0.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="85.2" y="164.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="328.2" y="162.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="88.2" y="21.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="206.2" y="167.6" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">côté adjacent</text><text x="221.0" y="66.3" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">hypoténuse</text><text x="45.6" y="91.8" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">côté opposé</text></svg></figure>


### 2. Cosinus, sinus et tangente

::: def
Dans un triangle rectangle, pour un angle aigu :
$$\cos = \dfrac{\text{côté adjacent}}{\text{hypoténuse}} \qquad \sin = \dfrac{\text{côté opposé}}{\text{hypoténuse}} \qquad \tan = \dfrac{\text{côté opposé}}{\text{côté adjacent}}$$
:::

::: exemple
Dans le triangle $ABC$ rectangle en $A$ :
$$\cos \widehat{ABC} = \dfrac{AB}{BC} \qquad \sin \widehat{ABC} = \dfrac{AC}{BC} \qquad \tan \widehat{ABC} = \dfrac{AC}{AB}$$
:::

::: astuce CAH-SOH-TOA
**C**osinus = **A**djacent sur **H**ypoténuse ; **S**inus = **O**pposé sur **H**ypoténuse ; **T**angente = **O**pposé sur **A**djacent.
:::

::: prop
- Le cosinus et le sinus d’un angle aigu sont compris entre $0$ et $1$. La tangente est un nombre positif qui peut dépasser $1$.
- Ces nombres ne dépendent que de l’angle, pas de la taille du triangle : tous les triangles rectangles qui ont le même angle aigu sont semblables.
:::

### 3. Calculer une longueur

::: methode
1. On vérifie que le triangle est rectangle.
2. On repère l’angle connu, la longueur connue et la longueur cherchée : hypoténuse, adjacent ou opposé ?
3. On choisit la formule qui contient les deux côtés, puis on calcule.

Avant de commencer, on vérifie que la calculatrice est en mode **degrés**.
:::

::: exemple
$ABC$ est rectangle en $A$, $BC = 8$ cm et $\widehat{ABC} = 35°$. On cherche $AB$.
$[AB]$ est adjacent à $\widehat{ABC}$ et $[BC]$ est l’hypoténuse : on utilise le cosinus.

$\cos 35° = \dfrac{AB}{8}$, donc $AB = 8 \times \cos 35° \approx 6{,}6$ cm.
:::

::: exemple L’inconnue est au dénominateur
$DEF$ est rectangle en $D$, $DF = 5$ cm et $\widehat{DEF} = 40°$. On cherche $EF$.
$[DF]$ est opposé à $\widehat{DEF}$ et $[EF]$ est l’hypoténuse : on utilise le sinus.

$\sin 40° = \dfrac{5}{EF}$, donc $EF = \dfrac{5}{\sin 40°} \approx 7{,}8$ cm.
:::

### 4. Calculer un angle

::: methode
On calcule le cosinus, le sinus ou la tangente de l’angle, puis on utilise la touche **arccos**, **arcsin** ou **arctan** de la calculatrice (notée aussi $\cos^{-1}$, $\sin^{-1}$, $\tan^{-1}$).
:::

::: exemple
$ABC$ est rectangle en $A$, $AC = 3$ cm et $BC = 5$ cm. On cherche $\widehat{ABC}$.

$\sin \widehat{ABC} = \dfrac{AC}{BC} = \dfrac{3}{5} = 0{,}6$.

La calculatrice donne $\arcsin(0{,}6) \approx 36{,}9$, donc $\widehat{ABC} \approx 37°$.
:::

::: prop Deux formules
Pour tout angle aigu de mesure $x$ : $(\cos x)^2 + (\sin x)^2 = 1$ et $\tan x = \dfrac{\sin x}{\cos x}$.
:::

## Exercices

### Niveau 1 · Vocabulaire et formules

#### Exercice {Échauffement}
$RST$ est un triangle rectangle en $S$.

<figure class="fig"><svg viewBox="0 0 222 138" width="222" height="138" font-family="Inter"><polygon points="197.8,62.9 56.8,114.2 24.0,24.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><path d="M66.2 110.8l-3.4 -9.4l-9.4 3.4" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="48.9" y="129.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">S</text><text x="210.8" y="67.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">R</text><text x="13.0" y="22.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">T</text></svg></figure>


1. Quelle est l’hypoténuse ?
2. Quel est le côté adjacent à l’angle $\widehat{SRT}$ ? le côté opposé ?
3. Quel est le côté adjacent à l’angle $\widehat{STR}$ ? le côté opposé ?

::: corrige
1. $[RT]$
2. $[RS]$ est adjacent à $\widehat{SRT}$, $[ST]$ est opposé.
3. $[ST]$ est adjacent à $\widehat{STR}$, $[RS]$ est opposé.
:::

#### Exercice Écrire les rapports
$KLM$ est rectangle en $L$. Écrire en fonction des longueurs :
1. $\cos \widehat{LKM}$
2. $\sin \widehat{LKM}$
3. $\tan \widehat{LKM}$
4. $\cos \widehat{LMK}$

::: corrige
L’hypoténuse est $[KM]$.
1. $\dfrac{KL}{KM}$
2. $\dfrac{LM}{KM}$
3. $\dfrac{LM}{KL}$
4. $\dfrac{LM}{KM}$
:::

#### Exercice Un triangle connu
$ABC$ est rectangle en $A$ avec $AB = 12$ cm, $AC = 5$ cm et $BC = 13$ cm.
1. Donner les valeurs exactes de $\cos \widehat{ABC}$, $\sin \widehat{ABC}$ et $\tan \widehat{ABC}$.
2. Donner les valeurs exactes de $\cos \widehat{ACB}$, $\sin \widehat{ACB}$ et $\tan \widehat{ACB}$. Que remarque-t-on ?

::: corrige
1. $\cos \widehat{ABC} = \dfrac{12}{13}$ ; $\sin \widehat{ABC} = \dfrac{5}{13}$ ; $\tan \widehat{ABC} = \dfrac{5}{12}$.
2. $\cos \widehat{ACB} = \dfrac{5}{13}$ ; $\sin \widehat{ACB} = \dfrac{12}{13}$ ; $\tan \widehat{ACB} = \dfrac{12}{5}$. Le cosinus de l’un est le sinus de l’autre.
:::

#### Exercice Calculatrice
Donner l’arrondi au centième, ou l’arrondi au degré pour un angle.
1. $\cos 25°$
2. $\sin 72°$
3. $\tan 60°$
4. L’angle dont le cosinus est $0{,}4$.
5. L’angle dont la tangente est $2$.

::: corrige
1. $0{,}91$
2. $0{,}95$
3. $1{,}73$
4. $66°$
5. $63°$
:::

### Niveau 2 · Calculs directs

#### Exercice Trois longueurs {Échauffement}
Calculer la longueur demandée. Arrondir au dixième.

<figure class="fig"><svg viewBox="0 0 557 177" width="557" height="177" font-family="Inter"><g transform="translate(0.0 0.0)"><polygon points="35.6,129.0 152.6,129.0 35.6,24.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><path d="M152.6 129.0L126.6 129.0A26 26 0 0 1 133.2 111.6Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="115.2" y="118.7" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">42°</text><path d="M45.6 129.0l0.0 -10.0l-10.0 -0.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="24.6" y="142.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="164.6" y="140.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="27.6" y="21.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="107.9" y="65.2" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">9 cm</text><text x="24.0" y="80.5" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">?</text></g><text x="88.5" y="169.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">1.</text><g transform="translate(191.0 17.0)"><polygon points="46.4,99.9 163.4,99.9 46.4,24.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><path d="M163.4 99.9L133.4 99.9A30 30 0 0 1 138.2 83.6Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="121.2" y="91.4" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">33°</text><path d="M56.4 99.9l0.0 -10.0l-10.0 -0.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="35.4" y="112.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text x="175.4" y="110.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text><text x="38.4" y="21.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">F</text><text x="24.0" y="65.9" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">4 cm</text><text x="104.9" y="115.9" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">?</text></g><text x="284.5" y="169.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">2.</text><g transform="translate(392.0 31.0)"><polygon points="24.0,86.1 141.0,86.1 24.0,24.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><path d="M141.0 86.1L111.0 86.1A30 30 0 0 1 114.5 72.0Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="98.3" y="79.5" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">28°</text><path d="M34.0 86.1l0.0 -10.0l-10.0 -0.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="13.0" y="99.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text><text x="153.0" y="97.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text><text x="16.0" y="21.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">I</text><text x="82.5" y="102.1" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">7,5 cm</text><text x="88.7" y="47.4" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">?</text></g><text x="474.5" y="169.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">3.</text></svg></figure>


::: corrige
1. $\sin 42° = \dfrac{AC}{9}$, donc $AC = 9 \times \sin 42° \approx 6{,}0$ cm.
2. $\tan 33° = \dfrac{4}{DE}$, donc $DE = \dfrac{4}{\tan 33°} \approx 6{,}2$ cm.
3. $\cos 28° = \dfrac{7{,}5}{HI}$, donc $HI = \dfrac{7{,}5}{\cos 28°} \approx 8{,}5$ cm.
:::

#### Exercice Trois angles
$ABC$ est rectangle en $A$. Calculer $\widehat{ABC}$, arrondi au degré.
1. $AB = 4$ cm et $BC = 7$ cm.
2. $AC = 6$ cm et $AB = 5$ cm.
3. $AC = 2{,}5$ cm et $BC = 6$ cm.

::: corrige
1. $\cos \widehat{ABC} = \dfrac{4}{7}$, donc $\widehat{ABC} \approx 55°$.
2. $\tan \widehat{ABC} = \dfrac{6}{5}$, donc $\widehat{ABC} \approx 50°$.
3. $\sin \widehat{ABC} = \dfrac{2{,}5}{6}$, donc $\widehat{ABC} \approx 25°$.
:::

#### Exercice Résoudre un triangle
$EFG$ est rectangle en $E$, avec $FG = 6$ cm et $\widehat{EFG} = 40°$.
1. Calculer $\widehat{EGF}$.
2. Calculer $EF$ et $EG$, arrondis au dixième.

::: corrige
1. $\widehat{EGF} = 90 - 40 = 50°$
2. $EF = 6 \times \cos 40° \approx 4{,}6$ cm et $EG = 6 \times \sin 40° \approx 3{,}9$ cm.
:::

#### Exercice Trouver l’erreur
$ABC$ est rectangle en $A$, $AB = 5$ cm et $\widehat{ABC} = 30°$. Adam écrit : « $\sin 30° = \dfrac{5}{BC}$, donc $BC = 10$ cm. »

Corriger son erreur. Donner l’arrondi au dixième.

::: corrige
$[AB]$ est le côté **adjacent** à $\widehat{ABC}$, pas le côté opposé. On utilise le cosinus :

$\cos 30° = \dfrac{5}{BC}$, donc $BC = \dfrac{5}{\cos 30°} \approx 5{,}8$ cm.
:::

### Niveau 3 · Problèmes

#### Exercice L’échelle {Échauffement}
Une échelle de $5$ m est appuyée contre un mur vertical. Elle fait un angle de $70°$ avec le sol.

<figure class="fig"><svg viewBox="0 0 110 217" width="110" height="217" font-family="Inter"><path d="M24.0 193.2L44.0 193.2A20 20 0 0 0 30.8 174.4Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="51.8" y="177.7" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">70°</text><line x1="24.0" y1="193.2" x2="85.6" y2="193.2" stroke="#0A0F1F" stroke-width="1.8"/><line x1="85.6" y1="193.2" x2="85.6" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="24.0" y1="193.2" x2="85.6" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M75.6 193.2l0.0 -10.0l10.0 -0.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="12.0" y="204.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">P</text><text x="97.6" y="204.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">M</text><text x="95.6" y="23.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text><text x="36.4" y="105.9" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">5 m</text></svg></figure>


1. À quelle hauteur touche-t-elle le mur ? Arrondir au dixième de mètre.
2. À quelle distance du mur se trouve son pied ? Arrondir au dixième de mètre.

::: corrige
Le mur est vertical : le triangle est rectangle au pied du mur.
1. La hauteur est opposée à l’angle de $70°$ : $5 \times \sin 70° \approx 4{,}7$ m.
2. La distance est adjacente à l’angle : $5 \times \cos 70° \approx 1{,}7$ m.
:::

#### Exercice La hauteur de la tour
Un géomètre est à $30$ m d’une tour. Son appareil est placé à $1{,}60$ m du sol. Il voit le sommet sous un angle de $52°$ avec l’horizontale.

<figure class="fig"><svg viewBox="0 0 197 213" width="197" height="213" font-family="Inter"><path d="M57.2 171.9L77.2 171.9A20 20 0 0 0 69.5 156.1Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="87.8" y="161.0" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">52°</text><line x1="57.2" y1="171.9" x2="172.8" y2="171.9" stroke="#0A0F1F" stroke-width="1.8"/><line x1="172.8" y1="24.0" x2="172.8" y2="188.9" stroke="#0A0F1F" stroke-width="1.8"/><line x1="57.2" y1="188.9" x2="172.8" y2="188.9" stroke="#0A0F1F" stroke-width="1.8"/><line x1="57.2" y1="171.9" x2="172.8" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="57.2" y1="171.9" x2="57.2" y2="188.9" stroke="#0A0F1F" stroke-width="1.8"/><path d="M162.8 171.9l0.0 -10.0l10.0 -0.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="57.2" y="176.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700"></text><text x="172.8" y="176.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700"></text><text x="172.8" y="29.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700"></text><text x="172.8" y="193.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700"></text><text x="57.2" y="193.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700"></text><text x="132.0" y="167.7" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">30 m</text><text x="27.6" y="184.4" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">1,60 m</text></svg></figure>


Calculer la hauteur de la tour, arrondie au mètre.

::: corrige
Dans le triangle rectangle, la hauteur au-dessus de l’appareil est opposée à l’angle de $52°$, et la distance de $30$ m est adjacente :
$30 \times \tan 52° \approx 38{,}4$ m.
Hauteur totale : $38{,}4 + 1{,}6 = 40$ m environ.
:::

#### Exercice La rampe d’accès
Pour une rampe d’accès, la pente ne doit pas dépasser $5$ %, c’est-à-dire que la rampe monte d’au plus $5$ cm pour $100$ cm à l’horizontale.
1. Quel est l’angle maximal de la rampe avec l’horizontale ? Arrondir au dixième de degré.
2. La rampe doit monter de $35$ cm. Quelle longueur horizontale faut-il prévoir au minimum ?

::: corrige
1. La tangente de l’angle est $\dfrac{5}{100} = 0{,}05$, donc l’angle maximal est d’environ $2{,}9°$.
2. $\dfrac{35}{x} = 0{,}05$, donc $x = \dfrac{35}{0{,}05} = 700$ cm : il faut au moins $7$ m.
:::

#### Exercice Le triangle isocèle
$ABC$ est isocèle en $A$, avec $AB = AC = 7$ cm et $BC = 8$ cm. $H$ est le milieu de $[BC]$.

<figure class="fig"><svg viewBox="0 0 256 197" width="256" height="197" font-family="Inter"><polygon points="128.0,24.0 24.0,173.4 232.0,173.4" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><line x1="128.0" y1="24.0" x2="128.0" y2="173.4" stroke="#0A0F1F" stroke-width="1.8"/><line x1="75.5" y1="178.4" x2="71.5" y2="168.4" stroke="#FF5A4E" stroke-width="1.7"/><line x1="80.5" y1="178.4" x2="76.5" y2="168.4" stroke="#FF5A4E" stroke-width="1.7"/><line x1="179.5" y1="178.4" x2="175.5" y2="168.4" stroke="#FF5A4E" stroke-width="1.7"/><line x1="184.5" y1="178.4" x2="180.5" y2="168.4" stroke="#FF5A4E" stroke-width="1.7"/><text x="11.8" y="182.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="244.2" y="182.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="128.0" y="16.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="128.0" y="192.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text><text x="57.9" y="90.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">7 cm</text><text x="198.1" y="90.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">7 cm</text></svg></figure>


1. Expliquer pourquoi $AHB$ est rectangle en $H$.
2. Calculer $\widehat{ABC}$, arrondi au degré.
3. En déduire une valeur approchée de $\widehat{BAC}$.

::: corrige
1. $ABC$ est isocèle en $A$ : la médiane $(AH)$ est aussi la hauteur issue de $A$. Donc $(AH) \perp (BC)$.
2. $BH = 4$ cm. $\cos \widehat{ABH} = \dfrac{BH}{AB} = \dfrac{4}{7}$, donc $\widehat{ABC} \approx 55°$.
3. $\widehat{ACB} = \widehat{ABC} \approx 55°$, donc $\widehat{BAC} \approx 180 - 2 \times 55 = 70°$.
:::

### Niveau 4 · Comme au brevet

#### Exercice Le téléphérique {Brevet}

<figure class="fig"><svg viewBox="0 0 371 178" width="371" height="178" font-family="Inter"><polygon points="24.0,153.6 321.0,153.6 321.0,24.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><path d="M311.0 153.6l0.0 -10.0l10.0 -0.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="12.0" y="164.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">V</text><text x="333.0" y="164.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text><text x="329.0" y="21.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">S</text><text x="163.8" y="72.9" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">1 800 m</text><text x="347.0" y="92.8" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">720 m</text></svg></figure>


Un téléphérique relie le village $V$ au sommet $S$. La longueur du câble $[VS]$ est $1\,800$ m et le dénivelé $SH$ est $720$ m.
1. Calculer l’angle $\widehat{SVH}$ que fait le câble avec l’horizontale, arrondi au degré.
2. Calculer la distance horizontale $VH$, arrondie au mètre.
3. Le trajet dure $5$ minutes. Calculer la vitesse moyenne de la cabine en km/h.

::: corrige
1. $VSH$ est rectangle en $H$. $\sin \widehat{SVH} = \dfrac{SH}{VS} = \dfrac{720}{1\,800} = 0{,}4$, donc $\widehat{SVH} \approx 24°$.
2. D’après le théorème de Pythagore, $VH^2 = VS^2 - SH^2 = 3\,240\,000 - 518\,400 = 2\,721\,600$, donc $VH = \sqrt{2\,721\,600} \approx 1\,650$ m.
3. $1\,800$ m en $5$ min, c’est $12$ fois plus en $60$ min : $21\,600$ m en une heure, soit $21{,}6$ km/h.
:::

#### Exercice Le parcours de course {Brevet}

<figure class="fig"><svg viewBox="0 0 242 304" width="242" height="304" font-family="Inter"><polygon points="24.0,267.6 192.0,267.6 192.0,141.6 103.8,24.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><path d="M24.0 267.6L48.0 249.6A30 30 0 0 0 33.3 239.1Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="49.6" y="235.9" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">35°</text><line x1="24.0" y1="267.6" x2="192.0" y2="141.6" stroke="#0A0F1F" stroke-width="1.8"/><path d="M182.0 267.6l0.0 -10.0l10.0 -0.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><path d="M184.0 147.6l-6.0 -8.0l8.0 -6.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="14.3" y="281.3" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="199.4" y="283.3" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="203.5" y="140.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="101.7" y="16.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text x="108.0" y="283.6" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">400 m</text><text x="218.0" y="208.6" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">300 m</text></svg></figure>


Un parcours a la forme du quadrilatère $ABCD$. On donne $AB = 400$ m, $BC = 300$ m et $\widehat{CAD} = 35°$.
1. Calculer $AC$.
2. Calculer $CD$, arrondie au mètre.
3. Calculer $AD$, arrondie au mètre.
4. Quelle est la longueur d’un tour complet ? Combien de tours faut-il faire pour courir au moins $5$ km ?

::: corrige
1. $ABC$ est rectangle en $B$. D’après le théorème de Pythagore, $AC^2 = 400^2 + 300^2 = 250\,000$, donc $AC = 500$ m.
2. $ACD$ est rectangle en $C$. $\tan 35° = \dfrac{CD}{AC}$, donc $CD = 500 \times \tan 35° \approx 350$ m.
3. $\cos 35° = \dfrac{AC}{AD}$, donc $AD = \dfrac{500}{\cos 35°} \approx 610$ m.
4. $400 + 300 + 350 + 610 = 1\,660$ m environ. $5\,000 \div 1\,660 \approx 3{,}01$ : il faut $4$ tours.
:::

#### Exercice Automatismes {Brevet}
Répondre sans calculatrice. $EFG$ est rectangle en $F$, avec $EF = 8$, $FG = 6$ et $EG = 10$.
1. Calculer $\cos \widehat{FEG}$ (fraction irréductible ou nombre décimal).
2. Calculer $\tan \widehat{FEG}$.
3. $\sin \widehat{EGF}$ est-il égal à $\cos \widehat{FEG}$ ?
4. Vrai ou faux : il existe un angle aigu dont le sinus est $1{,}2$.

::: corrige
1. $\dfrac{8}{10} = 0{,}8$
2. $\dfrac{6}{8} = 0{,}75$
3. Oui : $\sin \widehat{EGF} = \dfrac{EF}{EG} = \dfrac{8}{10}$.
4. Faux : le sinus d’un angle aigu est compris entre $0$ et $1$.
:::

#### Exercice Sans calculer l’angle {Contrôle}
$x$ est la mesure d’un angle aigu tel que $\cos x = 0{,}6$.
1. Calculer la valeur exacte de $\sin x$.
2. En déduire la valeur exacte de $\tan x$.

::: corrige
1. $(\cos x)^2 + (\sin x)^2 = 1$, donc $(\sin x)^2 = 1 - 0{,}36 = 0{,}64$. Comme $\sin x$ est positif, $\sin x = 0{,}8$.
2. $\tan x = \dfrac{\sin x}{\cos x} = \dfrac{0{,}8}{0{,}6} = \dfrac{4}{3}$
:::

#### Exercice Défi
Un ballon monte à la verticale. Un observateur est à $120$ m du point de décollage. À $10$ h, il voit le ballon sous un angle de $35°$ avec le sol. Une minute plus tard, l’angle est de $50°$. De combien de mètres le ballon est-il monté en une minute ? Arrondir au mètre.

::: corrige
À $10$ h, la hauteur est $120 \times \tan 35°$. Une minute plus tard, elle est $120 \times \tan 50°$.
$120 \times \tan 50° - 120 \times \tan 35° \approx 59$ : il est monté d’environ $59$ m.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Calculer une longueur 1
$ABC$ est rectangle en $A$. Arrondir au dixième.
1. $\widehat{ABC} = 34°$ ; $BC = 9{,}3$ cm. Calculer $AC$.
2. $\widehat{ABC} = 47°$ ; $BC = 10{,}8$ cm. Calculer $AC$.
3. $\widehat{ABC} = 63°$ ; $AB = 11{,}9$ cm. Calculer $BC$.
4. $\widehat{ABC} = 57°$ ; $AB = 5{,}3$ cm. Calculer $BC$.
5. $\widehat{ABC} = 48°$ ; $AC = 12{,}1$ cm. Calculer $BC$.
6. $\widehat{ABC} = 46°$ ; $AB = 13{,}3$ cm. Calculer $BC$.

::: corrige
1. $\sin \widehat{ABC} = \dfrac{AC}{BC}$, donc $AC = 9{,}3 \times \sin 34° \approx 5{,}2$ cm.
2. $\sin \widehat{ABC} = \dfrac{AC}{BC}$, donc $AC = 10{,}8 \times \sin 47° \approx 7{,}9$ cm.
3. $\cos \widehat{ABC} = \dfrac{AB}{BC}$, donc $BC = \dfrac{11{,}9}{\cos 63°} \approx 26{,}2$ cm.
4. $\cos \widehat{ABC} = \dfrac{AB}{BC}$, donc $BC = \dfrac{5{,}3}{\cos 57°} \approx 9{,}7$ cm.
5. $\sin \widehat{ABC} = \dfrac{AC}{BC}$, donc $BC = \dfrac{12{,}1}{\sin 48°} \approx 16{,}3$ cm.
6. $\cos \widehat{ABC} = \dfrac{AB}{BC}$, donc $BC = \dfrac{13{,}3}{\cos 46°} \approx 19{,}1$ cm.
:::

#### Exercice Calculer une longueur 2
$ABC$ est rectangle en $A$. Arrondir au dixième.
1. $\widehat{ABC} = 53°$ ; $BC = 7$ cm. Calculer $AB$.
2. $\widehat{ABC} = 58°$ ; $BC = 8{,}2$ cm. Calculer $AC$.
3. $\widehat{ABC} = 49°$ ; $AC = 4{,}3$ cm. Calculer $AB$.
4. $\widehat{ABC} = 26°$ ; $BC = 8{,}8$ cm. Calculer $AC$.
5. $\widehat{ABC} = 42°$ ; $BC = 14{,}2$ cm. Calculer $AB$.
6. $\widehat{ABC} = 67°$ ; $AB = 8{,}3$ cm. Calculer $BC$.

::: corrige
1. $\cos \widehat{ABC} = \dfrac{AB}{BC}$, donc $AB = 7 \times \cos 53° \approx 4{,}2$ cm.
2. $\sin \widehat{ABC} = \dfrac{AC}{BC}$, donc $AC = 8{,}2 \times \sin 58° \approx 7{,}0$ cm.
3. $\tan \widehat{ABC} = \dfrac{AC}{AB}$, donc $AB = \dfrac{4{,}3}{\tan 49°} \approx 3{,}7$ cm.
4. $\sin \widehat{ABC} = \dfrac{AC}{BC}$, donc $AC = 8{,}8 \times \sin 26° \approx 3{,}9$ cm.
5. $\cos \widehat{ABC} = \dfrac{AB}{BC}$, donc $AB = 14{,}2 \times \cos 42° \approx 10{,}6$ cm.
6. $\cos \widehat{ABC} = \dfrac{AB}{BC}$, donc $BC = \dfrac{8{,}3}{\cos 67°} \approx 21{,}2$ cm.
:::

#### Exercice Calculer un angle
$ABC$ est rectangle en $A$. Calculer $\widehat{ABC}$, arrondi au degré.
1. $AC = 5{,}8$ cm ; $AB = 11{,}9$ cm
2. $AC = 7{,}3$ cm ; $BC = 12{,}6$ cm
3. $AC = 4$ cm ; $AB = 7{,}6$ cm
4. $AB = 6{,}9$ cm ; $BC = 10{,}6$ cm
5. $AC = 5{,}3$ cm ; $BC = 7{,}4$ cm
6. $AB = 4{,}9$ cm ; $BC = 12{,}3$ cm
7. $AC = 10{,}6$ cm ; $AB = 14{,}8$ cm
8. $AC = 4{,}1$ cm ; $AB = 12{,}5$ cm

::: corrige
1. $\tan \widehat{ABC} = \dfrac{5{,}8}{11{,}9}$, donc $\widehat{ABC} \approx 26°$.
2. $\sin \widehat{ABC} = \dfrac{7{,}3}{12{,}6}$, donc $\widehat{ABC} \approx 35°$.
3. $\tan \widehat{ABC} = \dfrac{4}{7{,}6}$, donc $\widehat{ABC} \approx 28°$.
4. $\cos \widehat{ABC} = \dfrac{6{,}9}{10{,}6}$, donc $\widehat{ABC} \approx 49°$.
5. $\sin \widehat{ABC} = \dfrac{5{,}3}{7{,}4}$, donc $\widehat{ABC} \approx 46°$.
6. $\cos \widehat{ABC} = \dfrac{4{,}9}{12{,}3}$, donc $\widehat{ABC} \approx 67°$.
7. $\tan \widehat{ABC} = \dfrac{10{,}6}{14{,}8}$, donc $\widehat{ABC} \approx 36°$.
8. $\tan \widehat{ABC} = \dfrac{4{,}1}{12{,}5}$, donc $\widehat{ABC} \approx 18°$.
:::

