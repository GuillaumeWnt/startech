# Prétotype & Site Web (`code/web/`)

Ce dossier accueille les interfaces web de démonstration, maquettes IA de prétotypage (`devoir2.txt`) ou futures applications web du produit.

## 1. Démarrage rapide sans friction (`prototype-landing/`)
```powershell
uv run python -m http.server 8000 --directory code/web/prototype-landing
```
Puis ouvrir `http://localhost:8000` (ou utiliser l'extension VS Code **Live Server**).

## 2. Intégrer un modèle 3D `.glb` généré par Blender
Copier le fichier `.glb` depuis `code/3d/exports/` vers `code/web/prototype-landing/assets/` et activer `<model-viewer>` ou Three.js dans `index.html`.

## 3. Évolution vers un framework (Vite, React, Astro…)
Si le produit retenu nécessite une véritable web-app :
```powershell
cd code/web
npm create vite@latest app
```
`node_modules/` et `dist/` sont déjà ignorés par `.gitignore` et `.aiexclude`.
