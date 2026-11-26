"""Calculs financiers Startech (Séance 5 : BOM, chaîne de valeur, pricing, CAC, LTV, point mort)."""

from __future__ import annotations

from dataclasses import dataclass
from math import ceil
from pathlib import Path
from typing import Any

import yaml


@dataclass(frozen=True)
class EtapeChaine:
    """Représente un maillon intermédiaire lors de la remontée de la chaîne de valeur."""

    nom: str
    taux: float
    type_marge: str
    prix_aval_htva: float
    prix_amont_htva: float
    marge_euros: float


def charger_hypotheses(chemin: Path | str | None = None) -> dict[str, Any]:
    """Charge le fichier YAML d'hypothèses financières du projet.

    Si ``chemin`` est omis, recherche automatiquement
    ``projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml`` en remontant
    l'arborescence depuis le répertoire courant.
    """
    cible = Path(chemin) if chemin is not None else _trouver_fichier_hypotheses()

    if not cible.exists():
        raise FileNotFoundError(f"Fichier d'hypothèses financières introuvable : {cible}")

    with cible.open("r", encoding="utf-8") as f:
        donnees = yaml.safe_load(f)

    if not isinstance(donnees, dict):
        raise ValueError("Le fichier YAML d'hypothèses doit contenir un dictionnaire racine.")
    return donnees


def _trouver_fichier_hypotheses() -> Path:
    """Localise le fichier YAML en remontant depuis le dossier courant ou ce module."""
    relatif = Path("projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml")
    candidats = [
        Path.cwd(),
        *Path.cwd().parents,
        Path(__file__).resolve(),
        *Path(__file__).resolve().parents,
    ]
    for base in candidats:
        test = base / relatif
        if test.exists():
            return test
    return Path.cwd() / relatif


def calculer_cout_bom(postes: list[dict[str, Any]]) -> float:
    """Additionne les postes unitaires HTVA de la nomenclature matérielle (BOM)."""
    total = 0.0
    for item in postes:
        cout = float(item["cout"])
        if cout < 0:
            raise ValueError(f"Coût BOM négatif interdit pour : {item.get('poste', '?')}")
        total += cout
    return round(total, 2)


def remonter_chaine_valeur(
    prix_client_final_ttc: float,
    tva: float,
    marges_intermediaires: list[dict[str, Any]] | None = None,
) -> dict[str, Any]:
    """Remonte le prix client final TTC jusqu'au prix producteur HTVA.

    Conventions supportées par maillon :
    - ``type == "margin"`` (défaut, taux de marque sur prix de vente aval) :
      ``prix_amont = prix_aval * (1 - taux)`` ;
    - ``type == "markup"`` (taux de majoration sur prix d'achat amont) :
      ``prix_amont = prix_aval / (1 + taux)``.
    """
    if prix_client_final_ttc < 0:
        raise ValueError("Le prix client final TTC doit être positif.")
    if tva < 0:
        raise ValueError("Le taux de TVA doit être positif ou nul.")

    prix_final_htva = prix_client_final_ttc / (1.0 + tva)
    prix_courant = prix_final_htva
    etapes: list[EtapeChaine] = []

    for maillon in marges_intermediaires or []:
        nom = str(maillon["nom"])
        taux = float(maillon["taux"])
        type_marge = str(maillon.get("type", "margin")).lower()

        if type_marge == "margin":
            if not 0.0 <= taux < 1.0:
                raise ValueError(f"Taux de marge 'margin' invalide pour {nom} : {taux}")
            prix_amont = prix_courant * (1.0 - taux)
        elif type_marge == "markup":
            if taux < 0.0:
                raise ValueError(f"Taux de majoration 'markup' invalide pour {nom} : {taux}")
            prix_amont = prix_courant / (1.0 + taux)
        else:
            raise ValueError(f"Type de marge inconnu pour {nom} : {type_marge}")

        etapes.append(
            EtapeChaine(
                nom=nom,
                taux=taux,
                type_marge=type_marge,
                prix_aval_htva=round(prix_courant, 4),
                prix_amont_htva=round(prix_amont, 4),
                marge_euros=round(prix_courant - prix_amont, 4),
            )
        )
        prix_courant = prix_amont

    return {
        "prix_client_final_ttc": round(prix_client_final_ttc, 2),
        "prix_client_final_htva": round(prix_final_htva, 2),
        "prix_producteur_htva": round(prix_courant, 2),
        "etapes": etapes,
    }


def comparer_canaux_distribution(
    prix_client_final_ttc: float,
    tva: float,
    cout_variable_unitaire: float,
    canaux: dict[str, list[dict[str, Any]]],
) -> list[dict[str, Any]]:
    """Compare plusieurs canaux de distribution (direct, vélociste, grossiste+magasin).

    Retourne pour chaque canal le prix producteur HTVA, la marge brute unitaire et
    le pourcentage du prix TTC effectivement conservé par le producteur.
    """
    resultats: list[dict[str, Any]] = []
    for nom_canal, marges in canaux.items():
        res = remonter_chaine_valeur(prix_client_final_ttc, tva, marges)
        prix_prod = res["prix_producteur_htva"]
        marge_unit = round(prix_prod - cout_variable_unitaire, 2)
        part_ttc = (
            round(100.0 * prix_prod / prix_client_final_ttc, 1)
            if prix_client_final_ttc > 0
            else 0.0
        )
        resultats.append(
            {
                "canal": nom_canal,
                "prix_producteur_htva": prix_prod,
                "marge_unitaire_htva": marge_unit,
                "part_du_ttc_pct": part_ttc,
            }
        )
    return resultats


def prix_cout_plus_marge(cout_unitaire: float, taux_marge_sur_cout: float) -> float:
    """Calcule le prix plancher selon la méthode Coût + marge."""
    if cout_unitaire < 0 or taux_marge_sur_cout < 0:
        raise ValueError("Le coût unitaire et le taux de marge doivent être positifs ou nuls.")
    return round(cout_unitaire * (1.0 + taux_marge_sur_cout), 2)


def synthese_trois_prix(
    cout_plus_marge: float,
    prix_chaine: float,
    prix_valeur_percue: float,
) -> dict[str, float]:
    """Compare les trois méthodes de fixation de prix (Séance 5)."""
    valeurs = [cout_plus_marge, prix_chaine, prix_valeur_percue]
    if any(v < 0 for v in valeurs):
        raise ValueError("Les prix issus des trois méthodes doivent être positifs ou nuls.")
    return {
        "cout_plus_marge": round(cout_plus_marge, 2),
        "remonter_chaine": round(prix_chaine, 2),
        "valeur_percue": round(prix_valeur_percue, 2),
        "moyenne_indicative": round(sum(valeurs) / 3.0, 2),
        "plancher": round(min(valeurs), 2),
        "plafond": round(max(valeurs), 2),
    }


def calculer_cac(depenses_marketing_ventes: float, nb_clients_directs: int) -> float:
    """Calcule le Coût d'Acquisition Client (CAC) sur les clients directs."""
    if depenses_marketing_ventes < 0:
        raise ValueError("Les dépenses marketing et ventes doivent être positives ou nulles.")
    if nb_clients_directs <= 0:
        raise ValueError("Le nombre de clients directs acquis doit être strictement positif.")
    return round(depenses_marketing_ventes / nb_clients_directs, 2)


def calculer_ltv(
    prix_producteur_htva: float,
    frequence_annuelle: float,
    duree_vie_annees: float,
    revenu_recurrent_annuel: float = 0.0,
) -> float:
    """Calcule la Life Time Value (LTV) sur le prix producteur HTVA + revenus récurrents."""
    if any(
        v < 0
        for v in (
            prix_producteur_htva,
            frequence_annuelle,
            duree_vie_annees,
            revenu_recurrent_annuel,
        )
    ):
        raise ValueError("Tous les paramètres de calcul de LTV doivent être positifs ou nuls.")
    revenu_annuel = prix_producteur_htva * frequence_annuelle + revenu_recurrent_annuel
    return round(revenu_annuel * duree_vie_annees, 2)


def evaluer_viabilite_ltv_cac(ltv: float, cac: float) -> dict[str, Any]:
    """Évalue la règle Startech : LTV > 3 x CAC."""
    if ltv < 0:
        raise ValueError("La LTV doit être positive ou nulle.")
    if cac <= 0:
        raise ValueError("Le CAC doit être strictement positif pour calculer le ratio LTV/CAC.")

    ratio = round(ltv / cac, 2)
    est_viable = ratio > 3.0
    if est_viable:
        diagnostic = f"Viable : LTV/CAC = {ratio:.2f} (> 3.0)."
    elif ratio >= 1.0:
        diagnostic = f"Fragile : LTV/CAC = {ratio:.2f} (entre 1.0 et 3.0, marge insuffisante)."
    else:
        diagnostic = f"Non viable : LTV/CAC = {ratio:.2f} (< 1.0, perte à chaque client)."

    return {
        "ltv": round(ltv, 2),
        "cac": round(cac, 2),
        "ratio": ratio,
        "est_viable": est_viable,
        "diagnostic": diagnostic,
    }


def calculer_point_mort(
    couts_fixes_annuels: float,
    prix_unitaire_htva: float,
    cout_variable_unitaire: float,
) -> dict[str, float | int]:
    """Calcule le seuil de rentabilité (point mort) en unités et en chiffre d'affaires HTVA."""
    if couts_fixes_annuels < 0 or prix_unitaire_htva < 0 or cout_variable_unitaire < 0:
        raise ValueError("Les coûts et prix doivent être positifs ou nuls.")
    marge_unitaire = prix_unitaire_htva - cout_variable_unitaire
    if marge_unitaire <= 0:
        raise ValueError(
            "La marge sur coût variable doit être strictement positive "
            "pour atteindre le point mort."
        )

    unites_exactes = couts_fixes_annuels / marge_unitaire
    unites_seuil = ceil(unites_exactes)
    ca_seuil = round(unites_exactes * prix_unitaire_htva, 2)
    return {
        "marge_sur_cout_variable": round(marge_unitaire, 2),
        "unites_seuil_exactes": round(unites_exactes, 2),
        "unites_seuil": unites_seuil,
        "ca_seuil_htva": ca_seuil,
    }
