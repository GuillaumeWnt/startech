# Trame — Pitch Intermédiaire d'Avancement (7 minutes · 10 %)

> **Document 100 % autonome :** Toutes les images et graphiques cités ci-dessous se trouvent directement dans [`visuels-slides/`](visuels-slides/).  
> **Documents associés du même dossier :**
> - Répartition des tâches, conducteur 12 slides & catalogue des 29 visuels : [`repartition-et-taches-pitch.md`](repartition-et-taches-pitch.md)
> - Débrief sans prérequis (produit, prix, formules des slides & protocoles terrain) : [`debrief-equipe-zero-prerequis.md`](debrief-equipe-zero-prerequis.md)
> - **Grille d'évaluation jury (`10 %`, note `/20`) :** *1. Clarté / structure de l'exposé* · *2. Utilité / fiabilité / qualité du projet* · *3. Défense orale (réponses chiffrées et étayées par le terrain)*.

---

## 1. Tableau de Minutage (7 min 00 chrono — 4 Blocs Continus)

> **Principe d'enchaînement fluide (`M2 → M1 → M3 → M4`) :** chaque membre parle en **un seul bloc continu** (zéro aller-retour haché). **Membre 1** porte le bloc produit, site web 3D, dimensionnement et prix déjà construits.

| Temps | Durée | Séquence | Objectif jury & visuels dans `visuels-slides/` | Orateur *(Bloc)* |
| :--- | :---: | :--- | :--- | :---: |
| `0:00 – 0:50` | 50 s | **1. Accroche & Problème terrain** | Douleur vécue (M. Christian Capelle + sondage FB `N = 17` [`02_sondage_v1_besoins.png`](visuels-slides/02_sondage_v1_besoins.png) + empilement ~210 €) & Raison d'Être | **Membre 2** *(1 min 40)* |
| `0:50 – 1:40` | 50 s | **2. Beachhead, VPC & 3 Bénéfices clés** | Segment *Beachhead* (Vélotafeurs/VAE), VPC & 3 bénéfices ([`03_vpc_et_3_benefices.png`](visuels-slides/03_vpc_et_3_benefices.png)) & transition vers la solution modulaire | **Membre 2** *(suite)* |
| `1:40 – 3:00` | 80 s | **3. Solution Modulaire (`49 €+`), Dimensionnement & Démo Site 3D** | Gamme progressive (`49 € → 139 €`), [`04_produit_eclate_ouvert.png`](visuels-slides/04_produit_eclate_ouvert.png), architecture interne (`2×803048`, `TPS2121`, `LSM6DSO`, Torx, pogo axiaux), **démo live WebGL 25 s** + preuve poids [`05_poids_cote_7pct.png`](visuels-slides/05_poids_cote_7pct.png) | **Membre 1** *(2 min 05)* |
| `3:00 – 3:45` | 45 s | **4. Stratégie de Prix (3 Méthodes & Chaîne de Valeur)** | Remontée [`06_chaine_valeur_qui_touche_quoi.png`](visuels-slides/06_chaine_valeur_qui_touche_quoi.png) (`139 € TTC → 74,67 € HTVA`, 35 % vélociste, 0 grossiste), 3 méthodes [`06_trois_methodes_prix.png`](visuels-slides/06_trois_methodes_prix.png) → **`75,00 € HTVA`**, BOM `43 €` | **Membre 1** *(suite)* |
| `3:45 – 5:15` | 90 s | **5. Concurrence, DMU & Pivots BMC (`v1 → v3`)** | Matrice 10 acteurs & DMU ([`07_matrice_concurrence_et_dmu.png`](visuels-slides/07_matrice_concurrence_et_dmu.png)), trajectoire des pivots [`08_frise_pivots_bmc_v1_v3.png`](visuels-slides/08_frise_pivots_bmc_v1_v3.png) + [`08_bmc_v3.png`](visuels-slides/08_bmc_v3.png) | **Membre 3** *(1 min 30)* |
| `5:15 – 6:10` | 55 s | **6. Unit Economics (`LTV > 3 × CAC`), Point Mort & Double Entonnoir** | Piège foreuse évité : **CAC `600 €` / LTV `4 410 €` (`7,35×`)**, PM `750 u.` ([`09_ltv_vs_cac_regle_3x.png`](visuels-slides/09_ltv_vs_cac_regle_3x.png), [`09_point_mort_seuil_rentabilite.png`](visuels-slides/09_point_mort_seuil_rentabilite.png)), GIF [`10_double_entonnoir.gif`](visuels-slides/10_double_entonnoir.gif) | **Membre 4** *(1 min 45)* |
| `6:10 – 7:00` | 50 s | **7. Budget Prototype Finale, Garde-fou « Produit Vitrine » & Plan Q2** | Budget **`618,70 € TVAC`** (`497,95 €` labo, [`11_budget_prototype_finale.png`](visuels-slides/11_budget_prototype_finale.png)), Clients Mystères `> 30 %` & 4 jalons Q2 ([`12_garde_fou_et_plan_q2.png`](visuels-slides/12_garde_fou_et_plan_q2.png)) | **Membre 4** *(suite)* |

---

## 2. Script Détaillé Séquence par Séquence

### Séquence 1 — Accroche & Problème Terrain (`0:00 – 0:50` · **Membre 2**)
- **Accroche chiffrée :** *« Aujourd'hui, un cycliste quotidien qui veut freiner en sécurité, signaler ses virages, emporter de quoi réparer une crevaison et protéger un vélo de 2 500 € contre le vol doit acheter 3 à 4 accessoires séparés, dépenser environ **210 € TTC**, gérer 3 chargeurs différents… et constater que sa sacoche de selle cache son feu arrière et fausse les accéléromètres ! »*
- **Preuves terrain initiales (Vague 1 & Sondage) :**
  - **Entretien face à face — Monsieur Christian Capelle** (professeur à HENALLUX Arlon, vélotafeur quotidien aller-retour école — non anonymisé avec son accord explicite) : confronté chaque jour au trafic, il s'est montré très enthousiaste pour le projet et s'est porté volontaire pour tester le prototype en conditions réelles.
  - **Sondage terrain sur un groupe Facebook (`N = 17` répondants, [`02_sondage_v1_besoins.png`](visuels-slides/02_sondage_v1_besoins.png)) :** public adulte régulier (**82 % roulent chaque semaine**, âge médian 45 ans), **67 % non équipés** d'un système équivalent, note d'intérêt moyenne de **7,47 / 10** (`15/17 ≥ 7/10`). Top besoins confirmés : **feu stop intelligent (71 %)**, **témoin de batterie (59 %)**, **clignotants guidon (59 %)**, **GPS antivol (35 %)**, **sacoche de rangement (29 %)**, **batterie dérailleur électrique (18 %)** — tout en assumant avec transparence le biais route (`88 %` route, `18 %` vélotaf) corrigé en Vague 2.
- **Raison d'Être (*BMC for Change*) :** *Rendre la pratique du vélo plus sûre, plus sereine et plus accessible au quotidien afin d'accélérer la transition vers la mobilité douce.*

### Séquence 2 — Beachhead, VPC & 3 Bénéfices Clés (`0:50 – 1:40` · **Membre 2**)
- **Cible prioritaire (*Beachhead*) :** les **vélotafeurs quotidiens & propriétaires de VAE (25–55 ans)**, complétés par les cyclistes route/gravel (`75 g` en Base) et la niche SRAM AXS / Shimano Di2 (`18 %`).
- **Les 3 bénéfices clés ([`03_vpc_et_3_benefices.png`](visuels-slides/03_vpc_et_3_benefices.png)) :**
  1. **Sécurité active lisible et zéro friction au quotidien :** feu stop automatique par IMU 6 axes `LSM6DSO` filtré des pavés sur collier rigide `6 cm` (zéro capteur sur les freins) + clignotants directionnels ambre écartés à coupure auto gyro (+ détection de chute).
  2. **Un seul système modulaire évolutif « À partir de 49 € TTC » :** remplace 3–4 accessoires séparés (~210 € TTC) par 1 châssis IP65 (queues d'aronde 60° + pogo-pins axiaux dorés), accessible dès `49 € TTC` (`75 g`) jusqu'au Pack Pro `139 € TTC` (~71 € économisés), avec tiroir bi-batterie extractible (`2 × 803048` / `2 400 mAh`) et 1 seule charge USB-C.
  3. **Sérénité antivol, autonomie maîtrisée et produit réparable :** verrouillage maître unique Torx antivol, traceur GPS LTE-M + alarme 85 dB (`+45 €` + `29 €/an`, 1re an. incluse), témoin 4 LED + bascule auto `TPS2121`, tiroir remplaçable anti-obsolescence + secours AXS/Di2/EPS.
- **Transition vers Membre 1 :** *« Pour concrétiser ces 3 bénéfices sans imposer un bloc lourd et cher à tout le monde, [Prénom Membre 1] va vous présenter notre gamme modulaire cycle'hop, son dimensionnement technique avec une démo 3D en direct, puis notre construction des prix. »*

### Séquence 3 — Solution Modulaire, Dimensionnement & Démo Site Web 3D (`1:40 – 3:00` · **Membre 1**)
- **Supports visuels :** [`01_produit_studio_3_4.png`](visuels-slides/01_produit_studio_3_4.png), [`04_produit_eclate_ouvert.png`](visuels-slides/04_produit_eclate_ouvert.png), [`05_produit_compact_ouvert.png`](visuels-slides/05_produit_compact_ouvert.png) + **démonstration live 25 s** du site scrollytelling 3D sur `http://127.0.0.1:8000/` *(plan B : [`04_secours_web_compact.jpg`](visuels-slides/04_secours_web_compact.jpg) et [`04_secours_web_eclate.jpg`](visuels-slides/04_secours_web_eclate.jpg))*.
- **Plateforme modulaire progressive (`cycle'hop`) :**
  - **Socle Base (`49 € TTC · 75 g · 24 h`) :** feu stop automatique IMU 6 axes, collier rigide alu CNC, témoin 4 LED vertes, tiroir bi-batterie USB-C IP65 (barrière psychologique sous 50 €).
  - **+ Clignotants & télécommande guidon (`+25 €` → `74 € · 110 g`)** : chevrons ambre écartés + extinction auto par gyroscope.
  - **+ Pochette Cordura 0,5 L étanche (`+20 €` → `94 € Pack Urbain · 180 g`)** : chambre à air/outils sous le châssis, zéro masquage optique.
  - **+ Dock batterie SRAM AXS (`+15 €` → `109 €`)** : recharge/secours mutuel DC-DC `+6 h` sous capot étanche IP65 (`+2,8 mm`).
  - **+ Module GPS Antivol GNSS/LTE-M + Alarme 85 dB (`+45 €` · `29 €/an` après 1re année incluse)** : sécurité anti-vol temps réel.
  - **⭐ Pack Complet Pro (Bundle 5 modules) : `139 € TTC`** au lieu de `154 €` à la carte (`-15 €` d'avantage bundle, **~71 € d'économie** vs ~210 € séparés).
- **Conception mécatronique avancée :**
  - **Architecture interne inversée (`64,7 × 44,9 × 49,8 mm`, cavité `~70 cm³`) :** PCB FR4 fixe au fond avant (collé au bras CNC `6 cm` pour maximiser la précision de l'**IMU `LSM6DSO`**) + **tiroir bi-batterie extractible `2 × 803048` (`2 400 mAh` / `~8,9 Wh`)** piloté par switch Power-Path **`TPS2121`** (bascule `< 10 µs` sans coupure) et rechargeable en USB-C sur vélo **ou** au bureau.
  - **Porte optique arrière basculante IP65 (`-105°`) :** alimentée sans fil par **4 pastilles dorées** (zéro nappe fragile) et fermée par **1 seule vis Torx antivol maître** verrouillant porte, tiroir batterie, clignotants, GPS et rail de pochette.
  - **Glissières queue d'aronde 60° + pogo-pins dorés AXIAUX (axe Y) :** compression frontale IP65 sans cisaillement + 4 caches affleurants en Base 49 €, et **port avant IP67 Shimano Di2 / EPS** par 2 clips externes sans jamais percer la tige carbone (4 protections CPL/UVLO `6,8 V` / `10,2 V`, [`05_produit_cables_connexion.png`](visuels-slides/05_produit_cables_connexion.png)).
- **Maquette 3D, WebGL & Preuve physique anti-objection poids ([`05_poids_cote_7pct.png`](visuels-slides/05_poids_cote_7pct.png)) :**
  - **7 modèles `.glb` Draco**, **12 rendus studio HD**, **site scrollytelling 3D Three.js** (configurateur temps réel + sondage V2 intégré) et **19 tests unitaires `pytest`**.
  - **Poids :** sur plat 10 km, le surpoids est imperceptible (`< 0,55 s`) ; en côte 7 % / 10 km, déclipser les modules en 5 s ramène le surcoût de `+11,25 s` (Pack chargé `395 g`) à **`+2,13 s`** (Sportif) / **`+1,19 s`** (Pro) en Base `75 g`, tout en divisant le couple en danseuse par **`5,3×`** (`0,97 N·m` vs `5,10 N·m`).

### Séquence 4 — Stratégie de Prix : Chaîne de Valeur & 3 Méthodes (`3:00 – 3:45` · **Membre 1**)
- **Piège de la chaîne de valeur évité ([`06_chaine_valeur_qui_touche_quoi.png`](visuels-slides/06_chaine_valeur_qui_touche_quoi.png)) :**
  - Sur le **Pack Complet Pro (`139,00 € TTC`)**, le prix HTVA (TVA 21 % BE) est **`114,88 € HTVA`**.
  - En canal principal **B2B2C Vélocistes sans grossiste** (marge détaillant `35 %` = `40,21 €`), le **prix producteur HTVA** est **`74,67 €`**. *(Avec un grossiste à `15 %` en plus, il chuterait à `63,47 €` — d'où le choix d'une vente directe aux vélocistes, [`06_comparaison_canaux.png`](visuels-slides/06_comparaison_canaux.png).)*
- **Croisement des 3 méthodes de fixation de prix ([`06_trois_methodes_prix.png`](visuels-slides/06_trois_methodes_prix.png), BOM série = `43,00 € HTVA`) :**
  1. **Coût + marge (`+75 %`) :** `43,00 × 1,75` = **`75,25 € HTVA`** ;
  2. **Remonter la chaîne (`139 € TTC`, vélociste `35 %`) :** **`74,67 € HTVA`** ;
  3. **Valeur perçue** (équivalent ~210 € TTC séparés) : **`82,00 € HTVA`** ;
  - **Prix producteur B2B retenu : `75,00 € HTVA`** (marge unitaire **`32,00 € HTVA`** à 75 €, soit `31,67 €` à 74,67 €).
- **Rentabilité progressive sur tout le catalogue ([`04_gamme_paliers_prix_marge.png`](visuels-slides/04_gamme_paliers_prix_marge.png)) :**
  - `Base (49 € TTC, BOM 18 €)` : marge brute **`22,50 €`** D2C (`55,6 %`) / **`8,32 €`** B2B (`31,6 %`) ;
  - `Core + Clignotants (74 €, BOM 24,50 €)` : **`36,66 €`** D2C / **`15,25 €`** B2B ;
  - `Pack Urbain (94 €, BOM 29 €)` : **`48,69 €`** D2C / **`21,50 €`** B2B ;
  - `Pack Complet Pro (139 €, BOM 43 €)` : **`71,88 €`** D2C (`62,6 %`) / **`31,67 €`** B2B (`42,4 %`).
- **Transition vers Membre 3 :** *« Pour vérifier que cette offre modulaire et ce positionnement tarifaire tiennent face au marché, [Prénom Membre 3] va vous présenter l'analyse concurrentielle et les pivots de notre BMC. »*

### Séquence 5 — Concurrence, DMU & Évolution du BMC (`3:45 – 5:15` · **Membre 3**)
- **Concurrence fragmentée (10 acteurs — [`07_matrice_concurrence_et_dmu.png`](visuels-slides/07_matrice_concurrence_et_dmu.png)) :**
  - *Feux stop simples* : Sigma Blaze (`30–45 €`), Magicshine Seemee (`45–75 €`) → pas de clignotants, rangement ni GPS.
  - *Clignotants* : Cosmo Ride (`60–70 €`), Lumos Firefly (`110–140 €`), Overade (`45–60 €`) → pas de sacoche ni antivol GPS autonome.
  - *Radars* : Garmin Varia / Wahoo Trackr (`135–199 €`) → référence route mais ni clignotants, ni rangement, ni antivol.
  - *Traceurs GPS* : Invoxia (`110–130 € + 30 €/an`), Knog Scout / AlterLock (`50–130 €`), PowUnity (`199 € + 40 €/an`) → aucun éclairage.
  - **Notre espace blanc :** seul écosystème modulaire **1 collier / 1 charge / 49 € → 139 €** combinant sécurité active, rangement sans masquage et protection antivol.
- **DMU (*Decision Making Unit*) :** en canal principal **B2B2C**, le **vélociste paie** le bon de commande et décide du référencement ; le **cycliste utilise** et influence le marché.
- **Trajectoire immuable du BMC ([`08_frise_pivots_bmc_v1_v3.png`](visuels-slides/08_frise_pivots_bmc_v1_v3.png) & [`08_bmc_v3.png`](visuels-slides/08_bmc_v3.png)) :**
  - **`BMC v1` (12 nov. 2026) :** premier jet centré sur *Proposition de valeur* et *Segments clients*, hypothèse initiale d'un bloc monobloc tout-en-un (~120–150 € estimés) avant pivot modulaire, ancré par l'entretien `E01` (M. Capelle).
  - **`BMC v2` (26 nov. 2026) :** intègre le sondage Facebook (`N = 17`), la veille sur 10 concurrents et l'étude physique du poids → **3 pivots majeurs** : plateforme modulaire progressive « À partir de 49 € TTC » (`cycle'hop`), collier rigide `6 cm` + tiroir bi-LiPo `2 × 803048` + vis Torx maître, et recentrage *Beachhead* Vélotaf/VAE assorti du **garde-fou coach « produit vitrine » / protocole « Clients Mystères »**.
  - **`BMC v3` (1er déc. 2026) :** consolidation financière complète (suppression du grossiste `15 %`, prix producteur `75,00 € HTVA`, marges des 4 paliers, `LTV/CAC = 7,35×` en B2B et `4,57×` en Plan B D2C, double entonnoir quantifié, point mort `750 u.` / `368 u.`, et budget prototype finale `618,70 € TVAC`).
- **Transition vers Membre 4 :** *« Ce BMC v3 chiffré nous amène directement à la viabilité financière, au budget de notre prototype de finale et à notre plan d'action terrain Q2 avec [Prénom Membre 4]. »*

### Séquence 6 — Unit Economics (`CAC/LTV`), Point Mort & Double Entonnoir (`5:15 – 6:10` · **Membre 4**)
- **Client direct, CAC, LTV (`> 3 × CAC`) & Point Mort (piège de la foreuse évité — [`09_ltv_vs_cac_regle_3x.png`](visuels-slides/09_ltv_vs_cac_regle_3x.png) & [`09_point_mort_seuil_rentabilite.png`](visuels-slides/09_point_mort_seuil_rentabilite.png)) :**
  - **Canal principal — B2B Vélociste (notre client direct !)** :
    - **CAC = `600,00 €`** (`9 000 €` salons/démarchage/kits démo ÷ `15` vélocistes acquis/an) ;
    - **LTV = `4 410,00 €`** (`[75 € × 18 boîtiers/an + 120 € réassort accessoires] × 3 ans`) ;
    - **Ratio `LTV / CAC = 7,35`** (**largement viable**, objectif `> 3,0`) ;
    - **Point mort** (`24 000 €` coûts fixes/an) : **`750 unités/an`** (CA seuil **`56 250 € HTVA`**, soit ~42 magasins ou montée en charge avec D2C ; `758 u.` au tarif exact `74,67 €`).
  - **Canal alternatif / Plan B — D2C e-commerce (client direct = cycliste) :**
    - **CAC = `35,00 €`** (`10 500 €` ÷ `300` clients), **LTV = `159,87 €`** (incluant abonnement GPS `29 €/an` adopté à ~50 %), **ratio `LTV / CAC = 4,57`** (`> 3,0`), **point mort = `368 unités/an`** (`42 170,69 € HTVA`, après `6,50 €` logistique unitaire).
- **Double Entonnoir (visuel [`10_double_entonnoir.gif`](visuels-slides/10_double_entonnoir.gif) · secours [`10_double_entonnoir_statique.png`](visuels-slides/10_double_entonnoir_statique.png)) :**
  - *Acquérir :* `180` vélocistes identifiés (BE/FR) → `55` démos → `28` tests boutique/devis → **`15` vélocistes acquis** (`8,3 %`) ;
  - *Fidéliser :* `15` acquis → **`12` en réassort régulier (`18 u./an`)** → **`9` vendant les modules/packs Pro (upsell + réassort AXS/GPS/pochettes)**.

### Séquence 7 — Budget Prototype Finale, Garde-fou « Produit Vitrine » & Plan Q2 (`6:10 – 7:00` · **Membre 4**)
- **Enveloppe chiffrée complète ([`11_budget_prototype_finale.png`](visuels-slides/11_budget_prototype_finale.png)) :** livrer en Q2 **1 prototype physique complet et 100 % démontrable des 5 modules** + jeu de pièces critiques de secours (12 postes) :
  - **Mécanique, boîtier SLS/résine (`2` lots) & collier alu CNC `6 cm` :** `145,00 €` (`27,0 %`) ;
  - **Électronique, PCB `49 × 33 mm`, CMS (`nRF52840/ESP32-C3`, `LSM6DSO`, `TPS2121`, CPL Di2) & optique (`2` jeux) :** `156,00 €` (`29,0 %`) ;
  - **Énergie (`2` kits tiroir `2 × 803048`), pogo-pins axiaux, vis Torx antivol & câbles IP67 :** `96,00 €` (`17,8 %`) ;
  - **Modules optionnels (Clignotants + téléc., GPS `SIM7080G` + buzzer `85 dB`, pochette Cordura) :** `106,00 €` (`19,7 %`) ;
  - **Consommables atelier & frais de port :** `35,00 €` (`6,5 %`).
  - **Totaux exacts :** **`538,00 €`** + **15 % imprévus (`80,70 €`)** = **`618,70 € TVAC`** (*`511,32 € HTVA`*), ou **`497,95 € TVAC`** (*`411,53 € HTVA`*) avec mutualisation **Labo HENALLUX**. **À ne pas confondre** avec la BOM série (`43,00 € HTVA` pour 500–1 000 u.). **Plan B salle :** mode démo local BLE/Wi-Fi + buzzer `85 dB` + site 3D.
- **Lucidité commerciale (Garde-fou « Produit Vitrine », [`12_garde_fou_et_plan_q2.png`](visuels-slides/12_garde_fou_et_plan_q2.png)) :**
  - **Parade 1 :** prix d'appel `49 €` + marge vélociste `35 %` (`40,21 € HTVA` / Pack Pro) + ventes additionnelles de modules.
  - **Parade 2 (terrain) :** campagne de **4 à 6 tests « Clients Mystères »** (protocole complet dans [`debrief-equipe-zero-prerequis.md`](debrief-equipe-zero-prerequis.md)). **Seuil Go / Pivot :** si redirection concurrent **> 30 %**, bascule prioritaire vers le **D2C en ligne (configurateur 3D)** et les **flottes/leasing vélo B2B** (Cyclis, o2o, Joule).
- **Feuille de route Q2 (4 actions immédiates) :**
  1. Réaliser la **Vague 2 d'entretiens face à face** (8–10 vélotafeurs/VAE) et la campagne **Clients Mystères** ;
  2. Mesurer le consentement à payer réel par palier via le **configurateur web 3D** ;
  3. Fabriquer le **prototype physique fonctionnel** et mener les tests route quotidiens avec **Monsieur Christian Capelle** ;
  4. Arbitrer les points ouverts techniques (antivol retrait tige de selle, protocole radio clignotants, réseau GPS).

---

## 3. Préparation Défense Orale — Questions Pièges du Jury & Réponses Chiffrées

| Question probable du jury | Répondant *(Appui)* | Réponse courte, honnête et chiffrée |
| :--- | :---: | :--- |
| **« Votre sondage n'a que 17 réponses, surtout des cyclistes route ! »** | **M2** *(M3)* | *« Exact, nous avons explicitement identifié ce biais d'échantillon (88 % route, 18 % vélotaf). C'est précisément pourquoi notre Vague 2 cible 8 à 10 vélotafeurs/VAE en face à face et utilise le configurateur 3D pour tester le prix réel par palier. »* |
| **« Et si un voleur enlève toute la tige de selle ? »** | **M1** *(M4)* | *« Point déjà identifié dans notre backlog sécurité : le boîtier est verrouillé sur la tige par vis Torx maître, et nous étudions un collier de serrage de cadre à même empreinte Torx et/ou un mini-câble d'ancrage au cadre, couplés à l'alerte IMU + alarme 85 dB immédiate. »* |
| **« Pourquoi un vélociste vendrait votre produit plutôt que Garmin ou Sigma ? »** | **M4** *(M3)* | *« Nous lui laissons 35 % de marge (`40,21 € HTVA` par Pack Pro) plus des ventes récurrentes de modules à la carte. Mais nous ne faisons pas confiance à sa parole seule : notre protocole Clients Mystères déclenche un pivot D2C/B2B si la redirection dépasse 30 %. »* |
| **« Est-ce que 225 g à 395 g ne vont pas rebuter les cyclistes sportifs ? »** | **M1** *(—)* | *« Nous avons modélisé la physique complète en Python : sur le plat, c'est `< 0,55 s` sur 10 km ; en col à 7 %, le cycliste déclipse ses modules en 5 s pour rouler avec la Base de `75 g` (`+1,19 s` pour un Pro, couple en danseuse divisé par `5,3×`). »* |
| **« Votre calcul LTV/CAC porte-t-il sur le bon client ? »** | **M4** *(M1)* | *« Oui, nous avons évité le piège de la foreuse : en B2B2C, notre client direct est le vélociste (`CAC 600 €`, `LTV 4 410 €`, ratio `7,35`). Nous avons aussi modélisé le D2C sur le cycliste (`CAC 35 €`, `LTV 159,87 €`, ratio `4,57`). Les deux dépassent `3×`. »* |

---

## 4. Contrôle de Conformité aux 3 Axes d'Évaluation HENALLUX

- **Clarté / structure de l'exposé :** 4 blocs oraux continus (`M2 → M1 → M3 → M4`, `7:00` exactes), 1 message clé par diapositive, supports visuels réels prêts dans `visuels-slides/` + démo WebGL 25 s.
- **Utilité / fiabilité / qualité du projet :** source financière unique vérifiée (`19` tests unitaires), modélisation physique exacte, transparence totale sur les limites actuelles (Vague 2 & Clients Mystères encore à mener, biais d'échantillon V1 assumé).
- **Défense orale :** chiffres maîtrisés au centime près, répondants désignés par thème sur les risques majeurs (vol tige de selle, produit vitrine, poids, concurrence, réglementation StVZO/CE/RED).
