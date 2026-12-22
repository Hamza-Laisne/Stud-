---
titre: Épreuves indépendantes et loi binomiale
niveau: Terminale spécialité
matiere: maths
numero: 11
objectifs: Modéliser une succession d’épreuves indépendantes | Reconnaître et utiliser la loi binomiale | Calculer des probabilités à la calculatrice | Déterminer un seuil ou un intervalle
---

## Le cours

### 1. Succession d’épreuves indépendantes

::: def
On réalise successivement $n$ épreuves aléatoires. Elles sont **indépendantes** quand l’issue de chacune ne dépend pas des issues des autres.
:::

::: prop
Une issue de cette succession est un $n$-uplet $(x_1 \,;\, x_2 \,;\, \dots \,;\, x_n)$, où $x_i$ est l’issue de l’épreuve numéro $i$. Si les épreuves sont indépendantes, sa probabilité est le **produit** des probabilités de $x_1$, $x_2$, …, $x_n$.
:::

::: exemple
On lance une pièce équilibrée, puis un dé équilibré. Les deux épreuves sont indépendantes. L’issue (pile ; 6) a pour probabilité $\dfrac{1}{2} \times \dfrac{1}{6} = \dfrac{1}{12}$.
:::

::: attention
Si l’on tire deux boules **sans remise**, la composition de l’urne change après le premier tirage : les épreuves ne sont pas indépendantes. On utilise alors un arbre avec des probabilités conditionnelles.
:::

::: rappel Arbre pondéré
- La probabilité d’un chemin est le produit des probabilités de ses branches : $P(A \cap B) = P(A) \times P_A(B)$.
- La probabilité d’un évènement est la somme des probabilités des chemins qui y conduisent (**probabilités totales**) : $P(B) = P(A \cap B) + P(\overline{A} \cap B)$.
:::

### 2. Épreuve et schéma de Bernoulli

::: def
Une **épreuve de Bernoulli** de paramètre $p$ a deux issues : le **succès**, de probabilité $p$, et l’**échec**, de probabilité $1 - p$. La variable aléatoire qui vaut $1$ en cas de succès et $0$ en cas d’échec suit la **loi de Bernoulli** de paramètre $p$.
:::

| Valeur | $1$ | $0$ |
|:--:|:--:|:--:|
| Probabilité | $p$ | $1 - p$ |

::: prop
L’espérance de la loi de Bernoulli de paramètre $p$ est $p$ et sa variance est $p(1 - p)$.
:::

::: def Schéma de Bernoulli
Un **schéma de Bernoulli** de paramètres $n$ et $p$ est la répétition de $n$ épreuves de Bernoulli de paramètre $p$, identiques et indépendantes.
:::

### 3. Loi binomiale

::: def
$X$ est la variable aléatoire qui compte le **nombre de succès** dans un schéma de Bernoulli de paramètres $n$ et $p$. On dit que $X$ suit la **loi binomiale** de paramètres $n$ et $p$, notée $\mathcal{B}(n \,;\, p)$.
:::

::: thm
Si $X$ suit la loi $\mathcal{B}(n \,;\, p)$, alors, pour tout entier $k$ compris entre $0$ et $n$ :
$$P(X = k) = \dbinom{n}{k}p^k(1 - p)^{n-k}$$
:::

::: exemple Démonstration
Une issue est un $n$-uplet de succès et d’échecs. L’évènement $\{X = k\}$ réunit les issues qui contiennent exactement $k$ succès et $n - k$ échecs. Comme les épreuves sont indépendantes, chacune a pour probabilité $p^k(1 - p)^{n-k}$. Pour former une telle issue, on choisit la place des $k$ succès parmi les $n$ épreuves : il y en a $\dbinom{n}{k}$. On additionne ces probabilités égales, d’où la formule.
:::

<figure class="fig"><svg viewBox="0 0 370 233" width="370" height="233" font-family="Inter"><text x="335.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><text x="335.0" y="54.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><line x1="335.0" y1="40.0" x2="344.6" y2="40.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="221.0" y="40.5" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><text x="335.0" y="81.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><text x="335.0" y="108.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><line x1="335.0" y1="94.0" x2="344.6" y2="94.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="221.0" y="94.5" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><line x1="221.0" y1="80.5" x2="230.6" y2="80.5" stroke="#0A0F1F" stroke-width="1.4"/><text x="107.0" y="67.5" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><text x="335.0" y="135.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><text x="335.0" y="162.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><line x1="335.0" y1="148.0" x2="344.6" y2="148.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="221.0" y="148.5" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><text x="335.0" y="189.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><text x="335.0" y="216.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><line x1="335.0" y1="202.0" x2="344.6" y2="202.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="221.0" y="202.5" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><line x1="221.0" y1="188.5" x2="230.6" y2="188.5" stroke="#0A0F1F" stroke-width="1.4"/><text x="107.0" y="175.5" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">S</text><line x1="107.0" y1="161.5" x2="116.6" y2="161.5" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="116.5" x2="101.0" y2="62.5" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="63.3" y="90.3" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">p</text><line x1="14.0" y1="116.5" x2="101.0" y2="170.5" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="63.3" y="150.7" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">1−p</text><line x1="242.0" y1="35.5" x2="329.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="291.3" y="31.9" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">p</text><line x1="242.0" y1="35.5" x2="329.0" y2="49.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="291.3" y="47.1" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">1−p</text><line x1="242.0" y1="89.5" x2="329.0" y2="76.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="291.3" y="85.9" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">p</text><line x1="242.0" y1="89.5" x2="329.0" y2="103.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="291.3" y="101.1" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">1−p</text><line x1="128.0" y1="62.5" x2="215.0" y2="35.5" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="177.3" y="51.4" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">p</text><line x1="128.0" y1="62.5" x2="215.0" y2="89.5" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="177.3" y="81.6" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">1−p</text><line x1="242.0" y1="143.5" x2="329.0" y2="130.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="291.3" y="139.9" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">p</text><line x1="242.0" y1="143.5" x2="329.0" y2="157.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="291.3" y="155.1" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">1−p</text><line x1="242.0" y1="197.5" x2="329.0" y2="184.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="291.3" y="193.9" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">p</text><line x1="242.0" y1="197.5" x2="329.0" y2="211.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="291.3" y="209.1" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">1−p</text><line x1="128.0" y1="170.5" x2="215.0" y2="143.5" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="177.3" y="159.4" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">p</text><line x1="128.0" y1="170.5" x2="215.0" y2="197.5" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="177.3" y="189.6" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">1−p</text></svg><figcaption>Pour n = 3, trois chemins contiennent exactement deux succès</figcaption></figure>


::: exemple
On lance $5$ fois un dé équilibré. $X$ compte les $6$ obtenus. Les lancers sont identiques et indépendants : $X$ suit la loi $\mathcal{B}\left(5 \,;\, \dfrac{1}{6}\right)$. $P(X = 2) = \dbinom{5}{2} \times \left(\dfrac{1}{6}\right)^2 \times \left(\dfrac{5}{6}\right)^3 = 10 \times \dfrac{125}{7\,776} \approx 0{,}161$.
:::

::: prop Espérance, variance, écart type
Si $X$ suit la loi $\mathcal{B}(n \,;\, p)$, alors $E(X) = np$, $V(X) = np(1 - p)$ et $\sigma(X) = \sqrt{np(1 - p)}$. (La démonstration est au chapitre 12.)
:::

<figure class="fig"><svg viewBox="0 0 668 152" width="668" height="152" font-family="Inter"><line x1="40.0" y1="128.0" x2="662.0" y2="128.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="34.0" y="132.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">0</text><line x1="40.0" y1="111.0" x2="662.0" y2="111.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="34.0" y="115.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">0,05</text><line x1="40.0" y1="94.0" x2="662.0" y2="94.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="34.0" y="98.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">0,1</text><line x1="40.0" y1="77.0" x2="662.0" y2="77.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="34.0" y="81.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">0,15</text><line x1="40.0" y1="60.0" x2="662.0" y2="60.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="34.0" y="64.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">0,2</text><line x1="40.0" y1="43.0" x2="662.0" y2="43.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="34.0" y="47.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">0,25</text><line x1="40.0" y1="26.0" x2="662.0" y2="26.0" stroke="#C9CFDF" stroke-width="0.8"/><text x="34.0" y="30.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="400">0,3</text><rect x="52" y="118.4" width="32" height="9.6" fill="#2F5BFF"/><text x="68.0" y="143.0" fill="#0A0F1F" font-size="11" text-anchor="middle" font-weight="400">0</text><rect x="108" y="86.8" width="32" height="41.2" fill="#2F5BFF"/><text x="124.0" y="143.0" fill="#0A0F1F" font-size="11" text-anchor="middle" font-weight="400">1</text><rect x="164" y="48.6" width="32" height="79.4" fill="#2F5BFF"/><text x="180.0" y="143.0" fill="#0A0F1F" font-size="11" text-anchor="middle" font-weight="400">2</text><rect x="220" y="37.3" width="32" height="90.7" fill="#2F5BFF"/><text x="236.0" y="143.0" fill="#0A0F1F" font-size="11" text-anchor="middle" font-weight="400">3</text><rect x="276" y="60.0" width="32" height="68.0" fill="#2F5BFF"/><text x="292.0" y="143.0" fill="#0A0F1F" font-size="11" text-anchor="middle" font-weight="400">4</text><rect x="332" y="93.0" width="32" height="35.0" fill="#2F5BFF"/><text x="348.0" y="143.0" fill="#0A0F1F" font-size="11" text-anchor="middle" font-weight="400">5</text><rect x="388" y="115.5" width="32" height="12.5" fill="#2F5BFF"/><text x="404.0" y="143.0" fill="#0A0F1F" font-size="11" text-anchor="middle" font-weight="400">6</text><rect x="444" y="124.9" width="32" height="3.1" fill="#2F5BFF"/><text x="460.0" y="143.0" fill="#0A0F1F" font-size="11" text-anchor="middle" font-weight="400">7</text><rect x="500" y="127.5" width="32" height="0.5" fill="#2F5BFF"/><text x="516.0" y="143.0" fill="#0A0F1F" font-size="11" text-anchor="middle" font-weight="400">8</text><rect x="556" y="128.0" width="32" height="0.0" fill="#2F5BFF"/><text x="572.0" y="143.0" fill="#0A0F1F" font-size="11" text-anchor="middle" font-weight="400">9</text><rect x="612" y="128.0" width="32" height="0.0" fill="#2F5BFF"/><text x="628.0" y="143.0" fill="#0A0F1F" font-size="11" text-anchor="middle" font-weight="400">10</text><line x1="40.0" y1="128.0" x2="668.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="40.0" y1="18.0" x2="40.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.8"/><text x="4.0" y="12.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="600">P(X = k)</text></svg><figcaption>La loi binomiale de paramètres n = 10 et p = 0,3 : son espérance est 3</figcaption></figure>


### 4. Rédiger et calculer

::: methode Justifier une loi binomiale
1. On décrit l’**épreuve** et son **succès**, avec sa probabilité $p$.
2. On dit que l’épreuve est répétée $n$ fois de façon **identique et indépendante**.
3. On conclut : $X$, qui compte les succès, suit la loi $\mathcal{B}(n \,;\, p)$.
:::

::: methode Utiliser la calculatrice
La calculatrice donne $P(X = k)$ et $P(X \leqslant k)$. On se ramène à ces deux calculs :
- $P(X < k) = P(X \leqslant k - 1)$
- $P(X > k) = 1 - P(X \leqslant k)$
- $P(X \geqslant k) = 1 - P(X \leqslant k - 1)$
- $P(a \leqslant X \leqslant b) = P(X \leqslant b) - P(X \leqslant a - 1)$
:::

::: astuce
« Au moins un succès » est le contraire de « aucun succès » : $P(X \geqslant 1) = 1 - (1 - p)^n$.
:::

### 5. Seuils et intervalles

::: methode Trouver le nombre d’épreuves
Exemple : $p = 0{,}2$. Combien d’épreuves faut-il pour que la probabilité d’avoir au moins un succès dépasse $0{,}99$ ?
1. On écrit l’inéquation : $1 - 0{,}8^n > 0{,}99$, soit $0{,}8^n < 0{,}01$.
2. On utilise $\ln$, qui est strictement croissante : $n\ln(0{,}8) < \ln(0{,}01)$.
3. On divise par $\ln(0{,}8)$, qui est négatif : $n > \dfrac{\ln(0{,}01)}{\ln(0{,}8)} \approx 20{,}6$. Il faut au moins $21$ épreuves.
:::

::: methode Trouver un intervalle de probabilité au moins 0,95
Exemple : $X$ suit la loi $\mathcal{B}(40 \,;\, 0{,}3)$. On cherche $a$ et $b$ tels que $P(a \leqslant X \leqslant b) \geqslant 0{,}95$.
1. On partage le risque $0{,}05$ en deux parts de $0{,}025$, à gauche et à droite.
2. $a$ est le plus petit entier tel que $P(X \leqslant a) > 0{,}025$ : $P(X \leqslant 6) \approx 0{,}024$ et $P(X \leqslant 7) \approx 0{,}055$, donc $a = 7$.
3. $b$ est le plus petit entier tel que $P(X \leqslant b) \geqslant 0{,}975$ : $P(X \leqslant 17) \approx 0{,}968$ et $P(X \leqslant 18) \approx 0{,}985$, donc $b = 18$.
4. On vérifie : $P(7 \leqslant X \leqslant 18) = P(X \leqslant 18) - P(X \leqslant 6) \approx 0{,}961$.
:::

## Exercices

### Niveau 1 · Reconnaître, calculer

#### Exercice Loi binomiale ou non ? {Échauffement}
Dans chaque cas, dire si $X$ suit une loi binomiale. Si oui, donner ses paramètres. Sinon, dire pourquoi.
1. On lance $10$ fois un dé équilibré. $X$ est le nombre de $6$ obtenus.
2. On tire successivement et sans remise $5$ cartes dans un jeu de $32$ cartes. $X$ est le nombre de cœurs.
3. On répond au hasard à un QCM de $20$ questions, avec $4$ réponses proposées dont une seule juste. $X$ est le nombre de réponses justes.
4. On lance une pièce jusqu’à obtenir pile. $X$ est le nombre de lancers.

::: corrige
1. Oui : $X$ suit la loi $\mathcal{B}\left(10 \,;\, \dfrac{1}{6}\right)$.
2. Non : les tirages sont sans remise, donc ils ne sont pas indépendants.
3. Oui : $X$ suit la loi $\mathcal{B}(20 \,;\, 0{,}25)$.
4. Non : le nombre d’épreuves n’est pas fixé à l’avance.
:::

#### Exercice Trois feux {Échauffement}
Sur son trajet, une cycliste passe par trois feux, indépendants. Ils sont verts à son passage avec les probabilités $0{,}6$, $0{,}5$ et $0{,}7$, dans cet ordre. Calculer la probabilité :
1. que les trois feux soient verts ;
2. qu’il y ait au moins un feu vert ;
3. qu’il y ait exactement deux feux verts.

::: corrige
1. $0{,}6 \times 0{,}5 \times 0{,}7 = 0{,}21$
2. $1 - 0{,}4 \times 0{,}5 \times 0{,}3 = 1 - 0{,}06 = 0{,}94$
3. Le feu qui n’est pas vert peut être le troisième, le deuxième ou le premier : $0{,}6 \times 0{,}5 \times 0{,}3 + 0{,}6 \times 0{,}5 \times 0{,}7 + 0{,}4 \times 0{,}5 \times 0{,}7 = 0{,}09 + 0{,}21 + 0{,}14 = 0{,}44$.
:::

#### Exercice Avec la formule {Échauffement}
Calculer sans la fonction « loi binomiale » de la calculatrice.
1. $X$ suit la loi $\mathcal{B}(6 \,;\, 0{,}5)$. Calculer $P(X = 0)$, $P(X = 3)$ et $P(X \geqslant 1)$.
2. $Y$ suit la loi $\mathcal{B}(4 \,;\, 0{,}1)$. Calculer $P(Y = 1)$ et $P(Y \leqslant 1)$.

::: corrige
1. $P(X = 0) = 0{,}5^6 = \dfrac{1}{64}$. $P(X = 3) = \dbinom{6}{3} \times 0{,}5^3 \times 0{,}5^3 = \dfrac{20}{64} = \dfrac{5}{16}$. $P(X \geqslant 1) = 1 - \dfrac{1}{64} = \dfrac{63}{64}$.
2. $P(Y = 1) = 4 \times 0{,}1 \times 0{,}9^3 = 0{,}2916$. $P(Y = 0) = 0{,}9^4 = 0{,}6561$, donc $P(Y \leqslant 1) = 0{,}6561 + 0{,}2916 = 0{,}9477$.
:::

#### Exercice À la calculatrice {Échauffement}
$X$ suit la loi $\mathcal{B}(20 \,;\, 0{,}4)$. Calculer, au millième près :
1. $P(X = 8)$
2. $P(X \leqslant 6)$
3. $P(X \geqslant 10)$
4. $P(5 \leqslant X \leqslant 11)$
5. l’espérance, la variance et l’écart type de $X$.

::: corrige
1. $P(X = 8) \approx 0{,}180$
2. $P(X \leqslant 6) \approx 0{,}250$
3. $P(X \geqslant 10) = 1 - P(X \leqslant 9) \approx 0{,}245$
4. $P(X \leqslant 11) - P(X \leqslant 4) \approx 0{,}893$
5. $E(X) = 20 \times 0{,}4 = 8$, $V(X) = 8 \times 0{,}6 = 4{,}8$ et $\sigma(X) = \sqrt{4{,}8} \approx 2{,}191$.
:::

### Niveau 2 · Utiliser la loi binomiale

#### Exercice Deux machines
Une usine fabrique des pièces avec deux machines. La machine A produit $60$ % des pièces, dont $3$ % sont défectueuses. La machine B produit les autres, dont $5$ % sont défectueuses. On choisit une pièce au hasard. On note $A$ : « la pièce vient de la machine A » et $D$ : « la pièce est défectueuse ».
1. Construire un arbre pondéré et montrer que $P(D) = 0{,}038$.
2. La pièce est défectueuse. Quelle est la probabilité qu’elle vienne de la machine B ? Arrondir au millième.
3. On choisit $10$ pièces au hasard. La production est assez grande pour assimiler ce choix à un tirage avec remise. $X$ est le nombre de pièces défectueuses. Quelle loi $X$ suit-elle ? Calculer la probabilité qu’il y ait au moins une pièce défectueuse, au millième.

::: corrige
1. $P(D) = 0{,}6 \times 0{,}03 + 0{,}4 \times 0{,}05 = 0{,}018 + 0{,}02 = 0{,}038$

<figure class="fig"><svg viewBox="0 0 280 146" width="280" height="146" font-family="Inter"><text x="245.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">D</text><text x="245.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">D</text><line x1="245.0" y1="47.0" x2="254.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><text x="245.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">D</text><text x="245.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">D</text><line x1="245.0" y1="115.0" x2="254.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><line x1="119.0" y1="98.0" x2="128.6" y2="98.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="73.0" x2="113.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="58.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,6</text><line x1="14.0" y1="73.0" x2="113.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="96.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,4</text><line x1="140.0" y1="39.0" x2="239.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,03</text><line x1="140.0" y1="39.0" x2="239.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,97</text><line x1="140.0" y1="107.0" x2="239.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="101.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,05</text><line x1="140.0" y1="107.0" x2="239.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="120.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,95</text></svg></figure>


2. $P_D(\overline{A}) = \dfrac{P(\overline{A} \cap D)}{P(D)} = \dfrac{0{,}02}{0{,}038} \approx 0{,}526$
3. On répète $10$ fois, de façon identique et indépendante, une épreuve de succès « la pièce est défectueuse », de probabilité $0{,}038$ : $X$ suit la loi $\mathcal{B}(10 \,;\, 0{,}038)$. $P(X \geqslant 1) = 1 - 0{,}962^{10} \approx 0{,}321$.
:::

#### Exercice Répondre au hasard
Un QCM comporte $10$ questions indépendantes. Pour chacune, $4$ réponses sont proposées et une seule est juste. Un élève répond au hasard à toutes les questions. $X$ est le nombre de réponses justes.
1. Justifier que $X$ suit une loi binomiale et donner ses paramètres.
2. Calculer la probabilité, au millième, que l’élève ait exactement $5$ réponses justes, puis au moins $5$.
3. Quelle est la probabilité qu’il n’ait aucune réponse juste ?
4. Calculer $E(X)$ et interpréter.

::: corrige
1. L’épreuve « répondre à une question » a pour succès « la réponse est juste », de probabilité $0{,}25$. Elle est répétée $10$ fois, de façon identique et indépendante : $X$ suit la loi $\mathcal{B}(10 \,;\, 0{,}25)$.
2. $P(X = 5) \approx 0{,}058$ et $P(X \geqslant 5) = 1 - P(X \leqslant 4) \approx 0{,}078$.
3. $P(X = 0) = 0{,}75^{10} \approx 0{,}056$
4. $E(X) = 10 \times 0{,}25 = 2{,}5$. Si beaucoup d’élèves répondent au hasard, ils ont en moyenne $2{,}5$ réponses justes.
:::

#### Exercice Au moins un succès
1. Un tireur touche une cible avec la probabilité $0{,}1$ à chaque essai. Les essais sont indépendants. Combien d’essais faut-il pour que la probabilité de toucher la cible au moins une fois soit supérieure ou égale à $0{,}99$ ?
2. Un œuf surprise contient une figurine avec la probabilité $0{,}15$. Combien d’œufs faut-il acheter pour avoir au moins une figurine avec une probabilité supérieure à $0{,}95$ ?

::: corrige
1. $1 - 0{,}9^n \geqslant 0{,}99$ équivaut à $0{,}9^n \leqslant 0{,}01$, soit $n \geqslant \dfrac{\ln(0{,}01)}{\ln(0{,}9)} \approx 43{,}7$, car $\ln(0{,}9) < 0$. Il faut au moins $44$ essais.
2. $1 - 0{,}85^n > 0{,}95$ équivaut à $0{,}85^n < 0{,}05$, soit $n > \dfrac{\ln(0{,}05)}{\ln(0{,}85)} \approx 18{,}4$. Il faut au moins $19$ œufs.
:::

#### Exercice Retrouver les paramètres
$X$ suit la loi $\mathcal{B}(n \,;\, p)$. Déterminer $n$ et $p$ dans chaque cas.
1. $E(X) = 12$ et $V(X) = 4{,}8$
2. $E(X) = 6$ et $\sigma(X) = 2$
3. $n = 2$ et $P(X = 0) = 0{,}49$

::: corrige
1. $1 - p = \dfrac{V(X)}{E(X)} = \dfrac{4{,}8}{12} = 0{,}4$, donc $p = 0{,}6$ et $n = \dfrac{12}{0{,}6} = 20$.
2. $V(X) = 4$, donc $1 - p = \dfrac{4}{6} = \dfrac{2}{3}$, $p = \dfrac{1}{3}$ et $n = 6 \times 3 = 18$.
3. $(1 - p)^2 = 0{,}49$ et $1 - p \geqslant 0$, donc $1 - p = 0{,}7$ et $p = 0{,}3$.
:::

#### Exercice Vrai ou faux ?
Justifier chaque réponse.
1. Si $X$ suit la loi $\mathcal{B}(10 \,;\, 0{,}3)$, alors $P(X \geqslant 1) = 1 - 0{,}7^{10}$.
2. Si $X$ suit une loi binomiale avec $n \geqslant 4$, alors $P(X > 4) = 1 - P(X \leqslant 3)$.
3. Si $X$ suit la loi $\mathcal{B}(7 \,;\, 0{,}5)$, alors $P(X = 3) = P(X = 4)$.
4. L’espérance d’une loi binomiale est toujours un nombre entier.
5. Si $X$ suit la loi $\mathcal{B}(n \,;\, p)$, la somme des nombres $P(X = k)$, pour $k$ de $0$ à $n$, vaut $1$.

::: corrige
1. Vrai : le contraire est « aucun succès », de probabilité $0{,}7^{10}$.
2. Faux : $P(X > 4) = 1 - P(X \leqslant 4)$. $1 - P(X \leqslant 3)$ est égal à $P(X \geqslant 4)$.
3. Vrai : les deux valent $\dbinom{7}{3} \times 0{,}5^7$, car $\dbinom{7}{3} = \dbinom{7}{4}$.
4. Faux : pour $n = 10$ et $p = 0{,}25$, elle vaut $2{,}5$.
5. Vrai : $X$ prend toujours une et une seule de ces valeurs.
:::

### Niveau 3 · Raisonner

#### Exercice Un test de dépistage
Une maladie touche $2$ % d’une population. Un test est positif chez $95$ % des malades, et négatif chez $97$ % des personnes qui ne sont pas malades. On choisit une personne au hasard et on lui fait passer le test. On note $M$ : « elle est malade » et $T$ : « le test est positif ».
1. Construire un arbre pondéré et calculer $P(T)$.
2. Calculer $P_T(M)$, au millième. Commenter.
3. On teste $50$ personnes choisies au hasard, dans une population assez grande pour considérer que les choix sont indépendants. $X$ est le nombre de tests positifs. Quelle loi $X$ suit-elle ? Calculer $P(X \geqslant 1)$, au millième.

::: corrige
1. $P(T) = 0{,}02 \times 0{,}95 + 0{,}98 \times 0{,}03 = 0{,}019 + 0{,}0294 = 0{,}0484$

<figure class="fig"><svg viewBox="0 0 280 146" width="280" height="146" font-family="Inter"><text x="245.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">T</text><text x="245.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">T</text><line x1="245.0" y1="47.0" x2="254.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">M</text><text x="245.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">T</text><text x="245.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">T</text><line x1="245.0" y1="115.0" x2="254.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">M</text><line x1="119.0" y1="98.0" x2="128.6" y2="98.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="73.0" x2="113.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="58.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,02</text><line x1="14.0" y1="73.0" x2="113.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="96.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,98</text><line x1="140.0" y1="39.0" x2="239.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,95</text><line x1="140.0" y1="39.0" x2="239.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,05</text><line x1="140.0" y1="107.0" x2="239.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="101.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,03</text><line x1="140.0" y1="107.0" x2="239.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="120.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,97</text></svg></figure>


2. $P_T(M) = \dfrac{0{,}019}{0{,}0484} \approx 0{,}393$. Moins de la moitié des personnes positives sont malades : la maladie est rare, et les tests positifs viennent surtout des nombreuses personnes qui ne sont pas malades.
3. $X$ suit la loi $\mathcal{B}(50 \,;\, 0{,}0484)$. $P(X \geqslant 1) = 1 - 0{,}9516^{50} \approx 0{,}916$.
:::

#### Exercice La pièce est-elle équilibrée ?
On lance $100$ fois une pièce. On suppose d’abord qu’elle est équilibrée. $X$ est le nombre de piles.
1. Quelle loi $X$ suit-elle ? Calculer son espérance et son écart type.
2. Déterminer le plus petit entier $a$ tel que $P(X \leqslant a) > 0{,}025$, puis le plus petit entier $b$ tel que $P(X \leqslant b) \geqslant 0{,}975$.
3. Calculer $P(a \leqslant X \leqslant b)$, au millième.
4. On obtient $62$ piles. Que peut-on penser de la pièce ?

::: corrige
1. $X$ suit la loi $\mathcal{B}(100 \,;\, 0{,}5)$. $E(X) = 50$ et $\sigma(X) = \sqrt{25} = 5$.
2. $P(X \leqslant 39) \approx 0{,}018$ et $P(X \leqslant 40) \approx 0{,}028$ : $a = 40$. $P(X \leqslant 59) \approx 0{,}972$ et $P(X \leqslant 60) \approx 0{,}982$ : $b = 60$.
3. $P(40 \leqslant X \leqslant 60) = P(X \leqslant 60) - P(X \leqslant 39) \approx 0{,}965$
4. $62$ n’est pas dans $[40 \,;\, 60]$. Avec une pièce équilibrée, ce résultat est rare (moins de $5$ % des cas) : on peut douter qu’elle soit équilibrée, sans en être certain.
:::

#### Exercice La valeur la plus probable
$X$ suit la loi $\mathcal{B}(12 \,;\, 0{,}3)$.
1. Montrer que, pour tout entier $k$ compris entre $0$ et $11$, $\dfrac{P(X = k + 1)}{P(X = k)} = \dfrac{0{,}3(12 - k)}{0{,}7(k + 1)}$.
2. Pour quelles valeurs de $k$ ce quotient est-il supérieur à $1$ ?
3. En déduire la valeur la plus probable de $X$, et sa probabilité au millième.
4. Comparer cette valeur à l’espérance de $X$.

::: corrige
1. $\dbinom{12}{k + 1} = \dfrac{12!}{(k + 1)! \, (11 - k)!}$ et $\dbinom{12}{k} = \dfrac{12!}{k! \, (12 - k)!}$ : leur quotient est $\dfrac{12 - k}{k + 1}$. Le quotient des puissances est $\dfrac{0{,}3^{k+1} \times 0{,}7^{11-k}}{0{,}3^k \times 0{,}7^{12-k}} = \dfrac{0{,}3}{0{,}7}$. On multiplie.
2. Il faut $0{,}3(12 - k) > 0{,}7(k + 1)$, soit $3{,}6 - 0{,}3k > 0{,}7k + 0{,}7$, donc $k < 2{,}9$. Les valeurs sont $0$, $1$ et $2$.
3. $P(X = 0) < P(X = 1) < P(X = 2) < P(X = 3)$, puis les probabilités diminuent. La valeur la plus probable est $3$, et $P(X = 3) \approx 0{,}240$.
4. $E(X) = 12 \times 0{,}3 = 3{,}6$ : la valeur la plus probable est proche de l’espérance, mais ce n’est pas la même.
:::

#### Exercice Le pari du chevalier de Méré
Au XVIIᵉ siècle, le chevalier de Méré étudie deux paris.
1. Premier pari : « obtenir au moins un six en lançant $4$ fois un dé ». Calculer sa probabilité, au millième.
2. Second pari : « obtenir au moins un double six en lançant $24$ fois deux dés ». Calculer sa probabilité, au millième.
3. Lequel des deux paris est avantageux ?
4. À partir de combien de lancers de deux dés la probabilité d’obtenir au moins un double six dépasse-t-elle $0{,}5$ ?

::: corrige
1. $1 - \left(\dfrac{5}{6}\right)^4 \approx 0{,}518$
2. À chaque lancer, la probabilité d’un double six est $\dfrac{1}{36}$. $1 - \left(\dfrac{35}{36}\right)^{24} \approx 0{,}491$
3. Le premier : sa probabilité dépasse $0{,}5$. Celle du second est inférieure à $0{,}5$.
4. $\left(\dfrac{35}{36}\right)^n < 0{,}5$ équivaut à $n > \dfrac{\ln(0{,}5)}{\ln\left(\frac{35}{36}\right)} \approx 24{,}6$ : à partir de $25$ lancers.
:::

### Niveau 4 · Problèmes

#### Exercice La surréservation {Bac}
Un avion a $100$ places. Chaque personne qui a réservé se présente à l’embarquement avec la probabilité $0{,}93$, indépendamment des autres. La compagnie vend $105$ billets. $X$ est le nombre de personnes qui se présentent.
1. Justifier que $X$ suit une loi binomiale et donner ses paramètres. Calculer $E(X)$.
2. Traduire par une inégalité sur $X$ l’évènement « au moins une personne n’a pas de place ». Calculer sa probabilité, au millième.
3. La compagnie veut que cette probabilité soit inférieure à $0{,}05$. À l’aide de la calculatrice, déterminer le nombre maximal de billets qu’elle peut vendre.
4. Citer une situation réelle où l’hypothèse d’indépendance n’est pas raisonnable.

::: corrige
1. Pour chaque billet, l’épreuve a pour succès « la personne se présente », de probabilité $0{,}93$. Elle est répétée $105$ fois, de façon identique et indépendante : $X$ suit la loi $\mathcal{B}(105 \,;\, 0{,}93)$. $E(X) = 105 \times 0{,}93 = 97{,}65$.
2. $P(X > 100) = 1 - P(X \leqslant 100) \approx 0{,}134$
3. Pour $103$ billets, $P(X > 100) \approx 0{,}022$. Pour $104$ billets, $P(X > 100) \approx 0{,}062$. Cette probabilité augmente avec le nombre de billets : la compagnie peut vendre au plus $103$ billets.
4. Une famille ou un groupe voyage ensemble : si l’un ne vient pas, les autres ne viennent souvent pas non plus.
:::

#### Exercice Au service {Bac}
Un joueur de tennis réussit sa première balle de service avec la probabilité $0{,}6$. Quand elle est réussie, il gagne le point avec la probabilité $0{,}75$. Sinon, il joue une seconde balle et gagne le point avec la probabilité $0{,}5$. On note $R$ : « la première balle est réussie » et $G$ : « il gagne le point ».
1. Montrer que $P(G) = 0{,}65$.
2. Il a gagné le point. Quelle est la probabilité que sa première balle ait été réussie ? Donner la fraction irréductible.
3. Il joue $10$ points sur son service, de façon indépendante. $X$ est le nombre de points gagnés.
   a. Quelle loi $X$ suit-elle ? Calculer $E(X)$.
   b. Calculer $P(X = 7)$ et $P(X \geqslant 6)$, au millième.
4. Combien de points doit-il jouer sur son service pour que la probabilité d’en perdre au moins un soit supérieure à $0{,}999$ ?

::: corrige
1. $P(G) = 0{,}6 \times 0{,}75 + 0{,}4 \times 0{,}5 = 0{,}45 + 0{,}2 = 0{,}65$

<figure class="fig"><svg viewBox="0 0 280 146" width="280" height="146" font-family="Inter"><text x="245.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">G</text><text x="245.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">G</text><line x1="245.0" y1="47.0" x2="254.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><text x="245.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">G</text><text x="245.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">G</text><line x1="245.0" y1="115.0" x2="254.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><line x1="119.0" y1="98.0" x2="128.6" y2="98.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="73.0" x2="113.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="58.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,6</text><line x1="14.0" y1="73.0" x2="113.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="96.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,4</text><line x1="140.0" y1="39.0" x2="239.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,75</text><line x1="140.0" y1="39.0" x2="239.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,25</text><line x1="140.0" y1="107.0" x2="239.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="101.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,5</text><line x1="140.0" y1="107.0" x2="239.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="120.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,5</text></svg></figure>


2. $P_G(R) = \dfrac{0{,}45}{0{,}65} = \dfrac{9}{13}$
3. a. $X$ suit la loi $\mathcal{B}(10 \,;\, 0{,}65)$ et $E(X) = 6{,}5$.
   b. $P(X = 7) \approx 0{,}252$ et $P(X \geqslant 6) = 1 - P(X \leqslant 5) \approx 0{,}751$.
4. $1 - 0{,}65^n > 0{,}999$ équivaut à $0{,}65^n < 0{,}001$, soit $n > \dfrac{\ln(0{,}001)}{\ln(0{,}65)} \approx 16{,}04$. Il doit jouer au moins $17$ points.
:::

#### Exercice La planche de Galton {Algorithmique}
Une bille tombe sur des rangées de clous. À chaque clou, elle part à gauche ou à droite, avec la même probabilité, indépendamment de ce qui précède. Elle arrive dans une case, dont le numéro est le nombre de fois où elle est partie à droite.

<figure class="fig"><svg viewBox="0 0 204 204" width="204" height="204" font-family="Inter"><circle cx="102.0" cy="34" r="4" fill="#0A0F1F"/><circle cx="87.0" cy="58" r="4" fill="#0A0F1F"/><circle cx="117.0" cy="58" r="4" fill="#0A0F1F"/><circle cx="72.0" cy="82" r="4" fill="#0A0F1F"/><circle cx="102.0" cy="82" r="4" fill="#0A0F1F"/><circle cx="132.0" cy="82" r="4" fill="#0A0F1F"/><circle cx="57.0" cy="106" r="4" fill="#0A0F1F"/><circle cx="87.0" cy="106" r="4" fill="#0A0F1F"/><circle cx="117.0" cy="106" r="4" fill="#0A0F1F"/><circle cx="147.0" cy="106" r="4" fill="#0A0F1F"/><circle cx="42.0" cy="130" r="4" fill="#0A0F1F"/><circle cx="72.0" cy="130" r="4" fill="#0A0F1F"/><circle cx="102.0" cy="130" r="4" fill="#0A0F1F"/><circle cx="132.0" cy="130" r="4" fill="#0A0F1F"/><circle cx="162.0" cy="130" r="4" fill="#0A0F1F"/><line x1="12.0" y1="148.0" x2="12.0" y2="180.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="42.0" y1="148.0" x2="42.0" y2="180.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="72.0" y1="148.0" x2="72.0" y2="180.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="102.0" y1="148.0" x2="102.0" y2="180.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="132.0" y1="148.0" x2="132.0" y2="180.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="162.0" y1="148.0" x2="162.0" y2="180.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="192.0" y1="148.0" x2="192.0" y2="180.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="12.0" y1="180.0" x2="192.0" y2="180.0" stroke="#0A0F1F" stroke-width="1.8"/><text x="27.0" y="196.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">0</text><text x="57.0" y="196.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">1</text><text x="87.0" y="196.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">2</text><text x="117.0" y="196.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">3</text><text x="147.0" y="196.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">4</text><text x="177.0" y="196.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">5</text><circle cx="102.0" cy="14" r="6.5" fill="#FF5A4E"/></svg><figcaption>Une planche à 5 rangées de clous</figcaption></figure>


On utilise une planche à $8$ rangées de clous. $X$ est le numéro de la case d’arrivée.
1. Quelle loi $X$ suit-elle ? Quelles sont ses valeurs possibles ?
2. Calculer $P(X = 4)$ et $P(X = 0)$. Donner les fractions irréductibles.
3. Compléter ce programme. La fonction `galton` renvoie la liste du nombre de billes dans chaque case, pour $N$ billes.

```
from random import random

def bille():
    x = 0
    for i in range(8):
        if random() < ...:
            x = x + 1
    return x

def galton(N):
    cases = [0] * 9
    for i in range(N):
        k = bille()
        cases[k] = ...
    return cases
```

4. On lâche $1\,024$ billes. Combien peut-on en attendre dans la case $4$ ? dans la case $0$ ?

::: corrige
1. Le succès « la bille part à droite » a pour probabilité $0{,}5$. L’épreuve est répétée $8$ fois, de façon identique et indépendante : $X$ suit la loi $\mathcal{B}(8 \,;\, 0{,}5)$. Elle prend les valeurs entières de $0$ à $8$.
2. $P(X = 4) = \dbinom{8}{4} \times 0{,}5^8 = \dfrac{70}{256} = \dfrac{35}{128}$ et $P(X = 0) = \dfrac{1}{256}$.
3. Programme complété :

```
from random import random

def bille():
    x = 0
    for i in range(8):
        if random() < 0.5:
            x = x + 1
    return x

def galton(N):
    cases = [0] * 9
    for i in range(N):
        k = bille()
        cases[k] = cases[k] + 1
    return cases
```

4. En moyenne, $1\,024 \times \dfrac{35}{128} = 280$ billes dans la case $4$ et $1\,024 \times \dfrac{1}{256} = 4$ billes dans la case $0$.
:::

#### Exercice Programmer la loi binomiale {Algorithmique}
Dans le module `math` de Python, `comb(n, k)` renvoie $\dbinom{n}{k}$.
1. Compléter ces deux fonctions. La première renvoie $P(X = k)$ et la seconde $P(X \leqslant k)$, quand $X$ suit la loi $\mathcal{B}(n \,;\, p)$.

```
from math import comb

def proba(n, p, k):
    return ...

def cumul(n, p, k):
    s = 0
    for i in range(...):
        s = s + proba(n, p, i)
    return s
```

2. Que renvoie la fonction suivante ? Expliquer le rôle de la boucle.

```
def seuil(n, p, r):
    k = 0
    while cumul(n, p, k) < r:
        k = k + 1
    return k
```

3. $X$ suit la loi $\mathcal{B}(100 \,;\, 0{,}5)$. On donne $P(X \leqslant 59) \approx 0{,}972$ et $P(X \leqslant 60) \approx 0{,}982$. Que renvoie `seuil(100, 0.5, 0.975)` ?

::: corrige
1. `range(k + 1)` donne les entiers de $0$ à $k$.

```
from math import comb

def proba(n, p, k):
    return comb(n, k) * p ** k * (1 - p) ** (n - k)

def cumul(n, p, k):
    s = 0
    for i in range(k + 1):
        s = s + proba(n, p, i)
    return s
```

2. Elle renvoie le plus petit entier $k$ tel que $P(X \leqslant k) \geqslant r$. La boucle augmente $k$ tant que la probabilité est inférieure à $r$.
3. $0{,}972 < 0{,}975 \leqslant 0{,}982$ : elle renvoie $60$.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. $X$ suit la loi $\mathcal{B}(n \,;\, p)$. Démontrer que, pour tout entier $k$ compris entre $0$ et $n$, $P(X = k) = \dbinom{n}{k}p^k(1 - p)^{n-k}$.
2. Une boîte contient des ampoules. Chacune est défectueuse avec la probabilité $0{,}2$, indépendamment des autres. On en choisit $15$. $X$ est le nombre d’ampoules défectueuses.
   a. Quelle loi $X$ suit-elle ? Calculer $E(X)$ et $\sigma(X)$, au centième si nécessaire.
   b. Calculer, au millième, $P(X = 3)$, $P(X \leqslant 2)$ et $P(X \geqslant 5)$.
3. Combien d’ampoules faut-il choisir pour que la probabilité d’en avoir au moins une défectueuse soit supérieure à $0{,}95$ ?

::: corrige
1. Voir la démonstration du cours, partie 3.
2. a. $X$ suit la loi $\mathcal{B}(15 \,;\, 0{,}2)$. $E(X) = 3$ et $\sigma(X) = \sqrt{15 \times 0{,}2 \times 0{,}8} = \sqrt{2{,}4} \approx 1{,}55$.
   b. $P(X = 3) \approx 0{,}250$, $P(X \leqslant 2) \approx 0{,}398$ et $P(X \geqslant 5) = 1 - P(X \leqslant 4) \approx 0{,}164$.
3. $1 - 0{,}8^n > 0{,}95$ équivaut à $0{,}8^n < 0{,}05$, soit $n > \dfrac{\ln(0{,}05)}{\ln(0{,}8)} \approx 13{,}4$. Il faut choisir au moins $14$ ampoules.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Dans un magasin, $30$ % des clients ont une carte de fidélité. Parmi eux, $80$ % font un achat. Parmi les autres, $50$ % font un achat. On choisit un client au hasard. On note $C$ : « il a une carte » et $A$ : « il fait un achat ».
1. Construire un arbre pondéré et montrer que $P(A) = 0{,}59$.
2. Le client a fait un achat. Calculer la probabilité qu’il ait une carte, au millième.
3. On choisit $12$ clients au hasard, de façon indépendante. $X$ est le nombre de clients qui font un achat.
   a. Quelle loi $X$ suit-elle ? Calculer son espérance.
   b. Calculer $P(X = 7)$ et $P(X > 7)$, au millième.
4. $Y$ suit la loi $\mathcal{B}(30 \,;\, 0{,}2)$. Déterminer le plus petit entier $k$ tel que $P(Y \leqslant k) \geqslant 0{,}95$.

::: corrige
1. $P(A) = 0{,}3 \times 0{,}8 + 0{,}7 \times 0{,}5 = 0{,}24 + 0{,}35 = 0{,}59$

<figure class="fig"><svg viewBox="0 0 280 146" width="280" height="146" font-family="Inter"><text x="245.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><text x="245.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><line x1="245.0" y1="47.0" x2="254.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><text x="245.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><text x="245.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><line x1="245.0" y1="115.0" x2="254.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><line x1="119.0" y1="98.0" x2="128.6" y2="98.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="73.0" x2="113.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="58.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,3</text><line x1="14.0" y1="73.0" x2="113.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="96.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,7</text><line x1="140.0" y1="39.0" x2="239.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,8</text><line x1="140.0" y1="39.0" x2="239.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,2</text><line x1="140.0" y1="107.0" x2="239.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="101.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,5</text><line x1="140.0" y1="107.0" x2="239.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="120.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,5</text></svg></figure>


2. $P_A(C) = \dfrac{0{,}24}{0{,}59} \approx 0{,}407$
3. a. $X$ suit la loi $\mathcal{B}(12 \,;\, 0{,}59)$ et $E(X) = 12 \times 0{,}59 = 7{,}08$.
   b. $P(X = 7) \approx 0{,}228$ et $P(X > 7) = 1 - P(X \leqslant 7) \approx 0{,}410$.
4. $P(Y \leqslant 9) \approx 0{,}939$ et $P(Y \leqslant 10) \approx 0{,}974$ : $k = 10$.
:::

#### Exercice Défi : attendre le premier succès {Approfondissement}
On répète une épreuve de Bernoulli de paramètre $p$, avec $0 < p < 1$, de façon indépendante. $T$ est le numéro de la première épreuve réussie.
1. Calculer $P(T = 1)$, $P(T = 2)$ et $P(T = 3)$ en fonction de $p$.
2. Justifier que, pour tout entier $k \geqslant 1$, $P(T = k) = (1 - p)^{k-1}p$.
3. Calculer $P(T = 1) + P(T = 2) + \dots + P(T = n)$ et déterminer sa limite quand $n$ tend vers $+\infty$. Interpréter.
4. Montrer que $P(T > n) = (1 - p)^n$.
5. $n$ et $m$ sont des entiers naturels. Montrer que la probabilité de $\{T > n + m\}$ sachant $\{T > n\}$ est égale à $P(T > m)$. Après $20$ échecs de suite, a-t-on plus de chances de réussir ?

::: corrige
1. $P(T = 1) = p$, $P(T = 2) = (1 - p)p$ et $P(T = 3) = (1 - p)^2p$.
2. $T = k$ signifie : $k - 1$ échecs, puis un succès. Les épreuves sont indépendantes : on multiplie les probabilités.
3. C’est une somme de $n$ termes d’une suite géométrique de premier terme $p$ et de raison $1 - p$ : $p \times \dfrac{1 - (1 - p)^n}{1 - (1 - p)} = 1 - (1 - p)^n$. Comme $0 < 1 - p < 1$, la limite est $1$ : un succès finit par arriver, avec une probabilité qui tend vers $1$.
4. $T > n$ signifie que les $n$ premières épreuves sont des échecs : la probabilité est $(1 - p)^n$.
5. Si $T > n + m$, alors $T > n$. La probabilité cherchée est donc $\dfrac{P(T > n + m)}{P(T > n)} = \dfrac{(1 - p)^{n+m}}{(1 - p)^n} = (1 - p)^m = P(T > m)$. Non : les échecs passés ne changent rien à la suite.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Avec la formule
Écrire le calcul, puis arrondir au millième.
1. $X$ suit la loi $\mathcal{B}(9 \,;\, 0{,}7)$. Calculer $P(X = 6)$.
2. $X$ suit la loi $\mathcal{B}(7 \,;\, 0{,}3)$. Calculer $P(X = 2)$.
3. $X$ suit la loi $\mathcal{B}(10 \,;\, 0{,}3)$. Calculer $P(X = 4)$.
4. $X$ suit la loi $\mathcal{B}(8 \,;\, 0{,}2)$. Calculer $P(X = 4)$.
5. $X$ suit la loi $\mathcal{B}(12 \,;\, 0{,}5)$. Calculer $P(X = 10)$.
6. $X$ suit la loi $\mathcal{B}(12 \,;\, 0{,}4)$. Calculer $P(X = 4)$.
7. $X$ suit la loi $\mathcal{B}(8 \,;\, 0{,}1)$. Calculer $P(X = 3)$.
8. $X$ suit la loi $\mathcal{B}(4 \,;\, 0{,}9)$. Calculer $P(X = 3)$.

::: corrige
1. $\dbinom{9}{6} \times 0{,}7^{6} \times 0{,}3^{3} \approx 0{,}267$
2. $\dbinom{7}{2} \times 0{,}3^{2} \times 0{,}7^{5} \approx 0{,}318$
3. $\dbinom{10}{4} \times 0{,}3^{4} \times 0{,}7^{6} \approx 0{,}200$
4. $\dbinom{8}{4} \times 0{,}2^{4} \times 0{,}8^{4} \approx 0{,}046$
5. $\dbinom{12}{10} \times 0{,}5^{10} \times 0{,}5^{2} \approx 0{,}016$
6. $\dbinom{12}{4} \times 0{,}4^{4} \times 0{,}6^{8} \approx 0{,}213$
7. $\dbinom{8}{3} \times 0{,}1^{3} \times 0{,}9^{5} \approx 0{,}033$
8. $\dbinom{4}{3} \times 0{,}9^{3} \times 0{,}1 \approx 0{,}292$
:::

#### Exercice À la calculatrice, loi binomiale
Arrondir au millième.
1. $X$ suit la loi $\mathcal{B}(30 \,;\, 0{,}2)$. Calculer $P(X > 6)$.
2. $X$ suit la loi $\mathcal{B}(15 \,;\, 0{,}25)$. Calculer $P(X \geqslant 4)$.
3. $X$ suit la loi $\mathcal{B}(25 \,;\, 0{,}7)$. Calculer $P(17 \leqslant X \leqslant 22)$.
4. $X$ suit la loi $\mathcal{B}(50 \,;\, 0{,}15)$. Calculer $P(X \leqslant 8)$.
5. $X$ suit la loi $\mathcal{B}(25 \,;\, 0{,}6)$. Calculer $P(X \leqslant 15)$.
6. $X$ suit la loi $\mathcal{B}(20 \,;\, 0{,}25)$. Calculer $P(X > 4)$.
7. $X$ suit la loi $\mathcal{B}(10 \,;\, 0{,}6)$. Calculer $P(X > 6)$.
8. $X$ suit la loi $\mathcal{B}(10 \,;\, 0{,}15)$. Calculer $P(X \leqslant 2)$.
9. $X$ suit la loi $\mathcal{B}(10 \,;\, 0{,}7)$. Calculer $P(5 \leqslant X \leqslant 9)$.
10. $X$ suit la loi $\mathcal{B}(30 \,;\, 0{,}8)$. Calculer $P(X \geqslant 25)$.

::: corrige
1. $P(X > 6)$ $= 1 - P(X \leqslant 6)$ $\approx 0{,}393$
2. $P(X \geqslant 4)$ $= 1 - P(X \leqslant 3)$ $\approx 0{,}539$
3. $P(17 \leqslant X \leqslant 22)$ $= P(X \leqslant 22) - P(X \leqslant 16)$ $\approx 0{,}668$
4. $P(X \leqslant 8)$ $\approx 0{,}668$
5. $P(X \leqslant 15)$ $\approx 0{,}575$
6. $P(X > 4)$ $= 1 - P(X \leqslant 4)$ $\approx 0{,}585$
7. $P(X > 6)$ $= 1 - P(X \leqslant 6)$ $\approx 0{,}382$
8. $P(X \leqslant 2)$ $\approx 0{,}820$
9. $P(5 \leqslant X \leqslant 9)$ $= P(X \leqslant 9) - P(X \leqslant 4)$ $\approx 0{,}924$
10. $P(X \geqslant 25)$ $= 1 - P(X \leqslant 24)$ $\approx 0{,}428$
:::
