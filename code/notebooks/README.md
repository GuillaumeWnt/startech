# Notebooks Jupyter (`code/notebooks/`)

Les fichiers `.ipynb` (**Jupyter Notebooks**) sont des cahiers interactifs qui mélangent :
- du **texte explicatif** (titres, formules, rappels du cours Startech) ;
- du **code Python exécutable** bloc par bloc ;
- des **tableaux et graphiques** affichés juste en dessous.

C'est l'outil idéal pour comprendre les calculs financiers, tester des scénarios (*« Que se passe-t-il si on change le prix ou le coût marketing ? »*) et exporter des figures propres pour le travail écrit.

---

## 1. Comment ouvrir et exécuter un notebook dans VS Code ?

1. Clique sur un fichier `.ipynb` dans l'explorateur de gauche.
2. En haut à droite du notebook, clique sur **Select Kernel** (*Sélectionner un noyau*) → **Python Environments** → choisis **`.venv (Python 3.12)`** (celui géré par `uv`).
3. Clique sur **Run All** (*Tout exécuter*) en haut, ou exécute les cellules une par une avec le bouton **▶** (ou `Maj + Entrée`).

---

## 2. Catalogue des notebooks disponibles

| Notebook | Ce que tu peux faire dedans |
| :--- | :--- |
| [`01-modele-financier-startech.ipynb`](01-modele-financier-startech.ipynb) | Guide complet pas à pas de la **Séance 5** : remontée de la chaîne de valeur (TTC → HTVA → prix producteur), croisement des 3 méthodes de prix, calcul du CAC et de la LTV (`> 3 × CAC`), analyse de sensibilité (*comment rendre le modèle viable*), point mort, double entonnoir et **rentabilité par palier modulaire (49 € → 139 €)**. |
| [`02-animations-et-visualisations.ipynb`](02-animations-et-visualisations.ipynb) | Guide pas à pas pour générer un **GIF animé** explicatif (double entonnoir) et des **graphiques interactifs Plotly** (zoomables et exportables en HTML pour le site web ou le pitch). |
| [`03-impact-poids-cycliste.ipynb`](03-impact-poids-cycliste.ipynb) | Modélisation physique complète de l'impact du poids du dispositif (**75 g → 225 g → 395 g chargé**) sur la vitesse, le temps de parcours (plat 0 % à col 10 %), les relances urbaines et la maniabilité en danseuse (Amateur / Route Sportif / Pro UCI). |

---

## 3. Bonne pratique en équipe (Git)
- Modifie les **chiffres du projet** dans [`projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml`](../../projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml), puis relance le notebook : tout se recalcule proprement.
- Évite d'éditer le même `.ipynb` à deux en même temps (les fichiers `.ipynb` sont du JSON et fusionnent mal dans Git).
