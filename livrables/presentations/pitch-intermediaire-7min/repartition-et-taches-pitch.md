# Liste Complète des Tâches & Répartition Équipe (4 Membres) — Pitch Intermédiaire (7 min · 10 %)

> **Package 100 % autonome :** Tu n'as besoin d'**aucun autre fichier du dépôt** pour préparer ta partie. Tout ce qu'il te faut est ici, dans [`debrief-equipe-zero-prerequis.md`](debrief-equipe-zero-prerequis.md), dans [`trame-7min.md`](trame-7min.md), et dans le dossier d'images prêt à glisser [`visuels-slides/`](visuels-slides/).  
> **Objectif :** Présenter l'avancement du projet en **7 min 00 chrono** (**10 %** de la note UE `TEM1002-NTEA_IA`, non remédiable en 2e session).  
> **Grille d'évaluation du jury (notée sur 20) :** *1. Clarté / structure de l'exposé* · *2. Utilité / fiabilité / qualité du projet* · *3. Défense orale (réponses chiffrées et étayées par le terrain)*.

---

## 1. Principe de Répartition Équitable (4 Membres)

> **Acquis de départ pris en compte :** **Membre 1** a déjà conçu et codé l'intégralité du **site internet prétotype 3D WebGL**, du **dimensionnement produit** (architecture mécanique/électronique, 3D Blender, étude physique du poids) et de la **modélisation des prix / finance**.  
> Pour équilibrer la charge du groupe, **Membre 1 se concentre uniquement sur la mise en scène de ses supports et de la démo live**, tandis que **Membres 2, 3 et 4 prennent en charge la construction des autres slides, la mise en forme du diaporama, les compléments terrain/équipe et la régie de répétition**.

### Vue synthétique des 4 pôles (4 blocs oraux continus = 7 min 00 exactes)

| Membre | Pôle attribué | Temps de parole | Slides | Ce qui est déjà fait vs ce qu'il reste à faire |
| :--- | :--- | :---: | :---: | :--- |
| **Membre 2** | **Problème, Terrain Vague 1, VPC & Identité** | **`0:00 – 1:40`** *(1 min 40 s · 100 s)* | **1 à 3** | **À faire :** gabarit master du diaporama, slides 1–3 avec les visuels fournis dans `visuels-slides/`, collecte des prénoms/emails/validation nom-logo, et rédaction des fiches d'entretiens V1 manquantes des membres. |
| **Membre 1** *(Toi)* | **Produit Modulaire, Dimensionnement, Démo Site 3D & Prix** | **`1:40 – 3:45`** *(2 min 05 s · 125 s, dont ~25 s démo live)* | **4 à 6** | **Déjà fait :** site WebGL 3D, CAO/poids, grille 49–139 €, 3 méthodes pricing + tous les visuels exportés. **Reste juste :** monter slides 4–6, préparer la démo locale `127.0.0.1:8000` et relire la cohérence chiffrée du deck. |
| **Membre 3** | **Concurrence, DMU & Pivots BMC (`v1 → v3`)** | **`3:45 – 5:15`** *(1 min 30 s · 90 s)* | **7 à 8** | **À faire :** slides 7–8 avec les visuels fournis (`07_matrice_concurrence_et_dmu.png`, `08_frise_pivots_bmc_v1_v3.png`, `08_bmc_v3.png`), maîtrise de l'historique des pivots et rédaction d'1–2 fiches d'entretiens. |
| **Membre 4** | **Finances (CAC/LTV/Point mort), Double Entonnoir, Budget Proto & Q2** | **`5:15 – 7:00`** *(1 min 45 s · 105 s)* | **9 à 12** | **À faire :** slides 9–12 avec les graphiques et GIF déjà fournis dans `visuels-slides/`, préparation de l'équipe *Clients Mystères* (kit fourni dans le débrief) et régie chrono / PDF secours. |

> **Pourquoi cet ordre (`M2 → M1 → M3 → M4`) ?** Chaque membre parle **en un seul bloc continu** (zéro ping-pong haché), la démo 3D arrive juste après le problème terrain, et la transition *Prix (M1) → Concurrence & Pivots BMC (M3) → Rentabilité CAC/LTV, Entonnoirs, Budget Proto & Plan Q2 (M4)* suit exactement le fil logique attendu par le jury.

---

## 2. Liste Complète des Tâches à Réaliser (Check-list par Membre)

### A. Tâches de lancement rapide à faire ensemble (30 min en réunion d'équipe)

- [ ] **A1. Lire le débrief autonome** [`debrief-equipe-zero-prerequis.md`](debrief-equipe-zero-prerequis.md) (Membres 2, 3, 4 — indispensable pour tout comprendre sans ouvrir le reste du dépôt).
- [ ] **A2. Figer l'identité projet pour le pitch :** valider si le nom affiché reste **`SIGNAL R1`** avec le logo prêt à coller [`visuels-slides/00_logo_signal_r1.png`](visuels-slides/00_logo_signal_r1.png), et compléter la fiche des 4 prénoms + rôles + **au moins 1 email de contact** (transmettre à Membre 1 pour mise à jour du dépôt).
- [ ] **A3. Choisir l'outil du diaporama partagé** (*Google Slides*, *PowerPoint Online* ou *Canva*) et bloquer le créneau de **2 répétitions chronométrées** avant le jour J.

---

### B. Tâches de Membre 1 (Toi) — *Mise en place Site Web + Dimensionnement + Prix*

> Tu as déjà fait tout le fond technique et financier ainsi que les exports graphiques. Il ne te reste qu'à **mettre en scène tes 3 slides et la démo live** :

- [ ] **B1. Créer les 3 diapositives de ton bloc (Slides 4, 5 et 6) avec les images déjà prêtes :**
  - **Slide 4 — Gamme Modulaire (`SIGNAL R1`) :** insérer [`visuels-slides/04_produit_eclate_ouvert.png`](visuels-slides/04_produit_eclate_ouvert.png) + [`visuels-slides/04_gamme_paliers_prix_marge.png`](visuels-slides/04_gamme_paliers_prix_marge.png) (rappel visuel des paliers `49 € / 75 g` → `74 €` → `94 €` → `139 € / 225 g`).
  - **Slide 5 — Dimensionnement Ingénierie & Preuve Poids :** insérer [`visuels-slides/05_produit_compact_ouvert.png`](visuels-slides/05_produit_compact_ouvert.png) (ou [`visuels-slides/05_produit_cables_connexion.png`](visuels-slides/05_produit_cables_connexion.png)) + [`visuels-slides/05_poids_cote_7pct.png`](visuels-slides/05_poids_cote_7pct.png) (et en appui [`visuels-slides/05_couple_danseuse_poids.png`](visuels-slides/05_couple_danseuse_poids.png) ou [`visuels-slides/05_collier_6cm_vs_sacoche_18cm.png`](visuels-slides/05_collier_6cm_vs_sacoche_18cm.png)) : `~70 cm³`, `2 × 803048` + `TPS2121`, `LSM6DSO` sur collier `6 cm`, porte Torx maître, pogo-pins axiaux, AXS/Di2, et preuve poids (`75 g = +1,19 s` Pro / `+2,13 s` Sportif en côte 7 %).
  - **Slide 6 — Stratégie de Prix (Chaîne & 3 Méthodes) :** insérer [`visuels-slides/06_chaine_valeur_qui_touche_quoi.png`](visuels-slides/06_chaine_valeur_qui_touche_quoi.png) + [`visuels-slides/06_trois_methodes_prix.png`](visuels-slides/06_trois_methodes_prix.png) (et en appui [`visuels-slides/06_comparaison_canaux.png`](visuels-slides/06_comparaison_canaux.png)) pour montrer `139 € TTC → 114,88 € HTVA → 74,67 € HTVA` (marge vélociste `35 %` = `40,21 €`, sans grossiste) et les 3 méthodes (`75,25 €` / `74,67 €` / `82,00 €` → **`75,00 € HTVA` retenus**, BOM `43,00 €`).
- [ ] **B2. Préparer la démo live du site web 3D (25 secondes exactes, zéro improvisation) :**
  - Lancer le serveur local sur le PC qui projette (`127.0.0.1:8000` en plein écran, zoom 100 %, aucune fenêtre perso visible).
  - Répéter le **parcours 25 s en 4 clics** : (1) Hero 3D rotation rapide → (2) Chapitre `01 · Intérieur` (vue explosée + callouts) → (3) clic **Freiner (STOP)** ou **Clignotant** → (4) `06 · Configurer` bascule `Base 49 €` → `Pack Pro 139 €`.
  - **Plan B anti-crash déjà prêt :** glisser en slide masquée de secours les 2 images [`visuels-slides/04_secours_web_compact.jpg`](visuels-slides/04_secours_web_compact.jpg) et [`visuels-slides/04_secours_web_eclate.jpg`](visuels-slides/04_secours_web_eclate.jpg).
- [ ] **B3. Relire la cohérence chiffrée du deck complet** face aux chiffres de [`debrief-equipe-zero-prerequis.md`](debrief-equipe-zero-prerequis.md) (zéro confusion TTC vs HTVA, ni prototype `618,70 €` vs série `43 €`).
- [ ] **B4. Préparer ta fiche mémo orale (`2 min 05`)** avec transition nette vers Membre 3.

---

### C. Tâches de Membre 2 — *Gabarit Diaporama + Problème, Terrain Vague 1, VPC & Identité*

- [ ] **C1. Créer le gabarit maître du diaporama (Slides 1 à 12) :**
  - Définir une charte lisible en amphi (fond clair très contrasté `#FFFFFF` / `#F8FAFC` avec accent `#FF421A` + bandeau sombre `#111111`, police sans-serif ≥ 20 pt pour le corps, ≥ 32 pt pour les titres, numérotation `1/12` en bas à droite).
  - **Règle d'or :** maximum **30–40 mots par slide**, laisser respirer les graphiques déjà fournis dans `visuels-slides/`.
- [ ] **C2. Créer les Slides 1, 2 et 3 avec les visuels déjà fournis :**
  - **Slide 1 — Titre & Identité :** coller le logo [`visuels-slides/00_logo_signal_r1.png`](visuels-slides/00_logo_signal_r1.png), le rendu produit [`visuels-slides/01_produit_studio_3_4.png`](visuels-slides/01_produit_studio_3_4.png) (ou photo [`visuels-slides/01_ambiance_urbain_nuit.jpg`](visuels-slides/01_ambiance_urbain_nuit.jpg)), le slogan (*« La sécurité arrière modulaire pour vélo — À partir de 49 € TTC »*), les 4 prénoms, date et UE `TEM1002-NTEA_IA`.
  - **Slide 2 — Problème & Preuves Terrain Vague 1 :** insérer le graphique déjà prêt [`visuels-slides/02_sondage_v1_besoins.png`](visuels-slides/02_sondage_v1_besoins.png) + la photo d'accroche [`visuels-slides/02_photo_nuit_pluie.jpg`](visuels-slides/02_photo_nuit_pluie.jpg) + un petit encadré **M. Christian Capelle** (vélotafeur quotidien HENALLUX, volontaire bêta-testeur) et l'empilement actuel `~210 € TTC` / 3 chargeurs.
  - **Slide 3 — Raison d'Être, *Beachhead* & 3 Bénéfices (VPC) :** insérer le schéma complet déjà prêt [`visuels-slides/03_vpc_et_3_benefices.png`](visuels-slides/03_vpc_et_3_benefices.png) + en vignette [`visuels-slides/03_photo_depannage_pochette.jpg`](visuels-slides/03_photo_depannage_pochette.jpg) + phrase *Raison d'Être*.
- [ ] **C3. Finaliser l'identité et les fiches d'entretiens Vague 1 manquantes :**
  - Rassembler les prénoms, rôles et **email de contact** des 4 membres pour la Slide 1 (et les envoyer à Membre 1).
  - Rédiger les comptes-rendus des autres entretiens face à face déjà menés par les membres en utilisant directement le **modèle de fiche anonymisée fourni dans [`debrief-equipe-zero-prerequis.md`](debrief-equipe-zero-prerequis.md) (Section 7.2)** (objectif du Devoir 1 : `2` personnes/membre ; garder les noms/téléphones privés hors partage public RGPD).
- [ ] **C4. Préparer ta fiche mémo orale (`1 min 40`)** avec accroche percutante et transition fluide vers Membre 1.

---

### D. Tâches de Membre 3 — *Concurrence, DMU & Pivots BMC (`v1 → v3`)*

- [ ] **D1. Créer les Slides 7 et 8 avec les visuels déjà fournis :**
  - **Slide 7 — Matrice Concurrentielle & DMU :** insérer directement le visuel synthétique déjà prêt [`visuels-slides/07_matrice_concurrence_et_dmu.png`](visuels-slides/07_matrice_concurrence_et_dmu.png) (couvre les 10 concurrents en 5 catégories, notre espace blanc `49 € → 139 €`, les `~71 €` économisés et les 4 rôles du DMU). *(Si besoin de texte complémentaire à l'oral, tout le tableau détaillé des 10 marques est dans [`debrief-equipe-zero-prerequis.md`](debrief-equipe-zero-prerequis.md), Section 5.2.)*
  - **Slide 8 — Trajectoire Immuable des Pivots BMC (`v1 → v2 → v3`) :** insérer [`visuels-slides/08_frise_pivots_bmc_v1_v3.png`](visuels-slides/08_frise_pivots_bmc_v1_v3.png) en visuel principal, et garder [`visuels-slides/08_bmc_v3.png`](visuels-slides/08_bmc_v3.png) en vignette ou slide d'appui Q&A pour montrer le BMC complet chiffré.
- [ ] **D2. Maîtriser l'argumentaire « Pourquoi ces pivots ? » :** savoir expliquer clairement à l'oral (sans lire la slide) comment chaque version (`v1` 12 nov. → `v2` 26 nov. → `v3` 1er déc.) a été déclenchée par une preuve concrète (M. Capelle, sondage `N=17`, veille 10 concurrents, étude physique poids, retour coach, Séance 5 Finance).
- [ ] **D3. Préparer 1–2 fiches d'entretiens terrain supplémentaires (Vague 1/Vague 2)** en suivant la **trame SPIN / Mom Test fournie directement dans [`debrief-equipe-zero-prerequis.md`](debrief-equipe-zero-prerequis.md) (Section 7.1–7.2)**.
- [ ] **D4. Préparer ta fiche mémo orale (`1 min 30`)** avec transition claire vers Membre 4.

---

### E. Tâches de Membre 4 — *Finances, Double Entonnoir, Budget Prototype & Garde-fou Q2*

- [ ] **E1. Créer les Slides 9, 10, 11 et 12 avec les visuels et GIF déjà exportés (zéro script à lancer) :**
  - **Slide 9 — Unit Economics (`LTV > 3 × CAC`) & Point Mort :** insérer [`visuels-slides/09_ltv_vs_cac_regle_3x.png`](visuels-slides/09_ltv_vs_cac_regle_3x.png) + [`visuels-slides/09_point_mort_seuil_rentabilite.png`](visuels-slides/09_point_mort_seuil_rentabilite.png) (et en appui/détail [`visuels-slides/09_decomposition_bom_43eur.png`](visuels-slides/09_decomposition_bom_43eur.png)), en mettant en gros : **B2B Vélocistes (`CAC 600 €` / `LTV 4 410 €` = `7,35×`, PM `750 u.`)** vs **Plan B D2C (`CAC 35 €` / `LTV 159,87 €` = `4,57×`, PM `368 u.`)**, et en nommant explicitement le **« piège de la foreuse »** évité.
  - **Slide 10 — Double Entonnoir B2B :** insérer l'animation GIF prête [`visuels-slides/10_double_entonnoir.gif`](visuels-slides/10_double_entonnoir.gif) (ou sa version statique de secours [`visuels-slides/10_double_entonnoir_statique.png`](visuels-slides/10_double_entonnoir_statique.png) si l'export PDF/PowerPoint fige le GIF) + rappel des chiffres : *Acquérir* (`180 → 55 → 28 → 15`, `8,3 %`) et *Fidéliser* (`15 → 12` réassorts `18 u./an` → `9` upsells `120 €/an` + abo GPS `29 €/an`).
  - **Slide 11 — Budget Prototype de Finale (Q2) :** insérer le graphique déjà prêt [`visuels-slides/11_budget_prototype_finale.png`](visuels-slides/11_budget_prototype_finale.png) (`618,70 € TVAC` standard / `497,95 € TVAC` labo HENALLUX vs `43 € HTVA` BOM série) + rappel en 1 ligne du Plan B salle (mode local BLE/Wi-Fi + sirène `85 dB`).
  - **Slide 12 — Garde-fou « Produit Vitrine » & Plan Q2 :** insérer le schéma prêt [`visuels-slides/12_garde_fou_et_plan_q2.png`](visuels-slides/12_garde_fou_et_plan_q2.png) (Clients Mystères seuil `> 30 %` redirection → bascule D2C/flottes B2B + 4 jalons Q2).
- [ ] **E2. Organiser la campagne « Clients Mystères » :** recruter 2 à 4 copains complices en leur envoyant directement le **scénario en 2 temps et la fiche `CM01` copiés dans [`debrief-equipe-zero-prerequis.md`](debrief-equipe-zero-prerequis.md) (Section 7.3)** pour annoncer les visites planifiées (ou premiers retours) devant le jury.
- [ ] **E3. Assurer la régie & le chronométrage :** préparer la fiche Q&A imprimée (Section 5 ci-dessous), exporter le diaporama final en **`.pdf` de secours** (sur clé USB + PC), tester l'adaptateur HDMI/USB-C et lancer le chrono lors des répétitions.

---

### F. Tâches Collectives (Répétitions & Validation Jour J)

- [ ] **F1. Répétition 1 à blanc (à J-4 ou J-3) :** passage complet avec slides + démo web live, chronométrer chaque bloc (`M2 ≤ 1:40`, `M1 ≤ 2:05`, `M3 ≤ 1:30`, `M4 ≤ 1:45`), couper tout mot inutile si le total dépasse `6 min 50`.
- [ ] **F2. Simulation Questions Jury (15 min) :** poser à froid les 8 questions pièges (Section 5) ; chaque répondant désigné doit répondre en **20–30 secondes max** avec les chiffres exacts.
- [ ] **F3. Répétition 2 en conditions réelles (à J-1) :** passage debout face à un écran, bascule d'un clic entre le diaporama et le navigateur `http://127.0.0.1:8000/`, vérification que **le total tient à `6 min 45 ± 10 s`**.
- [ ] **F4. Check technique 15 min avant passage :** serveur local déjà ouvert, mode « Ne pas déranger » activé sur le PC, diaporama plein écran + `.pdf` de secours prêt sur clé USB.

---

## 3. Conducteur Diaporama Prêt à Produire (12 Slides)

| # | Titre de la slide | Orateur | Durée | Fichier(s) exact(s) à glisser depuis `visuels-slides/` | Message clé unique pour le jury |
| :-: | :--- | :---: | :---: | :--- | :--- |
| **1** | **SIGNAL R1 — Sécurité Arrière Vélo Modulaire** | **M2** | `0:00–0:10` | `00_logo_signal_r1.png` + `01_produit_studio_3_4.png` *(ou `01_ambiance_urbain_nuit.jpg`)* | Raison d'être + équipe 1MA HENALLUX |
| **2** | **Le Problème & Preuves Terrain (Vague 1)** | **M2** | `0:10–0:55` | `02_sondage_v1_besoins.png` + `02_photo_nuit_pluie.jpg` | ~210 € empilés · M. Capelle · 71 % stop · 59 % cligno · 7,47/10 *(biais route assumé)* |
| **3** | **Beachhead, VPC & 3 Bénéfices Clés** | **M2** | `0:55–1:40` | `03_vpc_et_3_benefices.png` + `03_photo_depannage_pochette.jpg` | Cible prioritaire Vélotaf/VAE + 3 bénéfices concrets |
| **4** | **Offre Modulaire `49 € → 139 €` & Démo Web 3D** | **M1** | `1:40–2:20` | `04_produit_eclate_ouvert.png` + `04_gamme_paliers_prix_marge.png` + **Live `127.0.0.1:8000`** *(secours : `04_secours_web_compact.jpg` & `04_secours_web_eclate.jpg`)* | Base `49 € (75 g)` → 4 modules à la carte → Pack Pro `139 € (-71 €)` |
| **5** | **Dimensionnement Produit & Preuve Physique Poids** | **M1** | `2:20–3:05` | `05_produit_compact_ouvert.png` + `05_poids_cote_7pct.png` *(optionnel : `05_produit_cables_connexion.png`, `05_couple_danseuse_poids.png`)* | `~70 cm³`, `2×803048` + `TPS2121`, `LSM6DSO` collier `6 cm`, `75 g = +1,19 s` |
| **6** | **Stratégie de Prix : Chaîne & 3 Méthodes** | **M1** | `3:05–3:45` | `06_chaine_valeur_qui_touche_quoi.png` + `06_trois_methodes_prix.png` *(optionnel : `06_comparaison_canaux.png`)* | `139 € TTC → 75 € HTVA` prod. (BOM `43 €`, 35 % marge vélociste, 0 grossiste) |
| **7** | **Concurrence (10 Acteurs) & DMU** | **M3** | `3:45–4:30` | `07_matrice_concurrence_et_dmu.png` | Aucun acteur ne réunit les 4 fonctions sur 1 collier ; le vélociste signe le BC |
| **8** | **Trajectoire Immuable des Pivots (`BMC v1 → v3`)** | **M3** | `4:30–5:15` | `08_frise_pivots_bmc_v1_v3.png` *(appui/zoom Q&A : `08_bmc_v3.png`)* | Chaque pivot est justifié par le terrain, la physique, le coach ou la finance |
| **9** | **Unit Economics : `LTV > 3 × CAC` & Point Mort** | **M4** | `5:15–5:45` | `09_ltv_vs_cac_regle_3x.png` + `09_point_mort_seuil_rentabilite.png` *(appui : `09_decomposition_bom_43eur.png`)* | B2B : `CAC 600 €` / `LTV 4 410 €` (`7,35×`), PM `750 u.` · Plan B D2C : `4,57×` |
| **10** | **Double Entonnoir : Acquérir & Fidéliser** | **M4** | `5:45–6:10` | `10_double_entonnoir.gif` *(secours statique/PDF : `10_double_entonnoir_statique.png`)* | `180 → 15` magasins/an (`8,3 %`) puis `12` réassorts (`18 u./an`) + `9` upsells |
| **11** | **Budget Prototype Finale (Q2)** | **M4** | `6:10–6:35` | `11_budget_prototype_finale.png` | **`618,70 € TVAC`** (`497,95 €` labo) avec rechanges & 15 % imprévus (≠ `43 €` série) |
| **12** | **Garde-fou « Produit Vitrine » & Plan Q2** | **M4** | `6:35–7:00` | `12_garde_fou_et_plan_q2.png` | Seuil `> 30 %` redirection → pivot D2C/flottes ; Vague 2 + tests M. Capelle |

---

## 4. Catalogue Complet des Visuels Fournis dans `visuels-slides/` (29 fichiers prêts)

| Fichier dans [`visuels-slides/`](visuels-slides/) | Type | Slide(s) | Description exacte du contenu |
| :--- | :---: | :---: | :--- |
| [`00_logo_signal_r1.png`](visuels-slides/00_logo_signal_r1.png) | Logo | **1** | Badge officiel sombre `SIGNAL R1` (feu rouge + 4 LED vertes) |
| [`01_produit_studio_3_4.png`](visuels-slides/01_produit_studio_3_4.png) | Rendu 3D | **1** | Rendu studio 3/4 du boîtier assemblé sur tige de selle |
| [`01_ambiance_urbain_nuit.jpg`](visuels-slides/01_ambiance_urbain_nuit.jpg) | Photo | **1** | Mise en situation nocturne urbaine |
| [`02_sondage_v1_besoins.png`](visuels-slides/02_sondage_v1_besoins.png) | Graphique | **2** | Barres des besoins sondage Facebook (`N=17`, 7,47/10, biais route noté) |
| [`02_photo_nuit_pluie.jpg`](visuels-slides/02_photo_nuit_pluie.jpg) | Photo | **2** | Cycliste sous pluie nocturne (illustration du problème de visibilité) |
| [`03_vpc_et_3_benefices.png`](visuels-slides/03_vpc_et_3_benefices.png) | Schéma | **3** | Value Proposition Canvas complet + 3 bénéfices clés numérotés |
| [`03_photo_depannage_pochette.jpg`](visuels-slides/03_photo_depannage_pochette.jpg) | Photo | **3** | Illustration du kit crevaison rangé dans la pochette Cordura |
| [`04_produit_eclate_ouvert.png`](visuels-slides/04_produit_eclate_ouvert.png) | Rendu 3D | **4** | Vue éclatée des 5 modules avec porte ouverte et tiroir visible |
| [`04_gamme_paliers_prix_marge.png`](visuels-slides/04_gamme_paliers_prix_marge.png) | Graphique | **4** | BOM et marges brutes en EUR HTVA sur les 4 paliers (`49 € → 139 €`) |
| [`04_secours_web_compact.jpg`](visuels-slides/04_secours_web_compact.jpg) | Secours Web | **4** | Capture studio compact (Plan B si démo live WebGL indisponible) |
| [`04_secours_web_eclate.jpg`](visuels-slides/04_secours_web_eclate.jpg) | Secours Web | **4** | Capture studio éclatée (Plan B si démo live WebGL indisponible) |
| [`05_produit_compact_ouvert.png`](visuels-slides/05_produit_compact_ouvert.png) | Rendu 3D | **5** | Vue porte basculante `-105°` ouverte montrant le tiroir bi-LiPo `2×803048` |
| [`05_produit_cables_connexion.png`](visuels-slides/05_produit_cables_connexion.png) | Rendu 3D | **5** | Vue des câbles USB-C et Shimano Di2/EPS (clips externes sans perçage) |
| [`05_poids_cote_7pct.png`](visuels-slides/05_poids_cote_7pct.png) | Graphique | **5** | Temps perdu en côte 7 % (10 km) `75 g` vs `225 g` vs `395 g` vs demi-bidon |
| [`05_collier_6cm_vs_sacoche_18cm.png`](visuels-slides/05_collier_6cm_vs_sacoche_18cm.png) | Graphique | **5** | Comparatif flexion `÷3` et inertie `÷9` (collier `6 cm` vs sacoche `18 cm`) |
| [`05_couple_danseuse_poids.png`](visuels-slides/05_couple_danseuse_poids.png) | Graphique | **5** | Couple en danseuse `0,97 N·m` (`75 g`) vs `5,10 N·m` (`395 g` = `÷5,3×`) |
| [`06_chaine_valeur_qui_touche_quoi.png`](visuels-slides/06_chaine_valeur_qui_touche_quoi.png) | Graphique | **6** | Répartition des `139 € TTC` (Marge prod., BOM, Marge vélociste 35 %, TVA 21 %) |
| [`06_trois_methodes_prix.png`](visuels-slides/06_trois_methodes_prix.png) | Graphique | **6** | Croisement des 3 méthodes (`75,25 €` / `74,67 €` / `82,00 €` → `75,00 € HTVA`) |
| [`06_comparaison_canaux.png`](visuels-slides/06_comparaison_canaux.png) | Graphique | **6** | Comparatif canaux (D2C vs B2B sans grossiste vs B2B avec grossiste `15 %`) |
| [`07_matrice_concurrence_et_dmu.png`](visuels-slides/07_matrice_concurrence_et_dmu.png) | Schéma | **7** | Tableau concurrence (10 acteurs), espace blanc `~71 €` économisés & DMU |
| [`08_frise_pivots_bmc_v1_v3.png`](visuels-slides/08_frise_pivots_bmc_v1_v3.png) | Schéma | **8** | Frise chronologique des pivots `BMC v1 → v2 → v3` et déclencheurs |
| [`08_bmc_v3.png`](visuels-slides/08_bmc_v3.png) | Schéma | **8** | Export haute résolution complet du *BMC for Change v3* |
| [`09_decomposition_bom_43eur.png`](visuels-slides/09_decomposition_bom_43eur.png) | Graphique | **9** | Décomposition détaillée du coût série Pack Pro (`BOM = 43,00 € HTVA`) |
| [`09_ltv_vs_cac_regle_3x.png`](visuels-slides/09_ltv_vs_cac_regle_3x.png) | Graphique | **9** | Ratio `LTV / CAC` B2B (`7,35×`) & D2C (`4,57×`) face au seuil vital `> 3,0×` |
| [`09_point_mort_seuil_rentabilite.png`](visuels-slides/09_point_mort_seuil_rentabilite.png) | Graphique | **9** | Courbe point mort B2B (`750 u./an` = `56 250 € HTVA`) |
| [`10_double_entonnoir.gif`](visuels-slides/10_double_entonnoir.gif) | GIF animé | **10** | Animation du double entonnoir (`180 → 15 → 12 → 9` vélocistes) |
| [`10_double_entonnoir_statique.png`](visuels-slides/10_double_entonnoir_statique.png) | Graphique | **10** | Version statique HD du double entonnoir (secours PDF / PowerPoint) |
| [`11_budget_prototype_finale.png`](visuels-slides/11_budget_prototype_finale.png) | Graphique | **11** | Budget prototype `618,70 € TVAC` vs Labo HENALLUX `497,95 € TVAC` |
| [`12_garde_fou_et_plan_q2.png`](visuels-slides/12_garde_fou_et_plan_q2.png) | Schéma | **12** | Protocole Clients Mystères (`< 20 %` / `> 30 %`) & 4 jalons Q2 |

---

## 5. Répartition de la Défense Orale (Questions Pièges Jury)

> Règle d'or en Q&A : **un seul répondant principal répond immédiatement (20–30 s), un autre peut compléter en 10 s max** si un chiffre précis aide. Ne jamais couper la parole ni dire « on n'y a pas pensé » quand c'est déjà traité !

| Question probable du jury | Répondant principal | Appui | Points clés à sortir sans hésiter |
| :--- | :---: | :---: | :--- |
| **1. « Votre sondage n'a que 17 réponses et surtout des cyclistes route ! »** | **M2** | **M3** | Biais reconnu (`88 %` route, `18 %` vélotaf) ; entretien réel vélotaf M. Capelle ; Vague 2 ciblée `8–10` vélotafeurs/VAE + configurateur web 3D. |
| **2. « Pourquoi un vélociste vendrait votre produit plutôt que Garmin ou Sigma ? »** | **M4** | **M3** | Marge brute `35 %` (`40,21 € HTVA` par Pack Pro) + ventes additionnelles de modules ; **protocole Clients Mystères** (`> 30 %` redirection = bascule D2C + flottes B2B). |
| **3. « Et si un voleur enlève toute la tige de selle ? »** | **M1** | **M4** | Point identifié dans notre backlog sécurité : boîtier verrouillé par Torx maître, étude d'un collier de cadre Torx harmonisé / mini-câble d'ancrage + alerte IMU/sirène `85 dB` immédiate. |
| **4. « `225 g` à `395 g` sous la selle, c'est trop lourd pour les sportifs ! »** | **M1** | — | Physique modélisée : plat `< 0,55 s` sur 10 km ; en côte 7 %, on déclipse en 5 s pour rouler avec la **Base `75 g`** (`+1,19 s` Pro / `+2,13 s` Sportif, couple en danseuse `÷ 5,3×`). |
| **5. « Sur quoi avez-vous calculé votre CAC et votre LTV ? »** | **M4** | **M1** | Évité le piège de la foreuse : en B2B2C, client direct = **vélociste** (`CAC 600 €`, `LTV 4 410 €`, **`7,35×`**). Aussi modélisé en D2C sur le cycliste (`CAC 35 €`, `LTV 159,87 €`, **`4,57×`**). |
| **6. « Comment passez-vous de `139 €` en magasin à `75 €` pour vous ? »** | **M1** | **M4** | `139 € TTC ÷ 1,21` (TVA BE) = `114,88 € HTVA` ; moins `35 %` marge vélociste (`40,21 €`) = **`74,67 € HTVA`** (arrondi **`75,00 €`**, sans grossiste `15 %` qui écraserait à `63,47 €`). |
| **7. « Pourquoi votre prototype coûte `618,70 €` alors que votre BOM est à `43 €` ? »** | **M4** | **M1** | `618,70 € TVAC` (`511,32 € HTVA`) couvre 1 proto 5 modules + jeu de secours + 2 lots SLS/CNC + 15 % imprévus (`497,95 €` avec labo HENALLUX). En série `500–1 000 u.`, injection + PCBA tombent à **`43 € HTVA`**. |
| **8. « Et la légalité (France/Allemagne StVZO, CE/RED, perçage tige carbone) ? »** | **M1** | **M3** | Mode feu fixe intégré (FR/StVZO), marquages CE/RED/RoHS/UN38.3 prévus dans les `24 000 €/an` fixes, et port Di2/EPS externe par 2 clips sans jamais percer le carbone + 4 protections CPL/UVLO. |
