---
titre: Algorithmique et programmation
niveau: 3e
matiere: maths
numero: 19
objectifs: Utiliser des variables et des conditions | Choisir la bonne boucle | Créer un bloc et reproduire un motif | Simuler une expérience aléatoire
---

## Le cours

### 1. Variables et programmes de calcul

::: rappel
Une **variable** a un nom et une valeur qui peut changer.
- **Mettre x à 5** remplace l’ancienne valeur par $5$.
- **Ajouter 3 à x** augmente la valeur de $3$.
:::

::: exemple
<figure class="fig"><svg viewBox="0 0 343 180" width="343" height="180" font-family="Inter"><rect x="6" y="6" width="256" height="27" rx="11" fill="#FFBF00" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#0A0F1F" font-size="12.5" text-anchor="start" font-weight="600">quand le drapeau vert est cliqué</text><rect x="6" y="34" width="329" height="27" rx="4" fill="#5CB1D6" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">demander « Choisis un nombre » et attendre</text><rect x="6" y="62" width="153" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre x à réponse</text><rect x="6" y="90" width="139" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre x à x * x</text><rect x="6" y="118" width="124" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="136.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">ajouter -9 à x</text><rect x="6" y="146" width="66" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="164.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire x</text></svg></figure>


Pour $5$ : $5 \times 5 = 25$, puis $25 - 9 = 16$. Le programme affiche $16$.
Pour un nombre $x$ quelconque, il affiche $x^2 - 9$.
:::

### 2. Conditions

::: def
**Si … alors … sinon …** exécute des blocs différents selon qu’une condition est vraie ou fausse.
:::

::: exemple
<figure class="fig"><svg viewBox="0 0 364 242" width="364" height="242" font-family="Inter"><rect x="6" y="6" width="350" height="27" rx="4" fill="#5CB1D6" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">demander « Combien de tickets ? » et attendre</text><rect x="6" y="34" width="153" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre n à réponse</text><path d="M6 66q0 -4 4 -4h124q4 0 4 4v20q0 4 -4 4h-114v28h114q4 0 4 4v8q0 4 -4 4h-124q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">si n > 10 alors</text><rect x="20" y="90" width="175" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre prix à n * 1,5</text><path d="M6 139q0 -4 4 -4h50q4 0 4 4v20q0 4 -4 4h-40v28h40q4 0 4 4v8q0 4 -4 4h-50q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="153.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">sinon</text><rect x="20" y="163" width="161" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="181.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre prix à n * 2</text><rect x="6" y="208" width="88" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="226.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire prix</text></svg></figure>


- Pour $8$ tickets : $8 > 10$ est faux. Le prix est $8 \times 2 = 16$ €.
- Pour $20$ tickets : $20 > 10$ est vrai. Le prix est $20 \times 1{,}5 = 30$ €.
:::

### 3. Boucles

::: methode Choisir la bonne boucle
- **Répéter … fois** : on connaît le nombre de répétitions.
- **Répéter jusqu’à ce que …** : on connaît la condition d’arrêt, mais pas le nombre de répétitions.
:::

::: exemple
Lou a $500$ € et ajoute $45$ € par mois. En combien de mois dépassera-t-elle $800$ € ?

<figure class="fig"><svg viewBox="0 0 299 197" width="299" height="197" font-family="Inter"><rect x="6" y="6" width="168" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre capital à 500</text><rect x="6" y="34" width="132" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre mois à 0</text><path d="M6 66q0 -4 4 -4h277q4 0 4 4v20q0 4 -4 4h-267v56h267q4 0 4 4v8q0 4 -4 4h-277q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter jusqu'à ce que capital > 800</text><rect x="20" y="90" width="168" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">ajouter 45 à capital</text><rect x="20" y="118" width="139" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="136.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">ajouter 1 à mois</text><rect x="6" y="163" width="88" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="181.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire mois</text></svg></figure>


Après $6$ mois, elle a $500 + 6 \times 45 = 770$ €. Après $7$ mois, elle a $815$ €. Le programme affiche $7$.
:::

### 4. Créer un bloc

::: def
On peut créer son propre **bloc** pour un motif qu’on utilise plusieurs fois. Le programme est plus court et plus facile à lire.
:::

::: exemple Une frise
<figure class="fig"><svg viewBox="0 0 558 243" width="558" height="243" font-family="Inter"><text x="6.0" y="12.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="700">Le bloc « carré »</text><text x="294.0" y="12.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="700">Le programme</text><g transform="translate(0 18)"><rect x="6" y="6" width="117" height="27" rx="11" fill="#FFBF00" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#0A0F1F" font-size="12.5" text-anchor="start" font-weight="600">définir carré</text><path d="M6 38q0 -4 4 -4h116q4 0 4 4v20q0 4 -4 4h-106v56h106q4 0 4 4v8q0 4 -4 4h-116q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter 4 fois</text><rect x="20" y="62" width="146" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">avancer de 40 pas</text><rect x="20" y="90" width="234" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">tourner de 90 degrés à gauche</text></g><g transform="translate(288.0 18)"><rect x="6" y="6" width="256" height="27" rx="11" fill="#FFBF00" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#0A0F1F" font-size="12.5" text-anchor="start" font-weight="600">quand le drapeau vert est cliqué</text><rect x="6" y="34" width="226" height="27" rx="4" fill="#0FBD8C" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">stylo en position d'écriture</text><path d="M6 66q0 -4 4 -4h116q4 0 4 4v20q0 4 -4 4h-106v112h106q4 0 4 4v8q0 4 -4 4h-116q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter 5 fois</text><rect x="20" y="90" width="58" height="27" rx="4" fill="#0FBD8C" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">carré</text><rect x="20" y="118" width="139" height="27" rx="4" fill="#0FBD8C" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="136.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">relever le stylo</text><rect x="20" y="146" width="146" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="164.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">avancer de 60 pas</text><rect x="20" y="174" width="226" height="27" rx="4" fill="#0FBD8C" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="192.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">stylo en position d'écriture</text></g></svg></figure>


Le lutin part du point rouge, tourné vers la droite. Il trace $5$ carrés de $40$ pas de côté. Les carrés sont séparés de $60 - 40 = 20$ pas.

<figure class="fig"><svg viewBox="0 0 328 71" width="328" height="71" font-family="Inter"><line x1="14.0" y1="56.9" x2="56.9" y2="56.9" stroke="#2F5BFF" stroke-width="2"/><line x1="56.9" y1="56.9" x2="56.9" y2="14.0" stroke="#2F5BFF" stroke-width="2"/><line x1="56.9" y1="14.0" x2="14.0" y2="14.0" stroke="#2F5BFF" stroke-width="2"/><line x1="14.0" y1="14.0" x2="14.0" y2="56.9" stroke="#2F5BFF" stroke-width="2"/><line x1="78.3" y1="56.9" x2="121.1" y2="56.9" stroke="#2F5BFF" stroke-width="2"/><line x1="121.1" y1="56.9" x2="121.1" y2="14.0" stroke="#2F5BFF" stroke-width="2"/><line x1="121.1" y1="14.0" x2="78.3" y2="14.0" stroke="#2F5BFF" stroke-width="2"/><line x1="78.3" y1="14.0" x2="78.3" y2="56.9" stroke="#2F5BFF" stroke-width="2"/><line x1="142.6" y1="56.9" x2="185.4" y2="56.9" stroke="#2F5BFF" stroke-width="2"/><line x1="185.4" y1="56.9" x2="185.4" y2="14.0" stroke="#2F5BFF" stroke-width="2"/><line x1="185.4" y1="14.0" x2="142.6" y2="14.0" stroke="#2F5BFF" stroke-width="2"/><line x1="142.6" y1="14.0" x2="142.6" y2="56.9" stroke="#2F5BFF" stroke-width="2"/><line x1="206.9" y1="56.9" x2="249.7" y2="56.9" stroke="#2F5BFF" stroke-width="2"/><line x1="249.7" y1="56.9" x2="249.7" y2="14.0" stroke="#2F5BFF" stroke-width="2"/><line x1="249.7" y1="14.0" x2="206.9" y2="14.0" stroke="#2F5BFF" stroke-width="2"/><line x1="206.9" y1="14.0" x2="206.9" y2="56.9" stroke="#2F5BFF" stroke-width="2"/><line x1="271.1" y1="56.9" x2="314.0" y2="56.9" stroke="#2F5BFF" stroke-width="2"/><line x1="314.0" y1="56.9" x2="314.0" y2="14.0" stroke="#2F5BFF" stroke-width="2"/><line x1="314.0" y1="14.0" x2="271.1" y2="14.0" stroke="#2F5BFF" stroke-width="2"/><line x1="271.1" y1="14.0" x2="271.1" y2="56.9" stroke="#2F5BFF" stroke-width="2"/><circle cx="14.0" cy="56.9" r="4" fill="#E5484D"/></svg></figure>

:::

::: prop Tracer un polygone régulier
Pour tracer un polygone régulier à $n$ côtés, on répète $n$ fois : avancer, puis tourner de $\dfrac{360}{n}$ degrés.
:::

::: attention
Le lutin tourne de l’angle **extérieur**. Pour un triangle équilatéral, il tourne de $120°$, et non de $60°$.
:::

### 5. Évènements et scripts en parallèle

::: def
Un script commence par un **évènement** : un clic sur le drapeau, une touche pressée… Plusieurs scripts peuvent s’exécuter **en même temps**. C’est utile pour créer un jeu avec plusieurs lutins.
:::

::: exemple
<figure class="fig"><svg viewBox="0 0 580 176" width="580" height="176" font-family="Inter"><text x="6.0" y="12.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="700">Le chat</text><text x="316.0" y="12.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="700">La souris</text><g transform="translate(0 18)"><rect x="6" y="6" width="270" height="27" rx="11" fill="#FFBF00" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#0A0F1F" font-size="12.5" text-anchor="start" font-weight="600">quand la touche espace est pressée</text><rect x="6" y="34" width="146" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">avancer de 20 pas</text></g><g transform="translate(310.0 18)"><rect x="6" y="6" width="256" height="27" rx="11" fill="#FFBF00" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#0A0F1F" font-size="12.5" text-anchor="start" font-weight="600">quand le drapeau vert est cliqué</text><path d="M6 38q0 -4 4 -4h160q4 0 4 4v20q0 4 -4 4h-150v73h150q4 0 4 4v8q0 4 -4 4h-160q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter indéfiniment</text><path d="M20 66q0 -4 4 -4h182q4 0 4 4v20q0 4 -4 4h-172v28h172q4 0 4 4v8q0 4 -4 4h-182q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="31.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">si touche le chat alors</text><rect x="34" y="90" width="153" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="45.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire « Attrapé ! »</text></g></svg></figure>


Quand on appuie sur la touche espace, le chat avance. En même temps, la souris surveille sans arrêt si le chat la touche.
:::

## Exercices

### Niveau 1 · Variables et conditions

#### Exercice {Échauffement}
Qu’affiche ce programme ?

<figure class="fig"><svg viewBox="0 0 153 152" width="153" height="152" font-family="Inter"><rect x="6" y="6" width="110" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre a à 7</text><rect x="6" y="34" width="139" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre b à a * 2</text><rect x="6" y="62" width="124" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">ajouter -4 à b</text><rect x="6" y="90" width="139" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre a à a + b</text><rect x="6" y="118" width="66" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="136.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire a</text></svg></figure>


::: corrige

| Instruction | $a$ | $b$ |
|---|:-:|:-:|
| mettre a à 7 | $7$ | |
| mettre b à a * 2 | $7$ | $14$ |
| ajouter -4 à b | $7$ | $10$ |
| mettre a à a + b | $17$ | $10$ |

Le programme affiche $17$.
:::

#### Exercice Toujours le même résultat
<figure class="fig"><svg viewBox="0 0 343 180" width="343" height="180" font-family="Inter"><rect x="6" y="6" width="329" height="27" rx="4" fill="#5CB1D6" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">demander « Choisis un nombre » et attendre</text><rect x="6" y="34" width="183" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre y à réponse * 3</text><rect x="6" y="62" width="124" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">ajouter 12 à y</text><rect x="6" y="90" width="139" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre y à y / 3</text><rect x="6" y="118" width="183" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="136.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre y à y - réponse</text><rect x="6" y="146" width="66" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="164.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire y</text></svg></figure>


1. Qu’affiche le programme pour $6$ ? Pour $-2$ ?
2. Que remarque-t-on ? Le démontrer en notant $x$ le nombre choisi.

::: corrige
1. Pour $6$ : $18$ ; $30$ ; $10$ ; $10 - 6 = 4$. Pour $-2$ : $-6$ ; $6$ ; $2$ ; $2 - (-2) = 4$.
2. Le programme semble toujours afficher $4$. On calcule $\dfrac{3x + 12}{3} - x = x + 4 - x = 4$ : c’est vrai pour tous les nombres.
:::

#### Exercice Des conditions imbriquées
<figure class="fig"><svg viewBox="0 0 386 304" width="386" height="304" font-family="Inter"><rect x="6" y="6" width="372" height="27" rx="4" fill="#5CB1D6" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">demander « Quelle est ta moyenne ? » et attendre</text><path d="M6 38q0 -4 4 -4h167q4 0 4 4v20q0 4 -4 4h-157v28h157q4 0 4 4v8q0 4 -4 4h-167q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">si réponse &lt; 10 alors</text><rect x="20" y="62" width="190" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire « À retravailler »</text><path d="M6 111q0 -4 4 -4h50q4 0 4 4v20q0 4 -4 4h-40v146h40q4 0 4 4v8q0 4 -4 4h-50q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="125.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">sinon</text><path d="M20 139q0 -4 4 -4h167q4 0 4 4v20q0 4 -4 4h-157v28h157q4 0 4 4v8q0 4 -4 4h-167q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="31.0" y="153.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">si réponse &lt; 14 alors</text><rect x="34" y="163" width="175" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="45.0" y="181.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire « Satisfaisant »</text><path d="M20 212q0 -4 4 -4h50q4 0 4 4v20q0 4 -4 4h-40v28h40q4 0 4 4v8q0 4 -4 4h-50q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="31.0" y="226.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">sinon</text><rect x="34" y="236" width="153" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="45.0" y="254.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire « Très bien »</text></svg></figure>


1. Que dit le lutin pour une moyenne de $8$ ? De $10$ ? De $14$ ?
2. Pour quelles moyennes dit-il « Satisfaisant » ?

::: corrige
1. Pour $8$ : « À retravailler ». Pour $10$ : $10 < 10$ est faux et $10 < 14$ est vrai, donc « Satisfaisant ». Pour $14$ : les deux conditions sont fausses, donc « Très bien ».
2. Pour les moyennes supérieures ou égales à $10$ et strictement inférieures à $14$.
:::

### Niveau 2 · Boucles et tracés

#### Exercice Jusqu’à mille {Échauffement}
<figure class="fig"><svg viewBox="0 0 262 197" width="262" height="197" font-family="Inter"><rect x="6" y="6" width="110" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre p à 1</text><rect x="6" y="34" width="110" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre n à 0</text><path d="M6 66q0 -4 4 -4h240q4 0 4 4v20q0 4 -4 4h-230v56h230q4 0 4 4v8q0 4 -4 4h-240q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter jusqu'à ce que p > 1000</text><rect x="20" y="90" width="139" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre p à p * 3</text><rect x="20" y="118" width="117" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="136.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">ajouter 1 à n</text><rect x="6" y="163" width="66" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="181.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire n</text></svg></figure>


1. Quelles sont les valeurs successives de $p$ ?
2. Qu’affiche le programme ? Que signifie ce nombre ?

::: corrige
1. $1$ ; $3$ ; $9$ ; $27$ ; $81$ ; $243$ ; $729$ ; $2\,187$
2. Il affiche $7$ : $3^7$ est la première puissance de $3$ supérieure à $1\,000$.
:::

#### Exercice L’hexagone
Ce programme doit tracer un hexagone régulier.

<figure class="fig"><svg viewBox="0 0 254 141" width="254" height="141" font-family="Inter"><rect x="6" y="6" width="226" height="27" rx="4" fill="#0FBD8C" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">stylo en position d'écriture</text><path d="M6 38q0 -4 4 -4h116q4 0 4 4v20q0 4 -4 4h-106v56h106q4 0 4 4v8q0 4 -4 4h-116q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter 6 fois</text><rect x="20" y="62" width="146" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">avancer de 50 pas</text><rect x="20" y="90" width="226" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">tourner de … degrés à gauche</text></svg></figure>


1. Par quel nombre faut-il compléter le bloc « tourner » ?
2. Quel est le périmètre de la figure ?
3. Que faut-il modifier pour tracer un octogone régulier de même côté ?

::: corrige
1. $360 \div 6 = 60$ degrés
2. $6 \times 50 = 300$ pas

<figure class="fig"><svg viewBox="0 0 148 132" width="148" height="132" font-family="Inter"><line x1="44.0" y1="117.9" x2="104.0" y2="117.9" stroke="#2F5BFF" stroke-width="2"/><line x1="104.0" y1="117.9" x2="134.0" y2="66.0" stroke="#2F5BFF" stroke-width="2"/><line x1="134.0" y1="66.0" x2="104.0" y2="14.0" stroke="#2F5BFF" stroke-width="2"/><line x1="104.0" y1="14.0" x2="44.0" y2="14.0" stroke="#2F5BFF" stroke-width="2"/><line x1="44.0" y1="14.0" x2="14.0" y2="66.0" stroke="#2F5BFF" stroke-width="2"/><line x1="14.0" y1="66.0" x2="44.0" y2="117.9" stroke="#2F5BFF" stroke-width="2"/><circle cx="44.0" cy="117.9" r="4" fill="#E5484D"/></svg></figure>


3. Il faut répéter $8$ fois et tourner de $360 \div 8 = 45$ degrés.
:::

#### Exercice Des carrés emboîtés
Le lutin est tourné vers la droite.

<figure class="fig"><svg viewBox="0 0 276 242" width="276" height="242" font-family="Inter"><rect x="6" y="6" width="124" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre c à 100</text><rect x="6" y="34" width="226" height="27" rx="4" fill="#0FBD8C" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">stylo en position d'écriture</text><path d="M6 66q0 -4 4 -4h116q4 0 4 4v20q0 4 -4 4h-106v129h106q4 0 4 4v8q0 4 -4 4h-116q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter 4 fois</text><path d="M20 94q0 -4 4 -4h116q4 0 4 4v20q0 4 -4 4h-106v56h106q4 0 4 4v8q0 4 -4 4h-116q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="31.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter 4 fois</text><rect x="34" y="118" width="139" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="45.0" y="136.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">avancer de c pas</text><rect x="34" y="146" width="234" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="45.0" y="164.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">tourner de 90 degrés à gauche</text><rect x="20" y="191" width="132" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="209.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">ajouter -20 à c</text></svg></figure>


1. Quelles sont les longueurs des côtés des carrés tracés ?
2. Tracer la figure en prenant $1$ cm pour $20$ pas.
3. Quelle est la longueur totale du tracé ?

::: corrige
1. $100$, $80$, $60$ et $40$ pas
2. Les côtés mesurent $5$ cm, $4$ cm, $3$ cm et $2$ cm. Tous les carrés ont le même sommet de départ (en rouge).

<figure class="fig"><svg viewBox="0 0 158 158" width="158" height="158" font-family="Inter"><line x1="14.0" y1="144.0" x2="144.0" y2="144.0" stroke="#2F5BFF" stroke-width="2"/><line x1="144.0" y1="144.0" x2="144.0" y2="14.0" stroke="#2F5BFF" stroke-width="2"/><line x1="144.0" y1="14.0" x2="14.0" y2="14.0" stroke="#2F5BFF" stroke-width="2"/><line x1="14.0" y1="14.0" x2="14.0" y2="144.0" stroke="#2F5BFF" stroke-width="2"/><line x1="14.0" y1="144.0" x2="118.0" y2="144.0" stroke="#2F5BFF" stroke-width="2"/><line x1="118.0" y1="144.0" x2="118.0" y2="40.0" stroke="#2F5BFF" stroke-width="2"/><line x1="118.0" y1="40.0" x2="14.0" y2="40.0" stroke="#2F5BFF" stroke-width="2"/><line x1="14.0" y1="40.0" x2="14.0" y2="144.0" stroke="#2F5BFF" stroke-width="2"/><line x1="14.0" y1="144.0" x2="92.0" y2="144.0" stroke="#2F5BFF" stroke-width="2"/><line x1="92.0" y1="144.0" x2="92.0" y2="66.0" stroke="#2F5BFF" stroke-width="2"/><line x1="92.0" y1="66.0" x2="14.0" y2="66.0" stroke="#2F5BFF" stroke-width="2"/><line x1="14.0" y1="66.0" x2="14.0" y2="144.0" stroke="#2F5BFF" stroke-width="2"/><line x1="14.0" y1="144.0" x2="66.0" y2="144.0" stroke="#2F5BFF" stroke-width="2"/><line x1="66.0" y1="144.0" x2="66.0" y2="92.0" stroke="#2F5BFF" stroke-width="2"/><line x1="66.0" y1="92.0" x2="14.0" y2="92.0" stroke="#2F5BFF" stroke-width="2"/><line x1="14.0" y1="92.0" x2="14.0" y2="144.0" stroke="#2F5BFF" stroke-width="2"/><circle cx="14.0" cy="144.0" r="4" fill="#E5484D"/></svg></figure>


3. $4 \times (100 + 80 + 60 + 40) = 4 \times 280 = 1\,120$ pas
:::

### Niveau 3 · Blocs et simulations

#### Exercice L’escalier {Échauffement}
Le lutin est tourné vers la droite.

<figure class="fig"><svg viewBox="0 0 514 170" width="514" height="170" font-family="Inter"><text x="6.0" y="12.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="700">Le bloc « marche »</text><text x="280.0" y="12.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="700">Le programme</text><g transform="translate(0 18)"><rect x="6" y="6" width="124" height="27" rx="11" fill="#FFBF00" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#0A0F1F" font-size="12.5" text-anchor="start" font-weight="600">définir marche</text><rect x="6" y="34" width="146" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">avancer de 30 pas</text><rect x="6" y="62" width="234" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">tourner de 90 degrés à gauche</text><rect x="6" y="90" width="146" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">avancer de 20 pas</text><rect x="6" y="118" width="234" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="136.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">tourner de 90 degrés à droite</text></g><g transform="translate(274.0 18)"><rect x="6" y="6" width="226" height="27" rx="4" fill="#0FBD8C" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">stylo en position d'écriture</text><path d="M6 38q0 -4 4 -4h116q4 0 4 4v20q0 4 -4 4h-106v28h106q4 0 4 4v8q0 4 -4 4h-116q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter 5 fois</text><rect x="20" y="62" width="66" height="27" rx="4" fill="#0FBD8C" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">marche</text></g></svg></figure>


1. Tracer ce que dessine le bloc « marche », en prenant $1$ cm pour $10$ pas.
2. Tracer la figure complète, en prenant $1$ carreau pour $10$ pas.
3. De combien de pas le lutin s’est-il déplacé vers la droite ? Vers le haut ?

::: corrige
1. Un segment horizontal de $3$ cm, puis un segment vertical de $2$ cm vers le haut. À la fin, le lutin est de nouveau tourné vers la droite.
2. On obtient un escalier de $5$ marches :

<figure class="fig"><svg viewBox="0 0 218 155" width="218" height="155" font-family="Inter"><line x1="14.0" y1="140.7" x2="52.0" y2="140.7" stroke="#2F5BFF" stroke-width="2"/><line x1="52.0" y1="140.7" x2="52.0" y2="115.3" stroke="#2F5BFF" stroke-width="2"/><line x1="52.0" y1="115.3" x2="90.0" y2="115.3" stroke="#2F5BFF" stroke-width="2"/><line x1="90.0" y1="115.3" x2="90.0" y2="90.0" stroke="#2F5BFF" stroke-width="2"/><line x1="90.0" y1="90.0" x2="128.0" y2="90.0" stroke="#2F5BFF" stroke-width="2"/><line x1="128.0" y1="90.0" x2="128.0" y2="64.7" stroke="#2F5BFF" stroke-width="2"/><line x1="128.0" y1="64.7" x2="166.0" y2="64.7" stroke="#2F5BFF" stroke-width="2"/><line x1="166.0" y1="64.7" x2="166.0" y2="39.3" stroke="#2F5BFF" stroke-width="2"/><line x1="166.0" y1="39.3" x2="204.0" y2="39.3" stroke="#2F5BFF" stroke-width="2"/><line x1="204.0" y1="39.3" x2="204.0" y2="14.0" stroke="#2F5BFF" stroke-width="2"/><circle cx="14.0" cy="140.7" r="4" fill="#E5484D"/></svg></figure>


3. Vers la droite : $5 \times 30 = 150$ pas. Vers le haut : $5 \times 20 = 100$ pas.
:::

#### Exercice La rosace de triangles
<figure class="fig"><svg viewBox="0 0 283 214" width="283" height="214" font-family="Inter"><rect x="6" y="6" width="226" height="27" rx="4" fill="#0FBD8C" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">stylo en position d'écriture</text><path d="M6 38q0 -4 4 -4h116q4 0 4 4v20q0 4 -4 4h-106v129h106q4 0 4 4v8q0 4 -4 4h-116q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter 6 fois</text><path d="M20 66q0 -4 4 -4h116q4 0 4 4v20q0 4 -4 4h-106v56h106q4 0 4 4v8q0 4 -4 4h-116q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="31.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter 3 fois</text><rect x="34" y="90" width="146" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="45.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">avancer de 60 pas</text><rect x="34" y="118" width="241" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="45.0" y="136.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">tourner de 120 degrés à gauche</text><rect x="20" y="163" width="234" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="181.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">tourner de 60 degrés à gauche</text></svg></figure>


1. Quel motif la boucle intérieure trace-t-elle ?
2. Combien de fois ce motif est-il reproduit ? De quel angle tourne-t-on chaque fois ?
3. Quel est le contour de la figure obtenue ?

::: corrige
1. Un triangle équilatéral de $60$ pas de côté.
2. $6$ fois, en tournant de $60°$ chaque fois.
3. Un hexagone régulier de $60$ pas de côté, partagé en $6$ triangles équilatéraux.

<figure class="fig"><svg viewBox="0 0 178 158" width="178" height="158" font-family="Inter"><line x1="89.0" y1="79.0" x2="164.0" y2="79.0" stroke="#2F5BFF" stroke-width="2"/><line x1="164.0" y1="79.0" x2="126.5" y2="14.0" stroke="#2F5BFF" stroke-width="2"/><line x1="126.5" y1="14.0" x2="89.0" y2="79.0" stroke="#2F5BFF" stroke-width="2"/><line x1="89.0" y1="79.0" x2="126.5" y2="14.0" stroke="#2F5BFF" stroke-width="2"/><line x1="126.5" y1="14.0" x2="51.5" y2="14.0" stroke="#2F5BFF" stroke-width="2"/><line x1="51.5" y1="14.0" x2="89.0" y2="79.0" stroke="#2F5BFF" stroke-width="2"/><line x1="89.0" y1="79.0" x2="51.5" y2="14.0" stroke="#2F5BFF" stroke-width="2"/><line x1="51.5" y1="14.0" x2="14.0" y2="79.0" stroke="#2F5BFF" stroke-width="2"/><line x1="14.0" y1="79.0" x2="89.0" y2="79.0" stroke="#2F5BFF" stroke-width="2"/><line x1="89.0" y1="79.0" x2="14.0" y2="79.0" stroke="#2F5BFF" stroke-width="2"/><line x1="14.0" y1="79.0" x2="51.5" y2="143.9" stroke="#2F5BFF" stroke-width="2"/><line x1="51.5" y1="143.9" x2="89.0" y2="79.0" stroke="#2F5BFF" stroke-width="2"/><line x1="89.0" y1="79.0" x2="51.5" y2="143.9" stroke="#2F5BFF" stroke-width="2"/><line x1="51.5" y1="143.9" x2="126.5" y2="143.9" stroke="#2F5BFF" stroke-width="2"/><line x1="126.5" y1="143.9" x2="89.0" y2="79.0" stroke="#2F5BFF" stroke-width="2"/><line x1="89.0" y1="79.0" x2="126.5" y2="143.9" stroke="#2F5BFF" stroke-width="2"/><line x1="126.5" y1="143.9" x2="164.0" y2="79.0" stroke="#2F5BFF" stroke-width="2"/><line x1="164.0" y1="79.0" x2="89.0" y2="79.0" stroke="#2F5BFF" stroke-width="2"/><circle cx="89.0" cy="79.0" r="4" fill="#E5484D"/></svg></figure>

:::

#### Exercice Simuler un dé
<figure class="fig"><svg viewBox="0 0 342 214" width="342" height="214" font-family="Inter"><rect x="6" y="6" width="124" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre six à 0</text><path d="M6 38q0 -4 4 -4h138q4 0 4 4v20q0 4 -4 4h-128v101h128q4 0 4 4v8q0 4 -4 4h-138q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter 1000 fois</text><rect x="20" y="62" width="314" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre d à nombre aléatoire entre 1 et 6</text><path d="M20 94q0 -4 4 -4h116q4 0 4 4v20q0 4 -4 4h-106v28h106q4 0 4 4v8q0 4 -4 4h-116q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="31.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">si d = 6 alors</text><rect x="34" y="118" width="132" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="45.0" y="136.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">ajouter 1 à six</text><rect x="6" y="180" width="132" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="198.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire six / 1000</text></svg></figure>


1. À quoi sert la variable `six` ?
2. Que représente le nombre affiché ?
3. De quelle valeur ce nombre devrait-il être proche ? Pourquoi ?
4. Le programme affiche-t-il toujours le même nombre ?

::: corrige
1. Elle compte le nombre de $6$ obtenus.
2. La fréquence du $6$ sur $1\,000$ lancers simulés.
3. De $\dfrac{1}{6} \approx 0{,}167$ : pour un grand nombre de lancers, la fréquence se rapproche de la probabilité.
4. Non : les lancers sont aléatoires. Le résultat change à chaque exécution, mais il reste proche de $0{,}167$.
:::

### Niveau 4 · Comme au brevet

#### Exercice Automatismes {Brevet}
Répondre sans calculatrice.

<figure class="fig"><svg viewBox="0 0 167 141" width="167" height="141" font-family="Inter"><rect x="6" y="6" width="110" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre x à 4</text><path d="M6 38q0 -4 4 -4h116q4 0 4 4v20q0 4 -4 4h-106v28h106q4 0 4 4v8q0 4 -4 4h-116q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter 3 fois</text><rect x="20" y="62" width="139" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre x à x * 2</text><rect x="6" y="107" width="66" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="125.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire x</text></svg></figure>


1. Qu’affiche le programme ci-dessus ?
2. On remplace « répéter 3 fois » par « répéter 5 fois ». Qu’affiche-t-il ?

<figure class="fig"><svg viewBox="0 0 269 141" width="269" height="141" font-family="Inter"><rect x="6" y="6" width="226" height="27" rx="4" fill="#0FBD8C" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">stylo en position d'écriture</text><path d="M6 38q0 -4 4 -4h116q4 0 4 4v20q0 4 -4 4h-106v56h106q4 0 4 4v8q0 4 -4 4h-116q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter 3 fois</text><rect x="20" y="62" width="146" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">avancer de 70 pas</text><rect x="20" y="90" width="241" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">tourner de 120 degrés à gauche</text></svg></figure>


3. Quelle figure trace ce deuxième programme ?
4. Quel est son périmètre ?

::: corrige
1. $4$ ; $8$ ; $16$ ; $32$ : il affiche $32$.
2. $64$, puis $128$ : il affiche $128$.
3. Un triangle équilatéral de côté $70$ pas.
4. $3 \times 70 = 210$ pas
:::

#### Exercice Un programme mystère {Brevet}
<figure class="fig"><svg viewBox="0 0 343 180" width="343" height="180" font-family="Inter"><rect x="6" y="6" width="329" height="27" rx="4" fill="#5CB1D6" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">demander « Choisis un nombre » et attendre</text><rect x="6" y="34" width="183" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre a à réponse + 3</text><rect x="6" y="62" width="183" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre b à réponse - 3</text><rect x="6" y="90" width="190" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre résultat à a * b</text><rect x="6" y="118" width="168" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="136.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">ajouter 9 à résultat</text><rect x="6" y="146" width="117" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="164.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire résultat</text></svg></figure>


1. Vérifier que le programme affiche $25$ si on choisit $5$.
2. Qu’affiche-t-il si on choisit $-4$ ?
3. Emma affirme : « Le programme affiche toujours le carré du nombre choisi. » A-t-elle raison ? Le démontrer.
4. Quels nombres peut-on choisir pour que le programme affiche $144$ ?

::: corrige
1. $5 + 3 = 8$ ; $5 - 3 = 2$ ; $8 \times 2 = 16$ ; $16 + 9 = 25$.
2. $-4 + 3 = -1$ ; $-4 - 3 = -7$ ; $-1 \times (-7) = 7$ ; $7 + 9 = 16$.
3. Oui. On note $x$ le nombre choisi : $(x + 3)(x - 3) + 9 = x^2 - 9 + 9 = x^2$.
4. $x^2 = 144$ : on peut choisir $12$ ou $-12$.
:::

#### Exercice Le rectangle {Brevet}
<figure class="fig"><svg viewBox="0 0 394 253" width="394" height="253" font-family="Inter"><rect x="6" y="6" width="380" height="27" rx="4" fill="#5CB1D6" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">demander « Longueur du petit côté ? » et attendre</text><rect x="6" y="34" width="153" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre c à réponse</text><rect x="6" y="62" width="226" height="27" rx="4" fill="#0FBD8C" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">stylo en position d'écriture</text><path d="M6 94q0 -4 4 -4h116q4 0 4 4v20q0 4 -4 4h-106v112h106q4 0 4 4v8q0 4 -4 4h-116q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter 2 fois</text><rect x="20" y="118" width="168" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="136.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">avancer de 2 * c pas</text><rect x="20" y="146" width="234" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="164.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">tourner de 90 degrés à gauche</text><rect x="20" y="174" width="139" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="192.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">avancer de c pas</text><rect x="20" y="202" width="234" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="220.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">tourner de 90 degrés à gauche</text></svg></figure>


1. L’utilisateur répond $40$. Tracer la figure obtenue en prenant $1$ cm pour $20$ pas.
2. Exprimer le périmètre de la figure en fonction de $c$.
3. Quelle réponse donner pour obtenir un périmètre de $300$ pas ?
4. Exprimer l’aire de la figure en fonction de $c$.

::: corrige
1. Le lutin trace un rectangle de $80$ pas sur $40$ pas, soit $4$ cm sur $2$ cm.

<figure class="fig"><svg viewBox="0 0 178 103" width="178" height="103" font-family="Inter"><line x1="14.0" y1="89.0" x2="164.0" y2="89.0" stroke="#2F5BFF" stroke-width="2"/><line x1="164.0" y1="89.0" x2="164.0" y2="14.0" stroke="#2F5BFF" stroke-width="2"/><line x1="164.0" y1="14.0" x2="14.0" y2="14.0" stroke="#2F5BFF" stroke-width="2"/><line x1="14.0" y1="14.0" x2="14.0" y2="89.0" stroke="#2F5BFF" stroke-width="2"/><circle cx="14.0" cy="89.0" r="4" fill="#E5484D"/></svg></figure>


2. $2 \times (2c + c) = 6c$
3. $6c = 300$, donc $c = 50$ : il faut répondre $50$.
4. $2c \times c = 2c^2$
:::

#### Exercice Vrai ou faux {Contrôle}
Dire si chaque affirmation est vraie ou fausse. Justifier.

<figure class="fig"><svg viewBox="0 0 528 159" width="528" height="159" font-family="Inter"><text x="6.0" y="12.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="700">Programme A</text><text x="272.0" y="12.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="700">Programme B</text><g transform="translate(0 18)"><rect x="6" y="6" width="117" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre n à 10</text><path d="M6 38q0 -4 4 -4h218q4 0 4 4v20q0 4 -4 4h-208v28h208q4 0 4 4v8q0 4 -4 4h-218q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter jusqu'à ce que n &lt; 0</text><rect x="20" y="62" width="124" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">ajouter -3 à n</text><rect x="6" y="107" width="66" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="125.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire n</text></g><g transform="translate(266.0 18)"><rect x="6" y="6" width="226" height="27" rx="4" fill="#0FBD8C" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">stylo en position d'écriture</text><path d="M6 38q0 -4 4 -4h116q4 0 4 4v20q0 4 -4 4h-106v56h106q4 0 4 4v8q0 4 -4 4h-116q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter 3 fois</text><rect x="20" y="62" width="146" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">avancer de 70 pas</text><rect x="20" y="90" width="234" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">tourner de 60 degrés à gauche</text></g></svg></figure>


1. Le programme A affiche $-2$.
2. Le programme B trace un triangle équilatéral.
3. Pour tracer un polygone régulier à $10$ côtés, le lutin tourne de $36°$ à chaque sommet.
4. « Mettre x à x + 1 » et « ajouter 1 à x » ont le même effet.

::: corrige
1. Vrai : $n$ prend les valeurs $10$ ; $7$ ; $4$ ; $1$ ; $-2$. La boucle s’arrête quand $n < 0$.
2. Faux : le lutin tourne de $60°$ au lieu de $120°$. Il trace seulement trois côtés d’un hexagone régulier.
3. Vrai : $360 \div 10 = 36$.
4. Vrai : dans les deux cas, la valeur de $x$ augmente de $1$.
:::

#### Exercice Défi : que cherche ce programme ?
<figure class="fig"><svg viewBox="0 0 445 169" width="445" height="169" font-family="Inter"><rect x="6" y="6" width="431" height="27" rx="4" fill="#5CB1D6" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">demander « Choisis un entier supérieur à 1 » et attendre</text><rect x="6" y="34" width="110" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">mettre d à 2</text><path d="M6 66q0 -4 4 -4h386q4 0 4 4v20q0 4 -4 4h-376v28h376q4 0 4 4v8q0 4 -4 4h-386q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter jusqu'à ce que reste de ( réponse / d ) = 0</text><rect x="20" y="90" width="117" height="27" rx="4" fill="#FF8C1A" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">ajouter 1 à d</text><rect x="6" y="135" width="66" height="27" rx="4" fill="#9966FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="153.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">dire d</text></svg></figure>


1. Qu’affiche le programme pour $15$ ? Pour $49$ ? Pour $17$ ?
2. Que cherche-t-il ?
3. Comment l’utiliser pour savoir si un nombre entier est premier ?

::: corrige
1. Pour $15$ : $d = 2$ ne divise pas $15$, mais $d = 3$ oui. Il affiche $3$. Pour $49$ : il affiche $7$. Pour $17$ : il affiche $17$.
2. Il cherche le plus petit diviseur du nombre, à part $1$.
3. Le nombre est premier si le programme affiche le nombre lui-même.
:::

#### Exercice Défi : l’étoile
<figure class="fig"><svg viewBox="0 0 269 141" width="269" height="141" font-family="Inter"><rect x="6" y="6" width="226" height="27" rx="4" fill="#0FBD8C" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="17.0" y="24.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">stylo en position d'écriture</text><path d="M6 38q0 -4 4 -4h116q4 0 4 4v20q0 4 -4 4h-106v56h106q4 0 4 4v8q0 4 -4 4h-116q-4 0 -4 -4z" fill="#E09A00" stroke="#A66F00" stroke-width="1"/><text x="17.0" y="52.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">répéter 5 fois</text><rect x="20" y="62" width="153" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="80.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">avancer de 100 pas</text><rect x="20" y="90" width="241" height="27" rx="4" fill="#4C97FF" stroke="rgba(10,15,31,.35)" stroke-width="1"/><text x="31.0" y="108.0" fill="#fff" font-size="12.5" text-anchor="start" font-weight="600">tourner de 144 degrés à gauche</text></svg></figure>


1. Dessiner la figure obtenue.
2. Combien de tours complets le lutin a-t-il faits sur lui-même à la fin ?

::: corrige
1. On obtient une étoile à cinq branches.

<figure class="fig"><svg viewBox="0 0 158 152" width="158" height="152" font-family="Inter"><line x1="14.0" y1="90.4" x2="144.0" y2="90.4" stroke="#2F5BFF" stroke-width="2"/><line x1="144.0" y1="90.4" x2="38.8" y2="14.0" stroke="#2F5BFF" stroke-width="2"/><line x1="38.8" y1="14.0" x2="79.0" y2="137.6" stroke="#2F5BFF" stroke-width="2"/><line x1="79.0" y1="137.6" x2="119.2" y2="14.0" stroke="#2F5BFF" stroke-width="2"/><line x1="119.2" y1="14.0" x2="14.0" y2="90.4" stroke="#2F5BFF" stroke-width="2"/><circle cx="14.0" cy="90.4" r="4" fill="#E5484D"/></svg></figure>


2. $5 \times 144 = 720$ et $720 \div 360 = 2$ : il a fait deux tours complets.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Suivre une variable
Donner la valeur de `x` à la fin.
1. mettre `x` à $7$ ; mettre `x` à `x * 6` ; ajouter $8$ à `x`
2. mettre `x` à $-6$ ; mettre `x` à `x * 5` ; ajouter $6$ à `x`
3. mettre `x` à $1$ ; ajouter $3$ à `x` ; mettre `x` à `x * 2`
4. mettre `x` à $-6$ ; mettre `x` à `x * 5` ; ajouter $2$ à `x`
5. mettre `x` à $-1$ ; mettre `x` à `x * 3` ; ajouter $-9$ à `x`
6. mettre `x` à $-1$ ; ajouter $7$ à `x` ; mettre `x` à `x * 3`

::: corrige
1. $7 \times 6 = 42$, puis $42 + 8 = 50$
2. $(-6) \times 5 = -30$, puis $-30 + 6 = -24$
3. $1 + 3 = 4$, puis $4 \times 2 = 8$
4. $(-6) \times 5 = -30$, puis $-30 + 2 = -28$
5. $(-1) \times 3 = -3$, puis $-3 - 9 = -12$
6. $-1 + 7 = 6$, puis $6 \times 3 = 18$
:::

#### Exercice Suivre une boucle
Donner la valeur de `x` à la fin.
1. mettre `x` à $3$ ; répéter $5$ fois : ajouter $9$ à `x`
2. mettre `x` à $4$ ; répéter $3$ fois : mettre `x` à `x * 3`
3. mettre `x` à $3$ ; répéter $2$ fois : mettre `x` à `x * 2`
4. mettre `x` à $2$ ; répéter $6$ fois : ajouter $5$ à `x`
5. mettre `x` à $3$ ; répéter $6$ fois : ajouter $9$ à `x`
6. mettre `x` à $2$ ; répéter $2$ fois : mettre `x` à `x * 5`

::: corrige
1. $3 + 5 \times 9 = 48$ : $x = 48$
2. $4$ ; $12$ ; $36$ ; $108$ : $x = 108$
3. $3$ ; $6$ ; $12$ : $x = 12$
4. $2 + 6 \times 5 = 32$ : $x = 32$
5. $3 + 6 \times 9 = 57$ : $x = 57$
6. $2$ ; $10$ ; $50$ : $x = 50$
:::

#### Exercice Tracer un polygone
Écrire la boucle qui trace chaque figure.
1. Polygone régulier à $12$ côtés, avec des côtés de $30$ pas
2. Octogone régulier, avec des côtés de $60$ pas
3. Hexagone régulier, avec des côtés de $20$ pas
4. Polygone régulier à $9$ côtés, avec des côtés de $60$ pas
5. Carré, avec des côtés de $60$ pas
6. Pentagone régulier, avec des côtés de $60$ pas

::: corrige
1. répéter $12$ fois : avancer de $30$ pas, tourner de $360 \div 12 = 30$ degrés
2. répéter $8$ fois : avancer de $60$ pas, tourner de $360 \div 8 = 45$ degrés
3. répéter $6$ fois : avancer de $20$ pas, tourner de $360 \div 6 = 60$ degrés
4. répéter $9$ fois : avancer de $60$ pas, tourner de $360 \div 9 = 40$ degrés
5. répéter $4$ fois : avancer de $60$ pas, tourner de $360 \div 4 = 90$ degrés
6. répéter $5$ fois : avancer de $60$ pas, tourner de $360 \div 5 = 72$ degrés
:::

