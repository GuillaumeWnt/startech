# Business Model Canvas for Change — Version `v2` *(Pivot Modulaire & Prétotype — Devoir 2)*

- **Date :** 2026-11-26 *(Phase Prétotypage, Sondage Facebook `N = 17`, Veille Concurrence & Retour Coach — Devoir 2)*
- **Schéma visuel associé :** [`bmc-v2.drawio.svg`](bmc-v2.drawio.svg)
- **Versions précédentes conservées :** [`bmc-v1.md`](bmc-v1.md) · [`bmc-v1.drawio.svg`](bmc-v1.drawio.svg) *(voir historique dans [`journal-pivots.md`](../journal-pivots.md))*
- **Évolution majeure par rapport à `v1` :** Abandon du boîtier monobloc tout-en-un imposé au profit d'une **plateforme modulaire progressive « À partir de 49 € TTC » (`cycle'hop`)** sur collier rigide court (`6 cm`), lancement du **prétotype scrollytelling 3D WebGL**, recentrage du *Beachhead* sur les vélotafeurs/VAE, et intégration du **garde-fou coach « produit vitrine » / protocole « Clients Mystères »**.

![Business Model Canvas for Change — Version v2](bmc-v2.drawio.svg)

---

## Déclencheurs Factuels de la Version `v2`

1. **Sondage Facebook V1 (`N = 17` répondants — [`synthese-sondage-v1.md`](../../03-terrain-et-clients/synthese-sondage-v1.md)) :**
   - Note d'intérêt **7,47 / 10** (`15/17 ≥ 7/10`), **82 %** roulent chaque semaine, **88 %** vélo de route (biais d'échantillon à corriger en Vague 2), **67 %** non équipés d'un système similaire.
   - Classement clair des attentes : **Feu stop (71 %)** · **Témoin batterie (59 %)** · **Clignotants + télécommande (59 %)** · **Traceur GPS (35 %)** · **Sacoche rangement (29 %)** · **Batterie SRAM AXS (18 %)**.
   - Verbatim décisif : les clignotants sont jugés vitaux en **vélotaf**, moins prioritaires sur **vélo de route** ; forte attente de simplicité et crainte d'une autonomie faible.
2. **Matrice concurrentielle (`10` concurrents — [`matrice-concurrence.md`](../../05-concurrence-et-marche/matrice-concurrence.md)) :**
   - Marché fragmenté (*Sigma Blaze* 30–45 €, *Magicshine* 45–75 €, *Cosmo Ride* 60–70 €, *Lumos* 110–140 €, *Garmin Varia* 135–199 €, *Invoxia* 110–130 € + 30 €/an, *Knog/AlterLock* 50–130 €, *PowUnity* 199 €, sacoches *Topeak/Ortlieb* 15–70 €).
   - Un cycliste qui achète séparément feu stop/clignotants + sacoche + GPS dépense **~210 € TTC**, encombre sa tige de selle et gère 3 batteries.
3. **Étude ingénierie & physique du poids ([`etude-technologie-et-produit.md`](../../01-ideation/etude-technologie-et-produit.md), [`impact-poids-cycliste.md`](../../01-ideation/impact-poids-cycliste.md)) :**
   - Validation du **Concept B** (collier rigide court `6 cm` : flexion `÷3`, inertie `÷9` vs sacoche sanglée `18 cm`), du **tiroir bi-batterie extractible `2 × 803048` (`2 400 mAh`, bascule `TPS2121`)**, des **glissières queue d'aronde 60° + pogo-pins axiaux dorés**, de la **vis Torx antivol maître** et du passage rapide `75 g` (route) ↔ `225 g` (Pack Pro à vide).
4. **Retour critique du coach Startech :**
   - Alerte sur le piège du **« produit vitrine »** en magasin cycle (un vélociste expose un produit innovant pour attirer les curieux puis redirige l'acheteur vers une marque connue/plus margée) → instauration obligatoire du **protocole « Clients Mystères »** ([`guide-entretien-mom-test-spin.md`](../../03-terrain-et-clients/guide-entretien-mom-test-spin.md)).

---

## Cadrage Stratégique (*VentureLab*)

- **Raison d'Être :** *Rendre la pratique du vélo plus sûre, plus sereine et plus accessible au quotidien afin d'accélérer la transition vers la mobilité douce.*
- **Mon Positionnement (Économique · Environnemental · Social) :**
  - **Économique *(positif)* :** Entrée accessible sous 50 € (`49 € TTC`) et jusqu'à **~71 € économisés** en Pack Complet Pro (`139 €`) par rapport à 3–4 accessoires séparés (`~210 €`).
  - **Environnemental *(positif)* :** Architecture **modulaire et réparable** (tiroir bi-batterie extractible remplaçable `2 × 803048`, modules interchangeables sans jeter le socle) luttant contre l'obsolescence des feux scellés jetables ; soutien au report modal vélotaf.
  - **Social *(positif)* :** Communication claire cycliste ↔ automobiliste (feu stop IMU + clignotants écartés + détection de chute), réduction des accidents d'usagers faibles.

---

## Les 9 Blocs du BMC *(Version `v2` — Après Pivot Modulaire & Retour Coach)*

### 1. Segments de Clientèle (*Désirable — Affiné*)
- **Segment *Beachhead* (P1) — Vélotafeurs quotidiens & propriétaires de VAE (25–55 ans, BE/Benelux/FR) :** douleur maximale (trafic quotidien + valeur vélo 1 500–4 500 € → crainte du vol), validé qualitativement par `E01` (M. Capelle) ; cible **Pack Urbain (94 €)** et **Pack Pro (139 €)**.
- **Segment Secondaire (P2) — Cyclistes Route & Gravel sportifs (35–60 ans) :** majoritaires dans le sondage V1 (`88 %` route), désormais adressables grâce à la **Base légère 75 g (`49 €`)** + option collier 2e vélo (multi-équipement).
- **Segment Niche Premium (P3) — Cyclistes SRAM AXS / Shimano Di2 / Campagnolo EPS (`18 %` V1) :** dock AXS (`+15 €`, `+6 h` secours) & port auxiliaire IP67 Di2/EPS filtré CPL sans percer la tige carbone.
- **Client direct B2B2C — Vélocistes / magasins cycle indépendants :** gérants et vendeurs en Belgique/FR (DMU formalisé dans [`matrice-concurrence.md`](../../05-concurrence-et-marche/matrice-concurrence.md)).

### 2. Proposition de Valeur (*Désirable & Faisable — Pivot Modulaire*)
- **Plateforme arrière modulaire progressive « À partir de 49 € TTC » (`cycle'hop`)** :
  - **Socle Base (`49 € TTC`, `75 g`, `~24 h`) :** feu stop intelligent IMU 6 axes `LSM6DSO` (zéro fil frein, rejet pavés), collier rigide alu `6 cm`, témoin 4 LED, porte basculante IP65 à vis Torx maître, tiroir bi-batterie extractible `2 × 803048` (`2 400 mAh`), USB-C sur vélo ou bureau, 4 caches queue d'aronde 60°, port Di2/EPS IP67.
  - **4 modules à la carte sans cisaillement (queue d'aronde 60° + pogo-pins axiaux dorés) :** Clignotants + téléc. (`+25 €`), Pochette Cordura étanche (`+20 €`), Dock SRAM AXS + capot IP65 (`+15 €`), Traceur GPS GNSS/LTE-M + alarme 85 dB (`+45 €` + `29 €/an`, 1re an. incl.).
  - **Pack Complet Pro groupé (`139 € TTC` vs `154 €` à la carte, remise `-15 €`) :** remplace ~210 € d'accessoires séparés encombrants.
- **Caractère différenciant unique :** Aucun concurrent (Cosmo, Sigma, Garmin, Lumos, Invoxia, Topeak) ne combine feu stop IMU + clignotants + pochette sans masquage + GPS antivol + secours AXS/Di2 sur **1 seul châssis rigide évolutif dès 49 €**.

### 3. Canaux de Distribution (*Désirable · Stratégie Hybride & Garde-Fou*)
- **Canal principal envisagé — B2B2C Vélocistes / Magasins cycle (sans grossiste) :** vente directe aux magasins avec **marge vélociste 35 %** et présentoir démonstrateur comptoir 30 s.
- **Garde-fou « Produit Vitrine » (retour coach) :** campagne obligatoire de **4 à 6 tests « Clients Mystères »** (copains complices en boutique et par téléphone) pour mesurer le taux de recommandation réel vs redirection vers Garmin/Sigma/Cosmo (seuil rouge **> 30 %**).
- **Canal complémentaire / Plan B — Vente directe D2C e-commerce & Flottes B2B :** site web scrollytelling 3D interactif (`code/web/prototype-landing/`, configurateur modulaire en ligne) + piste future leasers vélo entreprise (Cyclis, o2o, Joule).

### 4. Relations avec les Clients (*Désirable · Logique d'Upsell Modulaire*)
- **Prétotypage & co-création :** configurateur 3D en ligne + bêta-test terrain avec M. Capelle et vélotafeurs Vague 2.
- **Logique « Land & Expand » (Fidélisation) :** un cycliste entre sur la **Base à 49 €** (faible risque), installe notre châssis sur son vélo, puis revient acheter des modules (clignotants à l'hiver, pochette, GPS sur son prochain VAE) et un 2e collier → fidélisation naturelle côté cycliste **et** réassort récurrent côté vélociste.
- **SAV facilité :** tiroir batterie extractible et modules clipsables remplaçables individuellement.

### 5. Flux de Revenus (*Viable · Architecture Tarifaire Modulaire*)
- **Vente matérielle multi-paliers (TTC indicatif) :** `49 €` (Base) · `74 €` (+Clignotants) · `94 €` (Pack Urbain) · `109 €` (+AXS) · **`139 €` (Pack Complet Pro bundle)** vs `154 €` à la carte.
- **Ventes additionnelles & réassort :** modules à l'unité, colliers 2e vélo, tiroirs bi-batterie de rechange.
- **Revenu récurrent (SaaS/connectivité) :** abonnement GPS LTE-M **`29 €/an`** *(1re année incluse pour lever la friction d'achat)*.
- *(Chiffrage définitif des 3 méthodes de prix producteur HTVA, CAC, LTV et point mort à consolider en `v3`.)*

### 6. Ressources Clés (*Faisable · Enrichies*)
- **Techniques & numériques existantes :** modèle CAO 3D complet Blender (`7` fichiers `.glb`, architecture interne inversée cotée au dixième de mm), prétotype web scrollytelling 3D WebGL, étude physique du poids Python (`code/src/startech_tools/physique_velo.py`).
- **Humaines :** équipe 1MA Automatisation HENALLUX (électronique embarquée, IMU/Kalman, gestion énergie `TPS2121`, CPL Di2, CAO).
- **Commerciales :** protocole terrain *Mom Test* / *SPIN* + protocole « Clients Mystères » + présentoir démo.

### 7. Activités Clés (*Faisable · Orientées Validation*)
- **Validation marché Vague 2 :** prétotypage web 3D (mesure consentement à payer par palier), 8–10 interviews vélotafeurs/VAE, et **4–6 tests « Clients Mystères »** en magasins cycle.
- **Ingénierie & prototypage physique :** conception PCB (`49 × 33 mm`), filtrage IMU `LSM6DSO`, impression SLS/CNC boîtier + collier rigide, tests d'étanchéité IP65 et d'endurance terrain.
- **Animation commerciale B2B2C / D2C :** formation argumentaire 30 s des vélocistes + contenu démonstrateur 3D.

### 8. Partenaires Clés (*Faisable*)
- **Accompagnement & tests :** HENALLUX Arlon (labos 3D/électronique/mécanique), coachs Startech / VentureLab, bêta-testeurs terrain (M. Capelle, clubs vélo).
- **Sous-traitance & composants :** fabricants PCB/PCBA (JLCPCB/AISLER), distributeurs composants (Mouser/DigiKey/NKON), fournisseurs impression SLS / CNC / textile Cordura, opérateur IoT eSIM LTE-M.
- **Distribution :** vélocistes indépendants partenaires (auditables), puis centrales / leasers vélo entreprise.

### 9. Structure des Coûts (*Viable · Pré-chiffrage Modulaire*)
- **Coûts variables par module (BOM HTVA cible 500–1 000 u.) :** Base `18,00 €` + Clignotants `6,50 €` + Pochette `4,50 €` + AXS `2,50 €` + GPS `11,50 €` = **`43,00 € HTVA`** pour le Pack Complet Pro.
- **Coûts fixes à chiffrer en `v3` :** outillage injection/CNC amorti, certifications CE / RED / RoHS / UN38.3, hébergement app/serveur, marketing & kits démo vélocistes, budget prototype finale.

---

## Extensions Durables (*VentureLab*)

- **Réaffectation des Bénéfices :** Réinvestissement prioritaire dans la certification conformité multi-pays (StVZO/France/CE), l'écoconception (plastiques recyclés/réparabilité tiroir batterie) et le développement de fonctions sécurité gratuites par mise à jour (détection de chute IMU).
- **Gouvernance :** Équipe fondatrice HENALLUX + consultation structurée des bêta-testeurs (retours terrain sur ergonomie/sécurité) et des vélocistes pilotes (retours SAV et marge).
