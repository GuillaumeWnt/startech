# AGENTS.md — Directives Locales du Workspace Startech

> **Portée :** Ce fichier complète les directives globales (`C:\Users\guill\.gemini\GEMINI.md`) pour le projet Startech (HENALLUX Arlon — 1MA, UE `TEM1002-NTEA_IA`, 2026–2027). Les règles déjà définies globalement (langue française, Conventional Commits sans guillemets, suivi `docs/plan.md` et `docs/historique.md`, `uv`, capitalisation `.md`, gouvernance 2 niveaux `.gemini/` / `.agents/`, économie de tokens) ne sont pas répétées ici.

---

## 1. Principes Fondamentaux du Workspace

1. **Intégrité des sources officielles (`ressources/`) :**
   - Ne jamais modifier, renommer ni supprimer les 12 fichiers originaux classés dans [`ressources/`](ressources/README.md).
2. **Versionnage immuable du Business Model Canvas (`projet/04-bmc-et-vpc/`) :**
   - Exigence explicite de `devoir3.txt` : **toujours conserver les versions précédentes** du BMC. Chaque nouvelle itération crée `bmc-v<N>.md` (et son schéma `bmc-v<N>.drawio.svg`) avec une entrée dans [`projet/04-bmc-et-vpc/journal-pivots.md`](projet/04-bmc-et-vpc/journal-pivots.md), sans jamais écraser `v1`, `v2`, etc.
3. **Source de vérité financière unique :**
   - Tous les paramètres chiffrés (prix, chaîne de valeur, marges, coûts, CAC, LTV, double entonnoir) résident dans [`projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml`](projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml). Les scripts (`code/src/startech_tools/finance.py`), notebooks, animations et livrables doivent s'appuyer sur ces données calculées plutôt que sur des chiffres dupliqués en dur.
4. **Conformité RGPD sur les entretiens terrain :**
   - Les comptes-rendus versionnés dans `projet/03-terrain-et-clients/interviews/` doivent être **anonymisés** (ex. `E01-secteur-date.md`). Les coordonnées nominatives exigées par les devoirs 1 et 2 (nom, téléphone, email) sont stockées uniquement dans des fichiers `*.local.csv` exclus par `.gitignore`, `.aiexclude` et `.geminiignore`.
5. **Architecture modulaire et non figée :**
   - L'environnement est conçu pour évoluer avec l'équipe : chaque dossier (`projet/`, `code/web/`, `code/3d/`, `code/animations/`, `code/notebooks/`, `livrables/`) peut être enrichi ou spécialisé sans casser le socle.

---

## 2. Navigation dans `.agents/`

| Ressource | Rôle |
| :--- | :--- |
| [`.agents/rules/architecture.md`](.agents/rules/architecture.md) | Organisation de l'arborescence, modularité et versionnage immuable du BMC |
| [`.agents/rules/methodologie-startech.md`](.agents/rules/methodologie-startech.md) | Cadres du cours : BMC for Change, VPC, Mom Test, SPIN, Prétotypage, Chaîne de valeur, DMU, Pricing, CAC/LTV, Double entonnoir |
| [`.agents/rules/code-et-notebooks.md`](.agents/rules/code-et-notebooks.md) | Standards `uv`, Ruff, pytest, Jupyter, web, 3D Blender CLI et animations |
| [`.agents/rules/redaction-et-schemas.md`](.agents/rules/redaction-et-schemas.md) | Standards Markdown, Mermaid, Draw.io `.drawio.svg` et structure des livrables HENALLUX |
| [`.agents/rules/securite-et-rgpd.md`](.agents/rules/securite-et-rgpd.md) | Hygiène des secrets (`.env`) et protection RGPD des contacts terrain |
| [`.agents/skills/`](.agents/skills) | Skills métier : `startech-bmc-vpc`, `startech-terrain-gotb`, `startech-finance-pricing`, `startech-prototypage-tech`, `startech-livrables` |
| [`.agents/agents/`](.agents/agents) | Sous-agents locaux isolés : `market-researcher`, `finance-auditor`, `diagram-architect`, `deliverables-reviewer` |
