# Checklist — Devoir 1 ([`devoir1.txt`](../../ressources/devoirs/devoir1.txt))

> **Statut global :** ✅ **4 / 4 points complétés** *(avec suivi continu des comptes-rendus terrain complémentaires de l'équipe).*

---

- [x] **1. Entretiens face à face (Vague 1) :** rencontrer **2 personnes par membre** en face à face (**pas par email !**) pour parler du domaine/problème **sans dévoiler la solution**.
  - **Réponse & état d'avancement :**
    - L'équipe a conduit ses premiers entretiens face à face en suivant la méthode *Mom Test* & *SPIN* (sans pitcher la solution au démarrage).
    - Nous avons notamment rencontré notre professeur **Monsieur Christian Capelle** (HENALLUX Arlon), qui **fait du vélo tous les jours pour venir à l'école et en repartir**. Il s'est montré **très enthousiaste pour le projet** et **a hâte de tester le dispositif** en conditions réelles dès qu'un prototype fonctionnel sera disponible. *(Avec son accord explicite, son compte-rendu n'est pas anonymisé ; ses coordonnées de recontact restent toutefois hors Git.)*
    - *Note de suivi équipe :* la consigne prévoyant **2 personnes par membre du groupe**, les comptes-rendus des autres entretiens face à face menés par les membres restent à consigner formellement dans `projet/03-terrain-et-clients/interviews/` (et les coordonnées de recontact dans `contacts-prives.local.csv`, exclu de Git par RGPD).
  - **Fichiers du projet :**
    - Compte-rendu d'entretien Vague 1 : [`E01-christian-capelle-velotaf.md`](../../projet/03-terrain-et-clients/interviews/E01-christian-capelle-velotaf.md)
    - Guide d'entretien *Mom Test* / *SPIN* & modèle de fiche : [`guide-entretien-mom-test-spin.md`](../../projet/03-terrain-et-clients/guide-entretien-mom-test-spin.md)

- [x] **2. 3 bénéfices & Proposition de valeur :** définir **3 bénéfices/avantages** concrets pour le marché et rédiger la proposition de valeur dans `projet/04-bmc-et-vpc/vpc/`.
  - **Réponse & synthèse :**
    - **Les 3 bénéfices clés définis pour le marché ([`vpc-v1.md`](../../projet/04-bmc-et-vpc/vpc/vpc-v1.md)) :**
      1. **Sécurité active lisible et zéro friction au quotidien :** signalement automatique du freinage via IMU 6 axes `LSM6DSO` filtrée des pavés sur collier rigide court (`6 cm`, zéro capteur ni fil sur les freins), complété en option par des clignotants directionnels ambre écartés à coupure automatique par gyroscope (+ détection de chute IMU).
      2. **Un seul système modulaire évolutif « À partir de 49 € TTC » (zéro empilement, zéro chargeur multiple) :** remplace 3 à 4 accessoires séparés (~210 € TTC) qui se masquent sous la selle par 1 unique châssis rigide IP65 à queues d'aronde 60° et pogo-pins axiaux dorés, accessible dès `49 € TTC` (`75 g`) jusqu'au Pack Complet Pro `139 € TTC` (**~71 € économisés**), avec tiroir bi-batterie extractible `2 × 803048` (`2 400 mAh`) rechargeable par 1 seul port USB-C (sur vélo ou au bureau).
      3. **Sérénité antivol, autonomie maîtrisée et produit réparable :** verrouillage maître unique par vis Torx antivol à téton, module traceur GPS (GNSS + LTE-M + alarme 85 dB) à `+45 € TTC` (`29 €/an`, 1re année incluse), témoin 4 LED + bascule automatique bi-batterie `TPS2121` (`< 10 µs`), et conception éco-réparable (tiroir batterie remplaçable + secours mutuel SRAM AXS / Di2 / EPS).
    - Le **Value Proposition Canvas (VPC)** complet (Cercle *Jobs / Pains / Gains* ↔ Carré *Produits & Services / Pain Relievers / Gain Creators* + matrice de fit + 3 hypothèses Vague 2) est formalisé dans `vpc-v1.md` et adossé à l'étude technologique.
  - **Fichiers du projet :**
    - Value Proposition Canvas (`v1`) & 3 bénéfices : [`vpc-v1.md`](../../projet/04-bmc-et-vpc/vpc/vpc-v1.md)
    - Évaluation d'idée & filtre Désirable / Faisable / Viable : [`grille-evaluation-idees.md`](../../projet/01-ideation/grille-evaluation-idees.md)
    - Étude technologique & choix d'architecture : [`etude-technologie-et-produit.md`](../../projet/01-ideation/etude-technologie-et-produit.md)
    - Justification des modules et prix : [`choix-modules-prix-et-alternatives.md`](../../projet/01-ideation/choix-modules-prix-et-alternatives.md)

- [x] **3. Segmentation du marché :** formuler les hypothèses (qui sont les clients potentiels, besoins, Pains & Gains) et vérifier leur impact sur la proposition de valeur.
  - **Réponse & synthèse :**
    - L'analyse croisée de l'entretien `E01` (M. Capelle), du sondage Facebook (`N = 17`) et de la veille concurrentielle a permis de structurer **4 segments / personas détaillés** avec leurs *Jobs, Pains, Gains* et rôles DMU ([`personas-v1.md`](../../projet/03-terrain-et-clients/personas-v1.md)) :
      1. **Persona 1 — Segment *Beachhead* (P1) — Vélotafeurs quotidiens & propriétaires de VAE (« Thomas », 38 ans · ancrage terrain M. Christian Capelle) :** circulation quotidienne en trafic dense/pénombre, vélos à forte valeur (`1 500–4 500 €` → crainte du vol), cible **Pack Urbain (`94 €`)** et **Pack Complet Pro (`139 €` + GPS `29 €/an`)**.
      2. **Persona 2 — Segment Secondaire (P2) — Cyclistes Route & Gravel sportifs réguliers (« Laurent », 46 ans · `88 %` route dans le sondage V1) :** attente forte sur le feu stop, sensibilité au poids (`75 g` en Base `49 €`) et à l'esthétique épurée, multi-équipement fréquent (collier 2e vélo).
      3. **Persona 3 — Segment Niche Premium (P3) — Cyclistes équipés SRAM AXS / Shimano Di2 / Campagnolo EPS (« Sophie », 42 ans · `18 %` V1) :** recherche d'une intégration propre et sécurisée (dock AXS `+15 €` / `+6 h` secours ou port IP67 Di2/EPS protégé CPL/UVLO sans percer la tige carbone).
      4. **Persona 4 — Client direct B2B2C — Vélocistes & magasins cycle indépendants (« Marc », 49 ans) :** client qui signe les commandes de stock, exige `35 %` de marge brute, un produit simple à vendre au comptoir et des ventes additionnelles récurrentes.
    - **Impact direct sur la proposition de valeur :** les nouvelles informations terrain ont **profondément transformé** l'hypothèse initiale (bloc monobloc unique à ~120–150 €) selon **5 évolutions structurantes** : (1) pivot vers la plateforme modulaire dès `49 € TTC`, (2) témoin 4 LED + tiroir bi-batterie extractible `2 × 803048`, (3) passage au collier rigide alu court `6 cm` (Concept B, flexion `÷3`, inertie `÷9`), (4) chaîne antivol maître par clé Torx unique + alarme 85 dB, (5) garantie marge 35 % + protocole « Clients Mystères » contre le risque « produit vitrine ».
  - **Fichiers du projet :**
    - Segmentation & Personas (`v1`) : [`personas-v1.md`](../../projet/03-terrain-et-clients/personas-v1.md)
    - Synthèse du sondage terrain (`N = 17`) : [`synthese-sondage-v1.md`](../../projet/03-terrain-et-clients/synthese-sondage-v1.md)
    - DMU, Beachhead & concurrence : [`matrice-concurrence.md`](../../projet/05-concurrence-et-marche/matrice-concurrence.md)
    - Alignement VPC : [`vpc-v1.md`](../../projet/04-bmc-et-vpc/vpc/vpc-v1.md)

- [x] **4. Premier jet BMC (`v1`) :** compléter *Proposition de valeur* et *Segments de clients* dans `projet/04-bmc-et-vpc/bmc/bmc-v1.md` (+ `bmc-v1.drawio.svg`).
  - **Réponse & synthèse :**
    - La version fondatrice **`bmc-v1.md` (12 novembre 2026)** et son schéma **`bmc-v1.drawio.svg`** formalisent le premier jet du *BMC for Change* (VentureLab) centré sur la **Proposition de valeur** (concept initial tout-en-un monobloc estimé à `120–150 € TTC` avec identification explicite du risque « couteau suisse ») et les **Segments de clients** (vélotafeurs/VAE ancrés par `E01` M. Capelle + cyclistes route/gravel), complétés par la *Raison d'Être* mobilité douce, le triple positionnement et les hypothèses initiales des 7 autres cases.
    - Conformément à la règle d'immuabilité du cours Startech (`devoir3.txt`), `bmc-v1.md` et `bmc-v1.drawio.svg` sont **conservés intacts** pour documenter l'historique d'évolution vers `v2` et `v3`.
  - **Fichiers du projet :**
    - BMC for Change `v1` (Markdown) : [`bmc-v1.md`](../../projet/04-bmc-et-vpc/bmc/bmc-v1.md)
    - Schéma visuel éditable `v1` : [`bmc-v1.drawio.svg`](../../projet/04-bmc-et-vpc/bmc/bmc-v1.drawio.svg)
    - Journal des pivots (`v1 → v2 → v3`) : [`journal-pivots.md`](../../projet/04-bmc-et-vpc/journal-pivots.md)
