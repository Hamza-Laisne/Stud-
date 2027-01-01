// Physique-chimie, 5e : Les états de la matière et les particules
(() => {
  const K = typeof require === 'function' ? require('../kit') : Kit, { obj, vfl, n, arr, ch, num, cat, qcm, part } = K;
  const ET = ['Solide', 'Liquide', 'Gaz'], DI = obj(`les particules sont serrées et rangées | 0 | Compact et ordonné.
les particules vibrent sur place | 0 | Elles sont liées entre elles.
chaque particule garde la même place | 0 | Elles sont liées entre elles.
les particules sont serrées, mais en désordre | 1 | Compact et désordonné.
les particules se touchent presque et glissent les unes sur les autres | 1 | Compact et désordonné.
les particules sont très éloignées | 2 | Dispersé et désordonné.
les particules vont très vite, dans tous les sens | 2 | Elles ne sont pas liées.
il y a beaucoup de vide entre les particules | 2 | Dispersé et désordonné.`);
  const c = K.chapitre({ matiere: 'physique-chimie', niveau: '5e', id: 'particules-5e', code: 'par5', titre: 'Les états de la matière et les particules', intro: 'Expliquer un solide, un liquide ou un gaz avec de petites billes.', themes: [
    ['form', 'Forme et volume propres', 'Ce que l’on voit', 'solide, liquide, gaz', ['Forme propre : solide seulement.', 'Volume propre : solide et liquide.', 'On peut comprimer seulement un gaz.'], ['Un liquide', ['il prend la forme du vase', 'pas de forme propre'], ['il garde son volume', 'volume propre'], 'Une seule des deux propriétés'], 'Le sable est un ensemble de petits solides.'],
    ['mode', 'Le modèle des particules', 'Compact ou dispersé', 'rangé, en désordre', ['Solide : compact et ordonné.', 'Liquide : compact et désordonné.', 'Gaz : dispersé et désordonné.'], ['Particules serrées, en désordre', ['serrées', 'pas un gaz'], ['en désordre', 'pas un solide'], 'Liquide'], 'Entre les particules d’un gaz, il y a du vide, pas de l’air.'],
    ['expl', 'Expliquer', 'Des particules à l’objet', 'pourquoi ?', ['Un solide garde sa forme : particules liées.', 'Un liquide coule : particules qui glissent.', 'Un gaz se comprime : du vide entre les particules.'], ['Pourquoi comprime-t-on l’air ?', ['beaucoup de vide', 'particules éloignées'], 'On peut les rapprocher'], 'Comprimer ne change pas la taille des particules.'],
    ['seri', 'La seringue bouchée', 'Volume et masse', 'même nombre de particules', ['Rien n’entre, rien ne sort : la masse ne change pas.', 'Le volume, lui, change.', 'On garde le même nombre de particules sur le dessin.'], ['On pousse le piston de 40 mL à 20 mL', ['volume ÷ 2', 'particules plus proches'], 'Masse identique'], 'Moins de place ne veut pas dire moins de particules.'],
  ] }, (q, S) => {
    S('form');
    q(1, 'prop', (R) => { const k = R.int(0, 2), P0 = ['Forme propre et volume propre', 'Volume propre, mais pas de forme propre', 'Ni forme propre, ni volume propre'], o = R.un([['un clou', 'le marbre', 'un glaçon'], ['l’eau', 'le lait', 'l’alcool'], ['l’air', 'le dioxygène', 'l’hélium d’un ballon']][k]); return { ...ch(`Que possède ${o} ?`, 'Change-le de récipient dans ta tête.', P0[k], P0.filter((_, j) => j !== k).map((x) => [x, `${ET[k]} : ${P0[k].toLowerCase()}.`]), [`C’est un ${ET[k].toLowerCase()}.`, P0[k]]), cle: o }; });
    q(1, 'comprimer', (R) => cat(R, (t) => `On enferme ${t} dans une seringue bouchée. Peut-on pousser le piston facilement ?`, ['Oui', 'Non'], obj(`de l’air | 0 | Un gaz se comprime.
du dioxygène | 0 | Un gaz se comprime.
de la vapeur d’eau | 0 | Un gaz se comprime.
de l’eau | 1 | Un liquide ne se comprime presque pas.
de l’huile | 1 | Un liquide ne se comprime presque pas.
du sirop | 1 | Un liquide ne se comprime presque pas.`), 'Liquide ou gaz ?'));
    q(2, 'gaz', (R) => { const a = R.int(2, 6), b = a + R.int(3, 30); return num(`Une bouteille de ${a} L contient de l’air. On la relie à un ballon vide de ${b} L. L’air se répand partout. Quel volume total occupe-t-il, en litres ?`, 'Un gaz occupe tout l’espace disponible.', a + b, [[a, 'Un gaz n’a pas de volume propre : il s’étend.'], [b, 'Il en reste aussi dans la bouteille.']], [['tout l’espace est occupé', 'pas de volume propre'], [`${a} + ${b} = ${a + b}`, 'bouteille + ballon'], `${a + b} L`], 'L'); });
    q(2, 'surface', (R) => qcm(R, `Comment appelle-t-on la surface d’un liquide au contact de l’air ? | La surface libre | Le ménisque > C’est la courbure au bord d’un tube. | Le niveau zéro > C’est une graduation. | Au repos, elle est plane et horizontale.
On fait un tas de sable. Peut-on faire un tas d’eau ? | Non, sa surface devient plane | Oui, avec de l’eau froide > L’eau froide reste liquide. | Oui, si on verse lentement > L’eau s’étale. | Le sable est fait de grains solides.
Dans deux tubes reliés par le bas, de largeurs différentes, où l’eau est-elle la plus haute ? | À la même hauteur dans les deux | Plus haut dans le tube étroit > La surface libre est au même niveau. | Plus haut dans le tube large > La surface libre est au même niveau. | La surface libre est horizontale.`, 'Pense à un verre d’eau au repos.'));
    q(3, 'classer', (R) => qcm(R, `La mousse à raser garde un peu sa forme, mais on peut l’étaler. De quoi est-elle faite ? | De bulles de gaz dans un liquide | D’un seul solide > On peut l’étaler. | D’un seul gaz > Elle ne remplit pas la pièce. | C’est un mélange de deux états.
Le sucre en poudre prend la forme du bocal. Quel est son état ? | Solide | Liquide > Chaque grain garde sa forme. | Gaz > Il ne remplit pas tout le bocal. | C’est un ensemble de grains.
Une fumée monte d’un feu. Est-ce seulement un gaz ? | Non, elle contient de petits grains solides | Oui, car elle monte > De fins grains peuvent être portés par l’air. | Oui, car on la voit > La plupart des gaz sont invisibles. | On la voit grâce à ces grains.`, 'Regarde chaque morceau.'));
    q(3, 'vf', (R) => vfl(R, `V | Un liquide a un volume propre. | 1 L d’eau reste 1 L.
F | Un gaz a une forme propre. | Il prend la forme du récipient.
F | On peut comprimer l’eau aussi facilement que l’air. | Un liquide ne se comprime presque pas.
V | Un solide garde sa forme dans tous les récipients. | C’est sa forme propre.
F | Un gaz n’a pas de masse. | 1 L d’air a une masse d’environ 1,2 g.`, 'Change l’objet de récipient.'));
    S('mode');
    q(1, 'image', (R) => { const k = R.int(0, 2), e = ['Compact et ordonné.', 'Compact et désordonné.', 'Dispersé et désordonné.'][k], C = R.un([['#FFD43B'], ['#8FB3FF'], ['#F7A8A8']]); return { ...ch(`<p>Quel état ce modèle représente-t-il ?</p>${part('slg'[k], C)}`, 'Serrées ? Rangées ?', ET[k], ET.filter((_, j) => j !== k).map((x) => [x, e]), [e, ET[k]]), cle: 'm' + k }; });
    q(1, 'texte', (R) => cat(R, (t) => `Dans quel état ${t} ?`, ET, DI, 'Serrées ? Rangées ? Liées ?'));
    q(2, 'mots', (R) => { const k = R.int(0, 2), D = ['Compact et ordonné', 'Compact et désordonné', 'Dispersé et désordonné']; return ch(`Quels mots décrivent les particules d’un ${ET[k].toLowerCase()} ?`, 'Compact : serrées. Ordonné : rangées.', D[k], D.filter((_, j) => j !== k).map((x) => [x, `C’est le cas d’un ${ET[D.indexOf(x)].toLowerCase()}.`]), [[`compact : ${k < 2 ? 'oui' : 'non'}`, 'particules serrées'], [`ordonné : ${k ? 'non' : 'oui'}`, 'particules rangées'], D[k]]); });
    q(2, 'vide', (R) => qcm(R, `Qu’y a-t-il entre les particules d’un gaz ? | Rien, c’est du vide | De l’air > L’air, ce sont les particules. | De l’eau > Il n’y a que les particules du gaz. | Le modèle ne contient que des particules et du vide.
Peut-on voir une particule avec un microscope de collège ? | Non, elle est beaucoup trop petite | Oui, comme une cellule > Une cellule contient un nombre énorme de particules. | Oui, si elle est colorée > La taille est le problème. | C’est pour cela qu’on utilise un modèle.
Une particule d’eau est-elle mouillée ? | Non, « mouillé » décrit un grand nombre de particules | Oui, comme l’eau > C’est une propriété de la matière, pas d’une particule. | Seulement si l’eau est liquide > La particule est la même dans les trois états. | Une particule seule n’est ni solide, ni liquide.`, 'Le modèle : des particules et du vide.'));
    q(3, 'erreur', (R) => qcm(R, `Un élève dessine de la glace avec 20 billes, puis l’eau obtenue avec 12 billes. Quelle est l’erreur ? | Le nombre de particules a changé | Les billes sont trop serrées > C’est juste pour un liquide. | Il faut changer leur taille > La taille ne change pas. | Même matière : même nombre de particules.
Un élève dessine un gaz avec les billes serrées au fond du bocal. Quelle est l’erreur ? | Les particules doivent occuper tout le bocal | Il manque des couleurs > Une seule matière, une seule couleur. | Les billes sont trop petites > La taille ne dit pas l’état. | Un gaz est dispersé.
Un élève dessine de l’eau chaude avec des billes plus grosses que l’eau froide. Quelle est l’erreur ? | La taille des particules ne change pas | Il faut dessiner moins de billes > Le nombre ne change pas non plus. | Il n’y a pas d’erreur > Les particules s’agitent plus, sans grossir. | Seule l’agitation augmente.
Un élève dessine un liquide avec des billes très espacées. Quelle est l’erreur ? | Les particules d’un liquide sont proches | Les particules d’un liquide sont rangées > Elles sont en désordre. | Il n’y a pas d’erreur > Ce serait un gaz. | Un liquide est compact.`, 'Nombre, taille, distance, ordre.'));
    q(3, 'vf', (R) => vfl(R, `F | Les particules d’un solide sont immobiles. | Elles vibrent sur place.
V | Un même modèle utilise des disques identiques pour une même matière. | Une matière, une sorte de particule.
F | Les particules de l’eau liquide sont liquides. | Une particule n’a pas d’état.
V | Les particules d’un gaz bougent sans arrêt. | Elles vont très vite, dans tous les sens.`, 'Distingue la particule et la matière.'));
    S('expl');
    q(1, 'pourquoi', (R) => qcm(R, `Pourquoi un solide garde-t-il sa forme ? | Ses particules sont liées et restent en place | Ses particules sont dures > Ce n’est pas la dureté qui compte. | Il n’y a pas de particules > Toute matière en contient. | Chaque particule vibre sur place.
Pourquoi un liquide coule-t-il ? | Ses particules glissent les unes sur les autres | Ses particules sont très éloignées > C’est le cas d’un gaz. | Ses particules fondent > Une particule ne fond pas. | Elles sont peu liées.
Pourquoi peut-on comprimer un gaz ? | Il y a du vide entre ses particules | Ses particules sont molles > Elles ne se déforment pas. | Ses particules disparaissent > Leur nombre ne change pas. | On peut les rapprocher.`, 'Liées ? proches ? éloignées ?'));
    q(1, 'volume', (R) => qcm(R, `Pourquoi un liquide garde-t-il son volume ? | Ses particules restent proches | Ses particules sont rangées > Elles sont en désordre. | Ses particules sont immobiles > Elles glissent. | La distance entre elles ne change presque pas.
Pourquoi un gaz occupe-t-il toute la place ? | Ses particules ne sont pas liées et vont partout | Ses particules grossissent > Leur taille ne change pas. | Ses particules se multiplient > Leur nombre ne change pas. | Elles se dispersent.`, 'Que font les particules ?'));
    q(2, 'parfum', (R) => qcm(R, `On ouvre un flacon de parfum. On le sent à l’autre bout de la pièce. Pourquoi ? | Ses particules se dispersent dans l’air | L’air devient du parfum > Les particules de l’air ne changent pas. | Le flacon souffle > Rien ne pousse. | Les particules d’un gaz vont dans tous les sens.
Une goutte d’encre colore peu à peu toute l’eau, sans remuer. Pourquoi ? | Les particules bougent et se mélangent | L’encre fond > L’encre est déjà liquide. | L’eau change de couleur toute seule > Ce sont les particules d’encre qui colorent. | Les particules d’un liquide glissent sans arrêt.
L’encre se mélange plus vite dans l’eau chaude. Pourquoi ? | Les particules s’agitent davantage | Il y a plus de particules > Leur nombre ne change pas. | Elles sont plus grosses > Leur taille ne change pas. | Plus il fait chaud, plus elles s’agitent.`, 'Les particules bougent.'));
    q(2, 'metal', (R) => qcm(R, `Un mur en briques et un tas de briques en vrac ont le même nombre de briques. À quoi ressemble le mur ? | À un solide | À un liquide > Les briques en vrac ressemblent à un liquide. | À un gaz > Les briques sont serrées. | Rangées et serrées : compact et ordonné.
Des billes serrées au fond d’une boîte que l’on secoue un peu : elles glissent. À quel état ressemblent-elles ? | Liquide | Solide > Elles glissent les unes sur les autres. | Gaz > Elles restent serrées au fond. | Compact et désordonné.
Des moucherons volent dans toute une pièce. À quel état ressemblent-ils ? | Gaz | Liquide > Ils sont très éloignés. | Solide > Ils ne restent pas en place. | Dispersé et désordonné.`, 'Serrés ? Rangés ?'));
    q(3, 'distance', (R) => { const k = R.un([8, 27, 64, 1000]), v = R.int(2, 9); return num(`Une même masse d’eau occupe ${v} mL à l’état liquide, et environ 1 700 fois plus à l’état de vapeur. Quel volume de vapeur, en millilitres ?`, '1 700 fois plus', 1700 * v, [[1700 + v, 'On multiplie.'], [1700, 'C’est pour 1 mL.']], [[`${v} × 1 700 = ${n(1700 * v)}`, 'les particules s’éloignent'], `${n(1700 * v)} mL`], 'mL'); });
    q(3, 'vf', (R) => vfl(R, `F | Quand on comprime un gaz, ses particules rapetissent. | Elles se rapprochent.
V | Un liquide ne se comprime presque pas car ses particules sont déjà proches. | Il reste très peu de vide.
F | Les particules d’un liquide sont attachées comme dans un solide. | Elles glissent.
V | Un gaz peut se mélanger à un autre sans qu’on remue. | Les particules bougent.`, 'Nombre, taille, distance.'));
    S('seri');
    q(1, 'masse', (R) => { const v = R.int(4, 9) * 10, w = R.int(1, 3) * 10, m = R.int(20, 60); return num(`Une seringue bouchée pleine d’air a une masse de ${m} g. On pousse le piston : le volume passe de ${v} mL à ${w} mL. Quelle est la nouvelle masse ?`, 'De l’air est-il sorti ?', m, [[arr(m * w / v, 1), 'La masse n’est pas proportionnelle au volume ici : rien ne sort.'], [m - (v - w), 'On ne soustrait pas des mL à des g.']], [['seringue bouchée', 'aucune particule ne sort'], ['même nombre de particules', 'même masse'], `${m} g`], 'g'); });
    q(1, 'change', (R) => cat(R, (t) => `On pousse le piston d’une seringue bouchée pleine d’air. ${t} change-t-${/^La|^Une/.test(t) ? 'elle' : 'il'} ?`, ['Oui', 'Non'], obj(`Le volume de l’air | 0 | Le gaz occupe moins de place.
La distance entre les particules | 0 | Elles se rapprochent.
La masse de l’air | 1 | Rien n’entre, rien ne sort.
Le nombre de particules | 1 | Rien n’entre, rien ne sort.
La taille des particules | 1 | Les particules ne se déforment pas.`), 'Rien n’entre, rien ne sort.'));
    q(2, 'nombre', (R) => { const k = R.int(6, 15), v = R.int(3, 8) * 10; return num(`On dessine l’air d’une seringue bouchée de ${v} mL avec ${k} particules. Combien faut-il en dessiner quand on pousse jusqu’à ${v / 2} mL ?`, 'La seringue est bouchée.', k, [[k / 2, 'Le volume est divisé par 2, pas le nombre de particules.'], [2 * k, 'Aucune particule n’est ajoutée.']], [['seringue bouchée', 'rien ne sort'], ['mêmes particules, plus proches', 'modèle'], `${k} particules`], 'particules'); });
    q(2, 'gonfler', (R) => { const a = R.int(400, 440), d = R.int(2, 9); return num(`Un ballon dégonflé a une masse de ${a} g. Gonflé, il a une masse de ${a + d} g. Quelle est la masse de l’air ajouté ?`, 'Ici, des particules sont entrées.', d, [[a + d, 'C’est la masse du ballon gonflé.'], [0, 'L’air a une masse.']], [[`${a + d} − ${a} = ${d}`, 'gonflé − dégonflé'], `${d} g`], 'g'); });
    q(3, 'litre', (R) => { const a = R.int(3, 9), v = a * R.un([0.5, 2, 1]), m = arr(1.2 * v); return num(`1 L d’air a une masse de 1,2 g. On gonfle un ballon avec ${n(v)} L d’air, puis on le comprime à ${n(v / 2)} L. Quelle est la masse de l’air enfermé ?`, 'Calcule avec le volume avant la compression.', m, [[arr(m / 2), 'La compression ne change pas la masse.'], [v, '1 L d’air n’a pas une masse de 1 g.']], [[`${n(v)} × 1,2 = ${n(m)}`, 'avant la compression'], ['rien ne sort', 'la masse est conservée'], `${n(m)} g`], 'g'); });
    q(3, 'vf', (R) => vfl(R, `V | Dans une seringue bouchée, la masse de l’air ne change pas. | Rien n’entre, rien ne sort.
F | Si on débouche la seringue et qu’on pousse, la masse d’air reste la même dedans. | De l’air sort.
V | Après compression, les particules sont plus proches. | Le volume a diminué.
V | Quand on relâche le piston, il revient vers sa position de départ. | Le gaz reprend de la place.`, 'Bouchée ou ouverte ?'));
  });
  if (typeof module !== 'undefined') module.exports = c;
})();
