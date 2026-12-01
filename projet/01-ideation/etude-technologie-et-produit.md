# Étude Technologique, Choix d'Architecture & Ingénierie Produit

> Document technique vivant destiné à guider les choix d'ingénierie (Master Automatisation — HENALLUX) pour le **dispositif arrière intelligent modulaire pour vélo**.  
> **Synchronisation CAO 3D :** aligné sur le document d'ingénierie interne du **projet Blender externe `04_velo_stop_modulaire`** (`docs/architecture-interne-et-interfaces.md`, modélisation `scenes/velo_stop.blend`) et sur le contrat d'interface [`../../code/3d/brief-blender.md`](../../code/3d/brief-blender.md).  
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

    subgraph VELO["Dérailleur électrique (Option câblée)"]
        DI2["Batterie tube de selle<br/>(Shimano Di2 BT-DN300 / Campagnolo EPS)"]
    end

    subgraph BOITIER["Socle mod_base (64,7 × 44,9 × 49,8 mm · IP65)"]
        PCB["PCB FR4 fixe avant (49 × 33 × 1,6 mm)<br/>MCU BLE/RF (EMI) · IMU LSM6DSO · TPS2121<br/>2 chargeurs LiPo · Buck-Boost + filtre CPL Di2"]
        TIROIR["Tiroir bi-LiPo extractible<br/>2 × 803048 (2 400 mAh / ~8,9 Wh)<br/>3 pastilles or · USB-C intégré"]
        PORTE["Porte optique arrière basculante (-105°)<br/>Feu stop + 4 LED témoin · 4 pastilles or<br/>Verrou maître 1 vis Torx antivol"]
    end

    subgraph MODULES["Modules glissières queue d'aronde 60° + Pogo-pins axiaux"]
        CLIG["mod_clignotants<br/>(Ailettes chevrons ambre G/D)"]
        AXS["mod_adaptateur_axs<br/>(Dock 7,4 V + capot IP65 +2,8 mm)"]
        GPS["mod_gps<br/>(GNSS + LTE-M/NB-IoT + alarme 85 dB)"]
        SAC["mod_pochette<br/>(Cordura étanche 0,5 L · mécanique pur)"]
    end

    TEL -- "Radio sans fil" --> PCB
    DI2 -. "Port avant IP67 + 4 protections CPL/UVLO" .-> PCB
    TIROIR -- "3 pogo-pins internes sans fil" --> PCB
    PCB -- "4 pastilles dorées sans nappe" --> PORTE
    PCB -- "Pogo-pins axiaux (flancs)" --> CLIG
    PCB <-- "DC-DC bidirectionnel 3,7 V ↔ 7,4 V" --> AXS
    PCB -- "Pogo-pins axiaux (cloison haut)" --> GPS
    BOITIER --- SAC
```

---

## 2. Architecture Interne Inversée, Porte Basculante & Tiroir Bi-Batterie (`mod_base`)

### 2.1 Bilan volumique réel de la cavité creuse & choix batterie
Le boîtier `mod_base` mesure **`64,7 × 44,9 × 49,8 mm`** hors tout (inscrit dans le gabarit compact `65 × 45 × 50 mm`). Déduction faite des glissières queue d'aronde 60° sur les 4 faces, de la chambre optique (`6,5 mm`) logée dans la porte arrière et d'une paroi structurelle ABS/PC de **`2,2 mm`**, la cavité utile réelle mesure **`53,0 × 35,2 × 37,6 mm`** (soit **`~70 cm³`**).

L'étude volumique CAO a conduit à arbitrer précisément le format de batterie entre l'étude initiale (`18650`) et la géométrie réelle du boîtier :

| Format de batterie | Dimensions | Capacité / Masse | Compatibilité dans `65 × 45 × 50 mm` | Verdict Ingénieur |
| :--- | :---: | :---: | :--- | :--- |
| **⭐ Tiroir bi-LiPo `2 × 803048` + switch auto *(modélisé & retenu)*** | **2 × (8 × 30 × 48 mm)** dans châssis extractible | **2 × 1 200 = 2 400 mAh** (`~8,9 Wh`, **~46 g**) | **✅ Tient parfaitement** avec PCB fixe au fond avant | **Meilleur compromis densité + ergonomie + réparabilité :** énergie quasi équivalente à une `18650`, bascule auto sans coupure, **extractible en 2 s pour charge au bureau** |
| **`18500` Li-ion cylindrique** | Ø 18 × 50 mm | 1 600 – 2 040 mAh (`~7,4 Wh`, ~33 g) | ✅ Tient dans `53 mm` | Alternative mono-cellule cylindrique sans redondance ni bascule |
| **`18650` Li-ion cylindrique** *(hypothèse initiale)* | Ø 18 × 65 mm | 2 500 – 3 500 mAh (`~9,25–13 Wh`, ~45 g) | ❌ Trop longue de `~15 mm` | Imposerait d'élargir `mod_base` à `~78–80 mm` (perte de compacité) |
| **Double LiPo `2 × 103450`** | 2 × (10 × 34 × 50 mm) | 4 000 mAh (`~14,8 Wh`, ~68 g) | ✅ Tient de justesse | Autonomie géante (`~45 h`), mais `+22 g` sur la Base |

> **Cohérence financière (`hypotheses-financieres.yaml`) :** le modèle financier de référence ([`../06-finance-et-entonnoirs/hypotheses-financieres.yaml`](../06-finance-et-entonnoirs/hypotheses-financieres.yaml)) conserve la même classe énergétique (~2 400–2 500 mAh, 24 h d'autonomie Base) et la même enveloppe BOM batterie (`4,20 €` HTVA) ainsi que la cible de masse Base (`75 g`). Le passage en tiroir extractible `2 × 803048` reste en outre **100 % remplaçable sans soudure**, en cohérence avec la réparabilité du *BMC for Change*.

### 2.2 Porte optique arrière basculante IP65 sur charnière inox basse (`base_porte_charniere`)
Dans une architecture monobloc fermée, la façade arrière optique bloquait physiquement le coulissement arrière des ailettes `mod_clignotants`, du traceur `mod_gps` et de `mod_pochette`, et imposait de brancher un câble au vélo pour toute recharge. Le passage à une **porte optique arrière basculante IP65 sur charnière inox basse** (`Y = +16,4 mm`, `Z = -23,95 mm`, paliers externes au rail pochette à `|X| ∈ [22,0 ; 25,2 mm]`) résout **4 problèmes d'un coup sans aucune superposition géométrique** :

1. **Zéro chevauchement géométrique (`base_boitier_facade_ar` / `base_chassis_central`) :** la plaque de fermeture avant de la porte (`Y = +15,90 mm`) s'inscrit strictement dans `|Z| ≤ 20,75 mm` (sous le rail GPS à `+21,0 mm` et au-dessus du rail pochette à `-21,0 mm`). Le bandeau supérieur des 4 LED remonte uniquement **derrière** le rail GPS (`Y ≥ +19,20 mm`), et le bandeau inférieur USB-C descend uniquement **derrière** le rail pochette (`Y ≥ +16,00 mm` vs rail pochette `≤ +14,80 mm`).
2. **Dégagement physique total des glissières :** lorsque la porte bascule vers le bas (**`-105°`**), tout l'arrière des rails latéraux (`clignotants` / caches), du rail arrière-supérieur (`GPS` / cache GPS) et du rail inférieur (`pochette`) est 100 % dégagé. L'épaulement avant du boîtier est plafonné à `|Z| ≤ 20,80 mm` pour libérer également 100 % des entrées `AXS` (haut) et `pochette` (bas).
3. **Alimentation sans fil de l'optique (`base_porte_contacts_or`) :** `led_stop` et `led_batterie_4` sont solidaires de la porte et alimentés via **4 pastilles dorées internes** qui établissent le contact dès la fermeture — **zéro nappe souple** soumise à la fatigue mécanique dans la charnière.
4. **Verrouillage maître unique par vis Torx antivol (`base_vis_torx_porte`) :** une seule vis inox Torx antivol à téton encastrée dans une collerette CNC anti-pince en haut de la porte (même clé que le collier et le GPS) verrouille simultanément la porte, le tiroir bi-batterie, les clignotants, le GPS et la pochette.

### 2.3 Agencement interne inversé (PCB fixe avant + tiroir extractible arrière)
Issu de la conception CAO détaillée (`scripts/geo_base_internes.py` dans le projet Blender externe `04_velo_stop_modulaire`), l'ordre interne est volontairement **inversé** par rapport à un feu classique :

- **Au fond AVANT, fixe (`Y = -18,4 .. -16,8 mm`, côté bras CNC) — Carte PCB FR4 multicouche (`49 × 33 × 1,6 mm`)** vissée sur **4 entretoises CNC inox** :
  - Position la plus rigide du boîtier (collée au bras CNC) → **rapport signal/bruit optimal pour l'IMU 6 axes `LSM6DSO`** et liaison ultra-courte vers le port avant dérailleur Di2/EPS ;
  - Embarque : **MCU BLE/RF** sous blindage EMI, **IMU 6 axes `LSM6DSO`**, contrôleur **Power-Path / Diode idéale double entrée (`TPS2121`)** assurant la bascule automatique sans coupure (**`< 10 µs`**) de la Batterie A vers la Batterie B (~10 % / `3,3 V`), **2 chargeurs LiPo indépendants**, convertisseur **Buck-Boost DC-DC** + filtre CPL Di2, et driver LED ;
  - **3 pogo-pins dorés de puissance internes** pointant vers `+Y` (`+BATT_A`, `GND`, `+BATT_B`) → liaison **100 % sans fil** avec le tiroir batterie.
- **Immédiatement derrière la porte arrière (`Y = -12,0 .. +14,2 mm`) — Tiroir bi-batterie monobloc extractible (`base_tiroir_batteries`)** :
  - Loge les **2 cellules LiPo `803048`** empilées avec intercalaire amortissant silicone `1,4 mm` et barrettes PCM protégées sous ruban Kapton ambre ;
  - **3 pastilles dorées frontales sans fil** venant s'appuyer automatiquement contre les 3 pogo-pins du PCB à l'insertion (zéro fil à tirer, zéro connecteur fragile) ;
  - **Poignée d'extraction anodisée titane** à l'arrière pour le retirer à deux doigts ;
  - **Port USB-C métallique intégré en bas-arrière du tiroir (`base_tiroir_usbc`)** : rechargeable **hors du vélo sur un bureau** en USB-C, **OU directement sur le vélo** en ouvrant le bouchon silicone `base_bouchon_usbc` de la porte arrière.

---

## 3. Interfaces Modulaires, Connectique Axiale & Stratégie Antivol Complète

### 3.1 Glissières queue d'aronde 60° & 4 caches Base 49 € identiques
- **Fixation mécanique positive :** tous les modules utilisent des **glissières en queue d'aronde 60° + pions axiaux + verrouillage positif** — nettement supérieures aux aimants seuls qui décrochent sous chocs de `5–10 G` sur pavés belges et attirent la limaille ferreuse.
- **4 caches Base 49 € strictement identiques en interface** (`base_cache_flanc_g`, `base_cache_flanc_d`, `base_cache_dessus_axs`, `base_cache_dessus_gps`, modélisés dans `scripts/geo_base.py` du projet Blender externe `04_velo_stop_modulaire`) : ils intègrent exactement les mêmes patins mâles en queue d'aronde 60° que les modules correspondants, avec un voile extérieur fin affleurant qui protège de la pluie et de la boue les blocs pogo-pins axiaux lorsqu'aucun module optionnel n'est monté.

### 3.2 Connectique électrique inter-module compatible avec le coulissement (Zéro Cisaillement)
Lorsqu'un module coulisse le long de l'axe `Y`, des contacts perpendiculaires subiraient un cisaillement latéral et déchireraient le joint IP65 :

| Connectique inter-module | Compatibilité coulissement `Y` | Étanchéité IP65 / boue | Compacité & tenue vibratoire | Verdict |
| :--- | :---: | :---: | :---: | :--- |
| **USB-C inter-module** | ⚠️ Exige guidage `< 0,1 mm`, trop long (`12–15 mm`) | ❌ Cavité femelle piège à boue/eau | ❌ Languette cassante sous vibrations ; surdimensionné (24 broches) | **À proscrire** entre modules (réservé à la charge externe) |
| **Pogo-pins perpendiculaires** | ❌ Cisaillement latéral + arrachement du joint | ❌ Joint râpé au glissement | Moyenne | **Remplacé** |
| **⭐ Pogo-pins dorés AXIAUX en butée de fin de course (`axe Y`)** *(modélisé)* | ✅ **Compression 100 % frontale** sur les derniers `1,5 mm` ; rail CNC 100 % lisse | ✅ **Joint IP65 comprimé axialement** | ✅ Ultra-compact (3–4 broches), zéro cavité, `> 50 000` cycles | ⭐ **Retenu & modélisé** sur flancs `mod_clignotants` et cloison centrale double-face `AXS` / `GPS` |
| **Contacts à lames frottantes** *(type batterie outillage)* | ✅ Glissement axial | ⚠️ Étanchéité complexe autour des fentes | Utile en fort courant (`> 10 A`), plus volumineux | Non nécessaire ici (`< 1 A`) |

### 3.3 Stratégie antivol complète — Clé Torx antivol à téton unique
Le traceur `mod_gps` + alarme 85 dB protégeant le **vélo entier**, l'ensemble de la chaîne mécanique antivol repose sur **une seule clé Torx antivol à téton** commune à tout le système :

| Maillon | Dispositif antivol modélisé | Raison pratique |
| :--- | :--- | :--- |
| **Collier tige de selle (`base_collier_coque_av/ar`)** | **2 vis inox Torx antivol à téton encastrées dans des lamages CNC profonds anti-pince** + **oreilles arrière borgnes** (écrous captifs internes inaccessibles) | Empêche le démontage par clé Allen classique, par pince-étau ou par l'arrière *(piste complémentaire de sécurisation du collier de tige de selle du cadre documentée dans [`../07-pistes-amelioration/pistes-reflexion-et-ameliorations.md`](../07-pistes-amelioration/pistes-reflexion-et-ameliorations.md))* |
| **Porte arrière — Verrouillage Maître (`base_vis_torx_porte`)** | **1 vis inox Torx antivol à téton encastrée dans sa collerette CNC anti-pince** en haut de la porte, vissée dans la traverse arrière fixe du châssis | **Verrouille d'un seul geste** : la porte, le **tiroir bi-batterie** à l'intérieur, la sortie arrière des **clignotants G/D** (suppression des petites vis latérales superflues), la sortie arrière du **GPS**, et la sortie arrière de la **pochette Cordura** (via la languette basse de la porte) |
| **Traceur `mod_gps`** | **Vis inox Torx antivol supérieure** en double sécurité + bloqué derrière par le bandeau haut de la porte | Double verrouillage positif sur le module antivol critique |
| **Pochette `mod_pochette`** | Rail bloqué contre le vol par le bandeau bas de la porte arrière fermée | Empêche l'arrachement de la pochette en stationnement tout en permettant d'**ouvrir son zip Cordura sur place sans clé Torx** en cas de crevaison |
| **Recharge du tiroir bi-batterie** | **USB-C sans outil** directement sur le vélo (`base_bouchon_usbc`), **ou** extraction du tiroir au bureau en 3 tours de clé Torx (1–2 fois/semaine grâce aux `2 400 mAh`) | Protège les batteries contre le vol en ville tout en offrant une recharge confortable hors vélo |

---

## 4. Comparatif des Technologies de Détection de Freinage (Décision Clé)

| Technologie | Principe | Avantages | Limites / Pièges | Verdict Ingénieur |
| :--- | :--- | :--- | :--- | :--- |
| **A. Accéléromètre 3 axes seul** *(ex. LIS3DH)* | Mesure la décélération longitudinale $a_x < -\text{seuil}$ | Très peu cher (~1 €), zéro fil, universel sur tous vélos | **Faux positifs fréquents** sur pavés belges, dos-d'âne et changements de pente (composante $g\sin\theta$ confondue avec un freinage !) | Insuffisant seul pour un produit premium fiable |
| **B. IMU 6 axes (Accéléromètre + Gyroscope) + Filtrage** *(ex. `LSM6DSO` / `ICM-42688-P`)* | Estime l'inclinaison réelle du vélo (filtre complémentaire / Kalman), soustrait la gravité $g\sin\theta$ et détecte une décélération soutenue (`> 150 ms`) | **Zéro installation sur les freins** (100 % universel freins disques, hydrauliques, patins), rejette les chocs/pavés, permet en plus la **coupure auto des clignotants** et la **détection de chute** ! | Exige un **support mécanique rigide** (d'où la supériorité du collier tige de selle + PCB fixé au fond avant contre le bras CNC) et une auto-calibration de l'angle de montage | ⭐ **Retenu pour le produit commercial & prototype (`LSM6DSO`)** |
| **C. Capteur magnétique (effet Hall / Reed) sur levier de frein** | Un micro-aimant sur le levier déclenche un capteur dès le début de course | **Zéro faux positif**, réactivité instantanée avant même la décélération | Montage pénible (collage/collier sur chaque levier), incompatible avec certaines cocottes route/hydrauliques, nécessite 2 liaisons sans fil ou câbles vers l'arrière | Trop de friction utilisateur (contredit le verbatim terrain *« très simple d'utilisation »*) |
| **D. Hybride (IMU 6 axes + capteur levier optionnel)** | IMU par défaut + capteur levier en accessoire | Cumule zéro faux positif et facilité | Surcoût BOM + complexité UX | Inutile si le filtrage IMU 6 axes est bien calibré |

> **Point fort mécanique (Concept B vs Concept A) :** monter le boîtier sur un **collier rigide à inserts sur la tige de selle** ([`../../ressources/929939451_1127892043475870_666130925859017241_n.jpg`](../../ressources/929939451_1127892043475870_666130925859017241_n.jpg)) avec le **PCB fixé au fond avant contre le bras CNC** élimine les oscillations parasites d'une sacoche souple suspendue par sangles ([`../../ressources/928490133_1107046488836816_524695747840001484_n.jpg`](../../ressources/928490133_1107046488836816_524695747840001484_n.jpg)), ce qui maximise le rapport signal/bruit de l'IMU `LSM6DSO`.

---

## 5. Choix Clés sur les Autres Sous-Systèmes

### A. Clignotants & Télécommande Guidon
- **Liaison radio (protocole final à arrêter en phase PCB V1 — voir [`../07-pistes-amelioration/pistes-reflexion-et-ameliorations.md`](../07-pistes-amelioration/pistes-reflexion-et-ameliorations.md)) :** Bluetooth Low Energy (BLE 5.x) ou protocole propriétaire 2,4 GHz ultra-basse conso (ex. puces Nordic `nRF52` / `ESP32-C3`), autonomie pile bouton CR2032 `> 1 an` sur la télécommande.
- **Ergonomie sécurité :**
  - **2 boutons tactiles utilisables avec des gants d'hiver** + retour discret au guidon (micro-LED témoin ou bip sur le boîtier) pour savoir que le clignotant est actif.
  - **Extinction automatique** après `10–15 s` **ou** dès que le gyroscope détecte la fin du virage.
  - **Écartement visuel :** pour que les clignotants soient lisibles à `30–50 m` derrière le vélo, utilisation de **chevrons ambre latéraux écartés** (inspirés de [`../../ressources/931777778_1621071972633548_4967931427364776232_n.jpg`](../../ressources/931777778_1621071972633548_4967931427364776232_n.jpg), largeur hors tout `~105 mm`) + animation défilante vers gauche/droite.

### B. Seconde Batterie Externe SRAM AXS (`mod_adaptateur_axs`) & Connexion Dérailleurs Électriques (Di2 / EPS)

#### 1. Dock externe SRAM eTap / AXS + capot de sécurité étanche IP65 (`axs_capot_securite`)
- **Dimensionnement critique :** une cartouche batterie **SRAM eTap / AXS** (`7,4 V` / `300 mAh` = `2,22 Wh`, `24 g`, `~63 €` pièce) est trop petite pour servir de powerbank smartphone (~15–18 Wh) ou de batterie principale unique. En revanche, elle complète idéalement le tiroir interne `2 × 803048` (`~8,9 Wh`) :
  - Le tiroir interne `2 × 803048` offre la redondance énergétique à **tous les cyclistes dès la Base 49 €** ;
  - Le dock optionnel **`mod_adaptateur_axs`** (`+15 € TTC`) reste dédié aux cyclistes équipés SRAM AXS : grâce au **convertisseur DC-DC bidirectionnel (`3,7 V ↔ 7,4 V`)**, il permet **soit** de ranger et recharger sur le vélo (via USB-C) une batterie de dérailleur de rechange, **soit** de puiser dans la cartouche AXS en secours d'urgence pour prolonger le feu de **`+6 h`**.
- **Capot basculant de sécurité étanche IP65 (`axs_capot_securite`, modélisé dans `scripts/geo_axs.py` du projet Blender externe `04_velo_stop_modulaire`) :** cloche creuse ABS/PC étanche IP65 sur charnière inox avant (`axs_capot_charniere`) + joint silicone périphérique + fermoir arrière titane. Il n'ajoute que **`+2,8 mm`** en hauteur (laissant **`~39 mm` libres sous les rails de selle**), masque et protège de la boue la cartouche à 63 €, tout en gardant le dock **100 % amovible** sur sa glissière (pour le glisser dans sa poche lors d'un stationnement urbain prolongé).

#### 2. Connexion auxiliaire batterie dérailleur électrique (Shimano Di2 `BT-DN300` / Campagnolo EPS) & câbles `.glb`
Contrairement à SRAM AXS, **Shimano Di2 (`BT-DN300`)** et **Campagnolo EPS** embarquent une batterie tubulaire fixe à l'intérieur du tube de selle. `mod_base` intègre donc une prise avant dédiée :

- **Bouchon captif IP67 (`base_bouchon_derailleur`) :** bouchon silicone IP67 captif qui obture proprement la prise avant 2 broches (`base_port_derailleur_embase`) pour tous les cyclistes en dérailleur mécanique ou SRAM AXS.
- **Routage mécanique réaliste SANS percer la tige carbone (`scripts/geo_cables_demo.py` du projet Blender externe `04_velo_stop_modulaire`) :** on ne **perce jamais** le flanc d'une tige de selle carbone (risque de rupture en flexion et perte immédiate de garantie constructeur). Sur Di2 / EPS, les fils sortent par le **bas ouvert de la tige à l'intérieur du cadre** : notre micro-câble IP67 **`Ø 2,5 mm`** (fiche push-pull moletée sur le port avant de `mod_base`) **descend proprement le long de l'arrière-gauche de la tige de selle carbone**, maintenu sans perçage par **2 clips élastomères amovibles (`cable_di2_clips`)**, vers le passage interne du cadre (3e port libre de la `BT-DN300` ou jonction en Y vers le dérailleur).
- **Export Web `.glb` (`cables_demo`) :** les deux câbles de démonstration sont regroupés sous `cables_demo` en deux sous-nœuds indépendants (**`cable_usbc`** et **`cable_derailleur_di2`**), inclus dans `velo-stop-modele.glb` et exportés séparément dans `cables_demo.glb` (`visible_par_defaut = False` en extras Three.js) afin que le configurateur Web puisse démontrer les branchements à la demande.
- **4 protections électroniques obligatoires pour le bus CPL Shimano Di2 :** les câbles **Shimano E-TUBE** véhiculent sur les mêmes 2 fils l'alimentation **`7,4 V`** **et** la communication par **Courant Porteur en Ligne (CPL)** entre manettes et dérailleurs. L'étage d'entrée du PCB impose donc **4 protections critiques** :
  1. **Filtre LC haute impédance :** bloque le bruit de découpage du convertisseur DC-DC pour préserver l'intégrité des trames CPL Di2 ;
  2. **Limitation de courant (`≤ 150–250 mA`) :** maintien/charge lente des `2 × 803048` sans appel de courant brusque sur le bus dérailleur ;
  3. **Coupure basse tension (*UVLO* `6,8 V` sur Di2 / `10,2 V` sur EPS) :** déconnecte automatiquement le feu sous `~25 %` de batterie dérailleur pour **garantir que le cycliste ne reste jamais bloqué sur un pignon** ;
  4. **Diode idéale anti-retour (ORing MOSFET) :** isole électriquement le port auxiliaire du port USB-C et du dock AXS.

### C. Géolocalisation Antivol (et Lien avec le Modèle Économique)

| Option Tracking | Portée | Autonomie | Coût BOM estimé | Abonnement client | Impact BMC / LTV |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **1. Réseau communautaire** *(Apple Find My / Google Find My Device)* | Villes / zones peuplées (via smartphones passants) | Mois (BLE ultra-low power) | `~3–5 €` *(déjà dans le MCU BLE + certification)* | **0 €/an** | Très rassurant sans abonnement, mais pas de suivi temps réel en zone rurale et pas de revenu récurrent |
| **2. GNSS + Cellulaire basse conso** *(LTE-M / NB-IoT + eSIM)* | Couverture nationale/européenne temps réel | 2 à 6 semaines en veille (selon fréquence pings) | `~11,50 €` (module GNSS/LTE-M + antenne + eSIM + buzzer) | **29 €/an** *(1re année incluse)* | ⭐ **Crée un flux de revenus récurrents** qui sécurise **`LTV > 3 × CAC`** |
| **3. Bi-mode (BLE Find My + LTE-M sur option GPS)** | Meilleur des deux mondes | Optimisée (GPS réveillé sur alerte mouvement IMU) | Modulaire (`+11,50 €` BOM) | 0 € (sans GPS) / **29 €/an** *(1re année incluse)* | ⭐ **Option à la carte (`+45 € TTC`) ou Pack Pro groupé** |

### D. Compatibilité Mécanique, Étanchéité & Cadre Légal Belgique / Europe
- **Collier tige de selle rigide à inserts élastomères :** compatible diamètres standards **`27,2 / 30,9 / 31,6 mm`** + option adaptateur profil **D-shape / aéro** (répandu sur vélos route modernes).
- **Étanchéité :** **IP65 minimum** sur l'ensemble du boîtier, la porte arrière basculante, les pogo-pins axiaux (joints comprimés frontalement) et le capot AXS ; **IP67** sur le port auxiliaire dérailleur avant et son bouchon captif `base_bouchon_derailleur` (le boîtier se trouve directement dans le jet d'eau et de boue de la roue arrière).
- **Cadre légal Belgique / Europe :**
  - **Belgique :** feu rouge arrière visible à 100 m (fixe ou clignotant autorisé) ; feu stop et clignotants **autorisés/tolérés en complément** tant qu'ils n'éblouissent pas.
  - **Europe (France / Allemagne StVZO) :** prévoir un **mode feu de position fixe** conforme (en France, le feu arrière clignotant de nuit est interdit depuis fin 2024 ; en Allemagne, la norme StVZO impose un feu fixe non éblouissant tout en autorisant le feu stop).
  - **Conformité électronique UE :** marquage **CE** (CEM + RED pour radio BLE/GPS), **RoHS**, **DEEE/WEEE**, et transport batterie Li-ion/LiPo (**UN38.3**).

---

## 6. Plateforme Modulaire Progressive (« À partir de 49 € TTC ») & Pistes d'Évolution

### Éviter le piège du « couteau suisse » imposé
Vouloir tout imposer dans un seul bloc non modulaire crée 3 risques majeurs : **poids excessif** (`> 300 g` sous la selle), **prix trop élevé** pour un cycliste qui ne cherche qu'un feu stop, et **délai/coût de prototypage** trop lourd pour la finale Startech.

La plateforme repose donc sur un **socle Base universel à 49 € TTC** doté de ses 4 interfaces queue d'aronde 60° (avec 4 caches affleurants identiques) et de ses pogo-pins axiaux IP65, accueillant **4 modules à la carte** (levier d'**upsell / fidélisation** du double entonnoir).

Source financière unique : [`projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml`](../06-finance-et-entonnoirs/hypotheses-financieres.yaml) (`catalogue_modulaire`).

| ID module | Composants clés | Prix TTC | BOM HTVA | Poids | Autonomie / Abonnement |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **`base`** *(inclus, obligatoire)* | Feu stop intelligent IMU 6 axes (`LSM6DSO`) + Collier CNC Torx + Porte basculante IP65 + Tiroir bi-LiPo `2 × 803048` (`TPS2121`, USB-C) + 4 LED témoin + 4 caches | **49,00 €** | 18,00 € | 75 g | **~24 h** · 0 €/an |
| **`clignotants`** *(option)* | Module ailettes/chevrons directionnels ambre G/D + télécommande sans fil guidon | **+25,00 €** | +6,50 € | +35 g | -2 h · 0 €/an |
| **`pochette`** *(option)* | Pochette semi-rigide Cordura étanche clippable (~0,5 L, zip accessible sans clé Torx) | **+20,00 €** | +4,50 € | +70 g | 0 h · 0 €/an |
| **`adaptateur_axs`** *(option)* | Dock batterie de réserve SRAM AXS + capot étanche IP65 (`+2,8 mm`) + DC-DC bidirectionnel (`3,7 V ↔ 7,4 V`) | **+15,00 €** | +2,50 € | +20 g | +6 h (secours) · 0 €/an |
| **`gps`** *(option)* | Module traceur GPS antivol GNSS + LTE-M + eSIM + alarme sonore 85 dB (double sécurité Torx) | **+45,00 €** | +11,50 € | +25 g | -4 h · **1re année incluse puis 29 €/an** |
| **Pack Complet à la carte** | Les 5 modules achetés séparément | **154,00 €** | **43,00 €** | **225 g** | ~24 h (avec secours AXS) |
| **⭐ Pack Complet Pro (Bundle)** | Les 5 modules groupés (**-15 € d'avantage bundle**) | **139,00 €** | **43,00 €** | **225 g** | 1re année GPS incluse puis 29 €/an |

- **Paliers de gamme clés :** Base seule (**49 €**, 75 g) → Core + Clignotants (**74 €**, 110 g) → Pack Urbain + Pochette (**94 €**, 180 g) → Pack Complet Pro (**139 €** groupé vs 154 € à la carte, 225 g).
- **Intérêt prototypage & 3D :** chaque module correspond à un bloc matériel **et** à un sous-objet/mesh indépendant dans le modèle `.glb` ([`../../code/3d/brief-blender.md`](../../code/3d/brief-blender.md)) pour alimenter directement le configurateur 3D interactif (`code/web/prototype-landing/index.html`).

### Pistes de réflexion & backlog d'améliorations (à arbitrer)
Toutes les questions ouvertes à approfondir avant la phase PCB V1 et les prochaines versions du site prétotype sont désormais centralisées dans **[`../07-pistes-amelioration/pistes-reflexion-et-ameliorations.md`](../07-pistes-amelioration/pistes-reflexion-et-ameliorations.md)** :
- **Sécurité antivol :** parade contre la faille du retrait complet de la tige de selle (mini-câble/cadenas vers le cadre, collier de cadre Torx harmonisé, alerte immédiate IMU + 85 dB) ;
- **Évolutions futures du site web prétotype** (câbles USB-C / Di2 visibles à la demande, pédagogie batteries/recharge, bouton d'ouverture du bloc central, vue démonstration antivol) ;
- **Décisions technologies de commande et de déclenchement à arrêter** (protocole télécommande clignotants, algorithme IMU + capteur luminosité feu stop, armement/réseau du module GPS + alarme 85 dB) ;
- **Idées Vague 2 :** projection lumineuse au sol lors du freinage (*Optitracing*), détection de chute automatique via IMU (coût matériel 0 €), allumage/veille auto par capteur de luminosité, compatibilité ANT+ Bike Lights (Garmin / Wahoo).
