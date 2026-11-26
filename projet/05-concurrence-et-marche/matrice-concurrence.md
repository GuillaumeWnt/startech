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
| **Notre Concept (Plateforme modulaire 49 €+)** | **Tout-en-un modulaire tige de selle** | ✅ *(inclus dès 49 €)* | ✅ *(module +25 €, téléc. sans fil)* | ✅ *(pochette +20 €, dock AXS +15 €)* | ✅ *(module GPS +45 €)* | **À partir de 49 €** *(74 € +Cligno · 94 € +Pochette · **139 € Pack Pro complet** vs 154 € à la carte)* | **0 € (sans GPS) / 29 €/an** *(1re année incluse)* | **Force :** prix d'appel accessible (49 €), 1 seul support rigide sous selle, 1 charge USB-C, évolution à la carte. **Défi :** poids complet (225 g), autonomie, simplicité, risque « produit vitrine » en boutique. |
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

- **Palier d'entrée — Socle Base (`49,00 € TTC`, BOM `18,00 € HTVA`) :**
  - **Direct D2C :** HTVA = **40,50 €** → marge brute producteur = **22,50 €** *(avant logistique)*.
  - **Canal Vélociste (marge 35 % sur PV HTVA) :** marge vélociste = **14,17 €** → **prix producteur HTVA = 26,32 €** → marge producteur = **8,32 €**.
- **Palier phare — Pack Complet Pro groupé (`139,00 € TTC`, BOM `43,00 € HTVA`, vs `154,00 €` à la carte) :**
  - **Canal B2B2C (Vélociste sans grossiste, marge 35 %) :** HTVA = **114,88 €** · Marge vélociste = **40,21 €** → **prix producteur HTVA = 74,67 €** (marge brute unitaire = **31,67 €**).
  - **Canal B2B2C (Grossiste 15 % + Détaillant 35 %) :** **prix producteur HTVA ≈ 63,47 €** *(moins de la moitié du prix public TTC !)*.
  - **Canal Direct (D2C e-commerce) :** revenu net HTVA = **114,88 €** → marge brute = **71,88 €** *(mais CAC marketing et logistique unitaire à supporter)*.

Ces scénarios et l'ensemble des paliers modulaires (`49 €`, `74 €`, `94 €`, `139 €`) sont chiffrés et comparés automatiquement dans [`projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml`](../06-finance-et-entonnoirs/hypotheses-financieres.yaml) et [`code/notebooks/01-modele-financier-startech.ipynb`](../../code/notebooks/01-modele-financier-startech.ipynb).

---

## 4. Risque Distribution B2B2C : le Piège du « Produit Vitrine » & Parade « Clients Mystères »

> **Avertissement du coach Startech :** même avec un concept très différenciant sur papier, un magasin vélo peut référencer notre produit uniquement comme **« produit d'appel / vitrine »** pour attirer des curieux, puis **rediriger systématiquement l'acheteur vers une marque concurrente** (Garmin, Sigma, Cosmo, Knog) plus rentable ou plus familière pour le vendeur.

- **Pourquoi la modularité (`À partir de 49 €`) aide à contrer ce risque :** un prix d'entrée accessible à **49 € TTC** limite la friction de premier achat en boutique tout en laissant au vélociste **35 % de marge brute** (soit **40,21 € HTVA** par Pack Pro vendu) et un **potentiel de ventes additionnelles** (modules `+Clignotants`, `+Pochette`, `+AXS`, `+GPS` lors de visites ultérieures).
- **Vérification terrain obligatoire (« Clients Mystères ») :** envoyer des **copains complices** en boutique et par téléphone pour tester anonymement ce que les vendeurs conseillent réellement face aux concurrents. Voir le protocole complet, les scripts et les seuils de décision dans [`guide-entretien-mom-test-spin.md`](../03-terrain-et-clients/guide-entretien-mom-test-spin.md).
- **Plan B stratégique si redirection > 30 % :** prioriser la **vente directe D2C** (via le configurateur 3D en ligne) et les **partenariats flottes / leasing vélo entreprise (B2B)** où l'intermédiaire vendeur ne détourne pas le choix final.
