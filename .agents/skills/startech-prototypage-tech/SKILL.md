---
name: startech-prototypage-tech
description: >-
  Utiliser ce skill pour concevoir ou enrichir le prétotype web (code/web), un rendu ou modèle 3D Blender CLI (code/3d), une animation explicative (code/animations) ou un notebook Jupyter (code/notebooks).
---

# Skill : Prototypage Technique (Web, 3D, Animations, Notebooks)

## Étapes obligatoires
1. **Choisir la brique adaptée dans `code/` :**
   - **Prétotype / Landing web :** `code/web/prototype-landing/` (ou nouveau sous-dossier dédié si un framework JS est initialisé plus tard).
   - **Rendu / Modèle 3D :** `code/3d/scripts/` avec Blender 5.3 CLI (`C:\Program Files\Blender Foundation\Blender 5.3\blender.exe --background --python ...`) pour exporter PNG et `.glb`.
   - **Animation explicative :** `code/animations/scripts/` (Matplotlib/Pillow, Plotly animé ou Manim/Blender) exportant vers `code/animations/exports/`.
   - **Notebook mixte code + narration :** `code/notebooks/` exécuté via le kernel `.venv`.
2. **Vérifier la reproductibilité :** tout script Python doit tourner via `uv run`, passer `uv run ruff check code/` et écrire ses sorties dans le dossier `exports/` ou `prototype-landing/` prévu.
3. **Documenter :** résumer la démarche et les résultats obtenus pour alimenter `livrables/rapport-ecrit/04-approche-technique-prototype.md`.
