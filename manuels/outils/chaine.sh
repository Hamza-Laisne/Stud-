#!/bin/bash
# Chaîne complète pour des fiches, en parallèle : balises → calculs → PDF → mise en page → planche d'aperçu.
# Usage : bash manuels/outils/chaine.sh maths/5e 03 04   (APERCU=dossier pour les planches)
cd "$(dirname "$0")/.." || exit 1
d=$1; shift
une() {
  n=$1; f=$(ls $d/$n-*.md) || return; b=$(basename "$f" .md); t=_build/_un$n
  python3 outils/completer.py "$f" || return; python3 verifications/egalites.py "$f" | tail -12
  node outils/construire.js "$d/$n" 2>&1 | grep -v "No character\|chapitre(s)"
  rm -rf $t; mkdir -p $t; cp _build/$d/$b-corrige.html $t/; node verifications/mise-en-page.js $t | grep -v "^fin"; rm -rf $t
  [ -n "$APERCU" ] && rm -f "$APERCU"/pl$n-* && pdftoppm -r 62 -png "pdf/$d/$b-corrige.pdf" "$APERCU/pl$n" && montage "$APERCU"/pl$n-*.png -tile 5x -geometry +4+4 "$APERCU/planche-$n.png"
}
for n in "$@"; do
  while [ "$(jobs -rp | wc -l)" -ge 4 ]; do wait -n; done
  une "$n" > "/tmp/chaine-$n.log" 2>&1 &
done; wait
for n in "$@"; do cat "/tmp/chaine-$n.log"; rm "/tmp/chaine-$n.log"; done
