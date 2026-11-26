# 06 — Hypothèses Financières, Entonnoirs & Budget Prototype

Ce dossier centralise les chiffres économiques exigés par [`devoir3.txt`](../../ressources/devoirs/devoir3.txt) et [`Formation Startech 5.pdf`](../../ressources/cours/Formation%20Startech%205.pdf).

## Source de vérité unique
- [`hypotheses-financieres.yaml`](hypotheses-financieres.yaml) : fichier structuré (BOM, chaîne de valeur B2B2C/D2C, pricing 3 méthodes, CAC/LTV, double entonnoir et section `catalogue_modulaire` « À partir de 49 € TTC » → Pack Pro 139 €) lu automatiquement par :
  - le module Python [`code/src/startech_tools/finance.py`](../../code/src/startech_tools/finance.py) *(incluant `calculer_configuration_modulaire`)* ;
  - le notebook [`code/notebooks/01-modele-financier-startech.ipynb`](../../code/notebooks/01-modele-financier-startech.ipynb) *(comparatif de rentabilité par palier 49 € / 74 € / 94 € / 139 €)* ;
  - l'animation explicative [`code/animations/scripts/demo_double_entonnoir.py`](../../code/animations/scripts/demo_double_entonnoir.py).
- [`budget-prototype-finale.md`](budget-prototype-finale.md) : budget prévisionnel pour le prototype de présentation de la finale.

## Documentation complémentaire
- Justifications marketing/techniques de chaque module, alternatives tarifaires et datasheet masses : [`../01-ideation/choix-modules-prix-et-alternatives.md`](../01-ideation/choix-modules-prix-et-alternatives.md).
