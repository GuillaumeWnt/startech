# Rendu 3D Produit (`code/3d/`)

Ce dossier permet de générer des visuels 3D photoréalistes (pour le rapport écrit et les slides) et des modèles `.glb` interactifs (pour le site web `code/web/`).

## 1. Blender 5.3 CLI (Installé sur ce poste)
Chemin détecté : `C:\Program Files\Blender Foundation\Blender 5.3\blender.exe`

```powershell
# Générer un rendu studio PNG et un modèle web .glb depuis le script exemple
& "C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" --background --python code/3d/scripts/exemple_scene_blender.py
```

Les fichiers générés sont placés dans `code/3d/exports/`.

## 2. Alternatives légères en Python
Pour des géométries paramétriques rapides ou une vue 3D interactive dans un notebook :
```powershell
uv sync --extra 3d   # installe trimesh et numpy-stl
```
