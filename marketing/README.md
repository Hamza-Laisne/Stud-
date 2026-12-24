# Marketing Stud+

> Cours particuliers de maths et de physique-chimie à domicile, de la 6e à la terminale, à Paris et dans toute l’Île-de-France. Site : https://studplus.fr

## Les règles, dans tous les documents

- Prix : **25 € de l’heure**, fratrie **35 € de l’heure** pour deux enfants, toujours suivi de « après crédit d’impôt immédiat ». Jamais de prix à la séance.
- Facture en fin de mois. Sans acompte, sans forfait, sans engagement.
- Parrainage : 1re heure offerte à la famille recommandée ; séance de 2 h offerte au parrain après la 4e séance. « Conditions sur demande ».
- Aucun avis, chiffre ou nom d’élève inventé ou réel. Rien n’est publié sans l’accord de Hamza.
- Contact : 07 82 92 38 89 (appel ou WhatsApp), contact@studplus.fr.

## Où trouver quoi

| Quoi | Où |
|---|---|
| Plan de lancement des réseaux | [`reseaux-sociaux.md`](reseaux-sociaux.md), [`lancement/PLAN.md`](lancement/PLAN.md) |
| Posts et stories (PNG) | `visuels/` (sources dans `visuels/src/`) |
| Vidéos verticales et couvertures | `videos/` (sources dans `videos/src/`) |
| Photo de profil, bannières, stories à la une | `profils/` |

⚠️ `messages-familles.md`, `google-business-profile.md`, `annonces-plateformes.md`, `parrainage.md` et `partenariats.md` datent de novembre : ils contiennent encore d’anciens prix et le Pack Noël. **À mettre à jour avant de s’en servir.**
`post-4-pack-noel` et `story-1-pack-noel` sont périmés : ne pas publier.

## Refaire un fichier

```
node marketing/outils/exporter-visuels.js post-12     # posts (expression régulière)
node marketing/outils/generer-videos.js               # sources des quiz
node marketing/outils/generer-videos-courtes.js       # sources des vidéos courtes
node marketing/outils/exporter-videos.js '(court|serie)-'       # MP4 et couvertures
node marketing/outils/generer-profils.js              # profils et bannières
python3 marketing/outils/pack-lancement.py            # légendes et calendrier
```
