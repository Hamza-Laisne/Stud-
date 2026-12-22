---
titre: Angles et parallélisme
niveau: 5e
matiere: maths
numero: 12
objectifs: Reconnaître des angles alternes-internes et des angles correspondants | Calculer un angle grâce à des droites parallèles | Démontrer que deux droites sont parallèles, ou qu’elles ne le sont pas
---

## Le cours

### 1. Rappels

::: prop
- Deux angles **opposés par le sommet** sont de même mesure.
- Deux angles **supplémentaires** ont pour somme $180°$. C’est le cas de deux angles adjacents qui forment un angle plat.
:::

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 232 195" width="232" height="195" font-family="Inter"><path d="M127.0 62.2L135.4 44.1A20 20 0 0 1 147.0 62.2Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="155.6" y="48.0" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">65°</text><path d="M127.0 62.2L118.5 80.3A20 20 0 0 1 107.0 62.2Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="98.3" y="84.5" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">65°</text><line x1="16.0" y1="62.2" x2="202.0" y2="62.2" stroke="#0A0F1F" stroke-width="1.8"/><line x1="16.0" y1="132.9" x2="202.0" y2="132.9" stroke="#0A0F1F" stroke-width="1.8"/><line x1="148.5" y1="16.0" x2="72.4" y2="179.1" stroke="#0A0F1F" stroke-width="1.8"/><text x="107.0" y="150.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700"></text><text x="114.0" y="57.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">O</text><text x="215.5" y="66.2" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600"></text><text x="215.5" y="136.9" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600"></text></svg><figcaption>Opposés par le sommet</figcaption></figure><figure class="fig"><svg viewBox="0 0 232 195" width="232" height="195" font-family="Inter"><path d="M127.0 62.2L135.4 44.1A20 20 0 0 1 147.0 62.2Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="155.6" y="48.0" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">65°</text><path d="M127.0 62.2L135.4 44.1A20 20 0 0 0 107.0 62.2Z" fill="#2F5BFF" fill-opacity=".28" stroke="#2F5BFF" stroke-width="1.4"/><text x="108.7" y="37.5" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="600">115°</text><line x1="16.0" y1="62.2" x2="202.0" y2="62.2" stroke="#0A0F1F" stroke-width="1.8"/><line x1="16.0" y1="132.9" x2="202.0" y2="132.9" stroke="#0A0F1F" stroke-width="1.8"/><line x1="148.5" y1="16.0" x2="72.4" y2="179.1" stroke="#0A0F1F" stroke-width="1.8"/><text x="107.0" y="150.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700"></text><text x="141.0" y="81.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">O</text><text x="215.5" y="66.2" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600"></text><text x="215.5" y="136.9" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600"></text></svg><figcaption>Adjacents et supplémentaires</figcaption></figure></div>


### 2. Deux nouvelles positions d’angles

On considère deux droites $(d)$ et $(d')$ coupées par une troisième droite, appelée **sécante**.

::: def Angles alternes-internes
Deux angles sont **alternes-internes** s’ils sont :
- de part et d’autre de la sécante (*alternes*) ;
- entre les deux droites $(d)$ et $(d')$ (*internes*) ;
- de sommets différents.
:::

::: def Angles correspondants
Deux angles sont **correspondants** s’ils sont :
- du même côté de la sécante ;
- l’un entre les deux droites, l’autre à l’extérieur ;
- de sommets différents.
:::

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 232 203" width="232" height="203" font-family="Inter"><path d="M118.1 64.5L111.9 83.5A20 20 0 0 1 98.5 68.7Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><path d="M94.0 138.7L100.2 119.7A20 20 0 0 1 114.0 138.7Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><line x1="18.2" y1="85.7" x2="200.2" y2="47.1" stroke="#0A0F1F" stroke-width="1.8"/><line x1="16.0" y1="138.7" x2="202.0" y2="138.7" stroke="#0A0F1F" stroke-width="1.8"/><line x1="133.9" y1="16.0" x2="78.2" y2="187.2" stroke="#0A0F1F" stroke-width="1.8"/><text x="107.0" y="156.7" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="105.1" y="59.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="213.7" y="51.1" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d)</text><text x="215.5" y="142.7" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d′)</text></svg><figcaption>Angles alternes-internes</figcaption></figure><figure class="fig"><svg viewBox="0 0 232 203" width="232" height="203" font-family="Inter"><path d="M118.1 64.5L124.3 45.5A20 20 0 0 1 137.7 60.3Z" fill="#2F5BFF" fill-opacity=".28" stroke="#2F5BFF" stroke-width="1.4"/><path d="M94.0 138.7L100.2 119.7A20 20 0 0 1 114.0 138.7Z" fill="#2F5BFF" fill-opacity=".28" stroke="#2F5BFF" stroke-width="1.4"/><line x1="18.2" y1="85.7" x2="200.2" y2="47.1" stroke="#0A0F1F" stroke-width="1.8"/><line x1="16.0" y1="138.7" x2="202.0" y2="138.7" stroke="#0A0F1F" stroke-width="1.8"/><line x1="133.9" y1="16.0" x2="78.2" y2="187.2" stroke="#0A0F1F" stroke-width="1.8"/><text x="107.0" y="156.7" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="105.1" y="59.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="213.7" y="51.1" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d)</text><text x="215.5" y="142.7" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d′)</text></svg><figcaption>Angles correspondants</figcaption></figure></div>


::: astuce
Les angles alternes-internes dessinent un **Z**, les angles correspondants dessinent un **F** (parfois retournés ou penchés).
:::

::: attention
Ces mots décrivent seulement la **position** des angles. Deux angles alternes-internes ne sont pas forcément égaux : cela dépend des droites.
:::

### 3. Si les droites sont parallèles…

::: prop Calculer un angle
Si deux droites **parallèles** sont coupées par une sécante, alors :
- les angles alternes-internes sont de même mesure ;
- les angles correspondants sont de même mesure.
:::

::: exemple
Les droites $(d)$ et $(d')$ sont parallèles.
<figure class="fig"><svg viewBox="0 0 232 185" width="232" height="185" font-family="Inter"><path d="M94.0 125.4L104.6 108.4A20 20 0 0 1 114.0 125.4Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="123.7" y="112.9" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">58°</text><path d="M135.3 59.3L124.7 76.2A20 20 0 0 1 115.3 59.3Z" fill="#2F5BFF" fill-opacity=".28" stroke="#2F5BFF" stroke-width="1.4"/><text x="105.6" y="79.7" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="600">?</text><line x1="16.0" y1="59.3" x2="202.0" y2="59.3" stroke="#0A0F1F" stroke-width="1.8"/><line x1="16.0" y1="125.4" x2="202.0" y2="125.4" stroke="#0A0F1F" stroke-width="1.8"/><line x1="162.4" y1="16.0" x2="67.0" y2="168.6" stroke="#0A0F1F" stroke-width="1.8"/><text x="107.0" y="143.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="122.3" y="54.3" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="215.5" y="63.3" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d)</text><text x="215.5" y="129.4" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d′)</text></svg></figure>

Les angles marqués sont alternes-internes et les droites $(d)$ et $(d')$ sont parallèles. Donc l’angle cherché mesure $58°$.
:::

### 4. … et réciproquement

::: prop Démontrer un parallélisme
Si deux droites coupées par une sécante forment deux angles alternes-internes **de même mesure** (ou deux angles correspondants de même mesure), alors ces deux droites sont **parallèles**.
:::

::: prop Démontrer un non-parallélisme
Si les angles alternes-internes (ou correspondants) n’ont **pas** la même mesure, alors les droites ne sont **pas** parallèles.
:::

::: methode Rédiger
1. **Je sais que** : je nomme les deux angles, leur position et leurs mesures.
2. **Or** : je cite la propriété.
3. **Donc** : je conclus.
:::

::: exemple
<figure class="fig"><svg viewBox="0 0 232 205" width="232" height="205" font-family="Inter"><path d="M115.5 65.0L121.0 45.8A20 20 0 0 1 135.5 65.0Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="142.7" y="48.6" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">74°</text><path d="M94.0 140.0L99.5 120.8A20 20 0 0 1 114.0 140.0Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="121.2" y="123.5" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">74°</text><line x1="16.0" y1="65.0" x2="202.0" y2="65.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="16.0" y1="140.0" x2="202.0" y2="140.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="129.6" y1="16.0" x2="79.9" y2="189.0" stroke="#0A0F1F" stroke-width="1.8"/><text x="107.0" y="158.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="102.5" y="60.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="215.5" y="69.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d)</text><text x="215.5" y="144.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d′)</text></svg></figure>

**Je sais que** les deux angles marqués sont correspondants et mesurent tous les deux $74°$.
**Or**, si deux droites coupées par une sécante forment deux angles correspondants de même mesure, alors elles sont parallèles.
**Donc** les droites $(d)$ et $(d')$ sont parallèles.
:::

::: histoire
Cette propriété figure déjà dans les *Éléments* d’Euclide, écrits vers $300$ avant notre ère : ce sont les propositions 27 et 28 du livre I.
:::

## Exercices

### Niveau 1 · Reconnaître les positions

#### Exercice {Échauffement}
Pour chaque figure, dire si les angles marqués sont opposés par le sommet, alternes-internes ou correspondants.

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 232 195" width="186" height="156" font-family="Inter"><path d="M127.0 62.2L118.5 80.3A20 20 0 0 0 146.3 57.0Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><path d="M94.0 132.9L85.5 151.0A20 20 0 0 0 114.0 132.9Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><line x1="19.8" y1="90.9" x2="199.4" y2="42.8" stroke="#0A0F1F" stroke-width="1.8"/><line x1="16.0" y1="132.9" x2="202.0" y2="132.9" stroke="#0A0F1F" stroke-width="1.8"/><line x1="148.5" y1="16.0" x2="72.4" y2="179.1" stroke="#0A0F1F" stroke-width="1.8"/><text x="80.0" y="127.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="114.0" y="57.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="212.9" y="46.8" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d)</text><text x="215.5" y="136.9" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d′)</text></svg><figcaption>Figure 1</figcaption></figure><figure class="fig"><svg viewBox="0 0 232 209" width="186" height="168" font-family="Inter"><path d="M80.5 66.2L83.9 85.9A20 20 0 0 0 100.2 69.7Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><path d="M94.0 143.0L90.5 123.3A20 20 0 0 0 74.0 143.0Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><line x1="17.0" y1="55.0" x2="200.2" y2="87.3" stroke="#0A0F1F" stroke-width="1.8"/><line x1="16.0" y1="143.0" x2="202.0" y2="143.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="71.6" y1="16.0" x2="102.9" y2="193.3" stroke="#0A0F1F" stroke-width="1.8"/><text x="107.0" y="161.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="67.5" y="61.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="213.7" y="91.3" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d)</text><text x="215.5" y="147.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d′)</text></svg><figcaption>Figure 2</figcaption></figure><figure class="fig"><svg viewBox="0 0 232 188" width="186" height="151" font-family="Inter"><path d="M94.0 127.7L104.0 110.4A20 20 0 0 0 74.0 127.7Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><path d="M94.0 127.7L84.0 145.0A20 20 0 0 0 114.0 127.7Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><line x1="16.0" y1="60.2" x2="202.0" y2="60.2" stroke="#0A0F1F" stroke-width="1.8"/><line x1="16.0" y1="127.7" x2="202.0" y2="127.7" stroke="#0A0F1F" stroke-width="1.8"/><line x1="158.5" y1="16.0" x2="68.5" y2="171.9" stroke="#0A0F1F" stroke-width="1.8"/><text x="77.0" y="145.7" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="120.0" y="55.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="215.5" y="64.2" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d)</text><text x="215.5" y="131.7" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d′)</text></svg><figcaption>Figure 3</figcaption></figure></div>


::: corrige
1. Correspondants : même côté de la sécante, l’un à l’intérieur, l’autre à l’extérieur.
2. Alternes-internes : de part et d’autre de la sécante, entre les deux droites.
3. Opposés par le sommet : même sommet, côtés dans le prolongement l’un de l’autre.
:::

#### Exercice Les huit angles
Deux droites coupées par une sécante forment huit angles, numérotés ci-dessous.

<figure class="fig"><svg viewBox="0 0 232 205" width="232" height="205" font-family="Inter"><path d="M115.5 65.0L121.0 45.8A20 20 0 0 0 95.9 69.2Z" fill="#8A94B8" fill-opacity=".28" stroke="#8A94B8" stroke-width="1.4"/><text x="92.3" y="44.2" fill="#8A94B8" font-size="12" text-anchor="middle" font-weight="600">1</text><path d="M115.5 65.0L121.0 45.8A20 20 0 0 1 135.1 60.9Z" fill="#8A94B8" fill-opacity=".28" stroke="#8A94B8" stroke-width="1.4"/><text x="140.4" y="45.8" fill="#8A94B8" font-size="12" text-anchor="middle" font-weight="600">2</text><path d="M115.5 65.0L110.0 84.2A20 20 0 0 0 135.1 60.9Z" fill="#8A94B8" fill-opacity=".28" stroke="#8A94B8" stroke-width="1.4"/><text x="138.7" y="93.9" fill="#8A94B8" font-size="12" text-anchor="middle" font-weight="600">3</text><path d="M115.5 65.0L110.0 84.2A20 20 0 0 1 95.9 69.2Z" fill="#8A94B8" fill-opacity=".28" stroke="#8A94B8" stroke-width="1.4"/><text x="90.6" y="92.2" fill="#8A94B8" font-size="12" text-anchor="middle" font-weight="600">4</text><path d="M94.0 140.0L99.5 120.8A20 20 0 0 0 74.0 140.0Z" fill="#8A94B8" fill-opacity=".28" stroke="#8A94B8" stroke-width="1.4"/><text x="73.5" y="116.8" fill="#8A94B8" font-size="12" text-anchor="middle" font-weight="600">5</text><path d="M94.0 140.0L99.5 120.8A20 20 0 0 1 114.0 140.0Z" fill="#8A94B8" fill-opacity=".28" stroke="#8A94B8" stroke-width="1.4"/><text x="121.2" y="123.5" fill="#8A94B8" font-size="12" text-anchor="middle" font-weight="600">6</text><path d="M94.0 140.0L88.5 159.2A20 20 0 0 0 114.0 140.0Z" fill="#8A94B8" fill-opacity=".28" stroke="#8A94B8" stroke-width="1.4"/><text x="114.5" y="171.2" fill="#8A94B8" font-size="12" text-anchor="middle" font-weight="600">7</text><path d="M94.0 140.0L88.5 159.2A20 20 0 0 1 74.0 140.0Z" fill="#8A94B8" fill-opacity=".28" stroke="#8A94B8" stroke-width="1.4"/><text x="66.8" y="164.5" fill="#8A94B8" font-size="12" text-anchor="middle" font-weight="600">8</text><line x1="18.2" y1="85.7" x2="200.1" y2="47.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="16.0" y1="140.0" x2="202.0" y2="140.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="129.6" y1="16.0" x2="79.9" y2="189.0" stroke="#0A0F1F" stroke-width="1.8"/><text x="80.0" y="135.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700"></text><text x="129.5" y="84.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700"></text><text x="213.6" y="51.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d)</text><text x="215.5" y="144.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d′)</text></svg></figure>


1. Quel angle est alterne-interne avec l’angle $4$ ? Et avec l’angle $3$ ?
2. Quel angle est correspondant à l’angle $2$ ? À l’angle $8$ ?
3. Quel angle est opposé par le sommet à l’angle $5$ ?
4. Les angles $3$ et $6$ sont-ils alternes-internes ?

::: corrige
1. L’angle $6$ avec l’angle $4$ ; l’angle $5$ avec l’angle $3$.
2. L’angle $6$ correspond à l’angle $2$ ; l’angle $4$ correspond à l’angle $8$.
3. L’angle $7$.
4. Non : ils sont bien entre les deux droites, mais du **même** côté de la sécante.
:::

#### Exercice Compléter la phrase
1. Si deux droites parallèles sont coupées par une sécante, alors les angles alternes-internes …
2. Si deux droites coupées par une sécante forment deux angles correspondants de même mesure, alors …

::: corrige
1. … sont de même mesure.
2. … ces deux droites sont parallèles.
:::

### Niveau 2 · Calculer des angles

#### Exercice {Échauffement}
Dans chaque cas, les droites $(d)$ et $(d')$ sont parallèles. Calculer l’angle marqué « ? » en justifiant.

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 232 166" width="186" height="133" font-family="Inter"><path d="M94.0 111.9L107.4 97.0A20 20 0 0 1 114.0 111.9Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="125.1" y="102.0" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">48°</text><path d="M146.2 53.9L132.8 68.8A20 20 0 0 1 126.2 53.9Z" fill="#2F5BFF" fill-opacity=".28" stroke="#2F5BFF" stroke-width="1.4"/><text x="115.1" y="71.7" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="600">?</text><line x1="16.0" y1="53.9" x2="202.0" y2="53.9" stroke="#0A0F1F" stroke-width="1.8"/><line x1="16.0" y1="111.9" x2="202.0" y2="111.9" stroke="#0A0F1F" stroke-width="1.8"/><line x1="180.3" y1="16.0" x2="59.9" y2="149.8" stroke="#0A0F1F" stroke-width="1.8"/><text x="107.0" y="129.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="133.2" y="48.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="215.5" y="57.9" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d)</text><text x="215.5" y="115.9" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d′)</text></svg><figcaption>Figure 1</figcaption></figure><figure class="fig"><svg viewBox="0 0 232 204" width="186" height="164" font-family="Inter"><path d="M71.2 64.8L65.3 45.6A20 20 0 0 1 91.2 64.8Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="91.4" y="41.4" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">107°</text><path d="M94.0 139.4L88.2 120.2A20 20 0 0 1 114.0 139.4Z" fill="#2F5BFF" fill-opacity=".28" stroke="#2F5BFF" stroke-width="1.4"/><text x="114.2" y="116.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="600">?</text><line x1="16.0" y1="64.8" x2="202.0" y2="64.8" stroke="#0A0F1F" stroke-width="1.8"/><line x1="16.0" y1="139.4" x2="202.0" y2="139.4" stroke="#0A0F1F" stroke-width="1.8"/><line x1="56.3" y1="16.0" x2="108.9" y2="188.1" stroke="#0A0F1F" stroke-width="1.8"/><text x="80.0" y="157.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="58.2" y="59.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="215.5" y="68.8" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d)</text><text x="215.5" y="143.4" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d′)</text></svg><figcaption>Figure 2</figcaption></figure><figure class="fig"><svg viewBox="0 0 232 192" width="186" height="154" font-family="Inter"><path d="M129.4 61.4L138.5 43.6A20 20 0 0 1 149.4 61.4Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="158.4" y="47.7" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">63°</text><path d="M94.0 130.9L84.9 148.8A20 20 0 0 1 74.0 130.9Z" fill="#2F5BFF" fill-opacity=".28" stroke="#2F5BFF" stroke-width="1.4"/><text x="65.0" y="152.7" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="600">?</text><line x1="16.0" y1="61.4" x2="202.0" y2="61.4" stroke="#0A0F1F" stroke-width="1.8"/><line x1="16.0" y1="130.9" x2="202.0" y2="130.9" stroke="#0A0F1F" stroke-width="1.8"/><line x1="152.6" y1="16.0" x2="70.8" y2="176.4" stroke="#0A0F1F" stroke-width="1.8"/><text x="107.0" y="148.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="116.4" y="56.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="215.5" y="65.4" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d)</text><text x="215.5" y="134.9" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d′)</text></svg><figcaption>Figure 3</figcaption></figure></div>


::: corrige
1. Angles alternes-internes et droites parallèles : $48°$.
2. Angles correspondants et droites parallèles : $107°$.
3. L’angle situé juste au-dessus de $(d')$, à droite de la sécante, est correspondant à celui de $63°$ : il mesure $63°$. L’angle « ? » lui est opposé par le sommet : il mesure $63°$.
:::

#### Exercice Avec des angles supplémentaires
Les droites $(d)$ et $(d')$ sont parallèles. Calculer l’angle marqué « ? ».

<figure class="fig"><svg viewBox="0 0 232 201" width="232" height="201" font-family="Inter"><path d="M120.7 63.9L113.8 82.7A20 20 0 0 0 140.7 63.9Z" fill="#2F5BFF" fill-opacity=".28" stroke="#2F5BFF" stroke-width="1.4"/><text x="140.2" y="95.8" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="600">?</text><path d="M94.0 137.2L100.8 118.4A20 20 0 0 1 114.0 137.2Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="121.9" y="121.7" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">70°</text><line x1="16.0" y1="63.9" x2="202.0" y2="63.9" stroke="#0A0F1F" stroke-width="1.8"/><line x1="16.0" y1="137.2" x2="202.0" y2="137.2" stroke="#0A0F1F" stroke-width="1.8"/><line x1="138.1" y1="16.0" x2="76.6" y2="185.1" stroke="#0A0F1F" stroke-width="1.8"/><text x="107.0" y="155.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="107.7" y="58.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="215.5" y="67.9" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d)</text><text x="215.5" y="141.2" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d′)</text></svg></figure>


::: corrige
L’angle situé sous $(d)$, à gauche de la sécante, est alterne-interne avec celui de $70°$. Comme les droites sont parallèles, il mesure $70°$. L’angle « ? » et lui forment un angle plat : $180 - 70 = 110$. L’angle « ? » mesure $110°$.
:::

#### Exercice Tous les angles
Deux droites parallèles sont coupées par une sécante. L’un des huit angles formés mesure $37°$. Donner la mesure des sept autres.

::: corrige
Au premier sommet : $37°$, puis $180 - 37 = 143$, donc $143°$, $37°$ et $143°$. Au second sommet, on retrouve les mêmes mesures grâce aux angles correspondants. Il y a donc en tout quatre angles de $37°$ et quatre angles de $143°$.
Les sept autres sont : trois angles de $37°$ et quatre angles de $143°$.
:::

### Niveau 3 · Parallèles ou pas ?

#### Exercice {Échauffement}
Les droites $(d)$ et $(d')$ sont-elles parallèles ? Justifier. (Les figures ne sont pas forcément en vraie grandeur.)

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 232 202" width="186" height="162" font-family="Inter"><path d="M119.4 64.2L112.9 83.1A20 20 0 0 1 99.4 64.2Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="91.7" y="88.0" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">71°</text><path d="M94.0 138.0L100.5 119.1A20 20 0 0 1 114.0 138.0Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="121.7" y="122.2" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">71°</text><line x1="16.0" y1="64.2" x2="202.0" y2="64.2" stroke="#0A0F1F" stroke-width="1.8"/><line x1="16.0" y1="138.0" x2="202.0" y2="138.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="136.0" y1="16.0" x2="77.4" y2="186.2" stroke="#0A0F1F" stroke-width="1.8"/><text x="107.0" y="156.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="106.4" y="59.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="215.5" y="68.2" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d)</text><text x="215.5" y="142.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d′)</text></svg><figcaption>Figure 1</figcaption></figure><figure class="fig"><svg viewBox="0 0 232 200" width="186" height="160" font-family="Inter"><path d="M122.0 63.6L129.1 44.9A20 20 0 0 1 141.9 62.6Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="149.5" y="47.6" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">66°</text><path d="M94.0 136.4L101.2 117.8A20 20 0 0 1 114.0 136.4Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="122.0" y="121.2" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">69°</text><line x1="16.1" y1="69.2" x2="201.9" y2="59.4" stroke="#0A0F1F" stroke-width="1.8"/><line x1="16.0" y1="136.4" x2="202.0" y2="136.4" stroke="#0A0F1F" stroke-width="1.8"/><line x1="140.2" y1="16.0" x2="75.7" y2="184.0" stroke="#0A0F1F" stroke-width="1.8"/><text x="107.0" y="154.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="109.0" y="58.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="215.4" y="63.4" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d)</text><text x="215.5" y="140.4" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d′)</text></svg><figcaption>Figure 2</figcaption></figure><figure class="fig"><svg viewBox="0 0 232 206" width="186" height="165" font-family="Inter"><path d="M114.2 65.3L109.0 84.6A20 20 0 0 0 134.2 65.3Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="134.9" y="96.2" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">105°</text><path d="M94.0 140.6L99.2 121.3A20 20 0 0 1 114.0 140.6Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="121.0" y="123.9" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">75°</text><line x1="16.0" y1="65.3" x2="202.0" y2="65.3" stroke="#0A0F1F" stroke-width="1.8"/><line x1="16.0" y1="140.6" x2="202.0" y2="140.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="127.4" y1="16.0" x2="80.8" y2="189.9" stroke="#0A0F1F" stroke-width="1.8"/><text x="107.0" y="158.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="101.2" y="60.3" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="215.5" y="69.3" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d)</text><text x="215.5" y="144.6" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d′)</text></svg><figcaption>Figure 3</figcaption></figure></div>


::: corrige
1. Les angles marqués sont alternes-internes et de même mesure : les droites sont **parallèles**.
2. Les angles marqués sont correspondants, mais $66° \neq 69°$ : les droites ne sont **pas** parallèles.
3. L’angle adjacent à celui de $105°$, à gauche de la sécante et sous $(d)$, mesure $180 - 105 = 75$, soit $75°$. Il est alterne-interne avec l’angle de $75°$ et de même mesure : les droites sont **parallèles**.
:::

#### Exercice Trouver l’erreur
Enzo écrit : « Les angles sont alternes-internes, donc ils ont la même mesure. » Que faut-il ajouter pour que sa phrase soit juste ?

::: corrige
Il manque une condition : ces angles ont la même mesure **si les droites coupées par la sécante sont parallèles**. Sans cette information, on ne peut rien conclure.
:::

#### Exercice Une perpendiculaire
Deux droites $(d)$ et $(d')$ sont toutes les deux perpendiculaires à une droite $(\Delta)$. Démontrer, avec les angles, que $(d)$ et $(d')$ sont parallèles.

::: corrige
La droite $(\Delta)$ est une sécante qui coupe $(d)$ et $(d')$. Elle forme avec elles des angles droits : deux angles correspondants mesurent donc $90°$ chacun. Ils ont la même mesure, donc $(d)$ et $(d')$ sont parallèles.
:::

### Niveau 4 · Raisonner

#### Exercice Dans un triangle
$ABC$ est un triangle. La droite parallèle à $(BC)$ passant par $A$ est tracée. On sait que $\widehat{ABC} = 52°$ et $\widehat{ACB} = 61°$.

<figure class="fig"><svg viewBox="0 0 264 160" width="264" height="160" font-family="Inter"><polygon points="147.1,24.0 45.6,136.0 225.6,136.0" fill="#EEF2FF" stroke="#0A0F1F" stroke-width="1.8" stroke-linejoin="round"/><path d="M45.6 136.0L59.0 121.2A20 20 0 0 1 65.6 136.0Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="76.7" y="126.3" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">52°</text><path d="M225.6 136.0L205.6 136.0A20 20 0 0 1 214.1 119.7Z" fill="#2F5BFF" fill-opacity=".28" stroke="#2F5BFF" stroke-width="1.4"/><text x="195.4" y="124.4" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="600">61°</text><line x1="24.0" y1="24.0" x2="240.0" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><text x="147.1" y="15.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="35.1" y="148.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="236.0" y="148.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text x="14.0" y="21.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text x="250.0" y="21.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text></svg></figure>


1. Calculer $\widehat{DAB}$ et $\widehat{EAC}$.
2. En déduire $\widehat{BAC}$.

::: corrige
1. $\widehat{DAB}$ et $\widehat{ABC}$ sont alternes-internes et $(DE)$ est parallèle à $(BC)$ : $\widehat{DAB} = 52°$. De même, $\widehat{EAC} = \widehat{ACB} = 61°$.
2. L’angle $\widehat{DAE}$ est plat : $\widehat{BAC} = 180 - 52 - 61 = 67$, soit $67°$.
:::

#### Exercice La planche
Une planche $[AB]$ est posée entre deux barres horizontales. Elle forme un angle de $34°$ avec la barre du bas. Quel angle forme-t-elle avec la barre du haut ? Quelle hypothèse utilise-t-on ?

::: corrige
Les deux barres sont horizontales, donc parallèles. La planche est une sécante. Les angles aigus qu’elle forme avec les deux barres sont alternes-internes : elle forme aussi un angle de $34°$ avec la barre du haut.
:::

### Niveau 5 · Comme au contrôle

#### Exercice Bilan {Contrôle}
<figure class="fig"><svg viewBox="0 0 232 181" width="232" height="181" font-family="Inter"><path d="M137.6 58.3L148.8 41.7A20 20 0 0 1 157.6 58.3Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="167.6" y="46.3" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">56°</text><path d="M94.0 122.9L82.8 139.5A20 20 0 0 0 114.0 122.9Z" fill="#2F5BFF" fill-opacity=".28" stroke="#2F5BFF" stroke-width="1.4"/><text x="110.0" y="157.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="600">124°</text><line x1="16.0" y1="58.3" x2="202.0" y2="58.3" stroke="#0A0F1F" stroke-width="1.8"/><line x1="16.0" y1="122.9" x2="202.0" y2="122.9" stroke="#0A0F1F" stroke-width="1.8"/><line x1="166.1" y1="16.0" x2="65.5" y2="165.2" stroke="#0A0F1F" stroke-width="1.8"/><text x="80.0" y="117.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="124.6" y="53.3" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="215.5" y="62.3" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d)</text><text x="215.5" y="126.9" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d′)</text></svg></figure>

1. Combien mesure l’angle situé au-dessus de $(d')$, à droite de la sécante ? Justifier.
2. Démontrer que les droites $(d)$ et $(d')$ sont parallèles.

::: corrige
1. Il forme un angle plat avec l’angle de $124°$ : $180 - 124 = 56$. Il mesure $56°$.
2. Cet angle et l’angle de $56°$ situé au-dessus de $(d)$ sont correspondants et de même mesure. Or, si deux droites coupées par une sécante forment deux angles correspondants de même mesure, alors elles sont parallèles. Donc $(d)$ et $(d')$ sont parallèles.
:::

#### Exercice Deux rues {Contrôle}
Deux rues rectilignes sont coupées par une avenue. La première rue forme un angle de $78°$ avec l’avenue ; du même côté et dans la position correspondante, la seconde forme un angle de $87°$.
1. Les deux rues sont-elles parallèles ?
2. De combien de degrés faudrait-il modifier la direction de la seconde rue pour qu’elles le soient ?

::: corrige
1. Non : les angles correspondants n’ont pas la même mesure ($78° \neq 87°$).
2. $87 - 78 = 9$ : il faudrait la modifier de $9°$.
:::

#### Exercice Défi
Les droites $(d)$ et $(d')$ sont parallèles. Un point $M$ se trouve entre elles. Une ligne brisée part de $A$ sur $(d)$, passe par $M$, et arrive en $B$ sur $(d')$. Elle forme un angle de $40°$ avec $(d)$ et un angle de $25°$ avec $(d')$.

<figure class="fig"><svg viewBox="0 0 299 162" width="299" height="162" font-family="Inter"><path d="M130.4 24.0L110.4 24.0A20 20 0 0 0 115.1 36.9Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="98.5" y="39.6" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">40°</text><path d="M211.9 138.0L184.7 125.3A30 30 0 0 0 181.9 138.0Z" fill="#2F5BFF" fill-opacity=".28" stroke="#2F5BFF" stroke-width="1.4"/><text x="168.9" y="132.5" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="600">25°</text><line x1="24.0" y1="24.0" x2="259.6" y2="24.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="24.0" y1="138.0" x2="259.6" y2="138.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="130.4" y1="24.0" x2="72.2" y2="72.9" stroke="#0A0F1F" stroke-width="1.8"/><line x1="72.2" y1="72.9" x2="211.9" y2="138.0" stroke="#0A0F1F" stroke-width="1.8"/><text x="130.4" y="15.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="59.2" y="77.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">M</text><text x="211.9" y="158.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="274.8" y="28.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d)</text><text x="274.8" y="142.0" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d′)</text></svg></figure>


Calculer l’angle $\widehat{AMB}$. (Indice : tracer la parallèle à $(d)$ passant par $M$.)

::: corrige
On trace la droite $(\Delta)$ parallèle à $(d)$ passant par $M$ ; elle est aussi parallèle à $(d')$. Elle partage $\widehat{AMB}$ en deux angles.
- L’angle du haut est alterne-interne avec celui de $40°$ : il mesure $40°$.
- L’angle du bas est alterne-interne avec celui de $25°$ : il mesure $25°$.

Donc $\widehat{AMB} = 40 + 25 = 65$, soit $65°$.
:::

### Niveau 6 · Entraînement intensif

#### Exercice Deux droites sécantes
Deux droites se coupent. Donner la mesure des trois autres angles :
1. Un des angles mesure 85°.
2. Un des angles mesure 162°.
3. Un des angles mesure 164°.
4. Un des angles mesure 137°.
5. Un des angles mesure 96°.
6. Un des angles mesure 93°.
7. Un des angles mesure 105°.
8. Un des angles mesure 138°.

::: corrige
1. 85° (opposé par le sommet), 95° et 95° (supplémentaires).
2. 162° (opposé par le sommet), 18° et 18° (supplémentaires).
3. 164° (opposé par le sommet), 16° et 16° (supplémentaires).
4. 137° (opposé par le sommet), 43° et 43° (supplémentaires).
5. 96° (opposé par le sommet), 84° et 84° (supplémentaires).
6. 93° (opposé par le sommet), 87° et 87° (supplémentaires).
7. 105° (opposé par le sommet), 75° et 75° (supplémentaires).
8. 138° (opposé par le sommet), 42° et 42° (supplémentaires).
:::

#### Exercice Avec des droites parallèles
Deux droites **parallèles** sont coupées par une sécante. On donne la mesure d’un angle ; calculer celle de l’angle demandé :
1. Un angle mesure $149°$. Son angle correspondant ?
2. Un angle mesure $52°$. L’angle qui lui est opposé par le sommet ?
3. Un angle entre les deux droites mesure $84°$. Son angle alterne-interne ?
4. Un angle mesure $129°$. L’angle qui forme un angle plat avec lui ?
5. Un angle mesure $92°$. L’angle qui forme un angle plat avec son correspondant ?
6. Un angle entre les deux droites mesure $119°$. L’autre angle entre les deux droites, du même côté de la sécante ?

::: corrige
1. $149°$
2. $52°$
3. $84°$
4. $180 - 129 = 51$, soit $51°$
5. Son correspondant mesure $92°$ ; $180 - 92 = 88$, soit $88°$.
6. L’angle alterne-interne à celui de $119°$ mesure $119°$ et forme un angle plat avec l’angle cherché : $180 - 119 = 61$, soit $61°$.
:::

#### Exercice Parallèles coupées par une sécante
Dans chaque cas, les droites $(d)$ et $(d')$ sont parallèles. Calculer l’angle marqué « ? ».

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 232 150" width="186" height="120" font-family="Inter"><path d="M152.9 49.5L137.8 62.6A20 20 0 0 1 132.9 49.5Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="121.0" y="65.4" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">41°</text><path d="M94.0 100.6L109.1 87.5A20 20 0 0 1 114.0 100.6Z" fill="#2F5BFF" fill-opacity=".28" stroke="#2F5BFF" stroke-width="1.4"/><text x="125.8" y="92.7" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="600">?</text><line x1="16.0" y1="49.5" x2="202.0" y2="49.5" stroke="#0A0F1F" stroke-width="1.8"/><line x1="16.0" y1="100.6" x2="202.0" y2="100.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="191.4" y1="16.0" x2="55.5" y2="134.1" stroke="#0A0F1F" stroke-width="1.8"/><text x="107.0" y="118.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="139.9" y="44.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="215.5" y="53.5" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d)</text><text x="215.5" y="104.6" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d′)</text></svg><figcaption>1</figcaption></figure><figure class="fig"><svg viewBox="0 0 232 210" width="186" height="168" font-family="Inter"><path d="M94.0 143.7L96.8 123.9A20 20 0 0 1 114.0 143.7Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="119.7" y="125.4" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">82°</text><path d="M104.9 66.5L107.6 46.7A20 20 0 0 1 124.9 66.5Z" fill="#2F5BFF" fill-opacity=".28" stroke="#2F5BFF" stroke-width="1.4"/><text x="130.5" y="48.2" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="600">?</text><line x1="16.0" y1="66.5" x2="202.0" y2="66.5" stroke="#0A0F1F" stroke-width="1.8"/><line x1="16.0" y1="143.7" x2="202.0" y2="143.7" stroke="#0A0F1F" stroke-width="1.8"/><line x1="112.0" y1="16.0" x2="86.9" y2="194.2" stroke="#0A0F1F" stroke-width="1.8"/><text x="107.0" y="161.7" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="91.9" y="61.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="215.5" y="70.5" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d)</text><text x="215.5" y="147.7" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d′)</text></svg><figcaption>2</figcaption></figure><figure class="fig"><svg viewBox="0 0 232 195" width="186" height="156" font-family="Inter"><path d="M61.0 62.2L69.5 80.3A20 20 0 0 0 81.0 62.2Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="89.7" y="84.5" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">65°</text><path d="M94.0 132.9L85.5 114.8A20 20 0 0 0 74.0 132.9Z" fill="#2F5BFF" fill-opacity=".28" stroke="#2F5BFF" stroke-width="1.4"/><text x="65.3" y="118.6" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="600">?</text><line x1="16.0" y1="62.2" x2="202.0" y2="62.2" stroke="#0A0F1F" stroke-width="1.8"/><line x1="16.0" y1="132.9" x2="202.0" y2="132.9" stroke="#0A0F1F" stroke-width="1.8"/><line x1="39.5" y1="16.0" x2="115.6" y2="179.1" stroke="#0A0F1F" stroke-width="1.8"/><text x="80.0" y="150.9" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="75.0" y="57.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="215.5" y="66.2" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d)</text><text x="215.5" y="136.9" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d′)</text></svg><figcaption>3</figcaption></figure><figure class="fig"><svg viewBox="0 0 232 183" width="186" height="147" font-family="Inter"><path d="M136.5 58.8L147.4 42.0A20 20 0 0 0 116.5 58.8Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="120.3" y="32.9" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">123°</text><path d="M94.0 124.2L104.9 107.4A20 20 0 0 1 114.0 124.2Z" fill="#2F5BFF" fill-opacity=".28" stroke="#2F5BFF" stroke-width="1.4"/><text x="123.9" y="112.0" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="600">?</text><line x1="16.0" y1="58.8" x2="202.0" y2="58.8" stroke="#0A0F1F" stroke-width="1.8"/><line x1="16.0" y1="124.2" x2="202.0" y2="124.2" stroke="#0A0F1F" stroke-width="1.8"/><line x1="164.3" y1="16.0" x2="66.2" y2="167.0" stroke="#0A0F1F" stroke-width="1.8"/><text x="107.0" y="142.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="150.5" y="77.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="215.5" y="62.8" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d)</text><text x="215.5" y="128.2" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d′)</text></svg><figcaption>4</figcaption></figure><figure class="fig"><svg viewBox="0 0 232 199" width="186" height="160" font-family="Inter"><path d="M123.2 63.3L115.7 81.8A20 20 0 0 0 143.2 63.3Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="142.2" y="95.5" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">112°</text><path d="M94.0 135.6L86.5 154.2A20 20 0 0 0 114.0 135.6Z" fill="#2F5BFF" fill-opacity=".28" stroke="#2F5BFF" stroke-width="1.4"/><text x="113.0" y="167.8" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="600">?</text><line x1="16.0" y1="63.3" x2="202.0" y2="63.3" stroke="#0A0F1F" stroke-width="1.8"/><line x1="16.0" y1="135.6" x2="202.0" y2="135.6" stroke="#0A0F1F" stroke-width="1.8"/><line x1="142.3" y1="16.0" x2="74.9" y2="182.9" stroke="#0A0F1F" stroke-width="1.8"/><text x="80.0" y="130.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="110.2" y="58.3" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="215.5" y="67.3" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d)</text><text x="215.5" y="139.6" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d′)</text></svg><figcaption>5</figcaption></figure><figure class="fig"><svg viewBox="0 0 232 210" width="186" height="168" font-family="Inter"><path d="M83.1 66.5L80.4 46.7A20 20 0 0 1 103.1 66.5Z" fill="#FF5A4E" fill-opacity=".28" stroke="#FF5A4E" stroke-width="1.4"/><text x="105.5" y="44.8" fill="#FF5A4E" font-size="12" text-anchor="middle" font-weight="600">98°</text><path d="M94.0 143.7L91.2 123.9A20 20 0 0 0 74.0 143.7Z" fill="#2F5BFF" fill-opacity=".28" stroke="#2F5BFF" stroke-width="1.4"/><text x="68.3" y="125.4" fill="#2F5BFF" font-size="12" text-anchor="middle" font-weight="600">?</text><line x1="16.0" y1="66.5" x2="202.0" y2="66.5" stroke="#0A0F1F" stroke-width="1.8"/><line x1="16.0" y1="143.7" x2="202.0" y2="143.7" stroke="#0A0F1F" stroke-width="1.8"/><line x1="76.0" y1="16.0" x2="101.1" y2="194.2" stroke="#0A0F1F" stroke-width="1.8"/><text x="107.0" y="161.7" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text x="70.1" y="61.5" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text x="215.5" y="70.5" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d)</text><text x="215.5" y="147.7" fill="#0A0F1F" font-size="12.5" text-anchor="middle" font-weight="600">(d′)</text></svg><figcaption>6</figcaption></figure></div>


::: corrige
1. $41°$ (alternes-internes)
2. $82°$ (correspondants)
3. $65°$ (alternes-internes)
4. $180 - 123 = 57$, soit $57°$ (supplémentaire, puis correspondants)
5. $112°$ (correspondants)
6. $180 - 98 = 82$, soit $82°$ (correspondants, puis supplémentaire)
:::

#### Exercice Parallèles ou non ?
On donne, pour deux droites coupées par une sécante, la position et la mesure de deux angles. Les droites sont-elles parallèles ?
1. Alternes-internes : $54°$ et $54°$
2. Correspondants : $91°$ et $89°$
3. Correspondants : $120°$ et $120°$
4. Alternes-internes : $33{,}5°$ et $33°$
5. Entre les deux droites et du même côté de la sécante : $100°$ et $80°$
6. Entre les deux droites et du même côté de la sécante : $70°$ et $70°$

::: corrige
1. Oui.
2. Non.
3. Oui.
4. Non.
5. Oui : l’angle adjacent à celui de $100°$ mesure $80°$ ; il est alterne-interne avec l’autre angle de $80°$.
6. Non : l’angle adjacent au premier mesure $110°$ ; il est alterne-interne avec l’angle de $70°$, et les mesures sont différentes.
:::
