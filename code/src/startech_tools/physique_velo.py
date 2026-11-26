"""Modélisation physique de l'impact du poids d'un dispositif vélo sur la conduite et la vitesse.

Équation de la puissance cycliste en régime établi :
    P = (1 / eta) * (Crr * m * g * v * cos(theta) + m * g * v * sin(theta) + 0.5 * rho * CdA * v^3)
"""

from __future__ import annotations

from dataclasses import dataclass
from math import atan, cos, pi, radians, sin, sqrt
from typing import Any

from startech_tools.finance import calculer_configuration_modulaire, charger_hypotheses

GRAVITE_M_S2 = 9.81
RHO_AIR_DEFAUT = 1.225
RENDEMENT_TRANSMISSION_DEFAUT = 0.97
MASSE_CONTENU_POCHETTE_G = (
    170  # Chambre à air (~110 g) + 2 démonte-pneus (~25 g) + mini-outil/CO2 (~35 g)
)


@dataclass(frozen=True)
class ProfilCycliste:
    """Paramètres physiques d'un profil cycliste de référence."""

    cle: str
    nom: str
    masse_cycliste_kg: float
    masse_velo_kg: float
    puissance_w: float
    cda: float
    crr: float

    @property
    def masse_totale_kg(self) -> float:
        """Masse combinée cycliste + vélo nu (kg)."""
        return round(self.masse_cycliste_kg + self.masse_velo_kg, 2)


PROFILS_CYCLISTES: dict[str, ProfilCycliste] = {
    "amateur": ProfilCycliste(
        cle="amateur",
        nom="Amateur / Vélotaf",
        masse_cycliste_kg=78.0,
        masse_velo_kg=14.0,
        puissance_w=160.0,
        cda=0.42,
        crr=0.0055,
    ),
    "sportif": ProfilCycliste(
        cle="sportif",
        nom="Route Sportif",
        masse_cycliste_kg=72.0,
        masse_velo_kg=8.5,
        puissance_w=240.0,
        cda=0.32,
        crr=0.0040,
    ),
    "pro": ProfilCycliste(
        cle="pro",
        nom="Cycliste Pro (UCI)",
        masse_cycliste_kg=65.0,
        masse_velo_kg=6.8,
        puissance_w=380.0,
        cda=0.25,
        crr=0.0030,
    ),
}


def puissance_necessaire_w(
    vitesse_kmh: float,
    masse_totale_kg: float,
    pente_pct: float,
    cda: float,
    crr: float,
    rendement: float = RENDEMENT_TRANSMISSION_DEFAUT,
    rho: float = RHO_AIR_DEFAUT,
) -> float:
    """Calcule la puissance aux pédales (W) requise pour maintenir ``vitesse_kmh``."""
    if vitesse_kmh < 0:
        raise ValueError("La vitesse doit être positive ou nulle.")
    if masse_totale_kg <= 0:
        raise ValueError("La masse totale doit être strictement positive.")
    if cda <= 0:
        raise ValueError("Le produit CdA doit être strictement positif.")
    if crr < 0:
        raise ValueError("Le coefficient de roulement Crr doit être positif ou nul.")
    if not 0.0 < rendement <= 1.0:
        raise ValueError("Le rendement de transmission doit être compris dans ]0, 1].")
    if rho <= 0:
        raise ValueError("La masse volumique de l'air rho doit être strictement positive.")

    v_ms = vitesse_kmh / 3.6
    theta = atan(pente_pct / 100.0)
    force_roulement = crr * masse_totale_kg * GRAVITE_M_S2 * cos(theta)
    force_gravite = masse_totale_kg * GRAVITE_M_S2 * sin(theta)
    force_aero = 0.5 * rho * cda * (v_ms**2)
    puissance_roue = (force_roulement + force_gravite + force_aero) * v_ms
    return puissance_roue / rendement


def vitesse_equilibre_kmh(
    puissance_w: float,
    masse_totale_kg: float,
    pente_pct: float,
    cda: float,
    crr: float,
    rendement: float = RENDEMENT_TRANSMISSION_DEFAUT,
    rho: float = RHO_AIR_DEFAUT,
) -> float:
    """Résout exactement la vitesse d'équilibre (km/h) pour une puissance donnée.

    Résout ``0.5 * rho * CdA * v^3 + m * g * (Crr * cos(theta) + sin(theta)) * v - eta * P = 0``
    par bissection haute précision (convergence garantie à 1e-12 m/s, même en descente).
    """
    if puissance_w < 0:
        raise ValueError("La puissance doit être positive ou nulle.")
    if masse_totale_kg <= 0:
        raise ValueError("La masse totale doit être strictement positive.")
    if cda <= 0:
        raise ValueError("Le produit CdA doit être strictement positif.")
    if crr < 0:
        raise ValueError("Le coefficient de roulement Crr doit être positif ou nul.")
    if not 0.0 < rendement <= 1.0:
        raise ValueError("Le rendement de transmission doit être compris dans ]0, 1].")
    if rho <= 0:
        raise ValueError("La masse volumique de l'air rho doit être strictement positive.")

    theta = atan(pente_pct / 100.0)
    a = 0.5 * rho * cda
    b = masse_totale_kg * GRAVITE_M_S2 * (crr * cos(theta) + sin(theta))
    p_roue = rendement * puissance_w

    if p_roue == 0.0 and b >= 0.0:
        return 0.0

    def residu(v: float) -> float:
        return a * (v**3) + b * v - p_roue

    # Pour b < 0 (descente forte), le minimum de a*v^3 + b*v est en sqrt(-b / (3a))
    v_lo = sqrt(-b / (3.0 * a)) if b < 0.0 else 0.0
    v_hi = max(v_lo + 1.0, 10.0)
    while residu(v_hi) < 0.0:
        v_hi *= 2.0

    for _ in range(80):
        v_mid = 0.5 * (v_lo + v_hi)
        if residu(v_mid) < 0.0:
            v_lo = v_mid
        else:
            v_hi = v_mid

    return 0.5 * (v_lo + v_hi) * 3.6


def impact_masse_sur_parcours(
    puissance_w: float,
    masse_base_kg: float,
    masse_ajoutee_g: float,
    distance_km: float,
    pente_pct: float,
    cda: float,
    crr: float,
    rendement: float = RENDEMENT_TRANSMISSION_DEFAUT,
    rho: float = RHO_AIR_DEFAUT,
) -> dict[str, float]:
    """Quantifie la perte de vitesse, le temps perdu et le surcoût en watts liés à une masse.

    Compare un cycliste à puissance constante entre ``masse_base_kg`` et
    ``masse_base_kg + masse_ajoutee_g / 1000`` sur ``distance_km`` à ``pente_pct`` %.
    """
    if puissance_w <= 0:
        raise ValueError("La puissance doit être strictement positive.")
    if masse_base_kg <= 0:
        raise ValueError("La masse de base doit être strictement positive.")
    if masse_ajoutee_g < 0:
        raise ValueError("La masse ajoutée doit être positive ou nulle.")
    if distance_km <= 0:
        raise ValueError("La distance du parcours doit être strictement positive.")

    masse_chargee_kg = masse_base_kg + masse_ajoutee_g / 1000.0
    v_base_kmh = vitesse_equilibre_kmh(
        puissance_w=puissance_w,
        masse_totale_kg=masse_base_kg,
        pente_pct=pente_pct,
        cda=cda,
        crr=crr,
        rendement=rendement,
        rho=rho,
    )
    v_chargee_kmh = vitesse_equilibre_kmh(
        puissance_w=puissance_w,
        masse_totale_kg=masse_chargee_kg,
        pente_pct=pente_pct,
        cda=cda,
        crr=crr,
        rendement=rendement,
        rho=rho,
    )

    temps_base_s = (distance_km / v_base_kmh) * 3600.0
    temps_charge_s = (distance_km / v_chargee_kmh) * 3600.0
    temps_perdu_s = temps_charge_s - temps_base_s

    puissance_charge_v_const = puissance_necessaire_w(
        vitesse_kmh=v_base_kmh,
        masse_totale_kg=masse_chargee_kg,
        pente_pct=pente_pct,
        cda=cda,
        crr=crr,
        rendement=rendement,
        rho=rho,
    )
    surcout_w = puissance_charge_v_const - puissance_w

    return {
        "masse_ajoutee_g": round(float(masse_ajoutee_g), 1),
        "distance_km": round(float(distance_km), 2),
        "pente_pct": round(float(pente_pct), 2),
        "vitesse_base_kmh": round(v_base_kmh, 4),
        "vitesse_chargee_kmh": round(v_chargee_kmh, 4),
        "ecart_vitesse_kmh": round(v_chargee_kmh - v_base_kmh, 4),
        "temps_base_s": round(temps_base_s, 2),
        "temps_charge_s": round(temps_charge_s, 2),
        "temps_perdu_s": round(temps_perdu_s, 2),
        "temps_perdu_pct": round(100.0 * temps_perdu_s / temps_base_s, 4),
        "surcout_puissance_w": round(surcout_w, 3),
        "surcout_puissance_pct": round(100.0 * surcout_w / puissance_w, 4),
    }


def energie_relances_urbaines(
    masse_ajoutee_g: float,
    vitesse_cible_kmh: float = 25.0,
    nb_relances: int = 20,
    rendement: float = RENDEMENT_TRANSMISSION_DEFAUT,
    energie_trajet_wh: float = 80.0,
) -> dict[str, float]:
    """Calcule l'énergie cinétique supplémentaire des relances urbaines (arrêts/feux rouges).

    La masse du dispositif étant fixée sur la tige de selle (non tournante), seule
    l'énergie cinétique de translation ``0.5 * m * v^2`` intervient à chaque relance.
    Par défaut, ``energie_trajet_wh = 80.0 Wh`` correspond à un trajet vélotaf typique
    de 30 minutes à 160 W.
    """
    if masse_ajoutee_g < 0:
        raise ValueError("La masse ajoutée doit être positive ou nulle.")
    if vitesse_cible_kmh < 0:
        raise ValueError("La vitesse cible doit être positive ou nulle.")
    if nb_relances < 0:
        raise ValueError("Le nombre de relances doit être positif ou nul.")
    if not 0.0 < rendement <= 1.0:
        raise ValueError("Le rendement de transmission doit être compris dans ]0, 1].")
    if energie_trajet_wh <= 0:
        raise ValueError("L'énergie de référence du trajet doit être strictement positive.")

    masse_kg = masse_ajoutee_g / 1000.0
    v_ms = vitesse_cible_kmh / 3.6
    energie_par_relance_j = 0.5 * masse_kg * (v_ms**2)
    energie_cinetique_totale_j = energie_par_relance_j * nb_relances
    energie_pedales_totale_j = energie_cinetique_totale_j / rendement
    energie_pedales_totale_wh = energie_pedales_totale_j / 3600.0
    part_trajet_pct = 100.0 * energie_pedales_totale_wh / energie_trajet_wh

    return {
        "masse_ajoutee_g": round(float(masse_ajoutee_g), 1),
        "vitesse_cible_kmh": round(float(vitesse_cible_kmh), 1),
        "nb_relances": int(nb_relances),
        "energie_par_relance_j": round(energie_par_relance_j, 3),
        "energie_cinetique_totale_j": round(energie_cinetique_totale_j, 2),
        "energie_pedales_totale_j": round(energie_pedales_totale_j, 2),
        "energie_pedales_totale_wh": round(energie_pedales_totale_wh, 4),
        "part_trajet_typique_pct": round(part_trajet_pct, 4),
    }


def moment_balancement_selle(
    masse_g: float,
    bras_levier_cm: float = 6.0,
    angle_danseuse_deg: float = 15.0,
    hauteur_pivot_sol_m: float = 0.85,
    frequence_danseuse_hz: float = 1.2,
) -> dict[str, float]:
    """Calcule les couples statique (porte-à-faux) et inertiel (en danseuse) sous la selle.

    Met en évidence deux phénomènes distincts :
    1. Le couple statique de flexion sur la fixation (``m * g * L``) et l'inertie de
       porte-à-faux (``m * L^2``), qui justifient un bras court rigide (6 cm) contre
       une sacoche souple longue (18 cm : 3x plus de flexion et 9x plus de ballottement).
    2. Le couple latéral ressenti en danseuse autour du contact pneu-sol (``h ~ 0,85 m``),
       composé d'un terme gravitaire et d'un terme inertiel harmonique.
    """
    if masse_g < 0:
        raise ValueError("La masse doit être positive ou nulle.")
    if bras_levier_cm <= 0:
        raise ValueError("Le bras de levier doit être strictement positif.")
    if not 0.0 <= angle_danseuse_deg <= 45.0:
        raise ValueError("L'angle en danseuse doit être compris entre 0 et 45 degrés.")
    if hauteur_pivot_sol_m <= 0:
        raise ValueError("La hauteur au-dessus du sol doit être strictement positive.")
    if frequence_danseuse_hz < 0:
        raise ValueError("La fréquence de balancement doit être positive ou nulle.")

    masse_kg = masse_g / 1000.0
    bras_m = bras_levier_cm / 100.0
    phi_rad = radians(angle_danseuse_deg)
    omega = 2.0 * pi * frequence_danseuse_hz

    couple_statique_collier_nm = masse_kg * GRAVITE_M_S2 * bras_m
    inertie_collier_g_cm2 = masse_g * (bras_levier_cm**2)

    couple_gravitaire_danseuse_nm = masse_kg * GRAVITE_M_S2 * hauteur_pivot_sol_m * sin(phi_rad)
    couple_inertiel_danseuse_nm = masse_kg * (hauteur_pivot_sol_m**2) * phi_rad * (omega**2)
    couple_total_danseuse_nm = couple_gravitaire_danseuse_nm + couple_inertiel_danseuse_nm

    return {
        "masse_g": round(float(masse_g), 1),
        "bras_levier_cm": round(float(bras_levier_cm), 2),
        "couple_statique_collier_nm": round(couple_statique_collier_nm, 4),
        "inertie_collier_g_cm2": round(inertie_collier_g_cm2, 1),
        "couple_gravitaire_danseuse_nm": round(couple_gravitaire_danseuse_nm, 4),
        "couple_inertiel_danseuse_nm": round(couple_inertiel_danseuse_nm, 4),
        "couple_total_danseuse_nm": round(couple_total_danseuse_nm, 4),
        "ratio_flexion_vs_sacoche_18cm": round(18.0 / bras_levier_cm, 2),
        "ratio_inertie_vs_sacoche_18cm": round((18.0 / bras_levier_cm) ** 2, 2),
    }


def masses_configurations_depuis_hypotheses(
    hypotheses: dict[str, Any] | None = None,
    masse_contenu_pochette_g: int = MASSE_CONTENU_POCHETTE_G,
) -> list[dict[str, Any]]:
    """Construit la liste des masses de référence à partir de ``hypotheses-financieres.yaml``."""
    hyp = hypotheses if hypotheses is not None else charger_hypotheses()
    cat = hyp["catalogue_modulaire"]
    modules = cat["modules"]
    tva = hyp["projet"]["tva"]
    prix_bundle = cat["prix_pack_complet_bundle_ttc"]
    marge_vel = cat["marge_velociste_defaut"]

    configs: list[dict[str, Any]] = []
    for palier in cat["paliers_reference"]:
        res = calculer_configuration_modulaire(
            modules_selectionnes=palier["modules"],
            catalogue=modules,
            tva=tva,
            prix_pack_complet_ttc=prix_bundle,
            marge_velociste=marge_vel,
        )
        configs.append(
            {
                "nom": palier["nom"],
                "etiquette": palier["nom"].split(" (")[0],
                "masse_g": int(res["poids_total_g"]),
                "prix_ttc": float(res["prix_public_ttc"]),
                "chargee": False,
            }
        )

    pack_pro = configs[-1]
    configs.append(
        {
            "nom": "Pack Complet Pro chargé (chambre à air + outils)",
            "etiquette": "Pack Pro chargé",
            "masse_g": int(pack_pro["masse_g"] + masse_contenu_pochette_g),
            "prix_ttc": pack_pro["prix_ttc"],
            "chargee": True,
        }
    )
    return configs
