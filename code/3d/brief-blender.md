# Brief Inter-Projets : Startech → Blender (Dispositif Arrière Vélo Intelligent)

> **Statut :** 🟢 Prêt pour une première passe de modélisation 3D (Concept B privilégié ; dimensions définitives à affiner après validation PCB/batterie).  
> **Usage :** Donner à l'agent du dépôt `blender` le chemin absolu de ce fichier (`c:\Users\guill\dev\M1\startech\code\3d\brief-blender.md`). Tous les visuels de référence sont indiqués ci-dessous par leurs chemins relatifs depuis la racine du dépôt `startech`.

---

## 1. Visuels de Référence à Consulter (chemins relatifs depuis `startech/`)

- **Référence principale (Concept B — Collier rigide sur tige de selle) :**  
  `ressources/929939451_1127892043475870_666130925859017241_n.jpg`  
  *(À suivre prioritairement : collier à inserts, support court rigide, bloc feu stop + clignotants chevrons, témoin 4 LED vertes sur le dessus, pochette zippée latérale/inférieure pour chambre à air + batterie de réserve, trappe supérieure optionnelle).*
- **Référence secondaire (Concept A — Vue intérieure ouverte & module GPS) :**  
  `ressources/928490133_1107046488836816_524695747840001484_n.jpg`  
  *(Pour s'inspirer de l'agencement interne : chambre à air pliée, batterie, adaptateur dérailleur, PCB GPS + antenne, télécommande 2 boutons guidon).*
- **Référence ambiance & gabarit vélo (Concept C — Mise en situation crépuscule) :**  
  `ressources/931777778_1621071972633548_4967931427364776232_n.jpg`

---

## 2. Spécifications de l'Objet 3D à Modéliser

### Sous-ensemble 1 : Fixation sur tige de selle (Concept B)
- **Tube de selle de référence (contexte de présentation) :** cylindre Ø 31,6 mm incliné à ~73° (carbone mat / alu anodisé noir).
- **Collier rigide :** double bride aluminium anodisé gris titane/noir avec 2 vis BTR inox (type antivol Torx) + jeu de 3 inserts élastomères (27,2 / 30,9 / 31,6 mm).
- **Bras de liaison court et rigide** (env. 20–25 mm) pour garantir la rigidité mécanique de l'IMU 6 axes.

### Sous-ensemble 2 : Boîtier Électronique & Optique Arrière
- **Encombrement indicatif :** largeur ~95 mm × hauteur ~45 mm × profondeur ~55 mm (chanfreins doux, étanchéité IP65, boîtier ABS/PC noir mat texturé).
- **Face arrière (optique fumée polycarbonate) :**
  - **Centre :** barre LED rouge haute intensité (feu de position / feu stop voiture).
  - **Gauche & Droite :** chevrons clignotants ambre bien détachés (`◄` / `►`).
- **Face supérieure :** indicateur de charge à **4 micro-LED vertes** + bouchon silicone étanche pour port **USB-C**.
- *(Option démontable / éclaté)* : logement interne pour batterie Li-ion cylindrique `18650`, PCB MCU + IMU + module GPS.

### Sous-ensemble 3 : Module Pochette Amovible (sous / contre le boîtier)
- **Pochette semi-rigide textile technique noir** (tissu Cordura / néoprène étanche, zip étanche double curseur) clippée sous le support sans jamais masquer la face lumineuse.
- **Volume utile cible :** ~0,4 à 0,6 L (assez pour 1 chambre à air route/VTT pliée + 2 démonte-pneus + batterie de secours / adaptateur SRAM AXS).

### Sous-ensemble 4 : Télécommande Sans Fil au Guidon
- **Format ultra-compact** (~38 × 24 × 15 mm), bracelet silicone/collier pour cintre Ø 22,2 à 31,8 mm.
- **2 gros boutons tactiles ergonomiques** (`◄` / `►`, utilisables avec des gants d'hiver) avec pictogrammes rétroéclairés ambre.

---

## 3. Livrables Attendus en Retour vers Startech

- **Dépôt atelier (sources `.blend` conservées dans Blender) :** dossier projet de votre dépôt `blender`
- **Dossier de dépôt des exports finaux dans Startech :** `c:\Users\guill\dev\M1\startech\code\3d\exports\`
- **Fichiers attendus :**
  1. `velo-stop-studio-3-4.png` — Vue 3/4 arrière sur tige de selle, fond studio clair neutre (1920×1080, feu stop + clignotant gauche allumés) pour le travail écrit.
  2. `velo-stop-eclate.png` — Vue éclatée montrant collier + boîtier optique + pochette amovible + télécommande guidon.
  3. `velo-stop-modele.glb` — Modèle 3D allégé (< 5 Mo, orienté Y-up, centré à l'origine) pour intégration interactive dans `code/web/prototype-landing/`.
