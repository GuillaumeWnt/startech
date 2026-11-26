# Brief Inter-Projets : Startech → Blender (Dispositif Arrière Vélo Modulaire)

> **Statut :** 🟢 Prêt pour modélisation 3D industrielle modulaire (synthèse harmonisée des concepts ; architecture alignée sur le catalogue progressif « À partir de 49 € TTC » défini dans [`../../projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml`](../../projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml)).  
> **Usage :** Donner à l'agent du dépôt `blender` le chemin absolu de ce fichier (`c:\Users\guill\dev\M1\startech\code\3d\brief-blender.md`). Tous les visuels de référence sont indiqués ci-dessous par leurs chemins relatifs exacts depuis la racine du dépôt `startech` (conformément à `.agents/rules/redaction-et-schemas.md`).  
> **Justifications économiques & alternatives produit :** voir [`../../projet/01-ideation/choix-modules-prix-et-alternatives.md`](../../projet/01-ideation/choix-modules-prix-et-alternatives.md) et l'analyse physique des masses dans [`../../projet/01-ideation/impact-poids-cycliste.md`](../../projet/01-ideation/impact-poids-cycliste.md) (inutile de dupliquer le volet business dans la scène 3D).

---

## 1. Visuels de Référence & Consigne d'Harmonisation Industrielle

> **⚠️ Point d'attention critique sur les 3 visuels de référence :**  
> Les trois images ci-dessous sont des **croquis exploratoires issus de pistes différentes et ne sont PAS cohérentes entre elles** (fixations, orientations et positions de pochette divergentes). **Ne jamais les recopier littéralement ni les hybrider maladroitement.** L'objectif de la modélisation Blender est de **synthétiser et harmoniser le meilleur de chaque concept** en un **design industriel fin, cohérent, propre et professionnel** (niveau produit européen premium type *VanMoof / Quad Lock / Garmin / Specialized*) :
> - surfaces tendues à chanfreins/congés maîtrisés (zéro bloc brut), lignes de joint IP65 nettes ;
> - visserie inox Torx réaliste, aluminium CNC anodisé micro-billé, ABS/PC noir mat texturé ;
> - optique polycarbonate fumée à micro-lentilles / diffuseur interne crédible (pas de simple rectangle plat émissif) ;
> - pochette en tissu **Cordura balistique** à grain fin, zip étanche double curseur et coutures propres.

### Chemins relatifs exacts depuis la racine `startech/`

- **Concept B — Collier rigide sur tige de selle *(référence structurelle principale)* :**  
  `ressources/929939451_1127892043475870_666130925859017241_n.jpg` *(depuis ce fichier : [`../../ressources/929939451_1127892043475870_666130925859017241_n.jpg`](../../ressources/929939451_1127892043475870_666130925859017241_n.jpg))*  
  *Ce qu'on retient :* collier rigide à inserts multiples sur tige de selle, support court rigide, bloc feu stop + témoin 4 LED vertes sur le dessus, idée de dock supérieur batterie SRAM AXS. *(À corriger/harmoniser : déplacer la pochette proprement sous le châssis central plutôt qu'en déséquilibre latéral).*
- **Concept A — Agencement interne & accessoires *(référence contenu & éclaté)* :**  
  `ressources/928490133_1107046488836816_524695747840001484_n.jpg` *(depuis ce fichier : [`../../ressources/928490133_1107046488836816_524695747840001484_n.jpg`](../../ressources/928490133_1107046488836816_524695747840001484_n.jpg))*  
  *Ce qu'on retient :* contenu de la pochette (chambre à air pliée, démonte-pneus, cartouche CO2), PCB GPS + antenne, télécommande guidon 2 boutons. *(À écarter : la fixation par sangles souples sous rails de selle, qui oscille et fausse l'IMU).*
- **Concept C — Ambiance crépuscule & lisibilité latérale *(référence silhouettes & ailettes)* :**  
  `ressources/931777778_1621071972633548_4967931427364776232_n.jpg` *(depuis ce fichier : [`../../ressources/931777778_1621071972633548_4967931427364776232_n.jpg`](../../ressources/931777778_1621071972633548_4967931427364776232_n.jpg))*  
  *Ce qu'on retient :* finesse d'intégration sous la selle, ailettes clignotants ambre bien écartées pour la visibilité à 30–50 m, pochette profilée compacte placée **sous** le boîtier optique.

---

## 2. Pièce 3D Centrale d'Interface : Châssis d'Assemblage Modulaire

La crédibilité mécanique du produit repose sur une **pièce centrale d'interface intégrée au socle `mod_base`** qui relie tous les modules **sans jeu, sans cliquetis sur pavés et sans aucune collision géométrique** lorsqu'ils sont tous montés ensemble (Pack Complet).

### Architecture mécanique & électrique recommandée

1. **Ancrage tige de selle → Châssis central (rigidité IMU maximale) :**
   - **Collier aluminium CNC bi-coque** (anodisé gris titane/noir) serré par **2 vis inox Torx antivol à téton** + jeu d'inserts élastomères (Ø 27,2 / 30,9 / 31,6 mm + profil D-shape).
   - **Bras de liaison court et nervuré (~22 mm)** entre le collier et le châssis central : maintient le centre de gravité au plus près du tube de selle (minimise le porte-à-faux en danseuse) et garantit **zéro jeu mécanique** pour un filtrage IMU 6 axes irréprochable.
2. **Interfaces latérales gauche & droite (modules électriques `mod_clignotants`) :**
   - **Glissières en queue d'aronde à verrouillage positif** usinées/moulées dans les flancs du châssis + **2 pions de centrage cylindriques** (supprime tout jeu radial) + **loquet mécanique à ressort** (clic franc audible et démontage contrôlé).
   - **Électricité & étanchéité :** bloc de **pogo-pins dorés étanches IP65** entouré d'un **joint lèvre/torique silicone** comprimé lors du clipsage. Lorsque `mod_clignotants` n'est pas installé (configuration Base 49 €), des **caches affleurants noir mat** masquent proprement glissières et contacts.
3. **Interfaces supérieures / arrière-supérieures (`mod_adaptateur_axs` & `mod_gps`) — zéro collision :**
   - **Zone supérieure avant (dessus du châssis) :** rail en queue d'aronde + pions de centrage + loquet + bloc **pogo-pins IP65** dédié au **dock `mod_adaptateur_axs`** (bus alimentation DC-DC secours mutuel), sans masquer les 4 LED témoin de batterie situées sur le rebord arrière supérieur.
   - **Zone arrière-supérieure / capot dorsal :** glissière dédiée + **verrouillage par vis Torx antivol** (empêchant l'arrachement rapide du traceur) + **pogo-pins IP65** (alimentation + liaison UART/I2C) pour le **`mod_gps`** (antenne GNSS/LTE-M dégagée vers le ciel pour une réception satellite optimale + micro-grille buzzer 85 dB).
   - *Règle géométrique impérative :* `mod_adaptateur_axs` et `mod_gps` disposent chacun de leur propre zone d'accueil afin de pouvoir être clipsés **indépendamment ou simultanément** sans collision.
4. **Interface inférieure dédiée (`mod_pochette`) :**
   - **Rail mécanique renforcé en queue d'aronde + verrou à déclenchement rapide** sous le ventre du châssis central (**purement mécanique, sans pogo-pins**).
   - Dimensionné pour supporter une charge dynamique de **~240 g** (70 g pochette + ~170 g de contenu) sur pavés et graviers sans basculement ni cisaillement, et positionné suffisamment en retrait/dessous pour ne **jamais masquer l'optique arrière** (`led_stop` ni `led_cligno_g`/`d`).

---

## 3. Datasheet Masses par Module (Équilibrage Proportions & Porte-à-Faux 3D)

Utiliser ces masses de référence pour dimensionner finement les épaisseurs, les volumes et le centre de gravité (garder les éléments lourds — cellule `18650`, pochette chargée — **le plus près possible du tube de selle**) :

| Module | ID `.glb` | Masse à vide | Masse typique en usage | Contrainte géométrique 3D |
| :--- | :--- | :---: | :---: | :--- |
| **Socle Base** *(collier + châssis + feu stop IMU + batterie)* | `mod_base` | **75 g** | 75 g | Compact (~65 × 45 × 50 mm), bras court ~22 mm |
| **Clignotants + Télécommande** | `mod_clignotants` | **+35 g** | +35 g *(dont ~15 g guidon)* | Ailettes fines symétriques (largeur totale ~105 mm) |
| **Pochette étanche Cordura** | `mod_pochette` | **+70 g** | **+~240 g** *(70 g + ~170 g contenu)* | Volume ~0,5 L profilé contre le tube de selle |
| **Dock Adaptateur SRAM AXS** | `mod_adaptateur_axs` | **+20 g** | +44 g *(avec batterie AXS 24 g)* | Low-profile sur face supérieure, sans gêner la selle |
| **Module GPS Antivol + Alarme 85 dB** | `mod_gps` | **+25 g** | +25 g | Antenne GNSS dégagée vers le haut, verrouillage Torx |
| **Total Pack Complet Pro** | *(5 modules)* | **225 g** | **~395 g** *(~419 g avec AXS)* | Porte-à-faux maîtrisé, zéro interférence selle/cuisse |

---

## 4. Architecture de Scène `.glb` & Nommage des Meshes (Configurateur 3D Web)

Le site prétotype ([`../web/prototype-landing/index.html`](../web/prototype-landing/index.html)) embarque un **configurateur 3D temps réel (Three.js)** où l'utilisateur démarre sur le socle **Base (49 € TTC · 75 g)** et ajoute/retire chaque module à la carte avec une animation de clipsage en direct.

**Contraintes obligatoires dans Blender :**
1. **Un sous-objet / collection distinct par module** (ne jamais fusionner les 5 modules en un seul mesh monolithique !).
2. **Chaque module doit être exportable individuellement** (`mod_<id>.glb`) **ET rassemblé dans le `.glb` maître** (`velo-stop-modele.glb`) avec les noms de nœuds exacts ci-dessous pour que Three.js puisse basculer `object.visible`, animer le glissement sur rails et piloter l'émission des LED.
3. **Origine locale propre & coordonnées :** scène orientée **Y-up** à l'export glTF/GLB (`+Y` haut, `-Z` vers l'arrière du vélo), unité en mètres, pivot local de chaque module placé sur son **point d'ancrage sur le rail du châssis `mod_base`**.

### Table de nommage exacte des nœuds `.glb`

| ID catalogue (`hypotheses-financieres.yaml`) | Nom du nœud / groupe `.glb` | Géométrie & sous-meshes LED attendus |
| :--- | :--- | :--- |
| *(Contexte vélo)* | `velo_contexte` | Tube de selle carbone mat Ø 31,6 mm incliné à 73° + portion rails/selle stylisée (masquable) |
| **`base`** *(inclus, obligatoire)* | **`mod_base`** | Collier alu CNC (2 vis Torx + inserts) + bras court nervuré + châssis central d'interface (queues d'aronde, joints IP65, pogo-pins, caches affleurants) + boîtier ABS/PC noir mat + bouchon USB-C. Sous-meshes émissifs : **`led_stop`** (optique rouge centrale lenticulaire), **`led_batterie_4`** (4 micro-LED vertes). |
| **`clignotants`** *(option)* | **`mod_clignotants`** | Deux blocs ailettes/chevrons latéraux gauche & droite clipsés sur les rails latéraux de `mod_base` + **`mod_telecommande_guidon`** (~38 × 24 × 15 mm, 2 gros boutons tactiles `◄`/`►`). Sous-meshes émissifs : **`led_cligno_g`**, **`led_cligno_d`** (chevrons ambre). |
| **`pochette`** *(option)* | **`mod_pochette`** | Pochette semi-rigide Cordura étanche noir (~0,5 L, zip étanche double curseur, coutures fines) clipsée sur le rail inférieur de `mod_base`. Groupe interne **`pochette_contenu_interne`** (chambre à air enroulée + 2 démonte-pneus + cartouche CO2) pour la vue éclatée / X-Ray. |
| **`adaptateur_axs`** *(option)* | **`mod_adaptateur_axs`** | Dock supérieur clipsé sur le rail dessus de `mod_base` + cartouche batterie amovible **`axs_batterie_cartouche`** (contacts dorés). |
| **`gps`** *(option)* | **`mod_gps`** | Module arrière-supérieur discret verrouillé par vis Torx intégrant antenne GNSS/LTE-M + grille buzzer 85 dB. Sous-mesh émissif : **`led_gps_statut`** (micro-indicateur antivol cyan/vert). |

---

## 5. Règle de Taille de Fichiers & Livrables Attendus en Retour vers Startech

### Clarification importante sur les limites de poids de fichiers
- **Fichier source `.blend` et rendus `.png` HD : AUCUNE limite de 5 Mo.** Conserver le `.blend` en qualité studio complète (subdivisions propres, matériaux procéduraux/PBR haute définition, éclairage HDRI) dans le dépôt atelier `blender`, et exporter les rendus `.png` en haute définition sans compression destructrice.
- **Export `.glb` web uniquement : limite `< 5 Mo` (cible idéale `1 à 3 Mo`, compression géométrique Draco + textures WebP/KTX2, tolérance absolue max `8 Mo`).** Cette contrainte vise exclusivement l'export temps réel pour garantir :
  1. un **chargement rapide sur réseau mobile (4G)** lors des démonstrations et entretiens terrain (*GOTB*) ;
  2. une **fluidité WebGL à 60 FPS** sur smartphone comme sur ordinateur portable ;
  3. un **dépôt Git léger** et propre (pas de binaires web surdimensionnés).

### Fichiers à déposer dans Startech
- **Dépôt atelier (sources `.blend` conservées dans Blender) :** dossier projet de votre dépôt `blender` *(aucune contrainte de taille)*
- **Dossier de dépôt des exports finaux dans Startech :** `c:\Users\guill\dev\M1\startech\code\3d\exports\`
- **Livrables attendus :**
  1. `velo-stop-studio-3-4.png` — Vue 3/4 arrière sur tige de selle, rendu studio sombre/neutre premium (1920×1080 ou 4K, sans limite de Mo, Pack Complet avec feu stop + clignotant gauche allumés) pour le travail écrit et les pitchs.
  2. `velo-stop-eclate.png` — Vue éclatée haute définition (sans limite de Mo) mettant en valeur la **pièce centrale d'assemblage** (queues d'aronde, pogo-pins IP65, joints) et les **5 modules séparés** avec leurs axes de clipsage.
  3. `velo-stop-modele.glb` — Modèle 3D maître web **allégé (`1–3 Mo` cible, `< 5 Mo` recommandé, max `8 Mo`, compression Draco + textures WebP, Y-up, centré à l'origine)** contenant les **5 groupes nommés distinctement** pour `code/web/prototype-landing/`.
  4. *(Bonus configurateur)* Exports modulaires individuels (`mod_base.glb`, `mod_clignotants.glb`, `mod_pochette.glb`, `mod_adaptateur_axs.glb`, `mod_gps.glb`) si chargement paresseux à la demande.
