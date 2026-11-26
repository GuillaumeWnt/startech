"""Outils modulaires Python pour le projet Startech (finance, BOM, canaux, métriques)."""

from startech_tools.finance import (
    calculer_cac,
    calculer_configuration_modulaire,
    calculer_cout_bom,
    calculer_ltv,
    calculer_point_mort,
    charger_hypotheses,
    comparer_canaux_distribution,
    evaluer_viabilite_ltv_cac,
    prix_cout_plus_marge,
    remonter_chaine_valeur,
    synthese_trois_prix,
)

__all__ = [
    "__version__",
    "calculer_cac",
    "calculer_configuration_modulaire",
    "calculer_cout_bom",
    "calculer_ltv",
    "calculer_point_mort",
    "charger_hypotheses",
    "comparer_canaux_distribution",
    "evaluer_viabilite_ltv_cac",
    "prix_cout_plus_marge",
    "remonter_chaine_valeur",
    "synthese_trois_prix",
]
__version__ = "0.2.0"
