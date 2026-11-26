# Plan d'exécution — Anonymisation RGPD, Modularité 49 €+, Garde-fou Coach & Règle Schémas

- [x] Étape 1 : Ajouter la section `catalogue_modulaire` dans `projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml` (sans casser les clés existantes) et notifier `@finance-dev` et `@web-studio`
- [x] Étape 2 : Ajouter la règle validée de référencement des schémas/images externes dans `.agents/rules/redaction-et-schemas.md`
- [x] Étape 3 : Anonymiser définitivement `ressources/Copie de Questionnaire sur un feu stop intelligent pour vélo(1-17).xlsx` via `uv run python`, vérifier zéro PII (`@`/noms/prénoms) + conservation des 17 réponses & formules, et mettre à jour `ressources/README.md` et `projet/03-terrain-et-clients/synthese-sondage-v1.md`
- [x] Étape 4 : Intégrer le retour du coach (piège « produit vitrine » + protocole « clients mystères ») dans `guide-entretien-mom-test-spin.md`, `matrice-concurrence.md`, `devoir-2-checklist.md` et `devoir-3-checklist.md`
- [x] Étape 5 : Aligner l'architecture et la tarification modulaire (« À partir de 49 € » + modules à la carte + objets 3D distincts `.glb`) dans `etude-technologie-et-produit.md`, `grille-evaluation-idees.md` et `code/3d/brief-blender.md`
- [x] Étape 6 : Mettre à jour `docs/historique.md`, vérifier tous les liens relatifs Markdown et exécuter les validations finales avant remise à `@verifier`
