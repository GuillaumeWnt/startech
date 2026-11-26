"""Tests unitaires pour le module startech_tools.finance."""

from pathlib import Path

import pytest

from startech_tools import calculer_configuration_modulaire as calculer_config_export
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


def _catalogue_reference() -> list[dict]:
    return [
        {
            "id": "base",
            "nom": "Socle Base",
            "obligatoire": True,
            "prix_ttc": 49.0,
            "bom_htva": 18.0,
            "poids_g": 75,
            "autonomie_h": 24,
            "impact_autonomie_h": 0,
            "abonnement_annuel_ttc": 0.0,
        },
        {
            "id": "clignotants",
            "nom": "Module Clignotants",
            "obligatoire": False,
            "prix_ttc": 25.0,
            "bom_htva": 6.5,
            "poids_g": 35,
            "impact_autonomie_h": -2,
            "abonnement_annuel_ttc": 0.0,
        },
        {
            "id": "pochette",
            "nom": "Pochette Etanche",
            "obligatoire": False,
            "prix_ttc": 20.0,
            "bom_htva": 4.5,
            "poids_g": 70,
            "impact_autonomie_h": 0,
            "abonnement_annuel_ttc": 0.0,
        },
        {
            "id": "adaptateur_axs",
            "nom": "Adaptateur AXS",
            "obligatoire": False,
            "prix_ttc": 15.0,
            "bom_htva": 2.5,
            "poids_g": 20,
            "impact_autonomie_h": 6,
            "abonnement_annuel_ttc": 0.0,
        },
        {
            "id": "gps",
            "nom": "Module GPS Antivol",
            "obligatoire": False,
            "prix_ttc": 45.0,
            "bom_htva": 11.5,
            "poids_g": 25,
            "impact_autonomie_h": -4,
            "abonnement_annuel_ttc": 29.0,
        },
    ]


def test_calculer_configuration_modulaire_paliers_et_bundle() -> None:
    catalogue = _catalogue_reference()
    assert calculer_config_export is calculer_configuration_modulaire

    # Palier 1 : Base seule (49 EUR TTC)
    base = calculer_configuration_modulaire(
        ["base"],
        catalogue,
        tva=0.21,
        prix_pack_complet_ttc=139.0,
    )
    assert base["prix_public_ttc"] == 49.0
    assert base["prix_public_htva"] == 40.5
    assert base["cout_bom_htva"] == 18.0
    assert base["marge_brute_d2c_htva"] == 22.5
    assert base["prix_producteur_velociste_htva"] == 26.32
    assert base["marge_brute_velociste_htva"] == 8.32
    assert base["poids_total_g"] == 75
    assert base["autonomie_estimee_h"] == 24
    assert base["bundle_applique"] is False
    assert base["est_pack_complet"] is False

    # Palier 2 : Base + Clignotants (74 EUR TTC)
    core_cligno = calculer_configuration_modulaire(
        ["base", "clignotants"],
        catalogue,
        tva=0.21,
        prix_pack_complet_ttc=139.0,
    )
    assert core_cligno["prix_public_ttc"] == 74.0
    assert core_cligno["prix_public_htva"] == 61.16
    assert core_cligno["cout_bom_htva"] == 24.5
    assert core_cligno["marge_brute_d2c_htva"] == 36.66
    assert core_cligno["prix_producteur_velociste_htva"] == 39.75
    assert core_cligno["marge_brute_velociste_htva"] == 15.25
    assert core_cligno["poids_total_g"] == 110
    assert core_cligno["autonomie_estimee_h"] == 22

    # Palier 3 : Pack Urbain (Base + Clignotants + Pochette = 94 EUR TTC)
    urbain = calculer_configuration_modulaire(
        ["base", "clignotants", "pochette"],
        catalogue,
        tva=0.21,
        prix_pack_complet_ttc=139.0,
    )
    assert urbain["prix_public_ttc"] == 94.0
    assert urbain["prix_public_htva"] == 77.69
    assert urbain["cout_bom_htva"] == 29.0
    assert urbain["marge_brute_d2c_htva"] == 48.69
    assert urbain["prix_producteur_velociste_htva"] == 50.5
    assert urbain["marge_brute_velociste_htva"] == 21.5
    assert urbain["poids_total_g"] == 180

    # Palier 4a : Pack Complet à la carte (sans prix bundle = 154 EUR TTC)
    tous_ids = ["base", "clignotants", "pochette", "adaptateur_axs", "gps"]
    pack_carte = calculer_configuration_modulaire(tous_ids, catalogue, tva=0.21)
    assert pack_carte["est_pack_complet"] is True
    assert pack_carte["bundle_applique"] is False
    assert pack_carte["prix_carte_ttc"] == 154.0
    assert pack_carte["prix_public_ttc"] == 154.0
    assert pack_carte["remise_bundle_ttc"] == 0.0
    assert pack_carte["prix_public_htva"] == 127.27
    assert pack_carte["cout_bom_htva"] == 43.0
    assert pack_carte["marge_brute_d2c_htva"] == 84.27
    assert pack_carte["prix_producteur_velociste_htva"] == 82.73
    assert pack_carte["marge_brute_velociste_htva"] == 39.73
    assert pack_carte["poids_total_g"] == 225
    assert pack_carte["autonomie_estimee_h"] == 24
    assert pack_carte["abonnement_annuel_ttc"] == 29.0

    # Palier 4b : Pack Complet Pro bundle (139 EUR TTC, remise 15 EUR)
    pack_bundle = calculer_configuration_modulaire(
        tous_ids,
        catalogue,
        tva=0.21,
        prix_pack_complet_ttc=139.0,
    )
    assert pack_bundle["est_pack_complet"] is True
    assert pack_bundle["bundle_applique"] is True
    assert pack_bundle["prix_carte_ttc"] == 154.0
    assert pack_bundle["prix_public_ttc"] == 139.0
    assert pack_bundle["remise_bundle_ttc"] == 15.0
    assert pack_bundle["prix_public_htva"] == 114.88
    assert pack_bundle["cout_bom_htva"] == 43.0
    assert pack_bundle["marge_brute_d2c_htva"] == 71.88
    assert pack_bundle["prix_producteur_velociste_htva"] == 74.67
    assert pack_bundle["marge_brute_velociste_htva"] == 31.67
    assert pack_bundle["poids_total_g"] == 225
    assert pack_bundle["abonnement_annuel_ttc"] == 29.0

    # Combinaison partielle personnalisée : Base + GPS (94 EUR TTC, pas de bundle)
    base_gps = calculer_configuration_modulaire(
        ["base", "gps"],
        catalogue,
        tva=0.21,
        prix_pack_complet_ttc=139.0,
    )
    assert base_gps["prix_public_ttc"] == 94.0
    assert base_gps["cout_bom_htva"] == 29.5
    assert base_gps["poids_total_g"] == 100
    assert base_gps["autonomie_estimee_h"] == 20
    assert base_gps["abonnement_annuel_ttc"] == 29.0
    assert base_gps["bundle_applique"] is False


def test_calculer_configuration_modulaire_erreurs() -> None:
    catalogue = _catalogue_reference()

    with pytest.raises(ValueError, match="catalogue"):
        calculer_configuration_modulaire(["base"], [])
    with pytest.raises(ValueError, match="module"):
        calculer_configuration_modulaire([], catalogue)
    with pytest.raises(ValueError, match="inconnu"):
        calculer_configuration_modulaire(["base", "radar_inexistant"], catalogue)
    with pytest.raises(ValueError, match="obligatoire"):
        calculer_configuration_modulaire(["clignotants"], catalogue)
    with pytest.raises(ValueError, match="double"):
        calculer_configuration_modulaire(["base", "clignotants", "clignotants"], catalogue)
    with pytest.raises(ValueError, match="TVA"):
        calculer_configuration_modulaire(["base"], catalogue, tva=-0.1)
    with pytest.raises(ValueError, match="marge"):
        calculer_configuration_modulaire(["base"], catalogue, marge_velociste=1.0)
    with pytest.raises(ValueError, match="pack complet"):
        calculer_configuration_modulaire(["base"], catalogue, prix_pack_complet_ttc=-10.0)
    with pytest.raises(ValueError, match="dupliqué"):
        calculer_configuration_modulaire(
            ["base"],
            [catalogue[0], catalogue[0]],
        )
    with pytest.raises(ValueError, match="BOM"):
        calculer_configuration_modulaire(
            ["base"],
            [{**catalogue[0], "bom_htva": -5.0}],
        )


def test_integration_catalogue_modulaire_yaml() -> None:
    racine = Path(__file__).resolve().parents[2]
    yaml_path = racine / "projet" / "06-finance-et-entonnoirs" / "hypotheses-financieres.yaml"
    data = charger_hypotheses(yaml_path)

    cat = data["catalogue_modulaire"]
    modules = cat["modules"]
    tva = data["projet"]["tva"]
    prix_bundle = cat["prix_pack_complet_bundle_ttc"]
    marge_vel = cat["marge_velociste_defaut"]

    # Vérification des 4 paliers de référence déclarés dans le YAML
    paliers = cat["paliers_reference"]
    assert len(paliers) == 4
    poids_precedent = 0
    marge_b2b_precedente = 0.0

    for palier in paliers:
        res = calculer_configuration_modulaire(
            modules_selectionnes=palier["modules"],
            catalogue=modules,
            tva=tva,
            prix_pack_complet_ttc=prix_bundle,
            marge_velociste=marge_vel,
        )
        assert res["prix_public_ttc"] == palier["prix_ttc"]
        assert res["marge_brute_d2c_htva"] > res["marge_brute_velociste_htva"] > 0.0
        assert res["poids_total_g"] > poids_precedent
        assert res["marge_brute_velociste_htva"] > marge_b2b_precedente
        poids_precedent = res["poids_total_g"]
        marge_b2b_precedente = res["marge_brute_velociste_htva"]

    # Cohérence absolue entre Pack Complet Pro (modulaire) et BOM / Chaîne / B2C existants
    tous_ids = [m["id"] for m in modules]
    pack_bundle = calculer_configuration_modulaire(
        tous_ids,
        modules,
        tva=tva,
        prix_pack_complet_ttc=prix_bundle,
        marge_velociste=marge_vel,
    )
    pack_carte = calculer_configuration_modulaire(
        tous_ids,
        modules,
        tva=tva,
        prix_pack_complet_ttc=None,
        marge_velociste=marge_vel,
    )

    assert pack_carte["prix_public_ttc"] == cat["prix_pack_complet_carte_ttc"]
    assert pack_bundle["prix_public_ttc"] == cat["prix_pack_complet_bundle_ttc"]
    assert pack_bundle["remise_bundle_ttc"] == cat["remise_pack_complet_ttc"]
    assert pack_bundle["cout_bom_htva"] == data["pricing"]["cout_variable_unitaire_htva"]
    assert pack_bundle["prix_public_htva"] == data["scenario_direct_b2c"]["prix_producteur_htva"]

    chaine_pack = remonter_chaine_valeur(
        prix_client_final_ttc=data["chaine_valeur"]["prix_client_final_ttc"],
        tva=tva,
        marges_intermediaires=data["chaine_valeur"]["marges_intermediaires"],
    )
    assert pack_bundle["prix_producteur_velociste_htva"] == chaine_pack["prix_producteur_htva"]
