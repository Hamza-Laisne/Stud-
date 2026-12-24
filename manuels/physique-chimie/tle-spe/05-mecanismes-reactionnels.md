---
titre: Mécanismes réactionnels
niveau: Terminale spécialité
matiere: physique-chimie
numero: 5
objectifs: Reconnaître un intermédiaire réactionnel et un catalyseur | Établir l’équation de la réaction à partir du mécanisme | Représenter les flèches courbes d’un acte élémentaire | Interpréter les facteurs cinétiques à l’échelle microscopique
---

## Le cours

### 1. Du bilan au mécanisme

::: def
- L’équation de la réaction est un **bilan macroscopique** : elle ne dit pas comment la transformation se passe.
- Le **mécanisme réactionnel** est un modèle **microscopique** : c’est la suite des **actes élémentaires** qui conduit des réactifs aux produits.
- Un **acte élémentaire** est une étape qui se fait en **un seul choc** (ou par rupture d’une seule entité), sans étape intermédiaire.
:::

::: def Intermédiaire réactionnel et catalyseur
- Un **intermédiaire réactionnel** est **formé** dans un acte élémentaire, puis **consommé** dans un acte suivant.
- Un **catalyseur** est **consommé** dans un acte élémentaire, puis **régénéré** dans un acte suivant.

Ni l’un ni l’autre n’apparaît dans l’équation de la réaction.
:::

::: methode Établir l’équation de la réaction
1. Écrire tous les actes élémentaires.
2. Les **additionner** : réactifs d’un côté, produits de l’autre.
3. Supprimer les entités présentes des deux côtés (intermédiaires, catalyseur).
:::

::: exemple
Acte 1 : $\ce{(CH3)3C-Cl -> (CH3)3C+ + Cl-}$

Acte 2 : $\ce{(CH3)3C+ + HO- -> (CH3)3C-OH}$

L’ion $\ce{(CH3)3C+}$ est formé puis consommé : c’est un intermédiaire réactionnel. Bilan :

$$\ce{(CH3)3C-Cl + HO- -> (CH3)3C-OH + Cl-}$$
:::

### 2. Les flèches courbes

::: def
Une **flèche courbe** modélise le déplacement d’un **doublet d’électrons**. Elle part du doublet (liant ou non liant) et va vers l’atome qui le reçoit.
:::

::: prop Site donneur, site accepteur
- Un **site donneur** de doublet est riche en électrons : doublet non liant, liaison multiple, atome portant une charge négative ou $\delta^-$.
- Un **site accepteur** est pauvre en électrons : atome portant une charge positive ou $\delta^+$, ou une lacune électronique.

La flèche courbe va du **site donneur** vers le **site accepteur**.
:::

::: exemple Formation d’une liaison
Un doublet non liant de l’oxygène de $\ce{HO-}$ forme une liaison avec l’atome de carbone de l’ion $\ce{(CH3)3C+}$ : l’oxygène est donneur, le carbone est accepteur.

<figure class="fig"><svg viewBox="0 0 330 96" width="330" height="96" font-family="Inter"><line x1="78.0" y1="56.0" x2="78.0" y2="68.0" stroke="#0A0F1F" stroke-width="2.4"/><line x1="54.0" y1="48.0" x2="66.0" y2="48.0" stroke="#0A0F1F" stroke-width="2.4"/><line x1="66.0" y1="76.0" x2="54.0" y2="76.0" stroke="#0A0F1F" stroke-width="2.4"/><circle cx="258.5" cy="47.0" r="7.0" fill="#fff" stroke="#2F5BFF" stroke-width="1.2"/><text x="258.5" y="51.0" fill="#2F5BFF" font-size="11" text-anchor="middle" font-weight="700">+</text><text x="60.0" y="68.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">HO</text><text x="220.0" y="68.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">C(CH<tspan dy="4" font-size="72%">3</tspan><tspan dy="-4">​</tspan>)<tspan dy="4" font-size="72%">3</tspan><tspan dy="-4">​</tspan></text><text x="28.0" y="54.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="600">⊖</text><path d="M82 56Q130 14 185.6 45.5" fill="none" stroke="#FF5A4E" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><polygon points="190,48 180.0,47.5 184.4,39.6" fill="#FF5A4E"/></svg></figure>

:::

::: exemple Rupture d’une liaison
L’atome de chlore est plus électronégatif que le carbone : il récupère le doublet de la liaison $\ce{C-Cl}$.

<figure class="fig"><svg viewBox="0 0 330 96" width="330" height="96" font-family="Inter"><line x1="123.5" y1="62.0" x2="188.2" y2="62.0" stroke="#0A0F1F" stroke-width="2"/><line x1="214.8" y1="56.0" x2="214.8" y2="68.0" stroke="#0A0F1F" stroke-width="2.4"/><line x1="194.0" y1="48.0" x2="206.0" y2="48.0" stroke="#0A0F1F" stroke-width="2.4"/><line x1="206.0" y1="76.0" x2="194.0" y2="76.0" stroke="#0A0F1F" stroke-width="2.4"/><text x="90.0" y="68.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">(CH<tspan dy="4" font-size="72%">3</tspan><tspan dy="-4">​</tspan>)<tspan dy="4" font-size="72%">3</tspan><tspan dy="-4">​</tspan>C</text><text x="200.0" y="68.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">Cl</text><path d="M152 58Q172 16 190.8 38.2" fill="none" stroke="#FF5A4E" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><polygon points="194,42 184.8,38.0 191.6,32.2" fill="#FF5A4E"/></svg></figure>

:::

::: attention
Une flèche courbe suit les **électrons**, jamais les atomes. Une flèche qui part d’un ion $\ce{H+}$ est toujours fausse : il n’a pas d’électron à donner.
:::

### 3. Interprétation microscopique des facteurs cinétiques

::: prop
Un acte élémentaire a lieu lors d’un **choc efficace** entre entités : assez énergique et bien orienté.
- **Concentration** plus grande : les entités sont plus nombreuses par unité de volume, donc les chocs sont plus **fréquents**.
- **Température** plus élevée : l’agitation est plus grande, donc les chocs sont plus **fréquents** et une plus grande proportion est **efficace**.
:::

### 4. L’effet d’un catalyseur

::: prop
Un catalyseur **modifie le mécanisme** : il remplace un chemin lent par une suite d’actes élémentaires plus rapides. L’équation de la réaction et l’état final ne changent pas.
:::

::: exemple Catalyse de $\ce{2 H2O2 -> 2 H2O + O2}$ par les ions iodure
Acte 1 : $\ce{H2O2 + I- -> H2O + IO-}$

Acte 2 : $\ce{H2O2 + IO- -> H2O + O2 + I-}$

$\ce{I-}$ est consommé puis régénéré : c’est le catalyseur. $\ce{IO-}$ est formé puis consommé : c’est un intermédiaire réactionnel.
:::

## Exercices

*Électronégativités : H : 2,2 ; C : 2,6 ; N : 3,0 ; O : 3,4 ; Cl : 3,2 ; Br : 3,0. Une flèche courbe peut se décrire par une phrase : « du doublet … vers … ».*

### Niveau 1 · Connaître

#### Exercice Compléter {Échauffement}
Recopier et compléter.
1. Un mécanisme est une suite d’actes …
2. Un intermédiaire réactionnel est d’abord …, puis consommé.
3. Un catalyseur est d’abord …, puis régénéré.
4. Une flèche courbe part d’un site … de doublet d’électrons.

::: corrige
1. élémentaires
2. formé
3. consommé
4. donneur
:::

#### Exercice Vrai ou faux ?
Dire si chaque phrase est vraie ou fausse. Corriger les phrases fausses.
1. Un intermédiaire réactionnel figure dans l’équation de la réaction.
2. Une flèche courbe représente le déplacement d’un atome.
3. Une température plus élevée augmente la proportion de chocs efficaces.
4. Un catalyseur modifie le mécanisme de la réaction.

::: corrige
1. **Faux.** Il est formé puis consommé : il n’apparaît pas dans le bilan.
2. **Faux.** Elle représente le déplacement d’un **doublet d’électrons**.
3. **Vrai.**
4. **Vrai.**
:::

#### Exercice Donneur ou accepteur ? {Échauffement}
Pour chaque entité, dire si elle présente surtout un site donneur ou un site accepteur de doublet d’électrons, et le localiser.
1. $\ce{HO-}$
2. $\ce{H+}$
3. $\ce{NH3}$
4. L’atome de carbone de la liaison $\ce{C-Cl}$ dans $\ce{CH3-Cl}$

::: corrige
1. Donneur : l’atome d’oxygène, avec ses doublets non liants et sa charge négative.
2. Accepteur : l’atome d’hydrogène, chargé positivement, avec une lacune.
3. Donneur : le doublet non liant de l’atome d’azote.
4. Accepteur : le chlore est plus électronégatif, le carbone porte une charge partielle $\delta^+$.
:::

#### Exercice Lire un mécanisme {Échauffement}
Le mécanisme d’une réaction comporte deux actes élémentaires.

Acte 1 : $\ce{A + B -> C + D}$ ; acte 2 : $\ce{C + B -> E}$.
1. Identifier l’intermédiaire réactionnel.
2. Établir l’équation de la réaction.

::: corrige
1. $\ce{C}$ : formé dans l’acte 1, consommé dans l’acte 2.
2. $\ce{A + 2 B -> D + E}$
:::

### Niveau 2 · Appliquer

#### Exercice Ozone et chlore
Dans la haute atmosphère, l’ozone est détruit selon le mécanisme suivant.

Acte 1 : $\ce{Cl + O3 -> ClO + O2}$ ; acte 2 : $\ce{ClO + O -> Cl + O2}$.
1. Identifier le catalyseur et l’intermédiaire réactionnel. Justifier.
2. Établir l’équation de la réaction.
3. Pourquoi une petite quantité de chlore détruit-elle beaucoup d’ozone ?

::: corrige
1. $\ce{Cl}$ est consommé puis régénéré : catalyseur. $\ce{ClO}$ est formé puis consommé : intermédiaire réactionnel.
2. $\ce{O3 + O -> 2 O2}$
3. L’atome de chlore est régénéré à la fin : il peut recommencer un grand nombre de fois.
:::

#### Exercice Compléter un acte élémentaire
On considère l’acte élémentaire $\ce{NH3 + H+ -> NH4+}$.

<figure class="fig"><svg viewBox="0 0 300 120" width="300" height="120" font-family="Inter"><line x1="51.0" y1="60.0" x2="79.0" y2="60.0" stroke="#0A0F1F" stroke-width="2"/><line x1="90.0" y1="72.0" x2="90.0" y2="92.0" stroke="#0A0F1F" stroke-width="2"/><line x1="101.0" y1="60.0" x2="129.0" y2="60.0" stroke="#0A0F1F" stroke-width="2"/><line x1="84.0" y1="46.0" x2="96.0" y2="46.0" stroke="#0A0F1F" stroke-width="2.4"/><circle cx="246.0" cy="45.0" r="7.0" fill="#fff" stroke="#2F5BFF" stroke-width="1.2"/><text x="246.0" y="49.0" fill="#2F5BFF" font-size="11" text-anchor="middle" font-weight="700">+</text><text x="40.0" y="66.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">H</text><text x="90.0" y="66.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">N</text><text x="90.0" y="110.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">H</text><text x="140.0" y="66.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">H</text><text x="230.0" y="66.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">H</text><text x="185.0" y="65.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="600">+</text></svg></figure>


1. Identifier le site donneur et le site accepteur.
2. Recopier le schéma et ajouter la flèche courbe.
3. Quelle liaison est formée ?

::: corrige
1. Donneur : l’atome d’azote (doublet non liant). Accepteur : l’ion $\ce{H+}$.
2. La flèche va du doublet non liant de l’azote vers l’atome d’hydrogène de $\ce{H+}$.

<figure class="fig"><svg viewBox="0 0 300 120" width="300" height="120" font-family="Inter"><line x1="51.0" y1="60.0" x2="79.0" y2="60.0" stroke="#0A0F1F" stroke-width="2"/><line x1="90.0" y1="72.0" x2="90.0" y2="92.0" stroke="#0A0F1F" stroke-width="2"/><line x1="101.0" y1="60.0" x2="129.0" y2="60.0" stroke="#0A0F1F" stroke-width="2"/><line x1="84.0" y1="46.0" x2="96.0" y2="46.0" stroke="#0A0F1F" stroke-width="2.4"/><circle cx="246.0" cy="45.0" r="7.0" fill="#fff" stroke="#2F5BFF" stroke-width="1.2"/><text x="246.0" y="49.0" fill="#2F5BFF" font-size="11" text-anchor="middle" font-weight="700">+</text><text x="40.0" y="66.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">H</text><text x="90.0" y="66.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">N</text><text x="90.0" y="110.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">H</text><text x="140.0" y="66.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">H</text><text x="230.0" y="66.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">H</text><text x="185.0" y="65.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="600">+</text><path d="M94 40Q170 -2 222.1 38.9" fill="none" stroke="#FF5A4E" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><polygon points="226,42 216.1,40.0 221.7,32.9" fill="#FF5A4E"/></svg></figure>


3. Une liaison $\ce{N-H}$.
:::

#### Exercice Corriger des flèches
Un élève propose trois flèches courbes. Dire si chacune est correcte et corriger si besoin.
1. Pour $\ce{HO- + H+ -> H2O}$ : une flèche de l’ion $\ce{H+}$ vers l’atome d’oxygène.
2. Pour $\ce{CH3-Br -> CH3+ + Br-}$ : une flèche de la liaison $\ce{C-Br}$ vers l’atome de brome.
3. Pour $\ce{CH3+ + Cl- -> CH3-Cl}$ : une flèche d’un doublet non liant du chlore vers l’atome de carbone.

::: corrige
1. Incorrecte : $\ce{H+}$ n’a pas d’électron. La flèche va d’un doublet non liant de l’**oxygène** vers $\ce{H+}$.
2. Correcte : le doublet liant va vers l’atome le plus électronégatif, qui devient $\ce{Br-}$.
3. Correcte : $\ce{Cl-}$ est donneur, le carbone chargé positivement est accepteur.
:::

#### Exercice Une substitution en un seul acte
La réaction $\ce{HO- + CH3-Cl -> CH3-OH + Cl-}$ se fait en un seul acte élémentaire.

<figure class="fig"><svg viewBox="0 0 330 96" width="330" height="96" font-family="Inter"><line x1="188.5" y1="60.0" x2="248.2" y2="60.0" stroke="#0A0F1F" stroke-width="2"/><line x1="74.0" y1="54.0" x2="74.0" y2="66.0" stroke="#0A0F1F" stroke-width="2.4"/><line x1="50.0" y1="46.0" x2="62.0" y2="46.0" stroke="#0A0F1F" stroke-width="2.4"/><line x1="62.0" y1="74.0" x2="50.0" y2="74.0" stroke="#0A0F1F" stroke-width="2.4"/><line x1="274.8" y1="54.0" x2="274.8" y2="66.0" stroke="#0A0F1F" stroke-width="2.4"/><line x1="254.0" y1="46.0" x2="266.0" y2="46.0" stroke="#0A0F1F" stroke-width="2.4"/><line x1="266.0" y1="74.0" x2="254.0" y2="74.0" stroke="#0A0F1F" stroke-width="2.4"/><text x="56.0" y="66.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">HO</text><text x="170.0" y="66.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">CH<tspan dy="4" font-size="72%">3</tspan><tspan dy="-4">​</tspan></text><text x="260.0" y="66.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">Cl</text><text x="110.0" y="65.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="600">+</text><text x="24.0" y="52.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="600">⊖</text></svg></figure>


1. Quelle liaison est rompue ? Quelle liaison est formée ?
2. Recopier le schéma et représenter les deux flèches courbes.
3. Justifier le sens de chaque flèche.
4. Y a-t-il un intermédiaire réactionnel ?

::: corrige
1. La liaison $\ce{C-Cl}$ est rompue, une liaison $\ce{C-O}$ est formée.
2. Une flèche va d’un doublet non liant de l’oxygène vers le carbone ; l’autre va de la liaison $\ce{C-Cl}$ vers le chlore.

<figure class="fig"><svg viewBox="0 0 330 96" width="330" height="96" font-family="Inter"><line x1="188.5" y1="60.0" x2="248.2" y2="60.0" stroke="#0A0F1F" stroke-width="2"/><line x1="74.0" y1="54.0" x2="74.0" y2="66.0" stroke="#0A0F1F" stroke-width="2.4"/><line x1="50.0" y1="46.0" x2="62.0" y2="46.0" stroke="#0A0F1F" stroke-width="2.4"/><line x1="62.0" y1="74.0" x2="50.0" y2="74.0" stroke="#0A0F1F" stroke-width="2.4"/><line x1="274.8" y1="54.0" x2="274.8" y2="66.0" stroke="#0A0F1F" stroke-width="2.4"/><line x1="254.0" y1="46.0" x2="266.0" y2="46.0" stroke="#0A0F1F" stroke-width="2.4"/><line x1="266.0" y1="74.0" x2="254.0" y2="74.0" stroke="#0A0F1F" stroke-width="2.4"/><text x="56.0" y="66.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">HO</text><text x="170.0" y="66.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">CH<tspan dy="4" font-size="72%">3</tspan><tspan dy="-4">​</tspan></text><text x="260.0" y="66.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">Cl</text><text x="110.0" y="65.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="600">+</text><text x="24.0" y="52.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="600">⊖</text><path d="M78 54Q112 8 154.0 39.0" fill="none" stroke="#FF5A4E" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><polygon points="158,42 148.1,40.3 153.4,33.0" fill="#FF5A4E"/><path d="M216 56Q232 14 250.8 36.2" fill="none" stroke="#FF5A4E" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><polygon points="254,40 244.8,36.0 251.6,30.2" fill="#FF5A4E"/></svg></figure>


3. L’oxygène, chargé négativement, est donneur ; le carbone, $\delta^+$, est accepteur. Le chlore, plus électronégatif, récupère le doublet de la liaison.
4. Non : il n’y a qu’un seul acte élémentaire.
:::

### Niveau 3 · Approfondir

#### Exercice Chocs et facteurs cinétiques
On modélise une réaction entre des entités A et B dans trois enceintes de même volume.

| Enceinte | 1 | 2 | 3 |
|---|---|---|---|
| **Nombre d’entités A** | 100 | 200 | 100 |
| **Nombre d’entités B** | 100 | 100 | 100 |
| **Température (K)** | 300 | 300 | 350 |

1. Comparer la fréquence des chocs entre A et B dans les enceintes 1 et 2.
2. En déduire dans laquelle la réaction est la plus rapide au départ.
3. Comparer les enceintes 1 et 3 : donner les deux raisons pour lesquelles la réaction est plus rapide dans l’enceinte 3.
4. Un choc entre A et B conduit-il toujours à une réaction ?

::: corrige
1. Dans l’enceinte 2, il y a deux fois plus d’entités A dans le même volume : les chocs entre A et B sont environ deux fois plus fréquents.
2. Dans l’enceinte 2.
3. Dans l’enceinte 3, les entités sont plus rapides : les chocs sont plus fréquents et une plus grande proportion est efficace.
4. Non : il doit être assez énergique et bien orienté.
:::

#### Exercice Hydratation d’un alcène
L’hydratation du but-2-ène, modélisée ici par trois actes élémentaires, se fait en milieu acide.

Acte 1 : $\ce{C4H8 + H+ -> C4H9+}$ ; acte 2 : $\ce{C4H9+ + H2O -> C4H9OH2+}$ ; <span style="white-space:nowrap">acte 3 : $\ce{C4H9OH2+ -> C4H9OH + H+}$.</span>
1. Identifier les deux intermédiaires réactionnels.
2. Quel est le rôle de $\ce{H+}$ ?
3. Établir l’équation de la réaction.
4. Dans l’acte 2, quel atome de l’eau est donneur de doublet ? Vers quel atome va la flèche courbe ?

::: corrige
1. $\ce{C4H9+}$ et $\ce{C4H9OH2+}$ : formés puis consommés.
2. C’est un catalyseur : consommé dans l’acte 1, régénéré dans l’acte 3.
3. $\ce{C4H8 + H2O -> C4H9OH}$
4. L’atome d’oxygène, qui porte des doublets non liants. La flèche va vers l’atome de carbone chargé positivement de $\ce{C4H9+}$.
:::

#### Exercice Avec ou sans catalyseur
Les ions peroxodisulfate réagissent lentement avec les ions iodure. En présence d’ions fer(II), la réaction est plus rapide ; le mécanisme est modélisé par deux étapes.

Étape 1 : $\ce{S2O8^2- + 2 Fe^2+ -> 2 SO4^2- + 2 Fe^3+}$

Étape 2 : $\ce{2 Fe^3+ + 2 I- -> 2 Fe^2+ + I2}$
1. Établir l’équation de la réaction.
2. Montrer que les ions fer(II) jouent le rôle de catalyseur.
3. Quel est le rôle des ions fer(III) ?
4. Les ions $\ce{S2O8^2-}$ et $\ce{I-}$ sont tous deux chargés négativement. Proposer une raison pour laquelle leurs chocs sont peu efficaces sans catalyseur.

::: corrige
1. $\ce{S2O8^2- + 2 I- -> 2 SO4^2- + I2}$
2. Ils sont consommés à l’étape 1, régénérés à l’étape 2 et n’apparaissent pas dans le bilan.
3. Ce sont des intermédiaires réactionnels.
4. Les charges de même signe se repoussent : les ions s’approchent difficilement.
:::

### Niveau 4 · Problèmes

#### Exercice Addition d’eau sur un aldéhyde
On étudie l’addition de l’ion $\ce{HO-}$ sur le méthanal $\ce{H2C=O}$, premier acte élémentaire d’un mécanisme.

<figure class="fig"><svg viewBox="0 0 340 130" width="340" height="130" font-family="Inter"><line x1="181.0" y1="77.0" x2="219.0" y2="77.0" stroke="#0A0F1F" stroke-width="2"/><line x1="181.0" y1="83.0" x2="219.0" y2="83.0" stroke="#0A0F1F" stroke-width="2"/><line x1="163.6" y1="71.0" x2="146.4" y2="47.0" stroke="#0A0F1F" stroke-width="2"/><line x1="163.4" y1="88.8" x2="146.6" y2="111.2" stroke="#0A0F1F" stroke-width="2"/><line x1="68.0" y1="74.0" x2="68.0" y2="86.0" stroke="#0A0F1F" stroke-width="2.4"/><line x1="44.0" y1="66.0" x2="56.0" y2="66.0" stroke="#0A0F1F" stroke-width="2.4"/><line x1="56.0" y1="94.0" x2="44.0" y2="94.0" stroke="#0A0F1F" stroke-width="2.4"/><line x1="235.7" y1="65.9" x2="244.1" y2="74.3" stroke="#0A0F1F" stroke-width="2.4"/><line x1="244.1" y1="85.7" x2="235.7" y2="94.1" stroke="#0A0F1F" stroke-width="2.4"/><text x="50.0" y="86.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">HO</text><text x="170.0" y="86.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">C</text><text x="230.0" y="86.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">O</text><text x="140.0" y="44.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">H</text><text x="140.0" y="126.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">H</text><text x="104.0" y="84.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="600">+</text><text x="20.0" y="72.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="600">⊖</text></svg></figure>


1. Quel atome du méthanal est un site accepteur ? Justifier avec les électronégativités.
2. Représenter les deux flèches courbes : formation de la liaison $\ce{C-O}$, puis ouverture de la double liaison $\ce{C=O}$ vers l’oxygène.
3. Donner la formule de l’ion formé.

::: corrige
1. L’atome de carbone : l’oxygène ($3{,}4$) est plus électronégatif que le carbone ($2{,}6$), donc le carbone porte une charge partielle $\delta^+$.
2. Une flèche va d’un doublet de l’oxygène de $\ce{HO-}$ vers le carbone ; l’autre va d’un doublet de la liaison $\ce{C=O}$ vers l’atome d’oxygène.

<figure class="fig"><svg viewBox="0 0 340 130" width="340" height="130" font-family="Inter"><line x1="181.0" y1="77.0" x2="219.0" y2="77.0" stroke="#0A0F1F" stroke-width="2"/><line x1="181.0" y1="83.0" x2="219.0" y2="83.0" stroke="#0A0F1F" stroke-width="2"/><line x1="163.6" y1="71.0" x2="146.4" y2="47.0" stroke="#0A0F1F" stroke-width="2"/><line x1="163.4" y1="88.8" x2="146.6" y2="111.2" stroke="#0A0F1F" stroke-width="2"/><line x1="68.0" y1="74.0" x2="68.0" y2="86.0" stroke="#0A0F1F" stroke-width="2.4"/><line x1="44.0" y1="66.0" x2="56.0" y2="66.0" stroke="#0A0F1F" stroke-width="2.4"/><line x1="56.0" y1="94.0" x2="44.0" y2="94.0" stroke="#0A0F1F" stroke-width="2.4"/><line x1="235.7" y1="65.9" x2="244.1" y2="74.3" stroke="#0A0F1F" stroke-width="2.4"/><line x1="244.1" y1="85.7" x2="235.7" y2="94.1" stroke="#0A0F1F" stroke-width="2.4"/><text x="50.0" y="86.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">HO</text><text x="170.0" y="86.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">C</text><text x="230.0" y="86.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">O</text><text x="140.0" y="44.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">H</text><text x="140.0" y="126.0" fill="#0A0F1F" font-size="17" text-anchor="middle" font-weight="700">H</text><text x="104.0" y="84.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="600">+</text><text x="20.0" y="72.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="600">⊖</text><path d="M72 74Q108 46 152.8 75.3" fill="none" stroke="#FF5A4E" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><polygon points="157,78 147.0,76.8 151.9,69.3" fill="#FF5A4E"/><path d="M200 74Q212 34 224.6 57.6" fill="none" stroke="#FF5A4E" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><polygon points="227,62 218.8,56.2 226.7,51.9" fill="#FF5A4E"/></svg></figure>


3. $\ce{HO-CH2-O-}$, écrit ici avec la charge négative portée par le second atome d’oxygène.
:::

#### Exercice Une enzyme
L’action d’une enzyme E sur un substrat S est modélisée par deux actes : $\ce{E + S -> ES}$, puis $\ce{ES -> E + P}$.
1. Identifier l’intermédiaire réactionnel et le catalyseur.
2. Établir l’équation de la réaction.
3. À concentration en enzyme fixée, la vitesse augmente avec la concentration en substrat, puis n’augmente presque plus. Expliquer avec le modèle.

::: corrige
1. $\ce{ES}$ est formé puis consommé : intermédiaire. L’enzyme $\ce{E}$ est consommée puis régénérée : catalyseur.
2. $\ce{S -> P}$
3. Au début, plus de substrat donne plus de chocs avec l’enzyme. Quand presque toutes les entités d’enzyme sont occupées sous forme $\ce{ES}$, ajouter du substrat n’apporte presque plus rien.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Contrôle, sujet 1 {Contrôle}
Le 2-bromo-2-méthylpropane réagit avec l’eau. Le mécanisme comporte trois actes élémentaires.

(1) $\ce{(CH3)3C-Br -> (CH3)3C+ + Br-}$

(2) $\ce{(CH3)3C+ + H2O -> (CH3)3C-OH2+}$

(3) $\ce{(CH3)3C-OH2+ + H2O -> (CH3)3C-OH + H3O+}$
1. Définir un acte élémentaire.
2. Identifier les intermédiaires réactionnels.
3. Établir l’équation de la réaction.
4. Décrire la flèche courbe de l’acte (1) et justifier son sens.
5. Décrire la flèche courbe de l’acte (2) : préciser le site donneur et le site accepteur.
6. Pourquoi la réaction est-elle plus rapide à $50$ °C qu’à $20$ °C ? Répondre à l’échelle microscopique.

::: corrige
1. C’est une étape du mécanisme qui se fait en un seul choc ou par rupture d’une seule entité, sans intermédiaire.
2. $\ce{(CH3)3C+}$ et $\ce{(CH3)3C-OH2+}$.
3. $\ce{(CH3)3C-Br + 2 H2O -> (CH3)3C-OH + Br- + H3O+}$
4. Du doublet de la liaison $\ce{C-Br}$ vers l’atome de brome, plus électronégatif que le carbone.
5. D’un doublet non liant de l’oxygène de l’eau (donneur) vers l’atome de carbone chargé positivement (accepteur).
6. L’agitation est plus grande : les chocs sont plus fréquents et plus souvent efficaces.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
La décomposition de l’acide méthanoïque $\ce{HCOOH}$ est catalysée par les ions $\ce{H+}$ :

(1) $\ce{HCOOH + H+ -> HCOOH2+}$

(2) $\ce{HCOOH2+ -> HCO+ + H2O}$

(3) $\ce{HCO+ -> CO + H+}$
1. Établir l’équation de la réaction.
2. Montrer que $\ce{H+}$ est un catalyseur. S’agit-il d’une catalyse homogène ou hétérogène, si tout se passe en solution ?
3. Citer les intermédiaires réactionnels.
4. Dans l’acte (1), un doublet non liant d’un atome d’oxygène intervient. Décrire la flèche courbe.
5. Le catalyseur change-t-il la quantité de monoxyde de carbone obtenue à l’état final ?

::: corrige
1. $\ce{HCOOH -> CO + H2O}$
2. Il est consommé dans l’acte (1) et régénéré dans l’acte (3), et n’apparaît pas dans le bilan. La catalyse est homogène.
3. $\ce{HCOOH2+}$ et $\ce{HCO+}$.
4. Elle va du doublet non liant de l’oxygène vers l’ion $\ce{H+}$.
5. Non : il ne modifie que la vitesse.
:::

#### Exercice Défi : retrouver un mécanisme {Approfondissement}
La réaction $\ce{2 NO + O2 -> 2 NO2}$ se fait en deux actes élémentaires. Le premier est $\ce{2 NO -> N2O2}$.
1. Quel est le rôle de $\ce{N2O2}$ dans le mécanisme ?
2. Écrire le second acte élémentaire.
3. Pourquoi est-il peu probable que la réaction se fasse en un seul acte ?

::: corrige
1. Il est absent du bilan et formé dans le premier acte : c’est un intermédiaire réactionnel, consommé dans le second.
2. $\ce{N2O2 + O2 -> 2 NO2}$. En additionnant : $\ce{2 NO + O2 -> 2 NO2}$.
3. Il faudrait que trois molécules se rencontrent au même instant : un tel choc est très rare.
:::
