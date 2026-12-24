// Quatrième série : 24 séries de 4 questions (12 vrai ou faux, 12 duels), chacune d'un seul niveau. Elles remplacent les séries mélangées, retirées le 24 décembre 2026.
const M = 'Maths', P = 'Physique', C = 'Chimie';
const N = { 6: '6<sup>e</sup>', 5: '5<sup>e</sup>', 4: '4<sup>e</sup>', 3: '3<sup>e</sup>', s: '2<sup>nde</sup>', p: '1<sup>re</sup>', t: 'Terminale' };
const serie = (type, mat, niv, qs) => [type, mat === M ? 'Maths' : 'Physique-chimie', qs.map((q) => ['', typeof q[0] === 'object' ? q[0][0] : mat, N[niv], ...q.slice(typeof q[0] === 'object' ? 1 : 0)])];
const ch = [C]; // question de chimie dans une série de physique-chimie
exports.SERIES4 = [
  // phrase, vrai (1) ou faux (0), titre, explication, exemple
  serie('vf', M, 6, [
    ['Un cube a 8 faces.', 0, 'Il a 6 faces.', 'Comme un dé à jouer.', '8, c’est le nombre de sommets.'],
    ['3,5 × 10 = 35', 1, 'Chaque chiffre vaut 10 fois plus.', 'Les 3 unités deviennent 3 dizaines.', 'Pareil : 0,7 × 10 = 7.'],
    ['100 ÷ 4 = 20', 0, '100 ÷ 4 = 25', 'Car 4 × 25 = 100.', '20, c’est 100 ÷ 5.'],
    ['1 m =<br>100 cm', 1, '« Centi » : un centième.', 'Il y a 100 centimètres dans un mètre.', 'Une taille de 1,60 m : 160 cm.'],
  ]),
  serie('vf', M, 5, [
    ['−4 est plus petit que −1.', 1, 'Oui, −4 < −1.', '−4 est plus à gauche sur la droite graduée.', '−4 °C, c’est plus froid que −1 °C.'],
    ['3 × (2 + 1) = 7', 0, '3 × 3 = 9', 'Les parenthèses d’abord.', 'Sans parenthèses : 3 × 2 + 1 = 7.'],
    ['Un parallélogramme a ses côtés opposés parallèles.', 1, 'C’est sa définition.', 'Ils sont aussi de même longueur.', 'Le rectangle en est un cas particulier.'],
    ['Le double de 3,5, c’est 6.', 0, 'C’est 7.', '3,5 + 3,5 = 7.', '6, c’est le double de 3.'],
  ]),
  serie('vf', M, 4, [
    ['10³ = 30', 0, '10³ = 1 000', '10 × 10 × 10 = 1 000.', '30, c’est 10 × 3.'],
    ['−2 − 3 = −5', 1, 'On descend encore de 3.', 'De −2, on arrive à −5.', 'Mais −2 + 3 = 1.'],
    ['2(x + 3) = 2x + 3', 0, '2(x + 3) = 2x + 6', 'Le 2 multiplie aussi le 3.', 'Test avec x = 1 : 8, pas 5.'],
    ['Le théorème de Pythagore marche dans un triangle rectangle.', 1, 'Oui, il faut un angle droit.', 'Hypoténuse² = somme des deux autres carrés.', 'Exemple : 3² + 4² = 5².'],
  ]),
  serie('vf', M, 4, [
    ['x + x = x²', 0, 'x + x = 2x', 'x², c’est x × x.', 'Test avec x = 3 : 6 et 9.'],
    ['La moyenne de 10 et 14, c’est 12.', 1, '(10 + 14) ÷ 2 = 12', 'On additionne, puis on divise par 2.', '12 est bien au milieu.'],
    ['5² = 10', 0, '5² = 25', '5², c’est 5 × 5.', '10, c’est 5 × 2.'],
    ['−3 × 2 = −6', 1, 'Moins par plus donne moins.', '3 × 2 = 6, avec un signe moins.', 'Mais −3 × (−2) = 6.'],
  ]),
  serie('vf', M, 3, [
    ['√49 = 7', 1, 'Car 7 × 7 = 49.', 'La racine carrée défait le carré.', 'Pareil : √36 = 6.'],
    ['La solution de 2x = 10, c’est 8.', 0, 'x = 5', 'On divise par 2 : 10 ÷ 2.', '8, c’est 10 − 2.'],
    ['x² − 9 =<br>(x − 3)(x + 3)', 1, 'Identité remarquable.', 'a² − b² = (a − b)(a + b).', 'Ici, b = 3, car 3² = 9.'],
    ['Le cosinus, c’est opposé ÷ hypoténuse.', 0, 'C’est adjacent ÷ hypoténuse.', 'Opposé ÷ hypoténuse, c’est le sinus.', 'Pour t’en souvenir : SOH CAH TOA.'],
  ]),
  serie('vf', M, 's', [
    ['√2 est un nombre rationnel.', 0, 'Il est irrationnel.', 'On ne peut pas l’écrire en fraction d’entiers.', '√2 ≈ 1,414'],
    ['Baisser de 20 %, c’est multiplier par 0,8.', 1, '100 % − 20 % = 80 %', 'On garde 80 % du prix.', '50 € devient 40 €.'],
    ['−5 est un entier naturel.', 0, 'C’est un entier relatif.', 'Les entiers naturels : 0, 1, 2, 3…', '−5 est dans ℤ, pas dans ℕ.'],
    ['|−4| = 4', 1, 'C’est la distance à 0.', 'Une valeur absolue n’est jamais négative.', '|4| = 4 aussi.'],
  ]),
  serie('vf', M, 'p', [
    ['La dérivée de 5x est 5.', 1, '(5x)′ = 5', 'La dérivée de ax, c’est a.', 'C’est la pente de la droite.'],
    ['La suite 2, 4, 8, 16… est arithmétique.', 0, 'Elle est géométrique.', 'On multiplie par 2 à chaque fois.', 'Arithmétique : on ajoute toujours pareil.'],
    ['Δ < 0 : aucune solution réelle.', 1, 'Oui.', 'Δ = b² − 4ac.', 'Δ > 0 : deux solutions.'],
    ['sin(0) = 1', 0, 'sin(0) = 0', 'Sur le cercle, on part à hauteur 0.', '1, c’est cos(0).'],
  ]),
  serie('vf', M, 't', [
    ['La limite de 1/x en +∞ est 0.', 1, 'Plus x est grand, plus 1/x est petit.', 'Pour x = 1 000 : 0,001.', '1/x s’approche de 0 sans l’atteindre.'],
    ['ln(2) + ln(3) = ln(5)', 0, 'ln(2) + ln(3) = ln(6)', 'ln(a) + ln(b) = ln(a × b).', 'On multiplie, on n’additionne pas.'],
    ['Une primitive de 2x est x².', 1, '(x²)′ = 2x', 'On vérifie en dérivant.', 'x² + 1 en est une autre.'],
    ['L’équation e<sup>x</sup> = 0 a une solution.', 0, 'Aucune solution.', 'e<sup>x</sup> est toujours strictement positif.', 'e<sup>x</sup> = 1, lui, donne x = 0.'],
  ]),
  serie('vf', P, 5, [
    ['La Terre est une étoile.', 0, 'C’est une planète.', 'Une étoile produit sa propre lumière.', 'Notre étoile, c’est le Soleil.'],
    [ch, 'L’air est un mélange.', 1, 'Un mélange de gaz.', 'Surtout du diazote et du dioxygène.', 'L’eau pure, elle, est un corps pur.'],
    ['Un interrupteur ouvert laisse passer le courant.', 0, 'Il coupe le circuit.', 'Ouvert : la lampe est éteinte.', 'Fermé : le courant passe.'],
    [ch, 'La vapeur d’eau est un gaz.', 1, 'Oui, et on ne la voit pas.', 'C’est l’eau à l’état gazeux.', 'La buée, ce sont des gouttes liquides.'],
  ]),
  serie('vf', P, 4, [
    [ch, 'H<sub>2</sub>O, c’est la formule de l’eau.', 1, '2 hydrogène, 1 oxygène.', 'Une molécule d’eau a 3 atomes.', 'Le 2 porte sur l’hydrogène.'],
    [ch, 'L’air contient surtout du dioxygène.', 0, 'Surtout du diazote.', 'Environ 78 % de diazote.', 'Et environ 21 % de dioxygène.'],
    [ch, 'Une molécule est faite d’atomes.', 1, 'D’atomes liés entre eux.', 'Exemple : l’eau, H<sub>2</sub>O.', 'Elle a 2 atomes d’hydrogène et 1 d’oxygène.'],
    [ch, 'CO<sub>2</sub>, c’est le dioxygène.', 0, 'Le dioxyde de carbone.', '1 atome de carbone, 2 d’oxygène.', 'Le dioxygène, c’est O<sub>2</sub>.'],
  ]),
  serie('vf', P, 3, [
    ['Un proton a une charge négative.', 0, 'Elle est positive.', 'La charge négative, c’est l’électron.', 'Le neutron, lui, est neutre.'],
    ['La lumière va à environ 300 000 km/s.', 1, 'Dans le vide et dans l’air.', 'C’est la vitesse la plus grande connue.', 'Plus de 7 tours de la Terre en 1 s.'],
    ['L’énergie se mesure en watts.', 0, 'En joules.', 'Le watt, c’est pour la puissance.', 'E = P × t'],
    ['Un atome est électriquement neutre.', 1, 'Autant de + que de −.', 'Il a autant d’électrons que de protons.', 'S’il perd un électron, il devient un ion.'],
  ]),
  serie('vf', P, 's', [
    [ch, 'Un litre d’eau a une masse de 1 kg.', 1, 'Environ 1 kg, oui.', 'La masse volumique de l’eau : 1 kg/L.', 'Une bouteille de 1,5 L : 1,5 kg d’eau.'],
    ['Une période se mesure en hertz.', 0, 'En secondes.', 'Le hertz, c’est pour la fréquence.', 'f = 1 ÷ T'],
    [ch, 'Une mole, c’est environ 6 × 10²³ entités.', 1, 'C’est le nombre d’Avogadro.', '6,02 × 10²³ entités par mole.', 'Comme une douzaine, en beaucoup plus grand.'],
    ['Les électrons sont dans le noyau.', 0, 'Ils sont autour.', 'Dans le noyau : protons et neutrons.', 'Le noyau est positif.'],
  ]),
  // question, choix A, choix B, bonne réponse (0 = A, 1 = B), titre, explication, exemple
  serie('duel', M, 6, [
    ['6 × 9 ?', '54', '56', 0, '6 × 9 = 54', '6 × 10 = 60, et 60 − 6 = 54.', '56, c’est 7 × 8.'],
    ['La moitié de 70 ?', '30', '35', 1, '70 ÷ 2 = 35', 'Car 35 + 35 = 70.', '30, c’est la moitié de 60.'],
    ['Le plus lourd ?', '1 kg', '900 g', 0, '1 kg = 1 000 g', '1 000 g, c’est plus que 900 g.', '« Kilo » veut dire mille.'],
    ['Le quart de 20 ?', '4', '5', 1, '20 ÷ 4 = 5', 'Le quart, c’est diviser par 4.', 'Car 4 × 5 = 20.'],
  ]),
  serie('duel', M, 6, [
    ['8 × 4 ?', '32', '36', 0, '8 × 4 = 32', 'Le double de 8 × 2 = 16.', '36, c’est 9 × 4.'],
    ['0,5 + 0,5 ?', '0,10', '1', 1, '0,5 + 0,5 = 1', '5 dixièmes + 5 dixièmes = 10 dixièmes.', 'Deux moitiés font un entier.'],
    ['Le plus long ?', '2 m', '150 cm', 0, '2 m = 200 cm', '200 cm, c’est plus que 150 cm.', '1 mètre, c’est 100 centimètres.'],
    ['Un hexagone a… ?', '5 côtés', '6 côtés', 1, '6 côtés', 'Comme une case de ruche.', '5 côtés, c’est un pentagone.'],
  ]),
  serie('duel', M, 5, [
    ['−2 + 5 ?', '3', '−7', 0, '−2 + 5 = 3', 'De −2, on monte de 5.', '−7, c’est −2 − 5.'],
    ['2 + 3 × 4 ?', '20', '14', 1, '2 + 12 = 14', 'La multiplication d’abord.', '20, c’est (2 + 3) × 4.'],
    ['10 % de 90 ?', '9', '10', 0, '90 ÷ 10 = 9', 'Prendre 10 %, c’est diviser par 10.', '10, c’est 10 % de 100.'],
    ['3/5 en décimal ?', '3,5', '0,6', 1, '3 ÷ 5 = 0,6', 'Un cinquième, c’est 0,2.', 'Et 3 × 0,2 = 0,6.'],
  ]),
  serie('duel', M, 4, [
    ['−3 × 4 ?', '−12', '12', 0, '−3 × 4 = −12', 'Moins par plus donne moins.', '12, c’est −3 × (−4).'],
    ['4² ?', '8', '16', 1, '4² = 16', '4², c’est 4 × 4.', '8, c’est 4 × 2.'],
    ['2x × 3 ?', '6x', '5x', 0, '2x × 3 = 6x', 'On multiplie les nombres : 2 × 3.', '5x, c’est 2x + 3x.'],
    ['10<sup>−1</sup> ?', '−10', '0,1', 1, '10<sup>−1</sup> = 1/10 = 0,1', 'Exposant négatif : on prend l’inverse.', '10<sup>−2</sup> = 0,01.'],
  ]),
  serie('duel', M, 3, [
    ['x + 4 = 10 ?', 'x = 6', 'x = 14', 0, 'x = 10 − 4 = 6', 'On enlève 4 des deux côtés.', 'On vérifie : 6 + 4 = 10.'],
    ['√100 ?', '50', '10', 1, '√100 = 10', 'Car 10 × 10 = 100.', '50, c’est la moitié.'],
    ['Augmenter de 10 % ?', '× 1,1', '× 0,1', 0, '100 % + 10 % = 1,1', '50 € devient 55 €.', '× 0,1, c’est prendre 10 %.'],
    ['(x + 1)² ?', 'x² + 1', 'x² + 2x + 1', 1, 'x² + 2x + 1', 'Il y a le double produit : 2x.', 'Test avec x = 1 : 2² = 4.'],
  ]),
  serie('duel', M, 's', [
    ['La pente de y = 3x + 2 ?', '3', '2', 0, 'La pente est 3.', 'C’est le nombre devant x.', '2, c’est l’ordonnée à l’origine.'],
    ['f(x) = x². f(−2) ?', '−4', '4', 1, '(−2)² = 4', 'Moins par moins donne plus.', 'Et f(2) = 4 aussi.'],
    ['Le plus grand ?', '√10', '3', 0, '√10 est plus grand.', '3, c’est √9.', '√10 ≈ 3,16'],
    ['Baisser de 30 % ?', '× 0,3', '× 0,7', 1, '100 % − 30 % = 70 %', 'On paie 70 % du prix.', '100 € devient 70 €.'],
  ]),
  serie('duel', M, 'p', [
    ['cos(π) ?', '−1', '1', 0, 'cos(π) = −1', 'Un demi-tour : on est tout à gauche.', '1, c’est cos(0).'],
    ['La dérivée de 7 ?', '7', '0', 1, 'Une constante : 0', 'Elle ne varie pas.', 'La dérivée de 7x, elle, vaut 7.'],
    ['La suite 3, 5, 7, 9… ?', 'Arithmétique', 'Géométrique', 0, 'Arithmétique', 'On ajoute 2 à chaque fois.', 'Géométrique : on multiplie.'],
    ['La dérivée de 1/x ?', '1/x²', '−1/x²', 1, '(1/x)′ = −1/x²', 'Le signe moins : 1/x descend.', 'À savoir par cœur.'],
  ]),
  serie('duel', M, 't', [
    ['ln(e) ?', '1', 'e', 0, 'ln(e) = 1', 'Car e¹ = e.', 'Et ln(e²) = 2.'],
    ['La limite de e<sup>x</sup> en +∞ ?', '0', '+∞', 1, '+∞', 'L’exponentielle grimpe très vite.', 'En −∞, sa limite est 0.'],
    ['Une primitive de 3x² ?', 'x³', '6x', 0, '(x³)′ = 3x²', 'On vérifie en dérivant.', '6x, c’est la dérivée de 3x².'],
    ['Factorielle 3 ?', '9', '6', 1, '3 × 2 × 1 = 6', 'On l’écrit 3!', '9, c’est 3².'],
  ]),
  serie('duel', P, 5, [
    ['La plus proche du Soleil ?', 'Vénus', 'Mercure', 1, 'Mercure', 'Puis Vénus, la Terre et Mars.', 'La Terre est la troisième planète.'],
    [ch, 'L’eau pure gèle à… ?', '0 °C', '10 °C', 0, '0 °C', 'À pression normale.', 'Et elle bout à 100 °C.'],
    [ch, 'Pour mesurer une masse ?', 'Un voltmètre', 'Une balance', 1, 'Une balance', 'En grammes ou en kilogrammes.', 'Le voltmètre mesure la tension.'],
    ['Le meilleur conducteur ?', 'Le cuivre', 'Le plastique', 0, 'Le cuivre', 'Les métaux conduisent le courant.', 'Le plastique est un isolant.'],
  ]),
  serie('duel', P, 4, [
    [ch, 'Le dioxygène ?', 'O', 'O<sub>2</sub>', 1, 'O<sub>2</sub>', '« Di » veut dire deux.', 'O, c’est un seul atome d’oxygène.'],
    ['L’unité de la résistance ?', 'Ohm', 'Volt', 0, 'L’ohm (Ω)', 'Le volt, c’est pour la tension.', 'La loi : U = R × I.'],
    [ch, 'Le plus basique ?', 'pH 9', 'pH 12', 1, 'pH 12', 'Au-dessus de 7, c’est basique.', 'Plus le pH est grand, plus c’est basique.'],
    ['Pour mesurer une tension ?', 'Un voltmètre', 'Un ampèremètre', 0, 'Un voltmètre', 'On le branche en dérivation.', 'L’ampèremètre mesure l’intensité.'],
  ]),
  serie('duel', P, 3, [
    ['La charge d’un électron ?', 'Négative', 'Positive', 0, 'Négative', 'Le proton, lui, est positif.', 'Dans un atome, tout se compense.'],
    ['L’unité de la puissance ?', 'Joule', 'Watt', 1, 'Le watt (W)', 'Le joule mesure l’énergie.', 'P = U × I'],
    [ch, 'Le symbole du fer ?', 'Fe', 'Fr', 0, 'Fe', 'Du latin ferrum.', 'Fr, c’est le francium.'],
    ['Sur Terre, 1 kg pèse… ?', 'Environ 1 N', 'Environ 10 N', 1, 'Environ 10 N', 'P = m × g, avec g ≈ 9,8 N/kg.', '1 N, c’est le poids d’environ 100 g.'],
  ]),
  serie('duel', P, 's', [
    ['L’unité de la fréquence ?', 'Hertz', 'Seconde', 0, 'Le hertz (Hz)', 'Le nombre de répétitions par seconde.', 'La seconde, c’est pour la période.'],
    ['Le son le plus aigu ?', '200 Hz', '2 000 Hz', 1, '2 000 Hz', 'Plus la fréquence est grande, plus c’est aigu.', '200 Hz, c’est plus grave.'],
    [ch, 'Concentration en masse ?', 'g/L', 'g', 0, 'g/L', 'Masse de soluté ÷ volume de solution.', '5 g dans 1 L : 5 g/L.'],
    [ch, 'Le numéro atomique ?', 'Les neutrons', 'Les protons', 1, 'Le nombre de protons', 'On le note Z.', 'Le carbone : Z = 6.'],
  ]),
];
