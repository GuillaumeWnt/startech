# Comprendre le dossier `code/` (Guide simple et pratique)

Le dossier `code/` rassemble tous les outils techniques qui aident l'équipe Startech à **calculer**, **démontrer** et **illustrer** le projet (pour les séances, le travail écrit et les pitchs devant le jury).

Tu n'es pas obligé d'utiliser tous les sous-dossiers en même temps : chaque bloc est indépendant et prêt quand tu en as besoin.

---

## 1. Vue d'ensemble : comment tout s'emboîte ?

```mermaid
flowchart LR
    Y["projet/06-finance-et-entonnoirs/<br/>hypotheses-financieres.yaml<br/>(Vos chiffres : prix, couts, marges)"]
    P["code/src/startech_tools/<br/>finance.py<br/>(Les formules Python testees)"]
    T["code/tests/<br/>(Verifie que les formules sont justes)"]
    NB["code/notebooks/<br/>(Notebooks .ipynb : calculs + graphiques + explications)"]
    AN["code/animations/<br/>(GIF / visuels animes pour les slides)"]
    WEB["code/web/<br/>(Page web / pretotype pour sonder le marche)"]
    D3["code/3d/<br/>(Rendus 3D et modeles du produit)"]

    Y --> P
    P --> T
    P --> NB
    P --> AN
    D3 -. "Visuel / modele 3D" .-> WEB
```

**Idée clé :** tes chiffres économiques sont écrits **à un seul endroit** (`hypotheses-financieres.yaml`). Les formules (`src/startech_tools/`), les notebooks (`notebooks/`) et les animations (`animations/`) lisent automatiquement ce fichier. Quand tu modifies un prix ou un coût dans le YAML, tous les calculs et graphiques se mettent à jour sans rien recopier à la main.

---

## 2. « Je veux faire quoi ? » — Guide par besoin

| Ton besoin | Où aller ? | Ce que tu y trouves | Guide détaillé |
| :--- | :--- | :--- | :--- |
| **Calculer nos prix, CAC, LTV, point mort et comprendre les chiffres** | `code/notebooks/` | Des cahiers interactifs (`.ipynb`) qui mélangent **explications pas à pas**, **code Python** et **graphiques** directement dans VS Code. | [`notebooks/README.md`](notebooks/README.md) |
| **Créer une page web vitrine / un sondage prétotype** | `code/web/` | Un site web minimaliste prêt à personnaliser et à ouvrir dans ton navigateur pour tester l'intérêt client (Devoir 2). | [`web/README.md`](web/README.md) |
| **Générer une animation explicative pour un pitch** | `code/animations/` | Des scripts et un notebook qui transforment vos chiffres en **GIF animé** ou graphique interactif. | [`animations/README.md`](animations/README.md) |
| **Préparer des rendus 3D du produit** | `code/3d/` | L'espace pour les rendus PNG (rapport/slides), les modèles `.glb` (site web) et le lien éventuel avec Blender. | [`3d/README.md`](3d/README.md) |
| **Modifier une formule de calcul réutilisable** | `code/src/startech_tools/` | Les fonctions Python propres (`finance.py`) utilisées par les notebooks et les scripts. | [`src/startech_tools/finance.py`](src/startech_tools/finance.py) |
| **Vérifier qu'on n'a rien cassé dans les calculs** | `code/tests/` | Des tests automatiques lancés avec `uv run pytest`. | [`tests/test_finance.py`](tests/test_finance.py) |

---

## 3. Les 3 commandes de base à connaître

Toutes les commandes Python utilisent **`uv run`**, qui lance automatiquement le bon environnement virtuel (`.venv`) du projet :

1. **Installer / synchroniser l'environnement Python** (à faire 1 fois après `git clone` ou si quelqu'un ajoute une librairie) :
   ```powershell
   uv sync
   ```
2. **Vérifier que toutes les formules financières sont exactes** :
   ```powershell
   uv run pytest
   ```
3. **Ouvrir les notebooks explicatifs** :
   Pas besoin de ligne de commande : clique simplement sur [`code/notebooks/01-modele-financier-startech.ipynb`](notebooks/01-modele-financier-startech.ipynb) dans VS Code, choisis le kernel **`.venv (Python 3.12)`** en haut à droite, puis clique sur **Run All** (*Exécuter tout*).
