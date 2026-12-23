---
titre: Polynésie 2026, jour 1
niveau: Bac spécialité
matiere: maths
numero: 7
type: sujet
epreuve: bac
objectifs: Probabilités et dénombrement | Vrai ou faux | Suite et valeur approchée | Géométrie dans l’espace
---

<p class="src">Baccalauréat général, épreuve de spécialité mathématiques, session 2026. Sujet recopié d’après la transcription de l’APMEP.</p>

#### Exercice L’école de surf {5 points}
Une école de surf travaille avec des planches en mousse pour les cours débutants, et d’autres en résine pour les cours de perfectionnement. Les planches en mousse représentent $80$ % du stock de l’école.
La gérante observe qu’après chaque saison,

- $75$ % des planches en mousse sont en bon état et réutilisables la saison suivante. Les autres sont recyclées (et donc non réutilisables) ;
- $60$ % des planches en résine sont en bon état, les autres sont soit consolidées, soit recyclées.

Après une saison, on choisit une planche au hasard et on s’intéresse aux évènements suivants :
- $M$ : « La planche est en mousse » ;
- $B$ : « La planche est en bon état » ;
- $R$ : « La planche sera recyclée » ;
- $C$ : « La planche sera consolidée ».

**Partie A**

1. Recopier et compléter sur la copie l’arbre pondéré ci-dessous avec les données de l’énoncé.
   Il sera complété au fur et à mesure de l’exercice.

   <figure class="fig"><svg viewBox="0 0 280 180" width="280" height="180" font-family="Inter"><text x="245.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><text x="245.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><text x="119.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">M</text><text x="245.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><text x="245.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><text x="245.0" y="163.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><text x="119.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">M</text><line x1="119.0" y1="115.0" x2="128.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="81.5" x2="113.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="61.7" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="14.0" y1="81.5" x2="113.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="109.3" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="39.0" x2="239.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="39.0" x2="239.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="124.0" x2="239.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="109.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="124.0" x2="239.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="128.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text><line x1="140.0" y1="124.0" x2="239.0" y2="158.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="147.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">…</text></svg></figure>


2. On sait que $P\left(\overline{M} \cap R\right) = 0{,}05$.
   a. Interpréter cette égalité dans le contexte de l’exercice.
   b. On a choisi une planche en résine. Démontrer que la probabilité que cette planche soit consolidée pour la saison suivante est $0{,}15$.
3. La gérante affirme qu’après une saison, au moins $\dfrac{3}{4}$ des planches sont en bon état. A-t-elle raison ?

**Partie B**
La gérante du club de surf envisage de proposer à certains clients une remise pour la saison suivante.
Pour cela, elle imagine le jeu suivant qui sera proposé à chaque client :
Une urne contient $5$ boules noires et un nombre $n$ de boules rouges.
Les boules sont indiscernables au toucher.
Le client tire simultanément deux boules dans l’urne.
Si les deux boules sont de même couleur, le client gagne une remise, sinon, il perd le jeu et n’obtient pas de remise.

1. Justifier que la probabilité $p$ de gagner une remise est :
   $$p = \dfrac{\dbinom{5}{2} + \dbinom{n}{2}}{\dbinom{n+5}{2}}.$$
2. En déduire que la probabilité $p$ peut s’écrire :
   $$p = \dfrac{20 + n(n-1)}{(n+5)(n+4)}.$$
3. La gérante souhaite s’assurer que la probabilité de gagner est inférieure à $\dfrac{1}{2}$.
   Déterminer pour cela l’ensemble des valeurs possibles du nombre $n$ de boules rouges qu’elle peut mettre dans l’urne.

::: corrige
**Partie A**

1. Les branches qui ne sont pas données se complètent au fur et à mesure (questions 2 et 3) :

<figure class="fig"><svg viewBox="0 0 280 180" width="280" height="180" font-family="Inter"><text x="245.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><text x="245.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><text x="119.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">M</text><text x="245.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><text x="245.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">R</text><text x="245.0" y="163.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">C</text><text x="119.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">M</text><line x1="119.0" y1="115.0" x2="128.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="14.0" y1="81.5" x2="113.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="61.7" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,8</text><line x1="14.0" y1="81.5" x2="113.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="109.3" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,2</text><line x1="140.0" y1="39.0" x2="239.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,75</text><line x1="140.0" y1="39.0" x2="239.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,25</text><line x1="140.0" y1="124.0" x2="239.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="109.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,6</text><line x1="140.0" y1="124.0" x2="239.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="128.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,25</text><line x1="140.0" y1="124.0" x2="239.0" y2="158.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="147.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,15</text></svg></figure>


2. a. La probabilité que la planche choisie soit en résine et soit recyclée est $0{,}05$.
   b. $P_{\overline{M}}(R) = \dfrac{P(\overline{M} \cap R)}{P(\overline{M})} = \dfrac{0{,}05}{0{,}2} = 0{,}25$. Une planche en résine est en bon état, recyclée ou consolidée, donc :
      $P_{\overline{M}}(C) = 1 - 0{,}6 - 0{,}25 = 0{,}15$
3. D’après la formule des probabilités totales, $P(B) = 0{,}8 \times 0{,}75 + 0{,}2 \times 0{,}6 = 0{,}6 + 0{,}12 = 0{,}72$.
   $0{,}72 < 0{,}75$ : la gérante a tort.

**Partie B**

1. Il y a $n + 5$ boules, donc $\dbinom{n + 5}{2}$ tirages équiprobables de deux boules.

   Le client gagne s’il tire deux boules noires ($\dbinom{5}{2}$ tirages) ou deux boules rouges ($\dbinom{n}{2}$ tirages).
   Ces deux cas sont incompatibles, donc $p = \dfrac{\dbinom{5}{2} + \dbinom{n}{2}}{\dbinom{n + 5}{2}}$.
2. $\dbinom{5}{2} = 10$, $\dbinom{n}{2} = \dfrac{n(n - 1)}{2}$ et $\dbinom{n + 5}{2} = \dfrac{(n + 5)(n + 4)}{2}$.
   En multipliant le numérateur et le dénominateur par $2$, on obtient $p = \dfrac{20 + n(n - 1)}{(n + 5)(n + 4)}$.
3. $(n + 5)(n + 4) > 0$, donc :
   $p < \dfrac{1}{2} \iff 2\big(20 + n(n - 1)\big) < (n + 5)(n + 4)$

   $\iff 40 + 2n^2 - 2n < n^2 + 9n + 20 \iff n^2 - 11n + 20 < 0$

   $\Delta = 121 - 80 = 41$. Les racines sont $\dfrac{11 - \sqrt{41}}{2} \approx 2{,}3$ et $\dfrac{11 + \sqrt{41}}{2} \approx 8{,}7$. Le trinôme est strictement négatif entre ses racines.
   Elle peut mettre $3$, $4$, $5$, $6$, $7$ ou $8$ boules rouges.

*À revoir : chapitre 10 (combinatoire), chapitre 11 (probabilités).*
:::

#### Exercice Vrai ou faux {5 points}
Pour chacune des affirmations suivantes, indiquer si elle est vraie ou fausse.
Chaque réponse doit être justifiée. Une réponse non justifiée ne rapporte aucun point.
Dans cet exercice, les questions sont indépendantes les unes des autres.

1. Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = (x + 1)\mathrm{e}^{-x}$.
   **Affirmation 1 :** La limite de la fonction $f$ en $+\infty$ est $+\infty$.
2. On considère la fonction $g$ définie sur $\mathbb{R}$ par $g(x) = x\mathrm{e}^x$.
   **Affirmation 2 :** La fonction $g$ est convexe sur l’intervalle $[-2 \,;\, +\infty[$.
3. **Affirmation 3 :** Une intégration par parties permet d’obtenir :
   $$\int_{0}^{\pi} x\sin x\,\mathrm{d}x = -\pi.$$
4. On considère l’équation différentielle $(E)$ : $y' = 2y - 5$ et la fonction $h$ définie sur $\mathbb{R}$ par
   $h(x) = -\dfrac{3}{2}\mathrm{e}^{2x} + \dfrac{5}{2}$.
   **Affirmation 4 :** La fonction $h$ est la solution de $(E)$ qui vaut $1$ en $0$.
5. On considère la fonction `mystere` définie ci-dessous en Python :

   ```
   def mystere(n):
       f = 1
       for k in range(1, n + 1):
           f = f * k
       return f
   ```

   **Affirmation 5 :** Le nombre renvoyé lors de l’exécution de `mystere(5)` est $120$.

::: corrige
1. **Affirmation 1 : fausse.** $f(x) = \dfrac{x}{\mathrm{e}^x} + \dfrac{1}{\mathrm{e}^x}$. Par croissances comparées, $\lim\limits_{x \to +\infty} \dfrac{x}{\mathrm{e}^x} = 0$. Donc $\lim\limits_{x \to +\infty} f(x) = 0$.
2. **Affirmation 2 : vraie.** $g'(x) = \mathrm{e}^x + x\mathrm{e}^x = (x + 1)\mathrm{e}^x$ et $g''(x) = \mathrm{e}^x + (x + 1)\mathrm{e}^x = (x + 2)\mathrm{e}^x$.
   Pour $x \geqslant -2$, $g''(x) \geqslant 0$ : $g$ est convexe sur $[-2 \,;\, +\infty[$.
3. **Affirmation 3 : fausse.** On pose $u(x) = x$ et $v'(x) = \sin x$. Alors $u'(x) = 1$ et $v(x) = -\cos x$.
   $$\int_0^{\pi} x\sin x\,\mathrm{d}x = \big[-x\cos x\big]_0^{\pi} + \int_0^{\pi} \cos x\,\mathrm{d}x = \pi + \big[\sin x\big]_0^{\pi} = \pi$$
4. **Affirmation 4 : vraie.** $h'(x) = -3\mathrm{e}^{2x}$ et $2h(x) - 5 = -3\mathrm{e}^{2x} + 5 - 5 = -3\mathrm{e}^{2x}$ : $h$ est solution de $(E)$.
   De plus, $h(0) = -\dfrac{3}{2} + \dfrac{5}{2} = 1$.
5. **Affirmation 5 : vraie.** `f` prend les valeurs $1$, puis $1 \times 1 = 1$, $1 \times 2 = 2$, $2 \times 3 = 6$, $6 \times 4 = 24$ et $24 \times 5 = 120$. La fonction renvoie $120$ : c’est $5!$.

*À revoir : chapitre 3 (limites de fonctions), chapitre 5 (convexité), chapitre 8 (équations différentielles), chapitre 9 (intégration par parties).*
:::

#### Exercice Une suite avec un logarithme {5 points}
On considère la fonction $f$ définie sur $[0 \,;\, +\infty[$ par :
$$f(x) = \ln(3x^2 + 1)$$
On admet que la fonction $f$ est croissante sur $[0 \,;\, +\infty[$.
**Partie A**
On considère la suite $(u_n)$ définie par :
$$u_0 = 2 \quad \text{et pour tout entier } n \geqslant 0,\quad u_{n+1} = \ln \left(3u_n^2 + 1\right).$$

1. Calculer $u_1$.
2. La suite $(u_n)$ est représentée ci-dessous. Émettre des conjectures sur le sens de variation et la convergence de la suite $(u_n)$.

   <figure class="fig"><svg viewBox="0 0 524 220" width="524" height="220" font-family="Inter"><line x1="38.0" y1="12.0" x2="38.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="74.0" y1="12.0" x2="74.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="110.0" y1="12.0" x2="110.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="146.0" y1="12.0" x2="146.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="182.0" y1="12.0" x2="182.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="218.0" y1="12.0" x2="218.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="254.0" y1="12.0" x2="254.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="290.0" y1="12.0" x2="290.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="326.0" y1="12.0" x2="326.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="362.0" y1="12.0" x2="362.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="398.0" y1="12.0" x2="398.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="434.0" y1="12.0" x2="434.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="470.0" y1="12.0" x2="470.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="506.0" y1="12.0" x2="506.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="196.0" x2="506.0" y2="196.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="150.0" x2="506.0" y2="150.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="104.0" x2="506.0" y2="104.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="58.0" x2="506.0" y2="58.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="506.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="196.0" x2="515.0" y2="196.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="196.0" x2="38.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M510.0 192.0L516.0 196.0L510.0 200.0M34.0 8.0L38.0 2.0L42.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="210.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="74.0" y="210.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="110.0" y="210.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="146.0" y="210.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="182.0" y="210.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="218.0" y="210.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="254.0" y="210.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="290.0" y="210.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">7</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="326.0" y="210.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">8</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="362.0" y="210.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">9</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="398.0" y="210.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">10</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="434.0" y="210.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">11</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="470.0" y="210.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">12</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="506.0" y="210.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">13</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="154.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="108.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="62.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="495.2" y="181.6" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">n</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="59.6" y="27.5" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">uₙ</text><circle cx="38.0" cy="104.0" r="3.6" fill="#FF5A4E"/><circle cx="74.0" cy="78.0" r="3.6" fill="#FF5A4E"/><circle cx="110.0" cy="56.5" r="3.6" fill="#FF5A4E"/><circle cx="146.0" cy="41.8" r="3.6" fill="#FF5A4E"/><circle cx="182.0" cy="32.8" r="3.6" fill="#FF5A4E"/><circle cx="218.0" cy="27.8" r="3.6" fill="#FF5A4E"/><circle cx="254.0" cy="25.0" r="3.6" fill="#FF5A4E"/><circle cx="290.0" cy="23.6" r="3.6" fill="#FF5A4E"/><circle cx="326.0" cy="22.8" r="3.6" fill="#FF5A4E"/><circle cx="362.0" cy="22.4" r="3.6" fill="#FF5A4E"/><circle cx="398.0" cy="22.2" r="3.6" fill="#FF5A4E"/><circle cx="434.0" cy="22.1" r="3.6" fill="#FF5A4E"/><circle cx="470.0" cy="22.1" r="3.6" fill="#FF5A4E"/><circle cx="506.0" cy="22.0" r="3.6" fill="#FF5A4E"/></svg></figure>


3. Démontrer par récurrence que pour tout entier naturel $n$ :
   $$2 \leqslant u_n \leqslant u_{n+1} \leqslant 4.$$
4. En déduire que la suite $(u_n)$ est convergente.

**Partie B**
On note $\ell$ la limite de la suite $(u_n)$.
Le but de cette partie est de trouver une valeur approchée de la limite $\ell$.
On considère la fonction $g$ définie et dérivable sur $[0 \,;\, +\infty[$ par :
$$g(x) = \ln(3x^2+1) - x.$$

1. On note $g'$ la fonction dérivée de la fonction $g$.
   Démontrer que pour tout réel $x \in [0 \,;\, +\infty[$,
   $$g'(x) = \dfrac{-3x^2 + 6x - 1}{3x^2 + 1}.$$
2. Démontrer que la fonction $g$ est strictement décroissante sur $[2 \,;\, 4]$.
3. Démontrer que l’équation $g(x) = 0$ admet une unique solution $\alpha$ sur $[2 \,;\, 4]$ et en donner une valeur approchée à $10^{-2}$ près.
4. Justifier que $\ell = \alpha$.

::: corrige
**Partie A**

1. $u_1 = \ln(3 \times 2^2 + 1) = \ln 13 \approx 2{,}56$
2. La suite semble croissante et semble converger vers un réel proche de $3{,}8$.
3. Pour tout entier naturel $n$, on note $P(n)$ la propriété « $2 \leqslant u_n \leqslant u_{n+1} \leqslant 4$ ».
   **Initialisation.** $u_0 = 2$ et $u_1 = \ln 13 \approx 2{,}56$, donc $2 \leqslant u_0 \leqslant u_1 \leqslant 4$ : $P(0)$ est vraie.
   **Hérédité.** On suppose que $2 \leqslant u_n \leqslant u_{n+1} \leqslant 4$ pour un entier naturel $n$. $f$ est croissante sur $[0 \,;\, +\infty[$, donc $f(2) \leqslant f(u_n) \leqslant f(u_{n+1}) \leqslant f(4)$.
   Or $f(2) = \ln 13 \geqslant 2$ et $f(4) = \ln 49 \approx 3{,}89 \leqslant 4$. Donc $2 \leqslant u_{n+1} \leqslant u_{n+2} \leqslant 4$ : $P(n + 1)$ est vraie.
   **Conclusion.** Pour tout entier naturel $n$, $2 \leqslant u_n \leqslant u_{n+1} \leqslant 4$.
4. $(u_n)$ est croissante et majorée par $4$, donc elle est convergente.

**Partie B**

1. $g'(x) = \dfrac{6x}{3x^2 + 1} - 1 = \dfrac{6x - (3x^2 + 1)}{3x^2 + 1} = \dfrac{-3x^2 + 6x - 1}{3x^2 + 1}$
2. $3x^2 + 1 > 0$ : $g'(x)$ est du signe de $-3x^2 + 6x - 1$. $\Delta = 36 - 12 = 24$.

   Les racines sont $1 - \dfrac{\sqrt{6}}{3} \approx 0{,}18$ et $1 + \dfrac{\sqrt{6}}{3} \approx 1{,}82$.

   Au-delà de la plus grande racine, le trinôme est strictement négatif. Donc $g'(x) < 0$ sur $[2 \,;\, 4]$ : $g$ y est strictement décroissante.
3. Sur $[2 \,;\, 4]$, $g$ est continue et strictement décroissante. $g(2) = \ln 13 - 2 \approx 0{,}56 > 0$ et $g(4) = \ln 49 - 4 \approx -0{,}11 < 0$.
   D’après le théorème des valeurs intermédiaires, l’équation $g(x) = 0$ admet une unique solution $\alpha$ sur $[2 \,;\, 4]$. À la calculatrice, $\alpha \approx 3{,}78$.
4. Pour tout $n$, $2 \leqslant u_n \leqslant 4$, donc $2 \leqslant \ell \leqslant 4$. $f$ est continue et $u_{n+1} = f(u_n)$, donc $\ell = f(\ell)$, c’est-à-dire $g(\ell) = 0$.
   Or $\alpha$ est la seule solution de cette équation sur $[2 \,;\, 4]$ : $\ell = \alpha$.

*À revoir : chapitre 1 (récurrence), chapitre 2 (limites de suites), chapitre 4 (continuité), chapitre 6 (logarithme).*
:::

#### Exercice Volume d’un tétraèdre {5 points}
L’espace est muni d’un repère orthonormé $(O \,;\, \vec{\imath},\vec{\jmath},\vec{k})$.
On considère les points $A(1 \,;\, 2 \,;\, -1)$, $B(0 \,;\, 3 \,;\, 2)$, $C(-2 \,;\, 4 \,;\, 0)$ et $D(8 \,;\, 2 \,;\, -11)$.

1. a. Démontrer que les points $A$, $B$ et $C$ définissent un plan.
   b. Démontrer que le vecteur $\vec{n}\begin{pmatrix}5\\8\\-1\end{pmatrix}$ est un vecteur normal au plan $(ABC)$.
   c. En déduire qu’une équation cartésienne du plan $(ABC)$ est $5x+ 8y - z - 22 = 0$.
   d. Vérifier que le point $D$ n’appartient pas au plan $(ABC)$.
2. a. On considère la droite $\Delta$, orthogonale au plan $(ABC)$ et passant par $D$.
      Justifier qu’une représentation paramétrique de la droite $\Delta$ est :
      $$\begin{cases} x = 8+ 5t\\ y = 2+ 8t\\ z = -11- t \end{cases}, \quad \text{ avec } t \in \mathbb{R}.$$
   b. On appelle $E$ le point d’intersection de la droite $\Delta$ et du plan $(ABC)$.
      Démontrer que le point $E$ a pour coordonnées $\left(\dfrac{11}{2} \,;\, -2 \,;\, -\dfrac{21}{2}\right)$.
   c. En déduire la valeur exacte de la longueur $DE$, distance du point $D$ au plan $(ABC)$.
3. On note $H$ le point de coordonnées $\left(-\dfrac{2}{3} \,;\, \dfrac{10}{3} \,;\, \dfrac{4}{3}\right)$.
   On admet qu’une représentation paramétrique de la droite $(BC)$ est :
   $$\begin{cases} x = -2k\\ y = 3+k\\ z = 2-2k \end{cases}, \quad \text{avec } k \in \mathbb{R}.$$
   Avec un logiciel de calcul formel, on obtient les résultats suivants :

   ```
   Entrée 1 : (-2/3-1)*(-2) + (10/3-2)*1 + (4/3-(-1))*(-2)
   Sortie 1 : 0

   Entrée 2 : RésoudreSystème(-2k=-2/3, 3+k=10/3, 2-2k=4/3)
   Sortie 2 : k = 1/3

   Entrée 3 : RacineCarrée((-2/3-1)^2 + (10/3-2)^2 + (4/3+1)^2)
   Sortie 3 : RacineCarrée(10)

   Entrée 4 : RacineCarrée((-2-0)^2 + (4-3)^2 + (0-2)^2)
   Sortie 4 : 3
   ```

   a. En utilisant les deux premiers résultats obtenus avec la feuille de calculs ci-dessus, justifier que le point $H$ est le projeté orthogonal du point $A$ sur la droite $(BC)$.
   b. En exploitant les autres résultats obtenus avec la feuille de calculs ci-dessus, déterminer le volume du tétraèdre $ABCD$.
      On rappelle que le volume $\mathcal{V}$ d’un tétraèdre est donné par $\mathcal{V} = \dfrac{1}{3}\times\mathcal{B}\times h$, où $\mathcal{B}$ est l’aire d’une base du tétraèdre et $h$ la hauteur relative à cette base.

::: corrige
1. a. $\overrightarrow{AB}\begin{pmatrix} -1 \\ 1 \\ 3 \end{pmatrix}$ et $\overrightarrow{AC}\begin{pmatrix} -3 \\ 2 \\ 1 \end{pmatrix}$. $\dfrac{-3}{-1} = 3$ et $\dfrac{2}{1} = 2$ : les coordonnées ne sont pas proportionnelles, donc les vecteurs ne sont pas colinéaires.
      $A$, $B$ et $C$ ne sont pas alignés : ils définissent un plan.
   b. $\vec{n} \cdot \overrightarrow{AB} = -5 + 8 - 3 = 0$ et $\vec{n} \cdot \overrightarrow{AC} = -15 + 16 - 1 = 0$.
      $\vec{n}$ est orthogonal à deux vecteurs non colinéaires du plan $(ABC)$ : il est normal à ce plan.
   c. Une équation est de la forme $5x + 8y - z + d = 0$. Avec $A(1 \,;\, 2 \,;\, -1)$, $5 + 16 + 1 + d = 0$, donc $d = -22$. Une équation est $5x + 8y - z - 22 = 0$.
   d. $5 \times 8 + 8 \times 2 - (-11) - 22 = 45 \neq 0$ : $D$ n’appartient pas au plan $(ABC)$.
2. a. $\Delta$ est orthogonale à $(ABC)$ : elle est dirigée par $\vec{n}\begin{pmatrix} 5 \\ 8 \\ -1 \end{pmatrix}$. Elle passe par $D(8 \,;\, 2 \,;\, -11)$.
      On obtient bien $x = 8 + 5t$, $y = 2 + 8t$ et $z = -11 - t$, avec $t \in \mathbb{R}$.
   b. On remplace dans l’équation du plan : $5(8 + 5t) + 8(2 + 8t) - (-11 - t) - 22 = 0$, soit $90t + 45 = 0$ et $t = -\dfrac{1}{2}$.
      $x = 8 - \dfrac{5}{2} = \dfrac{11}{2}$, $y = 2 - 4 = -2$ et $z = -11 + \dfrac{1}{2} = -\dfrac{21}{2}$ : on a bien $E\left(\dfrac{11}{2} \,;\, -2 \,;\, -\dfrac{21}{2}\right)$.
   c. $\overrightarrow{DE} = -\dfrac{1}{2}\vec{n}$, donc $DE = \dfrac{1}{2}\sqrt{25 + 64 + 1} = \dfrac{\sqrt{90}}{2} = \dfrac{3\sqrt{10}}{2}$.
3. a. Le premier résultat est le produit scalaire $\overrightarrow{AH} \cdot \overrightarrow{BC}$, car $\overrightarrow{BC}\begin{pmatrix} -2 \\ 1 \\ -2 \end{pmatrix}$. Il est nul : $(AH)$ et $(BC)$ sont orthogonales.
      Le deuxième résultat montre que, pour $k = \dfrac{1}{3}$, on obtient les coordonnées de $H$ : $H$ appartient à $(BC)$.
      $H$ est donc le projeté orthogonal de $A$ sur $(BC)$.
   b. Les deux autres résultats donnent $AH = \sqrt{10}$ et $BC = 3$. L’aire du triangle $ABC$ est $\dfrac{BC \times AH}{2} = \dfrac{3\sqrt{10}}{2}$.
      La hauteur issue de $D$ est $DE = \dfrac{3\sqrt{10}}{2}$. Donc $\mathcal{V} = \dfrac{1}{3} \times \dfrac{3\sqrt{10}}{2} \times \dfrac{3\sqrt{10}}{2} = \dfrac{90}{12} = 7{,}5$.

*À revoir : chapitre 15 (orthogonalité et distances), chapitre 16 (représentations paramétriques et équations cartésiennes).*
:::

