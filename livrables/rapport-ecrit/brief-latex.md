# Brief Inter-Projets : Startech → LaTeX (Template à compléter)

> **Statut :** ⏳ En attente de rédaction des 6 chapitres dans `livrables/rapport-ecrit/`.  
> **Usage :** Ce fichier sert de contrat unique entre le dépôt `startech` et votre dépôt LaTeX (`C:\Users\guill\dev\perso\latex`). Donnez son chemin absolu (`c:\Users\guill\dev\M1\startech\livrables\rapport-ecrit\brief-latex.md`) à votre agent LaTeX pour créer le projet sous `C:\Users\guill\dev\perso\latex\projets\startech-rapport\`.

---

## 1. Cadre Académique & Consignes Officielles
- **Établissement :** HENALLUX — Département technique d'Arlon (1MA, Automatisation)
- **UE :** `TEM1002-NTEA_IA` — Processus managérial et entrepreneurial (2026–2027)
- **Échéance de remise Moodle :** Février 2027 *(40 % de la note finale)*
- **Modèle LaTeX cible :** `templates/template_officiel/` (LuaLaTeX + Biber, français)

---

## 2. Sources Markdown à Convertir (dans `c:\Users\guill\dev\M1\startech\`)
1. `livrables/rapport-ecrit/01-idee-au-projet.md`
2. `livrables/rapport-ecrit/02-projet-et-porteurs.md` *(vérifier la présence d'au moins 1 email de contact)*
3. `livrables/rapport-ecrit/03-approche-economique-bmc.md` *(1 chapitre par case du BMC + nom et logo justifiés)*
4. `livrables/rapport-ecrit/04-approche-technique-prototype.md`
5. `livrables/rapport-ecrit/05-conclusion.md`
6. `livrables/rapport-ecrit/06-annexes.md` *(inclure l'historique complet BMC `v1 → vN`)*

---

## 3. Figures & Schémas à Intégrer
- **Schémas Draw.io / BMC :** `projet/04-bmc-et-vpc/bmc/bmc-v*.drawio.svg`, `docs/schemas/*.drawio.svg`
- **Graphiques financiers :** exports issus de `code/notebooks/01-modele-financier-startech.ipynb`
- **Rendus 3D produit :** `code/3d/exports/*.png`
- **Logo du projet :** *(chemin à renseigner dès création dans `projet/02-equipe-et-identite/`)*

---

## 4. Chemins d'Échange (Retour vers Startech)
- **Dépôt atelier (sources `.tex` conservées là-bas) :** `C:\Users\guill\dev\perso\latex\projets\startech-rapport\`
- **Dossier de dépôt du PDF final dans Startech :** `c:\Users\guill\dev\M1\startech\livrables\rapport-ecrit\`
- **Fichier attendu en retour :** `rapport-startech-final.pdf` *(0 erreur LuaLaTeX, prêt pour dépôt Moodle)*
