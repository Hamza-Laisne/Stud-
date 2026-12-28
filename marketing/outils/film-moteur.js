// Moteur : caméra, secousses, rideaux, arrêt sur image et sous-titres. Attend PLANS, SECOUSSES, RIDEAUX, ECLATS, GEL, CACHE.
const sousTitre = (t) => {
  const c = SOUS.find((s, i) => t >= s.a && t < s.z); if (!c) return '';
  const txt = c.m.map(([w]) => w).join(' '), s = Math.min(88, 1640 / Math.max(1, txt.length) * 1.12), k = mix(.86, 1, reb(t, c.a, .18));
  return `<g transform="translate(540 1625) scale(${k.toFixed(3)})"><text text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${s.toFixed(0)}" fill="#fff" stroke="${N}" stroke-width="22" paint-order="stroke" stroke-linejoin="round">${c.m.map(([w, a], i) => { const n = c.m[i + 1]; return `<tspan${t >= a && (!n || t < n[1]) ? ' fill="#ffc531"' : ''}>${w}</tspan>`; }).join(' ')}</text></g>`;
};
const vue = document.getElementById('v'), etiq = document.getElementById('etiq');
window.rendre = (t) => {
  id = 0; const gele = GEL && t >= GEL[0] && t < GEL[1], ts = gele ? GEL[0] : t;
  let i = 0; PLANS.forEach((p, k) => { if (ts >= p[0]) i = k; }); const [a, sc, x0, y0, z0, x1, y1, z1] = PLANS[i], b = PLANS[i + 1] ? PLANS[i + 1][0] : D, u = io(li(ts, a, b - a)), arrive = 1 + .05 * (1 - eo(li(ts, a, .3))) * (i > 0 && !PLANS[i][8]); // 9e valeur d'un plan : enchaîné sans à-coup
  let x = mix(x0, x1, u), y = mix(y0, y1, u), z = mix(z0, z1, u) * arrive; if (gele) z *= 1 + .14 * eo(li(t, GEL[0], .25));
  SECOUSSES.forEach(([q, d, f0]) => { const k = li(t, q, d); if (k > 0 && k < 1) { x += Math.sin(t * 91) * f0 * (1 - k); y += Math.cos(t * 77) * f0 * (1 - k); } });
  const rid = RIDEAUX.map((q) => { const k = (t - q + .2) / .4; if (k <= 0 || k >= 1) return ''; const X = mix(-2300, 1700, k); return `<path d="M${X} -300H${X + 1750}L${X + 2250} 2300H${X + 500}Z" fill="#ffc531" ${o(10)}/><path d="M${X + 1750} -300h90l500 2600h-90z" fill="#fff" ${o(8)}/>`; }).join('');
  const e = (q, d) => { const k = li(t, q, d); return k > 0 && k < 1 ? `<rect x="-300" y="-300" width="1700" height="2700" fill="#fff" opacity="${(.75 * (1 - k)).toFixed(2)}"/>` : ''; };
  etiq.style.opacity = CACHE.some(([a, b]) => t >= a && t < b) ? 0 : 1;
  vue.innerHTML = defs + `<g ${gele ? 'style="filter:saturate(.15)"' : ''} transform="translate(${(540 - z * x).toFixed(2)} ${(960 - z * y).toFixed(2)}) scale(${z.toFixed(4)})">${sc(ts)}</g>` + ECLATS.map((q) => e(q, .25)).join('') + (gele ? gros(540, 470, reb(t, GEL[0] + .1, .3), `<circle cx="540" cy="470" r="130" fill="#fff" ${o(12)}/>` + `<rect x="478" y="405" width="38" height="130" rx="10" fill="${N}"/><rect x="560" y="405" width="38" height="130" rx="10" fill="${N}"/>`) : '') + rid + sousTitre(t);
};
