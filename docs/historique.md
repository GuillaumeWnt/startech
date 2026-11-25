# Historique du Projet Startech

```mermaid
flowchart LR
    S0["Socle Ancien : Docs Moodle"] --> S1["Init Workspace : uv, Git, Antigravity"] --> S2["Session Courante : Docs code, Notebooks & Git LF"]
```

## Socle Ancien *(compacté)*
- Dépôt initial contenant les 12 fichiers bruts du cours Startech (HENALLUX Arlon — `TEM1002-NTEA_IA`, 2026–2027).

## Évolution Récente *(synthétique)*
- Initialisation Git (`main`), classement des 12 documents officiels dans `ressources/`, environnement Python `uv`, config `.vscode/`, gouvernance Antigravity locale (`.agents/`), feuille de route et 3 schémas `.drawio.svg`.
- Création des espaces `projet/01..06/`, `code/` (finance, tests, web, 3D, animations) et `livrables/`.

## Session Courante *(détaillée)*
- Réécriture pédagogique de `code/README.md` et de tous les sous-README (`web/`, `3d/`, `animations/`, nouveau `notebooks/README.md`).
- Refonte détaillée de `code/notebooks/01-modele-financier-startech.ipynb` (tableaux, sensibilité, interprétations) et ajout de `code/notebooks/02-animations-et-visualisations.ipynb` (GIF + Plotly HTML).
- Correction du serveur web local (`--bind 127.0.0.1`), suppression de l'avertissement Git CRLF sur `ressources/` (`ressources/** -text`) et guide `docs/guide-git-lf-et-inter-projets.md`.
