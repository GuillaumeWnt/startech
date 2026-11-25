---
trigger: glob
globs: "**/*.py, **/*.ipynb, code/**/*"
description: Standards de code Python avec uv, Ruff, pytest, notebooks Jupyter, maquettes web, rendu 3D Blender CLI et animations.
---

# Standards Code, Notebooks, Web, 3D & Animations

## 1. Python & `uv`
- Gérer toutes les dépendances via `uv add` / `uv sync` et exécuter exclusivement via `uv run` (`uv run pytest`, `uv run ruff check code/`, `uv run python ...`).
- Respecter le formatage Ruff (longueur de ligne 100, Python >= 3.12, docstrings françaises concises sur les fonctions publiques).
- Ne jamais dupliquer les paramètres financiers dans le code : lire `projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml` via `startech_tools.finance.charger_hypotheses`.

## 2. Notebooks Jupyter (`code/notebooks/`)
- Utiliser l'interpréteur `.venv` du projet.
- Chaque notebook doit être exécutable de haut en bas (*Restart & Run All*) sans dépendre d'un ordre caché, et rester lisible (cellules Markdown explicatives + graphiques propres).

## 3. Web, 3D & Animations (Architecture Évolutive)
- **Web (`code/web/`) :** démarrer léger (HTML/CSS/JS statique dans `prototype-landing/`) ; si une application complexe émerge, l'isoler dans un sous-dossier dédié (ex. `code/web/app/`) avec son propre `package.json` (sans polluer la racine).
- **3D (`code/3d/`) :** privilégier des scripts Python reproductibles pour Blender CLI (`blender --background --python ...`) exportant des rendus PNG et des modèles `.glb` légers vers `code/3d/exports/` (ou vers `code/web/`).
- **Animations (`code/animations/`) :** placer les scripts générateurs dans `code/animations/scripts/` et les exports finaux (`.gif`, `.mp4`, `.svg`) dans `code/animations/exports/`.
