# Historique du Projet Startech

```mermaid
flowchart LR
    S0["Socle Ancien : Docs & Socle"] --> S1["Évolution Récente : Projet Vélo & RGPD"] --> S2["Session Courante : Brief 3D Pro, Choix Modules/Prix & Physique Poids"]
```

## Socle Ancien *(compacté)*
- Initialisation Git, classement des 12 originaux dans `ressources/`, environnement `uv`, `.vscode/`, gouvernance `.agents/`, guides pédagogiques, 3 schémas `.drawio.svg` et première maquette vélo.

## Évolution Récente *(synthétique)*
- Anonymisation RGPD définitive de l'Excel sondage (`N = 17`, 0 PII), règle schémas externes dans `.agents/rules/redaction-et-schemas.md`, protocole coach « clients mystères / produit vitrine », `catalogue_modulaire` (`49 €` → `139 €` Pack Pro) dans `hypotheses-financieres.yaml`, `calculer_configuration_modulaire` + tests `pytest` + refonte Studio 3D WebGL (`code/web/`).

## Session Courante *(détaillée)*
- **Brief Blender industriel (`code/3d/brief-blender.md`) :** explicitation de l'incohérence des 3 croquis `ressources/` et consigne d'harmonisation industrielle pro, spécification complète de la pièce centrale d'assemblage modulaire (queues d'aronde, loquets, pions de centrage, joints IP65, pogo-pins, rail inférieur pochette), clarification limite `< 5 Mo` réservée au `.glb` web (zéro limite sur `.blend`/`.png`), et datasheet masses par module (`75 g` → `225 g` à vide / `~395 g` chargé).
- **Arbitrages produit & prix (`projet/01-ideation/choix-modules-prix-et-alternatives.md`) :** justification module par module (sondage V1, concurrence, BOM, psychologie 49 €+), alternatives techniques/commerciales (Find My vs LTE-M, laser vs ailettes, coque vs Cordura, 18650 vs LiPo, 39/49/59 €), datasheet masses à vide et chargé, lien vers l'étude physique `impact-poids-cycliste.md`.
- **Navigation & indexation :** mise à jour de `projet/01-ideation/README.md`, `projet/06-finance-et-entonnoirs/README.md`, `docs/plan.md` et `docs/historique.md`.
