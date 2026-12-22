---
titre: Suites géométriques
niveau: 1re spécialité
matiere: maths
numero: 3
objectifs: Reconnaître une suite géométrique | Calculer un terme de rang quelconque | Calculer une somme de termes | Modéliser une évolution à taux constant
---

## Le cours

### 1. Reconnaître une suite géométrique

::: def
Une suite $(u_n)$ est **géométrique** s’il existe un réel $q$ tel que, pour tout entier naturel $n$, $u_{n+1} = q \times u_n$.

Le nombre $q$ est la **raison** de la suite.
:::

On passe d’un terme au suivant en multipliant toujours par le même nombre.

::: exemple
- $3$, $6$, $12$, $24$, $48$… : suite géométrique de premier terme $3$ et de raison $2$.
- $80$, $40$, $20$, $10$, $5$… : suite géométrique de premier terme $80$ et de raison $\dfrac{1}{2}$.
- $1$, $-3$, $9$, $-27$… : suite géométrique de premier terme $1$ et de raison $-3$.
:::

::: methode Démontrer qu’une suite est géométrique, ou ne l’est pas
- **Pour démontrer qu’elle l’est**, on part de $u_{n+1}$ et on l’écrit sous la forme $q \times u_n$, où $q$ est un nombre qui ne dépend pas de $n$. Si aucun terme n’est nul, on peut aussi calculer le quotient $\dfrac{u_{n+1}}{u_n}$.
- **Pour démontrer qu’elle ne l’est pas**, il suffit de trouver deux quotients qui ne sont pas égaux, par exemple $\dfrac{u_1}{u_0} \neq \dfrac{u_2}{u_1}$.

Exemple : $u_n = 5 \times 3^n$. On a $u_{n+1} = 5 \times 3^{n+1} = 5 \times 3^n \times 3 = 3u_n$. La suite est géométrique de raison $3$.
:::

### 2. Terme général

::: prop
Si $(u_n)$ est géométrique de raison $q$, avec $q \neq 0$, alors, pour tout entier naturel $n$ :
$$u_n = u_0 \times q^n$$
Plus généralement, pour tous entiers naturels $n$ et $p$ :
$$u_n = u_p \times q^{n-p}$$
En particulier, $u_n = u_1 \times q^{n-1}$.
:::

::: exemple Démonstration
On part de $u_0$ et on multiplie par $q$ à chaque étape : $u_1 = u_0 \times q$, puis $u_2 = u_1 \times q = u_0 \times q^2$, puis $u_3 = u_0 \times q^3$. Pour arriver à $u_n$, on multiplie $n$ fois par $q$. Donc $u_n = u_0 \times q^n$.

Pour la deuxième formule : $u_p \times q^{n-p} = u_0 \times q^p \times q^{n-p} = u_0 \times q^n = u_n$.
:::

::: exemple
$(u_n)$ est géométrique de raison $2$ et $u_3 = 40$. Alors $u_{10} = u_3 \times 2^{10-3} = 40 \times 128 = 5\,120$.
:::

### 3. Évolutions à taux constant

::: prop
Une quantité qui augmente de $t$ % à chaque étape est multipliée à chaque étape par $1 + \dfrac{t}{100}$. Une quantité qui diminue de $t$ % à chaque étape est multipliée par $1 - \dfrac{t}{100}$.

Une évolution **à taux constant** se modélise donc par une suite **géométrique**. On parle de croissance ou de décroissance **exponentielle**.
:::

::: exemple
Un capital de $2\,000$ € est placé à $3$ % par an, avec intérêts composés. Au bout de $n$ années, il vaut, en euros, $c_n = 2\,000 \times 1{,}03^n$. Au bout de $10$ ans : $c_{10} = 2\,000 \times 1{,}03^{10} \approx 2\,687{,}83$ €.
:::

::: attention
Augmenter **de $3$ €** chaque année : suite arithmétique, on ajoute $3$. Augmenter **de $3$ %** chaque année : suite géométrique, on multiplie par $1{,}03$.
:::

### 4. Sens de variation et limite

::: prop
$(u_n)$ est géométrique de premier terme $u_0 > 0$ et de raison $q > 0$.
- Si $q > 1$, la suite est strictement croissante. Elle semble avoir pour limite $+\infty$.
- Si $0 < q < 1$, la suite est strictement décroissante. Elle semble avoir pour limite $0$.
- Si $q = 1$, la suite est constante.

Si $u_0 < 0$, le sens de variation est inversé : la suite est décroissante quand $q > 1$ et croissante quand $0 < q < 1$.
:::

::: exemple Démonstration dans le cas où $u_0 > 0$
$u_{n+1} - u_n = u_0q^{n+1} - u_0q^n = u_0q^n(q - 1)$. Comme $u_0 > 0$ et $q^n > 0$, cette différence a le signe de $q - 1$.
:::

::: exemple
À gauche, $u_n = 1{,}5^n$. À droite, $v_n = 8 \times 0{,}6^n$.

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 200 172" width="200" height="172" font-family="Inter"><line x1="38.0" y1="12.0" x2="38.0" y2="148.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="62.0" y1="12.0" x2="62.0" y2="148.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="86.0" y1="12.0" x2="86.0" y2="148.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="110.0" y1="12.0" x2="110.0" y2="148.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="134.0" y1="12.0" x2="134.0" y2="148.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="158.0" y1="12.0" x2="158.0" y2="148.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="182.0" y1="12.0" x2="182.0" y2="148.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="148.0" x2="182.0" y2="148.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="131.0" x2="182.0" y2="131.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="114.0" x2="182.0" y2="114.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="97.0" x2="182.0" y2="97.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="80.0" x2="182.0" y2="80.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="63.0" x2="182.0" y2="63.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="46.0" x2="182.0" y2="46.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="29.0" x2="182.0" y2="29.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="182.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="148.0" x2="191.0" y2="148.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="148.0" x2="38.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M186.0 144.0L192.0 148.0L186.0 152.0M34.0 8.0L38.0 2.0L42.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="162.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="62.0" y="162.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="162.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="110.0" y="162.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="134.0" y="162.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="158.0" y="162.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="182.0" y="162.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="135.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="118.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="101.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="84.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="67.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="50.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="33.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">7</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">8</text><circle cx="38.0" cy="131.0" r="3.4" fill="#0A0F1F"/><circle cx="62.0" cy="122.5" r="3.4" fill="#0A0F1F"/><circle cx="86.0" cy="109.8" r="3.4" fill="#0A0F1F"/><circle cx="110.0" cy="90.6" r="3.4" fill="#0A0F1F"/><circle cx="134.0" cy="61.9" r="3.4" fill="#0A0F1F"/><circle cx="158.0" cy="18.9" r="3.4" fill="#0A0F1F"/></svg></figure><figure class="fig"><svg viewBox="0 0 224 172" width="224" height="172" font-family="Inter"><line x1="38.0" y1="12.0" x2="38.0" y2="148.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="62.0" y1="12.0" x2="62.0" y2="148.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="86.0" y1="12.0" x2="86.0" y2="148.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="110.0" y1="12.0" x2="110.0" y2="148.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="134.0" y1="12.0" x2="134.0" y2="148.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="158.0" y1="12.0" x2="158.0" y2="148.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="182.0" y1="12.0" x2="182.0" y2="148.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="206.0" y1="12.0" x2="206.0" y2="148.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="148.0" x2="206.0" y2="148.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="131.0" x2="206.0" y2="131.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="114.0" x2="206.0" y2="114.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="97.0" x2="206.0" y2="97.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="80.0" x2="206.0" y2="80.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="63.0" x2="206.0" y2="63.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="46.0" x2="206.0" y2="46.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="29.0" x2="206.0" y2="29.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="206.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="148.0" x2="215.0" y2="148.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="148.0" x2="38.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M210.0 144.0L216.0 148.0L210.0 152.0M34.0 8.0L38.0 2.0L42.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="162.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="62.0" y="162.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="162.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="110.0" y="162.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="134.0" y="162.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="158.0" y="162.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="182.0" y="162.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="206.0" y="162.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">7</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="135.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="118.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="101.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="84.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="67.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="50.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="33.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">7</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">8</text><circle cx="38.0" cy="12.0" r="3.4" fill="#0A0F1F"/><circle cx="62.0" cy="66.4" r="3.4" fill="#0A0F1F"/><circle cx="86.0" cy="99.0" r="3.4" fill="#0A0F1F"/><circle cx="110.0" cy="118.6" r="3.4" fill="#0A0F1F"/><circle cx="134.0" cy="130.4" r="3.4" fill="#0A0F1F"/><circle cx="158.0" cy="137.4" r="3.4" fill="#0A0F1F"/><circle cx="182.0" cy="141.7" r="3.4" fill="#0A0F1F"/></svg></figure></div>

:::

::: attention Si la raison est négative
Si $q < 0$ et $u_0 \neq 0$, les termes changent de signe à chaque rang : la suite n’est ni croissante ni décroissante. Par exemple, $(-2)^n$ vaut $1$, $-2$, $4$, $-8$…
:::

### 5. Somme de termes consécutifs

::: thm
Pour tout réel $q \neq 1$ et tout entier naturel $n$ :
$$1 + q + q^2 + \dots + q^n = \frac{1 - q^{n+1}}{1 - q}$$
:::

::: exemple Démonstration
On note $S = 1 + q + q^2 + \dots + q^n$. On multiplie par $q$ : $qS = q + q^2 + \dots + q^n + q^{n+1}$.

On soustrait : $S - qS = 1 - q^{n+1}$, car tous les autres termes se simplifient. Donc $(1 - q)S = 1 - q^{n+1}$. Comme $q \neq 1$, on peut diviser par $1 - q$.
:::

::: prop Somme de termes d’une suite géométrique de raison $q \neq 1$
$$\text{Somme} = \text{premier terme} \times \frac{1 - q^{\,\text{nombre de termes}}}{1 - q}$$
:::

::: astuce
Quand $q > 1$, il est plus pratique d’écrire $\dfrac{q^{n+1} - 1}{q - 1}$. C’est le même nombre.
:::

::: exemple
Calculons $S = 5 + 10 + 20 + \dots + 640$.

C’est une somme de termes d’une suite géométrique de premier terme $5$ et de raison $2$. $640 = 5 \times 128 = 5 \times 2^7$ : on va du rang $0$ au rang $7$, donc il y a $8$ termes.

$S = 5 \times \dfrac{2^8 - 1}{2 - 1} = 5 \times 255 = 1\,275$
:::

## Exercices

### Niveau 1 · Reconnaître et calculer

#### Exercice {Échauffement}
Ces nombres sont les premiers termes d’une suite géométrique. Donner la raison et les deux termes suivants.
1. $2$ ; $6$ ; $18$ ; $54$
2. $400$ ; $200$ ; $100$ ; $50$
3. $1$ ; $-2$ ; $4$ ; $-8$
4. $1\,000$ ; $100$ ; $10$ ; $1$

::: corrige
1. $q = 3$ ; termes suivants : $162$ et $486$.
2. $q = 0{,}5$ ; termes suivants : $25$ et $12{,}5$.
3. $q = -2$ ; termes suivants : $16$ et $-32$.
4. $q = 0{,}1$ ; termes suivants : $0{,}1$ et $0{,}01$.
:::

#### Exercice Géométrique ou non ?
Dire si la suite est géométrique. Justifier et donner la raison quand elle existe.
1. $u_n = 7 \times 2^n$
2. $u_n = n^2 + 1$
3. $u_n = \dfrac{4}{5^n}$
4. $u_n = 3^{n+2}$

::: corrige
1. $u_{n+1} = 7 \times 2^{n+1} = 2 \times 7 \times 2^n = 2u_n$ : la suite est géométrique de raison $2$.
2. $u_0 = 1$, $u_1 = 2$ et $u_2 = 5$. $\dfrac{u_1}{u_0} = 2$ et $\dfrac{u_2}{u_1} = 2{,}5$ : la suite n’est pas géométrique.
3. $u_{n+1} = \dfrac{4}{5^{n+1}} = \dfrac{1}{5} \times \dfrac{4}{5^n} = \dfrac{1}{5}u_n$ : la suite est géométrique de raison $\dfrac{1}{5}$.
4. $u_{n+1} = 3^{n+3} = 3 \times 3^{n+2} = 3u_n$ : la suite est géométrique de raison $3$.
:::

#### Exercice Terme général {Échauffement}
$(u_n)$ est géométrique de raison $q$. Exprimer $u_n$ en fonction de $n$, puis calculer $u_5$.
1. $u_0 = 4$ et $q = 3$
2. $u_0 = 96$ et $q = \dfrac{1}{2}$
3. $u_1 = 10$ et $q = 2$
4. $u_0 = -5$ et $q = -1$

::: corrige
1. $u_n = 4 \times 3^n$ et $u_5 = 4 \times 243 = 972$.
2. $u_n = 96 \times \left(\dfrac{1}{2}\right)^n$ et $u_5 = \dfrac{96}{32} = 3$.
3. $u_n = 10 \times 2^{n-1}$ et $u_5 = 10 \times 16 = 160$.
4. $u_n = -5 \times (-1)^n$ et $u_5 = -5 \times (-1) = 5$.
:::

#### Exercice Retrouver la raison
$(u_n)$ est une suite géométrique dont tous les termes sont strictement positifs. Calculer la raison $q$ et le premier terme $u_0$.
1. $u_1 = 6$ et $u_2 = 15$
2. $u_2 = 12$ et $u_4 = 48$
3. $u_3 = 54$ et $u_5 = 6$

::: corrige
1. $q = \dfrac{15}{6} = 2{,}5$ et $u_0 = \dfrac{6}{2{,}5} = 2{,}4$.
2. $u_4 = u_2 \times q^2$, donc $q^2 = \dfrac{48}{12} = 4$. Les termes sont positifs, donc $q > 0$ et $q = 2$. $u_0 = \dfrac{12}{2^2} = 3$.
3. $q^2 = \dfrac{6}{54} = \dfrac{1}{9}$ et $q > 0$, donc $q = \dfrac{1}{3}$. $u_0 = 54 \times 3^3 = 54 \times 27 = 1\,458$.
:::

### Niveau 2 · Évolutions et variations

#### Exercice Du pourcentage à la raison {Échauffement}
Donner la raison de la suite géométrique qui modélise chaque évolution.
1. Un prix augmente de $5$ % par an.
2. Une population diminue de $12$ % par an.
3. Un nombre de bactéries double toutes les heures. La raison demandée est celle de la suite des effectifs heure par heure.
4. Le volume d’un glacier diminue de $0{,}8$ % par an.

::: corrige
1. $1 + \dfrac{5}{100} = 1{,}05$
2. $1 - \dfrac{12}{100} = 0{,}88$
3. $2$
4. $1 - \dfrac{0{,}8}{100} = 0{,}992$
:::

#### Exercice Sens de variation
Donner le sens de variation de chaque suite et conjecturer sa limite éventuelle.
1. $u_n = 3 \times 1{,}2^n$
2. $u_n = 50 \times 0{,}7^n$
3. $u_n = -2 \times 3^n$
4. $u_n = (-0{,}5)^n$

::: corrige
1. $u_0 = 3 > 0$ et $q = 1{,}2 > 1$ : la suite est strictement croissante. Elle semble avoir pour limite $+\infty$.
2. $u_0 = 50 > 0$ et $0 < 0{,}7 < 1$ : la suite est strictement décroissante. Elle semble avoir pour limite $0$.
3. $u_0 = -2 < 0$ et $q = 3 > 1$ : la suite est strictement décroissante. Elle semble avoir pour limite $-\infty$.
4. La raison est négative : les termes changent de signe, donc la suite n’est pas monotone. Les termes $1$ ; $-0{,}5$ ; $0{,}25$ ; $-0{,}125$… se rapprochent pourtant de $0$ : la suite semble avoir pour limite $0$.
:::

#### Exercice Arithmétique ou géométrique ?
Dans chaque cas, dire si $(u_n)$ est arithmétique ou géométrique, puis exprimer $u_n$ en fonction de $n$.
1. Un salaire mensuel de $1\,800$ € augmente de $30$ € par an. $u_n$ est le salaire au bout de $n$ années.
2. Un salaire mensuel de $1\,800$ € augmente de $1{,}5$ % par an. $u_n$ est le salaire au bout de $n$ années.
3. Une voiture achetée $24\,000$ € perd $20$ % de sa valeur chaque année. $u_n$ est sa valeur au bout de $n$ années.
4. Une bougie de $18$ cm perd $1{,}2$ cm par heure. $u_n$ est sa hauteur au bout de $n$ heures, tant qu’elle n’est pas entièrement consumée.

::: corrige
1. On ajoute $30$ : suite arithmétique, $u_n = 1\,800 + 30n$.
2. On multiplie par $1{,}015$ : suite géométrique, $u_n = 1\,800 \times 1{,}015^n$.
3. On multiplie par $0{,}8$ : suite géométrique, $u_n = 24\,000 \times 0{,}8^n$.
4. On soustrait $1{,}2$ : suite arithmétique, $u_n = 18 - 1{,}2n$.
:::

#### Exercice La balle qui rebondit
On lâche une balle d’une hauteur de $2$ m. À chaque rebond, elle remonte aux trois quarts de la hauteur précédente. On note $h_n$ la hauteur atteinte après $n$ rebonds, en mètres, avec $h_0 = 2$.
1. Quelle est la nature de la suite $(h_n)$ ? Exprimer $h_n$ en fonction de $n$.
2. Calculer la hauteur atteinte après $3$ rebonds, au centimètre près.
3. À la calculatrice, trouver le nombre de rebonds à partir duquel la balle remonte à moins de $20$ cm.

::: corrige
1. $h_{n+1} = 0{,}75h_n$ : la suite est géométrique de premier terme $2$ et de raison $0{,}75$. $h_n = 2 \times 0{,}75^n$.
2. $h_3 = 2 \times 0{,}75^3 = 0{,}84375$ : environ $0{,}84$ m, soit $84$ cm.
3. $20$ cm $= 0{,}2$ m. $h_8 \approx 0{,}2002$ et $h_9 \approx 0{,}150$. C’est à partir de $9$ rebonds.
:::

### Niveau 3 · Sommes

#### Exercice {Échauffement}
Calculer.
1. $1 + 2 + 2^2 + \dots + 2^9$
2. $1 + 3 + 3^2 + \dots + 3^6$
3. $1 + \dfrac{1}{2} + \dfrac{1}{4} + \dots + \dfrac{1}{2^6}$
4. $1 - 2 + 4 - 8 + \dots + (-2)^6$

::: corrige
1. $\dfrac{2^{10} - 1}{2 - 1} = 1\,023$
2. $\dfrac{3^7 - 1}{3 - 1} = \dfrac{2\,186}{2} = 1\,093$
3. $\dfrac{1 - \frac{1}{2^7}}{1 - \frac{1}{2}} = 2 \times \left(1 - \dfrac{1}{128}\right) = \dfrac{127}{64}$
4. $\dfrac{1 - (-2)^7}{1 - (-2)} = \dfrac{1 + 128}{3} = 43$
:::

#### Exercice Compter les termes
Pour chaque somme de termes d’une suite géométrique, trouver le nombre de termes, puis calculer la somme.
1. $S = 3 + 6 + 12 + \dots + 768$
2. $T = 4 + 12 + 36 + \dots + 2\,916$
3. $U = u_3 + u_4 + \dots + u_{10}$, où $u_n = 2^n$

::: corrige
1. $q = 2$ et $768 = 3 \times 256 = 3 \times 2^8$ : il y a $9$ termes. $S = 3 \times \dfrac{2^9 - 1}{2 - 1} = 3 \times 511 = 1\,533$.
2. $q = 3$ et $2\,916 = 4 \times 729 = 4 \times 3^6$ : il y a $7$ termes. $T = 4 \times \dfrac{3^7 - 1}{3 - 1} = 2 \times 2\,186 = 4\,372$.
3. Il y a $10 - 3 + 1 = 8$ termes et le premier est $u_3 = 8$. $U = 8 \times \dfrac{2^8 - 1}{2 - 1} = 8 \times 255 = 2\,040$.
:::

#### Exercice L’échiquier de Sissa
D’après une légende, le sage Sissa demande à son roi de poser des grains de riz sur les $64$ cases d’un échiquier : $1$ grain sur la première case, $2$ sur la deuxième, $4$ sur la troisième, et ainsi de suite en doublant à chaque case.
1. Combien de grains faut-il poser sur la $n$-ième case ? Et sur la $64$ᵉ ?
2. Exprimer le nombre total de grains avec une puissance de $2$. Donner sa valeur approchée en écriture scientifique, avec deux décimales.
3. Un grain de riz pèse environ $0{,}02$ g. Estimer la masse totale en tonnes.

::: corrige
1. $2^{n-1}$ grains sur la $n$-ième case, donc $2^{63}$ grains sur la dernière.
2. $1 + 2 + \dots + 2^{63} = 2^{64} - 1 \approx 1{,}84 \times 10^{19}$ grains.
3. $1{,}84 \times 10^{19} \times 0{,}02 = 3{,}68 \times 10^{17}$ g. Une tonne vaut $10^6$ g, donc la masse est d’environ $3{,}7 \times 10^{11}$ tonnes, soit $370$ milliards de tonnes. Aucun royaume ne peut fournir cette quantité.
:::

#### Exercice Une boucle pour une somme {Algorithmique}
On considère la fonction suivante.
```
def somme(n):
    u = 100
    s = 100
    for k in range(n):
        u = 1.1 * u
        s = s + u
    return s
```
1. Quelle suite et quelle somme cette fonction calcule-t-elle ?
2. Calculer à la main le nombre qu’elle devrait renvoyer pour $n = 2$.
3. Écrire une fonction `rang(S)` qui renvoie le plus petit entier $n$ tel que cette somme dépasse un nombre $S$ donné.

::: corrige
1. La suite géométrique de premier terme $u_0 = 100$ et de raison $1{,}1$. La fonction calcule $u_0 + u_1 + \dots + u_n$.
2. $100 + 110 + 121 = 331$. (Python peut afficher un nombre très légèrement différent, à cause des arrondis.)
3. Par exemple :
```
def rang(S):
    n = 0
    u = 100
    s = 100
    while s <= S:
        u = 1.1 * u
        s = s + u
        n = n + 1
    return n
```
:::

### Niveau 4 · Problèmes

#### Exercice Un placement
On place $5\,000$ € à $2$ % par an, avec intérêts composés. On note $c_n$ le capital, en euros, au bout de $n$ années.
1. Exprimer $c_{n+1}$ en fonction de $c_n$, puis $c_n$ en fonction de $n$.
2. Calculer le capital au bout de $5$ ans, arrondi au centime.
3. À la calculatrice, déterminer au bout de combien d’années le capital dépasse $6\,000$ €.
4. Quel est le taux d’évolution global sur $10$ ans, arrondi à $0{,}1$ % ?

::: corrige
1. $c_{n+1} = 1{,}02c_n$ et $c_n = 5\,000 \times 1{,}02^n$.
2. $c_5 = 5\,000 \times 1{,}02^5 \approx 5\,520{,}40$ €.
3. $c_9 \approx 5\,975{,}46$ et $c_{10} \approx 6\,094{,}97$ : au bout de $10$ ans.
4. $1{,}02^{10} \approx 1{,}219$ : le capital a augmenté d’environ $21{,}9$ %.
:::

#### Exercice Décroissance radioactive
L’iode 131 est utilisé en médecine. Tous les $8$ jours, la masse d’iode 131 présente dans un échantillon est divisée par $2$. Un échantillon en contient $40$ mg. On note $m_n$ la masse restante, en mg, au bout de $n$ périodes de $8$ jours.
1. Donner la nature de $(m_n)$ et exprimer $m_n$ en fonction de $n$.
2. Quelle masse reste-t-il au bout de $24$ jours ?
3. Au bout de combien de jours reste-t-il moins de $1$ mg pour la première fois, en comptant par périodes entières de $8$ jours ?

::: corrige
1. $m_{n+1} = \dfrac{1}{2}m_n$ : suite géométrique de premier terme $40$ et de raison $\dfrac{1}{2}$. $m_n = \dfrac{40}{2^n}$.
2. $24$ jours font $3$ périodes : $m_3 = \dfrac{40}{8} = 5$ mg.
3. $\dfrac{40}{2^n} < 1$ équivaut à $2^n > 40$. $2^5 = 32$ et $2^6 = 64$, donc $n = 6$ : au bout de $6 \times 8 = 48$ jours.
:::

#### Exercice La suite des abonnés {Bac}
Une plateforme de vidéo a $10\,000$ abonnés. Chaque mois, $10$ % des abonnés partent et $3\,000$ nouveaux s’abonnent. On note $u_n$ le nombre d’abonnés au bout de $n$ mois.
1. Calculer $u_1$ et $u_2$. La suite $(u_n)$ est-elle géométrique ? Est-elle arithmétique ?
2. Justifier que $u_{n+1} = 0{,}9u_n + 3\,000$.
3. On pose $v_n = u_n - 30\,000$. Démontrer que $(v_n)$ est géométrique de raison $0{,}9$. Donner $v_0$.
4. Exprimer $v_n$, puis $u_n$, en fonction de $n$.
5. Quelle limite peut-on conjecturer pour $(u_n)$ ? Interpréter.

::: corrige
1. $u_1 = 0{,}9 \times 10\,000 + 3\,000 = 12\,000$ et $u_2 = 0{,}9 \times 12\,000 + 3\,000 = 13\,800$. $\dfrac{u_1}{u_0} = 1{,}2$ et $\dfrac{u_2}{u_1} = 1{,}15$ : elle n’est pas géométrique. $u_1 - u_0 = 2\,000$ et $u_2 - u_1 = 1\,800$ : elle n’est pas arithmétique.
2. Il reste $90$ % des abonnés, puis $3\,000$ personnes s’ajoutent.
3. $v_{n+1} = u_{n+1} - 30\,000 = 0{,}9u_n + 3\,000 - 30\,000 = 0{,}9u_n - 27\,000 = 0{,}9(u_n - 30\,000) = 0{,}9v_n$. La suite $(v_n)$ est géométrique de raison $0{,}9$ et $v_0 = 10\,000 - 30\,000 = -20\,000$.
4. $v_n = -20\,000 \times 0{,}9^n$, donc $u_n = 30\,000 - 20\,000 \times 0{,}9^n$.
5. $0{,}9^n$ semble avoir pour limite $0$, donc $(u_n)$ semble avoir pour limite $30\,000$. À long terme, la plateforme aurait environ $30\,000$ abonnés.
:::

#### Exercice Vrai ou faux ?
Justifier chaque réponse.
1. Si une suite est géométrique de raison $2$, elle est croissante.
2. La suite définie par $u_n = 4^n \times 5$ est géométrique de raison $5$.
3. Une quantité qui augmente de $10$ % par an a doublé au bout de $10$ ans.
4. Si $(u_n)$ est géométrique de raison $q$, alors la suite $(u_n^2)$ est géométrique.

::: corrige
1. Faux : si le premier terme est $-1$, on obtient $-1$, $-2$, $-4$… qui est décroissante.
2. Faux : $u_{n+1} = 4^{n+1} \times 5 = 4u_n$. La raison est $4$.
3. Faux : $1{,}1^{10} \approx 2{,}59$. Elle a plus que doublé. C’est au bout de $8$ ans que la quantité dépasse le double, car $1{,}1^7 \approx 1{,}95$ et $1{,}1^8 \approx 2{,}14$.
4. Vrai : $u_{n+1}^2 = (qu_n)^2 = q^2u_n^2$. La suite $(u_n^2)$ est géométrique de raison $q^2$.
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. $(u_n)$ est géométrique de raison $3$ et $u_2 = 18$. Calculer $u_0$, puis exprimer $u_n$ en fonction de $n$.
2. La suite définie par $v_n = \dfrac{2^n}{7}$ est-elle géométrique ? Justifier.
3. Calculer $S = 2 + 6 + 18 + \dots + 1\,458$.
4. En 2026, une forêt compte $20\,000$ arbres. Chaque année, on perd $4$ % des arbres et on n’en replante aucun. On note $a_n$ le nombre d’arbres en $2026 + n$.
   a. Exprimer $a_n$ en fonction de $n$.
   b. La suite $(a_n)$ est-elle croissante ? Quelle limite peut-on conjecturer ?
   c. On donne $0{,}96^{16} \approx 0{,}520$, $0{,}96^{17} \approx 0{,}4996$ et $0{,}96^{18} \approx 0{,}480$. En quelle année la forêt aura-t-elle perdu la moitié de ses arbres ?

::: corrige
1. $u_2 = u_0 \times 3^2$, donc $u_0 = \dfrac{18}{9} = 2$ et $u_n = 2 \times 3^n$.
2. $v_{n+1} = \dfrac{2^{n+1}}{7} = 2 \times \dfrac{2^n}{7} = 2v_n$ : la suite est géométrique de raison $2$.
3. $q = 3$ et $1\,458 = 2 \times 729 = 2 \times 3^6$ : il y a $7$ termes. $S = 2 \times \dfrac{3^7 - 1}{3 - 1} = 2\,186$.
4. a. $a_n = 20\,000 \times 0{,}96^n$
   b. $a_0 > 0$ et $0 < 0{,}96 < 1$ : la suite est strictement décroissante. Elle semble avoir pour limite $0$.
   c. On cherche le premier rang où $0{,}96^n \leqslant 0{,}5$. C’est $n = 17$ : en $2026 + 17 = 2043$.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. Démontrer que, pour tout réel $q \neq 1$ et tout entier naturel $n$, $1 + q + \dots + q^n = \dfrac{1 - q^{n+1}}{1 - q}$.
2. Calculer $1 + 5 + 5^2 + 5^3 + 5^4$ de deux façons.
3. $(u_n)$ est définie par $u_0 = 6$ et $u_{n+1} = 0{,}5u_n + 2$. On pose $v_n = u_n - 4$.
   a. Calculer $u_1$ et $u_2$.
   b. Démontrer que $(v_n)$ est géométrique. Préciser sa raison et son premier terme.
   c. En déduire que $u_n = 4 + 2 \times 0{,}5^n$.
   d. Quel est le sens de variation de $(u_n)$ ?
4. Écrire une fonction Python qui renvoie le premier rang $n$ tel que $u_n < 4{,}001$.

::: corrige
1. Voir le cours : on pose $S = 1 + q + \dots + q^n$ et on calcule $S - qS = 1 - q^{n+1}$.
2. Directement : $1 + 5 + 25 + 125 + 625 = 781$. Avec la formule : $\dfrac{5^5 - 1}{5 - 1} = \dfrac{3\,124}{4} = 781$.
3. a. $u_1 = 3 + 2 = 5$ et $u_2 = 2{,}5 + 2 = 4{,}5$.
   b. $v_{n+1} = u_{n+1} - 4 = 0{,}5u_n - 2 = 0{,}5(u_n - 4) = 0{,}5v_n$. La suite $(v_n)$ est géométrique de raison $0{,}5$ et de premier terme $v_0 = 6 - 4 = 2$.
   c. $v_n = 2 \times 0{,}5^n$ et $u_n = v_n + 4$.
   d. $u_{n+1} - u_n = 2 \times 0{,}5^n \times (0{,}5 - 1) = -0{,}5^n < 0$ : la suite est strictement décroissante.
4. Par exemple :
```
def rang():
    n = 0
    u = 6
    while u >= 4.001:
        u = 0.5 * u + 2
        n = n + 1
    return n
```
:::

#### Exercice Défi : rembourser un emprunt {Approfondissement}
On emprunte $10\,000$ € au taux de $3$ % par an. À la fin de chaque année, la banque ajoute $3$ % d’intérêts à la somme encore due, puis on rembourse une somme fixe $A$, appelée annuité. On note $d_n$ la somme encore due, en euros, au bout de $n$ années.
1. Exprimer $d_{n+1}$ en fonction de $d_n$ et de $A$.
2. Vérifier que $d_2 = 10\,000 \times 1{,}03^2 - A(1 + 1{,}03)$, puis que $d_3 = 10\,000 \times 1{,}03^3 - A(1 + 1{,}03 + 1{,}03^2)$.
3. On admet que cette formule se généralise. On veut avoir tout remboursé en $5$ ans. Montrer que $A = \dfrac{10\,000 \times 0{,}03 \times 1{,}03^5}{1{,}03^5 - 1}$.
4. Calculer $A$, arrondi au centime. Combien aura-t-on payé en tout ?

::: corrige
1. $d_{n+1} = 1{,}03d_n - A$
2. $d_1 = 10\,000 \times 1{,}03 - A$, donc $d_2 = 1{,}03d_1 - A = 10\,000 \times 1{,}03^2 - 1{,}03A - A = 10\,000 \times 1{,}03^2 - A(1 + 1{,}03)$. On recommence : $d_3 = 1{,}03d_2 - A = 10\,000 \times 1{,}03^3 - A(1{,}03 + 1{,}03^2) - A$, d’où le résultat.
3. $d_5 = 10\,000 \times 1{,}03^5 - A(1 + 1{,}03 + \dots + 1{,}03^4)$. La somme entre parenthèses vaut $\dfrac{1{,}03^5 - 1}{0{,}03}$. $d_5 = 0$ donne $A \times \dfrac{1{,}03^5 - 1}{0{,}03} = 10\,000 \times 1{,}03^5$, d’où la formule.
4. $A \approx 2\,183{,}55$ €. En tout : $5 \times 2\,183{,}55 = 10\,917{,}75$ €, dont environ $918$ € d’intérêts.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Terme général
La suite $(u_n)$ est géométrique de raison $q$. Exprimer $u_n$ en fonction de $n$, puis calculer $u_4$.
1. $u_0 = 8$ et $q = 2$
2. $u_0 = 32$ et $q = \dfrac{1}{2}$
3. $u_0 = 3$ et $q = 2$
4. $u_0 = -4$ et $q = -3$
5. $u_0 = -3$ et $q = -2$
6. $u_0 = 1$ et $q = 2$
7. $u_0 = -9$ et $q = 5$
8. $u_0 = 243$ et $q = \dfrac{1}{3}$

::: corrige
1. $u_n = 8 \times 2^n$ et $u_4 = 128$
2. $u_n = 32 \times \left(\dfrac{1}{2}\right)^n$ et $u_4 = 2$
3. $u_n = 3 \times 2^n$ et $u_4 = 48$
4. $u_n = -4 \times (-3)^n$ et $u_4 = -324$
5. $u_n = -3 \times (-2)^n$ et $u_4 = -48$
6. $u_n = 1 \times 2^n$ et $u_4 = 16$
7. $u_n = -9 \times 5^n$ et $u_4 = -5\,625$
8. $u_n = 243 \times \left(\dfrac{1}{3}\right)^n$ et $u_4 = 3$
:::

#### Exercice Sommes
Calculer ces sommes de termes consécutifs d’une suite géométrique.
1. $4 + 8 + 16 + \dots + 256$
2. $4 + 12 + 36 + \dots + 972$
3. $1 + 2 + 4 + \dots + 32$
4. $9 + 27 + 81 + \dots + 2\,187$
5. $9 + 18 + 36 + \dots + 2\,304$
6. $1 + 3 + 9 + \dots + 729$
7. $9 + 18 + 36 + \dots + 288$
8. $4 + 16 + 64 + \dots + 1\,024$

::: corrige
1. 7 termes : $4 \times \dfrac{2^{7} - 1}{2 - 1} = 508$
2. 6 termes : $4 \times \dfrac{3^{6} - 1}{3 - 1} = 1\,456$
3. 6 termes : $\dfrac{2^{6} - 1}{2 - 1} = 63$
4. 6 termes : $9 \times \dfrac{3^{6} - 1}{3 - 1} = 3\,276$
5. 9 termes : $9 \times \dfrac{2^{9} - 1}{2 - 1} = 4\,599$
6. 7 termes : $\dfrac{3^{7} - 1}{3 - 1} = 1\,093$
7. 6 termes : $9 \times \dfrac{2^{6} - 1}{2 - 1} = 567$
8. 5 termes : $4 \times \dfrac{4^{5} - 1}{4 - 1} = 1\,364$
:::

#### Exercice Arithmétique ou géométrique ?
Dire si la suite $(u_n)$ est arithmétique, géométrique, ou ni l’une ni l’autre. Donner la raison quand elle existe.
1. $u_n = \dfrac{4}{4^n}$
2. $u_0 = 4$ et $u_{n+1} = -4u_n$
3. $u_n = n^2 + 5$
4. $u_n = n^2 + 4$
5. $u_n = \dfrac{9}{5^n}$
6. $u_0 = 6$ et $u_{n+1} = 2u_n + 3$
7. $u_n = 2n + 1$
8. $u_n = 3 \times 2^n$
9. $u_n = n^2 - 2$
10. $u_0 = 2$ et $u_{n+1} = u_n + 2$

::: corrige
1. Géométrique de raison $\dfrac{1}{4}$.
2. Géométrique de raison $-4$.
3. Ni l’une ni l’autre : $u_0 = 5$, $u_1 = 6$ et $u_2 = 9$.
4. Ni l’une ni l’autre : $u_0 = 4$, $u_1 = 5$ et $u_2 = 8$.
5. Géométrique de raison $\dfrac{1}{5}$.
6. Ni l’une ni l’autre : $u_1 = 15$ et $u_2 = 33$.
7. Arithmétique de raison $2$.
8. Géométrique de raison $2$.
9. Ni l’une ni l’autre : $u_0 = -2$, $u_1 = -1$ et $u_2 = 2$.
10. Arithmétique de raison $2$.
:::
