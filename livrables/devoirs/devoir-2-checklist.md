# Checklist — Devoir 2 ([`devoir2.txt`](../../ressources/devoirs/devoir2.txt))

> **Statut global :** 🟡 **4 / 6 points complétés (`[x]`) · 2 points terrain à exécuter (`[ ]` : Vague 2 d'entretiens & campagne Clients Mystères).**

---

- [ ] **1. Entretiens face à face (Vague 2) :** rencontrer **2 nouvelles personnes par membre** en face à face (pas par email) + conserver les contacts dans `contacts-prives.local.csv`.
  - **Statut : ⏳ À FAIRE (non encore réalisé).**
  - **Objectif ciblé :** corriger le biais cyclisme route/loisir observé dans le sondage V1 (88 % route, 18 % vélotaf) en interrogeant **au moins 8 à 10 vélotafeurs quotidiens / propriétaires de VAE** en face à face avec le configurateur web 3D pour mesurer le consentement à payer réel par palier (`49 €`, `74 €`, `94 €`, `139 €`) et l'acceptation du poids.
  - **Fichiers de préparation :**
    - Guide d'entretien *Mom Test* / *SPIN* : [`guide-entretien-mom-test-spin.md`](../../projet/03-terrain-et-clients/guide-entretien-mom-test-spin.md)
    - Points à valider issus du sondage V1 : [`synthese-sondage-v1.md`](../../projet/03-terrain-et-clients/synthese-sondage-v1.md)

- [ ] **1bis. Test « Clients Mystères » en boutiques vélo (retour coach) :** envoyer des **copains complices** en magasin vélo et par téléphone pour vérifier si les vendeurs conseillent réellement notre concept ou s'ils l'utilisent comme simple « produit vitrine » avant de rediriger vers une marque concurrente.
  - **Statut : ⏳ À FAIRE (protocole prêt, campagne terrain pas encore exécutée).**
  - **Protocole prêt à lancer :** 4 à 6 visites physiques ou appels anonymes en 2 temps (demande ouverte puis test de redirection) avec grille de notation stricte (seuil **> 30 % de redirection concurrent** = alerte rouge → révision marge/démonstrateur ou pivot prioritaire vers la vente directe D2C et les flottes B2B).
  - **Fichiers de préparation :**
    - Protocole complet, scripts & modèle de fiche `CM01` : [`guide-entretien-mom-test-spin.md`](../../projet/03-terrain-et-clients/guide-entretien-mom-test-spin.md)
    - Analyse du risque distribution : [`matrice-concurrence.md`](../../projet/05-concurrence-et-marche/matrice-concurrence.md)

- [x] **2. Sondage marché via maquette IA / prétotype :** utiliser 1 à 3 méthodes de prétotypage et le configurateur modulaire (« À partir de 49 € » + modules à la carte) pour mesurer l'intérêt réel et la propension à payer.
  - **Réponse & résultats obtenus :**
    - **Double dispositif de prétotypage déployé :**
      1. **Sondage marché mené sur un groupe Facebook (`N = 17` répondants valides, collectés du 14 au 16 novembre 2026)**, dont le fichier brut anonymisé RGPD est archivé dans `ressources/` et analysé en détail dans `synthese-sondage-v1.md`.
      2. **Site web prétotype scrollytelling 3D (`cycle'hop`)** intégrant les vrais modèles Blender `.glb`, les rendus photoréalistes terrain, le configurateur modulaire temps réel (`49 € → 139 €`) et un module de sondage Vague 2 avec export RGPD `.local.csv`.
    - **Chiffres clés du sondage Facebook (`N = 17`) :**
      - **Profil :** âge moyen **45,4 ans** (médiane **45 ans**, 19–65 ans) ; **82 % roulent chaque semaine** (41 % plusieurs fois/sem., 41 % 1×/sem.) ; multi-équipement fréquent (**88 % route**, 47 % VTT, 24 % VAE, 18 % gravel) ; **67 % ne sont pas encore équipés** d'un système similaire (10 Non / 5 Oui / 2 sans réponse).
      - **Signal d'intérêt :** note moyenne **7,47 / 10** (médiane **7 / 10**), **15 répondants sur 17 attribuent ≥ 7 / 10**.
      - **Classement des fonctionnalités plébiscitées :**
        1. **Feu de freinage intelligent (feu stop) : 12 / 17 (71 %)** → cœur de valeur confirmé ;
        2. **Témoin de niveau de batterie : 10 / 17 (59 %)** ;
        3. **Clignotants directionnels + télécommande guidon : 10 / 17 (59 %)** ;
        4. **Puce GPS antivol : 6 / 17 (35 %)** ;
        5. **Sacoche de rangement : 5 / 17 (29 %)** ;
        6. **Alimentation via batterie de dérailleur électrique (SRAM AXS) : 3 / 17 (18 %)**.
      - **Verbatims structurants :** différence d'usage Route vs Vélotaf (*« très intéressants pour les vélos tafs, clignotants moins vitaux sur route »*), exigence de simplicité et d'autonomie, et nécessité de se démarquer de Garmin / Abus / Wahoo / BBB.
  - **Fichiers du projet :**
    - Site web prétotype 3D : [`code/web/prototype-landing/index.html`](../../code/web/prototype-landing/index.html) (guide : [`code/web/README.md`](../../code/web/README.md))
    - Résultats bruts anonymisés du sondage Facebook (`N = 17`) : [`Copie de Questionnaire sur un feu stop intelligent pour vélo(1-17).xlsx`](../../ressources/Copie%20de%20Questionnaire%20sur%20un%20feu%20stop%20intelligent%20pour%20vélo%281-17%29.xlsx)
    - Analyse & synthèse du sondage : [`synthese-sondage-v1.md`](../../projet/03-terrain-et-clients/synthese-sondage-v1.md)

- [x] **3. Concurrence :** préparer le tableau comparatif produit vs concurrents selon les fonctionnalités dans [`matrice-concurrence.md`](../../projet/05-concurrence-et-marche/matrice-concurrence.md).
  - **Réponse & synthèse concurrentielle :**
    - **10 références concurrentes analysées** sur 4 catégories (feux stop, clignotants, radars, traceurs GPS, sacoches de selle) :
      - *Feux stop simples :* **Sigma Blaze** (`30–45 €`, StVZO, 25 g), **Magicshine Seemee 200/300** (`45–75 €`, 200–300 lm + projection sol) → aucun clignotant, rangement ni GPS.
      - *Feux + clignotants :* **Cosmo Ride** (`60–70 €`), **Lumos Firefly** (`110–140 €` pack), **Overade Blinxi / OxiTurn** (`45–60 €`, casque) → pas de sacoche ni antivol GPS autonome.
      - *Radars haut de gamme :* **Garmin Varia RTL515 / Wahoo Trackr Radar** (`135–199 €`) → référence route détection véhicules, mais sans clignotants, rangement ni antivol.
      - *Traceurs antivol :* **Invoxia Bike Tracker** (`110–130 €` + `~30 €/an`), **Knog Scout / AlterLock** (`50–130 €`, alarme 85 dB), **PowUnity BikeTrax** (`~199 €` + `~40 €/an`) → aucun éclairage actif.
      - *Sacoches de selle :* **Topeak / Ortlieb / Decathlon** (`15–70 €`) → masquent souvent le feu arrière ou créent un ballottement qui fausse l'accéléromètre.
    - **Nos avantages différenciants :**
      1. **Seule plateforme modulaire unifiée** réunissant feu stop IMU, clignotants, sacoche rigide sans masquage optique, dock AXS / port Di2 et GPS 85 dB sur **1 seul collier rigide** et **1 charge USB-C**.
      2. **Avantage prix & encombrement :** un cycliste qui empile 3 accessoires séparés débourse **`~210 € TTC`** (avec 3 chargeurs/supports), contre **`49 € TTC`** pour démarrer chez nous et **`139 € TTC`** pour le Pack Complet Pro (**~71 € d'économie**).
  - **Fichiers du projet :**
    - Matrice concurrentielle, DMU & chaîne de valeur : [`matrice-concurrence.md`](../../projet/05-concurrence-et-marche/matrice-concurrence.md)
    - Comparatif technique & alternatives : [`choix-modules-prix-et-alternatives.md`](../../projet/01-ideation/choix-modules-prix-et-alternatives.md)

- [x] **4. Nouvelle version du BMC (`v2`) :** intégrer les retours coach/clients (modularité progressive + risque produit vitrine) dans `bmc-v2.md` (+ `journal-pivots.md`), **sans écraser `bmc-v1`**.
  - **Réponse & 3 pivots clés intégrés en `v2` (26 novembre 2026) :**
    - **Pivot 1 — Plateforme modulaire progressive « À partir de 49 € TTC » (`cycle'hop`) :** abandon du bloc tout-en-un imposé au profit du socle Base léger (`49 € TTC`, `75 g`) + 4 modules à la carte jusqu'au Pack Complet Pro groupé (`139 € TTC` vs `154 €` à la carte), validé par la divergence Route vs Vélotaf du sondage `N = 17` et la veille sur 10 concurrents (`~210 €` séparés).
    - **Pivot 2 — Architecture mécanique & énergie fiable :** passage au collier rigide alu court `6 cm` (Concept B : flexion `÷3`, inertie `÷9`), tiroir bi-batterie extractible `2 × 803048` (`2 400 mAh`, bascule `TPS2121`), glissières queue d'aronde 60° + pogo-pins axiaux dorés et verrouillage maître Torx antivol.
    - **Pivot 3 — Recentrage *Beachhead* & garde-fou « produit vitrine » :** priorisation des vélotafeurs/VAE, lancement du prétotype web 3D WebGL, et intégration du **protocole « Clients Mystères »** (alerte rouge si redirection concurrent **> 30 %**) suite au retour critique du coach Startech.
    - **Traçabilité immuable :** `bmc-v1.md` et `bmc-v1.drawio.svg` sont intégralement conservés ; chaque pivot est daté et justifié dans `journal-pivots.md`.
  - **Fichiers du projet :**
    - BMC for Change `v2` (Markdown) : [`bmc-v2.md`](../../projet/04-bmc-et-vpc/bmc/bmc-v2.md)
    - Schéma visuel éditable `v2` : [`bmc-v2.drawio.svg`](../../projet/04-bmc-et-vpc/bmc/bmc-v2.drawio.svg)
    - Journal des pivots : [`journal-pivots.md`](../../projet/04-bmc-et-vpc/journal-pivots.md)
    - Version précédente conservée intacte : [`bmc-v1.md`](../../projet/04-bmc-et-vpc/bmc/bmc-v1.md) & [`bmc-v1.drawio.svg`](../../projet/04-bmc-et-vpc/bmc/bmc-v1.drawio.svg)

- [x] **5. Avancement prototype :** documenter les premiers travaux techniques dans `code/` et `livrables/rapport-ecrit/04-approche-technique-prototype.md`.
  - **Réponse & livrables techniques réalisés :**
    - **Conception mécatronique interne complète (`mod_base` `64,7 × 44,9 × 49,8 mm`, cavité `~70 cm³`) :** architecture interne inversée avec PCB FR4 fixe avant (`LSM6DSO`, MCU BLE/RF, switch Power-Path `TPS2121`), tiroir bi-batterie extractible `2 × 803048` (`2 400 mAh` / `~8,9 Wh`, USB-C sur vélo ou bureau), porte optique arrière basculante IP65 (`-105°`, 4 pastilles dorées sans fil, verrouillage maître 1 vis Torx), glissières queue d'aronde 60° + 4 caches Base + pogo-pins axiaux sans cisaillement, dock SRAM AXS à capot IP65 et port avant Di2/EPS filtré CPL + UVLO.
    - **Maquette 3D Blender (`code/3d/`) :** **7 modèles `.glb` Draco** (`velo-stop-modele.glb` = `491,2 Ko`, 5 modules unitaires, `cables_demo.glb`), **12 rendus studio PNG HD** et **4 rendus photoréalistes terrain**.
    - **Site prétotype WebGL scrollytelling 3D (`code/web/prototype-landing/`) :** Three.js 60 FPS, 7 séquences animées, configurateur modulaire live (`49 € → 139 €`), tests LED interactifs (`STOP`, clignotants, kit pochette) et sondage Vague 2 intégré.
    - **Modélisation Python, physique & finance (`code/src/`, `code/notebooks/`, `code/tests/`, `code/animations/`) :** bibliothèque `startech_tools` (`finance.py`, `physique_velo.py`), **19 tests unitaires `pytest`**, **3 notebooks Jupyter exécutables** et animations GIF/HTML synchronisées sur `hypotheses-financieres.yaml`.
  - **Fichiers du projet :**
    - Chapitre 4 technique complet : [`04-approche-technique-prototype.md`](../rapport-ecrit/04-approche-technique-prototype.md)
    - Brief CAO & exports 3D Blender : [`code/3d/brief-blender.md`](../../code/3d/brief-blender.md) · [`code/3d/README.md`](../../code/3d/README.md)
    - Prétotype web scrollytelling 3D : [`code/web/prototype-landing/index.html`](../../code/web/prototype-landing/index.html) · [`code/web/README.md`](../../code/web/README.md)
    - Notebooks & étude physique poids : [`code/notebooks/README.md`](../../code/notebooks/README.md) · [`impact-poids-cycliste.md`](../../projet/01-ideation/impact-poids-cycliste.md)
    - Backlog & pistes d'amélioration : [`pistes-reflexion-et-ameliorations.md`](../../projet/07-pistes-amelioration/pistes-reflexion-et-ameliorations.md)
