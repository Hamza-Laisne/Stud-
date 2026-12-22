#!/usr/bin/env python3
"""Pages vides ou presque (pied de page seul) dans les PDF finis. Usage : python3 verifications/pages-blanches.py [dossier]"""
import glob, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
def f(p):
    t = subprocess.run(['pdftotext', p, '-'], capture_output=True, text=True).stdout.split('\f')[:-1]
    return p, len(t), [i for i, q in enumerate(t, 1) if i > 1 and len(q.split()) < 22]
n = v = 0
with ThreadPoolExecutor(4) as ex:
    for p, k, o in ex.map(f, sorted(glob.glob((sys.argv[1] if len(sys.argv) > 1 else 'pdf') + '/**/*.pdf', recursive=True))):
        n += k; v += len(o)
        if o: print('PAGE VIDE', p, o)
print(n, 'pages lues,', v, 'vide(s)')
