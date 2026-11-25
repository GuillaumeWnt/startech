"""Outils modulaires Python pour le projet Startech (finance, métriques, analyses)."""

from startech_tools.finance import (
    calculer_cac,
    calculer_ltv,
    calculer_point_mort,
    charger_hypotheses,
    evaluer_viabilite_ltv_cac,
    prix_cout_plus_marge,
    remonter_chaine_valeur,
    synthese_trois_prix,
)

__all__ = [
    "__version__",
    "calculer_cac",
    "calculer_ltv",
    "calculer_point_mort",
    "charger_hypotheses",
    "evaluer_viabilite_ltv_cac",
    "prix_cout_plus_marge",
    "remonter_chaine_valeur",
    "synthese_trois_prix",
]
__version__ = "0.1.0"
