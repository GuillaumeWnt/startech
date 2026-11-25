# Guide Pratique : Fins de Ligne Git (`LF` vs `CRLF`) & Communication Inter-Projets

---

## 1. Pourquoi Git affichait encore l'avertissement `CRLF will be replaced by LF` ?

### Diagnostic exact constaté sur ce poste
1. **Votre réglage Git global est déjà bon :** `C:\Users\guill\.gitconfig` définit bien `core.autocrlf = false`, ce qui surcharge le défaut Windows (`true`).
2. **Tous les fichiers créés dans le projet sont bien en `LF`** (`.editorconfig` + `.vscode/settings.json` `"files.eol": "\n"`).
3. **Cause réelle de l'avertissement :** les 3 fichiers texte d'origine venant de Moodle (`ressources/devoirs/devoir1.txt`, `devoir2.txt`, `devoir3.txt`) contenaient des fins de ligne Windows (`CRLF`). Or le fichier `.gitattributes` — qui a **priorité sur `core.autocrlf`** — contenait `* text=auto eol=lf` pour tout le dépôt. Git prévenait donc qu'il convertirait ces 3 fichiers en `LF` lors du `git add`.

### Où régler durablement le comportement `LF` ?

| Niveau | Fichier / Commande | Rôle |
| :--- | :--- | :--- |
| **Git global (poste)** | `git config --global core.autocrlf false` *(ou `input`)* | Empêche Git d'injecter du `CRLF` au checkout sous Windows. Déjà actif (`false`). |
| **Git par dépôt** | `.gitattributes` (`* text=auto eol=lf`) | Garantit à toute l'équipe des `LF` uniformes quel que soit l'OS. |
| **Exceptions fichiers originaux** | `.gitattributes` (`ressources/** -text`) | Empêche Git de toucher aux fins de ligne des fichiers Moodle en lecture seule (supprime l'avertissement sans modifier les originaux). |
| **VS Code / Éditeur** | `.editorconfig` + `.vscode/settings.json` (`"files.eol": "\n"`) | Crée chaque nouveau fichier directement en `LF` *(ne reconvertit pas automatiquement un vieux fichier déjà enregistré en `CRLF`)*. |

---

## 2. Faire communiquer 2 projets ponctuellement (Startech ↔ Blender, Startech ↔ LaTeX…)

### Pourquoi éviter un `.code-workspace` multi-racines pour des échanges ponctuels ?
Garder les projets **séparés** est une **excellente décision** :
- Un `.code-workspace` multi-racines charge simultanément les règles, skills et serveurs MCP de tous les dépôts (Startech + LaTeX + Blender), ce qui **consomme des tokens inutilement** et dilue la spécialisation de chaque agent.
- Les historiques Git et environnements virtuels restent propres et indépendants.

### Limite des dossiers miroirs à la racine (`startech/blender/` + `blender/startech/`)
Créer à la racine de chaque projet un dossier portant le nom de l'autre fonctionne pour 2 projets, mais devient vite encombrant dès qu'on ajoute LaTeX, KiCad, LTSpice ou d'autres projets :
- Les racines des dépôts « ateliers » (`latex/`, `blender/`) accumulent des dossiers hors-norme alors qu'ils ont **déjà** leur propre dossier `projets/<nom_projet>/`.
- On multiplie les emplacements où chercher le même livrable.

### Architecture recommandée : le contrat « Brief / Export » (sans dossier miroir)

```mermaid
flowchart LR
    S["Projet Startech<br/>(Commanditaire)"]
    B["Brief unique<br/>(ex. code/3d/brief-blender.md<br/>ou livrables/rapport-ecrit/brief-latex.md)"]
    A["Depot Atelier<br/>(latex/projets/startech-rapport/<br/>ou blender/projets/startech-produit/)"]
    E["Livrables finaux uniquement<br/>(.png, .glb, .pdf)<br/>copies dans Startech"]

    S -- "1. Agent Startech redige le brief" --> B
    B -- "2. Agent Atelier lit le brief (chemin absolu)" --> A
    A -- "3. Agent Atelier exporte le resultat final" --> E
    E -- "4. Integre dans code/3d/exports ou livrables/" --> S
```

#### Déroulé concret en 3 étapes (simple et scalable à tous vos projets)
1. **Dans `startech` :** l'agent Startech rédige un fichier `brief-<outil>.md` contenant tout le contexte utile (dimensions, contraintes, contenu, charte, **chemin exact de destination** des fichiers finaux).
   - *Option A (dans les dossiers existants, zéro dossier en plus) :* `code/3d/brief-blender.md`, `livrables/rapport-ecrit/brief-latex.md`.
   - *Option B (un seul dossier dédié si vous préférez tout centraliser) :* `echanges/vers-blender/brief.md`, `echanges/vers-latex/brief.md`.
2. **Dans le dépôt spécialisé (`latex/` ou `blender/`) :** vous donnez simplement à l'agent le chemin absolu du brief (ex. `Lis c:\Users\guill\dev\M1\startech\code\3d\brief-blender.md`). L'agent crée son projet **à sa place normale** (`latex/projets/startech-rapport/` ou `blender/projets/startech-produit/`), **sans créer de dossier spécial `startech/` à la racine**.
3. **Retour vers `startech` :** une fois le rendu `.png`/`.glb` ou le `.pdf` validé, seul le livrable final est copié dans `code/3d/exports/` ou `livrables/rapport-ecrit/`. Les sources lourdes (`.blend`, `.tex`, `build/`) restent proprement dans leur dépôt spécialisé.
