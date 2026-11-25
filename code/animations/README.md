# Animations Explicatives (`code/animations/`)

Ce dossier sert à créer des **animations visuelles** (GIF ou graphiques animés) pour expliquer simplement un concept technique ou économique au public, aux clients ou au jury (par exemple le fonctionnement du produit ou le double entonnoir Acquisition / Fidélisation).

---

## 1. Organisation du dossier

| Dossier | Contenu |
| :--- | :--- |
| `scripts/` | Scripts Python autonomes pour regénérer rapidement un fichier animé. |
| `exports/` | Fichiers générés prêts à glisser dans PowerPoint, LaTeX, Markdown ou le site web (`*.gif`, `*.html`, `*.mp4`). |

---

## 2. Comment générer et voir une animation ?

### Méthode interactive (recommandée pour comprendre et modifier)
Ouvre le notebook pédagogique [`code/notebooks/02-animations-et-visualisations.ipynb`](../notebooks/02-animations-et-visualisations.ipynb) dans VS Code : il explique chaque étape et affiche l'animation et les graphiques interactifs directement sous le code.

### Méthode rapide en ligne de commande
Pour régénérer le GIF du double entonnoir dès que tu modifies `hypotheses-financieres.yaml` :

```powershell
uv run python code/animations/scripts/demo_double_entonnoir.py
```

Le fichier est créé dans `code/animations/exports/demo_double_entonnoir.gif` (clique dessus dans VS Code pour le visualiser).

---

## 3. Besoin de formats vidéo avancés ? (Optionnel)
- **Export vidéo `.mp4` :** exécute `uv sync --extra animations` (installe `imageio-ffmpeg`).
- **Animations type schémas mathématiques :** `uv add manim` si nécessaire plus tard.
- **Rotation 3D du produit :** réalisable dans Blender (`code/3d/`).
