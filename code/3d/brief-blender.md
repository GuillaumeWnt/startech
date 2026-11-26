# Brief Inter-Projets : Startech → Blender (Dispositif Arrière Vélo Modulaire)

> **Statut :** 🟢 Prêt pour modélisation 3D modulaire (Concept B privilégié ; architecture alignée sur le catalogue progressif « À partir de 49 € TTC » défini dans [`../../projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml`](../../projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml)).  
> **Usage :** Donner à l'agent du dépôt `blender` le chemin absolu de ce fichier (`c:\Users\guill\dev\M1\startech\code\3d\brief-blender.md`). Tous les visuels de référence sont indiqués ci-dessous par leurs chemins relatifs exacts depuis la racine du dépôt `startech` (conformément à `.agents/rules/redaction-et-schemas.md`).

---

## 1. Visuels de Référence à Consulter (chemins relatifs depuis la racine `startech/`)

- **Référence principale (Concept B — Collier rigide sur tige de selle) :**  
  `ressources/929939451_1127892043475870_666130925859017241_n.jpg` *(depuis ce fichier : [`../../ressources/929939451_1127892043475870_666130925859017241_n.jpg`](../../ressources/929939451_1127892043475870_666130925859017241_n.jpg))*  
  *(À suivre prioritairement : collier à inserts, support court rigide, bloc feu stop + clignotants chevrons, témoin 4 LED vertes sur le dessus, pochette zippée inférieure pour chambre à air + kit dépannage, dock supérieur batterie SRAM AXS).*
- **Référence secondaire (Concept A — Vue intérieure ouverte & module GPS) :**  
  `ressources/928490133_1107046488836816_524695747840001484_n.jpg` *(depuis ce fichier : [`../../ressources/928490133_1107046488836816_524695747840001484_n.jpg`](../../ressources/928490133_1107046488836816_524695747840001484_n.jpg))*  
  *(Pour l'agencement interne : chambre à air pliée, batterie, adaptateur dérailleur, PCB GPS + antenne, télécommande 2 boutons guidon).*
- **Référence ambiance & gabarit vélo (Concept C — Mise en situation crépuscule) :**  
  `ressources/931777778_1621071972633548_4967931427364776232_n.jpg` *(depuis ce fichier : [`../../ressources/931777778_1621071972633548_4967931427364776232_n.jpg`](../../ressources/931777778_1621071972633548_4967931427364776232_n.jpg))*

---

## 2. Exigence Critique : Architecture Modulaire & Nommage des Meshes `.glb` (Configurateur 3D Temps Réel)

Le site prétotype ([`../web/prototype-landing/`](../web/prototype-landing/)) embarque un **configurateur 3D temps réel (Three.js)** où l'utilisateur démarre sur le socle **Base (49 € TTC)** et ajoute/retire chaque module à la carte avec une animation de clipsage en direct.

**Contraintes obligatoires dans Blender :**
1. **Un sous-objet / collection distinct par module** (ne jamais fusionner les 5 modules en un seul mesh monolithique !).
2. **Chaque module doit être exportable individuellement** (`mod_<id>.glb`) **ET rassemblé dans le `.glb` maître** (`velo-stop-modele.glb`) avec les noms de nœuds exacts ci-dessous pour que Three.js puisse basculer `object.visible`, animer la position de clipsage et piloter l'émission des LED.
3. **Origine locale propre & coordonnées :** scène orientée **Y-up** à l'export glTF/GLB (`+Y` haut, `-Z` vers l'arrière du vélo), unité en mètres, pivot de chaque module placé sur son point d'ancrage mécanique sur le socle `mod_base`.

### Table de correspondance Catalogue Modulaire ↔ Objets 3D Blender

| ID catalogue (`hypotheses-financieres.yaml`) | Nom du nœud / groupe `.glb` | Prix TTC & Poids | Géométrie & sous-meshes LED attendus |
| :--- | :--- | :---: | :--- |
| *(Contexte vélo)* | `velo_contexte` | — | Tube de selle carbone mat Ø 31,6 mm incliné à 73° + portion rails/selle stylisée (optionnellement masquable) |
| **`base`** *(inclus, obligatoire)* | **`mod_base`** | **49 €** · **75 g** | Collier rigide alu anodisé (2 vis Torx antivol + inserts) + bras court rigide (~22 mm) + boîtier central biseauté IP65 (~65 × 45 × 50 mm, ABS/PC noir mat) + bouchon USB-C. Sous-meshes émissifs : **`led_stop`** (barre rouge centrale), **`led_batterie_4`** (4 micro-LED vertes face supérieure). |
| **`clignotants`** *(option)* | **`mod_clignotants`** | **+25 €** · **+35 g** | Deux blocs ailettes/chevrons latéraux gauche & droite clippés sur les flancs de `mod_base` (portant la largeur totale à ~105 mm) + **`mod_telecommande_guidon`** (format ~38 × 24 × 15 mm, 2 gros boutons tactiles `◄`/`►`). Sous-meshes émissifs : **`led_cligno_g`**, **`led_cligno_d`** (chevrons ambre). |
| **`pochette`** *(option)* | **`mod_pochette`** | **+20 €** · **+70 g** | Pochette semi-rigide Cordura étanche noir (~0,5 L, zip étanche double curseur) glissée/clippée sous `mod_base` sans masquer `led_stop`. Inclure un groupe interne **`pochette_contenu_interne`** (chambre à air enroulée + 2 démonte-pneus + cartouche CO2) pour la vue éclatée / transparente. |
| **`adaptateur_axs`** *(option)* | **`mod_adaptateur_axs`** | **+15 €** · **+20 g** | Dock/trappe supérieure clipsée sur le dessus de `mod_base` accueillant une **cartouche batterie SRAM AXS** amovible (`axs_batterie_cartouche`, secours mutuel DC-DC). |
| **`gps`** *(option)* | **`mod_gps`** | **+45 €** · **+25 g** | Capot/extension arrière-supérieur discret intégrant l'antenne GNSS/LTE-M + grille buzzer alarme 85 dB. Sous-mesh émissif : **`led_gps_statut`** (micro-indicateur/halo antivol cyan/vert). |

> **Rappel tarifaire de référence :** Base seule = **49 €** (75 g) · Base + Clignotants = **74 €** (110 g) · Pack Urbain (+ Pochette) = **94 €** (180 g) · Pack Complet Pro (5 modules) = **139 € TTC groupé** vs **154 € à la carte** (225 g).

---

## 3. Livrables Attendus en Retour vers Startech

- **Dépôt atelier (sources `.blend` conservées dans Blender) :** dossier projet de votre dépôt `blender`
- **Dossier de dépôt des exports finaux dans Startech :** `c:\Users\guill\dev\M1\startech\code\3d\exports\`
- **Fichiers attendus :**
  1. `velo-stop-studio-3-4.png` — Vue 3/4 arrière sur tige de selle, fond studio sombre/neutre premium (1920×1080, Pack Complet avec feu stop + clignotant gauche allumés) pour le travail écrit.
  2. `velo-stop-eclate.png` — Vue éclatée montrant les **5 modules séparés** (`mod_base`, `mod_clignotants` + télécommande, `mod_pochette` + contenu, `mod_adaptateur_axs`, `mod_gps`) avec leurs axes de clipsage.
  3. `velo-stop-modele.glb` — Modèle 3D maître allégé (< 5 Mo, compressé Draco optionnel, orienté Y-up, centré à l'origine) contenant les **5 groupes nommés distinctement** pour le configurateur 3D Three.js de `code/web/prototype-landing/`.
  4. *(Bonus configurateur)* Exports modulaires individuels (`mod_base.glb`, `mod_clignotants.glb`, `mod_pochette.glb`, `mod_adaptateur_axs.glb`, `mod_gps.glb`) si chargement à la demande souhaité.
