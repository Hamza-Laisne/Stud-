---
titre: Théorème de Thalès
niveau: 3e
matiere: maths
numero: 9
objectifs: Calculer une longueur avec le théorème de Thalès | Utiliser la configuration « papillon » | Démontrer que deux droites sont parallèles ou non
---

## Le cours

### 1. Le théorème de Thalès

::: thm Théorème de Thalès
$(BM)$ et $(CN)$ sont deux droites sécantes en $A$.
Si $(MN) \mathrel{//} (BC)$, alors :
$$\dfrac{AM}{AB} = \dfrac{AN}{AC} = \dfrac{MN}{BC}$$
:::

<figure class="fig"><svg viewBox="0 0 436 182" width="436" height="182" font-family="Inter"><g transform="translate(0.0 0.0)"><line x1="105.6" y1="24.0" x2="24.0" y2="134.4" stroke="#0A0F1F" stroke-width="1.8"/><line x1="105.6" y1="24.0" x2="182.4" y2="134.4" stroke="#0A0F1F" stroke-width="1.8"/><line x1="24.0" y1="134.4" x2="182.4" y2="134.4" stroke="#0A0F1F" stroke-width="1.8"/><line x1="60.7" y1="84.7" x2="147.8" y2="84.7" stroke="#0A0F1F" stroke-width="1.8"/><text x="105.9" y="16.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="12.5" y="145.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="193.9" y="145.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="46.7" y="87.7" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">M</text><text x="161.8" y="87.7" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">N</text></g><text x="103.0" y="174.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">Triangles emboîtés</text><g transform="translate(256.0 1.0)"><line x1="24.0" y1="132.8" x2="132.8" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="156.0" y1="132.8" x2="53.6" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="24.0" y1="132.8" x2="156.0" y2="132.8" stroke="#0A0F1F" stroke-width="1.8"/><line x1="132.8" y1="24.0" x2="53.6" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><text x="108.0" y="67.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="14.1" y="146.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="165.7" y="146.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="140.9" y="18.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">M</text><text x="45.9" y="18.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">N</text></g><text x="346.0" y="174.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">Papillon</text></svg></figure>


::: astuce Bien écrire les rapports
- Les numérateurs sont les côtés d’un triangle ($AMN$), les dénominateurs sont les côtés de l’autre ($ABC$).
- Chaque rapport utilise deux côtés portés par des droites confondues ou parallèles.
:::

::: rappel
La première figure est celle étudiée en 4e. En 3e, on ajoute la configuration « **papillon** » : $A$ est entre $B$ et $M$, et entre $C$ et $N$.
:::

### 2. Calculer une longueur

::: methode
1. On cite les droites sécantes et les droites parallèles.
2. On écrit les trois rapports égaux.
3. On remplace par les longueurs connues.
4. On choisit deux rapports dont on connaît trois longueurs, et on calcule la quatrième.
:::

::: exemple

<figure class="fig"><svg viewBox="0 0 246 223" width="246" height="223" font-family="Inter"><line x1="24.0" y1="187.2" x2="187.2" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="222.0" y1="187.2" x2="68.4" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="24.0" y1="187.2" x2="222.0" y2="187.2" stroke="#0A0F1F" stroke-width="1.8"/><line x1="187.2" y1="24.0" x2="68.4" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><text x="142.0" y="88.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="14.1" y="200.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="231.7" y="200.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="195.3" y="18.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">M</text><text x="60.7" y="18.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">N</text><text x="60.1" y="125.3" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">5 cm</text><text x="189.5" y="125.7" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">7 cm</text><text x="123.0" y="203.2" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">6 cm</text><text x="171.5" y="73.5" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">3 cm</text></svg></figure>


Les droites $(BM)$ et $(CN)$ sont sécantes en $A$, et $(MN) \mathrel{//} (BC)$. D’après le théorème de Thalès :
$$\dfrac{AM}{AB} = \dfrac{AN}{AC} = \dfrac{MN}{BC} \quad \text{donc} \quad \dfrac{3}{5} = \dfrac{AN}{7} = \dfrac{MN}{6}$$
$AN = \dfrac{7 \times 3}{5} = 4{,}2$ cm et $MN = \dfrac{6 \times 3}{5} = 3{,}6$ cm.
:::

### 3. Des droites sont-elles parallèles ?

::: thm Réciproque du théorème de Thalès
Les points $A$, $M$, $B$ et les points $A$, $N$, $C$ sont alignés **dans le même ordre**.

Si $\dfrac{AM}{AB} = \dfrac{AN}{AC}$, alors $(MN) \mathrel{//} (BC)$.
:::

::: methode
On calcule **séparément** $\dfrac{AM}{AB}$ et $\dfrac{AN}{AC}$.
- S’ils sont égaux et si les points sont dans le même ordre, les droites sont parallèles (réciproque).
- S’ils sont différents, les droites ne sont pas parallèles (contraposée du théorème).
:::

::: exemple
Dans une configuration papillon, $AM = 2{,}4$ ; $AB = 4$ ; $AN = 3{,}6$ ; $AC = 6$ (en cm).

$\dfrac{AM}{AB} = \dfrac{2{,}4}{4} = 0{,}6$ et $\dfrac{AN}{AC} = \dfrac{3{,}6}{6} = 0{,}6$.

Les rapports sont égaux, et les points $M$, $A$, $B$ et $N$, $A$, $C$ sont alignés dans le même ordre.
D’après la réciproque du théorème de Thalès, $(MN) \mathrel{//} (BC)$.
:::

::: attention
Il ne faut pas comparer des valeurs arrondies : $\dfrac{2}{3}$ et $0{,}67$ ne sont pas égaux. On compare les produits en croix ou les fractions simplifiées.
:::

## Exercices

### Niveau 1 · Écrire les rapports

#### Exercice {Échauffement}
Dans chaque figure, les droites bleues sont parallèles. Écrire les trois rapports égaux.

<figure class="fig"><svg viewBox="0 0 419 181" width="419" height="181" font-family="Inter"><g transform="translate(0.0 0.0)"><line x1="24.0" y1="81.2" x2="180.0" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="24.0" y1="81.2" x2="180.0" y2="133.2" stroke="#0A0F1F" stroke-width="1.8"/><line x1="180.0" y1="24.0" x2="180.0" y2="133.2" stroke="#2F5BFF" stroke-width="1.5"/><line x1="117.6" y1="46.9" x2="117.6" y2="112.4" stroke="#2F5BFF" stroke-width="1.5"/><text x="11.0" y="86.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">R</text><text x="189.2" y="19.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">T</text><text x="189.4" y="147.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">V</text><text x="115.6" y="36.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">S</text><text x="115.6" y="130.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">U</text></g><text x="102.0" y="173.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">Figure 1</text><g transform="translate(254.0 15.0)"><line x1="24.0" y1="24.0" x2="141.0" y2="117.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="113.4" y1="24.0" x2="29.2" y2="117.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="24.0" y1="24.0" x2="113.4" y2="24.0" stroke="#2F5BFF" stroke-width="1.5"/><line x1="141.0" y1="117.6" x2="29.2" y2="117.6" stroke="#2F5BFF" stroke-width="1.5"/><text x="92.0" y="70.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">O</text><text x="151.4" y="130.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text><text x="20.0" y="131.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text><text x="14.2" y="20.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text><text x="121.6" y="18.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">F</text></g><text x="336.5" y="173.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">Figure 2</text></svg></figure>


::: corrige
- Figure 1 : $\dfrac{RS}{RT} = \dfrac{RU}{RV} = \dfrac{SU}{TV}$
- Figure 2 : $\dfrac{OE}{OG} = \dfrac{OF}{OH} = \dfrac{EF}{GH}$
:::

#### Exercice Compléter
$(EH)$ et $(FG)$ sont sécantes en $K$, et $(EF) \mathrel{//} (GH)$. $K$ est entre $E$ et $H$.

Compléter : $\dfrac{KE}{\dots} = \dfrac{\dots}{KG} = \dfrac{EF}{\dots}$

::: corrige
$\dfrac{KE}{KH} = \dfrac{KF}{KG} = \dfrac{EF}{GH}$
:::

#### Exercice Quatrième proportionnelle
Trouver $x$.
1. $\dfrac{x}{6} = \dfrac{5}{4}$
2. $\dfrac{3}{x} = \dfrac{2}{7}$
3. $\dfrac{4{,}5}{9} = \dfrac{x}{11}$

::: corrige
1. $x = \dfrac{6 \times 5}{4} = 7{,}5$
2. $x = \dfrac{3 \times 7}{2} = 10{,}5$
3. $x = \dfrac{4{,}5 \times 11}{9} = 5{,}5$
:::

### Niveau 2 · Calculer des longueurs

#### Exercice Le papillon {Échauffement}

<figure class="fig"><svg viewBox="0 0 246 230" width="246" height="230" font-family="Inter"><line x1="24.0" y1="206.0" x2="194.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="222.0" y1="206.0" x2="62.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="24.0" y1="206.0" x2="222.0" y2="206.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="194.0" y1="36.0" x2="62.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.8"/><text x="142.0" y="107.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="14.2" y="219.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="231.6" y="219.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="202.4" y="31.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">M</text><text x="54.0" y="30.7" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">N</text><text x="60.1" y="144.1" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">6 cm</text><text x="189.5" y="144.5" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">9 cm</text><text x="128.0" y="28.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">5 cm</text><text x="174.9" y="88.9" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">4 cm</text></svg></figure>


La figure n’est pas à l’échelle. $(BM)$ et $(CN)$ se coupent en $A$. $(MN) \mathrel{//} (BC)$. Calculer $BC$ et $AN$.

::: corrige
Les droites $(BM)$ et $(CN)$ sont sécantes en $A$, et $(MN) \mathrel{//} (BC)$. D’après le théorème de Thalès :

$\dfrac{AM}{AB} = \dfrac{AN}{AC} = \dfrac{MN}{BC}$, soit $\dfrac{4}{6} = \dfrac{AN}{9} = \dfrac{5}{BC}$.

$BC = \dfrac{6 \times 5}{4} = 7{,}5$ cm et $AN = \dfrac{9 \times 4}{6} = 6$ cm.
:::

#### Exercice Triangles emboîtés
$ABC$ est un triangle. $M$ est un point de $[AB]$ et $N$ un point de $[AC]$, avec $(MN) \mathrel{//} (BC)$.
On donne $AM = 6$ cm, $MB = 3$ cm, $AC = 12$ cm et $BC = 10{,}5$ cm.
1. Calculer $AB$.
2. Calculer $AN$ et $MN$.
3. En déduire $NC$.

::: corrige
1. $AB = 6 + 3 = 9$ cm
2. $(BM)$ et $(CN)$ sont sécantes en $A$, et $(MN) \mathrel{//} (BC)$. D’après le théorème de Thalès : $\dfrac{6}{9} = \dfrac{AN}{12} = \dfrac{MN}{10{,}5}$.

   $AN = \dfrac{12 \times 6}{9} = 8$ cm et $MN = \dfrac{10{,}5 \times 6}{9} = 7$ cm.
3. $NC = 12 - 8 = 4$ cm
:::

#### Exercice Les diagonales du trapèze
$EFGH$ est un trapèze : $(EF) \mathrel{//} (HG)$. Ses diagonales se coupent en $O$.

<figure class="fig"><svg viewBox="0 0 416 266" width="416" height="266" font-family="Inter"><polygon points="173.0,36.0 320.2,36.0 392.0,242.1 24.0,242.1" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><line x1="173.0" y1="36.0" x2="392.0" y2="242.1" stroke="#0A0F1F" stroke-width="1.8"/><line x1="320.2" y1="36.0" x2="24.0" y2="242.1" stroke="#0A0F1F" stroke-width="1.8"/><text x="235.6" y="116.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">O</text><text x="402.7" y="254.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text><text x="12.6" y="253.3" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text><text x="166.4" y="29.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text><text x="329.3" y="31.7" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">F</text><text x="246.6" y="28.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">3,2 cm</text><text x="130.4" y="195.9" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">5 cm</text><text x="280.6" y="91.3" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">2 cm</text><text x="194.2" y="95.2" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">2,8 cm</text></svg></figure>


Calculer $OG$ et $HG$.

::: corrige
$(EG)$ et $(FH)$ sont sécantes en $O$, et $(EF) \mathrel{//} (HG)$. D’après le théorème de Thalès :

$\dfrac{OE}{OG} = \dfrac{OF}{OH} = \dfrac{EF}{HG}$, soit $\dfrac{2{,}8}{OG} = \dfrac{2}{5} = \dfrac{3{,}2}{HG}$.

$OG = \dfrac{2{,}8 \times 5}{2} = 7$ cm et $HG = \dfrac{3{,}2 \times 5}{2} = 8$ cm.
:::

#### Exercice Trouver l’erreur
Dans la configuration papillon où $(BM)$ et $(CN)$ se coupent en $A$ et $(MN) \mathrel{//} (BC)$, avec $AM = 3$, $BM = 8$ et $BC = 10$ (en cm), Jules écrit : « $\dfrac{MN}{BC} = \dfrac{AM}{BM} = \dfrac{3}{8}$, donc $MN = 3{,}75$ cm. »

Corriger son erreur et calculer $MN$.

::: corrige
Le rapport doit utiliser $AB$, pas $BM$. $A$ est entre $B$ et $M$, donc $AB = 8 - 3 = 5$ cm.

$\dfrac{MN}{BC} = \dfrac{AM}{AB} = \dfrac{3}{5}$, donc $MN = \dfrac{10 \times 3}{5} = 6$ cm.
:::

### Niveau 3 · Parallèles ou non ?

#### Exercice Deux cas {Échauffement}
$(BM)$ et $(CN)$ se coupent en $A$, qui est entre $B$ et $M$ et entre $C$ et $N$. Les droites $(MN)$ et $(BC)$ sont-elles parallèles ?
1. $AM = 6$ ; $AB = 8$ ; $AN = 7{,}5$ ; $AC = 10$ (en cm).
2. $AM = 5$ ; $AB = 7$ ; $AN = 6$ ; $AC = 8{,}5$ (en cm).

::: corrige
1. $\dfrac{AM}{AB} = \dfrac{6}{8} = 0{,}75$ et $\dfrac{AN}{AC} = \dfrac{7{,}5}{10} = 0{,}75$. Les rapports sont égaux et les points sont alignés dans le même ordre. D’après la réciproque du théorème de Thalès, $(MN) \mathrel{//} (BC)$.
2. $5 \times 8{,}5 = 42{,}5$ et $7 \times 6 = 42$ : les produits en croix sont différents, donc $\dfrac{AM}{AB} \neq \dfrac{AN}{AC}$. Les droites ne sont pas parallèles.
:::

#### Exercice L’étagère

<figure class="fig"><svg viewBox="0 0 235 178" width="235" height="178" font-family="Inter"><line x1="117.6" y1="24.0" x2="24.0" y2="154.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="117.6" y1="24.0" x2="211.2" y2="154.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="24.0" y1="154.0" x2="211.2" y2="154.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="61.4" y1="102.0" x2="173.8" y2="102.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="6.0" y1="154.0" x2="229.2" y2="154.0" stroke="#0A0F1F" stroke-width="1.6"/><text x="117.6" y="16.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="20.0" y="173.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="215.2" y="173.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="47.4" y="105.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">M</text><text x="187.8" y="105.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">N</text></svg></figure>


Pour que l’étagère $[MN]$ soit horizontale, elle doit être parallèle au sol $(BC)$. On a mesuré $AM = 90$ cm, $MB = 60$ cm, $AN = 108$ cm et $NC = 72$ cm. L’étagère est-elle bien posée ?

::: corrige
$AB = 90 + 60 = 150$ cm et $AC = 108 + 72 = 180$ cm.

$\dfrac{AM}{AB} = \dfrac{90}{150} = 0{,}6$ et $\dfrac{AN}{AC} = \dfrac{108}{180} = 0{,}6$.

Les rapports sont égaux, et les points $A$, $M$, $B$ et $A$, $N$, $C$ sont alignés dans le même ordre.
D’après la réciproque du théorème de Thalès, $(MN) \mathrel{//} (BC)$ : l’étagère est bien posée.
:::

#### Exercice La largeur de la rivière
Pour estimer la largeur $AB$ d’une rivière, un géomètre plante des piquets en $B$, $C$, $D$ et $E$.

<figure class="fig"><svg viewBox="0 0 277 275" width="277" height="275" font-family="Inter"><line x1="24.0" y1="24.0" x2="24.0" y2="186.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="24.0" y1="186.0" x2="225.6" y2="186.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="225.6" y1="186.0" x2="225.6" y2="250.8" stroke="#0A0F1F" stroke-width="1.8"/><line x1="24.0" y1="24.0" x2="225.6" y2="250.8" stroke="#0A0F1F" stroke-width="1.8"/><path d="M24.0 176.0l10.0 0.0l-0.0 10.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><path d="M225.6 196.0l-10.0 0.0l-0.0 -10.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="11.0" y="191.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="159.0" y="204.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="237.6" y="185.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text x="12.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="237.6" y="261.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text><text x="96.0" y="202.6" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">40 m</text><text x="196.8" y="177.4" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">16 m</text><text x="252.6" y="222.4" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">18 m</text></svg></figure>


$(AB)$ et $(DE)$ sont perpendiculaires à $(BD)$. $C$ est le point d’intersection de $(AE)$ et $(BD)$.
On donne $BC = 40$ m, $CD = 16$ m et $DE = 18$ m.
1. Justifier que $(AB) \mathrel{//} (DE)$.
2. Calculer la largeur $AB$.

::: corrige
1. $(AB)$ et $(DE)$ sont perpendiculaires à la même droite $(BD)$ : elles sont parallèles.
2. $(AE)$ et $(BD)$ sont sécantes en $C$, et $(AB) \mathrel{//} (DE)$. D’après le théorème de Thalès : $\dfrac{CB}{CD} = \dfrac{CA}{CE} = \dfrac{AB}{DE}$, soit $\dfrac{40}{16} = \dfrac{AB}{18}$.

   $AB = \dfrac{18 \times 40}{16} = 45$ : la rivière mesure $45$ m de large.
:::

### Niveau 4 · Comme au brevet

#### Exercice La table à repasser {Brevet}

<figure class="fig"><svg viewBox="0 0 256 148" width="256" height="148" font-family="Inter"><line x1="40.9" y1="24.0" x2="232.0" y2="124.1" stroke="#0A0F1F" stroke-width="1.8"/><line x1="196.9" y1="24.0" x2="24.0" y2="124.1" stroke="#0A0F1F" stroke-width="1.8"/><line x1="40.9" y1="24.0" x2="196.9" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="24.0" y1="124.1" x2="232.0" y2="124.1" stroke="#0A0F1F" stroke-width="1.8"/><text x="122.8" y="54.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">O</text><text x="243.7" y="134.7" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text x="12.5" y="135.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="29.7" y="22.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="207.7" y="21.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text></svg></figure>


Les pieds $[AD]$ et $[BC]$ d’une table à repasser se croisent en $O$. On a mesuré :
$OA = 60$ cm ; $OD = 80$ cm ; $OB = 54$ cm ; $OC = 72$ cm ; $CD = 100$ cm.
1. Montrer que la planche $(AB)$ est parallèle au sol $(CD)$.
2. Calculer la longueur $AB$.

::: corrige
1. $\dfrac{OA}{OD} = \dfrac{60}{80} = 0{,}75$ et $\dfrac{OB}{OC} = \dfrac{54}{72} = 0{,}75$.
   Les rapports sont égaux, et les points $A$, $O$, $D$ et $B$, $O$, $C$ sont alignés dans le même ordre. D’après la réciproque du théorème de Thalès, $(AB) \mathrel{//} (CD)$.
2. $(AD)$ et $(BC)$ sont sécantes en $O$, et $(AB) \mathrel{//} (CD)$. D’après le théorème de Thalès, $\dfrac{AB}{CD} = \dfrac{OA}{OD} = 0{,}75$, donc $AB = 100 \times 0{,}75 = 75$ cm.
:::

#### Exercice Thalès et Pythagore {Brevet}

<figure class="fig"><svg viewBox="0 0 299 225" width="299" height="225" font-family="Inter"><line x1="46.4" y1="24.0" x2="46.4" y2="132.8" stroke="#0A0F1F" stroke-width="1.8"/><line x1="46.4" y1="132.8" x2="275.2" y2="132.8" stroke="#0A0F1F" stroke-width="1.8"/><line x1="46.4" y1="24.0" x2="275.2" y2="200.8" stroke="#0A0F1F" stroke-width="1.8"/><line x1="275.2" y1="200.8" x2="275.2" y2="132.8" stroke="#0A0F1F" stroke-width="1.8"/><text x="34.4" y="145.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="36.4" y="23.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="189.2" y="122.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="287.2" y="131.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text><text x="285.2" y="213.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text x="24.0" y="82.4" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">6 cm</text><text x="107.2" y="148.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">8 cm</text><text x="134.4" y="72.8" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">10 cm</text><text x="238.4" y="125.6" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">5 cm</text></svg></figure>


La figure n’est pas à l’échelle. $B$, $C$, $E$ sont alignés et $A$, $C$, $D$ aussi. $(AB)$ et $(DE)$ sont parallèles.
On donne $AB = 6$ cm, $BC = 8$ cm, $AC = 10$ cm et $CE = 5$ cm.
1. Montrer que le triangle $ABC$ est rectangle.
2. Calculer $DE$ et $CD$.
3. En déduire que le triangle $CDE$ est rectangle en $E$, de deux façons.

::: corrige
1. $AC^2 = 100$ et $AB^2 + BC^2 = 36 + 64 = 100$. Donc $AC^2 = AB^2 + BC^2$. D’après la réciproque du théorème de Pythagore, $ABC$ est rectangle en $B$.
2. $(AD)$ et $(BE)$ sont sécantes en $C$, et $(AB) \mathrel{//} (DE)$. D’après le théorème de Thalès : $\dfrac{CE}{CB} = \dfrac{CD}{CA} = \dfrac{DE}{AB}$, soit $\dfrac{5}{8} = \dfrac{CD}{10} = \dfrac{DE}{6}$.

   $CD = \dfrac{10 \times 5}{8} = 6{,}25$ cm et $DE = \dfrac{6 \times 5}{8} = 3{,}75$ cm.
3. Première façon : $(AB) \perp (BE)$ et $(AB) \mathrel{//} (DE)$, donc $(DE) \perp (BE)$.
   Deuxième façon : $CD^2 = 39{,}0625$ et $CE^2 + DE^2 = 25 + 14{,}0625 = 39{,}0625$. D’après la réciproque du théorème de Pythagore, $CDE$ est rectangle en $E$.
:::

#### Exercice Vrai ou faux {Contrôle}
$M$ est sur $[AB]$ et $N$ est sur $[AC]$. Dire si chaque affirmation est vraie ou fausse. Justifier.
1. Si $(MN) \mathrel{//} (BC)$, alors $\dfrac{AM}{MB} = \dfrac{MN}{BC}$.
2. Si $M$ est le milieu de $[AB]$ et si $(MN) \mathrel{//} (BC)$, alors $BC = 2MN$.
3. Si $AM = 2$, $AB = 6$, $AN = 3$ et $AC = 9$ (en cm), alors $(MN) \mathrel{//} (BC)$.

::: corrige
1. Faux : le bon rapport est $\dfrac{AM}{AB}$. Par exemple, si $M$ est le milieu de $[AB]$, $\dfrac{AM}{MB} = 1$ alors que $\dfrac{MN}{BC} = \dfrac{1}{2}$.
2. Vrai : $\dfrac{MN}{BC} = \dfrac{AM}{AB} = \dfrac{1}{2}$, donc $BC = 2MN$.
3. Vrai : $\dfrac{2}{6} = \dfrac{1}{3}$ et $\dfrac{3}{9} = \dfrac{1}{3}$, et les points sont dans le même ordre. On applique la réciproque du théorème de Thalès.
:::

#### Exercice Défi
Deux poteaux verticaux de $2$ m et $3$ m sont plantés à $5$ m l’un de l’autre. On tend deux fils : du haut de chaque poteau au pied de l’autre.

<figure class="fig"><svg viewBox="0 0 341 209" width="341" height="209" font-family="Inter"><line x1="50.4" y1="168.0" x2="290.4" y2="168.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="50.4" y1="168.0" x2="50.4" y2="72.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="290.4" y1="168.0" x2="290.4" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="50.4" y1="168.0" x2="290.4" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="290.4" y1="168.0" x2="50.4" y2="72.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="146.4" y1="110.4" x2="146.4" y2="168.0" stroke="#2F5BFF" stroke-width="1.5" stroke-dasharray="5 4"/><text x="42.4" y="185.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="298.4" y="185.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="146.4" y="187.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text><text x="24.0" y="124.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">2 m</text><text x="316.8" y="100.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">3 m</text><text x="158.4" y="148.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="600">h</text><text x="223.2" y="188.8" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">5 m</text></svg></figure>


À quelle hauteur $h$ les deux fils se croisent-ils ?

::: corrige
On note $A$ et $B$ les pieds des poteaux de $2$ m et $3$ m, et $x$ la distance entre $A$ et le point $H$ situé sous le croisement. Les poteaux et la hauteur $h$ sont parallèles (tous verticaux).

Dans le triangle formé par le poteau de $3$ m : $\dfrac{h}{3} = \dfrac{x}{5}$.

Dans le triangle formé par le poteau de $2$ m : $\dfrac{h}{2} = \dfrac{5 - x}{5}$.

En ajoutant : $\dfrac{h}{3} + \dfrac{h}{2} = \dfrac{x}{5} + \dfrac{5 - x}{5} = 1$, donc $\dfrac{5h}{6} = 1$ et $h = 1{,}2$ m.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Calculer avec Thalès 1
$(BM)$ et $(CN)$ sont sécantes en $A$, et $(MN) \mathrel{//} (BC)$. Les longueurs sont en centimètres.
1. Papillon : $AN = 1{,}5$ ; $AC = 4{,}5$ ; $MN = 2$. Calculer $BC$.
2. Papillon : $AN = 2$ ; $AC = 5$ ; $MN = 1{,}8$. Calculer $BC$.
3. Papillon : $MN = 7{,}2$ ; $BC = 12$ ; $AM = 2{,}7$. Calculer $AB$.
4. Papillon : $MN = 4$ ; $BC = 10$ ; $AN = 2{,}8$. Calculer $AC$.
5. Triangles emboîtés : $AN = 4{,}2$ ; $AC = 7$ ; $AB = 7$. Calculer $AM$.
6. Triangles emboîtés : $MN = 5{,}6$ ; $BC = 7$ ; $AN = 4{,}8$. Calculer $AC$.

::: corrige
1. $\dfrac{BC}{MN} = \dfrac{AC}{AN}$, donc $BC = \dfrac{2 \times 4{,}5}{1{,}5} = 6$ cm.
2. $\dfrac{BC}{MN} = \dfrac{AC}{AN}$, donc $BC = \dfrac{1{,}8 \times 5}{2} = 4{,}5$ cm.
3. $\dfrac{AB}{AM} = \dfrac{BC}{MN}$, donc $AB = \dfrac{2{,}7 \times 12}{7{,}2} = 4{,}5$ cm.
4. $\dfrac{AC}{AN} = \dfrac{BC}{MN}$, donc $AC = \dfrac{2{,}8 \times 10}{4} = 7$ cm.
5. $\dfrac{AM}{AB} = \dfrac{AN}{AC}$, donc $AM = \dfrac{7 \times 4{,}2}{7} = 4{,}2$ cm.
6. $\dfrac{AC}{AN} = \dfrac{BC}{MN}$, donc $AC = \dfrac{4{,}8 \times 7}{5{,}6} = 6$ cm.
:::

#### Exercice Calculer avec Thalès 2
$(BM)$ et $(CN)$ sont sécantes en $A$, et $(MN) \mathrel{//} (BC)$. Les longueurs sont en centimètres.
1. Papillon : $AM = 4$ ; $AB = 8$ ; $MN = 3{,}5$. Calculer $BC$.
2. Triangles emboîtés : $AM = 4$ ; $AB = 5$ ; $AC = 8$. Calculer $AN$.
3. Triangles emboîtés : $AN = 7{,}2$ ; $AC = 9$ ; $AB = 12$. Calculer $AM$.
4. Papillon : $AM = 3$ ; $AB = 5$ ; $AN = 3$. Calculer $AC$.
5. Triangles emboîtés : $MN = 5{,}4$ ; $BC = 9$ ; $AM = 7{,}2$. Calculer $AB$.
6. Papillon : $MN = 9$ ; $BC = 15$ ; $AB = 12$. Calculer $AM$.

::: corrige
1. $\dfrac{BC}{MN} = \dfrac{AB}{AM}$, donc $BC = \dfrac{3{,}5 \times 8}{4} = 7$ cm.
2. $\dfrac{AN}{AC} = \dfrac{AM}{AB}$, donc $AN = \dfrac{8 \times 4}{5} = 6{,}4$ cm.
3. $\dfrac{AM}{AB} = \dfrac{AN}{AC}$, donc $AM = \dfrac{12 \times 7{,}2}{9} = 9{,}6$ cm.
4. $\dfrac{AC}{AN} = \dfrac{AB}{AM}$, donc $AC = \dfrac{3 \times 5}{3} = 5$ cm.
5. $\dfrac{AB}{AM} = \dfrac{BC}{MN}$, donc $AB = \dfrac{7{,}2 \times 9}{5{,}4} = 12$ cm.
6. $\dfrac{AM}{AB} = \dfrac{MN}{BC}$, donc $AM = \dfrac{12 \times 9}{15} = 7{,}2$ cm.
:::

#### Exercice Parallèles ou non ?
$M$ est sur $[AB]$ et $N$ est sur $[AC]$. Les droites $(MN)$ et $(BC)$ sont-elles parallèles ? Les longueurs sont en centimètres.
1. $AM = 9{,}6$ ; $AB = 12$ ; $AN = 11{,}5$ ; $AC = 14$
2. $AM = 1{,}2$ ; $AB = 6$ ; $AN = 2$ ; $AC = 10$
3. $AM = 5$ ; $AB = 10$ ; $AN = 7{,}7$ ; $AC = 15$
4. $AM = 3{,}2$ ; $AB = 4$ ; $AN = 4$ ; $AC = 5$
5. $AM = 2$ ; $AB = 4$ ; $AN = 7{,}8$ ; $AC = 15$
6. $AM = 9$ ; $AB = 15$ ; $AN = 3{,}6$ ; $AC = 6$
7. $AM = 7{,}5$ ; $AB = 10$ ; $AN = 6$ ; $AC = 8$
8. $AM = 7{,}2$ ; $AB = 9$ ; $AN = 12{,}2$ ; $AC = 15$

::: corrige
1. $\dfrac{AM}{AB} = 0{,}8$ et $\dfrac{AN}{AC} \approx 0{,}821$ : non parallèles.
2. $\dfrac{AM}{AB} = 0{,}2$ et $\dfrac{AN}{AC} = 0{,}2$ : parallèles.
3. $\dfrac{AM}{AB} = 0{,}5$ et $\dfrac{AN}{AC} \approx 0{,}513$ : non parallèles.
4. $\dfrac{AM}{AB} = 0{,}8$ et $\dfrac{AN}{AC} = 0{,}8$ : parallèles.
5. $\dfrac{AM}{AB} = 0{,}5$ et $\dfrac{AN}{AC} = 0{,}52$ : non parallèles.
6. $\dfrac{AM}{AB} = 0{,}6$ et $\dfrac{AN}{AC} = 0{,}6$ : parallèles.
7. $\dfrac{AM}{AB} = 0{,}75$ et $\dfrac{AN}{AC} = 0{,}75$ : parallèles.
8. $\dfrac{AM}{AB} = 0{,}8$ et $\dfrac{AN}{AC} \approx 0{,}813$ : non parallèles.
:::

