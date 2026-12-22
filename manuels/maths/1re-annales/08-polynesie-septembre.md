---
titre: Polynésie 2026 (septembre)
niveau: Épreuve 1re
matiere: maths
numero: 8
type: sujet
objectifs: Probabilités conditionnelles | Fonction exponentielle | Suite et Python
---

<p class="src">Voie générale, élèves qui suivent la spécialité mathématiques, session de septembre 2026. Sujet recopié d’après la transcription de l’APMEP. Dans le tableau de l’exercice 2, une valeur mal arrondie ($0{,}025$) a été corrigée ($0{,}024$).</p>

## Partie 1 : automatismes

*6 points · sans calculatrice.*
*Aucune justification n’est demandée et une seule réponse est possible par question. Pour chaque question, reporter son numéro sur la copie et indiquer la réponse. Une réponse fausse ou l’absence de réponse n’enlève aucun point.*

#### Exercice Questions à choix multiples {6 points}

<div class="q">

**Question 1**
On note $S$ l’ensemble des solutions dans $\mathbb{R}$ de l’équation $(2x - 6)(x + 4) = 0$. On a :

<table class="tab qcm"><tr><td><b>A.</b> $S = \{4 \,;\, 6\}$</td><td><b>B.</b> $S = \{-4 \,;\, 6\}$</td><td><b>C.</b> $S = \{3 \,;\, 4\}$</td><td><b>D.</b> $S = \{-4 \,;\, 3\}$</td></tr></table>

</div>

<div class="q">

**Question 2**
On lance un dé cubique équilibré numéroté de $1$ à $6$. Quelle est la probabilité d’obtenir un nombre strictement supérieur à $4$ ?

<table class="tab qcm"><tr><td><b>A.</b> $\dfrac{1}{2}$</td><td><b>B.</b> $\dfrac{1}{3}$</td><td><b>C.</b> $\dfrac{1}{4}$</td><td><b>D.</b> $\dfrac{1}{5}$</td></tr></table>

</div>

<div class="q">

**Question 3**
La seule égalité vraie est :

<table class="tab qcm"><tr><td><b>A.</b> $3^{-5} \times 6^{-5} = 18^{-10}$</td><td><b>B.</b> $\left(3^{-5}\right)^2 = 3^{-3}$</td></tr><tr><td><b>C.</b> $\dfrac{3}{3^5} = 3^{-4}$</td><td><b>D.</b> $\dfrac{3^{-2}}{3^8} = 3^{-6}$</td></tr></table>

</div>

<div class="q">

**Question 4**
On a représenté ci-dessous quatre droites dans un repère orthonormé.

<figure class="fig"><svg viewBox="0 0 260 207" width="260" height="207" font-family="Inter"><line x1="14.0" y1="12.0" x2="14.0" y2="183.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="33.0" y1="12.0" x2="33.0" y2="183.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="52.0" y1="12.0" x2="52.0" y2="183.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="71.0" y1="12.0" x2="71.0" y2="183.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="90.0" y1="12.0" x2="90.0" y2="183.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="109.0" y1="12.0" x2="109.0" y2="183.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="128.0" y1="12.0" x2="128.0" y2="183.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="147.0" y1="12.0" x2="147.0" y2="183.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="166.0" y1="12.0" x2="166.0" y2="183.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="185.0" y1="12.0" x2="185.0" y2="183.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="204.0" y1="12.0" x2="204.0" y2="183.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="223.0" y1="12.0" x2="223.0" y2="183.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="242.0" y1="12.0" x2="242.0" y2="183.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="183.0" x2="242.0" y2="183.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="164.0" x2="242.0" y2="164.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="145.0" x2="242.0" y2="145.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="126.0" x2="242.0" y2="126.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="107.0" x2="242.0" y2="107.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="88.0" x2="242.0" y2="88.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="69.0" x2="242.0" y2="69.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="50.0" x2="242.0" y2="50.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="31.0" x2="242.0" y2="31.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="12.0" x2="242.0" y2="12.0" stroke="#C9CFDF" stroke-width="0.8"/><line x1="14.0" y1="126.0" x2="251.0" y2="126.0" stroke="#0A0F1F" stroke-width="1.8"/><line x1="128.0" y1="183.0" x2="128.0" y2="3.0" stroke="#0A0F1F" stroke-width="1.8"/><path d="M246.0 122.0L252.0 126.0L246.0 130.0M124.0 8.0L128.0 2.0L132.0 8.0" fill="none" stroke="#0A0F1F" stroke-width="1.6"/><polyline points="185.0,183.0 185.0,12.0" fill="none" stroke="#FF5A4E" stroke-width="2.3" stroke-linejoin="round"/><polyline points="14.0,12.0 14.9,12.9 15.9,13.9 16.9,14.9 17.8,15.8 18.8,16.8 19.7,17.7 20.6,18.6 21.6,19.6 22.6,20.6 23.5,21.5 24.4,22.4 25.4,23.4 26.4,24.4 27.3,25.3 28.2,26.2 29.2,27.2 30.1,28.1 31.1,29.1 32.1,30.1 33.0,31.0 33.9,31.9 34.9,32.9 35.9,33.9 36.8,34.8 37.8,35.8 38.7,36.7 39.6,37.6 40.6,38.6 41.6,39.6 42.5,40.5 43.4,41.4 44.4,42.4 45.4,43.4 46.3,44.3 47.2,45.2 48.2,46.2 49.1,47.1 50.1,48.1 51.1,49.1 52.0,50.0 52.9,50.9 53.9,51.9 54.9,52.9 55.8,53.8 56.8,54.8 57.7,55.7 58.6,56.6 59.6,57.6 60.6,58.6 61.5,59.5 62.4,60.4 63.4,61.4 64.3,62.4 65.3,63.3 66.2,64.2 67.2,65.2 68.2,66.2 69.1,67.1 70.1,68.1 71.0,69.0 71.9,69.9 72.9,70.9 73.8,71.8 74.8,72.8 75.8,73.8 76.7,74.7 77.7,75.7 78.6,76.6 79.5,77.5 80.5,78.5 81.5,79.5 82.4,80.4 83.3,81.3 84.3,82.3 85.2,83.2 86.2,84.2 87.2,85.2 88.1,86.1 89.0,87.0 90.0,88.0 91.0,89.0 91.9,89.9 92.9,90.9 93.8,91.8 94.8,92.8 95.7,93.7 96.6,94.6 97.6,95.6 98.5,96.5 99.5,97.5 100.5,98.5 101.4,99.4 102.4,100.4 103.3,101.3 104.2,102.2 105.2,103.2 106.1,104.1 107.1,105.1 108.0,106.0 109.0,107.0 110.0,108.0 110.9,108.9 111.9,109.9 112.8,110.8 113.8,111.8 114.7,112.7 115.6,113.6 116.6,114.6 117.5,115.5 118.5,116.5 119.5,117.5 120.4,118.4 121.4,119.4 122.3,120.3 123.2,121.2 124.2,122.2 125.1,123.1 126.1,124.1 127.0,125.0 128.0,126.0 128.9,127.0 129.9,127.9 130.9,128.9 131.8,129.8 132.8,130.8 133.7,131.7 134.6,132.6 135.6,133.6 136.6,134.6 137.5,135.5 138.4,136.4 139.4,137.4 140.4,138.4 141.3,139.3 142.2,140.2 143.2,141.2 144.2,142.2 145.1,143.1 146.1,144.1 147.0,145.0 147.9,145.9 148.9,146.9 149.8,147.8 150.8,148.8 151.8,149.8 152.7,150.7 153.7,151.7 154.6,152.6 155.6,153.6 156.5,154.5 157.4,155.4 158.4,156.4 159.3,157.3 160.3,158.3 161.2,159.2 162.2,160.2 163.2,161.2 164.1,162.1 165.1,163.1 166.0,164.0 167.0,165.0 167.9,165.9 168.8,166.8 169.8,167.8 170.8,168.8 171.7,169.7 172.7,170.7 173.6,171.6 174.5,172.5 175.5,173.5 176.5,174.5 177.4,175.4 178.3,176.3 179.3,177.3 180.2,178.2 181.2,179.2 182.2,180.2 183.1,181.1 184.0,182.0 185.0,183.0 185.0,183.0" fill="none" stroke="#0A0F1F" stroke-width="2.3" stroke-linejoin="round"/><polyline points="14.0,69.0 14.9,69.0 15.9,69.0 16.9,69.0 17.8,69.0 18.8,69.0 19.7,69.0 20.6,69.0 21.6,69.0 22.6,69.0 23.5,69.0 24.4,69.0 25.4,69.0 26.4,69.0 27.3,69.0 28.2,69.0 29.2,69.0 30.1,69.0 31.1,69.0 32.1,69.0 33.0,69.0 33.9,69.0 34.9,69.0 35.9,69.0 36.8,69.0 37.8,69.0 38.7,69.0 39.6,69.0 40.6,69.0 41.6,69.0 42.5,69.0 43.4,69.0 44.4,69.0 45.4,69.0 46.3,69.0 47.2,69.0 48.2,69.0 49.1,69.0 50.1,69.0 51.1,69.0 52.0,69.0 52.9,69.0 53.9,69.0 54.9,69.0 55.8,69.0 56.8,69.0 57.7,69.0 58.6,69.0 59.6,69.0 60.6,69.0 61.5,69.0 62.4,69.0 63.4,69.0 64.3,69.0 65.3,69.0 66.2,69.0 67.2,69.0 68.2,69.0 69.1,69.0 70.1,69.0 71.0,69.0 71.9,69.0 72.9,69.0 73.8,69.0 74.8,69.0 75.8,69.0 76.7,69.0 77.7,69.0 78.6,69.0 79.5,69.0 80.5,69.0 81.5,69.0 82.4,69.0 83.3,69.0 84.3,69.0 85.2,69.0 86.2,69.0 87.2,69.0 88.1,69.0 89.0,69.0 90.0,69.0 91.0,69.0 91.9,69.0 92.9,69.0 93.8,69.0 94.8,69.0 95.7,69.0 96.6,69.0 97.6,69.0 98.5,69.0 99.5,69.0 100.5,69.0 101.4,69.0 102.4,69.0 103.3,69.0 104.2,69.0 105.2,69.0 106.1,69.0 107.1,69.0 108.0,69.0 109.0,69.0 110.0,69.0 110.9,69.0 111.9,69.0 112.8,69.0 113.8,69.0 114.7,69.0 115.6,69.0 116.6,69.0 117.5,69.0 118.5,69.0 119.5,69.0 120.4,69.0 121.4,69.0 122.3,69.0 123.2,69.0 124.2,69.0 125.1,69.0 126.1,69.0 127.0,69.0 128.0,69.0 128.9,69.0 129.9,69.0 130.9,69.0 131.8,69.0 132.8,69.0 133.7,69.0 134.6,69.0 135.6,69.0 136.6,69.0 137.5,69.0 138.4,69.0 139.4,69.0 140.4,69.0 141.3,69.0 142.2,69.0 143.2,69.0 144.2,69.0 145.1,69.0 146.1,69.0 147.0,69.0 147.9,69.0 148.9,69.0 149.8,69.0 150.8,69.0 151.8,69.0 152.7,69.0 153.7,69.0 154.6,69.0 155.6,69.0 156.5,69.0 157.4,69.0 158.4,69.0 159.3,69.0 160.3,69.0 161.2,69.0 162.2,69.0 163.2,69.0 164.1,69.0 165.1,69.0 166.0,69.0 167.0,69.0 167.9,69.0 168.8,69.0 169.8,69.0 170.8,69.0 171.7,69.0 172.7,69.0 173.6,69.0 174.5,69.0 175.5,69.0 176.5,69.0 177.4,69.0 178.3,69.0 179.3,69.0 180.2,69.0 181.2,69.0 182.2,69.0 183.1,69.0 184.0,69.0 185.0,69.0 186.0,69.0 186.9,69.0 187.8,69.0 188.8,69.0 189.8,69.0 190.7,69.0 191.7,69.0 192.6,69.0 193.5,69.0 194.5,69.0 195.5,69.0 196.4,69.0 197.3,69.0 198.3,69.0 199.2,69.0 200.2,69.0 201.2,69.0 202.1,69.0 203.0,69.0 204.0,69.0 205.0,69.0 205.9,69.0 206.8,69.0 207.8,69.0 208.8,69.0 209.7,69.0 210.7,69.0 211.6,69.0 212.5,69.0 213.5,69.0 214.5,69.0 215.4,69.0 216.3,69.0 217.3,69.0 218.2,69.0 219.2,69.0 220.2,69.0 221.1,69.0 222.0,69.0 223.0,69.0 224.0,69.0 224.9,69.0 225.8,69.0 226.8,69.0 227.8,69.0 228.7,69.0 229.7,69.0 230.6,69.0 231.5,69.0 232.5,69.0 233.5,69.0 234.4,69.0 235.3,69.0 236.3,69.0 237.2,69.0 238.2,69.0 239.2,69.0 240.1,69.0 241.0,69.0 242.0,69.0" fill="none" stroke="#2F5BFF" stroke-width="2.3" stroke-linejoin="round"/><polyline points="52.0,183.0 52.0,183.0 52.9,182.0 53.9,181.1 54.9,180.2 55.8,179.2 56.8,178.2 57.7,177.3 58.6,176.3 59.6,175.4 60.6,174.5 61.5,173.5 62.4,172.5 63.4,171.6 64.3,170.7 65.3,169.7 66.2,168.8 67.2,167.8 68.2,166.8 69.1,165.9 70.1,165.0 71.0,164.0 71.9,163.1 72.9,162.1 73.8,161.2 74.8,160.2 75.8,159.2 76.7,158.3 77.7,157.3 78.6,156.4 79.5,155.4 80.5,154.5 81.5,153.6 82.4,152.6 83.3,151.7 84.3,150.7 85.2,149.8 86.2,148.8 87.2,147.8 88.1,146.9 89.0,145.9 90.0,145.0 91.0,144.1 91.9,143.1 92.9,142.2 93.8,141.2 94.8,140.2 95.7,139.3 96.6,138.4 97.6,137.4 98.5,136.4 99.5,135.5 100.5,134.6 101.4,133.6 102.4,132.6 103.3,131.7 104.2,130.8 105.2,129.8 106.1,128.9 107.1,127.9 108.0,127.0 109.0,126.0 110.0,125.0 110.9,124.1 111.9,123.1 112.8,122.2 113.8,121.2 114.7,120.3 115.6,119.4 116.6,118.4 117.5,117.5 118.5,116.5 119.5,115.5 120.4,114.6 121.4,113.6 122.3,112.7 123.2,111.8 124.2,110.8 125.1,109.9 126.1,108.9 127.0,108.0 128.0,107.0 128.9,106.0 129.9,105.1 130.9,104.1 131.8,103.2 132.8,102.2 133.7,101.3 134.6,100.4 135.6,99.4 136.6,98.5 137.5,97.5 138.4,96.5 139.4,95.6 140.4,94.6 141.3,93.7 142.2,92.8 143.2,91.8 144.2,90.9 145.1,89.9 146.1,89.0 147.0,88.0 147.9,87.0 148.9,86.1 149.8,85.1 150.8,84.2 151.8,83.2 152.7,82.3 153.7,81.4 154.6,80.4 155.6,79.5 156.5,78.5 157.4,77.5 158.4,76.6 159.3,75.6 160.3,74.7 161.2,73.8 162.2,72.8 163.2,71.9 164.1,70.9 165.1,69.9 166.0,69.0 167.0,68.0 167.9,67.1 168.8,66.1 169.8,65.2 170.8,64.2 171.7,63.3 172.7,62.4 173.6,61.4 174.5,60.5 175.5,59.5 176.5,58.5 177.4,57.6 178.3,56.6 179.3,55.7 180.2,54.8 181.2,53.8 182.2,52.9 183.1,51.9 184.0,51.0 185.0,50.0 186.0,49.0 186.9,48.1 187.8,47.1 188.8,46.2 189.8,45.2 190.7,44.3 191.7,43.4 192.6,42.4 193.5,41.5 194.5,40.5 195.5,39.5 196.4,38.6 197.3,37.6 198.3,36.7 199.2,35.8 200.2,34.8 201.2,33.9 202.1,32.9 203.0,32.0 204.0,31.0 205.0,30.0 205.9,29.1 206.8,28.1 207.8,27.2 208.8,26.2 209.7,25.3 210.7,24.4 211.6,23.4 212.5,22.5 213.5,21.5 214.5,20.5 215.4,19.6 216.3,18.6 217.3,17.7 218.2,16.8 219.2,15.8 220.2,14.9 221.1,13.9 222.0,13.0 223.0,12.0 223.0,12.0" fill="none" stroke="#2E9E6B" stroke-width="2.3" stroke-linejoin="round"/><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="14.0" y="140.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="33.0" y="140.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="52.0" y="140.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="71.0" y="140.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="90.0" y="120.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="113.0" y="140.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="151.0" y="140.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="166.0" y="140.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="192.0" y="140.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="204.0" y="140.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="223.0" y="140.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="242.0" y="140.0" fill="#0A0F1F" font-size="10.5" text-anchor="middle" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="122.0" y="187.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="122.0" y="168.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="122.0" y="149.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">−1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="122.0" y="107.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">1</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="122.0" y="92.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">2</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="134.0" y="66.0" fill="#0A0F1F" font-size="10.5" text-anchor="start" font-weight="500">3</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="122.0" y="54.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">4</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="122.0" y="35.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">5</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="122.0" y="16.0" fill="#0A0F1F" font-size="10.5" text-anchor="end" font-weight="500">6</text><text paint-order="stroke" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" x="133.0" y="121.0" fill="#0A0F1F" font-size="11" text-anchor="start" font-weight="700">O</text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="172.7" y="29.3" fill="#FF5A4E" font-size="13" text-anchor="middle" font-weight="700">D<tspan dy="4" font-size="9.5">1</tspan></text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="57.7" y="35.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="700">D<tspan dy="4" font-size="9.5">2</tspan></text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="25.4" y="58.8" fill="#2F5BFF" font-size="13" text-anchor="middle" font-weight="700">D<tspan dy="4" font-size="9.5">3</tspan></text><text paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round" x="53.9" y="160.4" fill="#2E9E6B" font-size="13" text-anchor="middle" font-weight="700">D<tspan dy="4" font-size="9.5">4</tspan></text></svg></figure>

Parmi les quatre affirmations suivantes, laquelle est vraie ?

<table class="tab qcm"><tr><td><b>A.</b> La droite $D_1$ a pour équation $y = 3$</td><td><b>B.</b> La droite $D_2$ a pour coefficient directeur $1$</td></tr><tr><td><b>C.</b> La droite $D_3$ a pour coefficient directeur $3$</td><td><b>D.</b> La droite $D_4$ a pour équation $y = x + 1$</td></tr></table>

</div>

<div class="q">

**Question 5**
Soit $\mathcal{C}_f$ la courbe représentative de la fonction $f$ définie sur $\mathbb{R}$ par $f(x) = 2x^2 - 3x + 1$.
Parmi les quatre points suivants, lequel appartient à $\mathcal{C}_f$ ?

<table class="tab qcm"><tr><td><b>A.</b> $E(-1 \,;\, 2)$</td><td><b>B.</b> $H(-3 \,;\, 28)$</td><td><b>C.</b> $G(2 \,;\, 1)$</td><td><b>D.</b> $K(3 \,;\, 4)$</td></tr></table>

</div>

<div class="q">

**Question 6**
On considère le nombre $E = \left(\dfrac{1}{2} + \dfrac{1}{3}\right) \times \dfrac{2}{5}$. Une écriture simplifiée de $E$ est :

<table class="tab qcm"><tr><td><b>A.</b> $\dfrac{4}{25}$</td><td><b>B.</b> $\dfrac{1}{3}$</td><td><b>C.</b> $\dfrac{2}{30}$</td><td><b>D.</b> $\dfrac{4}{5}$</td></tr></table>

</div>

<div class="q">

**Question 7**
Le prix d’un pantalon a augmenté de $10$ % puis a baissé de $20$ %. Quelle évolution globale a subi le prix du pantalon ?

<table class="tab qcm"><tr><td><b>A.</b> une baisse de $15$ %</td><td><b>B.</b> une augmentation de $8{,}8$ %</td></tr><tr><td><b>C.</b> une baisse de $12$ %</td><td><b>D.</b> une baisse de $10$ %</td></tr></table>

</div>

<div class="q">

**Question 8**
L’accélération gravitationnelle $g$ (en m/s²) d’un astre est donnée par la formule $g = \dfrac{Gm}{r^2}$, où $G$ est la constante gravitationnelle universelle (en N·m²/kg²), $m$ est la masse de l’astre (en kg) et $r$ le rayon de l’astre (en m).
L’expression permettant, à partir de cette formule, d’exprimer le rayon $r$ est :

<table class="tab qcm"><tr><td><b>A.</b> $r = \dfrac{Gm}{g^2}$</td><td><b>B.</b> $r = \sqrt{Gmg}$</td><td><b>C.</b> $r = \sqrt{\dfrac{Gm}{g}}$</td><td><b>D.</b> $r = \sqrt{\dfrac{g}{Gm}}$</td></tr></table>

</div>

::: corrige
1. **Réponse D.** $2x - 6 = 0$ donne $x = 3$, et $x + 4 = 0$ donne $x = -4$.
2. **Réponse B.** Les résultats possibles sont $5$ et $6$ : $\dfrac{2}{6} = \dfrac{1}{3}$.
3. **Réponse C.** $\dfrac{3}{3^5} = 3^{1 - 5} = 3^{-4}$. Les autres valent $18^{-5}$, $3^{-10}$ et $3^{-10}$.
4. **Réponse D.** $D_4$ coupe l’axe des ordonnées à $1$ et monte de $1$ quand on avance de $1$. $D_1$ a pour équation $x = 3$, le coefficient directeur de $D_2$ est $-1$ et celui de $D_3$ est $0$.
5. **Réponse B.** $f(-3) = 2 \times 9 + 9 + 1 = 28$. Pour les autres : $f(-1) = 6$, $f(2) = 3$ et $f(3) = 10$.
6. **Réponse B.** $\dfrac{1}{2} + \dfrac{1}{3} = \dfrac{5}{6}$, puis $\dfrac{5}{6} \times \dfrac{2}{5} = \dfrac{2}{6} = \dfrac{1}{3}$.
7. **Réponse C.** $1{,}1 \times 0{,}8 = 0{,}88$ et $1 - 0{,}88 = 0{,}12$ : c’est une baisse de $12$ %.
8. **Réponse C.** $g r^2 = Gm$, donc $r^2 = \dfrac{Gm}{g}$. Un rayon est positif : $r = \sqrt{\dfrac{Gm}{g}}$.
:::

## Partie 2 : exercices

*14 points · sans calculatrice.*
*La qualité de rédaction, la clarté et la précision des raisonnements sont prises en compte. Les traces de recherche, même incomplètes, sont valorisées.*

#### Exercice Une pièce et deux urnes {4 points}
Un joueur participe à un jeu. Il dispose d’une pièce de monnaie équilibrée et de deux urnes A et B qui contiennent chacune des jetons dorés et des jetons argentés. Il doit commencer par lancer la pièce de monnaie.
- S’il obtient le côté pile, il pioche un jeton dans l’urne A. Il a alors $60$ % de chances de tirer un jeton doré.
- S’il obtient le côté face, il pioche un jeton dans l’urne B. Il a alors $80$ % de chances de tirer un jeton argenté.

On considère l’expérience aléatoire qui consiste à lancer la pièce de monnaie puis à tirer un jeton dans une des deux urnes. On considère les évènements suivants :
- $A$ : le joueur pioche dans l’urne A ;
- $B$ : le joueur pioche dans l’urne B ;
- $D$ : le jeton obtenu est doré ;
- $\overline{D}$ : le jeton obtenu est argenté.

1. Construire un arbre pondéré traduisant la situation.
2. Calculer $P(A \cap D)$, puis interpréter le résultat obtenu.
3. Montrer que $P(D) = 0{,}4$.
4. Le joueur a obtenu un jeton doré. Quelle est la probabilité qu’il l’ait pioché dans l’urne B ?

::: corrige
1. La pièce est équilibrée : chaque urne a une probabilité $0{,}5$. Dans l’urne B, la probabilité d’un jeton doré est $1 - 0{,}8 = 0{,}2$.

<figure class="fig"><svg viewBox="0 0 280 146" width="280" height="146" font-family="Inter"><text x="245.0" y="27.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">D</text><text x="245.0" y="61.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">D</text><line x1="245.0" y1="47.0" x2="254.6" y2="47.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="44.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">A</text><text x="245.0" y="95.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">D</text><text x="245.0" y="129.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">D</text><line x1="245.0" y1="115.0" x2="254.6" y2="115.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="119.0" y="112.0" fill="#0A0F1F" font-size="14" text-anchor="start" font-weight="700">B</text><line x1="14.0" y1="73.0" x2="113.0" y2="39.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="58.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,5</text><line x1="14.0" y1="73.0" x2="113.0" y2="107.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="70.0" y="96.0" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,5</text><line x1="140.0" y1="39.0" x2="239.0" y2="22.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="33.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,6</text><line x1="140.0" y1="39.0" x2="239.0" y2="56.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="52.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,4</text><line x1="140.0" y1="107.0" x2="239.0" y2="90.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="101.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,2</text><line x1="140.0" y1="107.0" x2="239.0" y2="124.0" stroke="#0A0F1F" stroke-width="1.5"/><text paint-order="stroke" stroke="#fff" stroke-width="7" stroke-linejoin="round" x="196.0" y="120.5" fill="#2F5BFF" font-size="12.5" text-anchor="middle" font-weight="700">0,8</text></svg></figure>

2. $P(A \cap D) = 0{,}5 \times 0{,}6 = 0{,}3$ : la probabilité que le joueur pioche dans l’urne A et obtienne un jeton doré est $0{,}3$.
3. $A$ et $B$ forment une partition de l’univers. D’après la formule des probabilités totales :
   $P(D) = P(A \cap D) + P(B \cap D) = 0{,}3 + 0{,}5 \times 0{,}2 = 0{,}3 + 0{,}1 = 0{,}4$
4. $P_D(B) = \dfrac{P(B \cap D)}{P(D)} = \dfrac{0{,}1}{0{,}4} = \dfrac{1}{4}$

*À revoir : chapitre 13 (probabilités conditionnelles).*
:::

#### Exercice La concentration du médicament {5 points}
On injecte à un patient un médicament. Après l’injection, on mesure la concentration de ce médicament dans le sang, en grammes par litre (g/L), pendant $13$ heures.
Cette concentration est modélisée par la fonction $f$ définie sur l’intervalle $[0 \,;\, 13]$ par $f(t) = (t^2 + t + 1)\,\mathrm{e}^{-t}$, où $t$ représente le nombre d’heures écoulées depuis l’injection.
1. Déterminer $f(0)$ et interpréter ce résultat dans le contexte de l’exercice.
2. a. Justifier que pour tout réel $t$ dans $[0 \,;\, 13]$, on a : $f'(t) = t(-t + 1)\,\mathrm{e}^{-t}$.
   b. Étudier le signe de $t(-t + 1)$ sur $[0 \,;\, 13]$.
   c. En déduire le tableau de variations de $f$ sur $[0 \,;\, 13]$. Il n’est pas demandé de calculer les images.
3. On estime que le médicament n’est plus actif lorsque sa concentration est strictement inférieure à $0{,}1$ g/L. Il convient alors de faire une nouvelle injection du médicament. En utilisant le tableau de valeurs approchées ci-dessous, déterminer le nombre d’heures maximal $t_0$ ($t_0$ est un entier naturel) pendant lequel le médicament reste actif.

   <table class="tab mini"><tr><td><b>$t$</b></td><td>$3$</td><td>$4$</td><td>$5$</td><td>$6$</td><td>$7$</td><td>$8$</td><td>$9$</td><td>$10$</td><td>$11$</td><td>$12$</td><td>$13$</td></tr><tr><td><b>$f(t)$</b></td><td>$0{,}647$</td><td>$0{,}385$</td><td>$0{,}209$</td><td>$0{,}107$</td><td>$0{,}052$</td><td>$0{,}024$</td><td>$0{,}011$</td><td>$0{,}005$</td><td>$0{,}002$</td><td>$0{,}001$</td><td>$0$</td></tr></table>

::: corrige
1. $f(0) = (0 + 0 + 1) \times \mathrm{e}^0 = 1$ : juste après l’injection, la concentration du médicament dans le sang est de $1$ g/L.
2. a. On pose $u(t) = t^2 + t + 1$ et $v(t) = \mathrm{e}^{-t}$. On a $u'(t) = 2t + 1$ et $v'(t) = -\mathrm{e}^{-t}$.
      $f'(t) = (2t + 1)\,\mathrm{e}^{-t} - (t^2 + t + 1)\,\mathrm{e}^{-t} = (-t^2 + t)\,\mathrm{e}^{-t} = t(-t + 1)\,\mathrm{e}^{-t}$
   b. Sur $[0 \,;\, 13]$, $t$ est positif ou nul, donc $t(-t + 1)$ est du signe de $-t + 1$ pour $t > 0$.
      $t(-t + 1)$ est nul en $0$ et en $1$, positif sur $]0 \,;\, 1[$ et négatif sur $]1 \,;\, 13]$.
   c. $\mathrm{e}^{-t} > 0$ : $f'(t)$ a le même signe que $t(-t + 1)$.

<figure class="fig"><svg viewBox="0 0 286 132" width="286" height="132" font-family="Inter"><rect x="4" y="4" width="278" height="124" fill="#fff" stroke="#0A0F1F" stroke-width="1.6"/><line x1="70.0" y1="4.0" x2="70.0" y2="128.0" stroke="#0A0F1F" stroke-width="1.4"/><line x1="4.0" y1="36.0" x2="282.0" y2="36.0" stroke="#0A0F1F" stroke-width="1.4"/><text x="37.0" y="25.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">x</text><text x="37.0" y="88.0" fill="#0A0F1F" font-size="14" text-anchor="middle" font-weight="400" font-style="italic">f</text><text x="92.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">0</text><text x="176.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">1</text><text x="260.0" y="25.0" fill="#0A0F1F" font-size="13" text-anchor="middle" font-weight="500">13</text><line x1="98.4" y1="113.2" x2="167.1" y2="62.5" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="169.6,60.8 162.7,62.2 166.1,66.8" fill="#2F5BFF"/><line x1="182.4" y1="60.8" x2="251.1" y2="111.5" stroke="#2F5BFF" stroke-width="1.7"/><polygon points="253.6,113.2 250.1,107.2 246.7,111.8" fill="#2F5BFF"/></svg></figure>

3. $f$ est décroissante sur $[1 \,;\, 13]$. D’après le tableau, $f(6) \approx 0{,}107 \geqslant 0{,}1$ et $f(7) \approx 0{,}052 < 0{,}1$. Donc $t_0 = 6$ : le médicament reste actif pendant au moins $6$ heures, mais il ne l’est plus au bout de $7$ heures.

*À revoir : chapitre 7 (fonction dérivée), chapitre 8 (variations et optimisation), chapitre 9 (fonction exponentielle).*
:::

#### Exercice Les donateurs de l’association {5 points}
Les activités d’une association sont financées grâce à des donateurs. On réalise une estimation du nombre de donateurs de la manière suivante. Chaque année,
- $80$ % des donateurs de l’année précédente renouvellent leur don ;
- $300$ nouveaux donateurs effectuent un don.

En 2025, l’association comptait $1\,000$ donateurs. Pour tout entier naturel $n$, on modélise par $u_n$ le nombre de donateurs pour l’année $2025 + n$. Ainsi, on a $u_0 = 1\,000$.

**Partie A**
1. a. Déterminer le nombre de donateurs prévu en 2026.
   b. Justifier que pour tout entier naturel $n$, on a : $u_{n+1} = 0{,}8\,u_n + 300$.
2. On donne $u_5 \approx 1\,336$. Que représente cette valeur dans le contexte de l’exercice ?
3. On considère la suite d’instructions Python ci-dessous :
   ```
   u = 1000
   i = 0
   while u <= 1400:
       u = 0.8 * u + 300
       i = i + 1
   ```
   À la fin de l’exécution de ce script, la variable `i` contient la valeur $8$. Comment peut-on l’interpréter dans le cadre de l’exercice ?

**Partie B**
On considère la suite $(v_n)$ définie sur $\mathbb{N}$ par $v_n = u_n - 1\,500$.
1. Démontrer que $(v_n)$ est une suite géométrique. Préciser sa raison et son premier terme.
2. a. Exprimer $v_n$ en fonction de $n$.
   b. En déduire, pour tout entier naturel $n$, que : $u_n = 1\,500 - 500 \times 0{,}8^n$.

<div class="doc">

**Aide aux calculs**
$\dfrac{1\,200}{0{,}8} = 1\,500$ ; $0{,}8 \times 1\,500 = 1\,200$

</div>

::: corrige
**Partie A**

1. a. $0{,}8 \times 1\,000 + 300 = 1\,100$ : l’association prévoit $1\,100$ donateurs en 2026.
   b. L’année $2025 + n$, il y a $u_n$ donateurs. L’année suivante, $80$ % d’entre eux restent, soit $0{,}8\,u_n$, et $300$ nouveaux arrivent. Donc $u_{n+1} = 0{,}8\,u_n + 300$.
2. $2025 + 5 = 2030$ : selon ce modèle, l’association comptera environ $1\,336$ donateurs en 2030.
3. La boucle s’arrête dès que `u` dépasse $1\,400$. La valeur $8$ est donc le plus petit entier $n$ tel que $u_n > 1\,400$.
   $2025 + 8 = 2033$ : c’est en 2033 que le nombre de donateurs dépassera $1\,400$ pour la première fois.

**Partie B**

1. Pour tout entier naturel $n$ :
   $v_{n+1} = u_{n+1} - 1\,500 = 0{,}8\,u_n + 300 - 1\,500 = 0{,}8\,u_n - 1\,200 = 0{,}8(u_n - 1\,500) = 0{,}8\,v_n$
   La suite $(v_n)$ est géométrique de raison $0{,}8$ et de premier terme $v_0 = 1\,000 - 1\,500 = -500$.
2. a. $v_n = v_0 \times 0{,}8^n = -500 \times 0{,}8^n$
   b. $v_n = u_n - 1\,500$, donc $u_n = v_n + 1\,500 = 1\,500 - 500 \times 0{,}8^n$.

*À revoir : chapitre 3 (suites géométriques), chapitre 1 (suites numériques), chapitre 16 (algorithmique et Python).*
:::
