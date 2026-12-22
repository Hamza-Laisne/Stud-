---
titre: Combinatoire et dénombrement
niveau: Terminale spécialité
matiere: maths
numero: 10
objectifs: Utiliser les principes additif et multiplicatif | Dénombrer des k-uplets, des arrangements, des combinaisons | Utiliser le triangle de Pascal | Choisir le bon modèle
---

## Le cours

### 1. Principes additif et multiplicatif

::: def
Le **cardinal** d’un ensemble fini $E$ est son nombre d’éléments. On le note $\mathrm{Card}(E)$.
:::

::: prop Principe additif
Si $A$ et $B$ sont deux ensembles finis **disjoints** (sans élément commun), alors $\mathrm{Card}(A \cup B) = \mathrm{Card}(A) + \mathrm{Card}(B)$.
:::

::: def Produit cartésien
Le **produit cartésien** $A \times B$ est l’ensemble des **couples** $(a \,;\, b)$, où $a$ est dans $A$ et $b$ est dans $B$. De même, $A \times B \times C$ est l’ensemble des triplets $(a \,;\, b \,;\, c)$.
:::

::: prop Principe multiplicatif
Si $A$ et $B$ sont deux ensembles finis, alors $\mathrm{Card}(A \times B) = \mathrm{Card}(A) \times \mathrm{Card}(B)$.
:::

::: exemple
Une carte propose $3$ entrées et $4$ plats. Un menu est un couple (entrée ; plat) : il y a $3 \times 4 = 12$ menus.
:::

### 2. Les k-uplets

::: def
$E$ est un ensemble et $k$ est un entier non nul. Un **$k$-uplet** de $E$ est une liste **ordonnée** de $k$ éléments de $E$, avec répétitions possibles. L’ensemble des $k$-uplets de $E$ se note $E^k$.
:::

::: prop
Si $E$ a $n$ éléments, il y a $n^k$ $k$-uplets de $E$.
:::

::: exemple
Un code à $4$ chiffres est un $4$-uplet de l’ensemble des dix chiffres : il y a $10^4 = 10\,000$ codes.
:::

::: prop Nombre de parties
Un ensemble de $n$ éléments a $2^n$ parties (ou sous-ensembles).
:::

::: exemple Démonstration
On numérote les éléments de $1$ à $n$. À chaque partie, on associe le $n$-uplet de $\{0 \,;\, 1\}$ qui contient $1$ à la place $i$ si l’élément $i$ est dans la partie, et $0$ sinon. Chaque partie correspond à un seul $n$-uplet, et réciproquement. Il y a donc autant de parties que de $n$-uplets de $\{0 \,;\, 1\}$, soit $2^n$.
:::

### 3. Arrangements et permutations

::: def
$n$ est un entier naturel non nul. **Factorielle $n$** est le produit $n! = n \times (n - 1) \times \dots \times 2 \times 1$. Par convention, $0! = 1$.
:::

::: def Arrangement et permutation
$E$ est un ensemble de $n$ éléments. Un **arrangement** de $k$ éléments de $E$ est un $k$-uplet d’éléments **distincts** de $E$. Une **permutation** de $E$ est un $n$-uplet d’éléments distincts de $E$ : c’est une façon de ranger tous les éléments.
:::

::: prop
$E$ a $n$ éléments et $1 \leqslant k \leqslant n$.
- Le nombre d’arrangements de $k$ éléments de $E$ est $n \times (n - 1) \times \dots \times (n - k + 1) = \dfrac{n!}{(n - k)!}$ (il y a $k$ facteurs).
- Le nombre de permutations de $E$ est $n!$.
:::

::: exemple
$8$ élèves font une course, sans ex æquo. Le nombre de podiums possibles est $8 \times 7 \times 6 = 336$. Le nombre de classements complets est $8! = 40\,320$.
:::

### 4. Combinaisons

::: def
$E$ est un ensemble de $n$ éléments et $0 \leqslant k \leqslant n$. Une **combinaison** de $k$ éléments de $E$ est une **partie** de $E$ à $k$ éléments : l’ordre ne compte pas. Le nombre de combinaisons se note $\dbinom{n}{k}$ et se lit « $k$ parmi $n$ ».
:::

::: thm
$$\dbinom{n}{k} = \dfrac{n(n - 1) \times \dots \times (n - k + 1)}{k!} = \dfrac{n!}{k! \, (n - k)!}$$
:::

::: exemple Démonstration
Pour former un arrangement de $k$ éléments, on choisit une partie à $k$ éléments, puis on range ses éléments, de $k!$ façons. Donc $\dfrac{n!}{(n - k)!} = \dbinom{n}{k} \times k!$, d’où la formule.
:::

::: prop
- $\dbinom{n}{0} = 1$ ; $\dbinom{n}{1} = n$ pour $n \geqslant 1$ ; $\dbinom{n}{2} = \dfrac{n(n - 1)}{2}$ pour $n \geqslant 2$ ; $\dbinom{n}{n} = 1$
- **Symétrie** : pour $0 \leqslant k \leqslant n$, $\dbinom{n}{k} = \dbinom{n}{n - k}$.
:::

Pour la symétrie : choisir les $k$ éléments que l’on garde revient à choisir les $n - k$ éléments que l’on laisse.

::: exemple
Dans une classe de $30$ élèves, on choisit $3$ élèves. Il y a $\dbinom{30}{3} = \dfrac{30 \times 29 \times 28}{3 \times 2 \times 1} = 4\,060$ choix.
:::

### 5. Triangle de Pascal

::: thm Relation de Pascal
Pour tous entiers $n$ et $k$ tels que $1 \leqslant k \leqslant n - 1$ :
$$\dbinom{n}{k} = \dbinom{n - 1}{k - 1} + \dbinom{n - 1}{k}$$
:::

::: exemple Démonstration par dénombrement
$E$ a $n$ éléments et $a$ est l’un d’eux. Les parties à $k$ éléments de $E$ sont de deux sortes.
- Celles qui contiennent $a$ : on choisit les $k - 1$ autres éléments parmi $n - 1$. Il y en a $\dbinom{n - 1}{k - 1}$.
- Celles qui ne contiennent pas $a$ : on choisit $k$ éléments parmi $n - 1$. Il y en a $\dbinom{n - 1}{k}$.

Ces deux familles sont disjointes : on additionne.
:::

::: exemple Démonstration par le calcul
$\dbinom{n - 1}{k - 1} + \dbinom{n - 1}{k} = \dfrac{(n - 1)!}{(k - 1)! \, (n - k)!} + \dfrac{(n - 1)!}{k! \, (n - 1 - k)!}$. On met au même dénominateur $k! \, (n - k)!$ :
$$\dfrac{(n - 1)! \times k + (n - 1)! \times (n - k)}{k! \, (n - k)!} = \dfrac{(n - 1)! \times n}{k! \, (n - k)!} = \dfrac{n!}{k! \, (n - k)!} = \dbinom{n}{k}$$
:::

| $n$ \ $k$ | 0 | 1 | 2 | 3 | 4 | 5 |
|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| **0** | 1 | | | | | |
| **1** | 1 | 1 | | | | |
| **2** | 1 | 2 | 1 | | | |
| **3** | 1 | 3 | 3 | 1 | | |
| **4** | 1 | 4 | 6 | 4 | 1 | |
| **5** | 1 | 5 | 10 | 10 | 5 | 1 |

Chaque nombre est la somme de celui qui est au-dessus et de celui qui est au-dessus à gauche : $10 = 4 + 6$.

::: prop Somme d’une ligne
Pour tout entier naturel $n$ : $\dbinom{n}{0} + \dbinom{n}{1} + \dots + \dbinom{n}{n} = 2^n$.
:::

::: exemple Démonstration
$E$ a $n$ éléments. On compte ses parties de deux façons. Il y en a $2^n$ en tout. On peut aussi les trier par nombre d’éléments : pour chaque $k$ de $0$ à $n$, il y en a $\dbinom{n}{k}$. Ces familles sont disjointes : la somme des $\dbinom{n}{k}$ est donc égale à $2^n$.
:::

### 6. Choisir le bon modèle

::: methode Se poser deux questions
On choisit $k$ éléments parmi $n$. **L’ordre compte-t-il ? Peut-on répéter un élément ?**

| Situation | Ordre | Répétition | Modèle | Nombre |
|:--|:--:|:--:|:--:|:--:|
| Tirages successifs avec remise | oui | oui | $k$-uplet | $n^k$ |
| Tirages successifs sans remise | oui | non | arrangement | $\dfrac{n!}{(n - k)!}$ |
| Tirage simultané | non | non | combinaison | $\dbinom{n}{k}$ |
:::

::: astuce
Pour dénombrer « au moins un », on compte souvent le contraire : « aucun », puis on soustrait.
:::

## Exercices

### Niveau 1 · Compter, calculer

#### Exercice Additionner ou multiplier {Échauffement}
1. Un restaurant propose $3$ entrées, $4$ plats et $2$ desserts. Combien de menus avec entrée, plat et dessert peut-on composer ?
2. Sur une étagère, il y a $12$ bandes dessinées et $8$ romans. On prend un seul livre. Combien y a-t-il de choix ?
3. Combien de codes à $4$ chiffres se terminent par un chiffre pair ?
4. Combien de codes à $4$ chiffres ont tous leurs chiffres différents ?

::: corrige
1. $3 \times 4 \times 2 = 24$ menus
2. $12 + 8 = 20$ choix
3. $10 \times 10 \times 10 \times 5 = 5\,000$ codes
4. $10 \times 9 \times 8 \times 7 = 5\,040$ codes
:::

#### Exercice Factorielles {Échauffement}
Calculer ou simplifier.
1. $5!$
2. $\dfrac{8!}{6!}$
3. $\dfrac{10!}{7! \times 3!}$
4. $\dfrac{(n + 1)!}{n!}$, où $n$ est un entier naturel
5. $\dfrac{n!}{(n - 2)!}$, où $n$ est un entier tel que $n \geqslant 2$

::: corrige
1. $5 \times 4 \times 3 \times 2 \times 1 = 120$
2. $8 \times 7 = 56$
3. $\dfrac{10 \times 9 \times 8}{3 \times 2 \times 1} = 120$
4. $\dfrac{(n + 1) \times n!}{n!} = n + 1$
5. $\dfrac{n(n - 1) \times (n - 2)!}{(n - 2)!} = n(n - 1)$
:::

#### Exercice Combinaisons {Échauffement}
Calculer sans calculatrice.
1. $\dbinom{5}{2}$
2. $\dbinom{7}{3}$
3. $\dbinom{10}{8}$
4. $\dbinom{20}{1}$
5. $\dbinom{12}{0}$
6. $\dbinom{9}{4}$

::: corrige
1. $\dfrac{5 \times 4}{2} = 10$
2. $\dfrac{7 \times 6 \times 5}{3 \times 2 \times 1} = 35$
3. $\dbinom{10}{2} = \dfrac{10 \times 9}{2} = 45$
4. $20$
5. $1$
6. $\dfrac{9 \times 8 \times 7 \times 6}{4 \times 3 \times 2 \times 1} = 126$
:::

#### Exercice Produit cartésien et parties
$A = \{1 \,;\, 2 \,;\, 3\}$ et $B = \{a \,;\, b\}$.
1. Écrire tous les éléments de $A \times B$. Combien y en a-t-il ?
2. Quel est le cardinal de $B^3$ ? Écrire ses éléments.
3. Écrire toutes les parties de $A$. Combien y en a-t-il ?

::: corrige
1. $(1 \,;\, a)$, $(1 \,;\, b)$, $(2 \,;\, a)$, $(2 \,;\, b)$, $(3 \,;\, a)$, $(3 \,;\, b)$ : il y en a $3 \times 2 = 6$.
2. $2^3 = 8$ : $(a \,;\, a \,;\, a)$, $(a \,;\, a \,;\, b)$, $(a \,;\, b \,;\, a)$, $(a \,;\, b \,;\, b)$, $(b \,;\, a \,;\, a)$, $(b \,;\, a \,;\, b)$, $(b \,;\, b \,;\, a)$, $(b \,;\, b \,;\, b)$.
3. $\varnothing$, $\{1\}$, $\{2\}$, $\{3\}$, $\{1 \,;\, 2\}$, $\{1 \,;\, 3\}$, $\{2 \,;\, 3\}$ et $\{1 \,;\, 2 \,;\, 3\}$ : il y en a $2^3 = 8$.
:::

### Niveau 2 · Choisir un modèle

#### Exercice Un club de dix membres
Un club compte $10$ membres. Dans chaque cas, compter le nombre de possibilités.
1. On élit un président, un trésorier et un secrétaire, trois personnes différentes.
2. On choisit une équipe de $3$ personnes pour un tournoi.
3. On organise trois tirages au sort successifs. À chaque fois, un membre gagne un lot, et la même personne peut gagner plusieurs fois.
4. On aligne les $10$ membres pour une photo.

::: corrige
1. L’ordre compte, sans répétition : $10 \times 9 \times 8 = 720$.
2. L’ordre ne compte pas : $\dbinom{10}{3} = 120$.
3. L’ordre compte, avec répétition : $10^3 = 1\,000$.
4. C’est une permutation : $10! = 3\,628\,800$.
:::

#### Exercice Une main de cartes
On tire simultanément $5$ cartes dans un jeu de $32$ cartes ($4$ couleurs, $8$ cartes par couleur). Combien y a-t-il de mains :
1. en tout ?
2. sans aucun roi ?
3. avec au moins un roi ?
4. avec exactement deux rois ?
5. dont les cinq cartes sont de la même couleur ?

::: corrige
1. $\dbinom{32}{5} = 201\,376$
2. On choisit $5$ cartes parmi les $28$ autres : $\dbinom{28}{5} = 98\,280$.
3. $201\,376 - 98\,280 = 103\,096$
4. $\dbinom{4}{2} \times \dbinom{28}{3} = 6 \times 3\,276 = 19\,656$
5. On choisit la couleur, puis $5$ cartes parmi $8$ : $4 \times \dbinom{8}{5} = 4 \times 56 = 224$.
:::

#### Exercice Anagrammes
Une anagramme d’un mot est un mot formé avec les mêmes lettres, qui a un sens ou non.
1. Combien le mot MATHS a-t-il d’anagrammes, lui compris ? Combien commencent par M ?
2. Pour écrire une anagramme du mot ELEVE, on choisit d’abord les places des trois E, puis celles de L et de V. Combien y a-t-il d’anagrammes ?
3. Combien le mot BANANE a-t-il d’anagrammes ?

::: corrige
1. Les $5$ lettres sont différentes : $5! = 120$. Si la première est M, on range les $4$ autres : $4! = 24$.
2. Places des E : $\dbinom{5}{3} = 10$. Il reste $2$ places pour L et V : $2$ façons. En tout : $10 \times 2 = 20$.
3. Il y a $2$ A, $2$ N, $1$ B et $1$ E. Places des A : $\dbinom{6}{2} = 15$. Places des N parmi les $4$ qui restent : $\dbinom{4}{2} = 6$. B et E : $2$ façons. En tout : $15 \times 6 \times 2 = 180$.
:::

#### Exercice Des équations
$n$ est un entier tel que $n \geqslant 2$.
1. Résoudre $\dbinom{n}{2} = 36$.
2. Résoudre $\dbinom{n}{1} + \dbinom{n}{2} = 55$.
3. Montrer que $\dbinom{n + 1}{2} - \dbinom{n}{2} = n$.

::: corrige
1. $\dfrac{n(n - 1)}{2} = 36$ équivaut à $n^2 - n - 72 = 0$. Les racines sont $-8$ et $9$ : $n = 9$.
2. $n + \dfrac{n(n - 1)}{2} = \dfrac{n(n + 1)}{2}$. L’équation équivaut à $n^2 + n - 110 = 0$. Les racines sont $-11$ et $10$ : $n = 10$.
3. $\dfrac{(n + 1)n}{2} - \dfrac{n(n - 1)}{2} = \dfrac{n(n + 1 - n + 1)}{2} = \dfrac{2n}{2} = n$
:::

#### Exercice Vrai ou faux ?
Justifier chaque réponse.
1. $\dbinom{100}{98} = 4\,950$
2. $\dbinom{10}{3} + \dbinom{10}{4} = \dbinom{11}{4}$
3. Un ensemble de $10$ éléments a plus de parties à $7$ éléments que de parties à $3$ éléments.
4. Pour tout entier naturel $n$, $(n + 1)! = n! + 1$.
5. $\{1 \,;\, 2\}$ et $\{2 \,;\, 1\}$ sont le même ensemble, mais $(1 \,;\, 2)$ et $(2 \,;\, 1)$ sont deux couples différents.

::: corrige
1. Vrai : $\dbinom{100}{98} = \dbinom{100}{2} = \dfrac{100 \times 99}{2} = 4\,950$.
2. Vrai : c’est la relation de Pascal.
3. Faux : par symétrie, $\dbinom{10}{7} = \dbinom{10}{3} = 120$.
4. Faux : pour $n = 2$, $3! = 6$ et $2! + 1 = 3$.
5. Vrai : dans un ensemble, l’ordre ne compte pas ; dans un couple, il compte.
:::

### Niveau 3 · Raisonner

#### Exercice Les octets
Un octet est une suite de $8$ chiffres, tous égaux à $0$ ou à $1$. Par exemple : 01101000.
1. Combien y a-t-il d’octets ?
2. Combien d’octets contiennent exactement trois $1$ ?
3. Combien d’octets contiennent au moins deux $1$ ?
4. Combien d’octets se lisent de la même façon de gauche à droite et de droite à gauche ?

::: corrige
1. $2^8 = 256$
2. On choisit les places des trois $1$ : $\dbinom{8}{3} = 56$.
3. On enlève ceux qui n’ont aucun $1$ ($1$ octet) ou un seul $1$ ($8$ octets) : $256 - 1 - 8 = 247$.
4. Les $4$ premiers chiffres déterminent les $4$ derniers : $2^4 = 16$.
:::

#### Exercice Une équipe et son capitaine
$n$ et $k$ sont des entiers tels que $1 \leqslant k \leqslant n$.
1. Démontrer par le calcul que $k\dbinom{n}{k} = n\dbinom{n - 1}{k - 1}$.
2. Dans un groupe de $n$ personnes, on forme une équipe de $k$ personnes, puis on nomme un capitaine dans l’équipe. Compter le nombre de possibilités de deux façons et retrouver l’égalité.
3. En déduire que $1\dbinom{n}{1} + 2\dbinom{n}{2} + \dots + n\dbinom{n}{n} = n2^{n-1}$.

::: corrige
1. $k\dbinom{n}{k} = \dfrac{k \times n!}{k! \, (n - k)!} = \dfrac{n!}{(k - 1)! \, (n - k)!} = n \times \dfrac{(n - 1)!}{(k - 1)! \, (n - k)!} = n\dbinom{n - 1}{k - 1}$, car $(n - 1) - (k - 1) = n - k$.
2. On choisit l’équipe, puis son capitaine : $\dbinom{n}{k} \times k$. Ou bien on choisit d’abord le capitaine, puis les $k - 1$ autres membres : $n \times \dbinom{n - 1}{k - 1}$. On compte la même chose, d’où l’égalité.
3. La somme vaut $n\left(\dbinom{n - 1}{0} + \dbinom{n - 1}{1} + \dots + \dbinom{n - 1}{n - 1}\right)$. La parenthèse est la somme d’une ligne du triangle de Pascal : elle vaut $2^{n-1}$.
:::

#### Exercice Des chemins sur une grille
On se déplace de $A$ à $B$ en suivant les lignes de la grille, seulement vers la droite ou vers le haut, d’un côté de carreau à chaque pas.

<figure class="fig"><svg viewBox="0 0 222 154" width="222" height="154" font-family="Inter"><line x1="26.0" y1="128.0" x2="26.0" y2="26.0" stroke="#9AA6C0" stroke-width="1.1"/><line x1="60.0" y1="128.0" x2="60.0" y2="26.0" stroke="#9AA6C0" stroke-width="1.1"/><line x1="94.0" y1="128.0" x2="94.0" y2="26.0" stroke="#9AA6C0" stroke-width="1.1"/><line x1="128.0" y1="128.0" x2="128.0" y2="26.0" stroke="#9AA6C0" stroke-width="1.1"/><line x1="162.0" y1="128.0" x2="162.0" y2="26.0" stroke="#9AA6C0" stroke-width="1.1"/><line x1="196.0" y1="128.0" x2="196.0" y2="26.0" stroke="#9AA6C0" stroke-width="1.1"/><line x1="26.0" y1="128.0" x2="196.0" y2="128.0" stroke="#9AA6C0" stroke-width="1.1"/><line x1="26.0" y1="94.0" x2="196.0" y2="94.0" stroke="#9AA6C0" stroke-width="1.1"/><line x1="26.0" y1="60.0" x2="196.0" y2="60.0" stroke="#9AA6C0" stroke-width="1.1"/><line x1="26.0" y1="26.0" x2="196.0" y2="26.0" stroke="#9AA6C0" stroke-width="1.1"/><polyline points="26.0,128.0 60.0,128.0 60.0,60.0 162.0,60.0 162.0,26.0 196.0,26.0" fill="none" stroke="#FF5A4E" stroke-width="3" stroke-linejoin="round"/><circle cx="26.0" cy="128.0" r="3.8" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="14.0" y="143.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><circle cx="196.0" cy="26.0" r="3.8" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="208.0" y="21.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><circle cx="94.0" cy="94.0" r="3.8" fill="#0A0F1F"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="105.0" y="110.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text></svg><figcaption>Un chemin de A à B</figcaption></figure>


1. De combien de pas un chemin est-il formé ? Combien vont vers le haut ?
2. Combien y a-t-il de chemins de $A$ à $B$ ?
3. Combien de ces chemins passent par $C$ ?
4. On choisit un chemin au hasard. Quelle est la probabilité qu’il ne passe pas par $C$ ?

::: corrige
1. Il y a $5$ pas vers la droite et $3$ vers le haut : $8$ pas.
2. On choisit la position des $3$ pas vers le haut parmi les $8$ : $\dbinom{8}{3} = 56$.
3. De $A$ à $C$ : $3$ pas, dont $1$ vers le haut, soit $\dbinom{3}{1} = 3$ chemins. De $C$ à $B$ : $5$ pas, dont $2$ vers le haut, soit $\dbinom{5}{2} = 10$ chemins. En tout : $3 \times 10 = 30$.
4. $\dfrac{56 - 30}{56} = \dfrac{26}{56} = \dfrac{13}{28}$
:::

#### Exercice Poignées de main et diagonales
1. Douze personnes se serrent toutes la main une fois. Combien de poignées de main y a-t-il ?
2. Dans un autre groupe, il y a eu $45$ poignées de main. Combien y avait-il de personnes ?
3. Montrer qu’un polygone convexe à $n$ côtés, avec $n \geqslant 4$, a $\dfrac{n(n - 3)}{2}$ diagonales.
4. Quel polygone convexe a $54$ diagonales ?

::: corrige
1. À chaque poignée de main correspond une paire de personnes : $\dbinom{12}{2} = 66$.
2. $\dfrac{n(n - 1)}{2} = 45$ équivaut à $n^2 - n - 90 = 0$ : les racines sont $-9$ et $10$. Il y avait $10$ personnes.
3. Il y a $\dbinom{n}{2}$ segments qui joignent deux sommets. Parmi eux, $n$ sont des côtés. Il reste $\dfrac{n(n - 1)}{2} - n = \dfrac{n(n - 3)}{2}$ diagonales.
4. $n^2 - 3n - 108 = 0$ : $\Delta = 9 + 432 = 441 = 21^2$. Les racines sont $-9$ et $12$ : c’est un polygone à $12$ côtés.
:::

### Niveau 4 · Problèmes

#### Exercice Un tirage dans une urne {Bac}
Une urne contient $5$ boules rouges, $4$ boules vertes et $3$ boules bleues, toutes différentes. On tire simultanément $3$ boules. Tous les tirages ont la même probabilité.
1. Combien y a-t-il de tirages possibles ?
2. Calculer la probabilité de chaque évènement.
   a. « Les trois boules sont rouges. »
   b. « Les trois boules sont de trois couleurs différentes. »
   c. « Les trois boules sont de la même couleur. »
   d. « Il y a au moins une boule rouge. »
3. On tire maintenant les $3$ boules successivement et sans remise. Calculer la probabilité d’obtenir trois couleurs différentes, dans un ordre quelconque. Que remarque-t-on ?

::: corrige
1. $\dbinom{12}{3} = 220$
2. a. $\dbinom{5}{3} = 10$ : la probabilité est $\dfrac{10}{220} = \dfrac{1}{22}$.
   b. $5 \times 4 \times 3 = 60$ : la probabilité est $\dfrac{60}{220} = \dfrac{3}{11}$.
   c. $\dbinom{5}{3} + \dbinom{4}{3} + \dbinom{3}{3} = 10 + 4 + 1 = 15$ : la probabilité est $\dfrac{15}{220} = \dfrac{3}{44}$.
   d. Aucune rouge : $\dbinom{7}{3} = 35$ tirages. La probabilité est $1 - \dfrac{35}{220} = \dfrac{185}{220} = \dfrac{37}{44}$.
3. Il y a $12 \times 11 \times 10 = 1\,320$ tirages ordonnés. On choisit une boule de chaque couleur ($60$ choix) et on les range ($3! = 6$ façons) : $360$ tirages. La probabilité est $\dfrac{360}{1\,320} = \dfrac{3}{11}$ : c’est la même.
:::

#### Exercice Une loterie {Bac}
Pour jouer à une loterie, on coche $5$ numéros parmi $49$, puis un numéro « chance » parmi $10$.
1. Combien y a-t-il de grilles possibles ?
2. Un seul tirage désigne les $5$ bons numéros et le bon numéro chance. Quelle est la probabilité de tout trouver ? Écrire le résultat en notation scientifique, avec deux chiffres significatifs.
3. On ne s’intéresse qu’aux $5$ numéros. Calculer la probabilité, au millième :
   a. d’en trouver exactement $3$ ;
   b. de n’en trouver aucun ;
   c. d’en trouver au moins un.

::: corrige
1. $\dbinom{49}{5} \times 10 = 1\,906\,884 \times 10 = 19\,068\,840$
2. $\dfrac{1}{19\,068\,840} \approx 5{,}2 \times 10^{-8}$
3. a. On choisit $3$ bons numéros parmi $5$ et $2$ mauvais parmi $44$ : $\dbinom{5}{3} \times \dbinom{44}{2} = 10 \times 946 = 9\,460$. La probabilité est $\dfrac{9\,460}{1\,906\,884} \approx 0{,}005$.
   b. $\dbinom{44}{5} = 1\,086\,008$. La probabilité est $\dfrac{1\,086\,008}{1\,906\,884} \approx 0{,}570$.
   c. $1 - \dfrac{1\,086\,008}{1\,906\,884} \approx 0{,}430$
:::

#### Exercice La solidité d’un mot de passe
Un mot de passe est formé de $8$ caractères, choisis parmi les $26$ lettres minuscules et les $10$ chiffres.
1. Combien y a-t-il de mots de passe possibles ?
2. Combien ont $8$ caractères tous différents ?
3. Combien contiennent exactement un chiffre ?
4. Un ordinateur teste un milliard de mots de passe par seconde. Combien de temps lui faut-il, au maximum, pour trouver un mot de passe de $8$ caractères ? de $12$ caractères ? Arrondir à la minute, puis à l’année (on compte $365$ jours par an).

::: corrige
1. $36^8 = 2\,821\,109\,907\,456$, soit environ $2{,}8 \times 10^{12}$.
2. $36 \times 35 \times 34 \times 33 \times 32 \times 31 \times 30 \times 29 = 1\,220\,096\,908\,800$
3. On choisit la place du chiffre ($8$ façons), le chiffre ($10$ façons) et les $7$ lettres ($26^7$ façons) : $80 \times 26^7 = 642\,544\,814\,080$.
4. $\dfrac{36^8}{10^9} \approx 2\,821$ secondes, soit environ $47$ minutes. $\dfrac{36^{12}}{10^9} \approx 4{,}738 \times 10^9$ secondes. Une année compte $365 \times 24 \times 3\,600 = 31\,536\,000$ secondes : il faut environ $150$ ans.
:::

#### Exercice Programmer le triangle de Pascal {Algorithmique}
1. Écrire la ligne $n = 6$ du triangle de Pascal, à partir de la ligne $n = 5$ : $1$, $5$, $10$, $10$, $5$, $1$.
2. Compléter cette fonction. Elle reçoit la liste des nombres d’une ligne et renvoie la ligne suivante.

```
def ligne_suivante(L):
    M = [1]
    for i in range(len(L) - 1):
        M.append(...)
    M.append(1)
    return M
```

3. Écrire une fonction `pascal(n)` qui renvoie la ligne $n$, en partant de `[1]`.
4. Quel nombre renvoie `sum(pascal(10))` ? Justifier.

::: corrige
1. $1$, $6$, $15$, $20$, $15$, $6$, $1$
2. Chaque nombre est la somme de deux nombres voisins de la ligne précédente.

```
def ligne_suivante(L):
    M = [1]
    for i in range(len(L) - 1):
        M.append(L[i] + L[i + 1])
    M.append(1)
    return M
```

3. Par exemple :

```
def pascal(n):
    L = [1]
    for i in range(n):
        L = ligne_suivante(L)
    return L
```

4. La somme de la ligne $n = 10$ est $2^{10} = 1\,024$.
:::

#### Exercice Engendrer des parties {Algorithmique}
1. Que renvoie `paires(["A", "B", "C", "D"])` ? Combien y a-t-il d’éléments dans la liste obtenue ?

```
def paires(E):
    n = len(E)
    P = []
    for i in range(n):
        for j in range(i + 1, n):
            P.append([E[i], E[j]])
    return P
```

2. Pourquoi la boucle sur `j` commence-t-elle à `i + 1` ?
3. Combien d’éléments contient `paires(E)` quand `E` a $20$ éléments ?
4. Écrire une fonction `triplets(E)` qui renvoie la liste des parties de `E` à trois éléments.

::: corrige
1. Elle renvoie `[["A", "B"], ["A", "C"], ["A", "D"], ["B", "C"], ["B", "D"], ["C", "D"]]` : il y a $\dbinom{4}{2} = 6$ éléments.
2. On évite ainsi de prendre deux fois le même élément, et d’écrire la même paire dans les deux ordres.
3. $\dbinom{20}{2} = 190$
4. On ajoute une boucle :

```
def triplets(E):
    n = len(E)
    P = []
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                P.append([E[i], E[j], E[k]])
    return P
```
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. Calculer $\dbinom{11}{9}$ et $\dfrac{7!}{4! \times 3!}$, sans calculatrice.
2. Une classe compte $18$ filles et $14$ garçons. On choisit une délégation de $4$ élèves. Combien y a-t-il de délégations :
   a. en tout ?
   b. avec deux filles et deux garçons ?
   c. avec au moins une fille ?
3. Démontrer par le calcul la relation de Pascal : $\dbinom{n - 1}{k - 1} + \dbinom{n - 1}{k} = \dbinom{n}{k}$, pour $1 \leqslant k \leqslant n - 1$.
4. Résoudre $\dbinom{n}{2} = 3n$, où $n$ est un entier tel que $n \geqslant 2$.

::: corrige
1. $\dbinom{11}{9} = \dbinom{11}{2} = \dfrac{11 \times 10}{2} = 55$ et $\dfrac{7!}{4! \times 3!} = \dfrac{7 \times 6 \times 5}{6} = 35$.
2. a. $\dbinom{32}{4} = 35\,960$
   b. $\dbinom{18}{2} \times \dbinom{14}{2} = 153 \times 91 = 13\,923$
   c. Sans aucune fille : $\dbinom{14}{4} = 1\,001$. Donc $35\,960 - 1\,001 = 34\,959$.
3. Voir la démonstration du cours, partie 5.
4. $\dfrac{n(n - 1)}{2} = 3n$. Comme $n \neq 0$, on divise par $n$ : $\dfrac{n - 1}{2} = 3$, soit $n = 7$.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. Une plaque d’immatriculation est formée de $2$ lettres, puis de $3$ chiffres, puis de $2$ lettres. On suppose que l’on peut utiliser les $26$ lettres et les $10$ chiffres.
   a. Combien y a-t-il de plaques possibles ?
   b. Combien ont leurs $4$ lettres différentes et leurs $3$ chiffres différents ?
2. Énoncer et démontrer la formule qui donne $\dbinom{n}{0} + \dbinom{n}{1} + \dots + \dbinom{n}{n}$.
3. $E = \{1 \,;\, 2 \,;\, \dots \,;\, 8\}$. Combien $E$ a-t-il de parties ? de parties à $3$ éléments ? de parties qui contiennent $1$ ? de parties à $3$ éléments qui contiennent $1$ ?
4. Un QCM comporte $10$ questions. Pour chacune, on choisit une réponse parmi $4$, et une seule est juste. Combien y a-t-il de façons de répondre au QCM ? Combien donnent exactement $8$ réponses justes ?

::: corrige
1. a. $26^2 \times 10^3 \times 26^2 = 456\,976\,000$
   b. $(26 \times 25 \times 24 \times 23) \times (10 \times 9 \times 8) = 358\,800 \times 720 = 258\,336\,000$
2. La somme vaut $2^n$. Voir la démonstration du cours, partie 5.
3. $2^8 = 256$ parties. $\dbinom{8}{3} = 56$ parties à $3$ éléments. Pour une partie qui contient $1$, on choisit une partie des $7$ autres éléments : $2^7 = 128$. À $3$ éléments : $\dbinom{7}{2} = 21$.
4. $4^{10} = 1\,048\,576$ façons. On choisit les $8$ questions justes, puis une des $3$ réponses fausses pour les deux autres : $\dbinom{10}{8} \times 3^2 = 45 \times 9 = 405$.
:::

#### Exercice Défi : des coupes de glace {Approfondissement}
Un glacier propose $5$ parfums. Une coupe contient $3$ boules, et on peut prendre plusieurs fois le même parfum. L’ordre des boules ne compte pas.
1. Compter les coupes à trois parfums différents, celles qui ont exactement deux parfums, puis celles à un seul parfum. Combien y a-t-il de coupes en tout ?
2. On code une coupe par $3$ étoiles, qui représentent les boules, et $4$ barres, qui séparent les $5$ parfums. Par exemple, ★ | | ★★ | | représente une boule du parfum 1 et deux du parfum 3.
   a. Quelle coupe est codée par | ★ | ★ | | ★ ?
   b. Expliquer pourquoi il y a $\dbinom{7}{3}$ coupes.
3. Combien y a-t-il de coupes de $4$ boules avec $6$ parfums ?
4. Généraliser à $k$ boules et $n$ parfums.

::: corrige
1. Trois parfums : $\dbinom{5}{3} = 10$. Deux parfums : on choisit celui qui est pris deux fois, puis l’autre, soit $5 \times 4 = 20$. Un parfum : $5$. En tout : $35$ coupes.
2. a. Une boule du parfum 2, une du parfum 3 et une du parfum 5.
   b. Un code est une suite de $7$ symboles, dont $3$ étoiles. On choisit la place des étoiles : $\dbinom{7}{3} = 35$. À chaque code correspond une seule coupe, et réciproquement.
3. $4$ étoiles et $5$ barres : $\dbinom{9}{4} = 126$.
4. $k$ étoiles et $n - 1$ barres : $\dbinom{n + k - 1}{k}$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Factorielles et combinaisons
Calculer sans calculatrice.
1. $\dbinom{7}{0}$
2. $\dbinom{8}{1} + \dbinom{8}{2}$
3. $\dfrac{12!}{3! \times 9!}$
4. $\dbinom{6}{3} + \dbinom{6}{4}$
5. $\dbinom{4}{3}$
6. $\dbinom{10}{1} + \dbinom{10}{2}$
7. $\dbinom{10}{3} + \dbinom{10}{4}$
8. $\dbinom{9}{8}$
9. $\dfrac{9!}{2! \times 7!}$
10. $\dfrac{33!}{32!}$
11. $\dbinom{9}{2} + \dbinom{9}{3}$
12. $\dbinom{8}{2}$

::: corrige
1. $1$
2. $\dbinom{9}{2} = 36$
3. $\dbinom{12}{3} = 220$
4. $\dbinom{7}{4} = 35$
5. $4$
6. $\dbinom{11}{2} = 55$
7. $\dbinom{11}{4} = 330$
8. $\dbinom{9}{1} = 9$
9. $\dbinom{9}{2} = 36$
10. $33$
11. $\dbinom{10}{3} = 120$
12. $28$
:::

#### Exercice Choisir le bon modèle
Dénombrer.
1. Combien de parties un ensemble de 5 éléments a-t-il ?
2. On tire successivement et sans remise 3 boules dans une urne de 7 boules numérotées. Combien y a-t-il de tirages ?
3. De combien de façons peut-on ranger 4 livres différents sur une étagère ?
4. Une classe de 16 élèves élit un délégué et un suppléant. Combien y a-t-il de résultats possibles ?
5. On tire successivement et sans remise 2 boules dans une urne de 7 boules numérotées. Combien y a-t-il de tirages ?
6. De combien de façons peut-on ranger 5 livres différents sur une étagère ?
7. On choisit 2 élèves dans une classe de 24 pour distribuer des documents. Combien y a-t-il de choix ?
8. De combien de façons peut-on ranger 6 livres différents sur une étagère ?
9. On tire successivement et avec remise 4 boules dans une urne de 12 boules numérotées. Combien y a-t-il de tirages ?
10. Combien de parties un ensemble de 7 éléments a-t-il ?

::: corrige
1. $2^5 = 32$
2. $7 \times 6 \times 5 = 210$
3. $4! = 24$
4. $16 \times 15 = 240$
5. $7 \times 6 = 42$
6. $5! = 120$
7. $\dbinom{24}{2} = 276$
8. $6! = 720$
9. $12^4 = 20\,736$
10. $2^7 = 128$
:::
