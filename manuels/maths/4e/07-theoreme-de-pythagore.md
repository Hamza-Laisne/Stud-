---
titre: Racine carrée et théorème de Pythagore
niveau: 4e
matiere: maths
numero: 7
objectifs: Connaître les carrés parfaits et la racine carrée | Encadrer une racine carrée et en donner une valeur approchée | Calculer une longueur avec le théorème de Pythagore | Résoudre des problèmes concrets
---

## Le cours

### 1. Racine carrée d’un nombre positif

::: def
$a$ est un nombre positif. La **racine carrée** de $a$, notée $\sqrt{a}$, est le nombre **positif** dont le carré est égal à $a$ :
$$\left(\sqrt{a}\right)^2 = a$$
:::

::: exemple
- $\sqrt{81} = 9$, car $9^2 = 81$ et $9$ est positif.
- $\sqrt{0{,}25} = 0{,}5$, car $0{,}5^2 = 0{,}25$.
- $\sqrt{0} = 0$ et $\sqrt{1} = 1$.
:::

::: formule Les carrés parfaits à connaître

| Nombre | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ | $11$ | $12$ |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Carré | $1$ | $4$ | $9$ | $16$ | $25$ | $36$ | $49$ | $64$ | $81$ | $100$ | $121$ | $144$ |
:::

::: attention
Un nombre négatif n’a pas de racine carrée : le carré d’un nombre relatif n’est jamais négatif.
:::

::: methode Encadrer une racine carrée
On place le nombre entre deux carrés parfaits consécutifs.
:::

::: exemple
$49 < 55 < 64$, donc $7 < \sqrt{55} < 8$.
Avec la touche $\sqrt{\phantom{a}}$ de la calculatrice, on obtient $\sqrt{55} \approx 7{,}42$ au centième près.
:::

### 2. Le théorème de Pythagore

::: rappel
Dans un triangle rectangle, l’**hypoténuse** est le côté opposé à l’angle droit. C’est le côté le plus long.
:::

::: prop Théorème de Pythagore
Si un triangle est **rectangle**, alors le carré de la longueur de l’hypoténuse est égal à la **somme des carrés** des longueurs des deux autres côtés.
:::

<figure class="fig"><svg viewBox="0 0 197 151" width="197" height="151" font-family="Inter"><polygon points="30.0,121.2 30.0,30.0 166.8,121.2" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><path d="M30.0 111.2l10.0 0.0l-0.0 10.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="19.2" y="133.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="22.2" y="24.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="179.1" y="130.3" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="147.8" y="68.2" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="600">hypoténuse</text></svg></figure>


Dans le triangle $ABC$ rectangle en $A$, l’hypoténuse est $[BC]$ et $BC^2 = AB^2 + AC^2$.

### 3. Calculer une longueur

::: methode
1. On écrit que le triangle est **rectangle**, et en quel point. On nomme l’hypoténuse.
2. On écrit l’**égalité de Pythagore** avec les lettres.
3. On **remplace** par les longueurs connues.
4. On calcule le **carré** de la longueur cherchée.
5. On utilise la **racine carrée**, puis on conclut avec l’unité.
:::

::: exemple Calculer l’hypoténuse
$ABC$ est rectangle en $A$, avec $AB = 6$ cm et $AC = 8$ cm. Calculer $BC$.
Le triangle $ABC$ est rectangle en $A$. Son hypoténuse est $[BC]$.
D’après le théorème de Pythagore :
$BC^2 = AB^2 + AC^2$
$BC^2 = 6^2 + 8^2$
$BC^2 = 36 + 64 = 100$
$BC$ est une longueur, donc $BC$ est positif : $BC = \sqrt{100} = 10$.
$[BC]$ mesure $10$ cm.
:::

::: exemple Calculer un côté de l’angle droit
$EFG$ est rectangle en $F$, avec $EG = 9$ cm et $EF = 5$ cm. Calculer $FG$, au millimètre près.
Le triangle $EFG$ est rectangle en $F$. Son hypoténuse est $[EG]$.
D’après le théorème de Pythagore :
$EG^2 = EF^2 + FG^2$
$9^2 = 5^2 + FG^2$
$FG^2 = 81 - 25 = 56$
$FG = \sqrt{56} \approx 7{,}5$
$[FG]$ mesure environ $7{,}5$ cm.
:::

::: attention
- On **ajoute** les carrés pour trouver l’hypoténuse, on les **soustrait** pour trouver un côté de l’angle droit.
- $\sqrt{56}$ cm est la **valeur exacte**. $7{,}5$ cm est une **valeur approchée**.
- On vérifie toujours que l’hypoténuse est bien le plus grand côté.
:::

::: histoire
Pythagore était un savant grec du VIe siècle avant J.-C. Des tablettes d’argile montrent que les Babyloniens connaissaient déjà cette relation plus de mille ans avant lui.
:::

## Exercices

### Niveau 1 · La racine carrée

#### Exercice {Échauffement}
Calculer.
1. $\sqrt{36}$
2. $\sqrt{121}$
3. $\sqrt{0}$
4. $\left(\sqrt{7}\right)^2$
5. $\sqrt{144}$
6. $\sqrt{0{,}09}$

::: corrige
1. $6$
2. $11$
3. $0$
4. $7$
5. $12$
6. $0{,}3$
:::

#### Exercice Encadrer
Encadrer chaque nombre par deux entiers consécutifs, sans calculatrice.
1. $\sqrt{7}$
2. $\sqrt{40}$
3. $\sqrt{90}$
4. $\sqrt{130}$

::: corrige
1. $4 < 7 < 9$, donc $2 < \sqrt{7} < 3$.
2. $36 < 40 < 49$, donc $6 < \sqrt{40} < 7$.
3. $81 < 90 < 100$, donc $9 < \sqrt{90} < 10$.
4. $121 < 130 < 144$, donc $11 < \sqrt{130} < 12$.
:::

#### Exercice Avec la calculatrice
Donner une valeur approchée au centième près.
1. $\sqrt{2}$
2. $\sqrt{18}$
3. $\sqrt{75}$
4. $\sqrt{3{,}6}$

::: corrige
1. $1{,}41$
2. $4{,}24$
3. $8{,}66$
4. $1{,}90$
:::

#### Exercice Le carré
Un carré a une aire de $15$ cm².
1. Donner la longueur exacte de son côté.
2. Donner la valeur exacte de son périmètre, puis une valeur approchée au millimètre près.

::: corrige
1. Le côté mesure $\sqrt{15}$ cm.
2. Le périmètre est $4 \times \sqrt{15}$ cm, soit environ $15{,}5$ cm.
:::

### Niveau 2 · Écrire l’égalité de Pythagore

#### Exercice {Échauffement}
Pour chaque triangle, nommer l’hypoténuse et écrire l’égalité de Pythagore.
1. $MNP$ rectangle en $N$
2. $RST$ rectangle en $R$
3. $KLO$ rectangle en $O$

::: corrige
1. Hypoténuse $[MP]$ : $MP^2 = NM^2 + NP^2$
2. Hypoténuse $[ST]$ : $ST^2 = RS^2 + RT^2$
3. Hypoténuse $[KL]$ : $KL^2 = OK^2 + OL^2$
:::

#### Exercice Calculer l’hypoténuse
Calculer la longueur de l’hypoténuse. Arrondir au millimètre si nécessaire.
1. $ABC$ rectangle en $A$ : $AB = 5$ cm et $AC = 12$ cm
2. $DEF$ rectangle en $E$ : $ED = 7$ cm et $EF = 4$ cm
3. $GHI$ rectangle en $I$ : $IG = 1{,}5$ cm et $IH = 2$ cm

::: corrige
1. $BC^2 = 5^2 + 12^2 = 25 + 144 = 169$, donc $BC = \sqrt{169} = 13$ cm.
2. $DF^2 = 7^2 + 4^2 = 49 + 16 = 65$, donc $DF = \sqrt{65} \approx 8{,}1$ cm.
3. $GH^2 = 1{,}5^2 + 2^2 = 2{,}25 + 4 = 6{,}25$, donc $GH = \sqrt{6{,}25} = 2{,}5$ cm.
:::

#### Exercice Calculer un côté de l’angle droit
Calculer la longueur manquante. Arrondir au millimètre si nécessaire.
1. $ABC$ rectangle en $A$ : $BC = 17$ cm et $AB = 8$ cm
2. $DEF$ rectangle en $D$ : $EF = 10$ cm et $DE = 7$ cm
3. $JKL$ rectangle en $K$ : $JL = 6{,}5$ cm et $KL = 6$ cm

::: corrige
1. $AC^2 = 17^2 - 8^2 = 289 - 64 = 225$, donc $AC = \sqrt{225} = 15$ cm.
2. $DF^2 = 10^2 - 7^2 = 100 - 49 = 51$, donc $DF = \sqrt{51} \approx 7{,}1$ cm.
3. $JK^2 = 6{,}5^2 - 6^2 = 42{,}25 - 36 = 6{,}25$, donc $JK = \sqrt{6{,}25} = 2{,}5$ cm.
:::

#### Exercice Trouver l’erreur
$RST$ est rectangle en $S$, avec $RT = 10$ cm et $RS = 6$ cm. Paul écrit : « $ST^2 = 10^2 + 6^2 = 136$, donc $ST \approx 11{,}7$ cm. »
1. Comment peut-on voir, sans refaire le calcul, que son résultat est faux ?
2. Corriger son calcul.

::: corrige
1. L’hypoténuse est $[RT]$ : c’est le plus long côté. $ST$ ne peut pas être supérieur à $10$ cm.
2. $RT^2 = SR^2 + ST^2$, donc $ST^2 = 10^2 - 6^2 = 100 - 36 = 64$ et $ST = \sqrt{64} = 8$ cm.
:::

### Niveau 3 · Dans des figures

#### Exercice La diagonale {Échauffement}
Un rectangle $ABCD$ a pour longueur $AB = 12$ cm et pour largeur $BC = 9$ cm. Calculer la longueur de sa diagonale $[AC]$.

::: corrige
$ABCD$ est un rectangle, donc le triangle $ABC$ est rectangle en $B$. D’après le théorème de Pythagore :
$AC^2 = AB^2 + BC^2 = 12^2 + 9^2 = 144 + 81 = 225$
$AC = \sqrt{225} = 15$. La diagonale mesure $15$ cm.
:::

#### Exercice Le triangle isocèle
$ABC$ est un triangle isocèle en $A$, avec $AB = AC = 13$ cm et $BC = 10$ cm. $H$ est le pied de la hauteur issue de $A$.

<figure class="fig"><svg viewBox="0 0 208 163" width="208" height="163" font-family="Inter"><polygon points="104.0,24.0 24.0,139.2 184.0,139.2" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><line x1="104.0" y1="24.0" x2="104.0" y2="139.2" stroke="#2F5BFF" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M104.0 129.2l10.0 0.0l-0.0 10.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="104.0" y="16.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="11.8" y="148.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="196.2" y="148.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="104.0" y="160.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text><text x="43.2" y="76.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">13 cm</text></svg></figure>


1. Pourquoi $BH = 5$ cm ?
2. Calculer $AH$.
3. En déduire l’aire du triangle $ABC$.

::: corrige
1. Dans un triangle isocèle en $A$, la hauteur issue de $A$ est aussi la médiatrice de $[BC]$. $H$ est donc le milieu de $[BC]$ et $BH = 10 \div 2 = 5$ cm.
2. $ABH$ est rectangle en $H$. D’après le théorème de Pythagore : $AB^2 = HA^2 + HB^2$.
   $AH^2 = 13^2 - 5^2 = 169 - 25 = 144$, donc $AH = 12$ cm.
3. $\dfrac{10 \times 12}{2} = 60$. L’aire est $60$ cm².
:::

#### Exercice Deux triangles
Les triangles $ABC$ et $ACD$ sont rectangles, respectivement en $B$ et en $C$.

<figure class="fig"><svg viewBox="0 0 163 246" width="163" height="246" font-family="Inter"><polygon points="24.0,211.2 120.0,211.2 120.0,139.2" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><polygon points="24.0,211.2 120.0,139.2 33.6,24.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><path d="M110.0 211.2l0.0 -10.0l10.0 -0.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><path d="M112.0 145.2l-6.0 -8.0l8.0 -6.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="16.0" y="226.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="127.5" y="226.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="134.0" y="146.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="29.5" y="16.7" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text x="72.0" y="226.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">4 cm</text><text x="139.2" y="179.2" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">3 cm</text><text x="96.0" y="73.6" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">6 cm</text></svg></figure>


1. Calculer $AC$.
2. Calculer $AD$, au millimètre près.

::: corrige
1. $ABC$ est rectangle en $B$ : $AC^2 = BA^2 + BC^2 = 4^2 + 3^2 = 25$, donc $AC = 5$ cm.
2. $ACD$ est rectangle en $C$ : $AD^2 = CA^2 + CD^2 = 5^2 + 6^2 = 61$, donc $AD = \sqrt{61} \approx 7{,}8$ cm.
:::

### Niveau 4 · Comme au contrôle

#### Exercice L’échelle {Contrôle}
Une échelle de $6{,}5$ m est posée contre un mur vertical. Son pied est à $2{,}5$ m du mur, sur un sol horizontal.

<figure class="fig"><svg viewBox="0 0 136 216" width="136" height="216" font-family="Inter"><line x1="24.0" y1="166.8" x2="75.0" y2="166.8" stroke="#0A0F1F" stroke-width="1.8"/><line x1="24.0" y1="44.4" x2="75.0" y2="166.8" stroke="#0A0F1F" stroke-width="1.8"/><line x1="75.0" y1="166.8" x2="112.4" y2="166.8" stroke="#0A0F1F" stroke-width="1.8"/><line x1="24.0" y1="166.8" x2="24.0" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M24.0 156.8l10.0 0.0l-0.0 10.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="14.0" y="183.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">M</text><text x="12.0" y="49.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text><text x="77.0" y="187.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">P</text><text x="75.0" y="99.4" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">6,5 m</text><text x="49.5" y="196.3" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">2,5 m</text></svg></figure>


1. À quelle hauteur l’échelle touche-t-elle le mur ?
2. On éloigne le pied de l’échelle de $1{,}4$ m. À quelle hauteur touche-t-elle alors le mur ?

::: corrige
1. Le mur est vertical et le sol est horizontal : $MHP$ est rectangle en $M$. D’après le théorème de Pythagore : $HP^2 = MH^2 + MP^2$, donc $MH^2 = 6{,}5^2 - 2{,}5^2 = 42{,}25 - 6{,}25 = 36$ et $MH = 6$. Elle touche le mur à $6$ m de hauteur.
2. Le pied est à $2{,}5 + 1{,}4 = 3{,}9$ m du mur. $MH^2 = 6{,}5^2 - 3{,}9^2 = 42{,}25 - 15{,}21 = 27{,}04$ et $MH = \sqrt{27{,}04} = 5{,}2$. Elle touche le mur à $5{,}2$ m de hauteur.
:::

#### Exercice La télévision {Contrôle}
La taille d’un écran est la longueur de sa diagonale, en pouces. Un pouce mesure $2{,}54$ cm. Un écran rectangulaire mesure $122$ cm de long et $68{,}5$ cm de large.
1. Calculer la longueur de sa diagonale, au centimètre près.
2. Quelle est la taille de cet écran, arrondie au pouce ?

::: corrige
1. Un angle du rectangle est droit : le carré de la diagonale est $122^2 + 68{,}5^2 = 14\,884 + 4\,692{,}25 = 19\,576{,}25$. $\sqrt{19\,576{,}25} \approx 140$. La diagonale mesure environ $140$ cm.
2. $140 \div 2{,}54 \approx 55$. C’est un écran de $55$ pouces.
:::

#### Exercice Le raccourci {Contrôle}
Un parc rectangulaire mesure $240$ m sur $180$ m. Nadia va d’un coin au coin opposé en longeant deux côtés. Karim traverse le parc en ligne droite.
1. Quelle distance chacun parcourt-il ?
2. Ils marchent tous les deux à la vitesse de $1{,}5$ m/s. Combien de temps Karim gagne-t-il ?

::: corrige
1. Nadia parcourt $240 + 180 = 420$ m. Pour Karim, le trajet est l’hypoténuse d’un triangle rectangle : $240^2 + 180^2 = 57\,600 + 32\,400 = 90\,000$ et $\sqrt{90\,000} = 300$. Il parcourt $300$ m.
2. L’écart est $420 - 300 = 120$ m, et $120 \div 1{,}5 = 80$. Karim gagne $80$ s, soit $1$ min $20$ s.
:::

#### Exercice Défi
Un carton a la forme d’un pavé droit de $40$ cm sur $30$ cm, de hauteur $12$ cm. Peut-on y ranger une baguette rigide et très fine de $51$ cm ?

::: corrige
- Diagonale du fond : $40^2 + 30^2 = 2\,500$, donc elle mesure $50$ cm.
- Cette diagonale et une arête verticale forment un angle droit. La grande diagonale du carton vérifie : $50^2 + 12^2 = 2\,500 + 144 = 2\,644$ et $\sqrt{2\,644} \approx 51{,}4$.

La grande diagonale mesure environ $51{,}4$ cm, soit plus de $51$ cm : **oui**, on peut ranger la baguette.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Calculs de longueurs 1
Calculer la longueur demandée.
1. Triangle $DFM$ rectangle en $D$, $FM = 6$ cm et $DF = 5$ cm. Calculer $DM$. Arrondir au millimètre.
2. Triangle $RAB$ rectangle en $R$, $AB = 20$ cm et $RA = 12$ cm. Calculer $RB$.
3. Triangle $MSE$ rectangle en $M$, $MS = 2$ cm et $ME = 7$ cm. Calculer $SE$. Arrondir au millimètre.
4. Triangle $LAR$ rectangle en $L$, $AR = 10$ cm et $LA = 4$ cm. Calculer $LR$. Arrondir au millimètre.
5. Triangle $LBC$ rectangle en $L$, $BC = 8$ cm et $LB = 2$ cm. Calculer $LC$. Arrondir au millimètre.
6. Triangle $ECT$ rectangle en $E$, $EC = 0{,}3$ cm et $ET = 0{,}4$ cm. Calculer $CT$.

::: corrige
1. $DM^2 = 6^2 - 5^2 = 11$, donc $DM = \sqrt{11} \approx 3{,}3$ cm.
2. $RB^2 = 20^2 - 12^2 = 256$, donc $RB = 16$ cm.
3. $SE^2 = 2^2 + 7^2 = 53$, donc $SE = \sqrt{53} \approx 7{,}3$ cm.
4. $LR^2 = 10^2 - 4^2 = 84$, donc $LR = \sqrt{84} \approx 9{,}2$ cm.
5. $LC^2 = 8^2 - 2^2 = 60$, donc $LC = \sqrt{60} \approx 7{,}7$ cm.
6. $CT^2 = 0{,}3^2 + 0{,}4^2 = 0{,}25$, donc $CT = 0{,}5$ cm.
:::

#### Exercice Calculs de longueurs 2
Calculer la longueur demandée.
1. Triangle $RAS$ rectangle en $R$, $AS = 43{,}5$ cm et $RA = 30$ cm. Calculer $RS$.
2. Triangle $LBD$ rectangle en $L$, $BD = 12$ cm et $LB = 7$ cm. Calculer $LD$. Arrondir au millimètre.
3. Triangle $MBD$ rectangle en $M$, $MB = 4$ cm et $MD = 10$ cm. Calculer $BD$. Arrondir au millimètre.
4. Triangle $EKF$ rectangle en $E$, $KF = 3$ cm et $EK = 2$ cm. Calculer $EF$. Arrondir au millimètre.
5. Triangle $DRE$ rectangle en $D$, $DR = 10{,}5$ cm et $DE = 36$ cm. Calculer $RE$.
6. Triangle $LFB$ rectangle en $L$, $FB = 11$ cm et $LF = 6$ cm. Calculer $LB$. Arrondir au millimètre.

::: corrige
1. $RS^2 = 43{,}5^2 - 30^2 = 992{,}25$, donc $RS = 31{,}5$ cm.
2. $LD^2 = 12^2 - 7^2 = 95$, donc $LD = \sqrt{95} \approx 9{,}7$ cm.
3. $BD^2 = 4^2 + 10^2 = 116$, donc $BD = \sqrt{116} \approx 10{,}8$ cm.
4. $EF^2 = 3^2 - 2^2 = 5$, donc $EF = \sqrt{5} \approx 2{,}2$ cm.
5. $RE^2 = 10{,}5^2 + 36^2 = 1\,406{,}25$, donc $RE = 37{,}5$ cm.
6. $LB^2 = 11^2 - 6^2 = 85$, donc $LB = \sqrt{85} \approx 9{,}2$ cm.
:::

#### Exercice Calculs de longueurs 3
Calculer la longueur demandée.
1. Triangle $EFL$ rectangle en $E$, $EF = 9$ cm et $EL = 12$ cm. Calculer $FL$.
2. Triangle $BLM$ rectangle en $B$, $LM = 0{,}5$ cm et $BL = 0{,}3$ cm. Calculer $BM$.
3. Triangle $DBT$ rectangle en $D$, $BT = 8$ cm et $DB = 7$ cm. Calculer $DT$. Arrondir au millimètre.
4. Triangle $ERK$ rectangle en $E$, $ER = 16$ cm et $EK = 30$ cm. Calculer $RK$.
5. Triangle $KDM$ rectangle en $K$, $DM = 12$ cm et $KD = 5$ cm. Calculer $KM$. Arrondir au millimètre.
6. Triangle $ELA$ rectangle en $E$, $LA = 8{,}5$ cm et $EL = 4$ cm. Calculer $EA$.

::: corrige
1. $FL^2 = 9^2 + 12^2 = 225$, donc $FL = 15$ cm.
2. $BM^2 = 0{,}5^2 - 0{,}3^2 = 0{,}16$, donc $BM = 0{,}4$ cm.
3. $DT^2 = 8^2 - 7^2 = 15$, donc $DT = \sqrt{15} \approx 3{,}9$ cm.
4. $RK^2 = 16^2 + 30^2 = 1\,156$, donc $RK = 34$ cm.
5. $KM^2 = 12^2 - 5^2 = 119$, donc $KM = \sqrt{119} \approx 10{,}9$ cm.
6. $EA^2 = 8{,}5^2 - 4^2 = 56{,}25$, donc $EA = 7{,}5$ cm.
:::

#### Exercice Calculs de longueurs 4
Calculer la longueur demandée.
1. Triangle $CSM$ rectangle en $C$, $SM = 12{,}5$ cm et $CS = 3{,}5$ cm. Calculer $CM$.
2. Triangle $KMF$ rectangle en $K$, $KM = 7$ cm et $KF = 9$ cm. Calculer $MF$. Arrondir au millimètre.
3. Triangle $ATR$ rectangle en $A$, $TR = 9$ cm et $AT = 2$ cm. Calculer $AR$. Arrondir au millimètre.
4. Triangle $SBL$ rectangle en $S$, $SB = 12$ cm et $SL = 11$ cm. Calculer $BL$. Arrondir au millimètre.
5. Triangle $TCK$ rectangle en $T$, $CK = 6$ cm et $TC = 4$ cm. Calculer $TK$. Arrondir au millimètre.
6. Triangle $SFR$ rectangle en $S$, $SF = 6$ cm et $SR = 4$ cm. Calculer $FR$. Arrondir au millimètre.

::: corrige
1. $CM^2 = 12{,}5^2 - 3{,}5^2 = 144$, donc $CM = 12$ cm.
2. $MF^2 = 7^2 + 9^2 = 130$, donc $MF = \sqrt{130} \approx 11{,}4$ cm.
3. $AR^2 = 9^2 - 2^2 = 77$, donc $AR = \sqrt{77} \approx 8{,}8$ cm.
4. $BL^2 = 12^2 + 11^2 = 265$, donc $BL = \sqrt{265} \approx 16{,}3$ cm.
5. $TK^2 = 6^2 - 4^2 = 20$, donc $TK = \sqrt{20} \approx 4{,}5$ cm.
6. $FR^2 = 6^2 + 4^2 = 52$, donc $FR = \sqrt{52} \approx 7{,}2$ cm.
:::

#### Exercice Calculs de longueurs 5
Calculer la longueur demandée.
1. Triangle $TRK$ rectangle en $T$, $TR = 0{,}8$ cm et $TK = 1{,}5$ cm. Calculer $RK$.
2. Triangle $KCM$ rectangle en $K$, $KC = 8$ cm et $KM = 2$ cm. Calculer $CM$. Arrondir au millimètre.
3. Triangle $SRL$ rectangle en $S$, $RL = 11$ cm et $SR = 2$ cm. Calculer $SL$. Arrondir au millimètre.
4. Triangle $EFA$ rectangle en $E$, $EF = 11$ cm et $EA = 8$ cm. Calculer $FA$. Arrondir au millimètre.
5. Triangle $MAE$ rectangle en $M$, $MA = 0{,}7$ cm et $ME = 2{,}4$ cm. Calculer $AE$.
6. Triangle $BTL$ rectangle en $B$, $TL = 4$ cm et $BT = 3$ cm. Calculer $BL$. Arrondir au millimètre.

::: corrige
1. $RK^2 = 0{,}8^2 + 1{,}5^2 = 2{,}89$, donc $RK = 1{,}7$ cm.
2. $CM^2 = 8^2 + 2^2 = 68$, donc $CM = \sqrt{68} \approx 8{,}2$ cm.
3. $SL^2 = 11^2 - 2^2 = 117$, donc $SL = \sqrt{117} \approx 10{,}8$ cm.
4. $FA^2 = 11^2 + 8^2 = 185$, donc $FA = \sqrt{185} \approx 13{,}6$ cm.
5. $AE^2 = 0{,}7^2 + 2{,}4^2 = 6{,}25$, donc $AE = 2{,}5$ cm.
6. $BL^2 = 4^2 - 3^2 = 7$, donc $BL = \sqrt{7} \approx 2{,}6$ cm.
:::
