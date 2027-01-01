// Physique-chimie, 6e : La Terre, le système solaire et le climat
(() => {
  const K = typeof require === 'function' ? require('../kit') : Kit, { obj, vfl, n, tab, ch, num, maj, cat, qcm } = K;
  const PL = ['Mercure', 'Vénus', 'Terre', 'Mars', 'Jupiter', 'Saturne', 'Uranus', 'Neptune'], la = (x) => (x === 'Terre' ? 'la Terre' : x);
  const c = K.chapitre({ matiere: 'physique-chimie', niveau: '6e', id: 'terre-6e', code: 'ter6', titre: 'La Terre, le système solaire et le climat', intro: 'Notre place dans l’espace, et pourquoi le climat change.', themes: [
    ['syst', 'Le système solaire', 'Étoile, planète, satellite', '8 planètes', ['Une étoile produit sa lumière : le Soleil.', 'Une planète tourne autour d’une étoile.', 'Un satellite tourne autour d’une planète : la Lune.'], ['Jupiter', ['tourne autour du Soleil', 'ne produit pas de lumière'], 'Une planète'], 'Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune.'],
    ['viee', 'La vie sur Terre', 'Trois conditions', 'eau, chaleur, air', ['De l’eau liquide.', 'Une température qui convient : 15 °C en moyenne.', 'Une atmosphère.'], ['Une planète à −60 °C', ['l’eau est gelée', 'moins de 0 °C'], 'Pas d’eau liquide en surface'], 'La distance au Soleil ne suffit pas : l’atmosphère compte aussi.'],
    ['mete', 'Météo ou climat', 'Un jour ou 30 ans', 'court ou long', ['Météo : un endroit, un moment.', 'Climat : une moyenne sur 30 ans au moins.', 'On calcule une moyenne pour comparer.'], ['« Il pleuvra demain à Lille »', ['un seul jour', 'court'], 'C’est de la météo'], 'Une semaine froide ne dit rien sur le climat.'],
    ['rech', 'Le réchauffement', 'Mesures, causes, actions', '+1,1 °C', ['On brûle du pétrole, du charbon, du gaz : dioxyde de carbone.', 'Plus de gaz à effet de serre : la Terre garde plus de chaleur.', 'Atténuer : réduire la cause. S’adapter : se préparer.'], ['Planter des arbres en ville pour l’ombre', ['on se protège de la chaleur', 'effet'], 'S’adapter'], 'L’effet de serre naturel est utile. Le problème est l’excès.'],
  ] }, (q, S) => {
    S('syst');
    q(1, 'nature', (R) => cat(R, (t) => `${maj(t)} : étoile, planète ou satellite ?`, ['Étoile', 'Planète', 'Satellite'], obj(`le Soleil | 0 | Il produit sa propre lumière.
Mars | 1 | Elle tourne autour du Soleil.
Saturne | 1 | Elle tourne autour du Soleil.
la Terre | 1 | Elle tourne autour du Soleil.
Vénus | 1 | Elle tourne autour du Soleil.
la Lune | 2 | Elle tourne autour de la Terre.
Europe, qui tourne autour de Jupiter | 2 | Elle tourne autour d’une planète.`), 'Autour de quoi tourne-t-il ?'));
    q(1, 'ordre', (R) => { const k = R.int(1, 6), a = R.int(0, 1), i = a ? k + 1 : k - 1, W = R.melange(PL.filter((_, j) => j !== k && j !== i)).slice(0, 2).concat(PL[a ? k - 1 : k + 1]).filter((x, j, A) => A.indexOf(x) === j); return { ...ch(`Dans l’ordre à partir du Soleil, quelle planète vient juste ${a ? 'après' : 'avant'} ${la(PL[k])} ?`, 'Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune', PL[i], W.map((x) => [x, `C’est la planète n° ${PL.indexOf(x) + 1}.`]), [`${maj(la(PL[k]))} est la planète n° ${k + 1}.`, PL[i]]), cle: 'o' + k + a }; });
    q(2, 'distance', (R) => { const D = [['Mercure', 58], ['Vénus', 108], ['Terre', 150], ['Mars', 228]], [a, b] = R.melange(D).slice(0, 2).sort((x, y) => x[1] - y[1]); return num(`<p>Distance au Soleil :</p>${tab([['Planète', 'Millions de km'], ...D])}<p>Les planètes sont alignées du même côté du Soleil. Quelle distance sépare ${la(a[0])} et ${la(b[0])}, en millions de km ?</p>`, 'Fais une différence.', b[1] - a[1], [[a[1] + b[1], 'Ce serait vrai si elles étaient de part et d’autre du Soleil.'], [b[1], 'C’est la distance au Soleil.']], [[`${b[1]} − ${a[1]} = ${b[1] - a[1]}`, 'même côté du Soleil'], `${b[1] - a[1]} millions de km`], 'millions de km'); });
    q(2, 'voir', (R) => qcm(R, `Pourquoi voit-on Vénus briller le soir ? | Elle renvoie la lumière du Soleil | Elle produit sa lumière > C’est une planète. | Elle brûle > Rien ne brûle à sa surface. | Comme la Lune, elle est éclairée.
Pourquoi les étoiles paraissent-elles si petites ? | Elles sont très loin | Elles sont plus petites que la Lune > Elles sont bien plus grosses. | Elles sont presque éteintes > Elles brillent comme le Soleil. | Un objet lointain paraît petit.
Combien y a-t-il d’étoiles dans le système solaire ? | 1 | 8 > C’est le nombre de planètes. | Des milliards > Elles sont en dehors du système solaire. | C’est le Soleil.`, 'Étoile : produit sa lumière.'));
    q(3, 'taille', (R) => { const k = R.un([[11, 'Jupiter', 'la Terre'], [109, 'le Soleil', 'la Terre'], [4, 'la Terre', 'la Lune']]), d = R.int(2, 9); return num(`Le diamètre ${k[1] === 'le Soleil' ? 'du Soleil' : k[1] === 'la Terre' ? 'de la Terre' : 'de ' + k[1]} est environ ${k[0]} fois celui de ${k[2]}. Sur une maquette, ${k[2]} mesure ${d} mm. Combien mesure ${k[1]}, en mm ?`, `${k[0]} fois plus grand`, k[0] * d, [[k[0] + d, 'On multiplie.'], [[d, k[0]], `${maj(k[1])} est plus grand${k[1] === 'la Terre' ? 'e' : ''}.`]], [[`${k[0]} × ${d} = ${k[0] * d}`, `${k[0]} fois plus grand`], `${k[0] * d} mm`], 'mm'); });
    q(3, 'vf', (R) => vfl(R, `F | La Lune est une planète. | C’est le satellite de la Terre.
V | Le Soleil est une étoile. | Il produit sa lumière.
F | Toutes les planètes tournent autour de la Terre. | Elles tournent autour du Soleil.
V | Neptune est la planète la plus éloignée du Soleil. | C’est la huitième.
F | La Terre est la plus grosse planète. | C’est Jupiter.`, 'Qui tourne autour de qui ?'));
    S('viee');
    q(1, 'condition', (R) => cat(R, (t) => `Est-ce une condition nécessaire à la vie telle qu’on la connaît : ${t} ?`, ['Oui', 'Non'], obj(`avoir de l’eau liquide | 0 | Tous les êtres vivants en ont besoin.
une température qui convient | 0 | Ni trop chaud, ni trop froid.
une atmosphère | 0 | Elle protège et garde de la chaleur.
avoir des anneaux | 1 | Saturne en a, mais on n’y connaît pas de vie.
être la plus grosse planète | 1 | Jupiter est la plus grosse, sans vie connue.
avoir plusieurs lunes | 1 | La Terre n’en a qu’une.`), 'Eau, température, air.'));
    q(1, 'eau', (R) => { const D = [['Mars', -60, 'L’eau y serait gelée.'], ['Terre', 15, 'Entre 0 °C et 100 °C.'], ['Vénus', 460, 'L’eau y serait un gaz.']], [p0, t, e] = R.un(D), r = t < 0 ? 'Solide' : t < 100 ? 'Liquide' : 'Gaz'; return { ...ch(`Sur ${la(p0)}, la température moyenne est d’environ ${n(t)} °C. Dans quel état l’eau serait-elle surtout ?`, 'Compare à 0 °C et à 100 °C.', r, ['Solide', 'Liquide', 'Gaz'].filter((x) => x !== r).map((x) => [x, e]), [e, r]), cle: p0 }; });
    q(2, 'atmo', (R) => qcm(R, `La Lune est à la même distance du Soleil que la Terre. Pourquoi y fait-il −170 °C la nuit ? | Elle n’a pas d’atmosphère | Elle est plus loin du Soleil > Elle est à peu près à la même distance. | Elle est trop petite pour être éclairée > Elle est éclairée le jour. | Rien ne retient la chaleur.
Vénus est plus chaude que Mercure, pourtant plus proche du Soleil. Pourquoi ? | Son atmosphère épaisse retient la chaleur | Vénus produit sa chaleur comme une étoile > C’est une planète. | Mercure est à l’ombre > Mercure est très éclairée. | C’est un effet de serre très fort.
À quoi sert l’atmosphère de la Terre, en plus de respirer ? | Garder une partie de la chaleur | Éclairer la nuit > Elle ne produit pas de lumière. | Faire tourner la Terre > Elle tourne sans cela. | Elle arrête aussi une partie des rayons dangereux.`, 'L’atmosphère agit comme une couverture.'));
    q(2, 'serre', (R) => { const a = R.int(16, 19), b = R.int(14, 16); return num(`Sans effet de serre, la Terre serait à −${a} °C en moyenne. Avec lui, elle est à ${b} °C. De combien de degrés l’effet de serre réchauffe-t-il la Terre ?`, 'De combien monte-t-on ?', a + b, [[Math.abs(a - b), 'On part d’une température négative : on passe par 0.'], [b, `On part de −${a} °C.`]], [[`de −${a} à 0 : ${a}`, 'premier morceau'], [`${a} + ${b} = ${a + b}`, 'total'], `${a + b} °C`], '°C'); });
    q(3, 'tableau', (R) => { const B = R.int(5, 30), D = R.melange([['A', -R.int(30, 90), 'oui'], ['B', B, 'oui'], ['C', R.int(150, 400), 'oui'], ['D', R.int(5, 30), 'non']]), L = ['P', 'Q', 'R', 'S'].map((x, i) => [x, ...D[i].slice(1), D[i][0]]), r = L.find((x) => x[3] === 'B'); return { ...ch(`<p>On a découvert quatre planètes :</p>${tab([['Planète', 'Température', 'Atmosphère'], ...L.map((x) => [x[0], `${n(x[1])} °C`, x[2]])])}<p>Laquelle a le plus de chances d’avoir de l’eau liquide et de la vie ?</p>`, 'Température entre 0 °C et 100 °C, et une atmosphère.', `Planète ${r[0]}`, L.filter((x) => x !== r).map((x) => [`Planète ${x[0]}`, x[2] === 'non' ? 'Elle n’a pas d’atmosphère.' : x[1] < 0 ? 'L’eau y est gelée.' : 'L’eau y est un gaz.']), [[`${n(r[1])} °C`, 'eau liquide possible'], ['atmosphère : oui', 'protection'], `Planète ${r[0]}`]), cle: 't' + B }; });
    q(3, 'vf', (R) => vfl(R, `V | La Terre est la seule planète où l’on connaît de la vie. | On cherche encore ailleurs.
F | L’effet de serre est seulement mauvais. | Sans lui, la Terre serait gelée.
F | Plus une planète est proche du Soleil, plus elle est habitable. | L’eau y serait un gaz.
V | L’eau liquide couvre la plus grande partie de la Terre. | Environ 71 % de la surface.`, 'Ni trop chaud, ni trop froid.'));
    S('mete');
    q(1, 'classer', (R) => cat(R, (t) => `${t} Météo ou climat ?`, ['Météo', 'Climat'], obj(`« Il pleuvra demain à Lille. » | 0 | Un endroit, un moment.
« Il fait 12 °C ce matin. » | 0 | Un moment précis.
« Un orage arrive ce soir. » | 0 | Un moment précis.
« Il a neigé hier à Lyon. » | 0 | Un endroit, un moment.
« À Nice, les hivers sont doux. » | 1 | C’est vrai en moyenne, sur des années.
« Le Sahara est chaud et sec. » | 1 | C’est vrai en moyenne, sur des années.
« En Bretagne, il pleut souvent. » | 1 | C’est vrai en moyenne, sur des années.`), 'Un jour, ou des années ?'));
    q(1, 'duree', (R) => qcm(R, `Pour décrire un climat, sur combien de temps fait-on la moyenne ? | Au moins 30 ans | 1 semaine > C’est de la météo. | 1 an > Une année peut être exceptionnelle. | Il faut une longue période.
Que fait un service de météo ? | Il prévoit le temps des prochains jours | Il étudie le temps d’il y a un siècle > C’est plutôt le travail du climatologue. | Il change le temps > On ne sait pas le faire. | Météo : court terme.`, 'Court ou long ?'));
    q(2, 'moyenne', (R) => { const m = R.int(8, 20), a = R.int(1, 4), b = R.int(1, 4), L = R.melange([m - a, m + a, m - b, m + b]); return num(`Les températures relevées à 6 h, 12 h, 18 h et 24 h sont : ${L.map((x) => `${x} °C`).join(' ; ')}. Quelle est la température moyenne ?`, 'Somme ÷ nombre de mesures', m, [[4 * m, 'Divise par le nombre de mesures.'], [L[1], 'C’est seulement la valeur de 12 h.']], [[`${L.join(' + ')} = ${4 * m}`, 'somme'], [`${4 * m} ÷ 4 = ${m}`, '4 mesures'], `${m} °C`], '°C'); });
    q(2, 'graph', (R) => { const k = R.int(0, 1), V = k ? [8, 9, 12, 15, 19, 23, 26, 26, 22, 17, 12, 9].map((x) => x + R.int(-1, 1)) : [4, 5, 8, 11, 15, 18, 20, 20, 17, 13, 8, 5].map((x) => x + R.int(-1, 1)), N0 = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'], i = R.un([0, 3, 6, 9]), M0 = ['janvier', '', '', 'avril', '', '', 'juillet', '', '', 'octobre'][i]; return num(`<p>Température moyenne de chaque mois dans une ville :</p>${tab([['Mois', 'Température (°C)'], ...[0, 3, 6, 9].map((j) => [['Janvier', '', '', 'Avril', '', '', 'Juillet', '', '', 'Octobre'][j], V[j]])])}<p>Quel est l’écart entre juillet et janvier ?</p>`, 'Plus grand − plus petit', V[6] - V[0], [[V[6] + V[0], 'On soustrait.'], [V[6], 'C’est la température de juillet.']], [[`${V[6]} − ${V[0]} = ${V[6] - V[0]}`, 'juillet − janvier'], `${V[6] - V[0]} °C`], '°C'); });
    q(3, 'raisonner', (R) => qcm(R, `« Il a neigé cette semaine, donc la Terre ne se réchauffe pas. » Quelle est l’erreur ? | Une semaine, c’est de la météo | La neige est chaude > La neige est froide. | Il ne neige plus jamais > Il peut encore neiger. | Le climat se juge sur des dizaines d’années.
Un été est très chaud. Peut-on dire que le climat a changé ? | Non, pas avec un seul été | Oui, un été suffit > Il faut une moyenne sur 30 ans. | Oui, si tout le monde a eu chaud > Ce n’est pas une mesure sur la durée. | Il faut comparer de longues périodes.
Comment montrer que le climat d’une ville change ? | Comparer deux périodes de 30 ans | Comparer deux jours > C’est de la météo. | Demander aux habitants > La mémoire n’est pas une mesure. | On compare des moyennes longues.`, 'Court terme ou long terme ?'));
    q(3, 'vf', (R) => vfl(R, `F | La météo et le climat sont la même chose. | La météo : un moment. Le climat : 30 ans.
V | Une journée froide peut arriver même si le climat se réchauffe. | C’est de la météo.
V | Le climat du Sahara est sec même s’il y pleut un jour. | On regarde la moyenne.
F | On connaît le climat d’une ville après un mois de mesures. | Il faut au moins 30 ans.`, 'Un jour ou 30 ans ?'));
    S('rech');
    q(1, 'agir', (R) => cat(R, (t) => `${t} Est-ce atténuer ou s’adapter ?`, ['Atténuer', 'S’adapter'], obj(`Prendre le train au lieu de l’avion. | 0 | On rejette moins de dioxyde de carbone.
Installer des éoliennes à la place d’une centrale à charbon. | 0 | On rejette moins de dioxyde de carbone.
Moins chauffer sa maison. | 0 | On consomme moins d’énergie.
Construire une digue contre la mer. | 1 | On se protège d’un effet.
Mettre des volets contre la canicule. | 1 | On se protège d’un effet.
Cultiver des plantes qui résistent à la sécheresse. | 1 | On se prépare aux effets.`), 'On réduit la cause, ou on se protège ?'));
    q(1, 'cause', (R) => qcm(R, `Quel gaz se forme quand on brûle du pétrole ? | Le dioxyde de carbone | Le dioxygène > Il est consommé. | Le diazote > Il ne se forme pas ainsi. | C’est un gaz à effet de serre.
Quel gaz rejette l’élevage des vaches ? | Le méthane | Le dioxygène > Les animaux en consomment. | Le diazote > Ce n’est pas un gaz à effet de serre. | C’est un gaz à effet de serre.
Quelle activité rejette le plus de dioxyde de carbone ? | Brûler du charbon | Faire du vélo > On ne brûle pas de combustible. | Lire un livre > Aucune combustion. | Une combustion produit ce gaz.`, 'Que brûle-t-on ?'));
    q(2, 'calcul', (R) => { const a = R.un([100, 120, 150, 200]), k = R.int(3, 9) * 100; return num(`Une voiture rejette ${a} g de dioxyde de carbone par kilomètre. Quelle masse rejette-t-elle pour ${k} km, en kilogrammes ?`, 'Calcule en grammes, puis divise par 1 000.', a * k / 1000, [[a * k, 'C’est en grammes.'], [[k, a], 'On multiplie.']], [[`${k} × ${a} = ${n(a * k)} g`, `${a} g par km`], [`${n(a * k)} ÷ 1 000 = ${n(a * k / 1000)}`, '1 000 g = 1 kg'], `${n(a * k / 1000)} kg`], 'kg'); });
    q(2, 'mer', (R) => { const m = R.int(3, 5), k = R.int(2, 8) * 10; return num(`Le niveau de la mer monte de ${m} mm par an. De combien de centimètres monterait-il en ${k} ans, au même rythme ?`, 'Calcule en mm, puis convertis.', m * k / 10, [[m * k, 'C’est en millimètres.'], [m * k / 100, '1 cm = 10 mm.']], [[`${k} × ${m} = ${m * k} mm`, `${m} mm par an`], [`${m * k} ÷ 10 = ${n(m * k / 10)}`, '10 mm = 1 cm'], `${n(m * k / 10)} cm`], 'cm'); });
    q(3, 'raison', (R) => qcm(R, `Pourquoi planter des arbres aide-t-il à atténuer ? | Ils absorbent du dioxyde de carbone | Ils produisent du froid > Ils font de l’ombre, pas de froid. | Ils arrêtent les éruptions > Cela n’a pas de rapport. | Ils l’utilisent pour grandir.
Un glaçon flotte dans un verre plein. Il fond. Que fait le niveau de l’eau ? | Il ne change presque pas | Il déborde > La partie sous l’eau prenait déjà la place. | Il baisse beaucoup > L’eau du glaçon reste dans le verre. | C’est la glace posée sur la terre qui fait monter la mer.
L’effet de serre est naturel. Pourquoi parle-t-on d’un problème ? | Il devient trop fort | Il disparaît > Il augmente. | Il refroidit la Terre > Il la réchauffe. | On ajoute des gaz à effet de serre.`, 'Cause, puis effet.'));
    q(3, 'vf', (R) => vfl(R, `V | La température moyenne de la Terre a augmenté depuis 1900. | D’environ 1,1 °C.
F | +1 °C en moyenne sur la Terre ne change rien. | Les glaciers fondent et les canicules sont plus fréquentes.
F | Le trou dans la couche d’ozone est la cause principale du réchauffement. | Ce sont les gaz à effet de serre en excès.
V | La vapeur d’eau est un gaz à effet de serre. | C’est le principal gaz naturel.`, 'Mesures, causes, effets.'));
  });
  if (typeof module !== 'undefined') module.exports = c;
})();
