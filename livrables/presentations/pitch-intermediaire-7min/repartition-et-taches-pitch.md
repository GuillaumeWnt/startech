# Liste Complète des Tâches & Répartition Équipe (4 Membres) — Pitch Intermédiaire (7 min · 10 %)

> **Objectif :** Préparer de A à Z la présentation orale d'avancement (**7 min 00 chrono**, **10 %** de la note UE `TEM1002-NTEA_IA`, non remédiable en 2e session).  
> **Document compagnon pour vos coéquipiers :** [`debrief-equipe-zero-prerequis.md`](debrief-equipe-zero-prerequis.md) (explique tout le projet, les prix, les caractéristiques techniques et les formules des slides à quelqu'un qui n'a jamais ouvert ce dépôt).  
> **Trame orale complète :** [`trame-7min.md`](trame-7min.md) · **Grille jury officielle :** [`Evaluation Orale Projet Startech.pdf`](../../../ressources/evaluation/Evaluation%20Orale%20Projet%20Startech.pdf).

---

## 1. Principe de Répartition Équitable (4 Membres)

> **Acquis de départ pris en compte :** **Membre 1** a déjà conçu et codé l'intégralité du **site internet prétotype 3D WebGL**, du **dimensionnement produit** (architecture mécanique/électronique, 3D Blender, étude physique du poids) et de la **modélisation des prix / finance** (`hypotheses-financieres.yaml` + Python).  
> Pour équilibrer la charge totale du groupe, **Membre 1 se concentre uniquement sur la mise en place de ses propres supports et de la démo live**, tandis que **Membres 2, 3 et 4 prennent en charge la construction des autres slides, la mise en forme du deck, les compléments terrain/équipe et la régie de répétition**.

### Vue synthétique des 4 pôles (4 blocs oraux continus = 7 min 00 exactes)

| Membre | Pôle attribué | Temps de parole | Slides | Ce qui est déjà fait vs ce qu'il reste à faire |
| :--- | :--- | :---: | :---: | :--- |
| **Membre 2** | **Problème, Terrain Vague 1, VPC & Identité** | **`0:00 – 1:40`** *(1 min 40 s · 100 s)* | **1 à 3** | **À faire :** gabarit master du diaporama, slides 1–3, complétion noms/emails/nom-logo (`equipe-et-identite.md`), collecte des fiches d'entretiens V1 manquantes des membres. |
| **Membre 1** *(Toi)* | **Produit Modulaire, Dimensionnement, Démo Site 3D & Prix** | **`1:40 – 3:45`** *(2 min 05 s · 125 s, dont ~25 s démo live)* | **4 à 6** | **Déjà fait :** site WebGL 3D, CAO/poids, grille 49–139 €, 3 méthodes pricing. **Reste juste :** mettre en place slides 4–6, préparer la démo locale `127.0.0.1:8000` (+ captures secours) et relire les chiffres du deck. |
| **Membre 3** | **Concurrence, DMU & Pivots BMC (`v1 → v3`)** | **`3:45 – 5:15`** *(1 min 30 s · 90 s)* | **7 à 8** | **À faire :** slides 7–8 (tableau concurrence simplifié, DMU, frise `BMC v1 → v2 → v3` + visuel `bmc-v3`), maîtrise de l'historique des pivots et rédaction d'1–2 fiches terrain. |
| **Membre 4** | **Finances (CAC/LTV/Point mort), Double Entonnoir, Budget Proto & Q2** | **`5:15 – 7:00`** *(1 min 45 s · 105 s)* | **9 à 12** | **À faire :** slides 9–12 (graphiques CAC/LTV & point mort, GIF double entonnoir, budget prototype `618,70 €` vs série `43 €`, garde-fou Produit Vitrine / Q2), préparation protocole *Clients Mystères* + chronométrage/export PDF. |

> **Pourquoi cet ordre (`M2 → M1 → M3 → M4`) ?** Chaque membre parle **en un seul bloc continu** (zéro ping-pong haché), la démo du site web arrive au moment où le jury veut voir le produit après avoir entendu le problème, et la transition *Prix (M1) → Concurrence & Pivots BMC (M3) → Rentabilité CAC/LTV, Entonnoirs, Budget Proto & Plan Q2 (M4)* suit exactement la logique de l'évaluation Startech.

---

## 2. Liste Complète des Tâches à Réaliser (Check-list par Membre)

### A. Tâches de lancement rapide à faire ensemble (30–45 min en réunion d'équipe)

- [ ] **A1. Lire le débrief autonome** [`debrief-equipe-zero-prerequis.md`](debrief-equipe-zero-prerequis.md) (Membres 2, 3, 4 — obligatoire avant de toucher aux slides).
- [ ] **A2. Figer l'identité projet pour le pitch :** valider si le nom affiché reste **`SIGNAL R1`** (déjà présent sur le site web) ou un autre nom, créer un logo simple/monogramme (ou reprendre l'icône du site) et remplir le tableau des 4 membres + emails dans [`projet/02-equipe-et-identite/equipe-et-identite.md`](../../../projet/02-equipe-et-identite/equipe-et-identite.md).
- [ ] **A3. Choisir l'outil du diaporama partagé** (*Google Slides*, *PowerPoint Online* ou *Canva*) et figer le créneau de **2 répétitions chronométrées** avant le jour J.

---

### B. Tâches de Membre 1 (Toi) — *Mise en place Site Web + Dimensionnement + Prix*

> Tu as déjà fait le gros du travail technique et tarifaire. Tes tâches se limitent à **mettre en scène proprement** cet existant pour les `2 min 05` de ton bloc :

- [ ] **B1. Créer les 3 diapositives de ton bloc (Slides 4, 5 et 6) :**
  - **Slide 4 — Gamme Modulaire & Architecture (`SIGNAL R1`) :** tableau visuel simple des 5 modules (`Base 49 € / 75 g` → `Pack Pro 139 € / 225 g`) + **visuels Blender** [`velo-stop-studio-3-4.png`](../../../code/3d/exports/velo-stop-studio-3-4.png) et [`velo-stop-eclate-ouvert.png`](../../../code/3d/exports/velo-stop-eclate-ouvert.png).
  - **Slide 5 — Dimensionnement Ingénierie & Preuve Poids :** schéma/puces courtes sur l'architecture interne inversée (`64,7 × 44,9 × 49,8 mm`, `~70 cm³`, `2 × 803048` + `TPS2121`, `LSM6DSO` sur collier rigide `6 cm`, porte Torx maître, pogo-pins axiaux, AXS/Di2) + 1 graphique issu de [`03-impact-poids-cycliste.ipynb`](../../../code/notebooks/03-impact-poids-cycliste.ipynb) montrant que `75 g` = `+1,19 s` (Pro) / `+2,13 s` (Sportif) sur 10 km à 7 % et couple danseuse `÷ 5,3×`.
  - **Slide 6 — Stratégie de Prix (3 Méthodes & Chaîne de Valeur) :** bloc visuel explicite montrant la remontée `139 € TTC → 114,88 € HTVA → 74,67 € HTVA` (marge vélociste `35 %` = `40,21 €`, sans grossiste) et le croisement des 3 méthodes (`Coût+marge 75,25 €` / `Chaîne 74,67 €` / `Valeur perçue 82,00 €` → **`75,00 € HTVA` retenus**, BOM `43,00 €`), avec capture ou graphique exporté de [`01-modele-financier-startech.ipynb`](../../../code/notebooks/01-modele-financier-startech.ipynb).
- [ ] **B2. Préparer la démo live du site web 3D (25 secondes exactes, zéro improvisé) :**
  - Tester le serveur local sur le PC qui projette :
    ```powershell
    uv run python -m http.server 8000 --bind 127.0.0.1 --directory code/web/prototype-landing
    ```
  - Vérifier le chargement à `http://127.0.0.1:8000/` en plein écran (zoom navigateur 100 %, fluidité WebGL, aucune fenêtre personnelle visible).
  - Répéter le **parcours 25 s en 4 clics** : (1) Hero 3D rotation rapide → (2) Chapitre `01 · Intérieur` (vue explosée + callouts) → (3) `02/03` clic **Freiner (STOP)** ou **Clignotant** → (4) `06 · Configurer` bascule `Base 49 €` → `Pack Pro 139 €` (montre le poids + temps côte 7 % en direct).
  - **Plan B anti-crash Wi-Fi/PC :** prendre **2 captures d'écran HD** du site (vue éclatée + configurateur 139 €) et les mettre en slide masquée/secours dans le diaporama.
- [ ] **B3. Contrôler la cohérence chiffrée du deck complet** (vérifier que les slides de M2, M3 et M4 utilisent exactement les chiffres de [`hypotheses-financieres.yaml`](../../../projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml), sans confondre TTC et HTVA ni coût prototype et BOM série).
- [ ] **B4. Rédiger ta fiche orale (2 min 05)** avec transition nette vers Membre 3.

---

### C. Tâches de Membre 2 — *Gabarit Diaporama + Problème, Terrain Vague 1, VPC & Identité*

- [ ] **C1. Créer le gabarit maître du diaporama (Slides 1 à 12) :**
  - Définir une charte lisible en salle de cours (fond sombre `#111111` ou fond clair très contrasté `#F7F5F0` avec accent `#FF421A`, police sans-serif ≥ 20 pt pour le corps, ≥ 32 pt pour les titres, numérotation `1/12` en pied de page).
  - Règle d'or jury : **max 30–40 mots par diapo**, pas de pavés de texte, de gros chiffres lisibles du fond de la salle.
- [ ] **C2. Créer les Slides 1, 2 et 3 :**
  - **Slide 1 — Titre & Identité :** Nom du projet (`SIGNAL R1`), logo provisoire, slogan (*« La sécurité arrière modulaire pour vélo — À partir de 49 € TTC »*), prénoms des 4 membres, date & UE `TEM1002-NTEA_IA`.
  - **Slide 2 — Problème & Preuves Terrain Vague 1 :** visuel choc de l'empilement actuel (~210 €, 3 appareils/chargeurs, sacoche qui cache le feu) + encadré **M. Christian Capelle** (vélotafeur quotidien HENALLUX, volontaire testeur) + **graphique en barres du sondage Facebook (`N = 17`, 7,47/10)** : Feu stop `71 %`, Témoin batterie `59 %`, Clignotants `59 %`, GPS `35 %`, Sacoche `29 %`, AXS `18 %` + mention honnête du biais (`88 %` route).
  - **Slide 3 — Raison d'Être, Segment *Beachhead* & 3 Bénéfices (VPC) :** Raison d'Être (*BMC for Change*), Persona **Thomas** (Vélotafeur/VAE 25–55 ans), et les **3 bénéfices clés** en 3 icônes/phrases courtes.
- [ ] **C3. Compléter les livrables administratifs & terrain Vague 1 en retard :**
  - Mettre à jour [`projet/02-equipe-et-identite/equipe-et-identite.md`](../../../projet/02-equipe-et-identite/equipe-et-identite.md) (noms, pôles, emails).
  - Collecter auprès de chaque membre les entretiens face à face Vague 1 déjà réalisés (consigne Devoir 1 : **2 personnes/membre**) et créer leurs fiches anonymisées dans `projet/03-terrain-et-clients/interviews/` (ex. `E02-velotaf-date.md`, `E03-route-date.md`) + garder les contacts privés hors Git dans `contacts-prives.local.csv`.
- [ ] **C4. Rédiger ta fiche orale (`1 min 40`)** avec accroche percutante et transition fluide vers Membre 1.

---

### D. Tâches de Membre 3 — *Concurrence, DMU & Pivots BMC (`v1 → v3`)*

- [ ] **D1. Créer les Slides 7 et 8 :**
  - **Slide 7 — Matrice Concurrentielle & Espace Blanc :** tableau synthétique **lisible** (5 lignes max par catégorie, pas 10 lignes tassées !) opposant *Feux stop simples* (`Sigma Blaze 30–45 €`, `Magicshine 45–75 €`), *Clignotants* (`Cosmo 60–70 €`, `Lumos 110–140 €`), *Radars* (`Garmin Varia 135–199 €`), *Traceurs GPS* (`Invoxia 110–130 €`, `PowUnity 199 €`), *Sacoches* (`15–70 €`) vs **Notre Plateforme Modulaire (`49 € → 139 €`)** qui coche toutes les cases (1 collier / 1 charge USB-C / ~71 € d'économie). Ajouter aussi un petit bloc **DMU** (*Qui paie / Qui décide / Qui utilise / Qui influence* en B2B2C vélocistes).
  - **Slide 8 — Trajectoire des Pivots BMC (`v1 → v2 → v3`) :** frise visuelle en 3 étapes montrant **ce qui a changé et pourquoi** :
    1. `BMC v1` (12 nov.) : bloc tout-en-un monobloc (`~120–150 €`) + `E01` M. Capelle ;
    2. `BMC v2` (26 nov.) : Sondage `N=17` + 10 concurrents + coach → **Pivot modulaire dès 49 € + collier 6 cm + garde-fou Clients Mystères** ;
    3. `BMC v3` (1er déc.) : Séance 5 Finance → **Suppression grossiste `15 %`, prix prod. `75 € HTVA`, LTV/CAC `7,35×`, budget proto `618,70 €`**.
    Insérer une capture nette de [`bmc-v3.drawio.svg`](../../../projet/04-bmc-et-vpc/bmc/bmc-v3.drawio.svg) (ou du schéma Mermaid de `journal-pivots.md`).
- [ ] **D2. Préparer l'argumentaire « Pourquoi ces pivots ? » :** être capable d'expliquer au jury que le BMC n'est pas figé (on a gardé `v1`, `v2`, `v3` comme exigé par `devoir3.txt`) et que chaque décision vient d'une preuve (terrain, physique ou finance).
- [ ] **D3. Aider à finaliser les entretiens Vague 1/Vague 2 :** mener ou formaliser au moins 2 entretiens vélotafeurs/VAE en utilisant le guide [`guide-entretien-mom-test-spin.md`](../../../projet/03-terrain-et-clients/guide-entretien-mom-test-spin.md) + le configurateur web de Membre 1.
- [ ] **D4. Rédiger ta fiche orale (`1 min 30`)** avec transition claire vers Membre 4.

---

### E. Tâches de Membre 4 — *Finances, Double Entonnoir, Budget Prototype & Garde-fou Q2*

- [ ] **E1. Exporter les visuels financiers prêts à l'emploi :**
  - Exécuter (ou récupérer depuis) [`code/notebooks/01-modele-financier-startech.ipynb`](../../../code/notebooks/01-modele-financier-startech.ipynb) pour enregistrer en PNG les graphiques clés : *Ratio LTV/CAC vs seuil 3×*, *Point mort (CA vs Coûts totaux)* et *Rentabilité par palier*.
  - Vérifier que le GIF animé [`code/animations/exports/demo_double_entonnoir.gif`](../../../code/animations/exports/demo_double_entonnoir.gif) s'anime correctement dans le diaporama (sinon, convertir en vidéo MP4 ou image statique haute résolution en plan B).
- [ ] **E2. Créer les Slides 9, 10, 11 et 12 :**
  - **Slide 9 — Unit Economics (`CAC`, `LTV > 3 × CAC` & Point Mort) :** carte comparative **Canal Principal B2B Vélocistes** (`CAC 600 €`, `LTV 4 410 €`, **`7,35×`**, PM **`750 u./an`**) vs **Plan B D2C** (`CAC 35 €`, `LTV 159,87 €`, **`4,57×`**, PM **`368 u./an`**), en rappelant explicitement qu'on a évité le **« piège de la foreuse »** (CAC calculé sur le vélociste qui signe le bon de commande !).
  - **Slide 10 — Double Entonnoir B2B :** GIF [`demo_double_entonnoir.gif`](../../../code/animations/exports/demo_double_entonnoir.gif) + 2 colonnes : *Acquérir* (`180 → 55 → 28 → 15` vélocistes/an) et *Fidéliser* (`15 → 12` réassorts `18 u./an` → `9` upsells `120 €/an` accessoires + abo GPS `29 €/an`).
  - **Slide 11 — Budget Prototype de Finale (Q2) :** camembert/tableau des 5 grandes catégories totalisant **`618,70 € TVAC`** (`511,32 € HTVA`, dont `15 %` imprévus = `80,70 €`) + variante **Labo HENALLUX à `497,95 € TVAC`**, avec encadré clair : *Prototype unitaire `~511 €` ≠ BOM série 500–1 000 u. (`43 € HTVA`)* + Plan B démo salle (mode local BLE/Wi-Fi + buzzer 85 dB).
  - **Slide 12 — Garde-fou « Produit Vitrine » & Feuille de Route Q2 :** présentation du **protocole Clients Mystères** (4–6 visites/appels anonymes ; seuil **`> 30 %`** de redirection → bascule D2C + flottes B2B) + 4 jalons Q2 (Vague 2 `8–10` vélotafeurs/VAE, mesures configurateur 3D, fabrication prototype + test route **M. Capelle**, arbitrages techniques backlog).
- [ ] **E3. Amorcer le terrain Vague 2 / Clients Mystères :** recruter 2 à 4 copains complices avec la fiche `CM01` de [`guide-entretien-mom-test-spin.md`](../../../projet/03-terrain-et-clients/guide-entretien-mom-test-spin.md) pour pouvoir annoncer au jury les premières visites planifiées (ou les premiers retours si faits avant le pitch).
- [ ] **E4. Assurer la régie & le chronométrage :** préparer la fiche mémo Q&A imprimée, exporter le diaporama en **`.pdf` de secours** (sur clé USB + PC), vérifier adaptateur HDMI/USB-C et lancer le chrono lors des répétitions.

---

### F. Tâches Collectives (Répétitions & Validation Finale)

- [ ] **F1. Répétition 1 à blanc (à J-4 ou J-3) :** lecture complète avec slides + démo web live, chronométrer chaque bloc (`M2 ≤ 1:40`, `M1 ≤ 2:05`, `M3 ≤ 1:30`, `M4 ≤ 1:45`), couper tout mot redondant si le total dépasse `6 min 50`.
- [ ] **F2. Simulation Questions Jury (15 min) :** poser à froid les 8 questions pièges (voir Section 4) ; chaque membre doit répondre en **20–30 secondes max**, chiffres précis à l'appui.
- [ ] **F3. Répétition 2 en conditions réelles (à J-1) :** passage debout face à un écran, passage d'un seul clic entre le diaporama et le navigateur `http://127.0.0.1:8000/`, vérification que **tout le monde arrive à `6 min 45 ± 10 s`**.
- [ ] **F4. Check technique 15 min avant passage :** Wi-Fi non requis (`127.0.0.1:8000` déjà lancé), mode « Ne pas déranger » activé sur le PC, slides ouvertes en plein écran + PDF de secours prêt, clé USB en poche.

---

## 3. Conducteur Diaporama Prêt à Produire (12 Slides)

| # | Titre de la slide | Orateur | Durée | Visuels / Assets du dépôt à insérer | Message clé unique pour le jury |
| :-: | :--- | :---: | :---: | :--- | :--- |
| **1** | **SIGNAL R1 — Sécurité Arrière Vélo Modulaire** | **M2** | `0:00–0:10` | Photo [`velo-stop-studio-3-4.png`](../../../code/3d/exports/velo-stop-studio-3-4.png) + Logo | Raison d'être + équipe 1MA HENALLUX |
| **2** | **Le Problème & Preuves Terrain (Vague 1)** | **M2** | `0:10–0:55` | Graphique barres Sondage `N=17` + encadré M. Capelle | ~210 € empilés · 71 % feu stop · 59 % cligno · 7,47/10 (biais route assumé) |
| **3** | **Beachhead & 3 Bénéfices Clés (VPC)** | **M2** | `0:55–1:40` | Schéma simplifié VPC ([`vpc-v1.md`](../../../projet/04-bmc-et-vpc/vpc/vpc-v1.md)) + photo [`urbain-nuit-action.webp`](../../../code/web/prototype-landing/assets/photos/urbain-nuit-action.webp) | Cible prioritaire Vélotaf/VAE + 3 bénéfices concrets |
| **4** | **Offre Modulaire `49 € → 139 €` & Démo Web 3D** | **M1** | `1:40–2:20` | [`velo-stop-eclate-ouvert.png`](../../../code/3d/exports/velo-stop-eclate-ouvert.png) + **Live `127.0.0.1:8000`** | Base `49 € (75 g)` → 4 modules à la carte → Pack Pro `139 € (-71 €)` |
| **5** | **Dimensionnement Produit & Preuve Physique Poids** | **M1** | `2:20–3:05` | [`velo-stop-cables-connexion.png`](../../../code/3d/exports/velo-stop-cables-connexion.png) + Graphe côte 7 % ([`03-impact-poids-cycliste.ipynb`](../../../code/notebooks/03-impact-poids-cycliste.ipynb)) | `~70 cm³`, `2×803048` + `TPS2121`, `LSM6DSO` collier `6 cm`, `75 g = +1,19 s` |
| **6** | **Stratégie de Prix : Chaîne & 3 Méthodes** | **M1** | `3:05–3:45` | Graphes chaîne TTC→HTVA + 3 prix ([`01-modele-financier-startech.ipynb`](../../../code/notebooks/01-modele-financier-startech.ipynb)) | `139 € TTC → 75 € HTVA` prod. (BOM `43 €`, 35 % marge vélociste, 0 grossiste) |
| **7** | **Concurrence (10 Acteurs) & DMU** | **M3** | `3:45–4:30` | Tableau matrice synthétique ([`matrice-concurrence.md`](../../../projet/05-concurrence-et-marche/matrice-concurrence.md)) | Aucun acteur ne réunit les 4 fonctions sur 1 collier ; le vélociste signe le BC |
| **8** | **Trajectoire Immuable des Pivots (`BMC v1 → v3`)** | **M3** | `4:30–5:15` | Frise `v1 → v2 → v3` + vignette [`bmc-v3.drawio.svg`](../../../projet/04-bmc-et-vpc/bmc/bmc-v3.drawio.svg) | Chaque pivot est justifié par le terrain, la physique, le coach ou la finance |
| **9** | **Unit Economics : `LTV > 3 × CAC` & Point Mort** | **M4** | `5:15–5:45` | Graphes `LTV/CAC` & Point mort ([`01-modele-financier-startech.ipynb`](../../../code/notebooks/01-modele-financier-startech.ipynb)) | B2B : `CAC 600 €` / `LTV 4 410 €` (`7,35×`), PM `750 u.` · Plan B D2C : `4,57×` |
| **10** | **Double Entonnoir : Acquérir & Fidéliser** | **M4** | `5:45–6:10` | GIF [`demo_double_entonnoir.gif`](../../../code/animations/exports/demo_double_entonnoir.gif) | `180 → 15` magasins/an (`8,3 %`) puis `12` réassorts (`18 u./an`) + `9` upsells |
| **11** | **Budget Prototype Finale (Q2)** | **M4** | `6:10–6:35` | Tableau 5 catégories ([`budget-prototype-finale.md`](../../../projet/06-finance-et-entonnoirs/budget-prototype-finale.md)) | **`618,70 € TVAC`** (`497,95 €` labo) avec rechanges & 15 % imprévus (≠ `43 €` série) |
| **12** | **Garde-fou « Produit Vitrine » & Plan Q2** | **M4** | `6:35–7:00` | Encadré protocole Clients Mystères + 4 jalons Q2 | Seuil `> 30 %` redirection → pivot D2C/flottes ; Vague 2 + tests M. Capelle |

---

## 4. Répartition de la Défense Orale (Questions Pièges Jury)

> Règle d'or en Q&A : **un seul répondant principal répond immédiatement (20–30 s), un autre peut compléter en 10 s max** si un chiffre précis aide. Ne jamais couper la parole ni dire « on n'y a pas pensé » quand c'est déjà traité !

| Question probable du jury | Répondant principal | Appui | Points clés à sortir sans hésiter |
| :--- | :---: | :---: | :--- |
| **1. « Votre sondage n'a que 17 réponses et surtout des cyclistes route ! »** | **M2** | **M3** | Biais reconnu (`88 %` route, `18 %` vélotaf) ; entretien réel vélotaf `E01` M. Capelle ; Vague 2 en cours ciblée `8–10` vélotafeurs/VAE + configurateur web 3D. |
| **2. « Pourquoi un vélociste vendrait votre produit plutôt que Garmin ou Sigma ? »** | **M4** | **M3** | Marge brute `35 %` (`40,21 € HTVA` par Pack Pro) + ventes additionnelles de modules ; **protocole Clients Mystères** (`> 30 %` redirection = bascule D2C + flottes B2B). |
| **3. « Et si un voleur enlève toute la tige de selle ? »** | **M1** | **M4** | Identifié dans notre backlog `07-pistes-amelioration` : boîtier verrouillé par Torx maître, étude collier de serrage cadre Torx harmonisé / mini-câble d'ancrage + alerte IMU/sirène `85 dB` immédiate. |
| **4. « `225 g` à `395 g` sous la selle, c'est trop lourd pour les sportifs ! »** | **M1** | — | Physique résolue en Python : plat `< 0,55 s` sur 10 km ; en côte 7 %, on déclipse en 5 s pour rouler avec la **Base `75 g`** (`+1,19 s` Pro / `+2,13 s` Sportif, couple en danseuse `÷ 5,3×`). |
| **5. « Sur quoi avez-vous calculé votre CAC et votre LTV ? »** | **M4** | **M1** | Évité le piège de la foreuse : en B2B2C, client direct = **vélociste** (`CAC 600 €`, `LTV 4 410 €`, **`7,35×`**). Aussi modélisé en D2C sur le cycliste (`CAC 35 €`, `LTV 159,87 €`, **`4,57×`**). |
| **6. « Comment passez-vous de `139 €` en magasin à `75 €` pour vous ? »** | **M1** | **M4** | `139 € TTC ÷ 1,21` (TVA BE) = `114,88 € HTVA` ; moins `35 %` marge vélociste (`40,21 €`) = **`74,67 € HTVA`** (arrondi **`75,00 €`**, sans grossiste `15 %` qui écraserait à `63,47 €`). |
| **7. « Pourquoi votre prototype coûte `618,70 €` alors que votre BOM est à `43 €` ? »** | **M4** | **M1** | `618,70 € TVAC` (`511,32 € HTVA`) couvre 1 proto 5 modules + jeu de secours + 2 lots SLS/CNC + 15 % imprévus (`497,95 €` avec labo HENALLUX). En série `500–1 000 u.`, injection + PCBA tombent à **`43 € HTVA`**. |
| **8. « Et la légalité (France/Allemagne StVZO, CE/RED, perçage tige carbone) ? »** | **M1** | **M3** | Mode feu fixe intégré (FR/StVZO), marquages CE/RED/RoHS/UN38.3 prévus dans les `24 000 €/an` fixes, et port Di2/EPS externe par 2 clips sans jamais percer le carbone + 4 protections CPL/UVLO. |
