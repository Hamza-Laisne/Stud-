---
titre: Lois de l’électricité et caractéristiques
niveau: 2de
matiere: physique-chimie
numero: 20
objectifs: Utiliser la loi des nœuds et la loi des mailles | Utiliser la loi d’Ohm | Exploiter la caractéristique d’un dipôle | Trouver un point de fonctionnement
---

## Le cours

### 1. Intensité et tension

::: rappel
- L’**intensité** $I$ du courant se mesure en **ampères** (A), avec un **ampèremètre** branché **en série**.
- La **tension** $U$ entre deux points se mesure en **volts** (V), avec un **voltmètre** branché **en dérivation**.
- Le courant sort de la borne $+$ du générateur et y revient par la borne $-$.
:::

::: def
- Un **nœud** est un point du circuit où se rejoignent au moins trois fils.
- Une **maille** est une boucle fermée du circuit.
:::

### 2. La loi des nœuds

::: formule
La somme des intensités des courants qui **arrivent** à un nœud est égale à la somme des intensités des courants qui en **repartent**.
:::

<figure class="fig"><svg viewBox="0 0 318 202" width="318" height="202" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="284.0" y1="34.0" x2="284.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="112.3" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="112.3" y1="19.0" x2="112.3" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="122.3" y1="26.0" x2="122.3" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="102.3" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="132.3" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="122.3" y1="34.0" x2="181.7" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="181.7" y="26.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="200.7" y="14.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R₁</text><line x1="219.7" y1="34.0" x2="284.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="50.0,34 61.0,28 61.0,40" fill="#FF5A4E"/><text x="56.0" y="23.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">I₁</text><line x1="34.0" y1="100.0" x2="140.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="140.0" y="92.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="159.0" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R₂</text><line x1="178.0" y1="100.0" x2="284.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="62.0,100 51.0,94 51.0,106" fill="#FF5A4E"/><text x="56.0" y="89.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">I₂</text><line x1="34.0" y1="166.0" x2="140.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="140.0" y="158.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="159.0" y="146.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R₃</text><line x1="178.0" y1="166.0" x2="284.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="62.0,166 51.0,160 51.0,172" fill="#FF5A4E"/><text x="56.0" y="155.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">I₃</text><circle cx="34.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="284.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="25.0" y="104.0" fill="#0A0F1F" font-size="13" text-anchor="end" font-weight="700">A</text><text x="293.0" y="104.0" fill="#0A0F1F" font-size="13" text-anchor="start" font-weight="700">B</text></svg><figcaption>Au nœud A : I₁ = I₂ + I₃.</figcaption></figure>


### 3. La loi des mailles

::: def
La tension entre les points A et B se note $U_{AB}$. On la représente par une flèche dirigée **de B vers A**. $U_{BA} = -U_{AB}$.
:::

::: formule
Dans une maille, la **somme des tensions est nulle**, en tenant compte des signes.
:::

::: methode Appliquer la loi des mailles
1. Choisir un sens de parcours de la maille.
2. Compter **positivement** les tensions dont la flèche est dans ce sens, **négativement** les autres.
3. Écrire que la somme est égale à $0$.
:::

<figure class="fig"><svg viewBox="0 0 350 176" width="350" height="176" font-family="Inter"><rect x="40.0" y="40.0" width="250.0" height="110.0" fill="none" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="40.0" cy="95.0" r="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="40.0" y="100.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">G</text><rect x="135.0" y="31.0" width="60.0" height="18.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="165.0" y="24.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">R₁</text><rect x="281.0" y="65.0" width="18.0" height="60.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="270.0" y="99.0" fill="#2F5BFF" font-size="13" text-anchor="end" font-weight="700">R₂</text><line x1="68.0" y1="134.0" x2="68.0" y2="59.0" stroke="#FF5A4E" stroke-width="2"/><polygon points="68.0,56.0 64.3,64.2 71.7,64.2" fill="#FF5A4E"/><text x="76.0" y="99.0" fill="#FF5A4E" font-size="14" text-anchor="start" font-weight="700">U</text><line x1="205.0" y1="62.0" x2="128.0" y2="62.0" stroke="#FF5A4E" stroke-width="2"/><polygon points="125.0,62.0 133.2,65.7 133.2,58.3" fill="#FF5A4E"/><text x="165.0" y="80.0" fill="#FF5A4E" font-size="14" text-anchor="middle" font-weight="700">U₁</text><line x1="312.0" y1="130.0" x2="312.0" y2="63.0" stroke="#FF5A4E" stroke-width="2"/><polygon points="312.0,60.0 308.3,68.2 315.7,68.2" fill="#FF5A4E"/><text x="320.0" y="100.0" fill="#FF5A4E" font-size="14" text-anchor="start" font-weight="700">U₂</text><text x="28.0" y="76.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">+</text><text x="28.0" y="124.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">−</text></svg><figcaption>Dans le sens des aiguilles d’une montre : U − U₁ − U₂ = 0, donc U = U₁ + U₂.</figcaption></figure>


### 4. La loi d’Ohm

::: formule
Aux bornes d’un conducteur ohmique (« résistance »), la tension est **proportionnelle** à l’intensité :
$$U = R \times I$$
$U$ en volts (V), $I$ en ampères (A) et $R$ en **ohms** ($\Omega$).
:::

### 5. La caractéristique d’un dipôle

::: def
La **caractéristique** d’un dipôle est la courbe qui donne $U$ en fonction de $I$, ou $I$ en fonction de $U$.
:::

::: prop
- Conducteur ohmique : une **droite qui passe par l’origine**. Pour $U$ en fonction de $I$, son coefficient directeur est $R$.
- Lampe, diode : la courbe n’est pas une droite passant par l’origine. La loi d’Ohm ne s’applique pas.
:::

::: def Le point de fonctionnement
Quand un générateur alimente un dipôle, ils ont la **même tension** et la **même intensité**. Le **point de fonctionnement** est l’**intersection** de leurs deux caractéristiques.
:::

<figure class="fig"><svg viewBox="0 0 380 244" width="380" height="244" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="98.0" y1="34.0" x2="98.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="98.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,1</text><line x1="162.0" y1="34.0" x2="162.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="162.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,2</text><line x1="226.0" y1="34.0" x2="226.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="226.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,3</text><line x1="290.0" y1="34.0" x2="290.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="290.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,4</text><line x1="354.0" y1="34.0" x2="354.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="354.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,5</text><line x1="34.0" y1="204.0" x2="354.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="208.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="161.5" x2="354.0" y2="161.5" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="165.5" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="119.0" x2="354.0" y2="119.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="123.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">4</text><line x1="34.0" y1="76.5" x2="354.0" y2="76.5" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="80.5" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">6</text><line x1="34.0" y1="34.0" x2="354.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">8</text><line x1="34.0" y1="204.0" x2="365.0" y2="204.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="368.0,204.0 361.6,201.1 361.6,206.9" fill="#0A0F1F"/><line x1="34.0" y1="204.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">U (V)</text><text x="364.0" y="237.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">I (A)</text><path d="M34.0 76.5L354.0 182.8" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M34.0 204.0L290.0 34.0" fill="none" stroke="#0E8F70" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M162.0 119.0" fill="none" stroke="#FF5A4E" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="162.0" cy="119.0" r="3.4" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="82.0" y="78.6" fill="#2F5BFF" font-size="12.5" text-anchor="start" font-weight="700">générateur</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="274.0" y="70.1" fill="#0E8F70" font-size="12.5" text-anchor="start" font-weight="700">résistance</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="178.0" y="116.9" fill="#FF5A4E" font-size="12.5" text-anchor="start" font-weight="700">point de fonctionnement</text></svg></figure>


::: exemple
Sur ce graphique, le point de fonctionnement a pour coordonnées $I = 0{,}2$ A et $U = 4$ V. La résistance vaut $R = \dfrac{4}{0{,}2} = 20$ : $20\ \Omega$.
:::

### 6. Avec Python

::: methode Tracer un nuage de points et le modéliser
```
import matplotlib.pyplot as plt
import numpy as np

I = np.array([0, 0.02, 0.04, 0.06, 0.08])
U = np.array([0, 0.95, 2.01, 3.04, 3.98])
plt.plot(I, U, 'o')

a, b = np.polyfit(I, U, 1)
plt.plot(I, a * I + b)
plt.xlabel('I (A)')
plt.ylabel('U (V)')
plt.show()
print(a, b)
```

`np.polyfit(I, U, 1)` cherche la droite $U = a \times I + b$ la plus proche des points. Ici, $a \approx 50$ et $b$ est presque nul : c’est un conducteur ohmique de résistance $50\ \Omega$ environ.
:::

## Exercices

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. Un point où se rejoignent au moins trois fils est un …
2. Une boucle fermée du circuit est une …
3. La loi d’Ohm s’écrit $U =$ …
4. Le point de fonctionnement est l’… des deux caractéristiques.

::: corrige
1. nœud
2. maille
3. $R \times I$
4. intersection
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. L’ampèremètre se branche en série.
2. $U_{AB} = U_{BA}$
3. La caractéristique d’un conducteur ohmique est une droite qui passe par l’origine.
4. La loi d’Ohm s’applique à tous les dipôles.

::: corrige
1. **Vrai.**
2. **Faux.** $U_{AB} = -U_{BA}$.
3. **Vrai.**
4. **Faux.** Elle s’applique aux **conducteurs ohmiques**, pas aux lampes ni aux diodes.
:::

#### Exercice La loi d’Ohm {Échauffement}
Calculer la grandeur manquante.
1. $R = 100\ \Omega$ et $I = 0{,}050$ A
2. $U = 12$ V et $R = 240\ \Omega$
3. $U = 6{,}0$ V et $I = 20$ mA

::: corrige
1. $U = 100 \times 0{,}050 = 5{,}0$ : $5{,}0$ V.
2. $I = \dfrac{12}{240} = 0{,}050$ : $0{,}050$ A, soit $50$ mA.
3. $R = \dfrac{6{,}0}{0{,}020} = 300$ : $300\ \Omega$.
:::

#### Exercice La loi des nœuds {Échauffement}
Trois courants $I_{1}$, $I_{2}$ et $I_{3}$ se rencontrent en un nœud N.
1. $I_{1}$ arrive en N ; $I_{2}$ et $I_{3}$ en repartent. $I_{1} = 0{,}80$ A et $I_{2} = 0{,}30$ A. Calculer $I_{3}$.
2. $I_{1}$ et $I_{2}$ arrivent ; $I_{3}$ repart. $I_{1} = 120$ mA et $I_{2} = 0{,}050$ A. Calculer $I_{3}$, en mA.

::: corrige
1. $I_{1} = I_{2} + I_{3}$, donc $I_{3} = 0{,}80 - 0{,}30 = 0{,}50$ : $0{,}50$ A.
2. $I_{3} = I_{1} + I_{2} = 120 + 50 = 170$ : $170$ mA.
:::

### Niveau 2 · Lois des circuits

#### Exercice Une seule maille {Échauffement}
Une pile de tension $9{,}0$ V alimente deux résistances en série. $R_{1} = 100\ \Omega$ et $R_{2} = 200\ \Omega$.

<figure class="fig"><svg viewBox="0 0 318 136" width="318" height="136" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="284.0" y1="34.0" x2="284.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="154.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="154.0" y1="19.0" x2="154.0" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="164.0" y1="26.0" x2="164.0" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="144.0" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="174.0" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="164.0" y1="34.0" x2="284.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="98.3" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="98.3" y="92.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="117.3" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R₁</text><line x1="136.3" y1="100.0" x2="181.7" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="181.7" y="92.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="200.7" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R₂</text><line x1="219.7" y1="100.0" x2="284.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/></svg></figure>


La tension aux bornes de $R_{1}$ est $U_{1} = 3{,}0$ V.
1. Écrire la loi des mailles, avec $U$ la tension de la pile, et $U_{1}$, $U_{2}$ celles des résistances.
2. Calculer $U_{2}$.
3. Calculer l’intensité dans $R_{1}$ avec la loi d’Ohm.
4. Vérifier avec $R_{2}$ que l’intensité est la même.

::: corrige
1. $U - U_{1} - U_{2} = 0$, donc $U = U_{1} + U_{2}$.
2. $U_{2} = 9{,}0 - 3{,}0 = 6{,}0$ : $6{,}0$ V.
3. $\dfrac{3{,}0}{100} = 0{,}030$ : $0{,}030$ A, soit $30$ mA.
4. $\dfrac{6{,}0}{200} = 0{,}030$ : c’est la même intensité.
:::

#### Exercice Deux branches
Une pile de $6{,}0$ V alimente deux résistances en dérivation. $R_{1} = 60\ \Omega$ et $R_{2} = 30\ \Omega$.

<figure class="fig"><svg viewBox="0 0 318 202" width="318" height="202" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="284.0" y1="34.0" x2="284.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="154.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="154.0" y1="19.0" x2="154.0" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="164.0" y1="26.0" x2="164.0" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="144.0" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="174.0" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="164.0" y1="34.0" x2="284.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="50.0,34 61.0,28 61.0,40" fill="#FF5A4E"/><text x="56.0" y="23.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">I</text><line x1="34.0" y1="100.0" x2="140.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="140.0" y="92.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="159.0" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R₁</text><line x1="178.0" y1="100.0" x2="284.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="62.0,100 51.0,94 51.0,106" fill="#FF5A4E"/><text x="56.0" y="89.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">I₁</text><line x1="34.0" y1="166.0" x2="140.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="140.0" y="158.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="159.0" y="146.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R₂</text><line x1="178.0" y1="166.0" x2="284.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="62.0,166 51.0,160 51.0,172" fill="#FF5A4E"/><text x="56.0" y="155.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">I₂</text><circle cx="34.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="284.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="25.0" y="104.0" fill="#0A0F1F" font-size="13" text-anchor="end" font-weight="700">A</text><text x="293.0" y="104.0" fill="#0A0F1F" font-size="13" text-anchor="start" font-weight="700">B</text></svg></figure>


1. Quelle est la tension aux bornes de chaque résistance ? Justifier avec la loi des mailles.
2. Calculer $I_{1}$ et $I_{2}$.
3. Écrire la loi des nœuds en A et calculer $I$.
4. Que devient $I_{1}$ si on débranche $R_{2}$ ?

::: corrige
1. $6{,}0$ V : dans la maille formée par la pile et $R_{1}$, $U - U_{1} = 0$ ; dans celle formée par la pile et $R_{2}$, $U - U_{2} = 0$.
2. $I_{1} = \dfrac{6{,}0}{60} = 0{,}10$ : $0{,}10$ A. $I_{2} = \dfrac{6{,}0}{30} = 0{,}20$ : $0{,}20$ A.
3. $I = I_{1} + I_{2} = 0{,}10 + 0{,}20 = 0{,}30$ : $0{,}30$ A.
4. Elle ne change pas : la tension aux bornes de $R_{1}$ est toujours $6{,}0$ V.
:::

#### Exercice Une diode électroluminescente
Une DEL fonctionne avec une tension de $2{,}0$ V et une intensité de $20$ mA. On veut l’alimenter avec une pile de $9{,}0$ V. On place une résistance de protection en série.
1. Calculer la tension aux bornes de la résistance.
2. Quelle est l’intensité dans la résistance ?
3. Calculer la valeur de la résistance.
4. On utilise une pile de $4{,}5$ V. Quelle résistance faut-il ?

::: corrige
1. $9{,}0 - 2{,}0 = 7{,}0$ : $7{,}0$ V (loi des mailles).
2. $20$ mA : le circuit est en série.
3. $\dfrac{7{,}0}{0{,}020} = 350$ : $350\ \Omega$.
4. $\dfrac{4{,}5 - 2{,}0}{0{,}020} = 125$ : $125\ \Omega$.
:::

### Niveau 3 · Caractéristiques

#### Exercice Lire une caractéristique {Échauffement}
Voici les caractéristiques de deux conducteurs ohmiques.

<figure class="fig"><svg viewBox="0 0 380 244" width="380" height="244" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="98.0" y1="34.0" x2="98.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="98.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">20</text><line x1="162.0" y1="34.0" x2="162.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="162.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">40</text><line x1="226.0" y1="34.0" x2="226.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="226.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">60</text><line x1="290.0" y1="34.0" x2="290.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="290.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">80</text><line x1="354.0" y1="34.0" x2="354.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="354.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">100</text><line x1="34.0" y1="204.0" x2="354.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="208.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="170.0" x2="354.0" y2="170.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="174.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="136.0" x2="354.0" y2="136.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="140.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">4</text><line x1="34.0" y1="102.0" x2="354.0" y2="102.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="106.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">6</text><line x1="34.0" y1="68.0" x2="354.0" y2="68.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="72.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">8</text><line x1="34.0" y1="34.0" x2="354.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">10</text><line x1="34.0" y1="204.0" x2="365.0" y2="204.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="368.0,204.0 361.6,201.1 361.6,206.9" fill="#0A0F1F"/><line x1="34.0" y1="204.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">U (V)</text><text x="364.0" y="237.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">I (mA)</text><path d="M34.0 204.0L290.0 68.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M34.0 204.0L354.0 136.0" fill="none" stroke="#0E8F70" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="277.2" y="57.8" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">A</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="334.8" y="124.1" fill="#0E8F70" font-size="12.5" text-anchor="middle" font-weight="700">B</text></svg></figure>


1. Pourquoi sait-on que ce sont des conducteurs ohmiques ?
2. Lire la tension aux bornes de A quand $I = 40$ mA.
3. Calculer la résistance de A et celle de B.
4. Sans calcul, comment voir laquelle est la plus grande ?

::: corrige
1. Leurs caractéristiques sont des droites qui passent par l’origine.
2. $4$ V
3. A : $\dfrac{4}{0{,}040} = 100$ : $100\ \Omega$. B : pour $I = 100$ mA, $U = 4$ V. $\dfrac{4}{0{,}100} = 40$ : $40\ \Omega$.
4. La droite la plus pentue a le plus grand coefficient directeur, donc la plus grande résistance : c’est A.
:::

#### Exercice La lampe est-elle ohmique ?
On mesure la tension et l’intensité pour une lampe.

| $I$ (A) | $0$ | $0{,}10$ | $0{,}15$ | $0{,}20$ | $0{,}25$ |
|---|---|---|---|---|---|
| $U$ (V) | $0$ | $0{,}60$ | $1{,}5$ | $3{,}0$ | $6{,}0$ |

1. Tracer la caractéristique $U$ en fonction de $I$.
2. Le tableau est-il un tableau de proportionnalité ? Justifier avec deux colonnes.
3. La lampe est-elle un conducteur ohmique ?
4. La tension nominale de la lampe est $6{,}0$ V. Quelle est l’intensité nominale ?

::: corrige
1. La courbe :

<figure class="fig"><svg viewBox="0 0 360 244" width="360" height="244" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="84.0" y1="34.0" x2="84.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="84.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,05</text><line x1="134.0" y1="34.0" x2="134.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="134.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,1</text><line x1="184.0" y1="34.0" x2="184.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="184.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,15</text><line x1="234.0" y1="34.0" x2="234.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="234.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,2</text><line x1="284.0" y1="34.0" x2="284.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="284.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,25</text><line x1="334.0" y1="34.0" x2="334.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="334.0" y="220.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,3</text><line x1="34.0" y1="204.0" x2="334.0" y2="204.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="208.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="179.7" x2="334.0" y2="179.7" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="183.7" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">1</text><line x1="34.0" y1="155.4" x2="334.0" y2="155.4" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="159.4" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="131.1" x2="334.0" y2="131.1" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="135.1" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">3</text><line x1="34.0" y1="106.9" x2="334.0" y2="106.9" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="110.9" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">4</text><line x1="34.0" y1="82.6" x2="334.0" y2="82.6" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="86.6" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">5</text><line x1="34.0" y1="58.3" x2="334.0" y2="58.3" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="62.3" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">6</text><line x1="34.0" y1="34.0" x2="334.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">7</text><line x1="34.0" y1="204.0" x2="345.0" y2="204.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="348.0,204.0 341.6,201.1 341.6,206.9" fill="#0A0F1F"/><line x1="34.0" y1="204.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">U (V)</text><text x="344.0" y="237.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">I (A)</text><path d="M34.0 204.0L134.0 189.4L184.0 167.6L234.0 131.1L284.0 58.3" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="34.0" cy="204.0" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="134.0" cy="189.4" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="184.0" cy="167.6" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="234.0" cy="131.1" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/><circle cx="284.0" cy="58.3" r="3.4" fill="#2F5BFF" stroke="#2F5BFF" stroke-width="1.7"/></svg></figure>


2. Non : $\dfrac{0{,}60}{0{,}10} = 6$ mais $\dfrac{6{,}0}{0{,}25} = 24$.
3. Non : sa caractéristique n’est pas une droite passant par l’origine.
4. $0{,}25$ A
:::

#### Exercice Un programme Python
```
import numpy as np

I = np.array([0, 0.010, 0.020, 0.030])
U = np.array([0, 2.2, 4.4, 6.6])
a, b = np.polyfit(I, U, 1)
print(round(a), round(b, 1))
```

1. Que représentent `I` et `U` ? Combien y a-t-il de mesures ?
2. Que calcule la ligne qui contient `polyfit` ?
3. Le programme affiche `220 0.0`. Écrire la relation entre $U$ et $I$.
4. Quel est ce dipôle ? Donner sa résistance.

::: corrige
1. Les listes des intensités (en A) et des tensions (en V). Il y a $4$ mesures.
2. Le coefficient directeur $a$ et l’ordonnée à l’origine $b$ de la droite la plus proche des points.
3. $U = 220 \times I$
4. Un conducteur ohmique de résistance $220\ \Omega$.
:::

### Niveau 4 · Problèmes

#### Exercice Trouver un point de fonctionnement
Une pile a pour caractéristique $U = 4{,}5 - 1{,}5 \times I$ ($U$ en V, $I$ en A). Elle alimente une résistance de $7{,}5\ \Omega$.
1. Quelle est la tension de la pile quand elle ne débite aucun courant ?
2. Écrire la relation entre $U$ et $I$ pour la résistance.
3. Au point de fonctionnement, les deux tensions sont égales. En déduire $I$.
4. Calculer la tension $U$.
5. Comment retrouver ces valeurs sur un graphique ?

::: corrige
1. Pour $I = 0$, $U = 4{,}5$ V.
2. $U = 7{,}5 \times I$
3. $7{,}5 \times I = 4{,}5 - 1{,}5 \times I$, donc $9{,}0 \times I = 4{,}5$ et $I = \dfrac{4{,}5}{9{,}0} = 0{,}50$ : $0{,}50$ A.
4. $U = 7{,}5 \times 0{,}50 = 3{,}75$ : $3{,}75$ V.
5. On trace les deux droites : leur point d’intersection a pour coordonnées $I = 0{,}50$ A et $U = 3{,}75$ V.
:::

#### Exercice Un circuit à deux mailles
Un générateur de tension $U = 12$ V alimente $R_{1} = 100\ \Omega$, en série avec un ensemble de deux résistances en dérivation, $R_{2}$ et $R_{3}$. La tension aux bornes de $R_{1}$ est $U_{1} = 4{,}0$ V.

<figure class="fig"><svg viewBox="0 0 318 202" width="318" height="202" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="284.0" y1="34.0" x2="284.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="112.3" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="112.3" y1="19.0" x2="112.3" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="122.3" y1="26.0" x2="122.3" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="102.3" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="132.3" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="122.3" y1="34.0" x2="181.7" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="181.7" y="26.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="200.7" y="14.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R₁</text><line x1="219.7" y1="34.0" x2="284.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="50.0,34 61.0,28 61.0,40" fill="#FF5A4E"/><text x="56.0" y="23.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">I₁</text><line x1="34.0" y1="100.0" x2="140.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="140.0" y="92.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="159.0" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R₂</text><line x1="178.0" y1="100.0" x2="284.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="62.0,100 51.0,94 51.0,106" fill="#FF5A4E"/><text x="56.0" y="89.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">I₂</text><line x1="34.0" y1="166.0" x2="140.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="140.0" y="158.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="159.0" y="146.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R₃</text><line x1="178.0" y1="166.0" x2="284.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="62.0,166 51.0,160 51.0,172" fill="#FF5A4E"/><text x="56.0" y="155.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">I₃</text><circle cx="34.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="284.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="25.0" y="104.0" fill="#0A0F1F" font-size="13" text-anchor="end" font-weight="700">A</text><text x="293.0" y="104.0" fill="#0A0F1F" font-size="13" text-anchor="start" font-weight="700">B</text></svg></figure>


1. Calculer l’intensité $I_{1}$.
2. Avec la loi des mailles, calculer la tension aux bornes de $R_{2}$.
3. Quelle est la tension aux bornes de $R_{3}$ ?
4. $R_{2} = 320\ \Omega$. Calculer $I_{2}$, puis $I_{3}$.
5. En déduire $R_{3}$. Arrondir à l’unité.

::: corrige
1. $I_{1} = \dfrac{4{,}0}{100} = 0{,}040$ : $0{,}040$ A, soit $40$ mA.
2. $U - U_{1} - U_{2} = 0$, donc $U_{2} = 12 - 4{,}0 = 8{,}0$ : $8{,}0$ V.
3. $8{,}0$ V : $R_{2}$ et $R_{3}$ forment une maille, donc $U_{3} = U_{2}$.
4. $I_{2} = \dfrac{8{,}0}{320} = 0{,}025$ : $25$ mA. Loi des nœuds : $I_{3} = 40 - 25 = 15$ : $15$ mA.
5. $R_{3} = \dfrac{8{,}0}{0{,}015} \approx 533$ : environ $533\ \Omega$.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
Le circuit est alimenté par une pile de $6{,}0$ V.

<figure class="fig"><svg viewBox="0 0 318 202" width="318" height="202" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="284.0" y1="34.0" x2="284.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="154.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="154.0" y1="19.0" x2="154.0" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="164.0" y1="26.0" x2="164.0" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="144.0" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="174.0" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="164.0" y1="34.0" x2="284.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="50.0,34 61.0,28 61.0,40" fill="#FF5A4E"/><text x="56.0" y="23.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">I</text><line x1="34.0" y1="100.0" x2="98.3" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="98.3" y="92.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="117.3" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R₁</text><line x1="136.3" y1="100.0" x2="181.7" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="181.7" y="92.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="200.7" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R₂</text><line x1="219.7" y1="100.0" x2="284.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="62.0,100 51.0,94 51.0,106" fill="#FF5A4E"/><text x="56.0" y="89.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">I₁</text><line x1="34.0" y1="166.0" x2="140.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><rect x="140.0" y="158.5" width="38.0" height="15.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="159.0" y="146.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">R₃</text><line x1="178.0" y1="166.0" x2="284.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="62.0,166 51.0,160 51.0,172" fill="#FF5A4E"/><text x="56.0" y="155.0" fill="#FF5A4E" font-size="12.5" text-anchor="middle" font-weight="700">I₃</text><circle cx="34.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="284.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="25.0" y="104.0" fill="#0A0F1F" font-size="13" text-anchor="end" font-weight="700">A</text><text x="293.0" y="104.0" fill="#0A0F1F" font-size="13" text-anchor="start" font-weight="700">B</text></svg></figure>


$R_{1} = 40\ \Omega$ ; $R_{2} = 80\ \Omega$ ; $R_{3} = 150\ \Omega$. La tension aux bornes de $R_{1}$ est $U_{1} = 2{,}0$ V.
1. Citer les nœuds du circuit.
2. Écrire la loi des mailles pour la pile, $R_{1}$ et $R_{2}$. Calculer $U_{2}$.
3. Calculer $I_{1}$ avec la loi d’Ohm. Vérifier avec $R_{2}$.
4. Quelle est la tension aux bornes de $R_{3}$ ? Calculer $I_{3}$.
5. Calculer l’intensité $I$ fournie par la pile, en mA.

::: corrige
1. A et B.
2. $U - U_{1} - U_{2} = 0$, donc $U_{2} = 6{,}0 - 2{,}0 = 4{,}0$ : $4{,}0$ V.
3. $I_{1} = \dfrac{2{,}0}{40} = 0{,}050$ : $0{,}050$ A. Avec $R_{2}$ : $\dfrac{4{,}0}{80} = 0{,}050$, c’est la même intensité.
4. $6{,}0$ V (maille formée par la pile et $R_{3}$). $I_{3} = \dfrac{6{,}0}{150} = 0{,}040$ : $0{,}040$ A.
5. $I = I_{1} + I_{3} = 50 + 40 = 90$ : $90$ mA.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Un générateur alimente un conducteur ohmique. Le graphique montre leurs deux caractéristiques, notées A et B.

<figure class="fig"><svg viewBox="0 0 380 254" width="380" height="254" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="34.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0</text><line x1="87.3" y1="34.0" x2="87.3" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="87.3" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,1</text><line x1="140.7" y1="34.0" x2="140.7" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="140.7" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,2</text><line x1="194.0" y1="34.0" x2="194.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="194.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,3</text><line x1="247.3" y1="34.0" x2="247.3" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="247.3" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,4</text><line x1="300.7" y1="34.0" x2="300.7" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="300.7" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,5</text><line x1="354.0" y1="34.0" x2="354.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="354.0" y="230.0" fill="#0A0F1F" font-size="12" text-anchor="middle" font-weight="400">0,6</text><line x1="34.0" y1="214.0" x2="354.0" y2="214.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="218.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">0</text><line x1="34.0" y1="178.0" x2="354.0" y2="178.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="182.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">2</text><line x1="34.0" y1="142.0" x2="354.0" y2="142.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="146.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">4</text><line x1="34.0" y1="106.0" x2="354.0" y2="106.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="110.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">6</text><line x1="34.0" y1="70.0" x2="354.0" y2="70.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="74.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">8</text><line x1="34.0" y1="34.0" x2="354.0" y2="34.0" stroke="#C9CFDF" stroke-width="1"/><text x="28.0" y="38.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="400">10</text><line x1="34.0" y1="214.0" x2="365.0" y2="214.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="368.0,214.0 361.6,211.1 361.6,216.9" fill="#0A0F1F"/><line x1="34.0" y1="214.0" x2="34.0" y2="25.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="34.0,22.0 31.1,28.4 36.9,28.4" fill="#0A0F1F"/><text x="42.0" y="20.0" fill="#0A0F1F" font-size="12" text-anchor="start" font-weight="600">U (V)</text><text x="364.0" y="247.0" fill="#0A0F1F" font-size="12" text-anchor="end" font-weight="600">I (A)</text><path d="M34.0 52.0L354.0 160.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M34.0 214.0L300.7 34.0" fill="none" stroke="#0E8F70" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="66.0" y="50.2" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">A</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="247.3" y="53.8" fill="#0E8F70" font-size="12.5" text-anchor="middle" font-weight="700">B</text></svg></figure>


1. Quelle caractéristique correspond au conducteur ohmique ? Justifier.
2. Calculer sa résistance.
3. Quelle est la tension du générateur quand l’intensité est nulle ?
4. Lire les coordonnées du point de fonctionnement.
5. On remplace la résistance par une résistance de $10\ \Omega$. Tracer sa caractéristique. Le nouveau point de fonctionnement a-t-il une intensité plus grande ou plus petite ?

::: corrige
1. La droite B : elle passe par l’origine.
2. Pour $I = 0{,}5$ A, $U = 10$ V. $\dfrac{10}{0{,}5} = 20$ : $20\ \Omega$.
3. $9$ V
4. $I = 0{,}3$ A et $U = 6$ V
5. La droite passe par l’origine et par le point $(0{,}4\ ;\ 4)$ : elle est moins pentue. Elle coupe la caractéristique du générateur en $I = 0{,}45$ A et $U = 4{,}5$ V : l’intensité est plus grande.
:::

#### Exercice Défi : la résistance équivalente {Approfondissement}
Deux conducteurs ohmiques $R_{1}$ et $R_{2}$ sont branchés en dérivation sous la même tension $U$.
1. Exprimer $I_{1}$ et $I_{2}$ en fonction de $U$ et des résistances.
2. Exprimer l’intensité totale $I$.
3. On remplace les deux par une seule résistance $R$ qui laisse passer la même intensité $I$ sous la tension $U$. Montrer que $\dfrac{1}{R} = \dfrac{1}{R_{1}} + \dfrac{1}{R_{2}}$.
4. Calculer $R$ pour $R_{1} = 60\ \Omega$ et $R_{2} = 30\ \Omega$. Comparer avec $R_{1}$ et $R_{2}$.

::: corrige
1. $I_{1} = \dfrac{U}{R_{1}}$ et $I_{2} = \dfrac{U}{R_{2}}$.
2. $I = I_{1} + I_{2} = \dfrac{U}{R_{1}} + \dfrac{U}{R_{2}}$.
3. $I = \dfrac{U}{R}$, donc $\dfrac{U}{R} = \dfrac{U}{R_{1}} + \dfrac{U}{R_{2}}$. On divise par $U$ : $\dfrac{1}{R} = \dfrac{1}{R_{1}} + \dfrac{1}{R_{2}}$.
4. $\dfrac{1}{R} = \dfrac{1}{60} + \dfrac{1}{30} = \dfrac{3}{60} = \dfrac{1}{20}$, donc $R = 20\ \Omega$. Elle est plus petite que chacune des deux.
:::
