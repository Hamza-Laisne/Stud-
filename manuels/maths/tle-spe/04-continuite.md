---
titre: Continuité
niveau: Terminale spécialité
matiere: maths
numero: 4
objectifs: Reconnaître une fonction continue | Démontrer qu’une équation f(x) = k a une solution | Encadrer une solution | Étudier une suite définie par une fonction
---

## Le cours

### 1. Fonction continue

::: def
$f$ est une fonction définie sur un intervalle $I$ et $a$ est un réel de $I$.
- $f$ est **continue en $a$** si $\displaystyle\lim_{x \to a} f(x) = f(a)$.
- $f$ est **continue sur $I$** si elle est continue en tout réel de $I$.
:::

Graphiquement, une fonction est continue sur un intervalle si sa courbe se trace sans lever le crayon.

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 188 166" width="188" height="166" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="142.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="40.0" y1="12.0" x2="40.0" y2="142.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="66.0" y1="12.0" x2="66.0" y2="142.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="92.0" y1="12.0" x2="92.0" y2="142.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="118.0" y1="12.0" x2="118.0" y2="142.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="144.0" y1="12.0" x2="144.0" y2="142.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="170.0" y1="12.0" x2="170.0" y2="142.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="142.0" x2="170.0" y2="142.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="116.0" x2="170.0" y2="116.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="90.0" x2="170.0" y2="90.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="64.0" x2="170.0" y2="64.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="38.0" x2="170.0" y2="38.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="170.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="116.0" x2="179.0" y2="116.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="66.0" y1="142.0" x2="66.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M174.0 112.0L180.0 116.0L174.0 120.0M62.0 8.0L66.0 2.0L70.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="24.4,15.1 25.0,16.6 25.5,18.0 26.1,19.5 26.7,20.9 27.2,22.3 27.8,23.7 28.3,25.1 28.9,26.4 29.5,27.8 30.0,29.2 30.6,30.5 31.2,31.8 31.7,33.1 32.3,34.4 32.8,35.7 33.4,37.0 34.0,38.3 34.5,39.5 35.1,40.7 35.7,42.0 36.2,43.2 36.8,44.4 37.4,45.6 37.9,46.8 38.5,47.9 39.0,49.1 39.6,50.2 40.2,51.3 40.7,52.5 41.3,53.6 41.9,54.7 42.4,55.7 43.0,56.8 43.6,57.9 44.1,58.9 44.7,59.9 45.2,61.0 45.8,62.0 46.4,63.0 46.9,63.9 47.5,64.9 48.1,65.9 48.6,66.8 49.2,67.8 49.8,68.7 50.3,69.6 50.9,70.5 51.4,71.4 52.0,72.2 52.6,73.1 53.1,73.9 53.7,74.8 54.3,75.6 54.8,76.4 55.4,77.2 55.9,78.0 56.5,78.8 57.1,79.5 57.6,80.3 58.2,81.0 58.8,81.8 59.3,82.5 59.9,83.2 60.5,83.9 61.0,84.5 61.6,85.2 62.1,85.9 62.7,86.5 63.3,87.1 63.8,87.7 64.4,88.3 65.0,88.9 65.5,89.5 66.1,90.1 66.7,90.6 67.2,91.2 67.8,91.7 68.3,92.2 68.9,92.7 69.5,93.2 70.0,93.7 70.6,94.2 71.2,94.6 71.7,95.1 72.3,95.5 72.8,95.9 73.4,96.4 74.0,96.8 74.5,97.1 75.1,97.5 75.7,97.9 76.2,98.2 76.8,98.6 77.4,98.9 77.9,99.2 78.5,99.5 79.0,99.8 79.6,100.0 80.2,100.3 80.7,100.6 81.3,100.8 81.9,101.0 82.4,101.2 83.0,101.4 83.5,101.6 84.1,101.8 84.7,102.0 85.2,102.1 85.8,102.3 86.4,102.4 86.9,102.5 87.5,102.6 88.1,102.7 88.6,102.8 89.2,102.8 89.7,102.9 90.3,102.9 90.9,103.0 91.4,103.0 92.0,103.0 92.6,103.0 93.1,103.0 93.7,102.9 94.3,102.9 94.8,102.8 95.4,102.8 95.9,102.7 96.5,102.6 97.1,102.5 97.6,102.4 98.2,102.3 98.8,102.1 99.3,102.0 99.9,101.8 100.4,101.6 101.0,101.4 101.6,101.2 102.1,101.0 102.7,100.8 103.3,100.6 103.8,100.3 104.4,100.0 105.0,99.8 105.5,99.5 106.1,99.2 106.6,98.9 107.2,98.6 107.8,98.2 108.3,97.9 108.9,97.5 109.5,97.1 110.0,96.8 110.6,96.4 111.2,95.9 111.7,95.5 112.3,95.1 112.8,94.6 113.4,94.2 114.0,93.7 114.5,93.2 115.1,92.7 115.7,92.2 116.2,91.7 116.8,91.2 117.4,90.6 117.9,90.1 118.5,89.5 119.0,88.9 119.6,88.3 120.2,87.7 120.7,87.1 121.3,86.5 121.9,85.9 122.4,85.2 123.0,84.5 123.5,83.9 124.1,83.2 124.7,82.5 125.2,81.8 125.8,81.0 126.4,80.3 126.9,79.5 127.5,78.8 128.1,78.0 128.6,77.2 129.2,76.4 129.7,75.6 130.3,74.8 130.9,73.9 131.4,73.1 132.0,72.2 132.6,71.4 133.1,70.5 133.7,69.6 134.2,68.7 134.8,67.8 135.4,66.8 135.9,65.9 136.5,64.9 137.1,63.9 137.6,63.0 138.2,62.0 138.8,61.0 139.3,59.9 139.9,58.9 140.4,57.9 141.0,56.8 141.6,55.7 142.1,54.7 142.7,53.6 143.3,52.5 143.8,51.3 144.4,50.2 145.0,49.1 145.5,47.9 146.1,46.8 146.6,45.6 147.2,44.4 147.8,43.2 148.3,42.0 148.9,40.7 149.5,39.5 150.0,38.3 150.6,37.0 151.2,35.7 151.7,34.4 152.3,33.1 152.8,31.8 153.4,30.5 154.0,29.2 154.5,27.8 155.1,26.4 155.7,25.1 156.2,23.7 156.8,22.3 157.3,20.9 157.9,19.5 158.5,18.0 159.0,16.6 159.6,15.1" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="40.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="118.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="144.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="170.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="60.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="60.0" y="98.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="60.0" y="68.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="60.0" y="42.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="60.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="61.0" y="111.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text></svg><figcaption>Continue</figcaption></figure><figure class="fig"><svg viewBox="0 0 188 166" width="188" height="166" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="142.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="40.0" y1="12.0" x2="40.0" y2="142.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="66.0" y1="12.0" x2="66.0" y2="142.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="92.0" y1="12.0" x2="92.0" y2="142.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="118.0" y1="12.0" x2="118.0" y2="142.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="144.0" y1="12.0" x2="144.0" y2="142.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="170.0" y1="12.0" x2="170.0" y2="142.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="142.0" x2="170.0" y2="142.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="116.0" x2="170.0" y2="116.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="90.0" x2="170.0" y2="90.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="64.0" x2="170.0" y2="64.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="38.0" x2="170.0" y2="38.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="170.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="116.0" x2="179.0" y2="116.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="66.0" y1="142.0" x2="66.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M174.0 112.0L180.0 116.0L174.0 120.0M62.0 8.0L66.0 2.0L70.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="14.0,116.0 14.3,115.8 14.6,115.7 15.0,115.5 15.3,115.4 15.6,115.2 15.9,115.0 16.3,114.9 16.6,114.7 16.9,114.5 17.2,114.4 17.6,114.2 17.9,114.0 18.2,113.9 18.6,113.7 18.9,113.6 19.2,113.4 19.5,113.2 19.9,113.1 20.2,112.9 20.5,112.8 20.8,112.6 21.1,112.4 21.5,112.3 21.8,112.1 22.1,111.9 22.4,111.8 22.8,111.6 23.1,111.5 23.4,111.3 23.8,111.1 24.1,111.0 24.4,110.8 24.7,110.6 25.1,110.5 25.4,110.3 25.7,110.1 26.0,110.0 26.4,109.8 26.7,109.7 27.0,109.5 27.3,109.3 27.6,109.2 28.0,109.0 28.3,108.9 28.6,108.7 28.9,108.5 29.3,108.4 29.6,108.2 29.9,108.0 30.2,107.9 30.6,107.7 30.9,107.5 31.2,107.4 31.6,107.2 31.9,107.1 32.2,106.9 32.5,106.7 32.9,106.6 33.2,106.4 33.5,106.2 33.8,106.1 34.1,105.9 34.5,105.8 34.8,105.6 35.1,105.4 35.5,105.3 35.8,105.1 36.1,105.0 36.4,104.8 36.8,104.6 37.1,104.5 37.4,104.3 37.7,104.1 38.0,104.0 38.4,103.8 38.7,103.6 39.0,103.5 39.4,103.3 39.7,103.2 40.0,103.0 40.3,102.8 40.6,102.7 41.0,102.5 41.3,102.4 41.6,102.2 42.0,102.0 42.3,101.9 42.6,101.7 42.9,101.5 43.2,101.4 43.6,101.2 43.9,101.0 44.2,100.9 44.5,100.7 44.9,100.6 45.2,100.4 45.5,100.2 45.9,100.1 46.2,99.9 46.5,99.8 46.8,99.6 47.1,99.4 47.5,99.3 47.8,99.1 48.1,98.9 48.4,98.8 48.8,98.6 49.1,98.5 49.4,98.3 49.8,98.1 50.1,98.0 50.4,97.8 50.7,97.6 51.1,97.5 51.4,97.3 51.7,97.1 52.0,97.0 52.4,96.8 52.7,96.7 53.0,96.5 53.3,96.3 53.6,96.2 54.0,96.0 54.3,95.9 54.6,95.7 54.9,95.5 55.3,95.4 55.6,95.2 55.9,95.0 56.2,94.9 56.6,94.7 56.9,94.5 57.2,94.4 57.6,94.2 57.9,94.1 58.2,93.9 58.5,93.7 58.9,93.6 59.2,93.4 59.5,93.2 59.8,93.1 60.1,92.9 60.5,92.8 60.8,92.6 61.1,92.4 61.4,92.3 61.8,92.1 62.1,92.0 62.4,91.8 62.8,91.6 63.1,91.5 63.4,91.3 63.7,91.1 64.1,91.0 64.4,90.8 64.7,90.6 65.0,90.5 65.3,90.3 65.7,90.2 66.0,90.0 66.3,89.8 66.7,89.7 67.0,89.5 67.3,89.4 67.6,89.2 68.0,89.0 68.3,88.9 68.6,88.7 68.9,88.5 69.2,88.4 69.6,88.2 69.9,88.0 70.2,87.9 70.5,87.7 70.9,87.6 71.2,87.4 71.5,87.2 71.8,87.1 72.2,86.9 72.5,86.8 72.8,86.6 73.2,86.4 73.5,86.3 73.8,86.1 74.1,85.9 74.5,85.8 74.8,85.6 75.1,85.5 75.4,85.3 75.8,85.1 76.1,85.0 76.4,84.8 76.7,84.6 77.0,84.5 77.4,84.3 77.7,84.1 78.0,84.0 78.4,83.8 78.7,83.7 79.0,83.5 79.3,83.3 79.6,83.2 80.0,83.0 80.3,82.9 80.6,82.7 81.0,82.5 81.3,82.4 81.6,82.2 81.9,82.0 82.2,81.9 82.6,81.7 82.9,81.5 83.2,81.4 83.5,81.2 83.9,81.1 84.2,80.9 84.5,80.7 84.9,80.6 85.2,80.4 85.5,80.2 85.8,80.1 86.1,79.9 86.5,79.8 86.8,79.6 87.1,79.4 87.5,79.3 87.8,79.1 88.1,79.0 88.4,78.8 88.8,78.6 89.1,78.5 89.4,78.3 89.7,78.1 90.0,78.0 90.4,77.8 90.7,77.6 91.0,77.5 91.4,77.3 91.7,77.2 92.0,77.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><polyline points="92.0,51.0 92.3,50.8 92.6,50.7 93.0,50.5 93.3,50.4 93.6,50.2 94.0,50.0 94.3,49.9 94.6,49.7 94.9,49.5 95.2,49.4 95.6,49.2 95.9,49.0 96.2,48.9 96.5,48.7 96.9,48.6 97.2,48.4 97.5,48.2 97.9,48.1 98.2,47.9 98.5,47.8 98.8,47.6 99.1,47.4 99.5,47.3 99.8,47.1 100.1,46.9 100.5,46.8 100.8,46.6 101.1,46.5 101.4,46.3 101.8,46.1 102.1,46.0 102.4,45.8 102.7,45.6 103.0,45.5 103.4,45.3 103.7,45.1 104.0,45.0 104.4,44.8 104.7,44.7 105.0,44.5 105.3,44.3 105.6,44.2 106.0,44.0 106.3,43.9 106.6,43.7 107.0,43.5 107.3,43.4 107.6,43.2 107.9,43.0 108.2,42.9 108.6,42.7 108.9,42.5 109.2,42.4 109.5,42.2 109.9,42.1 110.2,41.9 110.5,41.7 110.9,41.6 111.2,41.4 111.5,41.2 111.8,41.1 112.1,40.9 112.5,40.8 112.8,40.6 113.1,40.4 113.5,40.3 113.8,40.1 114.1,40.0 114.4,39.8 114.8,39.6 115.1,39.5 115.4,39.3 115.7,39.1 116.0,39.0 116.4,38.8 116.7,38.6 117.0,38.5 117.4,38.3 117.7,38.2 118.0,38.0 118.3,37.8 118.7,37.7 119.0,37.5 119.3,37.4 119.6,37.2 120.0,37.0 120.3,36.9 120.6,36.7 120.9,36.5 121.2,36.4 121.6,36.2 121.9,36.0 122.2,35.9 122.5,35.7 122.9,35.6 123.2,35.4 123.5,35.2 123.8,35.1 124.2,34.9 124.5,34.8 124.8,34.6 125.2,34.4 125.5,34.3 125.8,34.1 126.1,33.9 126.5,33.8 126.8,33.6 127.1,33.5 127.4,33.3 127.8,33.1 128.1,33.0 128.4,32.8 128.7,32.6 129.1,32.5 129.4,32.3 129.7,32.1 130.0,32.0 130.3,31.8 130.7,31.7 131.0,31.5 131.3,31.3 131.7,31.2 132.0,31.0 132.3,30.9 132.6,30.7 132.9,30.5 133.3,30.4 133.6,30.2 133.9,30.0 134.2,29.9 134.6,29.7 134.9,29.5 135.2,29.4 135.6,29.2 135.9,29.1 136.2,28.9 136.5,28.7 136.8,28.6 137.2,28.4 137.5,28.2 137.8,28.1 138.2,27.9 138.5,27.8 138.8,27.6 139.1,27.4 139.4,27.3 139.8,27.1 140.1,27.0 140.4,26.8 140.8,26.6 141.1,26.5 141.4,26.3 141.7,26.1 142.0,26.0 142.4,25.8 142.7,25.6 143.0,25.5 143.3,25.3 143.7,25.2 144.0,25.0 144.3,24.8 144.7,24.7 145.0,24.5 145.3,24.4 145.6,24.2 146.0,24.0 146.3,23.9 146.6,23.7 146.9,23.5 147.2,23.4 147.6,23.2 147.9,23.0 148.2,22.9 148.5,22.7 148.9,22.6 149.2,22.4 149.5,22.2 149.8,22.1 150.2,21.9 150.5,21.8 150.8,21.6 151.2,21.4 151.5,21.3 151.8,21.1 152.1,20.9 152.5,20.8 152.8,20.6 153.1,20.5 153.4,20.3 153.8,20.1 154.1,20.0 154.4,19.8 154.7,19.6 155.0,19.5 155.4,19.3 155.7,19.1 156.0,19.0 156.3,18.8 156.7,18.7 157.0,18.5 157.3,18.3 157.7,18.2 158.0,18.0 158.3,17.9 158.6,17.7 159.0,17.5 159.3,17.4 159.6,17.2 159.9,17.0 160.2,16.9 160.6,16.7 160.9,16.5 161.2,16.4 161.5,16.2 161.9,16.1 162.2,15.9 162.5,15.7 162.8,15.6 163.2,15.4 163.5,15.2 163.8,15.1 164.2,14.9 164.5,14.8 164.8,14.6 165.1,14.4 165.5,14.3 165.8,14.1 166.1,14.0 166.4,13.8 166.8,13.6 167.1,13.5 167.4,13.3 167.7,13.1 168.0,13.0 168.4,12.8 168.7,12.6 169.0,12.5 169.3,12.3 169.7,12.2 170.0,12.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><line x1="92.0" y1="77.0" x2="92.0" y2="51.0" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="5 4"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="40.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="92.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="118.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="144.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="170.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="60.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="60.0" y="90.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="60.0" y="68.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="60.0" y="42.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="60.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="61.0" y="111.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><circle cx="92.0" cy="51.0" r="3.4" fill="#0A0F1F"/></svg><figcaption>Non continue en 1</figcaption></figure></div>


::: prop
- Les fonctions polynômes, la fonction racine carrée, l’exponentielle, la valeur absolue, le sinus et le cosinus sont continues sur leur ensemble de définition.
- La somme, le produit, le quotient (là où le dénominateur ne s’annule pas) et la composée de fonctions continues sont des fonctions continues.
- Toute fonction **dérivable** sur un intervalle est **continue** sur cet intervalle.
:::

::: attention
La réciproque est fausse : la fonction valeur absolue est continue en $0$, mais elle n’y est pas dérivable.
:::

### 2. Théorème des valeurs intermédiaires

::: thm Valeurs intermédiaires (TVI)
$f$ est une fonction **continue** sur un intervalle $[a \,;\, b]$. Pour tout réel $k$ compris entre $f(a)$ et $f(b)$, l’équation $f(x) = k$ a **au moins une** solution dans $[a \,;\, b]$.
:::

::: thm Cas d’une fonction strictement monotone
$f$ est une fonction **continue et strictement monotone** sur $[a \,;\, b]$. Pour tout réel $k$ compris entre $f(a)$ et $f(b)$, l’équation $f(x) = k$ a **une unique** solution dans $[a \,;\, b]$.
:::

<div style="display:flex;flex-wrap:wrap;gap:8px 26px;justify-content:center;align-items:flex-end"><figure class="fig"><svg viewBox="0 0 252 176" width="252" height="176" font-family="Inter"><line x1="38.0" y1="12.0" x2="38.0" y2="152.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="66.0" y1="12.0" x2="66.0" y2="152.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="94.0" y1="12.0" x2="94.0" y2="152.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="122.0" y1="12.0" x2="122.0" y2="152.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="150.0" y1="12.0" x2="150.0" y2="152.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="178.0" y1="12.0" x2="178.0" y2="152.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="206.0" y1="12.0" x2="206.0" y2="152.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="234.0" y1="12.0" x2="234.0" y2="152.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="152.0" x2="234.0" y2="152.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="124.0" x2="234.0" y2="124.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="96.0" x2="234.0" y2="96.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="68.0" x2="234.0" y2="68.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="40.0" x2="234.0" y2="40.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="234.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="152.0" x2="243.0" y2="152.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="152.0" x2="38.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M238.0 148.0L244.0 152.0L238.0 156.0M34.0 8.0L38.0 2.0L42.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="66.0,124.0 66.6,122.5 67.2,121.0 67.8,119.4 68.3,117.9 68.9,116.4 69.5,114.9 70.1,113.4 70.7,111.9 71.2,110.4 71.8,108.9 72.4,107.4 73.0,106.0 73.6,104.5 74.2,103.0 74.8,101.6 75.3,100.2 75.9,98.8 76.5,97.4 77.1,96.0 77.7,94.6 78.2,93.2 78.8,91.9 79.4,90.6 80.0,89.3 80.6,88.0 81.2,86.7 81.8,85.5 82.3,84.2 82.9,83.0 83.5,81.8 84.1,80.7 84.7,79.5 85.2,78.4 85.8,77.3 86.4,76.2 87.0,75.2 87.6,74.1 88.2,73.1 88.8,72.2 89.3,71.2 89.9,70.3 90.5,69.4 91.1,68.5 91.7,67.7 92.2,66.9 92.8,66.1 93.4,65.3 94.0,64.6 94.6,63.9 95.2,63.2 95.8,62.6 96.3,62.0 96.9,61.4 97.5,60.9 98.1,60.3 98.7,59.8 99.2,59.4 99.8,59.0 100.4,58.6 101.0,58.2 101.6,57.9 102.2,57.6 102.8,57.3 103.3,57.0 103.9,56.8 104.5,56.7 105.1,56.5 105.7,56.4 106.2,56.3 106.8,56.2 107.4,56.2 108.0,56.2 108.6,56.2 109.2,56.3 109.8,56.4 110.3,56.5 110.9,56.6 111.5,56.8 112.1,57.0 112.7,57.2 113.2,57.5 113.8,57.7 114.4,58.0 115.0,58.4 115.6,58.7 116.2,59.1 116.8,59.5 117.3,59.9 117.9,60.4 118.5,60.8 119.1,61.3 119.7,61.8 120.2,62.4 120.8,62.9 121.4,63.5 122.0,64.1 122.6,64.7 123.2,65.3 123.8,65.9 124.3,66.6 124.9,67.3 125.5,68.0 126.1,68.7 126.7,69.4 127.2,70.1 127.8,70.8 128.4,71.6 129.0,72.4 129.6,73.1 130.2,73.9 130.8,74.7 131.3,75.5 131.9,76.3 132.5,77.1 133.1,77.9 133.7,78.7 134.2,79.5 134.8,80.4 135.4,81.2 136.0,82.0 136.6,82.8 137.2,83.6 137.8,84.5 138.3,85.3 138.9,86.1 139.5,86.9 140.1,87.7 140.7,88.5 141.2,89.3 141.8,90.1 142.4,90.9 143.0,91.6 143.6,92.4 144.2,93.2 144.8,93.9 145.3,94.6 145.9,95.3 146.5,96.0 147.1,96.7 147.7,97.4 148.2,98.1 148.8,98.7 149.4,99.3 150.0,99.9 150.6,100.5 151.2,101.1 151.8,101.6 152.3,102.2 152.9,102.7 153.5,103.2 154.1,103.6 154.7,104.1 155.2,104.5 155.8,104.9 156.4,105.3 157.0,105.6 157.6,106.0 158.2,106.3 158.8,106.5 159.3,106.8 159.9,107.0 160.5,107.2 161.1,107.4 161.7,107.5 162.2,107.6 162.8,107.7 163.4,107.8 164.0,107.8 164.6,107.8 165.2,107.8 165.8,107.7 166.3,107.6 166.9,107.5 167.5,107.3 168.1,107.2 168.7,107.0 169.2,106.7 169.8,106.4 170.4,106.1 171.0,105.8 171.6,105.4 172.2,105.0 172.8,104.6 173.3,104.2 173.9,103.7 174.5,103.1 175.1,102.6 175.7,102.0 176.2,101.4 176.8,100.8 177.4,100.1 178.0,99.4 178.6,98.7 179.2,97.9 179.8,97.1 180.3,96.3 180.9,95.5 181.5,94.6 182.1,93.7 182.7,92.8 183.2,91.8 183.8,90.9 184.4,89.9 185.0,88.8 185.6,87.8 186.2,86.7 186.8,85.6 187.3,84.5 187.9,83.3 188.5,82.2 189.1,81.0 189.7,79.8 190.2,78.5 190.8,77.3 191.4,76.0 192.0,74.7 192.6,73.4 193.2,72.1 193.8,70.8 194.3,69.4 194.9,68.0 195.5,66.6 196.1,65.2 196.7,63.8 197.2,62.4 197.8,61.0 198.4,59.5 199.0,58.0 199.6,56.6 200.2,55.1 200.8,53.6 201.3,52.1 201.9,50.6 202.5,49.1 203.1,47.6 203.7,46.1 204.2,44.6 204.8,43.0 205.4,41.5 206.0,40.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><line x1="38.0" y1="82.0" x2="234.0" y2="82.0" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="5 4"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="166.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="66.0" y="166.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="94.0" y="166.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="122.0" y="166.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="150.0" y="166.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="178.0" y="166.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="206.0" y="166.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="234.0" y="166.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">7</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="128.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="100.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="72.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="44.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="222.8" y="76.2" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">k</text></svg><figcaption>Au moins une solution : ici, trois</figcaption></figure><figure class="fig"><svg viewBox="0 0 252 176" width="252" height="176" font-family="Inter"><line x1="38.0" y1="12.0" x2="38.0" y2="152.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="66.0" y1="12.0" x2="66.0" y2="152.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="94.0" y1="12.0" x2="94.0" y2="152.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="122.0" y1="12.0" x2="122.0" y2="152.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="150.0" y1="12.0" x2="150.0" y2="152.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="178.0" y1="12.0" x2="178.0" y2="152.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="206.0" y1="12.0" x2="206.0" y2="152.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="234.0" y1="12.0" x2="234.0" y2="152.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="152.0" x2="234.0" y2="152.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="124.0" x2="234.0" y2="124.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="96.0" x2="234.0" y2="96.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="68.0" x2="234.0" y2="68.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="40.0" x2="234.0" y2="40.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="234.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="152.0" x2="243.0" y2="152.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="152.0" x2="38.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M238.0 148.0L244.0 152.0L238.0 156.0M34.0 8.0L38.0 2.0L42.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="66.0,129.6 66.6,129.5 67.2,129.4 67.8,129.3 68.3,129.2 68.9,129.1 69.5,129.0 70.1,128.9 70.7,128.8 71.2,128.7 71.8,128.6 72.4,128.5 73.0,128.4 73.6,128.3 74.2,128.1 74.8,128.0 75.3,127.9 75.9,127.8 76.5,127.6 77.1,127.5 77.7,127.4 78.2,127.2 78.8,127.1 79.4,126.9 80.0,126.8 80.6,126.7 81.2,126.5 81.8,126.4 82.3,126.2 82.9,126.0 83.5,125.9 84.1,125.7 84.7,125.6 85.2,125.4 85.8,125.2 86.4,125.0 87.0,124.9 87.6,124.7 88.2,124.5 88.8,124.3 89.3,124.2 89.9,124.0 90.5,123.8 91.1,123.6 91.7,123.4 92.2,123.2 92.8,123.0 93.4,122.8 94.0,122.6 94.6,122.4 95.2,122.2 95.8,122.0 96.3,121.8 96.9,121.5 97.5,121.3 98.1,121.1 98.7,120.9 99.2,120.7 99.8,120.4 100.4,120.2 101.0,120.0 101.6,119.7 102.2,119.5 102.8,119.3 103.3,119.0 103.9,118.8 104.5,118.5 105.1,118.3 105.7,118.0 106.2,117.8 106.8,117.5 107.4,117.3 108.0,117.0 108.6,116.7 109.2,116.5 109.8,116.2 110.3,115.9 110.9,115.7 111.5,115.4 112.1,115.1 112.7,114.8 113.2,114.5 113.8,114.3 114.4,114.0 115.0,113.7 115.6,113.4 116.2,113.1 116.8,112.8 117.3,112.5 117.9,112.2 118.5,111.9 119.1,111.6 119.7,111.3 120.2,111.0 120.8,110.6 121.4,110.3 122.0,110.0 122.6,109.7 123.2,109.4 123.8,109.0 124.3,108.7 124.9,108.4 125.5,108.0 126.1,107.7 126.7,107.4 127.2,107.0 127.8,106.7 128.4,106.3 129.0,106.0 129.6,105.6 130.2,105.3 130.8,104.9 131.3,104.6 131.9,104.2 132.5,103.8 133.1,103.5 133.7,103.1 134.2,102.7 134.8,102.4 135.4,102.0 136.0,101.6 136.6,101.2 137.2,100.8 137.8,100.5 138.3,100.1 138.9,99.7 139.5,99.3 140.1,98.9 140.7,98.5 141.2,98.1 141.8,97.7 142.4,97.3 143.0,96.9 143.6,96.5 144.2,96.1 144.8,95.6 145.3,95.2 145.9,94.8 146.5,94.4 147.1,94.0 147.7,93.5 148.2,93.1 148.8,92.7 149.4,92.2 150.0,91.8 150.6,91.4 151.2,90.9 151.8,90.5 152.3,90.0 152.9,89.6 153.5,89.1 154.1,88.7 154.7,88.2 155.2,87.8 155.8,87.3 156.4,86.8 157.0,86.4 157.6,85.9 158.2,85.4 158.8,85.0 159.3,84.5 159.9,84.0 160.5,83.5 161.1,83.0 161.7,82.6 162.2,82.1 162.8,81.6 163.4,81.1 164.0,80.6 164.6,80.1 165.2,79.6 165.8,79.1 166.3,78.6 166.9,78.1 167.5,77.6 168.1,77.1 168.7,76.6 169.2,76.0 169.8,75.5 170.4,75.0 171.0,74.5 171.6,73.9 172.2,73.4 172.8,72.9 173.3,72.4 173.9,71.8 174.5,71.3 175.1,70.7 175.7,70.2 176.2,69.7 176.8,69.1 177.4,68.6 178.0,68.0 178.6,67.4 179.2,66.9 179.8,66.3 180.3,65.8 180.9,65.2 181.5,64.6 182.1,64.1 182.7,63.5 183.2,62.9 183.8,62.3 184.4,61.8 185.0,61.2 185.6,60.6 186.2,60.0 186.8,59.4 187.3,58.8 187.9,58.2 188.5,57.6 189.1,57.0 189.7,56.4 190.2,55.8 190.8,55.2 191.4,54.6 192.0,54.0 192.6,53.4 193.2,52.8 193.8,52.2 194.3,51.5 194.9,50.9 195.5,50.3 196.1,49.7 196.7,49.0 197.2,48.4 197.8,47.8 198.4,47.1 199.0,46.5 199.6,45.8 200.2,45.2 200.8,44.5 201.3,43.9 201.9,43.2 202.5,42.6 203.1,41.9 203.7,41.3 204.2,40.6 204.8,39.9 205.4,39.3 206.0,38.6" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><line x1="38.0" y1="82.0" x2="234.0" y2="82.0" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="5 4"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="166.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="66.0" y="166.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="94.0" y="166.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="122.0" y="166.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="150.0" y="166.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="178.0" y="166.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="206.0" y="166.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="234.0" y="166.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">7</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="128.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="100.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="72.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="44.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="222.8" y="76.2" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">k</text></svg><figcaption>Strictement monotone : une seule</figcaption></figure></div>


::: prop Extension
Le théorème reste vrai sur un intervalle ouvert ou non borné. On remplace alors $f(a)$ ou $f(b)$ par la limite de $f$ à cette borne.
:::

::: methode Démontrer qu’une équation $f(x) = k$ a une unique solution
Exemple : montrer que l’équation $x^3 + x - 5 = 0$ a une unique solution $\alpha$ dans $[1 \,;\, 2]$. On pose $f(x) = x^3 + x - 5$.
1. **Continuité** : $f$ est un polynôme, donc elle est continue sur $[1 \,;\, 2]$.
2. **Monotonie** : $f'(x) = 3x^2 + 1 > 0$, donc $f$ est strictement croissante.
3. **Images** : $f(1) = -3$ et $f(2) = 5$. $0$ est bien compris entre $-3$ et $5$.
4. **Conclusion** : l’équation $f(x) = 0$ a une unique solution $\alpha$ dans $[1 \,;\, 2]$.
:::

::: methode Encadrer la solution
**Par balayage**, avec le tableau de valeurs de la calculatrice : $f(1{,}5) = -0{,}125$ et $f(1{,}6) = 0{,}696$, donc $1{,}5 < \alpha < 1{,}6$. On recommence avec un pas plus petit : $f(1{,}51) \approx -0{,}047$ et $f(1{,}52) \approx 0{,}032$, donc $1{,}51 < \alpha < 1{,}52$.
:::

### 3. La méthode de dichotomie

::: methode
$f$ est continue et strictement monotone sur $[a \,;\, b]$, et $f(a)$ et $f(b)$ sont de signes contraires. On cherche la solution $\alpha$ de $f(x) = 0$.
1. On calcule le milieu $m = \dfrac{a + b}{2}$.
2. Si $f(a)$ et $f(m)$ sont de signes contraires, $\alpha$ est entre $a$ et $m$ : on remplace $b$ par $m$. Sinon, on remplace $a$ par $m$.
3. On recommence jusqu’à ce que $b - a$ soit plus petit que la précision voulue.

À chaque étape, la longueur de l’intervalle est divisée par $2$.
:::

```
def dichotomie(f, a, b, p):
    while b - a > p:
        m = (a + b) / 2
        if f(a) * f(m) <= 0:
            b = m
        else:
            a = m
    return a, b
```

### 4. Suites et continuité

::: thm
Si la suite $(u_n)$ converge vers $\ell$ et si $f$ est continue en $\ell$, alors la suite $(f(u_n))$ converge vers $f(\ell)$.
:::

::: thm Point fixe
$(u_n)$ est définie par $u_{n+1} = f(u_n)$, où $f$ est une fonction **continue** d’un intervalle $I$ dans lui-même. Si $(u_n)$ converge vers un réel $\ell$ de $I$, alors $f(\ell) = \ell$.
:::

::: exemple Démonstration
$(u_n)$ converge vers $\ell$ et $f$ est continue en $\ell$, donc $(f(u_n))$ converge vers $f(\ell)$. Or $f(u_n) = u_{n+1}$, et la suite $(u_{n+1})$ converge vers $\ell$. La limite est unique, donc $f(\ell) = \ell$.
:::

::: methode Trouver la limite de $u_{n+1} = f(u_n)$
Au chapitre 1, on a étudié $u_0 = 1$ et $u_{n+1} = \sqrt{u_n + 6}$ : on a démontré que $(u_n)$ est croissante et que $0 \leqslant u_n \leqslant 3$.
1. **Convergence** : la suite est croissante et majorée par $3$, donc elle converge vers un réel $\ell$, avec $0 \leqslant \ell \leqslant 3$.
2. **Point fixe** : $f(x) = \sqrt{x + 6}$ est continue sur $[0 \,;\, 3]$, donc $\ell = \sqrt{\ell + 6}$.
3. **Résolution** : $\ell^2 = \ell + 6$, soit $\ell^2 - \ell - 6 = 0$. Les solutions sont $-2$ et $3$. Comme $\ell \geqslant 0$, $\ell = 3$.
:::

::: attention
Il faut démontrer que la suite converge **avant** de résoudre $f(\ell) = \ell$.
:::

<figure class="fig"><svg viewBox="0 0 226 206" width="226" height="206" font-family="Inter"><line x1="38.0" y1="12.0" x2="38.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="72.0" y1="12.0" x2="72.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="106.0" y1="12.0" x2="106.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="140.0" y1="12.0" x2="140.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="174.0" y1="12.0" x2="174.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="208.0" y1="12.0" x2="208.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="182.0" x2="208.0" y2="182.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="148.0" x2="208.0" y2="148.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="114.0" x2="208.0" y2="114.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="80.0" x2="208.0" y2="80.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="46.0" x2="208.0" y2="46.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="12.0" x2="208.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="38.0" y1="182.0" x2="217.0" y2="182.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="38.0" y1="182.0" x2="38.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M212.0 178.0L218.0 182.0L212.0 186.0M34.0 8.0L38.0 2.0L42.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="38.0,114.0 38.7,113.6 39.4,113.3 40.1,112.9 40.8,112.6 41.5,112.2 42.2,111.9 43.0,111.5 43.7,111.2 44.4,110.8 45.1,110.5 45.8,110.1 46.5,109.8 47.2,109.4 47.9,109.0 48.6,108.7 49.3,108.3 50.0,108.0 50.8,107.6 51.5,107.3 52.2,106.9 52.9,106.6 53.6,106.2 54.3,105.9 55.0,105.5 55.7,105.1 56.4,104.8 57.1,104.4 57.8,104.1 58.5,103.7 59.2,103.4 60.0,103.0 60.7,102.7 61.4,102.3 62.1,102.0 62.8,101.6 63.5,101.2 64.2,100.9 64.9,100.5 65.6,100.2 66.3,99.8 67.0,99.5 67.8,99.1 68.5,98.8 69.2,98.4 69.9,98.1 70.6,97.7 71.3,97.4 72.0,97.0 72.7,96.6 73.4,96.3 74.1,95.9 74.8,95.6 75.5,95.2 76.2,94.9 77.0,94.5 77.7,94.2 78.4,93.8 79.1,93.5 79.8,93.1 80.5,92.8 81.2,92.4 81.9,92.0 82.6,91.7 83.3,91.3 84.0,91.0 84.8,90.6 85.5,90.3 86.2,89.9 86.9,89.6 87.6,89.2 88.3,88.9 89.0,88.5 89.7,88.1 90.4,87.8 91.1,87.4 91.8,87.1 92.5,86.7 93.2,86.4 94.0,86.0 94.7,85.7 95.4,85.3 96.1,85.0 96.8,84.6 97.5,84.2 98.2,83.9 98.9,83.5 99.6,83.2 100.3,82.8 101.0,82.5 101.8,82.1 102.5,81.8 103.2,81.4 103.9,81.1 104.6,80.7 105.3,80.4 106.0,80.0 106.7,79.6 107.4,79.3 108.1,78.9 108.8,78.6 109.5,78.2 110.2,77.9 111.0,77.5 111.7,77.2 112.4,76.8 113.1,76.5 113.8,76.1 114.5,75.8 115.2,75.4 115.9,75.0 116.6,74.7 117.3,74.3 118.0,74.0 118.8,73.6 119.5,73.3 120.2,72.9 120.9,72.6 121.6,72.2 122.3,71.9 123.0,71.5 123.7,71.1 124.4,70.8 125.1,70.4 125.8,70.1 126.5,69.7 127.2,69.4 128.0,69.0 128.7,68.7 129.4,68.3 130.1,68.0 130.8,67.6 131.5,67.2 132.2,66.9 132.9,66.5 133.6,66.2 134.3,65.8 135.0,65.5 135.8,65.1 136.5,64.8 137.2,64.4 137.9,64.1 138.6,63.7 139.3,63.4 140.0,63.0 140.7,62.6 141.4,62.3 142.1,61.9 142.8,61.6 143.5,61.2 144.2,60.9 145.0,60.5 145.7,60.2 146.4,59.8 147.1,59.5 147.8,59.1 148.5,58.8 149.2,58.4 149.9,58.0 150.6,57.7 151.3,57.3 152.0,57.0 152.8,56.6 153.5,56.3 154.2,55.9 154.9,55.6 155.6,55.2 156.3,54.9 157.0,54.5 157.7,54.1 158.4,53.8 159.1,53.4 159.8,53.1 160.5,52.7 161.2,52.4 162.0,52.0 162.7,51.7 163.4,51.3 164.1,51.0 164.8,50.6 165.5,50.2 166.2,49.9 166.9,49.5 167.6,49.2 168.3,48.8 169.0,48.5 169.8,48.1 170.5,47.8 171.2,47.4 171.9,47.1 172.6,46.7 173.3,46.4 174.0,46.0 174.7,45.6 175.4,45.3 176.1,44.9 176.8,44.6 177.5,44.2 178.2,43.9 179.0,43.5 179.7,43.2 180.4,42.8 181.1,42.5 181.8,42.1 182.5,41.8 183.2,41.4 183.9,41.0 184.6,40.7 185.3,40.3 186.0,40.0 186.8,39.6 187.5,39.3 188.2,38.9 188.9,38.6 189.6,38.2 190.3,37.9 191.0,37.5 191.7,37.1 192.4,36.8 193.1,36.4 193.8,36.1 194.5,35.7 195.2,35.4 196.0,35.0 196.7,34.7 197.4,34.3 198.1,34.0 198.8,33.6 199.5,33.2 200.2,32.9 200.9,32.5 201.6,32.2 202.3,31.8 203.0,31.5 203.8,31.1 204.5,30.8 205.2,30.4 205.9,30.1 206.6,29.7 207.3,29.4 208.0,29.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><polyline points="38.0,182.0 38.7,181.3 39.4,180.6 40.1,179.9 40.8,179.2 41.5,178.5 42.2,177.8 43.0,177.0 43.7,176.3 44.4,175.6 45.1,174.9 45.8,174.2 46.5,173.5 47.2,172.8 47.9,172.1 48.6,171.4 49.3,170.7 50.0,170.0 50.8,169.2 51.5,168.5 52.2,167.8 52.9,167.1 53.6,166.4 54.3,165.7 55.0,165.0 55.7,164.3 56.4,163.6 57.1,162.9 57.8,162.2 58.5,161.5 59.2,160.8 60.0,160.0 60.7,159.3 61.4,158.6 62.1,157.9 62.8,157.2 63.5,156.5 64.2,155.8 64.9,155.1 65.6,154.4 66.3,153.7 67.0,153.0 67.8,152.2 68.5,151.5 69.2,150.8 69.9,150.1 70.6,149.4 71.3,148.7 72.0,148.0 72.7,147.3 73.4,146.6 74.1,145.9 74.8,145.2 75.5,144.5 76.2,143.8 77.0,143.0 77.7,142.3 78.4,141.6 79.1,140.9 79.8,140.2 80.5,139.5 81.2,138.8 81.9,138.1 82.6,137.4 83.3,136.7 84.0,136.0 84.8,135.2 85.5,134.5 86.2,133.8 86.9,133.1 87.6,132.4 88.3,131.7 89.0,131.0 89.7,130.3 90.4,129.6 91.1,128.9 91.8,128.2 92.5,127.5 93.2,126.8 94.0,126.0 94.7,125.3 95.4,124.6 96.1,123.9 96.8,123.2 97.5,122.5 98.2,121.8 98.9,121.1 99.6,120.4 100.3,119.7 101.0,119.0 101.8,118.2 102.5,117.5 103.2,116.8 103.9,116.1 104.6,115.4 105.3,114.7 106.0,114.0 106.7,113.3 107.4,112.6 108.1,111.9 108.8,111.2 109.5,110.5 110.2,109.8 111.0,109.0 111.7,108.3 112.4,107.6 113.1,106.9 113.8,106.2 114.5,105.5 115.2,104.8 115.9,104.1 116.6,103.4 117.3,102.7 118.0,102.0 118.8,101.2 119.5,100.5 120.2,99.8 120.9,99.1 121.6,98.4 122.3,97.7 123.0,97.0 123.7,96.3 124.4,95.6 125.1,94.9 125.8,94.2 126.5,93.5 127.2,92.8 128.0,92.0 128.7,91.3 129.4,90.6 130.1,89.9 130.8,89.2 131.5,88.5 132.2,87.8 132.9,87.1 133.6,86.4 134.3,85.7 135.0,85.0 135.8,84.2 136.5,83.5 137.2,82.8 137.9,82.1 138.6,81.4 139.3,80.7 140.0,80.0 140.7,79.3 141.4,78.6 142.1,77.9 142.8,77.2 143.5,76.5 144.2,75.8 145.0,75.0 145.7,74.3 146.4,73.6 147.1,72.9 147.8,72.2 148.5,71.5 149.2,70.8 149.9,70.1 150.6,69.4 151.3,68.7 152.0,68.0 152.8,67.2 153.5,66.5 154.2,65.8 154.9,65.1 155.6,64.4 156.3,63.7 157.0,63.0 157.7,62.3 158.4,61.6 159.1,60.9 159.8,60.2 160.5,59.5 161.2,58.8 162.0,58.0 162.7,57.3 163.4,56.6 164.1,55.9 164.8,55.2 165.5,54.5 166.2,53.8 166.9,53.1 167.6,52.4 168.3,51.7 169.0,51.0 169.8,50.2 170.5,49.5 171.2,48.8 171.9,48.1 172.6,47.4 173.3,46.7 174.0,46.0 174.7,45.3 175.4,44.6 176.1,43.9 176.8,43.2 177.5,42.5 178.2,41.8 179.0,41.0 179.7,40.3 180.4,39.6 181.1,38.9 181.8,38.2 182.5,37.5 183.2,36.8 183.9,36.1 184.6,35.4 185.3,34.7 186.0,34.0 186.8,33.2 187.5,32.5 188.2,31.8 188.9,31.1 189.6,30.4 190.3,29.7 191.0,29.0 191.7,28.3 192.4,27.6 193.1,26.9 193.8,26.2 194.5,25.5 195.2,24.8 196.0,24.0 196.7,23.3 197.4,22.6 198.1,21.9 198.8,21.2 199.5,20.5 200.2,19.8 200.9,19.1 201.6,18.4 202.3,17.7 203.0,17.0 203.8,16.2 204.5,15.5 205.2,14.8 205.9,14.1 206.6,13.4 207.3,12.7 208.0,12.0" fill="none" stroke="#0A0F1F" stroke-width="2.3" stroke-linejoin="round"/><line x1="55.0" y1="182.0" x2="55.0" y2="105.5" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="55.0" y1="105.5" x2="114.5" y2="105.5" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="114.5" y1="105.5" x2="114.5" y2="75.8" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="114.5" y1="75.8" x2="144.2" y2="75.8" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="144.2" y1="75.8" x2="144.2" y2="60.9" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="144.2" y1="60.9" x2="159.1" y2="60.9" stroke="#FF5A4E" stroke-width="1.6" stroke-dasharray="5 4"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="38.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">0</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="72.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="106.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="140.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="174.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="208.0" y="196.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="152.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="118.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="84.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="50.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="32.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="73.7" y="171.7" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">u₀</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="176" y="52" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">y = f(x)</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="146.8" y="36.4" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">y = x</text></svg><figcaption>Construction des premiers termes : la suite se rapproche du point d’intersection</figcaption></figure>


## Exercices

### Niveau 1 · Continuité

#### Exercice Lecture graphique {Échauffement}
Voici la courbe d’une fonction $f$ définie sur $[-3 \,;\, 5]$. Les points marqués appartiennent à la courbe.

<figure class="fig"><svg viewBox="0 0 240 192" width="240" height="192" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="40.0" y1="12.0" x2="40.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="66.0" y1="12.0" x2="66.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="92.0" y1="12.0" x2="92.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="118.0" y1="12.0" x2="118.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="144.0" y1="12.0" x2="144.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="170.0" y1="12.0" x2="170.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="196.0" y1="12.0" x2="196.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="222.0" y1="12.0" x2="222.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="168.0" x2="222.0" y2="168.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="142.0" x2="222.0" y2="142.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="116.0" x2="222.0" y2="116.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="90.0" x2="222.0" y2="90.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="64.0" x2="222.0" y2="64.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="38.0" x2="222.0" y2="38.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="222.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="116.0" x2="231.0" y2="116.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="92.0" y1="168.0" x2="92.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M226.0 112.0L232.0 116.0L226.0 120.0M88.0 8.0L92.0 2.0L96.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="14.0,142.0 14.4,141.6 14.9,141.1 15.3,140.7 15.7,140.3 16.2,139.8 16.6,139.4 17.0,139.0 17.5,138.5 17.9,138.1 18.3,137.7 18.8,137.2 19.2,136.8 19.6,136.4 20.1,135.9 20.5,135.5 20.9,135.1 21.4,134.6 21.8,134.2 22.2,133.8 22.7,133.3 23.1,132.9 23.5,132.5 24.0,132.0 24.4,131.6 24.8,131.2 25.3,130.7 25.7,130.3 26.1,129.9 26.6,129.4 27.0,129.0 27.4,128.6 27.9,128.1 28.3,127.7 28.7,127.3 29.2,126.8 29.6,126.4 30.0,126.0 30.5,125.5 30.9,125.1 31.3,124.7 31.8,124.2 32.2,123.8 32.6,123.4 33.1,122.9 33.5,122.5 33.9,122.1 34.4,121.6 34.8,121.2 35.2,120.8 35.7,120.3 36.1,119.9 36.5,119.5 37.0,119.0 37.4,118.6 37.8,118.2 38.3,117.7 38.7,117.3 39.1,116.9 39.6,116.4 40.0,116.0 40.4,115.6 40.9,115.1 41.3,114.7 41.7,114.3 42.2,113.8 42.6,113.4 43.0,113.0 43.5,112.5 43.9,112.1 44.3,111.7 44.8,111.2 45.2,110.8 45.6,110.4 46.1,109.9 46.5,109.5 46.9,109.1 47.4,108.6 47.8,108.2 48.2,107.8 48.7,107.3 49.1,106.9 49.5,106.5 50.0,106.0 50.4,105.6 50.8,105.2 51.3,104.7 51.7,104.3 52.1,103.9 52.6,103.4 53.0,103.0 53.4,102.6 53.9,102.1 54.3,101.7 54.7,101.3 55.2,100.8 55.6,100.4 56.0,100.0 56.5,99.5 56.9,99.1 57.3,98.7 57.8,98.2 58.2,97.8 58.6,97.4 59.1,96.9 59.5,96.5 59.9,96.1 60.4,95.6 60.8,95.2 61.2,94.8 61.7,94.3 62.1,93.9 62.5,93.5 63.0,93.0 63.4,92.6 63.8,92.2 64.3,91.7 64.7,91.3 65.1,90.9 65.6,90.4 66.0,90.0 66.4,89.6 66.9,89.1 67.3,88.7 67.7,88.3 68.2,87.8 68.6,87.4 69.0,87.0 69.5,86.5 69.9,86.1 70.3,85.7 70.8,85.2 71.2,84.8 71.6,84.4 72.1,83.9 72.5,83.5 72.9,83.1 73.4,82.6 73.8,82.2 74.2,81.8 74.7,81.3 75.1,80.9 75.5,80.5 76.0,80.0 76.4,79.6 76.8,79.2 77.3,78.7 77.7,78.3 78.1,77.9 78.6,77.4 79.0,77.0 79.4,76.6 79.9,76.1 80.3,75.7 80.7,75.3 81.2,74.8 81.6,74.4 82.0,74.0 82.5,73.5 82.9,73.1 83.3,72.7 83.8,72.2 84.2,71.8 84.6,71.4 85.1,70.9 85.5,70.5 85.9,70.1 86.4,69.6 86.8,69.2 87.2,68.8 87.7,68.3 88.1,67.9 88.5,67.5 89.0,67.0 89.4,66.6 89.8,66.2 90.3,65.7 90.7,65.3 91.1,64.9 91.6,64.4 92.0,64.0 92.4,63.6 92.9,63.1 93.3,62.7 93.7,62.3 94.2,61.8 94.6,61.4 95.0,61.0 95.5,60.5 95.9,60.1 96.3,59.7 96.8,59.2 97.2,58.8 97.6,58.4 98.1,57.9 98.5,57.5 98.9,57.1 99.4,56.6 99.8,56.2 100.2,55.8 100.7,55.3 101.1,54.9 101.5,54.5 102.0,54.0 102.4,53.6 102.8,53.2 103.3,52.7 103.7,52.3 104.1,51.9 104.6,51.4 105.0,51.0 105.4,50.6 105.9,50.1 106.3,49.7 106.7,49.3 107.2,48.8 107.6,48.4 108.0,48.0 108.5,47.5 108.9,47.1 109.3,46.7 109.8,46.2 110.2,45.8 110.6,45.4 111.1,44.9 111.5,44.5 111.9,44.1 112.4,43.6 112.8,43.2 113.2,42.8 113.7,42.3 114.1,41.9 114.5,41.5 115.0,41.0 115.4,40.6 115.8,40.2 116.3,39.7 116.7,39.3 117.1,38.9 117.6,38.4 118.0,38.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><polyline points="118.0,90.0 118.2,89.9 118.4,89.8 118.7,89.7 118.9,89.6 119.1,89.5 119.3,89.4 119.5,89.2 119.7,89.1 120.0,89.0 120.2,88.9 120.4,88.8 120.6,88.7 120.8,88.6 121.0,88.5 121.2,88.4 121.5,88.3 121.7,88.2 121.9,88.0 122.1,87.9 122.3,87.8 122.5,87.7 122.8,87.6 123.0,87.5 123.2,87.4 123.4,87.3 123.6,87.2 123.8,87.1 124.1,87.0 124.3,86.9 124.5,86.8 124.7,86.6 124.9,86.5 125.2,86.4 125.4,86.3 125.6,86.2 125.8,86.1 126.0,86.0 126.2,85.9 126.5,85.8 126.7,85.7 126.9,85.6 127.1,85.5 127.3,85.3 127.5,85.2 127.8,85.1 128.0,85.0 128.2,84.9 128.4,84.8 128.6,84.7 128.8,84.6 129.1,84.5 129.3,84.4 129.5,84.3 129.7,84.1 129.9,84.0 130.1,83.9 130.3,83.8 130.6,83.7 130.8,83.6 131.0,83.5 131.2,83.4 131.4,83.3 131.7,83.2 131.9,83.1 132.1,83.0 132.3,82.9 132.5,82.7 132.7,82.6 132.9,82.5 133.2,82.4 133.4,82.3 133.6,82.2 133.8,82.1 134.0,82.0 134.2,81.9 134.5,81.8 134.7,81.7 134.9,81.5 135.1,81.4 135.3,81.3 135.6,81.2 135.8,81.1 136.0,81.0 136.2,80.9 136.4,80.8 136.6,80.7 136.8,80.6 137.1,80.5 137.3,80.4 137.5,80.2 137.7,80.1 137.9,80.0 138.2,79.9 138.4,79.8 138.6,79.7 138.8,79.6 139.0,79.5 139.2,79.4 139.4,79.3 139.7,79.2 139.9,79.1 140.1,79.0 140.3,78.8 140.5,78.7 140.8,78.6 141.0,78.5 141.2,78.4 141.4,78.3 141.6,78.2 141.8,78.1 142.0,78.0 142.3,77.9 142.5,77.8 142.7,77.6 142.9,77.5 143.1,77.4 143.3,77.3 143.6,77.2 143.8,77.1 144.0,77.0 144.2,76.9 144.4,76.8 144.7,76.7 144.9,76.6 145.1,76.5 145.3,76.4 145.5,76.2 145.7,76.1 146.0,76.0 146.2,75.9 146.4,75.8 146.6,75.7 146.8,75.6 147.0,75.5 147.2,75.4 147.5,75.3 147.7,75.2 147.9,75.0 148.1,74.9 148.3,74.8 148.5,74.7 148.8,74.6 149.0,74.5 149.2,74.4 149.4,74.3 149.6,74.2 149.8,74.1 150.1,74.0 150.3,73.9 150.5,73.8 150.7,73.6 150.9,73.5 151.2,73.4 151.4,73.3 151.6,73.2 151.8,73.1 152.0,73.0 152.2,72.9 152.5,72.8 152.7,72.7 152.9,72.6 153.1,72.5 153.3,72.3 153.5,72.2 153.8,72.1 154.0,72.0 154.2,71.9 154.4,71.8 154.6,71.7 154.8,71.6 155.0,71.5 155.3,71.4 155.5,71.3 155.7,71.2 155.9,71.0 156.1,70.9 156.3,70.8 156.6,70.7 156.8,70.6 157.0,70.5 157.2,70.4 157.4,70.3 157.7,70.2 157.9,70.1 158.1,70.0 158.3,69.8 158.5,69.7 158.7,69.6 159.0,69.5 159.2,69.4 159.4,69.3 159.6,69.2 159.8,69.1 160.0,69.0 160.2,68.9 160.5,68.8 160.7,68.7 160.9,68.5 161.1,68.4 161.3,68.3 161.5,68.2 161.8,68.1 162.0,68.0 162.2,67.9 162.4,67.8 162.6,67.7 162.8,67.6 163.1,67.5 163.3,67.4 163.5,67.2 163.7,67.1 163.9,67.0 164.2,66.9 164.4,66.8 164.6,66.7 164.8,66.6 165.0,66.5 165.2,66.4 165.5,66.3 165.7,66.2 165.9,66.1 166.1,66.0 166.3,65.8 166.5,65.7 166.8,65.6 167.0,65.5 167.2,65.4 167.4,65.3 167.6,65.2 167.8,65.1 168.0,65.0 168.3,64.9 168.5,64.8 168.7,64.7 168.9,64.5 169.1,64.4 169.3,64.3 169.6,64.2 169.8,64.1 170.0,64.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><polyline points="170.0,64.0 170.2,64.2 170.4,64.4 170.7,64.7 170.9,64.9 171.1,65.1 171.3,65.3 171.5,65.5 171.7,65.7 172.0,66.0 172.2,66.2 172.4,66.4 172.6,66.6 172.8,66.8 173.0,67.0 173.2,67.2 173.5,67.5 173.7,67.7 173.9,67.9 174.1,68.1 174.3,68.3 174.5,68.5 174.8,68.8 175.0,69.0 175.2,69.2 175.4,69.4 175.6,69.6 175.8,69.8 176.1,70.1 176.3,70.3 176.5,70.5 176.7,70.7 176.9,70.9 177.2,71.2 177.4,71.4 177.6,71.6 177.8,71.8 178.0,72.0 178.2,72.2 178.5,72.5 178.7,72.7 178.9,72.9 179.1,73.1 179.3,73.3 179.5,73.5 179.8,73.8 180.0,74.0 180.2,74.2 180.4,74.4 180.6,74.6 180.8,74.8 181.0,75.0 181.3,75.3 181.5,75.5 181.7,75.7 181.9,75.9 182.1,76.1 182.3,76.4 182.6,76.6 182.8,76.8 183.0,77.0 183.2,77.2 183.4,77.4 183.7,77.6 183.9,77.9 184.1,78.1 184.3,78.3 184.5,78.5 184.7,78.7 185.0,79.0 185.2,79.2 185.4,79.4 185.6,79.6 185.8,79.8 186.0,80.0 186.2,80.2 186.5,80.5 186.7,80.7 186.9,80.9 187.1,81.1 187.3,81.3 187.5,81.5 187.8,81.8 188.0,82.0 188.2,82.2 188.4,82.4 188.6,82.6 188.8,82.9 189.1,83.1 189.3,83.3 189.5,83.5 189.7,83.7 189.9,83.9 190.2,84.1 190.4,84.4 190.6,84.6 190.8,84.8 191.0,85.0 191.2,85.2 191.5,85.5 191.7,85.7 191.9,85.9 192.1,86.1 192.3,86.3 192.5,86.5 192.8,86.8 193.0,87.0 193.2,87.2 193.4,87.4 193.6,87.6 193.8,87.8 194.0,88.0 194.3,88.3 194.5,88.5 194.7,88.7 194.9,88.9 195.1,89.1 195.3,89.4 195.6,89.6 195.8,89.8 196.0,90.0 196.2,90.2 196.4,90.4 196.7,90.7 196.9,90.9 197.1,91.1 197.3,91.3 197.5,91.5 197.7,91.7 198.0,92.0 198.2,92.2 198.4,92.4 198.6,92.6 198.8,92.8 199.0,93.0 199.2,93.2 199.5,93.5 199.7,93.7 199.9,93.9 200.1,94.1 200.3,94.3 200.5,94.5 200.8,94.8 201.0,95.0 201.2,95.2 201.4,95.4 201.6,95.6 201.8,95.8 202.1,96.1 202.3,96.3 202.5,96.5 202.7,96.7 202.9,96.9 203.2,97.2 203.4,97.4 203.6,97.6 203.8,97.8 204.0,98.0 204.2,98.2 204.5,98.5 204.7,98.7 204.9,98.9 205.1,99.1 205.3,99.3 205.5,99.5 205.8,99.8 206.0,100.0 206.2,100.2 206.4,100.4 206.6,100.6 206.8,100.8 207.0,101.0 207.3,101.3 207.5,101.5 207.7,101.7 207.9,101.9 208.1,102.1 208.3,102.3 208.6,102.6 208.8,102.8 209.0,103.0 209.2,103.2 209.4,103.4 209.7,103.7 209.9,103.9 210.1,104.1 210.3,104.3 210.5,104.5 210.7,104.7 211.0,105.0 211.2,105.2 211.4,105.4 211.6,105.6 211.8,105.8 212.0,106.0 212.2,106.2 212.5,106.5 212.7,106.7 212.9,106.9 213.1,107.1 213.3,107.3 213.5,107.5 213.8,107.8 214.0,108.0 214.2,108.2 214.4,108.4 214.6,108.6 214.8,108.8 215.1,109.1 215.3,109.3 215.5,109.5 215.7,109.7 215.9,109.9 216.2,110.2 216.4,110.4 216.6,110.6 216.8,110.8 217.0,111.0 217.2,111.2 217.5,111.5 217.7,111.7 217.9,111.9 218.1,112.1 218.3,112.3 218.5,112.5 218.8,112.8 219.0,113.0 219.2,113.2 219.4,113.4 219.6,113.6 219.8,113.8 220.0,114.0 220.3,114.3 220.5,114.5 220.7,114.7 220.9,114.9 221.1,115.1 221.3,115.3 221.6,115.6 221.8,115.8 222.0,116.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="44.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="66.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="118.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="144.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="170.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="196.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="222.0" y="130.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="172.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="146.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="94.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="64.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="42.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="86.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="87.0" y="111.0" fill="#0A0F1F" font-size="11" text-anchor="end" font-weight="700">O</text><circle cx="118.0" cy="38.0" r="3.4" fill="#0A0F1F"/><circle cx="14.0" cy="142.0" r="3.4" fill="#0A0F1F"/><circle cx="222.0" cy="116.0" r="3.4" fill="#0A0F1F"/></svg></figure>


1. Lire $f(1)$ et $f(3)$.
2. $f$ est-elle continue en $1$ ? En $3$ ?
3. Donner les plus grands intervalles sur lesquels $f$ est continue, en découpant $[-3 \,;\, 5]$ en deux.
4. L’équation $f(x) = 2{,}5$ a-t-elle une solution ? Combien de solutions l’équation $f(x) = 1{,}5$ a-t-elle ?

::: corrige
1. $f(1) = 3$ et $f(3) = 2$.
2. Non en $1$ : la courbe fait un saut. Oui en $3$ : la courbe fait un angle, mais elle n’est pas interrompue.
3. $f$ est continue sur $[-3 \,;\, 1]$ et sur $]1 \,;\, 5]$.
4. $f(x) = 2{,}5$ a une solution, sur $[-3 \,;\, 1]$ : $x = 0{,}5$. $f(x) = 1{,}5$ a trois solutions : une sur chaque morceau ($-0{,}5$, $2$ et $3{,}5$).
:::

#### Exercice Fonctions par morceaux
Étudier la continuité de la fonction au réel indiqué.
1. $f(x) = x^2$ si $x \leqslant 2$ et $f(x) = 6 - x$ si $x > 2$, en $2$.
2. $g(x) = \mathrm{e}^x$ si $x < 0$ et $g(x) = 2x + 3$ si $x \geqslant 0$, en $0$.
3. $h(x) = x^2 + a$ si $x \leqslant 1$ et $h(x) = 3x + 2$ si $x > 1$. Pour quelle valeur de $a$ la fonction $h$ est-elle continue en $1$ ?

::: corrige
1. $f(2) = 4$, $\displaystyle\lim_{x \to 2^-} f(x) = 4$ et $\displaystyle\lim_{x \to 2^+} f(x) = 6 - 2 = 4$ : $f$ est continue en $2$.
2. $\displaystyle\lim_{x \to 0^-} g(x) = \mathrm{e}^0 = 1$, mais $g(0) = 3$ : $g$ n’est pas continue en $0$.
3. $h(1) = 1 + a$ et $\displaystyle\lim_{x \to 1^+} h(x) = 5$. Il faut $1 + a = 5$, donc $a = 4$.
:::

#### Exercice Nombre de solutions {Échauffement}
$f$ est une fonction continue sur $[-4 \,;\, 6]$. Voici son tableau de variations, où les flèches indiquent une stricte monotonie.

<figure class="fig"><svg viewBox="0 0 376 132" width="376" height="132" font-family="Inter"><rect x="4" y="4" width="368" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="372.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−4</text><text x="178.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−1</text><text x="264.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">2</text><text x="350.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">6</text><text x="92.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−3</text><text x="178.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">5</text><text x="264.0" y="95.1" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">1</text><text x="350.0" y="70.3" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">4</text><line x1="107.6" y1="106.8" x2="162.9" y2="66.9" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="165.3,65.1 158.5,66.5 161.8,71.2" fill="#2F5BFF"/><line x1="192.5" y1="61.8" x2="246.7" y2="83.2" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="249.5,84.3 244.6,79.3 242.5,84.6" fill="#2F5BFF"/><line x1="279.0" y1="85.8" x2="332.1" y2="70.5" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="335.0,69.6 328.1,68.7 329.7,74.1" fill="#2F5BFF"/></svg></figure>


Donner le nombre de solutions de chaque équation dans $[-4 \,;\, 6]$, en justifiant pour la première.
1. $f(x) = 0$
2. $f(x) = 3$
3. $f(x) = 4{,}5$
4. $f(x) = 6$
5. $f(x) = 1$

::: corrige
1. Sur $[-4 \,;\, -1]$, $f$ est continue et strictement croissante, et $0$ est compris entre $f(-4) = -3$ et $f(-1) = 5$ : il y a une unique solution. Sur $[-1 \,;\, 6]$, le minimum de $f$ est $1$ : il n’y a pas de solution. En tout, il y a **une** solution.
2. **Trois** solutions : une sur chaque intervalle.
3. **Deux** solutions : une sur $[-4 \,;\, -1]$ et une sur $[-1 \,;\, 2]$.
4. **Aucune** : le maximum de $f$ est $5$.
5. **Deux** solutions : une sur $[-4 \,;\, -1]$ et le réel $2$.
:::

#### Exercice Vrai ou faux ?
Justifier chaque réponse.
1. Si $f$ est continue sur $[0 \,;\, 1]$, $f(0) = -2$ et $f(1) = 3$, alors l’équation $f(x) = 0$ a exactement une solution dans $[0 \,;\, 1]$.
2. Si $f$ est dérivable sur $\mathbb{R}$, alors $f$ est continue sur $\mathbb{R}$.
3. Si $f$ est continue sur $\mathbb{R}$, alors $f$ est dérivable sur $\mathbb{R}$.
4. Si $f(0)$ et $f(1)$ sont strictement positifs, alors l’équation $f(x) = 0$ n’a pas de solution dans $[0 \,;\, 1]$.

::: corrige
1. Faux : elle en a au moins une. Sans la stricte monotonie, elle peut en avoir plusieurs.
2. Vrai : c’est une propriété du cours.
3. Faux : la fonction valeur absolue est continue, mais elle n’est pas dérivable en $0$.
4. Faux : par exemple, $f(x) = (2x - 1)^2$ vérifie $f(0) = f(1) = 1$ et $f\left(\dfrac{1}{2}\right) = 0$.
:::

### Niveau 2 · Existence et encadrement d’une solution

#### Exercice Une équation du troisième degré {Échauffement}
$f(x) = x^3 + 3x - 7$ sur $[1 \,;\, 2]$.
1. Étudier les variations de $f$.
2. Démontrer que l’équation $f(x) = 0$ a une unique solution $\alpha$ dans $[1 \,;\, 2]$.
3. À la calculatrice, donner un encadrement de $\alpha$ d’amplitude $0{,}01$.
4. En déduire le signe de $f(x)$ sur $[1 \,;\, 2]$.

::: corrige
1. $f'(x) = 3x^2 + 3 > 0$ : $f$ est strictement croissante.
2. $f$ est continue et strictement croissante sur $[1 \,;\, 2]$. $f(1) = -3$ et $f(2) = 7$, donc $0$ est compris entre $f(1)$ et $f(2)$. D’après le théorème des valeurs intermédiaires, il existe une unique solution $\alpha$ dans $[1 \,;\, 2]$.
3. $f(1{,}40) \approx -0{,}056$ et $f(1{,}41) \approx 0{,}033$ : $1{,}40 < \alpha < 1{,}41$.
4. $f$ est strictement croissante et s’annule en $\alpha$ : $f(x) < 0$ sur $[1 \,;\, \alpha[$ et $f(x) > 0$ sur $]\alpha \,;\, 2]$.
:::

#### Exercice Avec une exponentielle
On veut résoudre l’équation $\mathrm{e}^x = 4 - x$ dans $\mathbb{R}$.
1. On pose $f(x) = \mathrm{e}^x + x - 4$. Pourquoi l’équation est-elle équivalente à $f(x) = 0$ ?
2. Déterminer les limites de $f$ en $-\infty$ et en $+\infty$, et étudier ses variations.
3. Démontrer que l’équation a une unique solution $\alpha$ dans $\mathbb{R}$.
4. Donner une valeur approchée de $\alpha$ au centième.

::: corrige
1. $\mathrm{e}^x = 4 - x$ équivaut à $\mathrm{e}^x + x - 4 = 0$.
2. En $-\infty$, $\mathrm{e}^x$ tend vers $0$ et $x - 4$ vers $-\infty$ : la limite est $-\infty$. En $+\infty$, la limite est $+\infty$. $f'(x) = \mathrm{e}^x + 1 > 0$ : $f$ est strictement croissante.
3. $f$ est continue et strictement croissante sur $\mathbb{R}$, et $0$ est compris entre les limites $-\infty$ et $+\infty$. L’équation $f(x) = 0$ a donc une unique solution dans $\mathbb{R}$.
4. $f(1{,}07) \approx -0{,}015$, $f(1{,}075) \approx 0{,}005$ et $f(1{,}08) \approx 0{,}025$ : $1{,}07 < \alpha < 1{,}075$, donc $\alpha \approx 1{,}07$.
:::

#### Exercice Compter les solutions
$f(x) = x^3 - 3x + 1$ sur $\mathbb{R}$.
1. Déterminer les limites de $f$, puis dresser son tableau de variations.
2. Démontrer que l’équation $f(x) = 0$ a exactement trois solutions.
3. Donner une valeur approchée au dixième de la plus grande.

::: corrige
1. $f(x) = x^3\left(1 - \dfrac{3}{x^2} + \dfrac{1}{x^3}\right)$ : les limites sont $-\infty$ en $-\infty$ et $+\infty$ en $+\infty$. $f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$. $f(-1) = 3$ et $f(1) = -1$.

<figure class="fig"><svg viewBox="0 0 394 132" width="394" height="132" font-family="Inter"><rect x="4" y="4" width="386" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="390.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−∞</text><text x="184.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">−1</text><text x="276.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">1</text><text x="368.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">+∞</text><text x="92.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−∞</text><text x="184.0" y="76.5" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">3</text><text x="276.0" y="107.5" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−1</text><text x="368.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">+∞</text><line x1="109.1" y1="109.3" x2="167.4" y2="79.9" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="170.1,78.5 163.1,78.9 165.7,84.0" fill="#2F5BFF"/><line x1="198.8" y1="76.5" x2="255.0" y2="95.4" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="257.8,96.4 252.7,91.6 250.8,97.0" fill="#2F5BFF"/><line x1="293.1" y1="93.8" x2="348.2" y2="66.0" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="350.9,64.7 343.9,65.0 346.4,70.1" fill="#2F5BFF"/></svg></figure>


2. $f$ est continue et strictement monotone sur chacun des trois intervalles. $0$ est compris entre $-\infty$ et $3$, entre $3$ et $-1$, puis entre $-1$ et $+\infty$. Il y a donc une unique solution dans $]-\infty \,;\, -1]$, une dans $[-1 \,;\, 1]$ et une dans $[1 \,;\, +\infty[$. Comme $f(-1) \neq 0$ et $f(1) \neq 0$, ces trois solutions sont distinctes.
3. $f(1{,}5) = -0{,}125$ et $f(1{,}55) \approx 0{,}07$ : la solution est environ $1{,}5$.
:::

#### Exercice La dichotomie à la main {Algorithmique}
$f(x) = x^2 - 3$ sur $[1 \,;\, 2]$. On note $\alpha$ la solution de $f(x) = 0$ dans cet intervalle.
1. Quelle est la valeur exacte de $\alpha$ ?
2. Recopier et compléter ce tableau, en suivant la méthode de dichotomie.

| Étape | $a$ | $b$ | $m$ | Signe de $f(m)$ |
|---|---|---|---|---|
| 1 | $1$ | $2$ | $1{,}5$ | $-$ |
| 2 | $1{,}5$ | $2$ | … | … |
| 3 | … | … | … | … |
| 4 | … | … | … | … |

3. Quel encadrement de $\alpha$ obtient-on après ces quatre étapes ?
4. Combien d’étapes faut-il pour que la longueur de l’intervalle soit inférieure à $0{,}001$ ?

::: corrige
1. $\alpha = \sqrt{3}$
2. Étape 2 : $m = 1{,}75$ et $f(1{,}75) = 0{,}0625 > 0$. Étape 3 : $a = 1{,}5$, $b = 1{,}75$, $m = 1{,}625$ et $f(m) \approx -0{,}36 < 0$. Étape 4 : $a = 1{,}625$, $b = 1{,}75$, $m = 1{,}6875$ et $f(m) \approx -0{,}15 < 0$.
3. $1{,}6875 < \alpha < 1{,}75$
4. Après $n$ étapes, la longueur est $\dfrac{1}{2^n}$. $2^9 = 512$ et $2^{10} = 1\,024$ : il faut $10$ étapes.
:::

### Niveau 3 · Suites définies par une fonction

#### Exercice Chercher les points fixes {Échauffement}
Résoudre l’équation $f(x) = x$ dans l’intervalle $I$.
1. $f(x) = 0{,}25x + 6$, $I = \mathbb{R}$
2. $f(x) = \dfrac{5x + 3}{x + 3}$, $I = [0 \,;\, +\infty[$
3. $f(x) = \sqrt{2x + 8}$, $I = [0 \,;\, +\infty[$
4. $f(x) = x^2 - 2x$, $I = \mathbb{R}$

::: corrige
1. $0{,}75x = 6$. $S = \{8\}$.
2. $5x + 3 = x^2 + 3x$, soit $x^2 - 2x - 3 = 0$. Les solutions dans $\mathbb{R}$ sont $-1$ et $3$. Dans $I$, $S = \{3\}$.
3. Pour $x \geqslant 0$, l’équation équivaut à $2x + 8 = x^2$, soit $x^2 - 2x - 8 = 0$. Les racines sont $-2$ et $4$. Dans $I$, $S = \{4\}$.
4. $x^2 - 3x = 0$, soit $x(x - 3) = 0$. $S = \{0 \,;\, 3\}$.
:::

#### Exercice Une suite avec une racine carrée
$(u_n)$ est définie par $u_0 = 0$ et, pour tout entier naturel $n$, $u_{n+1} = \sqrt{2u_n + 3}$. On pose $f(x) = \sqrt{2x + 3}$ sur $[0 \,;\, 3]$.
1. Justifier que $f$ est croissante sur $[0 \,;\, 3]$.
2. Démontrer par récurrence que, pour tout entier naturel $n$, $0 \leqslant u_n \leqslant u_{n+1} \leqslant 3$.
3. En déduire que $(u_n)$ converge, puis déterminer sa limite.

::: corrige
1. $x \mapsto 2x + 3$ est croissante et positive sur $[0 \,;\, 3]$, et la racine carrée est croissante : $f$ est croissante.
2. **Initialisation** : $u_1 = \sqrt{3} \approx 1{,}73$ et $0 \leqslant 0 \leqslant \sqrt{3} \leqslant 3$. **Hérédité** : si $0 \leqslant u_n \leqslant u_{n+1} \leqslant 3$, alors $f(0) \leqslant f(u_n) \leqslant f(u_{n+1}) \leqslant f(3)$, soit $\sqrt{3} \leqslant u_{n+1} \leqslant u_{n+2} \leqslant 3$. Comme $0 \leqslant \sqrt{3}$, la propriété est vraie au rang $n+1$. **Conclusion** : elle est vraie pour tout entier naturel $n$.
3. $(u_n)$ est croissante et majorée par $3$, donc elle converge vers un réel $\ell$ de $[0 \,;\, 3]$. $f$ est continue sur $[0 \,;\, 3]$, donc $\ell = \sqrt{2\ell + 3}$, d’où $\ell^2 - 2\ell - 3 = 0$. Les solutions sont $-1$ et $3$. Comme $\ell \geqslant 0$, $\ell = 3$.
:::

#### Exercice Une suite décroissante
$f(x) = \dfrac{3x + 4}{x + 3}$ sur $[0 \,;\, +\infty[$. $(u_n)$ est définie par $u_0 = 5$ et, pour tout entier naturel $n$, $u_{n+1} = f(u_n)$.
1. Calculer $f'(x)$ et en déduire le sens de variation de $f$.
2. Démontrer par récurrence que, pour tout entier naturel $n$, $2 \leqslant u_{n+1} \leqslant u_n$.
3. En déduire que $(u_n)$ converge et déterminer sa limite.

::: corrige
1. $f'(x) = \dfrac{3(x + 3) - (3x + 4)}{(x + 3)^2} = \dfrac{5}{(x+3)^2} > 0$ : $f$ est strictement croissante.
2. **Initialisation** : $u_1 = \dfrac{19}{8} = 2{,}375$ et $2 \leqslant 2{,}375 \leqslant 5$. **Hérédité** : si $2 \leqslant u_{n+1} \leqslant u_n$, alors $f(2) \leqslant f(u_{n+1}) \leqslant f(u_n)$. Or $f(2) = \dfrac{10}{5} = 2$, donc $2 \leqslant u_{n+2} \leqslant u_{n+1}$. **Conclusion** : c’est vrai pour tout entier naturel $n$.
3. $(u_n)$ est décroissante et minorée par $2$, donc elle converge vers un réel $\ell \geqslant 2$. $f$ est continue sur $[0 \,;\, +\infty[$, donc $f(\ell) = \ell$ : $3\ell + 4 = \ell^2 + 3\ell$, soit $\ell^2 = 4$. Comme $\ell \geqslant 2$, $\ell = 2$.
:::

#### Exercice Un raisonnement à corriger
$(u_n)$ est définie par $u_0 = 2$ et, pour tout entier naturel $n$, $u_{n+1} = u_n^2$. Un élève écrit : « $f(x) = x^2$ est continue. La limite vérifie $\ell = \ell^2$, donc $\ell = 0$ ou $\ell = 1$. »
1. Calculer $u_1$, $u_2$ et $u_3$. La réponse de l’élève est-elle plausible ?
2. Quelle étape a-t-il oubliée ?
3. Démontrer par récurrence que, pour tout entier naturel $n$, $u_n \geqslant 2^n$. Quelle est la limite de $(u_n)$ ?

::: corrige
1. $u_1 = 4$, $u_2 = 16$ et $u_3 = 256$ : la suite semble tendre vers $+\infty$, donc la réponse n’est pas plausible.
2. Il n’a pas démontré que la suite converge. L’égalité $\ell = f(\ell)$ n’est vraie que si la suite converge.
3. **Initialisation** : $2 \geqslant 2^0 = 1$. **Hérédité** : si $u_n \geqslant 2^n$, alors $u_{n+1} = u_n^2 \geqslant 2^{2n}$. Pour $n \geqslant 1$, $2n \geqslant n + 1$, donc $u_{n+1} \geqslant 2^{n+1}$ ; pour $n = 0$, $u_1 = 4 \geqslant 2$. **Conclusion** : $u_n \geqslant 2^n$ pour tout $n$. Comme $2^n$ tend vers $+\infty$, $(u_n)$ tend vers $+\infty$ par comparaison.
:::

### Niveau 4 · Problèmes

#### Exercice Une fonction auxiliaire {Bac}
**Partie A.** On pose $g(x) = x + (x - 1)\mathrm{e}^x$ sur $[0 \,;\, 2]$.
1. Montrer que $g'(x) = 1 + x\mathrm{e}^x$ et en déduire le sens de variation de $g$.
2. Démontrer que l’équation $g(x) = 0$ a une unique solution $\alpha$ dans $[0 \,;\, 2]$.
3. Donner un encadrement de $\alpha$ d’amplitude $0{,}1$, puis le signe de $g(x)$ sur $[0 \,;\, 2]$.

**Partie B.** On pose $f(x) = \dfrac{x^2}{2} + 1 + (x - 2)\mathrm{e}^x$ sur $[0 \,;\, 2]$.

4. Montrer que $f'(x) = g(x)$.
5. Dresser le tableau de variations de $f$ sur $[0 \,;\, 2]$.

::: corrige
1. $g'(x) = 1 + \mathrm{e}^x + (x - 1)\mathrm{e}^x = 1 + x\mathrm{e}^x$. Sur $[0 \,;\, 2]$, $x\mathrm{e}^x \geqslant 0$, donc $g'(x) > 0$ : $g$ est strictement croissante.
2. $g$ est continue et strictement croissante sur $[0 \,;\, 2]$. $g(0) = -1$ et $g(2) = 2 + \mathrm{e}^2 > 0$. $0$ est compris entre ces deux valeurs, donc l’équation $g(x) = 0$ a une unique solution $\alpha$ dans $[0 \,;\, 2]$.
3. $g(0{,}6) \approx -0{,}13$ et $g(0{,}7) \approx 0{,}10$ : $0{,}6 < \alpha < 0{,}7$. $g$ est strictement croissante et s’annule en $\alpha$ : $g(x) < 0$ sur $[0 \,;\, \alpha[$ et $g(x) > 0$ sur $]\alpha \,;\, 2]$.
4. $f'(x) = x + \mathrm{e}^x + (x - 2)\mathrm{e}^x = x + (x - 1)\mathrm{e}^x = g(x)$
5. $f'(x)$ a le signe de $g(x)$. $f(0) = 1 - 2 = -1$ et $f(2) = 2 + 1 = 3$.

<figure class="fig"><svg viewBox="0 0 338 132" width="338" height="132" font-family="Inter"><rect x="4" y="4" width="330" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="334.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">0</text><text x="202.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">α</text><text x="312.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">2</text><text x="92.0" y="92.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">−1</text><text x="202.0" y="123.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">f(α)</text><text x="312.0" y="61.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="600">3</text><line x1="110.5" y1="92.2" x2="173.7" y2="110.0" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="176.6,110.8 171.2,106.4 169.7,111.9" fill="#2F5BFF"/><line x1="225.0" y1="105.0" x2="295.8" y2="65.1" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="298.4,63.7 291.4,64.3 294.2,69.3" fill="#2F5BFF"/></svg></figure>

:::

#### Exercice Une boîte sans couvercle
Dans une feuille carrée de $20$ cm de côté, on découpe un carré de côté $x$ cm à chaque coin, puis on plie pour obtenir une boîte sans couvercle.
1. À quel intervalle $x$ appartient-il ? Montrer que le volume de la boîte, en cm³, est $V(x) = 4x^3 - 80x^2 + 400x$.
2. Étudier les variations de $V$ sur $[0 \,;\, 10]$.
3. Démontrer qu’il existe exactement deux valeurs de $x$ pour lesquelles le volume est de $500$ cm³. Donner leurs valeurs approchées au dixième.

::: corrige
1. On retire $2x$ à un côté de $20$ cm : $x \in [0 \,;\, 10]$. $V(x) = x(20 - 2x)^2 = x(400 - 80x + 4x^2) = 4x^3 - 80x^2 + 400x$.
2. $V'(x) = 12x^2 - 160x + 400 = 4(3x^2 - 40x + 100)$. $\Delta = 1\,600 - 1\,200 = 400$, et les racines sont $\dfrac{40 - 20}{6} = \dfrac{10}{3}$ et $\dfrac{40 + 20}{6} = 10$. $V$ est croissante sur $\left[0 \,;\, \dfrac{10}{3}\right]$, puis décroissante sur $\left[\dfrac{10}{3} \,;\, 10\right]$. $V\left(\dfrac{10}{3}\right) = \dfrac{16\,000}{27} \approx 592{,}6$.
3. $V$ est continue et strictement monotone sur chaque intervalle. $V(0) = 0$, $V\left(\dfrac{10}{3}\right) \approx 592{,}6$ et $V(10) = 0$ : $500$ est compris entre les valeurs aux bornes sur chacun des deux intervalles. Il y a donc une unique solution sur chacun, soit deux en tout. À la calculatrice, on trouve environ $1{,}9$ et $5$. La seconde est exacte : $V(5) = 5 \times 10^2 = 500$.
:::

#### Exercice La méthode de Newton {Algorithmique}
On cherche la solution $\alpha$ de $f(x) = 0$, où $f(x) = x^3 - 2x - 5$, dans $[2 \,;\, 3]$. À partir de $x_0 = 3$, on construit $x_{n+1}$ : c’est l’abscisse du point où la tangente à la courbe au point d’abscisse $x_n$ coupe l’axe des abscisses.
1. Montrer que l’équation $f(x) = 0$ a une unique solution dans $[2 \,;\, 3]$.
2. Donner l’équation de la tangente au point d’abscisse $x_n$, et en déduire que $x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}$.
3. Calculer $x_1$, puis une valeur approchée de $x_2$ et de $x_3$ au millième.
4. Écrire une fonction Python `newton(n)` qui renvoie $x_n$.

::: corrige
1. $f'(x) = 3x^2 - 2 > 0$ sur $[2 \,;\, 3]$ : $f$ est continue et strictement croissante. $f(2) = -1$ et $f(3) = 16$, donc il y a une unique solution.
2. $y = f'(x_n)(x - x_n) + f(x_n)$. Pour $y = 0$, comme $f'(x_n) \neq 0$ : $x - x_n = -\dfrac{f(x_n)}{f'(x_n)}$, d’où le résultat.
3. $x_1 = 3 - \dfrac{16}{25} = 2{,}36$ ; $x_2 \approx 2{,}127$ ; $x_3 \approx 2{,}095$.
4. Par exemple :

```
def newton(n):
    x = 3
    for i in range(n):
        x = x - (x ** 3 - 2 * x - 5) / (3 * x ** 2 - 2)
    return x
```
:::

#### Exercice Contrôle, sujet 1 {Contrôle}
1. $f(x) = 2x + 1$ si $x < 3$ et $f(x) = x^2 - 2$ si $x \geqslant 3$. $f$ est-elle continue en $3$ ?
2. $g(x) = 2x^3 + x - 12$ sur $[0 \,;\, 3]$. Démontrer que l’équation $g(x) = 0$ a une unique solution $\alpha$ dans $[0 \,;\, 3]$, puis donner un encadrement de $\alpha$ d’amplitude $0{,}1$.
3. $(u_n)$ est définie par $u_0 = 8$ et, pour tout entier naturel $n$, $u_{n+1} = \sqrt{u_n + 12}$.
   a. Démontrer par récurrence que, pour tout entier naturel $n$, $4 \leqslant u_{n+1} \leqslant u_n \leqslant 8$.
   b. En déduire que $(u_n)$ converge et déterminer sa limite.

::: corrige
1. $f(3) = 7$, et $\displaystyle\lim_{x \to 3^-} f(x) = 2 \times 3 + 1 = 7$ : $f$ est continue en $3$.
2. $g'(x) = 6x^2 + 1 > 0$ : $g$ est continue et strictement croissante. $g(0) = -12$ et $g(3) = 45$. $0$ est compris entre ces valeurs, donc il y a une unique solution $\alpha$. $g(1{,}7) \approx -0{,}47$ et $g(1{,}8) \approx 1{,}46$ : $1{,}7 < \alpha < 1{,}8$.
3. a. $f(x) = \sqrt{x + 12}$ est croissante sur $[4 \,;\, 8]$. **Initialisation** : $u_1 = \sqrt{20} \approx 4{,}47$ et $4 \leqslant \sqrt{20} \leqslant 8 \leqslant 8$. **Hérédité** : si $4 \leqslant u_{n+1} \leqslant u_n \leqslant 8$, alors $\sqrt{16} \leqslant u_{n+2} \leqslant u_{n+1} \leqslant \sqrt{20}$, donc $4 \leqslant u_{n+2} \leqslant u_{n+1} \leqslant 8$. **Conclusion** : c’est vrai pour tout entier naturel $n$.
   b. $(u_n)$ est décroissante et minorée par $4$, donc elle converge vers un réel $\ell$ de $[4 \,;\, 8]$. $f$ est continue, donc $\ell = \sqrt{\ell + 12}$, d’où $\ell^2 - \ell - 12 = 0$. Les solutions sont $-3$ et $4$ : $\ell = 4$.
:::

#### Exercice Contrôle, sujet 2 {Contrôle}
1. Énoncer le théorème des valeurs intermédiaires pour une fonction strictement monotone.
2. $f(x) = x\mathrm{e}^x - 1$ sur $[0 \,;\, 1]$.
   a. Calculer $f'(x)$ et étudier les variations de $f$.
   b. Démontrer que l’équation $x\mathrm{e}^x = 1$ a une unique solution $\alpha$ dans $[0 \,;\, 1]$.
   c. Donner une valeur approchée de $\alpha$ au centième.
   d. Démontrer que $\mathrm{e}^{-\alpha} = \alpha$.
3. On utilise la fonction `dichotomie` du cours sur $[0 \,;\, 1]$ avec la précision $0{,}1$. Combien de fois la boucle est-elle exécutée ?

::: corrige
1. Voir le cours, partie 2.
2. a. $f'(x) = \mathrm{e}^x + x\mathrm{e}^x = (x + 1)\mathrm{e}^x > 0$ sur $[0 \,;\, 1]$ : $f$ est strictement croissante.
   b. $f$ est continue et strictement croissante. $f(0) = -1$ et $f(1) = \mathrm{e} - 1 > 0$. $0$ est compris entre ces valeurs, donc l’équation $f(x) = 0$, c’est-à-dire $x\mathrm{e}^x = 1$, a une unique solution $\alpha$ dans $[0 \,;\, 1]$.
   c. $f(0{,}567) \approx -0{,}0004$ et $f(0{,}568) \approx 0{,}0024$ : $\alpha \approx 0{,}57$.
   d. $\alpha\mathrm{e}^\alpha = 1$, donc $\alpha = \dfrac{1}{\mathrm{e}^\alpha} = \mathrm{e}^{-\alpha}$.
3. Les longueurs successives sont $1$ ; $0{,}5$ ; $0{,}25$ ; $0{,}125$ ; $0{,}0625$. La boucle s’arrête quand la longueur est inférieure ou égale à $0{,}1$ : elle est exécutée $4$ fois.
:::

#### Exercice Défi : la randonnée {Approfondissement}
1. $f$ est une fonction continue sur $[0 \,;\, 1]$, à valeurs dans $[0 \,;\, 1]$. En étudiant $g(x) = f(x) - x$, démontrer que l’équation $f(x) = x$ a au moins une solution dans $[0 \,;\, 1]$.
2. Une randonneuse monte un sentier samedi, de $8$ h à $12$ h. Elle redescend dimanche par le même sentier, de $8$ h à $12$ h. Démontrer qu’il existe un point du sentier où elle est passée à la même heure les deux jours.

::: corrige
1. $g$ est continue, comme différence de fonctions continues. $g(0) = f(0) \geqslant 0$ et $g(1) = f(1) - 1 \leqslant 0$. $0$ est compris entre $g(1)$ et $g(0)$, donc, d’après le théorème des valeurs intermédiaires, il existe un réel $c$ de $[0 \,;\, 1]$ tel que $g(c) = 0$, c’est-à-dire $f(c) = c$.
2. On note $m(t)$ et $d(t)$ la distance au départ du sentier, à l’heure $t$, samedi et dimanche, et $L$ la longueur du sentier. Ces fonctions sont continues. On pose $g(t) = m(t) - d(t)$. À $8$ h, $g = 0 - L < 0$. À $12$ h, $g = L - 0 > 0$. D’après le théorème des valeurs intermédiaires, $g$ s’annule au moins une fois : à cette heure, elle est au même point du sentier les deux jours.
:::

### Niveau 5 · Entraînement intensif

#### Exercice Équation f(x) = 0
Montrer que l’équation $f(x) = 0$ a une unique solution $\alpha$ dans l’intervalle donné, puis donner un encadrement de $\alpha$ d’amplitude $0{,}01$.
1. $f(x) = 2x^3 + 6x - 30$ sur $[2 \,;\, 3]$
2. $f(x) = x^3 + 6x + 28$ sur $[-3 \,;\, -2]$
3. $f(x) = x^3 + x + 12$ sur $[-3 \,;\, -2]$
4. $f(x) = 2x^3 + 3x + 20$ sur $[-2 \,;\, -1]$
5. $f(x) = x^3 + 6x + 21$ sur $[-3 \,;\, -2]$
6. $f(x) = x^3 + 2x + 28$ sur $[-3 \,;\, -2]$
7. $f(x) = x^3 + x + 6$ sur $[-2 \,;\, -1]$
8. $f(x) = x^3 + 4x + 29$ sur $[-3 \,;\, -2]$

::: corrige
1. $f'(x) = 6x^2 + 6 > 0$, $f(2) = -2$ et $f(3) = 42$ ; $2{,}06 < \alpha < 2{,}07$
2. $f'(x) = 3x^2 + 6 > 0$, $f(-3) = -17$ et $f(-2) = 8$ ; $-2{,}4 < \alpha < -2{,}39$
3. $f'(x) = 3x^2 + 1 > 0$, $f(-3) = -18$ et $f(-2) = 2$ ; $-2{,}15 < \alpha < -2{,}14$
4. $f'(x) = 6x^2 + 3 > 0$, $f(-2) = -2$ et $f(-1) = 15$ ; $-1{,}93 < \alpha < -1{,}92$
5. $f'(x) = 3x^2 + 6 > 0$, $f(-3) = -24$ et $f(-2) = 1$ ; $-2{,}06 < \alpha < -2{,}05$
6. $f'(x) = 3x^2 + 2 > 0$, $f(-3) = -5$ et $f(-2) = 16$ ; $-2{,}82 < \alpha < -2{,}81$
7. $f'(x) = 3x^2 + 1 > 0$, $f(-2) = -4$ et $f(-1) = 4$ ; $-1{,}64 < \alpha < -1{,}63$
8. $f'(x) = 3x^2 + 4 > 0$, $f(-3) = -10$ et $f(-2) = 13$ ; $-2{,}65 < \alpha < -2{,}64$
:::
