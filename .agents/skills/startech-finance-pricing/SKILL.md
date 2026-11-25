---
name: startech-finance-pricing
description: >-
  Utiliser ce skill pour modéliser la chaîne de valeur, le DMU, les 3 méthodes de pricing, le CAC, la LTV (> 3x CAC), le double entonnoir, le point mort et le budget prototype finale.
---

# Skill : Modèle Financier, Pricing, CAC & LTV (Séance 5)

## Étapes obligatoires
1. **Cartographier DMU & Chaîne de valeur :** distinguer *qui paie*, *qui décide*, *qui utilise* et *qui influence*, puis identifier votre **client direct** et **votre prix producteur HTVA** (éviter le piège du prix public TTC).
2. **Mettre à jour la source de vérité :** éditer `projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml` (et jamais des constantes en dur dans le code).
3. **Calculer et tester via `uv` :**
   - Exécuter `uv run pytest` pour vérifier les calculs et la règle `LTV > 3 × CAC`.
   - Mettre à jour et exécuter `code/notebooks/01-modele-financier-startech.ipynb` pour générer tableaux et graphiques (cascade chaîne de valeur, comparatif 3 prix, point mort, double entonnoir).
4. **Chiffrer le prototype finale :** compléter `projet/06-finance-et-entonnoirs/budget-prototype-finale.md` (`devoir3.txt` point 4).
