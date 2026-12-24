---
titre: Antilles-Guyane 2026, jour 2
niveau: Bac spécialité
matiere: maths
numero: 16
type: sujet
epreuve: bac
objectifs: Probabilités, concentration et suite | Un module d’escalade en tétraèdre | Vrai ou faux | Logarithme, dérivées et valeur moyenne
---

<p class="src">Baccalauréat général, épreuve de spécialité mathématiques, session 2026. Sujet recopié d’après la transcription de l’APMEP.</p>

#### Exercice Une chaîne de relais {6 points}
*Les trois parties de cet exercice peuvent être traitées indépendamment.*
On s’intéresse à un réseau de communication constitué d’une chaîne de relais (satellites, antennes, opérateurs …) pour transmettre des messages.
À chaque transmission entre deux relais successifs, des erreurs peuvent apparaître dans le message.
Une étude statistique a permis d’établir que pour chaque relais :
- si le message reçu est sans erreur, il a $94$ % de chances d’être transmis sans erreur au relais suivant ;
- si le message reçu comporte des erreurs, il y a $35$ % de chances que les erreurs soient corrigées et donc que le message soit transmis sans erreur au relais suivant.

On choisit au hasard un message envoyé au cours d’une journée.
Pour un évènement $E$ quelconque, on désigne par $\overline{E}$ son évènement contraire et par $P(E)$ sa probabilité.
**Partie A**
On considère les évènements suivants :
- $A_{1}$ : « le message reçu par le premier relais est sans erreur » ;
- $A_{2}$ : « le message reçu par le deuxième relais est sans erreur ».

On admet que $P\left(A_{1}\right)=0{,}96$.

1. Recopier et compléter l’arbre pondéré ci-dessous.

   <figure class="fig"><svg viewBox="0 0 300 158" width="300" height="158" font-family="Inter"><text x="265.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A₂</text><text x="265.0" y="65.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A₂</text><line x1="265.0" y1="51.0" x2="284.2" y2="51.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="129.0" y="46.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A₁</text><text x="265.0" y="103.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A₂</text><text x="265.0" y="141.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A₂</text><line x1="265.0" y1="127.0" x2="284.2" y2="127.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="129.0" y="122.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A₁</text><line x1="129.0" y1="108.0" x2="148.2" y2="108.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="79.0" x2="123.0" y2="41.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="75.6" y="61.7" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="14.0" y1="79.0" x2="123.0" y2="117.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="75.6" y="104.3" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="150.0" y1="41.0" x2="259.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="34.4" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="150.0" y1="41.0" x2="259.0" y2="60.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="55.6" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="150.0" y1="117.0" x2="259.0" y2="98.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="110.4" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="150.0" y1="117.0" x2="259.0" y2="136.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="131.6" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text></svg></figure>


2. Montrer que $P\left(A_{2}\right)=0{,}9164$.
3. Calculer $P_{A_{2}}\left(\overline{A_{1}}\right)$.
   On arrondira le résultat à $10^{-4}$.
   Interpréter le résultat dans le contexte de l’exercice.

**Partie B**
Pour vérifier le bon fonctionnement d’un relais, des tests indépendants les uns des autres sont effectués.
Un test est positif si la présence d’au moins une erreur est détectée.
On admet que la probabilité qu’un test soit positif est égale à $0{,}04$.
On choisit au hasard un échantillon de $50$ tests réalisés sur le relais.
Le nombre de tests réalisés est suffisamment grand pour assimiler ce choix à un tirage avec remise.

1. On note $X$ la variable aléatoire qui à chaque échantillon de $50$ tests associe le nombre de tests positifs.
   Ainsi la variable aléatoire $X$ suit la loi binomiale de paramètres $n=50$ et $p=0{,}04$.
   a. Déterminer la probabilité que $4$ tests soient positifs dans cet échantillon.
      On arrondira le résultat à $10^{-2}$.
   b. Donner la probabilité qu’au moins un test soit positif dans cet échantillon.
      On arrondira le résultat à $10^{-2}$.
   c. Calculer l’espérance et la variance de la variable aléatoire $X$.
2. On étudie une chaîne de transmission de l’information composée de $25$ relais.
   On considère la variable aléatoire $X_{1}$ qui à chaque échantillon de $50$ tests pratiqués sur le relais $1$ associe le nombre de tests positifs.
   On définit de la même manière les variables aléatoires $X_{2}$ pour le relais $2$, …, $X_{25}$ pour le relais $25$.
   On admet que ces $25$ variables aléatoires sont indépendantes entre elles et qu’elles admettent la même espérance égale à $2$ et la même variance égale à $1{,}92$.
   On note $M$ la variable aléatoire donnant la moyenne du nombre de tests positifs lors des contrôles effectués sur les $25$ relais.
   On a donc $M=\dfrac{X_{1}+X_{2}+\cdots+X_{25}}{25}$.
   a. Vérifier que $E(M)=2$ et montrer que $V(M)=0{,}0768$.
   b. À l’aide de l’inégalité de Bienaymé-Tchebychev, montrer que la probabilité que la moyenne des tests positifs soit strictement inférieure à $7$ est supérieure à $0{,}99$.
      Indication : on pourra utiliser, sans justification, le fait que :
      $$P(M < 7) = P(-3 < M < 7).$$

**Partie C**
On désigne par $n$ un entier naturel non nul.
On s’intéresse à une chaîne de transmission de l’information composée de $n$ relais.
On considère l’évènement $A_{n}$ : « le message reçu par le $n$-ième relais est sans erreur ».
On note $p_{n}$ la probabilité que le message reçu au $n$-ième relais soit sans erreur.
On a ainsi $p_{n}=P\left(A_{n}\right)$ et $p_{1}=0{,}96$.
On admet que pour tout entier naturel $n \geqslant 1$ :
$$p_{n+1}=0{,}59 p_{n}+0{,}35$$

1. Montrer par récurrence que pour tout entier naturel $n \geqslant 1$, $p_{n+1} \leqslant p_{n}$.
2. Montrer que la suite $(p_{n})$ est convergente.
3. Déterminer la valeur exacte de sa limite.

::: corrige
**Partie A**

1. Les branches issues d’un même nœud ont pour somme $1$ :

<figure class="fig"><svg viewBox="0 0 300 158" width="300" height="158" font-family="Inter"><text x="265.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A₂</text><text x="265.0" y="65.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A₂</text><line x1="265.0" y1="51.0" x2="284.2" y2="51.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="129.0" y="46.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A₁</text><text x="265.0" y="103.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A₂</text><text x="265.0" y="141.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A₂</text><line x1="265.0" y1="127.0" x2="284.2" y2="127.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="129.0" y="122.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A₁</text><line x1="129.0" y1="108.0" x2="148.2" y2="108.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="79.0" x2="123.0" y2="41.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="75.6" y="61.7" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,96</text><line x1="14.0" y1="79.0" x2="123.0" y2="117.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="75.6" y="104.3" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,04</text><line x1="150.0" y1="41.0" x2="259.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="34.4" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,94</text><line x1="150.0" y1="41.0" x2="259.0" y2="60.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="55.6" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,06</text><line x1="150.0" y1="117.0" x2="259.0" y2="98.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="110.4" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,35</text><line x1="150.0" y1="117.0" x2="259.0" y2="136.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="211.6" y="131.6" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,65</text></svg></figure>


2. $A_1$ et $\overline{A_1}$ forment une partition de l’univers. D’après la formule des probabilités totales :
   $P(A_2) = 0{,}96 \times 0{,}94 + 0{,}04 \times 0{,}35 = 0{,}9024 + 0{,}014 = 0{,}9164$
3. $P_{A_2}\left(\overline{A_1}\right) = \dfrac{P\left(\overline{A_1} \cap A_2\right)}{P(A_2)} = \dfrac{0{,}014}{0{,}9164} \approx 0{,}0153$
   Quand le message reçu par le deuxième relais est sans erreur, la probabilité que le message reçu par le premier relais ait comporté des erreurs est d’environ $0{,}0153$.

**Partie B**

1. a. $P(X = 4) = \dbinom{50}{4} \times 0{,}04^4 \times 0{,}96^{46} \approx 0{,}09$
   b. $P(X \geqslant 1) = 1 - P(X = 0) = 1 - 0{,}96^{50} \approx 0{,}87$
   c. $E(X) = 50 \times 0{,}04 = 2$ et $V(X) = 50 \times 0{,}04 \times 0{,}96 = 1{,}92$.
2. a. $M$ est la moyenne de $25$ variables aléatoires indépendantes de même espérance $2$ et de même variance $1{,}92$. Donc $E(M) = 2$ et $V(M) = \dfrac{1{,}92}{25} = 0{,}0768$.
   b. $P(M < 7) = P(-3 < M < 7) = P(|M - 2| < 5)$. D’après l’inégalité de Bienaymé-Tchebychev, $P(|M - 2| \geqslant 5) \leqslant \dfrac{0{,}0768}{5^2} = 0{,}003072$.
      Donc $P(M < 7) \geqslant 1 - 0{,}003072 = 0{,}996928$ : cette probabilité est bien supérieure à $0{,}99$.

**Partie C**

1. On note $H(n)$ la propriété « $p_{n+1} \leqslant p_n$ ».
   **Initialisation.** $p_1 = 0{,}96$ et $p_2 = 0{,}59 \times 0{,}96 + 0{,}35 = 0{,}9164$, donc $p_2 \leqslant p_1$ : $H(1)$ est vraie.
   **Hérédité.** On suppose que $p_{n+1} \leqslant p_n$ pour un entier $n \geqslant 1$. On multiplie par $0{,}59 > 0$, puis on ajoute $0{,}35$ : $0{,}59p_{n+1} + 0{,}35 \leqslant 0{,}59p_n + 0{,}35$, soit $p_{n+2} \leqslant p_{n+1}$. $H(n + 1)$ est vraie.
   **Conclusion.** Pour tout entier naturel $n \geqslant 1$, $p_{n+1} \leqslant p_n$.
2. $(p_n)$ est décroissante. Elle est minorée par $0$, car $p_n$ est une probabilité. Donc elle converge.
3. On note $\ell$ sa limite. La fonction $x \mapsto 0{,}59x + 0{,}35$ est continue, donc $\ell = 0{,}59\ell + 0{,}35$, soit $0{,}41\ell = 0{,}35$ et $\ell = \dfrac{0{,}35}{0{,}41} = \dfrac{35}{41}$.

*À revoir : chapitre 1 (récurrence), chapitre 2 (limites de suites), chapitre 11 (loi binomiale), chapitre 13 (concentration).*
:::

#### Exercice Un module d’escalade {5 points}
Dans une salle d’escalade, un nouveau module en forme de tétraèdre, destiné à être posé au sol, est en cours de fabrication.
Ce module servira à créer des plans inclinés.
On munit l’espace d’un repère orthonormé $(A \,;\, \vec{\imath},\vec{\jmath},\vec{k})$.
L’unité est le mètre.
On considère les trois points suivants : $B\left(\dfrac{9}{2} \,;\, 0 \,;\, 0\right)$, $C\left(\dfrac{9}{4} \,;\, 3 \,;\, 0\right)$ et $D\left(\dfrac{3}{2} \,;\, 1 \,;\, 3\right)$.
On modélise le module par le tétraèdre $ABCD$.
On souhaite analyser ce module pour des raisons de construction et de sécurité.

<figure class="fig"><svg viewBox="0 0 608 391" width="608" height="391" font-family="Inter"><polygon points="309.4,298.2 561.4,298.2 438.2,113.4" fill="#EEF2FF" fill-opacity=".55"/><polygon points="561.4,298.2 569.8,247.8 438.2,113.4" fill="#C9D6FF" fill-opacity=".55"/><line x1="309.4" y1="298.2" x2="569.8" y2="247.8" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="438.2" y1="113.4" x2="438.2" y2="281.4" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="26.0" y1="364.5" x2="79.8" y2="331.8" stroke="#FF5A4E" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="309.4" y1="298.2" x2="561.4" y2="298.2" stroke="#0A0F1F" stroke-width="1.8"/><line x1="561.4" y1="298.2" x2="569.8" y2="247.8" stroke="#0A0F1F" stroke-width="1.8"/><line x1="309.4" y1="298.2" x2="438.2" y2="113.4" stroke="#0A0F1F" stroke-width="1.8"/><line x1="561.4" y1="298.2" x2="438.2" y2="113.4" stroke="#0A0F1F" stroke-width="1.8"/><line x1="569.8" y1="247.8" x2="438.2" y2="113.4" stroke="#0A0F1F" stroke-width="1.8"/><line x1="79.8" y1="331.8" x2="581.5" y2="26.0" stroke="#FF5A4E" stroke-width="2.2"/><line x1="309.4" y1="298.2" x2="362.4" y2="298.2" stroke="#2F5BFF" stroke-width="2.3"/><polygon points="365.4,298.2 357.1,294.5 357.1,301.8" fill="#2F5BFF"/><line x1="309.4" y1="298.2" x2="351.4" y2="282.4" stroke="#2F5BFF" stroke-width="2.3"/><polygon points="354.2,281.4 345.2,280.8 347.8,287.7" fill="#2F5BFF"/><line x1="309.4" y1="298.2" x2="309.4" y2="245.2" stroke="#2F5BFF" stroke-width="2.3"/><polygon points="309.4,242.2 305.7,250.4 313.0,250.4" fill="#2F5BFF"/><circle cx="79.8" cy="331.8" r="3.2" fill="#FF5A4E"/><circle cx="438.2" cy="281.4" r="3.2" fill="#FF5A4E"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="343.4" y="318.2" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">i</text><path d="M337.8 304.7H349.0M345.0 301.7L349.0 304.7L345.0 307.7" fill="none" stroke="#2F5BFF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="355.8" y="278.8" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">j</text><path d="M350.2 265.3H361.4M357.4 262.3L361.4 265.3L357.4 268.3" fill="none" stroke="#2F5BFF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="298.4" y="275.2" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">k</text><path d="M292.8 261.7H304.0M300.0 258.7L304.0 261.7L300.0 264.7" fill="none" stroke="#2F5BFF" stroke-width="1.2"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="303.4" y="319.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="574.4" y="308.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="583.8" y="252.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="423.2" y="114.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="450.2" y="295.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="66.8" y="330.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">L</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="169.8" y="263.8" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="600">Δ</text></svg></figure>


**Partie A**

1. On représente ci-dessous le triangle $ABC$ et sa hauteur issue de $C$.

   <figure class="fig"><svg viewBox="0 0 237 174" width="237" height="174" font-family="Inter"><line x1="24.0" y1="150.0" x2="213.0" y2="150.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="213.0" y1="150.0" x2="118.5" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="118.5" y1="24.0" x2="24.0" y2="150.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="118.5" y1="24.0" x2="118.5" y2="150.0" stroke="#2F5BFF" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M118.5 140.0l10.0 0.0l-0.0 10.0" fill="none" stroke="#FF5A4E" stroke-width="1.6"/><text x="11.7" y="159.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="225.3" y="159.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="118.5" y="16.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text></svg></figure>


   a. Montrer que le triangle $ABC$ est isocèle en $C$.
   b. Montrer que l’aire du triangle $ABC$ est égale à $6{,}75$ m².
2. a. Vérifier qu’une équation cartésienne du plan $(ABC)$ est : $z=0$.
   b. Montrer que le point $H\left(\dfrac{3}{2} \,;\, 1 \,;\, 0\right)$ est le projeté orthogonal du point $D$ sur le plan $(ABC)$.
3. On rappelle que le volume $\mathcal{V}$ d’un tétraèdre est donné par $\mathcal{V} = \dfrac{1}{3} \times \mathcal{B} \times h$, où $\mathcal{B}$ est l’aire d’une base et $h$ la hauteur relative à la base $\mathcal{B}$.
   En déduire le volume du module.

**Partie B**

1. On considère le vecteur $\vec{n}\begin{pmatrix} 4\\3\\3 \end{pmatrix}$.
   a. Montrer que le vecteur $\vec{n}$ est un vecteur normal au plan $(BCD)$.
   b. En déduire qu’une équation cartésienne du plan $(BCD)$ est :
      $$4x+3y+3z-18=0$$
   c. Donner une représentation paramétrique de la droite $\Delta$ orthogonale au plan $(BCD)$ et passant par $D$.
2. On admet que la droite $\Delta$ et le plan $(ABC)$ sont sécants et on désigne par $L$ leur point d’intersection.
   Montrer que $L$ a pour coordonnées $\left(-\dfrac{5}{2} \,;\, -2 \,;\, 0\right)$.
3. Le module est considéré adapté aux débutants si l’angle $\widehat{LDH}$ est strictement inférieur à $60°$.
   Montrer que ce module est adapté aux débutants.

::: corrige
**Partie A**

1. a. $\overrightarrow{CA}\begin{pmatrix} -\frac{9}{4} \\ -3 \\ 0 \end{pmatrix}$ et $\overrightarrow{CB}\begin{pmatrix} \frac{9}{4} \\ -3 \\ 0 \end{pmatrix}$, donc $CA = CB = \sqrt{\dfrac{81}{16} + 9} = \sqrt{\dfrac{225}{16}} = \dfrac{15}{4}$ : $ABC$ est isocèle en $C$.
   b. La hauteur issue de $C$ passe par le milieu $K$ de $[AB]$ : $K\left(\dfrac{9}{4} \,;\, 0 \,;\, 0\right)$ et $CK = 3$ m. Avec $AB = \dfrac{9}{2}$ m, l’aire est $\dfrac{1}{2} \times \dfrac{9}{2} \times 3 = \dfrac{27}{4} = 6{,}75$ m².
2. a. Les points $A$, $B$ et $C$ ne sont pas alignés et leur troisième coordonnée est nulle : ils vérifient tous l’équation $z = 0$, qui est celle d’un plan. C’est donc une équation du plan $(ABC)$.
   b. $H$ a une troisième coordonnée nulle, donc $H \in (ABC)$. $\overrightarrow{DH}\begin{pmatrix} 0 \\ 0 \\ -3 \end{pmatrix}$ est colinéaire à $\vec{k}$, qui est normal au plan $(ABC)$. Donc $H$ est le projeté orthogonal de $D$ sur ce plan.
3. $DH = 3$ m, donc $\mathcal{V} = \dfrac{1}{3} \times 6{,}75 \times 3 = 6{,}75$ m³.

**Partie B**

1. a. $\overrightarrow{BC}\begin{pmatrix} -\frac{9}{4} \\ 3 \\ 0 \end{pmatrix}$ et $\overrightarrow{BD}\begin{pmatrix} -3 \\ 1 \\ 3 \end{pmatrix}$ ne sont pas colinéaires, car la troisième coordonnée de $\overrightarrow{BC}$ est nulle et pas celle de $\overrightarrow{BD}$.
      $\vec{n} \cdot \overrightarrow{BC} = -9 + 9 + 0 = 0$ et $\vec{n} \cdot \overrightarrow{BD} = -12 + 3 + 9 = 0$ : $\vec{n}$ est normal au plan $(BCD)$.
   b. Une équation est de la forme $4x + 3y + 3z + d = 0$. Avec $B\left(\dfrac{9}{2} \,;\, 0 \,;\, 0\right)$, $18 + d = 0$, donc $d = -18$. On obtient $4x + 3y + 3z - 18 = 0$.
   c. $\Delta$ passe par $D$ et est dirigée par $\vec{n}$ : $\begin{cases} x = \dfrac{3}{2} + 4t \\ y = 1 + 3t \\ z = 3 + 3t \end{cases}$, avec $t \in \mathbb{R}$.
2. $L$ est le point de $\Delta$ tel que $z = 0$ : $3 + 3t = 0$, donc $t = -1$. Alors $x = \dfrac{3}{2} - 4 = -\dfrac{5}{2}$ et $y = 1 - 3 = -2$ : $L\left(-\dfrac{5}{2} \,;\, -2 \,;\, 0\right)$.
3. $\overrightarrow{DL}\begin{pmatrix} -4 \\ -3 \\ -3 \end{pmatrix}$ et $\overrightarrow{DH}\begin{pmatrix} 0 \\ 0 \\ -3 \end{pmatrix}$, donc $\overrightarrow{DL} \cdot \overrightarrow{DH} = 9$. De plus, $DL = \sqrt{16 + 9 + 9} = \sqrt{34}$ et $DH = 3$.
   $\cos \widehat{LDH} = \dfrac{9}{3\sqrt{34}} = \dfrac{3}{\sqrt{34}}$, donc $\widehat{LDH} \approx 59{,}04°$. Cet angle est strictement inférieur à $60°$ : le module est adapté aux débutants.

*À revoir : chapitre 15 (orthogonalité et distances), chapitre 16 (équations cartésiennes, représentations paramétriques).*
:::

#### Exercice Vrai ou faux {4 points}
*Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse. Justifier chaque réponse. Une réponse non justifiée ne rapporte aucun point.*

1. Le plan est muni d’un repère orthonormé.
   a. On considère l’équation différentielle $\left(E_{1}\right) : \quad y'+2 y=0$, où $y$ est une fonction de la variable $x$ définie sur $\mathbb{R}$.
      On note $f$ la solution de l’équation différentielle $(E_{1})$ telle que $f(0)=1$.
      **Affirmation 1 :** La courbe représentative de la fonction $f$ passe par le point $A$ de coordonnées $\left(\ln 2 \,;\, \dfrac{1}{2}\right)$.
   b. On considère la fonction $f$ définie sur l’intervalle $\left[\dfrac{\pi}{2} \,;\, \pi\right]$ par :
      $$f(x)= x- \cos (x)$$
      **Affirmation 2 :** Sur l’intervalle $\left[\dfrac{\pi}{2} \,;\, \pi\right]$, la courbe représentative de la fonction $f$ est au-dessus de ses tangentes.
   c. On considère la fonction $f$ définie sur l’intervalle $]0 \,;\, +\infty[$ par :
      $$f(x) = 1+\dfrac{\sin (x)}{x}$$
      **Affirmation 3 :** La droite d’équation $y=1$ est une asymptote horizontale de la courbe représentative de la fonction $f$.
2. On considère l’équation différentielle $\left(E_{2}\right) : \quad y'-3 y=2-6 x$, où $y$ est une fonction de la variable $x$ définie sur $\mathbb{R}$.
   **Affirmation 4 :** La fonction $f$ définie sur $\mathbb{R}$ par
   $$f(x)=2 x-\mathrm{e}^{3 x}$$
   est une solution de l’équation $(E_{2})$.

::: corrige
1. a. **Affirmation 1 : fausse.** Les solutions de $(E_1)$ sont les fonctions $x \mapsto C\mathrm{e}^{-2x}$. $f(0) = 1$ donne $C = 1$, donc $f(x) = \mathrm{e}^{-2x}$.
      $f(\ln 2) = \mathrm{e}^{-2\ln 2} = \dfrac{1}{2^2} = \dfrac{1}{4} \neq \dfrac{1}{2}$
   b. **Affirmation 2 : fausse.** $f'(x) = 1 + \sin(x)$ et $f''(x) = \cos(x)$. Sur $\left[\dfrac{\pi}{2} \,;\, \pi\right]$, $\cos(x) \leqslant 0$, et $\cos(x)$ ne s’annule qu’en $\dfrac{\pi}{2}$ : $f$ est concave et sa courbe est en dessous de ses tangentes.
   c. **Affirmation 3 : vraie.** Pour tout $x > 0$, $-1 \leqslant \sin(x) \leqslant 1$, donc $1 - \dfrac{1}{x} \leqslant f(x) \leqslant 1 + \dfrac{1}{x}$. Les deux expressions qui encadrent $f(x)$ tendent vers $1$ en $+\infty$. D’après le théorème des gendarmes, $\lim\limits_{x \to +\infty} f(x) = 1$ : la droite d’équation $y = 1$ est asymptote horizontale à la courbe.
2. **Affirmation 4 : vraie.** $f'(x) = 2 - 3\mathrm{e}^{3x}$, donc $f'(x) - 3f(x) = 2 - 3\mathrm{e}^{3x} - 6x + 3\mathrm{e}^{3x} = 2 - 6x$.

*À revoir : chapitre 3 (limites de fonctions), chapitre 5 (convexité), chapitre 7 (sinus et cosinus), chapitre 8 (équations différentielles).*
:::

#### Exercice Une famille de fonctions {5 points}
On considère la fonction $f_{k}$ définie sur $]0 \,;\, +\infty[$ par :
$$f_{k}(x)=1-x+\dfrac{k(1+\ln x)}{x}$$
où $k$ est un réel strictement positif et $\ln$ désigne la fonction logarithme népérien.
On désigne par $\mathcal{C}_{k}$ la représentation graphique de la fonction $f_{k}$ dans un repère orthonormé.
On admet que la fonction $f_{k}$ est deux fois dérivable sur $]0 \,;\, +\infty[$.
On note $f_{k}'$ sa dérivée première et $f_{k}''$ sa dérivée seconde.
**Partie A : étude d’un premier cas particulier**
Dans cette partie, on se place dans le cas $k = 2$.
La courbe $\mathcal{C}_{2}$ est représentée sur le graphique ci-dessous.
On précise que :
- Le point $A$ est un point d’inflexion de la courbe $\mathcal{C}_{2}$ ;
- $T_{2}$ est la tangente à la courbe $\mathcal{C}_{2}$ au point $A$.

<figure class="fig"><svg viewBox="0 0 336 356" width="336" height="356" font-family="Inter"><line x1="38.0" y1="12.0" x2="38.0" y2="332.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="78.0" y1="12.0" x2="78.0" y2="332.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="118.0" y1="12.0" x2="118.0" y2="332.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="158.0" y1="12.0" x2="158.0" y2="332.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="198.0" y1="12.0" x2="198.0" y2="332.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="238.0" y1="12.0" x2="238.0" y2="332.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="278.0" y1="12.0" x2="278.0" y2="332.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="318.0" y1="12.0" x2="318.0" y2="332.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="332.0" x2="318.0" y2="332.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="292.0" x2="318.0" y2="292.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="252.0" x2="318.0" y2="252.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="212.0" x2="318.0" y2="212.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="172.0" x2="318.0" y2="172.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="132.0" x2="318.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="92.0" x2="318.0" y2="92.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="52.0" x2="318.0" y2="52.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="318.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="212.0" x2="327.0" y2="212.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="332.0" x2="38.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M322.0 208.0L328.0 212.0L322.0 216.0M34.0 8.0L38.0 2.0L42.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="59.7,332.0 60.2,317.8 61.3,282.7 62.5,252.3 63.7,225.9 64.8,202.9 66.0,182.8 67.2,165.1 68.3,149.6 69.5,135.9 70.7,123.8 71.8,113.1 73.0,103.6 74.2,95.2 75.3,87.8 76.5,81.2 77.7,75.3 78.8,70.2 80.0,65.6 81.2,61.6 82.3,58.0 83.5,54.9 84.7,52.2 85.8,49.9 87.0,47.8 88.2,46.1 89.3,44.6 90.5,43.4 91.7,42.4 92.8,41.6 94.0,41.0 95.2,40.5 96.3,40.2 97.5,40.1 98.7,40.0 99.8,40.1 101.0,40.4 102.2,40.7 103.3,41.1 104.5,41.6 105.7,42.2 106.8,42.8 108.0,43.6 109.2,44.4 110.3,45.2 111.5,46.1 112.7,47.1 113.8,48.1 115.0,49.1 116.2,50.2 117.3,51.3 118.5,52.5 119.7,53.7 120.8,54.9 122.0,56.2 123.2,57.5 124.3,58.8 125.5,60.1 126.7,61.5 127.8,62.8 129.0,64.2 130.2,65.6 131.3,67.0 132.5,68.5 133.7,69.9 134.8,71.4 136.0,72.9 137.2,74.4 138.3,75.9 139.5,77.4 140.7,78.9 141.8,80.4 143.0,81.9 144.2,83.5 145.3,85.0 146.5,86.6 147.7,88.1 148.8,89.7 150.0,91.3 151.2,92.8 152.3,94.4 153.5,96.0 154.7,97.6 155.8,99.1 157.0,100.7 158.2,102.3 159.3,103.9 160.5,105.5 161.7,107.1 162.8,108.7 164.0,110.3 165.2,111.9 166.3,113.5 167.5,115.1 168.7,116.6 169.8,118.2 171.0,119.8 172.2,121.4 173.3,123.0 174.5,124.6 175.7,126.2 176.8,127.8 178.0,129.4 179.2,131.0 180.3,132.6 181.5,134.2 182.7,135.8 183.8,137.4 185.0,138.9 186.2,140.5 187.3,142.1 188.5,143.7 189.7,145.3 190.8,146.9 192.0,148.4 193.2,150.0 194.3,151.6 195.5,153.2 196.7,154.8 197.8,156.3 199.0,157.9 200.2,159.5 201.3,161.0 202.5,162.6 203.7,164.2 204.8,165.7 206.0,167.3 207.2,168.8 208.3,170.4 209.5,172.0 210.7,173.5 211.8,175.1 213.0,176.6 214.2,178.2 215.3,179.7 216.5,181.2 217.7,182.8 218.8,184.3 220.0,185.9 221.2,187.4 222.3,188.9 223.5,190.5 224.7,192.0 225.8,193.5 227.0,195.1 228.2,196.6 229.3,198.1 230.5,199.6 231.7,201.1 232.8,202.7 234.0,204.2 235.2,205.7 236.3,207.2 237.5,208.7 238.7,210.2 239.8,211.7 241.0,213.2 242.2,214.7 243.3,216.2 244.5,217.7 245.7,219.2 246.8,220.7 248.0,222.2 249.2,223.7 250.3,225.2 251.5,226.7 252.7,228.2 253.8,229.7 255.0,231.2 256.2,232.6 257.3,234.1 258.5,235.6 259.7,237.1 260.8,238.5 262.0,240.0 263.2,241.5 264.3,243.0 265.5,244.4 266.7,245.9 267.8,247.4 269.0,248.8 270.2,250.3 271.3,251.8 272.5,253.2 273.7,254.7 274.8,256.1 276.0,257.6 277.2,259.0 278.3,260.5 279.5,261.9 280.7,263.4 281.8,264.8 283.0,266.3 284.2,267.7 285.3,269.2 286.5,270.6 287.7,272.0 288.8,273.5 290.0,274.9 291.2,276.4 292.3,277.8 293.5,279.2 294.7,280.7 295.8,282.1 297.0,283.5 298.2,284.9 299.3,286.4 300.5,287.8 301.7,289.2 302.8,290.6 304.0,292.1 305.2,293.5 306.3,294.9 307.5,296.3 308.7,297.7 309.8,299.1 311.0,300.6 312.2,302.0 313.3,303.4 314.5,304.8 315.7,306.2 316.8,307.6 318.0,309.0" fill="none" stroke="#FF5A4E" stroke-width="2.3" stroke-linejoin="round"/><line x1="92.4" y1="12.0" x2="318.0" y2="321.1" stroke="#0E8F70" stroke-width="1.6" stroke-dasharray="5 4"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="226.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="78.0" y="226.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="118.0" y="226.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="158.0" y="226.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="198.0" y="226.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="231.0" y="226.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="278.0" y="226.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="318.0" y="226.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="336.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="296.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="256.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−0,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="176.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">0,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="96.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="56.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2,5</text><circle cx="169.9" cy="118.3" r="3.4" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="179.9" y="110.3" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">A</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="79.6" y="305.6" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">C₂</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="128.4" y="32.0" fill="#0E8F70" font-size="13" text-anchor="middle" font-weight="700">T₂</text></svg></figure>


1. On considère une primitive $F_{2}$ de la fonction $f_{2}$ sur $]0 \,;\, +\infty[$.
   Avec la précision permise par le graphique, donner les variations de la fonction $F_{2}$ sur l’intervalle $]0 \,;\, 3]$.
2. Parmi les trois courbes ci-dessous, indiquer celle qui représente $f_{2}'$ et celle qui représente $f_{2}''$.
   Justifier.

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 266 246" width="186" height="172" font-family="Inter"><line x1="38.0" y1="12.0" x2="38.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="68.0" y1="12.0" x2="68.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="98.0" y1="12.0" x2="98.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="128.0" y1="12.0" x2="128.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="158.0" y1="12.0" x2="158.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="188.0" y1="12.0" x2="188.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="218.0" y1="12.0" x2="218.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="248.0" y1="12.0" x2="248.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="222.0" x2="248.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="192.0" x2="248.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="162.0" x2="248.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="132.0" x2="248.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="102.0" x2="248.0" y2="102.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="72.0" x2="248.0" y2="72.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="42.0" x2="248.0" y2="42.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="248.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="132.0" x2="257.0" y2="132.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="222.0" x2="38.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M252.0 128.0L258.0 132.0L252.0 136.0M34.0 8.0L38.0 2.0L42.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="73.5,12.0 73.9,19.4 74.8,35.2 75.6,49.6 76.5,62.7 77.4,74.6 78.2,85.5 79.1,95.5 80.0,104.7 80.9,113.0 81.8,120.7 82.6,127.8 83.5,134.3 84.4,140.3 85.2,145.8 86.1,150.9 87.0,155.6 87.9,159.9 88.8,163.9 89.6,167.6 90.5,171.1 91.4,174.3 92.2,177.2 93.1,180.0 94.0,182.5 94.9,184.9 95.8,187.0 96.6,189.1 97.5,191.0 98.4,192.7 99.2,194.4 100.1,195.9 101.0,197.3 101.9,198.6 102.8,199.9 103.6,201.0 104.5,202.0 105.4,203.0 106.2,203.9 107.1,204.8 108.0,205.6 108.9,206.3 109.8,207.0 110.6,207.6 111.5,208.2 112.4,208.8 113.2,209.3 114.1,209.7 115.0,210.2 115.9,210.6 116.8,210.9 117.6,211.3 118.5,211.6 119.4,211.9 120.2,212.1 121.1,212.4 122.0,212.6 122.9,212.8 123.8,213.0 124.6,213.1 125.5,213.3 126.4,213.4 127.2,213.5 128.1,213.6 129.0,213.7 129.9,213.8 130.8,213.9 131.6,213.9 132.5,214.0 133.4,214.0 134.2,214.0 135.1,214.1 136.0,214.1 136.9,214.1 137.8,214.1 138.6,214.1 139.5,214.0 140.4,214.0 141.2,214.0 142.1,214.0 143.0,213.9 143.9,213.9 144.8,213.8 145.6,213.8 146.5,213.7 147.4,213.7 148.2,213.6 149.1,213.6 150.0,213.5 150.9,213.4 151.8,213.4 152.6,213.3 153.5,213.2 154.4,213.1 155.2,213.1 156.1,213.0 157.0,212.9 157.9,212.8 158.8,212.7 159.6,212.6 160.5,212.5 161.4,212.5 162.2,212.4 163.1,212.3 164.0,212.2 164.9,212.1 165.8,212.0 166.6,211.9 167.5,211.8 168.4,211.7 169.2,211.6 170.1,211.5 171.0,211.4 171.9,211.3 172.8,211.2 173.6,211.2 174.5,211.1 175.4,211.0 176.2,210.9 177.1,210.8 178.0,210.7 178.9,210.6 179.8,210.5 180.6,210.4 181.5,210.3 182.4,210.2 183.2,210.1 184.1,210.0 185.0,209.9 185.9,209.8 186.8,209.7 187.6,209.6 188.5,209.5 189.4,209.4 190.2,209.4 191.1,209.3 192.0,209.2 192.9,209.1 193.8,209.0 194.6,208.9 195.5,208.8 196.4,208.7 197.2,208.6 198.1,208.5 199.0,208.5 199.9,208.4 200.8,208.3 201.6,208.2 202.5,208.1 203.4,208.0 204.2,207.9 205.1,207.8 206.0,207.8 206.9,207.7 207.8,207.6 208.6,207.5 209.5,207.4 210.4,207.3 211.2,207.3 212.1,207.2 213.0,207.1 213.9,207.0 214.8,206.9 215.6,206.9 216.5,206.8 217.4,206.7 218.2,206.6 219.1,206.5 220.0,206.5 220.9,206.4 221.8,206.3 222.6,206.2 223.5,206.2 224.4,206.1 225.2,206.0 226.1,205.9 227.0,205.9 227.9,205.8 228.8,205.7 229.6,205.7 230.5,205.6 231.4,205.5 232.2,205.5 233.1,205.4 234.0,205.3 234.9,205.2 235.8,205.2 236.6,205.1 237.5,205.0 238.4,205.0 239.2,204.9 240.1,204.8 241.0,204.8 241.9,204.7 242.8,204.6 243.6,204.6 244.5,204.5 245.4,204.5 246.2,204.4 247.1,204.3 248.0,204.3" fill="none" stroke="#FF5A4E" stroke-width="2.3" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="68.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="98.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="128.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="158.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="188.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="218.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="248.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="226.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="166.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−0,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="106.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">0,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="76.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="46.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text></svg><figcaption>Courbe 1</figcaption></figure><figure class="fig"><svg viewBox="0 0 266 246" width="186" height="172" font-family="Inter"><line x1="38.0" y1="12.0" x2="38.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="68.0" y1="12.0" x2="68.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="98.0" y1="12.0" x2="98.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="128.0" y1="12.0" x2="128.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="158.0" y1="12.0" x2="158.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="188.0" y1="12.0" x2="188.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="218.0" y1="12.0" x2="218.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="248.0" y1="12.0" x2="248.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="222.0" x2="248.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="192.0" x2="248.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="162.0" x2="248.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="132.0" x2="248.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="102.0" x2="248.0" y2="102.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="72.0" x2="248.0" y2="72.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="42.0" x2="248.0" y2="42.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="248.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="132.0" x2="257.0" y2="132.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="222.0" x2="38.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M252.0 128.0L258.0 132.0L252.0 136.0M34.0 8.0L38.0 2.0L42.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="101.5,222.0 101.9,219.0 102.8,212.9 103.6,207.3 104.5,202.0 105.4,197.1 106.2,192.5 107.1,188.3 108.0,184.3 108.9,180.5 109.8,177.1 110.6,173.8 111.5,170.8 112.4,167.9 113.2,165.3 114.1,162.8 115.0,160.4 115.9,158.3 116.8,156.2 117.6,154.3 118.5,152.5 119.4,150.8 120.2,149.2 121.1,147.7 122.0,146.3 122.9,145.0 123.8,143.7 124.6,142.6 125.5,141.5 126.4,140.5 127.2,139.5 128.1,138.6 129.0,137.7 129.9,136.9 130.8,136.2 131.6,135.5 132.5,134.8 133.4,134.2 134.2,133.6 135.1,133.0 136.0,132.5 136.9,132.0 137.8,131.6 138.6,131.1 139.5,130.7 140.4,130.3 141.2,130.0 142.1,129.6 143.0,129.3 143.9,129.0 144.8,128.8 145.6,128.5 146.5,128.2 147.4,128.0 148.2,127.8 149.1,127.6 150.0,127.4 150.9,127.2 151.8,127.1 152.6,126.9 153.5,126.8 154.4,126.7 155.2,126.5 156.1,126.4 157.0,126.3 157.9,126.2 158.8,126.1 159.6,126.0 160.5,126.0 161.4,125.9 162.2,125.8 163.1,125.8 164.0,125.7 164.9,125.7 165.8,125.6 166.6,125.6 167.5,125.6 168.4,125.5 169.2,125.5 170.1,125.5 171.0,125.5 171.9,125.5 172.8,125.5 173.6,125.4 174.5,125.4 175.4,125.4 176.2,125.4 177.1,125.4 178.0,125.4 178.9,125.4 179.8,125.5 180.6,125.5 181.5,125.5 182.4,125.5 183.2,125.5 184.1,125.5 185.0,125.5 185.9,125.6 186.8,125.6 187.6,125.6 188.5,125.6 189.4,125.6 190.2,125.7 191.1,125.7 192.0,125.7 192.9,125.7 193.8,125.8 194.6,125.8 195.5,125.8 196.4,125.9 197.2,125.9 198.1,125.9 199.0,125.9 199.9,126.0 200.8,126.0 201.6,126.0 202.5,126.1 203.4,126.1 204.2,126.1 205.1,126.2 206.0,126.2 206.9,126.2 207.8,126.3 208.6,126.3 209.5,126.3 210.4,126.4 211.2,126.4 212.1,126.4 213.0,126.5 213.9,126.5 214.8,126.6 215.6,126.6 216.5,126.6 217.4,126.7 218.2,126.7 219.1,126.7 220.0,126.8 220.9,126.8 221.8,126.8 222.6,126.9 223.5,126.9 224.4,126.9 225.2,127.0 226.1,127.0 227.0,127.0 227.9,127.1 228.8,127.1 229.6,127.1 230.5,127.2 231.4,127.2 232.2,127.2 233.1,127.3 234.0,127.3 234.9,127.3 235.8,127.4 236.6,127.4 237.5,127.4 238.4,127.5 239.2,127.5 240.1,127.5 241.0,127.5 241.9,127.6 242.8,127.6 243.6,127.6 244.5,127.7 245.4,127.7 246.2,127.7 247.1,127.8 248.0,127.8" fill="none" stroke="#FF5A4E" stroke-width="2.3" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="68.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="98.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="128.0" y="126.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="158.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="188.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="218.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="248.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="226.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="166.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−0,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="106.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">0,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="76.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="46.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text></svg><figcaption>Courbe 2</figcaption></figure><figure class="fig"><svg viewBox="0 0 266 246" width="186" height="172" font-family="Inter"><line x1="38.0" y1="12.0" x2="38.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="68.0" y1="12.0" x2="68.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="98.0" y1="12.0" x2="98.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="128.0" y1="12.0" x2="128.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="158.0" y1="12.0" x2="158.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="188.0" y1="12.0" x2="188.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="218.0" y1="12.0" x2="218.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="248.0" y1="12.0" x2="248.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="222.0" x2="248.0" y2="222.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="192.0" x2="248.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="162.0" x2="248.0" y2="162.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="132.0" x2="248.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="102.0" x2="248.0" y2="102.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="72.0" x2="248.0" y2="72.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="42.0" x2="248.0" y2="42.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="248.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="132.0" x2="257.0" y2="132.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="222.0" x2="38.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M252.0 128.0L258.0 132.0L252.0 136.0M34.0 8.0L38.0 2.0L42.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="68.0,222.0 71.8,217.2 75.5,212.5 79.3,207.9 83.1,203.5 87.0,199.1 91.0,194.9 95.0,190.7 99.1,186.7 103.3,182.7 107.7,178.8 112.1,175.1 116.8,171.4 121.5,167.8 126.5,164.2 131.6,160.7 136.9,157.3 142.4,154.0 148.2,150.7 154.1,147.5 160.4,144.3 166.8,141.2 173.6,138.1 180.7,135.0 188.0,132.0 188.0,132.0 192.4,130.2 196.5,128.6 200.4,127.0 204.1,125.6 207.6,124.2 210.9,122.9 214.0,121.7 216.9,120.5 219.6,119.5 222.2,118.5 224.7,117.6 227.0,116.7 229.2,116.0 231.3,115.2 233.2,114.6 235.1,114.0 236.9,113.4 238.6,112.9 240.3,112.4 241.9,112.0 243.5,111.6 245.0,111.3 246.5,111.0 248.0,110.7" fill="none" stroke="#FF5A4E" stroke-width="2.3" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="68.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="98.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="128.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="158.0" y="126.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="188.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="218.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="248.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="226.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="166.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−0,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="106.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">0,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="76.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="46.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text></svg><figcaption>Courbe 3</figcaption></figure></div>


**Partie B : étude d’un second cas particulier**
Dans cette partie on se place dans le cas $k=1$.
On considère la fonction $f_{1}$ définie sur $]0 \,;\, +\infty[$ par :
$$f_{1}(x)=1-x+\dfrac{1+\ln x}{x}$$

1. a. Montrer que pour tout réel $x>0$ :
      $$f_{1}'(x)=-1-\dfrac{\ln x}{x^{2}}$$
   b. Déterminer la limite de $f_{1}'(x)$ lorsque $x$ tend vers $+\infty$.
2. On admet que :
   - l’axe des ordonnées est une asymptote de la courbe de $f_{1}'$ ;
   - pour tout réel $x>0$, $f_{1}''(x) = \dfrac{2 \ln x-1}{x^{3}}$.

   On donne ci-dessous le tableau de variations de $f_{1}'$ sur l’intervalle $]0 \,;\, +\infty[$.

   <figure class="fig"><svg viewBox="0 0 398 132" width="398" height="132" font-family="Inter"><rect x="4" y="4" width="390" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="394.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f₁′</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">0</text><text x="232.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">√e</text><text x="372.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><line x1="90.0" y1="36.0" x2="90.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="94.0" y1="36.0" x2="94.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.2"/><text x="112.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">+∞</text><text x="232.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−1 − 1/(2e)</text><text x="372.0" y="79.6" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−1</text><line x1="124.0" y1="70.2" x2="204.4" y2="105.8" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="207.1,107.0 202.4,101.8 200.1,107.0" fill="#2F5BFF"/><line x1="265.8" y1="107.5" x2="353.0" y2="80.5" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="355.8,79.6 348.9,78.8 350.6,84.2" fill="#2F5BFF"/></svg></figure>


   a. Justifier les variations de la fonction $f_{1}'$ sur l’intervalle $]0 \,;\, +\infty[$ et la valeur de l’extremum.
   b. Justifier la limite de la fonction $f_{1}'$ en $0$.
   c. Montrer qu’il existe une unique solution $\alpha$ à l’équation $f_{1}'(x)=0$ sur $]0 \,;\, +\infty[$.
      En déduire que $f_{1}$ admet un maximum sur l’intervalle $]0 \,;\, +\infty[$.
   d. Recopier et compléter les pointillés du programme écrit en langage Python ci-dessous, afin qu’il renvoie une valeur approchée à $10^{-2}$ près de la solution $\alpha$ de l’équation $f_{1}'(x)=0$ sur $]0 \,;\, +\infty[$.

      ```
      def d(x):
          return -1 - ln(x)/x**2

      def alpha():
          u = 0.5
          while d(u) ... 0:
              u = ...
          return u
      ```

      On rappelle que `x**2` désigne $x^{2}$. Ici, `ln` désigne la fonction logarithme népérien.

**Partie C : $k$ quelconque**
On considère la fonction $h$ définie sur $]0 \,;\, +\infty[$ par
$$h(x)=\dfrac{1+\ln x}{x}$$
et la fonction $H$ définie sur $]0 \,;\, +\infty[$ par
$$H(x)=\dfrac{1}{2}(1+\ln x)^{2}.$$
On admet que $H$ est dérivable sur $]0 \,;\, +\infty[$.

1. Montrer que la fonction $H$ est une primitive de $h$.

On rappelle que $k$ est un réel strictement positif et que $f_{k}$ est la fonction définie sur $]0 \,;\, +\infty[$ par :
$$f_{k}(x)=1 - x + \dfrac{k(1 + \ln x)}{x}$$

2. Existe-t-il une valeur de $k$ pour laquelle la valeur moyenne de la fonction $f_{k}$ sur l’intervalle $[1 \,;\, \mathrm{e}]$ est égale à $0$ ? Justifier.

::: corrige
**Partie A**

1. $F_2' = f_2$, donc les variations de $F_2$ dépendent du signe de $f_2$. Sur le graphique, $\mathcal{C}_2$ coupe l’axe des abscisses pour $x \approx 0{,}3$ et $x \approx 2{,}5$. Elle est au-dessus de l’axe entre ces deux valeurs, et en dessous ailleurs.
   $F_2$ est décroissante sur $]0 \,;\, 0{,}3]$, croissante sur $[0{,}3 \,;\, 2{,}5]$ et décroissante sur $[2{,}5 \,;\, 3]$ (bornes approchées).
2. **La courbe 1 représente $f_2'$.** Sur le graphique, $f_2$ est croissante jusqu’à environ $0{,}75$, puis décroissante : $f_2'$ est positive, s’annule vers $0{,}75$, puis est négative. Seule la courbe 1 convient.
   **La courbe 2 représente $f_2''$.** $\mathcal{C}_2$ a un point d’inflexion $A$ d’abscisse environ $1{,}65$. Elle est en dessous de ses tangentes avant $A$ et au-dessus après : $f_2''$ est négative, s’annule vers $1{,}65$, puis est positive. La courbe 2 convient, alors que la courbe 3 s’annule vers $2{,}5$.

**Partie B**

1. a. $f_1'(x) = -1 + \dfrac{\frac{1}{x} \times x - (1 + \ln x)}{x^2} = -1 - \dfrac{\ln x}{x^2}$
   b. Par croissances comparées, $\dfrac{\ln x}{x^2}$ tend vers $0$ en $+\infty$, donc $\lim\limits_{x \to +\infty} f_1'(x) = -1$.
2. a. $x^3 > 0$, donc $f_1''(x)$ est du signe de $2\ln x - 1$. Or $2\ln x - 1 \geqslant 0 \iff \ln x \geqslant \dfrac{1}{2} \iff x \geqslant \sqrt{\mathrm{e}}$. Donc $f_1'$ est décroissante sur $\left]0 \,;\, \sqrt{\mathrm{e}}\right]$ et croissante sur $\left[\sqrt{\mathrm{e}} \,;\, +\infty\right[$.
      Le minimum est $f_1'\left(\sqrt{\mathrm{e}}\right) = -1 - \dfrac{\frac{1}{2}}{\mathrm{e}} = -1 - \dfrac{1}{2\mathrm{e}}$.
   b. En $0$, $\ln x$ tend vers $-\infty$ et $\dfrac{1}{x^2}$ tend vers $+\infty$. Par produit, $\dfrac{\ln x}{x^2}$ tend vers $-\infty$, donc $f_1'(x)$ tend vers $+\infty$.
   c. Sur $\left]0 \,;\, \sqrt{\mathrm{e}}\right]$, $f_1'$ est continue et strictement décroissante, de $+\infty$ à $-1 - \dfrac{1}{2\mathrm{e}} < 0$. D’après le théorème des valeurs intermédiaires, l’équation $f_1'(x) = 0$ y admet une unique solution $\alpha$.
      Sur $\left[\sqrt{\mathrm{e}} \,;\, +\infty\right[$, $\ln x > 0$, donc $f_1'(x) < -1$ : il n’y a pas de solution.
      $\alpha$ est donc l’unique solution sur $]0 \,;\, +\infty[$. $f_1'$ est positive avant $\alpha$ et négative après : $f_1$ est croissante, puis décroissante. Elle admet un maximum en $\alpha$.
   d. Au départ, $f_1'(0{,}5) > 0$, donc $0{,}5 < \alpha$. On avance par pas de $0{,}01$ tant que $f_1'(u)$ est strictement positif.
      ```
      def d(x):
          return -1 - ln(x)/x**2

      def alpha():
          u = 0.5
          while d(u) > 0:
              u = u + 0.01
          return u
      ```
      *Remarque :* la fonction renvoie environ $0{,}66$, et $\alpha \approx 0{,}653$.

**Partie C**

1. $H$ est de la forme $\dfrac{1}{2}u^2$, avec $u(x) = 1 + \ln x$ et $u'(x) = \dfrac{1}{x}$. Donc $H'(x) = \dfrac{1}{2} \times 2u'(x)u(x) = \dfrac{1 + \ln x}{x} = h(x)$ : $H$ est une primitive de $h$.
2. La valeur moyenne est $\dfrac{1}{\mathrm{e} - 1}\displaystyle\int_1^{\mathrm{e}} f_k(x)\,\mathrm{d}x$. Elle est nulle si et seulement si l’intégrale est nulle.
   $\displaystyle\int_1^{\mathrm{e}} (1 - x)\,\mathrm{d}x = \left[-\dfrac{(x - 1)^2}{2}\right]_1^{\mathrm{e}} = -\dfrac{(\mathrm{e} - 1)^2}{2}$ et $\displaystyle\int_1^{\mathrm{e}} h(x)\,\mathrm{d}x = H(\mathrm{e}) - H(1) = \dfrac{4}{2} - \dfrac{1}{2} = \dfrac{3}{2}$
   Donc $\displaystyle\int_1^{\mathrm{e}} f_k(x)\,\mathrm{d}x = -\dfrac{(\mathrm{e} - 1)^2}{2} + \dfrac{3k}{2}$. Cette intégrale est nulle pour $k = \dfrac{(\mathrm{e} - 1)^2}{3}$.
   Ce nombre est strictement positif (environ $0{,}98$) : oui, une telle valeur de $k$ existe.

*À revoir : chapitre 4 (continuité), chapitre 5 (dérivation et convexité), chapitre 6 (logarithme), chapitre 9 (calcul intégral).*
:::

