# Journal qualité · posts 12 à 20, story 3, Reels 1 à 3

> Méthode : après chaque rendu, une capture à la taille réelle (1080 × 1350, ou 1080 × 1920 pour la story) **et** une planche de vignettes à 360 px de large (la taille dans le fil sur téléphone), puis une note sur 10 selon la grille : accroche, une idée par slide, exactitude, clarté (moins de 30 mots), conversion, charte, typographie française, conformité.
>
> **Contrôles automatiques à chaque passe** (script de rendu du studio) : débordement de la marge de 80 px (250 px en haut et en bas pour la story), polices réellement chargées, erreurs de chargement, et nombre de mots par slide. Le compte est strict : il inclut le surtitre, les mentions et le pied de page (seuls l’en-tête, le compteur « 1 / 3 », le bouton « glisser », les formules et la maquette de téléphone en sont exclus).
>
> **Calculs vérifiés par script Python** : corde autour de la Terre (h = 1 ÷ 2π ≈ 0,159 m, identique pour un ballon), pliages (2⁴¹ × 0,1 mm ≈ 219 902 km, 2⁴² × 0,1 mm ≈ 439 805 km > 384 400 km), lumière du Soleil (150 000 000 ÷ 300 000 = 500 s = 8 min 20 s ; 499 s avec les valeurs précises), (x + 3)² testé pour x = 1, 2, 5 et −3, équation de combustion du méthane (C, H et O comptés des deux côtés), dates (le 26 janvier et le 2 février 2027 sont bien des mardis), exemple du Reel 3 (72 ÷ 0,75 = 96 km/h ≈ 26,7 m/s).
>
> **Règle de prix de janvier 2027** (décision de Hamza, reçue avant le premier rendu) : « 25 € de l’heure » + « après crédit d’impôt immédiat » sur chaque visuel qui affiche un prix ; fratrie « 35 € de l’heure pour les deux » ; stage « 10 h de stage, 25 € de l’heure ». Aucun « 100 € », « 50 € la séance » ni prix barré dans les visuels et les légendes.

## Corrections communes à toute la série

| Passe | Problème vu | Correction |
|---|---|---|
| 1 → 2 | Le « + » jaune chevauchait des titres (posts 15, 16, 17, 19, story 3) : interdit par la charte (« jamais sur du texte »). | Les titres s’arrêtent à 800 px de large : la colonne de droite reste libre pour le « + ». Sur la couverture du post 17, le « + » est posé à côté des pastilles 1 à 5. |
| 1 → 2 | Beaucoup de vide en bas des slides : le contenu collait au haut et semblait inachevé dans la vignette. | Le contenu est centré verticalement entre l’en-tête et le pied (classe `.grow` de `serie-2027.css`). |
| 1 → 2 | Surtitres « 4E ET 3E », « 3E ET SECONDE » : les capitales cassent les ordinaux. | « Maths · Collège », « Maths · Collège et lycée », etc. |
| 2 → 3 | Le texte de nombreuses slides dépassait 30 mots (jusqu’à 51). | Textes resserrés slide par slide : toutes les slides sont à 30 mots ou moins. |
| 2 → 3 | « physique-/chimie » et « l’Île-/de-France » coupés en fin de ligne. | Ces deux expressions sont insécables (ajout automatique dans le générateur). |
| 3 → 4 | L’espace fine avant « ? » et « ! » n’est pas dessinée par Bricolage Grotesque : « prix? ». | Espace insécable normale, comme dans les posts 1 à 11. |

## Notes par post

| Post | Passe 1 | Passe 2 | Passe 3 | Passe 4 | Finale |
|---|---|---|---|---|---|
| 12 · Énigme collège (corde) | 7 | 8 | 9 | 9,5 | **9,5** |
| 13 · Énigme lycée (pliages) | 7 | 8,5 | 9 | 9 | **9** |
| 14 · Énigme physique (Soleil) | 7,5 | 8,5 | 9 | 9 | **9** |
| 15 · Copie corrigée, maths | 7 | 8 | 9 | 9 | **9** |
| 16 · Copie corrigée, physique-chimie | 7 | 8 | 8,5 | 9 | **9** |
| 17 · Parents, 5 signes | 7,5 | 8,5 | 8,5 | 9 | **9** |
| 18 · Ce que voit un parent | 6 | 7,5 | 9 | 9 | **9** |
| 19 · 25 € de l’heure. Vraiment. | 7 | 8 | 8,5 | 9 | **9** |
| 20 · Stage d’hiver (post) | 7,5 | 8 | 9 | 9 | **9** |
| Story 3 · Stage d’hiver | 7 | 8 | 9 | 9 | **9** |
| Reel 1 · La dérivée | 8 | 9 | — | — | **9** |
| Reel 2 · Ce que reçoivent les parents | 8,5 | 9 | — | — | **9** |
| Reel 3 · Méthode en 4 étapes | 9 | 9 | — | — | **9** |
| Légendes et calendrier | 8 | 9 | — | — | **9** |

## Détail des passes

### Post 12 · L’énigme de la semaine, collège : la corde autour de la Terre
- **Passe 1 (7/10)** : accroche forte (QCM lisible en vignette). Défauts : globe dessiné en « gribouillis » peu lisible ; schéma de l’indice raté (arcs aplatis, « h ? » mal placé) ; surtitre « 4E ET 3E » ; solution à 40 mots, avec une légende de calcul en 26 px illisible en vignette ; CTA final sans appel à s’abonner, alors que c’est l’objectif d’une énigme.
- **Passe 2 (8/10)** : globe redessiné (méridien et équateur), schéma de l’indice refait en cercles concentriques avec r et h ; calcul en 3 lignes sans légende ; pied « Une énigme par semaine : abonnez-vous ! » + « Un blocage ? » + téléphone. Défaut : le pied s’est cassé (un « > » parasite), car le générateur ne reconnaissait pas la classe `foot ff`.
- **Passe 3 (9/10)** : bug corrigé et contrôlé (le générateur refuse désormais un pied introuvable) ; slide 1 ramenée à 30 mots. Défaut restant : « Terre. » seul sur sa ligne dans la solution.
- **Passe 4 (9,5/10)** : espace insécable « la Terre » ; schéma de l’indice réduit pour aérer le haut de la slide.

### Post 13 · L’énigme de la semaine, lycée : plier une feuille jusqu’à la Lune
- **Passe 1 (7/10)** : « APRÈS N PLIAGES » (le n de la formule passé en capitale) ; même globe gribouillé ; vide sous la solution.
- **Passe 2 (8,5/10)** : n en minuscule italique ; Terre redessinée ; contenu centré.
- **Passe 3 (9/10)** : morale raccourcie (« En vrai, impossible de plier autant. Mais c’est ça, l’exponentielle ! ») ; la formulation évite d’affirmer un record de pliage invérifiable. 30 mots.

### Post 14 · L’énigme de la semaine, physique-chimie : le Soleil s’éteint
- **Passe 1 (7,5/10)** : très bonne accroche, contenu exact ; vide sous la solution ; CTA final générique.
- **Passe 2 (8,5/10)** : pied « abonnez-vous » commun aux énigmes ; contenu centré.
- **Passe 3 (9/10)** : slide 1 ramenée à 30 mots. La solution dit « environ 8 min 20 s » (500 s avec les valeurs arrondies, 499 s avec les valeurs précises).

### Post 15 · La copie corrigée, maths : (x + 3)²
- **Passe 1 (7/10)** : la copie Seyès est crédible ; mais le « + » chevauchait le titre de la slide 4 ; le « × » de « 2 × x × 3 » écrit en manuscrit se confondait avec la lettre x ; la mention « l’erreur la plus fréquente sur ce chapitre » est une statistique invérifiable (conformité) ; CTA à 44 mots.
- **Passe 2 (8/10)** : « × » passé en Inter : encore confondu avec x dans la vignette ; point d’interrogation rouge ajouté dans la marge (effet « copie corrigée » sans révéler la réponse).
- **Passe 3 (9/10)** : ligne remplacée par « Ici a = x et b = 3, donc 2ab = 6x. » ; mention « Exemple reconstitué, pas une vraie copie d’élève. » ; CTA resserré à 25 mots (prix 25 €/h + mention, WhatsApp).
- **Passe 4 (9/10)** : contrôle de la ligature « cœur » en grand format : correcte.

### Post 16 · La copie corrigée, physique-chimie : équilibrer une équation
- **Passe 1 (7/10)** : idée forte (tous les atomes sont comptés justes, mais H₄O₂ n’est pas de l’eau). Défauts : « + » sur « de l’eau » (slide 2) et sur le titre de la slide 4 ; « physique-/chimie » coupé ; étiquette « Une autre formule » floue.
- **Passe 2 (8/10)** : « + » déplacé ; étiquette « Plus de l’eau ».
- **Passe 3 (8,5/10)** : « physique-chimie » insécable ; texte ramené à 30 mots. Défaut : dans la copie, les vérifications « C : 1 = 1 H : 4 = 4… » se lisaient « 1 = 1 H » et la coche sortait de la feuille.
- **Passe 4 (9/10)** : espacement des trois vérifications corrigé, la coche est sur la feuille.

### Post 17 · Parents : 5 signes que votre enfant décroche en maths
- **Passe 1 (7,5/10)** : ton juste, conseils concrets « dès ce soir ». Défauts : bouton « Le 2 • signe » (l’exposant s’affichait comme un point) ; « il ne sait pas par où commencer » genré ; « comme à un élève » ambigu ; 35 à 37 mots par slide ; « + » sur le titre de la slide 7.
- **Passe 2 (8,5/10)** : boutons « Signe 2 », « Signe 3 »… ; formulations neutres (« tout bloque au démarrage : par où commencer ? », « demandez-lui de jouer le prof sur un exercice ») ; libellé « Souvent, c’est que ».
- **Passe 3 (8,5/10)** : textes à 30 mots ou moins ; slide 7 resserrée (prof à domicile, notion qui manque, suivi en ligne, 25 €/h + mention, WhatsApp). Défaut : le « + » de la couverture touchait « votre ».
- **Passe 4 (9/10)** : « + » posé à côté des pastilles 1 à 5 de la couverture.

### Post 18 · Ce que voit un parent après chaque cours
- **Passe 1 (6/10)** : le téléphone débordait du cadre (jusqu’à 151 px) et masquait le pied sur 4 slides sur 5.
- **Passe 2 (7,5/10)** : téléphone de hauteur fixe, écran qui « défile » d’une slide à l’autre (le compte rendu disparaît sur la slide 3 des progrès). Défaut : le contenu trop haut remontait sous le logo (surtitre collé).
- **Passe 3 (9/10)** : téléphone ramené à 760 px, centrage « sûr » ; slide 5 : « Paris et toute l’Île-de-France » en surtitre, liste « Cours à domicile · Séances de 2 h · Suivi en ligne inclus ». Mention « Exemple » visible sur chaque écran, élève fictive.
- **Passe 4 (9/10)** : « à revoir » insécable dans la bulle.

### Post 19 · 25 € de l’heure. Vraiment.
- **Passe 1 (7/10)** : accroche très lisible en vignette. Défauts : « + » sur « 50 % », « l’heure. » et « 35 € » ; slide 3 à 48 mots.
- **Passe 2 (8/10)** : titres limités à 800 px ; « + » dégagé.
- **Passe 3 (8,5/10)** : slide 3 refaite (« Inclus dans 25 € de l’heure » + mention en pastille jaune, 4 lignes courtes) ; renvoi « Les détails ? Sur WhatsApp. » sans calcul URSSAF. Défaut : « l’Île-/de-France » coupé.
- **Passe 4 (9/10)** : expression insécable.

### Post 20 et story 3 · Stage des vacances d’hiver
- **Passe 1 (7,5 et 7/10)** : dates exactes, offre conforme (5 × 2 h, à domicile, sans acompte). Défauts : pastille « 1 programme » maladroite ; 51 mots ; dates écrites « 8 → 12 » ; dans la story, le « + » sur « pour » et une grande zone vide en bas.
- **Passe 2 (8/10)** : « Zone C » dans la pastille, ligne unique « 5 séances de 2 h, sur ses points faibles », « 10 h de stage · Aucun acompte » à côté du prix ; story : semaines empilées, prix agrandi.
- **Passe 3 (9/10)** : 30 mots ; dates « 8 – 12 février » et « 15 – 19 février » ; « + » de la story remonté entre l’en-tête et le titre.
- **Passe 4 (9/10)** : titre du post agrandi pour réduire le vide sous le prix.

### Reels 1 à 3
- **Reel 1, passe 1 (8/10)** : la voix off disait « quand x avance d’un pas, la courbe monte de 6 » : c’est faux pour la courbe (seule la tangente monte exactement de 6). **Passe 2 (9/10)** : « à cet endroit, la courbe monte environ 6 fois plus vite que x n’avance ».
- **Reel 2, passe 1 (8,5/10)** : rappel ajouté : tourner uniquement dans l’espace « Élève démo », étiquette « Exemple » visible ; « dans les 24 h » au lieu de « le soir même » (conforme à l’offre). **Passe 2 (9/10)**.
- **Reel 3 (9/10)** : calcul vérifié ; réponse en m/s proposée pour les commentaires.

### Légendes et calendrier
- **Passe 1 (8/10)** : l’accroche du post 15 contenait « sur des milliers de copies chaque année » (statistique inventée) ; hashtag `#casse-tete` (le tiret coupe le hashtag sur Instagram).
- **Passe 2 (9/10)** : accroche remplacée par « C’est l’une des erreurs les plus classiques en calcul » ; `#cassetete` ; vérification : 8 hashtags par post au maximum, 2 à 4 de lieu, aucune mention de 100 € ou de 50 €.

## Points à valider par Hamza avant publication
1. **Dates du stage** : confirmées par trois sites concordants et par `strategie/offres-et-tarifs.md`, mais le site du ministère (education.gouv.fr) n’était pas accessible depuis cet environnement. Un coup d’œil de 30 secondes avant le 26 janvier.
2. **Affichage du prix** : les visuels n’affichent que « 25 € de l’heure, après crédit d’impôt immédiat », comme demandé. Le prix facturé (50 € de l’heure) doit rester lisible sur le site, les devis et les factures : c’est là qu’un parent ou un contrôle le cherchera.
3. **Police manuscrite** : les copies des posts 15 et 16 utilisent Caveat (Google Fonts), uniquement pour l’écriture de l’élève. Le reste suit la charte (Bricolage Grotesque + Inter).
4. **Espace de démonstration** : le post 18, le Reel 2 et la légende du post 18 promettent l’envoi d’un espace d’exemple à qui écrit « SUIVI ». Il doit exister avant le 28 janvier.
