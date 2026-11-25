---
trigger: model_decision
description: Protection des données personnelles RGPD (interviews terrain) et hygiène des secrets dans le dépôt Startech.
---

# Sécurité & Protection RGPD des Entretiens Terrain

## 1. Données Nominatives des Interviews (`devoir1.txt` / `devoir2.txt`)
- Les devoirs demandent de conserver le **nom, numéro de téléphone et email** des personnes rencontrées pour les recontacter ultérieurement.
- **Séparation obligatoire :**
  - **Carnet privé local (non suivi par Git) :** enregistrer les coordonnées nominatives uniquement dans `projet/03-terrain-et-clients/contacts-prives.local.csv` (ou tout fichier `*.local.*`). Ces fichiers sont ignorés par `.gitignore`, `.aiexclude` et `.geminiignore`.
  - **Fiches d'analyse versionnées :** dans `projet/03-terrain-et-clients/interviews/`, utiliser exclusivement des identifiants anonymisés (`E01`, `E02`…) et le rôle/segment de la personne (ex. `E01-responsable-maintenance.md`), sans jamais écrire d'email privé, de téléphone ni de nom complet dans un fichier suivi par Git.

## 2. Secrets et Clés API
- Ne jamais inscrire de clé API, mot de passe ou token dans le code, les notebooks ou la documentation. Utiliser `.env` (exclu de Git et de l'IA).
