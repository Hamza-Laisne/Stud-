# Manuels Stud+

Collection complète de cours et d’exercices corrigés, de la 6ᵉ à la terminale, en mathématiques et en physique-chimie. L’objectif : qu’un élève de Stud+ trouve tout au même endroit, sans avoir besoin d’un autre manuel.

Tout le contenu est rédigé pour Stud+, à partir des programmes officiels de l’Éducation nationale. Aucun exercice n’est copié d’un manuel ou d’un site.

## Où sont les fichiers

- `maths/<niveau>/` et `physique-chimie/<niveau>/` : les chapitres en texte (un fichier `.md` par chapitre). C’est là qu’on écrit et qu’on corrige.
- `pdf/` : les PDF fabriqués par l’outil. Ils ne sont pas enregistrés sur GitHub : les versions à jour sont sur Google Drive, dossier « Stud+ Manuels ». Deux par chapitre :
  - `chapitre.pdf` : version **élève** (cours + exercices, sans les corrigés) ;
  - `chapitre-corrige.pdf` : version **complète**, avec tous les corrigés à la fin.
- `outils/` : le programme qui fabrique les PDF.
- `verifications/` : contrôle des calculs (`egalites.py`, `series-2de.py`, `series-1re.py`, `python-1re.py`, `sujets-tle.py`…) et de la mise en page (`mise-en-page.js`).

## Fabriquer les PDF

```
cd manuels/outils && npm install && cd ../..
node manuels/outils/construire.js                  # tous les chapitres
node manuels/outils/construire.js maths/1re-spe    # un seul niveau
```

Le programme refuse de fabriquer un chapitre si un exercice n’a pas de corrigé.

## Écrire un chapitre

```
---
titre: Dérivation
niveau: 1re spécialité
matiere: maths            (ou physique-chimie)
numero: 3
objectifs: Objectif 1 | Objectif 2 | Objectif 3
---

## Le cours
### 1. Titre de partie
::: def Titre facultatif       (aussi : prop, thm, methode, exemple, attention, rappel, astuce, formule, histoire)
Texte, formules entre $...$ ou $$...$$
:::

## Exercices
### Niveau 1 · Titre du groupe
#### Exercice Titre facultatif {Échauffement}
Énoncé…
::: corrige
Corrigé détaillé…
:::
```

Étiquettes conseillées : `{Échauffement}`, `{Approfondissement}`, `{Contrôle}`, `{Algorithmique}`, `{Brevet}`, `{Bac}`.

Chaque chapitre suit le même plan : le cours (définitions, propriétés, méthodes, exemples, erreurs fréquentes), puis une vingtaine d’exercices ou plus, du plus simple au type contrôle, tous corrigés pas à pas.

## Programmes officiels

Chaque niveau suit le programme officiel en vigueur. Les textes de référence utilisés sont rangés dans `programmes/`.

## Plan de la collection

✅ écrit · ⬜ à écrire

### Mathématiques

**6ᵉ** (programme 2025) ✅ Nombres entiers et décimaux · ✅ Addition, soustraction, multiplication · ✅ Division · ✅ Fractions : le sens · ✅ Fractions : comparer et calculer · ✅ Pourcentages · ✅ Proportionnalité et échelles · ✅ Problèmes et motifs · ✅ Longueurs, périmètres et cercle · ✅ Aires et volumes · ✅ Durées et horaires · ✅ Distances, cercles et disques · ✅ Angles · ✅ Médiatrice et bissectrice · ✅ Triangles · ✅ Symétrie axiale · ✅ Vision dans l’espace · ✅ Données et tableaux · ✅ Probabilités · ✅ Pensée informatique

**5ᵉ** (programme 2026) ✅ Enchaîner les opérations · ✅ Multiples, diviseurs et divisibilité · ✅ Nombres relatifs · ✅ Additionner et soustraire des relatifs · ✅ Fractions · ✅ Carrés et cubes · ✅ Calcul littéral · ✅ Équations · ✅ Proportionnalité et pourcentages · ✅ Grandeurs en fonction d’autres · ✅ Repérage · ✅ Angles et parallélisme · ✅ Triangles · ✅ Parallélogrammes · ✅ Symétrie centrale · ✅ Prismes et cylindres · ✅ Statistiques · ✅ Probabilités · ✅ Algorithmique et programmation

**4ᵉ** (programme 2020) ✅ Multiplier et diviser des nombres relatifs · ✅ Nombres premiers · ✅ Comparer, additionner et soustraire des fractions · ✅ Multiplier et diviser des fractions · ✅ Puissances d’un nombre · ✅ Puissances de 10 et notation scientifique · ✅ Racine carrée et théorème de Pythagore · ✅ Démontrer qu’un triangle est rectangle · ✅ Calcul littéral · ✅ Équations du premier degré · ✅ Proportionnalité · ✅ Vitesses, débits et autres grandeurs composées · ✅ Triangles égaux · ✅ Théorème de Thalès · ✅ Cosinus d’un angle aigu · ✅ Translation · ✅ Agrandissement et réduction · ✅ Pyramides, cônes et repérage dans l’espace · ✅ Statistiques · ✅ Probabilités · ✅ Dépendance de deux grandeurs · ✅ Algorithmique et programmation

**3ᵉ** (programme 2020) ✅ Arithmétique · ✅ Fractions, puissances et racines carrées · ✅ Calcul littéral : développer · ✅ Calcul littéral : factoriser · ✅ Équations · ✅ Notion de fonction · ✅ Fonctions linéaires et pourcentages · ✅ Fonctions affines · ✅ Théorème de Thalès · ✅ Triangles semblables · ✅ Trigonométrie · ✅ Homothétie · ✅ Rotation, frises et pavages · ✅ Agrandissement et réduction · ✅ Sphère et boule · ✅ Grandeurs composées · ✅ Statistiques · ✅ Probabilités · ✅ Algorithmique et programmation · ✅ Sujets de brevet (dossier `maths/3e-brevet`)

**2ⁿᵈᵉ** (programme 2026) ✅ Arithmétique · ✅ Ensembles de nombres et intervalles · ✅ Valeur absolue et encadrements · ✅ Fractions, puissances et racines carrées · ✅ Calcul littéral et identités remarquables · ✅ Équations · ✅ Inégalités et inéquations · ✅ Notion de fonction · ✅ Fonctions affines · ✅ Variations et extremums · ✅ Fonctions de référence · ✅ Tableaux de signes · ✅ Vecteurs · ✅ Vecteurs et coordonnées · ✅ Droites du plan · ✅ Proportions et évolutions · ✅ Statistiques · ✅ Tableaux croisés et fréquences · ✅ Probabilités · ✅ Probabilités conditionnelles · ✅ Programmer en Python · ✅ Logique et raisonnement

**1ʳᵉ spécialité** (programme 2026) ✅ Suites numériques · ✅ Suites arithmétiques · ✅ Suites géométriques · ✅ Fonctions du second degré · ✅ Équations et inéquations du second degré · ✅ Nombre dérivé et tangente · ✅ Fonction dérivée · ✅ Variations, parité et optimisation · ✅ Fonction exponentielle · ✅ Trigonométrie · ✅ Produit scalaire · ✅ Géométrie repérée · ✅ Probabilités conditionnelles et indépendance · ✅ Variables aléatoires · ✅ Ensembles, logique et raisonnement · ✅ Algorithmique : les listes en Python · ✅ Automatismes de l’épreuve anticipée

**Terminale spécialité** (programme de 2019, en vigueur jusqu’au bac 2027 ; le nouveau, BO n° 14 du 2 avril 2026, arrive à la rentrée 2027) ✅ Récurrence · ✅ Limites de suites · ✅ Limites de fonctions · ✅ Continuité · ✅ Dérivation et convexité · ✅ Logarithme népérien · ✅ Fonctions sinus et cosinus · ✅ Primitives et équations différentielles · ✅ Calcul intégral · ✅ Combinatoire et dénombrement · ✅ Loi binomiale · ✅ Sommes de variables aléatoires · ✅ Concentration et loi des grands nombres · ✅ Vecteurs droites et plans de l’espace · ✅ Orthogonalité et distances · ✅ Représentations paramétriques et équations cartésiennes · ✅ 12 sujets de bac 2026 (`maths/tle-annales`)

### Physique-chimie

**6ᵉ** (sciences et technologie, cycle 3) ✅ Matière et matériaux · ✅ Changements d’état · ✅ Masse et volume · ✅ Mélanges · ✅ Transformations chimiques et sécurité · ✅ Mouvements et vitesse · ✅ Lumière, ombres et saisons · ✅ Énergie · ✅ Circuits électriques · ✅ Signaux et information · ✅ Terre, système solaire et climat

**5ᵉ** ✅ États et particules · ✅ Changements d’état · ✅ Masse et volume · ✅ Mélanges et corps purs · ✅ Dissolution et solubilité · ✅ Transformations chimiques · ✅ Mouvement et vitesse · ✅ Actions et interactions · ✅ Énergie · ✅ Température et énergie thermique · ✅ Circuits en série et en dérivation · ✅ Intensité et tension (première approche) · ✅ Lumière et ombres · ✅ Signaux sonores · ✅ Système solaire et Univers

**4ᵉ** ✅ Masse volumique · ✅ Air et gaz · ✅ Solubilité et miscibilité · ✅ Molécules et atomes · ✅ Transformations et équations · ✅ Combustions et effet de serre · ✅ Structure de l’Univers · ✅ Mouvement et vitesse · ✅ Interactions et forces · ✅ Énergie et conversions · ✅ Lois des tensions · ✅ Lois des intensités · ✅ Loi d’Ohm · ✅ Vitesse et fréquence des sons · ✅ Vitesse de la lumière

**3ᵉ** ✅ L’atome · ✅ Les ions · ✅ pH, acides et bases · ✅ Acides, métaux et corrosion · ✅ La matière dans l’Univers · ✅ Masse volumique · ✅ Mouvement et vitesse · ✅ Forces · ✅ Gravitation universelle · ✅ Poids et masse · ✅ Énergie cinétique et potentielle · ✅ Sources et conservation de l’énergie · ✅ Lois de l’électricité · ✅ Puissance et énergie électriques · ✅ Signaux et information · ⬜ Sujets de brevet

**2ⁿᵈᵉ** ✅ Corps purs, mélanges et identification · ✅ Solutions aqueuses et concentration en masse · ✅ Dosage par étalonnage · ✅ Mesures et incertitudes · ✅ Le noyau de l’atome · ✅ Le cortège électronique et le tableau périodique · ✅ Des entités stables, ions et molécules · ✅ Compter les entités, la mole · ✅ Les transformations physiques · ✅ Les transformations chimiques · ✅ Synthèse d’une espèce chimique · ✅ Les transformations nucléaires · ✅ Décrire un mouvement · ✅ Modéliser une action par une force · ✅ Le principe d’inertie · ✅ Émission et perception d’un son · ✅ Lumière et spectres · ✅ Réflexion, réfraction et dispersion · ✅ Lentilles, images et œil · ✅ Lois de l’électricité et caractéristiques · ✅ Les capteurs électriques

**1ʳᵉ spécialité** (programme 2019) ✅ Quantité de matière, masse et volume molaires · ✅ Concentration en quantité de matière · ✅ Absorbance et couleur d’une solution · ✅ Évolution d’un système et avancement · ✅ Les réactions d’oxydoréduction · ✅ Titrage avec suivi colorimétrique · ✅ Structure et polarité des entités · ✅ Cohésion de la matière et dissolution · ✅ Solubilité, extraction et savons · ✅ Structure des entités organiques · ✅ Synthèse d’espèces chimiques organiques · ✅ Combustions et énergie · ✅ Interactions fondamentales et champs · ✅ Description d’un fluide au repos · ✅ Mouvement d’un système et forces · ✅ Aspects énergétiques des phénomènes électriques · ✅ Aspects énergétiques des phénomènes mécaniques · ✅ Ondes mécaniques · ✅ Images et lentille mince convergente · ✅ Images et couleurs · ✅ Modèles ondulatoire et particulaire de la lumière · ✅ Mesures et incertitudes

**Terminale spécialité** (programme 2019) ✅ Transformations acide-base · ✅ Analyser un système par des méthodes physiques · ✅ Titrages pH-métrique et conductimétrique · ✅ Suivi temporel et cinétique chimique · ✅ Mécanismes réactionnels · ✅ Transformations nucléaires · ✅ Évolution spontanée d’un système chimique · ✅ Piles électrochimiques · ✅ Force des acides et des bases · ✅ Électrolyse et stockage d’énergie · ✅ Structure et optimisation en chimie organique · ✅ Stratégies de synthèse en plusieurs étapes · ✅ Décrire un mouvement · ✅ Deuxième loi de Newton · ✅ Mouvement dans un champ uniforme · ✅ Mouvement dans un champ de gravitation · ✅ Écoulement d’un fluide · ✅ Le modèle du gaz parfait · ✅ Premier principe et transferts thermiques · ✅ Bilan de la Terre et refroidissement d’un corps · ✅ Intensité sonore et effet Doppler · ✅ Diffraction et interférences · ✅ La lunette astronomique · ✅ Le photon et l’effet photoélectrique · ✅ Circuit RC et capteurs capacitifs · ✅ Mesures et incertitudes · ⬜ Sujets type bac
