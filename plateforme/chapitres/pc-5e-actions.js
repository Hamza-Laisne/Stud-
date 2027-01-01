// Physique-chimie, 5e : Actions et interactions
(() => {
  const K = typeof require === 'function' ? require('../kit') : Kit, { obj, vfl, n, ch, num, maj, cat, quel, qcm } = K;
  const AC = obj(`le pied sur un ballon | 0 | Le pied touche le ballon.
le vent sur une voile | 0 | L’air touche la voile.
le sol sur les chaussures | 0 | Le sol touche les chaussures.
l’eau sur un bateau | 0 | L’eau touche la coque.
la main sur un sac | 0 | La main touche le sac.
la Terre sur un avion en vol | 1 | La Terre agit sans toucher.
un aimant sur un clou, à 1 cm | 1 | L’aimant agit sans toucher.
une règle frottée sur des bouts de papier | 1 | Les papiers sautent vers la règle sans contact.
le Soleil sur la Terre | 1 | Le Soleil agit sans toucher.`);
  const SI = [['un livre posé sur une table', ['la table'], ['la Terre']], ['une lampe suspendue à un fil', ['le fil'], ['la Terre']], ['un clou attiré par un aimant, tenu par un fil', ['le fil'], ['la Terre', 'l’aimant']], ['un bateau à voile sur un lac', ['l’eau', 'l’air'], ['la Terre']], ['un vase posé sur un meuble', ['le meuble'], ['la Terre']]];
  const c = K.chapitre({ matiere: 'physique-chimie', niveau: '5e', id: 'actions-5e', code: 'act5', titre: 'Actions et interactions', intro: 'Qui agit sur quoi ? Avec ou sans contact ?', themes: [
    ['effe', 'Qui agit, et quel effet ?', 'Acteur et receveur', 'pied → ballon', ['L’acteur agit, le receveur subit.', 'Effets : mettre en mouvement, modifier un mouvement, déformer, maintenir en équilibre.'], ['On écrase une éponge', ['la main agit', 'acteur'], ['l’éponge subit', 'receveur'], 'Effet : déformer'], 'Un même contact peut avoir plusieurs effets.'],
    ['cont', 'Contact ou distance', 'Touche-t-il ?', 'vent, aimant, Terre', ['Contact : l’acteur touche l’objet.', 'À distance : il agit sans toucher.', 'La Terre agit toujours, à distance, vers le bas.'], ['Le vent sur une voile', ['l’air touche la voile', 'contact'], 'Action de contact'], 'L’air se touche, même s’il est invisible.'],
    ['inte', 'Interactions', 'A agit sur B, B sur A', 'double flèche', ['Si A agit sur B, alors B agit sur A.', 'Diagramme : trait plein pour le contact, pointillés à distance.', 'On n’oublie jamais la Terre.'], ['Un livre sur une table', ['la table', 'contact'], ['la Terre', 'à distance'], '2 interactions'], 'La Lune attire aussi la Terre : ce sont les marées.'],
    ['equi', 'Équilibre', 'Des actions qui se compensent', 'immobile', ['Immobile : les actions se compensent.', 'Si une action disparaît, l’objet bouge.'], ['Une lampe au bout d’un fil', ['la Terre vers le bas', 'action 1'], ['le fil vers le haut', 'action 2'], 'Elles se compensent'], 'Immobile ne veut pas dire « aucune action ».'],
  ] }, (q, S) => {
    S('effe');
    q(1, 'effet', (R) => cat(R, (t) => `${t} Quel est l’effet principal ?`, ['Mettre en mouvement', 'Modifier un mouvement', 'Déformer', 'Maintenir en équilibre'], obj(`On tape dans un ballon immobile. | 0 | Le ballon était immobile, il part.
On lance une fléchette. | 0 | Elle se met à avancer.
Le gardien renvoie une balle. | 1 | La balle change de sens.
On freine à vélo. | 1 | La vitesse diminue.
On écrase une éponge. | 2 | L’éponge change de forme.
On étire un élastique. | 2 | L’élastique change de forme.
Une étagère soutient des livres. | 3 | Les livres restent immobiles.
Un clou retient un tableau. | 3 | Le tableau reste immobile.`), 'Que se passe-t-il pour l’objet ?'));
    q(1, 'qui', (R) => { const [a, b, v] = R.un([['la raquette', 'la balle', 'La raquette frappe la balle.'], ['le marteau', 'le clou', 'Le marteau enfonce le clou.'], ['le vent', 'le cerf-volant', 'Le vent pousse le cerf-volant.'], ['la grue', 'la poutre', 'La grue soulève la poutre.']]), k = R.int(0, 1); return { ...ch(`${v} Quel objet ${k ? 'subit l’action (le receveur)' : 'agit (l’acteur)'} ?`, 'Qui agit sur quoi ?', maj(k ? b : a), [[maj(k ? a : b), k ? 'C’est lui qui agit.'.replace('lui', /^la/.test(a) ? 'elle' : 'lui') : 'Cet objet subit l’action.']], [k ? 'Le receveur subit l’action.' : 'L’acteur exerce l’action.', maj(k ? b : a)]), deux: 1 }; });
    q(2, 'quel', (R) => qcm(R, `Une balle de tennis s’écrase sur la raquette, puis repart. Quels effets a la raquette ? | Déformer et modifier le mouvement | Déformer seulement > La balle repart dans l’autre sens. | Maintenir en équilibre > La balle n’est pas immobile. | Deux effets pour une même action.
Le parachute freine la chute. Quel est l’effet de l’air ? | Modifier un mouvement | Mettre en mouvement > La personne bougeait déjà. | Maintenir en équilibre > Elle descend encore. | La vitesse diminue.
Un aimant dévie une bille d’acier qui roule. Quel est l’effet ? | Modifier un mouvement | Déformer > La bille garde sa forme. | Mettre en mouvement > Elle roulait déjà. | La trajectoire change.`, 'L’objet bougeait-il avant ?'));
    q(2, 'phrase', (R) => { const [a, b] = R.un([['le ressort', 'la bille'], ['le pied', 'le sable'], ['le chien', 'la laisse'], ['le vent', 'l’arbre']]); return ch(`On étudie l’action exercée par ${a} sur ${b}. Quel est l’acteur ?`, '« par » : qui agit. « sur » : qui subit.', maj(a), [[maj(b), 'Après « sur » : c’est le receveur.'], ['La Terre', 'On parle d’une autre action.']], [[`par ${a}`, 'acteur'], [`sur ${b}`, 'receveur'], maj(a)]); });
    q(3, 'deux', (R) => qcm(R, `Un ballon roule sur l’herbe et s’arrête. Pourquoi ? | L’herbe agit sur lui et le freine | Il n’y a plus d’action sur lui > Sans action, il continuerait. | La Terre le pousse en arrière > La Terre attire vers le bas. | L’action de l’herbe modifie son mouvement.
Sur la glace, un palet glisse longtemps. Pourquoi ? | La glace le freine très peu | La glace le pousse > Elle ne fait que le freiner un peu. | Il est plus léger sur la glace > Sa masse ne change pas. | Peu de frottement : sa vitesse diminue lentement.`, 'Quelle action change la vitesse ?'));
    q(3, 'vf', (R) => vfl(R, `V | Une action peut déformer et mettre en mouvement à la fois. | Un pied sur un ballon, par exemple.
F | Seuls les êtres vivants peuvent agir sur un objet. | Le vent, un aimant ou la Terre aussi.
V | Ralentir un objet, c’est modifier son mouvement. | La valeur de la vitesse change.
F | Une action produit toujours un mouvement. | Elle peut déformer ou maintenir en équilibre.`, 'Quatre effets possibles.'));
    S('cont');
    q(1, 'type', (R) => cat(R, (t) => `L’action exercée par ${t} est-elle de contact ou à distance ?`, ['De contact', 'À distance'], AC, 'L’acteur touche-t-il l’objet ?'));
    q(1, 'lequel', (R) => quel(R, ['Quelle action est de contact ?', 'Quelle action est à distance ?'], AC, 'L’acteur touche-t-il l’objet ?'));
    q(2, 'terre', (R) => qcm(R, `On lance une balle vers le haut. Pendant la montée, la Terre agit-elle sur la balle ? | Oui, vers le bas | Non, la balle monte > L’action de la Terre ne s’arrête jamais. | Oui, vers le haut > La Terre attire toujours vers elle. | C’est pourquoi la balle ralentit.
Un livre est posé sur une table. La Terre agit-elle sur lui ? | Oui, elle l’attire toujours | Non, il ne tombe pas > La table compense l’action de la Terre. | Seulement s’il tombe > L’action existe aussi au repos. | La table l’empêche de tomber.
Une balle quitte la main. La main agit-elle encore sur elle ? | Non, il n’y a plus de contact | Oui, tant que la balle monte > L’action de la main est une action de contact. | Oui, mais plus faiblement > Sans contact, elle est nulle. | Seules la Terre et l’air agissent.`, 'La Terre agit toujours. Un contact peut cesser.'));
    q(2, 'aimant', (R) => qcm(R, `Quel objet un aimant attire-t-il ? | Un clou en fer | Une pièce en aluminium > L’aluminium n’est pas attiré. | Une règle en plastique > Le plastique n’est pas attiré. | Le fer, l’acier et le nickel sont attirés.
On approche deux aimants par leurs pôles nord. Que se passe-t-il ? | Ils se repoussent | Ils s’attirent > Ce sont deux pôles identiques. | Rien > Deux aimants agissent toujours l’un sur l’autre. | Pôles identiques : répulsion.
Une règle frottée attire des bouts de papier sans les toucher. Quel type d’action est-ce ? | Une action à distance | Une action de contact > La règle ne touche pas le papier au départ. | Aucune action > Le papier bouge. | C’est l’électricité statique.`, 'Contact ou distance ?'));
    q(3, 'compter', (R) => { const [x, C, D] = R.un(SI), k = R.int(0, 1); return { ...num(`On étudie ${x}. Combien d’actions ${k ? 'à distance' : 'de contact'} subit-il ?${/voile/.test(x) ? '' : ' On néglige l’air.'}`.replace('une lampe suspendue à un fil. Combien d’actions à distance subit-il', 'une lampe suspendue à un fil. Combien d’actions à distance subit-elle').replace('une lampe suspendue à un fil. Combien d’actions de contact subit-il', 'une lampe suspendue à un fil. Combien d’actions de contact subit-elle'), k ? 'Pense à la Terre.' : 'Qu’est-ce qui touche l’objet ?', (k ? D : C).length, [[(k ? D : C).length + (k ? C : D).length, 'Tu as compté les deux types.'], [0, 'Cherche encore.']], [[(k ? D : C).join(', '), k ? 'à distance' : 'de contact'], `${(k ? D : C).length} action${(k ? D : C).length > 1 ? 's' : ''}`], ''), cle: x + k }; });
    q(3, 'vf', (R) => vfl(R, `F | Dans l’espace, la Terre n’agit plus sur la Lune. | Elle l’attire : la Lune tourne autour d’elle.
V | L’action du vent est une action de contact. | L’air touche l’objet.
F | Un objet posé n’est plus attiré par la Terre. | Elle agit toujours.
V | Un aimant peut agir à travers une feuille de papier. | Il agit à distance.`, 'Contact : ça touche.'));
    S('inte');
    q(1, 'inverse', (R) => { const [a, b, x] = R.un([['un aimant', 'un clou', 'attire'], ['la Terre', 'la Lune', 'attire'], ['une main', 'un mur', 'pousse'], ['le Soleil', 'la Terre', 'attire']]); const d = (t) => t.replace(/^une /, 'la ').replace(/^un (?=[aeo])/, 'l’').replace(/^un /, 'le '); return ch(`${maj(a)} ${x} ${b}. Que peut-on dire ${('de ' + d(b)).replace('de le ', 'du ')} ?`, 'Une interaction va dans les deux sens.', `${/^la/.test(b) ? 'Elle' : 'Il'} ${x} aussi ${d(a)}`, [[`${/^la/.test(b) ? 'Elle' : 'Il'} n’agit pas sur ${d(a)}`, 'Si A agit sur B, alors B agit sur A.'], [`${/^la/.test(b) ? 'Elle' : 'Il'} agit seulement par contact`, x === 'attire' ? 'Cette interaction est à distance.' : 'Ce n’est pas la question : l’action existe dans les deux sens.']], ['Si A agit sur B, alors B agit sur A.', `${/^la/.test(b) ? 'Elle' : 'Il'} ${x} aussi ${d(a)}`]); });
    q(1, 'trait', (R) => cat(R, (t) => `Dans un diagramme objet-interactions, comment trace-t-on l’interaction entre ${t} ?`, ['En trait plein', 'En pointillés'], obj(`un livre et la table où il est posé | 0 | C’est une interaction de contact.
une lampe et le fil qui la tient | 0 | C’est une interaction de contact.
un bateau et l’eau | 0 | C’est une interaction de contact.
un livre et la Terre | 1 | C’est une interaction à distance.
un clou et un aimant sans contact | 1 | C’est une interaction à distance.
la Lune et la Terre | 1 | C’est une interaction à distance.`), 'Plein : contact. Pointillés : distance.'));
    q(2, 'diag', (R) => { const [x, C, D] = R.un(SI), T = [...C, ...D], W = ['la pluie', 'le plafond', 'la Lune', 'le mur'].filter((w) => !T.includes(w)), r = maj(T.join(', ')); return ch(`On construit le diagramme pour ${x}. Quels objets écrit-on autour ?${/voile/.test(x) ? '' : ' On néglige l’air.'}`, 'Ce qui touche, puis la Terre et les aimants', r, [[maj(C.join(', ')), 'Il manque les actions à distance.'], [maj([...C, R.un(W)].join(', ')), 'La Terre agit toujours.'], ...(D.length > 1 ? [[maj([...C, D[0]].join(', ')), 'Il manque l’aimant.']] : [])], [[C.join(', '), 'contact'], [D.join(', '), 'à distance'], r]); });
    q(2, 'nombre', (R) => { const [x, C, D] = R.un(SI), t = C.length + D.length; return num(`Combien de doubles flèches y a-t-il dans le diagramme pour ${x} ?${/voile/.test(x) ? '' : ' On néglige l’air.'}`, 'Une double flèche par interaction', t, [[C.length, 'Ajoute les interactions à distance.'], [2 * t, 'Une double flèche compte pour une interaction.']], [[`${C.length} de contact`, C.join(', ')], [`${D.length} à distance`, D.join(', ')], `${t} doubles flèches`], ''); });
    q(3, 'reaction', (R) => qcm(R, `Une personne en patins pousse un mur. Que se passe-t-il ? | Elle recule | Le mur recule > Il est fixé au sol. | Rien ne bouge > Le mur pousse aussi la personne. | Le mur agit sur elle.
Un ballon gonflé est lâché ouvert : l’air sort vers l’arrière. Que fait le ballon ? | Il part vers l’avant | Il part vers l’arrière > L’air est poussé vers l’arrière, le ballon vers l’avant. | Il reste sur place > L’air agit aussi sur lui. | C’est le principe de la fusée.
Pourquoi avance-t-on en nageant ? | L’eau pousse la personne vers l’avant | L’eau tire la personne vers le fond > Ce n’est pas ce qui fait avancer. | Les bras poussent la personne > Ils poussent l’eau vers l’arrière. | On pousse l’eau, et l’eau nous pousse.`, 'Si A pousse B, alors B pousse A.'));
    q(3, 'vf', (R) => vfl(R, `V | La Lune attire la Terre. | Elle provoque les marées.
F | Un clou n’agit pas sur un aimant. | L’interaction va dans les deux sens.
V | On n’oublie jamais la Terre dans un diagramme. | Elle agit sur tous les objets proches.
F | On trace une interaction de contact en pointillés. | Trait plein.`, 'A sur B, et B sur A.'));
    S('equi');
    q(1, 'deux', (R) => { const [x, h] = R.un([['Une lampe est suspendue à un fil.', 'Le fil'], ['Un livre est posé sur une table.', 'La table'], ['Une valise immobile est tenue à la main.', 'La main'], ['Un bouchon flotte sur l’eau.', 'L’eau']]), k = R.int(0, 1); return { ...ch(`${x} Qui agit sur l’objet vers le ${k ? 'haut' : 'bas'} ?`, k ? 'Qui l’empêche de tomber ?' : 'Qui l’attire ?', k ? h : 'La Terre', [[k ? 'La Terre' : h, k ? 'La Terre attire vers le bas.' : 'Cet objet retient ou soutient.'], ['Personne', 'Deux actions se compensent.']], [k ? 'L’objet est retenu vers le haut.' : 'La Terre attire vers le bas.', k ? h : 'La Terre']), cle: x + k }; });
    q(1, 'coupe', (R) => qcm(R, `On coupe le fil d’une lampe suspendue. Pourquoi tombe-t-elle ? | L’action de la Terre n’est plus compensée | La Terre se met à agir > Elle agissait déjà. | L’air la pousse vers le bas > On peut négliger l’air. | Il ne reste qu’une action.
On retire la chaise sous un sac. Pourquoi tombe-t-il ? | Plus rien ne compense l’action de la Terre | Il devient plus lourd > Sa masse ne change pas. | La chaise le tirait > Elle le soutenait. | La chaise agissait vers le haut.`, 'Quelle action disparaît ?'));
    q(2, 'corde', (R) => qcm(R, `Au tir à la corde, la corde ne bouge pas. Que peut-on dire ? | Les actions des deux équipes se compensent | Personne ne tire > Elle est bien tendue. | Une équipe tire plus fort > La corde bougerait de son côté. | Immobile : les actions se compensent.
Un livre est immobile sur une table. Combien d’actions subit-il, sans compter l’air ? | Deux | Aucune > La Terre et la table agissent. | Une > La table compense la Terre. | La Terre vers le bas, la table vers le haut.
On pousse une armoire : elle ne bouge pas. Pourquoi ? | Le sol la retient autant qu’on la pousse | On n’agit pas sur elle > On la pousse bien. | La Terre la pousse en arrière > La Terre attire vers le bas. | Les actions se compensent.`, 'Immobile : tout se compense.'));
    q(2, 'bouge', (R) => cat(R, (t) => `${t} Les actions se compensent-elles ?`, ['Oui', 'Non'], obj(`Un tableau est accroché au mur, immobile. | 0 | Il est immobile.
Un bateau flotte sans bouger. | 0 | Il est immobile.
Une boîte est posée sur le sol. | 0 | Elle est immobile.
Une pomme se détache et commence à tomber. | 1 | Sa vitesse augmente.
Une voiture freine. | 1 | Sa vitesse diminue.
Une balle rebondit sur un mur. | 1 | Son mouvement change de sens.`), 'L’objet est-il immobile ?'));
    q(3, 'balance', (R) => { const m = R.int(2, 9) * 100, k = R.int(2, 5); return num(`Une balance à deux plateaux est en équilibre. À gauche, ${k} boîtes identiques. À droite, une masse de ${n(m * k)} g. Quelle est la masse d’une boîte ?`, 'Équilibre : même masse des deux côtés', m, [[m * k, `C’est la masse de ${k} boîtes.`], [m * k * k, 'On divise.']], [[`${k} boîtes : ${n(m * k)} g`, 'équilibre'], [`${n(m * k)} ÷ ${k} = ${m}`, 'une boîte'], `${m} g`], 'g'); });
    q(3, 'vf', (R) => vfl(R, `F | Un objet immobile ne subit aucune action. | Les actions se compensent.
V | Si on supprime une des deux actions, l’objet bouge. | L’autre n’est plus compensée.
V | Un objet posé subit l’action de son support. | Il le soutient vers le haut.
F | Sur un bouchon qui flotte, la Terre n’agit pas. | L’eau compense son action.`, 'Immobile : actions compensées.'));
  });
  if (typeof module !== 'undefined') module.exports = c;
})();
