# Guide de Démarrage Équipe & Workflow Collaboratif

Ce guide permet à chaque membre de l'équipe Startech de disposer exactement du même environnement sous VS Code et de collaborer sur Git sans conflits ni fuite de données privées.

---

## 1. Installation sur un Nouveau Poste

1. **Prérequis système :**
   - [Git](https://git-scm.com/) (`git --version`)
   - [uv](https://docs.astral.sh/uv/) (`uv --version`) — gère automatiquement Python 3.12 et les paquets
   - [Visual Studio Code](https://code.visualstudio.com/)
   - *(Optionnel selon rôle)* [draw.io Desktop](https://www.drawio.com/) et [Blender](https://www.blender.org/) (v5.x)
2. **Cloner et synchroniser le projet :**
   ```powershell
   git clone <URL_DU_DEPOT>
   cd startech
   uv sync
   uv run pytest
   ```
3. **Ouvrir dans VS Code :**
   ```powershell
   code .
   ```
   Accepter la bannière *Installer les extensions recommandées* (ou via la palette `Extensions: Show Recommended Extensions`).

---

## 2. Workflow Git en Équipe (Simple et Sans Conflits)

```mermaid
flowchart LR
    M["Branche main (stable)"] --> B["Créer une branche : feat/nom-tache"]
    B --> W["Travailler & tester (uv run pytest / ruff)"]
    W --> C["Commit Conventional Commits (sans guillemets)"]
    C --> P["Push & Pull Request / Revue coéquipier"]
    P --> M
```

### Conventions pratiques
- **Une tâche = une branche :** `feat/maquette-web`, `docs/bmc-v2`, `fix/modele-financier`, `feat/rendu-3d`.
- **Commits Conventional Commits (sans guillemets) :**
  - `feat(web): ajouter maquette landing page pretotype`
  - `docs(bmc): publier iteration v2 suite aux entretiens terrain`
  - `fix(finance): ajuster marge distributeur dans hypotheses yaml`
- **Prévention des conflits sur fichiers sensibles :**
  - **Notebooks (`.ipynb`) :** éviter de modifier le même notebook à deux en parallèle ; exécuter *Clear All Outputs* si seul le code change, ou partager les fonctions dans `code/src/startech_tools/`.
  - **Schémas (`.drawio.svg`) :** prévenir l'équipe avant d'éditer un même schéma visuel.
  - **`uv.lock` :** ne jamais éditer à la main ; toujours passer par `uv add` / `uv sync`.

---

## 3. Règles d'Hygiène & RGPD en Équipe

1. **Contacts interviews (`devoir1.txt` / `devoir2.txt`) :** les noms complets, téléphones et emails des personnes rencontrées sont stockés **uniquement** dans `projet/03-terrain-et-clients/contacts-prives.local.csv` (exclu de Git et de l'IA). Dans les comptes-rendus commités (`interviews/`), utiliser des codes anonymes (`E01`, `E02`…).
2. **Historique BMC :** ne jamais écraser `bmc-v1.md` lors d'un pivot — créer `bmc-v2.md`, `bmc-v3.md`, etc.
3. **Répartition indicative des pôles (à adapter dans `projet/02-equipe-et-identite/`) :**
   - **Produit & Coordination :** feuille de route, BMC/VPC, préparation jury.
   - **Terrain & Marché (GOTB) :** entretiens Mom Test / SPIN, personas, concurrence.
   - **Finance & Chaîne de valeur :** `hypotheses-financieres.yaml`, pricing, CAC/LTV, budget prototype.
   - **Technique & Prototype :** maquette web, rendu 3D, animations explicatives, notebook démo.
