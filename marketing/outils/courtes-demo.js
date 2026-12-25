// Astuces en démonstration : de gros chiffres qui bougent, une seule chose à la fois, puis « À toi ! » avec 5 secondes pour répondre.
// Chaque élément reçoit { decor, logo } et renvoie { D, cover, sfx, voix, corps, css }.
const v = (n, t) => [`../audio/voix-59-${n}.mp3`, t];
exports.DEMO = {
  '59-fois-onze': (fond, niv) => {
    const css = `.cap{top:600px;font:800 92px/1.05 var(--font-display);letter-spacing:-.035em;white-space:nowrap}
.ch{position:absolute;top:800px;width:240px;height:290px;background:#fff;border:7px solid var(--ink);border-radius:38px;box-shadow:11px 11px 0 var(--ink);display:grid;place-items:center;font:800 220px/1 var(--font-display);padding-bottom:26px}
.ch.jn{background:var(--yellow)}.trou{position:absolute;left:400px;top:800px;width:240px;height:290px;border:7px dashed #B9BBC6;border-radius:38px}
.fx{position:absolute;left:730px;top:845px;font:800 170px/1 var(--font-display);letter-spacing:-.05em;white-space:nowrap}
.sm{position:absolute;left:120px;top:1255px;font:800 170px/1 var(--font-display);letter-spacing:-.03em;white-space:nowrap}
.rs{top:1215px;font:800 124px/1 var(--font-display);letter-spacing:-.04em;white-space:nowrap}.nt{top:1400px;font:700 50px/1.25 var(--font-display);letter-spacing:-.01em}
@keyframes ga{from{transform:none}to{transform:translateX(-45px)}}@keyframes dr{from{transform:none}to{transform:translateX(240px)}}
.pt{font-size:84px}@keyframes deux{from{transform:translate(345px,400px) scale(.6)}to{transform:none}}@keyframes un{0%{transform:translate(470px,400px) scale(.6)}70%{transform:translate(0,0) scale(.6)}100%{transform:scale(.6)}}
@keyframes monte{0%{transform:translate(290px,400px)}100%{transform:none}}`;
    const montre = (a, t, c, b = .3) => `animation:up ${b}s ${a}s both${t ? `,out .15s ${t}s forwards` : ''}${c ? ',' + c : ''}`;
    // o : apparition ; s : les chiffres s'écartent ; f : disparition
    const chiffres = (x, y, o, s, f) => `<div style="${f ? `animation:out .15s ${f}s forwards` : ''}"><div class="trou" style="animation:up .3s ${s + .5}s both"></div>
<div style="animation:up .3s ${o}s both"><div class="ch" style="left:165px;animation:ga .6s ${s}s cubic-bezier(.3,1.3,.5,1) both">${x}</div><div class="ch" style="left:440px;animation:dr .6s ${s}s cubic-bezier(.3,1.3,.5,1) both">${y}</div><span class="fx" style="animation:out .15s ${s - .1}s forwards">×&nbsp;11</span></div>`;
    const X = 18.3, Z = X + 10.8, R = Z + 7.1; // X : le cas où la somme dépasse 9 ; Z : « À toi ! » ; R : la réponse
    const corps = `${fond}${niv}
<p class="a ph" style="animation:out .15s 2.45s forwards">Multiplier par 11, <em>de&nbsp;tête.</em></p>
<p class="a cap" style="${montre(2.7, 5.35)}">Exemple&nbsp;: 23 × 11</p>
<p class="a cap" style="${montre(5.5, 8.65)}">1. On écarte 2 et 3</p>
<p class="a cap" style="${montre(8.8, 12.85)}">2. On additionne</p>
<p class="a cap" style="${montre(13, 15.25)}">3. On place au milieu</p>
<p class="a cap" style="${montre(15.4, X - .15)}">Et voilà&nbsp;!</p>
${chiffres(2, 3, 2.7, 6.3, X - .15)}
<div style="animation:pop .4s 11.65s both"><div class="ch jn" style="left:400px;animation:monte .8s 14s cubic-bezier(.4,0,.2,1) both">5</div></div></div>
<div style="animation:out .15s 13.9s forwards"><span class="sm" style="animation:up .3s 9.6s both">2 + 3</span><span class="sm" style="left:530px;animation:up .3s 11.4s both">=</span></div>
<p class="a rs" style="${montre(15.4, X - .15, '', .35)}">23 × 11 = <em>253</em></p>
<p class="a nt" style="${montre(16.2, X - .15)}">On vérifie&nbsp;: 230 + 23 = 253</p>
<p class="a cap" style="${montre(X, X + 2)}">Et si ça dépasse 9&nbsp;?</p>
<p class="a cap" style="${montre(X + 2.1, X + 4.15)}">On additionne</p>
<p class="a cap pt" style="${montre(X + 4.3, X + 5.75)}">On place le 2 au milieu</p>
<p class="a cap pt" style="${montre(X + 5.9, X + 7.65)}">On ajoute le 1 au 5</p>
<p class="a cap" style="${montre(X + 7.8, Z - .15)}">5 + 1 = 6</p>
${chiffres(5, 7, X, X + 1.7, Z - .15)}
<div class="ch jn" style="left:120px;animation:pop .4s ${X + 7.1}s both">6</div>
<div style="animation:pop .4s ${X + 3.1}s both"><div class="ch jn" style="left:400px;animation:deux .8s ${X + 4.4}s cubic-bezier(.4,0,.2,1) both">2</div></div>
<div style="animation:out .15s ${X + 7.05}s forwards"><div style="animation:pop .4s ${X + 3.1}s both"><div class="ch jn" style="left:120px;animation:un .9s ${X + 6.1}s cubic-bezier(.4,0,.2,1) both">1</div></div></div></div>
<div style="animation:out .15s ${X + 4.3}s forwards"><span class="sm" style="animation:up .3s ${X + 2.2}s both">5 + 7</span><span class="sm" style="left:505px;animation:up .3s ${X + 2.9}s both">=</span></div>
<p class="a rs" style="${montre(X + 7.8, Z - .15, '', .35)}">57 × 11 = <em>627</em></p>
<p class="a nt" style="${montre(X + 8.5, Z - .15)}">On vérifie&nbsp;: 570 + 57 = 627</p>
<p class="a cap" style="${montre(Z, R - .1)}"><em>À toi&nbsp;!</em>&ensp;45 × 11&nbsp;?</p>
<p class="a cap" style="${montre(R)}">4 + 5 = 9</p>
${chiffres(4, 5, Z, R, 0)}<div class="ch jn" style="left:400px;animation:pop .4s ${R + .9}s both">9</div></div>
<div class="t" style="top:1260px;animation:up .3s ${Z + .6}s both,out .15s ${R - .1}s forwards"><i style="animation:bar 5s ${R - 5}s linear forwards"></i></div>
<p class="a rs" style="animation:up .35s ${R + 1.3}s both">45 × 11 = <em>495</em></p>`;
    const av = (x) => (x >= 2.4 ? x - .7 : x), p2 = (x) => +x.toFixed(2); // av : tout ce qui suit le titre avance de 0,7 s
    return { D: p2(av(R + 3.4)), cover: .5, css, corps: corps.replace(/(?<!bar )(?<![\d.])(\d+(?:\.\d+)?)s(?=[ "])/g, (_, x) => p2(av(+x)) + 's'),
      voix: [v('titre', .2), v('exemple', 2.8), v('un', 5.5), v('deux', 8.8), v('cinq', 10.6), v('trois', 13), v('resultat', 15.4), v('si', X + .2), v('additionne', X + 2.1), v('place', X + 4.3), v('retient', X + 5.9), v('a-toi', Z + .5)].map(([c, t]) => [c, p2(av(t))]),
      sfx: [[2.6, 'whoosh', .7, 1.2], [6.3, 'whoosh', .8, 1], [9.6, 'pop', .8, 1], [11.65, 'pop', .9, 1.2], [14, 'whoosh', .8, 1.2], [15.3, 'ding', .8, 1], [X - .1, 'whoosh', .8, 1.1], [X + 1.7, 'whoosh', .8, 1], [X + 2.2, 'pop', .8, 1], [X + 3.1, 'pop', .9, 1.2], [X + 4.4, 'whoosh', .8, 1.2], [X + 6.1, 'whoosh', .7, 1.3], [X + 7.1, 'pop', .9, 1.3], [X + 7.8, 'ding', .8, 1], [Z - .1, 'whoosh', .8, 1.1], ...[0, 1, 2, 3, 4].map((k) => [R - 5 + k, 'tick', k === 4 ? 1.3 : 1, k === 4 ? 1.35 : 1]), [R, 'whoosh', .8, 1.2], [R + .9, 'ding', 1, 1]].map(([t, ...x]) => [p2(av(t)), ...x]) };
  },
};
