# 4. Du Papier au Prototype — Approche Technique

> **Consigne officielle HENALLUX ([`Travail Ecrit consignes.pdf`](../../ressources/evaluation/Travail%20Ecrit%20consignes.pdf)) :** *Description des étapes, des démarches et des résultats techniques obtenus.*  
> Ce chapitre capitalise l'ensemble de l'avancement d'ingénierie réalisé dans le cadre du projet Startech (Master 1 Automatisation — HENALLUX Arlon) et soutient directement le point 5 du [Devoir 2](../devoirs/devoir-2-checklist.md).  
> **Sources techniques de référence :** [`etude-technologie-et-produit.md`](../../projet/01-ideation/etude-technologie-et-produit.md), [`choix-modules-prix-et-alternatives.md`](../../projet/01-ideation/choix-modules-prix-et-alternatives.md), [`impact-poids-cycliste.md`](../../projet/01-ideation/impact-poids-cycliste.md), [`brief-blender.md`](../../code/3d/brief-blender.md) et [`hypotheses-financieres.yaml`](../../projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml).

---

## 4.1 Cahier des Charges Fonctionnel & Technique

### 4.1.1 Contraintes issues du terrain et arbitrages d'architecture

L'enquête terrain V1 (`N = 17`, [`synthese-sondage-v1.md`](../../projet/03-terrain-et-clients/synthese-sondage-v1.md)), la veille concurrentielle ([`matrice-concurrence.md`](../../projet/05-concurrence-et-marche/matrice-concurrence.md)) et les premiers échanges face à face (notamment avec Monsieur Christian Capelle, vélotafeur quotidien à HENALLUX) ont fait émerger quatre exigences techniques non négociables :

1. **Fiabilité absolue du feu stop (71 % des votes) sans capteur sur les leviers de frein :** la détection doit fonctionner sur tous types de freins (disques hydrauliques, mécaniques, patins) sans câblage sur le poste de pilotage, tout en rejetant les vibrations des pavés belges et les variations de pente.
2. **Modularité progressive pour éviter le piège « couteau suisse » :** les attentes divergent entre cyclistes route (légèreté, feu stop, compatibilité batterie de réserve SRAM AXS) et vélotafeurs/VAE (clignotants 59 %, témoin batterie 59 %, traceur GPS antivol 35 %, sacoche de dépannage 29 %).
3. **Rigidité mécanique et étanchéité sévère :** le boîtier est exposé en permanence aux projections directes de la roue arrière (**IP65 minimum**). Une sacoche souple suspendue par sangles sous les rails oscille et fausse les mesures inertielles ; un **collier rigide aluminium CNC sur tige de selle** s'impose.
4. **Autonomie, facilité de recharge et dissuasion antivol :** le boîtier doit rester simple d'usage (recharge USB-C sur le vélo ou batterie extractible au bureau) sans qu'un voleur puisse arracher en une seconde le boîtier contenant le traceur GPS.

### 4.1.2 Plateforme modulaire progressive (« À partir de 49 € TTC » → Pack Pro 139 € TTC)

Pour lever la barrière psychologique d'entrée tout en autorisant une montée en gamme à la carte, le produit s'articule autour d'un **socle `mod_base` universel (49 € TTC · 75 g)** intégrant le châssis mécanique et électrique d'accueil de **4 modules clipsables** (aligné sur [`hypotheses-financieres.yaml`](../../projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml)) :

| Palier / Module | ID `.glb` | Contenu technique clé | Prix TTC | BOM HTVA | Poids à vide | Poids indicatif chargé | Autonomie estimée |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Socle Base *(obligatoire)*** | `mod_base` | Feu stop IMU 6 axes `LSM6DSO`, collier alu CNC, témoin 4 LED, tiroir bi-LiPo `2 × 803048` USB-C IP65, 4 caches affleurants | **49,00 €** | 18,00 € | **75 g** | 75 g | **24 h** |
| **+ Module Clignotants** | `mod_clignotants` | Ailettes chevrons ambre G/D sur rails latéraux + télécommande sans fil guidon 2 boutons (CR2032 > 1 an) | **+25,00 €** *(74 €)* | +6,50 € | **+35 g** *(110 g)* | 110 g *(dont ~15 g guidon)* | 22 h |
| **+ Pochette Étanche** | `mod_pochette` | Sacoche semi-rigide Cordura 0,5 L zippée sous rail inférieur (chambre à air, démonte-pneus, CO₂) sans masquer le feu | **+20,00 €** *(94 €)* | +4,50 € | **+70 g** *(180 g)* | ~350 g *(+170 g kit crevaison)* | 22 h |
| **+ Dock SRAM AXS** | `mod_adaptateur_axs` | Dock supérieur + capot étanche IP65 + DC-DC bidirectionnel `3,7 V ↔ 7,4 V` (recharge / secours `+6 h`) | **+15,00 €** *(109 €)* | +2,50 € | **+20 g** *(200 g)* | ~370 g *(~394 g avec AXS 24 g)* | 28 h *(secours AXS)* |
| **+ Module GPS Antivol** | `mod_gps` | Traceur GNSS + LTE-M/NB-IoT + eSIM + alarme 85 dB (+ détection chute IMU) · 1re année incluse puis 29 €/an | **+45,00 €** | +11,50 € | **+25 g** | — | -4 h |
| **⭐ Pack Complet Pro *(Bundle)*** | *5 modules* | Ensemble complet (**remise bundle -15 €** vs 154 € à la carte ; équivalent séparé ~210 € TTC) | **139,00 €** | **43,00 €** | **225 g** | **~395 g** *(~419 g avec AXS)* | **24 h** *(avec secours AXS)* |

---

## 4.2 Architecture Interne Inversée & Interfaces Mécatroniques (`mod_base`)

L'architecture mécanique et électronique détaillée a été formalisée en parallèle de la CAO 3D dans le projet Blender dédié (`04_velo_stop_modulaire`, voir [`code/3d/brief-blender.md`](../../code/3d/brief-blender.md) et [`projet/01-ideation/etude-technologie-et-produit.md`](../../projet/01-ideation/etude-technologie-et-produit.md)).

```mermaid
flowchart LR
    subgraph AVANT["Zone avant rigide (côté bras CNC)"]
        COL["Collier CNC + 2 vis Torx<br/>(lamages anti-pince, écrous borgnes)"]
        PORTDI2["Port avant IP67 Di2 / EPS<br/>(filtre LC + <=250 mA + UVLO + ORing)"]
        PCB["PCB FR4 fixe 49 x 33 x 1,6 mm<br/>(MCU BLE/RF + IMU LSM6DSO + TPS2121)"]
    end

    subgraph COEUR["Cavité utile 53,0 x 35,2 x 37,6 mm (~70 cm3)"]
        TIROIR["Tiroir bi-batterie extractible<br/>(2 x 803048 LiPo = 2 400 mAh / 8,9 Wh)"]
        PORTE["Porte optique arrière basculante IP65<br/>(charnière basse -105 deg + 4 pastilles or)"]
        TORX["Verrouillage maître<br/>(1 vis Torx antivol porte)"]
    end

    subgraph MODULES["4 modules sur glissières queue d'aronde 60 deg + pogo-pins axiaux"]
        CLIGNO["mod_clignotants (flancs G/D)"]
        AXS["mod_adaptateur_axs (dessus + capot IP65)"]
        GPS["mod_gps (haut arrière + vis Torx + 85 dB)"]
        POCH["mod_pochette (rail inférieur mécanique)"]
    end

    COL --- PCB
    PORTDI2 --> PCB
    PCB -- "3 pogo-pins internes sans fil" --> TIROIR
    TIROIR -. "USB-C sur vélo ou bureau" .-> PORTE
    PCB -- "4 pastilles dorées" --> PORTE
    TORX --- PORTE
    PCB -- "Pogo-pins axiaux axe Y" --> CLIGNO
    PCB -- "Pogo-pins axiaux axe Y" --> AXS
    PCB -- "Pogo-pins axiaux axe Y" --> GPS
    PORTE -. "Bloque les rails à la fermeture" .-> MODULES
```

### 4.2.1 Enveloppe, cavité utile et arbitrage batterie (`2 × 803048`)

Le boîtier `mod_base` s'inscrit dans un gabarit compact de **`64,7 × 44,9 × 49,8 mm`** hors tout (cible `65 × 45 × 50 mm`). Déduction faite des glissières queue d'aronde sur les quatre faces, de la chambre optique (`6,5 mm`) logée dans la porte arrière et d'une paroi structurelle ABS/PC de **`2,2 mm`**, la cavité utile interne atteint **`53,0 × 35,2 × 37,6 mm`** (`~70 cm³`).

| Format étudié | Dimensions | Capacité / Masse | Compatibilité dans `65 × 45 × 50 mm` | Arbitrage ingénieur |
| :--- | :---: | :---: | :---: | :--- |
| **⭐ Tiroir bi-LiPo `2 × 803048` + switch auto *(retenu)*** | `2 × (8 × 30 × 48 mm)` en châssis extractible | **`2 400 mAh`** (`~8,9 Wh`, `~46 g`) | **✅ Intégration optimale** avec PCB avant | Énergie équivalente à une `18650`, bascule sans coupure, **extractible en 2 s** pour charge au bureau |
| **`18500` Li-ion cylindrique** | Ø `18 × 50 mm` | `1 600–2 040 mAh` (`~7,4 Wh`, ~33 g) | ✅ Tient dans `53 mm` | Mono-cellule sans redondance |
| **`18650` Li-ion cylindrique** *(piste initiale)* | Ø `18 × 65 mm` | `2 500–3 500 mAh` (`~9,25–13 Wh`, ~45 g) | ❌ Trop longue de `~15 mm` | Aurait imposé un boîtier de `~78–80 mm` |
| **Double LiPo `2 × 103450`** | `2 × (10 × 34 × 50 mm)` | `4 000 mAh` (`~14,8 Wh`, ~68 g) | ⚠️ Limite mécanique | `+22 g` superflus sur la Base 49 € |

### 4.2.2 Porte optique arrière basculante IP65 & agencement interne inversé

Dans un boîtier fermé classique, la façade arrière empêchait le coulissement des modules vers l'arrière et forçait la recharge par câble directement sur le vélo. La conception retenue adopte une **architecture interne inversée** couplée à une **porte optique arrière basculante IP65** :

- **Porte arrière basculante (`base_porte_charniere`, ouverture `-105°`) :** montée sur charnière inox basse externe au rail pochette, sans aucun chevauchement géométrique avec les rails supérieur (GPS) et inférieur (pochette). Une fois ouverte, elle dégage 100 % des glissières arrière. Les blocs optiques `led_stop` et `led_batterie_4` solidaires de la porte sont alimentés par **4 pastilles dorées sans fil (`base_porte_contacts_or`)** qui établissent le contact à la fermeture — éliminant toute nappe souple sujette à la fatigue mécanique.
- **PCB fixe au fond avant (`49 × 33 × 1,6 mm`, 4 entretoises CNC inox) :** placé contre le bras CNC (zone la plus rigide du boîtier) afin de maximiser le rapport signal/bruit de l'**IMU 6 axes `LSM6DSO`** (filtre complémentaire/Kalman soustrayant $g\sin\theta$, rejet des pavés, coupure automatique des clignotants et détection de chute) et de raccourcir la piste vers le port auxiliaire Di2/EPS. La carte intègre :
  - **MCU BLE/RF** (`ESP32-C3` / `nRF52`) sous blindage EMI ;
  - **Contrôleur Power-Path / diode idéale double entrée `TPS2121`** assurant la bascule automatique sans coupure (`< 10 µs`) de la Batterie A vers la Batterie B vers ~10 % (`3,3 V`) ;
  - **2 chargeurs LiPo indépendants**, convertisseur **Buck-Boost DC-DC**, driver LED et étage filtré CPL Di2 ;
  - **3 pogo-pins dorés internes** (`+BATT_A`, `GND`, `+BATT_B`) pointant vers l'arrière.
- **Tiroir bi-batterie extractible (`base_tiroir_batteries`) :** logé directement derrière la porte arrière, il réunit les deux cellules `803048` (intercalaire silicone amortissant `1,4 mm`, barrettes PCM sous ruban Kapton ambre), **3 pastilles dorées frontales sans fil** venant en butée sur les pogo-pins du PCB, une poignée d'extraction anodisée titane et un **port USB-C intégré (`base_tiroir_usbc`)**. Le cycliste choisit ainsi librement entre **charge directe sur le vélo** (via le bouchon silicone `base_bouchon_usbc`) ou **charge au bureau** en retirant le tiroir.

### 4.2.3 Fixations modulaires sans cisaillement, caches Base et chaîne antivol maître

- **Glissières queue d'aronde 60° & caches affleurants Base 49 € :** chaque module glisse sur une queue d'aronde 60° avec pions axiaux et verrouillage positif (supérieur aux aimants seuls qui décrochent à 5–10 G sur pavés). Les **4 caches Base 49 €** (`base_cache_flanc_g`, `base_cache_flanc_d`, `base_cache_dessus_axs`, `base_cache_dessus_gps`) utilisent exactement les mêmes patins mâles queue d'aronde 60° afin de protéger intégralement les contacts de la pluie et de la boue.
- **Connectique inter-module par pogo-pins dorés AXIAUX (axe Y) :** contrairement à des pogo-pins perpendiculaires (cisaillement latéral et arrachement du joint lors du coulissement) ou à un port USB-C inter-module (cavité piège à boue, fragilité mécanique), les pogo-pins axiaux placés en **butée de fin de course** travaillent en compression purement frontale sur les derniers `1,5 mm` avec compression axiale du joint IP65 (> 50 000 cycles).
- **Stratégie antivol complète à clé Torx antivol à téton unique :**
  1. **Collier de tige de selle (`base_collier_coque_av/ar`) :** 2 vis inox Torx antivol à téton encastrées dans des lamages CNC profonds anti-pince + oreilles arrière borgnes (écrous captifs inaccessibles) ; inserts élastomères pour Ø `27,2 / 30,9 / 31,6 mm` et profils D-shape.
  2. **Verrouillage maître de la porte arrière (`base_vis_torx_porte`) :** une seule vis Torx encastrée dans sa collerette CNC anti-pince verrouille simultanément la porte, le tiroir bi-batterie, les glissières des clignotants G/D, le rail GPS et la retenue de la pochette Cordura.
  3. **Module GPS (`mod_gps`) :** double sécurité par vis Torx antivol supérieure + blocage par la porte arrière, combinée à l'alarme sonore 85 dB.
  4. **Pochette Cordura (`mod_pochette`) :** bloquée contre l'arrachement sur son rail tout en restant **ouvrable par son zip étanche sans outil** en cas de crevaison sur la route.

### 4.2.4 Alimentations externes : Dock SRAM AXS & Port câblé Shimano Di2 / Campagnolo EPS

- **Dock externe `mod_adaptateur_axs` + capot IP65 (`axs_capot_securite`) :** accueille une cartouche de dérailleur SRAM AXS (`7,4 V / 300 mAh = 2,22 Wh`, `24 g`) via un convertisseur DC-DC bidirectionnel (`3,7 V ↔ 7,4 V`, recharge ou secours `+6 h`). Un capot basculant étanche IP65 sur charnière inox avant, joint silicone et fermoir titane protège la cartouche (63 €) contre la boue et le vol d'opportunité pour seulement **`+2,8 mm`** de hauteur (`~39 mm` dégagés sous les rails de selle).
- **Connexion dérailleur câblé Shimano Di2 (`BT-DN300`) / Campagnolo EPS :** embase avant 2 broches obturée par le bouchon captif IP67 `base_bouchon_derailleur` lorsqu'inutilisée. Pour **ne jamais percer une tige de selle carbone**, le micro-câble IP67 Ø `2,5 mm` longe proprement l'arrière-gauche de la tige via **2 clips élastomères amovibles (`cable_di2_clips`)** vers le passage interne du cadre. L'étage d'entrée PCB impose **4 protections obligatoires** sur le bus CPL Di2 :
  1. **Filtre LC haute impédance** (évite tout bruit DC-DC sur les trames de communication CPL E-TUBE) ;
  2. **Limitation de courant (`≤ 150–250 mA`)** (maintien/charge douce sans pic d'appel) ;
  3. **Coupure basse tension (*UVLO* à `6,8 V` sur Di2 / `10,2 V` sur EPS)** afin de préserver ~25 % de réserve et garantir que le cycliste ne reste jamais bloqué sur un rapport ;
  4. **Diode idéale anti-retour (ORing MOSFET)** isolant le port auxiliaire du port USB-C et du dock AXS.

---

## 4.3 Maquette 3D Blender, Prétotype Web 3D & Outils de Modélisation

### 4.3.1 Modélisation CAO/3D Blender et livrables graphiques (`code/3d/`)

La géométrie industrielle complète a été modélisée dans Blender (`velo_stop.blend`, contrat d'interface dans [`code/3d/brief-blender.md`](../../code/3d/brief-blender.md) et mode d'emploi dans [`code/3d/README.md`](../../code/3d/README.md)), puis exportée dans `code/3d/exports/` :

- **7 modèles 3D `.glb` compressés Draco** prêts pour le temps réel WebGL (bien en deçà du plafond web de 5 Mo) :
  - Modèle maître complet : [`velo-stop-modele.glb`](../../code/3d/exports/velo-stop-modele.glb) (`491,2 Ko`), structuré en nœuds animables indépendants (`mod_base`, `mod_clignotants`, `mod_pochette`, `mod_adaptateur_axs`, `mod_gps`, `velo_contexte`, `cables_demo`) ;
  - 5 exports unitaires par module : [`mod_base.glb`](../../code/3d/exports/mod_base.glb) (`257,7 Ko`), [`mod_clignotants.glb`](../../code/3d/exports/mod_clignotants.glb) (`54,2 Ko`), [`mod_pochette.glb`](../../code/3d/exports/mod_pochette.glb) (`56,8 Ko`), [`mod_adaptateur_axs.glb`](../../code/3d/exports/mod_adaptateur_axs.glb) (`42,4 Ko`), [`mod_gps.glb`](../../code/3d/exports/mod_gps.glb) (`29,6 Ko`) ;
  - Export démonstration câblage : [`cables_demo.glb`](../../code/3d/exports/cables_demo.glb) (`42,7 Ko`, sous-nœuds `cable_usbc` et `cable_derailleur_di2`).
- **12 rendus studio PNG HD** (support rapport écrit et diapositives de pitch) : vue 3/4 studio ([`velo-stop-studio-3-4.png`](../../code/3d/exports/velo-stop-studio-3-4.png)), vue éclatée ([`velo-stop-eclate.png`](../../code/3d/exports/velo-stop-eclate.png)), éclaté ouvert/fermé ([`velo-stop-eclate-ouvert.png`](../../code/3d/exports/velo-stop-eclate-ouvert.png), [`velo-stop-compact-ouvert.png`](../../code/3d/exports/velo-stop-compact-ouvert.png)), démonstration des câbles ([`velo-stop-cables-connexion.png`](../../code/3d/exports/velo-stop-cables-connexion.png)) et 6 vues des combinaisons modulaires (`velo-stop-combo-*.png`).
- **4 rendus photoréalistes terrain** (`Gemini_Generated_Image_*.jpg`) déclinés en WebP/JPG optimisés dans `code/web/prototype-landing/assets/photos/` (usage urbain nocturne, pluie, gravel de jour, dépannage pochette).

### 4.3.2 Prétotype Web Scrollytelling 3D & Configurateur (`code/web/prototype-landing/`)

Afin de sonder le marché avec un support tangible et réaliste (Devoir 2 point 2), l'équipe a développé une **page vitrine scrollytelling 3D interactive (`cycle'hop`)** sans dépendance de build Node ([`code/web/README.md`](../../code/web/README.md), [`index.html`](../../code/web/prototype-landing/index.html)) :

- **Moteur WebGL temps réel (`scene3d.js`) :** Three.js ESM + `GLTFLoader` + `DRACOLoader` + `RoomEnvironment` affichant `velo-stop-modele.glb` à 60 FPS avec rotation libre (*drag-to-spin*), 7 séquences synchronisées au scroll (Hero, explosion intérieure avec ouverture porte + tiroir LiPo + kit pochette + capot AXS et **6 callouts 2D projetés**, Base 49 €, Clignotants, Pochette, AXS & GPS, Configurateur libre).
- **Démonstrations interactives & configurateur (`app.js`, `config.js`) :** tests en direct des LED (`STOP`, clignotant gauche/droite, ouverture pochette), assemblage à la carte calculant instantanément prix TTC (avec remise bundle `-15 €` à 139 €), poids à vide/chargé, autonomie et **impact chronométrique en côte à 7 %**, modale fiche technique native `<dialog>` et formulaire de sondage Vague 2 avec export local RGPD (`.local.csv`).

### 4.3.3 Outils Python, Modélisation Physique & Financière (`code/src/`, `code/notebooks/`, `code/animations/`)

Toute l'ingénierie chiffrée du projet repose sur une **source de vérité unique** ([`hypotheses-financieres.yaml`](../../projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml)) exploitée via l'environnement Python `uv` :

| Composant logiciel | Chemin | Rôle & validation |
| :--- | :--- | :--- |
| **Bibliothèque financière** | [`code/src/startech_tools/finance.py`](../../code/src/startech_tools/finance.py) | BOM, remontée de chaîne de valeur, 3 méthodes de pricing, marges par palier modulaire, CAC, LTV (`> 3 × CAC`), point mort |
| **Modèle physique cycliste** | [`code/src/startech_tools/physique_velo.py`](../../code/src/startech_tools/physique_velo.py) | Résolution par bissection ($10^{-12}\text{ m/s}$) de $P = \frac{1}{\eta}(C_{rr}mgv\cos\theta + mgv\sin\theta + \frac{1}{2}\rho C_d A v^3)$, énergie de relances, couple de flexion collier et danseuse |
| **Tests automatisés** | [`test_finance.py`](../../code/tests/test_finance.py) (`11` tests) · [`test_physique_velo.py`](../../code/tests/test_physique_velo.py) (`8` tests) | **19 tests unitaires** vérifiables à tout moment via `uv run pytest` |
| **Notebooks pédagogiques** | [`01-modele-financier-startech.ipynb`](../../code/notebooks/01-modele-financier-startech.ipynb) · [`02-animations-et-visualisations.ipynb`](../../code/notebooks/02-animations-et-visualisations.ipynb) · [`03-impact-poids-cycliste.ipynb`](../../code/notebooks/03-impact-poids-cycliste.ipynb) | Démonstrations pas à pas, graphiques de sensibilité et figures reproductibles pour le rapport et le pitch |
| **Animations explicatives** | [`demo_double_entonnoir.py`](../../code/animations/scripts/demo_double_entonnoir.py) → [`demo_double_entonnoir.gif`](../../code/animations/exports/demo_double_entonnoir.gif) · [`sensibilite_ltv_interactive.html`](../../code/animations/exports/sensibilite_ltv_interactive.html) | Supports visuels dynamiques synchronisés sur le YAML financier |

---

## 4.4 Résultats Quantitatifs, Conformité & Pistes d'Évolution

### 4.4.1 Validation physique de l'impact du poids (arguments techniques terrain)

La modélisation complète ([`impact-poids-cycliste.md`](../../projet/01-ideation/impact-poids-cycliste.md), [`03-impact-poids-cycliste.ipynb`](../../code/notebooks/03-impact-poids-cycliste.ipynb)) démontre scientifiquement la pertinence de l'architecture modulaire et du bras court rigide (`L = 6 cm`) :

- **Sur le plat (0 %, 10 km) :** l'aérodynamique domine ; même le Pack Pro chargé (`395 g`) ne coûte que **`+0,11 s`** (Pro UCI) à **`+0,55 s`** (Amateur/Vélotaf).
- **Relances urbaines (20 arrêts 0 → 25 km/h) :** masse non tournante sur tige de selle → coût énergétique `< 0,07 %` d'un trajet vélotaf de 80 Wh (`196,4 J` en Pack chargé, `37,3 J` en Base).
- **Côte soutenue (7 %, 10 km) :** un Pack Pro chargé (`395 g`) coûte `+6,29 s` (Pro) / `+11,25 s` (Sportif). En déclipsant les modules en 5 secondes pour une sortie sportive, la **Base `75 g`** ramène l'écart à **`+1,19 s` (Pro) / `+2,13 s` (Sportif)** (moins qu'un quart de bidon d'eau).
- **Rigidité & danseuse :** par rapport à une sacoche souple longue (`L = 18 cm`), le bras rigide court (`L = 6 cm`) divise le **couple statique de flexion par 3×** (`0,233 N·m` vs `0,698 N·m` chargé) et l'**inertie locale de fouettement par 9×**. Passer du Pack chargé (`395 g`, `5,10 N·m`) à la Base (`75 g`, `0,97 N·m`) divise le couple latéral ressenti en danseuse par **5,3×**.

### 4.4.2 Cadre réglementaire et normalisation visés

- **Éclairage vélo Europe :** feu rouge visible à 100 m en Belgique ; intégration d'un **mode feu de position fixe non clignotant** pour la conformité en France (interdiction du feu arrière clignotant de nuit depuis fin 2024) et en Allemagne (norme **StVZO**).
- **Conformité électronique & batteries :** marquage **CE** (CEM + directive **RED** pour BLE/GNSS/LTE-M), **RoHS**, **DEEE/WEEE** et certification transport cellules LiPo (**UN38.3**).

### 4.4.3 Limites actuelles & feuille de route vers le prototype physique de finale

À l'étape du pitch intermédiaire (Q1), l'architecture mécatronique, les modèles 3D, le prétotype WebGL et les modèles Python sont livrés ; le **prototype électronique et mécanique fonctionnel** (5 modules + jeu de pièces critiques de secours) reste à fabriquer et tester sur route (notamment avec Monsieur Christian Capelle) selon le budget chiffré dans [`budget-prototype-finale.md`](../../projet/06-finance-et-entonnoirs/budget-prototype-finale.md) (**`618,70 € TVAC`** / **`511,32 € HTVA`** dont `15 %` d'imprévus, ou **`497,95 € TVAC`** / **`411,53 € HTVA`** en cas de mutualisation des équipements 3D/CNC des laboratoires HENALLUX).

Les principaux axes de réflexion technique, sécuritaire et produit ouverts pour la suite (faille antivol du retrait complet de la tige de selle, améliorations futures de l'interface web 3D, choix définitifs des technologies de télécommande clignotants, algorithme feu stop IMU et réseau de localisation GPS + alarme 85 dB) sont recensés et structurés dans le backlog dédié : **[`projet/07-pistes-amelioration/pistes-reflexion-et-ameliorations.md`](../../projet/07-pistes-amelioration/pistes-reflexion-et-ameliorations.md)**.
