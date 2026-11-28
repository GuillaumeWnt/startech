# Historique du Projet Startech

```mermaid
flowchart LR
    S0["Socle Ancien : Docs & Cadre"] --> S1["Évolution Récente : Modulaire, RGPD & Brief 3D"] --> S2["Session Courante : Scrollytelling 3D & Assets Web"]
```

## Socle Ancien *(compacté)*
- Initialisation Git, classement des 12 originaux dans `ressources/`, environnement `uv`, `.vscode/`, gouvernance `.agents/`, guides pédagogiques, 3 schémas `.drawio.svg` et première maquette vélo.

## Évolution Récente *(synthétique)*
- Anonymisation RGPD définitive de l'Excel sondage (`N = 17`, 0 PII), règle schémas externes dans `.agents/rules/redaction-et-schemas.md`, protocole coach « clients mystères / produit vitrine », `catalogue_modulaire` (`49 €` → `139 €` Pack Pro) dans `hypotheses-financieres.yaml`, `calculer_configuration_modulaire` + tests `pytest`, brief Blender industriel (`code/3d/brief-blender.md`), arbitrages produit/prix (`projet/01-ideation/choix-modules-prix-et-alternatives.md`) et étude physique poids (`projet/01-ideation/impact-poids-cycliste.md`).

## Session Courante *(détaillée)*
- **Préparation des assets 3D & photos web (`code/web/prototype-landing/assets/`) :** copie vérifiée (SHA-256) des 7 modèles Blender `.glb` (`velo-stop-modele.glb`, `mod_base.glb`, `mod_clignotants.glb`, `mod_pochette.glb`, `mod_adaptateur_axs.glb`, `mod_gps.glb`, `cables_demo.glb`) dans `assets/models/` tout en préservant `code/3d/exports/` intact ; identification visuelle et optimisation WebP (1920 px max, 33–212 Ko) + fallback JPG des 4 photos photoréalistes (`nuit-pluie`, `depannage-pochette`, `urbain-nuit-action`, `duo-gravel-jour`) et des 2 rendus studio (`studio-compact`, `studio-eclate`) dans `assets/photos/`.
- **Cartographie géométrique des 7 `.glb` :** extraction des 126 nœuds, 29 matériaux et bounding boxes XYZ monde (`Y-up`, face arrière `-Z`, origine partagée), détection critique de la compression `KHR_draco_mesh_compression` (`DRACOLoader` requis), des 3 matériaux sans `baseColorFactor` (`Mat_cordura_noir`, `Mat_carbone_mat`, `Mat_cable_gaine_tresse`), des 5 matériaux émissifs LED et des charnières/sous-nœuds animables pour la vue éclatée (`base_porte_charniere`, `base_tiroir_batteries`, `axs_capot_charniere`, `pochette_contenu_interne`).
- **Refonte scrollytelling 3D (`code/web/prototype-landing/`) :** transmission de la carte technique complète à `@web-studio` pour l'expérience WebGL plein écran avec modèles Blender réels, et suivi mis à jour dans `docs/plan.md` et `docs/historique.md`.
