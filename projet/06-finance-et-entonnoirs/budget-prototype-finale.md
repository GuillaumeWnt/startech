# Budget Prévisionnel du Prototype de Finale — Dispositif Arrière Vélo Modulaire (`devoir3.txt` point 4)

> **Objectif :** Chiffrer de façon réaliste le budget nécessaire pour fabriquer **1 prototype physique complet et 100 % démontrable des 5 modules** (socle Base feu stop IMU + tiroir bi-batterie extractible `2 × 803048` + porte basculante Torx maître + module Clignotants & télécommande guidon + Pochette Cordura clipsable + Dock SRAM AXS + Module GPS antivol & buzzer 85 dB + câbles IP67), accompagné d'un **jeu de pièces critiques de secours**, pour la présentation et défense orale de la finale Startech.  
> **Documents techniques & financiers alignés :**
> - Architecture interne & connectique : [`etude-technologie-et-produit.md`](../01-ideation/etude-technologie-et-produit.md) et documentation mécanique Blender externe (`04_velo_stop_modulaire/docs/architecture-interne-et-interfaces.md`)
> - Source financière série (`BOM = 43,00 € HTVA` pour 500–1 000 u.) : [`hypotheses-financieres.yaml`](hypotheses-financieres.yaml)

---

## 1. Détail Poste par Poste (Estimations Réalistes TVAC — TVA 21 % Belgique)

| # | Poste / Composant | Catégorie | Qté | Coût unitaire TVAC (€) | Total TVAC (€) | Fournisseur pressenti | Justification technique pour la démo finale |
| :-: | :--- | :--- | :---: | :---: | :---: | :--- | :--- |
| **1** | **Boîtier modulaire complet** (`mod_base` `64,7 × 44,9 × 49,8 mm`, porte optique basculante IP65, tiroir bi-batterie, 4 caches queue d'aronde 60°, capot étanche AXS `+2,8 mm`, diffuseurs optiques) — Impression 3D résine haute précision / SLS Nylon PA12 | Mécanique / Boîtier | 2 lots | 45,00 | **90,00** | JLCPCB 3DP / Sculpteo / Labo HENALLUX | 1 boîtier de démonstration + 1 jeu de rechange en cas d'ajustement des jeux de glissières `60°` |
| **2** | **Collier rigide tige de selle & bras court (`L = 6 cm`)** avec lamages anti-pince, oreilles borgnes (écrous captifs) + inserts élastomères (`27,2 / 30,9 / 31,6 mm`) — Usinage CNC aluminium 6061 (ou SLS renforcé) | Mécanique / Fixation | 1 ens. | 55,00 | **55,00** | JLCPCB CNC / Atelier mécanique HENALLUX | Rigidité indispensable pour l'IMU 6 axes (flexion `÷3`, inertie `÷9` vs sacoche souple) et démonstration antivol |
| **3** | **Fabrication PCB prototypes FR4 multicouche** : carte mère fond avant `49 × 33 × 1,6 mm` + mini-PCB porte LED + cartes filles clignotants & télécommande (lot 5 pcs + pochoir SMD) | Électronique / PCB | 1 lot | 48,00 | **48,00** | JLCPCB / AISLER | Intégration compacte dans la cavité utile `53,0 × 35,2 × 37,6 mm` (`~70 cm³`) sans fil volant |
| **4** | **Composants CMS cœur carte mère & cartes d'évaluation** : MCU BLE (`nRF52840` / `ESP32-C3` + blindage EMI), IMU 6 axes (`LSM6DSO`), contrôleur Power-Path double entrée (`TPS2121`, bascule `< 10 µs`), 2× chargeurs LiPo indépendants, Buck-Boost DC-DC bidirectionnel (`3,7 V ↔ 7,4 V`), filtre LC CPL Di2 + UVLO (`6,8 V` / `10,2 V`) + MOSFET ORing + passifs | Électronique / CMS | 2 jeux | 38,00 | **76,00** | Mouser / DigiKey / LCSC | 1 jeu soudé sur PCB final + 1 jeu de secours / banc breadboard pour mise au point firmware IMU & gestion énergie |
| **5** | **Optique & éclairage haute intensité** : LED COB/SMD rouge haute visibilité (position + stop) + 4 LED vertes témoin de niveau batterie + drivers courant constant | Optique | 2 jeux | 16,00 | **32,00** | Mouser / Gotronic / RS | Visibilité nette en salle de jury et en extérieur ; 1 jeu monté sur porte basculante + 1 jeu de secours |
| **6** | **Tiroirs bi-batterie extractibles** : `2 ×` kits complets contenant chacun `2` cellules LiPo `803048` (`2 × 1 200 = 2 400 mAh`, `~8,9 Wh`) avec PCM + ruban Kapton ambre + intercalaire silicone `1,4 mm` + embase USB-C étanche IP65 + bouchon silicone | Énergie | 2 kits | 19,00 | **38,00** | NKON / AliExpress Pro / Gotronic | Démonstration réelle de la bascule auto Batterie A → B (`TPS2121`) et de l'extraction rapide pour charge hors vélo |
| **7** | **Connectique sans fil & visserie antivol** : pogo-pins dorés **axiaux** (flancs clignotants, cloison AXS/GPS, 3 pogo internes tiroir) + 4 pastilles dorées porte optique + vis inox **Torx antivol à téton** + clé dédiée + axes inox charnières + joints toriques/silicone IP65 | Mécatronique / Antivol | 1 lot | 34,00 | **34,00** | Mouser / Mill-Max / Quincaillerie inox | Prouver le coulissement « zéro cisaillement » des modules et le verrouillage maître unique par 1 vis Torx |
| **8** | **Module Clignotants & Télécommande guidon** : blocs ailettes/chevrons ambre G/D + LED ambre SMD + mini-MCU BLE/RF + boîtier télécommande guidon 2 boutons (utilisable avec gants) + pile CR2032 | Module Clignotants | 1 ens. | 32,00 | **32,00** | Gotronic / Mouser / Labo 3D | Démo en direct devant le jury : déclenchement sans fil au guidon + coupure automatique par gyroscope |
| **9** | **Module Traceur GPS Antivol & Alarme** : carte GNSS + LTE-M/NB-IoT (`SIM7080G` ou équivalent) + antenne céramique/FPC + **buzzer piézo 85 dB** + carte SIM/eSIM IoT de test | Module GPS / Antivol | 1 ens. | 46,00 | **46,00** | Waveshare / Mouser / 1NCE | Démonstration réelle d'alerte antivol (mouvement IMU → sirène 85 dB + remontée position) |
| **10** | **Pochette étanche prototype** : tissu **Cordura** déperlant semi-rigide (~0,5 L) + zip étanche double curseur + platine queue d'aronde clipsable + kit crevaison démo (chambre à air, 2 démonte-pneus) | Textile / Rangement | 1 ens. | 28,00 | **28,00** | Mercerie technique / Decathlon | Montrer le clipsage sous châssis sans masquer le feu et l'ouverture du zip sur place sans clé Torx |
| **11** | **Câbles IP67 de démonstration** : micro-câble auxiliaire dérailleur Di2/EPS Ø `2,5 mm` + fiche push-pull IP67 + bouchon captif silicone `base_bouchon_derailleur` + 2 clips élastomères tige carbone + câble USB-C coudé | Connectique / Câbles | 1 kit | 24,00 | **24,00** | Mouser / RS / Weipu | Illustrer concrètement le branchement auxiliaire Di2/EPS sans percer la tige de selle carbone |
| **12** | **Consommables atelier & frais de port** : pâte à braser, flux, câblage banc test, colle/silicone IP65, livraisons fournisseurs (Mouser / JLCPCB / DigiKey) | Consommables & Port | 1 forfait | 35,00 | **35,00** | Fournisseurs divers | Frais logistiques et petits consommables d'assemblage |
| — | **Sous-total hors imprévus** | | | | **538,00 €** | | Somme exacte des postes 1 à 12 |
| **13** | **Marge d'imprévus (15 % exact)** | Sécurité budget | 15 % | 538,00 | **80,70 €** | — | Remplacement composant grillé, ré-impression d'ajustement, frais de douane/port urgents |
| — | **TOTAL GÉNÉRAL PRÉVISIONNEL (TVAC)** | | | | **618,70 €** | | **Soit `511,32 € HTVA`** *(TVA 21 % Belgique)* — Prototype complet 5 modules + pièces de secours |

---

## 2. Synthèse par Catégorie & Scénario Optimisé « Labo HENALLUX »

| Catégorie | Postes inclus | Budget Standard TVAC (€) | Part du sous-total | Scénario Optimisé Labo HENALLUX (€) |
| :--- | :---: | :---: | :---: | :---: |
| **Mécanique, boîtier & collier CNC** | 1, 2 | 145,00 € | 27,0 % | 40,00 € *(matière 3D résine + alu usiné au labo)* |
| **Électronique, PCB & optique** | 3, 4, 5 | 156,00 € | 29,0 % | 156,00 € *(commandes externes inchangées)* |
| **Énergie, connectique axiale, antivol & câbles IP67** | 6, 7, 11 | 96,00 € | 17,8 % | 96,00 € *(commandes externes inchangées)* |
| **Modules optionnels (Clignotants, GPS 85 dB, Cordura)** | 8, 9, 10 | 106,00 € | 19,7 % | 106,00 € *(commandes externes inchangées)* |
| **Consommables & frais de port** | 12 | 35,00 € | 6,5 % | 35,00 € |
| **Sous-total hors imprévus** | **1 à 12** | **538,00 €** | **100,0 %** | **433,00 €** |
| **Imprévus (15 %)** | **13** | **80,70 €** | — | **64,95 €** |
| **TOTAL TVAC** | — | **618,70 €** | — | **497,95 €** |

> **Lecture pour la demande de financement / jury :** Le budget cible recommandé est de **618,70 € TVAC** (`511,32 € HTVA`), afin de ne pas dépendre de la disponibilité des machines CNC/SLS externes. Si le laboratoire de mécanique/électronique de HENALLUX met à disposition l'imprimante résine et la fraiseuse CNC (facturation matière seule), le besoin de trésorerie net descend à **497,95 € TVAC** (`411,53 € HTVA`).

---

## 3. Cohérence avec le Modèle Financier Série (`hypotheses-financieres.yaml`)

Il est essentiel de ne pas confondre devant le jury le **coût d'un prototype unitaire de finale** et le **coût variable industriel (BOM série)** modélisé dans [`hypotheses-financieres.yaml`](hypotheses-financieres.yaml) :

| Indicateur | Prototype Finale (1–2 unités) | Production Série (500–1 000 u.) | Facteur d'explication |
| :--- | :---: | :---: | :--- |
| **Coût unitaire Pack Complet Pro (5 modules)** | **~511 € HTVA** *(avec secours & 15 % imprévus)* | **43,00 € HTVA** (`18,00 €` Base seule) | Suppression des frais fixes d'outillage/setup unitaires, injection ABS/PC, PCBA automatisé, tarifs composants par 500–1 000 pcs |
| **Amortissement R&D / outillage / CE** | Inclus dans le budget prototype école | Inclus dans les **coûts fixes annuels (`24 000 €/an`)** | Point mort à **750 Pack Pro/an** en B2B vélocistes (`56 250 € HTVA`) ou **368 Pack Pro/an** en D2C (`42 170,69 € HTVA`) |

---

## 4. Rétroplanning Critique & Plan B de Démonstration (Gestion des Risques)

- **Chemin critique (J-6 à J-4 semaines avant la finale) :** validation du filtrage IMU `LSM6DSO` et du switch `TPS2121` sur cartes d'évaluation → routage PCB final (`49 × 33 mm`) → commande simultanée PCB (JLCPCB/AISLER), composants CMS (Mouser), module `SIM7080G` et pièces SLS/CNC (**compter 2 à 3 semaines de délai livraison + assemblage**).
- **Tests terrain préalables :** avant la finale, monter le prototype fonctionnel sur un vélo de test (notamment chez notre bêta-testeur volontaire **M. Christian Capelle**, [`E01-christian-capelle-velotaf.md`](../03-terrain-et-clients/interviews/E01-christian-capelle-velotaf.md)) pour valider l'absence de faux positifs sur pavés et l'ergonomie réelle des clignotants.
- **Plan B en salle de jury :**
  - Si la réception GNSS/LTE-M est atténuée à l'intérieur du bâtiment le jour de la finale, activer le **mode démo local BLE/Wi-Fi** déclenchant en direct le buzzer **85 dB** et la carte de localisation sur le poste de présentation.
  - Appuyer systématiquement la manipulation physique du boîtier (porte basculante, extraction tiroir bi-batterie, clipsage des modules) par la **maquette 3D interactive WebGL** ([`code/web/prototype-landing/index.html`](../../code/web/prototype-landing/index.html)) et les rendus éclatés Blender ([`code/3d/exports/`](../../code/3d/exports/)).
