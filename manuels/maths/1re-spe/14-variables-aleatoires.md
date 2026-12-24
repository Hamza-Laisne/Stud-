---
titre: Variables aléatoires
niveau: 1re spécialité
matiere: maths
numero: 14
objectifs: Déterminer une loi de probabilité | Calculer une espérance, une variance, un écart type | Utiliser la linéarité de l’espérance | Dire si un jeu est équitable
---

## Le cours

### 1. Variable aléatoire et loi de probabilité

::: def
On étudie une expérience aléatoire dont l’univers $\Omega$ est fini. Une **variable aléatoire** réelle $X$ est une fonction qui, à chaque issue de $\Omega$, associe un nombre réel.
:::

::: exemple
On lance un dé équilibré à six faces. On gagne $5$ € si on obtient $6$, on gagne $1$ € si on obtient $4$ ou $5$, et on perd $2$ € sinon. Le gain $X$, en euros, est une variable aléatoire qui prend les valeurs $-2$, $1$ et $5$. Une perte est un gain négatif.
:::

L’évènement « $X$ prend la valeur $a$ » se note $\{X = a\}$. On note aussi $\{X \leqslant a\}$ l’évènement « $X$ prend une valeur inférieure ou égale à $a$ ».

::: def
Donner la **loi de probabilité** de $X$, c’est donner toutes les valeurs $x_1$, $x_2$, …, $x_n$ que prend $X$ et la probabilité $p_i = P(X = x_i)$ de chacune. On la présente souvent dans un tableau. La somme des probabilités est $1$.
:::

Dans l’exemple précédent :

| $x_i$ | $-2$ | $1$ | $5$ |
|---|---|---|---|
| $P(X = x_i)$ | $\dfrac{3}{6}$ | $\dfrac{2}{6}$ | $\dfrac{1}{6}$ |

### 2. Espérance

::: def
L’**espérance** de $X$ est le nombre :
$$E(X) = p_1x_1 + p_2x_2 + \dots + p_nx_n$$
:::

L’espérance est la moyenne des valeurs, pondérée par les probabilités. Si on répète l’expérience un très grand nombre de fois, la moyenne des valeurs obtenues est proche de $E(X)$.

::: exemple
$E(X) = \dfrac{3}{6} \times (-2) + \dfrac{2}{6} \times 1 + \dfrac{1}{6} \times 5 = \dfrac{-6 + 2 + 5}{6} = \dfrac{1}{6}$. En moyenne, sur un grand nombre de parties, le joueur gagne environ $0{,}17$ € par partie.
:::

::: def Jeu équitable
$X$ est le gain du joueur, mise déduite. Le jeu est **équitable** si $E(X) = 0$. Il est favorable au joueur si $E(X) > 0$ et défavorable si $E(X) < 0$.
:::

### 3. Variance et écart type

::: def
La **variance** de $X$ est la moyenne des carrés des écarts à l’espérance :
$$V(X) = p_1(x_1 - E(X))^2 + p_2(x_2 - E(X))^2 + \dots + p_n(x_n - E(X))^2$$
L’**écart type** de $X$ est $\sigma(X) = \sqrt{V(X)}$.
:::

L’écart type mesure la dispersion des valeurs autour de l’espérance. Il s’exprime dans la même unité que $X$. Pour un jeu, plus l’écart type est grand, plus le jeu est risqué.

::: thm Formule de König-Huygens
$V(X) = E(X^2) - (E(X))^2$, où $E(X^2) = p_1x_1^2 + p_2x_2^2 + \dots + p_nx_n^2$.
:::

::: exemple Démonstration
On note $m = E(X)$. Pour chaque valeur, $p_i(x_i - m)^2 = p_ix_i^2 - 2mp_ix_i + m^2p_i$. On additionne : la somme des $p_ix_i^2$ est $E(X^2)$, celle des $p_ix_i$ est $m$ et celle des $p_i$ est $1$. Donc $V(X) = E(X^2) - 2m \times m + m^2 = E(X^2) - m^2$.
:::

::: exemple
Pour le jeu de dé : $E(X^2) = \dfrac{3}{6} \times 4 + \dfrac{2}{6} \times 1 + \dfrac{1}{6} \times 25 = \dfrac{39}{6} = 6{,}5$.

$V(X) = 6{,}5 - \left(\dfrac{1}{6}\right)^2 = \dfrac{234}{36} - \dfrac{1}{36} = \dfrac{233}{36} \approx 6{,}47$ et $\sigma(X) \approx 2{,}54$ €.
:::

::: astuce
La calculatrice donne $E(X)$ et $\sigma(X)$ : on entre les valeurs dans une liste et les probabilités dans une autre, puis on utilise les statistiques à une variable.
:::

### 4. Linéarité de l’espérance

::: prop
$X$ et $Y$ sont deux variables aléatoires définies sur le même univers, et $a$ et $b$ sont deux réels.
- $E(aX + b) = aE(X) + b$
- $E(X + Y) = E(X) + E(Y)$
:::

::: exemple
On lance deux dés équilibrés et on note $S$ la somme. $S = X + Y$, où $X$ et $Y$ sont les résultats des deux dés. $E(X) = E(Y) = \dfrac{1 + 2 + 3 + 4 + 5 + 6}{6} = 3{,}5$, donc $E(S) = 3{,}5 + 3{,}5 = 7$ : pas besoin de la loi de $S$.
:::

### 5. Simuler et observer un échantillon

::: def
Un **échantillon de taille $n$** de $X$ est la liste des $n$ valeurs obtenues en répétant $n$ fois l’expérience, de façon indépendante. Sa moyenne est notée $m$.
:::

::: prop Ce que l’on observe
Quand $n$ est grand, la moyenne $m$ de l’échantillon est proche de $E(X)$. L’écart entre $m$ et $E(X)$ est inférieur ou égal à $\dfrac{2\sigma(X)}{\sqrt{n}}$ dans une grande majorité des cas.
:::

::: exemple Simuler le jeu de dé en Python
```
from random import randint

def gain():
    d = randint(1, 6)
    if d == 6:
        return 5
    elif d >= 4:
        return 1
    else:
        return -2

def moyenne(n):
    s = 0
    for k in range(n):
        s = s + gain()
    return s / n
```
`moyenne(10000)` renvoie un nombre proche de $\dfrac{1}{6}$, à environ $\dfrac{2 \times 2{,}54}{\sqrt{10\,000}} \approx 0{,}05$ près dans la grande majorité des cas.
:::

## Exercices

### Niveau 1 · Lois de probabilité

#### Exercice {Échauffement}
Voici la loi d’une variable aléatoire $X$.

| $x_i$ | $-3$ | $0$ | $2$ | $6$ |
|---|---|---|---|---|
| $P(X = x_i)$ | $0{,}2$ | $0{,}35$ | $a$ | $0{,}15$ |

1. Calculer $a$.
2. Calculer $P(X \leqslant 0)$ et $P(X > 0)$.
3. Calculer $E(X)$.

::: corrige
1. $a = 1 - 0{,}2 - 0{,}35 - 0{,}15 = 0{,}3$
2. $P(X \leqslant 0) = 0{,}2 + 0{,}35 = 0{,}55$ et $P(X > 0) = 0{,}45$.
3. $E(X) = -0{,}6 + 0 + 0{,}6 + 0{,}9 = 0{,}9$
:::

#### Exercice Des boules dans une urne {Échauffement}
Une urne contient $10$ boules : $5$ blanches, $3$ vertes et $2$ rouges. On tire une boule au hasard. Une boule blanche fait perdre $2$ points, une verte rapporte $1$ point et une rouge rapporte $4$ points. On note $X$ le nombre de points obtenus.
1. Quelles sont les valeurs prises par $X$ ?
2. Donner la loi de probabilité de $X$.
3. Calculer $E(X)$ et interpréter.

::: corrige
1. $-2$, $1$ et $4$.
2. $P(X = -2) = 0{,}5$ ; $P(X = 1) = 0{,}3$ ; $P(X = 4) = 0{,}2$.
3. $E(X) = -1 + 0{,}3 + 0{,}8 = 0{,}1$. Sur un grand nombre de tirages, on obtient en moyenne $0{,}1$ point par tirage.
:::

#### Exercice Deux pièces
On lance deux fois une pièce équilibrée. $X$ est le nombre de fois où on obtient pile.
1. Donner la loi de $X$ à l’aide d’un arbre.
2. Calculer $P(X \geqslant 1)$.
3. Calculer $E(X)$.

::: corrige
1. $P(X = 0) = \dfrac{1}{4}$ ; $P(X = 1) = \dfrac{2}{4} = \dfrac{1}{2}$ ; $P(X = 2) = \dfrac{1}{4}$.
2. $1 - \dfrac{1}{4} = \dfrac{3}{4}$
3. $E(X) = 0 + \dfrac{1}{2} + \dfrac{2}{4} = 1$
:::

#### Exercice Le plus grand des deux dés
On lance deux dés équilibrés à quatre faces, numérotées de $1$ à $4$. $X$ est le plus grand des deux nombres obtenus. (Si les deux nombres sont égaux, $X$ est ce nombre.)
1. À l’aide d’un tableau à double entrée, donner la loi de $X$.
2. Calculer $E(X)$.

::: corrige
1. Il y a $16$ issues équiprobables.

| | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|
| $1$ | $1$ | $2$ | $3$ | $4$ |
| $2$ | $2$ | $2$ | $3$ | $4$ |
| $3$ | $3$ | $3$ | $3$ | $4$ |
| $4$ | $4$ | $4$ | $4$ | $4$ |

   $P(X = 1) = \dfrac{1}{16}$ ; $P(X = 2) = \dfrac{3}{16}$ ; $P(X = 3) = \dfrac{5}{16}$ ; $P(X = 4) = \dfrac{7}{16}$.

2. $E(X) = \dfrac{1 + 6 + 15 + 28}{16} = \dfrac{50}{16} = 3{,}125$
:::

### Niveau 2 · Variance et écart type

#### Exercice {Échauffement}
Voici la loi de $X$.

| $x_i$ | $1$ | $2$ | $5$ |
|---|---|---|---|
| $P(X = x_i)$ | $0{,}4$ | $0{,}4$ | $0{,}2$ |

1. Calculer $E(X)$.
2. Calculer $V(X)$ avec la définition.
3. Retrouver $V(X)$ avec la formule de König-Huygens.
4. Donner $\sigma(X)$, arrondi au centième.

::: corrige
1. $E(X) = 0{,}4 + 0{,}8 + 1 = 2{,}2$
2. $V(X) = 0{,}4 \times (1 - 2{,}2)^2 + 0{,}4 \times (2 - 2{,}2)^2 + 0{,}2 \times (5 - 2{,}2)^2 = 0{,}576 + 0{,}016 + 1{,}568 = 2{,}16$
3. $E(X^2) = 0{,}4 \times 1 + 0{,}4 \times 4 + 0{,}2 \times 25 = 7$, donc $V(X) = 7 - 2{,}2^2 = 7 - 4{,}84 = 2{,}16$.
4. $\sigma(X) = \sqrt{2{,}16} \approx 1{,}47$
:::

#### Exercice Deux jeux, même espérance
Au jeu A, on gagne $2$ € ou on perd $2$ €, avec la même probabilité. Au jeu B, on gagne $99$ € avec la probabilité $0{,}01$ et on perd $1$ € sinon.
1. Montrer que les deux jeux sont équitables.
2. Calculer l’écart type du gain pour chaque jeu, arrondi au dixième si besoin.
3. Quel jeu est le plus risqué ?

::: corrige
1. $E(A) = 0{,}5 \times 2 - 0{,}5 \times 2 = 0$ et $E(B) = 0{,}01 \times 99 - 0{,}99 \times 1 = 0$.
2. $V(A) = 0{,}5 \times 4 + 0{,}5 \times 4 = 4$, donc $\sigma(A) = 2$ €. $V(B) = 0{,}01 \times 9\,801 + 0{,}99 \times 1 = 98{,}01 + 0{,}99 = 99$, donc $\sigma(B) = \sqrt{99} \approx 9{,}9$ €.
3. Le jeu B : son écart type est plus grand.
:::

#### Exercice Une épreuve de Bernoulli
$X$ vaut $1$ en cas de succès, avec la probabilité $p$, et $0$ en cas d’échec.
1. Calculer $E(X)$.
2. Montrer que $V(X) = p(1 - p)$.
3. Pour quelle valeur de $p$ la variance est-elle maximale ?

::: corrige
1. $E(X) = p \times 1 + (1 - p) \times 0 = p$
2. $X^2 = X$, car $0^2 = 0$ et $1^2 = 1$. Donc $E(X^2) = p$ et $V(X) = p - p^2 = p(1 - p)$.
3. $-p^2 + p$ est un trinôme maximal en $p = -\dfrac{1}{2 \times (-1)} = \dfrac{1}{2}$.
:::

### Niveau 3 · Linéarité et jeux

#### Exercice {Échauffement}
$X$ et $Y$ sont deux variables aléatoires avec $E(X) = 3$ et $E(Y) = -2$. Calculer.
1. $E(4X)$
2. $E(2X - 5)$
3. $E(X + Y)$
4. $E(3X - 2Y + 1)$

::: corrige
1. $4 \times 3 = 12$
2. $2 \times 3 - 5 = 1$
3. $3 - 2 = 1$
4. $3 \times 3 - 2 \times (-2) + 1 = 14$
:::

#### Exercice Fixer la mise
Une loterie vend $500$ billets. Un billet rapporte $200$ €, quatre billets rapportent $50$ € et vingt billets rapportent $5$ €. Les autres ne rapportent rien. On achète un billet et on note $R$ la somme rapportée, en euros, sans tenir compte du prix du billet.
1. Calculer $E(R)$.
2. À quel prix faut-il vendre le billet pour que le jeu soit équitable ?
3. Le billet est vendu $2$ €. Quel est le gain moyen de l’organisateur par billet, sachant que tous les billets sont vendus ? Quel est son bénéfice total ?

::: corrige
1. $E(R) = \dfrac{1 \times 200 + 4 \times 50 + 20 \times 5}{500} = \dfrac{500}{500} = 1$
2. Si le billet coûte $p$ euros, le gain est $R - p$ et $E(R - p) = 1 - p$. Le jeu est équitable si $p = 1$ : le billet doit coûter $1$ €.
3. L’organisateur gagne en moyenne $2 - 1 = 1$ € par billet, soit $500$ € au total.
:::

#### Exercice Un jeu avec un paramètre
Un sac contient $1$ jeton doré, $4$ jetons argentés et des jetons noirs, au total $20$ jetons. On mise $2$ €, puis on tire un jeton. Un jeton doré rapporte $m$ euros, un jeton argenté rapporte $4$ € et un jeton noir ne rapporte rien. $G$ est le gain, mise déduite.
1. Donner la loi de $G$ en fonction de $m$.
2. Montrer que $E(G) = \dfrac{m - 24}{20}$.
3. Pour quelle valeur de $m$ le jeu est-il équitable ?

::: corrige
1. Il y a $15$ jetons noirs. $P(G = m - 2) = \dfrac{1}{20}$ ; $P(G = 2) = \dfrac{4}{20}$ ; $P(G = -2) = \dfrac{15}{20}$.
2. $E(G) = \dfrac{(m - 2) + 4 \times 2 + 15 \times (-2)}{20} = \dfrac{m - 24}{20}$
3. $m = 24$.
:::

#### Exercice Somme de points
Un QCM comporte $10$ questions. Pour chaque question, quatre réponses sont proposées, dont une seule est exacte. Une réponse exacte rapporte $2$ points et une réponse fausse fait perdre $0{,}5$ point. Sacha répond au hasard à toutes les questions.
1. $X_1$ est le nombre de points obtenus à la première question. Calculer $E(X_1)$.
2. En déduire l’espérance du nombre total de points.
3. Combien de points une réponse fausse devrait-elle faire perdre pour que cette espérance soit nulle ?

::: corrige
1. $E(X_1) = \dfrac{1}{4} \times 2 + \dfrac{3}{4} \times (-0{,}5) = 0{,}5 - 0{,}375 = 0{,}125$
2. Le total est la somme de dix variables aléatoires de même espérance : par linéarité, l’espérance est $10 \times 0{,}125 = 1{,}25$.
3. On note $a$ la perte : $\dfrac{2}{4} - \dfrac{3a}{4} = 0$, donc $a = \dfrac{2}{3}$. Il faudrait perdre $\dfrac{2}{3}$ de point.
:::

### Niveau 4 · Problèmes

#### Exercice L’assurance d’un téléphone {Bac}
Une assurance propose un contrat annuel pour les téléphones. Au cours d’une année, un téléphone subit une petite panne avec la probabilité $0{,}1$, une grosse panne avec la probabilité $0{,}03$, et aucune panne sinon. On suppose qu’il n’y a jamais plus d’une panne par an. L’assurance rembourse $60$ € pour une petite panne et $300$ € pour une grosse. $X$ est la somme remboursée pour un contrat, en euros.
1. Donner la loi de $X$.
2. Calculer $E(X)$ et interpréter.
3. Calculer $\sigma(X)$, arrondi à l’unité.
4. L’assurance veut gagner en moyenne $10$ € par contrat. À quel prix doit-elle vendre le contrat ?
5. Elle vend $2\,000$ contrats à ce prix. Quel bénéfice peut-elle espérer ?

::: corrige
1. $P(X = 0) = 0{,}87$ ; $P(X = 60) = 0{,}1$ ; $P(X = 300) = 0{,}03$.
2. $E(X) = 6 + 9 = 15$ : l’assurance rembourse en moyenne $15$ € par contrat.
3. $E(X^2) = 0{,}1 \times 3\,600 + 0{,}03 \times 90\,000 = 360 + 2\,700 = 3\,060$. $V(X) = 3\,060 - 225 = 2\,835$ et $\sigma(X) \approx 53$ €.
4. $15 + 10 = 25$ €
5. $2\,000 \times 10 = 20\,000$ €
:::

#### Exercice Jouer trois fois
Un jeu consiste à lancer trois fois de suite une roue qui donne « gagné » avec la probabilité $0{,}4$. Les lancers sont indépendants. $X$ est le nombre de fois où la roue donne « gagné ».
1. Donner la loi de $X$ en utilisant un arbre.
2. Calculer $E(X)$ avec la loi, puis retrouver le résultat avec la linéarité de l’espérance.
3. La partie coûte $5$ €, et chaque « gagné » rapporte $4$ €. Le jeu est-il favorable au joueur ?

::: corrige
1. $P(X = 0) = 0{,}6^3 = 0{,}216$ ; $P(X = 1) = 3 \times 0{,}4 \times 0{,}6^2 = 0{,}432$ ; $P(X = 2) = 3 \times 0{,}4^2 \times 0{,}6 = 0{,}288$ ; $P(X = 3) = 0{,}4^3 = 0{,}064$.
2. $E(X) = 0{,}432 + 2 \times 0{,}288 + 3 \times 0{,}064 = 1{,}2$. Autre méthode : $X = X_1 + X_2 + X_3$, où $X_i$ vaut $1$ si le lancer $i$ donne « gagné » et $0$ sinon. $E(X_i) = 0{,}4$, donc $E(X) = 3 \times 0{,}4 = 1{,}2$.
3. Le gain est $4X - 5$ et $E(4X - 5) = 4 \times 1{,}2 - 5 = -0{,}2 < 0$ : le jeu est défavorable au joueur, qui perd en moyenne $0{,}20$ € par partie.
:::

#### Exercice Moyenne d’un échantillon {Algorithmique}
On lance un dé équilibré à six faces et on note $X$ le résultat. On a $E(X) = 3{,}5$ et $\sigma(X) \approx 1{,}71$.
1. Retrouver la valeur de $\sigma(X)$ par le calcul.
2. Écrire une fonction Python `moyenne(n)` qui simule $n$ lancers et renvoie leur moyenne.
3. Que fait la fonction suivante ?
```
from math import sqrt

def proportion(N, n):
    c = 0
    for k in range(N):
        if abs(moyenne(n) - 3.5) <= 2 * 1.71 / sqrt(n):
            c = c + 1
    return c / N
```
4. `proportion(1000, 400)` a renvoyé `0.957`. Interpréter ce résultat en calculant $\dfrac{2 \times 1{,}71}{\sqrt{400}}$.

::: corrige
1. $E(X^2) = \dfrac{1 + 4 + 9 + 16 + 25 + 36}{6} = \dfrac{91}{6}$. $V(X) = \dfrac{91}{6} - 3{,}5^2 = \dfrac{35}{12} \approx 2{,}92$ et $\sigma(X) \approx 1{,}71$.
2. Par exemple :
```
from random import randint

def moyenne(n):
    s = 0
    for k in range(n):
        s = s + randint(1, 6)
    return s / n
```
3. Elle simule $N$ échantillons de taille $n$. Elle renvoie la proportion des échantillons dont la moyenne est à une distance de $3{,}5$ inférieure ou égale à $\dfrac{2\sigma(X)}{\sqrt{n}}$.
4. $\dfrac{2 \times 1{,}71}{\sqrt{400}} = \dfrac{3{,}42}{20} = 0{,}171$. Sur $1\,000$ échantillons de $400$ lancers, $95{,}7$ % ont une moyenne comprise entre $3{,}329$ et $3{,}671$.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
On lance un dé équilibré à six faces. On gagne $6$ € si on obtient $6$, on gagne $2$ € si on obtient $5$, et on perd $2$ € dans les autres cas. $X$ est le gain, en euros.
1. Donner la loi de $X$.
2. Calculer $P(X > 0)$.
3. Calculer $E(X)$. Le jeu est-il équitable ?
4. Calculer $V(X)$, puis $\sigma(X)$ arrondi au centième.
5. L’organisateur double tous les gains et toutes les pertes, puis fait payer $1$ € de plus par partie. Le nouveau gain est $Y = 2X - 1$. Calculer $E(Y)$.

::: corrige
1. $P(X = 6) = \dfrac{1}{6}$ ; $P(X = 2) = \dfrac{1}{6}$ ; $P(X = -2) = \dfrac{4}{6} = \dfrac{2}{3}$.
2. $\dfrac{1}{6} + \dfrac{1}{6} = \dfrac{1}{3}$
3. $E(X) = \dfrac{6 + 2 - 8}{6} = 0$ : oui.
4. $V(X) = E(X^2) - 0^2 = \dfrac{36 + 4 + 4 \times 4}{6} = \dfrac{56}{6} = \dfrac{28}{3}$ et $\sigma(X) = \sqrt{\dfrac{28}{3}} \approx 3{,}06$ €.
5. $E(Y) = 2 \times 0 - 1 = -1$
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Une urne contient $3$ boules rouges et $2$ boules noires. On tire successivement deux boules, sans remise. $X$ est le nombre de boules rouges tirées.
1. Représenter la situation par un arbre pondéré.
2. Donner la loi de $X$.
3. Calculer $E(X)$ et $V(X)$.
4. Pour jouer, on paie $3$ €. Chaque boule rouge rapporte $2$ €. Exprimer le gain $G$ en fonction de $X$, puis calculer $E(G)$. Le jeu est-il favorable au joueur ?
5. Quelle devrait être la mise pour que le jeu soit équitable ?

::: corrige
1. On note $R$ : « la boule est rouge » et $N$ : « la boule est noire ».

<figure class="fig"><svg viewBox="0 0 280 206" width="280" height="206" font-family="Inter"><text x="245.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><text x="245.0" y="81.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">N</text><text x="119.0" y="54.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><text x="245.0" y="135.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><text x="245.0" y="189.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">N</text><text x="119.0" y="162.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">N</text><line x1="14.0" y1="103.0" x2="113.0" y2="49.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="75.0" y="50.2" width="18" height="30" fill="#fff"/><text x="84.0" y="62.2" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">3</text><line x1="78.8" y1="65.2" x2="89.2" y2="65.2" stroke="#2F5BFF" stroke-width="1.1"/><text x="84.0" y="77.7" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">5</text><line x1="14.0" y1="103.0" x2="113.0" y2="157.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="75.0" y="125.8" width="18" height="30" fill="#fff"/><text x="84.0" y="137.8" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">2</text><line x1="78.8" y1="140.8" x2="89.2" y2="140.8" stroke="#2F5BFF" stroke-width="1.1"/><text x="84.0" y="153.3" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">5</text><line x1="140.0" y1="49.0" x2="239.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="201.0" y="15.1" width="18" height="30" fill="#fff"/><text x="210.0" y="27.1" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">2</text><line x1="204.8" y1="30.1" x2="215.2" y2="30.1" stroke="#2F5BFF" stroke-width="1.1"/><text x="210.0" y="42.6" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">4</text><line x1="140.0" y1="49.0" x2="239.0" y2="76.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="201.0" y="52.9" width="18" height="30" fill="#fff"/><text x="210.0" y="64.9" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">2</text><line x1="204.8" y1="67.9" x2="215.2" y2="67.9" stroke="#2F5BFF" stroke-width="1.1"/><text x="210.0" y="80.4" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">4</text><line x1="140.0" y1="157.0" x2="239.0" y2="130.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="201.0" y="123.1" width="18" height="30" fill="#fff"/><text x="210.0" y="135.1" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">3</text><line x1="204.8" y1="138.1" x2="215.2" y2="138.1" stroke="#2F5BFF" stroke-width="1.1"/><text x="210.0" y="150.6" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">4</text><line x1="140.0" y1="157.0" x2="239.0" y2="184.0" stroke="#0A0F1F" stroke-width="1.5"/><rect x="201.0" y="160.9" width="18" height="30" fill="#fff"/><text x="210.0" y="172.9" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">1</text><line x1="204.8" y1="175.9" x2="215.2" y2="175.9" stroke="#2F5BFF" stroke-width="1.1"/><text x="210.0" y="188.4" fill="#2F5BFF" font-size="11.5" text-anchor="middle" font-weight="700">4</text></svg></figure>




2. $P(X = 2) = \dfrac{3}{5} \times \dfrac{2}{4} = \dfrac{6}{20} = 0{,}3$ ; $P(X = 0) = \dfrac{2}{5} \times \dfrac{1}{4} = \dfrac{2}{20} = 0{,}1$ ; $P(X = 1) = 1 - 0{,}3 - 0{,}1 = 0{,}6$.
3. $E(X) = 0{,}6 + 2 \times 0{,}3 = 1{,}2$. $E(X^2) = 0{,}6 + 4 \times 0{,}3 = 1{,}8$, donc $V(X) = 1{,}8 - 1{,}44 = 0{,}36$.
4. $G = 2X - 3$ et $E(G) = 2 \times 1{,}2 - 3 = -0{,}6$ : le jeu est défavorable au joueur.
5. $E(2X) = 2{,}4$ : la mise devrait être de $2{,}40$ €.
:::

#### Exercice Défi : la valeur la plus proche {Approfondissement}
$X$ est une variable aléatoire d’espérance $m$. Pour tout réel $x$, on pose $f(x) = E((X - x)^2)$. C’est la moyenne des carrés des écarts entre $X$ et le nombre $x$.
1. Développer $(X - x)^2$ et utiliser la linéarité de l’espérance pour montrer que $f(x) = x^2 - 2mx + E(X^2)$.
2. En quelle valeur de $x$ la fonction $f$ admet-elle son minimum ?
3. Montrer que ce minimum est égal à $V(X)$. Interpréter.

::: corrige
1. $(X - x)^2 = X^2 - 2xX + x^2$. Par linéarité, $f(x) = E(X^2) - 2xE(X) + x^2 = x^2 - 2mx + E(X^2)$.
2. C’est un trinôme en $x$ avec $a = 1 > 0$ : son minimum est atteint en $x = -\dfrac{-2m}{2} = m$.
3. $f(m) = m^2 - 2m^2 + E(X^2) = E(X^2) - m^2 = V(X)$. L’espérance est le nombre $x$ qui rend la plus petite possible la moyenne des carrés des écarts entre $X$ et $x$. La variance est la valeur de cette moyenne minimale.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Espérances
Calculer $E(X)$.
1. $P(X = -5) = 0{,}4$, $P(X = 4) = 0{,}2$ et $P(X = 7) = 0{,}4$
2. $P(X = -5) = 0{,}6$, $P(X = -1) = 0{,}3$ et $P(X = 9) = 0{,}1$
3. $P(X = -5) = 0{,}4$, $P(X = 0) = 0{,}2$ et $P(X = 5) = 0{,}4$
4. $P(X = 0) = 0{,}5$, $P(X = 3) = 0{,}4$ et $P(X = 10) = 0{,}1$
5. $P(X = -3) = 0{,}3$, $P(X = 0) = 0{,}3$ et $P(X = 6) = 0{,}4$
6. $P(X = 2) = 0{,}5$, $P(X = 4) = 0{,}3$ et $P(X = 6) = 0{,}2$
7. $P(X = 2) = 0{,}3$, $P(X = 3) = 0{,}4$ et $P(X = 10) = 0{,}3$
8. $P(X = -3) = 0{,}5$, $P(X = 1) = 0{,}2$ et $P(X = 3) = 0{,}3$

::: corrige
1. $E(X) = 1{,}6$
2. $E(X) = -2{,}4$
3. $E(X) = 0$
4. $E(X) = 2{,}2$
5. $E(X) = 1{,}5$
6. $E(X) = 3{,}4$
7. $E(X) = 4{,}8$
8. $E(X) = -0{,}4$
:::

#### Exercice Variances
Calculer $E(X)$, puis $V(X)$.
1. $P(X = -3) = 0{,}3$, $P(X = 2) = 0{,}3$ et $P(X = 10) = 0{,}4$
2. $P(X = 6) = 0{,}3$, $P(X = 7) = 0{,}1$ et $P(X = 8) = 0{,}6$
3. $P(X = -3) = 0{,}5$, $P(X = -2) = 0{,}2$ et $P(X = -1) = 0{,}3$
4. $P(X = -4) = 0{,}1$, $P(X = -2) = 0{,}6$ et $P(X = 2) = 0{,}3$
5. $P(X = -4) = 0{,}4$, $P(X = 5) = 0{,}1$ et $P(X = 9) = 0{,}5$
6. $P(X = -3) = 0{,}1$, $P(X = 3) = 0{,}8$ et $P(X = 6) = 0{,}1$

::: corrige
1. $E(X) = 3{,}7$ et $V(X) = 30{,}21$
2. $E(X) = 7{,}3$ et $V(X) = 0{,}81$
3. $E(X) = -2{,}2$ et $V(X) = 0{,}76$
4. $E(X) = -1$ et $V(X) = 4{,}2$
5. $E(X) = 3{,}4$ et $V(X) = 37{,}84$
6. $E(X) = 2{,}7$ et $V(X) = 4{,}41$
:::
