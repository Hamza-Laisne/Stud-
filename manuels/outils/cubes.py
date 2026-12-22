"""Dessins SVG d'assemblages de cubes (perspective cavalière) et de leurs vues.
Un assemblage = liste de (x, y, z) : x vers la droite, y vers l'arrière, z vers le haut."""
U = 32; KX, KY = 0.5 * 0.7071, 0.5 * 0.7071  # fuyantes à 45°, coefficient 0,5

def _p(x, y, z, ox, oy):
    return ox + U * (x + KX * y), oy - U * (z + KY * y)

def perspective(cubes, couleur='#FFC531'):
    cubes = sorted(set(cubes), key=lambda c: (-c[1], c[2], c[0]))
    s = set(cubes)
    xs = [c[0] for c in cubes]; ys = [c[1] for c in cubes]; zs = [c[2] for c in cubes]
    w = U * (max(xs) + 1 + KX * (max(ys) + 1)) + 10; h = U * (max(zs) + 1 + KY * (max(ys) + 1)) + 10
    ox, oy = 5, h - 5
    out = []
    for (x, y, z) in cubes:
        P = lambda a, b, c: '%.1f,%.1f' % _p(x + a, y + b, z + c, ox, oy)
        if (x, y - 1, z) not in s:
            out.append(f'<polygon points="{P(0,0,0)} {P(1,0,0)} {P(1,0,1)} {P(0,0,1)}" fill="{couleur}"/>')
        if (x, y, z + 1) not in s:
            out.append(f'<polygon points="{P(0,0,1)} {P(1,0,1)} {P(1,1,1)} {P(0,1,1)}" fill="#FFE08A"/>')
        if (x + 1, y, z) not in s:
            out.append(f'<polygon points="{P(1,0,0)} {P(1,1,0)} {P(1,1,1)} {P(1,0,1)}" fill="#E0A800"/>')
    return f'<svg viewBox="0 0 {w:.0f} {h:.0f}" width="{w:.0f}" height="{h:.0f}"><g stroke="#0A0F1F" stroke-width="1.5" stroke-linejoin="round">{"".join(out)}</g></svg>'

def vue(cubes, sens):
    """sens : 'face' (on regarde depuis l'avant), 'dessus', 'gauche', 'droite'."""
    if sens == 'face': cells = {(x, z) for x, y, z in cubes}
    elif sens == 'dessus': cells = {(x, y) for x, y, z in cubes}  # l’avant en bas
    elif sens == 'gauche': cells = {(-y, z) for x, y, z in cubes}
    else: cells = {(y, z) for x, y, z in cubes}
    a0 = min(a for a, b in cells); b1 = max(b for a, b in cells)
    w = (max(a for a, b in cells) - a0 + 1) * 20; h = (b1 - min(b for a, b in cells) + 1) * 20
    r = ''.join(f'<rect x="{(a - a0) * 20 + 2}" y="{(b1 - b) * 20 + 2}" width="20" height="20" fill="#2F5BFF"/>' for a, b in cells)
    return f'<svg viewBox="0 0 {w + 4} {h + 4}" width="{w + 4}" height="{h + 4}"><g stroke="#0A0F1F" stroke-width="1.5">{r}</g></svg>'

def figure(svgs_legendes, legende=''):
    cases = ''.join(f'<div style="display:inline-block;margin:0 14px;vertical-align:bottom;text-align:center">{s}<div style="font-size:9pt">{l}</div></div>' for s, l in svgs_legendes)
    return f'<figure class="fig">{cases}' + (f'<figcaption>{legende}</figcaption>' if legende else '') + '</figure>'
