---
trigger: glob
globs: "**/*.md, **/*.drawio, **/*.drawio.svg, livrables/**/*"
description: Conventions de rédaction Markdown, syntaxe Mermaid, export Draw.io (.drawio.svg) et structuration des livrables officiels HENALLUX.
---

# Standards Rédaction, Schémas & Livrables HENALLUX

## 1. Diagrammes Mermaid & Draw.io
- **Mermaid :** encadrer entre guillemets tout libellé contenant des parenthèses, slashs, accents complexes ou symboles (`id["Texte (détail)"]`).
- **Draw.io :** privilégier le format unique **`.drawio.svg` à XML embarqué** (`draw.io.exe -x -f svg -e -b 10 -o <cible>.drawio.svg <source>.drawio`) afin que chaque schéma soit à la fois affichable en Markdown et directement éditable dans VS Code (`hediet.vscode-drawio`). Supprimer les fichiers intermédiaires `.mmd` / `.drawio` après export.
- **Référencement des schémas/images externes :** lorsqu'une image ou un schéma pertinent ne peut pas être intégré directement dans un fichier Markdown, indiquer systématiquement son **chemin relatif exact** (depuis le fichier ou depuis la racine du dépôt) avec une courte description afin qu'un autre agent IA (ex. Blender ou LaTeX) le localise sans recherche.

## 2. Consignes Officielles des Livrables (`livrables/`)
- **Travail écrit (remise Février 2027 — 40 %) :** conserver impérativement les 6 sections de `ressources/evaluation/Travail Ecrit consignes.pdf` :
  1. De l'idée au projet
  2. Description du projet et des porteurs (rôles, répartition, **au moins une adresse email de contact**)
  3. Étude de réalisation — approche économique (**un chapitre par case du BMC**, démarche/choix/justifications + **justification du nom et du logo**)
  4. Du papier au prototype — approche technique
  5. Conclusion (acquis + perspectives)
  6. Annexes éventuelles (inclure l'historique BMC `v1 → vN`)
- **Évaluation orale :** structurer chaque support selon les 3 axes du jury : *Clarté/structure de l'exposé*, *Utilité/fiabilité/qualité du projet*, et *Défense orale* (réponses chiffrées et étayées par le terrain).
