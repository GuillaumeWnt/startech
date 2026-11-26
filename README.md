# Projet Startech — HENALLUX Arlon (2026–2027)

> **UE `TEM1002-NTEA_IA` — Processus managérial et entrepreneurial (1MA, 3 ECTS, 45 h)**

Ce fichier présente uniquement **la structure du dépôt** et **le rôle de chaque dossier à la racine**.  
Pour le fonctionnement détaillé de chaque partie, ouvre le `README.md` du dossier concerné.

---

## Vue d'ensemble du dépôt

![Architecture du workspace Startech](docs/schemas/architecture-workspace.drawio.svg)

```text
startech/
├── ressources/   ← Documents officiels fournis par l'école / le cours (lecture seule)
├── docs/         ← Notre documentation interne : feuille de route, synthèses, guides & schémas
├── projet/       ← Notre travail entrepreneurial (idée, interviews, BMC/VPC, concurrence, finance)
├── code/         ← Nos outils techniques (Python/uv, notebooks, site web, 3D, animations)
├── livrables/    ← Les travaux finaux à remettre ou présenter (devoirs, rapport écrit, pitchs)
├── .agents/      ← Configuration locale de l'assistant IA Antigravity (+ AGENTS.md)
└── .vscode/      ← Réglages, tâches et extensions VS Code partagés avec l'équipe
```

---

## Rôle de chaque dossier à la racine

| Dossier | Ce qu'on y met | À modifier ? | Entrée détaillée |
| :--- | :--- | :---: | :--- |
| **`ressources/`** | Les **documents officiels donnés sur Moodle** (PDF des formations, énoncés des devoirs, fiche UE, consignes d'évaluation, posters). | ❌ Non *(lecture seule)* | [`ressources/README.md`](ressources/README.md) |
| **`docs/`** | **Notre documentation de travail** : feuille de route, résumés clairs du cours, guides équipe/Git/outils, schémas `.drawio.svg`, suivi `plan.md` et `historique.md`. | ✅ Oui *(vivant)* | [`docs/README.md`](docs/README.md) |
| **`projet/`** | **Le fond entrepreneurial de notre startup** : sélection d'idée, équipe, entretiens terrain (anonymisés), versions successives du BMC (`v1`, `v2`, `v3`…), concurrence et hypothèses financières (`YAML`). | ✅ Oui *(cœur métier)* | [`projet/README.md`](projet/README.md) |
| **`code/`** | **Toute la partie technique et prototypage** : calculs financiers Python (`uv`), notebooks `.ipynb`, maquette web, rendus 3D et animations explicatives. | ✅ Oui *(modulaire)* | [`code/README.md`](code/README.md) |
| **`livrables/`** | **Uniquement les sorties officielles évaluées** : checklists des 3 devoirs, chapitres du travail écrit (février 2027) et trames des pitchs (7 min et finale). | ✅ Oui *(remises)* | [`livrables/README.md`](livrables/README.md) |
| **`.agents/` & `AGENTS.md`** | **Règles, skills et sous-agents locaux** qui apprennent la méthodologie Startech à l'IA Antigravity. | ⚙️ Sur accord | [`AGENTS.md`](AGENTS.md) |
| **`.vscode/`** | **Configuration VS Code commune** (interpréteur Python `.venv`, Ruff, Jupyter, Draw.io, tâches rapides, extensions conseillées). | ⚙️ Rarement | [`.vscode/extensions.json`](.vscode/extensions.json) |

---

## Ne pas confondre : `ressources/` vs `docs/`

| Question | `ressources/` | `docs/` |
| :--- | :--- | :--- |
| **Qui a créé les fichiers ?** | L'école (HENALLUX) et le coach (Frédéric Luizi). | Notre équipe (et l'agent IA). |
| **À quoi ça sert ?** | Référence officielle et consignes brutes d'origine. | Comprendre le projet, s'organiser, piloter l'avancement et documenter nos outils. |
| **Est-ce qu'on les modifie ?** | **Jamais** (on les garde intacts comme archive de référence). | **Oui**, ils évoluent au fil du projet. |
