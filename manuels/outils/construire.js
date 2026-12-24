#!/usr/bin/env node
/*
 * Construit les manuels Stud+ à partir des fiches Markdown.
 *
 *   node manuels/outils/construire.js                 → tous les chapitres
 *   node manuels/outils/construire.js maths/1re-spe   → un dossier
 *
 * Pour chaque chapitre, produit dans manuels/pdf/<matière>/<niveau>/ :
 *   - <chapitre>.pdf           version élève (cours + exercices)
 *   - <chapitre>-corrige.pdf   version complète (avec tous les corrigés)
 *
 * Syntaxe des fiches : voir manuels/README.md.
 */
const fs = require('fs');
const path = require('path');
const { marked } = require('marked');
const katex = require('katex');
require('katex/contrib/mhchem'); // équations chimiques : $\ce{2 H2 + O2 -> 2 H2O}$

const RACINE = path.resolve(__dirname, '..');
const SORTIE = path.join(RACINE, 'pdf');
const BUILD = path.join(RACINE, '_build');
const KATEX = path.dirname(require.resolve('katex/dist/katex.min.css'));

const MATIERES = { maths: 'Mathématiques', 'physique-chimie': 'Physique-chimie' };
const BLOCS = {
  def: 'Définition', prop: 'Propriété', thm: 'Théorème', methode: 'Méthode',
  exemple: 'Exemple', attention: 'Attention', rappel: 'Rappel', astuce: 'Astuce', classe: 'En classe',
  formule: 'À retenir', histoire: 'Pour aller plus loin'
};

/* ---------- Mathématiques : rendu KaTeX avant Markdown ---------- */
const CHIFFRES = '₀₁₂₃₄₅₆₇₈₉';
function protegerMaths(src) {
  // Dans les figures, l’indice de (d₁) est écrit assez grand pour être lu.
  src = src.replace(/(<text[^>]*>)([^<]*?)([₀-₉]+)([^<]*)(<\/text>)/g, (m, o, a, i, r, f) => `${o}${a}<tspan dy="3" font-size="78%">${[...i].map(c => CHIFFRES.indexOf(c)).join('')}</tspan>${r ? `<tspan dy="-3">${r}</tspan>` : ''}${f}`);
  // Sous-questions « a. », « b. » : une vraie liste imbriquée.
  src = src.replace(/^(\d+)\. a\. /gm, '$1. - <b class="sl">a.</b> ').replace(/^   ([a-h])\. /gm, '   - <b class="sl">$1.</b> ');
  const maths = [];
  // « 16 h $- 2$ h » : le signe suivi d’une espace est une opération, il garde son espace des deux côtés.
  // Une formule courte (« AB = 4 ») ne se coupe pas en fin de ligne.
  const court = (html, tex, display) => !display && tex.length <= 24 ? html.replace('class="katex"', 'class="katex court"') : html;
  // Crochets d’intervalle et barres de valeur absolue : ce sont des délimiteurs, pas des opérations (« ]−∞ ; 1] », « |−4| »).
  const delim = t => { t = t.replace(/(\\(?:left|right))?([\[\]])((?:(?!\\right)[^\[\]])*?\\,;\\,(?:(?!\\right)[^\[\]])*?)([\[\]])/g, (m, l, a, c, b) => l ? m : `\\mathopen{${a}}${c}\\mathclose{${b}}`);
    const b = t.match(/(^|[^\\t])\|/g); if (!b || b.length % 2 || /\\(left|right)\s*\|/.test(t)) return t; let k = 0; return t.replace(/\|/g, () => k++ % 2 ? '\\rvert ' : '\\lvert '); };
  const garde = (tex, display) => { tex = delim(tex); maths.push(court(katex.renderToString(tex.trim().replace(/^([+-]) /, '{$1}\\: '), { displayMode: display, throwOnError: true, strict: 'ignore', output: 'html' }), tex, display)); return `⟦M${maths.length - 1}⟧`; };
  src = src.replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => garde(t, true));
  src = src.replace(/(^|[^\\$])\$([^\n$]+?)\$/g, (_, a, t) => a + garde(t, false));
  return { src, maths };
}
// Une formule longue se coupe après un signe =, jamais au milieu d'un produit ou d'une somme courte.
const BIN = /<span class="mbin">[^<]*<\/span><span class="mspace"[^>]*><\/span><\/span>$/;
const souder = m => {
  if (!m.startsWith('<span class="katex">')) return m;
  const t = m.split('<span class="base">'); if (t.length < 3) return m;
  const taille = x => x.replace(/<[^>]*>|\s/g, '').length, g = [[t[1]]];
  for (const b of t.slice(2)) { const d = g[g.length - 1]; if (BIN.test(d[d.length - 1]) && taille(d.join('') + b) <= 34) d.push(b); else g.push([b]); }
  const fin = '</span></span>', der = g[g.length - 1], z = der.length - 1;
  if (!der[z].endsWith(fin)) return m;
  der[z] = der[z].slice(0, -fin.length);
  return t[0] + g.map(d => { const h = d.map(b => '<span class="base">' + b).join(''); return d.length > 1 ? `<span class="nw">${h}</span>` : h; }).join('') + fin;
};
const restaurerMaths = (html, maths) => html.replace(/⟦M(\d+)⟧/g, (_, i) => souder(maths[+i]));
// « a-t-elle », « au-dessus » ne se coupent pas ; un mot ou un nombre très court ne reste pas seul sur la dernière ligne.
const INSECABLE = /[\p{L}’]+-(?:t-)?(?:ils?|elles?|on|ce|je|tu|nous|vous)(?![\p{L}-])|[Aa]u-dess\p{L}+/gu;
const finir = (html, maths) => html.split(/(<[^>]+>)/).map((x, i) => i % 2 ? x : x.replace(INSECABLE, m => `<span class="nw">${m}</span>`)).join('')
  .replace(/([\p{L}’]+) ⟦M(\d+)⟧([\u202F]?[.,;:!?)]*)(?=\s*(?:<\/(?:p|li)>|<br>))/gu, (tout, mot, i, p) =>
    maths[+i].includes('katex court') && maths[+i].replace(/<[^>]*>/g, '').length <= 6 ? `<span class="nw">${mot}\u00a0⟦M${i}⟧${p}</span>` : tout)
  .replace(/ ([\p{L}’]{1,4}[.!?])(?=\s*(?:<\/(?:p|li)>|<br>))/gu, '\u00a0$1');

// Deux fractions l'une sous l'autre se touchent parfois quand une ligne passe à la suivante : on écarte les lignes de ce paragraphe.
async function aerer(p, h) {
  await p.setViewportSize({ width: 680, height: 1000 }); await p.emulateMedia({ media: 'print' });
  const n = await p.evaluate(() => {
    const vus = new Set();
    for (const inter of document.body.classList.contains('bac') ? ['1.9', '2.2', '2.6', '3'] : ['2.6', '3', '3.4']) {
      const serre = new Set(), ks = [...document.querySelectorAll('.katex')].filter(k => !k.parentElement.closest('.katex'));
      const G = ks.map(k => [...k.querySelectorAll('.katex-html *')].filter(e => !e.children.length && e.textContent.trim()).map(e => e.getBoundingClientRect()).filter(r => r.width > 0));
      ks.forEach((k, i) => { const z = k.closest('li,p'); if (!z || !z.querySelector('.mfrac, .mtable') || k.closest('.katex-display')) return;
        for (let j = i + 1; j < Math.min(ks.length, i + 8); j++) { if (ks[j].closest('li,p') !== z) continue;
          for (const a of G[i]) for (const c of G[j]) if (a.left < c.right - 1 && c.left < a.right - 1 && Math.abs((a.top + a.bottom) / 2 - (c.top + c.bottom) / 2) > 8 && Math.max(c.top - a.bottom, a.top - c.bottom) < 0.5) serre.add(z); } });
      if (!serre.size) break;
      for (const z of serre) { z.style.setProperty('line-height', inter, 'important'); vus.add(z); }
    }
    // Deux questions qui se suivent, avec des formules hautes (intégrales, crochets) : on écarte la seconde.
    for (let tour = 0; tour < 10; tour++) {
      const ks = [...document.querySelectorAll('.katex')].filter(k => !k.parentElement.closest('.katex')), pousse = new Set();
      const G = ks.map(k => [...k.querySelectorAll('.katex-html *')].filter(e => !e.children.length && e.textContent.trim()).map(e => e.getBoundingClientRect()).filter(r => r.width > 0));
      for (let i = 0; i < ks.length; i++) for (let j = i + 1; j < Math.min(ks.length, i + 8); j++) {
        const z = ks[j].closest('li'); if (!z || z === ks[i].closest('li') || z.contains(ks[i])) continue;
        for (const a of G[i]) for (const c of G[j]) if (a.left < c.right - 1 && c.left < a.right - 1 && Math.abs((a.top + a.bottom) / 2 - (c.top + c.bottom) / 2) > 8 && Math.max(c.top - a.bottom, a.top - c.bottom) < (ks[j].querySelector('.op-symbol.large-op, .mtable') && ks[i].querySelector('.op-symbol.large-op, .mtable') ? 6 : 0.5)) pousse.add(z);
      }
      if (!pousse.size) break;
      for (const z of pousse) { z.style.setProperty('margin-top', (parseFloat(z.style.marginTop || 0) + 7) + 'px', 'important'); vus.add(z); }
    }
    return vus.size;
  });
  if (n) fs.writeFileSync(h, await p.content());
}

/* ---------- Lecture d'une fiche ---------- */
function lireFiche(fichier) {
  const brut = fs.readFileSync(fichier, 'utf8').replace(/([A-Za-zΩ])·(?=[A-Za-z]+⁻)/g, '$1\u2060·\u2060');
  const m = brut.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) throw new Error(`${fichier} : en-tête --- manquant`);
  const meta = Object.fromEntries(m[1].split('\n').filter(Boolean).map(l => { const i = l.indexOf(':'); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; }));
  return { meta, corps: brut.slice(m[0].length) };
}

/* ---------- Transformation ---------- */
// Espaces insécables de la typographie française et ponctuation collée aux formules
const typo = src => src.split(/(```[\s\S]*?```|`[^`\n]*`)/).map((m, i) => i % 2 ? m : m.replace(/ ([:;?!»])/g, '\u202F$1').replace(/« /g, '«\u202F')).join('');
const coller = html => html.replace(/(⟦M\d+⟧)([.,;:!?)\u202F]*[.,;:!?)]+)/g, '<span class="nw">$1$2</span>');
// L'unité (ou le « e » de 14e) reste sur la même ligne que le nombre : on la place dans le dernier morceau insécable de la formule.
const UNITE = /⟦M(\d+)⟧(e|[ \u00a0](?:[kcdm]?m[²³]?(?:\/[hs])?|[km]?g(?:\/\S*?[a-zL³])?|[mcd]?L(?:\/\S*?[a-z³])?|h|min|s|€|%|°C|kWh?|t|[mkM]?[VAWJN]|[kM]?Hz|h?Pa|bar|k?Ω|kcal|[mµ]g(?:\/\S*?[a-zL³])?|ms|dB|ppm|al|ua|[mµn]?mol|[nµ]m|[kMGT]?eV|dioptries|tonnes?|hectares?|fois|millions?|milliards?|cm⁻¹|(?:[kmµnc]?(?:mol|g|L|m|J|N|V|W|C|s|K))(?:\u2060?·\u2060?[a-zA-Zµ]+(?:⁻?[¹²³])?)+))(?![\p{L}\p{N}’'\/·⁻\u2060])([\u202F]?[.,;:!?)]*)/gu;
const FIN = '</span></span></span>';
// Une parenthèse ou un guillemet ouvrant ne reste pas seul en fin de ligne devant une formule courte.
const ouvrir = (html, maths) => html.replace(/(\(|«[\u202F\u00A0]?)((?:<span class="nw">)?)⟦M(\d+)⟧/g, (tout, o, nw, i) =>
  !maths[+i].includes('katex court') ? tout : nw ? `${nw}${o}⟦M${i}⟧` : `<span class="nw">${o}⟦M${i}⟧</span>`);
const collerUnite = (html, maths) => html.replace(UNITE, (tout, i, u, p) => {
  if (!maths[+i].match(/^<span class="katex( court)?">/) || !maths[+i].endsWith(FIN)) return tout;
  maths.push(maths[+i].slice(0, -FIN.length) + `<span class="unite">${u.replace(' ', '\u00a0')}${p}</span>` + FIN); return `⟦M${maths.length - 1}⟧`;
});
function rendre(md, enLigne = false) {
  const p = protegerMaths(md); const src = typo(p.src), maths = p.maths;
  const brutHtml = enLigne ? marked.parseInline(src) : marked.parse(src, { mangle: false, headerIds: false, breaks: true });
  // Les textes des figures ne sont jamais découpés : une balise ajoutée dans un <svg> le casse.
  const figs = []; const html = brutHtml.replace(/<svg[\s\S]*?<\/svg>/g, f => `<i data-fig="${figs.push(f) - 1}"></i>`);
  // Une ligne écrite = une ligne imprimée, sauf autour des formules centrées (déjà seules sur leur ligne).
  const centree = i => maths[+i].startsWith('<span class="katex-display');
  const net = html.replace(/<br>\s*⟦M(\d+)⟧/g, (m, i) => centree(i) ? `⟦M${i}⟧` : m).replace(/⟦M(\d+)⟧\s*<br>/g, (m, i) => centree(i) ? `⟦M${i}⟧` : m);
  const fini = ouvrir(coller(finir(collerUnite(net, maths), maths)), maths);
  return restaurerMaths(fini.replace(/<i data-fig="(\d+)"><\/i>/g, (m, i) => figs[+i]), maths);
}

function construireChapitre(fichier) {
  const { meta, corps } = lireFiche(fichier);
  let n = 0;
  const corriges = [];
  let section = '';
  // Sujets de brevet : la partie 1 porte la lettre A, les exercices de la partie 2 gardent leur numéro officiel.
  const sujet = meta.type === 'sujet', badge = k => sujet && !meta.epreuve ? (k === 1 ? 'A' : k - 1) : k;

  // Découpe en lignes pour gérer les blocs ::: et la numérotation des exercices
  const lignes = corps.split('\n');
  const morceaux = [];
  let tampon = [];
  const vider = () => { if (tampon.length) { morceaux.push({ type: 'md', txt: tampon.join('\n') }); tampon = []; } };

  for (let i = 0; i < lignes.length; i++) {
    const l = lignes[i];
    const ouverture = l.match(/^:::\s*(\w+)\s*(.*)$/);
    if (ouverture) {
      vider();
      const [, type, titre] = ouverture;
      const contenu = [];
      i++;
      while (i < lignes.length && !/^:::\s*$/.test(lignes[i])) contenu.push(lignes[i++]);
      if (i >= lignes.length) throw new Error(`${fichier} : bloc ::: ${type} non fermé`);
      if (type === 'corrige') {
        if (!n) throw new Error(`${fichier} : corrigé sans exercice`);
        corriges.push({ n, section, html: rendre(contenu.join('\n')) });
      } else {
        if (!BLOCS[type]) throw new Error(`${fichier} : bloc inconnu « ${type} »`);
        morceaux.push({ type: 'bloc', cls: type, titre: BLOCS[type] + (titre ? ' · ' + rendre(titre, true) : ''), html: rendre(contenu.join('\n')) });
      }
      continue;
    }
    const h3 = l.match(sujet ? /^## (.*)$/ : /^### (.*)$/);
    if (h3) section = h3[1];
    if (/^#{2,3} /.test(l)) { vider(); morceaux.push({ type: 'md', txt: l }); continue; }
    const ex = l.match(/^#### Exercice\s*(.*)$/);
    if (ex) {
      vider();
      n++;
      const tags = [];
      let titre = ex[1].replace(/(?:^|\s)\{([A-ZÉÈÀ][^{}$]*|\d[\d,]* points?)\}/g, (_, t) => { tags.push(t); return ''; }).trim();
      titre = titre ? rendre(titre, true) : '';
      morceaux.push({ type: 'ex', n, titre, tags });
      continue;
    }
    tampon.push(l);
  }
  vider();

  const nbSans = n - corriges.length;
  if (nbSans) {
    const avec = new Set(corriges.map(c => c.n));
    const manquants = [...Array(n).keys()].map(k => k + 1).filter(k => !avec.has(k));
    throw new Error(`${fichier} : ${nbSans} exercice(s) sans corrigé (n° ${manquants.join(', ')})`);
  }

  // Assemble en HTML, en ouvrant une <div class="ex"> par exercice
  let html = '';
  let ouvert = false;
  for (const m of morceaux) {
    if (m.type === 'ex') {
      if (ouvert) html += '</div>';
      const tags = m.tags.map(t => `<span class="tag">${t}</span>`).join('');
      html += `<div class="ex" id="ex${m.n}"><p class="ex-t"><b>${badge(m.n)}</b>${m.titre ? `<span>${m.titre}</span>` : ''}${tags}</p>`;
      ouvert = true;
    } else {
      let morceau = m.type === 'md' ? rendre(m.txt) : `<aside class="bloc ${m.cls}"><p class="bloc-t">${m.titre}</p>${m.html}</aside>`;
      if (/^(prop|thm|formule)$/.test(m.cls || '')) morceau = `<div class="ombre">${morceau}</div>`;
      if (ouvert && /^\s*<h[23]/.test(morceau)) { html += '</div>'; ouvert = false; }
      html += morceau;
    }
  }
  if (ouvert) html += '</div>';

  let htmlCorr = '';
  let sec = '';
  for (const c of corriges) {
    if (c.section !== sec) { sec = c.section; htmlCorr += `<h3>${sec}</h3>`; }
    htmlCorr += `<div class="cor"><p class="ex-t"><b>${badge(c.n)}</b></p>${c.html}</div>`;
  }
  return { meta, html, htmlCorr, nbEx: n };
}

/* ---------- Page ---------- */
function css() {
  let k = fs.readFileSync(path.join(KATEX, 'katex.min.css'), 'utf8');
  k = k.replace(/url\(fonts\/([^)]+\.woff2)\)/g, (_, f) => `url(data:font/woff2;base64,${fs.readFileSync(path.join(KATEX, 'fonts', f)).toString('base64')})`)
       .replace(/,url\(fonts\/[^)]+\.(woff|ttf)\) format\("(woff|truetype)"\)/g, '');
  const police = f => fs.readFileSync(path.join(RACINE, '..', 'site', 'fonts', f)).toString('base64');
  return k + `
@font-face{font-family:Bricolage;font-weight:200 800;src:url(data:font/woff2;base64,${police('bricolage-latin.woff2')}) format('woff2')}
@font-face{font-family:Inter;font-weight:100 900;src:url(data:font/woff2;base64,${police('inter-latin.woff2')}) format('woff2')}
` + fs.readFileSync(path.join(__dirname, 'manuel.css'), 'utf8');
}

function page({ meta, html, htmlCorr, nbEx }, avecCorriges, feuille) {
  const matiere = MATIERES[meta.matiere] || meta.matiere;
  return `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8">
<title>${meta.titre} · ${meta.niveau} · Stud+</title>
<style>${feuille}</style></head><body class="${meta.matiere} ${meta.type || ''}${meta.epreuve ? ' ' + meta.epreuve : ''}">
<header class="couv">
  <p class="marque">stud<span>+</span></p>
  <p class="niv">${matiere} · ${meta.niveau}</p>
  <h1><small>${meta.type === 'sujet' ? 'Sujet ' + meta.numero : meta.type === 'guide' ? 'Avant de commencer' : 'Chapitre ' + meta.numero}</small>${meta.titre}</h1>
  ${meta.objectifs ? `<ul class="obj">${meta.objectifs.split('|').map(o => `<li>${o.trim()}</li>`).join('')}</ul>` : ''}
  <p class="compte">${meta.type === 'guide' ? meta.compte : meta.compte ? meta.compte + (avecCorriges ? ' · corrigé complet' : '') : meta.epreuve === 'bac' ? `4 heures · 20 points · ${nbEx} exercices · calculatrice autorisée${avecCorriges ? ' · corrigé complet' : ''}` : meta.type === 'sujet' ? `2 heures · 20 points · ${nbEx - 1} exercices et une partie d’automatismes${avecCorriges ? ' · corrigé complet' : ''}` : `${nbEx} exercices${avecCorriges ? ', tous corrigés' : ''}`}</p>
</header>
<main>${html}</main>
${avecCorriges && htmlCorr ? `<section class="corriges"><h2>Corrigés<small>${meta.type === 'sujet' ? 'Sujet' : 'Chapitre'} ${meta.numero} : ${meta.titre}</small></h2>${htmlCorr}</section>` : ''}
</body></html>`;
}

/* ---------- Programme ---------- */
async function main() {
  const filtre = process.argv[2] || '';
  const fiches = [];
  for (const mat of Object.keys(MATIERES)) {
    const dir = path.join(RACINE, mat);
    if (!fs.existsSync(dir)) continue;
    for (const niv of fs.readdirSync(dir).sort()) {
      const d = path.join(dir, niv);
      if (!fs.statSync(d).isDirectory()) continue;
      for (const f of fs.readdirSync(d).filter(f => f.endsWith('.md')).sort()) {
        const rel = `${mat}/${niv}/${f}`;
        if (rel.includes(filtre)) fiches.push(rel);
      }
    }
  }
  if (!fiches.length) { console.log('Aucune fiche.'); return; }
  const feuille = css();
  const { chromium } = require('playwright');
  const nav = await chromium.launch();
  const p = await nav.newPage();
  let total = 0;
  for (const rel of fiches) {
    const ch = construireChapitre(path.join(RACINE, rel));
    total += ch.nbEx;
    const base = rel.replace(/\.md$/, '');
    for (const [suffixe, corr] of [['', false], ['-corrige', true]]) {
      const h = path.join(BUILD, base + suffixe + '.html');
      fs.mkdirSync(path.dirname(h), { recursive: true });
      fs.writeFileSync(h, page(ch, corr, feuille).replace(/href="fig:/g, `href="file://${path.join(RACINE, path.dirname(rel))}/fig/`)
        .replace(/<p><strong>((?:(?!<\/?strong|<\/p>).)*)<\/strong>(\s*:)?<\/p>/g, rel.includes('physique-chimie/tle-annales') ? (m, a, b) => `<p class="sst"><strong>${a}</strong>${b || ''}</p>` : '$&'));
      const pdf = path.join(SORTIE, base + suffixe + '.pdf');
      fs.mkdirSync(path.dirname(pdf), { recursive: true });
      await p.goto('file://' + h);
      await p.evaluate(() => document.fonts.ready);
      await aerer(p, h);
      await p.pdf({ path: pdf, format: 'A4', printBackground: true, margin: { top: '16mm', bottom: '18mm', left: '15mm', right: '15mm' },
        displayHeaderFooter: true, headerTemplate: '<span></span>',
        footerTemplate: `<div style="width:100%;font:9px Helvetica,Arial;color:#6B7290;padding:0 15mm;display:flex;justify-content:space-between"><span>Stud+ · ${ch.meta.niveau} · ${ch.meta.titre.replace(/</g, '&lt;')}</span><span>07 82 92 38 89 · studplus.fr</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>` });
    }
    console.log(`✓ ${rel} : ${ch.nbEx} exercices`);
  }
  await nav.close();
  console.log(`${fiches.length} chapitre(s), ${total} exercices.`);
}
main().catch(e => { console.error('✗ ' + e.message); process.exit(1); });
