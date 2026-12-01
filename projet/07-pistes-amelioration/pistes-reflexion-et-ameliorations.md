# Pistes de Réflexion & Backlog d'Améliorations Produit, Sécurité, Web & Électronique

> **Statut global :** 🟡 **À étudier / Backlog** — document de capitalisation et de préparation des arbitrages techniques et produit pour les prochaines itérations (prototype fonctionnel, V1 commerciale, V2 du site prétotype).  
> **⚠️ Consigne stricte :** les pistes recensées ci-dessous sont des **spécifications d'étude** ; **aucune modification n'est appliquée au site web (`code/web/prototype-landing/`) ni aux modèles 3D (`code/3d/exports/`) à ce stade**.  
> **Documents techniques de référence :**
> - Architecture interne & sous-systèmes : [`../01-ideation/etude-technologie-et-produit.md`](../01-ideation/etude-technologie-et-produit.md)
> - Arbitrages modules, tarifs & alternatives : [`../01-ideation/choix-modules-prix-et-alternatives.md`](../01-ideation/choix-modules-prix-et-alternatives.md)
> - Nœuds `.glb` existants : [`../../code/3d/brief-blender.md`](../../code/3d/brief-blender.md)

---

## Vue d'ensemble du Backlog

```mermaid
flowchart LR
    B1["1. Sécurité Antivol<br/>(Faille retrait tige de selle)"] --> DEC["Arbitrages Équipe<br/>& Validation Terrain GOTB V2"]
    B2["2. Évolutions Futures Site Web<br/>(Câbles · Batteries · Ouverture · Antivol)"] --> DEC
    B3["3. Choix Technos Commande<br/>(Clignotants · Feu Stop · GPS 85 dB)"] --> DEC
    DEC --> PROTO["Spécifications PCB V1<br/>& Site Prétotype V2"]
```

---

## 1. Sécurité Antivol — Faille du Retrait Complet de la Tige de Selle

> **Statut :** 🟡 À étudier / Priorité Haute (critique pour la crédibilité antivol auprès des propriétaires de VAE et vélos route).

### 1.1 Constat de la faille résiduelle
Dans l'architecture mécanique actuelle (`etude-technologie-et-produit.md`, section 3.3), le boîtier `mod_base` et tous ses modules sont solidement protégés **sur la tige de selle** grâce à :
- **2 vis inox Torx antivol à téton** encastrées dans des lamages CNC profonds anti-pince + **oreilles arrière borgnes** sur le collier (`base_collier_coque_av/ar`) ;
- **1 vis maître Torx antivol** (`base_vis_torx_porte`) verrouillant simultanément la porte arrière, le tiroir bi-batterie, les clignotants, le GPS et la pochette ;
- **double verrouillage Torx** sur `mod_gps` + balise GNSS et **alarme sonore 85 dB**.

**Cependant, une faille mécanique majeure subsiste côté vélo :** si le cadre du vélo est équipé d'un **serrage rapide de selle (*quick-release*)** ou d'une simple **vis Allen M5 standard**, un voleur peut ouvrir le collier de cadre en **moins de 5 secondes**, extraire **la selle + la tige de selle + le boîtier fixé dessus** d'un seul bloc, et partir avec l'ensemble (ou jeter la tige dans un buisson pour neutraliser le traceur GPS avant de voler le vélo).

### 1.2 Pistes d'amélioration actionnables à évaluer

| # | Piste proposée | Principe mécanique / électronique | Coût BOM estimé | Impact poids | Efficacité antivol | Limites / points d'attention |
| :---: | :--- | :--- | :---: | :---: | :---: | :--- |
| **1A** | **Collier de serrage de tige de selle antivol harmonisé (même clé Torx à téton)** *(option ou inclus Pack Pro)* | Remplacer le serrage rapide ou la vis Allen du cadre par une vis/collier de cadre utilisant **exactement la même empreinte Torx antivol à téton** que `mod_base` (ou kit vis M5/M6 + écrou captif compatible cadres standards `Ø 31,8 / 34,9 mm`). | `+2,50 à 4,50 €` | `+5 à +15 g` *(neutre vs collier d'origine)* | ⭐⭐⭐⭐ **Très forte** — bloque la source même de la faille avec **1 seule clé unique** pour tout le vélo | Variété des diamètres/serrages intégrés sur cadres carbone aéro (nécessiterait un kit de vis M5/M6 seul pour cadres à collier intégré). |
| **1B** | **Mini-câble / boucle antivol acier gainé reliant le boîtier au cadre** | Intégrer un **œillet / passant CNC fermé** sur le collier ou le bras de `mod_base` permettant de passer un mini-câble acier tressé gainé (Ø 3–4 mm, longueur ~25–35 cm) faisant boucle autour des **haubans / triangle arrière** ou dans les **rails de selle** et verrouillé par un mini-cadenas ou par la même vis Torx antivol. | `+2,00 à 4,00 €` | `+35 à +55 g` | ⭐⭐⭐ **Bonne dissuasion opportuniste** — universel sur 100 % des cadres (y compris cadres aéro sans collier rond) | Esthétique à soigner (éviter frottement sur peinture carbone ou cuisses), vulnérable à une pince coupe-câble lourde (mais bloque le vol opportuniste à mains nues). |
| **1C** | **Ancrage interne dans le tube de selle vers le cadre** | Filin acier inox souple reliant l'embase du collier (ou un bouchon bas de tige de selle) à un point fixe bas dans le tube de cadre (ex. vis porte-bidon ou expandeur interne). | `+3,00 à 5,00 €` | `+25 à +40 g` | ⭐⭐⭐⭐ **Invisible et propre** (zéro câble externe) | Montage plus technique pour l'utilisateur ; incompatible avec tige de selle télescopique (*dropper post*) ou batteries Di2 internes obstruant le tube. |
| **1D** | **Défense active immédiate : alerte IMU 6 axes (`LSM6DSO`) + sirène 85 dB dès soulèvement/inclinaison** | En mode stationnement armé, détecter en **`< 1 s`** la signature accélérométrique/gyroscopique caractéristique d'un déblocage de tige de selle (translation verticale `+Z` + rotation de la selle) → déclenchement instantané de la **sirène 85 dB** + notification push critique + réveil GNSS haute fréquence. | **`0,00 €`** *(100 % logiciel sur IMU + buzzer existants)* | **`0 g`** | ⭐⭐⭐ **Complément dissuasif indispensable** — réduit drastiquement le temps dont dispose le voleur | Ne bloque pas physiquement l'arrachement seul : doit impérativement être combiné à 1A ou 1B. |

### 1.3 Scénario combiné recommandé à tester en GOTB V2
- **Niveau 1 (standard sur Pack Pro / module GPS) :** **1D** (détection IMU soulèvement/inclinaison + alarme 85 dB à coût matériel 0 €) **+** **1A** (kit vis antivol M5/M6 même empreinte Torx à téton pour remplacer la vis du collier de selle du cadre, ou collier complet optionnel).
- **Niveau 2 (accessoire urbain universel) :** prévoir dès la CAO V2 un **discret œillet CNC intégré au collier `mod_base`** compatible avec le **mini-câble acier gainé 1B** pour les vélos à serrage rapide non remplaçable ou cadres spécifiques.

---

## 2. Améliorations Futures du Site Web Prétotype (`code/web/prototype-landing/`)

> **Statut :** 🟡 **Backlog UI / WebGL — NE PAS CODER MAINTENANT.**  
> Ces 4 améliorations tirent parti de géométries et nœuds **déjà modélisés** dans `code/web/prototype-landing/assets/models/velo-stop-modele.glb` et `cables_demo.glb`, mais actuellement masqués ou non exposés par l'interface utilisateur.

### 2.1 Rendre visibles et activables les câbles essentiels (`cable_usbc` & `cable_derailleur_di2`)
- **Constat actuel :** dans `scene3d.js`, le groupe `cables_demo` (contenant les deux sous-nœuds indépendants `cable_usbc` et `cable_derailleur_di2` + les 2 clips élastomères `cable_di2_clips`) est forcé à `visible = false` par défaut ; le visiteur ne voit donc jamais comment le boîtier se branche réellement sur le vélo.
- **Évolution souhaitée :**
  - Ajouter deux contrôles interactifs explicites (ex. boutons toggle dans le configurateur ou dans un chapitre « Connectique & Recharge ») : **« Afficher câble USB-C (charge sur vélo) »** et **« Afficher câble dérailleur Di2 / EPS »** ;
  - Accompagner chaque câble activé d'un **callout explicatif 2D/3D** :
    - pour `cable_usbc` : recharge sans outil via le bouchon étanche `base_bouchon_usbc` directement sur le vélo ;
    - pour `cable_derailleur_di2` : routage externe propre le long de l'arrière-gauche de la tige de selle carbone via 2 clips élastomères `cable_di2_clips` (**zéro perçage du carbone**), fiche IP67 sur `base_port_derailleur_embase` et **4 protections bus CPL Di2 / UVLO** (ne vide jamais la batterie du dérailleur).

### 2.2 Mieux expliquer le rôle et la recharge de chaque batterie
- **Constat actuel :** le visiteur comprend mal la complémentarité entre les batteries internes, le dock SRAM AXS et le port dérailleur Di2/EPS, ni comment chacune se recharge au quotidien.
- **Évolution souhaitée :** ajouter une section ou un sélecteur pédagogique visuel (« Architecture Énergétique ») détaillant clairement les **3 briques énergie** :
  1. **Tiroir interne bi-LiPo `2 × 803048` (`2 400 mAh` / `~8,9 Wh` — inclus dès la Base 49 €) :** deux cellules indépendantes avec **bascule automatique sans coupure (`< 10 µs` via `TPS2121` à ~10 % / `3,3 V`)**, rechargeable au choix **sur le vélo** (`base_bouchon_usbc`, sans outil) **ou au bureau** en retirant le tiroir extractible (`base_tiroir_usbc`, 2 secondes, zéro fil grâce aux 3 pastilles dorées) ;
  2. **Batterie externe optionnelle SRAM eTap / AXS (`mod_adaptateur_axs`, `7,4 V` / `300 mAh`, `24 g`) :** protégée par son capot étanche IP65 (`axs_capot_securite`, `+2,8 mm`), reliée par **convertisseur DC-DC bidirectionnel (`3,7 V ↔ 7,4 V`)** pour **recharger la cartouche AXS sur le vélo** via USB-C **ou** fournir **`+6 h` de secours d'urgence** au feu ;
  3. **Alimentation auxiliaire Shimano Di2 (`BT-DN300`) / Campagnolo EPS (port avant IP67) :** charge lente de maintien (`≤ 150–250 mA`, filtre LC haute impédance) avec **coupure basse tension UVLO (`6,8 V` Di2 / `10,2 V` EPS)** garantissant de ne jamais bloquer le cycliste sur un pignon.

### 2.3 Ajouter un bouton interactif « Ouvrir le bloc central » (`base_porte_charniere` + `base_tiroir_batteries`)
- **Constat actuel :** l'ouverture de la porte arrière (`base_porte_charniere`) et la sortie du tiroir (`base_tiroir_batteries`) ne sont animées qu'au sein de la vue explosée globale (qui écarte tous les modules en même temps).
- **Évolution souhaitée :**
  - Ajouter un bouton dédié **« Ouvrir le bloc central / Inspecter les batteries »** (accessible depuis le configurateur comme depuis la vue produit) ;
  - Lancer une animation ciblée et fluide sans démonter les autres modules : déverrouillage visuel de `base_vis_torx_porte` → bascule de `base_porte_charniere` à `-105°` (exposant les 4 pastilles dorées `base_porte_contacts_or` sans nappe souple) → extraction axiale du tiroir `base_tiroir_batteries` (montrant les 2 cellules `803048`, la poignée titane et le port `base_tiroir_usbc`) → mise en vue du PCB FR4 fixe avant (`base_electronique_interne` : IMU `LSM6DSO`, `TPS2121`, 3 pogo-pins internes) ;
  - Afficher 3–4 callouts ciblés sur ces composants internes.

### 2.4 Ajouter une vue / démonstration dédiée à la sécurité antivol
- **Constat actuel :** la conception antivol complète (clé Torx unique, anti-pince, verrouillage maître des rails) est l'un des arguments majeurs du produit mais reste peu visible dans le parcours web actuel.
- **Évolution souhaitée :**
  - Ajouter un bouton ou mini-parcours guidé **« Voir la sécurité antivol »** qui oriente automatiquement la caméra 3D (zooms successifs ou points d'intérêt cliquables) sur les **5 verrous clés** :
    1. **Vis maître `base_vis_torx_porte` + collerette CNC anti-pince** en haut de la porte arrière ;
    2. **Blocage mécanique simultané** du tiroir bi-batterie, des glissières latérales clignotants, du rail GPS et du rail pochette dès la porte fermée ;
    3. **Collier tige de selle (`base_collier_coque_av/ar`) :** 2 vis Torx antivol dans leurs lamages CNC profonds anti-pince + **oreilles arrière borgnes** (écrous captifs inaccessibles) ;
    4. **Module `mod_gps` :** double sécurité (vis Torx supérieure + bandeau haut de porte) + sirène **85 dB** + alerte mouvement IMU ;
    5. **Confort quotidien préservé :** ouverture du zip Cordura de la pochette **sans clé Torx** en cas de crevaison, et recharge USB-C sans outil via `base_bouchon_usbc`.

---

## 3. Définition des Technologies de Commande et de Déclenchement à Arrêter

> **Statut :** 🟡 **À étudier / Décisions d'ingénierie requises avant le schéma électronique PCB V1 et le firmware prototype.**

### 3.1 Technologie de commande des clignotants (Télécommande guidon ↔ `mod_base`)

**Objectif :** liaison instantanée, fiable sous la pluie/en milieu urbain saturé, ultra-sobre sur pile bouton, et intuitive avec des gants d'hiver.

| Critère | Option A : BLE 5.x (GATT / Advertising) | Option B : RF 2,4 GHz propriétaire *(ex. Nordic ESB / ShockBurst sur `nRF52`)* | Option C : Sub-GHz (433 / 868 MHz) | Option D : ANT+ Bike Lights |
| :--- | :--- | :--- | :--- | :--- |
| **Latence perçue** | `30–120 ms` (si réveil depuis *deep sleep* sur connexion GATT) ; `< 30 ms` en *advertising* événementiel chiffré | **`< 10 ms`** (quasi instantané dès l'appui bouton) | `< 20 ms` | `~50–150 ms` |
| **Autonomie pile CR2032 (télécommande)** | `1 à 2 ans` (en mode *sleep* profond + *advertising* court à l'appui) | **`2 à 3+ ans`** (trames ultra-courtes, zéro *handshake* BLE) | `2 à 3 ans` | `1 à 2 ans` |
| **BOM & mutualisation sur `mod_base`** | ⭐ **0 € supplémentaire** (même MCU BLE `nRF52840` / `ESP32-C3` déjà requis pour l'app mobile) | ⭐ **0 € supplémentaire** si MCU Nordic `nRF52` (radio multiprotocole BLE + ESB simultanée !) | ❌ Exige un transceiver + antenne dédiés sur le PCB (`+2–3 €`, encombrement) | 0 € sur puce Nordic `nRF52` (+ licence/certification ANT+) |
| **Robustesse urbaine / masque corps humain** | Bonne à 1–1,5 m (distance guidon–selle) | Très bonne (retransmission rapide sur canaux multiples) | Excellente pénétration | Bonne + bonus pilotage depuis compteurs Garmin / Wahoo |

**Points ergonomiques & firmware à trancher :**
- **Ergonomie avec gants d'hiver :** 2 gros boutons physiques asymétriques / texturés (`◄` / `►`) à clic tactile franc (`2,5–3,5 N`), espacés d'au moins `4 mm`, étanches IP65/IP67, fixation caoutchouc rapide + option collier vissé sur cintre route/VTT (`Ø 22,2 – 31,8 mm`).
- **Retour d'état au cycliste :** micro-LED bicolore discrète sur la télécommande (confirmation d'acquittement ACK bidirectionnel de `mod_base` pour être **certain** que le clignotant arrière clignote vraiment) et/ou discret retour sonore (bip court sur le buzzer) ou micro-moteur haptique (à évaluer face à la consommation CR2032).
- **Extinction automatique :** combinaison d'une **temporisation configurable (`10–15 s`)** et d'une **détection de fin de virage par le gyroscope `LSM6DSO`** (intégration de la vitesse angulaire en lacet $\psi$ + retour ligne droite), plus annulation par second appui.
- **Piste favorite à prototyper :** **MCU Nordic `nRF52`** exploitant **ESB 2,4 GHz propriétaire avec ACK** entre télécommande et boîtier (latence `< 10 ms`, autonomie maximale) tout en conservant le **BLE 5.x** pour l'application mobile (et ouverture ultérieure possible vers **ANT+ Bike Lights** en V2).

---

### 3.2 Technologie de déclenchement de la lampe rouge / feu stop intelligent

**Objectif :** déclenchement fiable, réactif et sans faux positifs sur routes belges (pavés, nids-de-poule, côtes/descentes), tout en maximisant l'autonomie et la conformité légale européenne.

| Brique fonctionnelle | Technologie / algorithme à arrêter | Paramètres clés à calibrer sur banc & vélo réel |
| :--- | :--- | :--- |
| **Auto-calibration de l'angle de montage** | Estimation initiale du vecteur gravité $\vec{g}$ à l'arrêt + affinage dynamique en ligne droite (compense l'inclinaison réelle de la tige de selle `~71°–75°` et les légers écarts de montage). | Matrice de rotation 3D (`pitch` / `roll` / `yaw`) sauvegardée en mémoire flash du MCU après chaque installation. |
| **Filtrage pavés & séparation gravité ($g\sin\theta$)** | Fusion **Accéléromètre + Gyroscope (`LSM6DSO` à 104–208 Hz)** par **filtre complémentaire ou Madgwick/Kalman** + filtre passe-bas (coupure `~4–6 Hz`) pour éliminer les chocs haute fréquence des pavés belges et dos-d'âne. | Fenêtre de confirmation temporelle **`120–180 ms`** de décélération longitudinale soutenue avant allumage Stop (rejette les impacts brefs `< 50 ms`). |
| **Modes feu stop & freinage d'urgence** | **Seuil 1 — Freinage normal** (`a_long ≤ -0,20 à -0,28 g`) : passage du feu de position à pleine puissance fixe (`100 %` intensité, maintien min. `1,5–2 s`).<br/>**Seuil 2 — Freinage d'urgence** (`a_long ≤ -0,55 à -0,65 g`) : surintensité / flash haute fréquence de détresse (désactivable en profil StVZO/FR si nécessaire). | Tests comparatifs freinage progressif en descente vs freinage appuyé urbain + vérification zéro faux déclenchement en danseuse ou sur pavés. |
| **Capteur de luminosité ambiante & gestion auto** | Photodiode / **capteur lux numérique I2C** (ex. `VEML7700` / `OPT3001`, `< 0,60 €` BOM) derrière un micro-puits optique étanche. | Allumage automatique à la tombée du jour ou en entrée de tunnel ; modulation PWM jour/nuit (fort contraste de jour, flux maîtrisé non éblouissant de nuit) ; **mise en veille profonde auto après `2–3 min` d'immobilité** (réveil instantané sur interruption *Wake-on-Motion* du `LSM6DSO`). |
| **Conformité réglementaire profils pays** | Profil sélectionnable via l'application mobile (ou mode par défaut sûr). | **Mode fixe conforme France (décret fin 2024) & Allemagne (StVZO)** : feu de position fixe + feu stop fixe haute intensité ; mode clignotant diurne disponible pour la Belgique. |

---

### 3.3 Technologie de déclenchement, armement et localisation du module GPS + alarme 85 dB

**Objectif :** zéro fausse alarme quand le propriétaire utilise son vélo, détection ultra-rapide en cas de vol (y compris retrait de la tige de selle), et meilleur compromis **autonomie / couverture / coût / modèle économique**.

#### A. Armement & désarmement sans friction (UX antivol critique)

| Mode d'armement / désarmement | Fonctionnement | Avantages | Limites à maîtriser |
| :--- | :--- | :--- | :--- |
| **1. Proximité smartphone BLE (automatique)** | Désarmement automatique dès détection du smartphone appairé (authentification chiffrée + seuil RSSI `< 2–3 m`) ; ré-armement automatique après éloignement + immobilité. | **Zéro geste au quotidien** (expérience type voiture *keyless*). | Risque de batterie smartphone vide ou fluctuations RSSI en garage/immeuble → prévoir un mode de secours ! |
| **2. Télécommande guidon / séquence bouton** | Appui long combiné ou bouton dédié (avec code simple) pour armer/désarmer. | Fonctionne sans smartphone. | Si la télécommande reste sur le guidon, elle ne doit PAS permettre à un voleur de désarmer l'alarme ! (Utile uniquement pour armer ou avec télécommande amovible). |
| **3. Tag / Badge NFC sur le boîtier** | Approche du smartphone ou d'un porte-clé NFC étanche sur `mod_base` / `mod_gps`. | Fonctionne même téléphone déchargé (porte-clé), sécurité physique immédiate. | Ajoute une bobine NFC + contrôleur sur PCB (~1 € BOM + surface antenne). |
| **4. Manuel dans l'application mobile** | Bouton *Armer / Désarmer* dans l'app (en complément de la proximité BLE). | Contrôle total (ex. laisser son vélo en atelier chez le vélociste en mode « Maintenance »). | Friction si c'est le seul mode disponible. |

> **Piste favorite à étudier :** **proximité smartphone BLE automatique par défaut** + **contrôle manuel / mode Maintenance dans l'app** (+ étude d'un **secours NFC** si la surface PCB le permet).

#### B. Machine à états de détection de mouvement IMU à l'arrêt (alarme 85 dB)
Pour éviter que l'alarme ne hurle sur un parking vélo lorsqu'un autre cycliste effleure le guidon :
1. **État Veille armée :** MCU en *deep sleep* (`< 20 µA`), seul l'accéléromètre `LSM6DSO` tourne en ultra-basse conso (`Wake-on-Motion`).
2. **Niveau 1 — Micro-choc isolé** *(ex. vélo voisin qui se gare)* : **3 bips courts de sommation** (dissuasion douce) + observation `10 s`. Si le vélo ne bouge plus → retour veille.
3. **Niveau 2 — Mouvement soutenu, inclinaison `> 8–10°` ou soulèvement vertical brusque** *(tentative de vol ou retrait tige de selle)* : déclenchement immédiat de la **sirène `85 dB` par salves** (`20–30 s`, réarmable si le mouvement continue) + **notification push urgente** + **réveil du module GNSS/réseau en suivi haute fréquence** (ex. 1 position toutes les 30–60 s).

#### C. Arbitrage réseau de localisation (Autonomie vs Coût vs Couverture vs Modèle Économique)

| Technologie réseau | Couverture | Autonomie estimée | Coût BOM / Abonnement | Impact Modèle Économique (`hypotheses-financieres.yaml`) |
| :--- | :--- | :--- | :--- | :--- |
| **1. Apple Find My / Google Find My Device** *(BLE communautaire)* | Excellente en centre-ville ; **faible/nulle en zone rurale, forêt ou hangar isolé** | **Plusieurs mois** | `~3–5 €` BOM (certification + clé) / **0 €/an** | Très facile à vendre, mais **0 € de revenu récurrent** et pas d'alerte temps réel de vol en direct (pas de lien montant vers le propriétaire sans iPhone/Android passant). |
| **2. GNSS + LTE-M / NB-IoT + eSIM** *(architecture retenue dans le plan financier)* | **Nationale & européenne temps réel**, y compris en zone rurale / périurbaine | **2 à 6 semaines** en veille (grâce au tiroir `2 400 mAh` + réveil uniquement sur alerte IMU) | `~11,50 €` BOM / **29 €/an** *(1re année incluse)* | ⭐ **Aligne sécurité réelle temps réel et rentabilité** : crée le revenu récurrent qui sécurise **`LTV > 3 × CAC`**. |
| **3. LoRaWAN** *(réseaux opérés ou communautaires)* | Inégale selon opérateurs et couverture rurale/intérieure | `1 à 3 mois` | `~8–10 €` BOM / `~20–30 €/an` | Moins pérenne et plus complexe à déployer à l'échelle européenne que le cellulaire LTE-M. |
| **4. ⭐ Hybride : GNSS + LTE-M/NB-IoT + balise BLE Find My de secours** *(piste V1/V2 à étudier)* | **Maximale** (LTE-M en extérieur/campagne + BLE Find My en parking souterrain ou si abonnement non renouvelé) | Optimisée (LTE-M éteint en veille normale, réveillé uniquement sur vol) | `+11,50 €` BOM + certification Find My / **29 €/an** (LTE-M temps réel) avec **secours BLE gratuit** | **Supprime la plus grande objection client** (*« et si je ne paie plus l'abonnement en année 2 ? »*) tout en gardant la valeur ajoutée temps réel de l'abonnement LTE-M. |

---

## 4. Synthèse de Priorisation (Feuille de Route Backlog)

| Priorité | Chantier | Horizon cible | Dépendance / Validation requise | Statut |
| :---: | :--- | :---: | :--- | :---: |
| **P1** | **3.2 Algorithme feu stop IMU `LSM6DSO` + capteur luminosité** | Prototype Finale | Essais routiers réels (pavés, côtes, descentes, danseuse) | 🟡 À étudier |
| **P1** | **3.1 Choix protocole télécommande (`nRF52` ESB vs BLE) + ergonomie gants** | Prototype Finale | Maquette PCB + test gants d'hiver (M. Capelle / bêta-testeurs) | 🟡 À étudier |
| **P1** | **1. Parade antivol retrait tige de selle (1D alerte IMU + 1A kit vis Torx cadre)** | Prototype Finale / V1 | Validation GOTB V2 (vélotafeurs & vélocistes) | 🟡 À étudier |
| **P2** | **3.3 Armement BLE sans friction + arbitrage LTE-M vs Hybride Find My** | Pré-série V1 | Tests consommation veille + devis eSIM IoT Europe + GOTB V2 | 🟡 À étudier |
| **P2** | **2. Évolutions site web prétotype (câbles, pédagogie batteries, ouverture bloc central, vue antivol)** | Prétotype Web V2 | Validation de la V1 actuelle d'abord (ne pas modifier maintenant) | 🟡 Backlog gelé |
| **P3** | **1B Mini-câble cadre / œillet CNC & bonus V2 (projection sol, ANT+ Bike Lights)** | Gamme V2 | Retours d'usage V1 & volume série | 🟡 À étudier |
