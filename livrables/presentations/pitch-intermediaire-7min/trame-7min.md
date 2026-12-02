# Trame — Pitch Intermédiaire d'Avancement (7 minutes · 10 %)

> **Exigence officielle :** [`devoir3.txt`](../../../ressources/devoirs/devoir3.txt) point 5 — présenter l'état d'avancement du projet en **7 minutes chrono** devant le jury Startech (HENALLUX Arlon, UE `TEM1002-NTEA_IA`).  
> **Grille d'évaluation orale ([`Evaluation Orale Projet Startech.pdf`](../../../ressources/evaluation/Evaluation%20Orale%20Projet%20Startech.pdf)) :** *1. Clarté / structure de l'exposé* · *2. Utilité / fiabilité / qualité du projet* · *3. Défense orale (réponses chiffrées et étayées par le terrain)*.  
> **Documents équipe liés :**
> - Répartition complète des tâches & conducteur des 12 slides : [`repartition-et-taches-pitch.md`](repartition-et-taches-pitch.md)
> - Débrief autonome pour les membres n'ayant pas ouvert le dépôt : [`debrief-equipe-zero-prerequis.md`](debrief-equipe-zero-prerequis.md)

---

## 1. Tableau de Minutage (7 min 00 chrono — 4 Blocs Continus)

> **Principe d'enchaînement fluide (`M2 → M1 → M3 → M4`) :** chaque membre parle en **un seul bloc continu** (zéro aller-retour haché). **Membre 1** porte le bloc produit, site web 3D, dimensionnement et prix déjà construits dans le dépôt.

| Temps | Durée | Séquence | Objectif jury & visuels à projeter | Orateur *(Bloc)* |
| :--- | :---: | :--- | :--- | :---: |
| `0:00 – 0:50` | 50 s | **1. Accroche & Problème terrain** | Ancrer la douleur vécue (retour M. Christian Capelle + sondage Facebook `N = 17` + constat empilement ~210 €) & Raison d'Être | **Membre 2** *(1 min 40)* |
| `0:50 – 1:40` | 50 s | **2. Beachhead, VPC & 3 Bénéfices clés** | Segment *Beachhead* (Vélotafeurs/VAE, Persona Thomas), 3 bénéfices vérifiables ([`vpc-v1.md`](../../../projet/04-bmc-et-vpc/vpc/vpc-v1.md)) & transition vers la solution modulaire | **Membre 2** *(suite)* |
| `1:40 – 3:00` | 80 s | **3. Solution Modulaire (`49 €+`), Dimensionnement & Démo Site 3D** | Gamme progressive (`49 € → 139 €`), photo [`velo-stop-studio-3-4.png`](../../../code/3d/exports/velo-stop-studio-3-4.png), architecture interne inversée (`2 × 803048`, `TPS2121`, `LSM6DSO`, Torx maître, pogo-pins axiaux), **démo live site WebGL (25 s)** + preuve physique poids | **Membre 1** *(2 min 05)* |
| `3:00 – 3:45` | 45 s | **4. Stratégie de Prix (3 Méthodes & Chaîne de Valeur)** | Remontée `139 € TTC → 74,67 € HTVA` (marge vélociste `35 %`, sans grossiste), croisement des 3 méthodes → **`75,00 € HTVA`**, BOM `43 €` & rentabilité des 4 paliers | **Membre 1** *(suite)* |
| `3:45 – 5:15` | 90 s | **5. Concurrence, DMU & Pivots BMC (`v1 → v3`)** | Matrice concurrence (10 acteurs / espace blanc), DMU B2B2C vs D2C, trajectoire immuable des pivots `BMC v1 → v2 → v3` ([`bmc-v3.drawio.svg`](../../../projet/04-bmc-et-vpc/bmc/bmc-v3.drawio.svg)) | **Membre 3** *(1 min 30)* |
| `5:15 – 6:10` | 55 s | **6. Unit Economics (`LTV > 3 × CAC`), Point Mort & Double Entonnoir** | Client direct = vélociste (piège foreuse évité) : **CAC `600 €` / LTV `4 410 €` (`7,35×`)**, point mort `750 u.` (Plan B D2C `4,57×` / `368 u.`), GIF [`demo_double_entonnoir.gif`](../../../code/animations/exports/demo_double_entonnoir.gif) | **Membre 4** *(1 min 45)* |
| `6:10 – 7:00` | 50 s | **7. Budget Prototype Finale, Garde-fou « Produit Vitrine » & Plan Q2** | Enveloppe **`618,70 € TVAC`** (`497,95 €` labo, ≠ `43 €` série) + Plan B salle, protocole « Clients Mystères » (`> 30 %` = bascule D2C/flottes), Vague 2 & tests M. Capelle | **Membre 4** *(suite)* |

---

## 2. Script Détaillé Séquence par Séquence

### Séquence 1 — Accroche & Problème Terrain (`0:00 – 0:50` · **Membre 2**)
- **Accroche chiffrée :** *« Aujourd'hui, un cycliste quotidien qui veut freiner en sécurité, signaler ses virages, emporter de quoi réparer une crevaison et protéger un vélo de 2 500 € contre le vol doit acheter 3 à 4 accessoires séparés, dépenser environ **210 € TTC**, gérer 3 chargeurs différents… et constater que sa sacoche de selle cache son feu arrière et fausse les accéléromètres ! »*
- **Preuves terrain initiales (GOTB Vague 1 & Sondage) :**
  - **Entretien face à face — Monsieur Christian Capelle** (professeur à HENALLUX, vélotafeur quotidien aller-retour école — non anonymisé avec son accord explicite, [`E01-christian-capelle-velotaf.md`](../../../projet/03-terrain-et-clients/interviews/E01-christian-capelle-velotaf.md)) : confronté chaque jour au trafic, il s'est montré très enthousiaste pour le projet et s'est porté volontaire pour tester le prototype en conditions réelles.
  - **Sondage terrain sur un groupe Facebook (`N = 17` répondants, [`synthese-sondage-v1.md`](../../../projet/03-terrain-et-clients/synthese-sondage-v1.md)) :** public adulte régulier (**82 % roulent chaque semaine**, âge médian 45 ans), **67 % non équipés** d'un système équivalent, note d'intérêt moyenne de **7,47 / 10** (`15/17 ≥ 7/10`). Top besoins confirmés : **feu stop intelligent (71 %)**, **témoin de batterie (59 %)**, **clignotants guidon (59 %)**, **GPS antivol (35 %)**, **sacoche de rangement (29 %)**, **batterie dérailleur électrique (18 %)** — tout en assumant avec transparence le biais route (`88 %` route, `18 %` vélotaf) corrigé en Vague 2.
- **Raison d'Être (*BMC for Change*) :** *Rendre la pratique du vélo plus sûre, plus sereine et plus accessible au quotidien afin d'accélérer la transition vers la mobilité douce.*

### Séquence 2 — Beachhead, VPC & 3 Bénéfices Clés (`0:50 – 1:40` · **Membre 2**)
- **Cible prioritaire (*Beachhead* — [`personas-v1.md`](../../../projet/03-terrain-et-clients/personas-v1.md)) :** les **vélotafeurs quotidiens & propriétaires de VAE (25–55 ans)**, complétés par les cyclistes route/gravel (`75 g` en Base) et la niche SRAM AXS / Shimano Di2 (`18 %`).
- **Les 3 bénéfices clés ([`vpc-v1.md`](../../../projet/04-bmc-et-vpc/vpc/vpc-v1.md)) :**
  1. **Sécurité active lisible et zéro friction au quotidien :** feu stop automatique par IMU 6 axes `LSM6DSO` filtré des pavés sur collier rigide `6 cm` (zéro capteur sur les freins) + clignotants directionnels ambre écartés à coupure auto gyro (+ détection de chute).
  2. **Un seul système modulaire évolutif « À partir de 49 € TTC » :** remplace 3–4 accessoires séparés (~210 € TTC) par 1 châssis IP65 (queues d'aronde 60° + pogo-pins axiaux dorés), accessible dès `49 € TTC` (`75 g`) jusqu'au Pack Pro `139 € TTC` (~71 € économisés), avec tiroir bi-batterie extractible (`2 × 803048` / `2 400 mAh`) et 1 seule charge USB-C.
  3. **Sérénité antivol, autonomie maîtrisée et produit réparable :** verrouillage maître unique Torx antivol, traceur GPS LTE-M + alarme 85 dB (`+45 €` + `29 €/an`, 1re an. incluse), témoin 4 LED + bascule auto `TPS2121`, tiroir remplaçable anti-obsolescence + secours AXS/Di2/EPS.
- **Transition vers Membre 1 :** *« Pour concrétiser ces 3 bénéfices sans imposer un bloc lourd et cher à tout le monde, [Prénom Membre 1] va vous présenter notre gamme modulaire SIGNAL R1, son dimensionnement technique avec une démo 3D en direct, puis notre construction des prix. »*

### Séquence 3 — Solution Modulaire, Dimensionnement & Démo Site Web 3D (`1:40 – 3:00` · **Membre 1**)
- **Supports visuels :** [`velo-stop-studio-3-4.png`](../../../code/3d/exports/velo-stop-studio-3-4.png), [`velo-stop-eclate-ouvert.png`](../../../code/3d/exports/velo-stop-eclate-ouvert.png) + **démonstration live 25 s** du site scrollytelling 3D ([`index.html`](../../../code/web/prototype-landing/index.html) sur `http://127.0.0.1:8000/`).
- **Plateforme modulaire progressive (`SIGNAL R1`) :**
  - **Socle Base (`49 € TTC · 75 g · 24 h`) :** feu stop automatique IMU 6 axes, collier rigide alu CNC, témoin 4 LED vertes, tiroir bi-batterie USB-C IP65 (barrière psychologique sous 50 €).
  - **+ Clignotants & télécommande guidon (`+25 €` → `74 € · 110 g`)** : chevrons ambre écartés + extinction auto par gyroscope.
  - **+ Pochette Cordura 0,5 L étanche (`+20 €` → `94 € Pack Urbain · 180 g`)** : chambre à air/outils sous le châssis, zéro masquage optique.
  - **+ Dock batterie SRAM AXS (`+15 €` → `109 €`)** : recharge/secours mutuel DC-DC `+6 h` sous capot étanche IP65 (`+2,8 mm`).
  - **+ Module GPS Antivol GNSS/LTE-M + Alarme 85 dB (`+45 €` · `29 €/an` après 1re année incluse)** : sécurité anti-vol temps réel.
  - **⭐ Pack Complet Pro (Bundle 5 modules) : `139 € TTC`** au lieu de `154 €` à la carte (`-15 €` d'avantage bundle, **~71 € d'économie** vs ~210 € séparés).
- **Conception mécatronique avancée ([`04-approche-technique-prototype.md`](../../rapport-ecrit/04-approche-technique-prototype.md)) :**
  - **Architecture interne inversée (`64,7 × 44,9 × 49,8 mm`, cavité `~70 cm³`) :** PCB FR4 fixe au fond avant (collé au bras CNC `6 cm` pour maximiser la précision de l'**IMU `LSM6DSO`**) + **tiroir bi-batterie extractible `2 × 803048` (`2 400 mAh` / `~8,9 Wh`)** piloté par switch Power-Path **`TPS2121`** (bascule `< 10 µs` sans coupure) et rechargeable en USB-C sur vélo **ou** au bureau.
  - **Porte optique arrière basculante IP65 (`-105°`) :** alimentée sans fil par **4 pastilles dorées** (zéro nappe fragile) et fermée par **1 seule vis Torx antivol maître** verrouillant porte, tiroir batterie, clignotants, GPS et rail de pochette.
  - **Glissières queue d'aronde 60° + pogo-pins dorés AXIAUX (axe Y) :** compression frontale IP65 sans cisaillement + 4 caches affleurants en Base 49 €, et **port avant IP67 Shimano Di2 / EPS** par 2 clips externes sans jamais percer la tige carbone (4 protections CPL/UVLO `6,8 V` / `10,2 V`).
- **Maquette 3D, WebGL & Preuve physique anti-objection poids ([`impact-poids-cycliste.md`](../../../projet/01-ideation/impact-poids-cycliste.md)) :**
  - **7 modèles `.glb` Draco**, **12 rendus studio HD**, **site scrollytelling 3D Three.js** (configurateur temps réel + sondage V2 intégré) et **19 tests unitaires `pytest`**.
  - **Poids :** sur plat 10 km, le surpoids est imperceptible (`< 0,55 s`) ; en côte 7 % / 10 km, déclipser les modules en 5 s ramène le surcoût de `+11,25 s` (Pack chargé `395 g`) à **`+2,13 s`** (Sportif) / **`+1,19 s`** (Pro) en Base `75 g`, tout en divisant le couple en danseuse par **`5,3×`** (`0,97 N·m` vs `5,10 N·m`).

### Séquence 4 — Stratégie de Prix : Chaîne de Valeur & 3 Méthodes (`3:00 – 3:45` · **Membre 1**)
> Tous les chiffres sont calculés automatiquement depuis [`hypotheses-financieres.yaml`](../../../projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml) via `startech_tools.finance` ([`01-modele-financier-startech.ipynb`](../../../code/notebooks/01-modele-financier-startech.ipynb)).

- **Piège de la chaîne de valeur évité (Prix public ≠ Prix producteur) :**
  - Sur le **Pack Complet Pro (`139,00 € TTC`)**, le prix HTVA (TVA 21 % BE) est **`114,88 € HTVA`**.
  - En canal principal **B2B2C Vélocistes sans grossiste** (marge détaillant `35 %` = `40,21 €`), le **prix producteur HTVA** est **`74,67 €`**. *(Avec un grossiste à `15 %` en plus, il chuterait à `63,47 €` — d'où le choix d'une vente directe aux vélocistes.)*
- **Croisement des 3 méthodes de fixation de prix (Pack Pro, BOM série = `43,00 € HTVA`) :**
  1. **Coût + marge (`+75 %`) :** `43,00 × 1,75` = **`75,25 € HTVA`** ;
  2. **Remonter la chaîne (`139 € TTC`, vélociste `35 %`) :** **`74,67 € HTVA`** ;
  3. **Valeur perçue** (équivalent ~210 € TTC séparés) : **`82,00 € HTVA`** ;
  - **Prix producteur B2B retenu : `75,00 € HTVA`** (marge unitaire **`32,00 € HTVA`** à 75 €, soit `31,67 €` à 74,67 €).
- **Rentabilité progressive sur tout le catalogue modulaire :**
  - `Base (49 € TTC, BOM 18 €)` : marge brute **`22,50 €`** D2C (`55,6 %`) / **`8,32 €`** B2B (`31,6 %`) ;
  - `Core + Clignotants (74 €, BOM 24,50 €)` : **`36,66 €`** D2C / **`15,25 €`** B2B ;
  - `Pack Urbain (94 €, BOM 29 €)` : **`48,69 €`** D2C / **`21,50 €`** B2B ;
  - `Pack Complet Pro (139 €, BOM 43 €)` : **`71,88 €`** D2C (`62,6 %`) / **`31,67 €`** B2B (`42,4 %`).
- **Transition vers Membre 3 :** *« Pour vérifier que cette offre modulaire et ce positionnement tarifaire tiennent face au marché, [Prénom Membre 3] va vous présenter l'analyse concurrentielle et les pivots de notre BMC. »*

### Séquence 5 — Concurrence, DMU & Évolution du BMC (`3:45 – 5:15` · **Membre 3**)
- **Concurrence fragmentée (10 acteurs — [`matrice-concurrence.md`](../../../projet/05-concurrence-et-marche/matrice-concurrence.md)) :**
  - *Feux stop simples* : Sigma Blaze (`30–45 €`), Magicshine Seemee (`45–75 €`) → pas de clignotants, rangement ni GPS.
  - *Clignotants* : Cosmo Ride (`60–70 €`), Lumos Firefly (`110–140 €`) → pas de sacoche ni antivol GPS autonome.
  - *Radars* : Garmin Varia / Wahoo Trackr (`135–199 €`) → référence route mais ni clignotants, ni rangement, ni antivol.
  - *Traceurs GPS* : Invoxia (`110–130 € + 30 €/an`), Knog Scout / AlterLock (`50–130 €`), PowUnity (`199 € + 40 €/an`) → aucun éclairage.
  - **Notre espace blanc :** seul écosystème modulaire **1 collier / 1 charge / 49 € → 139 €** combinant sécurité active, rangement sans masquage et protection antivol.
- **DMU (*Decision Making Unit*) :** en canal principal **B2B2C**, le **vélociste paie** le bon de commande et décide du référencement ; le **cycliste utilise** et influence le marché.
- **Trajectoire immuable du BMC ([`journal-pivots.md`](../../../projet/04-bmc-et-vpc/journal-pivots.md)) :**
  - **`BMC v1` (12 nov. 2026 — [`bmc-v1.md`](../../../projet/04-bmc-et-vpc/bmc/bmc-v1.md)) :** premier jet centré sur *Proposition de valeur* et *Segments clients*, hypothèse initiale d'un bloc monobloc tout-en-un (~120–150 € estimés) avant pivot modulaire, ancré par l'entretien `E01` (M. Capelle).
  - **`BMC v2` (26 nov. 2026 — [`bmc-v2.md`](../../../projet/04-bmc-et-vpc/bmc/bmc-v2.md)) :** intègre le sondage Facebook (`N = 17`), la veille sur 10 concurrents et l'étude physique du poids → **3 pivots majeurs** : plateforme modulaire progressive « À partir de 49 € TTC » (`SIGNAL R1`), collier rigide `6 cm` + tiroir bi-LiPo `2 × 803048` + vis Torx maître, et recentrage *Beachhead* Vélotaf/VAE assorti du **garde-fou coach « produit vitrine » / protocole « Clients Mystères »**.
  - **`BMC v3` (1er déc. 2026 — [`bmc-v3.md`](../../../projet/04-bmc-et-vpc/bmc/bmc-v3.md) + [`bmc-v3.drawio.svg`](../../../projet/04-bmc-et-vpc/bmc/bmc-v3.drawio.svg)) :** consolidation financière complète (suppression du grossiste `15 %`, prix producteur `75,00 € HTVA`, marges des 4 paliers, `LTV/CAC = 7,35×` en B2B et `4,57×` en Plan B D2C, double entonnoir quantifié, point mort `750 u.` / `368 u.`, et budget prototype finale `618,70 € TVAC`).
- **Transition vers Membre 4 :** *« Ce BMC v3 chiffré nous amène directement à la viabilité financière, au budget de notre prototype de finale et à notre plan d'action terrain Q2 avec [Prénom Membre 4]. »*

### Séquence 6 — Unit Economics (`CAC/LTV`), Point Mort & Double Entonnoir (`5:15 – 6:10` · **Membre 4**)
- **Client direct, CAC, LTV (`> 3 × CAC`) & Point Mort (piège de la foreuse évité) :**
  - **Canal principal — B2B Vélociste (notre client direct !)** :
    - **CAC = `600,00 €`** (`9 000 €` salons/démarchage/kits démo ÷ `15` vélocistes acquis/an) ;
    - **LTV = `4 410,00 €`** (`[75 € × 18 boîtiers/an + 120 € réassort accessoires] × 3 ans`) ;
    - **Ratio `LTV / CAC = 7,35`** (**largement viable**, objectif `> 3,0`) ;
    - **Point mort** (`24 000 €` coûts fixes/an) : **`750 unités/an`** (CA seuil **`56 250 € HTVA`**, soit ~42 magasins ou montée en charge avec D2C ; `758 u.` au tarif exact `74,67 €`).
  - **Canal alternatif / Plan B — D2C e-commerce (client direct = cycliste) :**
    - **CAC = `35,00 €`** (`10 500 €` ÷ `300` clients), **LTV = `159,87 €`** (incluant abonnement GPS `29 €/an` adopté à ~50 %), **ratio `LTV / CAC = 4,57`** (`> 3,0`), **point mort = `368 unités/an`** (`42 170,69 € HTVA`, après `6,50 €` logistique unitaire).
- **Double Entonnoir (visuel [`demo_double_entonnoir.gif`](../../../code/animations/exports/demo_double_entonnoir.gif)) :**
  - *Acquérir :* `180` vélocistes identifiés (BE/FR) → `55` démos → `28` tests boutique/devis → **`15` vélocistes acquis** (`8,3 %`) ;
  - *Fidéliser :* `15` acquis → **`12` en réassort régulier (`18 u./an`)** → **`9` vendant les modules/packs Pro (upsell + réassort AXS/GPS/pochettes)**.

### Séquence 7 — Budget Prototype Finale, Garde-fou « Produit Vitrine » & Plan Q2 (`6:10 – 7:00` · **Membre 4**)
- **Enveloppe chiffrée complète ([`budget-prototype-finale.md`](../../../projet/06-finance-et-entonnoirs/budget-prototype-finale.md)) :** livrer en Q2 **1 prototype physique complet et 100 % démontrable des 5 modules** + jeu de pièces critiques de secours (12 postes) :
  - **Mécanique, boîtier SLS/résine (`2` lots) & collier alu CNC `6 cm` :** `145,00 €` (`27,0 %`) ;
  - **Électronique, PCB `49 × 33 mm`, CMS (`nRF52840/ESP32-C3`, `LSM6DSO`, `TPS2121`, CPL Di2) & optique (`2` jeux) :** `156,00 €` (`29,0 %`) ;
  - **Énergie (`2` kits tiroir `2 × 803048`), pogo-pins axiaux, vis Torx antivol & câbles IP67 :** `96,00 €` (`17,8 %`) ;
  - **Modules optionnels (Clignotants + téléc., GPS `SIM7080G` + buzzer `85 dB`, pochette Cordura) :** `106,00 €` (`19,7 %`) ;
  - **Consommables atelier & frais de port :** `35,00 €` (`6,5 %`).
  - **Totaux exacts :** **`538,00 €`** + **15 % imprévus (`80,70 €`)** = **`618,70 € TVAC`** (*`511,32 € HTVA`*), ou **`497,95 € TVAC`** (*`411,53 € HTVA`*) avec mutualisation **Labo HENALLUX** (impression résine + CNC internes). **À ne pas confondre** avec la BOM série (`43,00 € HTVA` pour 500–1 000 u.). **Plan B salle :** mode démo local BLE/Wi-Fi + buzzer `85 dB` + site 3D.
- **Lucidité commerciale (Garde-fou « Produit Vitrine », retour coach Startech) :**
  - **Parade 1 :** prix d'appel `49 €` + marge vélociste `35 %` (`40,21 € HTVA` / Pack Pro) + ventes additionnelles de modules.
  - **Parade 2 (terrain) :** campagne de **4 à 6 tests « Clients Mystères »** (copains complices en boutique et par téléphone, protocole dans [`guide-entretien-mom-test-spin.md`](../../../projet/03-terrain-et-clients/guide-entretien-mom-test-spin.md)). **Seuil Go / Pivot :** si redirection concurrent **> 30 %**, bascule prioritaire vers le **D2C en ligne (configurateur 3D)** et les **flottes/leasing vélo B2B** (Cyclis, o2o, Joule).
- **Feuille de route Q2 (4 actions immédiates) :**
  1. Réaliser la **Vague 2 d'entretiens face à face** (8–10 vélotafeurs/VAE) et la campagne **Clients Mystères** (statut *À faire* dans le Devoir 2) ;
  2. Mesurer le consentement à payer réel par palier via le **configurateur web 3D** ;
  3. Fabriquer le **prototype physique fonctionnel** et mener les tests route quotidiens avec **Monsieur Christian Capelle** ;
  4. Arbitrer les points ouverts du backlog technique ([`pistes-reflexion-et-ameliorations.md`](../../../projet/07-pistes-amelioration/pistes-reflexion-et-ameliorations.md)).

---

## 3. Préparation Défense Orale — Questions Pièges du Jury & Réponses Chiffrées

| Question probable du jury | Répondant *(Appui)* | Réponse courte, honnête et chiffrée |
| :--- | :---: | :--- |
| **« Votre sondage n'a que 17 réponses, surtout des cyclistes route ! »** | **M2** *(M3)* | *« Exact, nous avons explicitement identifié ce biais d'échantillon (88 % route, 18 % vélotaf). C'est précisément pourquoi notre Vague 2 cible 8 à 10 vélotafeurs/VAE en face à face et utilise le configurateur 3D pour tester le prix réel par palier. »* |
| **« Et si un voleur enlève toute la tige de selle ? »** | **M1** *(M4)* | *« Point identifié dans notre backlog sécurité (`07-pistes-amelioration/`) : le boîtier est verrouillé sur la tige par vis Torx maître, et nous étudions un collier de serrage de cadre à même empreinte Torx et/ou un mini-câble d'ancrage au cadre, couplés à l'alerte IMU + alarme 85 dB immédiate. »* |
| **« Pourquoi un vélociste vendrait votre produit plutôt que Garmin ou Sigma ? »** | **M4** *(M3)* | *« Nous lui laissons 35 % de marge (`40,21 € HTVA` par Pack Pro) plus des ventes récurrentes de modules à la carte. Mais nous ne faisons pas confiance à sa parole seule : notre protocole Clients Mystères déclenche un pivot D2C/B2B si la redirection dépasse 30 %. »* |
| **« Est-ce que 225 g à 395 g ne vont pas rebuter les cyclistes sportifs ? »** | **M1** *(—)* | *« Nous avons modélisé la physique complète en Python : sur le plat, c'est `< 0,55 s` sur 10 km ; en col à 7 %, le cycliste déclipse ses modules en 5 s pour rouler avec la Base de `75 g` (`+1,19 s` pour un Pro, couple en danseuse divisé par `5,3×`). »* |
| **« Votre calcul LTV/CAC porte-t-il sur le bon client ? »** | **M4** *(M1)* | *« Oui, nous avons évité le piège de la foreuse : en B2B2C, notre client direct est le vélociste (`CAC 600 €`, `LTV 4 410 €`, ratio `7,35`). Nous avons aussi modélisé le D2C sur le cycliste (`CAC 35 €`, `LTV 159,87 €`, ratio `4,57`). Les deux dépassent `3×`. »* |

---

## 4. Contrôle de Conformité aux 3 Axes d'Évaluation HENALLUX

- **Clarté / structure de l'exposé :** 4 blocs oraux continus (`M2 → M1 → M3 → M4`, `7:00` exactes), 1 message clé par diapositive, supports visuels réels (rendus 3D HD, démo WebGL 25 s, GIF double entonnoir).
- **Utilité / fiabilité / qualité du projet :** source financière unique testée (`19` tests `pytest`), modélisation physique exacte, transparence totale sur les limites actuelles (Vague 2 & Clients Mystères encore à mener, biais d'échantillon V1 assumé).
- **Défense orale :** chiffres maîtrisés au centime près, répondants désignés par thème sur les risques majeurs (vol tige de selle, produit vitrine, poids, concurrence, réglementation StVZO/CE/RED).
