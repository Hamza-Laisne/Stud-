---
titre: Probabilités
niveau: 6e
matiere: maths
numero: 19
objectifs: Placer un évènement sur une échelle de 0 à 1 | Connaître évènement impossible et certain | Calculer une probabilité simple | Comparer fréquence et probabilité
---

## Le cours

### 1. Le hasard et les évènements

::: def Expérience aléatoire
Une **expérience aléatoire** est une expérience dont on connaît tous les résultats possibles, mais dont on ne peut pas prévoir le résultat : lancer un dé, tirer une carte, lancer une pièce…
Les résultats possibles sont appelés les **issues**.
:::

::: exemple
On lance un dé à six faces. Les issues sont $1$, $2$, $3$, $4$, $5$ et $6$.
« Obtenir un nombre pair » est un **évènement** : il est réalisé par les issues $2$, $4$ et $6$.
:::

### 2. La probabilité, un nombre entre 0 et 1

::: def
La **probabilité** d’un évènement est un nombre qui mesure ses « chances » de se produire. C’est toujours un nombre **compris entre $0$ et $1$**.
- Un évènement **impossible** a une probabilité égale à $0$ (obtenir $7$ avec un dé à six faces).
- Un évènement **certain** a une probabilité égale à $1$ (obtenir un nombre entre $1$ et $6$).
:::

<figure class="fig"><svg viewBox="-15 0 370 72" width="370" height="72"><line x1="20" y1="30" x2="320" y2="30" stroke="#0A0F1F" stroke-width="2.5"/><g stroke="#0A0F1F" stroke-width="2"><line x1="20" y1="22" x2="20" y2="38"/><line x1="170" y1="22" x2="170" y2="38"/><line x1="320" y1="22" x2="320" y2="38"/></g><g font-family="Inter" font-size="11" text-anchor="middle"><text x="20" y="54">0</text><text x="20" y="66">impossible</text><text x="170" y="54">1/2 = 0,5</text><text x="170" y="66">une chance sur deux</text><text x="320" y="54">1</text><text x="320" y="66">certain</text><text x="95" y="18">peu probable</text><text x="245" y="18">très probable</text></g></svg><figcaption>L’échelle des probabilités.</figcaption></figure>

::: prop Plusieurs écritures
Une probabilité peut s’écrire sous forme de **fraction**, de **nombre décimal** ou de **pourcentage** : « une chance sur quatre » $= \dfrac{1}{4} = 0{,}25 = 25\,\%$.
:::

### 3. Calculer une probabilité

::: def Équiprobabilité
Quand toutes les issues ont **la même chance** de se produire (dé équilibré, pièce équilibrée, tirage « au hasard, sans regarder »), on dit qu’elles sont **équiprobables**.
:::

::: prop
Dans une situation d’équiprobabilité :
$$\text{probabilité d’un évènement} = \frac{\text{nombre d’issues favorables}}{\text{nombre total d’issues}}.$$
:::

::: exemple
Un sac contient $3$ boules noires et $7$ boules blanches. On tire une boule au hasard sans regarder. Il y a $10$ boules en tout, dont $3$ noires :
$$\text{probabilité de tirer une boule noire} = \frac{3}{10} = 0{,}3 = 30\,\%.$$
:::

### 4. Fréquence et probabilité

::: def Fréquence
Quand on répète une expérience, la **fréquence** d’un résultat est la proportion de fois où il est apparu :
$$\text{fréquence} = \frac{\text{nombre de fois où le résultat apparaît}}{\text{nombre total d’essais}}.$$
:::

::: prop
Quand on répète l’expérience **un grand nombre de fois**, la fréquence d’un résultat se rapproche de sa probabilité. Sur un petit nombre d’essais, elle peut en être assez éloignée.
:::

::: exemple
On lance une pièce $20$ fois : on obtient $13$ fois « pile ». La fréquence de « pile » est $\dfrac{13}{20} = 0{,}65$, alors que la probabilité est $0{,}5$. Avec $1\,000$ lancers, on obtiendrait très probablement une fréquence beaucoup plus proche de $0{,}5$.
:::

## Exercices

### Niveau 1 · Le vocabulaire

#### Exercice {Échauffement}
Pour chaque évènement, choisir : impossible, peu probable, une chance sur deux, très probable ou certain.
1. Obtenir $7$ en lançant un dé à six faces.
2. Obtenir « pile » en lançant une pièce équilibrée.
3. Obtenir un nombre entre $1$ et $6$ en lançant un dé à six faces.
4. Obtenir $6$ avec un dé à six faces.
5. Ne pas gagner au loto avec une seule grille.
6. Obtenir dix fois de suite le $1$ en lançant un dé.

::: corrige
1. Impossible.
2. Une chance sur deux.
3. Certain.
4. Peu probable ($\frac{1}{6}$).
5. Très probable.
6. Peu probable : c’est même très rare, mais pas impossible.
:::

#### Exercice Les issues
Donner toutes les issues de chaque expérience :
1. On lance une pièce.
2. On tire une lettre au hasard dans le mot MATHS.
3. On fait tourner une roue partagée en $8$ secteurs numérotés de $1$ à $8$.

::: corrige
1. pile ; face.
2. M ; A ; T ; H ; S.
3. $1$ ; $2$ ; $3$ ; $4$ ; $5$ ; $6$ ; $7$ ; $8$.
:::

#### Exercice Vrai ou faux
Dire si chaque affirmation est vraie ou fausse. Justifier.
1. Une probabilité peut valoir $1{,}2$.
2. Une probabilité de $0{,}5$ signifie « une chance sur deux ».
3. Un évènement de probabilité $0$ est impossible.
4. Si j’ai obtenu « pile » $5$ fois de suite, j’ai plus de chances d’obtenir « face » au $6$ᵉ lancer.

::: corrige
1. **Faux** : une probabilité est comprise entre $0$ et $1$.
2. **Vrai**.
3. **Vrai**.
4. **Faux** : la pièce n’a pas de mémoire, la probabilité reste $\frac{1}{2}$.
:::

### Niveau 2 · Calculer des probabilités

#### Exercice {Échauffement}
On lance un dé équilibré à six faces. Calculer la probabilité :
1. d’obtenir $4$ ;
2. d’obtenir un nombre pair ;
3. d’obtenir un nombre plus grand que $4$ ;
4. d’obtenir un multiple de $3$ ;
5. d’obtenir un nombre plus petit que $10$.

::: corrige
1. $\dfrac{1}{6}$
2. $\dfrac{3}{6} = \dfrac{1}{2}$ (issues $2$, $4$, $6$)
3. $\dfrac{2}{6} = \dfrac{1}{3}$ (issues $5$, $6$)
4. $\dfrac{2}{6} = \dfrac{1}{3}$ (issues $3$, $6$)
5. $1$ (évènement certain)
:::

#### Exercice Le sac de billes
Un sac contient $5$ billes rouges, $3$ billes bleues et $2$ billes vertes. On tire une bille au hasard.
1. Combien y a-t-il de billes en tout ?
2. Quelle est la probabilité de tirer une bille rouge ? Bleue ? Verte ?
3. Écrire ces probabilités en pourcentage.
4. Quelle est la probabilité de ne pas tirer une bille verte ?

::: corrige
1. $10$ billes.
2. Rouge : $\dfrac{5}{10} = \dfrac{1}{2}$ ; bleue : $\dfrac{3}{10}$ ; verte : $\dfrac{2}{10} = \dfrac{1}{5}$.
3. $50\,\%$ ; $30\,\%$ ; $20\,\%$.
4. $\dfrac{8}{10} = 80\,\%$.
:::

#### Exercice Les cartes
Un jeu contient $32$ cartes : $4$ couleurs (cœur, carreau, pique, trèfle) de $8$ cartes chacune. On tire une carte au hasard.
1. Probabilité de tirer un cœur ?
2. Probabilité de tirer un as (il y a un as par couleur) ?
3. Probabilité de tirer l’as de cœur ?

::: corrige
1. $\dfrac{8}{32} = \dfrac{1}{4}$.
2. $\dfrac{4}{32} = \dfrac{1}{8}$.
3. $\dfrac{1}{32}$.
:::

#### Exercice La roue
Une roue est partagée en $10$ secteurs identiques : $4$ jaunes, $3$ bleus, $2$ rouges et $1$ noir.
1. Quelle couleur a le plus de chances de sortir ?
2. Calculer la probabilité de chaque couleur, en écriture décimale.
3. Calculer la somme de ces probabilités. Était-ce prévisible ?

::: corrige
1. Jaune.
2. Jaune $0{,}4$ ; bleu $0{,}3$ ; rouge $0{,}2$ ; noir $0{,}1$.
3. $0{,}4 + 0{,}3 + 0{,}2 + 0{,}1 = 1$. Oui : il est certain d’obtenir l’une des couleurs.
:::

#### Exercice Composer un sac {Approfondissement}
On veut remplir un sac de $12$ billes, rouges ou bleues, pour que la probabilité de tirer une bille bleue soit $\dfrac{1}{4}$. Combien faut-il de billes de chaque couleur ?

::: corrige
$\dfrac{1}{4}$ de $12$ $= 3$ billes bleues, et donc $9$ billes rouges.
:::

### Niveau 3 · Comparer des chances

#### Exercice Quel sac choisir ?
Pour gagner, il faut tirer une boule noire.
- Sac A : $2$ noires et $3$ blanches.
- Sac B : $3$ noires et $5$ blanches.

Dans quel sac a-t-on le plus de chances de gagner ?

::: corrige
Sac A : $\dfrac{2}{5} = 0{,}4$. Sac B : $\dfrac{3}{8} = 0{,}375$. Le sac A est (légèrement) plus avantageux.
:::

#### Exercice Le jeu équitable
Ali et Léna lancent un dé. Ali gagne si le dé tombe sur $1$ ou $2$ ; Léna gagne sinon. Le jeu est-il équitable ? Sinon, proposer une règle équitable.

::: corrige
Ali : $\dfrac{2}{6} = \dfrac{1}{3}$ ; Léna : $\dfrac{4}{6} = \dfrac{2}{3}$. Le jeu n’est pas équitable. Règle équitable : Ali gagne avec un nombre pair, Léna avec un nombre impair ($\dfrac{1}{2}$ chacun).
:::

### Niveau 4 · Fréquences

#### Exercice {Échauffement}
On a lancé un dé $50$ fois et obtenu $12$ fois le $6$.
1. Quelle est la fréquence d’apparition du $6$ ?
2. Quelle est la probabilité d’obtenir $6$ ? (arrondir au centième)
3. Comparer.

::: corrige
1. $\dfrac{12}{50} = 0{,}24$.
2. $\dfrac{1}{6} \approx 0{,}17$.
3. La fréquence est un peu plus grande que la probabilité ; avec seulement $50$ lancers, c’est normal.
:::

#### Exercice Deux pièces
On lance deux pièces. Les issues possibles sont : PP, PF, FP, FF.
1. Quelle est la probabilité d’obtenir « deux fois pile » ?
2. Une classe a fait $400$ lancers et obtenu $97$ fois « deux fois pile ». Calculer la fréquence.
3. Les résultats sont-ils cohérents avec la probabilité ?

::: corrige
1. $\dfrac{1}{4} = 0{,}25$.
2. $\dfrac{97}{400} = 0{,}242\,5$.
3. Oui : $0{,}242\,5$ est très proche de $0{,}25$.
:::

#### Exercice Le dé truqué ?
Un dé a été lancé $600$ fois : le $6$ est sorti $180$ fois. Peut-on penser que ce dé est équilibré ?

::: corrige
Fréquence : $\dfrac{180}{600} = 0{,}3$. Pour un dé équilibré, on attendrait environ $\dfrac{1}{6} \approx 0{,}17$, soit environ $100$ fois. Sur $600$ lancers, l’écart est très grand : le dé est probablement truqué.
:::

### Niveau 5 · Comme au contrôle

#### Exercice La tombola {Contrôle}
Une tombola compte $200$ tickets, dont $10$ gagnants. Lucas achète un ticket.
1. Quelle est la probabilité que Lucas gagne ? (fraction simplifiée, décimal, pourcentage)
2. Quelle est la probabilité qu’il perde ?
3. Sa sœur achète $5$ tickets. A-t-elle plus de chances de gagner au moins une fois ?

::: corrige
1. $\dfrac{10}{200} = \dfrac{1}{20} = 0{,}05 = 5\,\%$.
2. $\dfrac{190}{200} = \dfrac{19}{20} = 95\,\%$.
3. Oui : avec plusieurs tickets, elle a plus de chances qu’au moins l’un d’eux soit gagnant.
:::

#### Exercice Défi
On lance deux dés et on fait la somme. Un élève dit : « toutes les sommes de $2$ à $12$ ont la même probabilité ». A-t-il raison ? Compter le nombre de façons d’obtenir $2$, puis $7$.

::: corrige
Il a tort. Il y a $36$ couples possibles. La somme $2$ s’obtient d’une seule façon ($1 + 1$) : probabilité $\dfrac{1}{36}$. La somme $7$ s’obtient de $6$ façons ($1+6$, $2+5$, $3+4$, $4+3$, $5+2$, $6+1$) : probabilité $\dfrac{6}{36} = \dfrac{1}{6}$.
:::

### Niveau 6 · Entraînement intensif

#### Exercice Tirages au hasard 1
On tire une boule au hasard, sans regarder. Répondre :
1. Sac : 8 boules noires, 1 bleue, 2 jaunes. Probabilité de tirer une boule noire ?
2. Sac : 7 boules jaunes, 6 noires, 1 bleue. Probabilité de tirer une boule bleue ?
3. Sac : 1 boule rouge, 9 bleues, 9 jaunes. Probabilité de tirer une boule bleue ?
4. Sac : 6 boules rouges, 4 vertes, 1 bleue. Probabilité de tirer une boule verte ?

::: corrige
1. $\dfrac{8}{11}$
2. $\dfrac{1}{14}$
3. $\dfrac{9}{19}$
4. $\dfrac{4}{11}$
:::

#### Exercice Tirages au hasard 2
On tire une boule au hasard, sans regarder. Répondre :
1. Sac : 9 boules noires, 6 bleues, 8 rouges. Probabilité de tirer une boule rouge ?
2. Sac : 8 boules bleues, 7 jaunes, 9 noires. Probabilité de tirer une boule jaune ?
3. Sac : 2 boules vertes, 4 rouges, 8 jaunes. Probabilité de tirer une boule verte ?
4. Sac : 3 boules jaunes, 1 verte, 3 bleues. Probabilité de tirer une boule verte ?

::: corrige
1. $\dfrac{8}{23}$
2. $\dfrac{7}{24}$
3. $\dfrac{2}{14} = \dfrac{1}{7}$
4. $\dfrac{1}{7}$
:::

#### Exercice Tirages au hasard 3
On tire une boule au hasard, sans regarder. Répondre :
1. Sac : 5 boules rouges, 2 noires, 7 vertes. Probabilité de tirer une boule noire ?
2. Sac : 1 boule noire, 3 rouges, 9 vertes. Probabilité de tirer une boule noire ?
3. Sac : 7 boules noires, 9 rouges, 8 vertes. Probabilité de tirer une boule noire ?
4. Sac : 4 boules bleues, 6 jaunes, 5 noires. Probabilité de tirer une boule bleue ?

::: corrige
1. $\dfrac{2}{14} = \dfrac{1}{7}$
2. $\dfrac{1}{13}$
3. $\dfrac{7}{24}$
4. $\dfrac{4}{15}$
:::

#### Exercice Tirages au hasard 4
On tire une boule au hasard, sans regarder. Répondre :
1. Sac : 8 boules bleues, 5 rouges, 5 noires. Probabilité de tirer une boule rouge ?
2. Sac : 2 boules vertes, 6 noires, 8 jaunes. Probabilité de tirer une boule verte ?
3. Sac : 4 boules vertes, 8 bleues, 6 noires. Probabilité de tirer une boule verte ?
4. Sac : 9 boules rouges, 1 noire, 9 bleues. Probabilité de tirer une boule rouge ?

::: corrige
1. $\dfrac{5}{18}$
2. $\dfrac{2}{16} = \dfrac{1}{8}$
3. $\dfrac{4}{18} = \dfrac{2}{9}$
4. $\dfrac{9}{19}$
:::
