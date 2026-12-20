"""Aperçus de carrousels : toutes les slides d'un post sur une seule image, avec « Slide x / n ».
Usage : python3 -I marketing/outils/generer-apercus.py   (depuis la racine du dépôt)"""
import os, re, glob
from collections import defaultdict
from PIL import Image, ImageDraw, ImageFont
SRC = 'marketing/visuels'; OUT = os.path.join(SRC, 'apercus'); os.makedirs(OUT, exist_ok=True)
groups = defaultdict(list)
for p in glob.glob(os.path.join(SRC, 'post-*-*-[0-9].png')):
    m = re.match(r'(post-(\d+)-.+)-(\d+)\.png$', os.path.basename(p))
    if m and int(m.group(2)) >= 12: groups[m.group(1)].append((int(m.group(3)), p))
try: font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 30)
except OSError: font = ImageFont.load_default()
W, H, G, M, LAB = 540, 675, 24, 24, 52
for name, slides in sorted(groups.items()):
    slides.sort(); n = len(slides); cols = min(3, n); rows = (n + cols - 1) // cols
    im = Image.new('RGB', (M * 2 + cols * W + (cols - 1) * G, M + rows * (LAB + H + G)), '#E8EBF5')
    d = ImageDraw.Draw(im)
    for i, (k, p) in enumerate(slides):
        x = M + (i % cols) * (W + G); y = M + (i // cols) * (LAB + H + G)
        d.text((x, y), f'Slide {k} / {n}', font=font, fill='#0A0F1F')
        im.paste(Image.open(p).convert('RGB').resize((W, H), Image.LANCZOS), (x, y + LAB - 12))
    im.save(os.path.join(OUT, name + '.png'))
print(len(groups), 'aperçus')
