# Débrief Complet Équipe (Zéro Prérequis) — Comprendre le Projet, les Prix, le Produit & les Formules des Slides

> **Pour qui est ce document ?** Pour les **membres 2, 3 et 4 de l'équipe** qui préparent et présentent le pitch intermédiaire (7 min) **sans avoir jamais ouvert le dépôt Git Startech**.  
> **Objectif :** Après l'avoir lu (~10 minutes), tu connais parfaitement notre produit (**SIGNAL R1**), comment les prix ont été calculés, comment fonctionnent **toutes les formules des slides du cours**, et comment répondre au jury sans te faire piéger.  
> **Répartition des tâches & slides :** voir [`repartition-et-taches-pitch.md`](repartition-et-taches-pitch.md) · **Script chronométré :** [`trame-7min.md`](trame-7min.md).

---

## 1. Le Projet en 30 Secondes (« Ce qu'il faut raconter »)

### Le problème de départ (constaté sur le terrain)
Aujourd'hui, un cycliste qui roule tous les jours (ou qui a un vélo électrique cher, 1 500–4 500 €) et veut être vraiment en sécurité doit acheter **3 à 4 objets séparés** :
1. Un feu stop + clignotants (`~65 €`)
2. Une sacoche de selle pour sa chambre à air/outils (`~35 €`)
3. Un traceur GPS antivol (`~110 €`)

**Résultat :** il dépense environ **`210 € TTC`**, doit gérer **3 supports** et **3 chargeurs différents**, et **sa sacoche de selle cache souvent le feu arrière** ou le fait ballotter (ce qui fausse les détecteurs de freinage).

### Notre solution : **SIGNAL R1** — Une plateforme arrière modulaire « À partir de 49 € TTC »
Au lieu d'imposer un gros bloc lourd et cher à `140 €` à tout le monde, nous avons conçu **un seul châssis rigide** fixé sur la tige de selle, sur lequel on peut **clipser jusqu'à 4 modules à la carte** :
- On commence avec la **Base (`49 € TTC`, `75 g`)** : un feu stop automatique ultra-fiable ;
- Et on ajoute seulement ce dont on a besoin (**Clignotants `+25 €`**, **Pochette outils `+20 €`**, **Adaptateur batterie dérailleur SRAM AXS `+15 €`**, **Traceur GPS + alarme 85 dB `+45 €`**), ou on prend le **Pack Complet Pro groupé à `139 € TTC`** (au lieu de `154 €` à la carte, et **~71 € moins cher** que les `~210 €` séparés).

---

## 2. Les Caractéristiques du Produit (Expliquées Simplement)

### 2.1 Les 5 modules du catalogue & les paliers de vente

> Tous ces chiffres sont officiels et vérifiés automatiquement dans notre code (`hypotheses-financieres.yaml`).

| Module | Qu'est-ce que c'est ? (en mots simples) | Prix public TTC | Coût fabrication série *(BOM HTVA)* | Poids ajouté | Effet autonomie |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **1. Socle `Base`** *(obligatoire)* | Feu stop automatique intelligent + collier aluminium rigide antivol + témoin 4 LED batterie + double batterie extractible USB-C étanche IP65 | **49,00 €** | `18,00 €` | **75 g** | **24 h** *(réf.)* |
| **2. `+ Clignotants`** | 2 ailettes orange (chevrons gauche/droite) qui glissent sur les côtés + télécommande sans fil au guidon (utilisable avec gants d'hiver) | **+25,00 €** | `+6,50 €` | **+35 g** | `-2 h` |
| **3. `+ Pochette`** | Petite sacoche semi-rigide étanche en tissu Cordura (`0,5 L`) clipsée **sous** le feu (pour chambre à air, démonte-pneus, CO₂) — ne cache jamais la lumière ! | **+20,00 €** | `+4,50 €` | **+70 g** *(~240 g pleine)* | `0 h` |
| **4. `+ Dock SRAM AXS`** | Support étanche sur le dessus pour loger/recharger une batterie de secours de dérailleur SRAM AXS (`7,4 V`) ou secourir le feu | **+15,00 €** | `+2,50 €` | **+20 g** *(+24 g avec batterie)* | **`+6 h` secours** |
| **5. `+ GPS Antivol`** | Traceur GPS temps réel (GNSS + réseau cellulaire LTE-M + eSIM) + **alarme sonore 85 dB** + détection de chute automatique | **+45,00 €** *(+ `29 €/an` dès l'an 2)* | `+11,50 €` | **+25 g** | `-4 h` |
| **TOTAL À LA CARTE** | Les 5 achetés séparément | **154,00 €** | `43,00 €` | `225 g` | `24 h` |
| **⭐ PACK COMPLET PRO** | **Les 5 modules groupés (remise `-15 €`)** | **139,00 €** | **`43,00 €`** | **`225 g`** *(~395 g chargé)* | **`24 h`** *(an 1 GPS incluse)* |

**Les 4 paliers commerciaux faciles à retenir :**
1. **Base (Route léger) :** `49 €` (`75 g`)
2. **Core + Clignotants :** `74 €` (`110 g`)
3. **Pack Urbain (Base + Clignotants + Pochette) :** `94 €` (`180 g` à vide / `~350 g` avec chambre à air & outils)
4. **Pack Complet Pro (les 5 modules) :** `139 €` (`225 g` à vide / `~395 g` chargé)

---

### 2.2 Les choix techniques clés (pour comprendre sans être électronicien)

Si le jury demande *« Qu'avez-vous vraiment conçu sur le plan technique ? »*, voici les **6 idées fortes** dimensionnées en 3D et en électronique :

1. **Un format ultra-compact (`64,7 × 44,9 × 49,8 mm`, cavité utile `~70 cm³`) sur collier rigide court (`6 cm`) :**
   - Pourquoi un collier aluminium rigide sur la tige de selle et **pas des sangles souples sous la selle** ? Parce qu'une sacoche souple de `18 cm` ballotte sur les pavés : ça donne **3× plus de flexion** sur la fixation et **9× plus de vibrations parasites**, ce qui déclenche de faux feux stop !
   - Compatible avec les diamètres de tiges standards (`27,2 / 30,9 / 31,6 mm` et profils aéro) grâce à des inserts caoutchouc.
2. **Feu stop automatique sans aucun fil sur les freins (IMU 6 axes `LSM6DSO`) :**
   - À l'intérieur, une puce **IMU 6 axes** (accéléromètre + gyroscope) calcule l'inclinaison du vélo en temps réel : elle soustrait la pente (pour ne pas s'allumer en descente) et filtre les chocs des pavés belges.
   - Bonus gratuit grâce au gyroscope : **extinction automatique des clignotants** après le virage + **détection de chute**.
3. **Architecture interne inversée & Tiroir bi-batterie extractible (`2 × 803048`) :**
   - Au départ, on pensait mettre une pile cylindrique `18650` (`65 mm` de long), mais elle dépassait de `15 mm` du boîtier ! Nous l'avons remplacée par **2 petites batteries plates LiPo `803048`** (`2 × 1 200 = 2 400 mAh`, `~8,9 Wh`) dans un **tiroir qui s'extrait en 2 secondes**.
   - **Astuce ingénieuse :** la carte électronique (PCB `49 × 33 mm`) est vissée **au fond avant** contre le bras rigide (pour que le capteur de freinage soit au point le plus stable), et le tiroir glisse à l'arrière via **3 contacts dorés sans fil**. Un composant spécial (**`TPS2121`**) bascule automatiquement de la batterie 1 à la batterie 2 en moins de **10 microsecondes** (zéro coupure).
   - **Double confort de charge :** soit on branche un câble USB-C directement sur le vélo, soit on sort le tiroir en 2 s pour le recharger au bureau (et si la batterie vieillit dans 3 ans, on change juste le tiroir au lieu de jeter le feu).
4. **Porte arrière basculante IP65 + 1 seule vis Torx antivol maître :**
   - La porte optique arrière s'ouvre vers le bas (`-105°`) avec **4 pastilles dorées sans fil** (pas de câble fragile qui se plie à chaque ouverture).
   - **1 seule vis Torx antivol à téton** en haut de la porte verrouille en même temps : la porte, les batteries, les clignotants, le GPS et le rail de la pochette ! (Tout en permettant d'ouvrir la fermeture éclair de la pochette sans clé en cas de crevaison).
5. **Glissières « queue d'aronde 60° » + Pogo-pins axiaux (zéro aimant fragile) :**
   - On n'utilise **pas d'aimants seuls** (qui décrochent sur les pavés à `5–10 G`), mais des glissières mécaniques solides + **4 caches identiques inclus dès la Base 49 €** pour protéger les contacts de la boue.
   - Pour passer le courant aux modules, pas de prise USB-C (piège à boue) : on utilise des **pogo-pins dorés axiaux** qui se compriment frontalement sur les derniers `1,5 mm` contre un joint étanche IP65.
6. **Compatibilité groupes électriques (SRAM AXS & Shimano Di2 / Campagnolo EPS) :**
   - Sur **SRAM AXS**, la batterie est externe : on a prévu le petit dock `+15 €` avec capot étanche (`+2,8 mm` seulement).
   - Sur **Shimano Di2 / EPS**, la batterie est cachée *dans* le tube de selle : on a prévu une petite prise étanche IP67 à l'avant reliée par 2 clips externes (**sans jamais percer la tige de selle carbone !**), avec 4 protections électroniques (dont une coupure automatique si la batterie du dérailleur passe sous 25 %, pour **ne jamais rester bloqué sur une vitesse**).

---

### 2.3 L'argument scientifique imparable sur le poids (modélisé en Python)

Si un cycliste sportif ou un membre du jury dit : *« 225 g à 395 g sous la selle, c'est trop lourd ! »*, voici les chiffres exacts calculés dans notre notebook physique :
- **Sur le plat (10 km) :** l'air absorbe presque tout le travail ; même avec le Pack Pro plein (`395 g`), le cycliste perd **moins de `0,55 s`** (`0,11 s` pour un pro, `0,24 s` pour un sportif). C'est imperceptible.
- **En montée sèche (col de 10 km à 7 % de pente) :**
  - Avec le Pack complet plein (`395 g`), un cycliste sportif perd `+11,25 s` (et un pro `+6,29 s`).
  - **Mais comme c'est modulaire**, il déclipse ses modules en 5 secondes avant sa sortie en montagne et ne garde que la **Base `75 g`** : il ne perd plus que **`+2,13 s`** (sportif) ou **`+1,19 s`** (pro) — soit **moins qu'un quart de bidon d'eau** — et l'effet de balancement quand il se met **en danseuse est divisé par `5,3×`** (`0,97 N·m` contre `5,10 N·m`).

---

### 2.4 À quoi sert le site internet fait par Membre 1 ?

Le site (`code/web/prototype-landing/index.html`, nommé **SIGNAL R1**) est un **prétotype interactif 3D** tournant en local dans le navigateur (Three.js + nos vrais modèles 3D Blender) :
- Il montre le boîtier en vue éclatée 3D à 360°,
- Il permet d'allumer le feu **STOP** et les **clignotants** en direct,
- Il contient un **configurateur temps réel** : quand on clique sur les modules, il calcule immédiatement le prix (`49 € → 139 €`), le poids (`75 g → 395 g`) et le temps exact en côte à 7 %,
- Et il intègre un **sondage Vague 2** pour tester quels modules et quels prix les gens choisissent vraiment lors de nos entretiens !

---

## 3. Comment les Prix ont été Trouvés (Pas à Pas)

### Étape A — Ce que ça nous coûte à fabriquer en petite série (BOM = `43,00 € HTVA`)
**BOM** (*Bill of Materials*) = le coût total des pièces et de l'assemblage pour fabriquer **1 Pack Complet Pro** en série de 500 à 1 000 pièces (sans TVA) :
- `base` : **`18,00 €`** (carte électronique PCB/BLE/IMU + LED feu stop + tiroir bi-batterie/USB-C + boîtier/collier + assemblage de base)
- `clignotants` + télécommande guidon : **`+6,50 €`**
- `pochette` Cordura : **`+4,50 €`**
- `adaptateur_axs` : **`+2,50 €`**
- `gps` (GNSS + LTE-M + eSIM + alarme 85 dB) : **`+11,50 €`**
- **Total BOM Pack Complet Pro = `43,00 € HTVA`** *(soit aussi par poste technique sur le pack complet : `6,50 €` PCB/MCU/IMU + `3,50 €` LED/optique + `4,20 €` bi-batterie/USB-C + `3,00 €` télécommande + `11,50 €` module GPS + `5,80 €` boîtier/collier + `4,00 €` pochette + `4,50 €` assemblage/QC/packaging = `43,00 €`)*.

### Étape B — Comment ont été choisis les prix en magasin (`49 €` → `139 € TTC`) ?
1. **Base à `49,00 € TTC` :** on voulait passer **sous la barre psychologique des 50 €** pour rivaliser avec les feux simples (*Sigma Blaze 30–45 €*, *Magicshine 45–75 €*). On a testé `39 €` (trop bas : il ne restait que `2,95 €` de marge en magasin vélo, intenable !) et `59 €` (au-dessus de 50 €). **`49 €` est le juste milieu** : il laisse déjà `8,32 €` de marge en B2B et `22,50 €` en vente directe.
2. **Modules à la carte (`+25 €`, `+20 €`, `+15 €`, `+45 €`) :** alignés sur les prix psychologiques d'accessoires vélo (`20 €` pour une sacoche, `15 €` pour un adaptateur, `45 €` pour un GPS soit 2,5× moins cher qu'*Invoxia* à `110–130 €` parce qu'il partage déjà le boîtier et la batterie !).
3. **Pack Complet Pro à `139,00 € TTC` :** à la carte, les 5 modules coûteraient `49 + 25 + 20 + 15 + 45 = 154,00 €`. En pack groupé, on offre **`-15 €` de remise bundle → `139,00 € TTC`**, ce qui représente **`~71 €` d'économie** par rapport à l'achat de 3–4 objets concurrents (`~210 €`).
4. **Abonnement GPS `29 €/an` (1re année incluse) :** couvre les frais SIM/serveur et crée un revenu récurrent (aligné sur *Invoxia* `~30 €/an`, moins cher qu'*AlterLock/PowUnity* `~40 €/an`).

### Étape C — LE PIÈGE DU COURS : « Le prix client (`139 €`) n'est PAS notre prix ! »

Dans le cours Startech (Séance 5, exemples de la bière trappiste à `4,50 €` dont le brasseur touche `1,10 €`, et de la foreuse à `107,69 €` dont l'usine touche `40 €`), le jury vérifie **en priorité** que tu sais combien TOI (le producteur) tu encaisses vraiment :

1. Le client final paie en magasin : **`139,00 € TTC`**.
2. On enlève d'abord la **TVA belge (`21 %`)** (cet argent va à l'État, pas à nous) :
   $$139{,}00 \div 1{,}21 = \mathbf{114{,}88\text{ € HTVA}}$$
   *(Si on vend en direct sur notre site web D2C, c'est ce `114,88 € HTVA` qu'on encaisse).*
3. Mais notre canal principal est de vendre via les **vélocistes (magasins de vélo)**. Dans le cycle, un magasin prend en moyenne **`35 %` de marge brute** (`40,21 €`) pour payer son loyer et ses vendeurs :
   $$114{,}88 \times (1 - 0{,}35) = \mathbf{74{,}67\text{ € HTVA}}$$
4. **Décision stratégique clé (suppression du grossiste) :** si on passait en plus par un grossiste qui prend `15 %`, notre prix producteur chuterait à `74,67 × 0,85 = 63,47 € HTVA` (moins de la moitié du prix public !). **Nous vendons donc directement aux vélocistes sans grossiste.**

### Étape D — Le croisement des 3 méthodes des slides (`Formation Startech 5.pdf`, slide 8)

Le cours demande de fixer notre **prix producteur HTVA** (celui facturé au vélociste) en croisant **3 méthodes** sur notre Pack Pro (`BOM = 43,00 €`) :

| Méthode des slides du cours | Logique | Notre calcul exact | Prix producteur obtenu |
| :--- | :--- | :--- | :---: |
| **1. Coût + marge** | Je pars de mon coût et j'ajoute ma marge cible (`+75 %`) | `43,00 € × (1 + 0,75)` | **`75,25 € HTVA`** *(plancher)* |
| **2. Remonter la chaîne** | Je pars du prix magasin (`139 € TTC`) et j'enlève TVA (`21 %`) et marge vélociste (`35 %`) | `139,00 / 1,21 × (1 - 0,35)` | **`74,67 € HTVA`** *(ancré marché)* |
| **3. Valeur perçue** | Je regarde combien coûte la même chose ailleurs (`~210 €` séparés) ramené en prix producteur | Estimation valeur client sur VPC | **`82,00 € HTVA`** *(plafond)* |
| **ARBITRAGE FINAL** | Moyenne indicative = `77,31 €` | On choisit un tarif rond cohérent avec les 3 méthodes | **`75,00 € HTVA`** |

- **Ce qu'on gagne par Pack Pro vendu au vélociste (`75 € - 43 €`) :** **`32,00 € HTVA` de marge brute** (ou `31,67 €` à `74,67 €` exacts, soit **`42,4 %`** de marge brute).
- **Ce qu'on gagne même sur la Base `49 €` (`26,32 € - 18,00 €`) :** **`8,32 € HTVA`** de marge brute en B2B (`31,6 %`), et **`22,50 € HTVA`** en D2C (`55,6 %`). **Aucun palier ne vend à perte !**

---

## 4. Toutes les Formules des Slides du Cours (avec Nos Chiffres)

Voici **mot pour mot** les formules de `Formation Startech 5.pdf` et ce qu'elles donnent sur notre projet :

### 4.1 Remonter la chaîne (Slide 4–7)
- **Passer du TTC au HTVA :**
  $$\text{Prix HTVA} = \frac{\text{Prix TTC}}{1 + \text{TVA}} \quad \Longrightarrow \quad \frac{139{,}00}{1{,}21} = \mathbf{114{,}88\text{ €}}$$
- **Enlever la marge d'un intermédiaire (taux de marge sur son prix de vente) :**
  $$\text{Prix amont} = \text{Prix aval} \times (1 - \text{taux marge}) \quad \Longrightarrow \quad 114{,}88 \times (1 - 0{,}35) = \mathbf{74{,}67\text{ €}}$$

### 4.2 CAC — Coût d'Acquisition Client (Slide 9)
$$\text{CAC} = \frac{\text{Dépenses marketing \& ventes}}{\text{Nombre de clients directs acquis}}$$

> **⚠️ Le « piège de la foreuse » (attention jury !) :** En canal B2B2C (via magasins vélo), **notre client direct est le vélociste** (celui qui signe le bon de commande), **pas le cycliste final** !

- **En canal principal B2B (Vélocistes) :**
  - On prévoit `9 000 € / an` (salons vélo, déplacements commerciaux, kits démo comptoir) pour convaincre **`15` nouveaux vélocistes par an** :
  $$\text{CAC}_{\text{B2B}} = \frac{9\,000\text{ €}}{15\text{ vélocistes}} = \mathbf{600{,}00\text{ € / vélociste}}$$
- **En canal alternatif Plan B (Vente directe D2C sur notre site) :**
  - Ici le client direct est bien le cycliste. Avec `10 500 € / an` de pub/réseaux pour `300` acheteurs :
  $$\text{CAC}_{\text{D2C}} = \frac{10\,500\text{ €}}{300\text{ cyclistes}} = \mathbf{35{,}00\text{ € / cycliste}}$$

### 4.3 LTV — *Life Time Value* : ce qu'un client rapporte sur sa durée de vie (Slide 10)
$$\text{LTV} = \big(\text{Prix producteur HTVA} \times \text{Fréquence d'achat / an} + \text{Revenu récurrent / an}\big) \times \text{Durée de vie (années)}$$

- **En canal principal B2B (1 vélociste partenaire sur 3 ans) :**
  - Il achète à **`75,00 € HTVA`** (notre prix producteur !), en moyenne **`18` boîtiers/an** (`1,5 / mois`), plus **`120,00 €/an`** de réassort accessoires (colliers 2e vélo, pochettes, adaptateurs AXS), pendant **`3` ans** :
  $$\text{LTV}_{\text{B2B}} = (75{,}00 \times 18 + 120{,}00) \times 3 = (1\,350 + 120) \times 3 = \mathbf{4\,410{,}00\text{ €}}$$
- **En canal Plan B D2C (1 cycliste sur 3 ans) :**
  - Il achète **`1` unité** sur 3 ans (`0,3333 / an`) à **`114,88 € HTVA`**, plus **`15,00 €/an`** en moyenne de revenu récurrent (abonnement GPS `29 €/an` adopté à ~50 % après l'an 1) :
  $$\text{LTV}_{\text{D2C}} = (114{,}88 \times 0{,}3333 + 15{,}00) \times 3 = \mathbf{159{,}87\text{ €}}$$

### 4.4 La Règle Vitale : $\text{LTV} > 3 \times \text{CAC}$ (Slide 10)
Si le ratio $\text{LTV} / \text{CAC}$ est inférieur à `3`, le projet n'est pas assez rentable pour payer ses coûts fixes et grandir.

- **B2B Vélocistes :** $\dfrac{4\,410{,}00}{600{,}00} = \mathbf{7{,}35\times}$ ✅ *(très largement viable, plus du double de l'objectif `> 3×` !)*
- **Plan B D2C :** $\dfrac{159{,}87}{35{,}00} = \mathbf{4{,}57\times}$ ✅ *(viable également !)*

### 4.5 Marge sur Coût Variable (MCV) & Point Mort / Seuil de Rentabilité
Combien de packs faut-il vendre en 1 an pour payer nos **`24 000 € / an`** de coûts fixes (amortissement moules, certification CE/RED, serveur app, assurances, R&D) et atteindre `0 €` de perte ?

$$\text{MCV unitaire} = \text{Prix producteur HTVA} - \text{Coût variable unitaire HTVA}$$
$$\text{Point Mort (unités)} = \frac{\text{Coûts fixes annuels}}{\text{MCV unitaire}} \qquad ; \qquad \text{CA Seuil} = \text{Point Mort} \times \text{Prix producteur HTVA}$$

- **En B2B Vélocistes :**
  - $\text{MCV} = 75{,}00 - 43{,}00 = \mathbf{32{,}00\text{ € / unité}}$
  - $\text{Point Mort} = \dfrac{24\,000}{32{,}00} = \mathbf{750\text{ unités / an}}$ (soit **`56 250 € HTVA`** de chiffre d'affaires, environ `42` magasins vendant `18 u./an` ; à `74,67 €` exacts : `758 u.`).
- **En D2C e-commerce :**
  - On ajoute `6,50 €` de colis/logistique au coût variable (`43,00 + 6,50 = 49,50 €`), donc $\text{MCV} = 114{,}88 - 49{,}50 = \mathbf{65{,}38\text{ € / unité}}$
  - $\text{Point Mort} = \dfrac{24\,000}{65{,}38} = \mathbf{368\text{ unités / an}}$ (soit **`42 170,69 € HTVA`**).

### 4.6 Le Double Entonnoir (Slides 11–12)
Phrase exacte du prof : *« L'entonnoir 1 dépense vos euros ; l'entonnoir 2 les multiplie. »*

- **Entonnoir 1 — Acquérir (trouver les vélocistes — dépense les `9 000 €` de CAC) :**
  `180` vélocistes identifiés (BE/FR) → `55` rendez-vous / démos (`30,6 %`) → `28` tests boutique / devis (`50,9 %`) → **`15` vélocistes clients acquis (`8,3 %` global)**.
- **Entonnoir 2 — Fidéliser (faire vendre & réassortir — génère les `4 410 €` de LTV) :**
  `15` vélocistes acquis → **`12` commandent régulièrement (`18 u./an`)** → **`9` vendent les modules additionnels / packs Pro** (colliers 2e vélo, pochettes, AXS, GPS → `120 €/an` accessoires + abo GPS `29 €/an`).

---

## 5. Ce qu'il faut Maîtriser sur le Terrain, la Concurrence, les Pivots & le Budget

### 5.1 Preuves terrain Vague 1 (pour Membre 2 & Membre 3)
1. **Entretien réel — Monsieur Christian Capelle :** professeur à **HENALLUX Arlon**, qui vient à l'école à vélo **tous les jours** (vélotafeur quotidien). Il s'est montré **très enthousiaste** et s'est porté **volontaire pour tester notre prototype** sur ses trajets réels dès qu'il sera prêt.
2. **Sondage terrain Facebook (`N = 17` répondants) :**
   - Âge moyen **45,4 ans** (`82 %` roulent chaque semaine, `67 %` pas encore équipés).
   - Note d'intérêt moyenne : **`7,47 / 10`** (`15/17` mettent `≥ 7/10`).
   - Ce que les cyclistes veulent le plus : **Feu stop (`71 %`)**, **Témoin batterie (`59 %`)**, **Clignotants (`59 %`)**, **GPS antivol (`35 %`)**, **Sacoche (`29 %`)**, **Batterie dérailleur AXS (`18 %`)**.
   - **⚠️ Limite à avouer franchement avant que le jury ne la pointe :** `88 %` des répondants du sondage étaient des cyclistes **route/loisir** et seulement `18 %` des vélotafeurs ! C'est exactement pour cela que la **Vague 2** vise `8–10` vélotafeurs / utilisateurs de VAE en face à face.

### 5.2 Concurrence & Pourquoi on est différents (pour Membre 3)
Nous avons analysé **10 concurrents réels** :
- **Feux stop seuls :** *Sigma Blaze* (`30–45 €`), *Magicshine Seemee* (`45–75 €`) → ni clignotants, ni rangement, ni GPS.
- **Clignotants :** *Cosmo Ride* (`60–70 €`), *Lumos Firefly* (`110–140 €`) → ni sacoche, ni traceur GPS autonome.
- **Radars route :** *Garmin Varia / Wahoo Trackr* (`135–199 €`) → très bons détecteurs de voitures, mais pas de clignotants, pas de rangement, pas d'antivol.
- **Traceurs GPS :** *Invoxia* (`110–130 € + 30 €/an`), *Knog Scout / AlterLock* (`50–130 €`), *PowUnity* (`199 € + 40 €/an`) → aucun éclairage.
- **Sacoches classiques :** *Topeak / Ortlieb / Decathlon* (`15–70 €`) → cachent souvent le feu arrière ou bougent trop.

**Notre espace blanc :** personne sur le marché ne réunit feu stop + clignotants + pochette sans masquage + dock AXS/Di2 + GPS antivol sur **1 seul collier rigide et 1 seul câble USB-C**, en démarrant à **`49 €`** (`139 €` en Pack Pro, soit **`~71 €` d'économie**).

### 5.3 Les 3 versions du BMC (`v1 → v2 → v3`) — Pourquoi c'est important (pour Membre 3)
Le cours interdit d'écraser l'ancien BMC : on garde `v1`, `v2`, `v3` pour prouver qu'on apprend du marché :
- **`BMC v1` (12 nov.) :** idée brute d'un bloc tout-en-un monobloc (`~120–150 €`) après entretien `E01` M. Capelle.
- **`BMC v2` (26 nov.) :** le sondage `N=17` montre que les gens de route ne veulent pas tous de clignotants, la veille montre `~210 €` chez les concurrents, la physique montre le problème du ballottement et le coach alerte sur le piège du « produit vitrine » → **3 pivots : modularité dès `49 €`, collier rigide `6 cm` + tiroir bi-batterie, et protocole Clients Mystères**.
- **`BMC v3` (1er déc.) :** ajout de tous les chiffres financiers validés (suppression du grossiste `15 %`, `75 € HTVA`, `LTV/CAC = 7,35×`, point mort `750 u.`, budget prototype `618,70 €`).

### 5.4 Budget Prototype de Finale ≠ Coût de Fabrication Série (pour Membre 4)
Ne jamais mélanger ces deux chiffres devant le jury :
- **`43,00 € HTVA` :** c'est le coût des pièces (BOM) quand on produit **500 à 1 000 unités en usine**.
- **`618,70 € TVAC`** (`511,32 € HTVA`, dont `15 %` d'imprévus = `80,70 €`) : c'est le budget demandé pour **fabriquer 1 prototype physique complet des 5 modules + 1 jeu de pièces de secours** pour la finale de Q2 (boîtiers imprimés 3D SLS/résine, collier CNC alu, PCB sur mesure, composants CMS, batteries, modules clignotants/GPS/Cordura, câbles IP67).
  - Si on utilise les machines (imprimante 3D résine + fraiseuse CNC) du **labo HENALLUX** en payant juste la matière (`40 €` au lieu de `145 €`), le budget descend à **`497,95 € TVAC`** (`411,53 € HTVA`).
  - **Plan B en salle de jury :** si le signal GPS/4G passe mal dans le bâtiment le jour J, le prototype bascule en mode démo locale Bluetooth/Wi-Fi pour déclencher en direct la sirène **`85 dB`** et l'interface carte.

### 5.5 Le Garde-fou « Produit Vitrine » & « Clients Mystères » (pour Membre 4)
- **La critique du coach :** un magasin de vélo peut exposer notre produit en vitrine pour attirer l'œil, mais quand le client demande conseil, le vendeur le redirige vers *Garmin* ou *Sigma* qu'il connaît déjà.
- **Notre parade :** laisser **`35 %` de marge** (`40,21 € HTVA` par Pack Pro) + ventes additionnelles de modules + envoyer **4 à 6 « Clients Mystères »** (copains complices en magasin et par téléphone).
- **Règle Go / Pivot :** si plus de **`30 %`** des vendeurs testés redirigent vers un concurrent, on bascule en priorité sur la **vente directe en ligne (D2C via notre site 3D)** et les **flottes / leasing vélo d'entreprise B2B** (Cyclis, o2o, Joule).

---

## 6. Lexique Express (10 Mots du Jury en 1 Phrase)

1. **TTC vs HTVA :** *TTC* = ce que paie le client final avec la TVA (`21 %` en Belgique) ; *HTVA* = ce qu'on compte en entreprise (`TTC ÷ 1,21`).
2. **BOM (*Bill of Materials*) :** le coût d'achat des composants et de l'assemblage pour fabriquer **1** produit en série (`43 €` le Pack Pro, `18 €` la Base).
3. **Prix producteur :** le prix HTVA auquel **nous** facturons le produit à notre client direct (`75 €` au vélociste), jamais le prix affiché en vitrine (`139 €`).
4. **DMU (*Decision Making Unit*) :** qui **paie**, qui **décide**, qui **utilise** et qui **influence** (en B2B2C : le vélociste paie, le cycliste utilise).
5. **Segment *Beachhead* :** la toute première cible client prioritaire qu'on attaque d'abord (chez nous : **Vélotafeurs quotidiens & VAE**).
6. **VPC (*Value Proposition Canvas*) :** outil qui relie les douleurs/attentes du client aux 3 bénéfices concrets de notre produit.
7. **Prétotype :** maquette rapide ou fausse vitrine (ici notre **site 3D interactif** + sondage) pour vérifier si les gens veulent vraiment payer *avant* de lancer l'usine.
8. **CAC :** combien on dépense en marketing/ventes pour gagner **1** nouveau client direct (`600 €` / vélociste en B2B ; `35 €` / cycliste en D2C).
9. **LTV :** tout l'argent brut qu'un client direct nous rapporte sur sa durée de vie (`3` ans → `4 410 €` par vélociste) ; doit dépasser **`3 × CAC`** (`7,35×` chez nous).
10. **Point mort :** le nombre minimum d'unités à vendre sur l'année pour couvrir les coûts fixes (`24 000 €`) et tomber à zéro perte (`750` Pack Pro en B2B ou `368` en D2C).
