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
from startech_tools.physique_velo import (
    MASSE_CONTENU_POCHETTE_G,
    PROFILS_CYCLISTES,
    ProfilCycliste,
    energie_relances_urbaines,
    impact_masse_sur_parcours,
    masses_configurations_depuis_hypotheses,
    moment_balancement_selle,
    puissance_necessaire_w,
    vitesse_equilibre_kmh,
)

__all__ = [
    "MASSE_CONTENU_POCHETTE_G",
    "PROFILS_CYCLISTES",
    "ProfilCycliste",
    "__version__",
    "calculer_cac",
    "calculer_configuration_modulaire",
    "calculer_cout_bom",
    "calculer_ltv",
    "calculer_point_mort",
    "charger_hypotheses",
    "comparer_canaux_distribution",
    "energie_relances_urbaines",
    "evaluer_viabilite_ltv_cac",
    "impact_masse_sur_parcours",
    "masses_configurations_depuis_hypotheses",
    "moment_balancement_selle",
    "prix_cout_plus_marge",
    "puissance_necessaire_w",
    "remonter_chaine_valeur",
    "synthese_trois_prix",
    "vitesse_equilibre_kmh",
]
__version__ = "0.2.0"
