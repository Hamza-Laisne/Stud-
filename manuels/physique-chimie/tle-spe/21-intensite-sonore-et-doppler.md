---
titre: Intensité sonore et effet Doppler
niveau: Terminale spécialité
matiere: physique-chimie
numero: 21
objectifs: Calculer un niveau d’intensité sonore | Distinguer atténuation géométrique et par absorption | Décrire l’effet Doppler | Établir et exploiter le décalage Doppler
---

## Le cours

### 1. Intensité et niveau d’intensité sonore

::: def
L’**intensité sonore** $I$ est la puissance transportée par le son par unité de surface :

$$I = \dfrac{P}{S} \qquad (P \text{ en W, } S \text{ en m}^2\text{, } I \text{ en W/m}^2)$$
:::

::: formule
Le **niveau d’intensité sonore** $L$, en **décibels** (dB), est :

$$L = 10 \times \log\left(\dfrac{I}{I_0}\right) \qquad \text{et inversement} \qquad I = I_0 \times 10^{L/10}$$

$I_0 = 1{,}0 \times 10^{-12}$ W·m⁻² est l’intensité de référence : le seuil d’audibilité.
:::

::: attention
Les **intensités** s’ajoutent, pas les niveaux. Deux sources identiques donnent $L + 3$ dB, car $10\log(2) \approx 3$. Dix sources identiques donnent $L + 10$ dB.
:::

### 2. Les deux atténuations

::: def
L’**atténuation** $A$, en dB, est la diminution du niveau d’intensité sonore : $A = L_1 - L_2 = 10\log\left(\dfrac{I_1}{I_2}\right)$.
- **Atténuation géométrique** : en s’éloignant de la source, l’énergie se répartit sur une surface de plus en plus grande.
- **Atténuation par absorption** : un matériau (mur, casque, mousse) absorbe une partie de l’énergie.
:::

::: formule Source ponctuelle
Le son se répartit sur une sphère : à la distance $d$, $I = \dfrac{P}{4\pi d^2}$. Quand la distance **double**, $I$ est divisée par $4$ et le niveau **diminue de 6 dB**.
:::

### 3. L’effet Doppler

::: def
L’**effet Doppler** est le **décalage de fréquence** entre l’onde émise et l’onde reçue, quand l’émetteur et le récepteur se **rapprochent** ou s’**éloignent** l’un de l’autre.
:::

::: prop
- Ils se **rapprochent** : la fréquence reçue est **plus grande** (son plus aigu).
- Ils s’**éloignent** : la fréquence reçue est **plus petite** (son plus grave).
:::

<figure class="fig"><svg viewBox="0 0 360 186" width="360" height="186" font-family="Inter"><path d="M176.0 92a16 16 0 1 0 32 0a16 16 0 1 0 -32 0" fill="none" stroke="#2F5BFF" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M152.0 92a32 32 0 1 0 64 0a32 32 0 1 0 -64 0" fill="none" stroke="#2F5BFF" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M128.0 92a48 48 0 1 0 96 0a48 48 0 1 0 -96 0" fill="none" stroke="#2F5BFF" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M104.0 92a64 64 0 1 0 128 0a64 64 0 1 0 -128 0" fill="none" stroke="#2F5BFF" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M80.0 92a80 80 0 1 0 160 0a80 80 0 1 0 -160 0" fill="none" stroke="#2F5BFF" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="200.0" cy="92.0" r="5.0" fill="#FF5A4E" stroke="#0A0F1F" stroke-width="1.7"/><line x1="206.0" y1="92.0" x2="233.0" y2="92.0" stroke="#FF5A4E" stroke-width="2.4"/><polygon points="236.0,92.0 227.8,88.3 227.8,95.7" fill="#FF5A4E"/><circle cx="40.0" cy="92.0" r="5.0" fill="#FFC531" stroke="#0A0F1F" stroke-width="1.7"/><text x="40.0" y="114.0" fill="#0A0F1F" font-size="13.5" text-anchor="middle" font-weight="700">A</text><circle cx="330.0" cy="92.0" r="5.0" fill="#FFC531" stroke="#0A0F1F" stroke-width="1.7"/><text x="330.0" y="114.0" fill="#0A0F1F" font-size="13.5" text-anchor="middle" font-weight="700">B</text></svg><figcaption>La source se déplace vers B : les ondes sont plus resserrées devant elle.</figcaption></figure>


::: methode Établir le décalage Doppler
Un émetteur E, de période $T_E$, se rapproche à la vitesse $v$ d’un récepteur R fixe. L’onde a la célérité $c$. On note $d$ la distance ER à $t = 0$.
1. Un premier signal est émis à $t = 0$ ; il est reçu à $t_1 = \dfrac{d}{c}$.
2. Le signal suivant est émis à $t = T_E$, à la distance $d - v\,T_E$ ; il est reçu à $t_2 = T_E + \dfrac{d - v\,T_E}{c}$.
3. La période reçue est $T_R = t_2 - t_1 = T_E\left(1 - \dfrac{v}{c}\right)$.
4. Avec $f = \dfrac{1}{T}$ : $\quad f_R = \dfrac{f_E}{1 - \dfrac{v}{c}} = f_E \times \dfrac{c}{c - v}$.
:::

::: formule Décalage Doppler $\Delta f = f_R - f_E$
- Émetteur qui se **rapproche** : $\quad f_R = f_E \times \dfrac{c}{c - v} \quad$ et $\quad \Delta f = f_E \times \dfrac{v}{c - v} > 0$
- Émetteur qui s’**éloigne** : $\quad f_R = f_E \times \dfrac{c}{c + v} \quad$ et $\quad \Delta f = -f_E \times \dfrac{v}{c + v} < 0$
:::

::: exemple Applications
Radar routier, échographie Doppler (vitesse du sang), astronomie : la lumière d’une étoile qui s’éloigne est décalée vers les grandes longueurs d’onde (**décalage vers le rouge**). Quand $v$ est très petite devant $c$, $\Delta f \approx \pm f_E \times \dfrac{v}{c}$.
:::

## Exercices

*$I_0 = 1{,}0 \times 10^{-12}$ W·m⁻². Célérité du son dans l’air : $340$ m·s⁻¹. Célérité de la lumière dans le vide : $3{,}00 \times 10^8$ m·s⁻¹. Aire d’une sphère : $4\pi d^2$.*

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. Le niveau d’intensité sonore s’exprime en …
2. Quand l’émetteur se rapproche, la fréquence reçue est plus … que la fréquence émise.
3. Un mur épais provoque une atténuation par …
4. L’atténuation due à l’éloignement de la source est dite …

::: corrige
1. décibels (dB)
2. grande
3. absorption
4. géométrique
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. Deux machines de $60$ dB chacune font ensemble $120$ dB.
2. Si l’intensité est multipliée par $10$, le niveau augmente de $10$ dB.
3. Le conducteur d’une ambulance entend la même fréquence que celle émise par la sirène.
4. Une étoile qui s’éloigne paraît décalée vers le bleu.

::: corrige
1. **Faux.** Environ $63$ dB : l’intensité double.
2. **Vrai.**
3. **Vrai** : il est immobile par rapport à la sirène.
4. **Faux.** Vers le **rouge**.
:::

#### Exercice D’une grandeur à l’autre {Échauffement}
Calculer le niveau ou l’intensité sonore.
1. $I = 1{,}0 \times 10^{-5}$ W·m⁻²
2. $I = 4{,}0 \times 10^{-7}$ W·m⁻²
3. $L = 90$ dB
4. $L = 65$ dB

::: corrige
1. $L = 10\log(1{,}0 \times 10^7) = 70$ dB.
2. $L = 10\log(4{,}0 \times 10^5) \approx 56$ dB.
3. $I = 1{,}0 \times 10^{-12} \times 10^9 = 1{,}0 \times 10^{-3}$ W·m⁻².
4. $I = 1{,}0 \times 10^{-12} \times 10^{6{,}5} \approx 3{,}2 \times 10^{-6}$ W·m⁻².
:::

#### Exercice Interpréter un schéma
Une source sonore se déplace. Les cercles représentent des ondes émises à intervalles de temps réguliers.

<figure class="fig"><svg viewBox="0 0 360 186" width="360" height="186" font-family="Inter"><path d="M176.0 92a16 16 0 1 0 32 0a16 16 0 1 0 -32 0" fill="none" stroke="#2F5BFF" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M152.0 92a32 32 0 1 0 64 0a32 32 0 1 0 -64 0" fill="none" stroke="#2F5BFF" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M128.0 92a48 48 0 1 0 96 0a48 48 0 1 0 -96 0" fill="none" stroke="#2F5BFF" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M104.0 92a64 64 0 1 0 128 0a64 64 0 1 0 -128 0" fill="none" stroke="#2F5BFF" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M80.0 92a80 80 0 1 0 160 0a80 80 0 1 0 -160 0" fill="none" stroke="#2F5BFF" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="200.0" cy="92.0" r="5.0" fill="#FF5A4E" stroke="#0A0F1F" stroke-width="1.7"/><line x1="206.0" y1="92.0" x2="233.0" y2="92.0" stroke="#FF5A4E" stroke-width="2.4"/><polygon points="236.0,92.0 227.8,88.3 227.8,95.7" fill="#FF5A4E"/><circle cx="40.0" cy="92.0" r="5.0" fill="#FFC531" stroke="#0A0F1F" stroke-width="1.7"/><text x="40.0" y="114.0" fill="#0A0F1F" font-size="13.5" text-anchor="middle" font-weight="700">A</text><circle cx="330.0" cy="92.0" r="5.0" fill="#FFC531" stroke="#0A0F1F" stroke-width="1.7"/><text x="330.0" y="114.0" fill="#0A0F1F" font-size="13.5" text-anchor="middle" font-weight="700">B</text></svg></figure>


1. Vers quel observateur, A ou B, la source se déplace-t-elle ? Justifier avec les cercles.
2. Où la longueur d’onde reçue est-elle la plus petite ?
3. Quel observateur entend le son le plus aigu ?

::: corrige
1. Vers B : les cercles sont plus resserrés de ce côté.
2. Du côté de B.
3. B : la longueur d’onde est plus petite, donc la fréquence est plus grande.
:::

### Niveau 2 · Appliquer

#### Exercice Un concert
Une enceinte, supposée ponctuelle, émet une puissance sonore de $2{,}0$ W dans toutes les directions.
1. Calculer l’intensité sonore à $5{,}0$ m.
2. Calculer le niveau d’intensité sonore à cette distance.
3. Calculer le niveau à $10$ m. De combien a-t-il diminué ?
4. Quel type d’atténuation observe-t-on ?

::: corrige
1. $I = \dfrac{2{,}0}{4\pi \times 5{,}0^2} \approx 6{,}4 \times 10^{-3}$ W·m⁻².
2. $L = 10\log\left(\dfrac{6{,}37 \times 10^{-3}}{1{,}0 \times 10^{-12}}\right) \approx 98$ dB.
3. $I' = \dfrac{6{,}37 \times 10^{-3}}{4} \approx 1{,}6 \times 10^{-3}$ W·m⁻², donc $L' \approx 92$ dB : il a diminué de $6$ dB.
4. Une atténuation géométrique.
:::

#### Exercice Un casque de chantier
Sur un chantier, un ouvrier est exposé à un niveau de $102$ dB. Son casque a une atténuation de $27$ dB.
1. Quel niveau perçoit-il avec le casque ?
2. Quel type d’atténuation le casque produit-il ?
3. Par combien l’intensité sonore est-elle divisée ?
4. Le seuil de risque est $80$ dB pour une exposition de $8$ h. Le casque est-il suffisant ?

::: corrige
1. $102 - 27 = 75$ dB.
2. Une atténuation par absorption.
3. $10^{27/10} \approx 5{,}0 \times 10^2$ : par environ $500$.
4. Oui : $75$ dB est inférieur à $80$ dB.
:::

#### Exercice La sirène
Une ambulance roule à $90$ km·h⁻¹. Sa sirène émet un son de fréquence $700$ Hz. Un piéton est immobile au bord de la route.
1. Calculer la fréquence perçue par le piéton quand l’ambulance se rapproche.
2. Calculer la fréquence perçue quand elle s’éloigne.
3. Décrire ce qu’entend le piéton au moment du passage.

::: corrige
1. $v = 25$ m·s⁻¹ ; $f_R = 700 \times \dfrac{340}{340 - 25} \approx 756$ Hz.
2. $f_R = 700 \times \dfrac{340}{340 + 25} \approx 652$ Hz.
3. Le son devient brusquement plus grave.
:::

#### Exercice Mesurer une vitesse
Un train passe devant une gare sans s’arrêter. Son klaxon émet un son de $420$ Hz. Un microphone immobile, devant le train, enregistre $462$ Hz.
1. Le train se rapproche-t-il ou s’éloigne-t-il ? Justifier.
2. À partir de $f_R = f_E \times \dfrac{c}{c - v}$, montrer que $v = c\left(1 - \dfrac{f_E}{f_R}\right)$.
3. Calculer la vitesse du train en m·s⁻¹, puis en km·h⁻¹.

::: corrige
1. Il se rapproche : la fréquence reçue est plus grande que la fréquence émise.
2. $\dfrac{c - v}{c} = \dfrac{f_E}{f_R}$, donc $1 - \dfrac{v}{c} = \dfrac{f_E}{f_R}$ et $v = c\left(1 - \dfrac{f_E}{f_R}\right)$.
3. $v = 340 \times \left(1 - \dfrac{420}{462}\right) \approx 30{,}9$ m·s⁻¹, soit $111$ km·h⁻¹.
:::

### Niveau 3 · Approfondir

#### Exercice Des violons
Un violon seul produit un niveau de $70$ dB à la place d’un spectateur. On suppose que tous les violons donnent la même intensité à cette place.
1. Calculer l’intensité sonore d’un violon.
2. Calculer le niveau pour $2$ violons, puis pour $10$ violons.
3. Combien de violons faut-il pour atteindre $85$ dB ?

::: corrige
1. $I = 1{,}0 \times 10^{-12} \times 10^7 = 1{,}0 \times 10^{-5}$ W·m⁻².
2. $2$ violons : $10\log(2 \times 10^7) \approx 73$ dB. $10$ violons : $10\log(10^8) = 80$ dB.
3. $10\log(N) = 15$, donc $N = 10^{1{,}5} \approx 31{,}6$ : il faut $32$ violons.
:::

#### Exercice Établir la formule : émetteur qui s’éloigne
Un émetteur E, de période $T_E$, s’éloigne à la vitesse $v$ d’un récepteur R fixe. À $t = 0$, la distance ER est $d$ et E émet un premier signal. La célérité de l’onde est $c$.
1. À quelle date $t_1$ le premier signal est-il reçu ?
2. À quelle distance de R se trouve E quand il émet le signal suivant, à $t = T_E$ ? À quelle date $t_2$ ce signal est-il reçu ?
3. Montrer que la période reçue est $T_R = T_E\left(1 + \dfrac{v}{c}\right)$.
4. En déduire $f_R$, puis montrer que $\Delta f = f_R - f_E = -f_E \times \dfrac{v}{c + v}$.

::: corrige
1. $t_1 = \dfrac{d}{c}$.
2. À la distance $d + v\,T_E$ ; $t_2 = T_E + \dfrac{d + v\,T_E}{c}$.
3. $T_R = t_2 - t_1 = T_E + \dfrac{v\,T_E}{c} = T_E\left(1 + \dfrac{v}{c}\right)$.
4. $f_R = \dfrac{f_E}{1 + \dfrac{v}{c}} = f_E \times \dfrac{c}{c + v}$ ; $\Delta f = f_E \times \dfrac{c - (c + v)}{c + v} = -f_E \times \dfrac{v}{c + v}$.
:::

#### Exercice Le spectre d’une galaxie
Dans le spectre d’une galaxie, une raie de l’hydrogène est mesurée à $\lambda' = 669{,}4$ nm. En laboratoire, sa longueur d’onde est $\lambda = 656{,}3$ nm. Pour une vitesse $v$ petite devant $c$, l’écart entre les deux longueurs d’onde vérifie $\dfrac{|\lambda' - \lambda|}{\lambda} = \dfrac{v}{c}$.
1. La galaxie s’éloigne-t-elle ou se rapproche-t-elle ? Justifier.
2. Calculer sa vitesse.
3. Vérifier que cette vitesse est petite devant $c$.
4. Comment appelle-t-on ce décalage ?

::: corrige
1. Elle s’éloigne : la longueur d’onde reçue est plus grande, donc la fréquence reçue est plus petite.
2. $v = 3{,}00 \times 10^8 \times \dfrac{669{,}4 - 656{,}3}{656{,}3} \approx 5{,}99 \times 10^6$ m·s⁻¹.
3. $\dfrac{v}{c} \approx 0{,}020$, soit $2$ % : oui.
4. Le décalage vers le rouge.
:::

### Niveau 4 · Problèmes

#### Exercice Le bruit d’une route
À $10$ m d’une route, le niveau sonore est $78$ dB. La route est très longue : on admet que l’intensité est inversement proportionnelle à la distance $d$ à la route.
1. Montrer que le niveau diminue d’environ $3$ dB quand la distance double.
2. Calculer le niveau à $80$ m de la route.
3. À quelle distance le niveau vaut-il $60$ dB ?
4. Un mur antibruit apporte une atténuation de $12$ dB. Quel est le niveau à $10$ m, derrière le mur ? Cette atténuation est-elle géométrique ?

::: corrige
1. $I$ est divisée par $2$ : $L' = L + 10\log\left(\dfrac{1}{2}\right) \approx L - 3$ dB.
2. $80 = 10 \times 2^3$ : trois doublements, soit $-9$ dB. $L \approx 69$ dB.
3. Il faut $-18$ dB : $\dfrac{d}{10} = 10^{1{,}8} \approx 63$, donc $d \approx 6{,}3 \times 10^2$ m.
4. $78 - 12 = 66$ dB. Non : le mur absorbe (et réfléchit) une partie du son.
:::

#### Exercice L’échographie Doppler
Un appareil d’échographie envoie des ultrasons de fréquence $f_E = 5{,}0$ MHz vers le sang d’une artère. Les globules rouges, qui se déplacent, renvoient ces ondes vers la sonde. Dans la configuration étudiée, le décalage mesuré par la sonde est $\Delta f = 2 f_E \times \dfrac{v}{c}\cos\theta$, avec $c = 1{,}54 \times 10^3$ m·s⁻¹ et $\theta = 60^\circ$, angle entre l’artère et le faisceau.
1. Pourquoi observe-t-on un décalage de fréquence ?
2. On mesure $\Delta f = 1{,}3$ kHz. Calculer la vitesse du sang.
3. Dans une zone rétrécie de l’artère, la vitesse est trois fois plus grande. Que devient $\Delta f$ ?
4. Quel serait le décalage si le faisceau était perpendiculaire à l’artère ? Conclure.

::: corrige
1. Les globules rouges se déplacent par rapport à la sonde : c’est l’effet Doppler.
2. $v = \dfrac{\Delta f \times c}{2 f_E\cos\theta} = \dfrac{1{,}3 \times 10^3 \times 1{,}54 \times 10^3}{2 \times 5{,}0 \times 10^6 \times \cos(60^\circ)} \approx 0{,}40$ m·s⁻¹.
3. Il est multiplié par $3$ : $3{,}9$ kHz.
4. $\cos(90^\circ) = 0$ : le décalage serait nul. Il faut incliner la sonde pour mesurer la vitesse.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
Lors d’un feu d’artifice, une fusée éclate à $150$ m d’un spectateur. Le niveau sonore à cette distance est $100$ dB. La source est supposée ponctuelle.
1. Calculer l’intensité sonore reçue par le spectateur.
2. En déduire la puissance sonore de la source.
3. Le règlement fixe une limite de $110$ dB. À quelle distance minimale faut-il placer le public ?
4. Un spectateur porte des bouchons d’oreille qui atténuent de $20$ dB. Quel niveau perçoit-il à $150$ m ? Par combien l’intensité est-elle divisée ?
5. Nommer les deux types d’atténuation rencontrés dans cet exercice.

::: corrige
1. $I = 1{,}0 \times 10^{-12} \times 10^{10} = 1{,}0 \times 10^{-2}$ W·m⁻².
2. $P = I \times 4\pi d^2 = 1{,}0 \times 10^{-2} \times 4\pi \times 150^2 \approx 2{,}8 \times 10^3$ W.
3. $110$ dB correspond à $I = 0{,}10$ W·m⁻², $10$ fois plus : $d = \dfrac{150}{\sqrt{10}} \approx 47{,}4$ m, donc au moins $48$ m.
4. $80$ dB ; l’intensité est divisée par $10^2 = 100$.
5. L’atténuation géométrique (distance) et l’atténuation par absorption (bouchons).
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
Une voiture de course passe devant un spectateur immobile. Son moteur émet un son de fréquence $f_E$. Le spectateur enregistre $f_1 = 600$ Hz quand la voiture se rapproche et $f_2 = 400$ Hz quand elle s’éloigne, à la même vitesse $v$.
1. Quel phénomène explique la différence entre $f_1$ et $f_2$ ?
2. Écrire les expressions de $f_1$ et de $f_2$ en fonction de $f_E$, $v$ et $c$.
3. Montrer que $\dfrac{f_1}{f_2} = \dfrac{c + v}{c - v}$.
4. En déduire $v$ en m·s⁻¹, puis en km·h⁻¹.
5. Calculer $f_E$.

::: corrige
1. L’effet Doppler.
2. $f_1 = f_E \times \dfrac{c}{c - v}$ et $f_2 = f_E \times \dfrac{c}{c + v}$.
3. En divisant, $f_E$ et $c$ se simplifient.
4. $1{,}5(c - v) = c + v$, donc $2{,}5\,v = 0{,}5\,c$ et $v = \dfrac{340}{5} = 68$ m·s⁻¹, soit $245$ km·h⁻¹.
5. $f_E = 600 \times \dfrac{340 - 68}{340} = 480$ Hz.
:::

#### Exercice Défi : le radar routier {Approfondissement}
Un radar fixe envoie une onde de fréquence $f_E = 24{,}125$ GHz vers une voiture qui s’approche à la vitesse $v$. La voiture reçoit l’onde, puis la renvoie comme si elle était un émetteur mobile. On admet que le décalage total mesuré est $\Delta f = 2 f_E \times \dfrac{v}{c}$.
1. Expliquer d’où vient le facteur $2$.
2. Le radar mesure $\Delta f = 5\,810$ Hz. Calculer la vitesse de la voiture en km·h⁻¹.
3. Quel décalage correspond à la limite de $130$ km·h⁻¹ ?

::: corrige
1. Il y a deux décalages successifs : la voiture reçoit une fréquence déjà décalée, puis la renvoie en étant elle-même en mouvement.
2. $v = \dfrac{c\,\Delta f}{2 f_E} = \dfrac{3{,}00 \times 10^8 \times 5\,810}{2 \times 24{,}125 \times 10^9} \approx 36{,}1$ m·s⁻¹, soit $130$ km·h⁻¹.
3. $\Delta f = \dfrac{2 \times 24{,}125 \times 10^9 \times 36{,}11}{3{,}00 \times 10^8} \approx 5{,}81 \times 10^3$ Hz : la voiture roulait donc juste à la limite.
:::
