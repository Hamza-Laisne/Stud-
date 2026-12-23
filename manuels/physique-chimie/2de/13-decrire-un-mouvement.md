---
titre: Décrire un mouvement
niveau: 2de
matiere: physique-chimie
numero: 13
objectifs: Choisir un système et un référentiel | Reconnaître une trajectoire | Calculer et représenter un vecteur vitesse | Représenter des positions avec Python
---

## Le cours

### 1. Système et référentiel

::: def
- Le **système** est l’objet (ou la partie d’objet) dont on étudie le mouvement.
- Le **référentiel** est l’objet de référence par rapport auquel on décrit le mouvement. On lui associe un repère d’espace et une horloge.
:::

| Référentiel | Objet de référence | Mouvements étudiés |
|---|---|---|
| Terrestre | le sol | voiture, ballon, coureur |
| Géocentrique | le centre de la Terre | Lune, satellites |
| Héliocentrique | le centre du Soleil | planètes |

::: prop La relativité du mouvement
La description d’un mouvement **dépend du référentiel** : la trajectoire et la vitesse peuvent changer d’un référentiel à l’autre.
:::

::: exemple
Dans un train qui roule en ligne droite à vitesse constante, une passagère assise est **immobile** par rapport au train et en **mouvement** par rapport au sol. Si elle laisse tomber une balle, la trajectoire est une droite verticale dans le référentiel du train et une **courbe** dans le référentiel terrestre.
:::

::: astuce Bien choisir l’échelle
On choisit des unités adaptées : des mètres et des secondes pour un coureur, des kilomètres et des jours pour la Lune, des micromètres et des secondes pour une cellule.
:::

### 2. Le modèle du point

::: prop
On modélise souvent le système par **un point**, en général son centre. C’est plus simple, mais on **perd des informations** : la rotation du système sur lui-même, sa déformation, le mouvement de ses parties.
:::

::: def La trajectoire
La **trajectoire** d’un point est l’ensemble des positions qu’il occupe au cours du mouvement :
- une **droite** : mouvement **rectiligne** ;
- un **cercle** : mouvement **circulaire** ;
- une autre **courbe** : mouvement **curviligne**.
:::

### 3. Déplacement et vitesse

::: def Le vecteur déplacement
Si le point passe de la position M à la position M′, son **vecteur déplacement** est $\overrightarrow{MM'}$.
:::

::: formule Le vecteur vitesse moyenne
$$\vec{v}_{\text{moy}} = \dfrac{\overrightarrow{MM'}}{\Delta t}$$
$\Delta t$ est la durée du déplacement, en secondes. La norme $MM'$ est en mètres et la vitesse en m·s⁻¹. ($1$ m·s⁻¹ $= 3{,}6$ km·h⁻¹)
:::

::: prop Le vecteur vitesse en un point
Si $M_{i}$ et $M_{i+1}$ sont deux positions **très proches**, séparées d’une durée $\Delta t$ très courte, le vecteur vitesse au point $M_{i}$ est à peu près
$$\vec{v}_{i} \approx \dfrac{\overrightarrow{M_{i}M_{i+1}}}{\Delta t}$$
- **direction** : celle de la droite $(M_{i}M_{i+1})$, presque tangente à la trajectoire ;
- **sens** : celui du mouvement ;
- **norme** : $v_{i} = \dfrac{M_{i}M_{i+1}}{\Delta t}$.
:::

::: methode Représenter le vecteur vitesse au point $M_{1}$
1. Mesurer $M_{1}M_{2}$ sur le document et la convertir en longueur réelle avec l’échelle.
2. Calculer $v_{1} = \dfrac{M_{1}M_{2}}{\Delta t}$.
3. Choisir une échelle de vitesse et calculer la longueur de la flèche.
4. Tracer la flèche à partir de $M_{1}$, dans la direction et le sens de $M_{1}$ vers $M_{2}$.
:::

<figure class="fig"><svg viewBox="0 0 354 266" width="354" height="266" font-family="Inter"><line x1="12.0" y1="254.0" x2="12.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="34.0" y1="254.0" x2="34.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="56.0" y1="254.0" x2="56.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="78.0" y1="254.0" x2="78.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="100.0" y1="254.0" x2="100.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="122.0" y1="254.0" x2="122.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="144.0" y1="254.0" x2="144.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="166.0" y1="254.0" x2="166.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="188.0" y1="254.0" x2="188.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="210.0" y1="254.0" x2="210.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="232.0" y1="254.0" x2="232.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="254.0" y1="254.0" x2="254.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="276.0" y1="254.0" x2="276.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="298.0" y1="254.0" x2="298.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="320.0" y1="254.0" x2="320.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="342.0" y1="254.0" x2="342.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="254.0" x2="342.0" y2="254.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="232.0" x2="342.0" y2="232.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="210.0" x2="342.0" y2="210.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="188.0" x2="342.0" y2="188.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="166.0" x2="342.0" y2="166.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="144.0" x2="342.0" y2="144.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="122.0" x2="342.0" y2="122.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="100.0" x2="342.0" y2="100.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="78.0" x2="342.0" y2="78.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="56.0" x2="342.0" y2="56.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="34.0" x2="342.0" y2="34.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="12.0" x2="342.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><circle cx="34.0" cy="232.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="100.0" cy="144.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="188.0" cy="78.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="298.0" cy="34.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><line x1="100.0" y1="144.0" x2="141.6" y2="112.8" stroke="#FF5A4E" stroke-width="2.6"/><polygon points="144.0,111.0 134.2,113.2 139.1,119.7" fill="#FF5A4E"/><text x="118.0" y="113.0" fill="#FF5A4E" font-size="14" text-anchor="start" font-weight="700">v<tspan dy="4" font-size="74%">1</tspan></text><path d="M117.0 100.0H129.0M125.5 97.0L129.0 100.0L125.5 103.0" fill="none" stroke="#FF5A4E" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="50.0" y="244.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₀</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="114.0" y="162.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₁</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="202.0" y="96.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₂</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="312.0" y="52.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₃</text></svg><figcaption>Positions : 1 carreau pour 10 cm. Vitesse : 1 carreau pour 1 m·s⁻¹. Δt = 0,20 s.</figcaption></figure>


::: exemple
$M_{1}M_{2} = \sqrt{4^{2} + 3^{2}} = 5$ carreaux, soit $50$ cm $= 0{,}50$ m. $v_{1} = \dfrac{0{,}50}{0{,}20} = 2{,}5$ : $2{,}5$ m·s⁻¹. La flèche mesure $2{,}5$ carreaux.
:::

### 4. Mouvements rectilignes

::: prop
- **Rectiligne uniforme** : le vecteur vitesse est **constant** (direction, sens et norme). Les positions sont alignées et régulièrement espacées.
- **Rectiligne accéléré** : la norme de $\vec{v}$ **augmente**, les positions s’écartent.
- **Rectiligne ralenti** : la norme de $\vec{v}$ **diminue**, les positions se rapprochent.
:::

::: attention
Dans un mouvement **circulaire uniforme**, la norme de $\vec{v}$ est constante, mais sa **direction change** : le vecteur vitesse n’est **pas** constant.
:::

### 5. Avec Python

::: methode Représenter les positions et les vecteurs vitesse
```
import matplotlib.pyplot as plt

dt = 0.20
x = [0.1, 0.4, 0.8, 1.3]
y = [0.1, 0.5, 0.8, 1.0]
plt.plot(x, y, 'o')

for i in range(len(x) - 1):
    vx = (x[i + 1] - x[i]) / dt
    vy = (y[i + 1] - y[i]) / dt
    plt.quiver(x[i], y[i], vx, vy, angles='xy')

plt.axis('equal')
plt.show()
```

`plt.plot` place les points, `plt.quiver` trace les flèches. `vx` et `vy` sont les coordonnées du vecteur vitesse. Il n’y a pas de vecteur au dernier point, car il faut la position suivante.
:::

## Exercices

### Niveau 1 · Connaître

#### Exercice Choisir un référentiel {Échauffement}
Donner le référentiel le plus adapté pour étudier chaque mouvement.
1. un cycliste sur une piste
2. la planète Mars autour du Soleil
3. un satellite de télécommunication
4. un voyageur qui marche dans le couloir d’un train, vu par une personne assise dans ce train

::: corrige
1. Le référentiel terrestre.
2. Le référentiel héliocentrique.
3. Le référentiel géocentrique.
4. Le référentiel du train.
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. Un objet peut être immobile dans un référentiel et en mouvement dans un autre.
2. Dans un mouvement circulaire uniforme, le vecteur vitesse est constant.
3. Le vecteur vitesse a la même direction et le même sens que le vecteur déplacement entre deux positions voisines.
4. Modéliser un ballon par un point permet d’étudier sa rotation sur lui-même.

::: corrige
1. **Vrai.**
2. **Faux.** Sa norme est constante, mais sa **direction** change.
3. **Vrai.**
4. **Faux.** On **perd** cette information.
:::

#### Exercice Trajectoires {Échauffement}
Donner la nature de la trajectoire (droite, cercle ou autre courbe) dans le référentiel terrestre.
1. le centre d’un ascenseur
2. la nacelle d’une grande roue
3. un ballon de basket lancé vers le panier
4. une pierre lâchée sans vitesse du haut d’un pont

::: corrige
1. Une droite.
2. Un cercle.
3. Une courbe (mouvement curviligne).
4. Une droite verticale.
:::

#### Exercice Calculer une vitesse {Échauffement}
1. Un point parcourt en ligne droite $12$ m en $4{,}0$ s. Calculer sa vitesse moyenne.
2. Convertir $25$ m·s⁻¹ en km·h⁻¹, puis $90$ km·h⁻¹ en m·s⁻¹.
3. Deux positions voisines sont distantes de $3{,}0$ cm et séparées de $0{,}040$ s. Calculer la vitesse, en m·s⁻¹.

::: corrige
1. $\dfrac{12}{4{,}0} = 3{,}0$ : $3{,}0$ m·s⁻¹.
2. $25 \times 3{,}6 = 90$ : $90$ km·h⁻¹. $\dfrac{90}{3{,}6} = 25$ : $25$ m·s⁻¹.
3. $\dfrac{0{,}030}{0{,}040} = 0{,}75$ : $0{,}75$ m·s⁻¹.
:::

### Niveau 2 · Chronophotographies

#### Exercice Reconnaître un mouvement {Échauffement}
Les positions de trois points sont relevées à intervalles de temps égaux, de gauche à droite.

<figure class="fig"><svg viewBox="0 0 440 130" width="440" height="130" font-family="Inter"><text x="14.0" y="29.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><text x="14.0" y="69.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><text x="14.0" y="109.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><circle cx="50.0" cy="24.0" r="5.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.2"/><circle cx="96.0" cy="24.0" r="5.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.2"/><circle cx="142.0" cy="24.0" r="5.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.2"/><circle cx="188.0" cy="24.0" r="5.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.2"/><circle cx="234.0" cy="24.0" r="5.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.2"/><circle cx="280.0" cy="24.0" r="5.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.2"/><circle cx="326.0" cy="24.0" r="5.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.2"/><circle cx="372.0" cy="24.0" r="5.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.2"/><circle cx="50.0" cy="64.0" r="5.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.2"/><circle cx="64.0" cy="64.0" r="5.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.2"/><circle cx="90.0" cy="64.0" r="5.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.2"/><circle cx="128.0" cy="64.0" r="5.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.2"/><circle cx="178.0" cy="64.0" r="5.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.2"/><circle cx="240.0" cy="64.0" r="5.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.2"/><circle cx="314.0" cy="64.0" r="5.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.2"/><circle cx="400.0" cy="64.0" r="5.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.2"/><circle cx="50.0" cy="104.0" r="5.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.2"/><circle cx="140.0" cy="104.0" r="5.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.2"/><circle cx="218.0" cy="104.0" r="5.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.2"/><circle cx="284.0" cy="104.0" r="5.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.2"/><circle cx="338.0" cy="104.0" r="5.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.2"/><circle cx="380.0" cy="104.0" r="5.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.2"/><circle cx="410.0" cy="104.0" r="5.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.2"/><circle cx="428.0" cy="104.0" r="5.0" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="1.2"/></svg></figure>


1. Décrire chaque mouvement.
2. Pour chaque point, dire si le vecteur vitesse est constant.
3. Pour les points B et C, dire comment évolue la norme du vecteur vitesse.

::: corrige
1. A : rectiligne uniforme. B : rectiligne accéléré. C : rectiligne ralenti.
2. Il est constant seulement pour A.
3. B : elle augmente. C : elle diminue.
:::

#### Exercice Vitesse sur une droite
Un mobile se déplace en ligne droite. On relève sa position $x$ toutes les $0{,}10$ s.

| Position | $M_{0}$ | $M_{1}$ | $M_{2}$ | $M_{3}$ | $M_{4}$ |
|---|---|---|---|---|---|
| $x$ (m) | $0$ | $0{,}08$ | $0{,}20$ | $0{,}36$ | $0{,}56$ |

1. Calculer les vitesses $v_{0}$, $v_{1}$, $v_{2}$ et $v_{3}$.
2. Peut-on calculer $v_{4}$ ?
3. Quelle est la nature du mouvement ?
4. Calculer la vitesse moyenne entre $M_{0}$ et $M_{4}$.

::: corrige
1. $v_{0} = \dfrac{0{,}08 - 0}{0{,}10} = 0{,}80$ ; $v_{1} = \dfrac{0{,}20 - 0{,}08}{0{,}10} = 1{,}2$ ; $v_{2} = \dfrac{0{,}36 - 0{,}20}{0{,}10} = 1{,}6$ ; $v_{3} = \dfrac{0{,}56 - 0{,}36}{0{,}10} = 2{,}0$. Les vitesses sont en m·s⁻¹.
2. Non : il faudrait connaître la position suivante, $M_{5}$.
3. Rectiligne accéléré.
4. $\dfrac{0{,}56}{0{,}40} = 1{,}4$ : $1{,}4$ m·s⁻¹.
:::

#### Exercice Tracer des vecteurs vitesse
On relève quatre positions toutes les $0{,}50$ s. Un carreau représente $1$ m.

<figure class="fig"><svg viewBox="0 0 376 244" width="376" height="244" font-family="Inter"><line x1="12.0" y1="232.0" x2="12.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="34.0" y1="232.0" x2="34.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="56.0" y1="232.0" x2="56.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="78.0" y1="232.0" x2="78.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="100.0" y1="232.0" x2="100.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="122.0" y1="232.0" x2="122.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="144.0" y1="232.0" x2="144.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="166.0" y1="232.0" x2="166.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="188.0" y1="232.0" x2="188.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="210.0" y1="232.0" x2="210.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="232.0" y1="232.0" x2="232.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="254.0" y1="232.0" x2="254.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="276.0" y1="232.0" x2="276.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="298.0" y1="232.0" x2="298.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="320.0" y1="232.0" x2="320.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="342.0" y1="232.0" x2="342.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="364.0" y1="232.0" x2="364.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="232.0" x2="364.0" y2="232.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="210.0" x2="364.0" y2="210.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="188.0" x2="364.0" y2="188.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="166.0" x2="364.0" y2="166.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="144.0" x2="364.0" y2="144.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="122.0" x2="364.0" y2="122.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="100.0" x2="364.0" y2="100.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="78.0" x2="364.0" y2="78.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="56.0" x2="364.0" y2="56.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="34.0" x2="364.0" y2="34.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="12.0" x2="364.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><circle cx="34.0" cy="34.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="100.0" cy="122.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="188.0" cy="188.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="320.0" cy="188.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="50.0" y="30.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₀</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="116.0" y="118.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₁</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="192.0" y="178.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₂</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="324.0" y="178.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₃</text></svg></figure>


1. Calculer les distances $M_{0}M_{1}$, $M_{1}M_{2}$ et $M_{2}M_{3}$, en mètres.
2. Calculer les vitesses $v_{0}$, $v_{1}$ et $v_{2}$.
3. Reproduire la figure et tracer $\vec{v}_{0}$, $\vec{v}_{1}$ et $\vec{v}_{2}$, avec un carreau pour $4$ m·s⁻¹.
4. Le vecteur vitesse change-t-il entre $M_{0}$ et $M_{1}$ ?

::: corrige
1. $M_{0}M_{1} = \sqrt{3^{2} + 4^{2}} = 5$ m ; $M_{1}M_{2} = \sqrt{4^{2} + 3^{2}} = 5$ m ; $M_{2}M_{3} = 6$ m.
2. $v_{0} = \dfrac{5}{0{,}50} = 10$ ; $v_{1} = \dfrac{5}{0{,}50} = 10$ ; $v_{2} = \dfrac{6}{0{,}50} = 12$. Les vitesses sont en m·s⁻¹.
3. Les flèches mesurent $\dfrac{10}{4} = 2{,}5$ ; $2{,}5$ et $\dfrac{12}{4} = 3$ carreaux.

<figure class="fig"><svg viewBox="0 0 376 244" width="376" height="244" font-family="Inter"><line x1="12.0" y1="232.0" x2="12.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="34.0" y1="232.0" x2="34.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="56.0" y1="232.0" x2="56.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="78.0" y1="232.0" x2="78.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="100.0" y1="232.0" x2="100.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="122.0" y1="232.0" x2="122.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="144.0" y1="232.0" x2="144.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="166.0" y1="232.0" x2="166.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="188.0" y1="232.0" x2="188.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="210.0" y1="232.0" x2="210.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="232.0" y1="232.0" x2="232.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="254.0" y1="232.0" x2="254.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="276.0" y1="232.0" x2="276.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="298.0" y1="232.0" x2="298.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="320.0" y1="232.0" x2="320.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="342.0" y1="232.0" x2="342.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="364.0" y1="232.0" x2="364.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="232.0" x2="364.0" y2="232.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="210.0" x2="364.0" y2="210.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="188.0" x2="364.0" y2="188.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="166.0" x2="364.0" y2="166.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="144.0" x2="364.0" y2="144.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="122.0" x2="364.0" y2="122.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="100.0" x2="364.0" y2="100.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="78.0" x2="364.0" y2="78.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="56.0" x2="364.0" y2="56.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="34.0" x2="364.0" y2="34.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="12.0" x2="364.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><circle cx="34.0" cy="34.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="100.0" cy="122.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="188.0" cy="188.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="320.0" cy="188.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><line x1="34.0" y1="34.0" x2="65.2" y2="75.6" stroke="#FF5A4E" stroke-width="2.6"/><polygon points="67.0,78.0 64.8,68.2 58.3,73.1" fill="#FF5A4E"/><text x="75.0" y="82.0" fill="#FF5A4E" font-size="14" text-anchor="start" font-weight="700">v<tspan dy="4" font-size="74%">0</tspan></text><path d="M74.0 69.0H86.0M82.5 66.0L86.0 69.0L82.5 72.0" fill="none" stroke="#FF5A4E" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="100.0" y1="122.0" x2="141.6" y2="153.2" stroke="#FF5A4E" stroke-width="2.6"/><polygon points="144.0,155.0 139.1,146.3 134.2,152.8" fill="#FF5A4E"/><text x="152.0" y="157.0" fill="#FF5A4E" font-size="14" text-anchor="start" font-weight="700">v<tspan dy="4" font-size="74%">1</tspan></text><path d="M151.0 144.0H163.0M159.5 141.0L163.0 144.0L159.5 147.0" fill="none" stroke="#FF5A4E" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="188.0" y1="188.0" x2="251.0" y2="188.0" stroke="#FF5A4E" stroke-width="2.6"/><polygon points="254.0,188.0 244.9,183.9 244.9,192.1" fill="#FF5A4E"/><text x="260.0" y="194.0" fill="#FF5A4E" font-size="14" text-anchor="start" font-weight="700">v<tspan dy="4" font-size="74%">2</tspan></text><path d="M259.0 181.0H271.0M267.5 178.0L271.0 181.0L267.5 184.0" fill="none" stroke="#FF5A4E" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="50.0" y="30.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₀</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="116.0" y="118.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₁</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="192.0" y="178.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₂</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="324.0" y="178.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₃</text></svg></figure>


4. Oui : sa norme est la même, mais sa direction change.
:::

#### Exercice Relativité d’un mouvement
Un tapis roulant avance à $0{,}80$ m·s⁻¹ par rapport au sol. Nora marche dessus à $1{,}2$ m·s⁻¹ par rapport au tapis.
1. Elle marche dans le sens du tapis. Quelle est sa vitesse par rapport au sol ?
2. Quelle est sa vitesse par rapport à une personne immobile sur le tapis ?
3. Elle marche en sens inverse. Quelle est sa vitesse par rapport au sol ? Dans quel sens avance-t-elle ?
4. À quelle vitesse doit-elle marcher en sens inverse pour rester immobile par rapport au sol ?

::: corrige
1. $1{,}2 + 0{,}80 = 2{,}0$ : $2{,}0$ m·s⁻¹.
2. $1{,}2$ m·s⁻¹
3. $1{,}2 - 0{,}80 = 0{,}40$ : $0{,}40$ m·s⁻¹, dans le sens opposé à celui du tapis.
4. $0{,}80$ m·s⁻¹
:::

### Niveau 3 · Python et documents

#### Exercice Lire un programme {Échauffement}
```
dt = 0.05
x = [0.00, 0.10, 0.20, 0.30, 0.40]
for i in range(len(x) - 1):
    v = (x[i + 1] - x[i]) / dt
    print(round(v, 2))
```

1. Que représentent `dt`, `x` et `v` ? (`x` est en mètres et `dt` en secondes.)
2. Combien de valeurs le programme affiche-t-il ?
3. Quelle valeur affiche-t-il à chaque fois ?
4. Quelle est la nature du mouvement, sachant qu’il est rectiligne ?

::: corrige
1. `dt` est la durée entre deux positions, `x` la liste des positions, `v` la vitesse.
2. Il y a $5$ positions, donc $4$ valeurs.
3. $\dfrac{0{,}10}{0{,}05} = 2{,}0$ : il affiche `2.0`, en m·s⁻¹.
4. Rectiligne uniforme : la vitesse est constante.
:::

#### Exercice Compléter un programme
On connaît les coordonnées d’un point toutes les $0{,}10$ s : `x = [0, 0.3, 0.6, 0.9]` et `y = [0, 0.4, 0.7, 0.9]` (en mètres).
1. Compléter les trois lignes pour calculer les coordonnées du vecteur vitesse au point d’indice $0$, puis sa norme.

   ```
   vx = (x[1] - ...) / 0.10
   vy = (... - y[0]) / 0.10
   v = (vx**2 + vy**2)**0.5
   ```

2. Calculer à la main `vx`, `vy` et `v`.
3. La coordonnée `vx` change-t-elle au cours du mouvement ? Et `vy` ?

::: corrige
1. `vx = (x[1] - x[0]) / 0.10` et `vy = (y[1] - y[0]) / 0.10`.
2. $\dfrac{0{,}3 - 0}{0{,}10} = 3$ ; $\dfrac{0{,}4 - 0}{0{,}10} = 4$ ; $\sqrt{3^{2} + 4^{2}} = 5$. La vitesse est $5$ m·s⁻¹.
3. `vx` reste égale à $3$ m·s⁻¹. `vy` diminue : $4$, puis $3$, puis $2$ m·s⁻¹.
:::

#### Exercice La valve du vélo
Un vélo roule en ligne droite à vitesse constante. On observe la valve d’une roue.
1. Quelle est la trajectoire de la valve dans le référentiel du vélo ?
2. Est-ce la même dans le référentiel terrestre ?
3. Quelle est la trajectoire du centre de la roue dans le référentiel terrestre ?
4. On modélise tout le vélo par le centre d’une roue. Quelle information perd-on ?

::: corrige
1. Un cercle, centré sur l’axe de la roue.
2. Non : c’est une courbe en forme d’arches, car la valve tourne et avance en même temps.
3. Une droite.
4. On perd la rotation des roues (et des pédales).
:::

### Niveau 4 · Problèmes

#### Exercice Une finale du 100 m
Voici les temps de passage d’une sprinteuse.

| Distance (m) | $0$ | $20$ | $40$ | $60$ | $80$ | $100$ |
|---|---|---|---|---|---|---|
| **Temps (s)** | $0$ | $3{,}20$ | $5{,}20$ | $7{,}10$ | $9{,}00$ | $11{,}00$ |

1. Calculer sa vitesse moyenne sur toute la course. Arrondir au dixième.
2. Calculer sa vitesse moyenne entre $40$ m et $60$ m. Arrondir au dixième.
3. Sur quelle partie du parcours son mouvement est-il presque rectiligne uniforme ?
4. Convertir la vitesse de la question 2 en km·h⁻¹. Arrondir à l’unité.

::: corrige
1. $\dfrac{100}{11{,}00} \approx 9{,}1$ : environ $9{,}1$ m·s⁻¹.
2. $\dfrac{20}{7{,}10 - 5{,}20} = \dfrac{20}{1{,}90} \approx 10{,}5$ : environ $10{,}5$ m·s⁻¹.
3. Entre $40$ m et $80$ m : elle parcourt chaque fois $20$ m en $1{,}90$ s.
4. $10{,}5 \times 3{,}6 = 37{,}8$ : environ $38$ km·h⁻¹.
:::

#### Exercice Un satellite
Un satellite tourne autour de la Terre sur un cercle de rayon $6{,}8 \times 10^{3}$ km. Il fait un tour en $93$ min, à vitesse constante. ($\pi \approx 3{,}14$)
1. Dans quel référentiel cette trajectoire est-elle un cercle ?
2. Calculer la longueur d’un tour, en kilomètres, avec deux chiffres significatifs.
3. Calculer la vitesse du satellite, en km·s⁻¹. Arrondir au dixième.
4. Son vecteur vitesse est-il constant ? Justifier.

::: corrige
1. Dans le référentiel géocentrique.
2. $2 \times 3{,}14 \times 6{,}8 \times 10^{3} \approx 4{,}3 \times 10^{4}$ : environ $4{,}3 \times 10^{4}$ km.
3. $93 \times 60 = 5\,580$ s et $\dfrac{4{,}3 \times 10^{4}}{5\,580} \approx 7{,}7$ : environ $7{,}7$ km·s⁻¹.
4. Non : sa direction change sans cesse.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
On filme un palet qui glisse en ligne droite sur la glace. Ses positions sont relevées toutes les $0{,}20$ s. Un carreau représente $20$ cm.

<figure class="fig"><svg viewBox="0 0 414 76" width="414" height="76" font-family="Inter"><line x1="12.0" y1="64.0" x2="12.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="38.0" y1="64.0" x2="38.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="64.0" y1="64.0" x2="64.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="90.0" y1="64.0" x2="90.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="116.0" y1="64.0" x2="116.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="142.0" y1="64.0" x2="142.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="168.0" y1="64.0" x2="168.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="194.0" y1="64.0" x2="194.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="220.0" y1="64.0" x2="220.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="246.0" y1="64.0" x2="246.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="272.0" y1="64.0" x2="272.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="298.0" y1="64.0" x2="298.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="324.0" y1="64.0" x2="324.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="350.0" y1="64.0" x2="350.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="376.0" y1="64.0" x2="376.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="402.0" y1="64.0" x2="402.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="64.0" x2="402.0" y2="64.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="38.0" x2="402.0" y2="38.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="12.0" x2="402.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><circle cx="38.0" cy="38.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="116.0" cy="38.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="194.0" cy="38.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="272.0" cy="38.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="350.0" cy="38.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="38.0" y="28.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₀</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="116.0" y="28.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₁</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="194.0" y="28.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₂</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="272.0" y="28.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₃</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="350.0" y="28.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₄</text></svg></figure>


1. Quel est le système ? Quel référentiel choisir ?
2. Calculer la vitesse au point $M_{1}$.
3. Calculer la vitesse au point $M_{3}$.
4. Donner la nature du mouvement. Justifier avec le vecteur vitesse.
5. Quelle longueur doit avoir la flèche de $\vec{v}_{1}$ si $1$ cm représente $1{,}5$ m·s⁻¹ ?

::: corrige
1. Le système est le palet, dans le référentiel terrestre.
2. $M_{1}M_{2} = 3$ carreaux, soit $0{,}60$ m. $\dfrac{0{,}60}{0{,}20} = 3{,}0$ : $3{,}0$ m·s⁻¹.
3. $M_{3}M_{4} = 3$ carreaux, soit $0{,}60$ m : la vitesse est aussi $3{,}0$ m·s⁻¹.
4. Le mouvement est rectiligne uniforme : le vecteur vitesse garde la même direction, le même sens et la même norme.
5. $\dfrac{3{,}0}{1{,}5} = 2{,}0$ : $2{,}0$ cm.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
On relève la position d’un ballon toutes les $0{,}10$ s. Un carreau représente $10$ cm.

<figure class="fig"><svg viewBox="0 0 354 288" width="354" height="288" font-family="Inter"><line x1="12.0" y1="276.0" x2="12.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="34.0" y1="276.0" x2="34.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="56.0" y1="276.0" x2="56.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="78.0" y1="276.0" x2="78.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="100.0" y1="276.0" x2="100.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="122.0" y1="276.0" x2="122.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="144.0" y1="276.0" x2="144.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="166.0" y1="276.0" x2="166.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="188.0" y1="276.0" x2="188.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="210.0" y1="276.0" x2="210.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="232.0" y1="276.0" x2="232.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="254.0" y1="276.0" x2="254.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="276.0" y1="276.0" x2="276.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="298.0" y1="276.0" x2="298.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="320.0" y1="276.0" x2="320.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="342.0" y1="276.0" x2="342.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="276.0" x2="342.0" y2="276.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="254.0" x2="342.0" y2="254.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="232.0" x2="342.0" y2="232.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="210.0" x2="342.0" y2="210.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="188.0" x2="342.0" y2="188.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="166.0" x2="342.0" y2="166.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="144.0" x2="342.0" y2="144.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="122.0" x2="342.0" y2="122.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="100.0" x2="342.0" y2="100.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="78.0" x2="342.0" y2="78.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="56.0" x2="342.0" y2="56.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="34.0" x2="342.0" y2="34.0" stroke="#DDE1EC" stroke-width="0.9"/><line x1="12.0" y1="12.0" x2="342.0" y2="12.0" stroke="#DDE1EC" stroke-width="0.9"/><circle cx="34.0" cy="254.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="100.0" cy="166.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="166.0" cy="100.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="232.0" cy="56.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="298.0" cy="34.0" r="4.2" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="52.0" y="260.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₀</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="118.0" y="172.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₁</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="184.0" y="108.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₂</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="244.0" y="74.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₃</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="310.0" y="52.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">M₄</text></svg></figure>


1. Comment qualifie-t-on la trajectoire ?
2. Calculer la longueur $M_{0}M_{1}$ en mètres, puis la vitesse $v_{0}$.
3. Calculer la longueur $M_{3}M_{4}$ en mètres, puis la vitesse $v_{3}$. Arrondir au dixième.
4. Décrire l’évolution du vecteur vitesse au cours du mouvement (direction et norme).

::: corrige
1. C’est une courbe : le mouvement est curviligne.
2. $\sqrt{3^{2} + 4^{2}} = 5$ carreaux, soit $0{,}50$ m. $v_{0} = \dfrac{0{,}50}{0{,}10} = 5{,}0$ : $5{,}0$ m·s⁻¹.
3. $\sqrt{3^{2} + 1^{2}} = \sqrt{10} \approx 3{,}16$ carreaux, soit environ $0{,}32$ m. $v_{3} \approx \dfrac{0{,}316}{0{,}10} \approx 3{,}2$ : environ $3{,}2$ m·s⁻¹.
4. Sa direction change : elle se rapproche de l’horizontale. Sa norme diminue.
:::

#### Exercice Défi : deux trains se croisent {Approfondissement}
Deux trains roulent en ligne droite sur des voies parallèles, en sens contraires : le train A à $80$ m·s⁻¹ et le train B à $70$ m·s⁻¹ par rapport au sol. Le train B mesure $200$ m.
1. Quelle est la vitesse du train B pour un passager du train A ?
2. Pendant combien de temps ce passager voit-il passer le train B devant sa fenêtre ? Arrondir au dixième.
3. Même question si les deux trains roulent dans le même sens. Lequel dépasse l’autre ?

::: corrige
1. $80 + 70 = 150$ : $150$ m·s⁻¹.
2. $\dfrac{200}{150} \approx 1{,}3$ : environ $1{,}3$ s.
3. La vitesse relative est $80 - 70 = 10$, soit $10$ m·s⁻¹. $\dfrac{200}{10} = 20$ : $20$ s. C’est le train A qui dépasse le train B.
:::
