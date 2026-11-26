# Étude Technologique, Choix d'Architecture & Pistes d'Amélioration

> Document technique vivant destiné à guider les choix d'ingénierie (Master Automatisation — HENALLUX) pour le **dispositif arrière intelligent modulaire pour vélo**.  
> **Visuels concepts de référence (chemins relatifs depuis la racine du dépôt) :**
> - Concept A (rails de selle + sangles) : [`../../ressources/928490133_1107046488836816_524695747840001484_n.jpg`](../../ressources/928490133_1107046488836816_524695747840001484_n.jpg)
> - Concept B (collier rigide sur tige de selle — piste privilégiée) : [`../../ressources/929939451_1127892043475870_666130925859017241_n.jpg`](../../ressources/929939451_1127892043475870_666130925859017241_n.jpg)
> - Concept C (format vertical urbain crépuscule) : [`../../ressources/931777778_1621071972633548_4967931427364776232_n.jpg`](../../ressources/931777778_1621071972633548_4967931427364776232_n.jpg)

---

## 1. Architecture Matérielle Cible (Vue Bloc)

```mermaid
flowchart LR
    subgraph GUIDON["Poste de pilotage (Guidon)"]
        TEL["Télécommande sans fil<br/>(Gauche / Droite · BLE ou RF 2,4 GHz)"]
    end

    subgraph BOITIER["Module Arrière Rigide (Tige de selle)"]
        MCU["Microcontrôleur basse conso<br/>(ex. ESP32-C3 / nRF52840)"]
        IMU["IMU 6 axes<br/>(Accéléromètre + Gyroscope)"]
        LED["Matrice LED haute intensité<br/>(Feu position + Stop + Clignotants)"]
        BAT["Batterie Li-ion interne USB-C<br/>(ex. 2500 mAh / 9,25 Wh) + 4 LED témoin"]
        GPS["Option Pro : GNSS + LTE-M/NB-IoT<br/>ou Apple/Google Find My"]
        AXS["Option Route : Adaptateur secours<br/>batterie SRAM AXS (7,4 V)"]
    end

    subgraph SACOCHE["Module Rangement Amovible"]
        SAC["Pochette zippée étanche<br/>(Chambre à air, démonte-pneus, CO2/outils)"]
    end

    TEL -- "Radio sans fil" --> MCU
    IMU --> MCU
    MCU --> LED
    BAT --> MCU
    BAT --> LED
    BAT -. "Alimentation" .-> GPS
    AXS -. "Convertisseur DC-DC secours" .-> BAT
    BOITIER --- SACOCHE
```

---

## 2. Comparatif des Technologies de Détection de Freinage (Décision Clé)

| Technologie | Principe | Avantages | Limites / Pièges | Verdict Ingénieur |
| :--- | :--- | :--- | :--- | :--- |
| **A. Accéléromètre 3 axes seul** *(ex. LIS3DH)* | Mesure la décélération longitudinale $a_x < -\text{seuil}$ | Très peu cher (~1 €), zéro fil, universel sur tous vélos | **Faux positifs fréquents** sur pavés belges, dos-d'âne et changements de pente (composante $g\sin\theta$ confondue avec un freinage !) | Insuffisant seul pour un produit premium fiable |
| **B. IMU 6 axes (Accéléromètre + Gyroscope) + Filtrage** *(ex. LSM6DSO / ICM-42688-P)* | Estime l'inclinaison réelle du vélo (filtre complémentaire / Kalman), soustrait la gravité $g\sin\theta$ et détecte une décélération soutenue (> 150 ms) | **Zéro installation sur les freins** (100 % universel freins disques, hydrauliques, patins), rejette les chocs/pavés, permet en plus la **coupure auto des clignotants** et la **détection de chute** ! | Exige un **support mécanique rigide** (d'où la supériorité du collier tige de selle sur les sangles souples !) et une auto-calibration de l'angle de montage | ⭐ **Recommandé pour le produit commercial & prototype** |
| **C. Capteur magnétique (effet Hall / Reed) sur levier de frein** | Un micro-aimant sur le levier déclenche un capteur dès le début de course | **Zéro faux positif**, réactivité instantanée avant même la décélération | Montage pénible (collage/collier sur chaque levier), incompatible avec certains cocottes route/hydrauliques, nécessite 2 liaisons sans fil ou câbles vers l'arrière | Trop de friction utilisateur (contredit le verbatim terrain *« très simple d'utilisation »*) |
| **D. Hybride (IMU 6 axes + capteur levier optionnel)** | IMU par défaut + capteur levier en accessoire | Cumule zéro faux positif et facilité | Surcoût BOM + complexité UX | Inutile si le filtrage IMU 6 axes est bien calibré |

> **Point fort mécanique (Concept B vs Concept A) :** monter le boîtier sur un **collier rigide à inserts sur la tige de selle** ([`../../ressources/929939451_1127892043475870_666130925859017241_n.jpg`](../../ressources/929939451_1127892043475870_666130925859017241_n.jpg)) élimine les oscillations parasites d'une sacoche souple suspendue par sangles ([`../../ressources/928490133_1107046488836816_524695747840001484_n.jpg`](../../ressources/928490133_1107046488836816_524695747840001484_n.jpg)), ce qui améliore directement le rapport signal/bruit de l'IMU !

---

## 3. Choix Clés sur les Autres Sous-Systèmes

### A. Clignotants & Télécommande Guidon
- **Liaison :** Bluetooth Low Energy (BLE) ou protocole propriétaire 2,4 GHz ultra-basse conso (ex. puces Nordic `nRF52` / `ESP32-C3`), autonomie pile bouton CR2032 > 1 an sur la télécommande.
- **Ergonomie sécurité :**
  - **2 boutons tactiles utilisables avec des gants d'hiver** + retour discret au guidon (micro-LED témoin ou bip sur le boîtier) pour savoir que le clignotant est actif.
  - **Extinction automatique** après 10–15 s **ou** dès que le gyroscope détecte la fin du virage (comme sur une voiture !).
  - **Écartement visuel :** pour que les clignotants soient lisibles à 30–50 m derrière le vélo, prévoir des **chevrons ambre bien écartés** (ou ailettes latérales comme sur [`../../ressources/931777778_1621071972633548_4967931427364776232_n.jpg`](../../ressources/931777778_1621071972633548_4967931427364776232_n.jpg)) + animation défilante vers gauche/droite.

### B. Énergie, Batterie de Secours & Compatibilité Dérailleur SRAM AXS
- **Calcul de dimensionnement critique (attention piège !) :**
  - Une batterie **SRAM eTap AXS** fait **7,4 V / 300 mAh = 2,22 Wh** (24 g, ~63 € pièce).
  - C'est **beaucoup trop faible** pour servir de powerbank smartphone (un smartphone moderne = ~15–18 Wh) ou alimenter longtemps un module GPS 4G.
- **Architecture énergétique réaliste recommandée :**
  - **Batterie principale intégrée USB-C :** cellule Li-ion `18650` ou `21700` protégée (**2 500 à 3 500 mAh à 3,7 V ≈ 9,25 à 13 Wh**) → assure **15 à 30 h d'éclairage** (selon puissance) + alimentation veille GPS plusieurs semaines + dépannage d'urgence smartphone (boost ~30–50 %).
  - **Option Route « Dock SRAM AXS » :** un petit adaptateur mécanique + convertisseur DC-DC qui permet **soit de ranger/recharger une batterie AXS de rechange depuis la batterie du feu**, **soit d'utiliser la batterie AXS en ultime secours pour faire fonctionner le feu** si la batterie principale est vide. Un vrai plus pour les cyclistes route (3/17 dans le sondage V1), **sans alourdir ni renchérir le modèle de base** !

### C. Géolocalisation Antivol (et Lien avec le Modèle Économique)

| Option Tracking | Portée | Autonomie | Coût BOM estimé | Abonnement client | Impact BMC / LTV |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **1. Réseau communautaire** *(Apple Find My / Google Find My Device)* | Villes / zones peuplées (via smartphones passants) | Mois (BLE ultra-low power) | ~3–5 € *(déjà dans le MCU BLE + certification)* | **0 €/an** | Très rassurant sans abonnement, mais pas de suivi temps réel en zone rurale et pas de revenu récurrent |
| **2. GNSS + Cellulaire basse conso** *(LTE-M / NB-IoT + eSIM)* | Couverture nationale/européenne temps réel | 2 à 6 semaines en veille (selon fréquence pings) | ~11,50 € (module GNSS/LTE-M + antenne + eSIM + buzzer) | **29 €/an** *(1re année incluse)* | ⭐ **Crée un flux de revenus récurrents** qui booste la **LTV > 3 × CAC** ! |
| **3. Bi-mode (BLE Find My + LTE-M sur option GPS)** | Meilleur des deux mondes | Optimisée (GPS allumé uniquement si alerte mouvement) | Modulaire (+11,50 € BOM) | 0 € (sans GPS) / **29 €/an** *(1re année incluse)* | ⭐ **Option à la carte (+45 € TTC) ou Pack Pro groupé** |

### D. Fixation Mécanique, Antivol du Boîtier & Réglementation
- **Collier tige de selle rigide à inserts élastomères :** compatible diamètres standards **27,2 / 30,9 / 31,6 mm** + option adaptateur profil **D-shape / aéro** (très répandu sur les vélos route modernes !).
- **Démontage rapide vs vol du boîtier :** si le boîtier intègre le traceur GPS, un voleur ne doit pas pouvoir le déclipser en 1 seconde ! Solution : fixation principale par **vis antivol Torx à téton** sur le collier (et port USB-C étanche accessible directement sur le vélo, ou batterie amovible verrouillée par clé/code app).
- **Étanchéité :** **IP65 minimum** (pluie battante + projections de roue arrière — le boîtier est pile dans le jet d'eau de la roue !).
- **Cadre légal Belgique / Europe :**
  - **Belgique :** feu rouge arrière visible à 100 m (fixe ou clignotant autorisé) ; feu stop et clignotants **autorisés/tolérés en complément** tant qu'ils n'éblouissent pas.
  - **Europe (France / Allemagne StVZO) :** prévoir un **mode feu de position fixe** conforme (en France, le feu arrière clignotant de nuit est interdit depuis fin 2024 ; en Allemagne, la norme StVZO impose un feu fixe non éblouissant tout en autorisant le feu stop).
  - **Conformité électronique UE :** marquage **CE** (CEM + RED pour radio BLE/GPS), **RoHS**, **DEEE/WEEE**, et transport batterie Li-ion (**UN38.3**).

---

## 4. Pistes d'Amélioration & Risque « Couteau Suisse » (Recommandation Startech)

### Attention au piège du produit trop complexe
Vouloir tout imposer dans un seul bloc non modulaire crée 3 risques majeurs : **poids excessif** (> 300 g sous la selle), **prix trop élevé** pour un cycliste qui ne veut qu'un feu stop, et **délai/coût de prototypage** trop lourd pour la finale Startech.

### Solution recommandée : Plateforme Modulaire Progressive (« À partir de 49 € TTC »)

Pour lever la barrière prix et permettre à chaque cycliste (route léger ou vélotafeur équipé) de composer son boîtier sur mesure — puis d'ajouter des modules plus tard (levier d'**upsell / fidélisation** du double entonnoir) —, la plateforme repose sur un **socle Base universel à 49 € TTC** doté d'interfaces mécaniques/électriques étanches (glissières/clips IP65 + bus d'alimentation/communication protégé) accueillant **4 modules à la carte**.

Source financière unique : [`projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml`](../06-finance-et-entonnoirs/hypotheses-financieres.yaml) (`catalogue_modulaire`).

| ID module | Composants clés | Prix TTC | BOM HTVA | Poids | Autonomie / Abonnement |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **`base`** *(inclus, obligatoire)* | Feu stop intelligent IMU 6 axes + Collier rigide tige de selle + Témoin 4 LED + Port USB-C IP65 | **49,00 €** | 18,00 € | 75 g | **~24 h** · 0 €/an |
| **`clignotants`** *(option)* | Module ailettes/chevrons directionnels ambre G/D + télécommande sans fil guidon | **+25,00 €** | +6,50 € | +35 g | -2 h · 0 €/an |
| **`pochette`** *(option)* | Pochette semi-rigide étanche clippable (chambre à air, démonte-pneus, kit dépannage) | **+20,00 €** | +4,50 € | +70 g | 0 h · 0 €/an |
| **`adaptateur_axs`** *(option)* | Dock/adaptateur batterie de réserve dérailleur SRAM AXS (rangement + secours mutuel DC-DC) | **+15,00 €** | +2,50 € | +20 g | +6 h (secours) · 0 €/an |
| **`gps`** *(option)* | Module traceur GPS antivol GNSS + LTE-M + eSIM + alarme sonore 85 dB (+ détection chute IMU) | **+45,00 €** | +11,50 € | +25 g | -4 h · **1re année incluse puis 29 €/an** |
| **Pack Complet à la carte** | Les 5 modules achetés séparément | **154,00 €** | **43,00 €** | **225 g** | ~24 h (avec secours AXS) |
| **⭐ Pack Complet Pro (Bundle)** | Les 5 modules groupés (**-15 € d'avantage bundle**) | **139,00 €** | **43,00 €** | **225 g** | 1re année GPS incluse puis 29 €/an |

- **Paliers de gamme clés :** Base seule (**49 €**, 75 g) → Core + Clignotants (**74 €**, 110 g) → Pack Urbain + Pochette (**94 €**, 180 g) → Pack Complet Pro (**139 €** groupé vs 154 € à la carte, 225 g).
- **Intérêt prototypage & 3D :** chaque module correspond à un bloc matériel **et** à un sous-objet/mesh indépendant dans le modèle `.glb` ([`code/3d/brief-blender.md`](../../code/3d/brief-blender.md)) pour alimenter directement le configurateur 3D interactif (`code/web/prototype-landing/index.html`).

### Idées Bonus à Évaluer (Vague 2 / Roadmap V2)
- **Projection lumineuse au sol** lors du freinage (*zone de sécurité rouge* ou pictogramme, inspiré d'un verbatim du sondage V1 et de *Magicshine Optitracing*).
- **Détection de chute automatique** via l'IMU 6 axes (envoi SMS/position via l'app mobile, à coût matériel 0 € !).
- **Allumage / mise en veille automatique** (capteur luminosité + mise en veille après 3 min d'immobilité → règle la crainte d'autonomie faible).
- **Compatibilité ANT+ Bike Lights** (pilotage depuis compteurs Garmin / Wahoo pour séduire les cyclistes route).
