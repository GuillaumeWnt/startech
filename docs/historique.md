# Historique du Projet Startech

```mermaid
flowchart LR
    S0["Socle Ancien : Docs & Socle"] --> S1["Évolution Récente : Projet Vélo"] --> S2["Session Courante : RGPD, Modularité 49 €+ & Protocole Coach"]
```

## Socle Ancien *(compacté)*
- Initialisation Git, classement des 12 originaux dans `ressources/`, environnement `uv`, `.vscode/`, gouvernance `.agents/`, refonte pédagogique des guides (`README.md`, `docs/`, `projet/`, `code/`) et 3 schémas `.drawio.svg`.

## Évolution Récente *(synthétique)*
- Intégration des visuels concept vélo, du poster BMC PDF et du sondage terrain V1 (`N = 17`), veille concurrentielle (`matrice-concurrence.md`), étude technologique (`etude-technologie-et-produit.md`), socle financier vélo (`hypotheses-financieres.yaml`, `finance.py`, `pytest`, 2 notebooks, animation) et première maquette web / `brief-blender.md`.

## Session Courante *(détaillée)*
- **Règle validée :** ajout dans `.agents/rules/redaction-et-schemas.md` de l'obligation de référencer par chemin relatif exact tout schéma/image externe non intégrable.
- **Anonymisation RGPD définitive :** suppression des 8 colonnes nominatives (`Adresse de messagerie`, `Nom`, `Nom2`, `Prénom` + colonnes `Points`/`Feedback` associées) et métadonnées auteur dans `ressources/Copie de Questionnaire sur un feu stop intelligent pour vélo(1-17).xlsx` (`Table1` `A1:AD19`, 17 réponses et formules de moyenne préservées, 0 `@`/PII vérifié) ; notes RGPD mises à jour dans `ressources/README.md` et `synthese-sondage-v1.md`.
- **Retour coach (« produit vitrine ») :** intégration du garde-fou distribution vélocistes et du protocole terrain « clients mystères » (copains complices en boutique et par téléphone) dans `guide-entretien-mom-test-spin.md`, `matrice-concurrence.md`, `devoir-2-checklist.md` et `devoir-3-checklist.md`.
- **Modularité progressive (« À partir de 49 € ») :** ajout de `catalogue_modulaire` dans `hypotheses-financieres.yaml` (5 modules : Base 49 € + Clignotants 25 € + Pochette 20 € + AXS 15 € + GPS 45 € = 154 € à la carte / 139 € Pack Pro, BOM 43 €, 225 g) et alignement complet dans `etude-technologie-et-produit.md`, `grille-evaluation-idees.md`, `matrice-concurrence.md` et `code/3d/brief-blender.md` (sous-objets/meshes distincts `.glb` pour le configurateur 3D temps réel).
