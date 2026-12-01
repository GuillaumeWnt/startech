# Modèles & Rendus 3D (`code/3d/`)

Ce dossier centralise le **contrat d'interface CAO/3D** et tous les **visuels et modèles 3D exportés du dispositif arrière vélo modulaire** :
- des **images PNG/JPG haute résolution** pour illustrer le travail écrit ([`livrables/rapport-ecrit/04-approche-technique-prototype.md`](../../livrables/rapport-ecrit/04-approche-technique-prototype.md)) et les diapositives de pitch ;
- des **modèles 3D légers `.glb` (compression Draco)** alimentant directement le configurateur WebGL temps réel ([`code/web/prototype-landing/`](../web/prototype-landing/)).

> **Synchronisation ingénierie :** la scène source `velo_stop.blend` et sa documentation d'architecture interne (`docs/architecture-interne-et-interfaces.md` : architecture interne inversée `mod_base`, tiroir bi-LiPo `2 × 803048` + `TPS2121`, porte arrière basculante IP65, 4 caches queue d'aronde 60°, pogo-pins axiaux, verrouillage maître Torx, capot AXS IP65, port Di2/EPS IP67) résident dans le **projet Blender externe `04_velo_stop_modulaire`** et sont intégralement capitalisées dans [`brief-blender.md`](brief-blender.md) et [`projet/01-ideation/etude-technologie-et-produit.md`](../../projet/01-ideation/etude-technologie-et-produit.md).

---

## 1. Organisation du dossier & Inventaire actuel des exports

| Dossier | Contenu |
| :--- | :--- |
| `brief-blender.md` | Contrat d'échange Startech ↔ Blender : cotes, architecture interne inversée, antivol, connectique, nommage des nœuds `.glb`. |
| `scripts/` | Scripts Python Blender (`bpy`) locaux de test/reproduction (ex. `exemple_scene_blender.py`). |
| `exports/` | Exports finaux livrés depuis le projet Blender externe (`*.glb`, `*.png`, `*.jpg`), prêts pour le web et les livrables. |

### Exports livrés dans `code/3d/exports/`

- **Modèles WebGL `.glb` (7 fichiers, compression Draco, tous `< 500 Ko`) :**
  - `velo-stop-modele.glb` (~491 Ko) — modèle maître complet (tous les modules + `velo_contexte` + `cables_demo` masqué par défaut) ;
  - `mod_base.glb` (~258 Ko) — socle Base 49 € (`64,7 × 44,9 × 49,8 mm`, porte basculante, PCB avant, tiroir `2 × 803048`, 4 caches) ;
  - `mod_pochette.glb` (~57 Ko), `mod_clignotants.glb` (~54 Ko), `mod_adaptateur_axs.glb` (~42 Ko), `mod_gps.glb` (~30 Ko) — modules individuels ;
  - `cables_demo.glb` (~43 Ko) — câbles de démonstration indépendants (`cable_usbc` et `cable_derailleur_di2` + `cable_di2_clips`).
- **Rendus techniques & studio `.png` HD (12 fichiers) :**
  - Vues d'ensemble et d'architecture interne : `velo-stop-studio-3-4.png`, `velo-stop-compact-ouvert.png`, `velo-stop-eclate.png`, `velo-stop-eclate-ferme.png`, `velo-stop-eclate-ouvert.png`, `velo-stop-cables-connexion.png` ;
  - Combinaisons modulaires (6 configurations) : `velo-stop-combo-base.png`, `velo-stop-combo-base-clignotants.png`, `velo-stop-combo-base-pochette.png`, `velo-stop-combo-base-gps.png`, `velo-stop-combo-base-axs-pochette.png`, `velo-stop-combo-base-clignotants-gps.png`.
- **Visuels photoréalistes d'ambiance `.jpg` (4 fichiers) :** `Gemini_Generated_Image_*.jpg`.

---

## 2. Deux façons de travailler la 3D (selon ton workflow)

### Option A — Utiliser un projet Blender dédié séparé (workflow retenu pour `04_velo_stop_modulaire`)
1. Mettre à jour le contrat d'échange [`brief-blender.md`](brief-blender.md) dès qu'une interface mécanique, électronique ou un nœud `.glb` évolue (voir [`docs/guide-git-lf-et-inter-projets.md`](../../docs/guide-git-lf-et-inter-projets.md)).
2. Réaliser la modélisation `.blend` et les rendus haute résolution dans le projet Blender externe `04_velo_stop_modulaire`.
3. Copier uniquement les **exports finaux** (`.png` et `.glb` allégés Draco) dans `code/3d/exports/` (et les `.glb` web dans `code/web/prototype-landing/assets/models/` lorsque le site est mis à jour).

### Option B — Lancer un script Blender directement en ligne de commande
Blender 5.3 est installé sur ce poste (`C:\Program Files\Blender Foundation\Blender 5.3\blender.exe`).  
Tu peux tester le script d'exemple (qui crée un volume simple, l'éclaire et exporte `demo_produit.png` + `demo_produit.glb` dans `exports/`) avec :

```powershell
& "C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" --background --python code/3d/scripts/exemple_scene_blender.py
```

- `--background` signifie que Blender calcule le rendu sans ouvrir son interface lourde.
- `--python ...` indique le script à exécuter.

---

## 3. Alternative rapide 100 % Python (sans Blender)
Pour visualiser rapidement une forme géométrique 3D ou des données en 3D dans un notebook Jupyter, tu peux utiliser **`plotly`** (déjà installé) ou activer les librairies de maillage 3D :
```powershell
uv sync --extra 3d
```
