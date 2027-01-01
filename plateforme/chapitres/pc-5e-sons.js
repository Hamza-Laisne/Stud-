// Physique-chimie, 5e : Les signaux sonores
(() => {
  const K = typeof require === 'function' ? require('../kit') : Kit, { obj, vfl, n, arr, tab, ch, num, maj, cat, qcm } = K;
  const VS = [['l’air', 340], ['l’eau', 1500], ['l’acier', 5000]];
  const c = K.chapitre({ matiere: 'physique-chimie', niveau: '5e', id: 'sons-5e', code: 'son5', titre: 'Les signaux sonores', intro: 'D’où vient un son, comment il avance, et quand il devient dangereux.', themes: [
    ['prod', 'Produire et recevoir', 'Une vibration', 'émetteur → récepteur', ['Un son vient d’un objet qui vibre.', 'Émetteur : il produit le son.', 'Récepteur : l’oreille, le microphone.'], ['Une guitare', ['la corde vibre', 'émetteur'], ['l’oreille capte', 'récepteur'], 'Corde → oreille'], 'Une corde immobile ne fait aucun son.'],
    ['prop', 'La propagation', 'Il faut de la matière', 'air, eau, acier', ['Le son a besoin d’un solide, d’un liquide ou d’un gaz.', 'Dans le vide, pas de son.', 'La vibration avance, la matière reste sur place.'], ['Une sonnette sous une cloche vidée de son air', ['plus d’air', 'rien à faire vibrer'], 'On la voit, on ne l’entend plus'], 'La lumière, elle, traverse le vide.'],
    ['vite', 'La vitesse du son', 'Orage et écho', '340 m/s', ['Dans l’air : 340 m/s.', 'd = v × t et t = d ÷ v', 'Écho : aller et retour, donc deux fois la distance.'], ['Tonnerre 5 s après l’éclair', ['340 × 5 = 1 700', 'vitesse × durée'], '1 700 m'], 'Pour un écho, on divise la distance par 2.'],
    ['nive', 'Le niveau sonore', 'En décibels', 'dB, oreille', ['On le mesure avec un sonomètre, en décibels (dB).', 'Danger : niveau élevé et longue durée.', 'Les dégâts sont définitifs.'], ['Un concert à 105 dB', ['105 > 80', 'zone dangereuse'], 'Bouchons et pauses'], 'Une oreille abîmée ne guérit pas.'],
  ] }, (q, S) => {
    S('prod');
    q(1, 'vibre', (R) => { const [o, r, w] = R.un([['une guitare', 'La corde', ['Le manche', 'La main']], ['un tambour', 'La peau', ['Les baguettes', 'Le pied']], ['un haut-parleur', 'La membrane', ['Le fil', 'La prise']], ['une voix', 'Les cordes vocales', ['Les dents', 'Les oreilles']]]); return ch(`Qu’est-ce qui vibre pour produire le son d’${o} ?`.replace('d’un tambour', 'd’un tambour'), 'Quelle partie bouge très vite ?', r, w.map((x) => [x, 'Ce n’est pas cette partie qui produit la vibration.']), ['Un son vient d’un objet qui vibre.', r]); });
    q(1, 'role', (R) => cat(R, (t) => `${maj(t)} : émetteur ou récepteur sonore ?`, ['Émetteur', 'Récepteur'], obj(`une cloche | 0 | Elle produit le son.
un haut-parleur | 0 | Il produit le son.
une voix | 0 | Elle produit le son.
une sirène | 0 | Elle produit le son.
l’oreille | 1 | Elle capte le son.
un microphone | 1 | Il capte le son.`), 'Produit-il ou capte-t-il le son ?'));
    q(2, 'arret', (R) => qcm(R, `On pose la main sur une cymbale qui sonne : le son s’arrête. Pourquoi ? | La cymbale ne vibre plus | La main absorbe l’air > La main bloque la vibration. | Le son entre dans la main > C’est la vibration qui s’arrête. | Plus de vibration, plus de son.
On saupoudre du sel sur la membrane d’un haut-parleur en marche. Que voit-on ? | Le sel saute | Le sel fond > Rien ne le chauffe. | Le sel reste immobile > La membrane vibre. | La membrane fait des allers et retours très rapides.
Un diapason qui sonne touche la surface de l’eau. Que voit-on ? | L’eau est éclaboussée | Rien > Ses branches vibrent. | L’eau devient chaude > Ce n’est pas une source de chaleur. | Cela prouve qu’il vibre.`, 'Un son, c’est une vibration.'));
    q(2, 'signal', (R) => qcm(R, `Une sirène de pompiers retentit. Quelle est l’information ? | Il faut laisser passer le véhicule | Le son grave puis aigu > C’est le signal. | La sirène > C’est l’émetteur. | L’information est le message.
Un radar de recul émet des bips de plus en plus rapprochés. Quelle est l’information ? | L’obstacle est de plus en plus proche | Le bip > C’est le signal. | Le radar > C’est l’émetteur. | Le rythme porte l’information.`, 'Quel est le message ?'));
    q(3, 'ultrason', (R) => qcm(R, `Un sifflet pour chien semble muet, mais le chien réagit. Pourquoi ? | Il produit des ultrasons | Il ne produit rien > Le chien l’entend. | Il produit de la lumière > C’est un signal sonore. | Ces sons sont trop aigus pour nous.
Comment une chauve-souris repère-t-elle un insecte dans le noir ? | Par l’écho de ses ultrasons | Par la lumière de l’insecte > Il fait noir. | Par la chaleur de l’air > Elle utilise des sons. | Elle écoute le son qui revient.
À quoi servent les ultrasons en médecine ? | À faire des échographies | À faire des radiographies > Elles utilisent des rayons X. | À mesurer la température > On utilise un thermomètre. | Les échos dessinent l’image.`, 'Trop aigus pour l’oreille humaine.'));
    q(3, 'vf', (R) => vfl(R, `V | Tout son vient d’un objet qui vibre. | Sans vibration, pas de son.
F | Un microphone produit des sons. | Il les capte.
V | Un signal sonore transporte une information. | Une sonnerie, par exemple.
F | L’oreille humaine entend tous les sons. | Pas les ultrasons.`, 'Vibrer, émettre, recevoir.'));
    S('prop');
    q(1, 'passe', (R) => cat(R, (t) => `Le son peut-il se propager dans ${t} ?`, ['Oui', 'Non'], obj(`l’eau | 0 | C’est un liquide : il y a de la matière.
un rail en acier | 0 | C’est un solide : il y a de la matière.
l’air | 0 | C’est un gaz : il y a de la matière.
un mur | 0 | C’est un solide : il y a de la matière.
le vide | 1 | Il n’y a rien à faire vibrer.
l’espace entre la Terre et la Lune | 1 | Il n’y a presque pas de matière.`), 'Y a-t-il de la matière ?'));
    q(1, 'cloche', (R) => qcm(R, `On retire l’air autour d’une sonnette sous une cloche en verre. Qu’observe-t-on ? | On la voit, mais on ne l’entend plus | On l’entend mieux > Le son a besoin d’air. | On ne la voit plus > La lumière traverse le vide. | Le son ne traverse pas le vide.
On remet l’air sous la cloche à vide. Que se passe-t-il ? | On entend de nouveau la sonnette | Rien ne change > L’air transporte le son. | La sonnette s’arrête > Elle fonctionnait déjà. | Le son a de nouveau un milieu.
Au cinéma, un vaisseau explose dans l’espace avec un grand bruit. Est-ce réaliste ? | Non, il n’y a pas de son dans le vide | Oui, l’explosion est très forte > Sans matière, aucun son ne passe. | Oui, mais le son arrive plus tard > Il n’arrive jamais. | Il n’y a pas d’air.`, 'Pas de matière, pas de son.'));
    q(2, 'particules', (R) => qcm(R, `Quand on parle, l’air de la bouche voyage-t-il jusqu’à l’oreille de l’autre ? | Non, c’est la vibration qui avance | Oui, il apporte le son > Les particules restent à peu près sur place. | Oui, mais lentement > L’air ne fait pas le trajet. | Chaque particule pousse sa voisine.
Une rangée de dominos tombe. À quoi cela ressemble-t-il ? | À la propagation du son | À un courant d’air > Les dominos restent à leur place. | Au vide > Il y a bien des dominos. | Le mouvement passe de l’un à l’autre.
Pourquoi n’y a-t-il pas de son dans le vide ? | Il n’y a pas de particules à faire vibrer | Il y fait trop froid > La température n’est pas en cause. | La lumière le bloque > Elle ne gêne pas le son. | La vibration ne peut pas passer.`, 'Les particules se poussent.'));
    q(2, 'lequel', (R) => { const [a, b] = R.melange(VS).slice(0, 2), m = a[1] > b[1] ? a : b, o = m === a ? b : a; return { ...ch(`${tab([['Milieu', 'Vitesse du son'], ...VS.map((x) => [maj(x[0]), `${n(x[1])} m/s`])])}<p>On tape au bout d’un long tuyau rempli. Où le son arrive-t-il en premier : dans ${a[0]} ou dans ${b[0]} ?</p>`, 'Le plus rapide arrive en premier.', `Dans ${m[0]}`, [[`Dans ${o[0]}`, `${n(o[1])} m/s < ${n(m[1])} m/s`]], [[`${n(m[1])} > ${n(o[1])}`, 'vitesse en m/s'], `Dans ${m[0]}`]), deux: 1 }; });
    q(3, 'rail', (R) => { const d = R.un([1700, 3400, 5100]), k = R.int(0, 1), v = k ? 5000 : 340, t = arr(d / v); return num(`On frappe un long rail en acier à ${n(d)} m d’une personne. En combien de secondes le son arrive-t-il par ${k ? 'l’acier (5 000 m/s)' : 'l’air (340 m/s)'} ?`, 'Distance ÷ vitesse', t, [[[v, d], 'C’est distance ÷ vitesse.'], [arr(d / (k ? 340 : 5000)), `C’est la durée par ${k ? 'l’air' : 'l’acier'}.`]], [[`${n(d)} ÷ ${n(v)} = ${n(t)}`, 'd ÷ v'], `${n(t)} s`], 's'); });
    q(3, 'vf', (R) => vfl(R, `F | Le son va plus vite dans l’air que dans l’eau. | 340 m/s contre 1 500 m/s.
V | On peut entendre sous l’eau. | L’eau transmet le son.
F | La lumière a besoin d’air, comme le son. | Elle traverse le vide.
V | Le son ne se propage pas entre deux vaisseaux dans l’espace. | Il n’y a pas de matière.`, 'Son : il faut de la matière.'));
    S('vite');
    q(1, 'orage', (R) => { const t = R.int(2, 12); return num(`Le tonnerre arrive ${t} s après l’éclair. À quelle distance est l’orage ? (Son : 340 m/s)`, 'Vitesse × durée', 340 * t, [[340, 'C’est pour 1 s.'], [[340, t], 'On multiplie.']], [['d = v × t', 'formule'], [`340 × ${t} = ${n(340 * t)}`, 'm/s et s'], `${n(340 * t)} m`], 'm'); });
    q(1, 'duree', (R) => { const t = R.un([0.5, 2, 3, 4, 5, 1.5, 2.5]), d = 340 * t; return num(`Un feu d’artifice éclate à ${n(d)} m. Combien de temps le son met-il pour arriver ? (Son : 340 m/s)`, 'Distance ÷ vitesse', t, [[[340, d], 'C’est distance ÷ vitesse.'], [d * 340, 'On divise.']], [['t = d ÷ v', 'formule'], [`${n(d)} ÷ 340 = ${n(t)}`, 'm et m/s'], `${n(t)} s`], 's'); });
    q(2, 'echo', (R) => { const t = R.un([1, 2, 3, 4, 0.5]), D = 340 * t; return num(`Une personne crie face à une falaise. Elle entend l’écho ${n(t)} s plus tard. À quelle distance est la falaise ? (Son : 340 m/s)`, 'Le son fait un aller-retour.', D / 2, [[D, 'C’est la distance aller et retour.'], [D * 2, 'On divise par 2.']], [[`340 × ${n(t)} = ${n(D)}`, 'aller et retour'], [`${n(D)} ÷ 2 = ${n(D / 2)}`, 'aller seulement'], `${n(D / 2)} m`], 'm'); });
    q(2, 'vitesse', (R) => { const [v, m] = R.un([[340, 'l’air'], [1500, 'l’eau de mer'], [5000, 'l’acier'], [3000, 'le béton']]), t = R.un([2, 3, 4, 0.5]); return num(`Un son parcourt ${n(v * t)} m en ${n(t)} s dans ${m}. Quelle est sa vitesse, en m/s ?`, 'Distance ÷ durée', v, [[v * t * t, 'On divise.'], [v * t, 'C’est la distance.']], [['v = d ÷ t', 'formule'], [`${n(v * t)} ÷ ${n(t)} = ${n(v)}`, 'm et s'], `${n(v)} m/s`], 'm/s'); });
    q(3, 'sonar', (R) => { const t = R.un([0.2, 0.4, 0.6, 1, 2]), D = 1500 * t; return num(`Un sonar envoie un son vers le fond de la mer. Le son revient après ${n(t)} s. Quelle est la profondeur ? (Son dans l’eau : 1 500 m/s)`, 'Aller-retour, dans l’eau', D / 2, [[D, 'C’est la distance aller et retour.'], [340 * t / 2, 'Le son est dans l’eau : 1 500 m/s.']], [[`1 500 × ${n(t)} = ${n(D)}`, 'aller et retour'], [`${n(D)} ÷ 2 = ${n(D / 2)}`, 'aller seulement'], `${n(D / 2)} m`], 'm'); });
    q(3, 'vf', (R) => vfl(R, `V | Si le tonnerre arrive 3 s après l’éclair, l’orage est à environ 1 km. | 340 × 3 = 1 020 m.
F | Un écho parcourt une seule fois la distance. | Il fait un aller-retour.
F | On entend l’éclair avant de le voir. | La lumière est bien plus rapide.
V | Au stade, on voit le coup de pied avant de l’entendre. | Le son met du temps à arriver.`, '340 m par seconde.'));
    S('nive');
    q(1, 'zone', (R) => { const L = [['une conversation', 60, 0], ['une bibliothèque', 30, 0], ['une cantine bruyante', 75, 0], ['un casque au maximum', 100, 1], ['un concert', 105, 1], ['une boîte de nuit', 102, 1], ['un avion au décollage, tout près', 130, 2], ['un pétard à côté de l’oreille', 140, 2]], [x, d, k] = R.un(L), N0 = ['Sans danger', 'Dangereux si cela dure', 'Dégâts immédiats']; return ch(`Repères : en dessous de 80 dB, sans danger. De 80 à 120 dB, dangereux si cela dure. Au-dessus de 120 dB, dégâts immédiats. Et ${x}, à ${d} dB ?`, 'Compare à 80 et à 120.', N0[k], N0.filter((_, j) => j !== k).map((y) => [y, k === 0 ? `${d} < 80` : k === 1 ? `80 < ${d} < 120` : `${d} > 120`]), [[k === 0 ? `${d} < 80` : k === 1 ? `80 < ${d} < 120` : `${d} > 120`, 'en dB'], N0[k]]); });
    q(1, 'outil', (R) => qcm(R, `Avec quel appareil mesure-t-on un niveau sonore ? | Un sonomètre | Un voltmètre > Il mesure une tension. | Un chronomètre > Il mesure une durée. | En décibels.
Dans quelle unité mesure-t-on un niveau sonore ? | Le décibel | Le mètre par seconde > C’est une vitesse. | Le joule > C’est une énergie. | Symbole : dB.`, 'Décibel : dB.'));
    q(2, 'proteger', (R) => qcm(R, `Quel geste protège le mieux l’oreille à un concert ? | Porter des bouchons | Se placer près des enceintes > Le niveau est plus fort. | Boire de l’eau > Cela ne protège pas l’oreille. | On s’éloigne aussi et on fait des pauses.
Après un concert, une oreille siffle. Qu’est-ce que cela indique ? | L’oreille a souffert | L’oreille se repose > C’est un signal d’alerte. | La musique continue > Il n’y a plus de source. | Ce sifflement s’appelle un acouphène.
Pourquoi un dégât de l’oreille est-il grave ? | Les cellules détruites ne repoussent pas | Il guérit en une semaine > Il est définitif. | Il rend la vue floue > L’oreille n’est pas l’œil. | La perte d’audition est définitive.`, 'Moins fort, moins longtemps, plus loin.'));
    q(2, 'duree', (R) => { const D = [[80, '8 h'], [89, '1 h'], [95, '15 min'], [101, '4 min']], [d, r] = R.un(D); return { ...ch(`${tab([['Niveau', 'Durée maximale par jour'], ...D.map((x) => [`${x[0]} dB`, x[1]])])}<p>On écoute de la musique à ${d} dB. Combien de temps au maximum, sans protection ?</p>`, 'Lis la bonne ligne.', r, D.filter((x) => x[1] !== r).map((x) => [x[1], `C’est pour ${x[0]} dB.`]), [[`${d} dB`, 'ligne du tableau'], r]), cle: 'd' + d }; });
    q(3, 'trois', (R) => { const d = R.un([80, 83, 86, 89, 92]), t = { 80: 480, 83: 240, 86: 120, 89: 60, 92: 30 }[d], k = R.int(1, 2); return num(`Chaque fois que le niveau augmente de 3 dB, la durée sans danger est divisée par 2. Elle est de ${t} min à ${d} dB. Combien de minutes à ${d + 3 * k} dB ?`, `+ ${3 * k} dB : combien de fois 3 dB ?`, t / 2 ** k, [[t * 2 ** k, 'Plus fort : moins longtemps.'], [k === 1 ? t : t / 2, k === 1 ? 'Le niveau a augmenté.' : 'Il y a deux fois 3 dB.']], [[`${3 * k} ÷ 3 = ${k}`, `${k} fois 3 dB`], [`${t}${' ÷ 2'.repeat(k)} = ${n(t / 2 ** k)}`, 'moitié à chaque fois'], `${n(t / 2 ** k)} min`], 'min'); });
    q(3, 'vf', (R) => vfl(R, `V | Un niveau moyen peut abîmer l’oreille si on l’écoute très longtemps. | La durée compte aussi.
F | L’oreille guérit toujours après quelques jours. | Les cellules détruites ne repoussent pas.
V | S’éloigner d’une enceinte diminue le niveau sonore. | Le son s’affaiblit avec la distance.
F | Si on n’a pas mal, il n’y a pas de danger. | Le danger commence bien avant la douleur.`, 'Niveau et durée.'));
  });
  if (typeof module !== 'undefined') module.exports = c;
})();
