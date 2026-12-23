---
titre: Concentration et loi des grands nombres
niveau: Terminale spécialité
matiere: maths
numero: 13
objectifs: Appliquer l’inégalité de Bienaymé-Tchebychev | Appliquer l’inégalité de concentration | Comprendre la loi des grands nombres | Choisir une taille d’échantillon
---

## Le cours

### 1. Inégalité de Bienaymé-Tchebychev

::: thm Inégalité de Bienaymé-Tchebychev
$X$ est une variable aléatoire d’espérance $\mu$ et de variance $V$. Pour tout réel $\delta > 0$ :
$$P(|X - \mu| \geqslant \delta) \leqslant \dfrac{V}{\delta^2}$$
:::

$|X - \mu| \geqslant \delta$ signifie que $X$ s’écarte de son espérance d’au moins $\delta$. Plus la variance est petite, plus c’est rare.

<figure class="fig"><svg viewBox="0 0 424 68" width="424" height="68" font-family="Inter"><line x1="150.0" y1="41.5" x2="274.0" y2="41.5" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="41.5" x2="150.0" y2="41.5" stroke="#FF5A4E" stroke-width="2.2"/><line x1="274.0" y1="41.5" x2="398.0" y2="41.5" stroke="#FF5A4E" stroke-width="2.2"/><circle cx="274.0" cy="41.5" r="3.2" fill="#FF5A4E"/><circle cx="212.0" cy="41.5" r="3.2" fill="#FF5A4E"/><circle cx="150.0" cy="41.5" r="3.2" fill="#FF5A4E"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="150.0" y="61.5" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">μ − δ</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="212.0" y="61.5" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">μ</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="274.0" y="61.5" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">μ + δ</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="88.0" y="26.5" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="600">|X − μ| ≥ δ</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="336.0" y="26.5" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="600">|X − μ| ≥ δ</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="212.0" y="26.5" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">|X − μ| < δ</text></svg><figcaption>En rouge, les valeurs loin de l’espérance</figcaption></figure>


::: exemple
$E(X) = 20$ et $V(X) = 4$. Alors $P(|X - 20| \geqslant 6) \leqslant \dfrac{4}{6^2} = \dfrac{1}{9}$. La probabilité que $X \leqslant 14$ ou $X \geqslant 26$ est au plus $\dfrac{1}{9}$.
:::

::: prop Évènement contraire
Pour tout réel $\delta > 0$ : $P(|X - \mu| < \delta) \geqslant 1 - \dfrac{V}{\delta^2}$, c’est-à-dire
$$P(\mu - \delta < X < \mu + \delta) \geqslant 1 - \dfrac{V}{\delta^2}$$
:::

::: prop Avec l’écart type
Si $\sigma > 0$, on prend $\delta = 2\sigma$, puis $\delta = 3\sigma$ :
$$P(|X - \mu| \geqslant 2\sigma) \leqslant \dfrac{1}{4} \qquad P(|X - \mu| \geqslant 3\sigma) \leqslant \dfrac{1}{9}$$
:::

::: attention
L’inégalité donne un **majorant**, pas la valeur de la probabilité. Ce majorant est souvent beaucoup plus grand que la probabilité réelle. En contrepartie, il est valable pour toutes les lois. S’il dépasse $1$, il n’apprend rien.
:::

### 2. Inégalité de concentration

::: thm Inégalité de concentration
$M_n$ est la moyenne d’un échantillon de taille $n$ d’une loi d’espérance $\mu$ et de variance $V$. Pour tout réel $\delta > 0$ :
$$P(|M_n - \mu| \geqslant \delta) \leqslant \dfrac{V}{n\delta^2}$$
:::

::: exemple Démonstration
D’après le chapitre 12, $E(M_n) = \mu$ et $V(M_n) = \dfrac{V}{n}$. On applique l’inégalité de Bienaymé-Tchebychev à $M_n$ : le majorant est $\dfrac{V}{n} \times \dfrac{1}{\delta^2} = \dfrac{V}{n\delta^2}$.
:::

### 3. Loi des grands nombres

::: thm Loi des grands nombres
$M_n$ est la moyenne d’un échantillon de taille $n$ d’une loi d’espérance $\mu$. Pour tout réel $\delta > 0$ :
$$\lim\limits_{n \to +\infty} P(|M_n - \mu| \geqslant \delta) = 0$$
:::

::: exemple Démonstration
$0 \leqslant P(|M_n - \mu| \geqslant \delta) \leqslant \dfrac{V}{n\delta^2}$, et $\dfrac{V}{n\delta^2}$ tend vers $0$ quand $n$ tend vers $+\infty$. On conclut avec le théorème des gendarmes.
:::

Quand l’échantillon est grand, la moyenne observée est donc proche de l’espérance, avec une probabilité proche de $1$. C’est ce qui permet d’estimer une probabilité par une fréquence.

<figure class="fig"><svg viewBox="0 0 416 218" width="416" height="218" font-family="Inter"><line x1="38.0" y1="26.0" x2="38.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="74.0" y1="26.0" x2="74.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="110.0" y1="26.0" x2="110.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="146.0" y1="26.0" x2="146.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="182.0" y1="26.0" x2="182.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="218.0" y1="26.0" x2="218.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="254.0" y1="26.0" x2="254.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="290.0" y1="26.0" x2="290.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="326.0" y1="26.0" x2="326.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="362.0" y1="26.0" x2="362.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="398.0" y1="26.0" x2="398.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="194.0" x2="398.0" y2="194.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="152.0" x2="398.0" y2="152.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="110.0" x2="398.0" y2="110.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="68.0" x2="398.0" y2="68.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="26.0" x2="398.0" y2="26.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="194.0" x2="407.0" y2="194.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="194.0" x2="38.0" y2="17.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M402.0 190.0L408.0 194.0L402.0 198.0M34.0 22.0L38.0 16.0L42.0 22.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="38.4,26.0 38.7,110.0 39.1,138.1 39.4,110.0 39.8,93.2 40.5,74.0 41.6,110.0 43.4,104.5 45.2,110.0 52.4,101.6 59.6,104.5 66.8,97.4 74.0,98.2 81.2,102.9 88.4,106.5 95.6,110.0 102.8,109.0 110.0,106.6 117.2,107.0 124.4,108.0 131.6,107.5 138.8,106.5 146.0,108.3 153.2,107.3 160.4,108.0 167.6,108.2 174.8,107.0 182.0,106.6 189.2,108.0 196.4,106.6 203.6,107.5 210.8,108.3 218.0,109.0 225.2,110.0 232.4,109.7 239.6,110.0 246.8,110.3 254.0,110.0 261.2,110.0 268.4,109.2 275.6,108.7 282.8,109.3 290.0,109.5 297.2,108.3 304.4,108.5 311.6,107.3 318.8,108.0 326.0,108.3 333.2,108.5 340.4,108.8 347.6,108.7 354.8,108.3 362.0,108.5 369.2,108.8 376.4,109.2 383.6,109.3 390.8,109.8 398.0,109.8" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><polyline points="38.4,194.0 38.7,194.0 39.1,194.0 39.4,194.0 39.8,194.0 40.5,170.0 41.6,160.4 43.4,138.1 45.2,126.8 52.4,126.8 59.6,110.0 66.8,112.2 74.0,110.0 81.2,110.0 88.4,107.6 95.6,111.0 102.8,115.5 110.0,117.6 117.2,113.0 124.4,112.9 131.6,113.2 138.8,111.8 146.0,111.2 153.2,111.5 160.4,111.0 167.6,111.8 174.8,110.8 182.0,111.3 189.2,111.2 196.4,110.8 203.6,108.8 210.8,108.3 218.0,107.6 225.2,106.5 232.4,106.8 239.6,105.5 246.8,106.3 254.0,105.3 261.2,105.5 268.4,105.3 275.6,105.5 282.8,105.6 290.0,106.1 297.2,107.1 304.4,107.5 311.6,107.8 318.8,107.6 326.0,108.0 333.2,107.8 340.4,107.5 347.6,106.8 354.8,107.5 362.0,107.0 369.2,107.0 376.4,107.1 383.6,107.0 390.8,106.6 398.0,106.5" fill="none" stroke="#FF5A4E" stroke-width="2.3" stroke-linejoin="round"/><line x1="38.0" y1="110.0" x2="398.0" y2="110.0" stroke="#0A0F1F" stroke-width="1.6" stroke-dasharray="5 4"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="74.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="110.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="146.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="182.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="218.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="254.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="290.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">7</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="326.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">8</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="362.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">9</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="398.0" y="208.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">10</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">0,25</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="114.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">0,5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="72.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">0,75</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="30.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="46.0" y="12.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="600">fréquence</text></svg><figcaption>Fréquence des piles au cours de deux séries de 1 000 lancers (en abscisse : nombre de centaines de lancers)</figcaption></figure>


::: attention
La loi des grands nombres ne dit pas que le hasard « se rattrape ». Après dix piles de suite, la probabilité d’obtenir face au lancer suivant est toujours $0{,}5$.
:::

::: histoire
La première version de la loi des grands nombres est due à Jacques Bernoulli. Elle paraît en 1713, après sa mort, dans l’*Ars Conjectandi*. L’inégalité de Bienaymé-Tchebychev date du XIXᵉ siècle.
:::

### 4. Choisir une taille d’échantillon

::: methode Précision et risque
Exemple : une loi a pour variance $V = 9$. On veut que la moyenne d’un échantillon s’écarte de $\mu$ d’au moins $0{,}5$ (la **précision**) avec une probabilité d’au plus $0{,}05$ (le **risque**).
1. On écrit l’inégalité de concentration : $P(|M_n - \mu| \geqslant 0{,}5) \leqslant \dfrac{9}{n \times 0{,}5^2} = \dfrac{36}{n}$.
2. Il **suffit** que $\dfrac{36}{n} \leqslant 0{,}05$, soit $n \geqslant \dfrac{36}{0{,}05} = 720$.
3. On conclut : un échantillon de taille $720$ convient. (Un échantillon plus petit convient peut-être aussi, car le majorant n’est pas précis.)
:::

## Exercices

### Niveau 1 · Appliquer les inégalités

#### Exercice Majorer, minorer {Échauffement}
$X$ a pour espérance $20$ et pour variance $4$.
1. Majorer $P(|X - 20| \geqslant 5)$.
2. Majorer $P(|X - 20| \geqslant 4)$.
3. Minorer $P(|X - 20| < 10)$.

::: corrige
1. $P(|X - 20| \geqslant 5) \leqslant \dfrac{4}{25} = 0{,}16$
2. $P(|X - 20| \geqslant 4) \leqslant \dfrac{4}{16} = 0{,}25$
3. $P(|X - 20| < 10) \geqslant 1 - \dfrac{4}{100} = 0{,}96$
:::

#### Exercice Traduire avec une valeur absolue {Échauffement}
$X$ a pour espérance $50$ et pour variance $9$.
1. Écrire l’évènement « $X \leqslant 40$ ou $X \geqslant 60$ » sous la forme $|X - 50| \geqslant \delta$, puis majorer sa probabilité.
2. Minorer $P(44 < X < 56)$.
3. Donner une valeur de $\delta$ pour laquelle l’inégalité de Bienaymé-Tchebychev montre que $P(|X - 50| \geqslant \delta) \leqslant 0{,}01$.

::: corrige
1. C’est $|X - 50| \geqslant 10$. La probabilité est inférieure ou égale à $\dfrac{9}{100} = 0{,}09$.
2. $44 < X < 56$ équivaut à $|X - 50| < 6$. La probabilité est supérieure ou égale à $1 - \dfrac{9}{36} = 0{,}75$.
3. Il suffit que $\dfrac{9}{\delta^2} \leqslant 0{,}01$, soit $\delta^2 \geqslant 900$. $\delta = 30$ convient.
:::

#### Exercice Moyenne d’un échantillon {Échauffement}
Une loi a pour espérance $10$ et pour variance $4$. $M_n$ est la moyenne d’un échantillon de taille $n$ de cette loi.
1. Majorer $P(|M_{100} - 10| \geqslant 0{,}5)$.
2. Majorer $P(|M_{1000} - 10| \geqslant 0{,}5)$.
3. Par combien le majorant a-t-il été divisé ? Pourquoi ?

::: corrige
1. Le majorant est $\dfrac{4}{100 \times 0{,}5^2} = \dfrac{4}{25} = 0{,}16$.
2. Le majorant est $\dfrac{4}{1\,000 \times 0{,}5^2} = \dfrac{4}{250} = 0{,}016$.
3. Il a été divisé par $10$, comme $\dfrac{1}{n}$ : la taille de l’échantillon a été multipliée par $10$.
:::

#### Exercice Trouver une taille {Échauffement}
Avec la loi de l’exercice précédent (espérance $10$ et variance $4$), déterminer une taille $n$ pour laquelle on est sûr que :
1. $P(|M_n - 10| \geqslant 0{,}1) \leqslant 0{,}05$
2. $P(|M_n - 10| < 1) \geqslant 0{,}99$

::: corrige
1. Il suffit que $\dfrac{4}{n \times 0{,}01} \leqslant 0{,}05$, soit $n \geqslant \dfrac{400}{0{,}05} = 8\,000$. $n = 8\,000$ convient.
2. Cela équivaut à $P(|M_n - 10| \geqslant 1) \leqslant 0{,}01$. Il suffit que $\dfrac{4}{n} \leqslant 0{,}01$, soit $n \geqslant 400$. $n = 400$ convient.
:::

### Niveau 2 · Utiliser les inégalités

#### Exercice Cent lancers
On lance $100$ fois une pièce équilibrée. $X$ est le nombre de piles.
1. Donner la loi de $X$, son espérance et sa variance.
2. Avec l’inégalité de Bienaymé-Tchebychev, majorer $P(|X - 50| \geqslant 10)$.
3. À la calculatrice, calculer cette probabilité au millième.
4. Comparer les deux résultats.

::: corrige
1. $X$ suit la loi $\mathcal{B}(100 \,;\, 0{,}5)$ : $E(X) = 50$ et $V(X) = 25$.
2. $P(|X - 50| \geqslant 10) \leqslant \dfrac{25}{100} = 0{,}25$
3. $P(|X - 50| \geqslant 10) = P(X \leqslant 40) + P(X \geqslant 60) = P(X \leqslant 40) + 1 - P(X \leqslant 59) \approx 0{,}057$
4. Le majorant est juste, mais il est plus de quatre fois plus grand que la probabilité.
:::

#### Exercice Des câbles
Une machine coupe des câbles. La longueur d’un câble, en cm, est une variable aléatoire $L$ d’espérance $200$ et d’écart type $1{,}5$.
1. Minorer la probabilité que la longueur soit strictement comprise entre $197$ cm et $203$ cm.
2. On prend un échantillon de $25$ câbles, dont les longueurs sont indépendantes. Minorer la probabilité que leur longueur moyenne soit strictement comprise entre $199$ cm et $201$ cm.

::: corrige
1. $V(L) = 1{,}5^2 = 2{,}25$. $P(|L - 200| < 3) \geqslant 1 - \dfrac{2{,}25}{9} = 0{,}75$
2. $P(|M_{25} - 200| < 1) \geqslant 1 - \dfrac{2{,}25}{25 \times 1^2} = 0{,}91$
:::

#### Exercice Un sondage
Dans une grande population, une proportion $p$ d’électeurs, inconnue, soutient un projet. On interroge $n$ personnes choisies au hasard. $F_n$ est la proportion de personnes interrogées qui soutiennent le projet. On assimile les choix à des tirages avec remise.
1. Justifier que $F_n$ est la moyenne d’un échantillon de la loi de Bernoulli de paramètre $p$. Donner $E(F_n)$ et $V(F_n)$.
2. On admet que $p(1 - p) \leqslant \dfrac{1}{4}$. Montrer que $P(|F_n - p| \geqslant 0{,}05) \leqslant \dfrac{100}{n}$.
3. Donner une taille $n$ pour laquelle on est sûr que ce risque est inférieur ou égal à $0{,}05$.
4. Même question si l’on remplace la précision $0{,}05$ par $0{,}02$.

::: corrige
1. Pour chaque personne, on note $1$ si elle soutient le projet et $0$ sinon. $F_n$ est la moyenne de ces $n$ variables indépendantes, de loi de Bernoulli de paramètre $p$. $E(F_n) = p$ et $V(F_n) = \dfrac{p(1 - p)}{n}$.
2. Le majorant est $\dfrac{p(1 - p)}{n \times 0{,}05^2} \leqslant \dfrac{0{,}25}{0{,}0025n} = \dfrac{100}{n}$.
3. $\dfrac{100}{n} \leqslant 0{,}05$ équivaut à $n \geqslant 2\,000$. $n = 2\,000$ convient.
4. $\dfrac{0{,}25}{0{,}0004n} = \dfrac{625}{n} \leqslant 0{,}05$ équivaut à $n \geqslant 12\,500$. $n = 12\,500$ convient.
:::

#### Exercice Six cents lancers de dé
On lance $600$ fois un dé équilibré. $X$ est le nombre de six.
1. Donner la loi de $X$, son espérance et sa variance.
2. Montrer que $P(75 < X < 125) \geqslant \dfrac{13}{15}$.
3. À la calculatrice, on trouve $P(75 < X < 125) \approx 0{,}993$. Est-ce cohérent ?

::: corrige
1. $X$ suit la loi $\mathcal{B}\left(600 \,;\, \dfrac{1}{6}\right)$. $E(X) = 100$ et $V(X) = 100 \times \dfrac{5}{6} = \dfrac{250}{3}$.
2. $P(|X - 100| < 25) \geqslant 1 - \dfrac{250}{3 \times 625} = 1 - \dfrac{2}{15} = \dfrac{13}{15}$
3. Oui : $\dfrac{13}{15} \approx 0{,}867$ est bien inférieur à $0{,}993$. L’inégalité donne seulement un minorant.
:::

#### Exercice Vrai ou faux ?
Justifier chaque réponse.
1. L’inégalité de Bienaymé-Tchebychev donne la valeur exacte de $P(|X - \mu| \geqslant \delta)$.
2. Si $V(X) = 4$ et $E(X) = 0$, l’inégalité de Bienaymé-Tchebychev avec $\delta = 1$ n’apprend rien.
3. Si l’écart type $\sigma$ de $X$ n’est pas nul, alors $P(|X - \mu| \geqslant 10\sigma) \leqslant 0{,}01$.
4. Après une longue série de piles, la loi des grands nombres rend face plus probable au lancer suivant.
5. Pour diviser par $2$ la précision $\delta$ sans changer le majorant $\dfrac{V}{n\delta^2}$, il faut multiplier $n$ par $2$.

::: corrige
1. Faux : elle donne un majorant.
2. Vrai : elle dit que la probabilité est inférieure ou égale à $4$. Or une probabilité est toujours inférieure ou égale à $1$.
3. Vrai : le majorant est $\dfrac{\sigma^2}{100\sigma^2} = 0{,}01$.
4. Faux : les lancers sont indépendants. La probabilité de face ne change pas.
5. Faux : $\delta^2$ est divisé par $4$, donc il faut multiplier $n$ par $4$.
:::

### Niveau 3 · Raisonner

#### Exercice Des écarts en écarts types
$X$ est une variable aléatoire d’espérance $\mu$ et d’écart type $\sigma > 0$.
1. Montrer que, pour tout réel $k > 0$, $P(|X - \mu| \geqslant k\sigma) \leqslant \dfrac{1}{k^2}$.
2. $X$ suit la loi $\mathcal{B}(400 \,;\, 0{,}2)$. Calculer $\mu$ et $\sigma$.
3. En déduire un majorant de $P(|X - 80| \geqslant 20)$.
4. À la calculatrice, calculer cette probabilité au millième. Comparer.

::: corrige
1. On prend $\delta = k\sigma$ : le majorant est $\dfrac{\sigma^2}{k^2\sigma^2} = \dfrac{1}{k^2}$.
2. $\mu = 80$, $V(X) = 80 \times 0{,}8 = 64$ et $\sigma = 8$.
3. $20 = 2{,}5 \times 8$ : le majorant est $\dfrac{1}{2{,}5^2} = 0{,}16$.
4. $P(X \leqslant 60) + 1 - P(X \leqslant 99) \approx 0{,}015$ : la probabilité est environ dix fois plus petite que le majorant.
:::

#### Exercice Le casino gagne toujours
À la roulette, un joueur mise $1$ € sur « rouge ». Il gagne $1$ € avec la probabilité $\dfrac{18}{37}$, et perd $1$ € sinon. $G$ est son gain algébrique, en euros.
1. Calculer $E(G)$ et montrer que $V(G) = 1 - \dfrac{1}{37^2}$.
2. $M_n$ est le gain moyen pour $n$ parties indépendantes. Montrer que, si $M_n \geqslant 0$, alors $\left|M_n + \dfrac{1}{37}\right| \geqslant \dfrac{1}{37}$.
3. En déduire que $P(M_n \geqslant 0) \leqslant \dfrac{1\,368}{n}$.
4. Majorer cette probabilité pour $100\,000$ parties. Interpréter du point de vue du casino.

::: corrige
1. $E(G) = \dfrac{18}{37} - \dfrac{19}{37} = -\dfrac{1}{37}$. $G^2 = 1$, donc $V(G) = E(G^2) - E(G)^2 = 1 - \dfrac{1}{37^2}$.
2. Si $M_n \geqslant 0$, alors $M_n + \dfrac{1}{37} \geqslant \dfrac{1}{37}$. Ce nombre est positif : il est égal à sa valeur absolue.
3. $E(M_n) = -\dfrac{1}{37}$. L’inégalité de concentration, avec $\delta = \dfrac{1}{37}$, donne le majorant $\dfrac{37^2}{n}\left(1 - \dfrac{1}{37^2}\right) = \dfrac{37^2 - 1}{n} = \dfrac{1\,368}{n}$.
4. $\dfrac{1\,368}{100\,000} \approx 0{,}014$. Sur un très grand nombre de parties, le casino est presque sûr de gagner de l’argent.
:::

#### Exercice Estimer une proportion
Une usine fabrique des composants. La proportion $p$ de composants défectueux est inconnue. On en teste $10\,000$, choisis au hasard, de façon indépendante. $F$ est la proportion de composants défectueux parmi eux. On admet que $p(1 - p) \leqslant \dfrac{1}{4}$.
1. Montrer que $P(|F - p| \geqslant 0{,}023) \leqslant 0{,}05$.
2. En déduire que $P(F - 0{,}023 < p < F + 0{,}023) \geqslant 0{,}95$.
3. Le test donne $812$ composants défectueux. Donner un encadrement de $p$ que l’on peut proposer à l’usine.

::: corrige
1. Le majorant est $\dfrac{p(1 - p)}{10\,000 \times 0{,}023^2} \leqslant \dfrac{0{,}25}{5{,}29} \approx 0{,}047$, qui est inférieur à $0{,}05$.
2. $|F - p| < 0{,}023$ équivaut à $F - 0{,}023 < p < F + 0{,}023$. Cet évènement est le contraire du précédent : sa probabilité est au moins $1 - 0{,}05 = 0{,}95$.
3. La fréquence observée est $0{,}0812$. On propose $0{,}0812 - 0{,}023 < p < 0{,}0812 + 0{,}023$, soit $0{,}0582 < p < 0{,}1042$. La méthode donne un encadrement juste dans au moins $95$ % des cas.
:::

#### Exercice Démontrer la loi des grands nombres
$(X_1 \,;\, \dots \,;\, X_n)$ est un échantillon d’une loi d’espérance $\mu$ et de variance $V$. $M_n$ est sa moyenne et $\delta$ est un réel strictement positif.
1. Rappeler $E(M_n)$ et $V(M_n)$.
2. Démontrer l’inégalité de concentration à partir de l’inégalité de Bienaymé-Tchebychev.
3. En déduire la loi des grands nombres.
4. Énoncer cette loi avec une phrase, sans symbole mathématique.

::: corrige
1. $E(M_n) = \mu$ et $V(M_n) = \dfrac{V}{n}$
2. On applique l’inégalité de Bienaymé-Tchebychev à $M_n$ : $P(|M_n - \mu| \geqslant \delta) \leqslant \dfrac{V}{n} \times \dfrac{1}{\delta^2} = \dfrac{V}{n\delta^2}$.
3. Une probabilité est positive, donc $0 \leqslant P(|M_n - \mu| \geqslant \delta) \leqslant \dfrac{V}{n\delta^2}$. Le terme de droite tend vers $0$ : d’après le théorème des gendarmes, la probabilité aussi.
4. Par exemple : « Quand la taille de l’échantillon devient très grande, la probabilité que la moyenne s’écarte de l’espérance de plus d’une distance fixée tend vers zéro. »
:::

### Niveau 4 · Problèmes

#### Exercice Des paquets de riz {Bac}
Une machine remplit des paquets de riz. La masse d’un paquet, en grammes, est une variable aléatoire $X$ d’espérance $500$ et d’écart type $8$.
1. Montrer que la probabilité que la masse d’un paquet soit strictement comprise entre $484$ g et $516$ g est au moins égale à $0{,}75$.
2. $M_n$ est la masse moyenne d’un échantillon de $n$ paquets, dont les masses sont indépendantes.
   a. Exprimer $E(M_n)$ et $V(M_n)$.
   b. Minorer $P(498 < M_{100} < 502)$.
   c. Donner une taille $n$ pour laquelle on est sûr que $P(|M_n - 500| \geqslant 2) \leqslant 0{,}05$.
3. On pèse un échantillon de $400$ paquets. Leur masse moyenne est $503$ g. Majorer $P(|M_{400} - 500| \geqslant 3)$. Que peut-on penser du réglage de la machine ?

::: corrige
1. $V(X) = 64$. $P(|X - 500| < 16) \geqslant 1 - \dfrac{64}{256} = 0{,}75$
2. a. $E(M_n) = 500$ et $V(M_n) = \dfrac{64}{n}$
   b. $P(|M_{100} - 500| < 2) \geqslant 1 - \dfrac{64}{100 \times 4} = 0{,}84$
   c. Il suffit que $\dfrac{64}{4n} \leqslant 0{,}05$, soit $n \geqslant \dfrac{16}{0{,}05} = 320$. $n = 320$ convient.
3. $P(|M_{400} - 500| \geqslant 3) \leqslant \dfrac{64}{400 \times 9} \approx 0{,}018$. Si la machine est bien réglée, un tel écart arrive dans moins de $2$ % des cas : on peut penser qu’elle est mal réglée.
:::

#### Exercice Une assurance {Bac}
Une compagnie assure $10\,000$ clients. Pendant une année, chacun a un accident, et un seul, avec la probabilité $0{,}04$, indépendamment des autres. Chaque accident coûte $5\,000$ € à la compagnie. Chaque client paie $250$ € par an. $N$ est le nombre d’accidents de l’année.
1. Donner la loi de $N$, son espérance et sa variance.
2. Calculer le coût moyen des accidents d’une année, puis la somme payée par les clients.
3. Montrer que la compagnie perd de l’argent si, et seulement si, $N > 500$.
4. À l’aide de l’inégalité de Bienaymé-Tchebychev, montrer que la probabilité qu’elle perde de l’argent est inférieure à $0{,}04$.
5. Avec seulement $1\,000$ clients, elle perd de l’argent si $N > 50$. Quel majorant obtient-on alors ? Quel est l’intérêt d’avoir beaucoup de clients ?

::: corrige
1. $N$ suit la loi $\mathcal{B}(10\,000 \,;\, 0{,}04)$. $E(N) = 400$ et $V(N) = 400 \times 0{,}96 = 384$.
2. Le coût moyen est $5\,000 \times 400 = 2\,000\,000$ €. Les clients paient $10\,000 \times 250 = 2\,500\,000$ €.
3. Elle perd de l’argent si $5\,000N > 2\,500\,000$, ce qui équivaut à $N > 500$.
4. Si $N > 500$, alors $|N - 400| \geqslant 100$. Donc $P(N > 500) \leqslant P(|N - 400| \geqslant 100) \leqslant \dfrac{384}{100^2} = 0{,}0384$, qui est inférieur à $0{,}04$.
5. $E(N) = 40$ et $V(N) = 38{,}4$. $P(N > 50) \leqslant P(|N - 40| \geqslant 10) \leqslant \dfrac{38{,}4}{100} = 0{,}384$. Avec beaucoup de clients, le nombre d’accidents est, en proportion, plus proche de son espérance : le risque est mieux maîtrisé.
:::

#### Exercice Une marche aléatoire {Algorithmique}
Un robot part de l’origine d’un axe gradué. À chaque seconde, il avance ou recule de $1$, avec la même probabilité, indépendamment de ce qui précède. $S_n$ est son abscisse après $n$ secondes.
1. Compléter la fonction, qui simule la marche et renvoie $S_n$.

```
from random import random

def marche(n):
    s = 0
    for i in range(n):
        if random() < 0.5:
            s = ...
        else:
            s = ...
    return s
```

2. $X_i$ est le déplacement à la seconde $i$. Calculer $E(X_i)$ et $V(X_i)$.
3. En déduire $E(S_n)$ et $V(S_n)$.
4. Majorer $P(|S_{100}| \geqslant 20)$.
5. Écrire une fonction `frequence(N)` qui simule $N$ marches de $100$ secondes et renvoie la proportion de celles pour lesquelles $|S_{100}| \geqslant 20$. (`abs(x)` renvoie la valeur absolue de `x`.)

::: corrige
1. Fonction complétée :

```
from random import random

def marche(n):
    s = 0
    for i in range(n):
        if random() < 0.5:
            s = s + 1
        else:
            s = s - 1
    return s
```

2. $E(X_i) = 0{,}5 - 0{,}5 = 0$ et $V(X_i) = E(X_i^2) - 0^2 = 1$.
3. $S_n = X_1 + \dots + X_n$. $E(S_n) = 0$ et, par indépendance, $V(S_n) = n$.
4. $P(|S_{100}| \geqslant 20) \leqslant \dfrac{100}{20^2} = 0{,}25$
5. Par exemple :

```
def frequence(N):
    c = 0
    for i in range(N):
        if abs(marche(100)) >= 20:
            c = c + 1
    return c / N
```
:::

#### Exercice Le majorant est-il bon ? {Algorithmique}
`proba(n, p, k)` renvoie $P(X = k)$, où $X$ suit la loi $\mathcal{B}(n \,;\, p)$.
1. Compléter la fonction `ecart`, qui renvoie $P(|X - np| \geqslant d)$, et la fonction `borne`, qui renvoie le majorant de Bienaymé-Tchebychev.

```
from math import comb

def proba(n, p, k):
    return comb(n, k) * p ** k * (1 - p) ** (n - k)

def ecart(n, p, d):
    s = 0
    for k in range(n + 1):
        if abs(k - n * p) >= d:
            s = ...
    return s

def borne(n, p, d):
    return ...
```

2. `ecart(100, 0.6, 10)` renvoie environ $0{,}052$. Que renvoie `borne(100, 0.6, 10)` ?
3. Une élève veut le plus petit entier $d$ pour lequel $P(|X - 60| \geqslant d) \leqslant 0{,}05$. Écrire une boucle qui le calcule.

::: corrige
1. `s = s + proba(n, p, k)` et `return n * p * (1 - p) / d ** 2`, car $V(X) = np(1 - p)$.
2. $\dfrac{100 \times 0{,}6 \times 0{,}4}{10^2} = 0{,}24$
3. On augmente $d$ tant que la probabilité est trop grande :

```
d = 1
while ecart(100, 0.6, d) > 0.05:
    d = d + 1
print(d)
```
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. Énoncer l’inégalité de Bienaymé-Tchebychev.
2. $X$ a pour espérance $30$ et pour variance $5$.
   a. Majorer $P(|X - 30| \geqslant 5)$.
   b. Montrer que $P(20 < X < 40) \geqslant 0{,}95$.
3. $M_n$ est la moyenne d’un échantillon de taille $n$ de la loi de $X$. Donner une taille $n$ pour laquelle on est sûr que $P(|M_n - 30| \geqslant 0{,}5) \leqslant 0{,}02$.
4. Démontrer la loi des grands nombres à partir de l’inégalité de concentration.

::: corrige
1. Si $X$ a pour espérance $\mu$ et pour variance $V$, alors, pour tout réel $\delta > 0$, $P(|X - \mu| \geqslant \delta) \leqslant \dfrac{V}{\delta^2}$.
2. a. $P(|X - 30| \geqslant 5) \leqslant \dfrac{5}{25} = 0{,}2$
   b. $P(|X - 30| < 10) \geqslant 1 - \dfrac{5}{100} = 0{,}95$
3. Il suffit que $\dfrac{5}{0{,}25n} = \dfrac{20}{n} \leqslant 0{,}02$, soit $n \geqslant 1\,000$. $n = 1\,000$ convient.
4. Voir la démonstration du cours, partie 3.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Un joueur de basket réussit un lancer franc avec la probabilité $0{,}6$. Ses lancers sont indépendants. $F_n$ est la proportion de lancers réussis sur $n$ lancers.
1. Calculer $E(F_n)$ et $V(F_n)$.
2. Montrer que $P(|F_n - 0{,}6| \geqslant 0{,}1) \leqslant \dfrac{24}{n}$.
3. Donner une taille $n$ pour laquelle on est sûr que $P(0{,}5 < F_n < 0{,}7) \geqslant 0{,}99$.
4. Pour $n = 100$ :
   a. Quel majorant obtient-on à la question 2 ?
   b. $X$ est le nombre de lancers réussis. Quelle loi suit-elle ? Calculer $P(|X - 60| \geqslant 10)$ au millième, à la calculatrice. Comparer.

::: corrige
1. $F_n$ est la moyenne d’un échantillon de taille $n$ de la loi de Bernoulli de paramètre $0{,}6$ : $E(F_n) = 0{,}6$ et $V(F_n) = \dfrac{0{,}6 \times 0{,}4}{n} = \dfrac{0{,}24}{n}$.
2. Le majorant est $\dfrac{0{,}24}{n \times 0{,}1^2} = \dfrac{24}{n}$.
3. Il suffit que $\dfrac{24}{n} \leqslant 0{,}01$, soit $n \geqslant 2\,400$. $n = 2\,400$ convient.
4. a. $\dfrac{24}{100} = 0{,}24$
   b. $X$ suit la loi $\mathcal{B}(100 \,;\, 0{,}6)$. $P(X \leqslant 50) + 1 - P(X \leqslant 69) \approx 0{,}052$ : c’est bien plus petit que $0{,}24$.
:::

#### Exercice Défi : démontrer Bienaymé-Tchebychev {Approfondissement}
$Y$ est une variable aléatoire qui prend des valeurs positives ou nulles $y_1$, $y_2$, …, $y_r$, et $a$ est un réel strictement positif.
1. Dans la somme $E(Y) = y_1P(Y = y_1) + \dots + y_rP(Y = y_r)$, on ne garde que les termes pour lesquels $y_i \geqslant a$. Montrer que $E(Y) \geqslant a \times P(Y \geqslant a)$.
2. En déduire l’**inégalité de Markov** : $P(Y \geqslant a) \leqslant \dfrac{E(Y)}{a}$.
3. $X$ est une variable aléatoire d’espérance $\mu$ et de variance $V$, et $\delta > 0$. On pose $Y = (X - \mu)^2$. Que vaut $E(Y)$ ?
4. Démontrer l’inégalité de Bienaymé-Tchebychev.

::: corrige
1. Les termes enlevés sont positifs ou nuls : la somme de ceux qui restent est inférieure ou égale à $E(Y)$. Dans chacun de ceux qui restent, $y_i \geqslant a$, donc leur somme est supérieure ou égale à $a$ fois la somme de leurs probabilités, c’est-à-dire $a \times P(Y \geqslant a)$.
2. On divise par $a > 0$.
3. $E((X - \mu)^2) = V$, par définition de la variance.
4. $Y$ est positive. $|X - \mu| \geqslant \delta$ équivaut à $(X - \mu)^2 \geqslant \delta^2$. L’inégalité de Markov avec $a = \delta^2$ donne $P(|X - \mu| \geqslant \delta) = P(Y \geqslant \delta^2) \leqslant \dfrac{E(Y)}{\delta^2} = \dfrac{V}{\delta^2}$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Majorer et choisir une taille
Utiliser l’inégalité de Bienaymé-Tchebychev ou l’inégalité de concentration.
1. $E(X) = 36$, $V(X) = 6$. $M$ est la moyenne d’un échantillon de taille 1 000 de la loi de $X$. Majorer $P(|M - 36| \geqslant 0{,}5)$.
2. $E(X) = 21$ et $V(X) = 8$. Majorer $P(|X - 21| \geqslant 3)$.
3. $E(X) = 26$, $V(X) = 1$. $M$ est la moyenne d’un échantillon de taille 500 de la loi de $X$. Majorer $P(|M - 26| \geqslant 2)$.
4. $E(X) = 32$ et $V(X) = 5$. Majorer $P(|X - 32| \geqslant 9)$.
5. $E(X) = 6$, $V(X) = 9$. $M$ est la moyenne d’un échantillon de taille 50 de la loi de $X$. Majorer $P(|M - 6| \geqslant 1)$.
6. $E(X) = 40$, $V(X) = 6$. $M_n$ est la moyenne d’un échantillon de taille $n$. Donner une taille $n$ telle que $P(|M_n - 40| \geqslant 0{,}5) \leqslant 0{,}05$.
7. $E(X) = 17$, $V(X) = 5$. $M$ est la moyenne d’un échantillon de taille 100 de la loi de $X$. Majorer $P(|M - 17| \geqslant 1)$.
8. $E(X) = 58$ et $V(X) = 7$. Majorer $P(|X - 58| \geqslant 7)$.
9. $E(X) = 52$, $V(X) = 6$. $M_n$ est la moyenne d’un échantillon de taille $n$. Donner une taille $n$ telle que $P(|M_n - 52| \geqslant 1) \leqslant 0{,}1$.
10. $E(X) = 52$, $V(X) = 11$. $M$ est la moyenne d’un échantillon de taille 50 de la loi de $X$. Majorer $P(|M - 52| \geqslant 1)$.

::: corrige
1. $\dfrac{6}{1\,000 \times 0{,}5^2} = \dfrac{3}{125}$
2. $\dfrac{8}{3^2} = \dfrac{8}{9}$
3. $\dfrac{1}{500 \times 2^2} = \dfrac{1}{2\,000}$
4. $\dfrac{5}{9^2} = \dfrac{5}{81}$
5. $\dfrac{9}{50 \times 1^2} = \dfrac{9}{50}$
6. $\dfrac{6}{n \times 0{,}5^2} \leqslant 0{,}05$ équivaut à $n \geqslant 480$ : $n = 480$ convient.
7. $\dfrac{5}{100 \times 1^2} = \dfrac{1}{20}$
8. $\dfrac{7}{7^2} = \dfrac{1}{7}$
9. $\dfrac{6}{n \times 1^2} \leqslant 0{,}1$ équivaut à $n \geqslant 60$ : $n = 60$ convient.
10. $\dfrac{11}{50 \times 1^2} = \dfrac{11}{50}$
:::
