---
titre: Triangles semblables
niveau: 3e
matiere: maths
numero: 10
objectifs: Reconnaître des triangles semblables | Démontrer que deux triangles sont semblables | Calculer une longueur dans des triangles semblables
---

## Le cours

### 1. Définition

::: def
Deux triangles sont **semblables** quand leurs angles sont deux à deux égaux. Ils ont la même forme, mais pas forcément la même taille.
:::

<figure class="fig"><svg viewBox="0 0 422 169" width="422" height="169" font-family="Inter"><polygon points="24.0,133.1 156.0,133.1 73.5,60.4" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><polygon points="200.0,133.1 398.0,133.1 274.2,24.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><path d="M24.0 133.1L44.0 133.1A20 20 0 0 0 35.2 116.6Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><path d="M200.0 133.1L220.0 133.1A20 20 0 0 0 211.2 116.6Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><path d="M156.0 133.1L136.0 133.1A20 20 0 0 1 141.0 119.9Z" fill="#FFC531" fill-opacity=".28" stroke="#FFC531" stroke-width="1.4"/><path d="M398.0 133.1L378.0 133.1A20 20 0 0 1 383.0 119.9Z" fill="#FFC531" fill-opacity=".28" stroke="#FFC531" stroke-width="1.4"/><path d="M73.5 60.4L65.1 72.8A15 15 0 0 0 84.8 70.3Z" fill="#17C39A" fill-opacity=".28" stroke="#17C39A" stroke-width="1.4"/><path d="M274.2 24.0L265.8 36.4A15 15 0 0 0 285.5 33.9Z" fill="#17C39A" fill-opacity=".28" stroke="#17C39A" stroke-width="1.4"/><text x="13.0" y="144.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="167.0" y="144.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="73.5" y="52.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="189.0" y="144.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text x="409.0" y="144.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text><text x="274.2" y="16.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">F</text><text x="90.0" y="149.1" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">6 cm</text><text x="30.4" y="88.3" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">4 cm</text><text x="128.3" y="85.4" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">5 cm</text><text x="299.0" y="149.1" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">9 cm</text><text x="218.8" y="70.1" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">6 cm</text><text x="352.9" y="63.6" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">7,5 cm</text></svg></figure>


::: def Vocabulaire
- Deux angles égaux sont dits **homologues**. Leurs sommets sont homologues.
- Les côtés opposés à des angles homologues sont des **côtés homologues**.

Sur la figure, $A$ et $D$ sont homologues, et les côtés $[BC]$ et $[EF]$ aussi.
:::

::: astuce Deux angles suffisent
La somme des angles d’un triangle est $180°$. Si deux angles d’un triangle sont égaux à deux angles d’un autre triangle, les troisièmes angles sont aussi égaux : les triangles sont semblables.
:::

### 2. Angles égaux, longueurs proportionnelles

::: prop
Si deux triangles sont **semblables**, alors les longueurs de leurs côtés homologues sont **proportionnelles**.
Réciproquement, si les longueurs des côtés de deux triangles sont proportionnelles, alors ces triangles sont semblables.
:::

::: exemple
Les triangles $ABC$ et $DEF$ de la figure sont semblables :
$$\dfrac{DE}{AB} = \dfrac{DF}{AC} = \dfrac{EF}{BC} = \dfrac{9}{6} = \dfrac{6}{4} = \dfrac{7{,}5}{5} = 1{,}5$$
$DEF$ est un **agrandissement** de $ABC$, de rapport $1{,}5$.
:::

::: attention Égaux ou semblables ?
Des triangles **égaux** ont des côtés de mêmes longueurs. Des triangles égaux sont toujours semblables, avec un rapport de $1$. Mais des triangles semblables ne sont pas toujours égaux.
:::

### 3. Méthodes

::: methode Démontrer que deux triangles sont semblables
- **Avec les angles** : on montre que deux angles de l’un sont égaux à deux angles de l’autre.
- **Avec les longueurs** : on range les côtés de chaque triangle dans l’ordre croissant et on compare les trois rapports.
:::

::: methode Calculer une longueur
1. On écrit les sommets homologues les uns sous les autres.
2. On écrit les rapports égaux.
3. On calcule la quatrième proportionnelle.
:::

::: exemple
$ABC$ et $RST$ sont semblables, avec $\widehat{A} = \widehat{R}$, $\widehat{B} = \widehat{S}$ et $\widehat{C} = \widehat{T}$.
$AB = 4$ cm, $BC = 7$ cm et $RS = 6$ cm. On cherche $ST$.

| Triangle $ABC$ | $AB$ | $BC$ | $AC$ |
|:-:|:-:|:-:|:-:|
| Triangle $RST$ | $RS$ | $ST$ | $RT$ |

$\dfrac{RS}{AB} = \dfrac{ST}{BC}$, donc $\dfrac{6}{4} = \dfrac{ST}{7}$ et $ST = \dfrac{7 \times 6}{4} = 10{,}5$ cm.
:::

::: rappel Lien avec Thalès
Dans une configuration de Thalès, les triangles $AMN$ et $ABC$ sont semblables.
:::

## Exercices

### Niveau 1 · Reconnaître

#### Exercice {Échauffement}
$ABC$ et $EFG$ sont deux triangles. $\widehat{A} = 48°$, $\widehat{B} = 75°$, $\widehat{E} = 57°$ et $\widehat{F} = 48°$.
1. Calculer $\widehat{C}$ et $\widehat{G}$.
2. Les triangles sont-ils semblables ? Si oui, donner les sommets homologues.

::: corrige
1. $\widehat{C} = 180 - 48 - 75 = 57°$ et $\widehat{G} = 180 - 57 - 48 = 75°$.
2. Oui : leurs angles sont deux à deux égaux. $A$ et $F$, $B$ et $G$, $C$ et $E$ sont homologues.
:::

#### Exercice Avec les longueurs
Les triangles sont-ils semblables ?
1. Côtés $4$ cm, $5$ cm, $8$ cm et côtés $12$ cm, $6$ cm, $7{,}5$ cm.
2. Côtés $3$ cm, $5$ cm, $6$ cm et côtés $9$ cm, $15$ cm, $17$ cm.

::: corrige
1. On range : $\dfrac{6}{4} = 1{,}5$ ; $\dfrac{7{,}5}{5} = 1{,}5$ ; $\dfrac{12}{8} = 1{,}5$. Les longueurs sont proportionnelles : les triangles sont semblables.
2. $\dfrac{9}{3} = 3$ ; $\dfrac{15}{5} = 3$ ; $\dfrac{17}{6} \approx 2{,}83$. Les longueurs ne sont pas proportionnelles : les triangles ne sont pas semblables.
:::

#### Exercice Côtés homologues
Les triangles $LMN$ et $PQR$ sont semblables. $\widehat{L} = \widehat{Q}$ et $\widehat{M} = \widehat{R}$.
1. Quel est le sommet homologue de $N$ ?
2. Quel est le côté homologue de $[LM]$ ? de $[MN]$ ? de $[LN]$ ?
3. Compléter : $\dfrac{QR}{LM} = \dfrac{\dots}{MN} = \dfrac{\dots}{LN}$

::: corrige
1. $P$.
2. $[QR]$ est homologue à $[LM]$, $[RP]$ à $[MN]$ et $[QP]$ à $[LN]$.
3. $\dfrac{QR}{LM} = \dfrac{RP}{MN} = \dfrac{QP}{LN}$
:::

#### Exercice Toujours semblables ?
Vrai ou faux ? Justifier.
1. Deux triangles équilatéraux sont toujours semblables.
2. Deux triangles rectangles sont toujours semblables.
3. Deux triangles rectangles isocèles sont toujours semblables.
4. Deux triangles isocèles qui ont un angle de $40°$ sont toujours semblables.

::: corrige
1. Vrai : tous leurs angles mesurent $60°$.
2. Faux : par exemple, des angles de $90°$, $30°$, $60°$ et de $90°$, $45°$, $45°$.
3. Vrai : leurs angles mesurent $90°$, $45°$ et $45°$.
4. Faux : les angles peuvent être $40°$, $40°$, $100°$ ou bien $40°$, $70°$, $70°$.
:::

### Niveau 2 · Calculer des longueurs

#### Exercice Deux triangles {Échauffement}

<figure class="fig"><svg viewBox="0 0 425 192" width="425" height="192" font-family="Inter"><polygon points="24.0,156.2 232.0,156.2 106.9,24.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><polygon points="297.0,156.2 401.0,156.2 338.4,90.1" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><path d="M24.0 156.2L44.0 156.2A20 20 0 0 0 34.6 139.2Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><path d="M297.0 156.2L313.0 156.2A16 16 0 0 0 305.5 142.6Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><path d="M232.0 156.2L212.0 156.2A20 20 0 0 1 218.2 141.6Z" fill="#FFC531" fill-opacity=".28" stroke="#FFC531" stroke-width="1.4"/><path d="M401.0 156.2L385.0 156.2A16 16 0 0 1 390.0 144.5Z" fill="#FFC531" fill-opacity=".28" stroke="#FFC531" stroke-width="1.4"/><text x="13.0" y="167.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="243.0" y="167.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="106.9" y="16.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="286.0" y="167.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text x="412.0" y="167.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text><text x="338.4" y="82.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">F</text><text x="128.0" y="172.2" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">8 cm</text><text x="184.8" y="79.5" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">7 cm</text><text x="349.0" y="172.2" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">4 cm</text><text x="298.8" y="115.3" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">3 cm</text></svg></figure>


Les angles marqués de la même couleur sont égaux.
1. Justifier que les triangles sont semblables.
2. Calculer $EF$ et $AC$.

::: corrige
1. Deux angles de $ABC$ sont égaux à deux angles de $DEF$ : les triangles sont semblables.
2. $A$ et $D$, $B$ et $E$, $C$ et $F$ sont homologues. $\dfrac{DE}{AB} = \dfrac{EF}{BC} = \dfrac{DF}{AC}$, soit $\dfrac{4}{8} = \dfrac{EF}{7} = \dfrac{3}{AC}$.

   $EF = 7 \times \dfrac{4}{8} = 3{,}5$ cm et $AC = 3 \times \dfrac{8}{4} = 6$ cm.
:::

#### Exercice Agrandissement
Un triangle a pour côtés $6$ cm, $8$ cm et $11$ cm. Un triangle semblable a pour périmètre $75$ cm.
1. Calculer le périmètre du premier triangle, puis le rapport d’agrandissement.
2. Calculer les longueurs des côtés du second triangle.

::: corrige
1. $6 + 8 + 11 = 25$ cm. Le rapport est $\dfrac{75}{25} = 3$.
2. $18$ cm, $24$ cm et $33$ cm.
:::

#### Exercice L’ombre de l’arbre
Au même moment, un bâton vertical de $1{,}50$ m a une ombre de $2$ m, et un arbre a une ombre de $14$ m.

<figure class="fig"><svg viewBox="0 0 398 196" width="398" height="196" font-family="Inter"><line x1="35.6" y1="24.0" x2="35.6" y2="160.5" stroke="#0A0F1F" stroke-width="1.8"/><line x1="35.6" y1="160.5" x2="217.6" y2="160.5" stroke="#0A0F1F" stroke-width="1.8"/><line x1="35.6" y1="24.0" x2="217.6" y2="160.5" stroke="#0A0F1F" stroke-width="1.8"/><line x1="321.6" y1="121.5" x2="321.6" y2="160.5" stroke="#0A0F1F" stroke-width="1.8"/><line x1="321.6" y1="160.5" x2="373.6" y2="160.5" stroke="#0A0F1F" stroke-width="1.8"/><line x1="321.6" y1="121.5" x2="373.6" y2="160.5" stroke="#0A0F1F" stroke-width="1.8"/><path d="M35.6 150.5l10.0 0.0l-0.0 10.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><path d="M321.6 150.5l10.0 0.0l-0.0 10.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="35.6" y="16.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="27.6" y="178.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="225.6" y="178.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="321.6" y="113.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text x="313.6" y="178.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text><text x="381.6" y="178.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">F</text><text x="126.6" y="176.5" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">14 m</text><text x="347.6" y="176.5" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">2 m</text><text x="292.0" y="145.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">1,50 m</text><text x="24.0" y="96.2" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">?</text></svg></figure>


1. Les rayons du soleil sont parallèles. Justifier que les triangles $ABC$ et $DEF$ sont semblables.
2. Calculer la hauteur de l’arbre.

::: corrige
1. L’arbre et le bâton sont verticaux : $\widehat{B} = \widehat{E} = 90°$. Les rayons du soleil sont parallèles, donc ils font le même angle avec le sol : $\widehat{C} = \widehat{F}$. Les triangles ont deux angles égaux : ils sont semblables.
2. $\dfrac{AB}{DE} = \dfrac{BC}{EF}$, soit $\dfrac{AB}{1{,}5} = \dfrac{14}{2} = 7$. Donc $AB = 1{,}5 \times 7 = 10{,}5$ : l’arbre mesure $10{,}5$ m.
:::

### Niveau 3 · Démontrer

#### Exercice La hauteur du triangle rectangle {Échauffement}
$ABC$ est rectangle en $A$. $H$ est le pied de la hauteur issue de $A$.

<figure class="fig"><svg viewBox="0 0 348 192" width="348" height="192" font-family="Inter"><polygon points="132.0,24.0 24.0,168.0 324.0,168.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><line x1="132.0" y1="24.0" x2="132.0" y2="168.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M126.0 32.0l8.0 6.0l6.0 -8.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><path d="M132.0 158.0l10.0 0.0l-0.0 10.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="11.5" y="176.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="336.7" y="175.7" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="129.5" y="16.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="132.0" y="187.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text></svg></figure>


1. Montrer que les triangles $ABC$ et $HBA$ sont semblables.
2. On donne $AB = 6$ cm et $BC = 10$ cm. Calculer $BH$.

::: corrige
1. $\widehat{BAC} = \widehat{BHA} = 90°$ et l’angle $\widehat{B}$ est commun aux deux triangles. Ils ont deux angles égaux : ils sont semblables.
2. Les sommets homologues sont $A$ et $H$, $B$ et $B$, $C$ et $A$. Donc $\dfrac{BH}{BA} = \dfrac{BA}{BC}$, soit $\dfrac{BH}{6} = \dfrac{6}{10}$ et $BH = 3{,}6$ cm.
:::

#### Exercice Dans un parallélogramme
$ABCD$ est un parallélogramme. $E$ est un point de $[DC]$. La droite $(AE)$ coupe $(BC)$ en $F$.

<figure class="fig"><svg viewBox="0 0 386 237" width="386" height="237" font-family="Inter"><polygon points="24.0,213.0 294.0,213.0 339.0,87.0 69.0,87.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><line x1="24.0" y1="213.0" x2="361.5" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="339.0" y1="87.0" x2="361.5" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><text x="12.0" y="224.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="306.0" y="224.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="353.0" y="94.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="59.0" y="82.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text x="245.0" y="79.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text><text x="371.5" y="21.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">F</text></svg></figure>


1. Montrer que les triangles $ADE$ et $FCE$ sont semblables.
2. On donne $DE = 6$ cm, $EC = 3$ cm et $AD = 5$ cm. Calculer $CF$.

::: corrige
1. $\widehat{AED}$ et $\widehat{FEC}$ sont opposés par le sommet : ils sont égaux. $(AD) \mathrel{//} (BC)$, donc les angles alternes-internes $\widehat{ADE}$ et $\widehat{FCE}$ sont égaux. Les triangles ont deux angles égaux : ils sont semblables.
2. $\dfrac{CF}{DA} = \dfrac{CE}{DE}$, soit $\dfrac{CF}{5} = \dfrac{3}{6}$. Donc $CF = 2{,}5$ cm.
:::

#### Exercice Sans parallèles
$ABC$ est un triangle avec $AB = 9$ cm, $AC = 12$ cm et $BC = 10{,}5$ cm. $M$ est un point de $[AB]$ et $N$ un point de $[AC]$, avec $AM = 8$ cm, $AN = 6$ cm et $MN = 7$ cm.
1. Montrer que les triangles $AMN$ et $ACB$ sont semblables.
2. Quels sont les angles égaux ?
3. Les droites $(MN)$ et $(BC)$ sont-elles parallèles ?

::: corrige
1. On range les côtés : $\dfrac{AN}{AB} = \dfrac{6}{9} = \dfrac{2}{3}$ ; $\dfrac{MN}{BC} = \dfrac{7}{10{,}5} = \dfrac{2}{3}$ ; $\dfrac{AM}{AC} = \dfrac{8}{12} = \dfrac{2}{3}$. Les longueurs sont proportionnelles : les triangles sont semblables.
2. $\widehat{A}$ est commun, $\widehat{AMN} = \widehat{ACB}$ et $\widehat{ANM} = \widehat{ABC}$.
3. $\dfrac{AM}{AB} = \dfrac{8}{9}$ et $\dfrac{AN}{AC} = \dfrac{1}{2}$ : les rapports sont différents. Les droites ne sont pas parallèles.
:::

### Niveau 4 · Comme au brevet

#### Exercice Le miroir {Brevet}
Léo mesure la hauteur d’un mur avec un petit miroir posé au sol en $M$. Il recule jusqu’à voir le haut du mur dans le miroir.

<figure class="fig"><svg viewBox="0 0 370 241" width="370" height="241" font-family="Inter"><path d="M107.6 205.4L92.0 192.9A20 20 0 0 0 87.6 205.4Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><path d="M107.6 205.4L123.2 192.9A20 20 0 0 1 127.6 205.4Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><line x1="57.2" y1="165.1" x2="57.2" y2="205.4" stroke="#0A0F1F" stroke-width="1.8"/><line x1="57.2" y1="205.4" x2="334.4" y2="205.4" stroke="#0A0F1F" stroke-width="1.8"/><line x1="334.4" y1="24.0" x2="334.4" y2="205.4" stroke="#0A0F1F" stroke-width="1.8"/><line x1="57.2" y1="165.1" x2="107.6" y2="205.4" stroke="#0A0F1F" stroke-width="1.8"/><line x1="107.6" y1="205.4" x2="334.4" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M57.2 195.4l10.0 0.0l-0.0 10.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><path d="M334.4 195.4l-10.0 0.0l-0.0 10.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="47.2" y="222.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">L</text><text x="107.6" y="224.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">M</text><text x="344.4" y="222.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="57.2" y="157.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">O</text><text x="334.4" y="16.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text><text x="82.4" y="221.4" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">2 m</text><text x="221.0" y="221.4" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">9 m</text><text x="27.6" y="189.3" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">1,60 m</text><text x="346.0" y="118.7" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">?</text></svg></figure>


Les angles $\widehat{OML}$ et $\widehat{HMB}$ sont égaux. On donne $OL = 1{,}60$ m, $LM = 2$ m et $MB = 9$ m.
1. Montrer que les triangles $OLM$ et $HBM$ sont semblables.
2. Calculer la hauteur $HB$ du mur.

::: corrige
1. $\widehat{OLM} = \widehat{HBM} = 90°$ et $\widehat{OML} = \widehat{HMB}$. Les triangles ont deux angles égaux : ils sont semblables.
2. $\dfrac{HB}{OL} = \dfrac{MB}{ML}$, soit $\dfrac{HB}{1{,}6} = \dfrac{9}{2}$. Donc $HB = 1{,}6 \times 4{,}5 = 7{,}2$ : le mur mesure $7{,}20$ m.
:::

#### Exercice Trois outils {Brevet}
$ABC$ est un triangle avec $AB = 5$ cm, $AC = 12$ cm et $BC = 13$ cm. $D$ est un point de $[AC]$ tel que $CD = 6{,}5$ cm. La perpendiculaire à $(BC)$ passant par $D$ coupe $[BC]$ en $E$.

<figure class="fig"><svg viewBox="0 0 408 198" width="408" height="198" font-family="Inter"><polygon points="24.0,174.0 24.0,24.0 384.0,174.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><line x1="189.0" y1="174.0" x2="217.8" y2="104.8" stroke="#0A0F1F" stroke-width="1.8"/><path d="M24.0 164.0l10.0 0.0l-0.0 10.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><path d="M214.0 114.0l9.2 3.8l3.8 -9.2" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="13.0" y="187.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="13.5" y="21.3" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="396.7" y="181.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="189.0" y="193.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text x="221.8" y="96.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text></svg></figure>


1. Montrer que le triangle $ABC$ est rectangle en $A$.
2. Montrer que les triangles $ABC$ et $EDC$ sont semblables.
3. Calculer $DE$ et $CE$.

::: corrige
1. $BC^2 = 169$ et $AB^2 + AC^2 = 25 + 144 = 169$. D’après la réciproque du théorème de Pythagore, $ABC$ est rectangle en $A$.
2. $\widehat{BAC} = \widehat{DEC} = 90°$ et l’angle $\widehat{C}$ est commun. Les triangles ont deux angles égaux : ils sont semblables.
3. $\dfrac{DE}{AB} = \dfrac{CE}{CA} = \dfrac{CD}{CB} = \dfrac{6{,}5}{13} = 0{,}5$.
   $DE = 5 \times 0{,}5 = 2{,}5$ cm et $CE = 12 \times 0{,}5 = 6$ cm.
:::

#### Exercice Trouver l’erreur {Contrôle}
$ABC$ et $DEF$ sont semblables, avec $\widehat{A} = \widehat{E}$, $\widehat{B} = \widehat{D}$ et $\widehat{C} = \widehat{F}$. $AB = 6$ cm, $BC = 9$ cm et $DE = 4$ cm.

Manon écrit : « $\dfrac{DE}{AB} = \dfrac{EF}{BC}$, donc $EF = 6$ cm. » Expliquer son erreur. Quelle longueur a-t-elle en fait calculée ?

::: corrige
$B$ est homologue à $D$, et $C$ à $F$. Le côté homologue à $[BC]$ est donc $[DF]$, et non $[EF]$.

$\dfrac{DE}{AB} = \dfrac{DF}{BC}$, soit $\dfrac{4}{6} = \dfrac{DF}{9}$ : elle a calculé $DF = 6$ cm.
:::

#### Exercice Défi
Avec la figure de l’exercice « La hauteur du triangle rectangle », montrer que $AH^2 = BH \times CH$.

::: corrige
$\widehat{HBA} + \widehat{HAB} = 90°$ dans le triangle $HBA$, et $\widehat{HAC} + \widehat{HAB} = 90°$ car $\widehat{BAC} = 90°$. Donc $\widehat{HBA} = \widehat{HAC}$.

De plus $\widehat{BHA} = \widehat{AHC} = 90°$. Les triangles $HBA$ et $HAC$ ont deux angles égaux : ils sont semblables.

$\dfrac{HA}{HC} = \dfrac{HB}{HA}$, donc $HA \times HA = HB \times HC$ : $AH^2 = BH \times CH$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Avec les trois côtés
Les deux triangles dont on donne les longueurs des côtés (en cm) sont-ils semblables ?
1. $6$ ; $7$ ; $8$ et $24{,}5$ ; $28$ ; $20$
2. $4$ ; $6$ ; $8$ et $10$ ; $20$ ; $16$
3. $4$ ; $6$ ; $3$ et $12$ ; $9$ ; $18$
4. $6$ ; $8$ ; $3$ et $9$ ; $4{,}5$ ; $12$
5. $8$ ; $9$ ; $6$ et $12$ ; $9$ ; $14{,}5$
6. $5$ ; $6$ ; $7$ et $12$ ; $10$ ; $14$

::: corrige
1. $\dfrac{20}{6} \approx 3{,}33$ ; $\dfrac{24{,}5}{7} = 3{,}5$ ; $\dfrac{28}{8} = 3{,}5$ : non semblables.
2. $\dfrac{10}{4} = 2{,}5$ ; $\dfrac{16}{6} \approx 2{,}67$ ; $\dfrac{20}{8} = 2{,}5$ : non semblables.
3. $\dfrac{9}{3} = 3$ ; $\dfrac{12}{4} = 3$ ; $\dfrac{18}{6} = 3$ : semblables.
4. $\dfrac{4{,}5}{3} = 1{,}5$ ; $\dfrac{9}{6} = 1{,}5$ ; $\dfrac{12}{8} = 1{,}5$ : semblables.
5. $\dfrac{9}{6} = 1{,}5$ ; $\dfrac{12}{8} = 1{,}5$ ; $\dfrac{14{,}5}{9} \approx 1{,}61$ : non semblables.
6. $\dfrac{10}{5} = 2$ ; $\dfrac{12}{6} = 2$ ; $\dfrac{14}{7} = 2$ : semblables.
:::

#### Exercice Avec les angles
On donne deux angles de chaque triangle. Les triangles sont-ils semblables ?
1. $74°$ et $73°$ ; $74°$ et $83°$
2. $76°$ et $75°$ ; $75°$ et $25°$
3. $89°$ et $33°$ ; $89°$ et $33°$
4. $43°$ et $44°$ ; $43°$ et $44°$
5. $85°$ et $60°$ ; $60°$ et $35°$
6. $51°$ et $60°$ ; $69°$ et $60°$
7. $32°$ et $76°$ ; $32°$ et $82°$
8. $25°$ et $64°$ ; $64°$ et $25°$

::: corrige
1. Troisièmes angles : $33°$ et $23°$ : non semblables.
2. Troisièmes angles : $29°$ et $80°$ : non semblables.
3. Troisièmes angles : $58°$ et $58°$ : semblables.
4. Troisièmes angles : $93°$ et $93°$ : semblables.
5. Troisièmes angles : $35°$ et $85°$ : semblables.
6. Troisièmes angles : $69°$ et $51°$ : semblables.
7. Troisièmes angles : $72°$ et $66°$ : non semblables.
8. Troisièmes angles : $91°$ et $91°$ : semblables.
:::

