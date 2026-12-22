#!/bin/bash
# Chaîne complète pour des fiches : balises → calculs → PDF → mise en page → planches d'aperçu.
# Usage : bash manuels/outils/chaine.sh maths/5e 03 04   (APERCU=dossier pour les planches)
cd "$(dirname "$0")/.." || exit 1
d=$1; shift
for n in "$@"; do
  f=$(ls $d/$n-*.md) && python3 outils/completer.py "$f" && python3 verifications/egalites.py "$f" | tail -12
  node outils/construire.js "$d/$n" 2>&1 | grep -v "No character\|chapitre(s)"
  rm -rf _build/_un && mkdir -p _build/_un && cp _build/$d/$n-*-corrige.html _build/_un/ && node verifications/mise-en-page.js _build/_un | grep -v "^fin"
  [ -n "$APERCU" ] && b=$(basename "$f" .md) && rm -f "$APERCU"/pl$n-* && pdftoppm -r 62 -png "pdf/$d/$b-corrige.pdf" "$APERCU/pl$n" && \
    montage "$APERCU"/pl$n-*.png -tile 5x -geometry +4+4 "$APERCU/planche-$n.png" 2>/dev/null
done; rm -rf _build/_un
