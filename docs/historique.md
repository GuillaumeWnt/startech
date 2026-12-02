# Historique du Projet Startech

```mermaid
flowchart LR
    S0["Socle Ancien : Docs, 3D & WebGL"] --> S1["Évolution Récente : Notebooks, BMC v1-v3 & Devoirs 1-3"] --> S2["Session Courante : Kit Autonome Pitch 7 min (4 Membres)"]
```

## Socle Ancien *(compacté)*
- Initialisation Git, classement des 12 originaux dans `ressources/`, environnement `uv`, gouvernance `.agents/`, anonymisation RGPD du sondage (`N = 17`), `hypotheses-financieres.yaml` (`49 € → 139 €`), `startech_tools` (`finance.py`, `physique_velo.py`, `pytest`), 7 `.glb` Draco, 12 rendus HD et site WebGL scrollytelling 3D (`SIGNAL R1`).

## Évolution Récente *(synthétique)*
- Synchronisation complète de l'architecture interne inversée (`~70 cm³`, `2 × 803048` + `TPS2121`, porte basculante `-105°` + vis Torx maître, pogo-pins axiaux, AXS/Di2) et création du backlog `projet/07-pistes-amelioration/`.
- Refonte pédagogique atomique de `01-modele-financier-startech.ipynb` et `03-impact-poids-cycliste.ipynb`, complétion de `E01` M. Capelle, `personas-v1.md`, `vpc-v1.md`, historique immuable `bmc-v1`/`v2`/`v3` (`.md` + `.drawio.svg`), `budget-prototype-finale.md` (`618,70 € TVAC` / `497,95 €` labo) et checklists `devoir-1/2/3`.

## Session Courante *(détaillée)*
- **Autonomisation complète de `livrables/presentations/pitch-intermediaire-7min/` :** création de `visuels-slides/` (**29 visuels prêts** : logo `SIGNAL R1`, rendus 3D Blender, photos, GIF double entonnoir, 11 graphiques extraits des notebooks `01`/`03`, export light HD `bmc-v3.png`, et 7 nouveaux graphiques/schémas générés pour sondage `N=17`, VPC, concurrence+DMU, pivots `v1→v3`, budget proto `618,70 €` et garde-fou+plan Q2).
- **Guides autonomes 4 membres (`repartition-et-taches-pitch.md`, `debrief-equipe-zero-prerequis.md`, `trame-7min.md`) :** suppression de toute dépendance aux autres fichiers/notebooks du dépôt, intégration des protocoles terrain (*SPIN/Mom Test*, *Clients Mystères* + fiche `CM01`), tableau des 10 concurrents, formules des slides chiffrées et catalogue des 29 fichiers visuels (`19 passed` `pytest`).
