"""Génère une animation GIF illustrant le Double Entonnoir (Séance 5 Startech)."""

from __future__ import annotations

from pathlib import Path

import matplotlib
import matplotlib.pyplot as plt
from matplotlib.animation import FuncAnimation, PillowWriter

from startech_tools.finance import charger_hypotheses

matplotlib.use("Agg")


def generer_animation_double_entonnoir(sortie: Path) -> Path:
    """Construit et sauvegarde un GIF animé montrant Acquisition (CAC) et Fidélisation (LTV)."""
    hyp = charger_hypotheses()
    acq = hyp["double_entonnoir"]["acquerir"]
    fid = hyp["double_entonnoir"]["fideliser"][1:]
    etapes = [e["etape"] for e in acq + fid]
    volumes = [int(e["volume"]) for e in acq + fid]
    couleurs = ["#2563eb"] * len(acq) + ["#059669"] * len(fid)

    fig, ax = plt.subplots(figsize=(9, 4.8), dpi=110)
    y_pos = list(range(len(etapes) - 1, -1, -1))
    max_vol = max(volumes) * 1.15

    def update(frame: int) -> list:
        ax.clear()
        ax.set_xlim(0, max_vol)
        ax.set_yticks(y_pos)
        ax.set_yticklabels(etapes, fontsize=9)
        ax.set_xlabel("Volume annuel (vélocistes partenaires)")
        ax.set_title("Double Entonnoir Dispositif Vélo : Acquérir (bleu) puis Fidéliser (vert)")
        ax.grid(axis="x", linestyle=":", alpha=0.5)

        actifs = min(frame + 1, len(etapes))
        sous_etapes = y_pos[:actifs]
        sous_vols = volumes[:actifs]
        sous_cols = couleurs[:actifs]

        bars = ax.barh(sous_etapes, sous_vols, color=sous_cols, height=0.6)
        ax.bar_label(bars, padding=4, fontsize=9)
        ax.text(
            0.98,
            0.12,
            "Entonnoir 1 : dépense le CAC\nEntonnoir 2 : multiplie la LTV (> 3 x CAC)",
            transform=ax.transAxes,
            ha="right",
            va="bottom",
            fontsize=8.5,
            bbox={"boxstyle": "round,pad=0.4", "facecolor": "#f8fafc", "edgecolor": "#cbd5e1"},
        )
        fig.tight_layout()
        return list(bars)

    anim = FuncAnimation(fig, update, frames=len(etapes) + 4, interval=650, repeat=True)
    sortie.parent.mkdir(parents=True, exist_ok=True)
    anim.save(sortie, writer=PillowWriter(fps=2))
    plt.close(fig)
    return sortie


if __name__ == "__main__":
    racine = Path(__file__).resolve().parents[3]
    cible = racine / "code" / "animations" / "exports" / "demo_double_entonnoir.gif"
    gen = generer_animation_double_entonnoir(cible)
    print(f"Animation générée : {gen} ({gen.stat().st_size} octets)")
