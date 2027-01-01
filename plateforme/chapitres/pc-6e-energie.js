// Physique-chimie, 6e : L’énergie
(() => {
  const K = typeof require === 'function' ? require('../kit') : Kit, { obj, vfl, n, ch, num, maj, cat, quel, qcm, chaine } = K;
  const FO = ['Cinétique', 'De pesanteur', 'Chimique', 'Thermique', 'Lumineuse'], LF = obj(`une voiture qui roule | 0 | Elle est en mouvement.
le vent | 0 | C’est de l’air en mouvement.
une balle qui roule | 0 | Elle est en mouvement.
l’eau d’un lac de barrage | 1 | Elle est en hauteur.
une pierre en haut d’une falaise | 1 | Elle est en hauteur.
une pile | 2 | Elle contient des produits chimiques.
l’essence | 2 | C’est un combustible.
une pomme | 2 | C’est un aliment.
le bois | 2 | C’est un combustible.
l’eau chaude d’un bain | 3 | Elle est liée à la température.
un radiateur chaud | 3 | Elle est liée à la température.
les rayons du Soleil | 4 | Ce sont des rayons de lumière.`);
  const CV = [['une lampe', 'électrique', 'lumineuse'], ['un moteur électrique', 'électrique', 'cinétique'], ['une éolienne', 'cinétique', 'électrique'], ['un panneau photovoltaïque', 'lumineuse', 'électrique'], ['un radiateur électrique', 'électrique', 'thermique'], ['une pile', 'chimique', 'électrique'], ['un feu de bois', 'chimique', 'thermique']], TO = ['électrique', 'lumineuse', 'cinétique', 'thermique', 'chimique'];
  const RE = obj(`le vent | 0 | Il souffle toujours à nouveau.
le Soleil | 0 | Il brillera encore des milliards d’années.
l’eau des rivières | 0 | La pluie la renouvelle.
la chaleur de la Terre | 0 | La Terre en produit sans cesse.
le pétrole | 1 | Il a mis des millions d’années à se former.
le charbon | 1 | Il a mis des millions d’années à se former.
le gaz naturel | 1 | Il a mis des millions d’années à se former.
l’uranium | 1 | Il est présent en quantité limitée.`);
  const c = K.chapitre({ matiere: 'physique-chimie', niveau: '6e', id: 'energie-6e', code: 'ene6', titre: 'L’énergie', intro: 'Ses formes, ses conversions, et d’où elle vient.', themes: [
    ['form', 'Les formes d’énergie', 'Cinétique, chimique…', 'mouvement → cinétique', ['Mouvement : énergie cinétique.', 'Hauteur : énergie de pesanteur.', 'Aliments, piles, combustibles : énergie chimique.', 'Température : énergie thermique.'], ['Une pierre en haut d’une falaise', ['elle ne bouge pas', 'pas cinétique'], ['elle est en hauteur', 'elle peut tomber'], 'Énergie de pesanteur'], 'Une batterie stocke de l’énergie chimique.'],
    ['conv', 'Les conversions', 'Ce qui entre, ce qui sort', 'pile → lampe → lumière', ['On cherche l’énergie reçue.', 'On cherche l’énergie fournie.', 'Il y a presque toujours un peu de chaleur en plus.'], ['Une éolienne', ['reçoit le vent', 'énergie cinétique'], ['fournit du courant', 'énergie électrique'], 'Cinétique → électrique'], 'Un convertisseur ne crée pas d’énergie.'],
    ['reno', 'Renouvelable ou non', 'À l’échelle d’une vie', 'Soleil, vent, eau', ['Renouvelable : la nature la reconstitue vite.', 'Fossiles : pétrole, charbon, gaz. Non renouvelables.', 'Brûler un fossile rejette du dioxyde de carbone.'], ['Le charbon', ['formé en millions d’années', 'trop long'], 'Non renouvelable'], 'Le bois est renouvelable si on replante.'],
    ['econ', 'Économiser', 'Compter et comparer', 'l’énergie la moins chère', ['On multiplie par la durée ou le nombre d’appareils.', 'On soustrait pour trouver l’économie.', 'On vérifie les sources d’une information.'], ['Une ampoule utilise 10, une autre 60', ['60 − 10 = 50', 'différence'], '50 de moins'], 'Un appareil en veille consomme aussi.'],
  ] }, (q, S) => {
    S('form');
    q(1, 'classer', (R) => cat(R, (t) => `${maj(t)} : quelle forme d’énergie ?`, FO, LF, 'Mouvement, hauteur, aliment, chaleur ou lumière ?'));
    q(1, 'trouver', (R) => quel(R, { 0: 'Qu’est-ce qui possède de l’énergie cinétique ?', 1: 'Qu’est-ce qui possède surtout de l’énergie de pesanteur ?', 2: 'Qu’est-ce qui stocke de l’énergie chimique ?' }, LF, 'Mouvement, hauteur, ou combustible ?'));
    q(2, 'plus', (R) => qcm(R, `Deux voitures identiques roulent à 30 km/h et à 90 km/h. Laquelle a le plus d’énergie cinétique ? | Celle à 90 km/h | Celle à 30 km/h > Plus on va vite, plus l’énergie cinétique est grande. | Les deux autant > Leurs vitesses sont différentes. | L’énergie cinétique augmente avec la vitesse.
Un camion et un vélo roulent à 20 km/h. Lequel a le plus d’énergie cinétique ? | Le camion | Le vélo > Il a une masse plus petite. | Les deux autant > Leurs masses sont différentes. | L’énergie cinétique augmente avec la masse.
Une bille est au 1er étage, une autre, identique, au 5e étage. Laquelle a le plus d’énergie de pesanteur ? | Celle du 5e étage | Celle du 1er étage > Elle est moins haute. | Les deux autant > Leurs hauteurs sont différentes. | L’énergie de pesanteur augmente avec la hauteur.`, 'Compare la vitesse, la masse ou la hauteur.'));
    q(2, 'stock', (R) => cat(R, (t) => `Peut-on stocker cette énergie telle quelle : ${t} ?`, ['Oui', 'Non'], obj(`l’énergie chimique | 0 | Dans une pile ou un aliment.
l’énergie thermique | 0 | Dans un ballon d’eau chaude.
l’énergie de pesanteur | 0 | Dans l’eau d’un barrage.
l’énergie électrique | 1 | Une batterie stocke de l’énergie chimique.
l’énergie lumineuse | 1 | Elle passe d’un objet à un autre.`), 'Cherche un objet qui la garderait.'));
    q(3, 'chute', (R) => qcm(R, `Une balle tombe. Que devient son énergie de pesanteur ? | Elle diminue | Elle augmente > La balle est de moins en moins haute. | Elle ne change pas > La hauteur change. | Elle se transforme en énergie cinétique.
Une balle tombe. Que devient son énergie cinétique ? | Elle augmente | Elle diminue > La balle va de plus en plus vite. | Elle reste nulle > La balle est en mouvement. | La vitesse augmente.
Une balançoire monte. Que devient son énergie cinétique ? | Elle diminue | Elle augmente > La balançoire ralentit en montant. | Elle ne change pas > La vitesse change. | Elle se transforme en énergie de pesanteur.`, 'Regarde la vitesse et la hauteur.'));
    q(3, 'vf', (R) => vfl(R, `F | Une batterie stocke de l’énergie électrique. | Elle stocke de l’énergie chimique.
V | Un aliment contient de l’énergie chimique. | Le corps l’utilise pour bouger.
F | Une voiture garée a de l’énergie cinétique. | Elle n’est pas en mouvement.
V | Un objet peut avoir deux formes d’énergie à la fois. | Un avion en vol : cinétique et de pesanteur.`, 'Mouvement ? hauteur ? température ?'));
    S('conv');
    q(1, 'sortie', (R) => { const [o, a, b] = R.un(CV); return ch(`À quoi sert ${o} : quelle énergie veut-on obtenir ?`, 'Que fait cet objet pour nous ?', maj(b), [[maj(a), 'C’est l’énergie au départ.'], ...R.melange(TO.filter((x) => x !== b && x !== a && x !== 'chimique' && !(o === 'un feu de bois' && x === 'lumineuse'))).slice(0, 2).map((x) => [maj(x), `On veut surtout de l’énergie ${b}.`])], [`${maj(a)} → ${b}`, maj(b)]); });
    q(1, 'entree', (R) => { const [o, a, b] = R.un(CV.slice(0, 5)); return ch(`Quelle énergie faut-il fournir à ${o} pour qu’${/^une/.test(o) ? 'elle' : 'il'} fonctionne ?`, 'Qu’est-ce qui le fait fonctionner ?', maj(a), [[maj(b), 'C’est l’énergie obtenue.'], ...R.melange(TO.filter((x) => x !== a && x !== b)).slice(0, 2).map((x) => [maj(x), `Il faut fournir de l’énergie ${a}.`])], [`${maj(a)} → ${b}`, maj(a)]); });
    q(2, 'chaine', (R) => { const D = [[['Pile', 'électrique', 'Lampe', 'lumineuse', 'Pièce'], 'Lampe'], [['Vent', 'cinétique', 'Éolienne', 'électrique', 'Réseau'], 'Éolienne'], [['Soleil', 'lumineuse', 'Panneau', 'électrique', 'Maison'], 'Panneau'], [['Pile', 'électrique', 'Moteur', 'cinétique', 'Ventilateur'], 'Moteur']], [L, r] = R.un(D); return { ...ch(`<p>Dans cette chaîne énergétique, quel est le convertisseur ?</p>${chaine(L)}`, 'Il reçoit une forme d’énergie et en fournit une autre.', r, [[L[0], 'C’est le réservoir de départ.'], [L[4], 'Il reçoit l’énergie à la fin.']], [`Il reçoit de l’énergie ${L[1]} et fournit de l’énergie ${L[3]}.`, r]), cle: r }; });
    q(2, 'perte', (R) => { const e = R.int(5, 12) * 10, u = R.int(1, 4) * 10; return num(`Une lampe reçoit ${e} joules d’énergie électrique. Elle fournit ${e - u} joules de lumière. Le reste est de la chaleur. Combien de joules ?`, 'Rien ne se perd.', u, [[2 * e - u, 'On soustrait.'], [e - u, 'C’est l’énergie lumineuse.']], [[`${e} − ${e - u} = ${u}`, 'reçue − lumineuse'], `${u} joules`], 'joules'); });
    q(3, 'suite', (R) => qcm(R, `Un barrage produit de l’électricité. Quel est l’ordre des énergies ? | Pesanteur, cinétique, électrique | Cinétique, pesanteur, électrique > L’eau est d’abord en hauteur. | Électrique, cinétique, pesanteur > L’électricité est à la fin. | L’eau est en hauteur, elle tombe, l’alternateur tourne.
Une voiture électrique roule. Quel est l’ordre des énergies ? | Chimique, électrique, cinétique | Électrique, chimique, cinétique > La batterie contient de l’énergie chimique. | Chimique, cinétique, électrique > Le courant arrive avant le mouvement. | Batterie, courant, moteur.
Tu manges, puis tu cours. Quelle conversion ton corps fait-il ? | Chimique en cinétique et thermique | Cinétique en chimique > L’énergie vient des aliments. | Électrique en cinétique > L’énergie vient des aliments. | On bouge, et on a chaud.
On se frotte les mains : elles chauffent. Quelle est la conversion ? | Cinétique en thermique | Thermique en cinétique > C’est le mouvement qui chauffe. | Chimique en lumineuse > Il n’y a pas de lumière. | Le mouvement produit de la chaleur.`, 'Commence par le début de l’histoire.'));
    q(3, 'vf', (R) => vfl(R, `F | Une éolienne crée de l’énergie. | Elle convertit celle du vent.
V | Une lampe chauffe un peu. | Une partie de l’énergie devient thermique.
V | Un radiateur électrique convertit l’énergie électrique en énergie thermique. | C’est son rôle.
F | Un panneau photovoltaïque fonctionne la nuit. | Il lui faut de la lumière.
F | Un moteur convertit toute l’énergie en mouvement. | Il chauffe aussi.`, 'Énergie reçue, énergie fournie.'));
    S('reno');
    q(1, 'classer', (R) => cat(R, (t) => `Cette ressource est-elle renouvelable : ${t} ?`, ['Renouvelable', 'Non renouvelable'], RE, 'Se reconstitue-t-elle en une vie humaine ?'));
    q(1, 'trouver', (R) => quel(R, ['Quelle ressource est renouvelable ?', 'Quelle ressource n’est pas renouvelable ?'], RE, 'Se reconstitue-t-elle en une vie humaine ?'));
    q(2, 'part', (R) => { const a = R.int(20, 45), b = R.int(10, 25); return num(`Une région utilise ${a} % de pétrole, ${b} % de gaz, et le reste en énergies renouvelables. Quel est le pourcentage de renouvelables ?`, 'Le total est 100 %.', 100 - a - b, [[a + b, 'C’est la part des énergies fossiles.'], [100 - a, 'Il faut aussi enlever le gaz.']], [[`${a} + ${b} = ${a + b}`, 'fossiles'], [`100 − ${a + b} = ${100 - a - b}`, 'le reste'], `${100 - a - b} %`], '%'); });
    q(2, 'effet', (R) => qcm(R, `Quelle centrale rejette beaucoup de dioxyde de carbone ? | Une centrale au charbon | Une éolienne > Elle n’en rejette pas quand elle tourne. | Un barrage > Il n’en rejette pas quand il fonctionne. | Brûler du charbon produit du dioxyde de carbone.
Quel est l’inconvénient d’un panneau solaire ? | Il ne produit rien la nuit | Il rejette de la fumée > Il ne brûle rien. | Il utilise du pétrole pour fonctionner > Il utilise la lumière. | Sa production dépend de la lumière.
Quel est l’inconvénient d’un barrage ? | Il inonde une vallée | Il rejette beaucoup de dioxyde de carbone > Il ne brûle rien. | Il ne marche que le jour > L’eau coule aussi la nuit. | Un lac se forme derrière lui.
Quel déchet produit une centrale nucléaire ? | Des déchets radioactifs | Beaucoup de fumée noire > Elle ne brûle pas de combustible fossile. | Aucun > L’uranium utilisé reste dangereux. | On doit les surveiller très longtemps.`, 'Que brûle-t-on ? De quoi dépend-on ?'));
    q(3, 'reserve', (R) => { const a = R.int(3, 9), k = R.int(20, 60); return num(`Un gisement contient ${a * k} millions de tonnes de pétrole. On en extrait ${a} millions de tonnes par an. Dans combien d’années sera-t-il vide ?`, 'Combien de fois ?', k, [[a * k - a, 'On divise.'], [a * k * a, 'On divise.']], [[`${a * k} ÷ ${a} = ${k}`, 'réserve ÷ quantité par an'], `${k} ans`], 'ans'); });
    q(3, 'vf', (R) => vfl(R, `V | Le bois est renouvelable si on replante des arbres. | Un arbre pousse en une vie humaine.
F | Renouvelable veut dire sans aucun effet sur la nature. | Un barrage inonde une vallée.
F | Le pétrole se reforme en quelques années. | Il faut des millions d’années.
F | On trouve beaucoup de dihydrogène pur dans la nature. | Il faut le fabriquer avec de l’énergie.
V | Le vent vient de l’énergie du Soleil. | Le Soleil chauffe l’air et le met en mouvement.`, 'Une vie humaine, ou des millions d’années ?'));
    S('econ');
    q(1, 'moins', (R) => qcm(R, `Quel moyen utilise le moins d’énergie pour faire 1 km ? | Le vélo | La voiture > Elle déplace plus d’une tonne. | Le scooter > Son moteur brûle de l’essence. | On ne déplace que soi et un objet léger.
Quel geste économise le plus d’énergie dans une maison ? | Baisser le chauffage de 1 °C | Débrancher un réveil > Il consomme très peu. | Éteindre une seule DEL > Elle consomme très peu. | Le chauffage est la plus grosse dépense d’énergie.
Comment économiser l’énergie d’une casserole d’eau qui chauffe ? | Mettre un couvercle | Remuer sans arrêt > La chaleur s’échappe. | Ouvrir la fenêtre > L’air froid refroidit la casserole. | La chaleur reste dans la casserole.`, 'Qu’est-ce qui consomme le plus ?'));
    q(1, 'heures', (R) => { const e = R.int(2, 9) * 10, t = R.int(3, 9); return num(`Un appareil utilise ${e} unités d’énergie par heure. Combien en utilise-t-il en ${t} h ?`, 'Même quantité chaque heure.', e * t, [[e, 'C’est pour 1 h.'], [e + t, 'On multiplie.']], [[`${t} × ${e} = ${e * t}`, `${e} par heure`], `${e * t} unités`], 'unités'); });
    q(2, 'ampoules', (R) => { const a = R.un([8, 10, 12]), b = R.un([40, 60, 75]), k = R.int(3, 9); return num(`Une vieille ampoule utilise ${b} unités d’énergie par heure, une DEL ${a}. On change ${k} ampoules. Combien d’unités économise-t-on par heure ?`, 'Calcule d’abord l’économie pour une ampoule.', k * (b - a), [[b - a, 'C’est pour une seule ampoule.'], [k * b, 'Les DEL consomment aussi.']], [[`${b} − ${a} = ${b - a}`, 'une ampoule'], [`${k} × ${b - a} = ${k * (b - a)}`, `${k} ampoules`], `${k * (b - a)} unités`], 'unités'); });
    q(2, 'info', (R) => qcm(R, `Quelle source est la plus fiable sur le climat ? | Un rapport de scientifiques, avec des mesures | Une vidéo anonyme > On ne sait pas qui parle. | Une publicité > Elle veut vendre. | On sait qui écrit, et il y a des preuves.
Un article sur l’énergie date de 1995. Que faire ? | Chercher des chiffres plus récents | Le croire, car il est imprimé > Les chiffres ont changé. | Penser que tout est faux > Il pouvait être juste à son époque. | Une information peut être dépassée.
Une information étonnante circule en ligne. Quel est le meilleur réflexe ? | Chercher une autre source fiable | La partager vite > Elle peut être fausse. | Regarder le nombre de « j’aime » > Ce n’est pas une preuve. | On vérifie avec une deuxième source.`, 'Qui ? Quand ? Quelles preuves ?'));
    q(3, 'veille', (R) => { const e = R.int(2, 6), k = R.int(3, 8); return num(`Une box internet en veille utilise ${e} unités d’énergie par heure. On l’éteint la nuit, pendant ${k} h. Combien d’unités économise-t-on en 30 jours ?`, 'Une nuit d’abord, puis 30.', e * k * 30, [[e * k, 'C’est pour une seule nuit.'], [e * 30, `Il y a ${k} h par nuit.`]], [[`${e} × ${k} = ${e * k}`, 'une nuit'], [`${e * k} × 30 = ${e * k * 30}`, '30 nuits'], `${n(e * k * 30)} unités`], 'unités'); });
    q(3, 'vf', (R) => vfl(R, `V | Un appareil en veille consomme de l’énergie. | Peu, mais toute la journée.
V | L’énergie la moins polluante est celle qu’on n’utilise pas. | Rien n’est produit, rien n’est rejeté.
F | Une lampe DEL consomme plus qu’une vieille ampoule. | Elle consomme beaucoup moins.
F | Laisser le frigo ouvert refroidit la cuisine. | Son moteur chauffe la pièce.`, 'Où va l’énergie ?'));
  });
  if (typeof module !== 'undefined') module.exports = c;
})();
