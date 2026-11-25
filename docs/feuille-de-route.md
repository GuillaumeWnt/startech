# Feuille de Route Startech (2026–2027)

Ce document consolide le calendrier officiel issu de [`Formation Startech - 1-2.pdf`](../ressources/cours/Formation%20Startech%20-%201-2.pdf), les trois devoirs ([`devoir1.txt`](../ressources/devoirs/devoir1.txt) à [`devoir3.txt`](../ressources/devoirs/devoir3.txt)) et les échéances d'évaluation de la fiche UE [`fiche-ue.pdf`](../ressources/evaluation/fiche-ue.pdf).

---

## 1. Vue Visuelle du Parcours

![Parcours Startech 2026-2027](schemas/parcours-startech.drawio.svg)

```mermaid
flowchart TD
    P1["Phase 1 : Idéation & Problème (Séances 1-2 · Sept-Oct 2026)"]
    D1["Devoir 1 : Interviews sans solution + 3 bénéfices + BMC v1"]
    P2["Phase 2 : VPC, Prétotypage & Marché (Séances 3-4 · Nov 2026)"]
    D2["Devoir 2 : Vague 2 terrain + Maquette IA + Concurrence + BMC v2"]
    P3["Phase 3 : Pricing, CAC/LTV & Revenus (Séances 5-6 · Nov-Déc 2026)"]
    D3["Devoir 3 : 3 prix + Double entonnoir + Budget proto + Pitch 7 min + BMC v3"]
    E1["Éval Q1 : Présentation orale d'avancement (10 %)"]
    P4["Phase 4 : Partenaires, GOTB, Coûts & Prépa Jury (Séances 7-10 · Fév 2027)"]
    E2["Éval Q2 : Travail écrit Moodle (40 %) · Fév 2027"]
    E3["Éval Q2 : Défense orale finale (35 %)"]

    P1 --> D1 --> P2 --> D2 --> P3 --> D3 --> E1 --> P4
    P4 --> E2
    P4 --> E3
```

---

## 2. Calendrier des 10 Séances & Devoirs

| Séance | Date officielle | Thématique principale | Livrables & dossiers associés | Statut |
| :--- | :--- | :--- | :--- | :--- |
| **S1** | 24 sept. 2026 (13 h) | Comment trouver une idée ? Problème → Produit (*Désirable / Faisable / Viable*), Raison d'Être, Positionnement | [`projet/01-ideation/`](../projet/01-ideation/README.md) | ⬜ À faire |
| **S2** | 8 oct. 2026 (13 h) | Proposition de valeur (VPC), Personas (1–3), constitution des groupes | **Devoir 1**, `BMC v1` ([`livrables/devoirs/devoir-1-checklist.md`](../livrables/devoirs/devoir-1-checklist.md)) | ⬜ À faire |
| **S3** | 5 nov. 2026 (8 h 30) | Segmentation du marché, sondages clients, affinement cible | [`projet/03-terrain-et-clients/`](../projet/03-terrain-et-clients/README.md) | ⬜ À faire |
| **S4** | 5 nov. 2026 (13 h) | Validation de l'opportunité, SPIN, **Prétotypage (52 cartes, maquette IA)**, canaux | **Devoir 2**, `BMC v2`, maquette [`code/web/`](../code/web/README.md) | ⬜ À faire |
| **S5** | 19 nov. 2026 (13 h) | Relations avec les clients & approfondissement canaux / entonnoirs | [`projet/06-finance-et-entonnoirs/`](../projet/06-finance-et-entonnoirs/README.md) | ⬜ À faire |
| **S6** | 3 déc. 2026 (13 h) | Modèles de revenus, chaîne de valeur, DMU, 3 prix, CAC, LTV (> 3×CAC) | **Devoir 3**, `BMC v3`, **Pitch 7 min (10 %)** | ⬜ À faire |
| **S7** | 4 fév. 2027 (13 h) | Les partenaires clés | Mise à jour `BMC v4` | ⬜ À faire |
| **S8** | 11 fév. 2027 (13 h) | Confirmation et quantification (*GOTB — Get Out Of The Building*) | Consolidation preuves terrain | ⬜ À faire |
| **S9** | 18 fév. 2027 (13 h) | Ressources clés, activités clés et structure des coûts | Bouclage modèle financier & budget prototype | ⬜ À faire |
| **S10** | 25 fév. 2027 (13 h) | Préparation jury et revue de pitch | **Travail écrit (40 %)** + **Défense finale (35 %)** | ⬜ À faire |

> **Remarque chronologique :** Dans les supports PDF, la séance *Modèles de revenus, chaîne de valeur, CAC/LTV* est numérotée `Séance 5` dans `Formation Startech 5.pdf` tout en figurant au 3 décembre dans le plan d'actions. Les outils du workspace couvrent les deux sans ambiguïté.

---

## 3. Pondérations Officielles & Règles Académiques (`TEM1002-NTEA_IA`)

| Composante d'évaluation | Période | Pondération | Exigences clés |
| :--- | :--- | :---: | :--- |
| **Présence et participation au cours** | Q1 & Q2 | **15 %** | Séances de 4 h avec coachs externes, préparations en amont. **Toute absence injustifiée = 0/25.** |
| **Présentation orale d'avancement** | Sept. → Janv. (Q1) | **10 %** | Pitch structuré de **7 minutes** (`devoir3.txt` point 5). |
| **Travail & présentation écrite du projet** | **Février 2027** (Moodle) | **40 %** | 6 parties obligatoires (`Travail Ecrit consignes.pdf`), dont 1 chapitre/case BMC, nom+logo justifiés et email de contact. |
| **Présentation & défense orales finales** | Fév. → Juin (Q2) | **35 %** | Grille jury : Clarté/structure, Utilité/fiabilité/qualité, Défense orale. **Absence le jour J = 0 pour cette partie.** |

> **Avertissement critique :** UE **non remédiable en 2e session** (les notes de 1re session sont automatiquement reportées en 2e session).
