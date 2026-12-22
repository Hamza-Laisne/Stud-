---
titre: Calcul littéral
niveau: 5e
matiere: maths
numero: 7
objectifs: Produire une formule avec une lettre | Calculer une expression pour une valeur donnée | Développer, factoriser et réduire | Tester une égalité | Prouver une propriété ou trouver un contre-exemple
---

## Le cours

### 1. Pourquoi des lettres ?

::: def Expression littérale
Une **expression littérale** est un calcul dans lequel un ou plusieurs nombres sont remplacés par des **lettres**. La lettre peut prendre différentes valeurs.
:::

::: exemple
Un taxi demande $4$ € de prise en charge, puis $2$ € par kilomètre. Pour $5$ km, on paie $4 + 2 \times 5$ ; pour $12$ km, $4 + 2 \times 12$. Pour **n’importe quel** nombre de kilomètres $x$, on paie :
$$4 + 2 \times x.$$
Une seule formule remplace une infinité de calculs.
:::

::: prop Simplifier l’écriture
On peut supprimer le signe $\times$ devant une lettre ou devant une parenthèse :
- $2 \times x = 2x$ (on écrit le nombre **avant** la lettre) ;
- $a \times b = ab$ ;
- $3 \times (x + 1) = 3(x + 1)$ ;
- $1 \times x = x$ et $x \times x = x^2$.
:::

::: attention
On garde le signe $\times$ entre deux nombres : $2 \times 5$ ne s’écrit pas $25$ !
:::

::: formule Quelques expressions utiles
| En français | Avec une lettre |
|---|---|
| le double de $n$ | $2n$ |
| le triple de $n$ | $3n$ |
| la moitié de $n$ | $\dfrac{n}{2}$ |
| le carré de $n$ | $n^2$ |
| l’entier qui suit $n$ (successeur) | $n + 1$ |
| l’entier qui précède $n$ (prédécesseur) | $n - 1$ |
| le périmètre d’un carré de côté $c$ | $4c$ |
| l’aire d’un rectangle de longueur $L$ et de largeur $\ell$ | $L \times \ell$ |
:::

### 2. Calculer pour une valeur donnée

::: methode Remplacer la lettre par un nombre
1. On réécrit les signes $\times$ sous-entendus.
2. On remplace la lettre par sa valeur, **partout** où elle apparaît.
3. On calcule en respectant les priorités.
:::

::: exemple
Pour $x = 4$ :
$$\begin{aligned}
A &= 3x^2 + 2(x - 1) \\
&= 3 \times 4^2 + 2 \times (4 - 1) \\
&= 3 \times 16 + 2 \times 3 \\
&= 48 + 6 = 54
\end{aligned}$$
:::

### 3. Somme ou produit ?

::: methode
On cherche la **dernière opération** que l’on ferait si on connaissait la lettre.
- $5x + 3$ est une **somme** : ses termes sont $5x$ et $3$.
- $5(x + 3)$ est un **produit** : ses facteurs sont $5$ et $x + 3$.
:::

### 4. Développer et factoriser

::: prop Distributivité
Quels que soient les nombres $k$, $a$ et $b$ :
$$k(a + b) = ka + kb \qquad \text{et} \qquad k(a - b) = ka - kb.$$
- **Développer**, c’est transformer un produit en somme (ou en différence).
- **Factoriser**, c’est transformer une somme (ou une différence) en produit.
:::

<figure class="fig"><svg viewBox="0 0 330 130" width="330" height="130" font-family="Inter"><rect x="40" y="20" width="150" height="70" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8"/><rect x="190" y="20" width="90" height="70" fill="#FFF3D0" stroke="#0A0F1F" stroke-width="1.8"/><text x="115.0" y="60.0" fill="#2F5BFF" font-size="15" text-anchor="middle" font-weight="700">k × a</text><text x="235.0" y="60.0" fill="#8A5A00" font-size="15" text-anchor="middle" font-weight="700">k × b</text><text x="115.0" y="108.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">a</text><text x="235.0" y="108.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">b</text><text x="26.0" y="60.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">k</text></svg><figcaption>L’aire du grand rectangle est k(a + b) ; c’est aussi ka + kb.</figcaption></figure>

::: exemple
- Développer : $4(x + 7) = 4 \times x + 4 \times 7 = 4x + 28$.
- Développer : $3(5x - 2) = 3 \times 5x - 3 \times 2 = 15x - 6$.
- Factoriser : $6x + 18 = 6 \times x + 6 \times 3 = 6(x + 3)$.
:::

### 5. Réduire une expression

::: prop
**Réduire** une expression, c’est l’écrire avec le moins de termes possible. On regroupe les termes en $x$ d’un côté et les nombres seuls de l’autre :
$$7x + 5 + 2x - 3 = (7 + 2)x + 5 - 3 = 9x + 2.$$
:::

::: attention
On ne peut pas réduire $9x + 2$ : ce n’est **pas** $11x$. Par exemple, pour $x = 1$, on a $9x + 2 = 11$, mais pour $x = 2$, on a $9x + 2 = 20$ alors que $11x = 22$.
:::

### 6. Tester une égalité

::: methode
Une égalité avec une lettre peut être vraie pour certaines valeurs et fausse pour d’autres. Pour la tester :
1. on calcule le membre de **gauche** avec la valeur donnée ;
2. on calcule **séparément** le membre de **droite** ;
3. on compare les deux résultats.
:::

::: exemple L’égalité $3x + 4 = 5x - 2$ est-elle vraie pour $x = 3$ ?
- Membre de gauche : $3 \times 3 + 4 = 13$.
- Membre de droite : $5 \times 3 - 2 = 13$.

Les deux résultats sont égaux : l’égalité est vraie pour $x = 3$.
:::

### 7. Prouver ou réfuter

::: prop
- Pour montrer qu’une affirmation est **fausse**, un seul **contre-exemple** suffit.
- Pour montrer qu’une affirmation est **toujours vraie**, des exemples ne suffisent pas : on utilise une **lettre** qui représente n’importe quel nombre.
:::

::: exemple « La somme de deux entiers qui se suivent est toujours impaire. »
Notons $n$ le premier entier. Le suivant est $n + 1$. Leur somme est $n + n + 1 = 2n + 1$. Or $2n$ est pair, donc $2n + 1$ est impair. L’affirmation est **vraie** pour tous les entiers.
:::

## Exercices

### Niveau 1 · Écrire avec des lettres

#### Exercice {Échauffement}
Simplifier l’écriture.
1. $5 \times x$
2. $y \times 3$
3. $4 \times (a + 2)$
4. $x \times x$
5. $1 \times b + 0 \times c$
6. $2 \times 3 \times x$

::: corrige
1. $5x$
2. $3y$
3. $4(a + 2)$
4. $x^2$
5. $b$
6. $6x$
:::

#### Exercice Du français aux maths
On note $n$ un nombre. Écrire une expression pour :
1. la somme de $n$ et de $7$ ;
2. le double de $n$, augmenté de $5$ ;
3. le double de la somme de $n$ et de $5$ ;
4. le carré de $n$, diminué de $1$ ;
5. le quart de $n$.

::: corrige
1. $n + 7$
2. $2n + 5$
3. $2(n + 5)$
4. $n^2 - 1$
5. $\dfrac{n}{4}$
:::

#### Exercice Des formules
Écrire une formule.
1. Le prix de $x$ baguettes à $1{,}20$ € et d’une brioche à $5$ €.
2. Le périmètre d’un rectangle de longueur $8$ cm et de largeur $x$ cm.
3. L’âge de Lina dans $x$ ans, sachant qu’elle a $12$ ans aujourd’hui.
4. Le périmètre d’un triangle équilatéral de côté $c$.

::: corrige
1. $1{,}2x + 5$ (en €)
2. $2(8 + x)$, ou $16 + 2x$ (en cm)
3. $12 + x$
4. $3c$
:::

#### Exercice Les allumettes
On construit une rangée de carrés avec des allumettes. Un carré seul utilise $4$ allumettes ; chaque carré suivant partage un côté avec le précédent.

<figure class="fig"><svg viewBox="0 0 230 62" width="230" height="62" font-family="Inter"><line x1="15.0" y1="12.0" x2="175.0" y2="12.0" stroke="#0A0F1F" stroke-width="2.6"/><line x1="15.0" y1="52.0" x2="175.0" y2="52.0" stroke="#0A0F1F" stroke-width="2.6"/><line x1="15.0" y1="12.0" x2="15.0" y2="52.0" stroke="#0A0F1F" stroke-width="2.6"/><line x1="55.0" y1="12.0" x2="55.0" y2="52.0" stroke="#0A0F1F" stroke-width="2.6"/><line x1="95.0" y1="12.0" x2="95.0" y2="52.0" stroke="#0A0F1F" stroke-width="2.6"/><line x1="135.0" y1="12.0" x2="135.0" y2="52.0" stroke="#0A0F1F" stroke-width="2.6"/><line x1="175.0" y1="12.0" x2="175.0" y2="52.0" stroke="#0A0F1F" stroke-width="2.6"/><text x="200.0" y="36.0" fill="#0A0F1F" font-size="18" text-anchor="middle" font-weight="400">…</text></svg><figcaption>Une rangée de 4 carrés</figcaption></figure>

1. Combien d’allumettes faut-il pour $2$ carrés ? $3$ carrés ? $4$ carrés ?
2. Écrire une formule donnant le nombre d’allumettes pour $n$ carrés.
3. Combien d’allumettes faut-il pour $50$ carrés ?

::: corrige
1. $7$ ; $10$ ; $13$.
2. Il faut $1$ allumette pour commencer, puis $3$ par carré : $3n + 1$.
3. $3 \times 50 + 1 = 151$ allumettes.
:::

### Niveau 2 · Calculer une expression

#### Exercice {Échauffement}
Calculer chaque expression pour $x = 5$.
1. $3x + 2$
2. $4(x - 1)$
3. $x^2 + 10$
4. $2x^2$
5. $30 - 4x$

::: corrige
1. $3 \times 5 + 2 = 17$
2. $4 \times (5 - 1) = 4 \times 4 = 16$
3. $5^2 + 10 = 25 + 10 = 35$
4. $2 \times 5^2 = 2 \times 25 = 50$
5. $30 - 4 \times 5 = 30 - 20 = 10$
:::

#### Exercice Deux lettres
Calculer pour $a = 3$ et $b = 7$.
1. $2a + b$
2. $ab$
3. $a(b - a)$
4. $b^2 - a^2$

::: corrige
1. $2 \times 3 + 7 = 13$
2. $3 \times 7 = 21$
3. $3 \times (7 - 3) = 3 \times 4 = 12$
4. $7^2 - 3^2 = 49 - 9 = 40$
:::

#### Exercice Trouver l’erreur
Pour $x = 6$, Noé calcule : « $2x + 1 = 26 + 1 = 27$ ». Quelle erreur a-t-il faite ? Donner le bon résultat.

::: corrige
Il a collé le $2$ et le $6$. Or $2x$ signifie $2 \times x$ : $2 \times 6 + 1 = 12 + 1 = 13$.
:::

#### Exercice Somme ou produit ?
Pour chaque expression, dire si c’est une somme, une différence ou un produit.
1. $7x + 1$
2. $7(x + 1)$
3. $x^2 - 9$
4. $(x + 2) \times 5$
5. $3 + 2(x + 4)$

::: corrige
1. Une somme.
2. Un produit.
3. Une différence.
4. Un produit.
5. Une somme (les termes sont $3$ et $2(x + 4)$).
:::

### Niveau 3 · Développer, factoriser, réduire

#### Exercice {Échauffement}
Développer.
1. $5(x + 4)$
2. $2(3x + 7)$
3. $6(x - 2)$
4. $x(x + 3)$

::: corrige
1. $5x + 20$
2. $6x + 14$
3. $6x - 12$
4. $x^2 + 3x$
:::

#### Exercice Factoriser
Factoriser chaque expression.
1. $7x + 7 \times 5$
2. $4x + 12$
3. $10x - 25$
4. $9a + 9$

::: corrige
1. $7(x + 5)$
2. $4 \times x + 4 \times 3 = 4(x + 3)$
3. $5 \times 2x - 5 \times 5 = 5(2x - 5)$
4. $9 \times a + 9 \times 1 = 9(a + 1)$
:::

#### Exercice Réduire
Réduire si c’est possible.
1. $5x + 3x$
2. $8x - x$
3. $2x + 7 + 6x + 1$
4. $4x + 9$
5. $10 + 3{,}5x - 4 + 1{,}5x$

::: corrige
1. $8x$
2. $7x$ (car $x = 1x$)
3. $8x + 8$
4. On ne peut pas réduire.
5. $5x + 6$
:::

#### Exercice Développer puis réduire
Développer, puis réduire chaque expression.
1. $A = 3(x + 2) + 4x$
2. $B = 2(5x + 1) + 3(x - 4) + 15$

::: corrige
1. $A = 3x + 6 + 4x = 7x + 6$
2. $B = 10x + 2 + 3x - 12 + 15 = 13x + 5$
:::

#### Exercice Un rectangle, deux formules
Un rectangle a pour largeur $4$ cm et pour longueur $x + 6$ cm.
1. Exprimer son aire sous la forme d’un produit, puis développer.
2. Exprimer son périmètre, puis réduire.
3. Calculer l’aire et le périmètre pour $x = 3$.

::: corrige
1. Aire : $4(x + 6) = 4x + 24$ (en cm²).
2. Périmètre : $2(x + 6) + 2 \times 4 = 2x + 12 + 8 = 2x + 20$ (en cm).
3. Aire : $4 \times 3 + 24 = 36$ cm². Périmètre : $2 \times 3 + 20 = 26$ cm. (La longueur est $9$ cm : $4 \times 9 = 36$ et $2 \times (9 + 4) = 26$. ✓)
:::

### Niveau 4 · Tester, prouver

#### Exercice {Échauffement}
L’égalité $4x - 1 = 2x + 5$ est-elle vraie :
1. pour $x = 1$ ?
2. pour $x = 3$ ?

::: corrige
1. Gauche : $4 \times 1 - 1 = 3$ ; droite : $2 \times 1 + 5 = 7$. L’égalité est fausse pour $x = 1$.
2. Gauche : $4 \times 3 - 1 = 11$ ; droite : $2 \times 3 + 5 = 11$. L’égalité est vraie pour $x = 3$.
:::

#### Exercice Contre-exemples
Montrer que chaque affirmation est fausse à l’aide d’un contre-exemple.
1. « Pour tout nombre $x$, $2(x + 3) = 2x + 3$. »
2. « La somme de deux nombres premiers est toujours paire. »
3. « Pour tout nombre $x$, $x^2 = 2x$. »

::: corrige
1. Pour $x = 1$ : $2 \times (1 + 3) = 8$, mais $2 \times 1 + 3 = 5$.
2. $2$ et $3$ sont premiers, mais $2 + 3 = 5$ est impair.
3. Pour $x = 3$ : $3^2 = 9$, mais $2 \times 3 = 6$. (L’égalité est vraie pour $x = 0$ et $x = 2$, mais pas pour tous les nombres.)
:::

#### Exercice Trois entiers qui se suivent
1. Calculer la somme de trois entiers qui se suivent, pour trois exemples différents. Quelle conjecture peut-on faire ?
2. On note $n$ le nombre **du milieu**. Exprimer les deux autres en fonction de $n$.
3. Prouver la conjecture.

::: corrige
1. $4 + 5 + 6 = 15$ ; $10 + 11 + 12 = 33$ ; $1 + 2 + 3 = 6$. Il semble que la somme soit toujours un multiple de $3$.
2. Le précédent est $n - 1$, le suivant est $n + 1$.
3. $(n - 1) + n + (n + 1) = 3n$. Or $3n$ est un multiple de $3$, donc c’est vrai pour tous les entiers.
:::

#### Exercice Le tour de magie
Choisir un nombre ; lui ajouter $3$ ; multiplier par $2$ ; soustraire $6$.
1. Essayer avec $5$, puis avec $10$. Que remarque-t-on ?
2. Le prouver en notant $x$ le nombre choisi.

::: corrige
1. $5 \to 8 \to 16 \to 10$ ; $10 \to 13 \to 26 \to 20$. On obtient toujours le double du nombre choisi.
2. $2(x + 3) - 6 = 2x + 6 - 6 = 2x$ : c’est bien le double du nombre choisi.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Bilan {Contrôle}
1. Calculer $A = 5x - 2$ et $B = 3x^2 + 1$ pour $x = 4$.
2. Développer $C = 8(2x - 3)$ et factoriser $D = 14x + 21$.
3. Réduire $E = 9x + 4 - 2x + 6$.
4. L’égalité $x^2 + 6 = 5x$ est-elle vraie pour $x = 2$ ? pour $x = 4$ ?

::: corrige
1. $A = 5 \times 4 - 2 = 18$ ; $B = 3 \times 4^2 + 1 = 3 \times 16 + 1 = 49$.
2. $C = 16x - 24$ ; $D = 7 \times 2x + 7 \times 3 = 7(2x + 3)$.
3. $E = 7x + 10$.
4. Pour $x = 2$ : $2^2 + 6 = 10$ et $5 \times 2 = 10$, l’égalité est vraie. Pour $x = 4$ : $4^2 + 6 = 22$ et $5 \times 4 = 20$, elle est fausse.
:::

#### Exercice Deux programmes {Contrôle}
**Programme A** : choisir un nombre ; le multiplier par $4$ ; ajouter $8$.
**Programme B** : choisir un nombre ; lui ajouter $2$ ; multiplier par $4$.
1. Appliquer les deux programmes au nombre $3$, puis au nombre $10$.
2. Le résultat est-il toujours le même ? Le prouver.

::: corrige
1. Avec $3$ : A donne $3 \times 4 + 8 = 20$ ; B donne $(3 + 2) \times 4 = 20$. Avec $10$ : A donne $10 \times 4 + 8 = 48$ ; B donne $(10 + 2) \times 4 = 48$.
2. On note $x$ le nombre choisi. A donne $4x + 8$. B donne $4(x + 2) = 4x + 8$. Les deux programmes donnent toujours le même résultat.
:::

#### Exercice Défi
Un nombre à deux chiffres a pour chiffre des dizaines $a$ et pour chiffre des unités $b$. Il s’écrit donc $10a + b$. On échange ses deux chiffres.
1. Écrire le nouveau nombre en fonction de $a$ et $b$.
2. Prouver que la somme du nombre de départ et du nouveau nombre est toujours un multiple de $11$.

::: corrige
1. Le nouveau nombre est $10b + a$.
2. $10a + b + 10b + a = 11a + 11b = 11(a + b)$ : c’est un multiple de $11$. Exemple : $47 + 74 = 121 = 11 \times 11$.
:::

### Niveau 6 · Entraînement intensif

#### Exercice Remplacer par une valeur 1
Calculer chaque expression pour la valeur donnée :
1. $5x^2 \quad \text{pour } x = 3$
2. $8x + 1 \quad \text{pour } x = 4$
3. $4(x + 9) \quad \text{pour } x = 4$
4. $x^2 + 9 \quad \text{pour } x = 2$
5. $84 - 7x \quad \text{pour } x = 3$
6. $x^2 + 10 \quad \text{pour } x = 9$
7. $50 - 6x \quad \text{pour } x = 7$
8. $x^2 + 1 \quad \text{pour } x = 2$

::: corrige
1. $5 \times 3^2 = 45$
2. $8 \times 4 + 1 = 33$
3. $4 \times (4 + 9) = 52$
4. $2^2 + 9 = 13$
5. $84 - 7 \times 3 = 63$
6. $9^2 + 10 = 91$
7. $50 - 6 \times 7 = 8$
8. $2^2 + 1 = 5$
:::

#### Exercice Remplacer par une valeur 2
Calculer chaque expression pour la valeur donnée :
1. $9(x + 5) \quad \text{pour } x = 5$
2. $4(x + 11) \quad \text{pour } x = 4$
3. $7(10 - x) \quad \text{pour } x = 4$
4. $108 - 9x \quad \text{pour } x = 3$
5. $9x + 3 \quad \text{pour } x = 3$
6. $2x^2 + 3 \quad \text{pour } x = 5$
7. $5x + 7 \quad \text{pour } x = 3$
8. $60 - 5x \quad \text{pour } x = 4$

::: corrige
1. $9 \times (5 + 5) = 90$
2. $4 \times (4 + 11) = 60$
3. $7 \times (10 - 4) = 42$
4. $108 - 9 \times 3 = 81$
5. $9 \times 3 + 3 = 30$
6. $2 \times 5^2 + 3 = 53$
7. $5 \times 3 + 7 = 22$
8. $60 - 5 \times 4 = 40$
:::

#### Exercice Développer 1
Développer :
1. $5(3x - 5)$
2. $6(4x + 8)$
3. $4(4 - x)$
4. $7(3x + 7)$
5. $4(6 + x)$
6. $5(x + 9)$
7. $3(6 - x)$
8. $6(2x + 8)$
9. $8(x - 2)$
10. $3(2 + x)$

::: corrige
1. $15x - 25$
2. $24x + 48$
3. $16 - 4x$
4. $21x + 49$
5. $24 + 4x$
6. $5x + 45$
7. $18 - 3x$
8. $12x + 48$
9. $8x - 16$
10. $6 + 3x$
:::

#### Exercice Développer 2
Développer :
1. $3(x - 9)$
2. $7(4x + 3)$
3. $4(x + 4)$
4. $6(7 + x)$
5. $7(8 - 4x)$
6. $2(3x - 1)$
7. $4(2x - 9)$
8. $2(3x + 3)$
9. $3(5x - 6)$
10. $2(4x + 9)$

::: corrige
1. $3x - 27$
2. $28x + 21$
3. $4x + 16$
4. $42 + 6x$
5. $56 - 28x$
6. $6x - 2$
7. $8x - 36$
8. $6x + 6$
9. $15x - 18$
10. $8x + 18$
:::

#### Exercice Factoriser 1
Factoriser le plus possible :
1. $24x - 54$
2. $20x - 8$
3. $36x - 42$
4. $27x - 72$
5. $35x - 63$
6. $6x + 8$
7. $8x - 10$
8. $49x + 42$
9. $15x + 20$
10. $24x + 30$

::: corrige
1. $6(4x - 9)$
2. $4(5x - 2)$
3. $6(6x - 7)$
4. $9(3x - 8)$
5. $7(5x - 9)$
6. $2(3x + 4)$
7. $2(4x - 5)$
8. $7(7x + 6)$
9. $5(3x + 4)$
10. $6(4x + 5)$
:::

#### Exercice Factoriser 2
Factoriser le plus possible :
1. $8x - 28$
2. $10x + 15$
3. $45x - 18$
4. $49x - 7$
5. $30x + 36$
6. $14x + 2$
7. $12x + 6$
8. $6x - 3$
9. $18x + 81$
10. $2x + 16$

::: corrige
1. $4(2x - 7)$
2. $5(2x + 3)$
3. $9(5x - 2)$
4. $7(7x - 1)$
5. $6(5x + 6)$
6. $2(7x + 1)$
7. $6(2x + 1)$
8. $3(2x - 1)$
9. $9(2x + 9)$
10. $2(x + 8)$
:::

#### Exercice Réduire 1
Réduire :
1. $11x + 10 - 6x + 2$
2. $8x + 8 - 7x + 12$
3. $5x + 12 + 9x - 5$
4. $8x + 3 - 5x + 7$
5. $5x + 12 + 3x + 1$
6. $2x + 9 + 5x + 11$
7. $8x + 9 + 6x + 6$
8. $9x + 5 - 3x - 2$
9. $6x + 2 + 4x + 11$
10. $10x + 9 - 3x - 7$

::: corrige
1. $5x + 12$
2. $x + 20$
3. $14x + 7$
4. $3x + 10$
5. $8x + 13$
6. $7x + 20$
7. $14x + 15$
8. $6x + 3$
9. $10x + 13$
10. $7x + 2$
:::

#### Exercice Réduire 2
Réduire :
1. $8x + 9 + 8x - 6$
2. $4x + 9 + 2x + 12$
3. $4x + 9 + 5x - 1$
4. $2x + 13 + 5x - 5$
5. $4x + 6 - 2x - 5$
6. $9x + 7 + x + 4$
7. $9x + 8 + 4x + 10$
8. $7x + 11 - 2x - 7$
9. $4x + 4 + 7x + 11$
10. $7x + 7 - 3x - 4$

::: corrige
1. $16x + 3$
2. $6x + 21$
3. $9x + 8$
4. $7x + 8$
5. $2x + 1$
6. $10x + 11$
7. $13x + 18$
8. $5x + 4$
9. $11x + 15$
10. $4x + 3$
:::
