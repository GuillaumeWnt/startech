# Projet Startech — Environnement de Travail Modulaire (HENALLUX Arlon)

> **UE `TEM1002-NTEA_IA` — Processus managérial et entrepreneurial (1MA, 3 ECTS, 45 h, 2026–2027)**  
> **Coach principal :** Frédéric Luizi (Startech / VentureLab) · **Responsable UE :** Ingrid Distexhe

Ce dépôt fournit un socle de travail complet, modulaire et prêt pour le travail en équipe sous VS Code et Google Antigravity afin de mener le projet entrepreneurial Startech de l'idée initiale jusqu'au prototype, au modèle financier chiffré, au travail écrit et au pitch devant jury.

---

## Navigation Rapide

| Espace | Rôle | Point d'entrée |
| :--- | :--- | :--- |
| **Ressources officielles** | Cours, devoirs, consignes d'évaluation et guides (lecture seule) | [`ressources/README.md`](ressources/README.md) |
| **Feuille de route** | Calendrier des 10 séances, devoirs, itérations BMC et pondérations | [`docs/feuille-de-route.md`](docs/feuille-de-route.md) |
| **Synthèse du programme** | Méthodes YC, VPC, BMC for Change, Mom Test, SPIN, Pricing, CAC/LTV | [`docs/synthese-programme.md`](docs/synthese-programme.md) |
| **Guide équipe & Git** | Installation coéquipiers, workflow Git, RGPD et répartition des rôles | [`docs/guide-demarrage-equipe.md`](docs/guide-demarrage-equipe.md) |
| **Stack technique** | Python `uv`, Jupyter, Web, Rendu 3D Blender CLI, Animations, Draw.io | [`docs/guide-stack-technique.md`](docs/guide-stack-technique.md) |
| **Espace projet** | Idéation, équipe, terrain, BMC v1→vN, concurrence, finance YAML | [`projet/01-ideation/README.md`](projet/01-ideation/README.md) |
| **Code & prototypes** | `startech_tools`, tests, notebook financier, web, 3D et animations | [`code/README.md`](code/README.md) |
| **Livrables HENALLUX** | Checklists devoirs 1–3, rapport écrit (6 parties), pitchs 7 min & final | [`livrables/README.md`](livrables/README.md) |
| **Configuration IA** | Directives locales et agents spécialisés Antigravity | [`AGENTS.md`](AGENTS.md) |

---

## Démarrage en 30 Secondes

```powershell
# 1. Synchroniser l'environnement Python isolé (.venv)
uv sync

# 2. Vérifier les calculs financiers et la qualité du code
uv run pytest
uv run ruff check code/

# 3. Générer l'animation de démonstration (Double entonnoir)
uv run python code/animations/scripts/demo_double_entonnoir.py

# 4. Lancer la maquette web prétotype en local (Ctrl+Clic sur http://127.0.0.1:8000, Ctrl+C pour arrêter)
uv run python -m http.server 8000 --bind 127.0.0.1 --directory code/web/prototype-landing
```

Dans VS Code, accepter l'installation des extensions recommandées (`.vscode/extensions.json`) pour activer **Ruff**, **Jupyter**, **Draw.io Integration** (`.drawio.svg`), **Mermaid** et **GitLens**.
