// Physique-chimie, 5e : Lumière et ombres
(() => {
  const K = typeof require === 'function' ? require('../kit') : Kit, { obj, vfl, n, geo, ch, num, maj, cat, quel, qcm } = K;
  const SR = obj(`le Soleil | 0 | Il produit sa lumière.
une étoile | 0 | Elle produit sa lumière.
une flamme | 0 | Elle produit sa lumière.
un écran allumé | 0 | Il produit sa lumière.
une luciole | 0 | Elle produit sa lumière.
la Lune | 1 | Elle renvoie la lumière du Soleil.
une planète | 1 | Elle renvoie la lumière du Soleil.
une feuille blanche éclairée | 1 | Elle renvoie la lumière reçue.
un mur éclairé | 1 | Il renvoie la lumière reçue.`);
  const MA = obj(`une vitre propre | 0 | On voit nettement à travers.
l’eau pure | 0 | On voit nettement à travers.
l’air | 0 | On voit nettement à travers.
le papier calque | 1 | La lumière passe, mais on voit flou.
une vitre de salle de bains dépolie | 1 | La lumière passe, mais on voit flou.
le carton | 2 | La lumière ne passe pas.
une planche de bois | 2 | La lumière ne passe pas.
une plaque de métal | 2 | La lumière ne passe pas.`);
  const c = K.chapitre({ matiere: 'physique-chimie', niveau: '5e', id: 'lumiere-5e', code: 'lum5', titre: 'Lumière et ombres', intro: 'Voir un objet, tracer un rayon, comprendre une ombre et une éclipse.', themes: [
    ['sour', 'Sources et objets éclairés', 'Qui produit la lumière ?', 'Soleil ou Lune', ['Source primaire : elle produit sa lumière.', 'Objet diffusant : il renvoie la lumière reçue.', 'Pour voir, la lumière de l’objet doit entrer dans l’œil.'], ['La Lune', ['elle ne produit rien', 'elle renvoie la lumière du Soleil'], 'Objet diffusant'], 'L’œil n’envoie pas de lumière.'],
    ['prop', 'Le trajet de la lumière', 'En ligne droite', 'rayon, flèche', ['La lumière va en ligne droite.', 'Rayon : une droite avec une flèche, de la source vers l’objet.', 'Transparent, translucide ou opaque.', '300 000 km en 1 s dans le vide.'], ['Une vitre dépolie', ['la lumière passe', 'pas opaque'], ['on voit flou', 'pas transparent'], 'Translucide'], 'On ne voit pas un laser de côté dans l’air pur.'],
    ['ombr', 'Les ombres', 'Propre, cône, portée', 'source, objet, écran', ['Ombre propre : sur l’objet.', 'Cône d’ombre : derrière l’objet.', 'Ombre portée : sur l’écran.', 'Objet plus près de la source : ombre plus grande.'], ['Objet au milieu entre la source et l’écran', ['distance × 2', 'taille × 2'], 'Ombre 2 fois plus grande'], 'Il faut tracer les rayons qui frôlent les bords.'],
    ['ecli', 'Les éclipses', 'Soleil, Terre, Lune', 'qui cache qui ?', ['Éclipse de Soleil : la Lune est au milieu.', 'Éclipse de Lune : la Terre est au milieu.'], ['Ordre Soleil, Terre, Lune', ['la Terre est au milieu', 'son ombre va sur la Lune'], 'Éclipse de Lune'], 'On ne regarde jamais le Soleil sans lunettes spéciales.'],
  ] }, (q, S) => {
    S('sour');
    q(1, 'type', (R) => cat(R, (t) => `${maj(t)} : source primaire ou objet diffusant ?`, ['Source primaire', 'Objet diffusant'], SR, 'Produit-il sa lumière ?'));
    q(1, 'quel', (R) => quel(R, ['Lequel est une source primaire ?', 'Lequel est un objet diffusant ?'], SR, 'Produit-il sa lumière ?'));
    q(2, 'voir', (R) => qcm(R, `Une lampe éclaire un livre. Pourquoi voit-on le livre ? | Il renvoie la lumière vers l’œil | L’œil envoie de la lumière > L’œil reçoit la lumière. | Le livre produit de la lumière > Dans le noir, on ne le voit pas. | Lampe → livre → œil.
Dans le noir complet, peut-on voir un chat ? | Non | Oui, ses yeux brillent > Ils renvoient la lumière reçue, mais il n’y en a pas. | Oui, après cinq minutes > Sans lumière, l’œil ne reçoit rien. | Aucune lumière n’entre dans l’œil.
Un livre éclairé est derrière un mur. Pourquoi ne le voit-on pas ? | Le mur arrête sa lumière | Il n’est pas éclairé > Il est éclairé. | L’œil ne voit pas assez loin > Le mur est opaque. | La lumière du livre n’atteint pas l’œil.`, 'Suis le trajet de la lumière.'));
    q(2, 'couleur', (R) => qcm(R, `En été, pourquoi un vêtement noir chauffe-t-il plus ? | Il absorbe presque toute la lumière | Il produit de la chaleur > Il reçoit l’énergie du Soleil. | Il diffuse plus de lumière > C’est le blanc qui diffuse le plus. | Lumière absorbée : il s’échauffe.
Pourquoi peint-on en blanc les maisons des pays chauds ? | Le blanc diffuse presque toute la lumière | Le blanc absorbe la lumière > C’est le noir. | Le blanc est plus froid > Il chauffe moins au soleil. | Peu de lumière absorbée.
Un miroir renvoie la lumière dans une seule direction. Comment s’appelle ce phénomène ? | La réflexion | La diffusion > Elle se fait dans toutes les directions. | L’absorption > La lumière serait gardée. | Un mur blanc, lui, diffuse.`, 'Absorber, diffuser ou réfléchir ?'));
    q(3, 'chemin', (R) => qcm(R, `Quel est le trajet de la lumière quand on lit le soir sous une lampe ? | Lampe → page → œil | Œil → page → lampe > La lumière part de la source. | Lampe → œil → page > L’œil reçoit la lumière à la fin. | La page diffuse la lumière.
Quel est le trajet de la lumière quand on voit la Lune ? | Soleil → Lune → œil | Lune → Soleil → œil > La Lune ne produit pas de lumière. | Lune → œil seulement > D’où vient sa lumière ? | La Lune diffuse la lumière du Soleil.
Au cinéma, pourquoi l’écran est-il blanc et mat ? | Il diffuse l’image vers tous les spectateurs | Il absorbe la lumière > On ne verrait rien. | Il produit l’image > C’est le projecteur. | Un miroir la renverrait dans une seule direction.`, 'De la source vers l’œil.'));
    q(3, 'vf', (R) => vfl(R, `F | La Lune est une source primaire. | Elle diffuse la lumière du Soleil.
V | On peut voir un objet grâce à la lumière qu’il diffuse. | Elle entre dans l’œil.
F | Un objet noir diffuse toute la lumière. | Il l’absorbe presque toute.
V | Un écran de téléphone allumé est une source primaire. | Il produit sa lumière.`, 'Produit ou renvoie ?'));
    S('prop');
    q(1, 'matiere', (R) => cat(R, (t) => `${maj(t)} : transparent, translucide ou opaque ?`.replace(/^(Une|La) (.*) : transparent, /, '$1 $2 : transparent, '), ['Transparent', 'Translucide', 'Opaque'], MA, 'Voit-on nettement à travers ?'));
    q(1, 'rayon', (R) => qcm(R, `Comment représente-t-on un rayon lumineux ? | Une droite avec une flèche | Une courbe > La lumière va en ligne droite. | Une droite sans flèche > Il faut montrer le sens. | La flèche part de la source.
Une lampe éclaire une balle. Dans quel sens met-on la flèche du rayon ? | De la lampe vers la balle | De la balle vers la lampe > La lumière part de la source. | De l’œil vers la balle > L’œil ne produit pas de lumière. | Le sens de propagation.
Pourquoi ne voit-on pas derrière un angle de mur ? | La lumière va en ligne droite | La lumière va trop vite > Sa vitesse n’est pas en cause. | La lumière s’arrête après 10 m > Elle va beaucoup plus loin. | Elle ne contourne pas le mur.`, 'En ligne droite.'));
    q(2, 'trous', (R) => { const k = R.int(0, 1); return { ...ch(`<p>Une lampe L éclaire deux plaques percées. Peut-on voir la lampe depuis le point O ?</p>${geo({ P: { L: [0, 1], O: [8, 1], A: [2.6, 2.6], B: [2.6, 1.3], C: [2.6, 0.7], D: [2.6, -0.6], E: [5.4, 2.6], F: k ? [5.4, 1.3] : [5.4, 2.1], G: k ? [5.4, 0.7] : [5.4, 1.5], H: [5.4, -0.6] }, s: ['AB', 'CD', 'EF', 'GH'], nom: false, pt: ['L', 'O'], txt: [[-0.5, 1, 'L'], [8.5, 1, 'O']], W: 300, H: 130 })}`, 'Trace une droite de L à O.', k ? 'Oui' : 'Non', [[k ? 'Non' : 'Oui', k ? 'La droite passe par les deux trous.' : 'La droite est arrêtée par la deuxième plaque.']], [k ? 'La droite passe par les deux trous.' : 'La droite est arrêtée par la deuxième plaque.', k ? 'Oui' : 'Non']), deux: 1, cle: 't' + k }; });
    q(2, 'laser', (R) => qcm(R, `Dans l’air très propre, voit-on un faisceau laser de côté ? | Non | Oui, il est très puissant > Sa lumière ne va pas vers l’œil. | Oui, il est coloré > La couleur ne suffit pas. | Aucune particule ne renvoie la lumière vers l’œil.
Comment rendre visible un faisceau laser ? | Avec de la fumée | En éteignant le laser > Il n’y aurait plus de lumière. | En éloignant l’écran > On ne verrait qu’un point plus loin. | La fumée diffuse la lumière vers l’œil.
Pourquoi ne faut-il jamais pointer un laser vers un miroir ? | Il peut revenir dans un œil | Le miroir se casse > Ce n’est pas le danger. | Le laser s’éteint > Il est réfléchi. | La lumière concentrée brûle le fond de l’œil.`, 'La lumière entre-t-elle dans l’œil ?'));
    q(3, 'vitesse', (R) => { const k = R.int(0, 1), t = R.int(2, 9); return k ? num(`La lumière parcourt 300 000 km en 1 s. Un signal met ${t} s pour aller de la Terre à une sonde. À quelle distance est la sonde, en km ?`, 'Vitesse × durée', 300000 * t, [[300000, 'C’est pour 1 s.'], [[300000, t], 'On multiplie.']], [[`300 000 × ${t} = ${n(300000 * t)}`, 'vitesse × durée'], `${n(300000 * t)} km`], 'km') : num(`La lumière parcourt 300 000 km en 1 s. Combien de secondes met-elle pour parcourir ${n(300000 * t * 10)} km ?`, 'Distance ÷ vitesse', 10 * t, [[t, 'Recompte les zéros.'], [300000, 'C’est la distance en 1 s.']], [[`${n(300000 * t * 10)} ÷ 300 000 = ${10 * t}`, 'distance ÷ vitesse'], `${10 * t} s`], 's'); });
    q(3, 'vf', (R) => vfl(R, `V | Dans le vide, la lumière se propage. | Celle du Soleil nous arrive.
F | La lumière contourne les objets opaques. | Elle va en ligne droite.
V | Un rayon lumineux est un modèle. | On ne voit pas un rayon seul.
F | Le son va plus vite que la lumière. | Rien ne va plus vite que la lumière.`, 'En ligne droite, très vite.'));
    S('ombr');
    const dessin = (q0) => geo({ P: { S: [0, 2], A: [3, 2.8], B: [3, 1.2], C: [6, 3.6], D: [6, 0.4], H: [6, 4.4], I: [6, -0.4] }, s: ['SC', 'SD', 'AB', 'HI'], nom: false, pt: ['S'], txt: [[-0.5, 2, 'S'], ...q0], W: 300, H: 170 });
    q(1, 'zone', (R) => { const k = R.int(1, 2), T = [0, [4.5, 2], [6.4, 2]], r = ['', 'Le cône d’ombre', 'L’ombre portée'][k]; return { ...ch(`<p>La source S éclaire un objet, puis un écran. Que montre la zone « ? » ?</p>${dessin([[...T[k], '?'], [3, 3.2, 'objet'], [6, 4.8, 'écran']])}`, 'Dans l’espace, ou sur l’écran ?', r, ['Le cône d’ombre', 'L’ombre portée', 'L’ombre propre'].filter((x) => x !== r).map((x) => [x, k === 1 ? 'C’est l’espace sombre entre l’objet et l’écran.' : 'C’est la zone sombre sur l’écran.']), [k === 1 ? 'C’est l’espace sombre entre l’objet et l’écran.' : 'C’est la zone sombre sur l’écran.', r]), cle: 'z' + k }; });
    q(1, 'noms', (R) => cat(R, (t) => `${t} Comment s’appelle cette ombre ?`, ['Ombre propre', 'Ombre portée', 'Cône d’ombre'], obj(`La face de la balle qui n’est pas éclairée. | 0 | Elle est sur l’objet lui-même.
La moitié de la Terre où il fait nuit. | 0 | Elle est sur l’objet lui-même.
La silhouette d’un arbre sur le sol. | 1 | Elle est sur une surface.
La main d’un marionnettiste sur un mur. | 1 | Elle est sur une surface.
L’espace sombre entre un objet et l’écran. | 2 | C’est une zone de l’espace.
La zone derrière la Terre où la Lune s’assombrit. | 2 | C’est une zone de l’espace.`), 'Sur l’objet, dans l’espace, ou sur un écran ?'));
    q(2, 'rapproche', (R) => { const k = R.int(0, 2), r = ['Elle grandit', 'Elle rapetisse', 'Elle grandit'][k]; return ch(['Une petite lampe éclaire une balle devant un mur. On rapproche la balle de la lampe. Que fait son ombre ?', 'Une petite lampe éclaire une balle devant un mur. On éloigne la balle de la lampe, vers le mur. Que fait son ombre ?', 'Une petite lampe éclaire une balle devant un mur. On recule le mur. Que fait l’ombre ?'][k], 'Trace les deux rayons qui frôlent la balle.', r, [['Elle grandit', 'Elle rapetisse'].filter((x) => x !== r)[0], 'Elle ne change pas'].map((x) => [x, ['Près de la source, la balle arrête plus de rayons.', 'Loin de la source, la balle arrête moins de rayons.', 'Les rayons s’écartent de plus en plus.'][k]]), [['Près de la source, la balle arrête plus de rayons.', 'Loin de la source, la balle arrête moins de rayons.', 'Les rayons s’écartent de plus en plus.'][k], r]); });
    q(2, 'taille', (R) => { const k = R.int(2, 5), d = R.int(1, 4) * 10, h = R.int(3, 12); return num(`<p>La source S est à ${d} cm de l’objet et à ${k * d} cm de l’écran. L’objet mesure ${h} cm. Quelle est la taille de l’ombre portée ?</p>${dessin([[3, 3.2, `${h} cm`], [6.5, 2, '?']])}`, `L’écran est ${k} fois plus loin.`, k * h, [[h, 'L’ombre est plus grande que l’objet.'], [h + k * d - d, 'On multiplie par le nombre de fois.']], [[`${k * d} ÷ ${d} = ${k}`, `${k} fois plus loin`], [`${h} × ${k} = ${k * h}`, `${k} fois plus grand`], `${k * h} cm`], 'cm'); });
    q(3, 'soleil', (R) => qcm(R, `À quel moment d’une journée ensoleillée une ombre est-elle la plus courte ? | Vers midi | Le matin > Le Soleil est bas : ombre longue. | Le soir > Le Soleil est bas : ombre longue. | Le Soleil est au plus haut.
L’ombre d’un poteau est dirigée vers l’ouest. Où est le Soleil ? | À l’est | À l’ouest > L’ombre est du côté opposé. | Au sud > L’ombre irait vers le nord. | L’ombre est à l’opposé de la source.
Deux lampes éclairent une balle. Combien d’ombres portées peut-on voir ? | 2 | 1 > Chaque lampe fait une ombre. | 0 > La balle est opaque. | Une ombre par source.`, 'Où est la source ?'));
    q(3, 'vf', (R) => vfl(R, `V | L’ombre est toujours du côté opposé à la source. | La lumière va en ligne droite.
F | Une vitre propre a une ombre très sombre. | Elle laisse passer la lumière.
F | L’ombre portée a toujours la taille de l’objet. | Elle dépend des distances.
V | La nuit, nous sommes dans l’ombre propre de la Terre. | Notre côté n’est pas éclairé.`, 'Trace les rayons.'));
    S('ecli');
    q(1, 'ordre', (R) => { const k = R.int(0, 1), o = k ? ['Soleil', 'Terre', 'Lune'] : ['Soleil', 'Lune', 'Terre']; return { ...ch(`<p>Les trois astres sont alignés dans cet ordre : ${o.join(', ')}.</p><p>De quelle éclipse s’agit-il ?</p>`, 'Qui est au milieu ?', k ? 'Éclipse de Lune' : 'Éclipse de Soleil', [[k ? 'Éclipse de Soleil' : 'Éclipse de Lune', k ? 'La Terre est au milieu : son ombre va sur la Lune.' : 'La Lune est au milieu : elle cache le Soleil.'], ['Éclipse de Terre', 'On donne le nom de l’astre qui disparaît dans le ciel.']], [k ? 'La Terre est au milieu : son ombre va sur la Lune.' : 'La Lune est au milieu : elle cache le Soleil.', k ? 'Éclipse de Lune' : 'Éclipse de Soleil']), cle: 'e' + k }; });
    q(1, 'qui', (R) => qcm(R, `Pendant une éclipse de Soleil, quel astre est au milieu ? | La Lune | La Terre > Ce serait une éclipse de Lune. | Le Soleil > Il est la source, à un bout. | La Lune cache le Soleil.
Pendant une éclipse de Lune, quel astre est au milieu ? | La Terre | La Lune > Ce serait une éclipse de Soleil. | Le Soleil > Il est la source, à un bout. | La Lune est dans l’ombre de la Terre.
Une éclipse de Soleil a-t-elle lieu le jour ou la nuit ? | Le jour | La nuit > On ne voit pas le Soleil la nuit. | Les deux > Il faut être face au Soleil. | Il faut voir le Soleil pour qu’il soit caché.`, 'Qui cache qui ?'));
    q(2, 'phase', (R) => qcm(R, `À quelle phase de la Lune peut avoir lieu une éclipse de Soleil ? | À la nouvelle Lune | À la pleine Lune > La Lune est alors derrière la Terre. | Au premier quartier > Les astres ne sont pas alignés. | La Lune est entre le Soleil et la Terre.
À quelle phase peut avoir lieu une éclipse de Lune ? | À la pleine Lune | À la nouvelle Lune > La Lune est alors devant le Soleil. | Au dernier quartier > Les astres ne sont pas alignés. | La Lune est à l’opposé du Soleil.`, 'Où est la Lune par rapport au Soleil ?'));
    q(2, 'qui-voit', (R) => qcm(R, `Pourquoi une éclipse totale de Soleil n’est-elle visible que sur une petite zone ? | L’ombre de la Lune est petite sur la Terre | La Terre tourne trop vite > Ce n’est pas la raison. | Le Soleil est trop petit > Il est bien plus grand que la Terre. | La Lune est plus petite que la Terre.
Qui peut voir une éclipse de Lune ? | Tous ceux pour qui il fait nuit | Une seule ville > La Lune est visible de toute la moitié sombre. | Ceux pour qui il fait jour > La Lune est à l’opposé du Soleil. | On voit la Lune depuis tout le côté nuit.
Comment regarder une éclipse de Soleil ? | Avec des lunettes spéciales pour éclipse | Avec des lunettes de soleil > Elles ne protègent pas assez. | À l’œil nu, très vite > L’œil peut être brûlé aussitôt. | Le Soleil peut détruire le fond de l’œil.`, 'Taille de l’ombre et protection.'));
    q(3, 'maquette', (R) => qcm(R, `Maquette : une lampe, une balle et un globe. Comment faire une éclipse de Soleil ? | Placer la balle entre la lampe et le globe | Placer le globe entre la lampe et la balle > Ce serait une éclipse de Lune. | Placer la lampe au milieu > Aucune ombre n’atteindrait l’autre objet. | L’ombre de la balle tombe sur le globe.
Le Soleil est 400 fois plus large que la Lune, et environ 400 fois plus loin. Que voit-on depuis la Terre ? | Deux disques de même taille | Un Soleil bien plus grand > Il est aussi bien plus loin. | Une Lune bien plus grande > Elle est plus proche, mais plus petite. | La Lune peut cacher exactement le Soleil.
Pourquoi n’y a-t-il pas d’éclipse chaque mois ? | L’orbite de la Lune est inclinée | La Lune s’arrête parfois > Elle tourne sans arrêt. | Le Soleil se déplace > Ce n’est pas la raison. | Les trois astres sont rarement bien alignés.`, 'Alignés, et dans quel ordre ?'));
    q(3, 'vf', (R) => vfl(R, `F | Une éclipse de Lune a lieu à la nouvelle Lune. | À la pleine Lune.
V | Pendant une éclipse de Soleil, l’ombre de la Lune tombe sur la Terre. | La Lune est au milieu.
V | On peut regarder une éclipse de Lune à l’œil nu. | La Lune ne brûle pas l’œil.
F | Les phases de la Lune sont dues à l’ombre de la Terre. | Elles viennent de notre point de vue sur la moitié éclairée.`, 'Qui est au milieu ?'));
  });
  if (typeof module !== 'undefined') module.exports = c;
})();
