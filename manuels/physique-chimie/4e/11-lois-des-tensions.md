---
titre: La tension et ses lois
niveau: 4e
matiere: physique-chimie
numero: 11
objectifs: Mesurer une tension | Utiliser la loi d’additivité en série | Utiliser la loi d’unicité en dérivation | Choisir un générateur adapté
---

## Le cours

### 1. Mesurer une tension

::: rappel
- La **tension** $U$ existe entre deux points d’un circuit. Son unité est le **volt** (V). $1$ V, c’est $1\,000$ mV.
- On la mesure avec un **voltmètre**, branché **en dérivation** aux bornes du dipôle : borne « V » du côté de la borne + du générateur, borne « COM » de l’autre côté.
- On commence par le plus grand calibre, puis on choisit le plus petit calibre supérieur à la valeur mesurée.
:::

::: prop Des valeurs particulières
- Aux bornes d’une pile, la tension n’est pas nulle, même quand le circuit est ouvert.
- Aux bornes d’un fil ou d’un interrupteur **fermé**, elle est presque **nulle**.
- Si le circuit est **ouvert** par un interrupteur, la tension aux bornes des lampes est nulle. La tension du générateur se retrouve aux bornes de l’interrupteur ouvert.
:::

### 2. En série : les tensions s’ajoutent

::: thm Loi d’additivité des tensions
Dans un circuit en **série**, la tension aux bornes du générateur est égale à la **somme** des tensions aux bornes des autres dipôles :
$$U_{\text{G}} = U_{1} + U_{2}$$
:::

<figure class="fig"><svg viewBox="0 0 398 216" width="398" height="216" font-family="Inter"><line x1="34.0" y1="74.0" x2="34.0" y2="140.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="364.0" y1="74.0" x2="364.0" y2="140.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="74.0" x2="139.0" y2="74.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="139.0" y1="59.0" x2="139.0" y2="89.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="149.0" y1="66.0" x2="149.0" y2="82.0" stroke="#0A0F1F" stroke-width="4"/><text x="129.0" y="66.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="159.0" y="66.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="149.0" y1="74.0" x2="239.0" y2="74.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="239.0" y1="74.0" x2="269.0" y2="74.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="241.0" cy="74.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="267.0" cy="74.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><line x1="269.0" y1="74.0" x2="364.0" y2="74.0" stroke="#0A0F1F" stroke-width="1.6"/><path d="M114.0 74V34H131.0M157.0 34H174.0V74" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="144.0" cy="34.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="144.0" y="39.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">V</text><circle cx="114.0" cy="74.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="174.0" cy="74.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="179.0" y="38.0" fill="#2F5BFF" font-size="12" text-anchor="start" font-weight="700">6 V</text><line x1="34.0" y1="140.0" x2="131.0" y2="140.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="144.0" cy="140.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="134.8" y1="130.8" x2="153.2" y2="149.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="134.8" y1="149.2" x2="153.2" y2="130.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="144.0" y="120.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₁</text><line x1="157.0" y1="140.0" x2="241.0" y2="140.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="254.0" cy="140.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="244.8" y1="130.8" x2="263.2" y2="149.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="244.8" y1="149.2" x2="263.2" y2="130.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="254.0" y="120.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₂</text><line x1="267.0" y1="140.0" x2="364.0" y2="140.0" stroke="#0A0F1F" stroke-width="1.6"/><path d="M114.0 140V180H131.0M157.0 180H174.0V140" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="144.0" cy="180.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="144.0" y="185.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">V</text><circle cx="114.0" cy="140.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="174.0" cy="140.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="179.0" y="184.0" fill="#2F5BFF" font-size="12" text-anchor="start" font-weight="700">2,5 V</text><path d="M224.0 140V180H241.0M267.0 180H284.0V140" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="254.0" cy="180.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="254.0" y="185.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">V</text><circle cx="224.0" cy="140.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="284.0" cy="140.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="289.0" y="184.0" fill="#2F5BFF" font-size="12" text-anchor="start" font-weight="700">3,5 V</text></svg><figcaption>6 = 2,5 + 3,5 : les tensions s’ajoutent.</figcaption></figure>


::: attention
Deux lampes **identiques** en série ont la même tension : chacune reçoit la moitié. Si les lampes sont différentes, les tensions sont différentes. L’ordre des dipôles ne change rien.
:::

### 3. En dérivation : les tensions sont égales

::: thm Loi d’unicité des tensions
Dans un circuit en **dérivation**, la tension est la **même** aux bornes de chaque branche :
$$U_{\text{G}} = U_{1} = U_{2}$$
:::

<figure class="fig"><svg viewBox="0 0 298 322" width="298" height="322" font-family="Inter"><line x1="34.0" y1="74.0" x2="34.0" y2="246.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="264.0" y1="74.0" x2="264.0" y2="246.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="74.0" x2="144.0" y2="74.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="144.0" y1="59.0" x2="144.0" y2="89.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="154.0" y1="66.0" x2="154.0" y2="82.0" stroke="#0A0F1F" stroke-width="4"/><text x="134.0" y="66.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="164.0" y="66.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="154.0" y1="74.0" x2="264.0" y2="74.0" stroke="#0A0F1F" stroke-width="1.6"/><path d="M119.0 74V34H136.0M162.0 34H179.0V74" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="149.0" cy="34.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="149.0" y="39.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">V</text><circle cx="119.0" cy="74.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="179.0" cy="74.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="184.0" y="38.0" fill="#2F5BFF" font-size="12" text-anchor="start" font-weight="700">6 V</text><line x1="34.0" y1="140.0" x2="136.0" y2="140.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="149.0" cy="140.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="139.8" y1="130.8" x2="158.2" y2="149.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="139.8" y1="149.2" x2="158.2" y2="130.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="149.0" y="120.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₁</text><line x1="162.0" y1="140.0" x2="264.0" y2="140.0" stroke="#0A0F1F" stroke-width="1.6"/><path d="M119.0 140V180H136.0M162.0 180H179.0V140" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="149.0" cy="180.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="149.0" y="185.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">V</text><circle cx="119.0" cy="140.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="179.0" cy="140.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="184.0" y="184.0" fill="#2F5BFF" font-size="12" text-anchor="start" font-weight="700">6 V</text><line x1="34.0" y1="246.0" x2="136.0" y2="246.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="149.0" cy="246.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="139.8" y1="236.8" x2="158.2" y2="255.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="139.8" y1="255.2" x2="158.2" y2="236.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="149.0" y="226.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₂</text><line x1="162.0" y1="246.0" x2="264.0" y2="246.0" stroke="#0A0F1F" stroke-width="1.6"/><path d="M119.0 246V286H136.0M162.0 286H179.0V246" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="149.0" cy="286.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="149.0" y="291.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">V</text><circle cx="119.0" cy="246.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="179.0" cy="246.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="184.0" y="290.0" fill="#2F5BFF" font-size="12" text-anchor="start" font-weight="700">6 V</text><circle cx="34.0" cy="140.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="264.0" cy="140.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/></svg><figcaption>La tension est la même aux bornes des deux lampes et de la pile.</figcaption></figure>


::: exemple À la maison
Tous les appareils sont branchés en **dérivation** : chacun reçoit $230$ V et fonctionne indépendamment des autres.
:::

### 4. Choisir la bonne tension

::: rappel Tension nominale
C’est la tension nécessaire au fonctionnement **normal** d’un appareil. Trop faible : **sous-tension**. Trop grande : **surtension**, l’appareil risque d’être détruit.
:::

::: methode Associer des lampes identiques à un générateur
- **En dérivation** : la tension du générateur doit être égale à la tension nominale d’**une** lampe.
- **En série** : la tension du générateur doit être égale à la **somme** des tensions nominales.
:::

::: prop Des piles en série
Quand des piles sont branchées en série, dans le même sens (+ contre −), leurs tensions **s’ajoutent**. Deux piles de $1{,}5$ V donnent $3$ V.
:::

::: attention Danger
On ne fait jamais d’expérience avec les prises du secteur ($230$ V). C’est mortel.
:::

## Exercices

### Niveau 1 · Connaître les lois

#### Exercice Compléter {Échauffement}
Recopier et compléter avec : série, dérivation, somme, égales, volt.
1. L’unité de la tension est le …
2. Un voltmètre se branche en …
3. Dans un circuit en …, la tension du générateur est la … des tensions des autres dipôles.
4. En dérivation, les tensions aux bornes des branches sont …

::: corrige
1. volt
2. dérivation
3. série ; somme
4. égales
:::

#### Exercice Convertir {Échauffement}
Recopier et compléter.
1. $4{,}5$ V = … mV
2. $230$ mV = … V
3. $0{,}06$ V = … mV
4. $20$ kV = … V

::: corrige
1. $4\,500$ mV
2. $0{,}23$ V
3. $60$ mV
4. $20\,000$ V
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. En série, toutes les lampes ont forcément la même tension.
2. En dérivation, deux lampes différentes ont la même tension.
3. Aux bornes d’une pile qui n’est branchée à rien, la tension est nulle.
4. Si on échange deux lampes dans un circuit en série, la tension de chacune change.

::: corrige
1. **Faux.** Seulement si elles sont **identiques**.
2. **Vrai.**
3. **Faux.** Elle n’est pas nulle : $1{,}5$ V, $4{,}5$ V, $9$ V…
4. **Faux.** L’ordre des dipôles ne change rien.
:::

#### Exercice Quel calibre ?
Un voltmètre possède les calibres $200$ mV, $2$ V, $20$ V et $200$ V.
1. Avec quel calibre commence-t-on ?
2. Quel est le meilleur calibre pour mesurer environ $6$ V ? Environ $1{,}4$ V ? Environ $0{,}15$ V ?

::: corrige
1. Le plus grand : $200$ V.
2. Pour $6$ V : le calibre $20$ V. Pour $1{,}4$ V : le calibre $2$ V. Pour $0{,}15$ V, soit $150$ mV : le calibre $200$ mV.
:::

### Niveau 2 · Appliquer une loi

#### Exercice En série {Échauffement}
On étudie le circuit suivant.

<figure class="fig"><svg viewBox="0 0 398 216" width="398" height="216" font-family="Inter"><line x1="34.0" y1="74.0" x2="34.0" y2="140.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="364.0" y1="74.0" x2="364.0" y2="140.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="74.0" x2="139.0" y2="74.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="139.0" y1="59.0" x2="139.0" y2="89.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="149.0" y1="66.0" x2="149.0" y2="82.0" stroke="#0A0F1F" stroke-width="4"/><text x="129.0" y="66.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="159.0" y="66.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="149.0" y1="74.0" x2="239.0" y2="74.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="239.0" y1="74.0" x2="269.0" y2="74.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="241.0" cy="74.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="267.0" cy="74.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><line x1="269.0" y1="74.0" x2="364.0" y2="74.0" stroke="#0A0F1F" stroke-width="1.6"/><path d="M114.0 74V34H131.0M157.0 34H174.0V74" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="144.0" cy="34.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="144.0" y="39.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">V</text><circle cx="114.0" cy="74.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="174.0" cy="74.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="179.0" y="38.0" fill="#2F5BFF" font-size="12" text-anchor="start" font-weight="700">9 V</text><line x1="34.0" y1="140.0" x2="131.0" y2="140.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="144.0" cy="140.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="134.8" y1="130.8" x2="153.2" y2="149.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="134.8" y1="149.2" x2="153.2" y2="130.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="144.0" y="120.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₁</text><line x1="157.0" y1="140.0" x2="241.0" y2="140.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="254.0" cy="140.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="244.8" y1="130.8" x2="263.2" y2="149.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="244.8" y1="149.2" x2="263.2" y2="130.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="254.0" y="120.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₂</text><line x1="267.0" y1="140.0" x2="364.0" y2="140.0" stroke="#0A0F1F" stroke-width="1.6"/><path d="M114.0 140V180H131.0M157.0 180H174.0V140" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="144.0" cy="180.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="144.0" y="185.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">V</text><circle cx="114.0" cy="140.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="174.0" cy="140.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="179.0" y="184.0" fill="#2F5BFF" font-size="12" text-anchor="start" font-weight="700">3,5 V</text><path d="M224.0 140V180H241.0M267.0 180H284.0V140" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="254.0" cy="180.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="254.0" y="185.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">V</text><circle cx="224.0" cy="140.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="284.0" cy="140.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="289.0" y="184.0" fill="#2F5BFF" font-size="12" text-anchor="start" font-weight="700">?</text></svg></figure>


1. Quelle loi peut-on utiliser ?
2. Calculer la tension aux bornes de la lampe L₂.
3. Les deux lampes sont-elles identiques ?

::: corrige
1. La loi d’additivité des tensions dans un circuit en série.
2. $9 - 3{,}5 = 5{,}5$ : $5{,}5$ V.
3. Non : leurs tensions sont différentes.
:::

#### Exercice En dérivation {Échauffement}
On étudie le circuit suivant.

<figure class="fig"><svg viewBox="0 0 318 242" width="318" height="242" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="206.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="284.0" y1="34.0" x2="284.0" y2="206.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="154.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="154.0" y1="19.0" x2="154.0" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="164.0" y1="26.0" x2="164.0" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="144.0" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="174.0" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="164.0" y1="34.0" x2="284.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="146.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="159.0" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="149.8" y1="90.8" x2="168.2" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="149.8" y1="109.2" x2="168.2" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="159.0" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₁</text><line x1="172.0" y1="100.0" x2="284.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><path d="M129.0 100V140H146.0M172.0 140H189.0V100" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="159.0" cy="140.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="159.0" y="145.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">V</text><circle cx="129.0" cy="100.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="189.0" cy="100.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="194.0" y="144.0" fill="#2F5BFF" font-size="12" text-anchor="start" font-weight="700">4,5 V</text><line x1="34.0" y1="206.0" x2="146.0" y2="206.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="159.0" cy="206.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="159.0" y="211.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">M</text><text x="159.0" y="186.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">moteur</text><line x1="172.0" y1="206.0" x2="284.0" y2="206.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="34.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="284.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/></svg></figure>


1. Quelle est la tension aux bornes du moteur ? Et aux bornes de la pile ? Justifier.
2. On débranche la lampe. Le moteur tourne-t-il encore ? Quelle est la tension à ses bornes ?

::: corrige
1. $4{,}5$ V dans les deux cas : dans un circuit en dérivation, la tension est la même aux bornes de chaque branche.
2. Oui, sa branche reste fermée. La tension est toujours $4{,}5$ V.
:::

#### Exercice Un tableau
Trois dipôles sont branchés en série avec un générateur. Recopier et compléter le tableau.

| Circuit | $U_{\text{G}}$ | $U_{1}$ | $U_{2}$ | $U_{3}$ |
|---|---|---|---|---|
| A | … | $2$ V | $3{,}5$ V | $1{,}5$ V |
| B | $12$ V | $4$ V | … | $5{,}2$ V |
| C (lampes identiques) | $9$ V | … | … | … |

::: corrige
- **A** : $2 + 3{,}5 + 1{,}5 = 7$, soit $7$ V.
- **B** : $12 - 4 - 5{,}2 = 2{,}8$, soit $2{,}8$ V.
- **C** : $\dfrac{9}{3} = 3$, soit $3$ V pour chaque lampe.
:::

#### Exercice Série ou dérivation ?
On mesure la tension d’une pile et de deux lampes différentes, allumées. Dire si les lampes sont en série ou en dérivation. Justifier.
1. $U_{\text{G}} = 6$ V ; $U_{1} = 6$ V ; $U_{2} = 6$ V
2. $U_{\text{G}} = 6$ V ; $U_{1} = 4{,}2$ V ; $U_{2} = 1{,}8$ V

::: corrige
1. En **dérivation** : les tensions sont égales.
2. En **série** : $4{,}2 + 1{,}8 = 6$.
:::

#### Exercice Des piles en série
Une lampe de poche contient trois piles de $1{,}5$ V en série.
1. Quelle tension totale fournissent-elles si elles sont toutes dans le même sens ?
2. Par erreur, on retourne une pile. Sa tension se retranche. Quelle est la tension totale ?
3. La lampe a une tension nominale de $4{,}5$ V. Comment brille-t-elle dans le cas de la question 2 ?

::: corrige
1. $3 \times 1{,}5 = 4{,}5$ : $4{,}5$ V.
2. $1{,}5 + 1{,}5 - 1{,}5 = 1{,}5$ : $1{,}5$ V.
3. Très faiblement ou pas du tout : elle est en sous-tension.
:::

### Niveau 3 · Expériences et pannes

#### Exercice L’interrupteur {Échauffement}
On étudie le circuit suivant.

<figure class="fig"><svg viewBox="0 0 318 176" width="318" height="176" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="284.0" y1="34.0" x2="284.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="112.3" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="112.3" y1="19.0" x2="112.3" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="122.3" y1="26.0" x2="122.3" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="102.3" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="132.3" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="122.3" y1="34.0" x2="185.7" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="187.7" y1="34.0" x2="210.7" y2="20.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="187.7" cy="34.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="213.7" cy="34.0" r="2.6" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><text x="200.7" y="14.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">K</text><line x1="215.7" y1="34.0" x2="284.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="146.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="159.0" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="149.8" y1="90.8" x2="168.2" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="149.8" y1="109.2" x2="168.2" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="159.0" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L</text><line x1="172.0" y1="100.0" x2="284.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><path d="M129.0 100V140H146.0M172.0 140H189.0V100" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="159.0" cy="140.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="159.0" y="145.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">V</text><circle cx="129.0" cy="100.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="189.0" cy="100.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/></svg></figure>


La pile a une tension de $4{,}5$ V.
1. Que mesure le voltmètre ? Justifier.
2. Quelle est la tension aux bornes de l’interrupteur K ouvert ?
3. On ferme K. Que deviennent ces deux tensions ?

::: corrige
1. $0$ V : le circuit est ouvert, aucun courant ne traverse la lampe.
2. $4{,}5$ V.
3. La tension de la lampe devient $4{,}5$ V, celle de l’interrupteur devient presque nulle.
:::

#### Exercice La guirlande
Une vieille guirlande est formée de lampes identiques de $5$ V, branchées en série sur le secteur ($230$ V).
1. Combien de lampes contient-elle pour que chacune fonctionne normalement ?
2. Une lampe grille. Que se passe-t-il ?
3. Les guirlandes récentes ont plutôt des groupes de lampes en dérivation. Quel est l’avantage ?

::: corrige
1. $\dfrac{230}{5} = 46$ : $46$ lampes.
2. Le circuit est ouvert : toutes les lampes s’éteignent.
3. Si une lampe grille, les groupes des autres branches continuent de briller.
:::

#### Exercice Chercher la panne
Deux lampes L₁ et L₂ sont en série avec une pile de $6$ V. Rien ne s’allume. On mesure $6$ V aux bornes de la pile, $0$ V aux bornes de L₁ et $6$ V aux bornes de L₂.
1. La pile est-elle usée ?
2. Quelle lampe est grillée ? Justifier.
3. Que mesurerait-on aux bornes de L₂ si on la remplaçait par une lampe identique à L₁, en bon état ?

::: corrige
1. Non : sa tension est bien $6$ V.
2. **L₂** : elle se comporte comme un interrupteur ouvert, toute la tension de la pile se retrouve à ses bornes.
3. $\dfrac{6}{2} = 3$ : $3$ V.
:::

#### Exercice Des mesures réelles
Dans un circuit en série, une élève mesure $U_{\text{G}} = 9{,}02$ V, $U_{1} = 4{,}48$ V et $U_{2} = 4{,}51$ V.
1. Calculer $U_{1} + U_{2}$.
2. Le résultat est-il exactement égal à $U_{\text{G}}$ ? La loi est-elle fausse pour autant ?
3. Les lampes sont-elles identiques, d’après ces mesures ?

::: corrige
1. $4{,}48 + 4{,}51 = 8{,}99$ : $8{,}99$ V.
2. Non, il y a un écart de $0{,}03$ V. La loi n’est pas fausse : une mesure n’est jamais parfaitement exacte, et l’écart est très petit.
3. Oui, probablement : leurs tensions sont presque égales.
:::

### Niveau 4 · Problèmes

#### Exercice Quel branchement ?
On dispose de deux lampes identiques de tension nominale $6$ V, d’un générateur de $6$ V et d’un générateur de $12$ V. On veut que les deux lampes brillent normalement.
1. Avec le générateur de $6$ V, faut-il les brancher en série ou en dérivation ?
2. Même question avec le générateur de $12$ V.
3. Que se passe-t-il si on les branche en dérivation sur le générateur de $12$ V ?

::: corrige
1. En **dérivation** : chaque lampe reçoit $6$ V.
2. En **série** : chaque lampe reçoit $\dfrac{12}{2} = 6$, soit $6$ V.
3. Chaque lampe reçoit $12$ V : elles sont en surtension et risquent de griller.
:::

#### Exercice Un circuit avec les deux
On étudie le circuit suivant.

<figure class="fig"><svg viewBox="0 0 338 202" width="338" height="202" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="304.0" y1="34.0" x2="304.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="119.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="119.0" y1="19.0" x2="119.0" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="129.0" y1="26.0" x2="129.0" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="109.0" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="139.0" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="129.0" y1="34.0" x2="201.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="214.0" cy="34.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="204.8" y1="24.8" x2="223.2" y2="43.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="204.8" y1="43.2" x2="223.2" y2="24.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="214.0" y="14.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₁</text><line x1="227.0" y1="34.0" x2="304.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="156.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="169.0" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="159.8" y1="90.8" x2="178.2" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="159.8" y1="109.2" x2="178.2" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="169.0" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₂</text><line x1="182.0" y1="100.0" x2="304.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="166.0" x2="156.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="169.0" cy="166.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="159.8" y1="156.8" x2="178.2" y2="175.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="159.8" y1="175.2" x2="178.2" y2="156.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="169.0" y="146.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L₃</text><line x1="182.0" y1="166.0" x2="304.0" y2="166.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="34.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="304.0" cy="100.0" r="3.4" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/></svg></figure>


La tension de la pile est $12$ V et celle de la lampe L₁ est $5$ V. Les lampes L₂ et L₃ sont en dérivation l’une par rapport à l’autre.
1. Que peut-on dire des tensions $U_{2}$ et $U_{3}$ ?
2. La pile, L₁ et L₂ forment une boucle. Calculer $U_{2}$.
3. En déduire $U_{3}$.

::: corrige
1. Elles sont égales.
2. $12 - 5 = 7$ : $7$ V.
3. $7$ V.
:::

#### Exercice Choisir une lampe
On branche une lampe L₁ (tension nominale $3{,}5$ V) en série avec une autre lampe L₂ sur une pile de $9$ V. On dispose de lampes de $3{,}5$ V, $6$ V et $12$ V.
1. Quelle doit être la tension aux bornes de L₂ pour que L₁ fonctionne normalement ?
2. Quelle lampe choisir pour L₂ ?
3. Pourquoi ne faut-il pas brancher L₁ seule sur la pile ?

::: corrige
1. $9 - 3{,}5 = 5{,}5$ : $5{,}5$ V.
2. Celle de $6$ V : c’est la tension nominale la plus proche.
3. Elle recevrait $9$ V au lieu de $3{,}5$ V : la surtension la ferait griller.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
1. Avec quel appareil mesure-t-on une tension ? Comment le branche-t-on ?
2. Énoncer la loi d’additivité des tensions.
3. Une pile de $4{,}5$ V alimente deux lampes en série. La tension aux bornes de la première est $1{,}9$ V. Calculer la tension aux bornes de la seconde.
4. Les deux mêmes lampes sont branchées en dérivation sur la même pile. Quelle est la tension aux bornes de chacune ? Pourquoi ?
5. Dans quel montage brillent-elles le plus ?

::: corrige
1. Avec un voltmètre, branché en dérivation aux bornes du dipôle.
2. Dans un circuit en série, la tension du générateur est égale à la somme des tensions aux bornes des autres dipôles.
3. $4{,}5 - 1{,}9 = 2{,}6$ : $2{,}6$ V.
4. $4{,}5$ V : en dérivation, la tension est la même aux bornes de chaque branche.
5. En dérivation : leur tension est plus grande.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. Dessiner le schéma d’un circuit en série avec une pile, une lampe L et un moteur M. Ajouter un voltmètre qui mesure la tension du moteur.
2. La tension de la pile est $9$ V et celle de la lampe est $3{,}2$ V. Que mesure le voltmètre ?
3. Le moteur a une tension nominale de $6$ V. Fonctionne-t-il à peu près normalement ?
4. On enlève la lampe et on referme le circuit avec un fil. Quelle est la nouvelle tension du moteur ? Est-ce dangereux pour lui ?

::: corrige
1. Le schéma :

   <figure class="fig"><svg viewBox="0 0 348 176" width="348" height="176" font-family="Inter"><line x1="34.0" y1="34.0" x2="34.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="314.0" y1="34.0" x2="314.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="34.0" x2="169.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="169.0" y1="19.0" x2="169.0" y2="49.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="179.0" y1="26.0" x2="179.0" y2="42.0" stroke="#0A0F1F" stroke-width="4"/><text x="159.0" y="26.0" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">+</text><text x="189.0" y="26.0" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">−</text><line x1="179.0" y1="34.0" x2="314.0" y2="34.0" stroke="#0A0F1F" stroke-width="1.6"/><line x1="34.0" y1="100.0" x2="114.3" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="127.3" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><line x1="118.1" y1="90.8" x2="136.5" y2="109.2" stroke="#0A0F1F" stroke-width="1.6"/><line x1="118.1" y1="109.2" x2="136.5" y2="90.8" stroke="#0A0F1F" stroke-width="1.6"/><text x="127.3" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">L</text><line x1="140.3" y1="100.0" x2="207.7" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><circle cx="220.7" cy="100.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="220.7" y="105.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">M</text><text x="220.7" y="80.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="700">M</text><line x1="233.7" y1="100.0" x2="314.0" y2="100.0" stroke="#0A0F1F" stroke-width="1.6"/><path d="M190.7 100V140H207.7M233.7 140H250.7V100" fill="none" stroke="#0A0F1F" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="220.7" cy="140.0" r="13.0" fill="#fff" stroke="#0A0F1F" stroke-width="1.7"/><text x="220.7" y="145.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">V</text><circle cx="190.7" cy="100.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/><circle cx="250.7" cy="100.0" r="2.8" fill="#0A0F1F" stroke="#0A0F1F" stroke-width="1.7"/></svg></figure>

2. $9 - 3{,}2 = 5{,}8$ : $5{,}8$ V.
3. Oui : $5{,}8$ V est très proche de $6$ V.
4. $9$ V : il est en surtension, il risque d’être abîmé.
:::

#### Exercice Défi : les lampes inégales {Approfondissement}
Trois lampes sont en série avec un générateur de $12$ V. Les lampes L₁ et L₂ sont identiques. La tension aux bornes de L₃ est le double de celle de L₁.
1. On note $x$ la tension de L₁, en volts. Exprimer les tensions de L₂ et de L₃ en fonction de $x$.
2. Écrire une équation avec la loi d’additivité et la résoudre.
3. Donner les trois tensions et vérifier.

::: corrige
1. L₂ : $x$. L₃ : $2x$.
2. $x + x + 2x = 12$, donc $4x = 12$ et $x = 3$.
3. $U_{1} = 3$ V, $U_{2} = 3$ V et $U_{3} = 6$ V. Vérification : $3 + 3 + 6 = 12$.
:::
