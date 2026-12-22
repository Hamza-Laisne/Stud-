---
titre: Suites arithmétiques
niveau: 1re spécialité
matiere: maths
numero: 2
objectifs: Reconnaître une suite arithmétique | Calculer un terme de rang quelconque | Calculer une somme de termes | Modéliser une évolution à accroissement constant
---

## Le cours

### 1. Reconnaître une suite arithmétique

::: def
Une suite $(u_n)$ est **arithmétique** s’il existe un réel $r$ tel que, pour tout entier naturel $n$, $u_{n+1} = u_n + r$.

Le nombre $r$ est la **raison** de la suite.
:::

On passe d’un terme au suivant en ajoutant toujours le même nombre.

::: exemple
- $4$, $7$, $10$, $13$, $16$… : suite arithmétique de premier terme $4$ et de raison $3$.
- $20$, $15$, $10$, $5$, $0$… : suite arithmétique de premier terme $20$ et de raison $-5$.
:::

::: methode Démontrer qu’une suite est arithmétique, ou ne l’est pas
- **Pour démontrer qu’elle l’est**, on calcule $u_{n+1} - u_n$ pour un entier $n$ quelconque. Si on trouve un nombre qui ne dépend pas de $n$, la suite est arithmétique et ce nombre est la raison.
- **Pour démontrer qu’elle ne l’est pas**, il suffit de trouver deux différences qui ne sont pas égales, par exemple $u_1 - u_0 \neq u_2 - u_1$.

Exemple : $u_n = 7 - 2n$. On a $u_{n+1} - u_n = 7 - 2(n+1) - (7 - 2n) = -2$. La suite est arithmétique de raison $-2$.
:::

::: attention
Vérifier que $u_1 - u_0 = u_2 - u_1$ ne suffit pas pour démontrer qu’une suite est arithmétique. Il faut le démontrer pour **tout** entier naturel $n$.
:::

### 2. Terme général

::: prop
Si $(u_n)$ est arithmétique de raison $r$, alors, pour tout entier naturel $n$ :
$$u_n = u_0 + nr$$
Plus généralement, pour tous entiers naturels $n$ et $p$ :
$$u_n = u_p + (n - p)r$$
En particulier, $u_n = u_1 + (n - 1)r$.
:::

::: exemple Démonstration
On écrit les relations de récurrence, du rang $1$ au rang $n$ :

$u_1 - u_0 = r$, puis $u_2 - u_1 = r$, …, puis $u_n - u_{n-1} = r$.

On additionne ces $n$ égalités. À gauche, tous les termes se simplifient sauf $u_n$ et $u_0$. À droite, on obtient $n$ fois $r$. Donc $u_n - u_0 = nr$, c’est-à-dire $u_n = u_0 + nr$.

Pour la deuxième formule : $u_n - u_p = (u_0 + nr) - (u_0 + pr) = (n - p)r$.
:::

::: exemple
$(u_n)$ est arithmétique avec $u_3 = 11$ et $u_8 = 31$.
- $u_8 - u_3 = (8 - 3)r$, donc $20 = 5r$ et $r = 4$.
- $u_0 = u_3 - 3r = 11 - 12 = -1$.
- Pour tout entier naturel $n$, $u_n = -1 + 4n$.
:::

### 3. Variation et représentation graphique

::: prop
$(u_n)$ est une suite arithmétique de raison $r$.
- Si $r > 0$, la suite est strictement croissante. Elle semble avoir pour limite $+\infty$.
- Si $r < 0$, la suite est strictement décroissante. Elle semble avoir pour limite $-\infty$.
- Si $r = 0$, la suite est constante.
:::

::: prop Lien avec les fonctions affines
$u_n = u_0 + nr$, donc $u_n = f(n)$ où $f$ est la fonction affine définie par $f(x) = rx + u_0$. Les points qui représentent la suite sont **alignés** sur la droite de coefficient directeur $r$ et d’ordonnée à l’origine $u_0$.
:::

::: exemple
La suite définie par $u_n = 1 + 1{,}5n$ et la droite d’équation $y = 1{,}5x + 1$.

<figure class="fig"><svg viewBox="0 0 212 216" width="212" height="216" font-family="Inter"><line x1="38.0" y1="12.0" x2="38.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="64.0" y1="12.0" x2="64.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="90.0" y1="12.0" x2="90.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="116.0" y1="12.0" x2="116.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="142.0" y1="12.0" x2="142.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="168.0" y1="12.0" x2="168.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="194.0" y1="12.0" x2="194.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="192.0" x2="194.0" y2="192.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="172.0" x2="194.0" y2="172.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="152.0" x2="194.0" y2="152.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="132.0" x2="194.0" y2="132.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="112.0" x2="194.0" y2="112.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="92.0" x2="194.0" y2="92.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="72.0" x2="194.0" y2="72.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="52.0" x2="194.0" y2="52.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="32.0" x2="194.0" y2="32.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="194.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="192.0" x2="203.0" y2="192.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="192.0" x2="38.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M198.0 188.0L204.0 192.0L198.0 196.0M34.0 8.0L38.0 2.0L42.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><line x1="38.0" y1="172.0" x2="176.6" y2="12.0" stroke="#2F5BFF" stroke-width="1.6" stroke-dasharray="5 4"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="206.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="64.0" y="206.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="90.0" y="206.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="116.0" y="206.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="142.0" y="206.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="168.0" y="206.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="194.0" y="206.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="176.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="156.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="136.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="116.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="96.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="76.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="56.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">7</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="36.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">8</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">9</text><circle cx="38.0" cy="172.0" r="3.4" fill="#0A0F1F"/><circle cx="64.0" cy="142.0" r="3.4" fill="#0A0F1F"/><circle cx="90.0" cy="112.0" r="3.4" fill="#0A0F1F"/><circle cx="116.0" cy="82.0" r="3.4" fill="#0A0F1F"/><circle cx="142.0" cy="52.0" r="3.4" fill="#0A0F1F"/><circle cx="168.0" cy="22.0" r="3.4" fill="#0A0F1F"/></svg></figure>

:::

::: astuce
Un phénomène qui augmente ou diminue **de la même quantité** à chaque étape se modélise par une suite arithmétique : on parle de croissance ou de décroissance **linéaire**.
:::

### 4. Somme de termes consécutifs

::: thm
Pour tout entier $n \geqslant 1$ :
$$1 + 2 + 3 + \dots + n = \frac{n(n+1)}{2}$$
:::

::: exemple Démonstration
On note $S$ cette somme. On l’écrit deux fois, dans un sens puis dans l’autre :

$S = 1 + 2 + 3 + \dots + (n - 1) + n$

$S = n + (n - 1) + (n - 2) + \dots + 2 + 1$

On additionne colonne par colonne. Chaque colonne donne $n + 1$ et il y a $n$ colonnes, donc $2S = n(n+1)$, puis $S = \dfrac{n(n+1)}{2}$.
:::

::: prop Somme de termes d’une suite arithmétique
$$\text{Somme} = \text{nombre de termes} \times \frac{\text{premier terme} + \text{dernier terme}}{2}$$
En particulier, $u_0 + u_1 + \dots + u_n = (n + 1) \times \dfrac{u_0 + u_n}{2}$.
:::

::: attention Compter les termes
De $u_p$ à $u_n$, il y a $n - p + 1$ termes. De $u_0$ à $u_{20}$, il y a donc $21$ termes, pas $20$.
:::

::: exemple
Calculons $S = 5 + 8 + 11 + \dots + 62$.

C’est une somme de termes d’une suite arithmétique de premier terme $u_0 = 5$ et de raison $3$. On cherche le rang de $62$ : $5 + 3n = 62$ donne $n = 19$. Il y a donc $20$ termes.

$S = 20 \times \dfrac{5 + 62}{2} = 10 \times 67 = 670$
:::

::: exemple Avec Python
Cette fonction renvoie la somme $u_0 + u_1 + \dots + u_n$ de la suite définie par $u_0 = 5$ et $u_{n+1} = u_n + 3$.
```
def somme(n):
    u = 5
    s = 5
    for k in range(n):
        u = u + 3
        s = s + u
    return s
```
:::

## Exercices

### Niveau 1 · Reconnaître et calculer

#### Exercice {Échauffement}
Ces nombres sont les premiers termes d’une suite arithmétique. Donner la raison et les deux termes suivants.
1. $2$ ; $9$ ; $16$ ; $23$
2. $15$ ; $11$ ; $7$ ; $3$
3. $1{,}5$ ; $2$ ; $2{,}5$ ; $3$
4. $\dfrac{1}{3}$ ; $1$ ; $\dfrac{5}{3}$ ; $\dfrac{7}{3}$

::: corrige
1. $r = 7$ ; termes suivants : $30$ et $37$.
2. $r = -4$ ; termes suivants : $-1$ et $-5$.
3. $r = 0{,}5$ ; termes suivants : $3{,}5$ et $4$.
4. $r = \dfrac{2}{3}$ ; termes suivants : $3$ et $\dfrac{11}{3}$.
:::

#### Exercice Arithmétique ou non ?
Dire si la suite est arithmétique. Justifier et donner la raison quand elle existe.
1. $u_n = 4n + 9$
2. $u_n = n^2 + 1$
3. $u_n = \dfrac{3 - n}{2}$
4. $u_0 = 5$ et $u_{n+1} = 2u_n - 5$

::: corrige
1. $u_{n+1} - u_n = 4(n+1) + 9 - 4n - 9 = 4$ : la suite est arithmétique de raison $4$.
2. $u_0 = 1$, $u_1 = 2$ et $u_2 = 5$. $u_1 - u_0 = 1$ et $u_2 - u_1 = 3$ : la suite n’est pas arithmétique.
3. $u_{n+1} - u_n = \dfrac{3 - (n+1) - (3 - n)}{2} = -\dfrac{1}{2}$ : la suite est arithmétique de raison $-\dfrac{1}{2}$.
4. $u_1 = 5$, puis $u_2 = 5$. Tous les termes valent $5$, car $2 \times 5 - 5 = 5$. La suite est constante : elle est arithmétique de raison $0$.
:::

#### Exercice Un terme de rang élevé {Échauffement}
$(u_n)$ est arithmétique de raison $r$. Exprimer $u_n$ en fonction de $n$, puis calculer $u_{50}$.
1. $u_0 = 3$ et $r = 2$
2. $u_0 = 100$ et $r = -4$
3. $u_1 = 7$ et $r = 5$
4. $u_{10} = 1$ et $r = \dfrac{1}{2}$

::: corrige
1. $u_n = 3 + 2n$ et $u_{50} = 103$.
2. $u_n = 100 - 4n$ et $u_{50} = -100$.
3. $u_n = 7 + 5(n - 1) = 2 + 5n$ et $u_{50} = 252$.
4. $u_n = 1 + \dfrac{1}{2}(n - 10) = \dfrac{n}{2} - 4$ et $u_{50} = 21$.
:::

#### Exercice Retrouver la raison
$(u_n)$ est arithmétique. Calculer la raison $r$ et le premier terme $u_0$.
1. $u_2 = 9$ et $u_6 = 25$
2. $u_5 = 4$ et $u_{15} = -26$
3. $u_4 = 3$ et $u_{10} = 6$

::: corrige
1. $4r = 25 - 9 = 16$, donc $r = 4$. $u_0 = 9 - 2 \times 4 = 1$.
2. $10r = -26 - 4 = -30$, donc $r = -3$. $u_0 = 4 - 5 \times (-3) = 19$.
3. $6r = 3$, donc $r = \dfrac{1}{2}$. $u_0 = 3 - 4 \times \dfrac{1}{2} = 1$.
:::

### Niveau 2 · Variation et représentation

#### Exercice Lire un graphique {Échauffement}
Voici la représentation graphique d’une suite arithmétique $(u_n)$.

<figure class="fig"><svg viewBox="0 0 238 212" width="238" height="212" font-family="Inter"><line x1="38.0" y1="12.0" x2="38.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="64.0" y1="12.0" x2="64.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="90.0" y1="12.0" x2="90.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="116.0" y1="12.0" x2="116.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="142.0" y1="12.0" x2="142.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="168.0" y1="12.0" x2="168.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="194.0" y1="12.0" x2="194.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="220.0" y1="12.0" x2="220.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="188.0" x2="220.0" y2="188.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="166.0" x2="220.0" y2="166.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="144.0" x2="220.0" y2="144.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="122.0" x2="220.0" y2="122.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="100.0" x2="220.0" y2="100.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="78.0" x2="220.0" y2="78.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="56.0" x2="220.0" y2="56.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="34.0" x2="220.0" y2="34.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="220.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="144.0" x2="229.0" y2="144.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="188.0" x2="38.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M224.0 140.0L230.0 144.0L224.0 148.0M34.0 8.0L38.0 2.0L42.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="158.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="64.0" y="158.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="90.0" y="158.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="116.0" y="158.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="142.0" y="158.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="168.0" y="158.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="194.0" y="158.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="220.0" y="158.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">7</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="192.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="170.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="126.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="104.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="82.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="60.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="38.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">6</text><circle cx="38.0" cy="34.0" r="3.4" fill="#0A0F1F"/><circle cx="64.0" cy="56.0" r="3.4" fill="#0A0F1F"/><circle cx="90.0" cy="78.0" r="3.4" fill="#0A0F1F"/><circle cx="116.0" cy="100.0" r="3.4" fill="#0A0F1F"/><circle cx="142.0" cy="122.0" r="3.4" fill="#0A0F1F"/><circle cx="168.0" cy="144.0" r="3.4" fill="#0A0F1F"/><circle cx="194.0" cy="166.0" r="3.4" fill="#0A0F1F"/></svg></figure>


1. Lire $u_0$ et la raison de la suite.
2. Exprimer $u_n$ en fonction de $n$.
3. Calculer $u_{40}$.
4. Quel est le sens de variation de la suite ?

::: corrige
1. $u_0 = 5$. Quand $n$ augmente de $1$, l’ordonnée diminue de $1$ : $r = -1$.
2. $u_n = 5 - n$
3. $u_{40} = 5 - 40 = -35$
4. La raison est négative : la suite est strictement décroissante.
:::

#### Exercice Dépasser une valeur
$(u_n)$ est la suite arithmétique de premier terme $u_0 = -40$ et de raison $3$.
1. Exprimer $u_n$ en fonction de $n$.
2. $200$ est-il un terme de la suite ? Et $201$ ?
3. À partir de quel rang a-t-on $u_n > 0$ ?

::: corrige
1. $u_n = -40 + 3n$
2. $-40 + 3n = 200$ équivaut à $3n = 240$, donc à $n = 80$ : $200$ est le terme $u_{80}$. $-40 + 3n = 201$ équivaut à $n = \dfrac{241}{3}$, qui n’est pas un entier : $201$ n’est pas un terme de la suite.
3. $-40 + 3n > 0$ équivaut à $n > \dfrac{40}{3}$, et $\dfrac{40}{3} \approx 13{,}3$. $u_n > 0$ à partir du rang $14$.
:::

#### Exercice Deux abonnements
Une salle de sport propose deux formules.
- Formule A : $60$ € d’inscription, puis $25$ € par mois.
- Formule B : pas d’inscription et $31$ € par mois.

On note $a_n$ et $b_n$ les prix totaux payés, en euros, au bout de $n$ mois.
1. Exprimer $a_n$ et $b_n$ en fonction de $n$.
2. Donner la nature de ces deux suites.
3. Au bout de combien de mois les deux formules coûtent-elles le même prix ?
4. Quelle formule choisir pour s’inscrire un an ?

::: corrige
1. $a_n = 60 + 25n$ et $b_n = 31n$.
2. $(a_n)$ est arithmétique de premier terme $60$ et de raison $25$. $(b_n)$ est arithmétique de premier terme $0$ et de raison $31$.
3. $60 + 25n = 31n$ équivaut à $6n = 60$, donc à $n = 10$. Les prix sont égaux au bout de $10$ mois.
4. $a_{12} = 60 + 300 = 360$ et $b_{12} = 372$. Pour un an, la formule A est moins chère.
:::

### Niveau 3 · Sommes

#### Exercice {Échauffement}
Calculer sans calculatrice.
1. $1 + 2 + 3 + \dots + 50$
2. $1 + 2 + 3 + \dots + 200$
3. $51 + 52 + \dots + 100$
4. $2 + 4 + 6 + \dots + 100$

::: corrige
1. $\dfrac{50 \times 51}{2} = 25 \times 51 = 1\,275$
2. $\dfrac{200 \times 201}{2} = 100 \times 201 = 20\,100$
3. $1 + 2 + \dots + 100 = \dfrac{100 \times 101}{2} = 5\,050$. On enlève la somme de $1$ à $50$ : $5\,050 - 1\,275 = 3\,775$.
4. $2 \times (1 + 2 + \dots + 50) = 2 \times 1\,275 = 2\,550$
:::

#### Exercice Compter les termes
Pour chaque somme de termes d’une suite arithmétique, trouver le nombre de termes, puis calculer la somme.
1. $S = 3 + 7 + 11 + \dots + 79$
2. $T = 100 + 95 + 90 + \dots + 5$
3. $U = u_5 + u_6 + \dots + u_{24}$, où $u_n = 2n + 1$

::: corrige
1. La raison est $4$. $3 + 4n = 79$ donne $n = 19$ : il y a $20$ termes. $S = 20 \times \dfrac{3 + 79}{2} = 10 \times 82 = 820$.
2. La raison est $-5$. $100 - 5n = 5$ donne $n = 19$ : il y a $20$ termes. $T = 20 \times \dfrac{100 + 5}{2} = 10 \times 105 = 1\,050$.
3. Il y a $24 - 5 + 1 = 20$ termes. $u_5 = 11$ et $u_{24} = 49$, donc $U = 20 \times \dfrac{11 + 49}{2} = 600$.
:::

#### Exercice Somme des nombres impairs
1. Calculer $1 + 3$, puis $1 + 3 + 5$, puis $1 + 3 + 5 + 7$. Que remarque-t-on ?
2. Le $n$-ième nombre impair est $2n - 1$. Démontrer que la somme des $n$ premiers nombres impairs est $n^2$.
3. Calculer $1 + 3 + 5 + \dots + 99$.

::: corrige
1. On trouve $4$, $9$ et $16$ : ce sont des carrés.
2. C’est une somme de $n$ termes d’une suite arithmétique de raison $2$. Le premier terme est $1$ et le dernier est $2n - 1$ : $n \times \dfrac{1 + 2n - 1}{2} = n \times \dfrac{2n}{2} = n^2$.
3. $99 = 2 \times 50 - 1$ : c’est la somme des $50$ premiers nombres impairs, donc $50^2 = 2\,500$.
:::

#### Exercice Écrire une somme avec Python {Algorithmique}
On considère la fonction suivante.
```
def mystere(n):
    u = 10
    s = 10
    for k in range(n):
        u = u - 2
        s = s + u
    return s
```
1. Quelles sont les valeurs de `u` et de `s` après chaque tour de boucle, pour $n = 3$ ? Que renvoie `mystere(3)` ?
2. Que calcule cette fonction ?
3. Sans programme, calculer le nombre renvoyé par `mystere(20)`.

::: corrige
1. Tour 1 : $u = 8$ et $s = 18$. Tour 2 : $u = 6$ et $s = 24$. Tour 3 : $u = 4$ et $s = 28$. `mystere(3)` renvoie $28$.
2. Elle calcule la somme $u_0 + u_1 + \dots + u_n$ de la suite arithmétique de premier terme $u_0 = 10$ et de raison $-2$.
3. $u_{20} = 10 - 2 \times 20 = -30$. Il y a $21$ termes : $21 \times \dfrac{10 + (-30)}{2} = 21 \times (-10) = -210$.
:::

### Niveau 4 · Problèmes

#### Exercice Le théâtre
Un théâtre a $25$ rangées de fauteuils. La première rangée compte $18$ fauteuils et chaque rangée a $2$ fauteuils de plus que la précédente. On note $u_n$ le nombre de fauteuils de la rangée $n$, avec $u_1 = 18$.
1. Exprimer $u_n$ en fonction de $n$.
2. Combien y a-t-il de fauteuils dans la dernière rangée ?
3. Combien y a-t-il de fauteuils dans le théâtre ?

::: corrige
1. $u_n = 18 + 2(n - 1) = 16 + 2n$
2. $u_{25} = 16 + 50 = 66$ fauteuils.
3. $u_1 + \dots + u_{25} = 25 \times \dfrac{18 + 66}{2} = 25 \times 42 = 1\,050$ fauteuils.
:::

#### Exercice Se préparer à une course
Inès s’entraîne chaque semaine. La première semaine, elle court $12$ km. Ensuite, elle augmente la distance de $1{,}5$ km par semaine. On note $d_n$ la distance parcourue pendant la semaine $n$, en kilomètres.
1. Donner $d_1$, puis exprimer $d_n$ en fonction de $n$.
2. Pendant quelle semaine court-elle $30$ km ?
3. Quelle distance totale a-t-elle parcourue à la fin de cette semaine-là ?

::: corrige
1. $d_1 = 12$ et $d_n = 12 + 1{,}5(n - 1) = 10{,}5 + 1{,}5n$.
2. $10{,}5 + 1{,}5n = 30$ équivaut à $1{,}5n = 19{,}5$, donc à $n = 13$. C’est la semaine $13$.
3. $13 \times \dfrac{12 + 30}{2} = 13 \times 21 = 273$ km.
:::

#### Exercice Une suite auxiliaire {Bac}
$(u_n)$ est définie par $u_0 = 1$ et, pour tout entier naturel $n$, $u_{n+1} = \dfrac{u_n}{1 + 2u_n}$. On admet que $u_n > 0$ pour tout entier naturel $n$. On pose $v_n = \dfrac{1}{u_n}$.
1. Calculer $u_1$ et $u_2$, puis $v_0$, $v_1$ et $v_2$.
2. La suite $(u_n)$ est-elle arithmétique ?
3. Démontrer que $(v_n)$ est arithmétique de raison $2$.
4. Exprimer $v_n$, puis $u_n$, en fonction de $n$.
5. Quelle limite peut-on conjecturer pour la suite $(u_n)$ ?

::: corrige
1. $u_1 = \dfrac{1}{3}$ et $u_2 = \dfrac{1}{3} \div \left(1 + \dfrac{2}{3}\right) = \dfrac{1}{3} \times \dfrac{3}{5} = \dfrac{1}{5}$. Donc $v_0 = 1$, $v_1 = 3$ et $v_2 = 5$.
2. $u_1 - u_0 = -\dfrac{2}{3}$ et $u_2 - u_1 = \dfrac{1}{5} - \dfrac{1}{3} = -\dfrac{2}{15}$ : la suite $(u_n)$ n’est pas arithmétique.
3. $v_{n+1} = \dfrac{1}{u_{n+1}} = \dfrac{1 + 2u_n}{u_n} = \dfrac{1}{u_n} + 2 = v_n + 2$. La suite $(v_n)$ est arithmétique de raison $2$.
4. $v_n = 1 + 2n$, donc $u_n = \dfrac{1}{1 + 2n}$.
5. $u_{1\,000} = \dfrac{1}{2\,001}$ : les termes sont de plus en plus proches de $0$. La suite semble avoir pour limite $0$.
:::

#### Exercice Une somme à atteindre
On empile des boîtes : $1$ boîte tout en haut, $2$ boîtes sur la rangée du dessous, puis $3$, et ainsi de suite.
1. Combien de boîtes faut-il pour faire $15$ rangées ?
2. On dispose de $200$ boîtes. Combien de rangées complètes peut-on faire au maximum ? Combien reste-t-il de boîtes ?

::: corrige
1. $1 + 2 + \dots + 15 = \dfrac{15 \times 16}{2} = 120$ boîtes.
2. On cherche le plus grand entier $n$ tel que $\dfrac{n(n+1)}{2} \leqslant 200$. Pour $n = 19$ : $\dfrac{19 \times 20}{2} = 190$. Pour $n = 20$ : $\dfrac{20 \times 21}{2} = 210$. On peut faire $19$ rangées et il reste $10$ boîtes.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. $(u_n)$ est arithmétique avec $u_4 = 10$ et $u_9 = 25$. Calculer sa raison et son premier terme $u_0$. Exprimer $u_n$ en fonction de $n$.
2. La suite définie par $v_n = n^2 - n$ est-elle arithmétique ? Justifier.
3. Calculer $S = 4 + 9 + 14 + \dots + 104$.
4. Une usine produit $800$ objets la première semaine. Elle augmente ensuite sa production de $40$ objets chaque semaine. Pendant quelle semaine produit-elle $1\,200$ objets ? Combien d’objets a-t-elle fabriqués au total à la fin de cette semaine-là ?

::: corrige
1. $5r = 25 - 10 = 15$, donc $r = 3$. $u_0 = 10 - 4 \times 3 = -2$. Pour tout entier naturel $n$, $u_n = -2 + 3n$.
2. $v_0 = 0$, $v_1 = 0$ et $v_2 = 2$. $v_1 - v_0 = 0$ et $v_2 - v_1 = 2$ : la suite n’est pas arithmétique.
3. La raison est $5$. $4 + 5n = 104$ donne $n = 20$ : il y a $21$ termes. $S = 21 \times \dfrac{4 + 104}{2} = 21 \times 54 = 1\,134$.
4. Pendant la semaine $n$, elle produit $p_n = 800 + 40(n - 1)$ objets. $800 + 40(n - 1) = 1\,200$ équivaut à $n - 1 = 10$, donc à $n = 11$. C’est la semaine $11$. Au total : $11 \times \dfrac{800 + 1\,200}{2} = 11\,000$ objets.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. $(u_n)$ est définie pour tout entier naturel $n$ par $u_n = 12 - 0{,}5n$. Démontrer qu’elle est arithmétique, puis donner sa raison et son sens de variation.
2. À partir de quel rang a-t-on $u_n < -10$ ?
3. Calculer $u_0 + u_1 + \dots + u_{40}$.
4. Démontrer que, pour tout entier $n \geqslant 1$, $1 + 2 + \dots + n = \dfrac{n(n+1)}{2}$.
5. Écrire une fonction Python `somme(n)` qui renvoie $1 + 2 + \dots + n$ sans utiliser cette formule.

::: corrige
1. $u_{n+1} - u_n = 12 - 0{,}5(n+1) - 12 + 0{,}5n = -0{,}5$. Ce nombre ne dépend pas de $n$ : la suite est arithmétique de raison $-0{,}5$. La raison est négative : la suite est strictement décroissante.
2. $12 - 0{,}5n < -10$ équivaut à $-0{,}5n < -22$, donc à $n > 44$. C’est à partir du rang $45$.
3. Il y a $41$ termes, $u_0 = 12$ et $u_{40} = -8$ : $41 \times \dfrac{12 + (-8)}{2} = 41 \times 2 = 82$.
4. Voir le cours : on écrit la somme dans les deux sens et on additionne. On obtient $2S = n(n+1)$.
5. Par exemple :
```
def somme(n):
    s = 0
    for k in range(1, n + 1):
        s = s + k
    return s
```
:::

#### Exercice Défi : la somme des carrés {Approfondissement}
On veut calculer $C_n = 1^2 + 2^2 + 3^2 + \dots + n^2$ pour $n \geqslant 1$.
1. Vérifier que, pour tout entier $k$, $(k+1)^3 - k^3 = 3k^2 + 3k + 1$.
2. On écrit cette égalité pour $k = 1$, puis $k = 2$, et ainsi de suite jusqu’à $k = n$, et on additionne toutes les égalités. Montrer que $(n+1)^3 - 1 = 3C_n + 3 \times \dfrac{n(n+1)}{2} + n$.
3. En déduire que $C_n = \dfrac{n(n+1)(2n+1)}{6}$.
4. Calculer $1^2 + 2^2 + \dots + 20^2$.

::: corrige
1. $(k+1)^3 = (k+1)(k^2 + 2k + 1) = k^3 + 3k^2 + 3k + 1$. On enlève $k^3$.
2. À gauche, tout se simplifie sauf $(n+1)^3$ et $-1^3$. À droite, on obtient $3(1^2 + \dots + n^2) + 3(1 + \dots + n) + n$, soit $3C_n + 3 \times \dfrac{n(n+1)}{2} + n$.
3. $3C_n = (n+1)^3 - (n+1) - \dfrac{3n(n+1)}{2} = (n+1)\left[(n+1)^2 - 1 - \dfrac{3n}{2}\right]$.

   Or $(n+1)^2 - 1 - \dfrac{3n}{2} = n^2 + 2n - \dfrac{3n}{2} = \dfrac{2n^2 + n}{2} = \dfrac{n(2n+1)}{2}$. Donc $3C_n = \dfrac{n(n+1)(2n+1)}{2}$, puis on divise par $3$.
4. $\dfrac{20 \times 21 \times 41}{6} = \dfrac{17\,220}{6} = 2\,870$
:::

### Niveau 5 · Entraînement intensif

#### Exercice Terme général
La suite $(u_n)$ est arithmétique de raison $r$. Exprimer $u_n$ en fonction de $n$.
1. $u_{4} = 11$ et $r = 6$
2. $u_{5} = 17$ et $r = -4$
3. $u_{0} = -15$ et $r = 2$
4. $u_{0} = -6$ et $r = -2$
5. $u_{0} = 12$ et $r = 4$
6. $u_{0} = 6$ et $r = 8$
7. $u_{0} = 8$ et $r = -9$
8. $u_{0} = -8$ et $r = -9$

::: corrige
1. $u_n = -13 + 6n$
2. $u_n = 37 - 4n$
3. $u_n = -15 + 2n$
4. $u_n = -6 - 2n$
5. $u_n = 12 + 4n$
6. $u_n = 6 + 8n$
7. $u_n = 8 - 9n$
8. $u_n = -8 - 9n$
:::

#### Exercice Raison et premier terme
La suite $(u_n)$ est arithmétique. Calculer sa raison $r$ et son premier terme $u_0$.
1. $u_{2} = -6$ et $u_{7} = -41$
2. $u_{1} = -6$ et $u_{6} = -36$
3. $u_{6} = 41$ et $u_{8} = 49$
4. $u_{3} = -12$ et $u_{9} = -18$
5. $u_{1} = 27$ et $u_{3} = 43$
6. $u_{3} = -28$ et $u_{9} = -82$
7. $u_{6} = -45$ et $u_{10} = -69$
8. $u_{4} = -26$ et $u_{6} = -30$

::: corrige
1. $r = -7$ et $u_0 = 8$
2. $r = -6$ et $u_0 = 0$
3. $r = 4$ et $u_0 = 17$
4. $r = -1$ et $u_0 = -9$
5. $r = 8$ et $u_0 = 19$
6. $r = -9$ et $u_0 = -1$
7. $r = -6$ et $u_0 = -9$
8. $r = -2$ et $u_0 = -18$
:::

#### Exercice Sommes
Calculer ces sommes de termes consécutifs d’une suite arithmétique.
1. $10 + 13 + 16 + \dots + 37$
2. $19 + 25 + 31 + \dots + 163$
3. $13 + 10 + 7 + \dots + (-47)$
4. $5 + 10 + 15 + \dots + 100$
5. $15 + 17 + 19 + \dots + 45$
6. $20 + 18 + 16 + \dots + 2$
7. $4 + 7 + 10 + \dots + 91$
8. $14 + 16 + 18 + \dots + 92$

::: corrige
1. 10 termes : $10 \times \dfrac{10 + 37}{2} = 235$
2. 25 termes : $25 \times \dfrac{19 + 163}{2} = 2\,275$
3. 21 termes : $21 \times \dfrac{13 + (-47)}{2} = -357$
4. 20 termes : $20 \times \dfrac{5 + 100}{2} = 1\,050$
5. 16 termes : $16 \times \dfrac{15 + 45}{2} = 480$
6. 10 termes : $10 \times \dfrac{20 + 2}{2} = 110$
7. 30 termes : $30 \times \dfrac{4 + 91}{2} = 1\,425$
8. 40 termes : $40 \times \dfrac{14 + 92}{2} = 2\,120$
:::
