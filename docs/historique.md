# Historique du Projet Startech

```mermaid
flowchart LR
    S0["Socle Ancien : Docs & Cadre"] --> S1["Évolution Récente : Modulaire, 3D & WebGL"] --> S2["Session Courante : Sync Archi, Pistes, Notebooks & Devoirs 1–3"]
```

## Socle Ancien *(compacté)*
- Initialisation Git, classement des 12 originaux dans `ressources/`, environnement `uv`, gouvernance `.agents/`, guides pédagogiques, 3 schémas `.drawio.svg`, anonymisation RGPD du sondage (`N = 17`), `catalogue_modulaire` (`49 €` → `139 €`) dans `hypotheses-financieres.yaml` et `startech_tools` (`finance.py`, `physique_velo.py`, `pytest`).

## Évolution Récente *(synthétique)*
- Refonte scrollytelling 3D (`code/web/prototype-landing/`) : copie vérifiée des 7 `.glb` Blender Draco, optimisation WebP/JPG des 6 visuels, cartographie des 126 nœuds / 29 matériaux / charnières animables et intégration Three.js plein écran.

## Session Courante *(détaillée)*
- **Synchronisation architecture interne (`projet/01-ideation/`, `code/3d/`) :** intégration exhaustive de `architecture-interne-et-interfaces.md` (`04_velo_stop_modulaire`) : bilan volumique `~70 cm³`, tiroir bi-batterie `2 × 803048` + `TPS2121`, porte arrière basculante IP65 `-105°` + 4 pastilles dorées + verrouillage maître Torx, PCB avant `LSM6DSO`, dock AXS + capot `+2,8 mm`, 4 caches queue d'aronde 60° + pogo-pins axiaux axe Y, port Di2/EPS filtré CPL/UVLO et câbles `.glb`.
- **Pistes de réflexion & améliorations (`projet/07-pistes-amelioration/`) :** création du backlog dédié (`README.md` + `pistes-reflexion-et-ameliorations.md`, lié dans `projet/README.md`) sans toucher à `code/web/` : faille antivol retrait de tige de selle, 4 évolutions futures du site web (câbles, pédagogie batteries, bouton ouverture bloc central, vue antivol) et arbitrages technos clignotants / feu stop / GPS 85 dB.
- **Refonte pédagogique des notebooks (`code/notebooks/`) :** découpage atomique, rappels théoriques, formules LaTeX et exécution validée de `01-modele-financier-startech.ipynb` (59 cellules : 31 MD + 28 Code, 11 graphiques) et `03-impact-poids-cycliste.ipynb` (40 cellules : 21 MD + 19 Code, 6 graphiques).
- **Artefacts BMC/VPC/terrain & Devoirs 1–3 (`projet/`, `livrables/`) :** création de `E01-christian-capelle-velotaf.md` (non anonymisé avec accord), `personas-v1.md`, `vpc-v1.md`, historique immuable `bmc-v1`/`v2`/`v3` (`.md` + `.drawio.svg`), `journal-pivots.md`, `budget-prototype-finale.md` (`618,70 € TVAC` / `497,95 € TVAC` labo), complétion de `04-approche-technique-prototype.md`, `trame-7min.md` et des checklists `devoir-1`, `devoir-2` (points 1 & 1bis laissés `[ ]`), `devoir-3` (`268/268` liens valides, `19 passed` `pytest`, `ruff` OK).
