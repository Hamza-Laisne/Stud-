// Physique-chimie, 5e : L’énergie : sources, formes et conversions
(() => {
  const K = typeof require === 'function' ? require('../kit') : Kit, { obj, vfl, n, arr, tab, ch, num, maj, cat, quel, qcm, chaine } = K;
  const FO = ['Cinétique', 'De position', 'Chimique', 'Thermique', 'Électrique', 'Lumineuse'];
  const FL = obj(`une voiture qui roule | 0 | Elle est en mouvement.
le vent | 0 | L’air est en mouvement.
l’eau retenue en haut d’un barrage | 1 | Elle est en hauteur.
une valise sur une étagère haute | 1 | Elle est en hauteur.
l’essence | 2 | Elle peut brûler.
une pile neuve | 2 | Elle contient des espèces qui peuvent réagir.
un sandwich | 2 | Les aliments sont digérés par des réactions.
un bain chaud | 3 | Il est chaud.
des braises éteintes mais chaudes | 3 | Elles sont chaudes.
le courant dans un fil | 4 | Elle est transportée par le courant.
un rayon de Soleil | 5 | Elle est transportée par la lumière.`);
  const SO = obj(`le Soleil | 0 | Il brillera encore des milliards d’années.
le vent | 0 | Il se renouvelle sans cesse.
l’eau des rivières | 0 | La pluie la renouvelle.
la géothermie | 0 | La chaleur de la Terre est toujours là.
le bois | 0 | Un arbre repousse en quelques dizaines d’années.
le pétrole | 1 | Il met des millions d’années à se former.
le charbon | 1 | Il met des millions d’années à se former.
le gaz naturel | 1 | Il met des millions d’années à se former.
l’uranium | 1 | Ses réserves s’épuisent.`);
  const CV = [['Une lampe', 'électrique', 'lumineuse'], ['Un moteur de ventilateur', 'électrique', 'cinétique'], ['Un grille-pain', 'électrique', 'thermique'], ['Un panneau photovoltaïque', 'lumineuse', 'électrique'], ['Une éolienne', 'cinétique', 'électrique'], ['Une bouilloire', 'électrique', 'thermique'], ['Un moteur à essence', 'chimique', 'cinétique']];
  const c = K.chapitre({ matiere: 'physique-chimie', niveau: '5e', id: 'energie-5e', code: 'ene5', titre: 'L’énergie : sources, formes et conversions', intro: 'D’où vient l’énergie, et en quoi elle se transforme.', themes: [
    ['form', 'Les formes', 'Mouvement, hauteur…', 'cinétique, chimique', ['Mouvement : cinétique.', 'Hauteur : de position.', 'Peut réagir ou brûler : chimique.', 'Chaud : thermique.'], ['L’eau d’un barrage', ['elle est en hauteur', 'énergie de position'], ['elle tombe', 'énergie cinétique'], 'Deux formes'], 'Le vent est une source. L’énergie cinétique est une forme.'],
    ['sour', 'Les sources', 'Renouvelables ou non', 'Soleil, pétrole', ['Renouvelable : se renouvelle vite.', 'Non renouvelable : pétrole, charbon, gaz, uranium.', 'Charbon, pétrole et gaz rejettent du dioxyde de carbone.'], ['Le charbon', ['des millions d’années', 'pour se former'], 'Non renouvelable'], 'Le nucléaire n’est pas renouvelable, mais rejette peu de CO₂.'],
    ['conv', 'Les conversions', 'D’une forme à l’autre', 'électrique → lumineuse', ['Transfert : même forme, autre objet.', 'Conversion : la forme change.', 'L’énergie se conserve : rien ne disparaît.'], ['Une lampe reçoit 10 J et donne 4 J de lumière', ['10 − 4 = 6', 'le reste'], '6 J d’énergie thermique'], 'Une centrale ne crée pas d’énergie.'],
    ['puis', 'La puissance', 'Watts et kilowatts', '1 kW = 1 000 W', ['Puissance : vitesse de conversion, en watts.', '1 kW = 1 000 W, 1 MW = 1 000 000 W.', 'Plus puissant ou plus longtemps : plus d’énergie.'], ['Un radiateur de 1 500 W et des lampes de 10 W', ['1 500 ÷ 10 = 150', ''], 'Autant que 150 lampes'], 'Le watt mesure la puissance, le joule l’énergie.'],
  ] }, (q, S) => {
    S('form');
    q(1, 'classer', (R) => cat(R, (t) => `Quelle forme d’énergie ${/^(des|le bain)/.test(t) ? 'possèdent' : 'associe-t-on à'} ${t} ?`.replace('possèdent des', 'associe-t-on à des'), FO, FL, 'En mouvement ? En hauteur ? Chaud ?'));
    q(1, 'trouver', (R) => quel(R, ['Qui possède de l’énergie cinétique ?', 'Qui possède surtout de l’énergie de position ?', 'Qui possède de l’énergie chimique ?'], FL.filter((x) => x[1] < 3), 'En mouvement ? En hauteur ? Peut brûler ?'));
    q(2, 'plus', (R) => qcm(R, `Un camion et une trottinette roulent à 20 km/h. Lequel a la plus grande énergie cinétique ? | Le camion | La trottinette > Sa masse est plus petite. | Ils ont la même > La masse compte aussi. | Même vitesse, plus grande masse.
Une voiture passe de 50 à 90 km/h. Que fait son énergie cinétique ? | Elle augmente | Elle diminue > Elle grandit avec la vitesse. | Elle ne change pas > Elle dépend de la vitesse. | Plus vite : plus d’énergie cinétique.
Un pot de fleurs est au 1er étage, un pot identique au 5e. Lequel a la plus grande énergie de position ? | Celui du 5e | Celui du 1er > Il est moins haut. | Ils ont la même > La hauteur compte. | Plus haut : plus d’énergie de position.`, 'Vitesse, masse, hauteur.'));
    q(2, 'source', (R) => cat(R, (t) => `${t} : est-ce une source ou une forme d’énergie ?`, ['Une source', 'Une forme'], obj(`Le vent | 0 | C’est ce qui fournit l’énergie.
Le Soleil | 0 | C’est ce qui fournit l’énergie.
Le pétrole | 0 | C’est ce qui fournit l’énergie.
L’énergie cinétique | 1 | C’est celle d’un objet en mouvement.
L’énergie thermique | 1 | C’est celle d’un objet chaud.
L’énergie électrique | 1 | Elle est transportée par le courant.`), 'Peut-on la montrer du doigt ?'));
    q(3, 'skate', (R) => qcm(R, `Un skateur descend une rampe. Comment varient ses énergies ? | De position : diminue. Cinétique : augmente | De position : augmente. Cinétique : diminue > C’est à la montée. | Les deux augmentent > Il perd de la hauteur. | Il descend et va plus vite.
Une balle monte après un lancer. Comment varie son énergie cinétique ? | Elle diminue | Elle augmente > La balle ralentit. | Elle reste la même > La vitesse change. | Elle devient de l’énergie de position.
Une balançoire est au point le plus haut. Quelle forme d’énergie est la plus grande ? | De position | Cinétique > Elle est presque immobile. | Chimique > Rien ne réagit. | Elle est en hauteur et presque arrêtée.`, 'Hauteur et vitesse.'));
    q(3, 'vf', (R) => vfl(R, `V | Une pile posée sur une table contient de l’énergie chimique. | Elle peut réagir.
F | Un objet immobile n’a aucune énergie. | Il peut être en hauteur, chaud, ou pouvoir brûler.
V | L’unité de l’énergie est le joule. | Symbole J.
F | Une voiture à l’arrêt a de l’énergie cinétique. | Elle n’est pas en mouvement.`, 'Mouvement, hauteur, chaleur, réaction.'));
    S('sour');
    q(1, 'type', (R) => cat(R, (t) => `${maj(t)} : source renouvelable ou non ?`, ['Renouvelable', 'Non renouvelable'], SO, 'Combien de temps pour se reformer ?'));
    q(1, 'trouver', (R) => quel(R, ['Quelle source est renouvelable ?', 'Quelle source n’est pas renouvelable ?'], SO, 'Combien de temps pour se reformer ?'));
    q(2, 'reserves', (R) => { const a = R.int(2, 9) * 5, k = R.int(5, 20); return num(`Un pays possède ${n(a * k)} millions de tonnes de charbon. Il en utilise ${a} millions de tonnes par an. Dans combien d’années n’en aura-t-il plus ?`, 'Réserve ÷ consommation par an', k, [[a * k - a, 'Il faut diviser.'], [a, 'C’est la consommation d’un an.']], [[`${n(a * k)} ÷ ${a} = ${k}`, 'réserve ÷ consommation'], `${k} ans`], 'ans'); });
    q(2, 'co2', (R) => qcm(R, `Pourquoi le charbon aggrave-t-il le réchauffement climatique ? | Il rejette du dioxyde de carbone en brûlant | Il est noir > Sa couleur n’est pas en cause. | Il est lourd > Sa masse n’est pas en cause. | C’est un gaz à effet de serre.
Quel est l’inconvénient d’une éolienne ? | Elle s’arrête sans vent | Elle rejette beaucoup de CO₂ > Elle n’en rejette presque pas. | Le vent va s’épuiser > Il se renouvelle. | Sa production dépend de la météo.
Que dire d’une centrale nucléaire ? | Elle rejette peu de CO₂, mais l’uranium s’épuise | Elle brûle du charbon > Elle utilise de l’uranium. | Elle est renouvelable > L’uranium n’est pas renouvelable. | Elle produit aussi des déchets radioactifs.`, 'Renouvelable ? Rejette du CO₂ ?'));
    q(3, 'part', (R) => { const a = R.int(2, 6) * 10, b = R.int(1, 3) * 10, T = R.int(2, 9) * 100; return num(`Un pays produit ${n(T)} GWh d’électricité : ${a} % avec le nucléaire, ${b} % avec des énergies fossiles, le reste avec des sources renouvelables. Combien de GWh sont renouvelables ?`, 'Cherche d’abord le pourcentage.', T * (100 - a - b) / 100, [[100 - a - b, 'C’est le pourcentage.'], [T * (a + b) / 100, 'C’est la part non renouvelable.']], [[`100 − ${a} − ${b} = ${100 - a - b} %`, 'part renouvelable'], [`${n(T)} × ${100 - a - b} ÷ 100 = ${n(T * (100 - a - b) / 100)}`, 'en GWh'], `${n(T * (100 - a - b) / 100)} GWh`], 'GWh'); });
    q(3, 'vf', (R) => vfl(R, `F | Toutes les sources non renouvelables rejettent du CO₂ en fonctionnant. | L’uranium ne brûle pas.
V | Le bois est renouvelable si on replante. | Un arbre repousse en quelques dizaines d’années.
V | Le pétrole s’est formé en millions d’années. | Il ne se renouvelle pas à notre échelle.
F | Renouvelable veut dire gratuit. | Cela veut dire « qui se renouvelle vite ».`, 'À l’échelle d’une vie humaine.'));
    S('conv');
    q(1, 'quelle', (R) => { const [x, a, b] = R.un(CV), W = R.melange(CV.filter((y) => y[1] !== a || y[2] !== b).map((y) => `${maj(y[1])} → ${y[2]}`)), r = `${maj(a)} → ${b}`; return ch(`${x} : quelle conversion ?`, 'Ce qui entre → ce qui est utile', r, [[`${maj(b)} → ${a}`, 'C’est le sens inverse.'], ...W.map((w) => [w, `Elle reçoit de l’énergie ${a}.`.replace('Elle', /^Une/.test(x) ? 'Elle' : 'Il')])], [[a, 'énergie reçue'], [b, 'énergie utile'], r]); });
    q(1, 'perdu', (R) => { const a = R.int(3, 12) * 10, b = R.int(1, a / 10 - 1) * 10, [x, u] = R.un([['Une lampe', 'd’énergie lumineuse'], ['Un moteur', 'd’énergie cinétique']]); return num(`${x} reçoit ${a} J d’énergie électrique et fournit ${b} J ${u}. Combien de joules sont dispersés sous forme thermique ?`, 'L’énergie se conserve.', a - b, [[a + b, 'On soustrait.'], [b, 'C’est l’énergie utile.']], [[`${a} − ${b} = ${a - b}`, 'reçue − utile'], `${a - b} J`], 'J'); });
    q(2, 'chaine', (R) => { const D = [['Batterie', 'électrique', 'Moteur', 'cinétique', 'Roues'], ['Soleil', 'lumineuse', 'Panneau', 'électrique', 'Batterie'], ['Vent', 'cinétique', 'Éolienne', 'électrique', 'Réseau'], ['Prise', 'électrique', 'Lampe', 'lumineuse', 'Pièce']], d = R.un(D), k = R.un([1, 3]), X = [...d]; X[k] = '?'; return { ...ch(`<p>Quelle forme d’énergie remplace le « ? »</p>${chaine(X)}`.replace('« ? »</p>', '« ? » dans cette chaîne ?</p>'), k === 1 ? `Que reçoit le convertisseur ?` : 'Que fournit le convertisseur ?', maj(d[k]), [[maj(d[4 - k]), 'C’est l’autre flèche.'], ['Chimique', 'Regarde le convertisseur, au milieu.'], ['Nucléaire', 'Il n’y a pas d’uranium ici.']], [[`${d[2]} : ${d[1]} → ${d[3]}`, 'convertisseur'], maj(d[k])]), cle: d[0] + k }; });
    q(2, 'transfert', (R) => cat(R, (t) => `${t} Est-ce un transfert ou une conversion ?`, ['Un transfert', 'Une conversion'], obj(`Une boule de billard en frappe une autre. | 0 | L’énergie reste cinétique.
Une soupe chaude réchauffe une cuillère. | 0 | L’énergie reste thermique.
Une lampe s’allume. | 1 | Électrique → lumineuse.
Un panneau photovoltaïque alimente une calculatrice. | 1 | Lumineuse → électrique.
Un feu de bois chauffe la pièce. | 1 | Chimique → thermique.`), 'La forme change-t-elle ?'));
    q(3, 'rendement', (R) => { const e = R.int(2, 9) * 100, p0 = R.un([20, 25, 30, 40, 80, 90]); return num(`Un appareil reçoit ${e} J. ${p0} % sont utiles. Combien de joules sont dispersés ?`, 'Calcule la part utile, puis soustrais.', e * (100 - p0) / 100, [[e * p0 / 100, 'C’est l’énergie utile.'], [e - p0, `${p0} %, ce n’est pas ${p0} J.`]], [[`${e} × ${p0} ÷ 100 = ${e * p0 / 100}`, 'énergie utile'], [`${e} − ${e * p0 / 100} = ${e * (100 - p0) / 100}`, 'énergie dispersée'], `${e * (100 - p0) / 100} J`], 'J'); });
    q(3, 'vf', (R) => vfl(R, `F | Une centrale crée de l’énergie. | Elle convertit celle d’une source.
V | L’énergie « perdue » est surtout thermique. | Elle se disperse autour.
F | Une lampe convertit toute l’énergie en lumière. | Elle chauffe aussi.
V | L’énergie ne peut pas disparaître. | Elle se transfère ou se convertit.`, 'Rien ne se crée, rien ne disparaît.'));
    S('puis');
    const AP = [['une lampe à DEL', 10], ['un téléviseur', 100], ['un ordinateur portable', 50], ['un radiateur', 1500], ['un four', 2500], ['une bouilloire', 2000]];
    q(1, 'unite', (R) => { const [a, b, k] = R.un([['kW', 'W', 1000], ['MW', 'kW', 1000], ['W', 'kW', 0.001]]), v = k < 1 ? R.int(2, 50) * 100 : R.un([2, 3, 1.5, 2.5, 0.5, 9]); return num(`Convertis : ${n(v)} ${a} = … ${b}`, k < 1 ? '1 000 W = 1 kW' : `1 ${a} = 1 000 ${b}`, arr(v * k), [[arr(v / k), 'C’est dans l’autre sens.'], [arr(v * k / 10), 'Le facteur est 1 000.']], [[`${n(v)} ${k < 1 ? '÷' : '×'} 1 000 = ${n(arr(v * k))}`, k < 1 ? '1 000 W = 1 kW' : `1 ${a} = 1 000 ${b}`], `${n(arr(v * k))} ${b}`], b); });
    q(1, 'plus', (R) => { const L = R.melange(AP).slice(0, 3), m = [...L].sort((x, y) => y[1] - x[1]); return ch(`${tab([['Appareil', 'Puissance (W)'], ...L.map((x) => [maj(x[0].replace(/^une? /, '')), x[1]])])}<p>Ils fonctionnent pendant une heure. Lequel consomme le plus d’énergie ?</p>`, 'Même durée : compare les puissances.', maj(m[0][0]), m.slice(1).map((x) => [maj(x[0]), `${n(x[1])} W < ${n(m[0][1])} W`]), [[`${n(m[0][1])} W`, 'la plus grande puissance'], maj(m[0][0])]); });
    q(2, 'fois', (R) => { const [a, b] = R.un([[1500, 10], [2000, 100], [2500, 50], [1500, 100], [2000, 10]]), L = { 1500: 'un radiateur', 2000: 'une bouilloire', 2500: 'un four', 10: 'une lampe à DEL', 100: 'un téléviseur', 50: 'un ordinateur portable' }; return num(`${maj(L[a])} a une puissance de ${n(a)} W, ${L[b]} de ${b} W. Combien de fois ${L[a]} est-${/^une/.test(L[a]) ? 'elle' : 'il'} plus puissant${/^une/.test(L[a]) ? 'e' : ''} ?`.replace(/fois un(e?) (\S+)/, (t, e, w) => `fois ${e ? 'la' : 'le'} ${w}`), 'Grande puissance ÷ petite puissance', a / b, [[a - b, 'On divise.'], [[b, a], 'C’est l’inverse.']], [[`${n(a)} ÷ ${b} = ${a / b}`, 'grande ÷ petite'], `${a / b} fois`], 'fois'); });
    q(2, 'somme', (R) => { const L = R.melange(AP).slice(0, 3), s = L.reduce((x, y) => x + y[1], 0); return num(`Ces appareils fonctionnent en même temps : ${L.map((x) => `${x[0]}, ${n(x[1])} W`).join(' ; ')}. Quelle est la puissance totale, en kW ?`, 'Additionne en W, puis convertis.', s / 1000, [[s, 'C’est en watts.'], [s / 100, '1 kW = 1 000 W']], [[`${L.map((x) => n(x[1])).join(' + ')} = ${n(s)} W`, 'total'], [`${n(s)} ÷ 1 000 = ${n(s / 1000)}`, '1 kW = 1 000 W'], `${n(s / 1000)} kW`], 'kW'); });
    q(3, 'compare', (R) => { const a = R.un([1000, 1500, 2000]), h = R.un([1, 2]), b = R.un([10, 20, 50, 100]), k = a * h / b; return num(`Un appareil de ${n(a)} W fonctionne ${h} h. Pendant combien d’heures un appareil de ${b} W doit-il fonctionner pour consommer autant ?`, `${n(a)} W, c’est combien de fois ${b} W ?`, k, [[a / b === k ? h / (a / b) : a / b, h > 1 ? `Le premier fonctionne ${h} h.` : 'Un appareil moins puissant doit fonctionner plus longtemps.'], [h, 'Il est moins puissant : il faut plus de temps.']], [[`${n(a)} ÷ ${b} = ${a / b}`, 'fois moins puissant'], [`${h} × ${a / b} = ${k}`, 'fois plus longtemps'], `${k} h`], 'h'); });
    q(3, 'vf', (R) => vfl(R, `F | Un petit appareil allumé toute l’année ne consomme presque rien. | La durée compte autant que la puissance.
V | 1 MW = 1 000 kW. | 1 MW = 1 000 000 W.
V | Éteindre un appareil en veille économise de l’énergie. | La veille consomme un peu, tout le temps.
F | Le watt est une unité d’énergie. | C’est une unité de puissance.`, 'Puissance et durée.'));
  });
  if (typeof module !== 'undefined') module.exports = c;
})();
