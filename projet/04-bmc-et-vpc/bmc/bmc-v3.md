# Business Model Canvas for Change — Version `v3` *(Modèle Financier Consolidé — Devoir 3)*

- **Date :** 2026-12-01 *(Phase Finance Séance 5, Stratégie Prix 3 Méthodes, CAC/LTV, Double Entonnoir & Budget Prototype Finale — Devoir 3)*
- **Schéma visuel associé :** [`bmc-v3.drawio.svg`](bmc-v3.drawio.svg)
- **Versions précédentes conservées :** [`bmc-v1.md`](bmc-v1.md) (`bmc-v1.drawio.svg`) · [`bmc-v2.md`](bmc-v2.md) (`bmc-v2.drawio.svg`) *(voir historique complet dans [`journal-pivots.md`](../journal-pivots.md))*
- **Source financière unique :** Tous les chiffres ci-dessous sont calculés sans duplication depuis [`hypotheses-financieres.yaml`](../../06-finance-et-entonnoirs/hypotheses-financieres.yaml) via [`code/src/startech_tools/finance.py`](../../../code/src/startech_tools/finance.py) et vérifiés par `uv run pytest`, complétés par [`budget-prototype-finale.md`](../../06-finance-et-entonnoirs/budget-prototype-finale.md).
- **Évolution majeure par rapport à `v2` :** Chiffrage complet et auditable du modèle économique (croisement des **3 méthodes de prix**, rentabilité détaillée de chaque palier `49 € → 139 €`, **CAC & LTV > 3× CAC** sur le client direct en B2B2C `7,35×` et en D2C `4,57×`, **double entonnoir** quantifié, **point mort** et **budget prototype finale à `618,70 € TVAC`**).

![Business Model Canvas for Change — Version v3](bmc-v3.drawio.svg)

---

## Cadrage Stratégique (*VentureLab*)

- **Raison d'Être :** *Rendre la pratique du vélo plus sûre, plus sereine et plus accessible au quotidien afin d'accélérer la transition vers la mobilité douce.*
- **Mon Positionnement (Économique · Environnemental · Social) :**
  - **Économique *(positif)* :** Modèle rentable dès la Base (`49 € TTC`), **~71 € économisés** en Pack Pro (`139 €` vs `~210 €` d'accessoires séparés), et partage équitable de la valeur avec les vélocistes locaux (**35 % de marge brute**, soit `40,21 € HTVA` par Pack Pro).
  - **Environnemental *(positif)* :** Écoconception modulaire anti-obsolescence : **tiroir bi-batterie extractible et remplaçable (`2 × 803048`)**, modules remplaçables individuellement, conformité RoHS/DEEE, catalyseur du report modal voiture → vélo.
  - **Social *(positif)* :** Sécurité active des usagers faibles (feu stop IMU 6 axes sans faux positifs + clignotants écartés + détection de chute IMU) et lutte contre le vol de vélos/VAE.

---

## Les 9 Blocs du BMC *(Version `v3` — Consolidée & Chiffrée)*

### 1. Segments de Clientèle (*Désirable*)
- **Segment *Beachhead* usager (P1) :** **Vélotafeurs quotidiens & propriétaires de VAE (25–55 ans, BE/Benelux/FR)** — besoin critique trafic + vol (vélo 1 500–4 500 €), cible **Pack Urbain (`94 €`)** et **Pack Complet Pro (`139 €` + GPS `29 €/an`)** ; ancrage terrain `E01` (M. Christian Capelle).
- **Segment Secondaire (P2) :** **Cyclistes Route & Gravel sportifs réguliers (35–60 ans)** — majoritaires dans le sondage V1 (`88 %` route, `82 %` ≥ 1×/sem.), cible **Base légère `49 €` (`75 g`)** + collier 2e vélo.
- **Segment Niche Premium (P3) :** **Cyclistes équipés groupes électroniques SRAM AXS / Shimano Di2 / Campagnolo EPS (`18 %` V1)** — cible **Base + Dock AXS (`+15 €`)** ou port auxiliaire IP67 Di2/EPS filtré CPL + Pack Pro.
- **Client direct B2B2C (DMU) :** **Vélocistes / magasins cycle indépendants** (payeur direct qui signe les commandes de stock, `18 u./an` en moyenne) ; en canal D2C / Plan B, le **cycliste final** est client direct ; en canal futur B2B, **flottes & leasers vélo entreprise** (Cyclis, o2o, Joule).

### 2. Proposition de Valeur (*Désirable & Faisable*)
- **Plateforme arrière modulaire progressive `SIGNAL R1` (« À partir de 49 € TTC ») :**
  - **Socle `base` (`49,00 € TTC`, `75 g`, `24 h`) :** feu stop IMU 6 axes `LSM6DSO` (rejet pavés/pentes, zéro fil frein), collier rigide alu `6 cm` (flexion `÷3`, inertie `÷9`), porte basculante IP65 à **vis Torx antivol maître**, tiroir bi-batterie extractible `2 × 803048` (`2 400 mAh`, bascule `TPS2121 < 10 µs`), USB-C sur vélo ou bureau, témoin 4 LED, 4 caches queue d'aronde 60°, port auxiliaire Di2/EPS IP67 (4 protections CPL/UVLO).
  - **4 modules IP65 clipsables sur glissières queue d'aronde 60° + pogo-pins axiaux dorés (zéro cisaillement) :**
    - `clignotants` (`+25 €`, `+35 g`) : chevrons ambre G/D + télécommande guidon 2 boutons (gants, coupure auto gyro) ;
    - `pochette` (`+20 €`, `+70 g`) : Cordura étanche ~0,5 L sous châssis (feu non masqué, zip sans clé Torx) ;
    - `adaptateur_axs` (`+15 €`, `+20 g`, `+6 h` secours) : dock SRAM AXS DC-DC bidirectionnel + capot IP65 `+2,8 mm` ;
    - `gps` (`+45 €`, `+25 g`) : GNSS + LTE-M + eSIM + **alarme 85 dB** + détection de chute (`29 €/an`, 1re année incluse).
  - **Pack Complet Pro groupé (`139,00 € TTC`, `225 g`, remise `-15 €` vs `154 €` à la carte) :** ~71 € moins cher que 3–4 accessoires séparés (~210 € TTC) avec 1 seul support et 1 seule charge.

### 3. Canaux de Distribution (*Désirable · Entonnoir 1 — Acquérir*)
- **Canal principal B2B2C — Vente directe aux vélocistes (sans grossiste) :** élimine le maillon grossiste (`15 %`) qui ferait chuter le prix producteur de `74,67 €` à `63,47 € HTVA`, tout en laissant **35 % de marge brute** au magasin (`40,21 € HTVA` / Pack Pro).
  - *Entonnoir 1 B2B quantifié (`hypotheses-financieres.yaml`) :* **`180`** vélocistes identifiés BE/FR → **`55`** RDV/démos produit (`30,6 %`) → **`28`** tests boutique/devis (`50,9 %`) → **`15`** vélocistes acquis/an (`8,3 %` global).
  - *5 phases :* 1. Sensibilisation (salons cycle, démarchage, config. 3D) → 2. Évaluation (kit démo comptoir 30 s) → 3. Achat (commande B2B + présentoir) → 4. Livraison directe → 5. SAV modules/batteries.
  - **Garde-fou « Produit Vitrine » :** **4 à 6 audits « Clients Mystères »** anonymes (copains complices en magasin et téléphone). Si redirection vendeur **> 30 %**, bascule prioritaire vers le **Plan B D2C** et les **flottes B2B**.
- **Canal complémentaire / Plan B — D2C e-commerce :** site web scrollytelling 3D interactif (`code/web/prototype-landing/`), réseaux sociaux vélo, créateurs YouTube/Strava, livraison Colis BE/FR (`6,50 € HTVA`).

### 4. Relations avec les Clients (*Désirable · Entonnoir 2 — Fidéliser*)
- **Entonnoir 2 B2B (Fidélisation vélocistes — durée de vie moyenne `3 ans`) :** **`15`** vélocistes acquis → **`12`** en réassort régulier `18 u./an` (`80 %`) → **`9`** en ventes croisées accessoires & packs Pro AXS/GPS (`60 %`, générant `120 €/an` HTVA de réassort accessoires par magasin).
- **Entonnoir 2 Usager (Upsell modulaire « Land & Expand ») :** entrée facile sur la **Base 49 €** → montée en gamme vers Clignotants (`+25 €`), Pochette (`+20 €`), AXS (`+15 €`), GPS (`+45 €` + abonnement `29 €/an`, ~50 % d'adoption/renouvellement visée après an 1) + colliers 2e vélo et tiroirs batterie de rechange.
- **Relation & SAV :** support technique dédié vélocistes, application mobile (alertes GPS/chute, état batterie), communauté bêta-testeurs (dès M. Capelle).

### 5. Flux de Revenus (*Viable · Pricing 3 Méthodes & LTV > 3 × CAC*)

#### A. Croisement des 3 méthodes de prix sur le Pack Complet Pro (`139,00 € TTC` = `114,88 € HTVA`, TVA 21 % BE)
| Méthode Startech (Séance 5) | Calcul exact (`startech_tools.finance`) | Résultat HTVA |
| :--- | :--- | :---: |
| **1. Coût + marge (`+75 %` sur BOM)** | `43,00 € × 1,75` | **75,25 €** |
| **2. Remonter la chaîne (vélociste `35 %`, sans grossiste)** | `139,00 / 1,21 × (1 - 0,35)` *(marge vélociste = `40,21 €`)* | **74,67 €** |
| **3. Valeur perçue (~210 € séparés ramené prod.)** | Estimation ancrage valeur marché | **82,00 €** |
| **Moyenne indicative / Prix producteur retenu** | Moyenne = `77,31 €` → **Tarif facturé vélociste retenu** | **75,00 € HTVA** |

#### B. Rentabilité par palier du catalogue modulaire (`TVA 21 %`, marge vélociste `35 %`)
| Palier | Prix TTC | Prix HTVA | BOM HTVA | Prix prod. B2B | Marge B2B *(HTVA / %)* | Marge D2C *(HTVA / %)* | Poids | Abonnement |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Base (Feu stop seul)** | 49,00 € | 40,50 € | 18,00 € | 26,32 € | 8,32 € *(31,6 %)* | 22,50 € *(55,6 %)* | 75 g | 0 € |
| **Core + Clignotants** | 74,00 € | 61,16 € | 24,50 € | 39,75 € | 15,25 € *(38,4 %)* | 36,66 € *(59,9 %)* | 110 g | 0 € |
| **Pack Urbain** | 94,00 € | 77,69 € | 29,00 € | 50,50 € | 21,50 € *(42,6 %)* | 48,69 € *(62,7 %)* | 180 g | 0 € |
| **⭐ Pack Complet Pro (Bundle)** | **139,00 €** | **114,88 €** | **43,00 €** | **74,67 €** *(ret. 75 €)* | **31,67 €** *(42,4 %)* | **71,88 €** *(62,6 %)* | **225 g** | **29 €/an** *(an 1 incl.)* |
| *Pack Complet à la carte* | *154,00 €* | *127,27 €* | *43,00 €* | *82,73 €* | *39,73 € (48,0 %)* | *84,27 € (66,2 %)* | *225 g* | *29 €/an (an 1 incl.)* |

#### C. Unit Economics (`LTV > 3 × CAC` validé sur les deux canaux)
- **Canal principal B2B2C (Client direct = Vélociste partenaire) :**
  - **LTV = `4 410,00 €`** (`[75,00 € × 18 u./an + 120,00 €/an accessoires] × 3 ans`) · **CAC = `600,00 €`** (`9 000 € / 15` magasins) → **Ratio `LTV / CAC = 7,35×`** (**✅ > 3×**) *(avec `74,67 €` exacts : LTV `4 392,18 €`, ratio `7,32×`)*.
- **Canal alternatif / Plan B D2C e-commerce (Client direct = Cycliste final) :**
  - **LTV = `159,87 €`** (`[114,88 € × 0,3333 + 15,00 €/an abon. GPS moyen] × 3 ans`) · **CAC = `35,00 €`** (`10 500 € / 300` cyclistes) → **Ratio `LTV / CAC = 4,57×`** (**✅ > 3×**).

### 6. Ressources Clés (*Faisable*)
- **Ingénierie & Propriété intellectuelle :** CAO industrielle 3D Blender (`7` `.glb`), architecture interne inversée (cavité `~70 cm³`, `2 × 803048`, `TPS2121`, filtre CPL Di2, pogo-pins axiaux), firmware IMU `LSM6DSO`, modèle financier/physique Python (`code/src/startech_tools/`), prétotype WebGL 3D.
- **Humaines :** Équipe 1MA Automatisation HENALLUX (électronique, mécatronique, software, pilotage business).
- **Financières :** Budget prototype finale **`618,70 € TVAC`** (`497,95 €` avec labo HENALLUX) ; besoin d'amorçage industriel pour couvrir les `24 000 €/an` de coûts fixes de lancement.

### 7. Activités Clés (*Faisable*)
- **Prototypage & industrialisation :** réalisation du prototype fonctionnel 5 modules pour la finale, tests terrain (dont M. Capelle), certification CE/RED/RoHS/UN38.3, pilotage sous-traitance PCBA/injection/Cordura.
- **Exécution du Double Entonnoir :** prospection B2B vélocistes (180 cibles → 15 partenaires/an), audits « Clients Mystères », animation D2C (configurateur 3D, contenus vidéo), gestion réassorts & abonnement eSIM GPS.

### 8. Partenaires Clés (*Faisable*)
- **Académiques & R&D :** HENALLUX Arlon (labos 3D, électronique, CNC), coachs Startech / VentureLab, bêta-testeurs (M. Capelle, vélotafeurs Vague 2).
- **Industriels :** JLCPCB / AISLER (PCB/PCBA), Mouser / DigiKey / NKON (CMS, `LSM6DSO`, `TPS2121`, LiPo `803048`), mouliste/injecteur ABS-PC & usineur CNC, atelier textile Cordura, opérateur IoT eSIM (LTE-M), laboratoire essais CE/RED.
- **Commerciaux :** Vélocistes partenaires BE/FR, créateurs média vélo, puis futurs leasers vélo entreprise (Cyclis, o2o, Joule) & assureurs vélo.

### 9. Structure des Coûts (*Viable · Coûts Fixes, BOM, CAC & Point Mort*)
- **Coûts variables unitaires (BOM série 500–1 000 u., HTVA) :**
  - `base` **`18,00 €`** · `clignotants` **`+6,50 €`** · `pochette` **`+4,50 €`** · `adaptateur_axs` **`+2,50 €`** · `gps` **`+11,50 €`** = **`43,00 € HTVA`** pour le Pack Complet Pro *(+ `6,50 €` logistique colis en D2C → `49,50 €`)* ; détail complet dans [`hypotheses-financieres.yaml`](../../06-finance-et-entonnoirs/hypotheses-financieres.yaml).
- **Coûts d'acquisition annuels :** **`9 000 €/an`** en B2B (`CAC = 600,00 €` / vélociste) ou **`10 500 €/an`** en D2C (`CAC = 35,00 €` / cycliste).
- **Coûts fixes annuels phase lancement Belgique :** **`24 000,00 €/an`** (outillage amorti, certification CE/RED amortie, serveur/app, assurances, R&D).
- **Point mort (seuil de rentabilité sur Pack Pro) :**
  - **Canal B2B vélocistes (`75,00 €` HTVA, marge unit. `32,00 €`) :** **`750` Pack Pro/an** (`CA = 56 250,00 € HTVA`, soit ~42 magasins à 18 u./an) *(à `74,67 €` exacts : `758` u. / `56 586,04 € HTVA`)*.
  - **Canal D2C e-commerce (`114,88 €` HTVA, marge unit. `65,38 €`) :** **`368` Pack Pro/an** (`CA = 42 170,69 € HTVA`).
  - **Mix hybride réaliste (B2B + D2C) :** abaisse le point mort autour de **500–580 unités/an** dès l'année 1–2.
- **Budget prototype de présentation finale (`devoir3.txt` point 4) :** **`618,70 € TVAC`** (`511,32 € HTVA`, dont `80,70 €` d'imprévus 15 % ; `497,95 € TVAC` avec mutualisation labo HENALLUX) — voir [`budget-prototype-finale.md`](../../06-finance-et-entonnoirs/budget-prototype-finale.md).

---

## Extensions Durables (*VentureLab*)

- **Réaffectation des Bénéfices :** Réinvestissement prioritaire dans : (1) la certification sécurité & conformité européenne (CE/RED/StVZO/UN38.3), (2) l'écoconception (boîtiers polymères recyclés, programme de recyclage des tiroirs LiPo `803048`), (3) le financement de kits démo pour associations cyclistes / campagnes de sécurité vélo scolaires.
- **Gouvernance :** Structure sociétaire portée par l'équipe fondatrice (statut étudiant-entrepreneur VentureLab / SRL au lancement), complétée par un **comité consultatif usagers & vélocistes** (bêta-testeurs comme M. Capelle + gérants magasins pilotes) associé aux arbitrages sécurité, réparabilité et conditions commerciales.
