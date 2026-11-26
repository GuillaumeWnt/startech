"""Tests unitaires pour le module startech_tools.finance."""

from pathlib import Path

import pytest

from startech_tools.finance import (
    calculer_cac,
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


def test_calculer_cout_bom() -> None:
    total = calculer_cout_bom(
        [
            {"poste": "PCB + MCU + IMU", "cout": 6.50},
            {"poste": "Batterie", "cout": 4.20},
        ]
    )
    assert total == 10.70
    with pytest.raises(ValueError):
        calculer_cout_bom([{"poste": "Erreur", "cout": -1.0}])


def test_remonter_chaine_valeur_margin_et_markup() -> None:
    res_margin = remonter_chaine_valeur(
        prix_client_final_ttc=139.0,
        tva=0.21,
        marges_intermediaires=[{"nom": "Velociste", "taux": 0.35, "type": "margin"}],
    )
    assert res_margin["prix_client_final_htva"] == 114.88
    assert res_margin["prix_producteur_htva"] == 74.67
    assert len(res_margin["etapes"]) == 1

    res_markup = remonter_chaine_valeur(
        prix_client_final_ttc=121.0,
        tva=0.21,
        marges_intermediaires=[{"nom": "Revendeur", "taux": 0.25, "type": "markup"}],
    )
    assert res_markup["prix_producteur_htva"] == 80.0


def test_comparer_canaux_distribution() -> None:
    comp = comparer_canaux_distribution(
        prix_client_final_ttc=139.0,
        tva=0.21,
        cout_variable_unitaire=43.0,
        canaux={
            "Direct D2C": [],
            "Velociste (35%)": [{"nom": "Velociste", "taux": 0.35, "type": "margin"}],
        },
    )
    assert len(comp) == 2
    assert comp[0]["prix_producteur_htva"] == 114.88
    assert comp[0]["marge_unitaire_htva"] == 71.88
    assert comp[1]["prix_producteur_htva"] == 74.67
    assert comp[1]["marge_unitaire_htva"] == 31.67


def test_pricing_trois_methodes() -> None:
    p_cout = prix_cout_plus_marge(cout_unitaire=43.0, taux_marge_sur_cout=0.75)
    assert p_cout == 75.25
    synthese = synthese_trois_prix(p_cout, 74.67, 82.0)
    assert synthese["plancher"] == 74.67
    assert synthese["plafond"] == 82.0
    assert synthese["moyenne_indicative"] == 77.31


def test_cac_ltv_et_viabilite() -> None:
    cac = calculer_cac(depenses_marketing_ventes=9000.0, nb_clients_directs=15)
    assert cac == 600.0
    ltv = calculer_ltv(
        prix_producteur_htva=75.0,
        frequence_annuelle=18.0,
        duree_vie_annees=3.0,
        revenu_recurrent_annuel=120.0,
    )
    assert ltv == 4410.0
    eval_ltv = evaluer_viabilite_ltv_cac(ltv=ltv, cac=cac)
    assert eval_ltv["ratio"] == 7.35
    assert eval_ltv["est_viable"] is True


def test_point_mort() -> None:
    pm = calculer_point_mort(
        couts_fixes_annuels=24000.0,
        prix_unitaire_htva=75.0,
        cout_variable_unitaire=43.0,
    )
    assert pm["marge_sur_cout_variable"] == 32.0
    assert pm["unites_seuil"] == 750


def test_erreurs_validation() -> None:
    with pytest.raises(ValueError):
        calculer_cac(1000.0, 0)
    with pytest.raises(ValueError):
        remonter_chaine_valeur(100.0, 0.21, [{"nom": "X", "taux": 1.0, "type": "margin"}])
    with pytest.raises(ValueError):
        calculer_point_mort(10000.0, 20.0, 25.0)


def test_integration_hypotheses_yaml_velo() -> None:
    racine = Path(__file__).resolve().parents[2]
    yaml_path = racine / "projet" / "06-finance-et-entonnoirs" / "hypotheses-financieres.yaml"
    data = charger_hypotheses(yaml_path)

    # Cohérence BOM <-> coût variable unitaire déclaré
    bom_total = calculer_cout_bom(data["bom_unitaire_htva"])
    assert bom_total == data["pricing"]["cout_variable_unitaire_htva"]

    chaine = remonter_chaine_valeur(
        prix_client_final_ttc=data["chaine_valeur"]["prix_client_final_ttc"],
        tva=data["projet"]["tva"],
        marges_intermediaires=data["chaine_valeur"]["marges_intermediaires"],
    )
    assert chaine["prix_producteur_htva"] > bom_total

    # Vérification règle vitale LTV > 3 x CAC sur le scénario principal (B2B Vélocistes)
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
    assert evaluer_viabilite_ltv_cac(ltv, cac)["est_viable"] is True

    # Vérification règle vitale sur le scénario alternatif (Direct B2C)
    b2c = data["scenario_direct_b2c"]
    cac_b2c = calculer_cac(
        b2c["depenses_marketing_ventes_annuelles"],
        b2c["clients_directs_acquis_par_an"],
    )
    ltv_b2c = calculer_ltv(
        b2c["prix_producteur_htva"],
        b2c["frequence_achat_annuelle"],
        b2c["duree_vie_client_annees"],
        b2c["revenu_recurrent_annuel_htva"],
    )
    assert evaluer_viabilite_ltv_cac(ltv_b2c, cac_b2c)["est_viable"] is True
