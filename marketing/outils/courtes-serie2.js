// Deuxième série de vidéos courtes (60). Contenu seulement ; le rendu est dans generer-videos-courtes.js.
const M = 'Maths', P = 'Physique', C = 'Chimie';
const L = 'Lycée', TLE = 'Terminale', PRE = '1<sup>re</sup> et terminale';
const c = (a, b) => `${a}<sup>e</sup>${b ? ` à ${b}` + (/^\d$/.test(b) ? '<sup>e</sup>' : '') : ''}`;
exports.VF2 = [
  ['17-zero-pair', M, c(6, 3), '0 est un nombre pair.', 1, '0 = 2 × 0', 'Un nombre pair est un multiple de 2.', '−2, 0, 2, 4 : un nombre sur deux.'],
  ['18-carre-rectangle', M, c(6, 4), 'Un carré est un rectangle.', 1, 'Un rectangle particulier.', 'Il a 4 angles droits : ça suffit.', 'Mais un rectangle n’est pas toujours un carré.'],
  ['19-diviser-demi', M, c(6, 4), 'Diviser par 0,5, c’est multiplier par 2.', 1, '6 ÷ 0,5 = 12', 'Dans 1, il y a 2 fois 0,5.', 'Et 6 × 2 = 12 aussi.'],
  ['20-un-tiers', M, c(5, 3), '1/3 est exactement égal à 0,33.', 0, '1/3 ≈ 0,33', 'Il y a toujours un 3 de plus : 0,333…', '3 × 0,33 = 0,99, pas 1.'],
  ['21-moitie-puissance', M, c(4, 'terminale'), 'La moitié de 2¹⁰, c’est 2⁵.', 0, 'C’est 2⁹.', 'Diviser par 2, c’est enlever 1 à l’exposant.', '2¹⁰ = 1 024 et 2⁹ = 512.'],
  ['22-pourcent-inverse', M, c(5, 'terminale'), '30 % de 50, c’est 50 % de 30.', 1, '15 des deux côtés.', 'a % de b = b % de a, toujours.', '8 % de 25, c’est 25 % de 8 : 2.'],
  ['23-angles-obtus', M, c(5, 3), 'Un triangle peut avoir deux angles obtus.', 0, 'Un seul, au maximum.', 'Un angle obtus dépasse 90°.', 'À deux, ils dépasseraient déjà 180°.'],
  ['24-racine-somme', M, c(3, 'terminale'), '√(9 + 16)<br>= 3 + 4', 0, '√(9 + 16) = 5', 'On additionne d’abord : √25 = 5.', 'La racine d’une somme n’est pas la somme des racines.'],
  ['25-coefficient', M, c(4, 'terminale'), 'Multiplier par 1,2, c’est augmenter de 20 %.', 1, '1,2 = 100 % + 20 %', 'On garde tout, et on ajoute 20 %.', '50 × 1,2 = 60.'],
  ['26-deux-heures-et-demie', M, c(6, 4), '2,5 h =<br>2 h 50 min', 0, '2,5 h = 2 h 30 min', '0,5 h, c’est la moitié d’une heure.', '0,5 × 60 = 30 min.'],
  ['27-x-carre', M, c(4, '2<sup>nde</sup>'), 'x² = 2x<br><small>pour tout nombre x</small>', 0, 'x² = x × x', 'Le carré multiplie x par lui-même.', 'Pour x = 5 : x² = 25 et 2x = 10.'],
  ['28-deux-negatifs', M, c(4, 3), 'Négatif<br>× négatif<br>= positif', 1, 'Toujours.', 'Moins par moins donne plus.', '(−4) × (−3) = 12.'],
  ['29-pile-face', M, c(5, '2<sup>nde</sup>'), 'Après 5 piles de suite, face a plus de chances de sortir.', 0, 'Toujours 1 sur 2.', 'Une pièce équilibrée n’a pas de mémoire.', 'Chaque lancer est indépendant.'],
  ['30-derivee-produit', M, PRE, '(uv)′ = u′v′', 0, '(uv)′ = u′v + uv′', 'Il y a deux termes, pas un.', 'Test avec x × x : la dérivée est 2x, pas 1.'],
  ['31-exp-zero', M, PRE, 'e⁰ = 0', 0, 'e⁰ = 1', 'Un nombre non nul, puissance 0, donne 1.', 'C’est pour ça que ln(1) = 0.'],
  ['32-ln-somme', M, TLE, 'ln(a + b)<br>= ln(a) + ln(b)', 0, 'ln(a × b) = ln(a) + ln(b)', 'Le logarithme change un produit en somme.', 'ln(2) + ln(3) = ln(6).'],
  ['33-suite-croissante', M, PRE, 'Une suite croissante tend toujours vers +∞.', 0, 'Pas si elle est majorée.', 'Dans ce cas, elle a une limite finie.', '1 − 1/n monte, mais tend vers 1.'],
  ['34-kilo-plumes', P, 'Collège', '1 kg de plumes a la même masse que 1 kg de plomb.', 1, '1 kg = 1 kg', 'C’est le volume qui change.', 'Le plomb est beaucoup plus dense.'],
  ['35-son-vide', P, c(4, '2<sup>nde</sup>'), 'Le son se propage dans le vide.', 0, 'Pas de son dans le vide.', 'Il lui faut de la matière : air, eau, acier…', 'La lumière, elle, traverse le vide.'],
  ['36-eclair-tonnerre', P, c(4, '2<sup>nde</sup>'), 'Dans l’air, la lumière va plus vite que le son.', 1, 'Presque 900 000 fois plus.', '300 000 km/s contre 340 m/s.', 'L’éclair arrive donc avant le tonnerre.'],
  ['37-glace-flotte', P, 'Collège', 'En gelant, l’eau prend plus de place.', 1, 'Environ 9 % de plus.', 'La masse ne change pas, le volume augmente.', 'C’est pour ça que la glace flotte.'],
  ['38-metal-froid', P, 'Collège et lycée', 'Dans une même pièce, le métal a une température plus basse que le bois.', 0, 'Même température.', 'Le métal prend plus vite la chaleur de ta main.', 'C’est ta main qui refroidit.'],
  ['39-atome-vide', P, c(3, 'terminale'), 'Un atome est surtout fait de vide.', 1, 'Presque entièrement.', 'Le noyau est environ 100 000 fois plus petit que l’atome.', 'Il contient pourtant presque toute la masse.'],
  ['40-serie-grille', P, c(5, 3), 'En série, si une lampe grille, tout s’éteint.', 1, 'Le circuit est ouvert.', 'Le courant ne peut plus passer.', 'En dérivation, les autres restent allumées.'],
  ['41-ph-acide', C, c(4, 3), 'Une solution acide a un pH plus grand que 7.', 0, 'Acide : pH < 7', 'Plus le pH est petit, plus c’est acide.', 'Le jus de citron : environ 2.'],
  ['42-sucre-dissous', C, c(5, 3), 'Le sucre dissous n’a plus de masse.', 0, 'La masse se conserve.', '100 g d’eau + 10 g de sucre = 110 g.', 'Il est toujours là, dispersé dans l’eau.'],
  ['43-freinage', P, c(3, 'terminale'), 'Si la vitesse double, la distance de freinage double.', 0, 'Elle est × 4.', 'L’énergie cinétique dépend de v².', 'Avec le même freinage : 2² = 4.'],
  ['44-cation', C, c(3, '2<sup>nde</sup>'), 'Un ion positif a perdu des électrons.', 1, 'Moins d’électrons que de protons.', 'La charge totale devient positive.', 'Exemple : Na⁺ a perdu 1 électron.'],
];
// question, A, B, bonne réponse (0/1), titre, explication, exemple
exports.DUEL = [
  ['45-fractions', M, c(5, 3), 'Le plus grand ?', '3/4', '5/7', 0, '3/4 est plus grand.', 'Même dénominateur : 28.', '21/28 contre 20/28.'],
  ['46-puissances', M, c(4, 'terminale'), 'Le plus grand ?', '2¹⁰', '10³', 0, '2¹⁰ = 1 024', '10³ = 1 000.', 'Un repère à connaître par cœur.'],
  ['47-demi-carre', M, c(4, '2<sup>nde</sup>'), 'Le plus grand ?', '0,5²', '0,5', 1, '0,5 est plus grand.', '0,5² = 0,25.', 'Entre 0 et 1, le carré rend plus petit.'],
  ['48-sept-fois-huit', M, c(6, 'terminale'), '7 × 8 ?', '54', '56', 1, '7 × 8 = 56', '5, 6, 7, 8 : 56 = 7 × 8.', '54, c’est 6 × 9.'],
  ['49-negatifs', M, c(5, 4), 'Le plus grand ?', '−7', '−3', 1, '−3 est plus grand.', 'Il est plus à droite sur la droite graduée.', '−3 °C, c’est moins froid que −7 °C.'],
  ['50-pizza', M, c(3, '2<sup>nde</sup>'), 'La plus grande surface ?', '1 pizza de 30 cm', '2 pizzas de 20 cm', 0, 'La pizza de 30 cm.', 'Aire = π × rayon².', '225 π contre 2 × 100 π = 200 π.'],
  ['51-soldes', M, c(3, 'terminale'), 'Le moins cher ?', '−50 %', '−30 % puis −30 %', 1, '−30 % puis −30 % = −51 %', 'On multiplie : 0,7 × 0,7 = 0,49.', 'On paie 49 % du prix, contre 50 %.'],
  ['52-vitesses', P, c(4, '2<sup>nde</sup>'), 'Le plus rapide ?', '36 km/h', '12 m/s', 1, '12 m/s = 43,2 km/h', 'De m/s à km/h : on multiplie par 3,6.', '36 km/h, c’est 10 m/s.'],
  ['53-durees', M, c(6, 4), 'Le plus long ?', '1 h 20', '1,3 h', 0, '1 h 20 est plus long.', '0,3 h = 0,3 × 60 = 18 min.', '1,3 h = 1 h 18.'],
  ['54-tiers', M, c(6, 4), 'Le plus grand ?', '1/3', '0,3', 0, '1/3 est plus grand.', '1/3 = 0,333…', '0,3 s’arrête, 1/3 continue.'],
  ['55-racine-deux', M, c(3, '2<sup>nde</sup>'), 'Le plus grand ?', '√2', '1,4', 0, '√2 est plus grand.', 'On compare les carrés.', '1,4² = 1,96. Et 1,96 < 2.'],
  ['56-eau-huile', P, c(5, 3), 'Plus grande masse ?', '1 L d’eau', '1 L d’huile', 0, '1 L d’eau.', 'L’eau : 1 kg. L’huile : environ 0,9 kg.', 'Moins dense, l’huile flotte sur l’eau.'],
  ['57-kelvin', P, L, 'Le plus chaud ?', '0 °C', '0 K', 0, '0 °C est plus chaud.', '0 K, c’est −273,15 °C.', 'Il n’existe pas de température plus basse.'],
  ['58-pourcents', M, c(5, '2<sup>nde</sup>'), 'Le plus grand ?', '5 % de 200', '20 % de 60', 1, '20 % de 60 = 12', '5 % de 200 = 10.', 'Un pourcentage seul ne dit rien.'],
];
// matière, niveau, accroche, titre, étapes, texte de légende
exports.ASTUCES = [
  ['59-fois-onze', M, c(6, 3), 'Multiplier par 11, <em>de&nbsp;tête.</em>', 'Exemple : 23 × 11', ['On écarte : 2 … 3', 'On additionne : 2 + 3 = 5', 'On place au milieu : 253', 'Si la somme dépasse 9, on retient 1'], 'Multiplier par 11 de tête, en 3 étapes'],
  ['60-quinze-pour-cent', M, c(5, 'terminale'), '15 % d’un nombre, <em>de&nbsp;tête.</em>', 'Exemple : 15 % de 60', ['10 % de 60, c’est 6', '5 %, c’est la moitié : 3', 'On additionne : 9'], 'Calculer 15 % de tête'],
  ['61-divisible-trois', M, c(6, 3), 'Divisible par 3&nbsp;? <em>Réponse en 5 secondes.</em>', 'Exemple : 471', ['On additionne : 4 + 7 + 1 = 12', '12 est dans la table de 3', 'Donc 471 aussi : 3 × 157'], 'Savoir en 5 secondes si un nombre est divisible par 3'],
  ['62-fois-vingt-cinq', M, c(6, 3), 'Multiplier par 25, <em>de&nbsp;tête.</em>', 'Exemple : 36 × 25', ['25, c’est 100 ÷ 4', '36 ÷ 4 = 9', '9 × 100 = 900'], 'Multiplier par 25 de tête'],
  ['63-carre-cinq', M, c(4, 'terminale'), 'Le carré d’un nombre <em>qui finit par 5.</em>', 'Exemple : 35²', ['3 fois le suivant : 3 × 4 = 12', 'On colle 25 derrière', '35² = 1 225'], 'Calculer 35² de tête'],
  ['64-kmh-ms', P, c(4, '2<sup>nde</sup>'), 'Des km/h aux m/s, <em>sans se tromper.</em>', 'Exemple : 72 km/h', ['1 km = 1 000 m et 1 h = 3 600 s', 'Donc on divise par 3,6', '72 ÷ 3,6 = 20 m/s'], 'Passer des km/h aux m/s sans se tromper'],
  ['65-soh-cah-toa', M, '3<sup>e</sup>', 'Sinus, cosinus, tangente&nbsp;: <em>un&nbsp;seul&nbsp;mot.</em>', 'SOH CAH TOA', ['Sinus = Opposé ÷ Hypoténuse', 'Cosinus = Adjacent ÷ Hypoténuse', 'Tangente = Opposé ÷ Adjacent'], 'SOH CAH TOA : le mot à écrire en haut de ta copie'],
  ['66-verifier-equation', M, c(4, '2<sup>nde</sup>'), 'Ton équation est juste&nbsp;? <em>Vérifie en 10 secondes.</em>', 'Exemple : 2x + 3 = 11', ['Tu as trouvé x = 4', 'Tu remplaces : 2 × 4 + 3', 'Tu trouves 11 : c’est bon'], 'Vérifier son équation en 10 secondes'],
  ['67-isoler', P, c(4, 'terminale'), 'Trouver I dans <em>U&nbsp;=&nbsp;R&nbsp;×&nbsp;I.</em>', 'On isole I', ['R multiplie I', 'On divise des deux côtés par R', 'I = U ÷ R'], 'Isoler une grandeur dans une formule'],
  ['68-unites', P, c(3, 'terminale'), 'Un doute sur une formule&nbsp;? <em>Regarde les unités.</em>', 'Exemple : v = d ÷ t', ['d en mètres, t en secondes', 'm ÷ s donne des m/s', 'C’est bien une vitesse'], 'Vérifier une formule avec les unités'],
  ['69-vingt-minutes', 'Méthode', 'Collège et lycée', 'Contrôle demain&nbsp;? <em>20&nbsp;minutes utiles.</em>', 'Le plan', ['5 min : relire la fiche', '10 min : refaire un exercice corrigé', '3 min : comparer avec le corrigé', '2 min : noter son erreur'], 'Contrôle demain : 20 minutes bien utilisées'],
  ['70-bloque', 'Méthode', 'Collège et lycée', 'Tu bloques <em>en plein contrôle&nbsp;?</em>', 'Fais ça', ['Écris ce que tu sais déjà', 'Fais un schéma', 'Passe à la question suivante', 'Reviens-y à la fin'], 'Que faire quand tu bloques en plein contrôle'],
];
exports.PARENTS2 = [
  ['71-parents-devoirs', 'Les devoirs durent <em>toute la soirée&nbsp;?</em>', 'Ce qui aide', ['Un seul devoir à la fois', 'Le téléphone dans une autre pièce', 'Une pause toutes les 30 minutes', 'Si ça bloque : on note la question'], 'Les devoirs durent toute la soirée ? 4 choses simples à essayer.'],
  ['72-parents-choisir', 'Choisir un prof particulier&nbsp;: <em>4&nbsp;questions.</em>', 'À demander avant', ['Que fait-on pendant la séance&nbsp;?', 'Comment suivre les progrès&nbsp;?', 'Y a-t-il un engagement&nbsp;?', 'Le prof est-il déclaré&nbsp;?'], 'Vous cherchez un prof particulier ? 4 questions à poser avant de choisir.'],
  ['73-parents-credit', 'Crédit d’impôt&nbsp;: <em>vous l’attendez encore&nbsp;?</em>', 'Ici, il est immédiat', ['Le cours a lieu chez vous', 'La facture arrive en fin de mois', 'Vous avez 48 h pour la valider', 'Le crédit d’impôt est déjà déduit'], 'Le crédit d’impôt pour les cours à domicile, sans attendre un an.'],
  ['74-parents-fratrie', 'Deux enfants, <em>un&nbsp;seul&nbsp;prof.</em>', 'La formule fratrie', ['Les deux pendant la même séance', '2 h chez vous', 'Maths et physique-chimie', 'Un compte rendu après le cours'], 'Deux enfants à la maison ? La formule fratrie, c’est une séance pour les deux.', 35],
  ['75-parents-nul', '«&nbsp;Je suis nul <em>en maths.&nbsp;»</em>', 'À lui répondre', ['«&nbsp;Sur quel exercice tu bloques&nbsp;?&nbsp;»', '«&nbsp;Montre-moi où tu t’es arrêté.&nbsp;»', '«&nbsp;On reprend à partir de là.&nbsp;»', 'Une notion à la fois, pas tout le programme'], '« Je suis nul en maths. » Que répondre à votre enfant ?'],
  ['76-parents-brevet-blanc', 'Le brevet blanc <em>approche.</em>', 'Cette semaine', ['Lister les chapitres de l’épreuve', 'Cocher ceux qui posent problème', 'Refaire un exercice par chapitre', 'Un sujet complet le week-end'], 'Le brevet blanc approche ? Le plan de la semaine, à faire avec votre enfant.'],
];
