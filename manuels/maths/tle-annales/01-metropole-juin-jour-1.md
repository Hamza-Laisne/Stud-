---
titre: Métropole 2026, jour 1
niveau: Bac spécialité
matiere: maths
numero: 1
type: sujet
epreuve: bac
objectifs: Probabilités et variables aléatoires | Géométrie dans l’espace et dénombrement | Équation différentielle et suite | Fonction logarithme et aire
---

<p class="src">Baccalauréat général, épreuve de spécialité mathématiques, session 2026. Sujet recopié d’après la transcription de l’APMEP.</p>

#### Exercice Le navire et ses suppléments {5 points}
Un navire assure la liaison entre deux ports de la Méditerranée.
Lors d’une traversée, une famille a la possibilité de réserver une cabine ainsi qu’un emplacement pour un véhicule.
**Partie A**
Parmi l’ensemble des familles effectuant la traversée, on constate que $30$ % réservent un emplacement pour un véhicule et, parmi ces dernières, $80$ % réservent une cabine.
On sait par ailleurs que $75$ % des familles effectuant la traversée réservent une cabine.
On choisit au hasard une famille effectuant la traversée, et on considère les évènements suivants :
- $V$ : « la famille réserve un emplacement pour un véhicule » ;
- $C$ : « la famille réserve une cabine ».

Pour un évènement quelconque $E$, on désigne par $\overline{E}$ son évènement contraire et par $P(E)$ sa probabilité.

1. a. Donner $P(C)$.
   b. Reproduire l’arbre ci-dessous et compléter les quatre pointillés.

   <figure class="fig"><svg viewBox="0 0 280 146" width="280" height="146" font-family="Inter"><text x="245.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><text x="245.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><line x1="245.0" y1="47.0" x2="254.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">V</text><text x="245.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><text x="245.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><line x1="245.0" y1="115.0" x2="254.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">V</text><line x1="119.0" y1="98.0" x2="128.6" y2="98.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="73.0" x2="113.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="58.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="14.0" y1="73.0" x2="113.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="96.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="39.0" x2="239.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="39.0" x2="239.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="107.0" x2="239.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><line x1="140.0" y1="107.0" x2="239.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/></svg></figure>


2. Calculer la probabilité qu’une famille réserve un emplacement pour un véhicule et une cabine.
3. Une famille a réservé une cabine.
   Déterminer la probabilité qu’elle réserve un emplacement pour un véhicule.
4. Déterminer $P_{\overline{V}}(C)$.
   On arrondira le résultat à $10^{-2}$.
   Interpréter le résultat dans le contexte de l’exercice.

**Partie B**
Sur ce trajet, la réservation d’une cabine et d’un emplacement pour un véhicule sont facturés en supplément du coût de la traversée.
Ces suppléments sont d’un montant de :
- $100$ € pour une cabine ;
- $70$ € pour l’emplacement d’un véhicule.

On suppose qu’une famille peut réserver au maximum une cabine et au maximum un emplacement pour un véhicule.
À ces suppléments peut s’ajouter le prix payé pour des extras (repas, boissons, etc.).
On note $X$ la variable aléatoire qui associe, à chaque famille effectuant la traversée, le prix qu’elle paie, en euro, pour les suppléments.
On donne ci-dessous la loi de probabilité de $X$.

<table class="tab mini"><tr><td><b>$x_i$</b></td><td>$0$</td><td>$70$</td><td>$100$</td><td>$170$</td></tr><tr><td><b>$P(X = x_i)$</b></td><td>$0{,}19$</td><td>$0{,}06$</td><td>$0{,}51$</td><td>$0{,}24$</td></tr></table>

On note $Y$ la variable aléatoire qui associe, à chaque famille effectuant la traversée, le prix qu’elle paie, en euro, pour les extras.
On admet que la variable aléatoire $Y$ a pour espérance $E(Y)=104$ et pour variance $V(Y)=1\,686$.
On suppose que les variables $X$ et $Y$ sont indépendantes.

1. Justifier que $E(X)=96$ et que $V(X)=3\,114$.
2. À titre exceptionnel, la compagnie propose une remise de $40$ % sur les suppléments et les extras.
   On note $Z$ la variable aléatoire qui, à chaque famille effectuant la traversée, associe le montant total pour les suppléments et les extras, en euro, payé par cette famille après réduction.
   a. Justifier que $Z = 0{,}6(X + Y)$.
   b. En déduire que $E(Z)=120$ et que $V(Z)=1\,728$,
      où $E(Z)$ est l’espérance de la variable aléatoire $Z$ et $V(Z)$ sa variance.
3. On note $n$ un entier naturel non nul et on choisit au hasard un échantillon de $n$ familles effectuant cette traversée bénéficiant de la réduction exceptionnelle définie en question **2.**
   On admet que ce choix peut être assimilé à un tirage avec remise.
   On désigne par $Z_{1}$ la variable aléatoire égale au prix total pour les suppléments et les extras payé par la première famille, $Z_{2}$ la variable aléatoire égale au prix total pour les suppléments et les extras payé par la deuxième famille et ainsi de suite, $Z_{n}$ la variable aléatoire égale au prix total pour les suppléments et les extras payé par la $n$-ième famille.
   On considère la variable aléatoire <span class="hf">$M_{n}=\dfrac{Z_{1}+Z_{2}+\ldots+Z_{n}}{n}$</span> donnant le prix total moyen pour les suppléments et les extras, payé par ces familles.
   On admet que les variables $Z_{1}$ , $Z_{2}$ , …, $Z_{n}$ sont indépendantes et suivent la même loi de probabilité que la variable aléatoire $Z$.
   a. Montrer que l’espérance $E\big(M_{n}\big)$ de la variable $M_{n}$ est égale à $120$, et que sa variance $V\big(M_{n}\big)$ est égale à $\dfrac{1\,728}{n}$.
   b. Déterminer le plus petit entier $n$ pour lequel l’inégalité de Bienaymé-Tchebychev permet d’affirmer que $$P\big(114<M_{n}<126\big) \geqslant 0{,}85.$$
      Interpréter le résultat dans le contexte de l’exercice.

::: corrige
**Partie A**

1. a. $P(C) = 0{,}75$
   b. On place les données de l’énoncé et leurs compléments à $1$.

<figure class="fig"><svg viewBox="0 0 280 146" width="280" height="146" font-family="Inter"><text x="245.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><text x="245.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><line x1="245.0" y1="47.0" x2="254.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">V</text><text x="245.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><text x="245.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><line x1="245.0" y1="115.0" x2="254.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">V</text><line x1="119.0" y1="98.0" x2="128.6" y2="98.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="73.0" x2="113.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="58.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,3</text><line x1="14.0" y1="73.0" x2="113.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="96.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,7</text><line x1="140.0" y1="39.0" x2="239.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,8</text><line x1="140.0" y1="39.0" x2="239.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,2</text><line x1="140.0" y1="107.0" x2="239.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><line x1="140.0" y1="107.0" x2="239.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/></svg></figure>


2. $P(V \cap C) = P(V) \times P_V(C) = 0{,}3 \times 0{,}8 = 0{,}24$
3. $P_C(V) = \dfrac{P(V \cap C)}{P(C)} = \dfrac{0{,}24}{0{,}75} = 0{,}32$
4. D’après la formule des probabilités totales, $P(C) = P(V \cap C) + P(\overline{V} \cap C)$. Donc $P(\overline{V} \cap C) = 0{,}75 - 0{,}24 = 0{,}51$.
   $P_{\overline{V}}(C) = \dfrac{P(\overline{V} \cap C)}{P(\overline{V})} = \dfrac{0{,}51}{0{,}7} \approx 0{,}73$
   Parmi les familles qui ne réservent pas d’emplacement pour un véhicule, environ $73$ % réservent une cabine.

**Partie B**

1. $E(X) = 0 \times 0{,}19 + 70 \times 0{,}06 + 100 \times 0{,}51 + 170 \times 0{,}24 = 4{,}2 + 51 + 40{,}8 = 96$
   $E(X^2) = 70^2 \times 0{,}06 + 100^2 \times 0{,}51 + 170^2 \times 0{,}24 = 294 + 5\,100 + 6\,936 = 12\,330$
   $V(X) = E(X^2) - E(X)^2 = 12\,330 - 96^2 = 12\,330 - 9\,216 = 3\,114$
2. a. Avant remise, la famille paie $X + Y$. Après une remise de $40$ %, elle paie $60$ % de ce prix : $Z = 0{,}6(X + Y)$.
   b. Par linéarité de l’espérance, $E(Z) = 0{,}6\big(E(X) + E(Y)\big) = 0{,}6 \times (96 + 104) = 0{,}6 \times 200 = 120$.
      $X$ et $Y$ sont indépendantes, donc $V(X + Y) = V(X) + V(Y)$. On obtient :
      $V(Z) = 0{,}6^2 \times \big(V(X) + V(Y)\big) = 0{,}36 \times (3\,114 + 1\,686) = 0{,}36 \times 4\,800 = 1\,728$
3. a. $M_n$ est la moyenne d’un échantillon de taille $n$ de la loi de $Z$. Donc $E(M_n) = E(Z) = 120$ et $V(M_n) = \dfrac{V(Z)}{n} = \dfrac{1\,728}{n}$.
   b. L’évènement $(114 < M_n < 126)$ s’écrit $|M_n - 120| < 6$. D’après l’inégalité de Bienaymé-Tchebychev :
      $P(|M_n - 120| \geqslant 6) \leqslant \dfrac{V(M_n)}{6^2} = \dfrac{1\,728}{36n} = \dfrac{48}{n}$, donc $P(114 < M_n < 126) \geqslant 1 - \dfrac{48}{n}$.
      Il suffit que $1 - \dfrac{48}{n} \geqslant 0{,}85$, c’est-à-dire $\dfrac{48}{n} \leqslant 0{,}15$, soit $n \geqslant \dfrac{48}{0{,}15} = 320$.
      Le plus petit entier qui convient est $n = 320$. Pour un échantillon de $320$ familles, la probabilité que le prix moyen payé soit strictement compris entre $114$ € et $126$ € est d’au moins $0{,}85$.

*À revoir : chapitre 11 (épreuves indépendantes), chapitre 12 (sommes de variables aléatoires), chapitre 13 (concentration).*
:::

#### Exercice Vrai ou faux {4 points}
Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse. Justifier chaque réponse. Une réponse non justifiée ne rapporte aucun point.

1. L’espace est muni d’un repère orthonormé $(O \,;\, \vec{\imath},\vec{\jmath},\vec{k})$.
   On considère :
   - la droite $(d)$ dont une représentation paramétrique est :

   $$\begin{cases} x=t \\ y=-1{,}5-t \\ z=2-2 t \end{cases}\text{ où } t \in \mathbb{R} \,;\,$$
   - les points $A(3 \,;\, 0 \,;\, 2)$ et $B(2 \,;\, 1 \,;\, -3)$ ;
   - le plan $(\mathcal{P})$ d’équation : $-x+y-5 z-0{,}5=0$.
   a. **Affirmation 1 :**
      Le plan $(\mathcal{P})$ est orthogonal à la droite $(AB)$, et passe par le milieu du segment $[AB]$.
   b. **Affirmation 2 :**
      Les droites $(d)$ et $(AB)$ sont sécantes.
   c. On considère le point $C$ de coordonnées $(1{,}5 \,;\, -3 \,;\, -1)$.
      **Affirmation 3 :**
      La mesure de l’angle $\widehat{ACB}$, arrondie à $10^{-1}$, est égale à $70{,}5$ °.
2. Titouan et Clotilde participent à un *escape game*. Ils se retrouvent dans une salle possédant deux portes de sortie, $A$ et $B$, chacune protégée par un digicode équipé de $8$ touches portant des symboles différents :
   - le digicode de la porte $A$ utilise un code de $3$ symboles différents devant être saisis dans l’ordre ;
   - celui de la porte $B$ utilise un code de $4$ symboles différents qui peuvent être saisis dans n’importe quel ordre.

   N’étant pas parvenus à obtenir d’indices, ils décident de procéder au hasard à la saisie des codes.
   Clotilde choisit un code pour la porte $A$, et Titouan choisit un code pour la porte $B$.
   On considère que les choix des codes sont équiprobables.
   **Affirmation 4 :**
   Titouan a plus de chances d’ouvrir sa porte que Clotilde.

::: corrige
1. a. **Affirmation 1 : vraie.** Un vecteur normal à $(\mathcal{P})$ est $\vec{n}\begin{pmatrix} -1 \\ 1 \\ -5 \end{pmatrix}$, et $\overrightarrow{AB}\begin{pmatrix} -1 \\ 1 \\ -5 \end{pmatrix}$. Donc $\overrightarrow{AB} = \vec{n}$ : la droite $(AB)$ est orthogonale au plan $(\mathcal{P})$.
      Le milieu de $[AB]$ est $I(2{,}5 \,;\, 0{,}5 \,;\, -0{,}5)$, et $-2{,}5 + 0{,}5 - 5 \times (-0{,}5) - 0{,}5 = 0$ : $I$ appartient à $(\mathcal{P})$.
   b. **Affirmation 2 : fausse.** Une représentation paramétrique de $(AB)$ est $x = 3 - s$, $y = s$, $z = 2 - 5s$, avec $s \in \mathbb{R}$.
      En un point commun, $t = 3 - s$ et $-1{,}5 - t = s$. En remplaçant $t$, on obtient $-4{,}5 + s = s$ : c’est impossible.
      Les droites $(d)$ et $(AB)$ n’ont aucun point commun : elles ne sont pas sécantes.
   c. **Affirmation 3 : vraie.** $\overrightarrow{CA}\begin{pmatrix} 1{,}5 \\ 3 \\ 3 \end{pmatrix}$ et $\overrightarrow{CB}\begin{pmatrix} 0{,}5 \\ 4 \\ -2 \end{pmatrix}$, donc $\overrightarrow{CA} \cdot \overrightarrow{CB} = 0{,}75 + 12 - 6 = 6{,}75$.
      $CA = \sqrt{2{,}25 + 9 + 9} = \sqrt{20{,}25} = 4{,}5$ et $CB = \sqrt{0{,}25 + 16 + 4} = \sqrt{20{,}25} = 4{,}5$.
      $\cos \widehat{ACB} = \dfrac{\overrightarrow{CA} \cdot \overrightarrow{CB}}{CA \times CB} = \dfrac{6{,}75}{20{,}25} = \dfrac{1}{3}$, donc $\widehat{ACB} \approx 70{,}5^\circ$.
2. **Affirmation 4 : vraie.** Pour la porte $A$, un code est un $3$-uplet d’éléments distincts parmi $8$ : il y en a $8 \times 7 \times 6 = 336$. La probabilité d’ouvrir est $\dfrac{1}{336}$.
   Pour la porte $B$, l’ordre ne compte pas : un code est une combinaison de $4$ éléments parmi $8$. Il y en a $\dbinom{8}{4} = 70$. La probabilité d’ouvrir est $\dfrac{1}{70}$.
   $\dfrac{1}{70} > \dfrac{1}{336}$ : Titouan a plus de chances d’ouvrir sa porte que Clotilde.

*À revoir : chapitre 10 (combinatoire), chapitre 15 (produit scalaire), chapitre 16 (représentations paramétriques et équations cartésiennes).*
:::

#### Exercice Un système de chauffage {6 points}
On étudie le fonctionnement d’un système de chauffage installé dans une pièce.
Ce système se déclenche automatiquement dès que la température de la pièce est inférieure ou égale à $18$ °C (degrés Celsius), et s’éteint lorsqu’elle atteint $20$ °C.
**Partie A : Phase de chauffage**
Pour une température de la pièce variant de $18$ °C à $20$ °C, le système de chauffage fonctionne en continu. La température de la pièce augmente progressivement.
Dans cette partie, on modélise la température de la pièce, en degré Celsius, à l’instant $t$, exprimé en dizaines de minutes, par une fonction $T$ définie sur $[0 \,;\, +\infty[$.
On admet que la fonction $T$ est :
- dérivable sur $[0 \,;\, +\infty[$ ;
- solution de l’équation différentielle
   $$(E) : \quad y'=-0{,}035 y+0{,}91$$
   où $y$ est une fonction de la variable $t$, définie et dérivable sur $[0 \,;\, +\infty[$.

On note $T'$ la fonction dérivée de la fonction $T$.
On suppose qu’au début de l’étude, la température de la pièce est de $18$ °C.
Ainsi $T(0)=18$.

1. Donner les solutions de l’équation différentielle $(E)$ sur $[0 \,;\, +\infty[$.
2. En déduire que, pour tout nombre réel $t$ appartenant à l’intervalle $[0 \,;\, +\infty[$, on a :
   $$T(t)=26-8 \mathrm{e}^{-0{,}035 t}.$$
3. Selon ce modèle, déterminer au bout de combien de temps la pièce atteindra la température de $20$ °C.
   On exprimera le résultat en heures et minutes arrondi à la minute.
4. Si une panne du système de chauffage l’empêche de s’éteindre lorsque la température de la pièce atteint $20$ °C, la température de la pièce pourra-t-elle dépasser $28$ °C selon ce modèle ?
   Justifier.

**Partie B : Phase de refroidissement**
Lorsque la pièce atteint la température de $20$ °C, le système de chauffage s’éteint et la pièce refroidit.
On modélise la température de la pièce par la suite $(u_{n})$ définie par $u_{0}=20$ et pour tout entier naturel $n$ :
$$u_{n+1}=0{,}965 u_{n}+0{,}35+0{,}07 \mathrm{e}^{-0{,}1 n}\,,$$
où $n$ est un nombre entier exprimant le temps écoulé en dizaines de minutes.

1. Montrer que $u_{1}=19{,}72$.
2. Montrer par récurrence que, pour tout entier naturel $n$, on a
   $$u_{n}>10.$$

On admet que la suite $(u_{n})$ est décroissante.

3. En déduire que la suite $(u_{n})$ est convergente.
4. On note $\ell$ la limite de la suite $\left(u_{n}\right)$.
   a. Justifier que cette limite est solution de l’équation
      $$x = 0{,}965 x + 0{,}35.$$
   b. Déterminer $\ell$ et interpréter le résultat dans le contexte de l’exercice.
5. On rappelle que le système de chauffage se met en marche automatiquement dès que la température de la pièce est inférieure ou égale à $18$ °C.
   a. Recopier et compléter les lignes $4$, $5$ et $6$ du programme écrit en langage Python ci-dessous, afin qu’il renvoie le nombre de dizaines de minutes à partir duquel le système de chauffage se remettra en marche.

   ```
   1  def marche():
   2      n = 0
   3      u = 20
   4      while ... :
   5          u = ...
   6          n = ...
   7      return n
   ```

   b. Déterminer le temps, en dizaines de minutes, à partir duquel le système de chauffage se remettra en marche.

::: corrige
**Partie A**

1. L’équation $(E)$ est de la forme $y' = ay + b$, avec $a = -0{,}035$ et $b = 0{,}91$. Or $-\dfrac{b}{a} = \dfrac{0{,}91}{0{,}035} = 26$.
   Les solutions sont les fonctions $t \mapsto C\mathrm{e}^{-0{,}035t} + 26$, où $C$ est un réel.
2. $T$ est solution de $(E)$ et $T(0) = 18$, donc $C + 26 = 18$ et $C = -8$. Pour tout $t \geqslant 0$, $T(t) = 26 - 8\mathrm{e}^{-0{,}035t}$.
3. $T(t) = 20 \iff 8\mathrm{e}^{-0{,}035t} = 6 \iff \mathrm{e}^{-0{,}035t} = 0{,}75 \iff t = \dfrac{\ln 0{,}75}{-0{,}035} \approx 8{,}22$
   $t$ est en dizaines de minutes : cela fait environ $82$ minutes, soit $1$ h $22$ min.
4. Pour tout $t \geqslant 0$, $8\mathrm{e}^{-0{,}035t} > 0$, donc $T(t) < 26$. Selon ce modèle, la température ne pourra pas dépasser $28$ °C.

**Partie B**

1. $u_1 = 0{,}965 \times 20 + 0{,}35 + 0{,}07\mathrm{e}^0 = 19{,}3 + 0{,}35 + 0{,}07 = 19{,}72$
2. Pour tout entier naturel $n$, on note $P(n)$ la propriété « $u_n > 10$ ».
   **Initialisation.** $u_0 = 20 > 10$ : $P(0)$ est vraie.
   **Hérédité.** On suppose que $u_n > 10$ pour un entier naturel $n$. Alors $0{,}965u_n + 0{,}35 > 9{,}65 + 0{,}35$, soit $0{,}965u_n + 0{,}35 > 10$.
   Comme $0{,}07\mathrm{e}^{-0{,}1n} > 0$, on a $u_{n+1} > 10$ : $P(n + 1)$ est vraie.
   **Conclusion.** Pour tout entier naturel $n$, $u_n > 10$.
3. $(u_n)$ est décroissante et minorée par $10$, donc elle est convergente.
4. a. $u_{n+1}$ tend vers $\ell$. De plus, $\lim\limits_{n \to +\infty} \mathrm{e}^{-0{,}1n} = 0$, donc $0{,}965u_n + 0{,}35 + 0{,}07\mathrm{e}^{-0{,}1n}$ tend vers $0{,}965\ell + 0{,}35$.
      Par unicité de la limite, $\ell = 0{,}965\ell + 0{,}35$.
   b. $0{,}035\ell = 0{,}35$, donc $\ell = 10$. Si le chauffage restait éteint, la température de la pièce se rapprocherait de $10$ °C à long terme.
5. a. On continue tant que la température est strictement supérieure à $18$. Il faut calculer `u` avant d’augmenter `n`.
   ```
   from math import exp
   def marche():
       n = 0
       u = 20
       while u > 18:
           u = 0.965 * u + 0.35 + 0.07 * exp(-0.1 * n)
           n = n + 1
       return n
   ```
   b. À la calculatrice, $u_7 \approx 18{,}12$ et $u_8 \approx 17{,}87$. Le chauffage se remet en marche au bout de $8$ dizaines de minutes, soit $1$ h $20$ min.

*À revoir : chapitre 1 (récurrence), chapitre 2 (limites de suites), chapitre 8 (équations différentielles).*
:::

#### Exercice Une courbe et son équation {5 points}
On considère la fonction $f$ définie sur l’intervalle $]-1 \,;\, +\infty[$ par :
$$f(x)=a+\dfrac{b \ln (x+1)}{x+1}.$$
où $a$ et $b$ sont des réels, et $\ln$ désigne la fonction logarithme népérien.
On admet que la fonction $f$ est deux fois dérivable sur $]-1 \,;\, +\infty[$.
On note $f'$ sa fonction dérivée et $f''$ sa fonction dérivée seconde.
**Partie A**
L’objectif de cette partie est de déterminer les valeurs de $a$ et $b$ de sorte que la courbe représentative de la fonction $f$ sur $]-1 \,;\, +\infty[$ corresponde à celle tracée dans le repère orthonormé ci-dessous :

<figure class="fig"><svg viewBox="0 0 352 276" width="352" height="276" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="252.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="54.0" y1="12.0" x2="54.0" y2="252.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="94.0" y1="12.0" x2="94.0" y2="252.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="134.0" y1="12.0" x2="134.0" y2="252.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="174.0" y1="12.0" x2="174.0" y2="252.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="214.0" y1="12.0" x2="214.0" y2="252.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="254.0" y1="12.0" x2="254.0" y2="252.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="294.0" y1="12.0" x2="294.0" y2="252.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="334.0" y1="12.0" x2="334.0" y2="252.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="252.0" x2="334.0" y2="252.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="212.0" x2="334.0" y2="212.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="172.0" x2="334.0" y2="172.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="132.0" x2="334.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="92.0" x2="334.0" y2="92.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="52.0" x2="334.0" y2="52.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="334.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="212.0" x2="343.0" y2="212.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="54.0" y1="252.0" x2="54.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M338.0 208.0L344.0 212.0L338.0 216.0M50.0 8.0L54.0 2.0L58.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="42.1,252.0 42.9,243.6 44.2,231.9 45.4,221.3 46.6,211.9 47.9,203.5 49.1,195.8 50.3,188.9 51.6,182.7 52.8,177.0 54.0,171.9 55.3,167.2 56.5,162.9 57.7,158.9 59.0,155.3 60.2,152.0 61.4,149.0 62.7,146.2 63.9,143.6 65.1,141.3 66.4,139.1 67.6,137.1 68.8,135.2 70.1,133.5 71.3,131.9 72.5,130.4 73.8,129.0 75.0,127.7 76.2,126.5 77.5,125.4 78.7,124.4 79.9,123.5 81.2,122.6 82.4,121.8 83.6,121.0 84.9,120.3 86.1,119.7 87.3,119.1 88.6,118.5 89.8,118.0 91.0,117.6 92.3,117.1 93.5,116.7 94.7,116.3 96.0,116.0 97.2,115.7 98.4,115.4 99.7,115.1 100.9,114.9 102.1,114.6 103.4,114.4 104.6,114.2 105.8,114.1 107.1,113.9 108.3,113.8 109.5,113.7 110.8,113.6 112.0,113.5 113.2,113.4 114.5,113.3 115.7,113.3 116.9,113.2 118.2,113.2 119.4,113.2 120.6,113.2 121.9,113.1 123.1,113.1 124.3,113.1 125.6,113.2 126.8,113.2 128.0,113.2 129.3,113.2 130.5,113.3 131.7,113.3 133.0,113.4 134.2,113.4 135.4,113.5 136.7,113.5 137.9,113.6 139.1,113.7 140.4,113.7 141.6,113.8 142.8,113.9 144.1,114.0 145.3,114.1 146.5,114.2 147.8,114.2 149.0,114.3 150.2,114.4 151.5,114.5 152.7,114.6 153.9,114.7 155.2,114.8 156.4,114.9 157.6,115.0 158.9,115.1 160.1,115.3 161.3,115.4 162.6,115.5 163.8,115.6 165.0,115.7 166.3,115.8 167.5,115.9 168.7,116.0 170.0,116.2 171.2,116.3 172.4,116.4 173.7,116.5 174.9,116.6 176.1,116.8 177.4,116.9 178.6,117.0 179.8,117.1 181.1,117.2 182.3,117.4 183.5,117.5 184.8,117.6 186.0,117.7 187.2,117.8 188.5,118.0 189.7,118.1 190.9,118.2 192.2,118.3 193.4,118.5 194.6,118.6 195.9,118.7 197.1,118.8 198.3,119.0 199.6,119.1 200.8,119.2 202.0,119.3 203.3,119.4 204.5,119.6 205.7,119.7 207.0,119.8 208.2,119.9 209.4,120.1 210.7,120.2 211.9,120.3 213.1,120.4 214.4,120.5 215.6,120.7 216.8,120.8 218.1,120.9 219.3,121.0 220.5,121.1 221.8,121.2 223.0,121.4 224.2,121.5 225.5,121.6 226.7,121.7 227.9,121.8 229.2,122.0 230.4,122.1 231.6,122.2 232.9,122.3 234.1,122.4 235.3,122.5 236.6,122.6 237.8,122.8 239.0,122.9 240.3,123.0 241.5,123.1 242.7,123.2 244.0,123.3 245.2,123.4 246.4,123.5 247.7,123.7 248.9,123.8 250.1,123.9 251.4,124.0 252.6,124.1 253.8,124.2 255.1,124.3 256.3,124.4 257.5,124.5 258.8,124.6 260.0,124.7 261.2,124.8 262.5,125.0 263.7,125.1 264.9,125.2 266.2,125.3 267.4,125.4 268.6,125.5 269.9,125.6 271.1,125.7 272.3,125.8 273.6,125.9 274.8,126.0 276.0,126.1 277.3,126.2 278.5,126.3 279.7,126.4 281.0,126.5 282.2,126.6 283.4,126.7 284.7,126.8 285.9,126.9 287.1,127.0 288.4,127.1 289.6,127.2 290.8,127.3 292.1,127.4 293.3,127.5 294.5,127.6 295.8,127.7 297.0,127.8 298.2,127.8 299.5,127.9 300.7,128.0 301.9,128.1 303.2,128.2 304.4,128.3 305.6,128.4 306.9,128.5 308.1,128.6 309.3,128.7 310.6,128.8 311.8,128.9 313.0,128.9 314.3,129.0 315.5,129.1 316.7,129.2 318.0,129.3 319.2,129.4 320.4,129.5 321.7,129.6 322.9,129.6 324.1,129.7 325.4,129.8 326.6,129.9 327.8,130.0 329.1,130.1 330.3,130.2 331.5,130.2 332.8,130.3 334.0,130.4" fill="none" stroke="#FF5A4E" stroke-width="2.3" stroke-linejoin="round"/><line x1="34.0" y1="252.0" x2="94.0" y2="12.0" stroke="#0A0F1F" stroke-width="1.9"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="226.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="94.0" y="226.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="134.0" y="226.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="174.0" y="226.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="214.0" y="226.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="254.0" y="226.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="294.0" y="226.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="334.0" y="226.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">7</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="60.0" y="256.0" fill="#0A0F1F" font-size="10.5" text-anchor="start" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="48.0" y="176.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="48.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="48.0" y="96.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="48.0" y="56.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="48.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="60.0" y="226.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="700">O</text><circle cx="54.0" cy="172.0" r="3.4" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="65.0" y="187.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">A</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="112.0" y="34.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">T</text></svg></figure>


On précise que la droite $T$ est la tangente à la courbe représentative de la fonction $f$ au point $A(0 \,;\, 1)$.

1. Justifier que $a=1$.
2. En utilisant le graphique :
   a. Donner la valeur de $f'(0)$.
      Justifier.
   b. Donner le signe de $f''(1)$.
      Justifier.
3. a. Montrer que pour tout réel $x$ appartenant à $]-1 \,;\, +\infty[$, on a :
      $$f'(x)=\dfrac{b(1-\ln (x+1))}{(x+1)^{2}}$$
   b. En déduire la valeur de $b$.

**Partie B**
On admet dans la suite de l’exercice que la fonction $f$ est définie sur $]-1 \,;\, +\infty[$ par :
$$f(x)=1+\dfrac{4 \ln (x+1)}{x+1}$$

1. Justifier que la droite d’équation $y=1$ est asymptote à la courbe représentative de la fonction $f$.
2. Résoudre l’inéquation $1-\ln (x+1)>0$ sur $]-1 \,;\, +\infty[$.
3. On admet que $\lim\limits_{x \to -1} f(x)=-\infty$.
   Dresser le tableau de variation complet de la fonction $f$ en indiquant la valeur exacte de son extremum.
   Justifier.
4. Montrer que l’équation $f(x)=1{,}5$ admet une unique solution dans l’intervalle $[2 \,;\, +\infty[$.
   En donner une valeur arrondie à $10^{-1}$.
5. a. Montrer que :
      $$\int_{0}^{2} \dfrac{\ln (x+1)}{x+1} \,\mathrm{d}x=\dfrac{1}{2}\big(\ln 3\big)^{2}.$$
   b. En déduire l’aire, en unité d’aire, du domaine délimité par l’axe des abscisses, la courbe représentative de la fonction $f$, l’axe des ordonnées et la droite d’équation $x=2$.

::: corrige
**Partie A**

1. Le point $A(0 \,;\, 1)$ est sur la courbe, donc $f(0) = 1$. Or $f(0) = a + \dfrac{b\ln 1}{1} = a$. Donc $a = 1$.
2. a. $f'(0)$ est le coefficient directeur de la tangente $T$. Cette droite passe par $(0 \,;\, 1)$ et par $(1 \,;\, 5)$, donc $f'(0) = \dfrac{5 - 1}{1 - 0} = 4$.
   b. Autour du point d’abscisse $1$, la courbe est en dessous de ses tangentes : $f$ y est concave. Donc $f''(1)$ est négatif.
3. a. On dérive le quotient $\dfrac{\ln(x + 1)}{x + 1}$, avec $u(x) = \ln(x + 1)$, $u'(x) = \dfrac{1}{x + 1}$, $v(x) = x + 1$ et $v'(x) = 1$ :
      $$f'(x) = b \times \dfrac{\dfrac{1}{x + 1} \times (x + 1) - \ln(x + 1)}{(x + 1)^2} = \dfrac{b\big(1 - \ln(x + 1)\big)}{(x + 1)^2}$$
   b. $f'(0) = \dfrac{b(1 - \ln 1)}{1^2} = b$, et $f'(0) = 4$. Donc $b = 4$.

**Partie B**

1. On pose $X = x + 1$. Quand $x$ tend vers $+\infty$, $X$ tend vers $+\infty$ et, par croissances comparées, $\dfrac{\ln X}{X}$ tend vers $0$.
   Donc $\lim\limits_{x \to +\infty} f(x) = 1$ : la droite d’équation $y = 1$ est asymptote à la courbe en $+\infty$.
2. $1 - \ln(x + 1) > 0 \iff \ln(x + 1) < 1 \iff x + 1 < \mathrm{e} \iff x < \mathrm{e} - 1$. L’ensemble des solutions est $]-1 \,;\, \mathrm{e} - 1[$.
3. $f'(x) = \dfrac{4\big(1 - \ln(x + 1)\big)}{(x + 1)^2}$ est du signe de $1 - \ln(x + 1)$ : positif sur $]-1 \,;\, \mathrm{e} - 1[$, nul en $\mathrm{e} - 1$, puis négatif.
   Le maximum est $f(\mathrm{e} - 1) = 1 + \dfrac{4\ln \mathrm{e}}{\mathrm{e}} = 1 + \dfrac{4}{\mathrm{e}}$.

<figure class="fig"><svg viewBox="0 0 378 132" width="378" height="132" font-family="Inter"><rect x="4" y="4" width="370" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="374.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−1</text><text x="222.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">e − 1</text><text x="352.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><line x1="90.0" y1="36.0" x2="90.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.2"/><line x1="94.0" y1="36.0" x2="94.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.2"/><text x="112.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−∞</text><text x="222.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">1 + 4/e</text><text x="352.0" y="101.3" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">1</text><line x1="123.6" y1="102.9" x2="195.9" y2="68.4" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="198.6,67.2 191.6,67.3 194.1,72.5" fill="#2F5BFF"/><line x1="255.8" y1="66.5" x2="336.7" y2="91.5" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="339.5,92.4 334.3,87.8 332.6,93.3" fill="#2F5BFF"/></svg></figure>


4. Sur $[2 \,;\, +\infty[$, $f$ est continue et strictement décroissante, car $\mathrm{e} - 1 < 2$.
   $f(2) = 1 + \dfrac{4\ln 3}{3} \approx 2{,}46$ et $\lim\limits_{x \to +\infty} f(x) = 1$. Comme $1 < 1{,}5 < f(2)$, d’après le théorème des valeurs intermédiaires, l’équation $f(x) = 1{,}5$ admet une unique solution dans $[2 \,;\, +\infty[$.
   À la calculatrice, cette solution vaut environ $25{,}1$.
5. a. La fonction $x \mapsto \dfrac{\ln(x + 1)}{x + 1}$ est de la forme $u'u$, avec $u(x) = \ln(x + 1)$. Une primitive est $\dfrac{1}{2}u^2$.
      $$\int_0^2 \dfrac{\ln(x + 1)}{x + 1}\,\mathrm{d}x = \left[\dfrac{1}{2}\big(\ln(x + 1)\big)^2\right]_0^2 = \dfrac{1}{2}(\ln 3)^2 - 0 = \dfrac{1}{2}(\ln 3)^2$$
   b. Sur $[0 \,;\, 2]$, $\ln(x + 1) \geqslant 0$, donc $f(x) \geqslant 1$ : $f$ est positive. L’aire est égale à l’intégrale de $f$ sur $[0 \,;\, 2]$.
      $$\int_0^2 f(x)\,\mathrm{d}x = \int_0^2 1\,\mathrm{d}x + 4\int_0^2 \dfrac{\ln(x + 1)}{x + 1}\,\mathrm{d}x = 2 + 2(\ln 3)^2$$
      L’aire vaut $2 + 2(\ln 3)^2$ unités d’aire.

*À revoir : chapitre 4 (continuité), chapitre 5 (dérivation et convexité), chapitre 6 (logarithme), chapitre 9 (calcul intégral).*
:::

