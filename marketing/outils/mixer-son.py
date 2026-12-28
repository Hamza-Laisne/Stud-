"""Mixe la bande son d'une vidéo : voix off, bruitages calés sur l'image, musique de fond.

Usage : python3 -I marketing/outils/mixer-son.py repères.json sortie.wav durée [musique.mp3]
repères.json : {"voix": [[chemin, début], ...], "sfx": [[t, nom, gain, vitesse], ...]}
La musique est baissée automatiquement pendant la voix, puis fondue à la fin.
"""
import json
import os
import subprocess
import sys

import numpy as np

SR = 44100
AUDIO = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'videos', 'audio')
# Bruitages ElevenLabs retenus (prise, décalage du début utile en s, gain de base)
SONS = {
    'pop': ('sfx-pop-b.mp3', 0.085, 0.55),
    'tick': ('sfx-tick-b.mp3', 0.0, 0.9),
    'ding': ('sfx-ding-b.mp3', 0.0, 2.6),
    'whoosh': ('sfx-whoosh-b.mp3', 0.08, 0.55),
    'joie': ('sfx-joie.mp3', 0.0, 0.5),
    'disque': ('sfx-disque.mp3', 0.24, 1.0),
    'trombone': ('sfx-trombone.mp3', 0.0, 0.4),
    'boing': ('sfx-boing.mp3', 0.267, 0.6),
    'deception': ('sfx-deception.mp3', 0.0, 0.5),
    'dun': ('sfx-dun.mp3', 0.0, 2.6),
}
MUSIQUE_GAIN = 0.32
MUSIQUE_SOUS_VOIX = 0.10


def lire(chemin, filtre=None):
    brut = subprocess.run(['ffmpeg', '-v', 'error', '-i', chemin, *(['-af', filtre] if filtre else []), '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'],
                          check=True, capture_output=True).stdout
    return np.frombuffer(brut, dtype=np.float32).reshape(-1, 2).copy()


def vitesse(son, v):
    if v == 1:
        return son
    n = int(len(son) / v)
    x = np.linspace(0, len(son) - 1, n)
    return np.stack([np.interp(x, np.arange(len(son)), son[:, c]) for c in range(2)], axis=1).astype(np.float32)


def poser(piste, son, t, gain):
    i = int(t * SR)
    if i >= len(piste):
        return
    j = min(len(piste), i + len(son))
    piste[i:j] += son[: j - i] * gain


def main():
    reperes = json.load(open(sys.argv[1]))
    sortie, duree = sys.argv[2], float(sys.argv[3])
    musique = sys.argv[4] if len(sys.argv) > 4 else None
    n = int(duree * SR)
    piste = np.zeros((n, 2), dtype=np.float32)

    cache = {}
    for t, nom, gain, v in reperes.get('sfx', []):
        fichier, debut, base = SONS[nom]
        if nom not in cache:
            s = lire(os.path.join(AUDIO, fichier))
            cache[nom] = s[int(debut * SR):]
        poser(piste, vitesse(cache[nom], v), t, gain * base)

    fin_voix = 0
    for k, (chemin, debut) in enumerate(reperes.get('voix') or []):
        voix = lire(chemin)
        poser(piste, voix, debut, 1.0)
        if k == 0:
            fin_voix = debut + len(voix) / SR  # la musique (si présente) est baissée sous la voix d'intro

    if musique:
        # La musique varie beaucoup en volume : on la rend régulière pour qu'elle ne couvre jamais le tic-tac.
        m = lire(musique, 'dynaudnorm=f=300:g=15:p=0.5')
        while len(m) < n:
            m = np.concatenate([m, m])
        m = m[:n]
        env = np.full(n, MUSIQUE_GAIN, dtype=np.float32)
        k = int((fin_voix + 0.2) * SR)
        env[:k] = MUSIQUE_SOUS_VOIX
        r = int(0.4 * SR)  # remontée douce après la voix
        env[k:k + r] = np.linspace(MUSIQUE_SOUS_VOIX, MUSIQUE_GAIN, len(env[k:k + r]))
        f = int(1.5 * SR)
        env[-f:] *= np.linspace(1, 0, f)
        piste += m * env[:, None]

    crete = np.abs(piste).max()
    if crete > 0.97:
        piste *= 0.97 / crete
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-i', '-', sortie],
                   input=piste.tobytes(), check=True)


if __name__ == '__main__':
    main()
