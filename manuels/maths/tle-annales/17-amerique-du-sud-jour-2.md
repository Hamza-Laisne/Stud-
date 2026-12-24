---
titre: Amérique du Sud 2026, jour 2
niveau: Bac spécialité
matiere: maths
numero: 17
type: sujet
epreuve: bac
objectifs: Dénombrement et loi binomiale | Suites et logarithme | Exponentielle et intégrale | Questionnaire à choix multiples
---

<p class="src">Baccalauréat général, épreuve de spécialité mathématiques, session 2026. Sujet recopié d’après la transcription de l’APMEP.</p>

#### Exercice Un nombre à deux chiffres {5 points}
Un sac opaque contient dix boules indiscernables au toucher et numérotées de $0$ à $9$.
Une partie d’un jeu consiste à tirer deux boules dans ce sac, successivement et sans remise, pour former un nombre à deux chiffres dont le premier chiffre est le numéro de la première boule tirée et le deuxième chiffre est le numéro de la deuxième boule tirée.
Par exemple si l’on tire successivement la boule $6$ puis la boule $2$ le nombre formé est $62$.
**Partie A**

1. Justifier que l’on peut former $90$ nombres différents à l’aide de ce processus.
2. Pour gagner à ce jeu il faut réaliser l’évènement $S$ : « le nombre à deux chiffres ainsi formé contient deux chiffres tous deux inférieurs ou égaux à $5$ ».
   a. Combien de nombres gagnants sont possibles à l’issue de ce jeu ? Justifier.
   b. On note $P(S)$ la probabilité de l’évènement $S$.
      Montrer que $P(S) = \dfrac13$.
3. Parmi tous les nombres à deux chiffres que l’on peut former en jouant à ce jeu, combien ont au moins un de leurs deux chiffres supérieur ou égal à $8$ ?

**Partie B**
Un joueur joue successivement $5$ parties de ce jeu, en remettant entre chaque partie les deux boules tirées dans le sac.
On note alors $X$ la variable aléatoire égale au nombre de parties gagnées par ce joueur, c’est-à-dire le nombre de fois où il réalise l’évènement $S$.
On rappelle que $P(S) = \dfrac13$.

1. On admet que la variable aléatoire $X$ suit une loi binomiale.
   Préciser les paramètres de cette loi.
2. Déterminer, à $10^{-3}$ près, la probabilité que ce joueur gagne exactement deux parties.
3. Déterminer l’espérance de $X$ et interpréter le résultat dans le contexte de l’exercice.
4. Soit $n$ un entier naturel non nul.
   On considère ici que le joueur joue $n$ parties de ce jeu, en remettant entre chaque partie les deux boules tirées dans le sac, et on note $Y$ la variable aléatoire égale au nombre de parties gagnées par ce joueur.
   a. Montrer que $P(Y \geqslant 1) = 1 - \left(\dfrac23\right)^n$.
   b. Combien de parties ce joueur doit-il jouer au minimum pour que la probabilité qu’il en gagne au moins une soit supérieure ou égale à $0{,}99$ ?

**Partie C**
*Cette partie est indépendante des parties A et B.*
On note $Z$ la variable aléatoire qui à une partie de ce jeu associe le nombre à deux chiffres obtenu après une partie.
Dans la suite on admet que : $E(Z) = 49{,}5$ et $V(Z) = 815$.

1. En utilisant l’inégalité de Bienaymé-Tchebychev montrer que l’on a :
   $$P(|Z - 49{,}5| \geqslant 40) \leqslant 0{,}51$$
2. En déduire que le nombre à deux chiffres obtenu à ce jeu a au moins $49$ % de chances d’être compris entre $10$ et $89$.

::: corrige
**Partie A**

1. Il y a $10$ choix pour la première boule, puis $9$ pour la seconde, car le tirage est sans remise : $10 \times 9 = 90$ nombres.
2. a. Les chiffres inférieurs ou égaux à $5$ sont $0$, $1$, $2$, $3$, $4$ et $5$. Il y a $6$ choix pour le premier chiffre, puis $5$ pour le second : $6 \times 5 = 30$ nombres gagnants.
   b. Les $90$ nombres sont équiprobables, donc $P(S) = \dfrac{30}{90} = \dfrac{1}{3}$.
3. On compte les nombres dont les deux chiffres sont inférieurs ou égaux à $7$ : $8 \times 7 = 56$. Les autres ont au moins un chiffre supérieur ou égal à $8$ : il y en a $90 - 56 = 34$.

**Partie B**

1. $X$ suit la loi binomiale de paramètres $n = 5$ et $p = \dfrac{1}{3}$.
2. $P(X = 2) = \dbinom{5}{2} \times \left(\dfrac{1}{3}\right)^2 \times \left(\dfrac{2}{3}\right)^3 = 10 \times \dfrac{8}{243} = \dfrac{80}{243} \approx 0{,}329$
3. $E(X) = 5 \times \dfrac{1}{3} = \dfrac{5}{3} \approx 1{,}67$. Sur un grand nombre de séries de $5$ parties, le joueur gagne en moyenne environ $1{,}67$ partie par série.
4. a. $Y$ suit la loi binomiale de paramètres $n$ et $\dfrac{1}{3}$, donc $P(Y \geqslant 1) = 1 - P(Y = 0) = 1 - \left(\dfrac{2}{3}\right)^n$.
   b. $1 - \left(\dfrac{2}{3}\right)^n \geqslant 0{,}99 \iff \left(\dfrac{2}{3}\right)^n \leqslant 0{,}01 \iff n \geqslant \dfrac{\ln 0{,}01}{\ln \frac{2}{3}}$, car $\ln \dfrac{2}{3} < 0$.
      Or $\dfrac{\ln 0{,}01}{\ln \frac{2}{3}} \approx 11{,}4$ : le joueur doit jouer au moins $12$ parties.

**Partie C**

1. D’après l’inégalité de Bienaymé-Tchebychev, $P(|Z - 49{,}5| \geqslant 40) \leqslant \dfrac{815}{40^2} = 0{,}509375 \leqslant 0{,}51$.
2. L’évènement contraire est $|Z - 49{,}5| < 40$, soit $9{,}5 < Z < 89{,}5$. Comme $Z$ est un nombre entier, cela signifie que $Z$ est compris entre $10$ et $89$.
   Donc $P(10 \leqslant Z \leqslant 89) \geqslant 1 - 0{,}51 = 0{,}49$ : il y a au moins $49$ % de chances que le nombre soit compris entre $10$ et $89$.

*À revoir : chapitre 10 (combinatoire), chapitre 11 (loi binomiale), chapitre 13 (concentration).*
:::

#### Exercice Une suite, deux cas {5 points}
Le but de cet exercice est d’étudier la suite $(u_n)$ définie par son premier terme $u_0 = 0$ et, pour tout entier naturel $n$, par :
$$u_{n+1} = \ln \left(3 + \mathrm{e}^{u_n}\right) - a$$
où $a$ est un entier.
Dans la partie A on étudiera le cas $a = 0$ et dans la partie B le cas $a = 1$.
On admet que la suite $(u_n)$ ainsi construite est bien définie.
**Partie A : cas $a = 0$**
Dans cette partie, la suite $(u_n)$ est définie par $u_0 = 0$ et pour tout entier naturel $n$, par :
$$u_{n+1} = \ln \left(3 + \mathrm{e}^{u_n}\right)$$

1. Soit $(v_n)$ la suite définie pour tout entier naturel $n$ par : $v_n = \mathrm{e}^{u_n}$.
   a. Déterminer la valeur de $v_0$.
   b. Montrer que la suite $(v_n)$ est une suite arithmétique de raison $3$.
   c. En déduire l’expression de $v_n$ en fonction de $n$, pour tout entier naturel $n$.
2. a. Montrer que, pour tout entier naturel $n$, on a :
      $$u_n = \ln(1 + 3n)$$
   b. Déterminer la limite de la suite $(u_n)$.

**Partie B : cas $a = 1$**
La suite $(u_n)$ est ici définie par $u_0 = 0$ et, pour tout entier naturel $n$, par :
$$u_{n+1} = \ln \left(3 + \mathrm{e}^{u_n}\right) - 1$$

1. Calculer $u_1$ et montrer que $u_2 = \ln \left(3 + \dfrac{4}{\mathrm{e}}\right) - 1$.

On considère la fonction $f$ définie et dérivable sur l’intervalle $[0 \,;\, 1]$ par :
$$f(x) = \ln \left(3 + \mathrm{e}^x\right) - 1.$$
On admet que la fonction $f$ est strictement croissante sur l’intervalle $[0 \,;\, 1]$.
*Dans la suite de l’exercice on remarquera que pour tout entier naturel $n$, on a :* $u_{n+1} = f\left(u_n\right)$.

2. Montrer par récurrence que pour tout entier naturel $n$ on a :
   $$0 \leqslant u_n \leqslant u_{n+1} \leqslant 1.$$
3. Justifier que la suite $(u_n)$ est convergente.
4. On note $\ell$ la limite de la suite $(u_n)$ et on admet que $\ell$ vérifie l’égalité $f(\ell) = \ell$.
   Montrer que $\ell = \ln \left(\dfrac{3}{\mathrm{e}- 1}\right)$.
5. Le script en langage Python ci-dessous est le script d’une fonction `seuil` qui prend en entrée un nombre réel $d$ strictement positif et qui renvoie en sortie le premier indice $n$ tel que :
   $$u_n \geqslant \ell - d$$

   ```
   1  from math import *
   2  def seuil(d):
   3      N = 0
   4      U = 0
   5      L = log(3/(exp(1) - 1))
   6      ...
   7          U = log(3 + exp(U)) - 1
   8          N = N + 1
   9      return N
   ```

   *On rappelle que depuis la bibliothèque math en langage Python la fonction $\ln$ est notée `log`.*

   Parmi les quatre propositions ci-dessous, dire, sans justification, laquelle doit être choisie à la ligne $6$ du script afin que la fonction `seuil` retourne le résultat attendu.
   - Proposition 1 : `while U <= L + d:`
   - Proposition 2 : `while U > L + d:`
   - Proposition 3 : `while U < L - d:`
   - Proposition 4 : `while U >= L - d:`

::: corrige
**Partie A**

1. a. $v_0 = \mathrm{e}^{u_0} = \mathrm{e}^0 = 1$
   b. $v_{n+1} = \mathrm{e}^{u_{n+1}} = \mathrm{e}^{\ln(3 + \mathrm{e}^{u_n})} = 3 + \mathrm{e}^{u_n} = v_n + 3$ : la suite $(v_n)$ est arithmétique de raison $3$.
   c. $v_n = 1 + 3n$
2. a. $v_n = \mathrm{e}^{u_n}$, donc $u_n = \ln(v_n) = \ln(1 + 3n)$.
   b. $1 + 3n$ tend vers $+\infty$ et $\lim\limits_{x \to +\infty} \ln(x) = +\infty$, donc $\lim\limits_{n \to +\infty} u_n = +\infty$.

**Partie B**

1. $u_1 = \ln(3 + \mathrm{e}^0) - 1 = \ln(4) - 1$
   $\mathrm{e}^{u_1} = \mathrm{e}^{\ln(4) - 1} = \dfrac{4}{\mathrm{e}}$, donc $u_2 = \ln\left(3 + \dfrac{4}{\mathrm{e}}\right) - 1$.
2. On note $P(n)$ la propriété « $0 \leqslant u_n \leqslant u_{n+1} \leqslant 1$ ».
   **Initialisation.** $u_0 = 0$ et $u_1 = \ln(4) - 1 \approx 0{,}39$, donc $0 \leqslant u_0 \leqslant u_1 \leqslant 1$ : $P(0)$ est vraie.
   **Hérédité.** On suppose que $0 \leqslant u_n \leqslant u_{n+1} \leqslant 1$ pour un entier naturel $n$. $f$ est croissante sur $[0 \,;\, 1]$, donc $f(0) \leqslant f(u_n) \leqslant f(u_{n+1}) \leqslant f(1)$.
   Or $f(0) \approx 0{,}39 \geqslant 0$ et $f(1) = \ln(3 + \mathrm{e}) - 1 \approx 0{,}74 \leqslant 1$. Donc $0 \leqslant u_{n+1} \leqslant u_{n+2} \leqslant 1$ : $P(n + 1)$ est vraie.
   **Conclusion.** Pour tout entier naturel $n$, $0 \leqslant u_n \leqslant u_{n+1} \leqslant 1$.
3. $(u_n)$ est croissante et majorée par $1$, donc elle est convergente.
4. $f(\ell) = \ell \iff \ln\left(3 + \mathrm{e}^{\ell}\right) = \ell + 1 \iff 3 + \mathrm{e}^{\ell} = \mathrm{e} \times \mathrm{e}^{\ell} \iff \mathrm{e}^{\ell}(\mathrm{e} - 1) = 3 \iff \mathrm{e}^{\ell} = \dfrac{3}{\mathrm{e} - 1}$
   Donc $\ell = \ln\left(\dfrac{3}{\mathrm{e} - 1}\right)$.
5. **Proposition 3.** *Pour comprendre :* on continue tant que le but $u_n \geqslant \ell - d$ n’est pas atteint, donc tant que `U < L - d`.

*À revoir : chapitre 1 (récurrence), chapitre 2 (limites de suites), chapitre 6 (logarithme).*
:::

#### Exercice Une espèce menacée {5 points}
L’objectif de cet exercice est d’étudier l’évolution du nombre d’individus d’une espèce menacée présente dans un espace naturel.
Dans la partie A de cet exercice, nous étudierons une fonction $f$ puis, dans la partie B, nous étudierons l’évolution de cette espèce modélisée par cette fonction $f$.
Considérons la fonction $f$ définie sur l’intervalle $[0 \,;\, +\infty[$ par :
$$f(t) = \dfrac{800}{1 + 7\mathrm{e}^{-0{,}3t}}$$
On admet que cette fonction $f$ est dérivable sur l’intervalle $[0 \,;\, +\infty[$ et on note $f'$ sa fonction dérivée.
**Partie A**

1. Déterminer $\lim\limits_{t \to + \infty} f(t)$.
2. a. Montrer que, pour tout réel $t$ de l’intervalle $[0 \,;\, +\infty[$, on a :
      $$f'(t) = \dfrac{1\,680\mathrm{e}^{-0{,}3t}}{\left(1 + 7\mathrm{e}^{-0{,}3t} \right)^2}$$
   b. Déduire les variations de la fonction $f$ sur l’intervalle $[0 \,;\, +\infty[$.
3. Montrer que l’ensemble des solutions positives de l’inéquation $f(t) > 500$ est l’intervalle :
   $$\left]\dfrac{\ln (35) - \ln (3)}{0{,}3} \,;\, + \infty \right[$$
4. a. Considérons la fonction $F$ définie sur l’intervalle $[0 \,;\, +\infty[$ par :
      $$F(t) = \dfrac{8\,000}{3} \times \ln\left(\mathrm{e}^{0{,}3t} + 7\right)$$
      Montrer que $F$ est une primitive de la fonction $f$ sur l’intervalle $[0 \,;\, +\infty[$.
   b. Déterminer la valeur exacte de l’intégrale suivante :
      $$\int_0^{10} f(t) \,\mathrm{d}t$$
5. On admet que la fonction $f'$ est dérivable sur l’intervalle $[0 \,;\, +\infty[$ et que sa fonction dérivée $f''$ est définie sur l’intervalle $[0 \,;\, +\infty[$ par :
   $$f''(t) = \dfrac{ 504\mathrm{e}^{-0{,}3t}\left(7\mathrm{e}^{-0{,}3t} - 1\right)}{\left(1 + 7\mathrm{e}^{-0{,}3t} \right)^3}$$
   Montrer que la fonction $f$ est convexe sur l’intervalle $\left[0 \,;\, \dfrac{10}{3}\ln (7)\right]$ puis concave sur l’intervalle $\left[\dfrac{10}{3}\ln (7) \,;\, + \infty\right[$.

**Partie B**
Au premier janvier 2025, on dénombre dans une réserve naturelle $100$ individus d’une espèce menacée. À cette date, des décisions ont été prises par la direction de la réserve afin que l’espèce puisse se développer et voir sa population augmenter à l’avenir.
Dans cette réserve naturelle, on modélise le nombre d’individus de cette espèce par $f(t)$ où $t$ est le temps écoulé en années après le premier janvier 2025 et la fonction $f$ est celle étudiée dans la partie A.
Pour répondre aux questions de cette partie B, on pourra utiliser et admettre les résultats obtenus dans la partie A.
Selon ce modèle :

1. La population de cette espèce va-t-elle finir par se stabiliser ? Si oui, vers quelle valeur ?
2. Au cours de quelle année la population de cette espèce va-t-elle dépasser les $500$ individus ?
3. Quelle sera la valeur moyenne du nombre d’individus de cette espèce dans cette réserve durant les dix premières années après le premier janvier 2025 ?
   Le résultat sera donné arrondi à l’unité.
4. Le directeur de la réserve naturelle communique sur les réseaux sociaux en affirmant que durant les $10$ premières années à partir de janvier 2025, la vitesse de croissance du nombre d’individus de cette espèce menacée ne va pas cesser d’augmenter.
   L’affirmation du directeur est-elle cohérente avec ce modèle ?

::: corrige
**Partie A**

1. $\mathrm{e}^{-0{,}3t}$ tend vers $0$ en $+\infty$, donc $1 + 7\mathrm{e}^{-0{,}3t}$ tend vers $1$ et $\lim\limits_{t \to +\infty} f(t) = 800$.
2. a. $f = \dfrac{800}{u}$, avec $u(t) = 1 + 7\mathrm{e}^{-0{,}3t}$ et $u'(t) = -2{,}1\mathrm{e}^{-0{,}3t}$. Donc :
      $f'(t) = -\dfrac{800\,u'(t)}{u(t)^2} = \dfrac{800 \times 2{,}1\mathrm{e}^{-0{,}3t}}{\left(1 + 7\mathrm{e}^{-0{,}3t}\right)^2} = \dfrac{1\,680\mathrm{e}^{-0{,}3t}}{\left(1 + 7\mathrm{e}^{-0{,}3t}\right)^2}$
   b. $\mathrm{e}^{-0{,}3t} > 0$ et le dénominateur est strictement positif : $f'(t) > 0$, donc $f$ est strictement croissante sur $[0 \,;\, +\infty[$.
3. Comme $1 + 7\mathrm{e}^{-0{,}3t} > 0$ :
   $f(t) > 500 \iff 800 > 500 + 3\,500\mathrm{e}^{-0{,}3t} \iff \mathrm{e}^{-0{,}3t} < \dfrac{300}{3\,500} \iff \mathrm{e}^{-0{,}3t} < \dfrac{3}{35}$
   $\iff -0{,}3t < \ln(3) - \ln(35) \iff t > \dfrac{\ln(35) - \ln(3)}{0{,}3}$
   Ce nombre est positif, donc l’ensemble des solutions positives est $\left]\dfrac{\ln(35) - \ln(3)}{0{,}3} \,;\, +\infty\right[$.
4. a. $F'(t) = \dfrac{8\,000}{3} \times \dfrac{0{,}3\mathrm{e}^{0{,}3t}}{\mathrm{e}^{0{,}3t} + 7} = \dfrac{800\mathrm{e}^{0{,}3t}}{\mathrm{e}^{0{,}3t} + 7}$. On divise le numérateur et le dénominateur par $\mathrm{e}^{0{,}3t}$ : $F'(t) = \dfrac{800}{1 + 7\mathrm{e}^{-0{,}3t}} = f(t)$.
      $F$ est une primitive de $f$ sur $[0 \,;\, +\infty[$.
   b. $\displaystyle\int_0^{10} f(t)\,\mathrm{d}t = F(10) - F(0) = \dfrac{8\,000}{3}\big(\ln(\mathrm{e}^3 + 7) - \ln(8)\big) = \dfrac{8\,000}{3}\ln\left(\dfrac{\mathrm{e}^3 + 7}{8}\right)$
5. $504\mathrm{e}^{-0{,}3t} > 0$ et le dénominateur est strictement positif : $f''(t)$ est du signe de $7\mathrm{e}^{-0{,}3t} - 1$.
   $7\mathrm{e}^{-0{,}3t} - 1 \geqslant 0 \iff \mathrm{e}^{-0{,}3t} \geqslant \dfrac{1}{7} \iff -0{,}3t \geqslant -\ln(7) \iff t \leqslant \dfrac{\ln(7)}{0{,}3} \iff t \leqslant \dfrac{10}{3}\ln(7)$
   Donc $f$ est convexe sur $\left[0 \,;\, \dfrac{10}{3}\ln(7)\right]$, puis concave sur $\left[\dfrac{10}{3}\ln(7) \,;\, +\infty\right[$.

**Partie B**

1. Oui : $f$ tend vers $800$ en $+\infty$. À long terme, la population va se stabiliser autour de $800$ individus.
2. D’après la question 3 de la partie A, $f(t) > 500$ pour $t > \dfrac{\ln(35) - \ln(3)}{0{,}3} \approx 8{,}2$. La population dépassera $500$ individus un peu plus de $8$ ans après le 1<sup>er</sup> janvier 2025, donc au cours de l’année 2033.
3. La valeur moyenne est $\dfrac{1}{10}\displaystyle\int_0^{10} f(t)\,\mathrm{d}t = \dfrac{800}{3}\ln\left(\dfrac{\mathrm{e}^3 + 7}{8}\right) \approx 325$ individus.
4. La vitesse de croissance est $f'(t)$. D’après la question 5 de la partie A, $f'$ est croissante sur $\left[0 \,;\, \dfrac{10}{3}\ln(7)\right]$, puis décroissante. Or $\dfrac{10}{3}\ln(7) \approx 6{,}5 < 10$ : la vitesse de croissance diminue après environ $6{,}5$ ans.
   L’affirmation du directeur n’est pas cohérente avec ce modèle.

*À revoir : chapitre 3 (limites de fonctions), chapitre 5 (convexité), chapitre 6 (logarithme), chapitre 9 (calcul intégral).*
:::

#### Exercice Questionnaire à choix multiples {5 points}
*Cet exercice est un questionnaire à choix multiples. Pour chaque question, une seule des quatre réponses proposées est exacte. Le candidat indiquera sur sa copie le numéro de la question et la réponse choisie. Aucune justification n’est demandée. Une réponse fausse, une réponse multiple ou l’absence de réponse à une question ne rapporte ni n’enlève de point. Les cinq questions sont indépendantes.*

1. On rappelle que le volume d’un tétraèdre est donné par :
   $$\mathcal{V} = \dfrac13 \mathcal{B} \times h$$
   où $\mathcal{B}$ est l’aire d’une base du tétraèdre et $h$ est la mesure de sa hauteur relative à cette base.
   On considère le cube $ABCDEFGH$ de côté de longueur $6$ cm représenté ci-dessous :

   <figure class="fig"><svg viewBox="0 0 222 210" width="222" height="210" font-family="Inter"><polygon points="196.4,146.0 171.2,165.2 196.4,26.0" fill="#C9D6FF" fill-opacity=".55"/><polygon points="196.4,146.0 171.2,165.2 136.4,146.0" fill="#EEF2FF" fill-opacity=".55"/><line x1="26.0" y1="184.4" x2="76.4" y2="146.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="76.4" y1="146.0" x2="196.4" y2="146.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="76.4" y1="146.0" x2="76.4" y2="26.0" stroke="#0A0F1F" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="171.2" y1="165.2" x2="136.4" y2="146.0" stroke="#2F5BFF" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="136.4" y1="146.0" x2="196.4" y2="26.0" stroke="#2F5BFF" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="136.4" y1="146.0" x2="196.4" y2="146.0" stroke="#2F5BFF" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="26.0" y1="184.4" x2="146.0" y2="184.4" stroke="#0A0F1F" stroke-width="1.8"/><line x1="146.0" y1="184.4" x2="196.4" y2="146.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="64.4" x2="146.0" y2="64.4" stroke="#0A0F1F" stroke-width="1.8"/><line x1="146.0" y1="64.4" x2="196.4" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="196.4" y1="26.0" x2="76.4" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="76.4" y1="26.0" x2="26.0" y2="64.4" stroke="#0A0F1F" stroke-width="1.8"/><line x1="26.0" y1="184.4" x2="26.0" y2="64.4" stroke="#0A0F1F" stroke-width="1.8"/><line x1="146.0" y1="184.4" x2="146.0" y2="64.4" stroke="#0A0F1F" stroke-width="1.8"/><line x1="196.4" y1="146.0" x2="196.4" y2="26.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="171.2" y1="165.2" x2="196.4" y2="26.0" stroke="#2F5BFF" stroke-width="2.2"/><circle cx="136.4" cy="146.0" r="3.2" fill="#FF5A4E"/><circle cx="171.2" cy="165.2" r="3.2" fill="#FF5A4E"/><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="15.5" y="197.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">A</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="150.6" y="201.6" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">B</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="208.5" y="155.8" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">C</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="64.4" y="143.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">D</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="14.6" y="63.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">E</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="137.0" y="58.4" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">F</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="204.9" y="21.1" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">G</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="70.7" y="19.3" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">H</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="184.2" y="175.2" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">I</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="132.4" y="137.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="700">J</text></svg></figure>


   Le point $I$ est le milieu du segment $[BC]$ et le point $J$ est le milieu du segment $[CD]$.
   Le volume du tétraèdre $CIJG$ vaut :

   | | | | |
   |---|---|---|---|
   | **a.** $36$ cm³ | **b.** $9$ cm³ | **c.** $18$ cm³ | **d.** $27$ cm³ |

Pour les questions suivantes, l’espace est muni d’un repère orthonormé $(O \,;\, \vec{\imath},\vec{\jmath},\vec{k})$.

2. Le plan $\mathcal{P}$ de vecteur normal $\vec{n}\begin{pmatrix} 1 \\ -2 \\ 3 \end{pmatrix}$ et passant par le point $K(5 \,;\, 3 \,;\, - 1)$ admet pour équation cartésienne :

   | | |
   |---|---|
   | **a.** $x - 2y + 3z - 3 = 0$ | **b.** $x - 2y + 3z + 5 = 0$ |
   | **c.** $x - 2y + 3z + 4 = 0$ | **d.** $5x + 3y - z - 35 = 0$ |
3. On considère les points $R(2 \,;\, - 1 \,;\, 3)$, $S(4 \,;\, 2 \,;\, 2)$ et $T(-2 \,;\, 3 \,;\, 1)$.
   La droite qui passe par le point $T$ et qui est parallèle à la droite $(RS)$ admet pour représentation paramétrique :

   **a.** $\begin{cases} x = -2 + 2t \\ y = 3 + 3t \\ z = 1 + t \end{cases} \quad (t \in \mathbb{R})$

   **b.** $\begin{cases} x = -2 + 2t \\ y = 3 + 3t \\ z = 1 - t \end{cases} \quad (t \in \mathbb{R})$

   **c.** $\begin{cases} x = -2 + 2t \\ y = 3 - t \\ z = 1 + 3t \end{cases} \quad (t \in \mathbb{R})$

   **d.** $\begin{cases} x = 2 + 2t \\ y = -1 + 3t \\ z = 3 - t \end{cases} \quad (t \in \mathbb{R})$
4. Soit $Q$ le plan d’équation cartésienne $2 x - y + 3z - 5 = 0$ et $D$ la droite qui admet pour représentation paramétrique :
   $$\begin{cases} x = -4 + 2k \\ y = 6 + 7k \\ z = 3 + k \end{cases} \quad (k \in \mathbb{R})$$
   On a :
   **a.** La droite $D$ est strictement parallèle au plan $Q$.
   **b.** La droite $D$ est sécante au plan $Q$ et lui est orthogonale.
   **c.** La droite $D$ est sécante au plan $Q$ mais ne lui est pas orthogonale.
   **d.** La droite $D$ est incluse dans le plan $Q$.
5. On considère les points $M(0 \,;\, 1 \,;\, 2)$, $N(3 \,;\, 0 \,;\, 2)$ et $P(3 \,;\, 1 \,;\, 0)$. Une mesure en degré, arrondie au dixième, de l’angle $\widehat{MNP}$ est :

   | | | | |
   |---|---|---|---|
   | **a.** $60{,}3°$ | **b.** $37{,}9°$ | **c.** $47{,}3°$ | **d.** $81{,}9°$ |

::: corrige
Les justifications ci-dessous ne sont pas demandées à l’examen : elles servent à comprendre.

1. **Réponse b.** $CI = CJ = 3$ cm et le triangle $CIJ$ est rectangle en $C$ : son aire est $\dfrac{3 \times 3}{2} = 4{,}5$ cm². La hauteur est $CG = 6$ cm. Le volume est $\dfrac{1}{3} \times 4{,}5 \times 6 = 9$ cm³.
2. **Réponse c.** Une équation est de la forme $x - 2y + 3z + d = 0$. Avec $K(5 \,;\, 3 \,;\, -1)$, $5 - 6 - 3 + d = 0$, donc $d = 4$.
3. **Réponse b.** $\overrightarrow{RS}\begin{pmatrix} 2 \\ 3 \\ -1 \end{pmatrix}$ dirige la droite, qui passe par $T(-2 \,;\, 3 \,;\, 1)$. La réponse d a le bon vecteur directeur, mais c’est la droite $(RS)$ : elle passe par $R$.
4. **Réponse a.** $\vec{n}\begin{pmatrix} 2 \\ -1 \\ 3 \end{pmatrix}$ est normal à $Q$ et $\vec{u}\begin{pmatrix} 2 \\ 7 \\ 1 \end{pmatrix}$ dirige $D$. $\vec{n} \cdot \vec{u} = 4 - 7 + 3 = 0$ : la droite est parallèle au plan. Le point $(-4 \,;\, 6 \,;\, 3)$ de $D$ n’est pas dans $Q$, car $-8 - 6 + 9 - 5 = -10 \neq 0$ : elle est strictement parallèle au plan.
5. **Réponse d.** $\overrightarrow{NM}\begin{pmatrix} -3 \\ 1 \\ 0 \end{pmatrix}$ et $\overrightarrow{NP}\begin{pmatrix} 0 \\ 1 \\ -2 \end{pmatrix}$, donc $\cos \widehat{MNP} = \dfrac{0 + 1 + 0}{\sqrt{10} \times \sqrt{5}} = \dfrac{1}{\sqrt{50}}$ et $\widehat{MNP} \approx 81{,}9°$.

*À revoir : chapitre 14 (vecteurs, droites et plans), chapitre 15 (orthogonalité et distances), chapitre 16 (équations cartésiennes, représentations paramétriques).*
:::

