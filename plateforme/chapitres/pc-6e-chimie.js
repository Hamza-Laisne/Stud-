// Physique-chimie, 6e : Transformations chimiques et sécurité
(() => {
  const K = typeof require === 'function' ? require('../kit') : Kit, { obj, vfl, ch, num, cat, quel, qcm } = K;
  const TR = obj(`Le bois brûle dans la cheminée. | 0 | Il se forme des cendres et de la fumée.
Un clou rouille dehors. | 0 | La rouille est une nouvelle matière.
Le vinaigre mousse sur le bicarbonate. | 0 | Un gaz se forme.
Une pomme coupée devient brune. | 0 | La couleur change : une nouvelle matière se forme.
Un gâteau cuit au four. | 0 | De nouvelles matières se forment.
Le sucre se dissout dans le thé. | 1 | Le sucre est toujours là : c’est un mélange.
On mélange du sirop et de l’eau. | 1 | Le sirop et l’eau sont toujours là.
On mélange du sable et de l’eau. | 1 | Le sable et l’eau sont toujours là.
Un glaçon fond. | 2 | C’est toujours de l’eau.
L’eau bout dans la casserole. | 2 | L’eau devient un gaz, mais reste de l’eau.
La cire fond près de la flamme. | 2 | C’est toujours de la cire.`);
  const DA = [['Inflammable', 'Il peut prendre feu facilement.', 'Loin de toute flamme'], ['Corrosif', 'Il attaque la peau et les yeux.', 'Avec des gants et des lunettes'], ['Toxique', 'Il empoisonne, même en petite quantité.', 'Ne jamais l’avaler ni le respirer'], ['Comburant', 'Il fait brûler plus fort les autres produits.', 'Loin des produits qui brûlent']];
  const c = K.chapitre({ matiere: 'physique-chimie', niveau: '6e', id: 'chimie-6e', code: 'chi6', titre: 'Transformations chimiques et sécurité', intro: 'Une nouvelle matière apparaît-elle ? Et comment se protéger ?', themes: [
    ['reco', 'Reconnaître', 'Nouvelle matière ou non ?', 'réactifs → produits', ['De nouvelles matières se forment : transformation chimique.', 'Rien de nouveau, tout est mélangé : mélange.', 'Même matière, autre état : changement d’état.'], ['Un clou rouille', ['le fer disparaît', 'réactif'], ['la rouille apparaît', 'produit'], 'Transformation chimique'], 'Des bulles ne suffisent pas : l’eau qui bout reste de l’eau.'],
    ['reac', 'Réactifs et produits', 'Avant et après', 'disparaît → se forme', ['Réactif : il disparaît.', 'Produit : il se forme.', 'Tout s’arrête quand un réactif a disparu.'], ['La bougie sous un bocal', ['le dioxygène est consommé', 'réactif'], 'La flamme s’éteint'], 'Le dioxygène de l’air est souvent un réactif invisible.'],
    ['picto', 'Les dangers', 'Lire une étiquette', 'losange rouge', ['Inflammable : prend feu.', 'Corrosif : attaque la peau.', 'Toxique : empoisonne.', 'Comburant : fait brûler plus fort.'], ['Un déboucheur corrosif', ['il attaque la peau', 'danger'], 'Gants et lunettes'], 'Ne mélange jamais deux produits ménagers.'],
    ['secu', 'Les bons gestes', 'Avant, pendant, après', '15 ou 112', ['On lit l’étiquette.', 'On se protège et on aère.', 'On ne mélange pas. On n’en verse pas dans l’évier.'], ['Un reste de peinture', ['il pollue l’eau', 'pas dans l’évier'], 'À la déchetterie'], 'Un produit changé de bouteille devient très dangereux.'],
  ] }, (q, S) => {
    S('reco');
    q(1, 'classer', (R) => cat(R, (t) => `${t} De quoi s’agit-il ?`, ['Transformation chimique', 'Mélange', 'Changement d’état'], TR, 'Une nouvelle matière se forme-t-elle ?'));
    q(1, 'trouver', (R) => quel(R, ['Quelle situation est une transformation chimique ?'], TR, 'Une nouvelle matière se forme-t-elle ?'));
    q(2, 'indice', (R) => qcm(R, `On verse du vinaigre sur de la craie. Quel indice montre une transformation chimique ? | Des bulles de gaz apparaissent | La craie est mouillée > Mouiller n’est pas transformer. | Le vinaigre coule > C’est juste un liquide. | Un nouveau gaz se forme.
Une pièce en cuivre devient verte après des années. Quel indice montre une transformation chimique ? | La couleur a changé | La pièce est ronde > Sa forme n’a pas changé. | La pièce est froide > Ce n’est pas un indice. | Une nouvelle matière verte s’est formée.
On mélange deux liquides limpides : un solide blanc apparaît. Que s’est-il passé ? | Une transformation chimique | Une fusion > La fusion forme un liquide. | Un simple mélange > Un solide nouveau est apparu. | Un nouveau solide s’est formé.
On mélange deux liquides à 20 °C. Le mélange monte tout seul à 45 °C. Que s’est-il sans doute passé ? | Une transformation chimique | Une évaporation > Elle refroidit. | Rien du tout > La température a changé sans chauffage. | De la chaleur est produite.`, 'Couleur, gaz, solide ou chaleur ?'));
    q(2, 'bulles', (R) => qcm(R, `L’eau bout : il y a des bulles. Est-ce une transformation chimique ? | Non, c’est toujours de l’eau | Oui, car il y a des bulles > Ce sont des bulles de vapeur d’eau. | Oui, car elle est chaude > Chauffer ne suffit pas. | C’est une vaporisation.
On ouvre une bouteille de soda : des bulles sortent. Est-ce une transformation chimique ? | Non, le gaz était déjà dissous | Oui, un nouveau gaz se forme > Le gaz était déjà dans la boisson. | Oui, le sucre brûle > Rien ne brûle. | Le gaz dissous s’échappe.
On met un comprimé effervescent dans l’eau : des bulles sortent. Est-ce une transformation chimique ? | Oui, un nouveau gaz se forme | Non, l’eau bout > L’eau est froide. | Non, c’est une fusion > Le comprimé n’est pas chauffé. | Le gaz n’existait pas avant.`, 'Le gaz existait-il déjà ?'));
    q(3, 'bougie', (R) => qcm(R, `Une bougie allumée : la cire devient liquide, puis elle brûle dans la mèche. Quelle est la transformation chimique ? | La cire brûle | La cire devient liquide > C’est une fusion. | Les deux > La fusion est un changement d’état. | En brûlant, la cire forme de nouvelles matières.
On fait du caramel : le sucre fond, puis devient brun. Quelle est la transformation chimique ? | Le sucre devient brun | Le sucre fond > C’est un changement d’état. | Aucune > La couleur et le goût changent. | De nouvelles matières se forment.
On cuit un œuf : le blanc devient solide. Si on le refroidit, redevient-il transparent ? | Non, la matière a été transformée | Oui, comme de la glace qui fond > Ce n’est pas un changement d’état. | Oui, mais lentement > La cuisson ne s’inverse pas. | On ne peut pas revenir en arrière.`, 'Peut-on revenir en arrière ?'));
    q(3, 'vf', (R) => vfl(R, `F | Dès qu’il y a des bulles, c’est une transformation chimique. | L’eau qui bout fait des bulles et reste de l’eau.
V | Quand le papier brûle, de nouvelles matières se forment. | Des cendres et des gaz.
F | Dissoudre du sel est une transformation chimique. | Le sel est toujours là.
V | La digestion est faite de transformations chimiques. | Les aliments deviennent d’autres matières.
F | La fusion de la glace crée une nouvelle matière. | C’est toujours de l’eau.`, 'Une nouvelle matière se forme-t-elle ?'));
    S('reac');
    q(1, 'role', (R) => { const D = [['Le fer, l’eau et le dioxygène forment la rouille.', [['Le fer', 0], ['L’eau', 0], ['Le dioxygène', 0]], 'La rouille'], ['Le vinaigre et le bicarbonate forment du dioxyde de carbone.', [['Le vinaigre', 0], ['Le bicarbonate', 0]], 'Le dioxyde de carbone'], ['Le charbon et le dioxygène forment du dioxyde de carbone.', [['Le charbon', 0], ['Le dioxygène', 0]], 'Le dioxyde de carbone']], [t, L, P0] = R.un(D); return { ...ch(`${t} Quel est le produit ?`, 'Le produit se forme.', P0, L.map((x) => [x[0], 'C’est un réactif : il disparaît.']), ['Le produit est la matière qui se forme.', P0]), deux: 1 }; });
    q(1, 'reactif', (R) => qcm(R, `Le charbon brûle dans l’air. Quel gaz est un réactif ? | Le dioxygène | Le dioxyde de carbone > Il se forme : c’est un produit. | Le diazote > Il ne participe pas. | Brûler consomme du dioxygène.
On verse du vinaigre sur du bicarbonate. Lequel est un réactif ? | Le bicarbonate | Le dioxyde de carbone > Il se forme : c’est un produit. | La mousse > Elle contient le gaz qui se forme. | Un réactif disparaît peu à peu.
Un clou en fer rouille. Lequel est un réactif ? | Le fer | La rouille > Elle se forme : c’est un produit. | Le diazote > Il ne participe pas. | Le fer est consommé.`, 'Un réactif disparaît.'));
    q(2, 'temps', (R) => { const k = R.int(2, 4), t = R.int(8, 15); return num(`Une bougie s’éteint en ${t} s sous un bocal de 1 L. Combien de temps environ brûle-t-elle sous un bocal de ${k} L ?`, `Il y a ${k} fois plus de dioxygène.`, k * t, [[t, 'Il y a plus de dioxygène.'], [[t, k], 'Plus de dioxygène : elle brûle plus longtemps.']], [[`${k} × ${t} = ${k * t}`, `${k} fois plus d’air`], `${k * t} s`], 's'); });
    q(2, 'arret', (R) => qcm(R, `Le vinaigre ne mousse plus. Il reste du bicarbonate au fond. Quel réactif a disparu ? | Le vinaigre | Le bicarbonate > On le voit encore au fond. | Le gaz > Le gaz est un produit. | Tout s’arrête quand un réactif a disparu.
Il ne mousse plus, et il ne reste plus de bicarbonate. Que faire pour que ça mousse à nouveau ? | Ajouter du bicarbonate | Ajouter de l’eau > L’eau n’est pas le réactif qui manque. | Attendre > Un réactif a disparu. | Il faut le réactif qui manque.
Où une bougie brûle-t-elle le plus longtemps ? | À l’air libre | Sous un petit bocal > Le dioxygène s’épuise vite. | Sous un grand bocal > Le dioxygène finit par manquer. | Le dioxygène ne manque pas à l’air libre.`, 'Quel réactif manque ?'));
    q(3, 'clou', (R) => qcm(R, `Trois clous : A dans l’air sec, B dans l’eau au contact de l’air, C dans l’eau sans air, sous une couche d’huile. Lequel rouille ? | B | A > Il manque l’eau. | C > Il manque le dioxygène de l’air. | Il faut le fer, l’eau et le dioxygène.
Pourquoi peint-on les grilles en fer ? | Pour que l’eau et l’air ne touchent pas le fer | Pour attirer l’eau > L’eau fait rouiller. | Pour que le fer fonde > La peinture ne fait pas fondre. | Sans eau ni dioxygène, pas de rouille.
Pourquoi met-on du citron sur une pomme coupée ? | Il ralentit le brunissement dû au dioxygène de l’air | Il refroidit la pomme > La température ne change pas. | Il nettoie la couleur brune > Il agit avant qu’elle se forme. | Le brunissement est une transformation chimique.`, 'Il faut tous les réactifs.'));
    q(3, 'vf', (R) => vfl(R, `V | Une bougie a besoin de dioxygène pour brûler. | Le dioxygène est un réactif.
F | Un produit disparaît pendant la transformation. | C’est le réactif qui disparaît.
F | La rouille se forme dans un air parfaitement sec. | Il faut aussi de l’eau.
V | Couvrir une casserole en feu éteint la flamme. | Le dioxygène n’arrive plus.
F | Il faut verser de l’eau sur de l’huile en feu. | C’est très dangereux : l’huile brûlante est projetée.`, 'Réactif : disparaît. Produit : se forme.'));
    S('picto');
    q(1, 'sens', (R) => { const k = R.int(0, 3); return ch(`Un produit est « ${DA[k][0].toLowerCase()} ». Que risque-t-on ?`, 'Lis le mot.', DA[k][1], R.melange([0, 1, 2, 3].filter((j) => j !== k)).map((j) => [DA[j][1], `C’est un produit « ${DA[j][0].toLowerCase()} ».`]), [DA[k][1], DA[k][0]]); });
    q(1, 'mot', (R) => { const k = R.int(0, 3); return ch(`${DA[k][1]} Quel mot décrit ce produit ?`, 'Quel est le danger ?', DA[k][0], R.melange([0, 1, 2, 3].filter((j) => j !== k)).map((j) => [DA[j][0], DA[j][1]]), [DA[k][1], DA[k][0]]); });
    q(2, 'geste', (R) => { const k = R.int(0, 3); return ch(`Un flacon porte le pictogramme « ${DA[k][0].toLowerCase()} ». Quel geste est le plus adapté ?`, 'Pense au danger.', DA[k][2], R.melange([0, 1, 2, 3].filter((j) => j !== k)).slice(0, 2).map((j) => [DA[j][2], `Ici, le danger est : ${DA[k][1].toLowerCase().replace('.', '')}.`]), [DA[k][1], DA[k][2]]); });
    q(2, 'produit', (R) => qcm(R, `L’alcool à brûler porte un pictogramme avec une flamme. Que signifie-t-il ? | Inflammable | Corrosif > Le dessin serait une main attaquée. | Toxique > Le dessin serait une tête de mort. | Une flamme : il prend feu facilement.
Un déboucheur de canalisations montre une main attaquée. Que signifie-t-il ? | Corrosif | Inflammable > Le dessin serait une flamme. | Comburant > Le dessin serait une flamme sur un cercle. | Il attaque la peau.
Un produit montre une tête de mort. Que signifie-t-elle ? | Toxique | Corrosif > Le dessin serait une main attaquée. | Inflammable > Le dessin serait une flamme. | Il empoisonne, même en petite quantité.
Un produit montre une flamme posée sur un cercle. Que signifie-t-elle ? | Comburant | Inflammable > La flamme serait seule. | Toxique > Le dessin serait une tête de mort. | Il fait brûler plus fort les autres produits.`, 'Regarde le dessin.'));
    q(3, 'deux', (R) => qcm(R, `Pourquoi range-t-on un comburant loin d’un produit inflammable ? | Le feu serait beaucoup plus fort | Ils deviennent corrosifs > Ce n’est pas le danger ici. | Ils gèlent ensemble > Le danger est l’incendie. | L’un prend feu, l’autre aide le feu.
Un produit est corrosif et toxique. Quelle protection choisir ? | Gants, lunettes, et pièce aérée | Gants seulement > On pourrait le respirer ou en recevoir dans les yeux. | Pièce aérée seulement > La peau et les yeux sont en danger. | Il faut se protéger des deux dangers.
Un détartrant est corrosif. Il touche ta main. Que faire en premier ? | Rincer longtemps à l’eau | Mettre du vinaigre > On ne mélange pas les produits. | Attendre de voir > Plus on attend, plus il attaque la peau. | On rince, puis on appelle un adulte ou le 15.`, 'Quel est le danger ?'));
    q(3, 'vf', (R) => vfl(R, `F | Un produit vendu en magasin n’est jamais dangereux. | La Javel et les déboucheurs sont dangereux.
V | Le pictogramme est un dessin noir dans un losange rouge. | C’est le même dans tous les pays.
F | Comburant veut dire qu’il empoisonne. | Il fait brûler plus fort les autres produits.
V | Un produit peut porter plusieurs pictogrammes. | Il peut avoir plusieurs dangers.`, 'Pense aux produits de la maison.'));
    S('secu');
    q(1, 'bon', (R) => cat(R, (t) => `${t} Est-ce un bon geste ?`, ['Oui', 'Non'], obj(`Lire l’étiquette avant d’utiliser un produit. | 0 | Elle indique les dangers.
Ouvrir la fenêtre pendant le nettoyage. | 0 | On respire moins de vapeurs.
Porter des gants avec un déboucheur. | 0 | Il attaque la peau.
Mettre de la Javel dans une bouteille d’eau vide. | 1 | Quelqu’un pourrait la boire.
Mélanger Javel et vinaigre pour mieux nettoyer. | 1 | Un gaz très toxique se forme.
Sentir de près un produit inconnu. | 1 | Ses vapeurs peuvent être toxiques.
Ranger la Javel sous l’évier, à portée d’un bébé. | 1 | Elle doit être hors de portée.`), 'Que pourrait-il arriver ?'));
    q(1, 'appel', (R) => qcm(R, `Un enfant a avalé un produit ménager. Que faire ? | Appeler le 15 ou le 112 | Le faire vomir > Le produit brûlerait une deuxième fois. | Lui donner du lait > Cela peut aggraver la situation. | Les secours disent quoi faire.
Une odeur forte apparaît après un mélange de produits. Que faire en premier ? | Sortir et aérer | Se pencher pour mieux sentir > Le gaz peut être toxique. | Ajouter un autre produit > Le danger augmente. | On s’éloigne, puis on appelle le 15 ou le 112.`, 'Pense aux secours.'));
    q(2, 'javel', (R) => qcm(R, `Que se forme-t-il si on mélange de la Javel et un détartrant ? | Un gaz très toxique | De l’eau pure > C’est une transformation chimique dangereuse. | Rien > Un gaz se forme. | C’est le dichlore.
Pourquoi le mélange Javel et vinaigre est-il une transformation chimique ? | Une nouvelle matière se forme : le dichlore | Parce que le mélange est liquide > Un mélange liquide n’est pas toujours une transformation. | Parce que la Javel sent fort > L’odeur de la Javel existait avant. | Le dichlore n’était pas là avant.`, 'Une nouvelle matière apparaît.'));
    q(2, 'dilution', (R) => { const b = R.un([10, 20, 25, 40]), k = R.int(3, 8); return num(`L’étiquette indique : ${b} mL de produit pour 1 L d’eau. Quelle quantité de produit faut-il pour ${k} L d’eau ?`, 'C’est proportionnel.', b * k, [[b, 'C’est pour 1 L.'], [b + k, 'On multiplie.']], [[`${k} × ${b} = ${b * k}`, `${b} mL par litre`], `${b * k} mL`], 'mL'); });
    q(3, 'dechet', (R) => qcm(R, `Que faire d’un vieux pot de peinture à moitié plein ? | Le porter à la déchetterie | Le vider dans l’évier > Il polluerait l’eau. | Le mettre avec le verre à recycler > Il contient un produit dangereux. | C’est un déchet dangereux.
Où jeter des piles usées ? | Dans un bac de collecte | À la poubelle ordinaire > Elles contiennent des métaux polluants. | Dans la nature > Elles pollueraient le sol. | Elles sont collectées dans les magasins.
Que faire d’un médicament périmé ? | Le rapporter à la pharmacie | Le jeter dans les toilettes > Il polluerait l’eau. | Le garder au cas où > Il est périmé. | La pharmacie le collecte.`, 'Évier, nature ou collecte ?'));
    q(3, 'vf', (R) => vfl(R, `V | On garde un produit dans sa bouteille d’origine. | L’étiquette indique les dangers.
F | Deux produits nettoient mieux s’ils sont mélangés. | Ils peuvent former un gaz toxique.
V | Le 112 est le numéro d’urgence européen. | Il marche dans toute l’Europe.
F | Un petit produit versé dans l’évier ne pollue pas. | Il arrive dans les rivières.`, 'Que pourrait-il arriver ?'));
  });
  if (typeof module !== 'undefined') module.exports = c;
})();
