// Génère les vidéos « défis enchaînés » (TikTok / Reels, 1080×1920) dans marketing/videos/src/.
// Puis : node marketing/outils/exporter-videos.js
// Zone sûre : rien d'important sous y = 1500 (légende) ni à droite de x = 940 (boutons).
const fs = require('fs');
const path = require('path');
const SRC = path.resolve(__dirname, '../videos/src');
fs.mkdirSync(SRC, { recursive: true });

const INTRO = 5.1;   // accroche parlée : « As-tu vraiment le niveau cinquième ? Vérifions ça ensemble. Réponds en cinq secondes ! »
// Une prise par classe (voix Raphael) : « Vérifions » vers 2,1 s, « Réponds » vers 3,5 s, fin vers 5 s (départ à 0,15 s).
const VOIX_INTRO = (code) => `../audio/voix-intro-${code}.mp3`;
const VOIX_DEBUT = 0.15;
const MUSIQUE = ''; // pas de musique (choix de Hamza). Une musique reste dispo : '../audio/musique-quiz.mp3'
const THINK = 5;     // temps pour répondre (compte à rebours 5 → 1)
const SEG = 11.6;    // durée d'un défi : question, 5 s de réflexion, puis ~4,8 s de correction (voix + explication)
const OUTRO = 4.4;   // question finale parlée : « Combien avez-vous eu de bonnes réponses ? Dites-le-nous en commentaire ! »
const VOIX_FIN = '../audio/voix-fin-a.mp3';
// « La bonne réponse, c'est la A / B / C ! » : 3 prises réutilisées dans toutes les vidéos.
const VOIX_REPONSE = (k) => `../audio/voix-reponse-${'abc'[k]}.mp3`;
const VOIX_REPONSE_DELAI = 0.35; // après le passage au vert, pour laisser sonner le « ding »

// Une vidéo = un seul niveau, pour viser les bons élèves et les bons parents.
// q : [calcul (HTML), [A, B, C], index bonne réponse, explication (HTML), piège]
const VIDEOS = [
  {
    nom: 'video-01-defis-5e',
    titre: '4 calculs piège, spécial 5e',
    niveau: '5<sup>e</sup>',
    code: '5e',
    accroche: ['4 calculs.', 'Combien tu en as', '<em>juste&nbsp;?</em>'],
    fond: 'yellow',
    q: [
      ['8&nbsp;+&nbsp;2&nbsp;×&nbsp;5', ['50', '18', '60'], 1,
        '<b>La multiplication passe avant l’addition.</b><br>2 × 5 = 10, puis 8 + 10 = 18.', 'Ceux qui font 8 + 2 d’abord trouvent 50.'],
      ['0,1&nbsp;×&nbsp;0,1', ['0,01', '0,1', '0,2'], 0,
        '<b>Un dixième d’un dixième, c’est un centième.</b><br>0,1 × 0,1 = 0,01.', 'On compte les chiffres après la virgule : 1 + 1 = 2.'],
      ['6&nbsp;−&nbsp;(−2)', ['4', '−8', '8'], 2,
        '<b>Soustraire un négatif, c’est ajouter.</b><br>6 − (−2) = 6 + 2 = 8.', 'Ceux qui trouvent 4 ont oublié le signe.'],
      ['1/2&nbsp;+&nbsp;1/4', ['2/6', '3/4', '1/8'], 1,
        '<b>On met au même dénominateur.</b><br>1/2 = 2/4, donc 2/4 + 1/4 = 3/4.', 'On n’additionne jamais les dénominateurs : 2/6 est faux.'],
    ],
  },
  {
    nom: 'video-02-defis-4e',
    titre: '4 calculs piège, spécial 4e',
    niveau: '4<sup>e</sup>',
    code: '4e',
    accroche: ['4 calculs.', 'Combien tu en as', '<em>juste&nbsp;?</em>'],
    fond: 'blue',
    q: [
      ['(−3)²', ['−9', '9', '−6'], 1,
        '<b>Moins par moins donne plus.</b><br>(−3)² = (−3) × (−3) = 9.', 'Sans parenthèses, −3² vaut −9.'],
      ['2³&nbsp;×&nbsp;2²', ['2<sup>5</sup>', '2<sup>6</sup>', '4<sup>5</sup>'], 0,
        '<b>Même base : on additionne les exposants.</b><br>2³ × 2² = 2³⁺² = 2⁵ = 32.', 'On ne multiplie pas les exposants : 2⁶ est faux.'],
      ['√16&nbsp;+&nbsp;√9', ['5', '25', '7'], 2,
        '<b>On calcule chaque racine d’abord.</b><br>√16 + √9 = 4 + 3 = 7.', '√16 + √9 n’est pas √25.'],
      ['10<sup>−2</sup>', ['−100', '0,01', '−20'], 1,
        '<b>Un exposant négatif donne un inverse.</b><br>10⁻² = 1 / 10² = 1 / 100 = 0,01.', 'Ce n’est jamais un nombre négatif.'],
    ],
  },
  {
    nom: 'video-03-defis-6e',
    titre: '4 calculs piège, spécial 6e',
    niveau: '6<sup>e</sup>',
    code: '6e',
    fond: 'paper',
    q: [
      ['1,5&nbsp;+&nbsp;2,75', ['3,80', '4,25', '3,125'], 1,
        '<b>On aligne les virgules.</b><br>1,50 + 2,75 = 4,25.', 'Ceux qui collent 1 + 2 et 5 + 75 trouvent 3,80.'],
      ['10&nbsp;−&nbsp;2&nbsp;×&nbsp;3', ['4', '24', '16'], 0,
        '<b>La multiplication passe avant la soustraction.</b><br>2 × 3 = 6, puis 10 − 6 = 4.', 'Ceux qui font 10 − 2 d’abord trouvent 24.'],
      ['0,5&nbsp;×&nbsp;8', ['40', '0,4', '4'], 2,
        '<b>Multiplier par 0,5, c’est prendre la moitié.</b><br>La moitié de 8, c’est 4.', 'Multiplier ne rend pas toujours plus grand.'],
      ['3/4&nbsp;de&nbsp;20', ['15', '5', '12'], 0,
        '<b>On divise par 4, puis on multiplie par 3.</b><br>20 ÷ 4 = 5, puis 5 × 3 = 15.', '5, c’est seulement le quart de 20.'],
    ],
  },
  {
    nom: 'video-04-defis-3e',
    titre: '4 calculs piège, spécial 3e',
    niveau: '3<sup>e</sup>',
    code: '3e',
    fond: 'coral',
    q: [
      ['√(3²&nbsp;+&nbsp;4²)', ['7', '5', '25'], 1,
        '<b>On calcule sous la racine d’abord.</b><br>3² + 4² = 9 + 16 = 25, et √25 = 5.', '√(9 + 16) ne fait pas 3 + 4.'],
      ['15&nbsp;%&nbsp;de&nbsp;80', ['12', '15', '8'], 0,
        '<b>10 % de 80 = 8, et 5 % = 4.</b><br>Donc 15 % de 80 = 8 + 4 = 12.', '15 % de 80, ce n’est pas 15.'],
      ['PGCD(12&#8239;;&#8239;18)', ['3', '36', '6'], 2,
        '<b>Le plus grand diviseur commun.</b><br>12 et 18 sont tous les deux divisibles par 6, et par rien de plus grand.', '36 est un multiple commun, pas un diviseur.'],
      ['101²&nbsp;−&nbsp;99²', ['4', '400', '200'], 1,
        '<b>a² − b² = (a − b)(a + b).</b><br>(101 − 99) × (101 + 99) = 2 × 200 = 400.', 'Pas besoin de calculer 101² : l’identité fait tout.'],
    ],
  },
  {
    nom: 'video-05-defis-2nde',
    titre: '4 calculs piège, spécial seconde',
    niveau: '2<sup>nde</sup>',
    code: '2nde',
    fond: 'yellow',
    q: [
      ['|−7&nbsp;+&nbsp;2|', ['5', '9', '−5'], 0,
        '<b>On calcule dedans, puis on enlève le signe.</b><br>−7 + 2 = −5, et la valeur absolue de −5 vaut 5.', 'Une valeur absolue n’est jamais négative.'],
      ['√50', ['25', '5√2', '2√5'], 1,
        '<b>On cherche un carré caché.</b><br>√50 = √(25 × 2) = √25 × √2 = 5√2.', '√50 ne fait pas 50 ÷ 2.'],
      ['−3²&nbsp;+&nbsp;1', ['10', '−10', '−8'], 2,
        '<b>Le carré passe avant le signe moins.</b><br>−3² = −9, puis −9 + 1 = −8.', 'Sans parenthèses, −3² ne vaut pas 9.'],
      ['√2&nbsp;×&nbsp;√8', ['4', '√10', '16'], 0,
        '<b>On multiplie sous la racine.</b><br>√2 × √8 = √16 = 4.', 'On n’additionne pas : √10 est faux.'],
    ],
  },
  {
    nom: 'video-06-defis-1re',
    titre: '4 calculs piège, spécial première',
    niveau: '1<sup>re</sup>',
    code: '1re',
    fond: 'blue',
    q: [
      ["(x³)'", ['3x²', 'x²', '3x'], 0,
        '<b>La dérivée de xⁿ est n·xⁿ⁻¹.</b><br>Donc (x³)\' = 3x².', 'On baisse l’exposant de 1, sans l’oublier devant.'],
      ['cos(π/3)', ['√3/2', '1/2', '√2/2'], 1,
        '<b>π/3, c’est 60°.</b><br>cos(60°) = 1/2.', '√3/2, c’est le sinus de π/3.'],
      ['1&nbsp;+&nbsp;2&nbsp;+&nbsp;…&nbsp;+&nbsp;10', ['50', '100', '55'], 2,
        '<b>Somme des entiers : n(n + 1) / 2.</b><br>10 × 11 / 2 = 55.', 'Astuce : 1 + 10, 2 + 9… cinq paires de 11.'],
      ["(x·e<sup>x</sup>)'", ['e<sup>x</sup>', '(x+1)e<sup>x</sup>', 'x·e<sup>x</sup>'], 1,
        '<b>Dérivée d’un produit : (uv)\' = u\'v + uv\'.</b><br>1 × eˣ + x × eˣ = (x + 1)eˣ.', 'La dérivée d’un produit n’est pas le produit des dérivées.'],
    ],
  },
  {
    nom: 'video-07-defis-tle',
    titre: '4 calculs piège, spécial terminale',
    niveau: 'terminale',
    code: 'tle',
    bande: '<b>Terminale</b> · 4 défis sans calculatrice',
    fond: 'paper',
    q: [
      ['ln(1)', ['1', '0', 'e'], 1,
        '<b>ln(1) = 0, car e⁰ = 1.</b>', 'C’est ln(e) qui vaut 1.'],
      ['ln(e<sup>3</sup>)', ['3', 'e<sup>3</sup>', '1/3'], 0,
        '<b>ln et exp s’annulent.</b><br>ln(e³) = 3.', 'ln « défait » l’exponentielle.'],
      ['lim<sub>+∞</sub>&nbsp;e<sup>−x</sup>', ['+∞', '1', '0'], 2,
        '<b>e⁻ˣ = 1 / eˣ.</b><br>eˣ part vers +∞, donc 1 / eˣ tend vers 0.', 'Une exponentielle reste toujours positive.'],
      ['∫<sub>0</sub><sup>1</sup>&nbsp;2x&nbsp;dx', ['1', '2', '1/2'], 0,
        '<b>Une primitive de 2x est x².</b><br>1² − 0² = 1.', 'On n’oublie pas de soustraire la valeur en 0.'],
    ],
  },
  // Physique-chimie : la question est écrite en petit au-dessus (6e élément), le calcul se réduit à la grandeur cherchée.
  {
    nom: 'video-08-pc-4e',
    titre: '4 défis de physique-chimie, spécial 4e',
    niveau: '4<sup>e</sup>',
    code: '4e',
    bande: '<b>Spécial 4<sup>e</sup></b> · 4 défis de physique-chimie',
    fond: 'coral',
    q: [
      ['v', ['240 km/h', '60 km/h', '122 km/h'], 1,
        '<b>v = d ÷ t.</b><br>120 km ÷ 2 h = 60 km/h.', 'On divise la distance par le temps.', 'Une voiture roule 120 km en 2 h.'],
      ['m', ['1 kg', '10 kg', '100 g'], 0,
        '<b>1 L d’eau a une masse de 1 kg.</b><br>Sa masse volumique est 1 kg/L.', '1 L = 1 000 mL, soit 1 000 g d’eau.', 'Masse de 1 litre d’eau ?'],
      ['U', ['5 V', '12 V', '20 V'], 2,
        '<b>Loi d’Ohm : U = R × I.</b><br>10 × 2 = 20 V.', 'On multiplie, on ne divise pas.', 'R = 10 Ω et I = 2 A.'],
      ['V', ['100 L', '1 000 L', '10 L'], 1,
        '<b>1 m³ = 1 000 dm³, et 1 dm³ = 1 L.</b><br>Donc 1 m³ = 1 000 L.', 'Les volumes se convertissent par 1 000.', '1 m³, c’est combien de litres ?'],
    ],
  },
  {
    nom: 'video-09-pc-3e',
    titre: '4 défis de physique-chimie, spécial 3e',
    niveau: '3<sup>e</sup>',
    code: '3e',
    bande: '<b>Spécial 3<sup>e</sup></b> · 4 défis de physique-chimie',
    fond: 'yellow',
    q: [
      ['P', ['5 N', '500 N', '50 kg'], 1,
        '<b>P = m × g.</b><br>50 × 10 = 500 N.', 'Le poids se mesure en newtons, pas en kg.', 'Masse 50 kg, g = 10 N/kg. Poids ?'],
      ['P', ['115 W', '460 W', '230,5 W'], 0,
        '<b>P = U × I.</b><br>230 × 0,5 = 115 W.', 'On multiplie la tension par l’intensité.', 'Une lampe : U = 230 V et I = 0,5 A.'],
      ['E', ['600 Wh', '6 000 kWh', '6 kWh'], 2,
        '<b>E = P × t.</b><br>2 kW × 3 h = 6 kWh.', 'On passe en kilowatts : 2 000 W = 2 kW.', 'Un radiateur de 2 000 W marche 3 h.'],
      ['E<sub>c</sub>', ['9 J', '6 J', '18 J'], 0,
        '<b>E<sub>c</sub> = ½ × m × v².</b><br>0,5 × 2 × 3² = 9 J.', 'On n’oublie ni le ½ ni le carré.', 'Une balle de 2 kg roule à 3 m/s.'],
    ],
  },
  {
    nom: 'video-10-pc-2nde',
    titre: '4 défis de physique-chimie, spécial seconde',
    niveau: '2<sup>nde</sup>',
    code: '2nde',
    bande: '<b>Spécial 2<sup>nde</sup></b> · 4 défis de physique-chimie',
    fond: 'blue',
    q: [
      ['C<sub>m</sub>', ['5 g/L', '20 g/L', '10,5 g/L'], 1,
        '<b>C<sub>m</sub> = m ÷ V.</b><br>10 g ÷ 0,5 L = 20 g/L.', 'Diviser par 0,5, c’est multiplier par 2.', '10 g de sel dans 0,5 L d’eau.'],
      ['v', ['340 m/s', '1 360 m/s', '682 m/s'], 0,
        '<b>v = d ÷ t.</b><br>680 ÷ 2 = 340 m/s : la vitesse du son dans l’air.', 'On divise la distance par le temps.', 'Le son parcourt 680 m en 2 s.'],
      ['C', ['20 g/L', '2 g/L', '0,2 g/L'], 2,
        '<b>Diluer 10 fois, c’est diviser C par 10.</b><br>2 ÷ 10 = 0,2 g/L.', 'Diluer, c’est ajouter de l’eau : C baisse.', 'Solution à 2 g/L, diluée 10 fois.'],
      ['n', ['2 mol', '0,5 mol', '648 mol'], 0,
        '<b>n = m ÷ M.</b><br>36 ÷ 18 = 2 mol.', 'On divise la masse par la masse molaire.', '36 g d’eau, M = 18 g/mol.'],
    ],
  },
  {
    nom: 'video-11-pc-1re',
    titre: '4 défis de physique-chimie, spécial première',
    niveau: '1<sup>re</sup>',
    code: '1re',
    bande: '<b>Spécial 1<sup>re</sup></b> · 4 défis de physique-chimie',
    fond: 'paper',
    q: [
      ['N', ['1,2×10<sup>24</sup>', '3×10<sup>23</sup>', '8×10<sup>23</sup>'], 0,
        '<b>N = n × N<sub>A</sub>.</b><br>2 × 6 × 10²³ = 12 × 10²³ = 1,2 × 10²⁴.', 'On multiplie par N<sub>A</sub>, on ne divise pas.', '2 mol, N<sub>A</sub> = 6 × 10²³ mol⁻¹.'],
      ['W', ['12,5 J', '200 J', '54 J'], 1,
        '<b>W = F × d</b> (force dans le sens du mouvement).<br>50 × 4 = 200 J.', 'On multiplie la force par la distance.', 'Force de 50 N sur 4 m, même sens.'],
      ['E<sub>pp</sub>', ['10 J', '17 J', '100 J'], 2,
        '<b>E<sub>pp</sub> = m × g × h.</b><br>2 × 10 × 5 = 100 J.', 'Les trois se multiplient.', '2 kg à 5 m de haut, g = 10 N/kg.'],
      ['v', ['340 m/s', '85 m/s', '172 m/s'], 0,
        '<b>v = λ × f.</b><br>2 × 170 = 340 m/s.', 'Ce n’est pas λ ÷ f.', 'Une onde : λ = 2 m et f = 170 Hz.'],
    ],
  },
  {
    nom: 'video-12-pc-tle',
    titre: '4 défis de physique-chimie, spécial terminale',
    niveau: 'terminale',
    code: 'tle',
    bande: '<b>Terminale</b> · 4 défis de physique-chimie',
    fond: 'coral',
    q: [
      ['a', ['5 m/s²', '20 m/s²', '12 m/s²'], 0,
        '<b>2<sup>e</sup> loi de Newton : a = F ÷ m.</b><br>10 ÷ 2 = 5 m/s².', 'On divise la force par la masse.', 'm = 2 kg, force totale de 10 N.'],
      ['pH', ['−3', '3', '0,001'], 1,
        '<b>pH = −log[H₃O⁺].</b><br>−log(10⁻³) = 3.', 'Le signe moins de la formule annule celui de l’exposant.', '[H₃O⁺] = 10<sup>−3</sup> mol/L.'],
      ['N', ['400', '0', '200'], 2,
        '<b>Chaque demi-vie divise par 2.</b><br>800 → 400 → 200.', 'Après 2 demi-vies, il en reste encore.', '800 noyaux, 2 demi-vies plus tard.'],
      ['v', ['30 m/s', '45 m/s', '3,3 m/s'], 0,
        '<b>Chute libre depuis le repos : v = g × t.</b><br>10 × 3 = 30 m/s.', '45, c’est la distance en mètres : ½ g t².', 'Lâché sans élan, 3 s de chute, g = 10 m/s².'],
    ],
  },
];

// Fonds en rotation, repris des posts pop : jaune, bleu, blanc, rouge (pas de fond sombre : choix de Hamza).
const LOGOS = { dark: 'logo-stud-plus-fond-sombre.svg', blue: 'logo-stud-plus-blanc.svg', paper: 'logo-stud-plus.svg', yellow: 'logo-stud-plus-sur-jaune.svg', coral: 'logo-stud-plus-sur-corail.svg' };
const THEME = {
  yellow: `.lv{--lv-bg:#fff;--lv-c:var(--ink)}`,
  paper: `.lv{--lv-bg:var(--yellow);--lv-c:var(--ink)}body{background:var(--paper)}.grid{background-image:linear-gradient(rgba(47,91,255,.08) 2px,transparent 2px),linear-gradient(90deg,rgba(47,91,255,.08) 2px,transparent 2px)}.plus{color:var(--blue)}`,
  dark: `body{background:var(--ink);color:#fff}.halo{background:radial-gradient(45% 30% at 90% 8%,rgba(47,91,255,.6),transparent 70%),radial-gradient(45% 30% at 5% 95%,rgba(123,92,255,.45),transparent 70%),radial-gradient(40% 25% at 10% 45%,rgba(47,91,255,.25),transparent 70%)}.grid{background-image:linear-gradient(rgba(255,255,255,.05) 2px,transparent 2px),linear-gradient(90deg,rgba(255,255,255,.05) 2px,transparent 2px)}.big em,.q{color:var(--yellow)}.ans{color:var(--mint)}.band{background:#fff;color:var(--ink)}.band b{color:var(--blue-700)}.prog span.done{background:var(--yellow);color:var(--ink)}.st,.why{box-shadow:8px 8px 0 var(--blue)}.why{box-shadow:12px 12px 0 var(--blue)}.count{color:var(--yellow)}.plus{color:var(--yellow)}`,
  blue: `.lv{--lv-bg:var(--yellow);--lv-c:var(--ink)}body{background:var(--blue);color:#fff}.halo{background:radial-gradient(50% 30% at 95% 5%,rgba(123,92,255,.55),transparent 70%),radial-gradient(50% 30% at 0% 100%,rgba(10,15,31,.35),transparent 70%)}.grid{background-image:linear-gradient(rgba(255,255,255,.08) 2px,transparent 2px),linear-gradient(90deg,rgba(255,255,255,.08) 2px,transparent 2px)}.big em,.q,.ans{color:var(--yellow)}.prog span.on{background:var(--yellow);color:var(--ink)}.count{color:var(--yellow)}.plus{color:var(--yellow)}`,
  coral: `.lv{--lv-bg:#fff;--lv-c:var(--ink)}body{background:var(--coral)}.grid{background-image:linear-gradient(rgba(10,15,31,.07) 2px,transparent 2px),linear-gradient(90deg,rgba(10,15,31,.07) 2px,transparent 2px)}.big em,.q,.ans{color:#fff}.count{color:var(--ink)}.prog span.dur{background:var(--ink)}.plus{color:var(--yellow)}`,
};

const L = 'ABC';
const f = (x) => x.toFixed(2);

// Bruitages : [instant (s), son, gain, vitesse]. Le mixeur (mixer-son.py) les pose sur la bande son.
function sonsSegment(i, t0, nChoix) {
  const tQ = t0 + 0.3, tC = t0 + 1.1, tT = t0 + 1.8, tR = tT + THINK;
  const s = [];
  if (i > 0) s.push([t0 - 0.12, 'whoosh', 1, 1]);
  s.push([tQ, 'pop', 1, 1]);
  for (let k = 0; k < nChoix; k++) s.push([tC + k * 0.22, 'pop', 0.7, 1 + k * 0.12]);
  for (let k = 0; k < THINK; k++) s.push([tT + k, 'tick', k === THINK - 1 ? 1.3 : 1, k === THINK - 1 ? 1.35 : 1]);
  s.push([tR + 0.1, 'ding', 1, 1]);
  s.push([tR + 0.4, 'pop', 0.5, 0.85]);
  return s;
}

function segment(q, i, n, t0, niv) {
  const [calc, ch, ok, why, piege, label] = q;
  const tEnd = t0 + SEG;
  const tQ = t0 + 0.3, tC = t0 + 1.1, tT = t0 + 1.8, tR = tT + THINK;
  const choix = ch.map((c, k) => {
    const d = tC + k * 0.22;
    const fin = k === ok ? `good .4s ${f(tR)}s forwards` : `bad .4s ${f(tR)}s forwards`;
    return `<span class="st" style="animation:up .35s ${f(d)}s both, ${fin}"><b>${L[k]}</b><span>${c}</span></span>`;
  }).join('');
  const ticks = [5, 4, 3, 2, 1].map((v, k) => `<span style="animation:tick 1s ${f(tT + k)}s both">${v}</span>`).join('');
  return `
<section class="seg" style="animation:show .01s ${f(t0)}s both, hide .25s ${f(tEnd - 0.25)}s forwards">
  <div class="prog">${Array.from({ length: n }, (_, k) => `<span class="${k === i ? 'on' : k < i ? 'done' : ''}">${k + 1}</span>`).join('')}${i === n - 1 ? `<span class="dur" style="animation:popr .5s ${f(t0 + 0.2)}s both">Le plus dur</span>` : ''}</div>
  ${label ? `<p class="lab" style="animation:up .35s ${f(tQ - 0.1)}s both">${label}</p>` : ''}
  <p class="calc${label ? ' wl' : ''}" style="animation:pop .5s ${f(tQ)}s both"><span>${calc}&nbsp;=</span><span class="slot"><span class="q" style="animation:out .2s ${f(tR)}s forwards">?</span><span class="ans" style="animation:pop .5s ${f(tR + 0.1)}s both">${ch[ok]}</span></span></p>
  <div class="ch">${choix}</div>
  <span class="tlab" style="animation:up .3s ${f(tT)}s both, out .2s ${f(tR - 0.2)}s forwards">Réponds en 5 secondes&nbsp;!</span>
  <div class="timer" style="animation:up .3s ${f(tT)}s both, out .2s ${f(tR - 0.2)}s forwards"><i style="animation:bar ${THINK}s ${f(tT)}s linear forwards"></i></div>
  <div class="count">${ticks}</div>
  <div class="why" style="animation:up .5s ${f(tR + 0.4)}s both">${why}<small>${piege}</small></div>
</section>`;
}

function page(v) {
  const n = v.q.length;
  const total = INTRO + n * SEG + OUTRO;
  const segs = v.q.map((q, i) => segment(q, i, n, INTRO + i * SEG, v.niveau)).join('');
  const tO = INTRO + n * SEG;
  const sfx = [[0.05, 'pop', 0.8, 1], [1.25, 'pop', 1, 0.85], [3.35, 'whoosh', 0.8, 1.2]]
    .concat(...v.q.map((q, i) => sonsSegment(i, INTRO + i * SEG, q[1].length)))
    .concat([[tO - 0.12, 'whoosh', 1, 1], [tO + 0.25, 'pop', 0.8, 1], [tO + 2.2, 'pop', 0.8, 1.1]])
    .map(([t, nom, g, vit]) => [Number(t.toFixed(3)), nom, g, vit]);
  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>${v.titre} (TikTok / Reels)</title>
<!-- Généré par marketing/outils/generer-videos.js : modifier le générateur, pas ce fichier. -->
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600..800&family=Inter:wght@400..800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../../../brand/tokens.css">
<style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1920px;overflow:hidden}
body{background:var(--yellow);color:var(--ink);font-family:var(--font-body);-webkit-font-smoothing:antialiased;position:relative}
.halo{position:absolute;inset:0}
.plus{position:absolute;right:70px;top:80px;font:800 190px/1 var(--font-display);color:var(--blue);transform:rotate(12deg);z-index:1}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(10,15,31,.06) 2px,transparent 2px),linear-gradient(90deg,rgba(10,15,31,.06) 2px,transparent 2px);background-size:72px 72px}
.logo{position:absolute;left:80px;top:150px;height:92px;z-index:5}
.seg{position:absolute;inset:0;opacity:0}
.band{position:absolute;left:80px;top:276px;white-space:nowrap;background:var(--ink);color:#fff;border-radius:22px;padding:22px 30px;font:800 46px/1.05 var(--font-display);letter-spacing:-.02em;z-index:5}
.band b{color:var(--yellow)}
.prog{position:absolute;left:80px;top:410px;display:flex;gap:14px;align-items:center}
.prog span{width:64px;height:64px;display:grid;place-items:center;border:4px solid var(--ink);border-radius:50%;background:#fff;font:800 32px var(--font-display)}
.prog span.done{background:var(--ink);color:var(--yellow)}
.prog span.on{background:var(--blue);color:#fff;transform:scale(1.15)}
.prog span.dur{width:auto;height:auto;border-radius:16px;padding:12px 22px;background:var(--coral);color:#fff;margin-left:16px;font-size:36px;opacity:0;transform:rotate(-3deg)}
.st{color:var(--ink);display:inline-flex;align-items:center;font:800 78px/1 var(--font-display);letter-spacing:-.01em;padding:18px 44px;min-width:460px;border:5px solid var(--ink);border-radius:22px;background:#fff;box-shadow:8px 8px 0 var(--ink)}
.st b{margin-right:28px;color:var(--blue-700)}
.calc{position:absolute;left:80px;top:510px;font:800 190px/1.1 var(--font-display);letter-spacing:-.045em;white-space:nowrap;display:flex;gap:30px;align-items:baseline}
.calc.wl{top:640px}
.lab{position:absolute;left:80px;width:860px;top:495px;font:700 56px/1.15 var(--font-display);letter-spacing:-.02em}
.slot{position:relative;display:inline-block}
.q{color:var(--blue-700)}
sup{font-size:.55em;vertical-align:.75em;line-height:0;letter-spacing:0}
.ans{position:absolute;left:0;top:0;color:var(--mint-700);opacity:0}
.ch{position:absolute;left:80px;top:850px;display:flex;flex-direction:column;gap:30px}
.tlab{position:absolute;left:80px;top:1340px;font:800 48px var(--font-display)}
.timer{position:absolute;left:80px;right:140px;top:1410px;height:34px;border:5px solid var(--ink);border-radius:20px;background:#fff;overflow:hidden}
.timer i{position:absolute;inset:0;background:var(--ink);transform-origin:left;transform:scaleX(0)}
.count{position:absolute;right:170px;top:880px;font:800 260px/1 var(--font-display);color:var(--coral-700)}
.count span{position:absolute;right:0;opacity:0}
.why{color:var(--ink);position:absolute;left:80px;top:1300px;width:860px;background:#fff;border:5px solid var(--ink);border-radius:28px;box-shadow:12px 12px 0 var(--ink);padding:30px 36px;font:700 52px/1.22 var(--font-display);opacity:0}
.why b{color:var(--blue-700)}
.why small{display:block;font:600 38px/1.3 var(--font-body);color:var(--muted);margin-top:12px}
.big{position:absolute;left:80px;right:140px;top:590px;font:800 150px/1 var(--font-display);letter-spacing:-.045em}
.big em{font-style:normal;color:var(--blue-700)}
.big span{display:block;opacity:0}
.stk{position:absolute;left:80px;top:400px;font:800 54px/1 var(--font-display);padding:22px 34px;border:5px solid var(--ink);border-radius:22px;background:var(--coral);color:#fff;box-shadow:8px 8px 0 var(--ink);transform:rotate(-3deg);opacity:0}
.intro,.outro{position:absolute;inset:0;opacity:0}
.lvw{margin-top:34px;transform-origin:left center}
.lv{display:inline-block;font-style:normal;font-size:190px;padding:10px 46px 26px;background:var(--lv-bg,var(--blue));color:var(--lv-c,#fff);border:7px solid var(--ink);border-radius:36px;box-shadow:16px 16px 0 var(--ink);transform:rotate(-4deg);white-space:nowrap}
.lv.long{font-size:150px}
@keyframes pop{0%{opacity:0;transform:scale(.4)}70%{opacity:1;transform:scale(1.08)}100%{opacity:1;transform:scale(1)}}
@keyframes popr{0%{opacity:0;transform:scale(.4) rotate(-3deg)}70%{opacity:1;transform:scale(1.08) rotate(-3deg)}100%{opacity:1;transform:rotate(-3deg)}}
@keyframes up{from{opacity:0;transform:translateY(60px)}to{opacity:1;transform:none}}
@keyframes out{to{opacity:0}}
@keyframes show{to{opacity:1}}
@keyframes hide{to{opacity:0}}
@keyframes bar{to{transform:scaleX(1)}}
@keyframes tick{0%{opacity:0;transform:scale(1.6)}15%{opacity:1;transform:scale(1)}85%{opacity:1}100%{opacity:0}}
@keyframes good{to{background:var(--mint);transform:scale(1.06)}}
@keyframes bad{to{opacity:.3;transform:scale(.94)}}
${THEME[v.fond]}
</style>
</head>
<body data-duration="${total}" data-cover="1.8" data-voix='${JSON.stringify([[VOIX_INTRO(v.code), VOIX_DEBUT], ...v.q.map((q, i) => [VOIX_REPONSE(q[2]), Number((INTRO + i * SEG + 1.8 + THINK + VOIX_REPONSE_DELAI).toFixed(2))]), [VOIX_FIN, Number((tO + 0.3).toFixed(2))]])}' data-sfx='${JSON.stringify(sfx)}' data-musique="${MUSIQUE}">
<script>
// Ajuste la taille de chaque calcul pour que la réponse tienne avant x = 940 (zone sûre).
addEventListener('DOMContentLoaded', () => document.fonts.ready.then(() => {
  for (const c of document.querySelectorAll('.calc')) {
    const ans = c.querySelector('.ans');
    let px = c.classList.contains('wl') ? 150 : 190;
    while (px > 92) {
      c.style.fontSize = px + 'px';
      const fin = c.offsetLeft + c.firstElementChild.offsetWidth + 30 + ans.offsetWidth; // offset* ignore les transformations
      if (fin <= 930) break;
      px -= 6;
    }
  }
}));
</script>
<div class="halo"></div>
<div class="grid"></div>
<span class="plus">+</span>
<img class="logo" src="../../../brand/${LOGOS[v.fond]}" alt="Stud+">
<p class="band">${v.bande || `<b>Spécial ${v.niveau}</b> · ${n} défis sans calculatrice`}</p>
<section class="intro" style="animation:show .01s 0s both, hide .25s ${f(INTRO - 0.25)}s forwards">
  <p class="big" style="top:560px"><span style="animation:up .3s .1s both, out .15s 3.3s forwards">As-tu vraiment</span><span style="animation:up .3s .95s both, out .15s 3.3s forwards"><em>le niveau</em></span><span class="lvw" style="animation:pop .4s 1.25s both, out .15s 3.3s forwards"><b class="lv${v.niveau === 'terminale' ? ' long' : ''}">${v.niveau}&nbsp;?</b></span></p>
  <p class="big" style="top:640px"><span style="animation:up .3s 3.45s both">Réponds en</span><span style="animation:up .3s 3.65s both"><em>5&nbsp;secondes.</em></span></p>
  <div class="timer" style="top:1000px;opacity:0;animation:up .3s 3.55s both"><i style="animation:bar ${f(INTRO - 3.7)}s 3.6s linear forwards"></i></div>
</section>
${segs}
<section class="outro" style="animation:show .01s ${f(tO)}s both">
  <p class="big" style="top:520px"><span style="animation:up .35s ${f(tO + 0.25)}s both">Combien de</span><span style="animation:up .35s ${f(tO + 0.95)}s both">bonnes</span><span style="animation:up .35s ${f(tO + 1.2)}s both">réponses&nbsp;?</span><span style="animation:up .4s ${f(tO + 2.2)}s both;font-size:76px;letter-spacing:-.02em;margin-top:44px"><em>Dites-le-nous en commentaire.</em></span></p>
</section>
</body>
</html>
`;
}

for (const v of VIDEOS) {
  fs.writeFileSync(path.join(SRC, v.nom + '.html'), page(v));
  console.log('HTML : marketing/videos/src/' + v.nom + '.html');
}
