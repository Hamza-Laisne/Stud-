#!/usr/bin/env python3
"""Fabrique la version publique du site Stud+ pour studplus.fr.

Usage : python3 site/publier.py <dossier_de_sortie>

Le dossier de sortie contient uniquement le site (pas les fichiers de stratégie),
prêt à être poussé dans le dépôt public qui sert studplus.fr avec GitHub Pages.
"""
import pathlib
import shutil
import sys

RACINE = pathlib.Path(__file__).resolve().parent.parent
SITE = RACINE / "site"
DOMAINE = "studplus.fr"
URL = f"https://{DOMAINE}/"

PAGES = ["index.html", "mentions-legales.html"]
IMAGES = ["video-01-defis-5e.jpg", "video-01-defis-5e.mp4", "video-02-defis-4e.jpg",
          "video-07-defis-tle.jpg", "video-12-pc-tle.jpg", "og-stud-plus.png"]
LOGOS = ["logo-stud-plus.svg", "logo-stud-plus-sur-jaune.svg"]
ICONES = ["favicon.png", "apple-touch-icon.png", "icon-512.png"]

REMPLACEMENTS = [
    ("../brand/", "img/"),
    ('href="../favicon.png"', 'href="favicon.png"'),
    ('href="../apple-touch-icon.png"', 'href="apple-touch-icon.png"'),
    ("https://hamza-laisne.github.io/Stud-/site/", URL),
    ("https://hamza-laisne.github.io/Stud-/icon-512.png", URL + "icon-512.png"),
]


def main(sortie: pathlib.Path) -> None:
    if sortie.exists():
        for f in sortie.iterdir():
            if f.name == ".git":
                continue
            shutil.rmtree(f) if f.is_dir() else f.unlink()
    (sortie / "img").mkdir(parents=True, exist_ok=True)

    for page in PAGES:
        texte = (SITE / page).read_text(encoding="utf-8")
        for avant, apres in REMPLACEMENTS:
            texte = texte.replace(avant, apres)
        reste = [m for m in ("../", "hamza-laisne.github.io") if m in texte]
        if reste:
            sys.exit(f"{page} : liens non convertis ({', '.join(reste)})")
        (sortie / page).write_text(texte, encoding="utf-8")

    for nom in IMAGES:
        shutil.copy2(SITE / "img" / nom, sortie / "img" / nom)
    for nom in LOGOS:
        shutil.copy2(RACINE / "brand" / nom, sortie / "img" / nom)
    for nom in ICONES:
        shutil.copy2(RACINE / nom, sortie / nom)

    (sortie / "CNAME").write_text(DOMAINE + "\n", encoding="utf-8")
    (sortie / "robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {URL}sitemap.xml\n", encoding="utf-8")
    (sortie / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        f"  <url><loc>{URL}</loc></url>\n"
        "</urlset>\n", encoding="utf-8")
    (sortie / "README.md").write_text(
        "# studplus.fr\n\nSite de Stud+, cours particuliers de maths et physique-chimie à domicile.\n"
        "Généré par `site/publier.py` depuis le projet Stud+ : ne pas modifier ici.\n", encoding="utf-8")
    print(f"Site prêt dans {sortie}")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("Usage : python3 site/publier.py <dossier_de_sortie>")
    main(pathlib.Path(sys.argv[1]).resolve())
