# Plan d'exécution — Clarifications `code/`, Notebooks, Git LF & Inter-projets

- [x] Étape 1 : Diagnostiquer la configuration Git (`core.autocrlf`, `.gitattributes`, fichiers CRLF existants)
- [x] Étape 2 : Réécrire `code/README.md`, `code/web/README.md`, `code/3d/README.md`, `code/animations/README.md` et créer `code/notebooks/README.md` pour une clarté maximale
- [x] Étape 3 : Enrichir en profondeur `code/notebooks/01-modele-financier-startech.ipynb` et créer `code/notebooks/02-animations-et-visualisations.ipynb`
- [x] Étape 4 : Mettre à jour `.vscode/tasks.json` (`--bind 127.0.0.1`) et `.gitattributes` (protection des fichiers de `ressources/`)
- [x] Étape 5 : Capitaliser les explications détaillées dans `docs/guide-git-lf-et-inter-projets.md` et mettre à jour `docs/historique.md`
- [x] Étape 6 : Exécuter la validation complète (`uv run ruff`, `uv run pytest`, exécution des 2 notebooks, contrôle Git)
