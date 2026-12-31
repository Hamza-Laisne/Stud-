# Plateforme d'entraînement Stud+

Page autonome : `index.html` (ouvrir le fichier suffit). Aucun compte : la progression reste sur l'appareil.

- `chapitres/<matière>-<niveau>-<chapitre>.js` : un fichier par chapitre (séries, méthodes, questions). L'ajouter aussi dans `index.html`.
- `catalogue.py` : relit les manuels et refait `catalogue.js` (liste des chapitres « Bientôt »). Le `titre` du chapitre doit être celui du manuel.
- `verifier.js` : `node plateforme/verifier.js` tire 3 000 fois chaque question et vérifie solutions, choix et messages.

## Écrire un chapitre

- `niv` va de 1 à 3. Chaque série compte au moins 3 modèles par niveau, et une séance va du facile au difficile.
- `exp` : chaque étape est `calcul` ou `[calcul, « ce qu'on a fait »]`.
- `indices` : une phrase écrite à la main par modèle quand la première étape ne suffit pas, sans donner la réponse.
- `node plateforme/verifier.js` tire 3 000 questions par modèle et contrôle solutions, choix, messages et textes.
- `melange` : les thèmes des 10 questions d'une série mélangée. L'application en tire 20 séries par niveau, toujours les mêmes et sans énoncé répété. Refaire une série change les nombres.
- Pas de formule de physique dans un chapitre de maths.
