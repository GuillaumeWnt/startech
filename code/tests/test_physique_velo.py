"""Tests unitaires pour le module startech_tools.physique_velo."""

import pytest

from startech_tools import (
    PROFILS_CYCLISTES,
    energie_relances_urbaines,
    impact_masse_sur_parcours,
    masses_configurations_depuis_hypotheses,
    moment_balancement_selle,
    puissance_necessaire_w,
    vitesse_equilibre_kmh,
)


def test_reciproque_puissance_et_vitesse_equilibre() -> None:
    """Vérifie que puissance_necessaire_w(vitesse_equilibre_kmh(P)) == P à 1e-6 W près."""
    for profil in PROFILS_CYCLISTES.values():
        for pente in (-2.0, 0.0, 3.0, 7.0, 10.0):
            v_kmh = vitesse_equilibre_kmh(
                puissance_w=profil.puissance_w,
                masse_totale_kg=profil.masse_totale_kg,
                pente_pct=pente,
                cda=profil.cda,
                crr=profil.crr,
            )
            p_verif = puissance_necessaire_w(
                vitesse_kmh=v_kmh,
                masse_totale_kg=profil.masse_totale_kg,
                pente_pct=pente,
                cda=profil.cda,
                crr=profil.crr,
            )
            assert p_verif == pytest.approx(profil.puissance_w, abs=1e-6)


def test_ordres_de_grandeur_realistes_profils() -> None:
    """Vérifie que les vitesses calculées sont réalistes pour Amateur, Sportif et Pro."""
    amateur = PROFILS_CYCLISTES["amateur"]
    sportif = PROFILS_CYCLISTES["sportif"]
    pro = PROFILS_CYCLISTES["pro"]

    v_amateur_plat = vitesse_equilibre_kmh(
        amateur.puissance_w, amateur.masse_totale_kg, 0.0, amateur.cda, amateur.crr
    )
    v_sportif_plat = vitesse_equilibre_kmh(
        sportif.puissance_w, sportif.masse_totale_kg, 0.0, sportif.cda, sportif.crr
    )
    v_pro_plat = vitesse_equilibre_kmh(pro.puissance_w, pro.masse_totale_kg, 0.0, pro.cda, pro.crr)

    assert 24.0 < v_amateur_plat < 30.0
    assert 33.0 < v_sportif_plat < 39.0
    assert 44.0 < v_pro_plat < 52.0
    assert v_amateur_plat < v_sportif_plat < v_pro_plat


def test_monotonie_masse_et_pente() -> None:
    """Plus de poids ou plus de pente diminue strictement la vitesse d'équilibre."""
    sportif = PROFILS_CYCLISTES["sportif"]

    # Monotonie selon la masse (en montée et sur le plat)
    for pente in (0.0, 7.0):
        v_nu = vitesse_equilibre_kmh(
            sportif.puissance_w, sportif.masse_totale_kg, pente, sportif.cda, sportif.crr
        )
        v_75 = vitesse_equilibre_kmh(
            sportif.puissance_w, sportif.masse_totale_kg + 0.075, pente, sportif.cda, sportif.crr
        )
        v_225 = vitesse_equilibre_kmh(
            sportif.puissance_w, sportif.masse_totale_kg + 0.225, pente, sportif.cda, sportif.crr
        )
        v_395 = vitesse_equilibre_kmh(
            sportif.puissance_w, sportif.masse_totale_kg + 0.395, pente, sportif.cda, sportif.crr
        )
        assert v_nu > v_75 > v_225 > v_395

    # Monotonie selon la pente
    vitesses_pente = [
        vitesse_equilibre_kmh(
            sportif.puissance_w, sportif.masse_totale_kg, p, sportif.cda, sportif.crr
        )
        for p in (0.0, 3.0, 7.0, 10.0)
    ]
    assert vitesses_pente == sorted(vitesses_pente, reverse=True)
    assert len(set(vitesses_pente)) == 4


def test_impact_masse_plat_vs_cote_7_pct() -> None:
    """L'effet d'une masse ajoutée est quasi nul sur le plat mais nettement plus marqué à 7 %."""
    for profil in PROFILS_CYCLISTES.values():
        res_plat = impact_masse_sur_parcours(
            puissance_w=profil.puissance_w,
            masse_base_kg=profil.masse_totale_kg,
            masse_ajoutee_g=225.0,
            distance_km=10.0,
            pente_pct=0.0,
            cda=profil.cda,
            crr=profil.crr,
        )
        res_cote = impact_masse_sur_parcours(
            puissance_w=profil.puissance_w,
            masse_base_kg=profil.masse_totale_kg,
            masse_ajoutee_g=225.0,
            distance_km=10.0,
            pente_pct=7.0,
            cda=profil.cda,
            crr=profil.crr,
        )

        # Sur 10 km plat, 225 g font perdre moins de 0,6 s ; sur 10 km à 7 %, plusieurs secondes
        assert 0.0 < res_plat["temps_perdu_s"] < 0.6
        assert res_cote["temps_perdu_s"] > 5.0 * res_plat["temps_perdu_s"]
        assert res_cote["ecart_vitesse_kmh"] < 0.0
        assert res_cote["surcout_puissance_w"] > res_plat["surcout_puissance_w"] > 0.0

    # À masse ajoutée nulle, aucun impact
    zero = impact_masse_sur_parcours(240.0, 80.5, 0.0, 10.0, 7.0, 0.32, 0.004)
    assert zero["temps_perdu_s"] == 0.0
    assert zero["ecart_vitesse_kmh"] == 0.0
    assert zero["surcout_puissance_w"] == 0.0


def test_energie_relances_urbaines() -> None:
    """Vérifie le calcul exact 0.5 * m * v^2 sur 20 relances urbaines à 25 km/h."""
    res_75 = energie_relances_urbaines(75.0, vitesse_cible_kmh=25.0, nb_relances=20)
    res_225 = energie_relances_urbaines(225.0, vitesse_cible_kmh=25.0, nb_relances=20)

    # Exactitude 0.5 * 0.225 * (25 / 3.6)^2 = 5.425 J par relance
    assert res_225["energie_par_relance_j"] == pytest.approx(5.425, abs=0.01)
    assert res_225["energie_cinetique_totale_j"] == pytest.approx(108.51, abs=0.05)
    assert res_225["energie_pedales_totale_j"] > res_225["energie_cinetique_totale_j"]
    assert res_225["energie_pedales_totale_wh"] < 0.05
    assert res_225["part_trajet_typique_pct"] < 0.1
    # Linéarité en masse : 225 g = 3 x 75 g
    assert res_225["energie_cinetique_totale_j"] == pytest.approx(
        3.0 * res_75["energie_cinetique_totale_j"], abs=0.05
    )


def test_moment_balancement_selle() -> None:
    """Vérifie le couple statique (bras court vs long) et le couple inertiel en danseuse."""
    court = moment_balancement_selle(masse_g=225.0, bras_levier_cm=6.0)
    long = moment_balancement_selle(masse_g=225.0, bras_levier_cm=18.0)

    # Couple statique m * g * L = 0.225 * 9.81 * 0.06 = 0.1324 N.m
    assert court["couple_statique_collier_nm"] == pytest.approx(0.1324, abs=0.001)
    # Un bras 3x plus long multiplie la flexion par 3 et l'inertie de fouettement par 9
    assert long["couple_statique_collier_nm"] == pytest.approx(
        3.0 * court["couple_statique_collier_nm"], abs=0.002
    )
    assert long["inertie_collier_g_cm2"] == pytest.approx(
        9.0 * court["inertie_collier_g_cm2"], abs=0.5
    )
    assert court["ratio_flexion_vs_sacoche_18cm"] == 3.0
    assert court["ratio_inertie_vs_sacoche_18cm"] == 9.0
    assert court["couple_total_danseuse_nm"] > court["couple_gravitaire_danseuse_nm"] > 0.0


def test_masses_configurations_depuis_hypotheses() -> None:
    """Vérifie l'alignement direct avec hypotheses-financieres.yaml (75 -> 395 g)."""
    configs = masses_configurations_depuis_hypotheses()
    masses = [c["masse_g"] for c in configs]
    assert masses == [75, 110, 180, 225, 395]
    assert configs[-1]["chargee"] is True


def test_validations_erreurs_physique() -> None:
    """Vérifie le rejet des entrées physiquement invalides."""
    with pytest.raises(ValueError):
        vitesse_equilibre_kmh(-10.0, 80.0, 0.0, 0.32, 0.004)
    with pytest.raises(ValueError):
        vitesse_equilibre_kmh(200.0, 0.0, 0.0, 0.32, 0.004)
    with pytest.raises(ValueError):
        impact_masse_sur_parcours(200.0, 80.0, -50.0, 10.0, 5.0, 0.32, 0.004)
    with pytest.raises(ValueError):
        impact_masse_sur_parcours(200.0, 80.0, 100.0, 0.0, 5.0, 0.32, 0.004)
    with pytest.raises(ValueError):
        energie_relances_urbaines(-10.0)
    with pytest.raises(ValueError):
        moment_balancement_selle(225.0, bras_levier_cm=0.0)
