# Modèles & Rendus 3D (`code/3d/`)

Ce dossier sert à centraliser les **visuels 3D du produit retenu** :
- des **images PNG haute résolution** pour illustrer le travail écrit (chapitre 4) et les diapositives de pitch ;
- des **modèles 3D légers `.glb`** pour les afficher de façon interactive sur le site web (`code/web/`).

---

## 1. Organisation du dossier

| Dossier | Contenu |
| :--- | :--- |
| `scripts/` | Scripts Python Blender (`bpy`) reproductibles pour générer une scène ou un rendu automatique. |
| `exports/` | Fichiers finaux prêts à être intégrés ailleurs (`*.png`, `*.glb`). |

---

## 2. Deux façons de travailler la 3D (selon ton workflow)

### Option A — Utiliser un projet Blender dédié séparé (recommandé pour un gros modèle 3D)
Si tu as déjà un dépôt/workspace Blender dédié avec ses propres outils/MCP :
1. Complète le contrat d'échange [`brief-blender.md`](brief-blender.md) dès que l'objet 3D est défini (voir [`docs/guide-git-lf-et-inter-projets.md`](../../docs/guide-git-lf-et-inter-projets.md)).
2. Réalise la modélisation `.blend` dans ton projet Blender.
3. Copie uniquement les **exports finaux** (`.png` et `.glb`) dans `code/3d/exports/`.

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
