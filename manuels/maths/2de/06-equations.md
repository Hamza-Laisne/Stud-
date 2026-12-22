---
titre: Équations
niveau: 2de
matiere: maths
numero: 6
objectifs: Résoudre une équation du premier degré | Résoudre une équation produit nul | Résoudre x² = a et une équation quotient | Isoler une variable dans une formule
---

## Le cours

### 1. Équations du premier degré

::: def
**Résoudre une équation**, c’est trouver toutes les valeurs de l’inconnue pour lesquelles l’égalité est vraie. L’ensemble des solutions se note souvent $S$.
:::

::: methode
On regroupe les termes en $x$ d’un côté et les nombres de l’autre, puis on divise par le coefficient de $x$.
:::

::: exemple Résoudre $5x - 7 = 2x + 8$
$5x - 2x = 8 + 7$
$3x = 15$
$x = 5$

Vérification : $5 \times 5 - 7 = 18$ et $2 \times 5 + 8 = 18$. Donc $S = \{5\}$.
:::

### 2. Équation produit nul

::: prop
Un produit de facteurs est nul si, et seulement si, au moins un des facteurs est nul :
$$A \times B = 0 \quad \text{équivaut à} \quad A = 0 \text{ ou } B = 0$$
:::

::: exemple Résoudre $(2x - 3)(x + 5) = 0$
$2x - 3 = 0$ ou $x + 5 = 0$

$x = \dfrac{3}{2}$ ou $x = -5$, donc $S = \left\{-5 \,;\, \dfrac{3}{2}\right\}$.
:::

::: methode Se ramener à un produit nul
Pour résoudre $x^2 = 7x$ :
1. on met tout du même côté : $x^2 - 7x = 0$ ;
2. on factorise : $x(x - 7) = 0$ ;
3. on applique la propriété : $x = 0$ ou $x = 7$. Donc $S = \{0 \,;\, 7\}$.
:::

::: attention
On ne divise jamais les deux membres par $x$ : on perdrait la solution $0$.
:::

### 3. L’équation $x^2 = a$

::: prop
- Si $a > 0$, l’équation $x^2 = a$ a deux solutions : $-\sqrt{a}$ et $\sqrt{a}$.
- Si $a = 0$, elle a une seule solution : $0$.
- Si $a < 0$, elle n’a pas de solution dans $\mathbb{R}$, car un carré n’est jamais négatif.
:::

::: exemple
- $x^2 = 20$ : $S = \left\{-2\sqrt{5} \,;\, 2\sqrt{5}\right\}$.
- $x^2 + 4 = 0$ s’écrit $x^2 = -4$ : $S = \varnothing$.
:::

### 4. Équations quotient

::: prop
Un quotient $\dfrac{A}{B}$ est nul si, et seulement si, $A = 0$ **et** $B \neq 0$.
:::

::: methode
1. On cherche les valeurs interdites.
2. On résout l’équation : un produit en croix, ou « numérateur égal à $0$ ».
3. On élimine les solutions qui sont des valeurs interdites.
:::

::: exemple Résoudre $\dfrac{x + 4}{x - 1} = 3$
Valeur interdite : $1$. Pour $x \neq 1$ :

$x + 4 = 3(x - 1)$
$x + 4 = 3x - 3$
$7 = 2x$, donc $x = \dfrac{7}{2}$.

$\dfrac{7}{2} \neq 1$, donc $S = \left\{\dfrac{7}{2}\right\}$.
:::

### 5. Isoler une variable

::: exemple
La loi d’Ohm s’écrit $U = R \times I$. Pour exprimer $I$ en fonction de $U$ et $R$ (avec $R \neq 0$), on divise les deux membres par $R$ : $I = \dfrac{U}{R}$.

De même, si $3x + 2y = 12$, alors $2y = 12 - 3x$, donc $y = 6 - \dfrac{3}{2}x$.
:::

## Exercices

### Niveau 1 · Premier degré

#### Exercice {Échauffement}
Résoudre dans $\mathbb{R}$.
1. $x + 9 = 4$
2. $-6x = 15$
3. $\dfrac{x}{4} = -3$
4. $7x - 5 = 9$
5. $3 - 2x = 11$

::: corrige
1. $x = -5$
2. $x = -\dfrac{15}{6} = -\dfrac{5}{2}$
3. $x = -12$
4. $7x = 14$, donc $x = 2$.
5. $-2x = 8$, donc $x = -4$.
:::

#### Exercice Des deux côtés
Résoudre dans $\mathbb{R}$.
1. $8x - 3 = 5x + 12$
2. $4(x - 2) = 7x + 1$
3. $\dfrac{2x + 1}{3} = 5$
4. $\dfrac{x}{2} - \dfrac{x}{3} = 4$
5. $2(3x - 1) = 6x + 5$

::: corrige
1. $3x = 15$, donc $x = 5$.
2. $4x - 8 = 7x + 1$, donc $-9 = 3x$ et $x = -3$.
3. $2x + 1 = 15$, donc $x = 7$.
4. $\dfrac{3x}{6} - \dfrac{2x}{6} = 4$, donc $\dfrac{x}{6} = 4$ et $x = 24$.
5. En développant, on obtient $6x - 2 = 6x + 5$. En soustrayant $6x$, il resterait « $-2$ égal à $5$ », ce qui est faux : il n’y a pas de solution, $S = \varnothing$.
:::

### Niveau 2 · Produit nul et carrés

#### Exercice Produit nul {Échauffement}
Résoudre dans $\mathbb{R}$.
1. $(x - 4)(x + 9) = 0$
2. $x(3x - 5) = 0$
3. $(2x + 1)(6 - x) = 0$
4. $(5x - 2)^2 = 0$

::: corrige
1. $x = 4$ ou $x = -9$ : $S = \{-9 \,;\, 4\}$.
2. $x = 0$ ou $3x = 5$ : $S = \left\{0 \,;\, \dfrac{5}{3}\right\}$.
3. $x = -\dfrac{1}{2}$ ou $x = 6$ : $S = \left\{-\dfrac{1}{2} \,;\, 6\right\}$.
4. $5x - 2 = 0$ : $S = \left\{\dfrac{2}{5}\right\}$.
:::

#### Exercice Avec un carré
Résoudre dans $\mathbb{R}$. Donner les valeurs exactes.
1. $x^2 = 49$
2. $x^2 = 18$
3. $x^2 = -9$
4. $3x^2 = 75$
5. $x^2 - 7 = 0$
6. $(x - 1)^2 = 16$

::: corrige
1. $S = \{-7 \,;\, 7\}$
2. $\sqrt{18} = 3\sqrt{2}$ : $S = \left\{-3\sqrt{2} \,;\, 3\sqrt{2}\right\}$
3. $S = \varnothing$
4. $x^2 = 25$ : $S = \{-5 \,;\, 5\}$
5. $x^2 = 7$ : $S = \left\{-\sqrt{7} \,;\, \sqrt{7}\right\}$
6. $x - 1 = 4$ ou $x - 1 = -4$ : $S = \{-3 \,;\, 5\}$
:::

#### Exercice Factoriser d’abord
Résoudre dans $\mathbb{R}$, après avoir factorisé.
1. $x^2 + 6x = 0$
2. $5x^2 = 2x$
3. $x^2 - 10x + 25 = 0$
4. $(x + 2)(x - 1) = 4(x + 2)$
5. $4x^2 - 9 = 0$

::: corrige
1. $x(x + 6) = 0$ : $S = \{-6 \,;\, 0\}$.
2. $5x^2 - 2x = 0$, donc $x(5x - 2) = 0$ : $S = \left\{0 \,;\, \dfrac{2}{5}\right\}$.
3. $(x - 5)^2 = 0$ : $S = \{5\}$.
4. $(x + 2)(x - 1) - 4(x + 2) = 0$, donc $(x + 2)(x - 5) = 0$ : $S = \{-2 \,;\, 5\}$.
5. $(2x - 3)(2x + 3) = 0$ : $S = \left\{-\dfrac{3}{2} \,;\, \dfrac{3}{2}\right\}$.
:::

### Niveau 3 · Équations quotient et formules

#### Exercice Quotients {Échauffement}
Résoudre dans $\mathbb{R}$. Commencer par chercher la valeur interdite.
1. $\dfrac{x - 6}{x + 2} = 0$
2. $\dfrac{10}{x} = 4$
3. $\dfrac{3x + 1}{x - 2} = 5$
4. $\dfrac{x^2 - 9}{x - 3} = 0$

::: corrige
1. Valeur interdite : $-2$. $x - 6 = 0$ donne $x = 6$ : $S = \{6\}$.
2. Valeur interdite : $0$. $10 = 4x$ donne $x = \dfrac{5}{2}$ : $S = \left\{\dfrac{5}{2}\right\}$.
3. Valeur interdite : $2$. $3x + 1 = 5x - 10$, donc $11 = 2x$ : $S = \left\{\dfrac{11}{2}\right\}$.
4. Valeur interdite : $3$. $x^2 = 9$ donne $x = 3$ ou $x = -3$. Mais $3$ est interdite : $S = \{-3\}$.
:::

#### Exercice Isoler
Dans chaque formule, exprimer la variable demandée en fonction des autres. Toutes les grandeurs sont strictement positives.
1. $d = v \times t$ ; exprimer $t$.
2. $P = 2(L + \ell)$ ; exprimer $\ell$.
3. $V = \pi r^2 h$ ; exprimer $h$.
4. $S = \pi r^2$ ; exprimer $r$.
5. $E = \dfrac{1}{2}mv^2$ ; exprimer $v$.

::: corrige
1. $t = \dfrac{d}{v}$
2. $\dfrac{P}{2} = L + \ell$, donc $\ell = \dfrac{P}{2} - L$.
3. $h = \dfrac{V}{\pi r^2}$
4. $r^2 = \dfrac{S}{\pi}$ et $r$ est positif, donc $r = \sqrt{\dfrac{S}{\pi}}$.
5. $v^2 = \dfrac{2E}{m}$ et $v$ est positif, donc $v = \sqrt{\dfrac{2E}{m}}$.
:::

#### Exercice Une relation entre $x$ et $y$
Exprimer $y$ en fonction de $x$.
1. $x + y = 10$
2. $4x - y = 3$
3. $5x + 2y = 8$
4. $x - 3y + 6 = 0$

::: corrige
1. $y = 10 - x$
2. $y = 4x - 3$
3. $2y = 8 - 5x$, donc $y = 4 - \dfrac{5}{2}x$.
4. $3y = x + 6$, donc $y = \dfrac{1}{3}x + 2$.
:::

### Niveau 4 · Problèmes

#### Exercice Les notes
Inès a eu $11$, $14$ et $9$ à trois contrôles de même coefficient. Quelle note doit-elle avoir au quatrième pour obtenir $12$ de moyenne ?

::: corrige
On note $x$ la quatrième note : $\dfrac{11 + 14 + 9 + x}{4} = 12$, donc $34 + x = 48$ et $x = 14$. Elle doit avoir $14$.
:::

#### Exercice Le cadre
Une photo rectangulaire mesure $20$ cm sur $14$ cm. On l’entoure d’un cadre de largeur constante $x$ cm. Le périmètre extérieur du cadre est $92$ cm.

<figure class="fig"><svg viewBox="0 0 236 178" width="236" height="178" font-family="Inter"><rect x="30.0" y="10.0" width="196.0" height="136.0" fill="#FFF3D0" stroke="#0A0F1F" stroke-width="1.7"/><rect x="58.0" y="38.0" width="140.0" height="80.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.7"/><text x="128.0" y="134.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">20 cm</text><text x="94.0" y="82.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="600">14 cm</text><line x1="30.0" y1="78.0" x2="55.0" y2="78.0" stroke="#FF5A4E" stroke-width="1.4"/><polygon points="58.0,78.0 53.4,76.0 53.4,80.0" fill="#FF5A4E"/><line x1="58.0" y1="78.0" x2="33.0" y2="78.0" stroke="#FF5A4E" stroke-width="1.4"/><polygon points="30.0,78.0 34.6,80.0 34.6,76.0" fill="#FF5A4E"/><text x="44.0" y="70.0" fill="#FF5A4E" font-size="14" text-anchor="middle" font-weight="700" font-style="italic">x</text></svg></figure>


Calculer la largeur $x$ du cadre.

::: corrige
Les dimensions extérieures sont $20 + 2x$ et $14 + 2x$. Le périmètre est $2(20 + 2x + 14 + 2x) = 68 + 8x$.

$68 + 8x = 92$, donc $8x = 24$ et $x = 3$. Le cadre mesure $3$ cm de large.
:::

#### Exercice Même aire
Un carré a pour côté $x$ cm, avec $x > 0$. Un rectangle a pour dimensions $x$ cm et $9$ cm. Un triangle a pour base $4x$ cm et pour hauteur $x$ cm.
1. Pour quelle valeur de $x$ le carré et le rectangle ont-ils la même aire ?
2. Pour quelle valeur de $x$ le triangle a-t-il une aire de $50$ cm² ?

::: corrige
1. $x^2 = 9x$, donc $x(x - 9) = 0$ : $x = 0$ ou $x = 9$. Comme $x > 0$, $x = 9$.
2. L’aire du triangle est $\dfrac{4x \times x}{2} = 2x^2$. $2x^2 = 50$ donne $x^2 = 25$, donc $x = 5$ ou $x = -5$. Comme $x > 0$, $x = 5$.
:::

#### Exercice Chute libre {Physique}
Un objet tombe sans vitesse initiale. Si on néglige les frottements de l’air, la distance parcourue, en mètres, au bout de $t$ secondes est $d = 4{,}9t^2$.
1. Quelle distance parcourt-il en $2$ s ?
2. On lâche l’objet du haut d’une tour de $78{,}4$ m. Au bout de combien de temps touche-t-il le sol ?
3. Exprimer $t$ en fonction de $d$.

::: corrige
1. $4{,}9 \times 2^2 = 19{,}6$ m
2. $4{,}9t^2 = 78{,}4$ donne $t^2 = 16$. Comme $t \geqslant 0$, $t = 4$ s.
3. $t^2 = \dfrac{d}{4{,}9}$ et $t$ est positif, donc $t = \sqrt{\dfrac{d}{4{,}9}}$.
:::

#### Exercice Aller et retour
Un cycliste parcourt $30$ km à la vitesse de $20$ km/h, puis revient par le même chemin à la vitesse $v$, en km/h. Sa vitesse moyenne sur tout le trajet est $24$ km/h.
1. Calculer la durée totale du trajet.
2. En déduire la durée du retour, puis $v$.

::: corrige
1. Le trajet total mesure $60$ km : $60 \div 24 = 2{,}5$ h.
2. L’aller dure $30 \div 20 = 1{,}5$ h, donc le retour dure $1$ h. $v = 30 \div 1 = 30$ km/h.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
Résoudre dans $\mathbb{R}$.
1. $6x + 5 = 2x - 9$
2. $(3x + 4)(x - 8) = 0$
3. $x^2 = 45$
4. $(x + 1)^2 - 9 = 0$
5. $\dfrac{2x - 5}{x + 3} = 1$

::: corrige
1. $4x = -14$ : $S = \left\{-\dfrac{7}{2}\right\}$
2. $S = \left\{-\dfrac{4}{3} \,;\, 8\right\}$
3. $\sqrt{45} = 3\sqrt{5}$ : $S = \left\{-3\sqrt{5} \,;\, 3\sqrt{5}\right\}$
4. $(x + 1 - 3)(x + 1 + 3) = 0$, donc $(x - 2)(x + 4) = 0$ : $S = \{-4 \,;\, 2\}$
5. Valeur interdite : $-3$. $2x - 5 = x + 3$ donne $x = 8$ : $S = \{8\}$
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. Résoudre dans $\mathbb{R}$ : $4(x - 3) = 7x + 6$.
2. Résoudre dans $\mathbb{R}$ : $(5x - 1)(2x + 9) = 0$.
3. Résoudre dans $\mathbb{R}$ : $x^2 = 28$, puis $x^2 = -4$.
4. Résoudre dans $\mathbb{R}$ : $x^2 = 6x$.
5. Résoudre dans $\mathbb{R}$ : $\dfrac{3x + 1}{x - 2} = 5$.
6. Un père a $38$ ans et sa fille a $10$ ans. Dans combien d’années l’âge du père sera-t-il le double de l’âge de sa fille ?

::: corrige
1. $4x - 12 = 7x + 6$ donne $-3x = 18$ : $S = \{-6\}$
2. $S = \left\{-\dfrac{9}{2} \,;\, \dfrac{1}{5}\right\}$
3. $\sqrt{28} = 2\sqrt{7}$ : $S = \left\{-2\sqrt{7} \,;\, 2\sqrt{7}\right\}$. Un carré n’est jamais strictement négatif : $x^2 = -4$ n’a pas de solution, $S = \varnothing$.
4. $x^2 - 6x = 0$, donc $x(x - 6) = 0$ : $S = \{0 \,;\, 6\}$
5. Valeur interdite : $2$. $3x + 1 = 5x - 10$ donne $-2x = -11$ : $S = \left\{\dfrac{11}{2}\right\}$
6. On note $x$ le nombre d’années : $38 + x = 2(10 + x)$ donne $38 + x = 20 + 2x$, donc $x = 18$. Dans $18$ ans, ils auront $56$ ans et $28$ ans.
:::

#### Exercice Défi {Approfondissement}
1. Vérifier que $x^2 - 6x + 5 = (x - 3)^2 - 4$ pour tout réel $x$.
2. En déduire les solutions de l’équation $x^2 - 6x + 5 = 0$.
3. Résoudre de la même façon $x^2 + 4x - 12 = 0$.

::: corrige
1. $(x - 3)^2 - 4 = x^2 - 6x + 9 - 4 = x^2 - 6x + 5$
2. $(x - 3)^2 - 4 = (x - 3 - 2)(x - 3 + 2) = (x - 5)(x - 1)$. Donc $S = \{1 \,;\, 5\}$.
3. $x^2 + 4x - 12 = (x + 2)^2 - 16 = (x + 2 - 4)(x + 2 + 4) = (x - 2)(x + 6)$. Donc $S = \{-6 \,;\, 2\}$.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Premier degré 1
Résoudre dans $\mathbb{R}$.
1. $-2x + 1 = 4x - 4$
2. $2x + 9 = -2x - 7$
3. $6x + 3 = -x - 4$
4. $8x + 7 = 3x - 6$
5. $-x + 2 = 3x - 2$
6. $4x - 5 = -x - 11$
7. $8x + 7 = 5x - 5$
8. $-3x - 8 = x + 11$
9. $-5x + 9 = -x + 6$
10. $-7x + 8 = 4x - 3$

::: corrige
1. $x = \dfrac{5}{6}$
2. $x = -4$
3. $x = -1$
4. $x = -\dfrac{13}{5}$
5. $x = 1$
6. $x = -\dfrac{6}{5}$
7. $x = -4$
8. $x = -\dfrac{19}{4}$
9. $x = \dfrac{3}{4}$
10. $x = 1$
:::

#### Exercice Premier degré 2
Résoudre dans $\mathbb{R}$.
1. $9x + 5 = x - 11$
2. $-3x - 8 = -6x - 1$
3. $6x + 5 = -6x - 10$
4. $4x + 11 = x + 10$
5. $-5x - 4 = -7x + 5$
6. $4x + 8 = x + 1$
7. $-7x - 10 = 8x + 10$
8. $-4x + 9 = 8x - 1$
9. $-5x + 1 = x + 7$
10. $9x - 11 = -2x + 11$

::: corrige
1. $x = -2$
2. $x = \dfrac{7}{3}$
3. $x = -\dfrac{5}{4}$
4. $x = -\dfrac{1}{3}$
5. $x = \dfrac{9}{2}$
6. $x = -\dfrac{7}{3}$
7. $x = -\dfrac{4}{3}$
8. $x = \dfrac{5}{6}$
9. $x = -1$
10. $x = 2$
:::

#### Exercice Produit nul
Résoudre dans $\mathbb{R}$.
1. $(4x + 3)(4x + 9) = 0$
2. $(4x - 2)(3x + 6) = 0$
3. $(x - 1)(x + 5) = 0$
4. $(4x - 2)(4x - 4) = 0$
5. $(3x - 6)(3x + 2) = 0$
6. $(2x + 8)(-x - 2) = 0$
7. $(4x - 3)(-x - 3) = 0$
8. $(4x - 4)(-x - 3) = 0$
9. $(x + 8)(x + 7) = 0$
10. $(3x - 9)(3x - 1) = 0$

::: corrige
1. $x = -\dfrac{3}{4}$ ou $x = -\dfrac{9}{4}$
2. $x = \dfrac{1}{2}$ ou $x = -2$
3. $x = 1$ ou $x = -5$
4. $x = \dfrac{1}{2}$ ou $x = 1$
5. $x = 2$ ou $x = -\dfrac{2}{3}$
6. $x = -4$ ou $x = -2$
7. $x = \dfrac{3}{4}$ ou $x = -3$
8. $x = 1$ ou $x = -3$
9. $x = -8$ ou $x = -7$
10. $x = 3$ ou $x = \dfrac{1}{3}$
:::
