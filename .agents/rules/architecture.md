---
trigger: model_decision
description: Arborescence modulaire du dépôt Startech, séparation ressources/projet/code/livrables et règles de versionnage immuable du BMC.
---

# Architecture Modulaire du Workspace Startech

## 1. Séparation des Espaces

| Dossier | Rôle | Règle d'évolution |
| :--- | :--- | :--- |
| `ressources/` | Supports de cours, devoirs, consignes et fiches officielles | **Lecture seule** — ne jamais modifier les 12 fichiers d'origine |
| `docs/` | Feuille de route, synthèse programme, guides équipe/stack, schémas, `plan.md`, `historique.md` | Capitaliser toute explication durable et schémas transverses |
| `projet/` | Travail entrepreneurial (01 idéation → 06 finance) | Ajouter de nouveaux fichiers ou sous-dossiers par étape sans casser la numérotation |
| `code/` | Package `startech_tools`, tests, notebooks, web, 3D, animations | Modulaire : ajouter des sous-projets web, scripts Blender ou scripts d'animation selon le produit retenu |
| `livrables/` | Checklists devoirs, rapport écrit (6 parties) et supports de pitch | Relier aux preuves de `projet/` et aux graphiques générés dans `code/` |

---

## 2. Versionnage Immuable du Business Model Canvas

- Chaque nouvelle version du BMC (après retours clients, coachs ou exercices en séance) doit créer de nouveaux fichiers :
  - `projet/04-bmc-et-vpc/bmc/bmc-v1.md` (+ `bmc-v1.drawio.svg`)
  - `projet/04-bmc-et-vpc/bmc/bmc-v2.md` (+ `bmc-v2.drawio.svg`)
  - `projet/04-bmc-et-vpc/bmc/bmc-v3.md` (+ `bmc-v3.drawio.svg`)
- Ne jamais écraser une version précédente : les consignes de `devoir3.txt` imposent explicitement de conserver l'historique complet des itérations.
- Toute transition `v(N) -> v(N+1)` doit être documentée dans `projet/04-bmc-et-vpc/journal-pivots.md`.
