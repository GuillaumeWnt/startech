# Plan d'exécution — Renommage de Marque vers `cycle'hop`

- [x] Étape 1 : Mettre à jour le site web (`code/web/prototype-landing/index.html`, `config.js`, `styles.css` pour adapter la taille de `.hero-wordmark`, `code/web/README.md`) et `.github/workflows/deploy-pages.yml`
- [x] Étape 2 : Mettre à jour tous les fichiers Markdown et schémas mentionnant `SIGNAL R1` / `Signal R1` (`docs/`, `livrables/`, `projet/` dont `equipe-et-identite.md`, `vpc-v1.md`, `bmc-v2.md`, `bmc-v3.md`, `journal-pivots.md` et les XML/HTML des `.drawio.svg`)
- [x] Étape 3 : Régénérer les visuels impactés dans `livrables/presentations/pitch-intermediaire-7min/visuels-slides/` (`00_logo_cycle_hop.png`, `03_vpc_et_3_benefices.png`, `07_matrice_concurrence_et_dmu.png`, `08_bmc_v3.png`) et vérifier visuellement
- [x] Étape 4 : Vérifier qu'il ne reste aucune occurrence `SIGNAL R1` / `Signal R1` dans le dépôt, contrôler tous les liens, exécuter `uv run pytest -q` et mettre à jour `docs/historique.md`
