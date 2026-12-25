# Marketing Stud+

> Cours particuliers de maths et de physique-chimie à domicile, de la 6e à la terminale, à Paris et dans toute l’Île-de-France. Site : https://studplus.fr

## Les règles, dans tous les documents

- Prix : **25 € de l’heure**, fratrie **35 € de l’heure** pour deux enfants, toujours suivi de « après crédit d’impôt immédiat ». Jamais de prix à la séance.
- Facture en fin de mois. Sans acompte, sans forfait, sans engagement.
- Parrainage : 1re heure offerte à la famille recommandée ; séance de 2 h offerte au parrain après la 4e séance. « Conditions sur demande ».
- Aucun avis, chiffre ou nom d’élève inventé ou réel. Rien n’est publié sans l’accord de Hamza.
- Le numéro ne s’écrit ni dans les vidéos, ni dans les images, ni dans les légendes : on y met studplus.fr.
- Contact : 07 82 92 38 89 (appel ou WhatsApp), contact@studplus.fr.

## Où trouver quoi

| Quoi | Où |
|---|---|
| Plan de lancement des réseaux | [`reseaux-sociaux.md`](reseaux-sociaux.md), [`lancement/PLAN.md`](lancement/PLAN.md) |
| Posts et stories (PNG) | `visuels/` (sources dans `visuels/src/`) |
| Vidéos verticales et couvertures | `videos/` (sources dans `videos/src/`) |
| Messages aux familles, prêts à copier | [`messages-familles.md`](messages-familles.md) |
| Fiche Google | [`google-business-profile.md`](google-business-profile.md) |
| Leboncoin, Superprof, affichette | [`annonces-plateformes.md`](annonces-plateformes.md) |
| Parrainage, partenaires | [`parrainage.md`](parrainage.md), [`partenariats.md`](partenariats.md) |
| Réponses des défis en vidéo | [`reponses-defis.md`](reponses-defis.md) |
| Flyer A5 et carte de parrainage (PDF) | `print/` |
| Photo de profil, bannières, stories à la une | `profils/` |

`post-4-pack-noel` et `story-1-pack-noel` sont périmés : ne pas publier.

## Refaire un fichier

```
node marketing/outils/exporter-visuels.js post-12     # posts (expression régulière)
node marketing/outils/generer-videos-courtes.js       # sources de toutes les vidéos
node marketing/outils/exporter-videos.js '(court|serie|video)-'       # MP4 et couvertures
node marketing/outils/exporter-pdf.js                 # flyer et carte de parrainage
node marketing/outils/generer-profils.js              # profils et bannières
python3 marketing/outils/pack-lancement.py            # légendes et calendrier
```
