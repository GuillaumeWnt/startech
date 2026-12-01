# Brief Inter-Projets : Startech → Blender (Dispositif Arrière Vélo Modulaire)

> **Statut :** 🟢 Modélisation 3D industrielle livrée et synchronisée (`velo_stop.blend` et `docs/architecture-interne-et-interfaces.md` dans le **projet Blender externe `04_velo_stop_modulaire`**, exports déposés dans [`exports/`](exports/)). Architecture alignée sur le catalogue progressif « À partir de 49 € TTC » défini dans [`../../projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml`](../../projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml).  
> **Usage :** Contrat d'échange entre le dépôt `startech` et le projet Blender externe `04_velo_stop_modulaire` (`C:\Users\guill\dev\perso\blender\projects\04_velo_stop_modulaire`). Tous les visuels de référence internes sont indiqués par leurs chemins relatifs exacts depuis la racine du dépôt `startech` (conformément à [`.agents/rules/redaction-et-schemas.md`](../../.agents/rules/redaction-et-schemas.md)).  
> **Justifications techniques, économiques & physiques :** voir [`../../projet/01-ideation/etude-technologie-et-produit.md`](../../projet/01-ideation/etude-technologie-et-produit.md), [`../../projet/01-ideation/choix-modules-prix-et-alternatives.md`](../../projet/01-ideation/choix-modules-prix-et-alternatives.md) et [`../../projet/01-ideation/impact-poids-cycliste.md`](../../projet/01-ideation/impact-poids-cycliste.md).

---

## 1. Visuels de Référence & Consigne d'Harmonisation Industrielle

> **⚠️ Point d'attention critique sur les 3 visuels de référence :**  
> Les trois images ci-dessous sont des **croquis exploratoires issus de pistes différentes et ne sont PAS cohérentes entre elles** (fixations, orientations et positions de pochette divergentes). **Ne jamais les recopier littéralement ni les hybrider maladroitement.** L'objectif de la modélisation Blender est de **synthétiser et harmoniser le meilleur de chaque concept** en un **design industriel fin, cohérent, propre et professionnel** (niveau produit européen premium type *VanMoof / Quad Lock / Garmin / Specialized*) :
> - surfaces tendues à chanfreins/congés maîtrisés (zéro bloc brut), lignes de joint IP65 nettes ;
> - visserie inox Torx antivol à téton réaliste, aluminium CNC anodisé micro-billé, ABS/PC noir mat texturé ;
> - optique polycarbonate fumée à micro-lentilles / diffuseur interne crédible (pas de simple rectangle plat émissif) ;
> - pochette en tissu **Cordura balistique** à grain fin, zip étanche double curseur et coutures propres.

### Chemins relatifs exacts depuis la racine `startech/`

- **Concept B — Collier rigide sur tige de selle *(référence structurelle principale)* :**  
  `ressources/929939451_1127892043475870_666130925859017241_n.jpg` *(depuis ce fichier : [`../../ressources/929939451_1127892043475870_666130925859017241_n.jpg`](../../ressources/929939451_1127892043475870_666130925859017241_n.jpg))*  
  *Ce qu'on retient :* collier rigide à inserts multiples sur tige de selle, support court rigide, bloc feu stop + témoin 4 LED vertes sur le dessus, idée de dock supérieur batterie SRAM AXS. *(Harmonisé : pochette placée proprement sous le châssis central plutôt qu'en déséquilibre latéral).*
- **Concept A — Agencement interne & accessoires *(référence contenu & éclaté)* :**  
  `ressources/928490133_1107046488836816_524695747840001484_n.jpg` *(depuis ce fichier : [`../../ressources/928490133_1107046488836816_524695747840001484_n.jpg`](../../ressources/928490133_1107046488836816_524695747840001484_n.jpg))*  
  *Ce qu'on retient :* contenu de la pochette (chambre à air pliée, démonte-pneus, cartouche CO2), PCB GPS + antenne, télécommande guidon 2 boutons. *(Écarté : fixation par sangles souples sous rails de selle, qui oscille et fausse l'IMU).*
- **Concept C — Ambiance crépuscule & lisibilité latérale *(référence silhouettes & ailettes)* :**  
  `ressources/931777778_1621071972633548_4967931427364776232_n.jpg` *(depuis ce fichier : [`../../ressources/931777778_1621071972633548_4967931427364776232_n.jpg`](../../ressources/931777778_1621071972633548_4967931427364776232_n.jpg))*  
  *Ce qu'on retient :* finesse d'intégration sous la selle, ailettes clignotants ambre bien écartées pour la visibilité à 30–50 m, pochette profilée compacte placée **sous** le boîtier optique.

---

## 2. Architecture Interne Inversée, Pièce Centrale d'Interface & Antivol (Modélisé)

> Spécification géométrique et mécanique complète synchronisée avec `docs/architecture-interne-et-interfaces.md` et les scripts générateurs (`scripts/geo_base.py`, `geo_base_internes.py`, `geo_axs.py`, `geo_cables_demo.py`) du **projet Blender externe `04_velo_stop_modulaire`**.

### 2.1 Encombrement `mod_base`, bilan volumique (`~70 cm³`) & format batterie retenu
- **Encombrement hors tout de `mod_base` :** **`64,7 × 44,9 × 49,8 mm`** (dans le gabarit `65 × 45 × 50 mm`).
- **Cavité utile réelle :** après déduction des glissières queue d'aronde 60° sur les 4 faces, de la chambre optique (`6,5 mm`) dans la porte arrière et de la paroi structurelle ABS/PC de **`2,2 mm`**, le volume interne utile mesure **`53,0 × 35,2 × 37,6 mm`** (`~70 cm³`).
- **Format batterie retenu & modélisé :** **tiroir bi-LiPo extractible `2 × 803048`** (`2 × (8 × 30 × 48 mm)`, **`2 × 1 200 = 2 400 mAh`**, **`~8,9 Wh`**, **`~46 g`**) + bascule automatique sans coupure (`TPS2121`). La piste initiale `18650` (`Ø 18 × 65 mm`) dépassait de `~15 mm` la cavité (`53 mm`) et aurait imposé un boîtier de `78–80 mm` ; la `18500` (`1 600–2 040 mAh`, `~33 g`) n'offrait aucune redondance ; la double LiPo `2 × 103450` (`4 000 mAh`, `~68 g`) tenait de justesse mais ajoutait `+22 g`.

### 2.2 Porte optique arrière basculante IP65 (`base_porte_charniere`) — zéro chevauchement
- **Charnière inox basse :** centrée en `Y = +16,4 mm`, `Z = -23,95 mm` (repère Blender local), paliers externes au rail pochette à `|X| ∈ [22,0 ; 25,2 mm]`, course d'ouverture vers le bas de **`-105°`**.
- **Zéro chevauchement géométrique (`base_boitier_facade_ar` / `base_chassis_central`) :**
  - Plaque de fermeture avant de la porte (`Y = +15,90 mm`) strictement contenue dans `|Z| ≤ 20,75 mm` (sous le rail GPS à `+21,0 mm` et au-dessus du rail pochette à `-21,0 mm`) ;
  - Bandeau supérieur des 4 LED remontant uniquement **derrière** le rail GPS (`Y ≥ +19,20 mm`) ;
  - Bandeau inférieur USB-C descendant uniquement **derrière** le rail pochette (`Y ≥ +16,00 mm` vs rail pochette `≤ +14,80 mm`) ;
  - Épaulement avant du boîtier plafonné à `|Z| ≤ 20,80 mm` pour dégager à 100 % les entrées `AXS` (haut) et `pochette` (bas).
- **Dégagement total des glissières :** une fois basculée à `-105°`, la porte libère 100 % de l'arrière des rails latéraux (`clignotants`/caches), du rail dorsal (`GPS`/cache GPS) et du rail inférieur (`pochette`).
- **Alimentation sans fil de l'optique :** `led_stop` et `led_batterie_4` sont solidaires de la porte et alimentés à la fermeture par **4 pastilles dorées internes (`base_porte_contacts_or`)** — **zéro nappe souple** dans la charnière.
- **Verrouillage maître unique (`base_vis_torx_porte`) :** 1 vis inox Torx antivol à téton encastrée dans une collerette CNC anti-pince en haut de la porte, vissée dans la traverse arrière fixe du châssis.

### 2.3 Agencement interne inversé (`base_electronique_interne` + `base_tiroir_batteries`)
1. **Au fond AVANT, fixe (`Y = -18,4 .. -16,8 mm`, collé au bras CNC) — Carte PCB FR4 multicouche (`49 × 33 × 1,6 mm`)** vissée sur **4 entretoises CNC inox** :
   - Rigidité maximale pour le rapport signal/bruit de l'**IMU 6 axes `LSM6DSO`** et liaison la plus courte possible vers le port avant dérailleur Di2/EPS ;
   - Composants modélisés/prévus : **MCU BLE/RF** sous blindage EMI, **IMU 6 axes `LSM6DSO`**, contrôleur **Power-Path / Diode idéale double entrée `TPS2121`** (bascule auto `< 10 µs` de Batterie A vers Batterie B à ~10 % / `3,3 V`), **2 chargeurs LiPo indépendants**, convertisseur **Buck-Boost DC-DC** + filtre CPL Di2, driver LED ;
   - **3 pogo-pins dorés de puissance internes** pointant vers `+Y` (`+BATT_A`, `GND`, `+BATT_B`) → liaison 100 % sans fil avec le tiroir.
2. **Derrière la porte arrière (`Y = -12,0 .. +14,2 mm`) — Tiroir bi-batterie monobloc extractible (`base_tiroir_batteries`)** :
   - Loge les **2 cellules LiPo `803048`** empilées avec intercalaire amortissant silicone `1,4 mm` et barrettes PCM sous ruban Kapton ambre ;
   - **3 pastilles dorées frontales sans fil** en appui automatique sur les 3 pogo-pins du PCB à l'insertion ;
   - **Poignée d'extraction anodisée titane** à l'arrière (retrait en 2 s à deux doigts) ;
   - **Port USB-C métallique intégré en bas-arrière (`base_tiroir_usbc`)** : rechargeable **hors du vélo sur un bureau** ou **directement sur le vélo** via le bouchon silicone `base_bouchon_usbc` de la porte arrière.

### 2.4 Glissières queue d'aronde 60°, 4 caches Base 49 € & pogo-pins AXIAUX (Zéro Cisaillement)
1. **Ancrage tige de selle (`base_collier_coque_av/ar`) :** collier aluminium CNC bi-coque anodisé serré par **2 vis inox Torx antivol à téton encastrées dans des lamages CNC profonds anti-pince** + **oreilles arrière borgnes** (écrous captifs inaccessibles) + inserts élastomères (`Ø 27,2 / 30,9 / 31,6 mm` + profil D-shape) + bras court nervuré (`~22 mm`).
2. **Glissières queue d'aronde 60° + 4 caches Base 49 € identiques :** tous les modules (`mod_clignotants`, `mod_adaptateur_axs`, `mod_gps`, `mod_pochette`) coulissent sur des queues d'aronde 60° à pions axiaux et verrouillage positif. En configuration **Base 49 €**, les **4 caches affleurants (`base_cache_flanc_g`, `base_cache_flanc_d`, `base_cache_dessus_axs`, `base_cache_dessus_gps`)** reprennent exactement les mêmes patins mâles queue d'aronde 60° pour fermer et protéger les contacts de la pluie/boue.
3. **Connectique électrique inter-module par pogo-pins dorés AXIAUX en butée d'axe `Y` :**
   - Retenue sur les flancs (`mod_clignotants`) et sur la cloison centrale double-face (`mod_adaptateur_axs` / `mod_gps`) ;
   - **Compression 100 % frontale sur les derniers `1,5 mm`** + joint IP65 comprimé axialement (`> 50 000` cycles, 3–4 broches, zéro cavité piège à boue) ;
   - Écarte formellement l'**USB-C inter-module** (piège à boue, trop long `12–15 mm`, languette fragile), les **pogo-pins perpendiculaires** (cisaillement latéral et râpage du joint) et les **lames frottantes** (inutiles sous `< 1 A`).
4. **Module `mod_adaptateur_axs` & capot basculant de sécurité IP65 (`axs_capot_securite`) :**
   - Cartouche **SRAM eTap / AXS** (`7,4 V` / `300 mAh`, `24 g`, `~63 €`) couplée par **convertisseur DC-DC bidirectionnel (`3,7 V ↔ 7,4 V`)** (recharge sur vélo ou `+6 h` secours feu) ;
   - Cloche creuse ABS/PC étanche IP65 sur charnière inox avant (`axs_capot_charniere`) + joint silicone périphérique + fermoir arrière titane ; n'ajoute que **`+2,8 mm`** (**`~39 mm` libres sous les rails de selle**), tout en laissant le dock **100 % amovible** sur sa glissière.
5. **Chaîne antivol complète à clé Torx antivol à téton unique :**
   - Collier (2 vis Torx lamées anti-pince + oreilles borgnes) ;
   - Porte arrière maître (`base_vis_torx_porte` dans collerette CNC anti-pince) verrouillant simultanément porte, tiroir bi-batterie, clignotants G/D (suppression des petites vis latérales), GPS et pochette ;
   - Traceur `mod_gps` en **double sécurité** (vis Torx supérieure + bandeau haut de la porte) ;
   - Pochette `mod_pochette` bloquée sur son rail par le bandeau bas de la porte mais **zip Cordura ouvrable sur place sans clé Torx** en cas de crevaison.

### 2.5 Port dérailleur électrique (Shimano Di2 / Campagnolo EPS) & câbles de démonstration `.glb`
- **`base_bouchon_derailleur` :** bouchon silicone captif **IP67** obturant la prise avant 2 broches (`base_port_derailleur_embase`) en usage mécanique ou SRAM AXS.
- **Routage sans percer la tige carbone (`geo_cables_demo.py` du projet Blender externe `04_velo_stop_modulaire`) :** interdiction absolue de percer une tige carbone ; le micro-câble IP67 **`Ø 2,5 mm`** (fiche push-pull moletée sur le port avant de `mod_base`) longe l'arrière-gauche de la tige de selle carbone via **2 clips élastomères amovibles (`cable_di2_clips`)** vers le passage interne du cadre (3e port libre de `BT-DN300` Shimano Di2 ou jonction Y / batterie tubulaire Campagnolo EPS).
- **4 protections électroniques critiques sur le bus CPL Shimano Di2 (E-TUBE 2 fils `7,4 V` + CPL) :**
  1. **Filtre LC haute impédance** (protège les trames CPL contre le bruit de découpage DC-DC) ;
  2. **Limitation de courant (`≤ 150–250 mA`)** (charge lente/maintien des `2 × 803048`) ;
  3. **Coupure basse tension (*UVLO* `6,8 V` Di2 / `10,2 V` EPS)** sous ~25 % pour ne jamais bloquer le dérailleur sur un pignon ;
  4. **Diode idéale anti-retour (ORing MOSFET)** isolant le port auxiliaire du port USB-C et du dock AXS.

---

## 3. Datasheet Masses par Module (Équilibrage Proportions & Porte-à-Faux 3D)

Utiliser ces masses de référence (source unique [`hypotheses-financieres.yaml`](../../projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml)) pour équilibrer les proportions et garder les éléments lourds (tiroir bi-LiPo `2 × 803048` ~46 g, pochette chargée) **au plus près du tube de selle** :

| Module | ID `.glb` | Masse à vide | Masse typique en usage | Contrainte géométrique 3D |
| :--- | :--- | :---: | :---: | :--- |
| **Socle Base** *(collier + châssis + PCB avant + tiroir `2 × 803048` + porte)* | `mod_base` | **75 g** | 75 g | Compact **`64,7 × 44,9 × 49,8 mm`** (cavité `~70 cm³`), bras court `~22 mm` |
| **Clignotants + Télécommande** | `mod_clignotants` | **+35 g** | +35 g *(dont ~15 g guidon)* | Ailettes fines symétriques sur glissières 60° (largeur totale `~105 mm`) |
| **Pochette étanche Cordura** | `mod_pochette` | **+70 g** | **+~240 g** *(70 g + ~170 g contenu)* | Volume `~0,5 L` profilé contre le tube de selle, zip accessible sans clé |
| **Dock Adaptateur SRAM AXS** | `mod_adaptateur_axs` | **+20 g** | +44 g *(avec batterie AXS 24 g)* | Low-profile + capot IP65 (`+2,8 mm`, `~39 mm` libres sous rails de selle) |
| **Module GPS Antivol + Alarme 85 dB** | `mod_gps` | **+25 g** | +25 g | Antenne GNSS dégagée vers le haut, double verrouillage Torx |
| **Total Pack Complet Pro** | *(5 modules)* | **225 g** | **~395 g** *(~419 g avec AXS)* | Porte-à-faux maîtrisé, zéro interférence selle/cuisse |

---

## 4. Architecture de Scène `.glb` & Nommage des Nœuds (Configurateur 3D Web)

Le site prétotype ([`../web/prototype-landing/index.html`](../web/prototype-landing/index.html)) charge `velo-stop-modele.glb` en Three.js + Draco (scène orientée **Y-up** à l'export glTF/GLB, unité en mètres).

### Table de nommage exacte des nœuds `.glb`

| ID catalogue (`hypotheses-financieres.yaml`) | Nom du nœud / groupe `.glb` | Sous-nœuds mécaniques, internes & émissifs clés |
| :--- | :--- | :--- |
| *(Contexte vélo)* | `velo_contexte` | Tube de selle carbone mat Ø 31,6 mm incliné à 73° + ensemble selle (`velo_selle`, `velo_chariot_selle`, `velo_rail_selle_g/d`) |
| **`base`** *(inclus, obligatoire)* | **`mod_base`** | Collier CNC (`base_collier_coque_av`, `base_collier_coque_ar`, 2 vis Torx lamées + oreilles borgnes) · Châssis (`base_chassis_central`, `base_boitier_facade_ar`, `base_port_derailleur_embase`, `base_bouchon_derailleur`) · 4 caches Base 49 € (`base_cache_flanc_g`, `base_cache_flanc_d`, `base_cache_dessus_axs`, `base_cache_dessus_gps`) · Porte basculante (`base_porte_charniere`, `base_porte_contacts_or`, `base_vis_torx_porte`, `base_bouchon_usbc`) · Internes (`base_electronique_interne`, `base_tiroir_batteries`, `base_tiroir_usbc`) · Sous-meshes émissifs : **`led_stop`**, **`led_batterie_4`**. |
| **`clignotants`** *(option)* | **`mod_clignotants`** | Ailettes latérales **`clignotant_g`**, **`clignotant_d`** (pogo-pins axiaux) + **`mod_telecommande_guidon`** (`~38 × 24 × 15 mm`, 2 gros boutons `◄`/`►`). Sous-meshes émissifs : **`led_cligno_g`**, **`led_cligno_d`**. |
| **`pochette`** *(option)* | **`mod_pochette`** | Coque/pochette Cordura (`~0,5 L`, `pochette_coque_inf`, `pochette_renfort_bas`, zip étanche) + contenu interne **`pochette_contenu_interne`** (chambre à air, 2 démonte-pneus, cartouche CO2) pour la vue éclatée. |
| **`adaptateur_axs`** *(option)* | **`mod_adaptateur_axs`** | Dock supérieur (pogo-pins axiaux) + capot étanche **`axs_capot_securite`** sur charnière **`axs_capot_charniere`** (`+2,8 mm`) + cartouche amovible **`axs_batterie_cartouche`**. |
| **`gps`** *(option)* | **`mod_gps`** | Module arrière-supérieur à double verrouillage Torx + **`gps_antenne_radome`** + grille buzzer 85 dB. Sous-mesh émissif : **`led_gps_statut`**. |
| *(Démonstration câblage)* | **`cables_demo`** *(aussi exporté dans `cables_demo.glb`)* | Deux sous-nœuds indépendants : **`cable_usbc`** (charge USB-C sur `base_bouchon_usbc`) et **`cable_derailleur_di2`** (micro-câble IP67 `Ø 2,5 mm` + 2 clips élastomères **`cable_di2_clips`** sans perçage de la tige). Marqués **`visible_par_defaut = False`** dans les extras glTF/Three.js pour activation à la demande. |

---

## 5. Règle de Taille de Fichiers & Livrables Déposés dans Startech

### Limites de poids de fichiers
- **Fichier source `.blend` et rendus `.png` HD : AUCUNE limite de 5 Mo.** Le fichier source `velo_stop.blend` et ses scripts restent dans le dépôt atelier externe `04_velo_stop_modulaire`.
- **Exports `.glb` web uniquement : limite `< 5 Mo` (cible idéale `1 à 3 Mo`, compression Draco + textures WebP/KTX2, tolérance max `8 Mo`).** L'export maître actuel `velo-stop-modele.glb` pèse **`~491 Ko`** (largement sous la cible !).

### Inventaire des livrables déposés dans `code/3d/exports/`
1. **7 modèles 3D web `.glb` (compression Draco) :**
   - `velo-stop-modele.glb` (`~491 Ko`, scène complète incluant `cables_demo`) ;
   - Exports modulaires individuels : `mod_base.glb` (`~258 Ko`), `mod_pochette.glb` (`~57 Ko`), `mod_clignotants.glb` (`~54 Ko`), `cables_demo.glb` (`~43 Ko`), `mod_adaptateur_axs.glb` (`~42 Ko`), `mod_gps.glb` (`~30 Ko`).
2. **12 rendus studio / techniques `.png` HD :**
   - Vues principales : `velo-stop-studio-3-4.png`, `velo-stop-compact-ouvert.png`, `velo-stop-eclate.png`, `velo-stop-eclate-ferme.png`, `velo-stop-eclate-ouvert.png`, `velo-stop-cables-connexion.png` ;
   - Combinaisons modulaires : `velo-stop-combo-base.png`, `velo-stop-combo-base-clignotants.png`, `velo-stop-combo-base-pochette.png`, `velo-stop-combo-base-gps.png`, `velo-stop-combo-base-axs-pochette.png`, `velo-stop-combo-base-clignotants-gps.png`.
3. **4 visuels photoréalistes d'ambiance `.jpg`** (`Gemini_Generated_Image_*.jpg`) utilisés pour illustrer le prétotype et les supports.
