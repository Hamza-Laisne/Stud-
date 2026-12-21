// Génère les gabarits HTML des posts 21 à 28 (série « pop ») dans marketing/visuels/src/.
// Utilisation : node marketing/outils/generer-serie-pop.js
// Puis : node marketing/outils/exporter-visuels.js (ou un nom de gabarit précis).
// Les faits scientifiques sont vérifiés dans marketing/studio/legendes-printemps.md (section Sources).

const { page: pageBase, formule, reponse, PRIX, X, OK } = require('./gabarit-pop');
const INK_Y = 'pill-ghost" style="background:var(--ink);color:var(--yellow);border:0';

const NIVEAUX = {
  'post-21': '5<sup>e</sup>', 'post-22': '3<sup>e</sup>', 'post-23': '3<sup>e</sup>',
  'post-24': '3<sup>e</sup>', 'post-26': '1<sup>re</sup>', 'post-27': '6<sup>e</sup>',
};
const page = (o) => pageBase({ ...o, niveau: NIVEAUX[o.nom.slice(0, 7)] || '' });

const out = [];

/* ---------- Post 21 · Le calcul piège (2 slides) ---------- */
out.push(page({
  nom: 'post-21-calcul-piege-1', titre: 'Post 21 · Le calcul piège (1/2)', bg: 'yellow', pill: 'Défi', pillCls: 'pill-ghost" style="background:var(--ink);color:var(--yellow);border:0', count: '1 / 2', next: 'Réponse',
  deco: '<span class="plus" style="--s:150px; right:60px; top:190px"></span>',
  css: `.calc{margin-top:44px;font-size:214px;white-space:nowrap}.ch{margin-top:50px;display:flex;gap:24px}.ch .sticker{font-size:52px;padding:20px 32px}.calc .q{color:var(--blue-700)}.rule{margin-top:80px;font-size:40px;line-height:1.3;font-weight:600}.rule b{font-weight:800}`,
  body: `  <span class="sticker" style="--r:-3deg">Sans calculatrice&nbsp;!</span>
  <p class="mega calc">8&nbsp;+&nbsp;2&nbsp;×&nbsp;5 =&nbsp;<span class="q">?</span></p>
  <div class="ch"><span class="sticker" style="--r:0deg">A · 50</span><span class="sticker" style="--r:0deg">B · 18</span><span class="sticker" style="--r:0deg">C · 60</span></div>
  <p class="rule">Beaucoup d’adultes se trompent.<br><b>A, B ou C&nbsp;? Répondez en commentaire.</b></p>`,
}));
out.push(page({
  nom: 'post-21-calcul-piege-2', titre: 'Post 21 · Le calcul piège (2/2)', bg: 'paper', pill: 'La réponse', count: '2 / 2', next: 'CTA',
  ...reponse({
    rep: '8 + 2 × 5 = <span class="ok">18</span>',
    repSize: 100,
    fig: `<g font-family="Bricolage Grotesque" font-weight="800"><rect x="30" y="30" width="380" height="110" rx="18" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="6"/><text x="70" y="104" font-size="44" fill="#FFC531" text-anchor="middle">1</text><text x="240" y="104" font-size="50" fill="#FFFFFF" text-anchor="middle">2 × 5 = 10</text><path d="M220 150 L220 196" stroke="#0A0F1F" stroke-width="8" stroke-linecap="round"/><path d="M204 182 L220 204 L236 182" fill="none" stroke="#0A0F1F" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><rect x="30" y="214" width="380" height="110" rx="18" fill="#FFC531" stroke="#0A0F1F" stroke-width="6"/><text x="70" y="288" font-size="44" fill="#0A0F1F" text-anchor="middle">2</text><text x="240" y="288" font-size="50" fill="#0A0F1F" text-anchor="middle">8 + 10 = 18</text></g>`,
    quand: '<b>D’abord × et ÷, ensuite + et −.</b> Vue en 5<sup>e</sup>, cette règle coûte des points jusqu’en terminale.',
    ex: '3 + 4 × 2 = 3 + 8 = 11',
    piege: '8 + 2 = 10, puis 10 × 5 = 50&nbsp;: on a calculé de gauche à droite.',
  }),
}));

/* ---------- Post 22 · La plume et la boule de bowling (3 slides) ---------- */
out.push(page({
  nom: 'post-22-plume-bowling-1', titre: 'Post 22 · Vrai ou faux : la chute (1/3)', bg: 'yellow', pill: 'Vrai ou faux&nbsp;?', count: '1 / 3', next: 'Le verdict',
  deco: '<span class="plus" style="--s:90px; right:90px; top:220px"></span>',
  css: `.scene{margin-top:36px;display:flex;align-items:flex-end;gap:60px}.scene svg{display:block}.q2{margin-top:44px;font-size:40px;line-height:1.3;font-weight:600;color:var(--muted)}.q2 b{color:var(--ink)}`,
  body: `  <p class="kicker">Dans le vide, sans air</p>
  <h1 class="t-xxl" style="font-size:112px">La boule de bowling tombe <span class="hl">plus vite</span> que la plume.</h1>
  <div class="scene">
    <svg width="210" height="210" viewBox="0 0 210 210" aria-hidden="true"><circle cx="105" cy="105" r="96" fill="#2F5BFF"/><circle cx="105" cy="105" r="96" fill="url(#g)"/><defs><radialGradient id="g" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#0A0F1F" stop-opacity=".35"/></radialGradient></defs><circle cx="80" cy="70" r="11" fill="#0A0F1F"/><circle cx="112" cy="62" r="11" fill="#0A0F1F"/><circle cx="100" cy="94" r="11" fill="#0A0F1F"/></svg>
    <svg width="200" height="230" viewBox="0 0 200 230" aria-hidden="true"><path d="M40 210C70 150 120 70 170 20" stroke="#A9B1CC" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M170 20C150 70 120 120 70 170C60 130 90 70 170 20Z" fill="#FFFFFF"/><path d="M170 20C175 75 145 135 70 170C100 120 140 70 170 20Z" fill="#E3E6F0"/></svg>
  </div>
  <p class="q2"><b>Vrai ou faux&nbsp;?</b> Votre avis en commentaire, avant de glisser.</p>`,
}));
out.push(page({
  nom: 'post-22-plume-bowling-2', titre: 'Post 22 · Vrai ou faux : la chute (2/3)', bg: 'paper', pill: 'Le verdict', count: '2 / 3', next: 'Pourquoi',
  ...reponse({
    avant: '<span class="verdict no" style="position:absolute;right:80px;top:300px;font-size:76px;padding:4px 26px 10px;border-width:7px;z-index:3">FAUX</span>',
    kicker: 'Dans le vide',
    rep: 'En <span class="ok">même temps.</span>',
    repSize: 96,
    fig: `<g font-family="Bricolage Grotesque" font-weight="800"><rect x="20" y="20" width="400" height="320" rx="20" fill="#E8EDFF"/><text x="220" y="62" font-size="30" fill="#2449D8" text-anchor="middle">Dans le vide</text><circle cx="130" cy="170" r="54" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="6"/><circle cx="114" cy="152" r="8" fill="#0A0F1F"/><circle cx="140" cy="146" r="8" fill="#0A0F1F"/><circle cx="130" cy="172" r="8" fill="#0A0F1F"/><path d="M345 120C330 160 310 190 270 220C262 186 290 150 345 120Z" fill="#FFFFFF" stroke="#0A0F1F" stroke-width="5" stroke-linejoin="round"/><line x1="40" y1="300" x2="400" y2="300" stroke="#0A0F1F" stroke-width="6" stroke-linecap="round"/><path d="M130 236 L130 284 M116 270 L130 288 L144 270" fill="none" stroke="#D93A2B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M305 236 L305 284 M291 270 L305 288 L319 270" fill="none" stroke="#D93A2B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><text x="220" y="334" font-size="28" fill="#D93A2B" text-anchor="middle">même vitesse</text></g>`,
    quand: '<b>Sans air, rien ne freine la plume.</b> Tous les objets tombent avec la même accélération.',
    ex: 'Filmé en 2014 dans une chambre à vide de la NASA',
    exSize: 34,
    piege: 'Dans l’air, la plume tombe lentement&nbsp;: c’est l’air qui la freine, pas sa masse.',
  }),
}));
out.push(page({
  nom: 'post-22-plume-bowling-3', titre: 'Post 22 · Vrai ou faux : la chute (3/3)', bg: 'paper', pill: 'Pourquoi&nbsp;?', pillCls: 'pill-blue', count: '3 / 3', next: 'CTA',
  deco: '<span class="plus" style="--s:90px; right:80px; top:200px"></span>',
  css: `.cols{display:grid;gap:24px;margin-top:40px}.cols .slab{font-size:34px;line-height:1.35}.cols .slab b{font-family:var(--font-display);font-size:42px;display:block;margin-bottom:6px;letter-spacing:-.015em}.end{margin-top:36px;font-size:34px;font-weight:600}`,
  body: `  <p class="kicker">Ce qu’il faut retenir</p>
  <h2 class="t-l">Sans air, tout tombe <span class="hl">de la même façon.</span></h2>
  <div class="cols">
    <div class="slab"><b>Dans l’air</b>La plume est freinée par l’air&nbsp;: elle flotte. La boule, presque pas.</div>
    <div class="slab y"><b>Dans le vide</b>Plus d’air, plus de frein. Tout objet accélère pareil&nbsp;: <span class="f">g ≈ 9,8&nbsp;m/s²</span>, quelle que soit sa masse.</div>
  </div>
  <p class="end">C’est le cours de chute libre de 3<sup>e</sup> et de seconde. Vu comme ça, il ne s’oublie plus.</p>`,
}));

/* ---------- Post 23 · (a + b)² (3 slides) ---------- */
out.push(page({
  nom: 'post-23-carre-somme-1', titre: 'Post 23 · (a + b)² (1/3)', bg: 'coral', pill: 'Erreur classique', pillCls: 'pill-ghost" style="background:var(--ink);color:var(--white);border:0', count: '1 / 3', next: 'La preuve',
  css: `.eq{margin-top:60px;font-size:190px;white-space:nowrap;color:var(--ink)}.eq .w{color:var(--white)}.no{margin-top:46px}.sub{margin-top:50px;font-size:40px;line-height:1.3;font-weight:600}`,
  body: `  <p class="kicker">L’identité remarquable</p>
  <p class="mega eq">(a + b)²<br><span class="w">= a² + b²</span>&nbsp;?</p>
  <span class="sticker no" style="--r:-5deg;font-size:64px">Non. Jamais.</span>
  <p class="sub">Une erreur qu’on croise dans beaucoup de copies.<br>Voici pourquoi c’est faux, en une image.</p>`,
}));
out.push(page({
  nom: 'post-23-carre-somme-2', titre: 'Post 23 · (a + b)² (2/3)', bg: 'paper', pill: 'La preuve', pillCls: 'pill-blue', count: '2 / 3', next: 'À retenir',
  css: `.fig{margin-top:50px;display:flex;gap:40px;align-items:center}.fig svg{flex:none}.leg{font-size:32px;line-height:1.4}.leg b{font-family:var(--font-display);font-weight:800;font-size:40px}`,
  body: `  <p class="kicker">Un carré de côté a + b</p>
  <h2 class="t-m">Il contient <span class="hl">4 morceaux</span>, pas 2.</h2>
  <div class="fig">
    <svg width="620" height="620" viewBox="0 0 560 560" aria-hidden="true">
      <rect x="6" y="6" width="340" height="340" rx="10" fill="#2F5BFF"/>
      <rect x="352" y="352" width="202" height="202" rx="10" fill="#FFC531"/>
      <rect x="352" y="6" width="202" height="340" rx="10" fill="#FF5B4A"/>
      <rect x="6" y="352" width="340" height="202" rx="10" fill="#FF5B4A"/>
      <g font-family="Bricolage Grotesque" font-weight="800" text-anchor="middle">
        <text x="176" y="196" font-size="84" fill="#FFFFFF">a²</text>
        <text x="453" y="478" font-size="72" fill="#0A0F1F">b²</text>
        <text x="453" y="196" font-size="64" fill="#0A0F1F">ab</text>
        <text x="176" y="478" font-size="64" fill="#0A0F1F">ab</text>
      </g>
    </svg>
    <div class="leg"><b class="b7">a²</b><br>le grand carré<br><br><b style="color:#B89000">b²</b><br>le petit carré<br><br><b class="c7">2 × ab</b><br>les deux rectangles oubliés</div>
  </div>`,
}));
out.push(page({
  nom: 'post-23-carre-somme-3', titre: 'Post 23 · (a + b)² (3/3)', bg: 'yellow', pill: 'À retenir', count: '3 / 3', next: 'SAVE',
  ...reponse({
    kicker: 'À retenir · L’identité remarquable',
    rep: '(a + b)² = a² + <span class="ok">2ab</span> + b²',
    repSize: 80,
    fig: `<g font-family="Bricolage Grotesque" font-weight="800"><rect x="80" y="20" width="200" height="200" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="6"/><text x="180" y="138" font-size="56" fill="#FFFFFF" text-anchor="middle">a²</text><rect x="280" y="20" width="100" height="200" fill="#FFC531" stroke="#0A0F1F" stroke-width="6"/><text x="330" y="134" font-size="40" fill="#0A0F1F" text-anchor="middle">ab</text><rect x="80" y="220" width="200" height="100" fill="#FFC531" stroke="#0A0F1F" stroke-width="6"/><text x="180" y="284" font-size="40" fill="#0A0F1F" text-anchor="middle">ab</text><rect x="280" y="220" width="100" height="100" fill="#16C79A" stroke="#0A0F1F" stroke-width="6"/><text x="330" y="284" font-size="40" fill="#0A0F1F" text-anchor="middle">b²</text><text x="180" y="352" font-size="30" fill="#4A5270" text-anchor="middle">a</text><text x="330" y="352" font-size="30" fill="#4A5270" text-anchor="middle">b</text><text x="56" y="128" font-size="30" fill="#4A5270" text-anchor="middle">a</text><text x="56" y="278" font-size="30" fill="#4A5270" text-anchor="middle">b</text></g>`,
    yellow: true,
    quand: '<b>L’aire du grand carré</b>, ce sont les 4 morceaux&nbsp;: a², deux fois ab, et b².',
    ex: '(x + 3)² = x² + 6x + 9',
    piege: 'Écrire a² + b²&nbsp;: il manque 2ab. Test&nbsp;: (1 + 1)² = 4, pas 2.',
  }),
}));

/* ---------- Post 24 · Les 6 formules de physique du brevet (9 slides : couverture, une formule par slide, unités, récap) ---------- */
const T = (x, y, t, o = '') => `<text x="${x}" y="${y}" ${o}>${t}</text>`;
const BF = 'font-family="Bricolage Grotesque" font-weight="800"';
const arrowHead = (id, c) => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${c}"/></marker></defs>`;
const bulb = (x, y) => `<circle cx="${x}" cy="${y}" r="56" fill="#FFC531" stroke="#0A0F1F" stroke-width="5"/><rect x="${x - 26}" y="${y + 50}" width="52" height="34" rx="6" fill="#A9B1CC" stroke="#0A0F1F" stroke-width="5"/>${[[-90, 0], [90, 0], [-64, -64], [64, -64], [0, -90]].map(([dx, dy]) => `<line x1="${x + dx * .78}" y1="${y + dy * .78}" x2="${x + dx}" y2="${y + dy}" stroke="#0A0F1F" stroke-width="6" stroke-linecap="round"/>`).join('')}`;
const car = (x, y, s = 1, c = '#2F5BFF') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 40 L10 14 Q14 4 26 4 L74 4 Q86 4 92 14 L108 40 Z" fill="${c}" stroke="#0A0F1F" stroke-width="5" stroke-linejoin="round"/><rect x="-6" y="38" width="124" height="30" rx="10" fill="${c}" stroke="#0A0F1F" stroke-width="5"/><circle cx="22" cy="70" r="15" fill="#0A0F1F"/><circle cx="90" cy="70" r="15" fill="#0A0F1F"/><rect x="26" y="12" width="26" height="24" rx="4" fill="#E8EDFF"/><rect x="58" y="12" width="26" height="24" rx="4" fill="#E8EDFF"/></g>`;
const PHYS = [
  ['Vitesse', 'v = d / t', 'v en m/s, d (distance) en m, t (durée) en s.', 'd = 100 m, t = 20 s → v = 100 ÷ 20 = 5 m/s', 'Diviser t par d. Vitesse = distance ÷ durée, dans cet ordre.',
    `<g ${BF}>${arrowHead('a1', '#0A0F1F')}<line x1="20" y1="300" x2="420" y2="300" stroke="#0A0F1F" stroke-width="5"/>${car(40, 200, 1)}<line x1="60" y1="330" x2="400" y2="330" stroke="#0A0F1F" stroke-width="4" marker-end="url(#a1)" marker-start="url(#a1)"/>${T(230, 356, 'd = 100 m', 'font-size="28" fill="#0A0F1F" text-anchor="middle"')}<circle cx="330" cy="110" r="70" fill="#FFFFFF" stroke="#0A0F1F" stroke-width="6"/><rect x="318" y="22" width="24" height="18" rx="4" fill="#0A0F1F"/><line x1="330" y1="110" x2="330" y2="60" stroke="#FF5B4A" stroke-width="7" stroke-linecap="round"/><line x1="330" y1="110" x2="368" y2="128" stroke="#0A0F1F" stroke-width="6" stroke-linecap="round"/>${T(330, 216, 't = 20 s', 'font-size="28" fill="#0A0F1F" text-anchor="middle"')}</g>`],
  ['Poids', 'P = m × g', 'P en N (newtons), m en kg, g ≈ 9,8 N/kg sur Terre.', 'm = 50 kg → P = 50 × 9,8 = 490 N', 'Donner le poids en kg. Le poids est une force&nbsp;: en newtons.',
    `<g ${BF}>${arrowHead('a2', '#FF5B4A')}<path d="M0 300 Q220 270 440 300 L440 360 L0 360 Z" fill="#16C79A" stroke="#0A0F1F" stroke-width="5"/><rect x="140" y="60" width="160" height="120" rx="16" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="6"/>${T(220, 134, '50 kg', 'font-size="40" fill="#FFFFFF" text-anchor="middle"')}<line x1="220" y1="180" x2="220" y2="268" stroke="#FF5B4A" stroke-width="10" marker-end="url(#a2)"/>${T(240, 246, 'P = 490 N', 'font-size="30" fill="#D93A2B"')}${T(220, 338, 'Terre · g ≈ 9,8 N/kg', 'font-size="24" fill="#0A0F1F" text-anchor="middle"')}</g>`],
  ['Loi d’Ohm', 'U = R × I', 'Pour une résistance. U en volts (V), R en ohms (Ω), I en ampères (A).', 'R = 100 Ω, I = 0,05 A → U = 100 × 0,05 = 5 V', 'Laisser l’intensité en mA. 50 mA = 0,05 A avant de calculer.',
    `<g ${BF}><rect x="60" y="80" width="320" height="200" rx="10" fill="none" stroke="#0A0F1F" stroke-width="6"/><rect x="40" y="150" width="40" height="60" fill="#FFFFFF"/><line x1="40" y1="160" x2="80" y2="160" stroke="#0A0F1F" stroke-width="6"/><line x1="48" y1="200" x2="72" y2="200" stroke="#0A0F1F" stroke-width="10"/>${T(22, 190, '+', 'font-size="30" fill="#0A0F1F"')}<rect x="170" y="62" width="100" height="36" rx="6" fill="#FFC531" stroke="#0A0F1F" stroke-width="6"/>${T(220, 44, 'R = 100 Ω', 'font-size="28" fill="#0A0F1F" text-anchor="middle"')}<circle cx="380" cy="180" r="30" fill="#FFFFFF" stroke="#0A0F1F" stroke-width="6"/>${T(380, 192, 'A', 'font-size="32" fill="#2449D8" text-anchor="middle"')}${T(330, 250, 'I = 0,05 A', 'font-size="24" fill="#2449D8" text-anchor="end"')}<path d="M170 80 L170 150 L200 150 M270 80 L270 150 L240 150" fill="none" stroke="#0A0F1F" stroke-width="4" stroke-dasharray="8 6"/><circle cx="220" cy="150" r="26" fill="#FFFFFF" stroke="#0A0F1F" stroke-width="6"/>${T(220, 162, 'V', 'font-size="30" fill="#D93A2B" text-anchor="middle"')}${T(220, 214, 'U = 5 V', 'font-size="28" fill="#D93A2B" text-anchor="middle"')}</g>`],
  ['Puissance', 'P = U × I', 'P en watts (W), U en volts (V), I en ampères (A).', 'U = 230 V, I = 2 A → P = 230 × 2 = 460 W', 'Confondre puissance (en W) et énergie (en J ou en kWh).',
    `<g ${BF}>${bulb(150, 150)}<rect x="250" y="70" width="170" height="64" rx="14" fill="#E8EDFF" stroke="#0A0F1F" stroke-width="4"/>${T(335, 114, 'U = 230 V', 'font-size="28" fill="#0A0F1F" text-anchor="middle"')}<rect x="250" y="150" width="170" height="64" rx="14" fill="#E8EDFF" stroke="#0A0F1F" stroke-width="4"/>${T(335, 194, 'I = 2 A', 'font-size="28" fill="#0A0F1F" text-anchor="middle"')}<rect x="60" y="280" width="320" height="64" rx="14" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="4"/>${T(220, 324, 'P = 460 W', 'font-size="34" fill="#FFFFFF" text-anchor="middle"')}</g>`],
  ['Énergie', 'E = P × t', 'E en joules (J) si P est en W et t en s. En Wh si t est en heures.', '10 W pendant 60 s → E = 10 × 60 = 600 J', 'Mélanger heures et secondes. 1 h = 3&nbsp;600 s.',
    `<g ${BF}><line x1="60" y1="310" x2="420" y2="310" stroke="#0A0F1F" stroke-width="5"/><line x1="60" y1="320" x2="60" y2="30" stroke="#0A0F1F" stroke-width="5"/><rect x="60" y="130" width="300" height="180" fill="#FFC531" stroke="#0A0F1F" stroke-width="5"/>${T(210, 234, 'E = P × t', 'font-size="38" fill="#0A0F1F" text-anchor="middle"')}${T(44, 226, 'P', 'font-size="34" fill="#2449D8" text-anchor="end"')}${T(360, 346, 't', 'font-size="34" fill="#2449D8" text-anchor="middle"')}${T(210, 110, 'l’énergie = l’aire', 'font-size="26" fill="#4A5270" text-anchor="middle"')}</g>`],
  ['Énergie cinétique', '<span>E<small>c</small> = ½ m v²</span>', 'L’énergie d’un objet en mouvement. Ec en J, m en kg, v en m/s.', '1 000 kg à 10 m/s → Ec = ½ × 1 000 × 10² = 50 000 J', 'Oublier le carré&nbsp;: si la vitesse double, l’énergie est multipliée par 4.',
    `<g ${BF}>${car(20, 40, .8)}${T(150, 86, 'v', 'font-size="32" fill="#0A0F1F"')}<rect x="200" y="50" width="50" height="50" rx="8" fill="#FFC531" stroke="#0A0F1F" stroke-width="4"/>${T(330, 86, 'Ec', 'font-size="30" fill="#0A0F1F" text-anchor="middle"')}${car(20, 200, .8, '#FF5B4A')}${T(150, 246, '2v', 'font-size="32" fill="#0A0F1F"')}<rect x="200" y="170" width="200" height="110" rx="8" fill="#FFC531" stroke="#0A0F1F" stroke-width="4"/>${[1, 2, 3].map((k) => `<line x1="${200 + k * 50}" y1="170" x2="${200 + k * 50}" y2="280" stroke="#0A0F1F" stroke-width="3"/>`).join('')}${T(300, 330, '× 4', 'font-size="40" fill="#D93A2B" text-anchor="middle"')}</g>`],
];
const PHYS_FX = [116, 116, 116, 116, 116, 104];
const PHYS_EX = [38, 44, 36, 38, 40, 34];
out.push(page({
  nom: 'post-24-fiche-physique-1', titre: 'Post 24 · Les 6 formules de physique du brevet (1/9)', bg: 'blue', pill: 'Fiche à enregistrer', count: '1 / 9', next: 'Formule 1',
  deco: '<span class="plus" style="--s:110px; right:70px; top:150px"></span>',
  css: `.chips{margin-top:50px;display:flex;flex-wrap:wrap;gap:18px}.chips .sticker{font-size:38px}.sub{margin-top:50px;font-size:38px;line-height:1.35;color:#DCE4FF;font-weight:500}.sub b{color:var(--white)}`,
  body: `  <p class="kicker">Physique-chimie · Brevet</p>
  <h1 class="t-xxl">Les 6 formules de physique <span class="hl">du brevet.</span></h1>
  <div class="chips">${PHYS.map(([c], i) => `<span class="sticker${i % 3 === 0 ? ' y' : ''}" style="--r:${[-3, 2, -1, 3, -2, 1][i]}deg">${c}</span>`).join('')}</div>
  <p class="sub">Une formule par slide, avec un schéma et <b>le piège qui coûte des points.</b></p>`,
}));
PHYS.forEach(([chap, f, quand, ex, piege, fig], i) => {
  const yellow = i % 2 === 1;
  out.push(page({
    nom: `post-24-fiche-physique-${i + 2}`, titre: `Post 24 · Les 6 formules de physique du brevet (${i + 2}/9)`, bg: yellow ? 'yellow' : 'paper', pill: `Formule ${i + 1} / 6`, pillCls: yellow ? INK_Y : 'pill-blue', count: `${i + 2} / 9`, next: i === 5 ? 'Les unités' : `Formule ${i + 2}`,
    ...formule({ i, chap, f, fxSize: PHYS_FX[i], quand, ex, piege, fig, yellow, exSize: PHYS_EX[i] }),
  }));
});
out.push(page({
  nom: 'post-24-fiche-physique-8', titre: 'Post 24 · Les 6 formules de physique du brevet (8/9)', bg: 'paper', pill: 'Le piège n°1', pillCls: 'pill-blue', count: '8 / 9', next: 'Le récap',
  css: `.g{margin-top:36px;display:grid;gap:24px}.g .slab{display:flex;justify-content:space-between;align-items:center;gap:20px}.g .slab .big{font-size:52px;white-space:nowrap}.g .slab span.k{font-size:30px;font-weight:700;line-height:1.25}.tp{margin-top:34px;font-size:34px;line-height:1.38}`,
  body: `  <p class="kicker">Avant de calculer</p>
  <h2 class="t-l">Le piège, ce sont <span class="c7">les unités.</span></h2>
  <div class="g">
    <div class="slab y"><span class="k">km/h → m/s<br>÷ 3,6</span><span class="big">90 km/h = 25 m/s</span></div>
    <div class="slab"><span class="k">g → kg<br>÷ 1&nbsp;000</span><span class="big">500 g = 0,5 kg</span></div>
    <div class="slab b"><span class="k">min → s<br>× 60</span><span class="big">2 min = 120 s</span></div>
  </div>
  <p class="tp"><b>Le réflexe&nbsp;:</b> tout en mètres, kilogrammes et secondes avant de remplacer dans la formule. Sinon, le résultat est faux même avec la bonne formule.</p>`,
}));
out.push(page({
  nom: 'post-24-fiche-physique-9', titre: 'Post 24 · Les 6 formules de physique du brevet (9/9)', bg: 'blue', pill: 'Le récap', count: '9 / 9', next: 'SAVE',
  css: `.fiche{margin-top:34px}.fiche td{height:98px;font-size:40px;padding:0 24px}.fiche th{padding:18px 24px}.fiche td.g{font-family:var(--font-body);font-size:27px;font-weight:700;white-space:normal;line-height:1.2}.fiche td.u{font-family:var(--font-body);font-size:24px;font-weight:600;color:var(--muted);white-space:normal;line-height:1.3}`,
  body: `  <h2 class="t-l">Le récap <span class="hl">à enregistrer.</span></h2>
  <table class="fiche">
    <tr><th>Grandeur</th><th>Formule</th><th>Unités</th></tr>
    <tr><td class="g">Vitesse</td><td>v = d / t</td><td class="u">m/s · m · s</td></tr>
    <tr><td class="g">Poids</td><td>P = m × g</td><td class="u">N · kg · N/kg</td></tr>
    <tr class="hi"><td class="g">Loi d’Ohm</td><td>U = R × I</td><td class="u">V · Ω · A</td></tr>
    <tr><td class="g">Puissance électrique</td><td>P = U × I</td><td class="u">W · V · A</td></tr>
    <tr><td class="g">Énergie</td><td>E = P × t</td><td class="u">J · W · s</td></tr>
    <tr class="hi"><td class="g">Énergie cinétique</td><td>E<small>c</small> = ½ m v²</td><td class="u">J · kg · m/s</td></tr>
  </table>`,
}));

/* ---------- Post 25 · Mauvaise note : ne dites pas / dites plutôt (6 slides) ---------- */
out.push(page({
  nom: 'post-25-mauvaise-note-1', titre: 'Post 25 · Mauvaise note (1/6)', bg: 'paper', pill: 'Parents', pillCls: 'pill-blue', count: '1 / 6', next: 'Phrase 1',
  deco: '<span class="plus" style="--s:120px; right:70px; top:200px"></span>',
  css: `.copy{margin-top:50px;display:flex;align-items:center;gap:30px}.grade{font-family:'Caveat',cursive;font-weight:700;font-size:110px;color:var(--coral-700);line-height:1;border:6px solid var(--coral-700);border-radius:50%;width:250px;height:250px;flex:none;display:grid;place-items:center;transform:rotate(-8deg);background:#fff}.copy p{font-size:36px;line-height:1.35;font-weight:600;color:var(--muted)}`,
  body: `  <p class="kicker">Mauvaise note en maths</p>
  <h1 class="t-xxl">4 phrases <span class="c7">à éviter</span>.<br>Et quoi dire <span class="hl">à la place.</span></h1>
  <div class="copy"><div class="grade">7/20</div><p>Le soir du contrôle, ce que vous dites compte autant que la note.</p></div>`,
}));
const phrases = [
  ['« Moi non plus, je n’étais pas fort en maths. »', '« Les maths, ça s’apprend. On regarde ensemble ce qui a coincé&nbsp;? »', 'Votre enfant entend&nbsp;: <b>« c’est de famille, inutile d’essayer »</b>. Montrez-lui plutôt que ça se travaille.'],
  ['« Tu n’as pas assez travaillé. »', '« Montre-moi comment tu as révisé. »', 'Souvent, il a travaillé, mais <b>sans la bonne méthode</b>. Relire son cours ne suffit pas&nbsp;: il faut refaire des exercices.'],
  ['« Ta sœur, elle, y arrivait. »', '« Qu’est-ce que tu as réussi dans ce contrôle&nbsp;? »', 'La comparaison blesse et n’explique rien. <b>Partir de ce qui marche</b> redonne l’envie de s’y remettre.'],
  ['« Tant pis, tu n’es pas matheux. »', '« Tu n’as pas encore la méthode. Elle se travaille. »', 'Le mot <b>« encore »</b> change tout&nbsp;: la note devient une étape, pas une étiquette.'],
];
phrases.forEach(([bad, good, why], i) => {
  out.push(page({
    nom: `post-25-mauvaise-note-${i + 2}`, titre: `Post 25 · Mauvaise note (${i + 2}/6)`, bg: 'paper', pill: `Phrase ${i + 1} / 4`, pillCls: 'pill-blue', count: `${i + 2} / 6`, next: i === 3 ? 'Et après&nbsp;?' : `Phrase ${i + 2}`,
    css: `.num{display:flex;align-items:center;gap:26px}.num .mega{font-size:170px;color:var(--blue)}.num p{font-size:30px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);line-height:1.3}.say .bad,.say .good{font-size:46px}`,
    body: `  <div class="num"><span class="mega">${i + 1}</span><p>Après une<br>mauvaise note</p></div>
  <div class="say" style="margin-top:34px">
    <div class="bad"><div class="tag">${X}Évitez</div><span class="q">${bad}</span></div>
    <div class="good"><div class="tag">${OK}Dites plutôt</div>${good}</div>
  </div>
  <p class="why">${why}</p>`,
  }));
});
out.push(page({
  nom: 'post-25-mauvaise-note-6', titre: 'Post 25 · Mauvaise note (6/6)', bg: 'blue', pill: 'Et après&nbsp;?', count: '6 / 6', next: 'CTA',
  deco: '<span class="plus" style="--s:140px; right:70px; top:220px"></span>',
  css: `.l{margin-top:34px;font-size:38px;line-height:1.38;color:#DCE4FF;font-weight:500}.l b{color:var(--white)}.price{margin-top:44px}`,
  body: `  <p class="kicker">Si la note se répète</p>
  <h2 class="t-l">Ce n’est pas une question de niveau. <span class="hl">C’est une question de méthode.</span></h2>
  <p class="l">Cours particuliers de maths et de <span class="nowrap">physique-chimie</span>, de la 6<sup>e</sup> à la terminale, <b>chez vous, à Paris et dans toute l’Île-de-France.</b></p>
  ${PRIX}`,
}));

/* ---------- Post 26 · Les dérivées (8 slides : couverture, une fonction par slide avec sa courbe et sa tangente, opérations, récap) ---------- */
// Trace une ou plusieurs courbes dans la boîte 440 × 360, avec la tangente en x = a (pente = dérivée).
function courbe({ X, Y, fs, a, df, lab, labPos = [64, 44] }) {
  const sx = (x) => 50 + ((x - X[0]) / (X[1] - X[0])) * 370;
  const sy = (y) => 330 - ((y - Y[0]) / (Y[1] - Y[0])) * 300;
  const ax = X[0] <= 0 && X[1] >= 0 ? sx(0) : 50;
  const ay = Y[0] <= 0 && Y[1] >= 0 ? sy(0) : 330;
  let g = `<defs><clipPath id="cb"><rect x="44" y="24" width="382" height="312"/></clipPath></defs><line x1="40" y1="${ay}" x2="428" y2="${ay}" stroke="#0A0F1F" stroke-width="4"/><line x1="${ax}" y1="340" x2="${ax}" y2="20" stroke="#0A0F1F" stroke-width="4"/><g clip-path="url(#cb)">`;
  fs.forEach(([f, c, x0 = X[0]]) => {
    const pts = [];
    for (let k = 0; k <= 120; k++) { const x = x0 + ((X[1] - x0) * k) / 120; const y = f(x); if (isFinite(y)) pts.push(`${sx(x).toFixed(1)},${sy(y).toFixed(1)}`); }
    g += `<polyline points="${pts.join(' ')}" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
  });
  if (df !== undefined) {
    const f = fs[0][0]; const w = (X[1] - X[0]) * 0.3; const fa = f(a);
    g += `<line x1="${sx(a - w)}" y1="${sy(fa - df * w)}" x2="${sx(a + w)}" y2="${sy(fa + df * w)}" stroke="#FF5B4A" stroke-width="6" stroke-dasharray="14 8" stroke-linecap="round"/><circle cx="${sx(a)}" cy="${sy(fa)}" r="11" fill="#FF5B4A" stroke="#0A0F1F" stroke-width="4"/>`;
  }
  g += '</g>';
  if (lab) g += lab.map(([t, c], k) => `<text x="${labPos[0]}" y="${labPos[1] + k * 36}" font-family="Bricolage Grotesque" font-weight="800" font-size="28" fill="${c}">${t}</text>`).join('');
  return g;
}
const DERIV = [
  ['Constante et x', '(k)′ = 0 · (x)′ = 1', 'Une constante ne varie pas&nbsp;: pente nulle. La droite y = x monte de 1 quand x avance de 1.', 'f(x) = 3x + 5 → f′(x) = 3', '(5x)′ = 5, pas 0&nbsp;: le coefficient de x reste.',
    courbe({ X: [-1, 4], Y: [-1, 4], fs: [[(x) => 2, '#FFC531'], [(x) => x, '#2F5BFF']], lab: [['y = 2 : pente 0', '#B89000'], ['y = x : pente 1', '#2449D8']], labPos: [210, 300] }), 88],
  ['Puissances', '(xⁿ)′ = n xⁿ⁻¹', 'L’exposant descend devant, puis on lui enlève 1.', 'f(x) = x⁵ → f′(x) = 5x⁴', '(x³)′ = 3x², pas 3x³&nbsp;: l’exposant baisse de 1.',
    courbe({ X: [-2.2, 2.2], Y: [-2.4, 4.8], fs: [[(x) => x * x, '#2F5BFF']], a: 1, df: 2, lab: [['y = x²', '#2449D8'], ['pente en 1 : 2', '#D93A2B']], labPos: [140, 62] }), 112],
  ['Inverse', '(1/x)′ = −1/x²', 'Définie pour x ≠ 0. La courbe descend&nbsp;: la dérivée est négative.', 'f(x) = 1/x → f′(2) = −1/2² = −1/4', 'Oublier le signe moins.',
    courbe({ X: [0, 4], Y: [0, 4], fs: [[(x) => 1 / x, '#2F5BFF', 0.24]], a: 1, df: -1, lab: [['y = 1/x', '#2449D8'], ['pente en 1 : −1', '#D93A2B']], labPos: [220, 60] }), 108],
  ['Racine carrée', '(√x)′ = 1/(2√x)', 'Dérivable sur ]0&nbsp;; +∞[ seulement, pas en 0.', 'f′(4) = 1/(2 × √4) = 1/4', 'Écrire (√x)′ = 1/√x&nbsp;: il manque le 2.',
    courbe({ X: [0, 5], Y: [0, 3], fs: [[(x) => Math.sqrt(x), '#2F5BFF']], a: 1, df: 0.5, lab: [['y = √x', '#2449D8'], ['pente en 1 : 1/2', '#D93A2B']], labPos: [220, 290] }), 96],
  ['Exponentielle', '(eˣ)′ = eˣ', 'La seule fonction égale à sa dérivée qui vaut 1 en 0.', 'f(x) = 3eˣ → f′(x) = 3eˣ', '(e²ˣ)′ = 2e²ˣ, pas e²ˣ&nbsp;: le 2 descend devant.',
    courbe({ X: [-3, 2], Y: [-0.6, 5.4], fs: [[(x) => Math.exp(x), '#2F5BFF']], a: 0, df: 1, lab: [['y = eˣ', '#2449D8'], ['pente en 0 : e⁰ = 1', '#D93A2B']], labPos: [60, 44] }), 124],
];
out.push(page({
  nom: 'post-26-fiche-derivees-1', titre: 'Post 26 · Les dérivées (1/8)', bg: 'yellow', pill: 'Fiche à enregistrer', pillCls: INK_Y, count: '1 / 8', next: 'Fonction 1',
  deco: '<span class="plus" style="--s:110px; right:70px; top:150px"></span>',
  css: `.chips{margin-top:50px;display:flex;flex-wrap:wrap;gap:18px}.chips .sticker{font-size:38px}.sub{margin-top:50px;font-size:38px;line-height:1.35;font-weight:500}.sub b{font-weight:800}`,
  body: `  <p class="kicker">Maths · Spécialité</p>
  <h1 class="t-xxl">Les dérivées <span class="u-mark">à connaître par cœur.</span></h1>
  <div class="chips">${DERIV.map(([c], i) => `<span class="sticker${i % 2 ? ' b' : ''}" style="--r:${[-3, 2, -1, 3, -2][i]}deg">${c}</span>`).join('')}</div>
  <p class="sub">Une fonction par slide, avec <b>sa courbe et sa tangente</b>&nbsp;: la dérivée, c’est la pente.</p>`,
}));
DERIV.forEach(([chap, f, quand, ex, piege, fig, fx], i) => {
  const yellow = i % 2 === 1;
  out.push(page({
    nom: `post-26-fiche-derivees-${i + 2}`, titre: `Post 26 · Les dérivées (${i + 2}/8)`, bg: yellow ? 'yellow' : 'paper', pill: `Fonction ${i + 1} / 5`, pillCls: yellow ? INK_Y : 'pill-blue', count: `${i + 2} / 8`, next: i === 4 ? 'Les opérations' : `Fonction ${i + 2}`,
    ...formule({ i, chap, f, fxSize: fx, quand, ex, piege, fig, yellow }),
  }));
});
out.push(page({
  nom: 'post-26-fiche-derivees-7', titre: 'Post 26 · Les dérivées (7/8)', bg: 'paper', pill: 'Les opérations', pillCls: 'pill-blue', count: '7 / 8', next: 'Le récap',
  css: `.fiche{margin-top:34px}.fiche td{height:112px}.tp{margin-top:34px;font-size:32px;line-height:1.38;font-weight:600}`,
  body: `  <h2 class="t-l">Les 4 règles <span class="u-mark">qui font tout le reste.</span></h2>
  <table class="fiche">
    <tr><th>Fonction</th><th>Dérivée</th></tr>
    <tr><td>u + v</td><td>u′ + v′</td></tr>
    <tr><td>k × u</td><td>k × u′</td></tr>
    <tr class="hi"><td>u × v</td><td>u′v + uv′</td></tr>
    <tr class="hi"><td>u / v</td><td>(u′v − uv′) / v²</td></tr>
  </table>
  <p class="tp">Le piège n°1&nbsp;: dériver u × v en u′ × v′. Faux. Exemple&nbsp;: (x × x)′ = 2x, alors que 1 × 1 = 1.</p>`,
}));
out.push(page({
  nom: 'post-26-fiche-derivees-8', titre: 'Post 26 · Les dérivées (8/8)', bg: 'yellow', pill: 'Le récap', pillCls: INK_Y, count: '8 / 8', next: 'SAVE',
  css: `.fiche{margin-top:34px}.fiche td{height:100px}`,
  body: `  <h2 class="t-l">Le récap <span class="u-mark">à enregistrer.</span></h2>
  <table class="fiche">
    <tr><th>Fonction f(x)</th><th>Dérivée f′(x)</th></tr>
    <tr><td>k <small>(constante)</small></td><td>0</td></tr>
    <tr><td>x</td><td>1</td></tr>
    <tr class="hi"><td>xⁿ</td><td>n xⁿ⁻¹</td></tr>
    <tr><td>1 / x</td><td>−1 / x²</td></tr>
    <tr><td>√x</td><td>1 / (2√x)</td></tr>
    <tr class="hi"><td>eˣ</td><td>eˣ</td></tr>
  </table>`,
}));

/* ---------- Post 27 · L'escalier des unités (2 slides) ---------- */
const units = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'];
const stairs = units.map((u, i) => `<rect x="${i * 128}" y="${i * 58}" width="124" height="${420 - i * 58}" rx="14" fill="${u === 'm' ? '#FFC531' : '#FFFFFF'}" fill-opacity="${u === 'm' ? 1 : .14}"/><text x="${i * 128 + 62}" y="${i * 58 + 56}" text-anchor="middle" font-family="Bricolage Grotesque" font-weight="800" font-size="44" fill="${u === 'm' ? '#0A0F1F' : '#FFFFFF'}">${u}</text>`).join('');
out.push(page({
  nom: 'post-27-escalier-unites-1', titre: "Post 27 · L'escalier des unités (1/2)", bg: 'blue', pill: 'Méthode', count: '1 / 2', next: 'Le piège',
  css: `.st{margin-top:44px;display:block}.r{margin-top:34px;display:flex;gap:20px;flex-wrap:wrap}.r .sticker{font-size:34px}.ex3{margin-top:40px;font-size:38px;font-weight:600;color:#DCE4FF}.ex3 b{font-family:var(--font-display);font-weight:800;color:var(--white);font-size:46px}`,
  body: `  <h2 class="t-l">Convertir sans se tromper&nbsp;: <span class="hl">l’escalier.</span></h2>
  <svg class="st" width="900" height="420" viewBox="0 0 900 420" aria-hidden="true">${stairs}</svg>
  <div class="r"><span class="sticker y" style="--r:-2deg">On descend d’une marche&nbsp;: × 10</span><span class="sticker" style="--r:2deg">On monte&nbsp;: ÷ 10</span></div>
  <p class="ex3">Exemple&nbsp;: 3,5 km → 3 marches vers le bas → <b>3&nbsp;500&nbsp;m</b></p>`,
}));
out.push(page({
  nom: 'post-27-escalier-unites-2', titre: "Post 27 · L'escalier des unités (2/2)", bg: 'paper', pill: 'Le piège', pillCls: 'pill-blue', count: '2 / 2', next: 'SAVE',
  css: `.g{margin-top:36px;display:grid;gap:24px}.g .slab{display:flex;justify-content:space-between;align-items:center;gap:20px}.g .slab .big{font-size:56px;white-space:nowrap}.g .slab span.k{font-size:30px;font-weight:700}.tp{margin-top:34px;font-size:34px;line-height:1.38}`,
  body: `  <p class="kicker">Aires et volumes</p>
  <h2 class="t-l">1 m² = 100 cm²&nbsp;? <span class="c7">Raté.</span></h2>
  <div class="g">
    <div class="slab"><span class="k">Longueurs · × 10 par marche</span><span class="big">1 m = 100 cm</span></div>
    <div class="slab y"><span class="k">Aires (m²) · × 100 par marche</span><span class="big">1 m² = 10&nbsp;000 cm²</span></div>
    <div class="slab b"><span class="k">Volumes (m³) · × 1&nbsp;000</span><span class="big">1 m³ = 1&nbsp;000 L</span></div>
  </div>
  <p class="tp"><b>Pourquoi&nbsp;?</b> Un carré de 1 m de côté, c’est 100 cm sur 100 cm&nbsp;: 100 × 100 = 10&nbsp;000 petits carrés de 1 cm².</p>`,
}));

/* ---------- Post 28 · Le premier cours (4 slides) ---------- */
out.push(page({
  nom: 'post-28-premier-cours-1', titre: 'Post 28 · Le premier cours (1/4)', bg: 'yellow', pill: 'Comment ça marche', count: '1 / 4', next: 'Avant',
  deco: '<span class="plus" style="--s:160px; right:80px; top:880px"></span>',
  css: `.tl{margin-top:56px;display:flex;gap:18px}.tl span{font-family:var(--font-display);font-weight:800;font-size:36px;padding:18px 26px;border-radius:20px;background:#fff;color:var(--ink);border:4px solid var(--ink);box-shadow:6px 6px 0 var(--ink)}.tl span.on{background:var(--ink);color:var(--yellow)}`,
  body: `  <p class="kicker">Maths · Physique-chimie · 6<sup>e</sup> → Terminale</p>
  <h1 class="t-xxl">Le premier cours,<br><span class="hl">comment ça se passe&nbsp;?</span></h1>
  <div class="tl"><span class="on">Avant</span><span>Pendant</span><span>Après</span></div>`,
}));
const tl = [
  ['Avant', 'Un premier appel.', [['Dès votre appel ou votre message,', ' on parle de votre enfant&nbsp;: sa classe, ses notes, ce qui bloque.'], ['On fixe le jour et l’heure', ' qui vous arrangent, chez vous.'], ['Vous savez à quoi vous attendre&nbsp;:', ' pas de surprise, pas d’acompte.']], 'Pendant'],
  ['Pendant', '2 heures, chez vous.', [['On fait le point', '&nbsp;: où en est-il vraiment sur le chapitre en cours&nbsp;?'], ['On reprend ce qui coince,', ' avec des exercices faits ensemble.'], ['Il repart avec une méthode', ', pas seulement avec la correction.']], 'Après'],
  ['Après', 'Vous savez tout, en ligne.', [['Un compte rendu', ' de chaque séance&nbsp;: ce qui a été vu, ce qui est acquis.'], ['Les exercices à faire', ' avant la séance suivante.'], ['Les objectifs', ' pour le prochain contrôle.']], 'CTA'],
];
tl.forEach(([when, h, items, next], i) => {
  const last = next === 'CTA';
  out.push(page({
    nom: `post-28-premier-cours-${i + 2}`, titre: `Post 28 · Le premier cours (${i + 2}/4)`, bg: last ? 'yellow' : 'paper', pill: `Étape ${i + 1} / 3`, pillCls: last ? 'pill-ghost" style="background:var(--ink);color:var(--yellow);border:0' : 'pill-blue', count: `${i + 2} / 4`, next,
    css: `.bullets{margin-top:40px}.bullets li{background:var(--white);border:3px solid var(--ink);border-radius:24px;padding:24px 26px;box-shadow:8px 8px 0 var(--ink)}.price{margin-top:36px;background:var(--ink);color:var(--white)}`,
    body: `  <span class="when">${when}</span>
  <h2 class="t-l" style="margin-top:22px">${h}</h2>
  <ul class="bullets">${items.map(([b, t]) => `<li><span class="check"></span><span><b>${b}</b>${t}</span></li>`).join('')}</ul>
  ${last ? PRIX : ''}`,
  }));
});

console.log(out.length + ' gabarits écrits :\n' + out.join('\n'));
