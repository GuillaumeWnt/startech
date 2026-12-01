# Checklist — Devoir 3 ([`devoir3.txt`](../../ressources/devoirs/devoir3.txt))

> **Statut global :** ✅ **6 / 6 points complétés.**  
> **Source de vérité financière unique :** tous les montants ci-dessous sont calculés par [`code/src/startech_tools/finance.py`](../../code/src/startech_tools/finance.py) à partir de [`projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml`](../../projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml) (TVA Belgique `21 %`, validé par `uv run pytest`).

---

- [x] **1. Fixation du prix (3 façons & paliers modulaires) :** croiser *Coût + marge*, *Remonter la chaîne* et *Valeur perçue* sur le catalogue modulaire (« À partir de 49 € » → Pack Pro 139 € TTC).
  - **Croisement des 3 méthodes (Séance 5 Startech — référence Pack Complet Pro `139,00 € TTC`, BOM `43,00 € HTVA`) :**
    1. **Méthode 1 — Coût + marge cible (`+75 %`) :** `43,00 € × (1 + 0,75)` = **`75,25 € HTVA`** (prix plancher producteur).
    2. **Méthode 2 — Remonter la chaîne de valeur (canal B2B2C Vélociste `35 %` sans grossiste) :**
       - Prix public TTC : **`139,00 €`** → Prix public HTVA (`÷ 1,21`) : **`114,88 €`** ;
       - Marge brute vélociste (`35 %` du PV HTVA) : **`40,21 €`** ;
       - **Prix producteur HTVA issu de la chaîne :** **`74,67 € HTVA`** *(avec un grossiste `15 %` en plus, il chuterait à `63,47 € HTVA`, ce qui justifie la distribution directe aux magasins cycle)*.
    3. **Méthode 3 — Valeur perçue :** acheter séparément feu stop + clignotants (`~65 €`), sacoche (`~35 €`) et traceur GPS (`~110 €`) coûte **`~210 € TTC`** → ramené en prix producteur HTVA : **`82,00 € HTVA`**.
    - **Synthèse & décision :** fourchette `[74,67 € – 82,00 € HTVA]` (moyenne indicative **`77,31 € HTVA`**) → **prix producteur B2B retenu : `75,00 € HTVA`** (`139,00 € TTC` public conseillé).
  - **Grille tarifaire & rentabilité du catalogue modulaire progressif (alignée sur `finance.py`) :**

| Palier modulaire | Prix public TTC | Prix public HTVA | BOM HTVA | Prix prod. B2B *(vélociste 35 %)* | Marge brute B2B *(HTVA / %)* | Marge brute D2C *(HTVA / %)* | Poids vide / Autonomie |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1. Base *(Feu stop seul)*** | **49,00 €** | 40,50 € | 18,00 € | 26,32 € | **8,32 €** *(31,6 %)* | **22,50 €** *(55,6 %)* | 75 g · 24 h |
| **2. Core + Clignotants** | **74,00 €** | 61,16 € | 24,50 € | 39,75 € | **15,25 €** *(38,4 %)* | **36,66 €** *(59,9 %)* | 110 g · 22 h |
| **3. Pack Urbain *(+Pochette)*** | **94,00 €** | 77,69 € | 29,00 € | 50,50 € | **21,50 €** *(42,6 %)* | **48,69 €** *(62,7 %)* | 180 g · 22 h |
| **4. Urbain + Dock AXS** | **109,00 €** | 90,08 € | 31,50 € | 58,55 € | **27,05 €** *(46,2 %)* | **58,58 €** *(65,0 %)* | 200 g · 28 h |
| **5. ⭐ Pack Complet Pro *(Bundle)*** | **139,00 €** *(vs 154 € carte, -15 €)* | 114,88 € | **43,00 €** | **74,67 €** | **31,67 €** *(42,4 %)* | **71,88 €** *(62,6 %)* | 225 g · 24 h *(+29 €/an GPS an 2+)* |

  - **Fichiers du projet :**
    - Hypothèses financières YAML : [`hypotheses-financieres.yaml`](../../projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml)
    - Notebook modèle financier pas à pas : [`01-modele-financier-startech.ipynb`](../../code/notebooks/01-modele-financier-startech.ipynb)
    - Justifications modules & alternatives : [`choix-modules-prix-et-alternatives.md`](../../projet/01-ideation/choix-modules-prix-et-alternatives.md)
    - Fonctions de calcul Python : [`finance.py`](../../code/src/startech_tools/finance.py)

- [x] **2. Double entonnoir & garde-fou « produit vitrine » :** détailler acquisition du premier client, déclenchement d'achat, fidélisation (durée de vie, ventes croisées) et audit « clients mystères ».
  - **Entonnoir 1 — Acquérir (trouver les premiers clients directs = vélocistes BE/FR) :**
    - `180` vélocistes ciblés → `55` rendez-vous / démos comptoir (`30,6 %`) → `28` tests boutique / devis (`50,9 %`) → **`15` vélocistes partenaires acquis / an** (taux de conversion global **`8,3 %`** ; budget marketing/ventes = `9 000 €` → `CAC = 600,00 €`).
    - *Moyens d'acquisition :* démarchage terrain local (province de Luxembourg / Wallonie / Bruxelles), salons vélo, présentoir démonstrateur comptoir 30 secondes (clic modulaire + démo feu stop), et site web scrollytelling 3D générant de la demande tirée (*pull*).
  - **Stratégie de déclenchement d'achat :**
    - **Côté cycliste :** prix d'appel psychologique sous 50 € (**`49 € TTC`**), économie immédiate de **`~71 €`** sur le Pack Pro (`139 €` vs `~210 €` séparés), 1re année d'abonnement GPS incluse, preuve physique chiffrée sur le poids (`+1,19 s` en Base `75 g`).
    - **Côté vélociste :** marge brute attractive de **`35 %`** (`40,21 € HTVA` par Pack Pro vendu) + kit démo clé en main + zéro complexité de montage sur freins.
  - **Entonnoir 2 — Fidéliser (durée de vie `3 ans` & ventes croisées) :**
    - `15` vélocistes acquis → **`12` en réassort régulier** (`18` boîtiers/magasin/an, soit `1,5/mois`, durée de vie moyenne **`3 ans`**) → **`9` vendant activement les ventes croisées / upsell**.
    - **Ventes croisées (*cross-sell / upsell*) :** modules à la carte ajoutés ultérieurement par le cycliste (`+Clignotants 25 €`, `+Pochette 20 €`, `+Dock AXS 15 €`, `+GPS 45 €`), colliers supplémentaires pour 2e vélo (88 % multi-équipés dans le sondage V1), pièces/tiroirs batterie de rechange (`120 € HTVA/an` de réassort accessoires par magasin), et **abonnement GPS récurrent (`29 €/an` TTC dès l'année 2)**.
  - **Garde-fou « Produit Vitrine » (audit Clients Mystères) :**
    - Protocole opérationnel de 4 à 6 tests anonymes (visites physiques + téléphone par copains complices) vérifiant que le vendeur défend activement le produit. **Règle de décision :** si taux de redirection vers un concurrent **> 30 %**, révision immédiate des incitants/démonstrateur ou bascule prioritaire vers le **canal direct D2C** (site configurateur 3D) et les **flottes/leasing vélo B2B** (Cyclis, o2o, Joule).
  - **Fichiers du projet :**
    - Protocole Clients Mystères & garde-fou : [`guide-entretien-mom-test-spin.md`](../../projet/03-terrain-et-clients/guide-entretien-mom-test-spin.md)
    - Paramètres double entonnoir : [`hypotheses-financieres.yaml`](../../projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml)
    - Animation GIF du double entonnoir : [`demo_double_entonnoir.gif`](../../code/animations/exports/demo_double_entonnoir.gif) · [`02-animations-et-visualisations.ipynb`](../../code/notebooks/02-animations-et-visualisations.ipynb)
    - DMU & plan B distribution : [`matrice-concurrence.md`](../../projet/05-concurrence-et-marche/matrice-concurrence.md)

- [x] **3. Flux de revenus & coûts :** calculer prix producteur HTVA, rentabilité par palier modulaire, CAC (client direct), LTV (`> 3 × CAC`) et point mort via `uv run pytest`.
  - **Structure des coûts (source unique `hypotheses-financieres.yaml`) :**
    - **Coût variable unitaire Pack Pro (BOM petite/moyenne série 500–1 000 u.) = `43,00 € HTVA`** : PCB + MCU BLE + IMU + driver LED (`6,50 €`), LED + optique (`3,50 €`), batterie + BMS + USB-C (`4,20 €`), télécommande guidon (`3,00 €`), module GNSS + LTE-M + antenne + eSIM (`11,50 €`), boîtier IP65 + collier + inserts (`5,80 €`), pochette textile (`4,00 €`), assemblage/QC/packaging (`4,50 €`).
    - **Coûts fixes annuels (phase lancement Belgique) = `24 000,00 € HTVA/an`** (amortissement outillage & certification CE/RED, serveur/app, assurances, R&D).
  - **Comparatif des indicateurs clés (Canal Principal B2B Vélociste vs Scénario Alternatif D2C) :**

| Indicateur financier | Canal Principal — B2B Vélociste *(client direct = magasin)* | Scénario Alternatif — D2C e-commerce *(client direct = cycliste)* |
| :--- | :---: | :---: |
| **Prix producteur HTVA (Pack Pro)** | **`75,00 €`** *(chaîne exacte : `74,67 €`)* | **`114,88 €`** *(139 € TTC ÷ 1,21)* |
| **Coût variable unitaire HTVA** | `43,00 €` *(BOM)* | `49,50 €` *(BOM `43,00 €` + logistique `6,50 €`)* |
| **Marge sur coût variable (MCV)** | **`32,00 €`** *(chaîne exacte : `31,67 €`)* | **`65,38 €`** |
| **Dépenses marketing & ventes / an** | `9 000,00 €` (`15` magasins acquis) | `10 500,00 €` (`300` cyclistes acquis) |
| **CAC (Coût d'Acquisition Client)** | **`600,00 €`** / vélociste | **`35,00 €`** / cycliste |
| **LTV (Life Time Value sur 3 ans)** | **`4 410,00 €`** *(18 u./an × 75 € + 120 € réassort × 3 ans)* | **`159,87 €`** *(~1 u. + 15 €/an récurrent GPS × 3 ans)* |
| **Ratio `LTV / CAC` (cible `> 3,0`)** | ✅ **`7,35`** *(largement viable)* | ✅ **`4,57`** *(viable)* |
| **Point mort (coûts fixes `24 000 €`)** | **`750 unités`** / **`56 250,00 € HTVA`** *(`758 u.` à `74,67 €`)* | **`368 unités`** / **`42 170,69 € HTVA`** |

  - **Vérification automatisée :** tous les calculs financiers et physiques sont vérifiés par **`19` tests unitaires** (`11` dans `test_finance.py`, `8` dans `test_physique_velo.py`) exécutés via `uv run pytest`.
  - **Fichiers du projet :**
    - Hypothèses YAML : [`hypotheses-financieres.yaml`](../../projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml)
    - Modèle financier Python & tests : [`finance.py`](../../code/src/startech_tools/finance.py) · [`test_finance.py`](../../code/tests/test_finance.py)
    - Notebook financier complet : [`01-modele-financier-startech.ipynb`](../../code/notebooks/01-modele-financier-startech.ipynb)
    - Sensibilité interactive LTV/CAC : [`sensibilite_ltv_interactive.html`](../../code/animations/exports/sensibilite_ltv_interactive.html)

- [x] **4. Budget prototype finale :** compléter [`budget-prototype-finale.md`](../../projet/06-finance-et-entonnoirs/budget-prototype-finale.md).
  - **Réponse & synthèse chiffrée du budget (1 prototype physique complet 5 modules + jeu de pièces critiques de secours, 12 postes + 15 % imprévus) :**

| Catégorie | Postes inclus | Budget Standard TVAC (€) | Part sous-total | Variante Labo HENALLUX TVAC (€) |
| :--- | :---: | :---: | :---: | :---: |
| **Mécanique, boîtier SLS/résine (`2` lots) & collier alu CNC `6 cm`** | 1, 2 | `145,00 €` | `27,0 %` | `40,00 €` *(matière interne)* |
| **Électronique, PCB `49 × 33 mm`, CMS (`LSM6DSO`, `TPS2121`, CPL) & optique** | 3, 4, 5 | `156,00 €` | `29,0 %` | `156,00 €` |
| **Énergie (`2` kits tiroir `2 × 803048`), pogo-pins axiaux, vis Torx & câbles IP67** | 6, 7, 11 | `96,00 €` | `17,8 %` | `96,00 €` |
| **Modules optionnels (Clignotants + téléc., GPS `SIM7080G` + 85 dB, Cordura)** | 8, 9, 10 | `106,00 €` | `19,7 %` | `106,00 €` |
| **Consommables atelier & frais de port** | 12 | `35,00 €` | `6,5 %` | `35,00 €` |
| **Sous-total hors imprévus** | **1 à 12** | **`538,00 €`** | **`100,0 %`** | **`433,00 €`** |
| **Marge d'imprévus (15 % exact)** | **13** | **`80,70 €`** | — | **`64,95 €`** |
| **TOTAL GÉNÉRAL PRÉVISIONNEL** | — | **`618,70 € TVAC`** *(`511,32 € HTVA`)* | — | **`497,95 € TVAC`** *(`411,53 € HTVA`)* |

  - **Mise en perspective jury :** ce coût unitaire de prototype (`~511 € HTVA` avec rechanges et 15 % d'imprévus) est distinct de la **BOM industrielle petite série (`43,00 € HTVA` pour 500–1 000 u.)** ; le document inclut également le rétroplanning critique (J-6 à J-4 semaines) et le **Plan B de démo en salle** (mode local BLE/Wi-Fi + buzzer 85 dB + configurateur 3D si GPS atténué en intérieur).
  - **Fichiers du projet :**
    - Budget détaillé du prototype de finale : [`budget-prototype-finale.md`](../../projet/06-finance-et-entonnoirs/budget-prototype-finale.md)
    - Architecture technique du prototype : [`04-approche-technique-prototype.md`](../rapport-ecrit/04-approche-technique-prototype.md)

- [x] **5. Présentation orale d'avancement (7 min) :** finaliser [`trame-7min.md`](../presentations/pitch-intermediaire-7min/trame-7min.md).
  - **Réponse & structure retenue :**
    - Trame orale complète et minutée en **7 séquences (`0:00 → 7:00` exactes)** couvrant : (1) Accroche & problème terrain (M. Christian Capelle + sondage Facebook `N = 17`), (2) Proposition de valeur (3 bénéfices VPC) & gamme modulaire `49 € → 139 €`, (3) Avancée prototype (architecture interne inversée, 3D Blender, démo live site WebGL, preuve physique poids), (4) Concurrence & évolution `BMC v1 → v2 → v3`, (5) Modèle financier complet (`75 €` HTVA, `LTV/CAC = 7,35`, point mort `750 u.`, double entonnoir), (6) Budget prototype finale (`618,70 € TVAC` / `497,95 € TVAC` labo), (7) Garde-fou « produit vitrine » (Clients Mystères) & feuille de route Q2.
    - Inclut un tableau de préparation à la **défense orale** (5 questions pièges probables du jury avec réponses chiffrées) et un contrôle de conformité aux 3 axes de la grille officielle HENALLUX.
  - **Fichiers du projet :**
    - Trame orale minutée 7 min : [`trame-7min.md`](../presentations/pitch-intermediaire-7min/trame-7min.md)
    - Grille officielle d'évaluation orale : [`Evaluation Orale Projet Startech.pdf`](../../ressources/evaluation/Evaluation%20Orale%20Projet%20Startech.pdf)

- [x] **6. Nouvelle version du BMC (`v3`) :** créer `bmc-v3.md` et `bmc-v3.drawio.svg` en **conservant `v1` et `v2`**.
  - **Réponse & évolutions consolidées en `v3` (1er décembre 2026) :**
    - Intégration complète de la **couche économique et financière validée** dans le *BMC for Change* : suppression du maillon grossiste (`15 %`), grille modulaire `49 € → 139 €` (vs `154 €` à la carte), croisement des 3 méthodes de prix (`75,25 €` / `74,67 €` / `82,00 €` → **`75,00 € HTVA`**), flux de revenus mixtes (matériel B2B/D2C + réassort accessoires `120 €/an/magasin` + abonnement GPS `29 €/an`), structure de coûts (`BOM 43,00 €`, fixes `24 000 €/an`, budget prototype finale **`618,70 € TVAC`**), double entonnoir (`LTV/CAC = 7,35×` B2B / `4,57×` Plan B D2C, point mort `750 u.` / `368 u.`) et plan B distribution si test Clients Mystères > 30 % de redirection.
    - **Historique immuable strictement respecté :** `bmc-v1` (12 nov.), `bmc-v2` (26 nov.) et `bmc-v3` (1er déc.), chacun en `.md` et `.drawio.svg`, coexistent intégralement dans `projet/04-bmc-et-vpc/bmc/` et sont tracés dans `journal-pivots.md`.
  - **Fichiers du projet :**
    - BMC for Change `v3` (Markdown & schéma) : [`bmc-v3.md`](../../projet/04-bmc-et-vpc/bmc/bmc-v3.md) · [`bmc-v3.drawio.svg`](../../projet/04-bmc-et-vpc/bmc/bmc-v3.drawio.svg)
    - Journal complet des pivots (`v1 → v2 → v3`) : [`journal-pivots.md`](../../projet/04-bmc-et-vpc/journal-pivots.md)
    - Versions antérieures conservées : [`bmc-v1.md`](../../projet/04-bmc-et-vpc/bmc/bmc-v1.md) · [`bmc-v1.drawio.svg`](../../projet/04-bmc-et-vpc/bmc/bmc-v1.drawio.svg) · [`bmc-v2.md`](../../projet/04-bmc-et-vpc/bmc/bmc-v2.md) · [`bmc-v2.drawio.svg`](../../projet/04-bmc-et-vpc/bmc/bmc-v2.drawio.svg)
