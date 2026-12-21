// Refait dans le style « pop » les anciens posts sur fond sombre (posts 1, 9, 11, couvertures 12 à 14, fins 17 et 19).
// Utilisation : node marketing/outils/generer-serie-anciens.js
// Puis : node marketing/outils/exporter-visuels.js <nom>.
// Fonds : jaune, blanc, bleu ; corail réservé aux couvertures de question.

const { page: base, PRIX, OK, WA } = require('./gabarit-pop');
const page = (o) => base({ ...o, gen: 'generer-serie-anciens.js' });
const INK_Y = 'pill-ghost" style="background:var(--ink);color:var(--yellow);border:0';
const INK_W = 'pill-ghost" style="background:var(--ink);color:var(--white);border:0';

/* Styles partagés */
const QCM = `.qcm{margin-top:30px;display:grid;grid-template-columns:1fr 1fr;gap:20px 24px}.qcm .slab{padding:16px 26px;display:flex;align-items:center;gap:20px;font-family:var(--font-display);font-weight:800;font-size:44px;letter-spacing:-.015em;white-space:nowrap}.qcm i{font-style:normal;flex:none;width:60px;height:60px;border-radius:50%;background:var(--ink);color:var(--yellow);display:grid;place-items:center;font-size:38px}.ask{margin-top:30px;font-size:32px;font-weight:700;line-height:1.3}`;
const qcm = (opts) => `<div class="qcm">${opts.map((o, i) => `<div class="slab"><i>${'ABCD'[i]}</i>${o}</div>`).join('')}</div>`;
const ASK = `<p class="ask">A, B, C ou D&nbsp;? Répondez en commentaire.</p>`;

const out = [];

/* ---------- Post 1 · Présentation ---------- */
out.push(page({
  nom: 'post-1-presentation', titre: 'Post 1 · Présentation', bg: 'blue', pill: 'Paris &amp; Île-de-France', count: '', next: 'CTA',
  deco: '<span class="plus" style="--s:110px; right:90px; top:170px"></span>',
  css: `.lead{margin-top:28px;font-size:36px;line-height:1.36;color:#DCE4FF;font-weight:500}.lead b{color:var(--white)}.pts{margin-top:32px;display:grid;gap:14px;padding:26px 32px}.pts li{list-style:none;display:flex;align-items:center;gap:20px;font-size:32px;font-weight:600;line-height:1.25}.pts svg{flex:none;width:48px;height:48px;padding:9px;border-radius:50%;background:var(--yellow);color:var(--ink)}.price{margin-top:34px}`,
  body: `  <h1 class="t-xxl" style="font-size:104px">Les maths et la physique, enfin <span class="hl">sous contrôle.</span></h1>
  <p class="lead">Cours particuliers à domicile, du collège au lycée. <b>Et un suivi en ligne qui montre chaque progrès aux parents.</b></p>
  <ul class="slab pts">
    <li>${OK}<span>Maths et physique-chimie, de la 6<sup>e</sup> à la terminale</span></li>
    <li>${OK}<span>Un compte rendu après chaque séance</span></li>
    <li>${OK}<span>Objectif brevet, bac, ou reprendre confiance</span></li>
  </ul>
  ${PRIX}`,
}));

/* ---------- Post 9 · Sprint janvier ---------- */
out.push(page({
  nom: 'post-9-sprint-janvier', titre: 'Post 9 · Sprint janvier', bg: 'yellow', pill: 'Épreuves de janvier', pillCls: INK_Y, count: '', next: 'CTA',
  deco: '<span class="plus" style="--s:130px; right:80px; top:300px"></span>',
  css: `.lead{margin-top:30px;font-size:42px;line-height:1.32;font-weight:600}.lead b{font-weight:800}.facts{margin-top:40px;display:grid;grid-template-columns:repeat(3,1fr);gap:22px}.facts .slab{padding:26px 26px}.facts b{display:block;font-family:var(--font-display);font-weight:800;font-size:36px;letter-spacing:-.015em;line-height:1.1;margin-bottom:10px}.facts span{font-size:27px;line-height:1.32;font-weight:500;color:var(--muted)}.off{margin-top:40px;display:flex;align-items:center;gap:30px}.off .price{margin:0}.off p{font-size:32px;line-height:1.3;font-weight:700}`,
  body: `  <p class="kicker">Bac blanc · Brevet blanc · Devoir commun</p>
  <h1 class="t-xxl">Sprint <span class="hl">janvier.</span></h1>
  <p class="lead">3 séances de 2&nbsp;h à domicile, <b>dans les 3 semaines avant l’épreuve.</b></p>
  <div class="facts">
    <div class="slab"><b>Chapitres ciblés</b><span>Ceux de l’épreuve, en maths ou <span class="nowrap">physique-chimie</span></span></div>
    <div class="slab"><b>Un sujet complet</b><span>En conditions réelles, chronométré</span></div>
    <div class="slab"><b>Corrigé en ligne</b><span>Dans l’espace de suivi</span></div>
  </div>
  <div class="off">${PRIX}<p>Facturé en fin de mois, sans acompte.<br>Écrivez-moi avec la date de l’épreuve.</p></div>`,
}));

/* ---------- Post 11 · Épreuve anticipée de maths ---------- */
out.push(page({
  nom: 'post-11-epreuve-anticipee-maths', titre: 'Post 11 · Épreuve anticipée de maths', bg: 'paper', pill: 'Bac 2027', pillCls: 'pill-blue', count: '', next: 'CTA',
  deco: '<span class="plus" style="--s:110px; right:80px; top:250px"></span>',
  css: `.row{margin-top:32px;display:grid;grid-template-columns:1fr 1fr;gap:28px}.row .slab{padding:28px 32px}.lab{display:block;font-size:24px;font-weight:800;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);margin-bottom:10px}.date b{display:block;font-family:var(--font-display);font-weight:800;font-size:76px;line-height:1;letter-spacing:-.02em}.date span{display:block;margin-top:12px;font-size:30px;font-weight:700}.who b{display:block;font-family:var(--font-display);font-weight:800;font-size:40px;line-height:1.12;letter-spacing:-.015em}.who p{margin-top:12px;font-size:28px;line-height:1.35;color:var(--muted);font-weight:500}.prog{margin-top:34px}.chips{margin-top:12px;display:flex;gap:16px}.chips .sticker{font-size:34px;padding:14px 22px}.go{margin-top:36px;background:var(--blue);color:var(--white);border:4px solid var(--ink);border-radius:24px;box-shadow:12px 12px 0 var(--ink);padding:20px 30px;font-size:30px;line-height:1.3;font-weight:600}.go b{display:block;font-family:var(--font-display);font-size:40px;letter-spacing:-.015em}`,
  body: `  <p class="kicker">Élèves de première</p>
  <h1 class="t-xl" style="font-size:88px">Épreuve anticipée <span class="hl">de mathématiques.</span></h1>
  <div class="row">
    <div class="slab y date"><span class="lab">Date officielle</span><b>21 juin 2027</b><span>Lundi, de 8&nbsp;h à 10&nbsp;h</span></div>
    <div class="slab who"><span class="lab">Qui est concerné&nbsp;?</span><b>Tous les élèves de première.</b><p>Spécialité maths ou non, voies générale et technologique.</p></div>
  </div>
  <div class="prog"><span class="lab">Ce qui est évalué</span>
    <div class="chips"><span class="sticker y" style="--r:-2deg">Automatismes</span><span class="sticker" style="--r:2deg">Calcul</span><span class="sticker b" style="--r:-1deg">QCM</span><span class="sticker" style="--r:3deg">Problèmes</span></div>
  </div>
  <div class="go"><b>Ça se prépare dès maintenant.</b>Par WhatsApp ou par téléphone.</div>`,
}));

/* ---------- Post 12 · Énigme collège (couverture) ---------- */
out.push(page({
  nom: 'post-12-enigme-college-1', titre: 'Post 12 · Énigme collège (1/3)', bg: 'coral', pill: 'L’énigme de la semaine', pillCls: INK_W, count: '1 / 3', next: 'L’indice',
  css: QCM + `.qrow{margin-top:14px;display:flex;align-items:center;gap:30px}.qrow p{font-size:40px;line-height:1.3;font-weight:600}.qrow p b{font-weight:800}.qrow svg{flex:none;width:250px;height:250px}`,
  body: `  <p class="kicker">Maths · Collège</p>
  <h1 class="t-xl">Une corde fait le tour <span class="hl">de la Terre.</span></h1>
  <div class="qrow">
    <p>On l’allonge d’<b>1&nbsp;mètre</b>, puis on la soulève partout pareil. De combien&nbsp;?</p>
    <svg viewBox="0 0 320 320" aria-hidden="true"><circle cx="160" cy="160" r="112" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="7"/><path d="M110 92c26 6 34 30 20 44s-4 34 14 40M200 70c-10 24 6 36 26 40s22 30 10 48M96 210c22-6 40 6 44 26" fill="none" stroke="#16C79A" stroke-width="14" stroke-linecap="round"/><circle cx="160" cy="160" r="140" fill="none" stroke="#FFC531" stroke-width="9" stroke-dasharray="3 15" stroke-linecap="round"/><path d="M160 22v26M150 30l10-12 10 12M150 40l10 12 10-12" fill="none" stroke="#0A0F1F" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>
  </div>
  ${qcm(['1&nbsp;mm', '1&nbsp;cm', '16&nbsp;cm', '1&nbsp;m'])}
  ${ASK}`,
}));

/* ---------- Post 13 · Énigme lycée (couverture) ---------- */
const sheets = [0, 1, 2, 3, 4, 5].map((k) => `<rect x="${60 + k * 4}" y="${232 - k * 22}" width="120" height="16" rx="3" fill="${k % 2 ? '#FFFFFF' : '#E8EDFF'}" stroke="#0A0F1F" stroke-width="4"/>`).join('');
out.push(page({
  nom: 'post-13-enigme-lycee-1', titre: 'Post 13 · Énigme lycée (1/3)', bg: 'blue', pill: 'L’énigme de la semaine', pillCls: 'pill-yellow', count: '1 / 3', next: 'L’indice',
  css: QCM + `.qcm .slab{color:var(--ink)}.ask{color:var(--white)}.ill{margin-top:10px}.ill svg{display:block;width:88%;height:auto}`,
  body: `  <p class="kicker">Maths · Lycée</p>
  <h1 class="t-l">Une feuille de 0,1&nbsp;mm. Combien de pliages pour <span class="hl">atteindre la Lune&nbsp;?</span></h1>
  <div class="ill"><svg viewBox="0 0 900 270" aria-hidden="true">${sheets}<path d="M220 150 C420 40 600 40 760 120" fill="none" stroke="#FFC531" stroke-width="7" stroke-dasharray="4 18" stroke-linecap="round"/><path d="M742 96 L770 124 L734 134" fill="none" stroke="#FFC531" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="810" cy="160" r="70" fill="#E3E6F0" stroke="#0A0F1F" stroke-width="6"/><circle cx="788" cy="138" r="14" fill="#A9B1CC"/><circle cx="834" cy="186" r="18" fill="#A9B1CC"/><circle cx="826" cy="130" r="8" fill="#A9B1CC"/><text x="120" y="268" font-family="Bricolage Grotesque" font-weight="800" font-size="28" fill="#FFFFFF" text-anchor="middle">0,1 mm</text></svg></div>
  ${qcm(['42', '1&nbsp;000', '100&nbsp;000', '1 milliard'])}
  ${ASK}`,
}));

/* ---------- Post 14 · Énigme physique (couverture) ---------- */
const rays = Array.from({ length: 12 }, (_, k) => { const a = k * Math.PI / 6; return `<line x1="${130 + Math.cos(a) * 92}" y1="${110 + Math.sin(a) * 92}" x2="${130 + Math.cos(a) * 118}" y2="${110 + Math.sin(a) * 118}" stroke="#0A0F1F" stroke-width="8" stroke-linecap="round"/>`; }).join('');
out.push(page({
  nom: 'post-14-enigme-physique-1', titre: 'Post 14 · Énigme physique (1/3)', bg: 'yellow', pill: 'L’énigme de la semaine', pillCls: INK_Y, count: '1 / 3', next: 'L’indice',
  css: QCM + `.ill{margin-top:14px}.ill svg{display:block;width:86%;height:auto}`,
  body: `  <p class="kicker"><span class="nowrap">Physique-chimie</span> · Collège et lycée</p>
  <h1 class="t-l">Le Soleil s’éteint d’un coup. Il fait noir <span class="hl">au bout de combien de temps&nbsp;?</span></h1>
  <div class="ill"><svg viewBox="0 0 900 230" aria-hidden="true">${rays}<circle cx="130" cy="110" r="78" fill="#FF5B4A" stroke="#0A0F1F" stroke-width="7"/><path d="M270 110 H700" stroke="#0A0F1F" stroke-width="6" stroke-dasharray="4 16" stroke-linecap="round"/><path d="M682 92 L704 110 L682 128" fill="none" stroke="#0A0F1F" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="790" cy="110" r="62" fill="#2F5BFF" stroke="#0A0F1F" stroke-width="7"/><path d="M752 86c18 4 24 20 12 30s0 26 14 30M808 62c-6 18 6 28 22 30" fill="none" stroke="#16C79A" stroke-width="11" stroke-linecap="round"/><text x="485" y="80" font-family="Bricolage Grotesque" font-weight="800" font-size="34" fill="#0A0F1F" text-anchor="middle">la lumière voyage…</text></svg></div>
  ${qcm(['Tout de suite', '8 secondes', '8 minutes', '8 heures'])}
  ${ASK}`,
}));

/* ---------- Post 17 · 5 signes (dernière slide) ---------- */
out.push(page({
  nom: 'post-17-parents-signes-7', titre: 'Post 17 · 5 signes (7/7)', bg: 'blue', pill: 'Parents · 5 signes', pillCls: 'pill-yellow', count: '7 / 7', next: 'CTA',
  deco: '<span class="plus" style="--s:120px; right:80px; top:220px"></span>',
  css: `.st{margin-top:40px;display:grid;gap:20px}.st .slab{padding:24px 30px;display:flex;align-items:center;gap:24px;font-size:38px;line-height:1.25;font-weight:500}.st .slab b{font-weight:800}.st i{font-style:normal;flex:none;width:68px;height:68px;border-radius:50%;background:var(--yellow);border:4px solid var(--ink);display:grid;place-items:center;font-family:var(--font-display);font-weight:800;font-size:36px}.price{margin-top:44px}`,
  body: `  <p class="kicker">Le bon réflexe</p>
  <h2 class="t-xl">Reprendre <span class="hl">là où ça a décroché.</span></h2>
  <div class="st">
    <div class="slab"><i>1</i><span><b>Un prof à domicile</b>, séances de 2&nbsp;h</span></div>
    <div class="slab"><i>2</i><span>On reprend <b>la notion qui manque</b></span></div>
    <div class="slab"><i>3</i><span><b>Vous suivez tout en ligne</b></span></div>
  </div>
  ${PRIX}`,
}));

/* ---------- Post 19 · Le vrai prix (dernière slide) ---------- */
out.push(page({
  nom: 'post-19-vingt-cinq-euros-4', titre: 'Post 19 · Le vrai prix (4/4)', bg: 'yellow', pill: 'Le vrai prix', pillCls: INK_Y, count: '4 / 4', next: 'CTA',
  deco: '<span class="plus" style="--s:120px; right:80px; top:220px"></span>',
  css: `.big{margin-top:36px;padding:34px 40px}.big .mega{font-size:150px;line-height:1;white-space:nowrap}.big .mega small{font-size:.36em;letter-spacing:0}.big p{margin-top:12px;font-size:34px;font-weight:700}.big em{display:block;margin-top:6px;font-style:normal;font-size:28px;color:var(--muted);font-weight:600}.wa{margin-top:40px;display:flex;align-items:center;gap:26px;font-size:36px;line-height:1.3;font-weight:500}.wa svg{flex:none;width:96px;height:96px;padding:20px;border-radius:50%;background:#25D366;color:var(--white);border:4px solid var(--ink)}.wa b{display:block;font-weight:800}`,
  body: `  <p class="kicker">Deux enfants&nbsp;?</p>
  <h2 class="t-xl">Formule <span class="hl">fratrie.</span></h2>
  <div class="slab big"><p class="mega">35&nbsp;€ <small>de l’heure</small></p><p>pour les deux enfants, à domicile</p><em>après crédit d’impôt immédiat</em></div>
  <div class="wa">${WA}<span><b>Une question sur le prix&nbsp;?</b>Écrivez-moi sur WhatsApp, je vous réponds vite.</span></div>`,
}));

console.log(out.join('\n'));
