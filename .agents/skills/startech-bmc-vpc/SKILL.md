---
name: startech-bmc-vpc
description: >-
  Utiliser ce skill pour concevoir ou faire évoluer le Business Model Canvas (classique et BMC for Change VentureLab), le Value Proposition Canvas (VPC) et les Personas, tout en conservant l'historique immuable des versions (v1, v2, v3...).
---

# Skill : Itération BMC / BMC for Change & VPC

## Étapes obligatoires
1. **Conserver l'historique :** vérifier les versions existantes dans `projet/04-bmc-et-vpc/bmc/` et incrémenter (`bmc-v1`, `bmc-v2`, `bmc-v3`…) sans jamais écraser une version précédente.
2. **Mettre à jour le schéma visuel :** dupliquer `docs/schemas/bmc-for-change-template.drawio.svg` (ou la version `v(N-1)`) vers `projet/04-bmc-et-vpc/bmc/bmc-v<N>.drawio.svg`.
3. **Aligner VPC et Personas :** vérifier dans `projet/04-bmc-et-vpc/vpc/` et `projet/03-terrain-et-clients/` que chaque segment cible dispose d'un profil (Jobs, Pains, Gains) aligné sur la proposition de valeur et sur les 3 bénéfices clés.
4. **Journaliser le pivot :** ajouter une ligne datée dans `projet/04-bmc-et-vpc/journal-pivots.md` précisant le déclencheur (terrain GOTB ou retour coach), les blocs modifiés et les preuves.
5. **Vérifier les 3 lentilles :** Désirable (client) / Faisable (technique & ressources) / Viable (coûts & revenus), plus Raison d'Être et Positionnement triple impact.
