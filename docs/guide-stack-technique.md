# Guide de la Stack Technique & Modularité (`code/`)

L'architecture de [`code/`](../code/README.md) permet d'activer uniquement les outils nécessaires au produit retenu, tout en gardant un socle Python reproductible géré par **`uv`**.

![Architecture du Workspace Startech](schemas/architecture-workspace.drawio.svg)

---

## 1. Python, Calculs Financiers & Tests (`uv`)

- **Environnement :** Python 3.12 géré via `pyproject.toml` et `uv.lock` (`.venv/`).
- **Package local :** [`code/src/startech_tools/finance.py`](../code/src/startech_tools/finance.py) lit [`projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml`](../projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml) pour calculer la remontée de chaîne de valeur, les 3 méthodes de prix, le CAC, le LTV (`> 3 × CAC`) et le point mort.
- **Tests & Qualité :**
  ```powershell
  uv run pytest
  uv run ruff check code/
  uv run ruff format code/
  ```
- **Groupes de dépendances optionnelles (`pyproject.toml`) :**
  ```powershell
  uv sync --extra 3d          # trimesh, numpy-stl
  uv sync --extra animations  # imageio, imageio-ffmpeg (export MP4)
  uv sync --extra notebooks   # jupyterlab, scipy
  ```

---

## 2. Notebooks Jupyter (`code/notebooks/`)

- **Usage :** mêler narration pédagogique (ex. justification économique du rapport écrit), formules, tableaux Pandas et graphiques Matplotlib/Plotly dans [`01-modele-financier-startech.ipynb`](../code/notebooks/01-modele-financier-startech.ipynb).
- **Dans VS Code :** ouvrir le `.ipynb` et sélectionner le kernel `.venv (Python 3.12)`.

---

## 3. Site Web / Prétotype (`code/web/`)

- **Par défaut (zéro friction) :** [`code/web/prototype-landing/`](../code/web/prototype-landing/index.html) est une maquette HTML/CSS/JS statique prête pour les tests de prétotypage (mesure d'intention sans backend). Prévisualisable via Live Preview dans VS Code ou `uv run python -m http.server 8000 --bind 127.0.0.1 --directory code/web/prototype-landing` (puis ouvrir `http://127.0.0.1:8000`, `Ctrl+C` pour arrêter).
- **Évolution modulaire :** si le produit retenu nécessite une application complète (React, Vite, Astro, FastAPI…), créer un sous-dossier dédié (ex. `code/web/app/`) sans perturber le reste du dépôt.

---

## 4. Rendu 3D Produit (`code/3d/`)

- **Blender 5.3 CLI détecté sur le poste :** `C:\Program Files\Blender Foundation\Blender 5.3\blender.exe`.
- **Workflow reproductible :** scripter la scène dans [`code/3d/scripts/exemple_scene_blender.py`](../code/3d/scripts/exemple_scene_blender.py) pour générer en ligne de commande un rendu PNG haute qualité (rapport écrit / slides) et un export léger `.glb` intégrable dans le site web via `<model-viewer>` ou Three.js :
  ```powershell
  & "C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" --background --python code/3d/scripts/exemple_scene_blender.py
  ```
- **Alternative rapide sans Blender :** graphiques 3D interactifs via `plotly` ou `trimesh` dans un notebook Jupyter.

---

## 5. Animations Explicatives (`code/animations/`)

Plusieurs niveaux sont disponibles selon le besoin de vulgarisation client ou jury :
1. **Python `matplotlib.animation` + Pillow (déjà prêt) :** voir [`demo_double_entonnoir.py`](../code/animations/scripts/demo_double_entonnoir.py) qui génère un GIF explicatif directement depuis le modèle YAML.
2. **Plotly animé :** courbes de sensibilité interactives intégrables en HTML dans le site web ou le notebook.
3. **Web SVG / CSS / Canvas :** schémas animés interactifs sur la landing page.
4. **Avancé (optionnel) :** `uv add manim` (animations mathématiques/schématiques) ou animation caméra Blender CLI.

---

## 6. Schémas Mermaid & Draw.io (`docs/schemas/`)

- **Mermaid :** directement rédigé dans les fichiers `.md` (prévisualisé dans VS Code via `bierner.markdown-mermaid`).
- **Draw.io :** fichiers `.drawio.svg` à **XML embarqué** (lisibles comme images SVG et modifiables graphiquement dans VS Code avec `hediet.vscode-drawio`).
- **Export CLI depuis Draw.io Desktop :**
  ```powershell
  & "$env:LOCALAPPDATA\Programs\draw.io\draw.io.exe" -x -f svg -e -b 10 -o cible.drawio.svg source.drawio
  ```
