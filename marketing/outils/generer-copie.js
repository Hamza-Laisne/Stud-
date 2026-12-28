// Vidéo « copie corrigée » : une copie d'élève (fictive) plein écran, un stylo rouge la corrige en direct.
// node marketing/outils/generer-copie.js, puis CRF=23 node marketing/outils/exporter-videos.js copie-
const fs = require('fs'), path = require('path');
const T = JSON.parse(fs.readFileSync(path.join(__dirname, 'copie-reperes.json'), 'utf8')); // instants des mots de la voix
const D = T.duree;
const stylo = [...T.ecrits.map(([, t, d]) => [t, d])];
const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Copie corrigée</title>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600..800&family=Caveat:wght@700&family=Patrick+Hand&family=Inter:wght@500..700&display=swap" rel="stylesheet">
<style>*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;position:relative;background:#fdfcf7}
.page{position:absolute;inset:0;background:
linear-gradient(90deg,transparent 196px,#e8667a 196px,#e8667a 200px,transparent 200px),
repeating-linear-gradient(0deg,transparent 0 77px,#9aa6d8 77px 80px),
repeating-linear-gradient(0deg,transparent 0 18.5px,#dfe5f5 18.5px 20px),
repeating-linear-gradient(90deg,transparent 0 77.5px,#cfd4ee 77.5px 80px),#fdfcf7}
.ombre{position:absolute;inset:0;background:radial-gradient(120% 80% at 40% 35%,transparent 55%,rgba(40,35,60,.16))}
.logo{position:absolute;left:76px;top:212px;height:92px;transform:rotate(-3deg)}
.bande{position:absolute;left:232px;top:470px;width:700px;padding:28px 34px 32px;background:#fff;box-shadow:0 5px 14px rgba(20,20,50,.24);transform:rotate(-1deg);font:600 52px/1.32 Inter;color:#1b1d29}
.el,.r{position:absolute;white-space:nowrap}.el{font:400 134px/1 'Patrick Hand';color:#2541b8;left:240px;top:753px;transform:rotate(-1.2deg);letter-spacing:.01em}
.r{font:700 92px/1 Caveat;color:#d9202c}.p{font-size:70px}
.note{position:absolute;left:700px;top:196px;width:270px;height:230px;animation:note .35s cubic-bezier(.2,.9,.3,1.3) both;transform-origin:50% 60%}@keyframes note{from{transform:scale(1.35) rotate(-8deg)}to{transform:rotate(-5deg)}}
.note b{position:absolute;inset:0;display:grid;place-items:center;font:700 176px/1 Caveat;color:#d9202c}
svg{position:absolute;inset:0;width:1080px;height:1920px;overflow:visible;fill:none;stroke:#d9202c;stroke-width:9;stroke-linecap:round}
.fin{position:absolute;left:236px;top:1462px;font:800 62px/1.1 'Bricolage Grotesque';letter-spacing:-.03em;color:#0a0f1f;background:#ffc531;padding:16px 28px 22px;border:6px solid #0a0f1f;border-radius:22px;box-shadow:9px 9px 0 #0a0f1f;animation:fin .3s ${T.fin}s cubic-bezier(.2,.9,.3,1.2) both}@keyframes fin{from{opacity:0;transform:translateY(50px)}}
.stylo{position:absolute;left:0;top:0;width:0;height:0}.stylo svg{width:640px;height:640px;inset:auto;left:0;top:0;stroke:none;filter:drop-shadow(16px 22px 10px rgba(20,20,40,.28))}</style></head>
<body data-duration="${D}" data-cover="${T.couverture}" data-sfx='${JSON.stringify(T.sfx)}' data-voix='${JSON.stringify([['../audio/voix-copie-1.mp3', T.voix], ['../audio/sfx-stylo-copie-1.mp3', 0]])}'>
<div class="signes" style="position:absolute;inset:0"><div class="page"></div>
<img class="logo" src="../../../brand/logo-stud-plus-sur-jaune.svg" alt="Stud+">
<div class="note"><b>0/2</b></div>
<div class="bande">Un jean à 40&nbsp;€ est soldé<br>à −25&nbsp;%. Nouveau prix&nbsp;?</div>
<div class="el">40 <span id="faute">− 25</span> = 15 €</div>
<svg><path id="cercle"/><path id="cadre" d="M244 1084L884 1078L887 1189L246 1194Z"/><path id="cloisons" d="M404 1082L406 1192M564 1081L562 1192M724 1080L726 1191"/><path id="croix" d="M738 1092L874 1180M870 1090L740 1182"/><path id="trait"/></svg>
<div class="r" id="e1" style="left:240px;top:962px">25 % = un quart</div>
<div class="r p" id="p1" style="left:272px;top:1102px">10 €</div><div class="r p" id="p2" style="left:432px;top:1102px">10 €</div><div class="r p" id="p3" style="left:592px;top:1102px">10 €</div><div class="r p" id="p4" style="left:752px;top:1102px">10 €</div>
<div class="r" id="e2" style="left:240px;top:1206px">40 ÷ 4 = 10 €</div>
<div class="r" id="e3" style="left:240px;top:1288px">40 − 10 = <span id="res">30 €</span></div>
<div class="fin">Et toi, tu l’aurais vue&nbsp;?</div>
<div class="stylo" id="stylo"><svg viewBox="0 0 640 640"><g transform="rotate(-48)"><path d="M0 0L-15 62H15Z" fill="#e9c9a0"/><path d="M0 0L-6 24H6Z" fill="#d9202c"/><rect x="-23" y="60" width="46" height="96" rx="8" fill="#2a2d3a"/><rect x="-23" y="150" width="46" height="430" fill="#d9202c"/><rect x="-23" y="150" width="13" height="430" fill="#f0606a"/><rect x="10" y="150" width="13" height="430" fill="#a8141f"/><rect x="-25" y="560" width="50" height="60" rx="12" fill="#2a2d3a"/></g></svg></div>
<div class="ombre"></div></div>
<script>document.fonts.ready.then(async()=>{await Promise.all(['142px "Patrick Hand"','700 112px Caveat'].map(f=>document.fonts.load(f,'025 €')));
const $=i=>document.getElementById(i),R=e=>e.getBoundingClientRect(),D=${D}*1000,E=${JSON.stringify(T.ecrits)},K=[];
const f=R($('faute')),cx=f.left+f.width/2,cy=f.top+f.height/2+4,rx=f.width/2+34,ry=f.height/2+6;
let d='';for(let i=0;i<=40;i++){const a=-2.6+i/40*6.75,k=1+.05*i/40;d+=(i?'L':'M')+(cx+rx*k*Math.cos(a)).toFixed(1)+' '+(cy+ry*k*Math.sin(a)).toFixed(1)}$('cercle').setAttribute('d',d);
const q=R($('res'));$('trait').setAttribute('d','M'+(q.left-6)+' '+(q.bottom+4)+'L'+(q.right+10)+' '+(q.bottom-4)+'L'+(q.left+2)+' '+(q.bottom+20)+'L'+(q.right+4)+' '+(q.bottom+12));
const pose=(t,x,y)=>K.push({t:t*1000,x,y});pose(0,930,420);pose(.35,960,500);pose(2.7,950,560);
for(const [id,t,du] of E){const e=$(id),o={duration:du*1000,delay:t*1000,fill:'both',easing:'linear'};
 if(e.tagName==='path'){const L=e.getTotalLength();e.style.strokeDasharray=L+' '+(L+20);e.animate([{strokeDashoffset:L+10},{strokeDashoffset:0}],o);for(let i=0;i<=16;i++){const p=e.getPointAtLength(L*i/16);pose(t+du*i/16,p.x,p.y)}}
 else{const b=R(e);e.animate([{clipPath:'inset(-20% 100% -30% -2%)'},{clipPath:'inset(-20% -8% -30% -2%)'}],o);const n=Math.round(du*9);for(let i=0;i<=n;i++)pose(t+du*i/n,b.left+b.width*i/n,b.top+b.height*(i%2?.34:.78))}}
const z=K[K.length-1];pose(z.t/1000+.5,1010,1560);pose(${D},1010,1560);
$('stylo').animate(K.map(k=>({offset:Math.min(1,k.t/D),transform:'translate('+k.x+'px,'+k.y+'px)'})),{duration:D,fill:'both',easing:'linear'});
});</script></body></html>`;
fs.writeFileSync(path.join(__dirname, '../videos/src/copie-1.html'), html);
console.log('copie-1', D, 's', stylo.length, 'gestes');
