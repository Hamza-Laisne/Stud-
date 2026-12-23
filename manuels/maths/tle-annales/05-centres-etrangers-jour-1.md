---
titre: Centres étrangers 2026, jour 1
niveau: Bac spécialité
matiere: maths
numero: 5
type: sujet
epreuve: bac
objectifs: Loi binomiale et concentration | Vrai ou faux | Le cube | Logarithme, suite d’intégrales et Python
---

<p class="src">Baccalauréat général, épreuve de spécialité mathématiques, session 2026. Sujet recopié d’après la transcription de l’APMEP.</p>

#### Exercice Les lames d’escrime {5 points}
La fédération internationale d’escrime établit des normes de fabrication sur les lames des armes des tireurs afin de garantir au maximum leur sécurité.
Pour tester la conformité de l’acier employé, la lame est pliée puis redressée toutes les secondes jusqu’à la rupture.
La lame est conforme si la rupture intervient après plus de cinq heures de test.
Un équipementier d’escrime se fournit auprès de trois fabricants de lames.
Son stock est composé de $60$ % de lames du fournisseur $A$, de $12$ % de lames du fournisseur $B$, le reste venant du fournisseur $C$.
Une étude qualité a montré que :
- $90$ % des lames du fournisseur $A$ étaient conformes ;
- $95$ % des lames du fournisseur $B$ étaient conformes ;
- $85$ % des lames du fournisseur $C$ étaient conformes.

**Partie A**
Un contrôle est déclenché sur une des lames vendues par l’équipementier.
On considère les évènements suivants :
- $A$ : « La lame testée provient du fournisseur $A$ » ;
- $B$ : « La lame testée provient du fournisseur $B$ » ;
- $C$ : « La lame testée provient du fournisseur $C$ » ;
- $T$ : « La lame testée est conforme ».

On note $\overline{T}$ l’évènement contraire de $T$.

1. Recopier et compléter l’arbre de probabilité ci-dessous représentant la situation.

   <figure class="fig"><svg viewBox="0 0 280 214" width="280" height="214" font-family="Inter"><text x="245.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">T</text><text x="245.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">T</text><line x1="245.0" y1="47.0" x2="254.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><text x="245.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">T</text><text x="245.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">T</text><line x1="245.0" y1="115.0" x2="254.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><text x="245.0" y="163.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">T</text><text x="245.0" y="197.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">T</text><line x1="245.0" y1="183.0" x2="254.6" y2="183.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="180.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><line x1="14.0" y1="107.0" x2="113.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="72.9" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="14.0" y1="107.0" x2="113.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="111.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="14.0" y1="107.0" x2="113.0" y2="175.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="149.1" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="39.0" x2="239.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="39.0" x2="239.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="107.0" x2="239.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="101.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="107.0" x2="239.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="120.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="175.0" x2="239.0" y2="158.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="169.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="175.0" x2="239.0" y2="192.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="188.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text></svg></figure>


2. Déterminer $P\big(A \cap \overline{T}\,\big)$ et interpréter ce résultat dans le contexte de l’exercice.
3. Démontrer que la probabilité que la lame testée soit conforme est de $0{,}892$.
4. Sachant que la lame testée n’est pas conforme, déterminer la probabilité qu’elle provienne du fournisseur $B$. *On donnera la valeur arrondie au millième.*

**Partie B**
D’après la **partie A**, la probabilité qu’une lame de l’équipementier ne soit pas conforme est égale à $0{,}108$.
Lors d’une compétition d’escrime, l’équipementier apporte un échantillon de $75$ lames provenant de son stock.
On considère qu’il les a choisies au hasard et de manière indépendante.
De plus son stock de lames est suffisamment grand pour que ce choix puisse être assimilé à un tirage avec remise.
On désigne par $X$ la variable aléatoire égale au nombre de lames non conformes dans cet échantillon.

1. On admet que la variable aléatoire $X$ suit une loi binomiale.
   Préciser ses paramètres.
2. Calculer la probabilité que $6$ lames exactement soient non conformes dans cet échantillon. *On arrondira le résultat au millième.*
3. L’équipementier affirme que la probabilité qu’il y ait strictement plus de $8$ lames non conformes dans cet échantillon est inférieure à $50$ %.
   A-t-il raison ?

**Partie C**
Soit $n$ un entier strictement positif désignant le nombre de compétitions durant lesquelles l’équipementier est présent.
Il apporte à chaque fois un échantillon de $75$ lames.
Les variables aléatoires $X_{1}$, …, $X_{n}$, que l’on considère indépendantes, donnent pour chaque échantillon le nombre de lames non conformes.

On pose $M_{n}=\dfrac{X_{1}+X_{2}+\cdots+X_{n}}{n}$.

1. Déterminer l’espérance $E\left(M_{n}\right)$ et la variance $V\left(M_{n}\right)$ de la variable aléatoire $M_{n}$.
2. Justifier l’inégalité suivante, pour tout entier naturel $n$ non nul :
   $$P\left(\left|M_{n}-8{,}1\right| \geqslant 2\right) \leqslant \dfrac{1{,}8063}{n}.$$
3. Déterminer une valeur de l’entier $n$ à partir de laquelle $P\left(\left|M_{n}-8{,}1\right|<2\right) \geqslant 0{,}95$.
   Interpréter ce résultat dans le contexte de l’exercice.

::: corrige
**Partie A**

1. $P(C) = 1 - 0{,}6 - 0{,}12 = 0{,}28$

<figure class="fig"><svg viewBox="0 0 280 214" width="280" height="214" font-family="Inter"><text x="245.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">T</text><text x="245.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">T</text><line x1="245.0" y1="47.0" x2="254.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><text x="245.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">T</text><text x="245.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">T</text><line x1="245.0" y1="115.0" x2="254.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><text x="245.0" y="163.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">T</text><text x="245.0" y="197.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">T</text><line x1="245.0" y1="183.0" x2="254.6" y2="183.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="180.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><line x1="14.0" y1="107.0" x2="113.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="72.9" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,6</text><line x1="14.0" y1="107.0" x2="113.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="111.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,12</text><line x1="14.0" y1="107.0" x2="113.0" y2="175.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="149.1" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,28</text><line x1="140.0" y1="39.0" x2="239.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,9</text><line x1="140.0" y1="39.0" x2="239.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,1</text><line x1="140.0" y1="107.0" x2="239.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="101.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,95</text><line x1="140.0" y1="107.0" x2="239.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="120.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,05</text><line x1="140.0" y1="175.0" x2="239.0" y2="158.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="169.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,85</text><line x1="140.0" y1="175.0" x2="239.0" y2="192.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="188.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,15</text></svg></figure>


2. $P(A \cap \overline{T}) = 0{,}6 \times 0{,}1 = 0{,}06$. La probabilité que la lame testée provienne du fournisseur $A$ et ne soit pas conforme est $0{,}06$.
3. $A$, $B$ et $C$ forment une partition de l’univers. D’après la formule des probabilités totales :
   $P(T) = 0{,}6 \times 0{,}9 + 0{,}12 \times 0{,}95 + 0{,}28 \times 0{,}85 = 0{,}54 + 0{,}114 + 0{,}238 = 0{,}892$
4. $P(\overline{T}) = 1 - 0{,}892 = 0{,}108$, donc $P_{\overline{T}}(B) = \dfrac{0{,}12 \times 0{,}05}{0{,}108} = \dfrac{0{,}006}{0{,}108} \approx 0{,}056$.

**Partie B**

1. $X$ suit la loi binomiale de paramètres $n = 75$ et $p = 0{,}108$.
2. $P(X = 6) = \dbinom{75}{6} \times 0{,}108^6 \times 0{,}892^{69} \approx 0{,}120$
3. $P(X > 8) = 1 - P(X \leqslant 8) \approx 0{,}422$. Cette probabilité est inférieure à $50$ % : l’équipementier a raison.

**Partie C**

1. $E(X_1) = 75 \times 0{,}108 = 8{,}1$ et $V(X_1) = 75 \times 0{,}108 \times 0{,}892 = 7{,}2252$.
   $M_n$ est la moyenne d’un échantillon de taille $n$ : $E(M_n) = 8{,}1$ et $V(M_n) = \dfrac{7{,}2252}{n}$.
2. D’après l’inégalité de Bienaymé-Tchebychev, $P(|M_n - 8{,}1| \geqslant 2) \leqslant \dfrac{V(M_n)}{2^2} = \dfrac{7{,}2252}{4n} = \dfrac{1{,}8063}{n}$.
3. $P(|M_n - 8{,}1| < 2) \geqslant 1 - \dfrac{1{,}8063}{n}$. Il suffit que $\dfrac{1{,}8063}{n} \leqslant 0{,}05$, soit $n \geqslant \dfrac{1{,}8063}{0{,}05} = 36{,}126$.
   On peut prendre $n = 37$. À partir de $37$ compétitions, la probabilité que le nombre moyen de lames non conformes par échantillon soit strictement compris entre $6{,}1$ et $10{,}1$ est d’au moins $0{,}95$.

*À revoir : chapitre 11 (loi binomiale), chapitre 12 (sommes de variables aléatoires), chapitre 13 (concentration).*
:::

#### Exercice Vrai ou faux {5 points}
*Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse.
Chaque réponse doit être justifiée. Une réponse non justifiée ne rapporte aucun point. Dans cet exercice, les questions sont indépendantes les unes des autres.*

1. On considère l’équation différentielle suivante où $y$ est une fonction de la variable réelle $x$ définie et dérivable sur $\mathbb{R}$.
   $$(E) : \quad y'+y=2 \cos (x)$$
   **Affirmation 1 :** La fonction $f$ définie sur $\mathbb{R}$ par $f(x)=4 \mathrm{e}^{-x}+\cos (x)+\sin (x)$ est solution de l’équation différentielle $(E)$.
2. On considère les fonctions $f$ et $g$ définies sur $\mathbb{R}$ par $f(x)=2 x$ et $g(x)=\sin (x)$.
   On note $\mathcal{C}_{f}$ la courbe représentative de la fonction $f$ dans un repère et $\mathcal{C}_{g}$ celle de la fonction $g$.
   **Affirmation 2 :** Les courbes $\mathcal{C}_{f}$ et $\mathcal{C}_{g}$ ont un seul point d’intersection.
3. On considère la suite $(v_{n})$ définie pour tout entier naturel $n$ par :
   $$v_{n}=\dfrac{2 n+\sin (n)}{n+1}$$
   **Affirmation 3 :** La suite $\left(v_{n}\right)$ diverge.
4. On considère la suite $(u_{n})$ définie par $u_{1}=1$ et pour tout entier naturel $n$ supérieur ou égal à $1$ :
   $$u_{n+1}=u_{n}+ 2n + 1$$
   **Affirmation 4 :** Pour tout entier naturel $n$ supérieur ou égal à $1$ on a $u_{n}= n^{2}$.
5. On considère la suite $(u_{n})$ définie, pour tout entier naturel $n$, par $u_{n}=\mathrm{e}^{-n}$.
   On pose, pour tout entier naturel $n$, $S_{n}=u_{0}+u_{1}+u_{2}+\cdots+u_{n}$.
   **Affirmation 5 :** $\lim\limits_{n \to +\infty} S_{n}=\dfrac{\mathrm{e}}{\mathrm{e}-1}$

::: corrige
1. **Affirmation 1 : vraie.** $f'(x) = -4\mathrm{e}^{-x} - \sin(x) + \cos(x)$.
   $f'(x) + f(x) = -4\mathrm{e}^{-x} - \sin(x) + \cos(x) + 4\mathrm{e}^{-x} + \cos(x) + \sin(x) = 2\cos(x)$
2. **Affirmation 2 : vraie.** On pose $h(x) = 2x - \sin(x)$. $h'(x) = 2 - \cos(x) > 0$, car $\cos(x) \leqslant 1$ : $h$ est strictement croissante sur $\mathbb{R}$.
   Comme $h(0) = 0$, l’équation $f(x) = g(x)$ a une seule solution, $x = 0$. Les courbes se coupent uniquement à l’origine.
3. **Affirmation 3 : fausse.** $-1 \leqslant \sin(n) \leqslant 1$, donc $\dfrac{2n - 1}{n + 1} \leqslant v_n \leqslant \dfrac{2n + 1}{n + 1}$.
   En divisant le numérateur et le dénominateur par $n$, on voit que les deux bornes tendent vers $2$. D’après le théorème des gendarmes, $(v_n)$ converge vers $2$.
4. **Affirmation 4 : vraie.** On le démontre par récurrence.
   **Initialisation.** $u_1 = 1 = 1^2$ : la propriété est vraie au rang $1$.
   **Hérédité.** On suppose que $u_n = n^2$ pour un entier $n \geqslant 1$. Alors $u_{n+1} = n^2 + 2n + 1 = (n + 1)^2$ : la propriété est vraie au rang $n + 1$.
   **Conclusion.** Pour tout entier $n \geqslant 1$, $u_n = n^2$.
5. **Affirmation 5 : vraie.** $u_n = \left(\mathrm{e}^{-1}\right)^n$ : $(u_n)$ est géométrique de raison $\mathrm{e}^{-1}$ et de premier terme $1$.
   $S_n = \dfrac{1 - \left(\mathrm{e}^{-1}\right)^{n+1}}{1 - \mathrm{e}^{-1}}$. Comme $0 < \mathrm{e}^{-1} < 1$, $\lim\limits_{n \to +\infty} S_n = \dfrac{1}{1 - \mathrm{e}^{-1}} = \dfrac{\mathrm{e}}{\mathrm{e} - 1}$.

*À revoir : chapitre 1 (récurrence), chapitre 2 (limites de suites), chapitre 7 (sinus et cosinus), chapitre 8 (équations différentielles).*
:::

#### Exercice Dans un cube {4 points}
On considère le cube $ABCDEFGH$ représenté ci-dessous.

<figure class="fig"><svg viewBox="0 0 265 250" width="265" height="250" font-family="Inter"><line x1="26.0" y1="224.0" x2="89.0" y2="176.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="89.0" y1="176.0" x2="239.0" y2="176.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="89.0" y1="176.0" x2="89.0" y2="26.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="26.0" y1="224.0" x2="176.0" y2="224.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="176.0" y1="224.0" x2="239.0" y2="176.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="74.0" x2="176.0" y2="74.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="176.0" y1="74.0" x2="239.0" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="239.0" y1="26.0" x2="89.0" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="89.0" y1="26.0" x2="26.0" y2="74.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="224.0" x2="26.0" y2="74.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="176.0" y1="224.0" x2="176.0" y2="74.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="239.0" y1="176.0" x2="239.0" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><circle cx="26.0" cy="149.0" r="3.2" fill="#FF5A4E"/><circle cx="57.5" cy="50.0" r="3.2" fill="#FF5A4E"/><circle cx="101.0" cy="74.0" r="3.2" fill="#FF5A4E"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="17.8" y="239.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="182.5" y="240.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="250.7" y="186.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="77.0" y="173.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="14.3" y="73.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="167.0" y="68.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">F</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="249.6" y="23.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="85.6" y="18.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="105.0" y="96.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">I</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="47.5" y="47.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">J</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="13.0" y="159.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">K</text></svg></figure>


On munit l’espace du repère orthonormal $\left(A \,;\, \overrightarrow{AB},\overrightarrow{AD},\overrightarrow{AE}\right)$.
Soit $I$ le milieu du segment $[EF]$, $J$ le milieu de $[EH]$ et $K$ le milieu de $[AE]$.

1. Donner les coordonnées des points $I$, $J$ et $K$.
2. a. Déterminer la valeur du produit scalaire $\overrightarrow{AI}\cdot\overrightarrow{AJ}$.
   b. En déduire la mesure de l’angle $\widehat{IAJ}$ arrondie au dixième de degré.
3. a. Démontrer que le vecteur $\overrightarrow{KC}$ est un vecteur normal au plan $(AIJ)$.
   b. En déduire qu’une équation cartésienne du plan $(AIJ)$ est :
      $$x+y-\dfrac{1}{2}z=0$$
4. Soit $L$ le projeté orthogonal du point $C$ sur le plan $(AIJ)$.
   a. Déterminer les coordonnées du point $L$.
   b. En déduire que la distance du point $C$ au plan $(AIJ)$ est égale à $\dfrac{4}{3}$.
5. Soit $M$ un point de la droite $(FG)$.
   On admet que les coordonnées de $M$ sont $(1 \,;\, m \,;\, 1)$ avec $m$ appartenant à $\mathbb{R}$.
   a. Démontrer qu’une représentation paramétrique de la droite $(IM)$ est
      $$\begin{cases} x=\dfrac{1}{2} s+\dfrac{1}{2} \\ y=m s \\ z=1 \end{cases} \quad \text{avec } s \in \mathbb{R}$$
   b. Peut-on affirmer que les droites $(IM)$ et $(KC)$ sont coplanaires quelle que soit la valeur de $m$ ?

::: corrige
1. $I\left(\dfrac{1}{2} \,;\, 0 \,;\, 1\right)$, $J\left(0 \,;\, \dfrac{1}{2} \,;\, 1\right)$ et $K\left(0 \,;\, 0 \,;\, \dfrac{1}{2}\right)$.
2. a. $\overrightarrow{AI} \cdot \overrightarrow{AJ} = \dfrac{1}{2} \times 0 + 0 \times \dfrac{1}{2} + 1 \times 1 = 1$
   b. $AI = AJ = \sqrt{\dfrac{1}{4} + 1} = \dfrac{\sqrt{5}}{2}$, donc $\cos \widehat{IAJ} = \dfrac{1}{\frac{5}{4}} = \dfrac{4}{5}$ et $\widehat{IAJ} \approx 36{,}9^\circ$.
3. a. $C(1 \,;\, 1 \,;\, 0)$, donc $\overrightarrow{KC}\left(1 \,;\, 1 \,;\, -\dfrac{1}{2}\right)$. $\overrightarrow{KC} \cdot \overrightarrow{AI} = \dfrac{1}{2} - \dfrac{1}{2} = 0$ et $\overrightarrow{KC} \cdot \overrightarrow{AJ} = \dfrac{1}{2} - \dfrac{1}{2} = 0$.
      $\overrightarrow{AI}$ et $\overrightarrow{AJ}$ ne sont pas colinéaires : $\overrightarrow{KC}$ est normal au plan $(AIJ)$.
   b. Une équation est de la forme $x + y - \dfrac{1}{2}z + d = 0$. Le plan passe par $A(0 \,;\, 0 \,;\, 0)$, donc $d = 0$ : $x + y - \dfrac{1}{2}z = 0$.
4. a. La droite passant par $C$ et orthogonale au plan $(AIJ)$ est dirigée par $\overrightarrow{KC}$. Ses points ont pour coordonnées $\left(1 + t \,;\, 1 + t \,;\, -\dfrac{1}{2}t\right)$, avec $t \in \mathbb{R}$.
      $L$ est dans le plan : $1 + t + 1 + t + \dfrac{1}{4}t = 0$, donc $\dfrac{9}{4}t = -2$ et $t = -\dfrac{8}{9}$. Ainsi $L\left(\dfrac{1}{9} \,;\, \dfrac{1}{9} \,;\, \dfrac{4}{9}\right)$.
   b. $\overrightarrow{CL} = -\dfrac{8}{9}\overrightarrow{KC}$ et $KC = \sqrt{1 + 1 + \dfrac{1}{4}} = \dfrac{3}{2}$. Donc $CL = \dfrac{8}{9} \times \dfrac{3}{2} = \dfrac{4}{3}$.
5. a. $(IM)$ passe par $I\left(\dfrac{1}{2} \,;\, 0 \,;\, 1\right)$ et est dirigée par $\overrightarrow{IM}\left(\dfrac{1}{2} \,;\, m \,;\, 0\right)$. On obtient bien $x = \dfrac{1}{2}s + \dfrac{1}{2}$, $y = ms$ et $z = 1$, avec $s \in \mathbb{R}$.
   b. $\overrightarrow{IM}$ et $\overrightarrow{KC}$ ne sont pas colinéaires, car la troisième coordonnée de $\overrightarrow{IM}$ est nulle et pas celle de $\overrightarrow{KC}$ : les droites ne sont pas parallèles. Elles sont donc coplanaires si, et seulement si, elles sont sécantes.
      Les points de $(KC)$ ont pour coordonnées $\left(r \,;\, r \,;\, \dfrac{1}{2} - \dfrac{1}{2}r\right)$, avec $r \in \mathbb{R}$. Si $z = 1$, alors $r = -1$ : c’est le point $(-1 \,;\, -1 \,;\, 1)$.
      Il appartient à $(IM)$ si $\dfrac{1}{2}s + \dfrac{1}{2} = -1$, donc $s = -3$, et si $-3m = -1$, donc $m = \dfrac{1}{3}$.
      Les droites ne sont coplanaires que pour $m = \dfrac{1}{3}$ : la réponse est non.

*À revoir : chapitre 14 (droites et plans), chapitre 15 (produit scalaire), chapitre 16 (représentations paramétriques et équations cartésiennes).*
:::

#### Exercice Une suite d’intégrales {6 points}
On considère la fonction $f$ définie sur l’intervalle $]0 \,;\, +\infty[$ par
$$f(x)=\dfrac{\ln (x)}{x^2}$$
On note $\mathcal{C}_{f}$ sa courbe représentative dans un repère orthonormé du plan.
On admet que la fonction $f$ est deux fois dérivable sur l’intervalle $]0 \,;\, +\infty[$.
On note $f'$ sa fonction dérivée et $f''$ sa fonction dérivée seconde.
**Partie A**

1. a. Déterminer les limites de la fonction $f$ aux bornes de l’intervalle $]0 \,;\, +\infty[$.
   b. Interpréter graphiquement les résultats obtenus.
2. Pour tout réel strictement positif $x$, démontrer que
   $$f'(x)=\dfrac{1-2 \ln (x)}{x^{3}}$$
3. Dresser le tableau de variation de la fonction $f$ en précisant les limites et les valeurs exactes des éventuels extremums de la fonction.
4. Déterminer l’équation réduite de la droite $\Delta$, tangente à la courbe $\mathcal{C}_{f}$ au point $A$ d’abscisse $1$.
5. Vérifier que pour tout réel strictement positif $x$, on a :
   $$f''(x)=\dfrac{-5+6 \ln (x)}{x^{4}}$$
6. a. Étudier la convexité de la fonction $f$ en précisant les coordonnées des éventuels points d’inflexion.
   b. En déduire que, pour tout réel $x$ appartenant à $\left]0 \,;\, \mathrm{e}^{\frac{5}{6}}\right]$, on a
      $$x-1 \geqslant \dfrac{\ln (x)}{x^{2}}$$
7. Justifier que, pour tout réel $x$ appartenant à $\left[\mathrm{e}^{\frac{5}{6}} \,;\, +\infty\right[$, on a aussi
   $$x-1 \geqslant \dfrac{\ln (x)}{x^{2}}$$

**Partie B**
On considère la suite $(I_{n})$ définie, pour tout entier naturel non nul $n$, par :
$$I_{n}=\int_{1}^{n} \dfrac{\ln (x)}{x^{2}} \,\mathrm{d}x$$

1. Donner une interprétation graphique de $I_{n}$ pour $n$ un entier naturel non nul.
2. Démontrer que la suite $(I_{n})$ est croissante.
3. On souhaite calculer une approximation de $\int_{1}^{10} f(x) \,\mathrm{d}x$ en déterminant la somme des aires des rectangles tracés dans le graphique ci-dessous.

   <figure class="fig"><svg viewBox="0 0 512 206" width="512" height="206" font-family="Inter"><line x1="38.0" y1="12.0" x2="38.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="76.0" y1="12.0" x2="76.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="114.0" y1="12.0" x2="114.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="152.0" y1="12.0" x2="152.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="190.0" y1="12.0" x2="190.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="228.0" y1="12.0" x2="228.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="266.0" y1="12.0" x2="266.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="304.0" y1="12.0" x2="304.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="342.0" y1="12.0" x2="342.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="380.0" y1="12.0" x2="380.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="418.0" y1="12.0" x2="418.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="456.0" y1="12.0" x2="456.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="494.0" y1="12.0" x2="494.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="182.0" x2="494.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="148.0" x2="494.0" y2="148.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="114.0" x2="494.0" y2="114.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="80.0" x2="494.0" y2="80.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="46.0" x2="494.0" y2="46.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="494.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="182.0" x2="503.0" y2="182.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="182.0" x2="38.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M498.0 178.0L504.0 182.0L498.0 186.0M34.0 8.0L38.0 2.0L42.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><rect x="76.0" y="56.9" width="38.0" height="125.1" fill="#FFE3A3" stroke="#0A0F1F" stroke-width="1"/><rect x="114.0" y="64.2" width="38.0" height="117.8" fill="#FFE3A3" stroke="#0A0F1F" stroke-width="1"/><rect x="152.0" y="99.0" width="38.0" height="83.0" fill="#FFE3A3" stroke="#0A0F1F" stroke-width="1"/><rect x="190.0" y="123.1" width="38.0" height="58.9" fill="#FFE3A3" stroke="#0A0F1F" stroke-width="1"/><rect x="228.0" y="138.2" width="38.0" height="43.8" fill="#FFE3A3" stroke="#0A0F1F" stroke-width="1"/><rect x="266.0" y="148.2" width="38.0" height="33.8" fill="#FFE3A3" stroke="#0A0F1F" stroke-width="1"/><rect x="304.0" y="155.0" width="38.0" height="27.0" fill="#FFE3A3" stroke="#0A0F1F" stroke-width="1"/><rect x="342.0" y="159.9" width="38.0" height="22.1" fill="#FFE3A3" stroke="#0A0F1F" stroke-width="1"/><rect x="380.0" y="163.6" width="38.0" height="18.4" fill="#FFE3A3" stroke="#0A0F1F" stroke-width="1"/><polyline points="76.0,182.0 77.7,154.1 79.5,132.0 81.2,114.3 83.0,100.3 84.7,89.1 86.4,80.4 88.2,73.5 89.9,68.3 91.7,64.3 93.4,61.4 95.2,59.3 96.9,58.0 98.6,57.2 100.4,56.9 102.1,57.1 103.9,57.5 105.6,58.2 107.3,59.2 109.1,60.3 110.8,61.6 112.6,63.0 114.3,64.4 116.1,66.0 117.8,67.6 119.5,69.2 121.3,70.9 123.0,72.6 124.8,74.3 126.5,76.0 128.2,77.7 130.0,79.4 131.7,81.1 133.5,82.8 135.2,84.4 137.0,86.0 138.7,87.6 140.4,89.2 142.2,90.8 143.9,92.3 145.7,93.8 147.4,95.3 149.1,96.7 150.9,98.1 152.6,99.5 154.4,100.9 156.1,102.2 157.9,103.5 159.6,104.8 161.3,106.0 163.1,107.2 164.8,108.4 166.6,109.6 168.3,110.7 170.1,111.9 171.8,113.0 173.5,114.0 175.3,115.1 177.0,116.1 178.8,117.1 180.5,118.1 182.2,119.0 184.0,120.0 185.7,120.9 187.5,121.8 189.2,122.7 191.0,123.6 192.7,124.4 194.4,125.2 196.2,126.0 197.9,126.8 199.7,127.6 201.4,128.4 203.1,129.1 204.9,129.8 206.6,130.5 208.4,131.2 210.1,131.9 211.8,132.6 213.6,133.3 215.3,133.9 217.1,134.5 218.8,135.2 220.6,135.8 222.3,136.4 224.0,136.9 225.8,137.5 227.5,138.1 229.3,138.6 231.0,139.2 232.8,139.7 234.5,140.2 236.2,140.7 238.0,141.2 239.7,141.7 241.5,142.2 243.2,142.7 244.9,143.1 246.7,143.6 248.4,144.0 250.2,144.5 251.9,144.9 253.7,145.3 255.4,145.8 257.1,146.2 258.9,146.6 260.6,147.0 262.4,147.4 264.1,147.7 265.8,148.1 267.6,148.5 269.3,148.9 271.1,149.2 272.8,149.6 274.5,149.9 276.3,150.3 278.0,150.6 279.8,150.9 281.5,151.2 283.3,151.6 285.0,151.9 286.7,152.2 288.5,152.5 290.2,152.8 292.0,153.1 293.7,153.4 295.4,153.7 297.2,153.9 298.9,154.2 300.7,154.5 302.4,154.8 304.2,155.0 305.9,155.3 307.6,155.5 309.4,155.8 311.1,156.0 312.9,156.3 314.6,156.5 316.4,156.8 318.1,157.0 319.8,157.2 321.6,157.5 323.3,157.7 325.1,157.9 326.8,158.1 328.5,158.3 330.3,158.6 332.0,158.8 333.8,159.0 335.5,159.2 337.2,159.4 339.0,159.6 340.7,159.8 342.5,160.0 344.2,160.1 346.0,160.3 347.7,160.5 349.4,160.7 351.2,160.9 352.9,161.1 354.7,161.2 356.4,161.4 358.2,161.6 359.9,161.8 361.6,161.9 363.4,162.1 365.1,162.2 366.9,162.4 368.6,162.6 370.3,162.7 372.1,162.9 373.8,163.0 375.6,163.2 377.3,163.3 379.1,163.5 380.8,163.6 382.5,163.8 384.3,163.9 386.0,164.0 387.8,164.2 389.5,164.3 391.2,164.5 393.0,164.6 394.7,164.7 396.5,164.9 398.2,165.0 399.9,165.1 401.7,165.2 403.4,165.4 405.2,165.5 406.9,165.6 408.7,165.7 410.4,165.8 412.1,166.0 413.9,166.1 415.6,166.2 417.4,166.3 419.1,166.4 420.8,166.5 422.6,166.6 424.3,166.7 426.1,166.9 427.8,167.0 429.6,167.1 431.3,167.2 433.0,167.3 434.8,167.4 436.5,167.5 438.3,167.6 440.0,167.7 441.8,167.8 443.5,167.9 445.2,168.0 447.0,168.1 448.7,168.1 450.5,168.2 452.2,168.3 453.9,168.4 455.7,168.5 457.4,168.6 459.2,168.7 460.9,168.8 462.7,168.9 464.4,168.9 466.1,169.0 467.9,169.1 469.6,169.2 471.4,169.3 473.1,169.4 474.8,169.4 476.6,169.5 478.3,169.6 480.1,169.7 481.8,169.7 483.6,169.8 485.3,169.9 487.0,170.0 488.8,170.0 490.5,170.1 492.3,170.2 494.0,170.3" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><line x1="100.7" y1="182.0" x2="100.7" y2="56.9" stroke="#0A0F1F" stroke-width="1.6" stroke-dasharray="5 4"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="76.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="114.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="152.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="190.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="228.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="266.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="304.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">7</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="342.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">8</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="380.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">9</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="418.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">10</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="456.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">11</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="494.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">12</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="152.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">0,05</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="118.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">0,1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="84.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">0,15</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="50.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">0,2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">0,25</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="463.6" y="161.5" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700"><tspan font-style="italic">C</tspan><tspan dy="4" font-size="10" font-style="italic">f</tspan></text></svg></figure>


   Pour cela, on utilise le script suivant, écrit en langage Python.

   ```
   from math import *
   S = 1 / (2 * exp(1))
   for i in range(2, 10):
       S = ...
   print(S)
   ```

   Recopier et compléter ce script afin qu’il réponde au problème posé.
4. À l’aide d’une intégration par parties, démontrer que pour tout entier naturel non nul $n$,
   $$I_{n}=\dfrac{n-1-\ln (n)}{n}$$
5. Calculer la limite de la suite $(I_{n})$ quand $n$ tend vers $+\infty$.

::: corrige
**Partie A**

1. a. En $0$ : $\ln(x)$ tend vers $-\infty$ et $\dfrac{1}{x^2}$ tend vers $+\infty$, donc $\lim\limits_{x \to 0} f(x) = -\infty$.
      En $+\infty$ : par croissances comparées, $\lim\limits_{x \to +\infty} f(x) = 0$.
   b. L’axe des ordonnées (droite d’équation $x = 0$) est asymptote à $\mathcal{C}_f$. L’axe des abscisses (droite d’équation $y = 0$) est asymptote à $\mathcal{C}_f$ en $+\infty$.
2. $f'(x) = \dfrac{\dfrac{1}{x} \times x^2 - \ln(x) \times 2x}{x^4} = \dfrac{x - 2x\ln(x)}{x^4} = \dfrac{1 - 2\ln(x)}{x^3}$
3. $x^3 > 0$, et $1 - 2\ln(x) \geqslant 0 \iff \ln(x) \leqslant \dfrac{1}{2} \iff x \leqslant \sqrt{\mathrm{e}}$. Le maximum est $f(\sqrt{\mathrm{e}}) = \dfrac{\frac{1}{2}}{\mathrm{e}} = \dfrac{1}{2\mathrm{e}}$.

<figure class="fig"><svg viewBox="0 0 378 132" width="378" height="132" font-family="Inter"><rect x="4" y="4" width="370" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="374.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">0</text><text x="222.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">√e</text><text x="352.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><line x1="90.0" y1="36.0" x2="90.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="94.0" y1="36.0" x2="94.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.2"/><text x="112.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−∞</text><text x="222.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">1/(2e)</text><text x="352.0" y="101.3" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">0</text><line x1="123.6" y1="102.9" x2="188.6" y2="71.9" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="191.3,70.6 184.3,70.8 186.7,76.0" fill="#2F5BFF"/><line x1="253.0" y1="65.6" x2="336.7" y2="91.5" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="339.5,92.4 334.3,87.8 332.6,93.3" fill="#2F5BFF"/></svg></figure>


4. $f(1) = 0$ et $f'(1) = 1$. La droite $\Delta$ a pour équation $y = x - 1$.
5. $f''(x) = \dfrac{-\dfrac{2}{x} \times x^3 - \big(1 - 2\ln(x)\big) \times 3x^2}{x^6} = \dfrac{-2x^2 - 3x^2 + 6x^2\ln(x)}{x^6} = \dfrac{-5 + 6\ln(x)}{x^4}$
6. a. $f''(x) \geqslant 0 \iff \ln(x) \geqslant \dfrac{5}{6} \iff x \geqslant \mathrm{e}^{\frac{5}{6}}$.
      $f$ est concave sur $\left]0 \,;\, \mathrm{e}^{\frac{5}{6}}\right]$ et convexe sur $\left[\mathrm{e}^{\frac{5}{6}} \,;\, +\infty\right[$. $f''$ s’annule en changeant de signe en $\mathrm{e}^{\frac{5}{6}}$ : le seul point d’inflexion est $\left(\mathrm{e}^{\frac{5}{6}} \,;\, \dfrac{5}{6}\mathrm{e}^{-\frac{5}{3}}\right)$.
   b. Le réel $1$ appartient à $\left]0 \,;\, \mathrm{e}^{\frac{5}{6}}\right]$, où $f$ est concave : la courbe y est en dessous de sa tangente $\Delta$. Donc $\dfrac{\ln(x)}{x^2} \leqslant x - 1$.
7. Pour $x \geqslant \mathrm{e}^{\frac{5}{6}}$, $x - 1 \geqslant \mathrm{e}^{\frac{5}{6}} - 1 \approx 1{,}30$. Or le maximum de $f$ est $\dfrac{1}{2\mathrm{e}} \approx 0{,}18$, donc $f(x) \leqslant \dfrac{1}{2\mathrm{e}} < x - 1$.

**Partie B**

1. Pour $x \geqslant 1$, $f(x) \geqslant 0$ : $I_n$ est l’aire, en unités d’aire, du domaine délimité par $\mathcal{C}_f$, l’axe des abscisses et les droites d’équation $x = 1$ et $x = n$.
2. $I_{n+1} - I_n = \displaystyle\int_n^{n+1} f(x)\,\mathrm{d}x \geqslant 0$, car $f$ est positive sur $[n \,;\, n + 1]$. La suite $(I_n)$ est croissante.
3. Le premier rectangle a pour aire $\dfrac{1}{2\mathrm{e}}$, le maximum de $f$. Pour $i$ allant de $2$ à $9$, le rectangle de base $[i \,;\, i + 1]$ a pour hauteur $f(i)$, donc pour aire $\dfrac{\ln(i)}{i^2}$.
   ```
   from math import *
   S = 1 / (2 * exp(1))
   for i in range(2, 10):
       S = S + log(i) / i ** 2
   print(S)
   ```
4. On pose $u(x) = \ln(x)$ et $v'(x) = \dfrac{1}{x^2}$. Alors $u'(x) = \dfrac{1}{x}$ et $v(x) = -\dfrac{1}{x}$.
   $$I_n = \left[-\dfrac{\ln(x)}{x}\right]_1^n + \int_1^n \dfrac{1}{x^2}\,\mathrm{d}x = -\dfrac{\ln(n)}{n} + \left[-\dfrac{1}{x}\right]_1^n = -\dfrac{\ln(n)}{n} - \dfrac{1}{n} + 1 = \dfrac{n - 1 - \ln(n)}{n}$$
5. $I_n = 1 - \dfrac{1}{n} - \dfrac{\ln(n)}{n}$. Par croissances comparées, $\dfrac{\ln(n)}{n}$ tend vers $0$. Donc $\lim\limits_{n \to +\infty} I_n = 1$.

*À revoir : chapitre 3 (limites de fonctions), chapitre 5 (convexité), chapitre 6 (logarithme), chapitre 9 (calcul intégral).*
:::

