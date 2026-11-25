# Espace Technique & Prototypage (`code/`)

Cet espace modulaire regroupe tout le code utile au projet Startech sans figer les choix technologiques.

| Sous-dossier | Rôle | Comment démarrer |
| :--- | :--- | :--- |
| [`src/startech_tools/`](src/startech_tools/finance.py) | Package Python installable (`uv`), calculs de chaîne de valeur, pricing, CAC/LTV, point mort | `uv run pytest` |
| [`tests/`](tests/test_finance.py) | Tests unitaires automatisés (`pytest`) | `uv run pytest` |
| [`notebooks/`](notebooks/01-modele-financier-startech.ipynb) | Notebooks Jupyter mêlant explications, formules et graphiques | Ouvrir dans VS Code (kernel `.venv`) |
| [`web/`](web/README.md) | Prétotype web / landing page (extensible vers Vite/React/Astro) | `uv run python -m http.server 8000 --directory code/web/prototype-landing` |
| [`3d/`](3d/README.md) | Scripts Blender 5.3 CLI pour rendus produit PNG et exports web `.glb` | `blender --background --python code/3d/scripts/exemple_scene_blender.py` |
| [`animations/`](animations/README.md) | Scripts d'animations explicatives (double entonnoir, vulgarisation produit) | `uv run python code/animations/scripts/demo_double_entonnoir.py` |
