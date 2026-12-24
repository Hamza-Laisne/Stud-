---
titre: Mouvement dans un champ uniforme
niveau: Terminale spécialité
matiere: physique-chimie
numero: 15
objectifs: Établir les équations horaires et l’équation de la trajectoire | Étudier un projectile | Étudier une particule chargée dans un condensateur | Exploiter les aspects énergétiques
---

## Le cours

### 1. Deux champs uniformes

::: def
Un champ est **uniforme** dans une région s’il a la **même direction, le même sens et la même valeur** en tout point de cette région.
:::

::: formule Champ électrique d’un condensateur plan
Entre deux plaques parallèles séparées d’une distance $d$ et soumises à une tension $U$, le champ électrique $\vec{E}$ est uniforme :

$$E = \dfrac{U}{d} \qquad (U \text{ en V, } d \text{ en m, } E \text{ en V/m})$$

$\vec{E}$ est perpendiculaire aux plaques, dirigé de la plaque **positive** vers la plaque **négative**.
:::

::: prop
$E$ augmente quand on augmente la **tension** ou quand on **rapproche** les plaques.
:::

| Champ | Force | Deuxième loi de Newton | Accélération |
|---|---|---|---|
| **pesanteur** $\vec{g}$ | $\vec{P} = m\,\vec{g}$ | $m\,\vec{g} = m\,\vec{a}$ | $\vec{a} = \vec{g}$ |
| **électrique** $\vec{E}$ | $\vec{F} = q\,\vec{E}$ | $q\,\vec{E} = m\,\vec{a}$ | $\vec{a} = \dfrac{q}{m}\,\vec{E}$ |

::: attention
Si $q > 0$, $\vec{F}$ a le sens de $\vec{E}$. Si $q < 0$ (électron), $\vec{F}$ est de sens **opposé** à $\vec{E}$.
:::

### 2. Mouvement d’un projectile

Un projectile est lancé de l’origine O avec une vitesse $\vec{v}_0$ faisant un angle $\alpha$ avec l’horizontale. L’action de l’air est négligée.

<figure class="fig"><svg viewBox="0 0 370 190" width="370" height="190" font-family="Inter"><line x1="36.0" y1="164.0" x2="341.0" y2="164.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="344.0,164.0 337.6,161.1 337.6,166.9" fill="#0A0F1F"/><line x1="44.0" y1="172.0" x2="44.0" y2="17.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="44.0,14.0 41.1,20.4 46.9,20.4" fill="#0A0F1F"/><text x="353.0" y="169.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">x</text><text x="33.0" y="22.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">z</text><path d="M44.0 164.0L47.4 160.0L50.8 156.2L54.1 152.4L57.5 148.7L60.9 145.1L64.2 141.7L67.6 138.3L71.0 135.0L74.4 131.9L77.8 128.8L81.1 125.8L84.5 123.0L87.9 120.2L91.2 117.5L94.6 115.0L98.0 112.5L101.4 110.2L104.8 107.9L108.1 105.7L111.5 103.7L114.9 101.7L118.2 99.8L121.6 98.1L125.0 96.4L128.4 94.9L131.8 93.4L135.1 92.1L138.5 90.8L141.9 89.6L145.2 88.6L148.6 87.6L152.0 86.8L155.4 86.0L158.8 85.4L162.1 84.8L165.5 84.4L168.9 84.0L172.2 83.8L175.6 83.6L179.0 83.6L182.4 83.6L185.8 83.8L189.1 84.0L192.5 84.4L195.9 84.8L199.2 85.4L202.6 86.0L206.0 86.8L209.4 87.6L212.8 88.6L216.1 89.6L219.5 90.8L222.9 92.1L226.2 93.4L229.6 94.9L233.0 96.4L236.4 98.1L239.8 99.8L243.1 101.7L246.5 103.7L249.9 105.7L253.2 107.9L256.6 110.2L260.0 112.5L263.4 115.0L266.8 117.5L270.1 120.2L273.5 123.0L276.9 125.8L280.2 128.8L283.6 131.9L287.0 135.0L290.4 138.3L293.8 141.7L297.1 145.1L300.5 148.7L303.9 152.4L307.2 156.2L310.6 160.0L314.0 164.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><line x1="44.0" y1="164.0" x2="81.9" y2="118.8" stroke="#FF5A4E" stroke-width="2.6"/><polygon points="83.9,116.5 74.9,120.9 81.1,126.1" fill="#FF5A4E"/><circle cx="44.0" cy="164.0" r="3.0" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><text x="59.9" y="116.5" fill="#FF5A4E" font-size="14" text-anchor="start" font-weight="700">v<tspan dy="4" font-size="74%">0</tspan></text><path d="M58.9 103.5H70.9M67.4 100.5L70.9 103.5L67.4 106.5" fill="none" stroke="#FF5A4E" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><path d="M70 164A26 26 0 0 0 60.7 144.1" fill="none" stroke="#0A0F1F" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><text x="80.0" y="154.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">α</text><text x="32.0" y="180.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">O</text><circle cx="179.0" cy="83.6" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="179.0" y="74.6" fill="#0A0F1F" font-size="13.5" text-anchor="middle" font-weight="700">H</text><circle cx="314.0" cy="164.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="314.0" y="182.0" fill="#0A0F1F" font-size="13.5" text-anchor="middle" font-weight="700">P</text><line x1="316.0" y1="26.0" x2="316.0" y2="67.0" stroke="#0E8F70" stroke-width="2.6"/><polygon points="316.0,70.0 320.1,60.9 311.9,60.9" fill="#0E8F70"/><circle cx="316.0" cy="26.0" r="3.0" fill="#0E8F70" stroke="#0E8F70" stroke-width="1.7"/><text x="324.0" y="60.0" fill="#0E8F70" font-size="14" text-anchor="start" font-weight="700">g</text><path d="M323.0 47.0H335.0M331.5 44.0L335.0 47.0L331.5 50.0" fill="none" stroke="#0E8F70" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/></svg></figure>


::: methode Établir les équations horaires
1. Deuxième loi de Newton : $\vec{P} = m\,\vec{a}$, donc $\vec{a} = \vec{g}$ : $\quad a_x = 0 \quad$ et $\quad a_z = -g$.
2. Primitives, avec la vitesse initiale : $\quad v_x = v_0\cos\alpha \quad$ et $\quad v_z = -g\,t + v_0\sin\alpha$.
3. Primitives, avec la position initiale (O) : $\quad x = (v_0\cos\alpha)\,t \quad$ et $\quad z = -\dfrac{1}{2}g\,t^2 + (v_0\sin\alpha)\,t$.
:::

::: prop Le mouvement est plan
Sur l’axe $(Oy)$, horizontal et perpendiculaire à $\vec{v}_0$ : $a_y = 0$, $v_y = 0$ et $y = 0$ à tout instant. Le mouvement a lieu dans le **plan vertical** contenant $\vec{v}_0$.
:::

::: formule Équation de la trajectoire
On isole $t = \dfrac{x}{v_0\cos\alpha}$ et on remplace dans $z$ :

$$z(x) = -\dfrac{g}{2\,v_0^2\cos^2\alpha}\,x^2 + (\tan\alpha)\,x$$

La trajectoire est une **parabole**.
:::

::: methode Points remarquables
- **Sommet** H (flèche) : $v_z = 0$, soit $t_H = \dfrac{v_0\sin\alpha}{g}$, que l’on remplace dans $z(t)$.
- **Point de chute** P (portée) : $z = 0$ avec $t \neq 0$.
:::

### 3. Particule chargée dans un condensateur plan

Une particule de charge $q$ et de masse $m$ entre en O avec une vitesse $\vec{v}_0$ parallèle aux plaques. Son poids est négligeable devant la force électrique.

<figure class="fig"><svg viewBox="0 0 350 200" width="350" height="200" font-family="Inter"><rect x="70.0" y="32.0" width="220.0" height="8.0" fill="#D9DEEA" stroke="#0A0F1F" stroke-width="1.7"/><rect x="70.0" y="150.0" width="220.0" height="8.0" fill="#D9DEEA" stroke="#0A0F1F" stroke-width="1.7"/><text x="90.0" y="27.0" fill="#FF5A4E" font-size="16" text-anchor="middle" font-weight="700">+</text><text x="126.0" y="27.0" fill="#FF5A4E" font-size="16" text-anchor="middle" font-weight="700">+</text><text x="162.0" y="27.0" fill="#FF5A4E" font-size="16" text-anchor="middle" font-weight="700">+</text><text x="198.0" y="27.0" fill="#FF5A4E" font-size="16" text-anchor="middle" font-weight="700">+</text><text x="234.0" y="27.0" fill="#FF5A4E" font-size="16" text-anchor="middle" font-weight="700">+</text><text x="270.0" y="27.0" fill="#FF5A4E" font-size="16" text-anchor="middle" font-weight="700">+</text><text x="90.0" y="174.0" fill="#2F5BFF" font-size="16" text-anchor="middle" font-weight="700">−</text><text x="126.0" y="174.0" fill="#2F5BFF" font-size="16" text-anchor="middle" font-weight="700">−</text><text x="162.0" y="174.0" fill="#2F5BFF" font-size="16" text-anchor="middle" font-weight="700">−</text><text x="198.0" y="174.0" fill="#2F5BFF" font-size="16" text-anchor="middle" font-weight="700">−</text><text x="234.0" y="174.0" fill="#2F5BFF" font-size="16" text-anchor="middle" font-weight="700">−</text><text x="270.0" y="174.0" fill="#2F5BFF" font-size="16" text-anchor="middle" font-weight="700">−</text><line x1="108.0" y1="54.0" x2="108.0" y2="133.0" stroke="#B9C2D6" stroke-width="1.4"/><polygon points="108.0,136.0 110.9,129.6 105.1,129.6" fill="#B9C2D6"/><line x1="162.0" y1="54.0" x2="162.0" y2="133.0" stroke="#B9C2D6" stroke-width="1.4"/><polygon points="162.0,136.0 164.9,129.6 159.1,129.6" fill="#B9C2D6"/><line x1="240.0" y1="54.0" x2="240.0" y2="101.8" stroke="#0E8F70" stroke-width="2.6"/><polygon points="240.0,104.8 244.1,95.7 235.9,95.7" fill="#0E8F70"/><text x="248.0" y="90.8" fill="#0E8F70" font-size="14" text-anchor="start" font-weight="700">E</text><path d="M247.0 77.8H259.0M255.5 74.8L259.0 77.8L255.5 80.8" fill="none" stroke="#0E8F70" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><path d="M70.0 95.0L76.0 95.0L82.0 94.9L88.0 94.7L94.0 94.5L100.0 94.2L106.0 93.8L112.0 93.4L118.0 92.9L124.0 92.3L130.0 91.7L136.0 91.0L142.0 90.3L148.0 89.5L154.0 88.6L160.0 87.6L166.0 86.6L172.0 85.5L178.0 84.4L184.0 83.2L190.0 81.9L196.0 80.6L202.0 79.2L208.0 77.7L214.0 76.1L220.0 74.5L226.0 72.9L232.0 71.1L238.0 69.3L244.0 67.5L250.0 65.5L256.0 63.5L262.0 61.5L268.0 59.4L274.0 57.2L280.0 54.9L286.0 52.6" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><line x1="290.0" y1="51.5" x2="330.0" y2="34.5" stroke="#2F5BFF" stroke-width="2.4" stroke-dasharray="5 4"/><line x1="20.0" y1="95.0" x2="70.0" y2="95.0" stroke="#2F5BFF" stroke-width="2.4"/><line x1="70.0" y1="95.0" x2="111.0" y2="95.0" stroke="#FF5A4E" stroke-width="2.6"/><polygon points="114.0,95.0 104.9,90.9 104.9,99.1" fill="#FF5A4E"/><circle cx="70.0" cy="95.0" r="3.0" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><text x="78.0" y="87.0" fill="#FF5A4E" font-size="14" text-anchor="start" font-weight="700">v<tspan dy="4" font-size="74%">0</tspan></text><path d="M77.0 74.0H89.0M85.5 71.0L89.0 74.0L85.5 77.0" fill="none" stroke="#FF5A4E" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><text x="62.0" y="113.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">O</text><line x1="306.0" y1="40.0" x2="306.0" y2="150.0" stroke="#C9CFDF" stroke-width="1.3"/><text x="316.0" y="119.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">d</text><text x="180.0" y="192.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">L</text><line x1="70.0" y1="180.0" x2="290.0" y2="180.0" stroke="#C9CFDF" stroke-width="1.3"/></svg><figcaption>Déviation d’un électron : il est attiré par la plaque positive.</figcaption></figure>


::: exemple Cas de l’électron ($q = -e$)
L’axe $(Oy)$ est dirigé vers la plaque positive : $E_y = -E$.
- $\vec{a} = \dfrac{-e}{m}\,\vec{E}$ : $\quad a_x = 0 \quad$ et $\quad a_y = \dfrac{eE}{m}$
- $v_x = v_0 \quad$ et $\quad v_y = \dfrac{eE}{m}\,t$
- $x = v_0\,t \quad$ et $\quad y = \dfrac{eE}{2m}\,t^2$
- Trajectoire : $\quad y = \dfrac{eE}{2m v_0^2}\,x^2$, une **parabole**.
:::

### 4. L’accélérateur linéaire

::: prop
Dans un champ électrique parallèle à sa vitesse, une particule chargée est **accélérée en ligne droite**. Un accélérateur linéaire est une suite de tubes métalliques alignés. Une tension **alternative** est appliquée entre les tubes voisins : la particule est accélérée à **chaque passage** entre deux tubes, et sa vitesse est constante à l’intérieur des tubes, où le champ est nul.
:::

<figure class="fig"><svg viewBox="0 0 420 110" width="420" height="110" font-family="Inter"><circle cx="26.0" cy="50.0" r="6.0" fill="#FF5A4E" stroke="#0A0F1F" stroke-width="1.7"/><line x1="36.0" y1="50.0" x2="55.0" y2="50.0" stroke="#FF5A4E" stroke-width="2.2"/><polygon points="58.0,50.0 50.7,46.7 50.7,53.3" fill="#FF5A4E"/><rect x="66.0" y="36.0" width="40.0" height="28.0" fill="#D9DEEA" stroke="#0A0F1F" stroke-width="1.7"/><rect x="132.0" y="36.0" width="62.0" height="28.0" fill="#D9DEEA" stroke="#0A0F1F" stroke-width="1.7"/><rect x="220.0" y="36.0" width="84.0" height="28.0" fill="#D9DEEA" stroke="#0A0F1F" stroke-width="1.7"/><rect x="330.0" y="36.0" width="76.0" height="28.0" fill="#D9DEEA" stroke="#0A0F1F" stroke-width="1.7"/><line x1="106.0" y1="50.0" x2="132.0" y2="50.0" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="194.0" y1="50.0" x2="220.0" y2="50.0" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="304.0" y1="50.0" x2="330.0" y2="50.0" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="110.0" y1="20.0" x2="127.0" y2="20.0" stroke="#0E8F70" stroke-width="2"/><polygon points="130.0,20.0 123.6,17.1 123.6,22.9" fill="#0E8F70"/><line x1="198.0" y1="20.0" x2="215.0" y2="20.0" stroke="#0E8F70" stroke-width="2"/><polygon points="218.0,20.0 211.6,17.1 211.6,22.9" fill="#0E8F70"/><line x1="308.0" y1="20.0" x2="325.0" y2="20.0" stroke="#0E8F70" stroke-width="2"/><polygon points="328.0,20.0 321.6,17.1 321.6,22.9" fill="#0E8F70"/><text x="119.0" y="86.0" fill="#FF5A4E" font-size="11.5" text-anchor="middle" font-weight="600">accélération</text><text x="207.0" y="86.0" fill="#FF5A4E" font-size="11.5" text-anchor="middle" font-weight="600">accélération</text><text x="317.0" y="86.0" fill="#FF5A4E" font-size="11.5" text-anchor="middle" font-weight="600">accélération</text></svg><figcaption>Les tubes sont de plus en plus longs, car la particule va de plus en plus vite.</figcaption></figure>


### 5. Aspects énergétiques

::: formule Dans le champ de pesanteur (sans frottement)
L’énergie mécanique se **conserve** : $E_m = \dfrac{1}{2}m v^2 + m g z = \text{constante}$.
:::

::: formule Dans le champ électrique
Le travail de la force électrique entre deux points A et B vaut $W_{AB}(\vec{F}) = q\,U_{AB}$. Le **théorème de l’énergie cinétique** donne :

$$\dfrac{1}{2}m v_B^2 - \dfrac{1}{2}m v_A^2 = q\,U_{AB}$$
:::

::: exemple Avec Python : évolution des énergies
```
import matplotlib.pyplot as plt
m, g = 0.050, 9.81
t = [0, 0.1, 0.2, 0.3, 0.4]              # s
z = [1.00, 1.35, 1.60, 1.76, 1.81]       # m
v = [4.50, 3.66, 2.91, 2.33, 2.08]       # m/s
Ec = [0.5*m*x**2 for x in v]
Ep = [m*g*h for h in z]
Em = [a + b for a, b in zip(Ec, Ep)]
plt.plot(t, Ec, label="Ec")
plt.plot(t, Ep, label="Ep")
plt.plot(t, Em, label="Em")
plt.legend()
plt.show()
print([round(e, 2) for e in Em])
```

L’énergie mécanique reste presque constante, voisine de $1{,}0$ J : les frottements sont négligeables.
:::

## Exercices

*$g = 9{,}81$ m·s⁻² ; $e = 1{,}60 \times 10^{-19}$ C ; masse de l’électron : $9{,}11 \times 10^{-31}$ kg ; masse du proton : $1{,}67 \times 10^{-27}$ kg. L’action de l’air est négligée.*

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. Un projectile soumis à son seul poids a pour accélération …
2. Sa trajectoire est une …
3. Le champ entre les plaques d’un condensateur plan va de la plaque … vers la plaque …
4. Sans frottement, l’énergie … d’un projectile se conserve.

::: corrige
1. $\vec{g}$
2. parabole (ou une droite verticale, s’il est lancé verticalement)
3. positive ; négative
4. mécanique
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. L’accélération d’un projectile dépend de sa masse.
2. Au sommet de la trajectoire, la vitesse d’un projectile lancé en biais est nulle.
3. Un électron est attiré par la plaque positive d’un condensateur.
4. Si on double la tension entre les plaques, le champ électrique double.

::: corrige
1. **Faux.** $\vec{a} = \vec{g}$ : elle n’en dépend **pas**.
2. **Faux.** Seule sa composante **verticale** est nulle ; $v_x$ reste constante.
3. **Vrai.**
4. **Vrai**, car $E = \dfrac{U}{d}$.
:::

#### Exercice Champ d’un condensateur {Échauffement}
Deux plaques parallèles sont distantes de $4{,}0$ cm. La tension entre elles est $800$ V.
1. Calculer la valeur du champ électrique.
2. On rapproche les plaques à $2{,}0$ cm. Que devient le champ ?
3. Calculer la valeur de la force exercée sur un proton dans la première situation.

::: corrige
1. $E = \dfrac{800}{0{,}040} = 2{,}0 \times 10^4$ V·m⁻¹.
2. Il double : $4{,}0 \times 10^4$ V·m⁻¹.
3. $F = e E = 1{,}60 \times 10^{-19} \times 2{,}0 \times 10^4 = 3{,}2 \times 10^{-15}$ N.
:::

#### Exercice Dans quel sens ? {Échauffement}
Une particule pénètre entre les plaques d’un condensateur. La plaque du haut est négative.

<figure class="fig"><svg viewBox="0 0 350 200" width="350" height="200" font-family="Inter"><rect x="70.0" y="32.0" width="220.0" height="8.0" fill="#D9DEEA" stroke="#0A0F1F" stroke-width="1.7"/><rect x="70.0" y="150.0" width="220.0" height="8.0" fill="#D9DEEA" stroke="#0A0F1F" stroke-width="1.7"/><text x="90.0" y="27.0" fill="#2F5BFF" font-size="16" text-anchor="middle" font-weight="700">−</text><text x="126.0" y="27.0" fill="#2F5BFF" font-size="16" text-anchor="middle" font-weight="700">−</text><text x="162.0" y="27.0" fill="#2F5BFF" font-size="16" text-anchor="middle" font-weight="700">−</text><text x="198.0" y="27.0" fill="#2F5BFF" font-size="16" text-anchor="middle" font-weight="700">−</text><text x="234.0" y="27.0" fill="#2F5BFF" font-size="16" text-anchor="middle" font-weight="700">−</text><text x="270.0" y="27.0" fill="#2F5BFF" font-size="16" text-anchor="middle" font-weight="700">−</text><text x="90.0" y="174.0" fill="#FF5A4E" font-size="16" text-anchor="middle" font-weight="700">+</text><text x="126.0" y="174.0" fill="#FF5A4E" font-size="16" text-anchor="middle" font-weight="700">+</text><text x="162.0" y="174.0" fill="#FF5A4E" font-size="16" text-anchor="middle" font-weight="700">+</text><text x="198.0" y="174.0" fill="#FF5A4E" font-size="16" text-anchor="middle" font-weight="700">+</text><text x="234.0" y="174.0" fill="#FF5A4E" font-size="16" text-anchor="middle" font-weight="700">+</text><text x="270.0" y="174.0" fill="#FF5A4E" font-size="16" text-anchor="middle" font-weight="700">+</text><line x1="108.0" y1="136.0" x2="108.0" y2="57.0" stroke="#B9C2D6" stroke-width="1.4"/><polygon points="108.0,54.0 105.1,60.4 110.9,60.4" fill="#B9C2D6"/><line x1="162.0" y1="136.0" x2="162.0" y2="57.0" stroke="#B9C2D6" stroke-width="1.4"/><polygon points="162.0,54.0 159.1,60.4 164.9,60.4" fill="#B9C2D6"/><line x1="240.0" y1="136.0" x2="240.0" y2="88.2" stroke="#0E8F70" stroke-width="2.6"/><polygon points="240.0,85.2 235.9,94.3 244.1,94.3" fill="#0E8F70"/><text x="248.0" y="107.2" fill="#0E8F70" font-size="14" text-anchor="start" font-weight="700">E</text><path d="M247.0 94.2H259.0M255.5 91.2L259.0 94.2L255.5 97.2" fill="none" stroke="#0E8F70" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><line x1="70.0" y1="95.0" x2="111.0" y2="95.0" stroke="#FF5A4E" stroke-width="2.6"/><polygon points="114.0,95.0 104.9,90.9 104.9,99.1" fill="#FF5A4E"/><circle cx="70.0" cy="95.0" r="3.0" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><text x="78.0" y="87.0" fill="#FF5A4E" font-size="14" text-anchor="start" font-weight="700">v<tspan dy="4" font-size="74%">0</tspan></text><path d="M77.0 74.0H89.0M85.5 71.0L89.0 74.0L85.5 77.0" fill="none" stroke="#FF5A4E" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><text x="62.0" y="113.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">O</text><line x1="306.0" y1="40.0" x2="306.0" y2="150.0" stroke="#C9CFDF" stroke-width="1.3"/><text x="316.0" y="119.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">d</text><text x="180.0" y="192.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">L</text><line x1="70.0" y1="180.0" x2="290.0" y2="180.0" stroke="#C9CFDF" stroke-width="1.3"/></svg></figure>


1. Justifier le sens du champ $\vec{E}$.
2. La particule est un proton. Vers quelle plaque est-il dévié ?
3. Même question pour un électron.
4. Même question pour un neutron.

::: corrige
1. Il va de la plaque positive (en bas) vers la plaque négative (en haut).
2. Vers la plaque négative, en haut : la force a le sens de $\vec{E}$.
3. Vers la plaque positive, en bas.
4. Il n’est pas dévié : sa charge est nulle.
:::

### Niveau 2 · Appliquer

#### Exercice Bille lancée horizontalement
Une bille quitte le bord d’une table, à la hauteur $h = 0{,}80$ m, avec une vitesse horizontale $v_0 = 2{,}0$ m·s⁻¹. L’origine O est sur le sol, à la verticale du point de départ.

<figure class="fig"><svg viewBox="0 0 370 190" width="370" height="190" font-family="Inter"><line x1="36.0" y1="164.0" x2="341.0" y2="164.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="344.0,164.0 337.6,161.1 337.6,166.9" fill="#0A0F1F"/><line x1="44.0" y1="172.0" x2="44.0" y2="17.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="44.0,14.0 41.1,20.4 46.9,20.4" fill="#0A0F1F"/><text x="353.0" y="169.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">x</text><text x="33.0" y="22.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">z</text><path d="M44.0 54.0L47.4 54.0L50.8 54.1L54.1 54.2L57.5 54.3L60.9 54.4L64.2 54.6L67.6 54.8L71.0 55.1L74.4 55.4L77.8 55.7L81.1 56.1L84.5 56.5L87.9 56.9L91.2 57.4L94.6 57.9L98.0 58.4L101.4 59.0L104.8 59.6L108.1 60.2L111.5 60.9L114.9 61.6L118.2 62.3L121.6 63.1L125.0 63.9L128.4 64.7L131.8 65.6L135.1 66.5L138.5 67.5L141.9 68.5L145.2 69.5L148.6 70.5L152.0 71.6L155.4 72.7L158.8 73.9L162.1 75.1L165.5 76.3L168.9 77.5L172.2 78.8L175.6 80.1L179.0 81.5L182.4 82.9L185.8 84.3L189.1 85.8L192.5 87.3L195.9 88.8L199.2 90.4L202.6 92.0L206.0 93.6L209.4 95.3L212.8 97.0L216.1 98.7L219.5 100.5L222.9 102.3L226.2 104.1L229.6 106.0L233.0 107.9L236.4 109.8L239.8 111.8L243.1 113.8L246.5 115.9L249.9 118.0L253.2 120.1L256.6 122.2L260.0 124.4L263.4 126.6L266.8 128.9L270.1 131.2L273.5 133.5L276.9 135.8L280.2 138.2L283.6 140.6L287.0 143.1L290.4 145.6L293.8 148.1L297.1 150.7L300.5 153.3L303.9 155.9L307.2 158.6L310.6 161.3L314.0 164.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><line x1="44.0" y1="54.0" x2="103.0" y2="54.0" stroke="#FF5A4E" stroke-width="2.6"/><polygon points="106.0,54.0 96.9,49.9 96.9,58.1" fill="#FF5A4E"/><circle cx="44.0" cy="54.0" r="3.0" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><text x="111.0" y="58.0" fill="#FF5A4E" font-size="14" text-anchor="start" font-weight="700">v<tspan dy="4" font-size="74%">0</tspan></text><path d="M110.0 45.0H122.0M118.5 42.0L122.0 45.0L118.5 48.0" fill="none" stroke="#FF5A4E" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><text x="32.0" y="180.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">O</text><circle cx="314.0" cy="164.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="314.0" y="182.0" fill="#0A0F1F" font-size="13.5" text-anchor="middle" font-weight="700">P</text><line x1="316.0" y1="26.0" x2="316.0" y2="67.0" stroke="#0E8F70" stroke-width="2.6"/><polygon points="316.0,70.0 320.1,60.9 311.9,60.9" fill="#0E8F70"/><circle cx="316.0" cy="26.0" r="3.0" fill="#0E8F70" stroke="#0E8F70" stroke-width="1.7"/><text x="324.0" y="60.0" fill="#0E8F70" font-size="14" text-anchor="start" font-weight="700">g</text><path d="M323.0 47.0H335.0M331.5 44.0L335.0 47.0L331.5 50.0" fill="none" stroke="#0E8F70" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/></svg></figure>


1. Établir les coordonnées de l’accélération, de la vitesse, puis de la position.
2. À quelle date la bille touche-t-elle le sol ?
3. Calculer l’abscisse du point de chute.
4. Calculer la valeur de la vitesse à l’arrivée au sol.

::: corrige
1. $a_x = 0$, $a_z = -g$ ; $v_x = v_0$, $v_z = -g\,t$ ; $x = v_0\,t$, $z = -\dfrac{1}{2}g\,t^2 + h$.
2. $z = 0$ : $t = \sqrt{\dfrac{2h}{g}} = \sqrt{\dfrac{2 \times 0{,}80}{9{,}81}} \approx 0{,}40$ s.
3. $x = 2{,}0 \times 0{,}404 \approx 0{,}81$ m.
4. $v = \sqrt{v_0^2 + 2gh} = \sqrt{2{,}0^2 + 2 \times 9{,}81 \times 0{,}80} \approx 4{,}4$ m·s⁻¹.
:::

#### Exercice Portée et flèche
Un ballon est frappé depuis le sol avec $v_0 = 12$ m·s⁻¹ et $\alpha = 50^\circ$.
1. Rappeler les équations horaires $x(t)$ et $z(t)$.
2. Calculer la date à laquelle le ballon atteint le sommet.
3. Calculer la hauteur maximale.
4. Calculer la date du retour au sol, puis la portée.

::: corrige
1. $x = (v_0\cos\alpha)\,t$ et $z = -\dfrac{1}{2}g\,t^2 + (v_0\sin\alpha)\,t$.
2. $t_H = \dfrac{v_0\sin\alpha}{g} = \dfrac{12 \times \sin(50^\circ)}{9{,}81} \approx 0{,}94$ s.
3. $z_H = \dfrac{(v_0\sin\alpha)^2}{2g} = \dfrac{9{,}19^2}{2 \times 9{,}81} \approx 4{,}3$ m.
4. $z = 0$ pour $t_P = \dfrac{2\,v_0\sin\alpha}{g} \approx 1{,}87$ s ; $x_P = 12 \times \cos(50^\circ) \times 1{,}874 \approx 14$ m.
:::

#### Exercice Conservation de l’énergie
Un caillou de $0{,}20$ kg est lancé verticalement vers le haut avec une vitesse de $9{,}0$ m·s⁻¹, depuis $z = 0$.
1. Calculer son énergie mécanique au départ.
2. En utilisant la conservation de l’énergie mécanique, calculer la hauteur maximale atteinte.
3. Calculer sa vitesse à $z = 2{,}0$ m.
4. Avec quelle vitesse repasse-t-il par $z = 0$ ?

::: corrige
1. $E_m = \dfrac{1}{2} \times 0{,}20 \times 9{,}0^2 = 8{,}1$ J.
2. Au sommet, $v = 0$ : $m g z = 8{,}1$ J, donc $z = \dfrac{8{,}1}{0{,}20 \times 9{,}81} \approx 4{,}1$ m.
3. $v = \sqrt{9{,}0^2 - 2 \times 9{,}81 \times 2{,}0} \approx 6{,}5$ m·s⁻¹.
4. $9{,}0$ m·s⁻¹ : l’énergie potentielle est la même qu’au départ, donc l’énergie cinétique aussi.
:::

#### Exercice Accélérer des électrons
Des électrons, sans vitesse initiale, sont accélérés entre deux plaques par une tension de valeur $1{,}00 \times 10^3$ V.
1. Écrire le théorème de l’énergie cinétique entre les deux plaques.
2. Exprimer la vitesse finale.
3. Calculer cette vitesse.
4. Par combien est-elle multipliée si la tension est multipliée par $4$ ?

::: corrige
1. $\dfrac{1}{2}m v^2 - 0 = e\,U$
2. $v = \sqrt{\dfrac{2eU}{m}}$
3. $\sqrt{\dfrac{2 \times 1{,}60 \times 10^{-19} \times 1{,}00 \times 10^3}{9{,}11 \times 10^{-31}}} \approx 1{,}87 \times 10^7$ m·s⁻¹.
4. Par $\sqrt{4} = 2$.
:::

### Niveau 3 · Approfondir

#### Exercice Le lancer franc
Au basket, le ballon part de la hauteur $h = 2{,}10$ m avec $v_0 = 7{,}3$ m·s⁻¹ et un angle $\alpha = 50^\circ$. Le panier est à $3{,}05$ m de haut, à $4{,}20$ m du joueur. L’origine O est au sol, sous le ballon au départ.

<figure class="fig"><svg viewBox="0 0 370 190" width="370" height="190" font-family="Inter"><line x1="36.0" y1="164.0" x2="341.0" y2="164.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="344.0,164.0 337.6,161.1 337.6,166.9" fill="#0A0F1F"/><line x1="44.0" y1="172.0" x2="44.0" y2="17.0" stroke="#0A0F1F" stroke-width="1.6"/><polygon points="44.0,14.0 41.1,20.4 46.9,20.4" fill="#0A0F1F"/><text x="353.0" y="169.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">x</text><text x="33.0" y="22.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">z</text><path d="M44.0 116.0L47.4 112.0L50.8 108.2L54.1 104.5L57.5 100.8L60.9 97.3L64.2 93.9L67.6 90.7L71.0 87.5L74.4 84.5L77.8 81.6L81.1 78.7L84.5 76.1L87.9 73.5L91.2 71.0L94.6 68.7L98.0 66.4L101.4 64.3L104.8 62.3L108.1 60.4L111.5 58.7L114.9 57.0L118.2 55.5L121.6 54.1L125.0 52.7L128.4 51.6L131.8 50.5L135.1 49.5L138.5 48.7L141.9 47.9L145.2 47.3L148.6 46.8L152.0 46.5L155.4 46.2L158.8 46.0L162.1 46.0L165.5 46.1L168.9 46.3L172.2 46.6L175.6 47.0L179.0 47.6L182.4 48.2L185.8 49.0L189.1 49.9L192.5 50.9L195.9 52.0L199.2 53.2L202.6 54.6L206.0 56.1L209.4 57.6L212.8 59.3L216.1 61.1L219.5 63.1L222.9 65.1L226.2 67.3L229.6 69.6L233.0 71.9L236.4 74.5L239.8 77.1L243.1 79.8L246.5 82.7L249.9 85.6L253.2 88.7L256.6 91.9L260.0 95.2L263.4 98.7L266.8 102.2L270.1 105.9L273.5 109.7L276.9 113.5L280.2 117.6L283.6 121.7L287.0 125.9L290.4 130.3L293.8 134.7L297.1 139.3L300.5 144.0L303.9 148.9L307.2 153.8L310.6 158.8L314.0 164.0" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><line x1="44.0" y1="116.0" x2="81.9" y2="70.8" stroke="#FF5A4E" stroke-width="2.6"/><polygon points="83.9,68.5 74.9,72.9 81.1,78.1" fill="#FF5A4E"/><circle cx="44.0" cy="116.0" r="3.0" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><text x="59.9" y="68.5" fill="#FF5A4E" font-size="14" text-anchor="start" font-weight="700">v<tspan dy="4" font-size="74%">0</tspan></text><path d="M58.9 55.5H70.9M67.4 52.5L70.9 55.5L67.4 58.5" fill="none" stroke="#FF5A4E" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><path d="M70 116A26 26 0 0 0 60.7 96.1" fill="none" stroke="#0A0F1F" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><text x="80.0" y="106.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">α</text><text x="32.0" y="180.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">O</text><line x1="44.0" y1="116.0" x2="114.0" y2="116.0" stroke="#C9CFDF" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="316.0" y1="26.0" x2="316.0" y2="67.0" stroke="#0E8F70" stroke-width="2.6"/><polygon points="316.0,70.0 320.1,60.9 311.9,60.9" fill="#0E8F70"/><circle cx="316.0" cy="26.0" r="3.0" fill="#0E8F70" stroke="#0E8F70" stroke-width="1.7"/><text x="324.0" y="60.0" fill="#0E8F70" font-size="14" text-anchor="start" font-weight="700">g</text><path d="M323.0 47.0H335.0M331.5 44.0L335.0 47.0L331.5 50.0" fill="none" stroke="#0E8F70" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/></svg><figcaption>Schéma sans souci d’échelle.</figcaption></figure>


1. Établir les équations horaires.
2. Montrer que $z(x) = -\dfrac{g}{2 v_0^2\cos^2\alpha}\,x^2 + (\tan\alpha)\,x + h$.
3. Calculer la hauteur du ballon pour $x = 4{,}20$ m.
4. Le panier est-il réussi ? On admet qu’il l’est si, pour $x = 4{,}20$ m, le ballon descend et si sa hauteur diffère de celle du panier de moins de $10$ cm.

::: corrige
1. $a_x = 0$, $a_z = -g$ ; $v_x = v_0\cos\alpha$, $v_z = -g\,t + v_0\sin\alpha$ ; $x = (v_0\cos\alpha)\,t$, $z = -\dfrac{1}{2}g\,t^2 + (v_0\sin\alpha)\,t + h$.
2. On remplace $t = \dfrac{x}{v_0\cos\alpha}$ dans $z(t)$ ; $\dfrac{v_0\sin\alpha}{v_0\cos\alpha} = \tan\alpha$.
3. $z(4{,}20) = -\dfrac{9{,}81 \times 4{,}20^2}{2 \times 7{,}3^2 \times \cos^2(50^\circ)} + 4{,}20 \times \tan(50^\circ) + 2{,}10 \approx 3{,}18$ m.
4. L’écart vaut $3{,}18 - 3{,}05 = 0{,}13$ m, plus que $10$ cm : non, le tir est un peu trop long.
:::

#### Exercice Déviation d’un électron
Un électron entre en O entre deux plaques de longueur $L = 5{,}0$ cm, avec $v_0 = 2{,}5 \times 10^7$ m·s⁻¹ parallèle aux plaques. Le champ vaut $E = 2{,}0 \times 10^4$ V·m⁻¹. L’axe $(Oy)$ est dirigé vers la plaque positive.

<figure class="fig"><svg viewBox="0 0 350 200" width="350" height="200" font-family="Inter"><rect x="70.0" y="32.0" width="220.0" height="8.0" fill="#D9DEEA" stroke="#0A0F1F" stroke-width="1.7"/><rect x="70.0" y="150.0" width="220.0" height="8.0" fill="#D9DEEA" stroke="#0A0F1F" stroke-width="1.7"/><text x="90.0" y="27.0" fill="#FF5A4E" font-size="16" text-anchor="middle" font-weight="700">+</text><text x="126.0" y="27.0" fill="#FF5A4E" font-size="16" text-anchor="middle" font-weight="700">+</text><text x="162.0" y="27.0" fill="#FF5A4E" font-size="16" text-anchor="middle" font-weight="700">+</text><text x="198.0" y="27.0" fill="#FF5A4E" font-size="16" text-anchor="middle" font-weight="700">+</text><text x="234.0" y="27.0" fill="#FF5A4E" font-size="16" text-anchor="middle" font-weight="700">+</text><text x="270.0" y="27.0" fill="#FF5A4E" font-size="16" text-anchor="middle" font-weight="700">+</text><text x="90.0" y="174.0" fill="#2F5BFF" font-size="16" text-anchor="middle" font-weight="700">−</text><text x="126.0" y="174.0" fill="#2F5BFF" font-size="16" text-anchor="middle" font-weight="700">−</text><text x="162.0" y="174.0" fill="#2F5BFF" font-size="16" text-anchor="middle" font-weight="700">−</text><text x="198.0" y="174.0" fill="#2F5BFF" font-size="16" text-anchor="middle" font-weight="700">−</text><text x="234.0" y="174.0" fill="#2F5BFF" font-size="16" text-anchor="middle" font-weight="700">−</text><text x="270.0" y="174.0" fill="#2F5BFF" font-size="16" text-anchor="middle" font-weight="700">−</text><line x1="108.0" y1="54.0" x2="108.0" y2="133.0" stroke="#B9C2D6" stroke-width="1.4"/><polygon points="108.0,136.0 110.9,129.6 105.1,129.6" fill="#B9C2D6"/><line x1="162.0" y1="54.0" x2="162.0" y2="133.0" stroke="#B9C2D6" stroke-width="1.4"/><polygon points="162.0,136.0 164.9,129.6 159.1,129.6" fill="#B9C2D6"/><line x1="240.0" y1="54.0" x2="240.0" y2="101.8" stroke="#0E8F70" stroke-width="2.6"/><polygon points="240.0,104.8 244.1,95.7 235.9,95.7" fill="#0E8F70"/><text x="248.0" y="90.8" fill="#0E8F70" font-size="14" text-anchor="start" font-weight="700">E</text><path d="M247.0 77.8H259.0M255.5 74.8L259.0 77.8L255.5 80.8" fill="none" stroke="#0E8F70" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><path d="M70.0 95.0L76.0 95.0L82.0 94.9L88.0 94.7L94.0 94.5L100.0 94.2L106.0 93.8L112.0 93.4L118.0 92.9L124.0 92.3L130.0 91.7L136.0 91.0L142.0 90.3L148.0 89.5L154.0 88.6L160.0 87.6L166.0 86.6L172.0 85.5L178.0 84.4L184.0 83.2L190.0 81.9L196.0 80.6L202.0 79.2L208.0 77.7L214.0 76.1L220.0 74.5L226.0 72.9L232.0 71.1L238.0 69.3L244.0 67.5L250.0 65.5L256.0 63.5L262.0 61.5L268.0 59.4L274.0 57.2L280.0 54.9L286.0 52.6" fill="none" stroke="#2F5BFF" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><line x1="290.0" y1="51.5" x2="330.0" y2="34.5" stroke="#2F5BFF" stroke-width="2.4" stroke-dasharray="5 4"/><line x1="20.0" y1="95.0" x2="70.0" y2="95.0" stroke="#2F5BFF" stroke-width="2.4"/><line x1="70.0" y1="95.0" x2="111.0" y2="95.0" stroke="#FF5A4E" stroke-width="2.6"/><polygon points="114.0,95.0 104.9,90.9 104.9,99.1" fill="#FF5A4E"/><circle cx="70.0" cy="95.0" r="3.0" fill="#FF5A4E" stroke="#FF5A4E" stroke-width="1.7"/><text x="78.0" y="87.0" fill="#FF5A4E" font-size="14" text-anchor="start" font-weight="700">v<tspan dy="4" font-size="74%">0</tspan></text><path d="M77.0 74.0H89.0M85.5 71.0L89.0 74.0L85.5 77.0" fill="none" stroke="#FF5A4E" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><text x="62.0" y="113.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">O</text><line x1="306.0" y1="40.0" x2="306.0" y2="150.0" stroke="#C9CFDF" stroke-width="1.3"/><text x="316.0" y="119.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">d</text><text x="180.0" y="192.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">L</text><line x1="70.0" y1="180.0" x2="290.0" y2="180.0" stroke="#C9CFDF" stroke-width="1.3"/></svg></figure>


1. Montrer que le poids est négligeable devant la force électrique.
2. Établir les équations horaires du mouvement.
3. En déduire l’équation de la trajectoire.
4. Calculer la déviation $y$ à la sortie des plaques.
5. Les plaques sont distantes de $d = 4{,}0$ cm et l’électron est entré au milieu. Sort-il sans toucher une plaque ?

::: corrige
1. $P = m g \approx 8{,}9 \times 10^{-30}$ N et $F = eE = 3{,}2 \times 10^{-15}$ N : la force électrique est environ $10^{14}$ fois plus grande.
2. $a_x = 0$ et $a_y = \dfrac{eE}{m}$ ; $v_x = v_0$ et $v_y = \dfrac{eE}{m}\,t$ ; $x = v_0\,t$ et $y = \dfrac{eE}{2m}\,t^2$.
3. $t = \dfrac{x}{v_0}$ donc $y = \dfrac{eE}{2m v_0^2}\,x^2$.
4. $y(L) = \dfrac{1{,}60 \times 10^{-19} \times 2{,}0 \times 10^4 \times 0{,}050^2}{2 \times 9{,}11 \times 10^{-31} \times (2{,}5 \times 10^7)^2} \approx 7{,}0 \times 10^{-3}$ m, soit $7{,}0$ mm.
5. Oui : $7{,}0$ mm est plus petit que $\dfrac{d}{2} = 20$ mm.
:::

#### Exercice Exploiter une vidéo
Une vidéo donne les positions d’une balle de $60$ g : $x(t) = 3{,}2\,t$ et $z(t) = -4{,}9\,t^2 + 4{,}0\,t + 1{,}5$.
1. Établir les coordonnées de la vitesse et de l’accélération.
2. En déduire les valeurs de la vitesse initiale et de l’angle de lancer.
3. L’accélération est-elle en accord avec un mouvement où seul le poids agit ?
4. Calculer l’énergie mécanique à $t = 0$ et à $t = 0{,}30$ s. Conclure. (L’énergie potentielle est nulle pour $z = 0$ ; prendre ici $g = 9{,}8$ m·s⁻².)

::: corrige
1. $v_x = 3{,}2$ et $v_z = -9{,}8\,t + 4{,}0$ ; $a_x = 0$ et $a_z = -9{,}8$ m·s⁻².
2. $v_0 = \sqrt{3{,}2^2 + 4{,}0^2} \approx 5{,}1$ m·s⁻¹ ; $\tan\alpha = \dfrac{4{,}0}{3{,}2} = 1{,}25$, donc $\alpha \approx 51^\circ$.
3. Oui : elle est verticale, vers le bas, de valeur $g$.
4. À $t = 0$ : $\dfrac{1}{2} \times 0{,}060 \times 26{,}24 + 0{,}060 \times 9{,}8 \times 1{,}5 \approx 1{,}67$ J. À $t = 0{,}30$ s : $v_z = 1{,}06$ m·s⁻¹ et $z = 2{,}259$ m, donc $E_m = \dfrac{1}{2} \times 0{,}060 \times (3{,}2^2 + 1{,}06^2) + 0{,}060 \times 9{,}8 \times 2{,}259 \approx 1{,}67$ J. Elle se conserve : les frottements sont négligeables.
:::

### Niveau 4 · Problèmes

#### Exercice Le meilleur angle
On lance un objet du sol avec une vitesse $v_0$ et un angle $\alpha$. On rappelle que $2\sin\alpha\cos\alpha = \sin(2\alpha)$.
1. Montrer que la portée est $x_P = \dfrac{v_0^2\sin(2\alpha)}{g}$.
2. Pour quel angle la portée est-elle maximale ?
3. Calculer la portée maximale pour $v_0 = 20$ m·s⁻¹.
4. Montrer que les angles $30^\circ$ et $60^\circ$ donnent la même portée. La calculer.
5. En réalité, la portée est plus petite. Pourquoi ?

::: corrige
1. $z = 0$ donne $t_P = \dfrac{2v_0\sin\alpha}{g}$, donc $x_P = v_0\cos\alpha \times \dfrac{2v_0\sin\alpha}{g} = \dfrac{v_0^2\sin(2\alpha)}{g}$.
2. $\sin(2\alpha)$ est maximal, égal à $1$, pour $2\alpha = 90^\circ$ : $\alpha = 45^\circ$.
3. $\dfrac{20^2}{9{,}81} \approx 41$ m.
4. $\sin(60^\circ) = \sin(120^\circ)$ : même portée, $\dfrac{20^2 \times \sin(60^\circ)}{9{,}81} \approx 35$ m.
5. Les frottements de l’air ralentissent l’objet.
:::

#### Exercice Un accélérateur linéaire
Dans un accélérateur linéaire, des protons passent dans une suite de tubes. Entre deux tubes voisins, ils sont accélérés par une tension de $2{,}0 \times 10^4$ V. Ils entrent dans le premier intervalle sans vitesse.
1. Quelle énergie cinétique, en joules, un proton gagne-t-il à chaque intervalle ?
2. Calculer sa vitesse après le premier intervalle.
3. Calculer sa vitesse après $9$ intervalles.
4. Pourquoi la tension doit-elle être alternative ?
5. La durée de passage dans chaque tube doit rester la même. Expliquer pourquoi les tubes sont de plus en plus longs.

::: corrige
1. $e\,U = 1{,}60 \times 10^{-19} \times 2{,}0 \times 10^4 = 3{,}2 \times 10^{-15}$ J.
2. $v_1 = \sqrt{\dfrac{2 \times 3{,}2 \times 10^{-15}}{1{,}67 \times 10^{-27}}} \approx 2{,}0 \times 10^6$ m·s⁻¹.
3. L’énergie est $9$ fois plus grande, la vitesse $\sqrt{9} = 3$ fois : $\approx 5{,}9 \times 10^6$ m·s⁻¹.
4. Quand le proton sort d’un tube, le tube suivant doit être négatif par rapport au précédent. Il faut donc que la tension change de signe pendant la traversée de chaque tube.
5. Dans un tube, le proton va à vitesse constante. Comme sa vitesse est plus grande dans chaque nouveau tube, il parcourt une distance plus grande pendant la même durée.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
Au lancer du poids, une athlète lâche la boule à la hauteur $h = 1{,}80$ m avec $v_0 = 11{,}0$ m·s⁻¹ et $\alpha = 40^\circ$. L’origine O est au sol, à la verticale du point de lâcher.
1. Établir les coordonnées du vecteur accélération du centre de masse de la boule.
2. Établir les équations horaires de la vitesse et de la position.
3. Montrer que l’équation de la trajectoire peut s’écrire $z(x) = -0{,}0691\,x^2 + 0{,}839\,x + 1{,}80$.
4. Calculer la longueur du lancer.
5. Avec une méthode énergétique, calculer la vitesse de la boule à l’arrivée au sol.

::: corrige
1. La boule n’est soumise qu’à son poids : $m\vec{g} = m\vec{a}$, donc $a_x = 0$ et $a_z = -g$.
2. $v_x = v_0\cos\alpha$ et $v_z = -g\,t + v_0\sin\alpha$ ; $x = (v_0\cos\alpha)\,t$ et $z = -\dfrac{1}{2}g\,t^2 + (v_0\sin\alpha)\,t + h$.
3. $\dfrac{g}{2v_0^2\cos^2\alpha} = \dfrac{9{,}81}{2 \times 11{,}0^2 \times \cos^2(40^\circ)} \approx 0{,}0691$ et $\tan(40^\circ) \approx 0{,}839$.
4. $z = 0$ : $\Delta = 0{,}839^2 + 4 \times 0{,}0691 \times 1{,}80 \approx 1{,}20$. La solution positive est :

   $x = \dfrac{0{,}839 + \sqrt{1{,}20}}{2 \times 0{,}0691} \approx 14{,}0$ m.
5. Conservation de $E_m$ : $\dfrac{1}{2}v^2 = \dfrac{1}{2}v_0^2 + g h$, donc $v = \sqrt{11{,}0^2 + 2 \times 9{,}81 \times 1{,}80} \approx 12{,}5$ m·s⁻¹.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Un canon à électrons accélère des électrons, sans vitesse initiale, sous une tension $U_0 = 2{,}0 \times 10^3$ V. Ils entrent ensuite en O entre deux plaques horizontales de longueur $L = 6{,}0$ cm, distantes de $d = 3{,}0$ cm. La tension entre ces plaques est $U = 200$ V ; la plaque du haut est positive.
1. Montrer que la vitesse à l’entrée des plaques est $v_0 \approx 2{,}65 \times 10^7$ m·s⁻¹.
2. Calculer la valeur du champ $\vec{E}$ entre les plaques. Donner sa direction et son sens.
3. Établir les équations horaires, l’axe $(Oy)$ étant vertical et orienté vers le haut.
4. Montrer que la trajectoire est $y = \dfrac{U}{4\,d\,U_0}\,x^2$. Quelles caractéristiques de l’électron n’interviennent pas ?
5. Calculer la déviation à la sortie.

::: corrige
1. $\dfrac{1}{2}m v_0^2 = e\,U_0$, donc $v_0 = \sqrt{\dfrac{2 \times 1{,}60 \times 10^{-19} \times 2{,}0 \times 10^3}{9{,}11 \times 10^{-31}}} \approx 2{,}65 \times 10^7$ m·s⁻¹.
2. $E = \dfrac{U}{d} = \dfrac{200}{0{,}030} \approx 6{,}7 \times 10^3$ V·m⁻¹, vertical, vers le bas.
3. $a_x = 0$ et $a_y = \dfrac{eE}{m}$ ; $x = v_0\,t$ et $y = \dfrac{eE}{2m}\,t^2$.
4. $y = \dfrac{eE}{2m v_0^2}\,x^2$ avec $m v_0^2 = 2eU_0$ et $E = \dfrac{U}{d}$ : $y = \dfrac{eU}{d \times 4eU_0}\,x^2 = \dfrac{U}{4dU_0}\,x^2$. Ni la charge ni la masse n’interviennent.
5. $y = \dfrac{200 \times 0{,}060^2}{4 \times 0{,}030 \times 2{,}0 \times 10^3} = 3{,}0 \times 10^{-3}$ m, soit $3{,}0$ mm.
:::

#### Exercice Défi : toucher une cible qui tombe {Approfondissement}
Une balle est lancée de O avec une vitesse $\vec{v}_0$ dirigée exactement vers une cible C, de coordonnées $(D\,;\,H)$. À l’instant du tir, la cible tombe sans vitesse initiale.
1. Exprimer $\tan\alpha$ en fonction de $D$ et $H$.
2. Écrire l’altitude $z_B(t)$ de la balle et $z_C(t)$ de la cible.
3. À quelle date $t_1$ la balle atteint-elle la verticale $x = D$ ?
4. Montrer que la balle touche toujours la cible, si elle a le temps d’arriver avant le sol.

::: corrige
1. $\tan\alpha = \dfrac{H}{D}$.
2. $z_B = -\dfrac{1}{2}g\,t^2 + (v_0\sin\alpha)\,t$ et $z_C = -\dfrac{1}{2}g\,t^2 + H$.
3. $t_1 = \dfrac{D}{v_0\cos\alpha}$.
4. À cette date, $(v_0\sin\alpha)\,t_1 = D\tan\alpha = H$. Donc $z_B(t_1) = -\dfrac{1}{2}g\,t_1^2 + H = z_C(t_1)$ : elles sont au même point.
:::
