// Petits outils communs aux vidéos animées sans voix (course, sketch).
const fs = require('fs'), path = require('path');
const N = '#0a0f1f', J = '#ffc531', RO = '#e5322d', BL = '#2f5bff';
const el = (x, y, h, { t = null, o = null, c = '', s = '', w = null } = {}) => `<div class="e ${c}" style="left:${x}px;top:${y}px;${w ? `width:${w}px;` : ''}${s}${t !== null || o !== null ? `;animation:${[t !== null && `in .35s ${t.toFixed(2)}s cubic-bezier(.2,.9,.3,1.3) both`, o !== null && `out .15s ${o.toFixed(2)}s forwards`].filter(Boolean)}` : ''}">${h}</div>`;
const page = (nom, { D, couv, fond, css, corps, sfx }) => {
  fs.writeFileSync(path.join(__dirname, `../videos/src/${nom}.html`), `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${nom}</title>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600..800&family=Inter:wght@500..800&display=swap" rel="stylesheet">
<style>*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;position:relative;background:${fond};color:${N};font:700 56px/1.2 Inter}
.e{position:absolute;white-space:nowrap}.logo{position:absolute;left:60px;top:150px;height:88px}svg{display:block;overflow:visible}
h1{position:absolute;left:60px;top:262px;width:960px;font:800 78px/1.06 'Bricolage Grotesque';letter-spacing:-.035em}
.p{background:#fff;border:6px solid ${N};border-radius:24px;box-shadow:9px 9px 0 ${N};padding:12px 28px 14px}.j{background:${J}}
.g{font:800 84px/1.1 'Bricolage Grotesque';letter-spacing:-.03em}.c{text-align:center}
@keyframes in{from{opacity:0;transform:translateY(34px) scale(.9)}}@keyframes out{to{opacity:0}}${css}</style></head>
<body data-duration="${D}" data-cover="${couv}" data-sfx='${JSON.stringify(sfx.map(([t, n = 'pop', g = .6, h = 1]) => [+t.toFixed(2), n, +g.toFixed(2), +h.toFixed(2)]))}'>${corps}</body></html>`);
  console.log(nom, D, 's');
};
module.exports = { N, J, RO, BL, el, page };
