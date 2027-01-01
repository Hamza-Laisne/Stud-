// Physique-chimie, 6e : Lumière, ombres et saisons
(() => {
  const K = typeof require === 'function' ? require('../kit') : Kit, { obj, vfl, geo, ch, num, maj, cat, quel, qcm } = K;
  const MA = obj(`une vitre propre | 0 | On voit nettement à travers.
un verre d’eau claire | 0 | On voit nettement à travers.
le papier calque | 1 | La lumière passe, mais on voit flou.
une vitre dépolie | 1 | La lumière passe, mais on voit flou.
un mur | 2 | La lumière ne passe pas.
un livre | 2 | La lumière ne passe pas.
une planche de bois | 2 | La lumière ne passe pas.
ton corps | 2 | C’est pour cela que tu as une ombre.`);
  // Lune : part éclairée de −1 (à gauche) à 1 (à droite), 0 = nouvelle, 2 = pleine
  const lune = (k) => { const r = 42, d = `M50 8A${r} ${r} 0 0 ${k > 0 ? 1 : 0} 50 92`, e = { 1: 20, 2: 0, 3: 20 }[Math.abs(k)]; return `<div class="fig"><svg viewBox="0 0 100 100" style="max-width:120px" role="img" aria-label="Phase de la Lune"><circle cx="50" cy="50" r="${r}" style="fill:#2b2f3a"/>${k === 9 ? `<circle cx="50" cy="50" r="${r}" style="fill:#FFD43B"/>` : k ? `<path d="${d}A${e || 1000} ${e ? r : 1000} 0 0 ${(Math.abs(k) === 3) === (k > 0) ? 1 : 0} 50 8Z" style="fill:#FFD43B"/>` : ''}<circle cx="50" cy="50" r="${r}" style="fill:none;stroke:#111;stroke-width:1.5"/></svg></div>`; };
  const ombre = (h) => { const x = 60 + 50 / Math.tan(h * Math.PI / 180); return geo({ P: { S: [60 - 60 / Math.tan(h * Math.PI / 180) * .9, 104], A: [60, 0], B: [60, 50], C: [x, 0], G: [0, 0], D: [Math.max(x, 150), 0] }, s: ['GD', 'AB', 'SC p', 'AC r'], lab: [['AC', 'ombre', 1]], pt: ['S'], nom: false, H: 150 }); };
  const c = K.chapitre({ matiere: 'physique-chimie', niveau: '6e', id: 'lumiere-6e', code: 'lum6', titre: 'Lumière, ombres et saisons', intro: 'Pourquoi il y a des ombres, des nuits, des étés et des croissants de Lune.', themes: [
    ['opaq', 'Transparent ou opaque', 'La lumière passe-t-elle ?', 'en ligne droite', ['Transparent : on voit nettement à travers.', 'Translucide : la lumière passe, on voit flou.', 'Opaque : la lumière ne passe pas.'], ['Le papier calque', ['la lumière passe', 'pas opaque'], ['on voit flou', 'pas transparent'], 'Translucide'], 'On voit un objet s’il envoie de la lumière vers l’œil.'],
    ['ombr', 'Les ombres', 'Derrière l’objet', 'côté opposé à la source', ['L’ombre est du côté opposé à la source.', 'Objet proche de la source : ombre plus grande.', 'Soleil bas : ombre plus longue.'], ['Le Soleil est à gauche', ['la lumière va vers la droite', 'ligne droite'], 'L’ombre est à droite'], 'Une ombre n’est pas un reflet.'],
    ['sais', 'Jour, nuit et saisons', 'La Terre penchée', '24 h et 365 jours', ['Jour et nuit : la Terre tourne sur elle-même.', 'Été : Soleil haut, journée longue.', 'Hiver : Soleil bas, journée courte.'], ['Pourquoi fait-il chaud en été ?', ['Soleil haut', 'plus d’énergie au sol'], ['journée longue', 'le sol chauffe longtemps'], 'L’axe de la Terre est incliné'], 'La Terre n’est pas plus proche du Soleil en été.'],
    ['lune', 'Les phases de la Lune', 'Croissant ou pleine Lune', 'environ un mois', ['La Lune est éclairée par le Soleil.', 'Côté droit éclairé : elle croît.', 'Côté gauche éclairé : elle décroît.'], ['Un croissant éclairé à droite', ['côté droit', 'vu de la France'], 'La Lune croît'], 'Le croissant n’est pas l’ombre de la Terre.'],
  ] }, (q, S) => {
    S('opaq');
    q(1, 'classer', (R) => cat(R, (t) => `${maj(t)} : transparent, translucide ou opaque ?`, ['Transparent', 'Translucide', 'Opaque'], MA, 'Peut-on voir à travers ?'));
    q(1, 'trouver', (R) => quel(R, { 1: 'Qu’est-ce qui est translucide ?', 0: 'Qu’est-ce qui est transparent ?' }, MA, 'Peut-on voir à travers ?'));
    q(2, 'choix', (R) => qcm(R, `On veut de la lumière dans une salle de bain, sans être vu. Quelle vitre choisir ? | Translucide | Transparente > On verrait à travers. | Opaque > La lumière ne passerait pas. | La lumière passe, mais on voit flou.
On veut une chambre bien noire pour dormir. Quels rideaux choisir ? | Opaques | Translucides > La lumière passerait. | Transparents > La lumière passerait. | La lumière ne doit pas passer.
On veut protéger un écran de téléphone. Quel film choisir ? | Transparent | Translucide > L’écran serait flou. | Opaque > On ne verrait plus l’écran. | On doit voir nettement à travers.`, 'La lumière doit-elle passer ? Doit-on voir nettement ?'));
    q(2, 'droite', (R) => qcm(R, `On regarde une lampe à travers un tuyau droit, puis à travers un tuyau tordu. Que voit-on ? | La lampe dans le tuyau droit seulement | La lampe dans les deux > La lumière ne suit pas les virages. | Rien dans les deux > Le tuyau droit laisse passer la lumière. | La lumière se déplace en ligne droite.
Trois cartons ont chacun un petit trou. Quand voit-on la lampe à travers les trois ? | Quand les trous sont alignés | Quand les trous sont décalés > La lumière irait en zigzag. | Toujours > Les cartons sont opaques. | La lumière va en ligne droite.
Comment représente-t-on un rayon de lumière ? | Une droite avec une flèche | Une ligne ondulée > La lumière va en ligne droite. | Un cercle > La lumière ne tourne pas. | La flèche indique le sens de la lumière.`, 'La lumière va en ligne droite.'));
    q(3, 'voir', (R) => qcm(R, `Dans une pièce totalement noire, peut-on voir un chat blanc ? | Non, il n’envoie aucune lumière vers l’œil | Oui, car il est blanc > Il doit être éclairé. | Oui, car les yeux s’habituent > Sans aucune lumière, on ne voit rien. | Un objet éclairé renvoie la lumière.
Pourquoi voit-on un livre posé sur une table ? | Il renvoie vers l’œil la lumière qu’il reçoit | L’œil envoie de la lumière > L’œil reçoit la lumière. | Le livre produit de la lumière > Seule une source produit de la lumière. | La lumière va de la lampe au livre, puis à l’œil.
Un laser traverse une pièce. On ne voit le trait que si on ajoute de la fumée. Pourquoi ? | La fumée renvoie la lumière vers l’œil | La fumée produit de la lumière > Elle est seulement éclairée. | Le laser s’allume avec la fumée > Il était déjà allumé. | Sans fumée, la lumière ne vient pas vers l’œil.`, 'Quelle lumière arrive à l’œil ?'));
    q(3, 'vf', (R) => vfl(R, `F | Un objet translucide ne laisse pas passer la lumière. | Elle passe, mais on voit flou.
V | La lumière peut traverser le vide. | Celle du Soleil traverse l’espace.
F | L’œil envoie de la lumière pour voir. | Il en reçoit.
V | La Lune ne produit pas de lumière. | Elle est éclairée par le Soleil.
V | L’eau est transparente en petite épaisseur. | On voit le fond d’un verre.`, 'Suis le trajet de la lumière.'));
    S('ombr');
    q(1, 'cote', (R) => { const [a, b] = R.un([['à gauche', 'à droite'], ['à droite', 'à gauche'], ['devant toi', 'derrière toi'], ['derrière toi', 'devant toi']]); return { ...ch(`Le Soleil est ${a}. Où est ton ombre ?`, 'L’ombre est du côté opposé à la source.', maj(b), [[maj(a), 'C’est le côté de la source.']], ['La lumière va en ligne droite.', `Opposé : ${b}`]), deux: 1 }; });
    q(1, 'type', (R) => qcm(R, `Une boule est éclairée par une lampe. Comment s’appelle la partie de la boule qui reste sombre ? | L’ombre propre | L’ombre portée > C’est l’ombre sur l’écran. | Le reflet > Un reflet est de la lumière renvoyée. | Elle est sur l’objet lui-même.
Un arbre est éclairé par le Soleil. Comment s’appelle la tache sombre sur le sol ? | L’ombre portée | L’ombre propre > C’est la partie sombre de l’arbre. | Le reflet > Un reflet est de la lumière renvoyée. | Elle est sur le sol, derrière l’objet.`, 'Sur l’objet, ou sur le sol ?'));
    q(2, 'longueur', (R) => { const h = R.un([30, 40, 50, 65]), b = R.int(0, 1); return { ...ch(`<p>Le Soleil ${b ? 'monte' : 'descend'} dans le ciel. Que devient l’ombre du bâton ?</p>${ombre(h)}`, 'Imagine le nouveau rayon.', b ? 'Elle raccourcit' : 'Elle s’allonge', [[b ? 'Elle s’allonge' : 'Elle raccourcit', 'Plus le Soleil est bas, plus l’ombre est longue.'], ['Elle ne change pas', 'Le rayon n’a plus la même pente.']], [b ? 'Soleil plus haut' : 'Soleil plus bas', b ? 'Ombre plus courte' : 'Ombre plus longue']), cle: 'o' + b }; });
    q(2, 'taille', (R) => qcm(R, `On rapproche sa main de la lampe. Que devient l’ombre sur le mur ? | Elle grandit | Elle rétrécit > C’est l’inverse. | Elle ne change pas > La distance à la lampe compte. | Plus l’objet est proche de la source, plus l’ombre est grande.
On rapproche sa main du mur, loin de la lampe. Que devient son ombre ? | Elle rétrécit | Elle grandit > Elle grandit si on approche de la lampe. | Elle disparaît > La main arrête toujours la lumière. | Près du mur, l’ombre a presque la taille de la main.
À quel moment d’une journée ensoleillée ton ombre est-elle la plus courte ? | À midi solaire | Au lever du Soleil > Le Soleil est très bas. | Au coucher du Soleil > Le Soleil est très bas. | Le Soleil est au plus haut.`, 'Trace les rayons dans ta tête.'));
    q(3, 'baton', (R) => { const a = R.int(1, 3), k = R.un([2, 3, 4]), h = R.int(3, 9); return num(`Au même moment, un bâton de ${a} m a une ombre de ${a * k} m. Un arbre a une ombre de ${h * k} m. Quelle est la hauteur de l’arbre, en mètres ?`, `Compare le bâton et son ombre.`, h, [[h * k, 'C’est la longueur de l’ombre.'], [h * k * k, 'L’ombre est plus longue que l’arbre.']], [[`${a * k} ÷ ${a} = ${k}`, `l’ombre est ${k} fois plus longue`], [`${h * k} ÷ ${k} = ${h}`, 'hauteur de l’arbre'], `${h} m`], 'm'); });
    q(3, 'vf', (R) => vfl(R, `F | Une ombre est un objet. | C’est un endroit où il manque de la lumière.
F | L’ombre est du même côté que la source. | Elle est du côté opposé.
V | Avec deux lampes, un objet peut avoir deux ombres. | Une ombre par source.
F | Un objet transparent a une ombre aussi sombre qu’un mur. | Il laisse passer la lumière.
V | Le matin, les ombres sont longues. | Le Soleil est bas.`, 'Trace un rayon de lumière.'));
    S('sais');
    q(1, 'ete', (R) => cat(R, (t) => `${t} Est-ce l’été ou l’hiver, en France ?`, ['Été', 'Hiver'], obj(`La journée dure 16 h. | 0 | Les journées sont longues en été.
La journée dure 8 h. | 1 | Les journées sont courtes en hiver.
Le Soleil monte haut dans le ciel à midi. | 0 | En été, le Soleil est haut.
Le Soleil reste bas dans le ciel à midi. | 1 | En hiver, le Soleil est bas.
À midi, les ombres sont très courtes. | 0 | Le Soleil est haut.
À midi, les ombres sont longues. | 1 | Le Soleil est bas.
C’est l’été en Australie. | 1 | Les saisons y sont inversées.`), 'Le Soleil est-il haut ou bas ?'));
    q(1, 'nuit', (R) => { const j = R.int(8, 16); return num(`Un jour, le Soleil est levé pendant ${j} h. Combien de temps dure la nuit ?`, 'Jour + nuit = 24 h', 24 - j, [[j, 'C’est la durée du jour.'], [Math.abs(12 - j), 'Le total est de 24 h, pas de 12 h.']], [[`24 − ${j} = ${24 - j}`, 'un tour de la Terre : 24 h'], `${24 - j} h`], 'h'); });
    q(2, 'duree', (R) => { const h = R.int(6, 8), m = R.un([0, 10, 15, 20, 30]), d = R.int(9, 14), e = m + R.un([10, 15, 20]); return num(`Le Soleil se lève à ${h} h${m ? ' ' + m : ''} et se couche à ${h + d} h ${e}. La journée dure ${d} h et combien de minutes ?`, 'Va d’abord du lever jusqu’à la même minute.', e - m, [[e, 'Enlève les minutes du lever.'], [e + m, 'On soustrait les minutes.']].filter(([x]) => x !== e - m), [[`de ${h} h ${m || '00'} à ${h + d} h ${m || '00'} : ${d} h`, 'heures'], [`${e} − ${m} = ${e - m}`, 'minutes'], `${d} h ${e - m} min`], 'min'); });
    q(2, 'cause', (R) => qcm(R, `Pourquoi fait-il plus chaud en été en France ? | Le Soleil est haut et la journée est longue | La Terre est plus proche du Soleil > Elle en est même un peu plus loin en juillet. | Le Soleil brûle plus fort > Le Soleil ne change pas. | Le sol reçoit plus d’énergie.
Quelle est la cause des saisons ? | L’axe de la Terre est incliné | La distance au Soleil change > La Terre est un peu plus proche en janvier. | La Terre tourne sur elle-même > Cela donne le jour et la nuit. | L’inclinaison change la hauteur du Soleil.
Quand c’est l’hiver en France, quelle est la saison en Australie ? | L’été | L’hiver > Les deux moitiés de la Terre ont des saisons inversées. | Le printemps > Les saisons sont décalées de six mois. | L’autre moitié de la Terre est penchée vers le Soleil.`, 'Pense à la hauteur du Soleil.'));
    q(3, 'tour', (R) => { const k = R.un([3, 6, 9, 12, 2, 4]), v = 15; return num(`La Terre fait un tour (360°) en 24 h. De combien de degrés tourne-t-elle en ${k} h ?`, 'Calcule d’abord l’angle pour 1 h.', k * v, [[k, `C’est le nombre d’heures.`], [360, 'C’est l’angle pour 24 h.'], [v, 'C’est l’angle pour 1 h.']], [['360 ÷ 24 = 15', 'degrés par heure'], [`${k} × 15 = ${k * v}`, `${k} heures`], `${k * v}°`], '°'); });
    q(3, 'vf', (R) => vfl(R, `F | La nuit tombe parce que le Soleil passe derrière la Lune. | La Terre a tourné : nous sommes dans son ombre.
F | En été, la Terre est plus près du Soleil. | Elle est plus près en janvier.
V | Le Soleil éclaire toujours la moitié de la Terre. | L’autre moitié est dans l’ombre.
V | Vu de la France, le Soleil se lève du côté est. | La Terre tourne d’ouest en est.
F | Les journées durent 12 h toute l’année en France. | Environ 16 h en juin et 8 h en décembre.`, 'Imagine un globe et une lampe.'));
    S('lune');
    q(1, 'phase', (R) => { const k = R.un([0, 1, 2, -2, -1, 9]), N0 = { 0: 'Nouvelle Lune', 1: 'Premier croissant', 2: 'Premier quartier', 9: 'Pleine Lune', '-2': 'Dernier quartier', '-1': 'Dernier croissant' }, e = { 0: 'On ne voit pas sa partie éclairée.', 1: 'Un fin morceau éclairé, à droite.', 2: 'La moitié droite est éclairée.', 9: 'Tout le disque est éclairé.', '-2': 'La moitié gauche est éclairée.', '-1': 'Un fin morceau éclairé, à gauche.' }; return { ...ch(`<p>Quelle est cette phase de la Lune, vue de la France ?</p>${lune(k)}`, 'Droite éclairée : premier. Gauche éclairée : dernier.', N0[k], R.melange(Object.keys(N0).filter((j) => +j !== k)).slice(0, 3).map((j) => [N0[j], e[j]]), [e[k], N0[k]]), cle: 'l' + k }; });
    q(1, 'lumiere', (R) => qcm(R, `D’où vient la lumière de la Lune ? | Du Soleil | De la Lune elle-même > Elle ne produit pas de lumière. | De la Terre > C’est surtout le Soleil qui l’éclaire. | La Lune renvoie la lumière du Soleil.
Pourquoi la Lune change-t-elle de forme dans le ciel ? | On ne voit pas toujours toute sa partie éclairée | Elle rétrécit vraiment > Elle reste une boule. | Des nuages la cachent > Les phases se voient par ciel clair. | Elle tourne autour de la Terre.
Autour de quoi la Lune tourne-t-elle ? | La Terre | Mars > La Lune est le satellite de la Terre. | Rien, elle est immobile > On voit sa position changer. | Elle fait un tour en un mois environ.`, 'Qui éclaire la Lune ?'));
    q(2, 'croit', (R) => { const k = R.un([1, 2, 3, -1, -2, -3]), r = k > 0; return { ...ch(`<p>La Lune est vue de la France. Croît-elle ou décroît-elle ?</p>${lune(k)}`, 'Quel côté est éclairé ?', r ? 'Elle croît' : 'Elle décroît', [[r ? 'Elle décroît' : 'Elle croît', r ? 'Le côté droit est éclairé.' : 'Le côté gauche est éclairé.']], [r ? 'Côté droit éclairé.' : 'Côté gauche éclairé.', r ? 'Elle croît' : 'Elle décroît']), deux: 1, cle: 'c' + k }; });
    q(2, 'jours', (R) => { const k = R.int(2, 12), t = R.un([29, 30]); return num(`Il y a environ ${t} jours entre deux pleines Lunes. La pleine Lune était il y a ${k} jours. Dans combien de jours sera la prochaine ?`, 'Combien reste-t-il ?', t - k, [[t, 'Une partie du temps est déjà passée.'], [t + k, 'On soustrait.']], [[`${t} − ${k} = ${t - k}`, 'durée totale − durée passée'], `${t - k} jours`], 'jours'); });
    q(3, 'ordre', (R) => qcm(R, `Quelle phase vient après le premier quartier ? | La pleine Lune | La nouvelle Lune > Elle vient avant le premier croissant. | Le dernier croissant > Il vient après la pleine Lune. | La partie visible grandit encore.
Environ une semaine après la pleine Lune, que voit-on ? | Le dernier quartier | Le premier quartier > Il vient avant la pleine Lune. | La nouvelle Lune > Elle vient deux semaines après. | La Lune décroît.
Environ combien de temps sépare la nouvelle Lune de la pleine Lune ? | 2 semaines | 1 jour > Le changement est lent. | 2 mois > Un tour complet dure environ un mois. | C’est la moitié d’un mois.`, 'Nouvelle, premier quartier, pleine, dernier quartier.'));
    q(3, 'vf', (R) => vfl(R, `F | Le croissant de Lune est dû à l’ombre de la Terre. | On voit seulement une partie du côté éclairé.
V | La moitié de la Lune est toujours éclairée par le Soleil, sauf pendant une éclipse. | Comme pour la Terre.
V | On peut voir la Lune en plein jour. | Cela arrive souvent.
F | La Lune est une étoile. | C’est le satellite naturel de la Terre.`, 'Imagine une balle éclairée par une lampe.'));
  });
  if (typeof module !== 'undefined') module.exports = c;
})();
