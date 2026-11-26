# Étude Physique : Impact du Poids du Dispositif sur la Conduite et la Vitesse du Cycliste

> **Objet :** Quantifier scientifiquement l'effet de la masse de notre dispositif arrière modulaire (de **75 g** en Base seule à **225 g** en Pack Pro à vide et **~395 g** avec la pochette chargée) sur la performance chronométrique, les relances urbaines et la maniabilité en danseuse pour 3 profils de cyclistes.  
> **Code source vérifié :** [`code/src/startech_tools/physique_velo.py`](../../code/src/startech_tools/physique_velo.py) (couvert par [`code/tests/test_physique_velo.py`](../../code/tests/test_physique_velo.py)).  
> **Notebook interactif & graphiques :** [`code/notebooks/03-impact-poids-cycliste.ipynb`](../../code/notebooks/03-impact-poids-cycliste.ipynb) (masses synchronisées sur [`projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml`](../06-finance-et-entonnoirs/hypotheses-financieres.yaml)).

---

## 1. Modèle physique et profils de référence

### Équation de la puissance cycliste en régime établi

La puissance $P$ fournie aux pédales pour rouler à vitesse constante $v$ (en $\text{m/s}$) sur une pente d'angle $\theta = \arctan(\text{pente\_pct} / 100)$ s'écrit :

$$P = \frac{1}{\eta} \left( C_{rr} m g v \cos\theta + m g v \sin\theta + \frac{1}{2} \rho C_d A v^3 \right)$$

avec :
- $\eta = 0{,}97$ : rendement mécanique d'une transmission chaîne propre ;
- $g = 9{,}81\text{ m/s}^2$ : accélération de la pesanteur ;
- $\rho = 1{,}225\text{ kg/m}^3$ : masse volumique de l'air (15 °C, niveau de la mer) ;
- $m$ : masse totale **cycliste + vélo nu + dispositif** (en kg) ;
- $C_{rr}$ : coefficient de résistance au roulement des pneus ;
- $C_d A$ : surface frontale effective aérodynamique (en $\text{m}^2$).

La vitesse d'équilibre $v(P, m, \theta)$ est résolue exactement par bissection haute précision ($10^{-12}\text{ m/s}$), sans approximation linéaire.

### Profils cyclistes et configurations de masse étudiées

| Profil cycliste | Cycliste + Vélo nu | Masse totale | Puissance $P$ | $C_d A$ ($\text{m}^2$) | $C_{rr}$ |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Amateur / Vélotaf** | 78,0 kg + 14,0 kg | **92,0 kg** | 160 W | 0,42 | 0,0055 |
| **Route Sportif** | 72,0 kg + 8,5 kg | **80,5 kg** | 240 W | 0,32 | 0,0040 |
| **Cycliste Pro (UCI)** | 65,0 kg + 6,8 kg | **71,8 kg** | 380 W | 0,25 | 0,0030 |

Configurations de masse alignées sur [`hypotheses-financieres.yaml`](../06-finance-et-entonnoirs/hypotheses-financieres.yaml) :
- **Base seule** (feu stop IMU + collier rigide) : **75 g** (`49 € TTC`)
- **Core + Clignotants** (+ télécommande guidon) : **110 g** (`74 € TTC`)
- **Pack Urbain** (+ pochette Cordura à vide) : **180 g** (`94 € TTC`)
- **Pack Complet Pro à vide** (+ AXS + GPS) : **225 g** (`139 € TTC`)
- **Pack Complet Pro chargé** (+ chambre à air ~110 g, 2 démonte-pneus ~25 g, mini-outil/CO₂ ~35 g = +170 g) : **~395 g**

---

## 2. Résultats chiffrés : impact sur la vitesse et le temps (parcours de 10 km)

### Temps perdu à puissance constante (secondes sur 10 km)

| Profil | Pente (10 km) | Vitesse nu | Base (**75 g**) | Core+Cligno (**110 g**) | Pack Urbain (**180 g**) | Pack Pro (**225 g**) | Pack Chargé (**395 g**) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Amateur / Vélotaf** | **0 % (plat)** | 27,69 km/h | **+0,10 s** | +0,15 s | +0,25 s | **+0,31 s** | +0,55 s |
| | **3 % (vallonné)** | 15,25 km/h | **+1,34 s** | +1,97 s | +3,23 s | **+4,03 s** | +7,08 s |
| | **7 % (côte / col)** | 8,07 km/h | **+3,44 s** | +5,05 s | +8,26 s | **+10,33 s** | +18,13 s |
| | **10 % (col raide)** | 5,86 km/h | **+4,91 s** | +7,20 s | +11,78 s | **+14,72 s** | +25,84 s |
| **Route Sportif** | **0 % (plat)** | 36,30 km/h | **+0,05 s** | +0,07 s | +0,11 s | **+0,14 s** | +0,24 s |
| | **3 % (vallonné)** | 23,71 km/h | **+0,73 s** | +1,06 s | +1,74 s | **+2,18 s** | +3,82 s |
| | **7 % (côte / col)** | 13,71 km/h | **+2,13 s** | +3,13 s | +5,12 s | **+6,41 s** | +11,25 s |
| | **10 % (col raide)** | 10,07 km/h | **+3,15 s** | +4,63 s | +7,57 s | **+9,46 s** | +16,62 s |
| **Cycliste Pro (UCI)** | **0 % (plat)** | 47,01 km/h | **+0,02 s** | +0,03 s | +0,05 s | **+0,06 s** | +0,11 s |
| | **3 % (vallonné)** | 35,11 km/h | **+0,37 s** | +0,55 s | +0,89 s | **+1,12 s** | +1,96 s |
| | **7 % (côte / col)** | 23,05 km/h | **+1,19 s** | +1,75 s | +2,87 s | **+3,58 s** | +6,29 s |
| | **10 % (col raide)** | 17,50 km/h | **+1,87 s** | +2,74 s | +4,48 s | **+5,60 s** | +9,84 s |

### Surcoût de puissance requis pour maintenir la même vitesse (côte 7 %)

| Profil | Base (**75 g**) | Pack Pro (**225 g**) | Pack Chargé (**395 g**) | Sensibilité (par 100 g à 7 %) |
| :--- | :---: | :---: | :---: | :---: |
| **Amateur / Vélotaf** (160 W) | +0,13 W (`-0,006 km/h`) | +0,38 W (`-0,019 km/h`) | +0,67 W (`-0,033 km/h`) | **+4,59 s** / +0,17 W |
| **Route Sportif** (240 W) | +0,21 W (`-0,011 km/h`) | +0,64 W (`-0,033 km/h`) | +1,12 W (`-0,059 km/h`) | **+2,85 s** / +0,28 W |
| **Cycliste Pro UCI** (380 W) | +0,35 W (`-0,018 km/h`) | +1,06 W (`-0,053 km/h`) | +1,86 W (`-0,093 km/h`) | **+1,59 s** / +0,47 W |

### Ce que révèle la physique
1. **Sur le plat (0 %), le poids est quasi transparent :** la traînée aérodynamique ($\propto v^3$) domine totalement ; même un Pack Pro chargé à 395 g ne coûte que **0,11 s à 0,55 s** sur 10 km (moins qu'un léger coup de vent).
2. **En côte raide (7 % – 10 %), le poids devient mesurable :** un Pack Pro chargé (395 g) représente **+6,29 s** chez un Pro sur un col de 10 km à 7 % (et **+11,25 s** chez un cycliste route sportif) — un écart non négligeable en cyclosportive ou en compétition, alors que la **Base 75 g** ramène cet écart à **1,19 s** (Pro) / **2,13 s** (Sportif), soit moins que le poids d'un quart de bidon d'eau (180 g).

---

## 3. Impact sur la conduite : relances, maniabilité en danseuse et vibrations

### 3.1 Relances urbaines (20 arrêts/feux rouges de 0 à 25 km/h)

Contrairement à une masse ajoutée sur la jante ou le pneu (où l'inertie de rotation double presque la pénalité d'accélération), le boîtier est **fixe sur la tige de selle** : seule l'énergie cinétique de translation $\frac{1}{2} \Delta m v^2$ intervient.

| Configuration | Masse | Énergie / relance | Total 20 relances (aux pédales) | Équivalent Wh | % d'un trajet vélotaf (80 Wh) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Base** | 75 g | 1,81 J | 37,3 J | 0,0104 Wh | **0,013 %** |
| **Core + Clignotants** | 110 g | 2,65 J | 54,7 J | 0,0152 Wh | **0,019 %** |
| **Pack Urbain** | 180 g | 4,34 J | 89,5 J | 0,0249 Wh | **0,031 %** |
| **Pack Pro (à vide)** | 225 g | 5,42 J | 111,9 J | 0,0311 Wh | **0,039 %** |
| **Pack Pro chargé** | 395 g | 9,52 J | 196,4 J | 0,0546 Wh | **0,068 %** |

**Verdict relances :** totalement imperceptible en ville (moins de **0,07 %** de l'effort total d'un trajet de 30 minutes, même sacoche pleine).

### 3.2 Maniabilité en danseuse & stabilité sur pavés (collier rigide court vs sacoche longue)

Deux effets mécaniques distinguent nettement une fixation mal conçue d'un châssis rigide modulaire :

1. **Porte-à-faux sur la fixation et vibrations sur pavés :**
   - Notre **collier rigide aluminium court** rapproche le centre de gravité à **$L = 6\text{ cm}$** de la tige de selle (voir les contraintes CAO dans [`code/3d/brief-blender.md`](../../code/3d/brief-blender.md)).
   - Par rapport à une sacoche souple longue attachée par sangles sous les rails ($L = 18\text{ cm}$), le bras de levier divisé par 3 réduit le **couple statique de flexion ($m g L$) d'un facteur 3×** et l'**inertie locale de fouettement ($m L^2$) d'un facteur 9×** !
   - Bénéfice double : **zéro ballottement latéral** sur pavés ou dos-d'âne, et **signal accéléromètre/gyroscope IMU 6 axes propre** (pas de mouvements parasites qui déclencheraient de faux feux stop).

2. **Sensation de balancement en danseuse (centre de gravité élevé $h \approx 0{,}85\text{ m}$) :**
   Lorsqu'un cycliste se met en danseuse et balance son vélo de $\pm 15^\circ$ à $1{,}2\text{ Hz}$ autour du point de contact pneu-sol, le boîtier génère un couple latéral total (terme gravitaire $m g h \sin\phi$ + terme inertiel $m h^2 \phi_{\max} \omega^2$) :

| Configuration | Masse | Flexion collier 6 cm | Flexion sacoche 18 cm | Inertie 6 cm vs 18 cm | Couple danseuse (±15°, 1,2 Hz) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Base** | 75 g | 0,044 N·m | 0,132 N·m | 2 700 vs 24 300 g·cm² | **0,97 N·m** |
| **Core + Clignotants** | 110 g | 0,065 N·m | 0,194 N·m | 3 960 vs 35 640 g·cm² | **1,42 N·m** |
| **Pack Urbain** | 180 g | 0,106 N·m | 0,318 N·m | 6 480 vs 58 320 g·cm² | **2,32 N·m** |
| **Pack Pro (à vide)** | 225 g | 0,132 N·m | 0,397 N·m | 8 100 vs 72 900 g·cm² | **2,91 N·m** |
| **Pack Pro chargé** | 395 g | 0,233 N·m | 0,698 N·m | 14 220 vs 127 980 g·cm² | **5,10 N·m** |

**Verdict conduite :** c'est **en danseuse** (bien plus que sur le plat) qu'un cycliste sportif perçoit une masse placée haut sous la selle. Passer de **395 g** (pack complet chargé, `5,10 N·m`) à **75 g** (socle Base seul, `0,97 N·m`) divise le couple de balancement ressenti par **5,3×**, rendant le vélo aussi vif qu'à nu !

---

## 4. Conclusions business & produit pour Startech

Cette étude physique valide directement l'architecture commerciale et industrielle retenue dans [`choix-modules-prix-et-alternatives.md`](choix-modules-prix-et-alternatives.md) et [`etude-technologie-et-produit.md`](etude-technologie-et-produit.md) :

1. **Pourquoi la modularité résout le dilemme « Vélotaf vs Route Sportif / Pro » :**
   - En semaine (**vélotaf / urbain**), le cycliste clipse le **Pack Urbain (180 g)** ou le **Pack Pro (225 g)** : sur le plat et dans les relances, le surpoids est imperceptible (< 0,31 s sur 10 km, < 0,04 % d'énergie aux feux), tandis que le gain de sécurité (clignotants + GPS + kit crevaison intégré) est maximal.
   - Le week-end (**sortie sportive, cyclosportive, col**), le même cycliste déclipse en 5 secondes la pochette et les modules superflus pour ne garder que le socle **Base 75 g** (ou **Core+Cligno 110 g**) : le vélo reste nerveux en danseuse (`0,97 N·m`), la perte en col à 7 % tombe à **1,19 s – 2,13 s** sur 10 km, et le cycliste conserve son **feu stop IMU haute visibilité**.
2. **Argument différenciant face aux accessoires séparés (~260–340 g empilés) :**
   - Empiler un feu stop + un radar/clignotant + une sacoche souple + un tracker séparé pèse davantage, multiplie les batteries/colliers et crée un porte-à-faux souple de 15–18 cm (3× plus de flexion, 9× plus de ballottement).
   - Notre **châssis court rigide à glissières (6 cm)** mutualise la fixation, la batterie et le boîtier : plus léger, plus rigide, sans cliquetis, et plus fiable pour l'IMU.
3. **Transparence commerciale (datasheet site web & argumentaire vélociste) :**
   - Afficher clairement le **poids exact par module (`75 g` → `225 g` à vide / `~395 g` chargé)** et son impact chiffré en côte de 7 % crédibilise immédiatement le produit auprès des cyclistes exigeants et des vélocistes techniques (qui posent systématiquement la question du poids dès qu'on présente un accessoire sur tige de selle).

> **Visuels & graphiques générés :** les courbes *Temps perdu vs pente (0–12 %)*, le comparatif *Côte 7 % Amateur vs Sportif vs Pro* et les diagrammes *Couple collier 6 cm vs 18 cm & Danseuse* sont reproductibles en un clic dans le notebook [`../../code/notebooks/03-impact-poids-cycliste.ipynb`](../../code/notebooks/03-impact-poids-cycliste.ipynb).
