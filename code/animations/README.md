# Animations Explicatives (`code/animations/`)

Ce dossier accueille les animations destinées à expliquer un concept technique, le fonctionnement du produit ou le modèle économique lors des pitchs et sur le site web.

## Options disponibles
1. **Python `matplotlib.animation` + Pillow (prêt immédiatement) :** génère des GIF légers directement depuis les données du projet (`uv run python code/animations/scripts/demo_double_entonnoir.py`).
2. **Export MP4 vidéo :** activer `uv sync --extra animations` (`imageio-ffmpeg`).
3. **Graphiques animés interactifs (HTML) :** via `plotly` dans un notebook ou exportés vers `code/web/`.
4. **Animations avancées :** `uv add manim` (schémas mathématiques/techniques) ou animation caméra dans Blender 5.3 (`code/3d/`).
