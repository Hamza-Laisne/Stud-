---
titre: Algorithmique et programmation
niveau: 4e
matiere: maths
numero: 22
objectifs: Utiliser des variables | Écrire une instruction conditionnelle « si … alors … sinon » | Utiliser des boucles | Comprendre, compléter et corriger un programme
---

## Le cours

### 1. Les variables

::: def
Une **variable** est une boîte qui porte un nom et qui contient une valeur. Cette valeur peut changer pendant le programme.
- **Mettre $x$ à** $5$ : la valeur de $x$ devient $5$. L’ancienne valeur est effacée.
- **Ajouter $3$ à $x$** : la valeur de $x$ augmente de $3$.
:::

::: exemple
<figure class="fig"><svg viewBox="0 0 343 180" width="343" height="180" font-family="Inter"><rect x="6" y="6" width="256" height="27" rx="11" fill="#FFBF00" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#0A0F1F" font-size="12.5" text-anchor="start" font-weight="600">quand le drapeau vert est cliqué</text><rect x="6" y="34" width="329" height="27" rx="4" fill="#5CB1D6" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">demander « Choisis un nombre » et attendre</text><rect x="6" y="62" width="153" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre x à réponse</text><rect x="6" y="90" width="139" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre x à x * 4</text><rect x="6" y="118" width="117" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="136.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">ajouter 7 à x</text><rect x="6" y="146" width="66" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="164.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire x</text></svg></figure>


Si l’on tape $5$ : $x$ vaut $5$, puis $5 \times 4 = 20$, puis $20 + 7 = 27$. Le lutin dit $27$. Pour un nombre $x$ quelconque, le programme affiche $4x + 7$.
:::

### 2. L’instruction conditionnelle

::: def
L’instruction **si … alors … sinon …** permet d’exécuter des blocs différents selon qu’une **condition** est vraie ou fausse.
:::

::: exemple
<figure class="fig"><svg viewBox="0 0 335 186" width="335" height="186" font-family="Inter"><rect x="6" y="6" width="321" height="27" rx="4" fill="#5CB1D6" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">demander « Quel âge as-tu ? » et attendre</text><path d="M6 38q0 -4 4 -4h167q4 0 4 4v20q0 4 -4 4h-157v28h157q4 0 4 4v8q0 4 -4 4h-167q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">si réponse &lt; 12 alors</text><rect x="20" y="62" width="219" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire « Tarif enfant : 5 € »</text><path d="M6 111q0 -4 4 -4h50q4 0 4 4v20q0 4 -4 4h-40v28h40q4 0 4 4v8q0 4 -4 4h-50q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="125.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">sinon</text><rect x="20" y="135" width="212" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="153.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire « Tarif plein : 8 € »</text></svg></figure>


Pour $10$ ans, le lutin dit « Tarif enfant : 5 € ». Pour $12$ ans, la condition $12 < 12$ est fausse : il dit « Tarif plein : 8 € ».
:::

::: astuce
On peut combiner des conditions avec **et**, **ou** et **non**.
:::

### 3. Les boucles

::: def
- **Répéter $n$ fois** : on connaît à l’avance le nombre de répétitions.
- **Répéter jusqu’à ce que** : on s’arrête dès que la condition est vraie.
:::

::: exemple
<figure class="fig"><svg viewBox="0 0 248 141" width="248" height="141" font-family="Inter"><rect x="6" y="6" width="110" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre n à 1</text><path d="M6 38q0 -4 4 -4h226q4 0 4 4v20q0 4 -4 4h-216v28h216q4 0 4 4v8q0 4 -4 4h-226q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter jusqu’à ce que n > 50</text><rect x="20" y="62" width="139" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre n à n * 2</text><rect x="6" y="107" width="66" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="125.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire n</text></svg></figure>


$n$ prend les valeurs $1$ ; $2$ ; $4$ ; $8$ ; $16$ ; $32$ ; $64$. Le programme s’arrête et affiche $64$ : c’est la première puissance de $2$ supérieure à $50$.
:::

### 4. Tester un programme

::: methode
Pour comprendre un programme, on l’exécute à la main en notant dans un **tableau** la valeur de chaque variable à chaque étape.
:::

::: attention
- L’ordre des instructions compte.
- Une variable utilisée dans une boucle doit recevoir une valeur **avant** la boucle.
:::

## Exercices

### Niveau 1 · Les variables

#### Exercice {Échauffement}
Quelle est la valeur de $x$ à la fin de ce programme ?

<figure class="fig"><svg viewBox="0 0 153 124" width="153" height="124" font-family="Inter"><rect x="6" y="6" width="110" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre x à 6</text><rect x="6" y="34" width="117" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">ajouter 4 à x</text><rect x="6" y="62" width="139" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre x à x * 3</text><rect x="6" y="90" width="124" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">ajouter -5 à x</text></svg></figure>


::: corrige
$x$ vaut $6$, puis $6 + 4 = 10$, puis $10 \times 3 = 30$, puis $30 - 5 = 25$. À la fin, $x$ vaut $25$.
:::

#### Exercice Deux variables
Quelles sont les valeurs de $a$ et de $b$ à la fin de ce programme ?

<figure class="fig"><svg viewBox="0 0 153 124" width="153" height="124" font-family="Inter"><rect x="6" y="6" width="110" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre a à 3</text><rect x="6" y="34" width="139" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre b à a + 2</text><rect x="6" y="62" width="139" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre a à a * b</text><rect x="6" y="90" width="139" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre b à a - b</text></svg></figure>


::: corrige

| Instruction | $a$ | $b$ |
|---|:-:|:-:|
| mettre a à 3 | $3$ | |
| mettre b à a + 2 | $3$ | $5$ |
| mettre a à a * b | $15$ | $5$ |
| mettre b à a - b | $15$ | $10$ |

À la fin, $a = 15$ et $b = 10$.
:::

#### Exercice Du programme à la formule
On note $x$ le nombre tapé au clavier.

<figure class="fig"><svg viewBox="0 0 343 152" width="343" height="152" font-family="Inter"><rect x="6" y="6" width="329" height="27" rx="4" fill="#5CB1D6" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">demander « Choisis un nombre » et attendre</text><rect x="6" y="34" width="183" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre y à réponse + 3</text><rect x="6" y="62" width="139" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre y à y * 2</text><rect x="6" y="90" width="183" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre y à y - réponse</text><rect x="6" y="118" width="66" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="136.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire y</text></svg></figure>


1. Qu’affiche le programme pour $x = 5$ ? Pour $x = -1$ ?
2. Exprimer le résultat en fonction de $x$, puis réduire l’expression.

::: corrige
1. Pour $5$ : $8$ ; $16$ ; $16 - 5 = 11$. Pour $-1$ : $2$ ; $4$ ; $4 - (-1) = 5$.
2. $2(x + 3) - x = 2x + 6 - x = x + 6$
:::

### Niveau 2 · Les conditions

#### Exercice {Échauffement}
Qu’affiche ce programme pour chaque réponse ?

<figure class="fig"><svg viewBox="0 0 343 186" width="343" height="186" font-family="Inter"><rect x="6" y="6" width="329" height="27" rx="4" fill="#5CB1D6" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">demander « Choisis un nombre » et attendre</text><path d="M6 38q0 -4 4 -4h167q4 0 4 4v20q0 4 -4 4h-157v28h157q4 0 4 4v8q0 4 -4 4h-167q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">si réponse > 10 alors</text><rect x="20" y="62" width="146" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire réponse - 10</text><path d="M6 111q0 -4 4 -4h50q4 0 4 4v20q0 4 -4 4h-40v28h40q4 0 4 4v8q0 4 -4 4h-50q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="125.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">sinon</text><rect x="20" y="135" width="146" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="153.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire 10 - réponse</text></svg></figure>


1. $14$
2. $3$
3. $10$

::: corrige
1. $14 > 10$ est vrai : il affiche $14 - 10 = 4$.
2. $3 > 10$ est faux : il affiche $10 - 3 = 7$.
3. $10 > 10$ est faux : il affiche $10 - 10 = 0$.
:::

#### Exercice Pair ou impair
Le bloc `reste de ( a / b )` donne le reste de la division euclidienne de $a$ par $b$. Recopier et compléter la condition pour que le programme fonctionne.

<figure class="fig"><svg viewBox="0 0 394 186" width="394" height="186" font-family="Inter"><rect x="6" y="6" width="380" height="27" rx="4" fill="#5CB1D6" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">demander « Choisis un nombre entier » et attendre</text><path d="M6 38q0 -4 4 -4h284q4 0 4 4v20q0 4 -4 4h-274v28h274q4 0 4 4v8q0 4 -4 4h-284q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">si reste de ( réponse / … ) = … alors</text><rect x="20" y="62" width="226" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire « Ton nombre est pair »</text><path d="M6 111q0 -4 4 -4h50q4 0 4 4v20q0 4 -4 4h-40v28h40q4 0 4 4v8q0 4 -4 4h-50q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="125.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">sinon</text><rect x="20" y="135" width="241" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="153.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire « Ton nombre est impair »</text></svg></figure>


::: corrige
Un nombre est pair si le reste de sa division par $2$ est $0$ : `si reste de ( réponse / 2 ) = 0 alors`.
:::

#### Exercice Le triangle est-il rectangle ?
Un élève écrit un programme qui demande les trois longueurs $a$, $b$ et $c$ des côtés d’un triangle, où $c$ est la plus grande. Quelle condition doit-il tester pour savoir si le triangle est rectangle ?

::: corrige
D’après la réciproque du théorème de Pythagore, il doit tester cette égalité :
`( c * c ) = ( ( a * a ) + ( b * b ) )`
Si elle est vraie, le triangle est rectangle ; sinon, il ne l’est pas.
:::

### Niveau 3 · Les boucles

#### Exercice {Échauffement}
Qu’affiche ce programme ?

<figure class="fig"><svg viewBox="0 0 145 197" width="145" height="197" font-family="Inter"><rect x="6" y="6" width="110" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre s à 0</text><rect x="6" y="34" width="110" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre n à 1</text><path d="M6 66q0 -4 4 -4h116q4 0 4 4v20q0 4 -4 4h-106v56h106q4 0 4 4v8q0 4 -4 4h-116q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter 5 fois</text><rect x="20" y="90" width="117" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">ajouter n à s</text><rect x="20" y="118" width="117" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="136.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">ajouter 1 à n</text><rect x="6" y="163" width="66" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="181.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire s</text></svg></figure>


::: corrige

| Tour | $s$ | $n$ |
|:-:|:-:|:-:|
| Départ | $0$ | $1$ |
| 1 | $1$ | $2$ |
| 2 | $3$ | $3$ |
| 3 | $6$ | $4$ |
| 4 | $10$ | $5$ |
| 5 | $15$ | $6$ |

Le programme affiche $15$ : c’est la somme $1 + 2 + 3 + 4 + 5$.
:::

#### Exercice Les économies
Jade a $30$ € et ajoute $12$ € chaque mois.

<figure class="fig"><svg viewBox="0 0 284 197" width="284" height="197" font-family="Inter"><rect x="6" y="6" width="146" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre total à 30</text><rect x="6" y="34" width="132" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre mois à 0</text><path d="M6 66q0 -4 4 -4h262q4 0 4 4v20q0 4 -4 4h-252v56h252q4 0 4 4v8q0 4 -4 4h-262q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter jusqu’à ce que total > 100</text><rect x="20" y="90" width="153" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">ajouter 12 à total</text><rect x="20" y="118" width="139" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="136.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">ajouter 1 à mois</text><rect x="6" y="163" width="88" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="181.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire mois</text></svg></figure>


1. Que calcule ce programme ?
2. Quel nombre affiche-t-il ?
3. Retrouver ce résultat par un calcul.

::: corrige
1. Il calcule le nombre de mois nécessaires pour que Jade ait plus de $100$ €.
2. $30$ ; $42$ ; $54$ ; $66$ ; $78$ ; $90$ ; $102$ : il affiche $6$.
3. Il manque $100 - 30 = 70$ €. $70 \div 12 \approx 5{,}8$ : il faut $6$ mois.
:::

#### Exercice Une figure qui grandit
Le lutin est tourné vers la droite et le stylo est en position d’écriture.

<figure class="fig"><svg viewBox="0 0 262 169" width="262" height="169" font-family="Inter"><rect x="6" y="6" width="117" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre c à 20</text><path d="M6 38q0 -4 4 -4h116q4 0 4 4v20q0 4 -4 4h-106v84h106q4 0 4 4v8q0 4 -4 4h-116q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter 6 fois</text><rect x="20" y="62" width="139" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">avancer de c pas</text><rect x="20" y="90" width="234" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">tourner de 90 degrés à gauche</text><rect x="20" y="118" width="124" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="136.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">ajouter 20 à c</text></svg></figure>


1. Quelles sont les longueurs des six segments tracés ?
2. Quelle est la longueur totale du tracé ?
3. La figure obtenue est-elle fermée ? Dessiner cette figure en prenant $1$ carreau pour $20$ pas.

::: corrige
1. $20$ ; $40$ ; $60$ ; $80$ ; $100$ ; $120$ pas
2. $20 + 40 + 60 + 80 + 100 + 120 = 420$ pas
3. **Non** : on obtient une spirale.

<figure class="fig"><svg viewBox="0 0 160 142" width="160" height="142" font-family="Inter"><line x1="8.0" y1="8.0" x2="8.0" y2="134.0" stroke="#D3DAEE" stroke-width="0.9"/><line x1="26.0" y1="8.0" x2="26.0" y2="134.0" stroke="#D3DAEE" stroke-width="0.9"/><line x1="44.0" y1="8.0" x2="44.0" y2="134.0" stroke="#D3DAEE" stroke-width="0.9"/><line x1="62.0" y1="8.0" x2="62.0" y2="134.0" stroke="#D3DAEE" stroke-width="0.9"/><line x1="80.0" y1="8.0" x2="80.0" y2="134.0" stroke="#D3DAEE" stroke-width="0.9"/><line x1="98.0" y1="8.0" x2="98.0" y2="134.0" stroke="#D3DAEE" stroke-width="0.9"/><line x1="116.0" y1="8.0" x2="116.0" y2="134.0" stroke="#D3DAEE" stroke-width="0.9"/><line x1="134.0" y1="8.0" x2="134.0" y2="134.0" stroke="#D3DAEE" stroke-width="0.9"/><line x1="152.0" y1="8.0" x2="152.0" y2="134.0" stroke="#D3DAEE" stroke-width="0.9"/><line x1="8.0" y1="8.0" x2="152.0" y2="8.0" stroke="#D3DAEE" stroke-width="0.9"/><line x1="8.0" y1="26.0" x2="152.0" y2="26.0" stroke="#D3DAEE" stroke-width="0.9"/><line x1="8.0" y1="44.0" x2="152.0" y2="44.0" stroke="#D3DAEE" stroke-width="0.9"/><line x1="8.0" y1="62.0" x2="152.0" y2="62.0" stroke="#D3DAEE" stroke-width="0.9"/><line x1="8.0" y1="80.0" x2="152.0" y2="80.0" stroke="#D3DAEE" stroke-width="0.9"/><line x1="8.0" y1="98.0" x2="152.0" y2="98.0" stroke="#D3DAEE" stroke-width="0.9"/><line x1="8.0" y1="116.0" x2="152.0" y2="116.0" stroke="#D3DAEE" stroke-width="0.9"/><line x1="8.0" y1="134.0" x2="152.0" y2="134.0" stroke="#D3DAEE" stroke-width="0.9"/><line x1="62.0" y1="80.0" x2="80.0" y2="80.0" stroke="#FF5A4E" stroke-width="2.2"/><path d="M71.9 83.8L80.0 80.0L71.9 76.2" fill="none" stroke="#FF5A4E" stroke-width="2.2"/><line x1="80.0" y1="80.0" x2="80.0" y2="44.0" stroke="#FF5A4E" stroke-width="2.2"/><path d="M83.8 52.1L80.0 44.0L76.2 52.1" fill="none" stroke="#FF5A4E" stroke-width="2.2"/><line x1="80.0" y1="44.0" x2="26.0" y2="44.0" stroke="#FF5A4E" stroke-width="2.2"/><path d="M34.1 40.2L26.0 44.0L34.1 47.8" fill="none" stroke="#FF5A4E" stroke-width="2.2"/><line x1="26.0" y1="44.0" x2="26.0" y2="116.0" stroke="#FF5A4E" stroke-width="2.2"/><path d="M22.2 107.9L26.0 116.0L29.8 107.9" fill="none" stroke="#FF5A4E" stroke-width="2.2"/><line x1="26.0" y1="116.0" x2="116.0" y2="116.0" stroke="#FF5A4E" stroke-width="2.2"/><path d="M107.9 119.8L116.0 116.0L107.9 112.2" fill="none" stroke="#FF5A4E" stroke-width="2.2"/><line x1="116.0" y1="116.0" x2="116.0" y2="8.0" stroke="#FF5A4E" stroke-width="2.2"/><path d="M119.8 16.1L116.0 8.0L112.2 16.1" fill="none" stroke="#FF5A4E" stroke-width="2.2"/></svg></figure>

:::

### Niveau 4 · Comme au contrôle

#### Exercice Les entrées du parc {Contrôle}
Un parc de loisirs utilise ce programme pour calculer le prix d’un groupe.

<figure class="fig"><svg viewBox="0 0 379 242" width="379" height="242" font-family="Inter"><rect x="6" y="6" width="365" height="27" rx="4" fill="#5CB1D6" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">demander « Combien de personnes ? » et attendre</text><rect x="6" y="34" width="153" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre n à réponse</text><path d="M6 66q0 -4 4 -4h116q4 0 4 4v20q0 4 -4 4h-106v28h106q4 0 4 4v8q0 4 -4 4h-116q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">si n > 9 alors</text><rect x="20" y="90" width="168" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre prix à n * 14</text><path d="M6 139q0 -4 4 -4h50q4 0 4 4v20q0 4 -4 4h-40v28h40q4 0 4 4v8q0 4 -4 4h-50q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="153.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">sinon</text><rect x="20" y="163" width="168" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="181.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre prix à n * 18</text><rect x="6" y="208" width="88" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="226.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire prix</text></svg></figure>


1. Quel prix paie un groupe de $6$ personnes ? De $15$ personnes ?
2. Quel prix paie un groupe de $9$ personnes ? De $10$ personnes ? Que remarque-t-on ?
3. Comment modifier la condition pour que le tarif réduit s’applique dès $8$ personnes ?

::: corrige
1. $6 \times 18 = 108$ € et $15 \times 14 = 210$ €
2. $9 \times 18 = 162$ € et $10 \times 14 = 140$ €. Un groupe de $10$ personnes paie moins qu’un groupe de $9$.
3. On remplace la condition par `n > 7`.
:::

#### Exercice Deviner un nombre {Contrôle}
Le programme choisit au hasard un nombre entier entre $1$ et $100$. Le joueur doit le deviner.

<figure class="fig"><svg viewBox="0 0 379 371" width="379" height="371" font-family="Inter"><rect x="6" y="6" width="256" height="27" rx="11" fill="#FFBF00" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#0A0F1F" font-size="12.5" text-anchor="start" font-weight="600">quand le drapeau vert est cliqué</text><rect x="6" y="34" width="365" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre secret à nombre aléatoire entre 1 et 100</text><rect x="6" y="62" width="146" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre essais à 0</text><path d="M6 94q0 -4 4 -4h299q4 0 4 4v20q0 4 -4 4h-289v202h289q4 0 4 4v8q0 4 -4 4h-299q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter jusqu’à ce que réponse = secret</text><rect x="20" y="118" width="292" height="27" rx="4" fill="#5CB1D6" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="136.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">demander « Ton nombre ? » et attendre</text><rect x="20" y="146" width="153" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="164.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">ajouter 1 à essais</text><path d="M20 178q0 -4 4 -4h196q4 0 4 4v20q0 4 -4 4h-186v28h186q4 0 4 4v8q0 4 -4 4h-196q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="31.0" y="192.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">si réponse &lt; secret alors</text><rect x="34" y="202" width="175" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="45.0" y="220.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire « C’est plus ! »</text><path d="M20 251q0 -4 4 -4h196q4 0 4 4v20q0 4 -4 4h-186v28h186q4 0 4 4v8q0 4 -4 4h-196q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="31.0" y="265.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">si réponse > secret alors</text><rect x="34" y="275" width="183" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="45.0" y="293.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire « C’est moins ! »</text><rect x="6" y="337" width="102" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="355.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire essais</text></svg></figure>


1. À quoi sert la variable `essais` ?
2. Le nombre secret est $42$. Le joueur propose $50$, puis $25$, puis $42$. Que dit le lutin à chaque étape ?
3. Quelle est la probabilité de trouver le nombre au premier essai ?

::: corrige
1. Elle compte le nombre de propositions du joueur.
2. $50$ : « C’est moins ! ». $25$ : « C’est plus ! ». $42$ : le joueur a trouvé, la boucle s’arrête et le lutin dit $3$.
3. Les $100$ nombres sont équiprobables : $\dfrac{1}{100}$.
:::

#### Exercice Trouver l’erreur {Contrôle}
Ce programme doit calculer $2^5$, mais il affiche $0$.

<figure class="fig"><svg viewBox="0 0 167 141" width="167" height="141" font-family="Inter"><rect x="6" y="6" width="110" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre p à 0</text><path d="M6 38q0 -4 4 -4h116q4 0 4 4v20q0 4 -4 4h-106v28h106q4 0 4 4v8q0 4 -4 4h-116q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter 5 fois</text><rect x="20" y="62" width="139" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre p à p * 2</text><rect x="6" y="107" width="66" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="125.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire p</text></svg></figure>


1. Expliquer l’erreur.
2. La corriger, puis vérifier le résultat à la main.
3. Que faut-il modifier pour calculer $3^4$ ?

::: corrige
1. $p$ vaut $0$ au départ et $0 \times 2 = 0$ : la valeur ne change jamais.
2. Il faut écrire `mettre p à 1`. On obtient $1$ ; $2$ ; $4$ ; $8$ ; $16$ ; $32$ : c’est bien $2^5$.
3. On répète $4$ fois et on multiplie par $3$ : `mettre p à p * 3`.
:::

#### Exercice Défi
On choisit un nombre entier supérieur à $1$. S’il est pair, on le divise par $2$. S’il est impair, on le multiplie par $3$ et on ajoute $1$. On recommence jusqu’à obtenir $1$.
1. Appliquer ce procédé à $6$. Combien d’étapes faut-il ?
2. Écrire un programme qui affiche le nombre d’étapes.

::: corrige
1. $6$ ; $3$ ; $10$ ; $5$ ; $16$ ; $8$ ; $4$ ; $2$ ; $1$ : il faut $8$ étapes.
2. On peut écrire :

<figure class="fig"><svg viewBox="0 0 343 343" width="343" height="343" font-family="Inter"><rect x="6" y="6" width="329" height="27" rx="4" fill="#5CB1D6" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">demander « Choisis un nombre » et attendre</text><rect x="6" y="34" width="153" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre n à réponse</text><rect x="6" y="62" width="110" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre e à 0</text><path d="M6 94q0 -4 4 -4h218q4 0 4 4v20q0 4 -4 4h-208v174h208q4 0 4 4v8q0 4 -4 4h-218q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter jusqu’à ce que n = 1</text><path d="M20 122q0 -4 4 -4h240q4 0 4 4v20q0 4 -4 4h-230v28h230q4 0 4 4v8q0 4 -4 4h-240q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="31.0" y="136.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">si reste de ( n / 2 ) = 0 alors</text><rect x="34" y="146" width="139" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="45.0" y="164.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre n à n / 2</text><path d="M20 195q0 -4 4 -4h50q4 0 4 4v20q0 4 -4 4h-40v28h40q4 0 4 4v8q0 4 -4 4h-50q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="31.0" y="209.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">sinon</text><rect x="34" y="219" width="197" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="45.0" y="237.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre n à ( n * 3 ) + 1</text><rect x="20" y="264" width="117" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="282.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">ajouter 1 à e</text><rect x="6" y="309" width="66" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="327.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire e</text></svg></figure>

:::
