# Value Proposition Canvas (VPC) & 3 Bénéfices Clés — Version `v1` (`devoir1.txt` point 2)

> **Références :** [`devoir1.txt`](../../../ressources/devoirs/devoir1.txt) (point 2), [`Formation Startech - 1-2.pdf`](../../../ressources/cours/Formation%20Startech%20-%201-2.pdf) (pages 31–45), [`template-vpc.md`](template-vpc.md).  
> **Alignement :** Segment *Beachhead* (**Vélotafeurs quotidiens & propriétaires de VAE**) avec déclinaison modulaire vers les segments secondaires (**Route/Gravel** et **SRAM AXS / Di2**) définis dans [`personas-v1.md`](../../03-terrain-et-clients/personas-v1.md) et chiffrés dans [`hypotheses-financieres.yaml`](../../06-finance-et-entonnoirs/hypotheses-financieres.yaml).

---

## 1. Les 3 Bénéfices / Avantages Clés pour le Marché (`devoir1.txt` point 2)

1. **Bénéfice 1 — Sécurité active lisible et zéro friction au quotidien :**
   Signalement automatique de chaque freinage grâce à une **IMU 6 axes (`LSM6DSO`) filtrée des pavés** montée sur un collier rigide court (`6 cm`, **zéro fil ni capteur sur les freins**), complété en option par des **clignotants directionnels ambre écartés** à commande guidon utilisable avec gants et extinction automatique par gyroscope (+ détection de chute IMU). Les automobilistes et pelotons comprennent immédiatement les intentions du cycliste.
2. **Bénéfice 2 — Un seul système modulaire évolutif « À partir de 49 € TTC » (zéro empilement, zéro chargeur multiple) :**
   Remplace **3 à 4 accessoires séparés** qui s'entassent et se masquent sous la selle (feu stop/clignotants ~65 € + sacoche ~35 € + traceur GPS ~110 € = **~210 € TTC** et 3 batteries distinctes) par **un unique châssis rigide IP65** à glissières queue d'aronde 60° et pogo-pins axiaux dorés. Accessible dès **49 € TTC (75 g)** pour la Base feu stop et évolutif à la carte jusqu'au **Pack Complet Pro à 139 € TTC** (**~71 € économisés** vs achats séparés, **15 €** de remise bundle vs 154 € à la carte), avec un **tiroir bi-batterie extractible (`2 × 803048` / `2 400 mAh`)** rechargeable par **1 seul port USB-C** sur le vélo ou au bureau.
3. **Bénéfice 3 — Sérénité antivol, autonomie maîtrisée et produit réparable :**
   Protection intégrée contre le vol du dispositif et du vélo grâce au **verrouillage maître unique par vis Torx antivol à téton**, au **module traceur GPS (GNSS + LTE-M + alarme 85 dB)** à **+45 € TTC** (`29 €/an`, 1re année incluse — moins de la moitié du prix matériel des traceurs dédiés), au **témoin 4 LED** avec bascule automatique bi-batterie (`TPS2121`, `< 10 µs`) et à une **conception éco-réparable** (tiroir batterie remplaçable luttant contre les feux jetables scellés + secours mutuel SRAM AXS / Di2 / EPS).

---

## 2. Value Proposition Canvas (VPC) — Vue d'Ensemble

```mermaid
flowchart LR
    subgraph CARRE["CARTE DE VALEUR (Notre Offre SIGNAL R1)"]
        PS["Produits & Services<br/>Socle Base 49 € (75 g) + 4 modules IP65<br/>(Clignotants, Pochette, AXS, GPS 85 dB)<br/>+ App & Abonnement GPS 29 €/an"]
        PR["Pain Relievers<br/>0 empilement · 0 fil sur freins<br/>0 faux stop pavés · 1 charge USB-C<br/>Antivol Torx + GPS · Prix d'appel 49 €"]
        GC["Gain Creators<br/>Économie ~71 € vs séparés · 75 g en mode route<br/>Tiroir bi-batterie extractible 2 400 mAh<br/>Secours AXS/Di2 · Évolutif à la carte"]
    end

    subgraph CERCLE["PROFIL CLIENT (Beachhead Vélotaf/VAE + Route)"]
        JOBS["Customer Jobs<br/>Rouler visible et compris chaque jour<br/>Dépanner une crevaison · Protéger son vélo<br/>Adapter le vélo semaine vs week-end"]
        PAINS["Pains (Cailloux)<br/>Freinages/virages non vus · Sacoche qui cache le feu<br/>3 appareils / 3 chargeurs (~210 €)<br/>Peur du vol VAE · Autonomie floue · Poids route"]
        GAINS["Gains (Espérances)<br/>Simplicité absolue · Fiabilité pluie/pavés<br/>Témoin charge clair · Esthétique épurée<br/>Achat progressif maîtrisé et durable"]
    end

    PR ==>|"Supprime / Atténue"| PAINS
    GC ==>|"Crée / Amplifie"| GAINS
    PS -.->|"Répond aux"| JOBS
```

---

## 3. Profil Client Détaillé (Cercle — Ce que vit le cycliste)

### Aspirations (*Customer Jobs*)
- **Fonctionnelles :**
  - Signaler efficacement sa présence, ses ralentissements/freinages et ses changements de direction (carrefours, ronds-points, pelotons) de jour comme de nuit et sous la pluie.
  - Transporter le strict nécessaire anti-crevaison (chambre à air, démonte-pneus, mini-outil/CO₂) sans sacrifier l'éclairage arrière.
  - Garder ses équipements chargés sans y penser et sécuriser un vélo coûteux (VAE 1 500–4 500 € ou route carbone) lors des stationnements.
  - Pouvoir passer facilement d'une configuration utilitaire (vélotaf semaine) à une configuration ultra-légère (sortie sportive week-end) ou d'un vélo à l'autre.
- **Sociales :**
  - Avoir un vélo au look propre, intégré et moderne (éviter l'aspect « sapin de Noël » bricolé avec sangles et élastiques).
  - Être perçu comme un usager responsable et prévisible sur la route (par les automobilistes comme par les autres cyclistes).
- **Émotionnelles :**
  - Rouler **serein et en confiance** sur les trajets quotidiens en trafic dense (retour de travail/école à la nuit tombée).
  - Quitter son vélo stationné sans angoisse permanente du vol.
  - Éprouver la satisfaction d'un équipement ingénieux, durable et non jetable.

### Cailloux dans la chaussure (*Pains*) *(classés par intensité)*
1. **Danger au freinage et aux intersections (Critique) :** les automobilistes anticipent mal les freinages brusques d'un vélo ; lâcher le guidon pour tendre le bras sous la pluie ou sur pavés est instable et dangereux.
2. **Conflit mécanique sous la selle (Élevé) :** les sacoches de selle classiques (Topeak, Ortlieb…) masquent le feu arrière ou obligent à clipser une lampe sur un passant souple qui ballote et fausse les accéléromètres.
3. **Coût cumulé & charge mentale des 3 appareils (Élevé) :** acheter feu stop/clignotants + sacoche + traceur GPS coûte **~210 € TTC**, impose 3 supports encombrants et 3 recharges séparées à surveiller.
4. **Crainte du vol du vélo et des lampes (Élevé sur VAE/vélotaf) :** devoir retirer ses lampes à chaque arrêt pour éviter le vol, et risque financier majeur en cas de vol du vélo sans traceur autonome.
5. **Panne de batterie imprévue & obsolescence (Moyen-Élevé) :** batteries sans indicateur clair (59 % demandent un témoin dans le sondage V1) et lampes scellées jetables dès que la cellule fatigue.
6. **Poids, encombrement & faux positifs (Élevé sur Route/Gravel) :** les cyclistes sportifs refusent d'imposer > 250 g et des clignotants sur un vélo de route (verbatim V1), ainsi que les feux stop bon marché qui clignotent à chaque pavé.

### Espérances (*Gains*)
- **Attentes de base (indispensables) :** feu arrière très visible (conforme Belgique/France/StVZO avec mode fixe), étanchéité réelle IP65 sous jet de roue arrière, fixation stable qui ne glisse pas.
- **Attentes exigées (différenciantes) :** feu stop automatique fiable **zéro fil**, témoin de niveau de batterie évident, simplicité d'utilisation immédiate (verbatim V1 : *« très simple d'utilisation »*), autonomie rassurante (≥ 20 h).
- **Bonus inattendus (*Delighters*) :** tiroir bi-batterie extractible rechargeable au bureau avec bascule sans coupure, extinction auto des clignotants par gyroscope, compatibilité secours batterie SRAM AXS / Di2 sans percer le carbone, détection de chute IMU, possibilité d'ajouter des modules plus tard sans racheter la base.

---

## 4. Carte de Valeur Détaillée (Carré — Notre Réponse Produit)

### Produits & Services
- **Socle `base` — `49,00 € TTC` (75 g, ~24 h) :** boîtier compact (`64,7 × 44,9 × 49,8 mm`) sur collier rigide aluminium CNC (`L = 6 cm`, inserts `27,2 / 30,9 / 31,6 mm`), feu position + feu stop automatique IMU 6 axes `LSM6DSO`, témoin 4 LED vertes, porte optique basculante IP65 à vis Torx maître, tiroir bi-batterie extractible `2 × 803048` (`2 400 mAh`, bascule `TPS2121`), port USB-C étanche + 4 caches affleurants queue d'aronde 60° + port auxiliaire IP67 Di2/EPS filtré CPL.
- **4 Modules à la carte sur glissières queue d'aronde 60° + pogo-pins axiaux dorés :**
  - **`clignotants` (+25 € TTC, +35 g) :** ailettes chevrons ambre G/D + télécommande guidon sans fil 2 boutons (gants d'hiver, coupure auto gyro).
  - **`pochette` (+20 € TTC, +70 g) :** pochette semi-rigide Cordura étanche (~0,5 L, zip double curseur accessible sans clé Torx) pour chambre à air / démonte-pneus / outils.
  - **`adaptateur_axs` (+15 € TTC, +20 g) :** dock supérieur IP65 + capot basculant (`+2,8 mm`) + DC-DC bidirectionnel (`3,7 V ↔ 7,4 V`, `+6 h` secours mutuel SRAM AXS).
  - **`gps` (+45 € TTC, +25 g) :** traceur GNSS + LTE-M/NB-IoT + eSIM + alarme sonore **85 dB** + détection de chute IMU.
- **Offre groupée & Services associés :** **Pack Complet Pro à `139,00 € TTC`** (remise `-15 €` vs `154 €` à la carte), abonnement connectivité GPS **`29,00 €/an`** *(1re année incluse)*, application mobile (alertes vol/chute, suivi niveau batterie), accessoires de réassort (collier 2e vélo, tiroir batterie de rechange).

### Solutions aux Problèmes (*Pain Relievers*)
| *Pain* client prioritaire | *Pain Reliever* exact de notre offre |
| :--- | :--- |
| Freinages/virages mal perçus en trafic | Feu stop auto **IMU 6 axes `LSM6DSO`** (filtre gravité/pavés, zéro capteur frein) + **clignotants chevrons ambre** télécommandés au guidon sans lâcher le cintre. |
| Sacoche qui masque le feu & ballote | **Architecture intégrée sur collier rigide court (`6 cm`)** : pochette Cordura clipsée **sous** le châssis optique → feu 100 % dégagé, flexion `÷3`, inertie de fouettement `÷9`. |
| Empilement de 3 appareils (~210 €) & 3 chargeurs | **1 seul support, 1 seul pack bi-batterie (`2 400 mAh`), 1 seul câble USB-C** alimentant tous les modules via pogo-pins axiaux dorés ; **~71 € économisés** en Pack Pro (`139 €`). |
| Peur du vol du vélo et des accessoires | **Verrouillage maître unique par clé Torx antivol à téton** (verrouille porte, tiroir batteries, clignotants, GPS et rail pochette) + **GPS LTE-M & alarme 85 dB**. |
| Panne sèche imprévue & produit jetable | **Témoin 4 LED** visible + bascule automatique Batterie A → B (`TPS2121`, `< 10 µs`) + **tiroir extractible remplaçable** (charge au bureau en 2 s ou sur le vélo). |
| Prix élevé & surpoids pour les cyclistes route | **Entrée modulaire à `49 € TTC` / `75 g`** (seulement `+2,13 s` en col 10 km à 7 % et `0,97 N·m` en danseuse), modules clipsables/déclipsables en 5 s selon la sortie. |

### Créateurs de Bénéfices (*Gain Creators*)
- **Liberté de configuration à la carte :** le client ne paie et ne transporte que ce dont il a besoin aujourd'hui, et peut enrichir son boîtier demain (upsell progressif sans racheter le socle).
- **Double confort de charge :** recharge par bouchon USB-C directement sur le vélo dans un garage **ou** extraction du tiroir bi-batterie au bureau/appartement.
- **Écosystème dérailleurs électroniques unique sur le marché :** rangement/secours bidirectionnel **SRAM AXS (+6 h)** et port auxiliaire protégé **Shimano Di2 / Campagnolo EPS** sans percer la tige carbone.
- **Conformité multi-pays rassurante :** mode feu de position fixe conforme France/StVZO + visibilité Belgique 100 m + détection de chute IMU incluse sans surcoût matériel.

---

## 5. Hypothèses Critiques à Tester sur le Terrain (Vague 2)

1. **Propension à payer par palier (`49 €` / `74 €` / `94 €` / `139 €`) :** le sondage V1 (`N = 17`) a validé un fort intérêt (`7,47/10`) mais n'a pas encore testé les prix ; le configurateur 3D ([`code/web/prototype-landing/index.html`](../../../code/web/prototype-landing/index.html)) et les entretiens Vague 2 (vélotafeurs/VAE) doivent mesurer quel palier déclenche réellement une pré-commande.
2. **Acceptation de l'abonnement GPS (`29 €/an` après 1re année incluse) :** vérifier le taux de renouvellement attendu en année 2 (~50 % dans notre scénario D2C) et l'intérêt d'un mode hybride *Find My* sans abonnement en secours.
3. **Adhésion réelle en magasin vélo (canal B2B2C) :** confirmer via les **4 à 6 tests « Clients Mystères »** ([`guide-entretien-mom-test-spin.md`](../../03-terrain-et-clients/guide-entretien-mom-test-spin.md)) que les vendeurs recommandent effectivement la plateforme modulaire plutôt que de la cantonner en « produit vitrine ».
