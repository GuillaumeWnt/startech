# Justification des Modules, Tarification Progressive & Alternatives Étudiées

> **Rôle du document :** Capitaliser les arbitrages produit, tarifaires, mécaniques et électroniques qui fondent l'architecture **modulaire progressive (« À partir de 49 € TTC »)** du dispositif arrière vélo Startech.  
> **Source chiffrée unique :** [`../06-finance-et-entonnoirs/hypotheses-financieres.yaml`](../06-finance-et-entonnoirs/hypotheses-financieres.yaml) (`catalogue_modulaire`).  
> **Documents liés :**
> - Sondage terrain V1 (`N = 17`) : [`../03-terrain-et-clients/synthese-sondage-v1.md`](../03-terrain-et-clients/synthese-sondage-v1.md)
> - Veille concurrence & chaîne de valeur : [`../05-concurrence-et-marche/matrice-concurrence.md`](../05-concurrence-et-marche/matrice-concurrence.md)
> - Étude technologique & architecture interne : [`etude-technologie-et-produit.md`](etude-technologie-et-produit.md) *(synchronisée avec `docs/architecture-interne-et-interfaces.md` du projet Blender externe `04_velo_stop_modulaire`)*
> - **Analyse physique de l'impact du poids sur le cycliste (conduite & chronos) :** [`impact-poids-cycliste.md`](impact-poids-cycliste.md) *(modèle Python + notebook [`../../code/notebooks/03-impact-poids-cycliste.ipynb`](../../code/notebooks/03-impact-poids-cycliste.ipynb))*
> - Pistes de réflexion & backlog d'améliorations : [`../07-pistes-amelioration/pistes-reflexion-et-ameliorations.md`](../07-pistes-amelioration/pistes-reflexion-et-ameliorations.md)
> - Visuels concepts de référence : `ressources/928490133_1107046488836816_524695747840001484_n.jpg` *(Concept A)*, `ressources/929939451_1127892043475870_666130925859017241_n.jpg` *(Concept B)*, `ressources/931777778_1621071972633548_4967931427364776232_n.jpg` *(Concept C)*

---

## 1. Pourquoi une Tarification Modulaire Progressive (« À partir de 49 € TTC ») ?

Lors de l'analyse initiale, proposer un bloc unique tout-en-un imposé autour de **129–139 € TTC** posait trois problèmes majeurs mis en lumière par le sondage V1 (`N = 17`) et la veille concurrentielle :

1. **Barrière psychologique d'entrée :** un cycliste qui cherche d'abord un bon feu stop (71 % des votes) hésite à dépenser 139 € d'emblée auprès d'une jeune marque inconnue, alors que *Sigma Blaze* coûte 30–45 € et *Magicshine Seemee* 45–75 €. Afficher **« À partir de 49 € TTC »** fait tomber cette barrière sous le seuil psychologique des **50 €**.
2. **Hétérogénéité Route vs Vélotaf :** un verbatim clé du sondage V1 souligne que *les clignotants sont vitaux en vélotaf mais moins prioritaires sur vélo de route*, tandis que les cyclistes route/gravel recherchent avant tout **légèreté (75 g)**, compacité sous selle et parfois le **dock batterie SRAM AXS** (18 % des votes) ou l'alimentation auxiliaire **Shimano Di2 / Campagnolo EPS**.
3. **Levier de fidélisation & parade « produit vitrine » :** vendre d'abord le socle **Base (49 €)** installe notre châssis d'interface sur le vélo du client. Celui-ci peut ensuite **ajouter des modules à la carte** (clignotants à l'hiver, pochette, traceur GPS après achat d'un VAE), ce qui alimente l'**entonnoir de fidélisation** (`LTV > 3 × CAC`) et offre aux vélocistes un flux récurrent de ventes additionnelles à **35 % de marge**.

---

## 2. Justification Détaillée Module par Module & Alternatives Étudiées

### A. Socle `base` — **49,00 € TTC** *(inclus, obligatoire · BOM 18,00 € · 75 g · 24 h)*
- **Contenu & architecture interne (`mod_base`, `64,7 × 44,9 × 49,8 mm`, cavité utile `53,0 × 35,2 × 37,6 mm` ≈ `70 cm³`) :**
  - Collier rigide aluminium CNC bi-coque (`base_collier_coque_av/ar`, 2 vis Torx antivol encastrées dans des lamages anti-pince + oreilles arrière borgnes) + châssis central d'interface (4 glissières queue d'aronde 60° + **4 caches Base 49 € identiques** `base_cache_flanc_g/d`, `base_cache_dessus_axs`, `base_cache_dessus_gps` protégeant les pogo-pins axiaux IP65) ;
  - **Agencement interne inversé :** **PCB FR4 multicouche fixe au fond avant (`49 × 33 × 1,6 mm`)** vissé sur 4 entretoises CNC contre le bras (MCU BLE/RF sous blindage EMI, IMU 6 axes `LSM6DSO`, Power-Path double entrée `TPS2121` bascule `< 10 µs` à ~10 % / `3,3 V`, 2 chargeurs LiPo indépendants, Buck-Boost DC-DC + filtre CPL Di2, 3 pogo-pins dorés internes) + **tiroir bi-batterie monobloc extractible `2 × 803048`** (`base_tiroir_batteries`, `2 400 mAh` / `~8,9 Wh` / `~46 g`, 3 pastilles dorées sans fil, poignée titane, port USB-C `base_tiroir_usbc` rechargeable sur bureau ou sur vélo via `base_bouchon_usbc`) ;
  - **Porte optique arrière basculante IP65 (`-105°`)** sur charnière inox basse (`base_porte_charniere`), embarquant `led_stop` et le témoin `led_batterie_4` alimentés sans fil via **4 pastilles dorées (`base_porte_contacts_or`)**, verrouillée par **1 vis Torx maître (`base_vis_torx_porte`)** ;
  - **Port auxiliaire avant IP67** obturé par bouchon silicone captif (`base_bouchon_derailleur`) pour raccordement optionnel sur batterie interne Shimano Di2 / Campagnolo EPS.
- **Pourquoi ce module et ce prix :**
  - Couvre le **Top 2 absolu du sondage V1** : feu de freinage intelligent (**12/17 = 71 %**) et témoin de niveau de batterie (**10/17 = 59 %**), tout en donnant une double réserve automatique sans coupure à 100 % des clients dès la Base 49 €.
  - Positionné juste sous **50 € TTC**, aligné sur *Magicshine Seemee 200* (45–75 €) tout en intégrant l'évolutivité modulaire et le tiroir extractible que les concurrents n'ont pas.
  - **Viabilité financière (TVA 21 % BE) :** `40,50 € HTVA` → en D2C, marge brute **22,50 €** (55,6 %) ; en B2B vélociste (marge 35 % → prix producteur `26,32 €`), marge producteur positive de **8,32 €** par unité malgré le prix d'appel.
- **Alternatives étudiées :**

| Axe d'arbitrage | Option retenue | Alternatives évaluées | Avantages / Inconvénients |
| :--- | :--- | :--- | :--- |
| **Palier de prix Base** | **49 € TTC** | **39 € TTC** *(agressif)* vs **59 € TTC** *(premium)* | À **39 €**, le prix producteur B2B tombe à `20,95 €` (marge `2,95 €` : non viable dès la moindre remise/SAV). À **59 €**, on franchit le seuil psychologique des 50 € et on perd l'effet d'appel face à *Cosmo Ride* (60 € avec clignotants). **49 €** est le point d'équilibre optimal. |
| **Détection freinage** | **IMU 6 axes (`LSM6DSO`) + filtre sur PCB fixe avant** | Accéléromètre 3 axes seul (~1 €) vs Capteur magnétique Hall sur levier | L'accéléromètre 3 axes génère trop de faux positifs sur pavés/pentes ; le capteur Hall impose un montage complexe sur freins hydrauliques. L'IMU 6 axes collé au bras CNC sur **collier rigide** offre 0 fil + rejet des pavés + détection de chute gratuite. |
| **Format batterie dans cavité `53,0 × 35,2 × 37,6 mm` (`~70 cm³`)** | **⭐ Tiroir bi-LiPo extractible `2 × 803048` (`2 400 mAh`, `~8,9 Wh`, `~46 g`) + `TPS2121`** | **`18650`** *(Ø 18 × 65 mm, ~45 g)* vs **`18500`** *(Ø 18 × 50 mm, ~7,4 Wh, ~33 g)* vs **`2 × 103450`** *(4 000 mAh, ~14,8 Wh, ~68 g)* | La **`18650`** initiale dépasse la cavité de `~15 mm` (obligerait à élargir le boîtier à `78–80 mm`). La **`18500`** tient mais sans redondance. La **`2 × 103450`** tient de justesse mais ajoute `+22 g`. Le **tiroir extractible `2 × 803048`** tient dans `53 mm`, offre la bascule auto `< 10 µs`, la charge USB-C sur bureau ou vélo et reste **remplaçable sans soudure** (réparabilité *BMC for Change*) dans la même enveloppe BOM (`4,20 €` HTVA dans `hypotheses-financieres.yaml`). |
| **Accès interne & fermeture arrière** | **Porte arrière basculante IP65 (`-105°`) + 4 pastilles dorées + 1 vis Torx maître** | Boîtier monobloc scellé vs Nappe souple dans charnière | Un boîtier fermé bloque le coulissement des modules et interdit l'extraction batterie ; une nappe souple fatigue à la flexion. La porte sur charnière basse + 4 pastilles dorées sans fil libère 100 % des glissières sans aucun chevauchement et verrouille tout d'une seule vis Torx. |

---

### B. Module `clignotants` — **+25,00 € TTC** *(Palier Core+Cligno : 74 € · BOM +6,50 € · +35 g · -2 h)*
- **Contenu :** Deux blocs ailettes/chevrons ambre gauche & droite clipsables sur les glissières queue d'aronde 60° latérales (alimentés par **pogo-pins dorés axiaux** sans cisaillement, verrouillés derrière par la porte arrière maître — zéro petite vis latérale superflue) + télécommande sans fil guidon 2 boutons (pile CR2032 `> 1 an`, protocole final à arbitrer dans [`../07-pistes-amelioration/pistes-reflexion-et-ameliorations.md`](../07-pistes-amelioration/pistes-reflexion-et-ameliorations.md)).
- **Pourquoi ce module et ce prix :**
  - **3e fonction la plus demandée du sondage V1 (10/17 = 59 %)**, décisive sur le segment *Beachhead* vélotaf/VAE en trafic urbain.
  - À **74 € TTC** (Base + Clignotants), le duo reste directement compétitif face à *Cosmo Ride* (60–70 €) et très inférieur au *Lumos Firefly* (110–140 €), tout en offrant des ailettes plus écartées (`~105 mm`) et une extinction automatique par gyroscope.
  - **Rentabilité :** BOM incrémental faible (`+6,50 €`) pour `+20,66 € HTVA` → porte la marge brute à **36,66 € en D2C** et **15,25 € en B2B vélociste**.
- **Alternatives étudiées :**
  - **Projection laser au sol** *(évoquée dans un verbatim V1)* : spectaculaire la nuit, mais quasi invisible de jour, énergivore et soumise aux précautions optiques laser → gardée en piste R&D V2 (projection LED *Optitracing* au freinage), pas en remplacement des clignotants.
  - **Clignotants intégrés au casque** (*Overade Blinxi / Lumos*) : bonne hauteur de vue, mais oblige à équiper/charger le casque et échoue si le cycliste change de casque ou roule sans.
  - **Intégration obligatoire dans la Base (Core 79–89 €) :** écartée car pénalise le prix d'entrée (-30 € d'accessibilité gagnés) et rebute les cyclistes route qui ne veulent pas de télécommande au cintre.

---

### C. Module `pochette` — **+20,00 € TTC** *(Palier Pack Urbain : 94 € · BOM +4,50 € · +70 g à vide · 0 h)*
- **Contenu :** Pochette semi-rigide en tissu Cordura étanche (`~0,5 L`, zip étanche double curseur) coulissant sur la glissière queue d'aronde 60° inférieure (purement mécanique, sans pogo-pins) pour chambre à air, 2 démonte-pneus et cartouche CO2 / multi-outil.
- **Antivol pratique sans friction :** le rail inférieur est **bloqué contre l'arrachement par le bandeau bas de la porte arrière fermée**, tout en permettant d'**ouvrir le zip Cordura sur place sans clé Torx** en cas de crevaison !
- **Pourquoi ce module et ce prix :**
  - **5e choix du sondage V1 (5/17 = 29 %)** et **différenciateur architectural majeur** : sur le marché actuel, une sacoche de selle classique (Topeak, Ortlieb, 15–70 €) masque le feu arrière ou impose de clipser un feu instable sur un passant textile (qui ruine la précision d'un accéléromètre).
  - À **+20 € TTC** (prix d'une sacoche de selle milieu de gamme), la décision d'achat additionnel est quasi immédiate pour un coût BOM de `+4,50 €` (marge Pack Urbain 94 € : **48,69 € D2C / 21,50 € B2B**).
- **Alternatives étudiées :**
  - **Coque rigide injectée ABS/PC clipsable :** look très « tech » et étanchéité aisée, mais plus lourde (~110 g à vide), bruyante (cliquetis des démonte-pneus/clés contre le plastique sur pavés) et coût d'outillage injection élevé. Le **Cordura semi-rigide** est plus léger (70 g), silencieux et s'adapte à la forme de la chambre à air.
  - **Sangles souples sous rails de selle (Concept A) :** moins cher (~2,50 € BOM), mais ballottement incompatible avec la précision de l'IMU 6 axes.

---

### D. Module `adaptateur_axs` — **+15,00 € TTC** *(BOM +2,50 € · +20 g à vide · +6 h secours)*
- **Contenu :** Dock supérieur coulissant sur glissière queue d'aronde 60° + **pogo-pins dorés axiaux** + **convertisseur DC-DC bidirectionnel (`3,7 V ↔ 7,4 V`)** + **capot basculant de sécurité étanche IP65 (`axs_capot_securite`)** sur charnière inox avant (`axs_capot_charniere`), joint silicone périphérique et fermoir arrière titane. Le capot n'ajoute que **`+2,8 mm`** (`~39 mm` libres sous les rails de selle), masque et protège de la boue la cartouche **SRAM eTap / AXS** (`7,4 V` / `300 mAh` = `2,22 Wh`, `24 g`, `~63 €`), tout en gardant le dock **100 % amovible** pour l'emporter en poche en stationnement prolongé.
- **Usage bidirectionnel :** recharge de la batterie AXS de réserve sur le vélo via USB-C **ou** secours mutuel du feu (**`+6 h`**) si le tiroir interne est déchargé.
- **Pourquoi ce module et ce prix :**
  - Répond à une **niche passionnée très solvable** identifiée dès le sondage V1 (**3/17 = 18 %**, tous cyclistes route/gravel haut de gamme).
  - Prix accessoire « sans hésitation » (**+15 € TTC**, vs 63 € la batterie AXS neuve) avec un BOM minimal (`+2,50 €`, plastique + capot + contacts dorés + micro-régulateur DC-DC) → forte marge unitaire sans alourdir ni renchérir le produit des 82 % de clients non équipés SRAM AXS (qui disposent déjà de la redondance bi-LiPo interne `2 × 803048` dès la Base 49 €).
- **Alternatives étudiées :**
  - **Compatibilité Shimano Di2 (`BT-DN300`) & Campagnolo EPS :** les batteries Di2/EPS étant tubulaires et fixes à l'intérieur du tube de selle, un dock externe est sans objet. En revanche, `mod_base` intègre un **port auxiliaire avant IP67** (obturé par `base_bouchon_derailleur` sinon) permettant un raccordement propre **sans jamais percer la tige carbone** (micro-câble IP67 `Ø 2,5 mm` + 2 clips élastomères `cable_di2_clips`) avec **4 protections obligatoires sur le bus CPL Di2** : filtre LC haute impédance, limitation courant `≤ 150–250 mA`, coupure basse tension **UVLO (`6,8 V` Di2 / `10,2 V` EPS)** pour ne jamais bloquer le dérailleur, et diode idéale ORing MOSFET.
  - **Utiliser la batterie SRAM AXS comme batterie principale du feu :** écarté après calcul ingénieur (`2,22 Wh` seulement, insuffisant pour alimenter feu + clignotants + GPS longtemps). Le **secours mutuel** complétant le tiroir `2 × 803048` est la bonne architecture.

---

### E. Module `gps` — **+45,00 € TTC + 29,00 €/an** *(1re année incluse · BOM +11,50 € · +25 g · -4 h)*
- **Contenu :** Module arrière-supérieur coulissant sur glissière queue d'aronde 60° + pogo-pins axiaux, intégrant module GNSS + cellulaire basse consommation LTE-M/NB-IoT + eSIM + alarme sonore **85 dB** (+ détection de chute via l'IMU `LSM6DSO` du socle). Sécurisé par **double verrouillage antivol** : vis inox Torx antivol supérieure **+** blocage arrière par le bandeau haut de la porte maître fermée.
- **Pourquoi ce module et ce prix :**
  - **4e fonctionnalité du sondage V1 (6/17 = 35 %)**, critique pour les propriétaires de VAE (1 500–4 500 €) et vélos de route carbone.
  - Prix matériel **+45 € TTC** extrêmement agressif face à *Invoxia Bike Tracker* (110–130 €), *AlterLock* (110–130 €) ou *PowUnity* (199 €) car le module mutualise déjà le boîtier, la chaîne antivol Torx unique et le tiroir bi-batterie du socle Base !
  - **Rôle économique clé :** l'abonnement **29 €/an** (1re année incluse pour lever la friction à l'achat) crée un **revenu récurrent** aligné sur Invoxia (~30 €/an) et inférieur à AlterLock/PowUnity (~40 €/an), sécurisant le ratio **`LTV > 3 × CAC`**.
- **Alternatives étudiées :**

| Alternative tracking | Coût BOM / Prix | Abonnement | Avantages | Inconvénients |
| :--- | :---: | :---: | :--- | :--- |
| **GNSS + LTE-M/NB-IoT + eSIM *(retenu)*** | +11,50 € / +45 € | **29 €/an** *(1re an. incl.)* | Couverture européenne temps réel (même rurale), alerte mouvement/chute immédiate, revenu récurrent LTV | Nécessite gestion eSIM/serveur, consommation veille (-4 h en suivi actif) |
| **Apple Find My / Google Find My Device** *(type Knog Scout)* | ~3–5 € / +20 € | **0 €/an** | Zéro abonnement (très facile à vendre), autonomie de plusieurs mois | Inefficace en zone rurale/isolée (dépend des passants), cloisonnement iOS/Android, aucun revenu récurrent |
| **LoRaWAN / Sigfox** *(type Invoxia)* | ~8–10 € / +35 € | ~30 €/an | Très basse consommation | Couverture inégale selon zones, avenir industriel Sigfox plus incertain que LTE-M/NB-IoT |

> **Pistes ouvertes (Backlog) :** mode **hybride** (balise BLE Find My de secours en année 2), protocole exact d'armement/désarmement sans friction et renforcement antivol contre le retrait complet de la tige de selle → voir [`../07-pistes-amelioration/pistes-reflexion-et-ameliorations.md`](../07-pistes-amelioration/pistes-reflexion-et-ameliorations.md).

---

### F. Offre Bundle « Pack Complet Pro » — **139,00 € TTC** *(au lieu de 154,00 € à la carte)*
- **Mécanique commerciale :** dès que les 5 modules sont sélectionnés, une **remise bundle automatique de -15,00 € TTC** s'applique (`154 € → 139 € TTC`).
- **Ancrage valeur :** acheter séparément un feu stop + clignotants (~65 €), une sacoche étanche (~35 €) et un traceur GPS (~110 €) revient à **~210 € TTC** (avec 3 chargeurs et 3 supports encombrants). Le Pack Pro à **139 € TTC** procure **~71 € d'économie** tout en dégageant **71,88 € de marge brute en D2C** et **31,67 € en B2B vélociste** (40,21 € HTVA laissés au magasin vélo pour éviter le piège du « produit vitrine »).

---

## 3. Arbitrages Transverses : Accroche, Connectique & Antivol

| Domaine | Solution retenue & modélisée | Alternatives écartées | Pourquoi ce choix prévaut |
| :--- | :--- | :--- | :--- |
| **Accroche inter-modules** | **Glissières queue d'aronde 60° + pions axiaux + 4 caches Base 49 € identiques** | Aimants seuls / clips plastique souples | Zéro décrochage à `5–10 G` sur pavés, pas d'attraction de limaille, protection IP65 des contacts quand un module est absent |
| **Connectique électrique inter-modules** | **Pogo-pins dorés AXIAUX en butée d'axe `Y`** (compression frontale sur `1,5 mm`) | **USB-C inter-module** (piège à boue, languette fragile, trop long `12–15 mm`) · **Pogo-pins perpendiculaires** (cisaillement latéral, râpage joint) · **Lames frottantes** (surdimensionnées `> 10 A`) | Zéro cisaillement lors du coulissement, compression axiale propre du joint IP65, ultra-compact (`3–4` broches), `> 50 000` cycles |
| **Chaîne antivol mécanique** | **Clé Torx antivol à téton unique** (collier 2 vis + lamages anti-pince + oreilles borgnes ; porte maître 1 vis `base_vis_torx_porte` bloquant tiroir + clignotants + GPS + pochette ; double sécurité GPS) | Vis Allen standard / déclipsage rapide sans outil / multiples clés | Une seule clé pour tout le produit, zéro vis latérale superflue, recharge possible **sans outil** sur le vélo (`base_bouchon_usbc`) ou **au bureau** (3 tours Torx), zip pochette accessible sans outil sur crevaison |

---

## 4. Datasheet Technique Complète : Masses (à Vide & Chargé), Prix et Marges

### 4.1 Fiche par module individuel

| ID module | Rôle | Prix TTC | BOM HTVA | Poids à vide | Poids ajouté en usage | Impact autonomie | Étanchéité / Interface | Abonnement |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- | :---: |
| **`base`** | Feu stop IMU `LSM6DSO` + collier CNC Torx + porte basculante + tiroir bi-LiPo `2 × 803048` + 4 LED + USB-C + port Di2 IP67 | **49,00 €** | 18,00 € | **75 g** | — | **24 h** *(référence)* | IP65 (port Di2 IP67) · Collier CNC + 4 queues d'aronde 60° + 4 caches | 0 € |
| **`clignotants`** | Ailettes chevrons ambre G/D + télécommande guidon | **+25,00 €** | +6,50 € | **+35 g** | *(dont ~15 g au guidon)* | -2 h | IP65 · Queues d'aronde 60° latérales + pogo-pins axiaux | 0 € |
| **`pochette`** | Pochette semi-rigide Cordura zippée (~0,5 L) | **+20,00 €** | +4,50 € | **+70 g** | **+~170 g** *(chambre à air ~110 g + 2 démonte-pneus ~25 g + kit/CO2 ~35 g)* | 0 h | Cordura déperlant + zip étanche (sans clé) · Queue d'aronde inf. | 0 € |
| **`adaptateur_axs`** | Dock batterie secours dérailleur SRAM AXS + capot IP65 (`+2,8 mm`) | **+15,00 €** | +2,50 € | **+20 g** | **+24 g** *(si batterie SRAM AXS 7,4 V insérée)* | **+6 h** *(secours)* | IP65 · Queue d'aronde sup. + pogo-pins axiaux DC-DC bidir. | 0 € |
| **`gps`** | Traceur GNSS + LTE-M + eSIM + alarme 85 dB | **+45,00 €** | +11,50 € | **+25 g** | — | -4 h | IP65 · Queue d'aronde dorsale + double verrou Torx + pogo-pins axiaux | **29 €/an** *(an 1 incl.)* |

### 4.2 Tableau récapitulatif par palier de configuration (aligné sur `finance.py`)

| Palier de gamme | Modules inclus | Prix public TTC | BOM HTVA | Marge brute D2C *(HTVA)* | Marge prod. B2B *(vélociste 35 %)* | **Poids à vide** | **Poids indicatif chargé** | Autonomie estimée |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1. Base (Route léger)** | `base` | **49,00 €** | 18,00 € | 22,50 € | 8,32 € | **75 g** | **75 g** | **24 h** |
| **2. Core + Clignotants** | `base` + `clignotants` | **74,00 €** | 24,50 € | 36,66 € | 15,25 € | **110 g** | **110 g** | **22 h** |
| **3. Pack Urbain** | `base` + `clignotants` + `pochette` | **94,00 €** | 29,00 € | 48,69 € | 21,50 € | **180 g** | **~350 g** *(avec kit crevaison)* | **22 h** |
| **4. Urbain + AXS** | `base` + `clignotants` + `pochette` + `adaptateur_axs` | **109,00 €** | 31,50 € | 58,58 € | 27,05 € | **200 g** | **~370 g** *(~394 g avec AXS)* | **28 h** *(secours AXS)* |
| **5. Pack Complet Pro *(Bundle)*** | Les 5 modules *(remise -15 € vs 154 € à la carte)* | **139,00 €** | **43,00 €** | **71,88 €** | **31,67 €** | **225 g** | **~395 g** *(~419 g avec AXS)* | **24 h** *(secours AXS)* |

> **Quel impact réel ont 75 g, 225 g ou 395 g sur la vitesse et la maniabilité du cycliste ?**  
> Voir la modélisation physique complète (équations de puissance gravité/roulement/aérodynamique, secondes perdues sur plat et côte à 7–10 %, effet sur le centre de gravité en danseuse pour profils Amateur, Sportif et Pro) dans **[`impact-poids-cycliste.md`](impact-poids-cycliste.md)** et son notebook exécutable [`../../code/notebooks/03-impact-poids-cycliste.ipynb`](../../code/notebooks/03-impact-poids-cycliste.ipynb).
