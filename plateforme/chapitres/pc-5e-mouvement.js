// Physique-chimie, 5e : Mouvement et vitesse
(() => {
  const K = typeof require === 'function' ? require('../kit') : Kit, { obj, vfl, n, arr, ch, num, cat, quel, qcm, pos } = K;
  const c = K.chapitre({ matiere: 'physique-chimie', niveau: '5e', id: 'mouvement-pc-5e', code: 'mou5', titre: 'Mouvement et vitesse', intro: 'Décrire un trajet, calculer une vitesse, lire une chronophotographie.', themes: [
    ['traj', 'Trajectoire', 'Et par rapport à quoi ?', 'droite, cercle, courbe', ['Rectiligne : une droite.', 'Circulaire : un cercle ou un arc de cercle.', 'Curviligne : une courbe quelconque.', 'On décrit toujours par rapport à un objet.'], ['Un passager assis dans un train', ['par rapport au train', 'immobile'], ['par rapport au quai', 'en mouvement'], 'Cela dépend de la référence'], 'La trajectoire est une ligne, pas une vitesse.'],
    ['vect', 'Direction, sens, valeur', 'Trois informations', 'verticale, vers le haut', ['Direction : la droite suivie.', 'Sens : de quel côté on va.', 'Valeur : par exemple 50 km/h.'], ['Deux ascenseurs, l’un monte, l’autre descend', ['verticale', 'même direction'], ['haut et bas', 'sens opposés'], 'Vitesses différentes'], 'Dans la vie courante, on confond direction et sens.'],
    ['calc', 'Calculer', 'Vitesse, distance, durée', 'v = d ÷ t', ['v = d ÷ t', 'd = v × t', 't = d ÷ v', '1 m/s = 3,6 km/h'], ['450 km en 2,5 h', ['450 ÷ 2,5 = 180', 'distance ÷ durée'], '180 km/h'], '2 h 30 min = 2,5 h, pas 2,30 h.'],
    ['chro', 'Uniforme ou non', 'Lire les positions', 'points espacés', ['Points réguliers : uniforme.', 'Points de plus en plus éloignés : accéléré.', 'Points de plus en plus proches : ralenti.'], ['Des points qui se resserrent', ['distances plus petites', 'même durée à chaque fois'], 'Mouvement ralenti'], 'La durée entre deux points est toujours la même.'],
  ] }, (q, S) => {
    const TJ = obj(`la cabine d’un ascenseur | 0 | Elle suit une droite verticale.
une pomme qui tombe d’un arbre | 0 | Elle suit une droite verticale.
une boule de bowling lancée tout droit | 0 | Elle suit une droite.
une nacelle de grande roue | 1 | Elle décrit un cercle.
la pointe d’une aiguille d’horloge | 1 | Elle décrit un cercle.
un cheval de manège | 1 | Il décrit un cercle.
un ballon de basket lancé vers le panier | 2 | Il suit une courbe.
une feuille morte dans le vent | 2 | Elle suit une courbe quelconque.
un slalomeur à skis | 2 | Il suit une courbe.`);
    S('traj');
    q(1, 'type', (R) => cat(R, (t) => `Quelle est la trajectoire ${t.replace(/^la /, 'de la ').replace(/^(une?) /, 'd’$1 ')} ?`, ['Rectiligne', 'Circulaire', 'Curviligne'], TJ, 'Dessine la ligne suivie.'));
    q(1, 'ref', (R) => { const D = [['Un passager est assis dans un bus qui roule.', [['au bus', 0], ['à la route', 1], ['au siège', 0], ['à un arrêt de bus', 1]]], ['Une valise est posée sur un tapis roulant qui avance.', [['au tapis', 0], ['au sol', 1], ['au mur', 1]]], ['Un pilote est assis dans un avion en vol.', [['à l’avion', 0], ['au sol', 1], ['à la tour de contrôle', 1]]]], [t, L] = R.un(D), [r, m] = R.un(L), e = m ? 'Sa position change par rapport à cet objet.' : 'Sa position ne change pas par rapport à cet objet.'; return { ...ch(`${t} Par rapport ${r}, est-${/^Une/.test(t) ? 'elle' : 'il'} immobile ou en mouvement ?`, 'La distance à cet objet change-t-elle ?', m ? 'En mouvement' : 'Immobile', [[m ? 'Immobile' : 'En mouvement', e]], [e, m ? 'En mouvement' : 'Immobile']), deux: 1 }; });
    q(2, 'quel', (R) => quel(R, ['Quel objet a une trajectoire rectiligne ?', 'Quel objet a une trajectoire circulaire ?', 'Quel objet a une trajectoire curviligne ?'], TJ, 'Droite, cercle ou courbe ?'));
    q(2, 'train', (R) => qcm(R, `Deux trains roulent côte à côte à la même vitesse, dans le même sens. Comment est le second train pour un passager du premier ? | Immobile | Très rapide > La distance entre eux ne change pas. | En marche arrière > Il va à la même vitesse. | Ils restent côte à côte.
Tu marches vers l’avant d’un train qui avance. Par rapport au quai, tu vas… | Plus vite que le train | À la même vitesse que le train > Tu avances aussi dans le train. | Moins vite que le train > Il faudrait marcher vers l’arrière. | Les deux mouvements s’ajoutent.
Tu marches vers le haut d’un escalator qui descend, à la même vitesse que lui. Par rapport au sol, tu… | Ne bouges pas | Montes > L’escalator te ramène autant. | Descends > Tu montes autant qu’il descend. | Les deux mouvements se compensent.`, 'Précise l’objet de référence.'));
    q(3, 'tapis', (R) => { const a = R.int(3, 6), b = R.int(2, 3), s = R.int(0, 1); return num(`Un tapis roulant avance à ${b} km/h par rapport au sol. Une personne marche dessus à ${a} km/h, dans ${s ? 'le même sens' : 'le sens contraire'}. Quelle est sa vitesse par rapport au sol ?`, s ? 'Les deux vitesses s’ajoutent.' : 'Les deux sens sont opposés.', s ? a + b : a - b, [[s ? a - b : a + b, s ? 'Même sens : on ajoute.' : 'Sens contraires : on soustrait.'], [a, 'C’est la vitesse par rapport au tapis.']], [[`${a} ${s ? '+' : '−'} ${b} = ${s ? a + b : a - b}`, s ? 'même sens' : 'sens contraires'], `${s ? a + b : a - b} km/h`], 'km/h'); });
    q(3, 'vf', (R) => vfl(R, `F | Un objet immobile l’est pour tout le monde. | Cela dépend de la référence.
V | Une trajectoire circulaire peut être un arc de cercle. | Pas besoin du cercle entier.
V | La valve d’une roue de vélo a une trajectoire circulaire par rapport au cadre. | Elle tourne autour de l’axe.
F | Une trajectoire rectiligne veut dire une vitesse constante. | La ligne ne dit rien sur la vitesse.`, 'Par rapport à quoi ?'));
    S('vect');
    q(1, 'quoi', (R) => cat(R, (t) => `« ${t} » Est-ce une direction, un sens ou une valeur ?`, ['Une direction', 'Un sens', 'Une valeur'], obj(`Verticale | 0 | C’est une droite, sans côté choisi.
Horizontale | 0 | C’est une droite, sans côté choisi.
Celle de la route droite | 0 | C’est une droite, sans côté choisi.
Vers le haut | 1 | On dit de quel côté on va.
De Paris vers Lyon | 1 | On dit de quel côté on va.
Vers la gauche | 1 | On dit de quel côté on va.
50 km/h | 2 | C’est un nombre avec une unité.
12 m/s | 2 | C’est un nombre avec une unité.`), 'Une droite, un côté ou un nombre ?'));
    q(1, 'manque', (R) => { const N0 = ['La direction', 'Le sens', 'La valeur'], [t, r, A] = R.un([['Un ascenseur se déplace verticalement, à 2 m/s.', 1, [['verticalement', 'direction donnée'], ['2 m/s', 'valeur donnée']]], ['Une balle tombe verticalement, vers le bas.', 2, [['verticalement', 'direction donnée'], ['vers le bas', 'sens donné']]], ['Un train roule sur une ligne droite Paris – Lille, à 300 km/h.', 1, [['ligne Paris – Lille', 'direction donnée'], ['300 km/h', 'valeur donnée']]], ['Une voiture roule de Nantes vers Rennes, sur une route droite.', 2, [['route droite', 'direction donnée'], ['vers Rennes', 'sens donné']]]]); return ch(`« ${t} » Quelle information manque pour décrire la vitesse ?`, 'Direction, sens, valeur', N0[r], N0.filter((_, j) => j !== r).map((x) => [x, x === 'Le sens' ? 'Il est donné.' : 'Elle est donnée.']), [...A, N0[r]]); });
    q(2, 'compare', (R) => { const A = [['vers la droite', 0, 50], ['vers la gauche', 1, 50], ['vers la droite', 0, 80], ['vers la gauche', 1, 80]], [a, b] = R.melange(A).slice(0, 2), ms = a[1] === b[1], mv = a[2] === b[2], r = ms ? 'Elles ont des valeurs différentes' : mv ? 'Elles ont des sens opposés' : 'Elles ont des sens et des valeurs différents', P = ['Elles ont des valeurs différentes', 'Elles ont des sens opposés', 'Elles ont des sens et des valeurs différents', 'Elles sont identiques']; return ch(`Sur une route droite, une voiture va ${a[0]} à ${a[2]} km/h, une autre ${b[0]} à ${b[2]} km/h. Compare leurs vitesses.`, 'Compare le sens, puis la valeur.', r, P.filter((x) => x !== r).map((x) => [x, `Sens : ${ms ? 'le même' : 'opposés'}. Valeur : ${mv ? 'la même' : 'différentes'}.`]), [[`sens : ${ms ? 'le même' : 'opposés'}`, `${a[0]}, ${b[0]}`], [`valeur : ${mv ? 'la même' : 'différente'}`, `${a[2]} et ${b[2]} km/h`], r]); });
    q(2, 'virage', (R) => qcm(R, `Une voiture prend un virage en restant à 30 km/h. Qu’est-ce qui change ? | La direction de sa vitesse | La valeur de sa vitesse > Elle reste à 30 km/h. | Rien > Elle tourne. | La droite suivie change à chaque instant.
Une balle est lancée vers le haut puis retombe au même endroit. Qu’est-ce qui reste identique ? | La direction | Le sens > Il passe de « haut » à « bas ». | La valeur > Elle diminue puis augmente. | La balle reste sur une droite verticale.
Une nacelle de grande roue tourne à vitesse constante. Sa direction change-t-elle ? | Oui, sans arrêt | Non, la valeur est constante > La valeur ne dit rien sur la direction. | Seulement en haut > Elle change à chaque instant. | La trajectoire est un cercle.`, 'Direction, sens ou valeur ?'));
    q(3, 'fleche', (R) => { const D = [[1, 0, 'Horizontale, vers la droite'], [-1, 0, 'Horizontale, vers la gauche'], [0, 1, 'Verticale, vers le haut'], [0, -1, 'Verticale, vers le bas']], k = R.int(0, 3), [x, y, r] = D[k], l = R.int(2, 4), L = R.int(1, 2) * 10, e = `<p>1 cm représente ${L} m/s. La flèche de vitesse mesure ${l} cm, elle est ${r.toLowerCase().replace(',', '').replace('vers', 'et va vers')}.</p>`; return num(`${e}<p>Quelle est la valeur de la vitesse, en m/s ?</p>`, `${l} cm, c’est ${l} fois 1 cm.`, l * L, [[l, 'C’est la longueur de la flèche.'], [L, 'C’est pour 1 cm.']], [[`${l} × ${L} = ${l * L}`, `1 cm pour ${L} m/s`], `${l * L} m/s`], 'm/s'); });
    q(3, 'vf', (R) => vfl(R, `V | Deux objets peuvent avoir la même direction et des sens opposés. | Un ascenseur qui monte, un autre qui descend.
F | Deux voitures à 50 km/h ont toujours la même vitesse. | Le sens ou la direction peut changer.
F | « Vers le nord » est une valeur. | C’est un sens.
V | Il y a deux sens possibles sur une même droite. | Un de chaque côté.`, 'Une droite, un côté, un nombre.'));
    S('calc');
    q(1, 'v', (R) => { const v = R.un([60, 70, 80, 90, 110, 120]), t = R.un([2, 3, 4, 1.5, 2.5]), d = v * t; return num(`Une voiture parcourt ${n(d)} km en ${n(t)} h. Quelle est sa vitesse moyenne ?`, 'Distance ÷ durée', v, [[d * t, 'On divise.'], [d, 'C’est la distance.']], [['v = d ÷ t', 'formule'], [`${n(d)} ÷ ${n(t)} = ${v}`, 'km et h'], `${v} km/h`], 'km/h'); });
    q(1, 'd', (R) => { const v = R.int(2, 9), t = R.int(5, 40); return num(`Une personne court à ${v} m/s pendant ${t} s. Quelle distance parcourt-elle ?`, `${v} m à chaque seconde`, v * t, [[[t, v], 'On multiplie.'], [v + t, 'On multiplie.']], [['d = v × t', 'formule'], [`${v} × ${t} = ${v * t}`, 'm/s et s'], `${v * t} m`], 'm'); });
    q(2, 't', (R) => { const v = R.un([4, 5, 15, 20, 80, 100]), t = R.un([2, 3, 5, 0.5, 1.5]), d = v * t; return num(`Combien d’heures faut-il pour parcourir ${n(d)} km à ${v} km/h ?`, 'Distance ÷ vitesse', t, [[d * v, 'On divise.'], [[v, d], 'C’est distance ÷ vitesse.']], [['t = d ÷ v', 'formule'], [`${n(d)} ÷ ${v} = ${n(t)}`, 'km et km/h'], `${n(t)} h`], 'h'); });
    q(2, 'convertir', (R) => { const m = R.int(1, 15) * 5, k = R.int(0, 1), a = k ? m : arr(3.6 * m), b = k ? arr(3.6 * m) : m; return num(k ? `Convertis ${a} m/s en km/h.` : `Convertis ${n(a)} km/h en m/s.`, '1 m/s = 3,6 km/h', b, [[k ? arr(a / 3.6) : arr(a * 3.6), k ? 'Vers les km/h, on multiplie.' : 'Vers les m/s, on divise.']], [[`${n(a)} ${k ? '×' : '÷'} 3,6 = ${n(b)}`, k ? 'm/s vers km/h' : 'km/h vers m/s'], `${n(b)} ${k ? 'km/h' : 'm/s'}`], k ? 'km/h' : 'm/s'); });
    q(3, 'minutes', (R) => { const [m, h] = R.un([[30, 0.5], [15, 0.25], [45, 0.75], [90, 1.5], [6, 0.1], [12, 0.2]]), v = R.un([20, 40, 60, 80, 100]), d = arr(v * h); return num(`Un cycliste ou une voiture parcourt ${n(d)} km en ${m} min. Quelle est la vitesse moyenne, en km/h ?`.replace('Un cycliste ou une voiture', v > 20 ? 'Une voiture' : 'Un cycliste'), 'Mets la durée en heures.', v, [[[d, m], 'La durée doit être en heures.'], [arr(d * m), 'La durée doit être en heures.']], [[`${m} ÷ 60 = ${n(h)}`, 'en heures'], [`${n(d)} ÷ ${n(h)} = ${v}`, 'distance ÷ durée'], `${v} km/h`], 'km/h'); });
    q(3, 'vf', (R) => vfl(R, `F | 2 h 30 min = 2,30 h. | 2,5 h : 30 min est une demi-heure.
V | 10 m/s est plus rapide que 30 km/h. | 10 × 3,6 = 36 km/h.
F | À 60 km/h, on parcourt 60 km en une minute. | 1 km en une minute.
V | La vitesse moyenne peut être de 50 km/h même si on s’est arrêté. | C’est une moyenne sur tout le trajet.`, 'Vérifie les unités.'));
    S('chro');
    const mk = (R, k) => { const X = [0]; let p0 = k === 2 ? 7 : k === 1 ? 1 : 4, s = k === 2 ? -1 : k === 1 ? 1 : 0; for (let i = 0; i < 6; i++) { X.push(X.at(-1) + p0); p0 += s; } return X; };
    const TY = ['Uniforme', 'Accéléré', 'Ralenti'], EX = ['Les points sont régulièrement espacés.', 'Les points sont de plus en plus éloignés.', 'Les points sont de plus en plus proches.'];
    q(1, 'lire', (R) => { const k = R.int(0, 2); return { ...ch(`<p>L’objet va de la gauche vers la droite. Comment est son mouvement ?</p>${pos(mk(R, k))}`, 'Regarde l’écart entre les points.', TY[k], TY.filter((_, j) => j !== k).map((x) => [x, EX[k]]), [EX[k], TY[k]]), cle: 'c' + k }; });
    q(1, 'vie', (R) => cat(R, (t) => `${t} Comment est le mouvement ?`, TY, obj(`Une voiture démarre au feu vert. | 1 | Sa vitesse augmente.
Une pomme tombe d’un arbre. | 1 | Sa vitesse augmente.
Un train freine en gare. | 2 | Sa vitesse diminue.
Un ballon monte après le tir. | 2 | Sa vitesse diminue.
Une voiture roule à 90 km/h au régulateur. | 0 | Sa vitesse reste la même.
Un escalator avance. | 0 | Sa vitesse reste la même.`), 'La vitesse augmente, diminue ou reste la même ?'));
    q(2, 'distances', (R) => { const k = R.int(0, 2), a = R.int(3, 8), d = R.int(1, 3), L = k === 0 ? [a, a, a, a] : k === 1 ? [a, a + d, a + 2 * d, a + 3 * d] : [a + 3 * d, a + 2 * d, a + d, a]; return ch(`Un objet parcourt ${L.map((x) => `${x} m`).join(', puis ')}, à chaque seconde. Comment est son mouvement ?`, 'Compare les distances.', TY[k], TY.filter((_, j) => j !== k).map((x) => [x, ['Les distances sont égales.', 'Les distances augmentent.', 'Les distances diminuent.'][k]]), [['Les distances sont égales.', 'Les distances augmentent.', 'Les distances diminuent.'][k], TY[k]]); });
    q(2, 'vitesse', (R) => { const t = R.un([0.1, 0.2, 0.5]), d = R.int(2, 9) * t * 10; return num(`<p>Une photo est prise toutes les ${n(t)} s. Entre deux positions, l’objet avance de ${n(arr(d))} m.</p>${pos([0, 1, 2, 3, 4])}<p>Quelle est sa vitesse, en m/s ?</p>`, 'Distance ÷ durée, entre deux positions', arr(d / t), [[arr(d * t), 'On divise.'], [arr(d), `C’est la distance en ${n(t)} s.`]], [[`${n(arr(d))} ÷ ${n(t)} = ${n(arr(d / t))}`, 'entre deux positions'], `${n(arr(d / t))} m/s`], 'm/s'); });
    q(3, 'duree', (R) => { const k = R.int(5, 9), t = R.un([0.1, 0.2, 0.5]); return num(`Une chronophotographie montre ${k} positions. Il s’écoule ${n(t)} s entre deux positions. Combien de temps s’écoule entre la première et la dernière ?`, 'Compte les intervalles, pas les points.', arr((k - 1) * t), [[arr(k * t), `${k} points, mais ${k - 1} intervalles.`], [k - 1, 'C’est le nombre d’intervalles.']], [[`${k} − 1 = ${k - 1}`, 'nombre d’intervalles'], [`${k - 1} × ${n(t)} = ${n(arr((k - 1) * t))}`, 'durée totale'], `${n(arr((k - 1) * t))} s`], 's'); });
    q(3, 'vf', (R) => vfl(R, `V | Un mouvement uniforme peut être circulaire. | La nacelle d’une grande roue.
F | Sur une chronophotographie, la durée entre deux points augmente. | Elle est toujours la même.
F | Uniforme veut dire en ligne droite. | Uniforme parle de la valeur de la vitesse.
V | Des points très espacés montrent une grande vitesse. | Plus de distance dans la même durée.`, 'Écart entre les points : vitesse.'));
  });
  if (typeof module !== 'undefined') module.exports = c;
})();
