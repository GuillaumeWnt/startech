"""Tests unitaires pour le module startech_tools.finance."""

from pathlib import Path

import pytest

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


def test_remonter_chaine_valeur_margin_et_markup() -> None:
    res_margin = remonter_chaine_valeur(
        prix_client_final_ttc=121.0,
        tva=0.21,
        marges_intermediaires=[
            {"nom": "Distributeur", "taux": 0.30, "type": "margin"},
            {"nom": "Grossiste", "taux": 0.15, "type": "margin"},
        ],
    )
    assert res_margin["prix_client_final_htva"] == 100.0
    assert res_margin["prix_producteur_htva"] == 59.5
    assert len(res_margin["etapes"]) == 2

    res_markup = remonter_chaine_valeur(
        prix_client_final_ttc=121.0,
        tva=0.21,
        marges_intermediaires=[{"nom": "Revendeur", "taux": 0.25, "type": "markup"}],
    )
    assert res_markup["prix_producteur_htva"] == 80.0


def test_pricing_trois_methodes() -> None:
    p_cout = prix_cout_plus_marge(cout_unitaire=24.0, taux_marge_sur_cout=1.40)
    assert p_cout == 57.6
    synthese = synthese_trois_prix(p_cout, 59.5, 68.0)
    assert synthese["plancher"] == 57.6
    assert synthese["plafond"] == 68.0
    assert synthese["moyenne_indicative"] == 61.7


def test_cac_ltv_et_viabilite() -> None:
    cac = calculer_cac(depenses_marketing_ventes=6000.0, nb_clients_directs=40)
    assert cac == 150.0
    ltv = calculer_ltv(
        prix_producteur_htva=59.5,
        frequence_annuelle=1.5,
        duree_vie_annees=3.0,
        revenu_recurrent_annuel=35.0,
    )
    assert ltv == 372.75
    eval_ltv = evaluer_viabilite_ltv_cac(ltv=ltv, cac=cac)
    assert eval_ltv["ratio"] == 2.48
    assert eval_ltv["est_viable"] is False

    eval_ok = evaluer_viabilite_ltv_cac(ltv=600.0, cac=150.0)
    assert eval_ok["ratio"] == 4.0
    assert eval_ok["est_viable"] is True


def test_point_mort() -> None:
    pm = calculer_point_mort(
        couts_fixes_annuels=28000.0,
        prix_unitaire_htva=59.5,
        cout_variable_unitaire=24.0,
    )
    assert pm["marge_sur_cout_variable"] == 35.5
    assert pm["unites_seuil"] == 789


def test_erreurs_validation() -> None:
    with pytest.raises(ValueError):
        calculer_cac(1000.0, 0)
    with pytest.raises(ValueError):
        remonter_chaine_valeur(100.0, 0.21, [{"nom": "X", "taux": 1.0, "type": "margin"}])
    with pytest.raises(ValueError):
        calculer_point_mort(10000.0, 20.0, 25.0)


def test_integration_hypotheses_yaml() -> None:
    racine = Path(__file__).resolve().parents[2]
    yaml_path = racine / "projet" / "06-finance-et-entonnoirs" / "hypotheses-financieres.yaml"
    data = charger_hypotheses(yaml_path)

    chaine = remonter_chaine_valeur(
        prix_client_final_ttc=data["chaine_valeur"]["prix_client_final_ttc"],
        tva=data["projet"]["tva"],
        marges_intermediaires=data["chaine_valeur"]["marges_intermediaires"],
    )
    assert chaine["prix_producteur_htva"] > 0

    acq = data["acquisition_et_ltv"]
    cac = calculer_cac(
        acq["depenses_marketing_ventes_annuelles"],
        acq["clients_directs_acquis_par_an"],
    )
    ltv = calculer_ltv(
        data["pricing"]["prix_producteur_retenu_htva"],
        acq["frequence_achat_annuelle"],
        acq["duree_vie_client_annees"],
        acq["revenu_recurrent_annuel_htva"],
    )
    assert cac > 0 and ltv > 0
