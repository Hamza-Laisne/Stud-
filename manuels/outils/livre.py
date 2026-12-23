#!/usr/bin/env python3
"""Réunit les chapitres d'un niveau en un seul PDF : couverture, sommaire cliquable, pages numérotées en continu.
   python3 outils/livre.py maths/6e      (les PDF des chapitres doivent être construits)"""
import sys, re, io, glob, os, subprocess, json
from pypdf import PdfReader, PdfWriter
from pypdf.annotations import Link
from pypdf.generic import Fit
from reportlab.pdfgen import canvas

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); dossier = sys.argv[1].strip('/')
matiere, niveau = dossier.split('/'); EPREUVE = niveau.endswith('-epreuve'); ANNALES = niveau.endswith('-annales'); BREVET = niveau.endswith('-brevet') or EPREUVE or ANNALES; NOM = {'maths': 'Mathématiques', 'physique-chimie': 'Physique-chimie'}[matiere]
GROS, NIV, QUOI = ('Sujets blancs', niveau[:-8], 'sujets') if EPREUVE else ('Sujets officiels', 'Bac 2026' if niveau == 'tle-annales' else niveau[:-8], 'sujets') if ANNALES else ('Sujets de brevet', niveau[:-7], 'sujets') if BREVET else (NOM, {'1re-spe': '1re spécialité', 'tle-spe': 'Terminale spécialité'}.get(niveau, niveau), 'chapitres')
PC = ' – Physique-chimie' if BREVET and matiere == 'physique-chimie' else ''
fiches = []
for f in sorted(glob.glob(f'{R}/{dossier}/*.md')):
    t = open(f, encoding='utf-8').read()
    fiches.append((int(re.search(r'^numero: *(\d+)', t, re.M)[1]), re.search(r'^titre: *(.+)', t, re.M)[1], os.path.basename(f)[:-3], len(re.findall(r'^#### Exercice', t, re.M))))
html0 = open(glob.glob(f'{R}/_build/{dossier}/*.html')[0], encoding='utf-8').read(); styles = ''.join(re.findall(r'<style>.*?</style>', html0, re.S))

def html_vers_pdf(html, pdf):
    h = pdf[:-4] + '.html'; open(h, 'w', encoding='utf-8').write(html)
    subprocess.run(['node', '-e', "const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('file://'+process.argv[1]);await p.evaluate(()=>document.fonts.ready);await p.pdf({path:process.argv[2],format:'A4',printBackground:true,margin:{top:'0',bottom:'0',left:'0',right:'0'}});await b.close()})()", h, pdf], check=True)

for corr in (False, True):
    L = [(n, t, f'{R}/pdf/{dossier}/{b}{"-corrige" if corr else ""}.pdf', e) for n, t, b, e in fiches]
    lec = [PdfReader(p) for *_, p, _ in L]; page = 3; debuts = []
    for r in lec: debuts.append(page); page += len(r.pages)
    total = page - 1; ex = sum(l[3] for l in L)
    som = ''.join(f'<div class="li"><b>{n or ""}</b><span>{t}</span><i></i><em>{d}</em></div>' for (n, t, _, _), d in zip(L, debuts))
    sous = f'Mathématiques · {len(L) - 1} sujets complets, au format de la session 2027<br>{"Sujets et corrigés détaillés" if corr else "Sujets"}' if BREVET else f'{len(L)} chapitres · {ex} exercices<br>{"Cours, exercices et corrigés" if corr else "Cours et exercices"}'
    if BREVET and matiere == 'physique-chimie': sous = f'Physique-chimie · {len(L) - 1} sujets officiels<br>{"Avec les corrigés de Stud+" if corr else "Épreuve de sciences, série générale"}'
    if EPREUVE: sous = f'Épreuve anticipée de mathématiques<br>Spécialité · {len(L) - 1} sujets complets' + ('<br>Avec les corrigés et le barème' if corr else '')
    if ANNALES: sous = ('Baccalauréat général<br>' if niveau.startswith('tle') else 'Épreuve anticipée de mathématiques<br>') + f'Spécialité · {len(L) - 1} sujets officiels' + ('<br>Avec les corrigés de Stud+' if corr else '')
    if ANNALES and matiere == 'physique-chimie': sous = f'Baccalauréat général<br>Spécialité physique-chimie · {len(L) - 1} sujets officiels' + ('<br>Avec les corrigés de Stud+' if corr else '')
    html = f'''<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8">{styles}<style>
@page{{size:A4;margin:0}}html,body{{margin:0!important;padding:0!important;background:#fff;max-width:none!important}}
.p{{width:210mm;height:296.5mm;box-sizing:border-box;overflow:hidden;break-after:page;position:relative;font-family:Inter}}.p:last-child{{break-after:auto}}
.c{{background:#FFC531;padding:24mm 20mm;color:#0A0F1F}}.lg{{display:inline-block;background:#fff;border:3px solid #0A0F1F;border-radius:12px;padding:6px 18px;font:800 30pt Bricolage;box-shadow:5px 5px 0 #0A0F1F;transform:rotate(-3deg)}}.lg b{{color:#2F5BFF}}
.c h1{{font:800 62pt/1 Bricolage;letter-spacing:-.03em;margin:56mm 0 0;color:#0A0F1F}}.c h2{{all:unset;display:block;font:800 100pt/1 Bricolage;color:#2F5BFF;margin-top:4mm}}
.c p{{font:600 15pt/1.5 Inter;margin:12mm 0 0}}.c footer{{position:absolute;left:20mm;bottom:20mm;font:700 13pt Inter}}
.s{{padding:18mm 20mm}}.s h1{{font:800 32pt Bricolage;margin:0 0 8mm}}.s ol{{list-style:none;margin:0;padding:0}}
.s .li{{display:flex;align-items:center;height:10mm;margin:0;padding:0;font:500 12pt Inter}}.s .li b{{width:12mm;color:#2F5BFF;font-weight:800}}.s .li i{{flex:1;border-bottom:1.5px dotted #9AA3BF;margin:0 4mm}}.s .li em{{font-style:normal;font-weight:700}}
</style></head><body><div class="p c"><div class="lg">stud<b>+</b></div><h1>{GROS}</h1><h2>{NIV}</h2><p>{sous}</p><footer>07 82 92 38 89 · studplus.fr</footer></div><div class="p s"><h1>Sommaire</h1>{som}</div></body></html>'''
    tmp = f'{R}/_build/{matiere}-{niveau}-couverture.pdf'; html_vers_pdf(html, tmp)
    w = PdfWriter(); tete = PdfReader(tmp); assert len(tete.pages) == 2, len(tete.pages); w.append(tete, import_outline=False)
    for r in lec: w.append(r, import_outline=False)
    buf = io.BytesIO(); c = canvas.Canvas(buf, pagesize=(595.92, 842.88))
    for i in range(3, total + 1):
        c.setFillColorRGB(1, 1, 1); c.rect(495, 8, 70, 24, stroke=0, fill=1); c.setFillColorRGB(.04, .06, .12); c.setFont('Helvetica-Bold', 9); c.drawRightString(553, 16.5, str(i)); c.showPage()
    c.save(); buf.seek(0); num = PdfReader(buf)
    for i in range(3, total + 1): w.pages[i - 1].merge_page(num.pages[i - 3])
    H = 842.88; mm = 72 / 25.4; y0 = pos = None
    import subprocess as sp
    bb = sp.run(['pdftotext', '-bbox', '-f', '2', '-l', '2', tmp, '-'], capture_output=True, text=True).stdout
    ys = [float(y) for y, x, m in re.findall(r'yMin="([\d.]+)" xMax="([\d.]+)" yMax="[\d.]+">(\d+)<', bb) if float(x) > 500 and float(y) > 100]; assert len(ys) == len(L), (len(ys), len(L))
    w.add_outline_item('Sommaire', 1)
    for (n, t, *_), d, y in zip(L, debuts, ys):
        w.add_outline_item(f'{n}. {t}' if n else t, d - 1); w.add_annotation(1, Link(rect=(55, H - y - 18, 545, H - y + 5), target_page_index=d - 1, fit=Fit.fit()))
    for p in w.pages: p.compress_content_streams(level=9)
    w.compress_identical_objects(); w.add_metadata({'/Title': f'{GROS} {NIV}{PC}{" – corrigé" if corr else ""} · Stud+', '/Author': 'Stud+'})
    out = f'{R}/pdf/Stud+ {GROS} {NIV}{PC}{" (corrigé)" if corr else ""}.pdf'; w.write(out)
    print(f'{out} : {total} pages, {len(L)} {QUOI}, {ex} exercices, {os.path.getsize(out) / 1e6:.1f} Mo')
