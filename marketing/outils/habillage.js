// Habillage Stud+ validé par Hamza (bannière du 23 décembre 2026) : jaune, noir, blanc,
// grand logo, signes de maths et de physique ton sur ton, tous différents et de tailles variées.
// Appliqué par exporter-visuels.js à chaque page, juste avant la capture.
const p = (d) => `<path d="${d}"/>`;
const SIGNES = {
  fois: p('M20 20 80 80M80 20 20 80'),
  egal: p('M15 34H85M15 66H85'),
  pi: p('M12 24H88M34 24V80M66 24V70Q66 82 80 80'),
  racine: p('M8 54 24 50 42 84 62 14H98'),
  divise: p('M12 50H88') + '<circle cx="50" cy="20" r="5"/><circle cx="50" cy="20" r="2"/><circle cx="50" cy="80" r="5"/><circle cx="50" cy="80" r="2"/>',
  equerre: p('M12 88V12L88 88zM32 68V56L44 68z'),
  rapporteur: p('M2 74a48 48 0 0 1 96 0zM50 26v12M20 42l8 7M80 42l-8 7'),
  regle: p('M2 34H98V66H2zM18 34v14M34 34v9M50 34v14M66 34v9M82 34v14'),
  fiole: p('M38 8h24M42 8v28L18 84q-4 10 8 10h48q12 0 8-10L58 36V8M30 64h40'),
  atome: '<ellipse cx="50" cy="50" rx="46" ry="17"/><ellipse cx="50" cy="50" rx="46" ry="17" transform="rotate(60 50 50)"/><ellipse cx="50" cy="50" rx="46" ry="17" transform="rotate(120 50 50)"/><circle cx="50" cy="50" r="4"/>',
  eclair: p('M58 6 22 56H48L40 94 78 42H52z'),
  plus: p('M50 14V86M14 50H86'),
};
const MATHS = ['racine', 'rapporteur', 'pi', 'fois', 'equerre', 'divise', 'regle', 'egal', 'plus'];
const PHYSIQUE = ['fiole', 'atome', 'eclair', 'fois', 'regle', 'egal', 'divise', 'plus'];
const MIXTE = ['fiole', 'racine', 'rapporteur', 'atome', 'pi', 'equerre', 'divise', 'fois', 'eclair'];

const CSS = `
.canvas{--blue:#0A0F1F;--blue-700:#0A0F1F;--blue-soft:#FFF1CC;--blue-300:#FFC531;--shadow-lift:0 1px 2px rgba(10,15,31,.05),0 12px 32px -8px rgba(10,15,31,.16);--muted-dark:#C9CEDF}
.canvas::before,.canvas::after{display:none!important}
.canvas.bg-yellow{background:#FFC531!important;color:#0A0F1F}
.canvas.bg-paper{background:#fff!important;color:#0A0F1F}
.plus{display:none!important}
.head img{height:122px!important;margin:-18px 0 -18px -8px!important}
.signes{position:absolute;inset:0;z-index:0;pointer-events:none}
*:has(>.hl),*:has(>.marque),*:has(>.u-mark),.canvas h1{isolation:isolate}
.canvas .u-mark,.canvas .hl,.canvas h1 span:not(.nowrap):not(.hl):not(.k),.canvas .marque{padding:0!important;margin:0!important;color:#0A0F1F!important;position:relative;z-index:-1;background:none!important;border-image:linear-gradient(transparent 4%,var(--mk) 4%,var(--mk) 92%,transparent 92%) fill 0/0/0 .14em 0 .1em;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.canvas.bg-yellow{--mk:#fff}.canvas.bg-paper{--mk:#FFC531}
.canvas .hl .nowrap,.canvas .nowrap .hl{background-size:auto}
.canvas .kicker,.canvas .eyebrow{color:#0A0F1F!important;opacity:.72}
.canvas.bg-yellow .price{background:#0A0F1F!important;color:#fff!important}
.canvas.bg-yellow .price b,.canvas.bg-yellow .price .per{color:#FFC531!important}
.canvas .swipe,.canvas .save{background:#0A0F1F!important;color:#fff!important}
.canvas .pill{background:#0A0F1F!important;color:#FFC531!important;border:0!important}
.canvas .exp{font:inherit;font-size:.58em;line-height:0;letter-spacing:0;color:inherit}.canvas sup.exp{vertical-align:.68em}.canvas sub.exp{vertical-align:-.3em}
.canvas .lvl{background:#fff}
.canvas .verdict{color:#D93A2B!important;background:#fff}.canvas .verdict.yes{color:#0B7A5C!important}
`;

// Dans la page : change les fonds, corrige les textes devenus illisibles, pose les signes dans les vides.
function dansLaPage({ SIGNES, listes, CSS, graine, fond }) {
  const st = document.createElement('style'); st.textContent = CSS; document.body.appendChild(st);
  const c = document.querySelector('.canvas');
  const EX = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁺': '+', '⁻': '−', 'ⁿ': 'n', 'ˣ': 'x' }, IN = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', 'ₙ': 'n' };
  const w = document.createTreeWalker(c, NodeFilter.SHOW_TEXT), T = [];
  while (w.nextNode()) if (/[⁰¹²³⁴-⁹⁺⁻ⁿˣ₀-₄ₙ]/.test(w.currentNode.data) && !w.currentNode.parentElement.closest('svg,sup,sub')) T.push(w.currentNode);
  for (const n of T) {
    const s = document.createElement('span'); s.className = 'k'; s.style.cssText = 'all:unset;display:inline';
    for (const m of n.data.split(/([⁰¹²³⁴-⁹⁺⁻ⁿˣ]+|[₀-₄ₙ]+)/)) {
      const t = EX[m[0]] ? 'sup' : IN[m[0]] ? 'sub' : 0;
      if (t) { const e = document.createElement(t); e.className = 'exp'; e.textContent = [...m].map((x) => EX[x] || IN[x]).join(''); s.append(e); } else if (m) s.append(m);
    }
    if (/flex|grid/.test(getComputedStyle(n.parentElement).display)) n.replaceWith(s); else n.replaceWith(...s.childNodes);
  }
  c.classList.remove('bg-blue', 'bg-coral', 'bg-dark', 'bg-yellow', 'bg-paper');
  c.classList.add('bg-' + fond);
  const logo = c.querySelector('.head img');
  if (logo) logo.src = '../../../brand/' + (fond === 'yellow' ? 'logo-stud-plus-sur-jaune.svg' : 'logo-stud-plus.svg');
  // Contraste
  const rgba = (s) => { const m = s.match(/[\d.]+/g).map(Number); return m.length < 4 ? [...m, 1] : m; };
  const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
  const fondDe = (e) => { let pile = []; for (; e; e = e.parentElement) { const s = getComputedStyle(e); if (s.backgroundColor && !/rgba\(.*, 0\)/.test(s.backgroundColor)) { const k = rgba(s.backgroundColor); pile.push(k); if (k[3] === 1) break; } } let r = pile.pop() || [255, 255, 255]; while (pile.length) { const k = pile.pop(); r = [0, 1, 2].map((i) => k[i] * k[3] + r[i] * (1 - k[3])); } return r; };
  const ctr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };
  let corr = 0;
  // Bleu des schémas : plus doux que le bleu vif
  const doux = (x) => x.replace(/#2F5BFF/gi, '#2B4A9E').replace(/#2449D8/gi, '#2B4A9E').replace(/#E8EDFF/gi, '#FFF1CC');
  for (const v of c.querySelectorAll('.inner svg')) if (/#2F5BFF|#2449D8|#E8EDFF/i.test(v.innerHTML)) v.innerHTML = doux(v.innerHTML);
  // Pastilles devenues invisibles sur le jaune : on les passe en blanc
  if (fond === 'yellow') for (const e of c.querySelectorAll('.inner *')) {
    if (e.closest('svg') || e.closest('.slab,.card,.box,.sticker,table,.phone')) continue;
    const s = getComputedStyle(e); if (/rgba\(.*, 0\)/.test(s.backgroundColor)) continue;
    const k = fondDe(e), d = Math.abs(k[0] - 255) + Math.abs(k[1] - 197) + Math.abs(k[2] - 49);
    if (d < 110 && fondDe(e.parentElement).join() === [255, 197, 49, 1].join() || (d < 110 && rgba(s.backgroundColor)[3] < 1)) { e.style.setProperty('background', '#fff', 'important'); e.style.setProperty('color', '#0A0F1F', 'important'); }
  }
  for (const e of c.querySelectorAll('.inner *')) {
    if (e.closest('svg') && e.tagName !== 'svg') continue;
    const txt = e.tagName === 'svg' ? /currentColor/.test(e.outerHTML) : [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (!txt || e.closest('.verdict')) continue;
    const bg = fondDe(e), k = rgba(getComputedStyle(e).color);
    if (ctr(k, bg) < 4.2) { e.style.setProperty('color', lum(bg) > .3 ? '#0A0F1F' : '#fff', 'important'); corr++; }
  }
  // Signes : tirage déterministe, jamais sur un contenu
  let g = graine; const al = () => { g = (g * 1103515245 + 12345) % 2147483648; return g / 2147483648; };
  const W = c.clientWidth, H = c.clientHeight, occ = [];
  for (const e of c.querySelectorAll('.inner *')) {
    const s = getComputedStyle(e);
    const plein = e.tagName === 'IMG' || e.tagName === 'svg' || e.tagName === 'TABLE' || !/rgba\(.*, 0\)/.test(s.backgroundColor) || s.borderTopWidth !== '0px' || s.boxShadow !== 'none';
    const o = c.getBoundingClientRect();
    if (plein) { const r = e.getBoundingClientRect(); if (r.width) occ.push([r.left - o.left, r.top - o.top, r.right - o.left, r.bottom - o.top]); }
    for (const n of e.childNodes) if (n.nodeType === 3 && n.textContent.trim()) { const R = document.createRange(); R.selectNodeContents(n); for (const r of R.getClientRects()) occ.push([r.left - o.left, r.top - o.top, r.right - o.left, r.bottom - o.top]); }
  }
  const t = document.title.toLowerCase() + ' ' + c.innerText.toLowerCase().slice(0, 500);
  const phy = /physique|chimie|\bph\b|masse|poids|plume|soleil|énergie|vitesse/.test(t), mat = /maths|pythagore|thal|calcul|dérivé|\(x|pourcent|dé\b|probab|unités/.test(t);
  const ordre = [...(phy && !mat ? listes.PHYSIQUE : mat && !phy ? listes.MATHS : listes.MIXTE)].sort(() => al() - .5);
  let out = '', poses = 0; const tailles = [330, 240, 185, 140, 115, 95, 150, 80], M = 44;
  for (const nom of ordre) {
    if (poses >= 5) break;
    let ok = null;
    for (const T of tailles.slice(Math.min(poses, 5))) {
      for (let i = 0; i < 260 && !ok; i++) {
        const x = -T * .22 + al() * (W - T * .56), y = -T * .12 + al() * (H - T * .76);
        const b = [x - M, y - M, x + T + M, y + T + M];
        if (!occ.some((r) => r[0] < b[2] && r[2] > b[0] && r[1] < b[3] && r[3] > b[1])) ok = [x, y, T];
      }
      if (ok) break;
    }
    if (!ok) continue;
    const [x, y, T] = ok; const m = 130; occ.push([x - m, y - m, x + T + m, y + T + m]); poses++;
    out += `<g transform="translate(${x + T / 2} ${y + T / 2}) rotate(${Math.round(al() * 32 - 16)}) scale(${T / 100}) translate(-50 -50)" stroke-width="${T > 200 ? 8 : T > 130 ? 10 : 12}">${SIGNES[nom]}</g>`;
  }
  c.insertAdjacentHTML('afterbegin', `<svg class="signes" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" fill="none" stroke="${fond === 'yellow' ? '#F2B21C' : '#FFE9B0'}" stroke-linecap="round" stroke-linejoin="round">${out}</svg>`);
  // Contrôles : texte coupé ou logo qui touche l'étiquette
  const pb = [];
  const inn = c.querySelector('.inner').getBoundingClientRect(), cr = c.getBoundingClientRect();
  for (const e of c.querySelectorAll('.inner *')) { const r = e.getBoundingClientRect(); if (r.width && !e.closest('svg') && (r.right > cr.right - 30 || r.left < cr.left + 30 || r.bottom > cr.bottom - 30)) { pb.push('déborde : ' + (e.className || e.tagName)); break; } }
  if (logo) { const a = logo.getBoundingClientRect(); for (const e of c.querySelectorAll('.head .pill,.head .lvl')) if (e.getBoundingClientRect().left < a.right + 8) pb.push('étiquette sur le logo'); }
  const gr = c.querySelector('.grow'); if (gr && gr.scrollHeight > gr.clientHeight + 2) pb.push('contenu trop haut de ' + (gr.scrollHeight - gr.clientHeight));
  return { corr, poses, pb };
}

// Fond : une couverture sur deux en jaune, les pages intérieures en blanc, la dernière en jaune.
function fondPour(nom, classe) {
  const m = nom.match(/^post-(\d+)-.*?(?:-(\d))?$/);
  if (/bg-paper/.test(classe)) return 'paper';
  if (m && /bg-coral/.test(classe)) return 'paper';
  return 'yellow';
}
async function habiller(page, nom, fondImpose) {
  const classe = await page.evaluate(() => document.querySelector('.canvas').className);
  const graine = [...nom].reduce((a, x) => (a * 31 + x.charCodeAt(0)) % 2147483647, 7);
  const r = await page.evaluate(dansLaPage, { SIGNES, listes: { MATHS, PHYSIQUE, MIXTE }, CSS, graine, fond: fondImpose || fondPour(nom, classe) });
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(80);
  return r;
}
// Exposants et indices : les caractères ⁰¹²… viennent de polices différentes selon le chiffre (taille et hauteur inégales).
// On les remplace par de vrais <sup>/<sub>, dessinés dans la police du texte. Ni scripts, ni styles, ni titre, ni SVG.
const HAUT = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿˣᵘᵃ', HAUT_ = '0123456789+−nxua', BAS = '₀₁₂₃₄₅₆₇₈₉ₙ', BAS_ = '0123456789n';
const expo = (t) => t.replace(new RegExp(`[${HAUT}]+`, 'g'), (m) => `<sup>${[...m].map((c) => HAUT_[HAUT.indexOf(c)]).join('')}</sup>`)
  .replace(new RegExp(`[${BAS}]+`, 'g'), (m) => `<sub>${[...m].map((c) => BAS_[BAS.indexOf(c)]).join('')}</sub>`);
const exposants = (h) => h.split(/(<(script|style|title|svg)\b[\s\S]*?<\/\2>)/).map((x, i) => (i % 3 === 2 ? '' : i % 3 ? x : x.split(/(<[a-z!\/][^>]*>)/i).map((y, k) => (k % 2 ? y : expo(y))).join(''))).join('');
module.exports = { exposants, habiller, SIGNES, MATHS, PHYSIQUE, MIXTE };
