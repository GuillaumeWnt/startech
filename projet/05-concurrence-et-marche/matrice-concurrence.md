# Matrice Concurrentielle, DMU & Chaîne de Valeur — Dispositif Arrière Vélo

> Veille réalisée en novembre 2026 pour positionner notre dispositif arrière intelligent tout-en-un (feu stop + clignotants + rangement/batterie + géolocalisation).  
> **Visuels concepts de référence :**
> - Concept A (rails de selle) : `../../ressources/928490133_1107046488836816_524695747840001484_n.jpg`
> - Concept B (collier rigide tige de selle — piste privilégiée) : `../../ressources/929939451_1127892043475870_666130925859017241_n.jpg`
> - Concept C (mise en situation urbaine) : `../../ressources/931777778_1621071972633548_4967931427364776232_n.jpg`

---

## 1. Tableau Comparatif Concurrence (`devoir2.txt`)

Aucun acteur majeur ne combine aujourd'hui **à la fois** feu stop intelligent, clignotants directionnels, sacoche de dépannage rigide (chambre à air / batterie de secours) et traceur GPS dans un seul ensemble modulaire sur tige de selle. Les cyclistes doivent aujourd'hui empiler **3 à 4 accessoires séparés** (et autant de chargeurs et supports qui se gênent sous la selle !).

| Produit / Marque | Catégorie | Feu stop auto | Clignotants (téléc.) | Rangement / Batterie secours | Traceur GPS / Antivol | Prix public TTC constaté | Abonnement | Forces / Limites principales |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **Notre Concept (Core / Pro modulaire)** | **Tout-en-un modulaire tige de selle** | ✅ | ✅ *(sans fil)* | ✅ *(pochette clippable + option AXS)* | ✅ *(version Pro / option)* | **89 € (Core) / 139 € (Pro)** *(hypothèse)* | **0 € (Core) / ~30 €/an (GPS Pro)** | **Force :** 1 seul support rigide propre sous selle, 1 charge USB-C, modulable. **Défi :** poids, autonomie, simplicité, certification CE. |
| **Cosmo Ride** *(Cosmo Connected)* | Feu connecté urbain | ✅ | ✅ | ❌ | ⚠️ *(alerte chute via smartphone, pas GPS antivol autonome)* | **60 – 70 €** | 0 € *(options app)* | Pionnier urbain, détection de chute appréciée ; pas de rangement ni d'antivol GPS autonome. |
| **Sigma Blaze** *(Flash / Link)* | Feu stop simple | ✅ | ❌ | ❌ | ❌ | **30 – 45 €** | 0 € | Homologué **StVZO**, léger (25 g), très fiable et abordable ; aucune autre fonction. |
| **Magicshine Seemee 200 / 300** | Feu arrière ultra-puissant | ✅ | ❌ | ❌ | ❌ | **45 – 75 €** | 0 € | Très lumineux (200–300 lm), projection lumineuse au sol (*Optitracing*) ; pas de clignotants ni GPS/rangement. |
| **Lumos Firefly** *(pack 2x + téléc.)* | Feux modulaires aimantés | ✅ | ✅ | ❌ | ❌ | **~45 €/feu** (**110 – 140 €** le pack complet) | 0 € | Modulaire, synchro multi-feux, charge Qi ; cher en pack complet, aucun rangement ni antivol. |
| **Overade Blinxi / OxiTurn** | Clignotants casque/vélo | ❌ *(selon pack)* | ✅ | ❌ | ❌ | **45 – 60 €** | 0 € | Télécommande sonore pratique ; pensé surtout pour le casque, pas de rangement ni GPS. |
| **Garmin Varia RTL515** / **Wahoo Trackr Radar** | Radar véhicules + feu | ⚠️ *(Wahoo oui)* | ❌ | ❌ | ❌ | **135 – 199 €** | 0 € | Référence absolue chez les cyclistes route (détection voitures à 140 m) ; pas de clignotants, ni rangement, ni antivol. |
| **Invoxia Bike Tracker** | Traceur antivol (catadioptre) | ❌ | ❌ | ❌ | ✅ *(LoRa/Sigfox)* | **110 – 130 €** | 3 ans inclus puis **~30 €/an** | Discret sur tige de selle, bonne autonomie ; aucun éclairage actif ni rangement. |
| **Knog Scout** / **AlterLock** | Alarme + traceur porte-bidon | ❌ | ❌ | ❌ | ✅ *(Find My ou 4G)* | **50 – 60 €** *(Knog)* / **110 – 130 €** *(AlterLock)* | 0 € *(Apple only)* / **~40 €/an** | Alarme 85 dB dissuasive ; Knog réservé iPhone ; ne gère pas l'éclairage. |
| **PowUnity BikeTrax** | Traceur interne VAE | ❌ | ❌ | ❌ | ✅ *(GPS + eSIM)* | **~199 €** | 1 an inclus puis **~40 €/an** | Invisible (dans le moteur VAE) ; réservé VAE, installation technique. |
| **Topeak Aero Wedge / Ortlieb Saddle-Bag / Decathlon** | Sacoche de selle | ❌ *(juste un passant)* | ❌ | ✅ *(chambre/outils)* | ❌ | **15 – 70 €** | 0 € | Étanches et éprouvées ; **masquent souvent le feu arrière** ou obligent à clipser un feu instable qui fausse les accéléromètres ! |

> **Constat économique fort pour le pitch :** un cycliste qui achète séparément un feu stop + clignotants (~65 €), une sacoche de selle de qualité (~35 €) et un traceur GPS (~110 €) paie **~210 € TTC**, encombre toute sa tige de selle (la sacoche cache souvent le feu !) et doit gérer **3 batteries/supports différents**.

---

## 2. Segment *Beachhead* & DMU (*Decision Making Unit*)

Le sondage V1 (`projet/03-terrain-et-clients/synthese-sondage-v1.md`) montre deux segments très distincts à arbitrer :

1. **Segment Beachhead recommandé — Vélotafeurs quotidiens & propriétaires de VAE (25–55 ans, Belgique / Benelux / France) :**
   - **Douleur maximale :** circulent dans le trafic dense (pénombre, carrefours, freinages brusques), possèdent un vélo cher (1 500–4 500 € → forte crainte du vol → valeur du GPS) et veulent arriver prêts en cas de crevaison sans multiplier les accessoires.
2. **Segment secondaire (Niche passionnée) — Cyclistes Route / Gravel réguliers (35–60 ans) :**
   - Très sensibles au **feu stop** (roulage en peloton / routes secondaires), à l'esthétique compacte sous selle et à la **compatibilité batterie de réserve (SRAM AXS / chambre à air)** ; moins demandeurs de clignotants que les vélotafeurs.

### DMU (*Decision Making Unit*)

| Modèle de vente | Qui utilise ? | Qui décide ? | Qui paie (*notre client direct*) ? | Qui influence ? |
| :--- | :--- | :--- | :--- | :--- |
| **Canal 1 — Vente directe (B2C e-commerce)** | Le cycliste | Le cycliste | **Le cycliste** | Amis cyclistes, clubs, YouTube/tests vélo, employeur (plan mobilité) |
| **Canal 2 — Magasins vélo / Vélocistes (B2B2C)** | Le cycliste | Le cycliste (en magasin) & le gérant (référencement) | **Le vélociste / la chaîne sport** | Mécaniciens vélo, acheteurs centrales (Decathlon, AS Adventure, Lucien, Bike Republic) |
| **Canal 3 (Futur) — Flottes / Leasing vélo entreprise (B2B)** | Salariés vélotafeurs | Responsable mobilité / RH | **L'entreprise ou le leaser vélo** *(ex. Cyclis, o2o, Joule en Belgique)* | Assureurs vélo (réduction vol/accident) |

---

## 3. Chaîne de Valeur du Secteur Cycle (Belgique / Europe)

D'après la veille sectorielle cycle Belgique/Europe, les détaillants physiques prennent classiquement **30 % à 40 % de marge brute** sur les accessoires vélo (hors TVA 21 %).

- **Exemple en canal B2B2C (Vélociste sans grossiste) :**
  - Prix public affiché TTC : **129,00 €** → HTVA (TVA 21 % BE) = **106,61 €**
  - Marge vélociste (35 % sur PV HTVA) : **-37,31 €** → **Notre prix producteur HTVA = 69,30 €**
- **Exemple en canal B2B2C (Grossiste 15 % + Détaillant 35 %) :**
  - **Notre prix producteur HTVA ≈ 58,90 €** *(soit moins de la moitié du prix public TTC !)*
- **Exemple en canal Direct (D2C e-commerce) :**
  - Prix public TTC **129,00 €** → **Notre revenu net HTVA = 106,61 €** *(mais CAC marketing plus élevé et gestion logistique unitaire à supporter).*

Ces scénarios sont chiffrés et comparés automatiquement dans [`projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml`](../06-finance-et-entonnoirs/hypotheses-financieres.yaml) et [`code/notebooks/01-modele-financier-startech.ipynb`](../../code/notebooks/01-modele-financier-startech.ipynb).
