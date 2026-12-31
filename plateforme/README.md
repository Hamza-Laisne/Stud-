# Plateforme d'entraînement Stud+

Page autonome : `index.html` (ouvrir le fichier suffit). Aucun compte : la progression reste sur l'appareil.

- `chapitres/<matière>-<niveau>-<chapitre>.js` : un fichier par chapitre (séries, méthodes, questions). L'ajouter aussi dans `index.html`.
- `catalogue.py` : relit les manuels et refait `catalogue.js` (liste des chapitres « Bientôt »). Le `titre` du chapitre doit être celui du manuel.
- `verifier.js` : `node plateforme/verifier.js` tire 3 000 fois chaque question et vérifie solutions, choix et messages.
