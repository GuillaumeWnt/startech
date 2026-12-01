# Espace Entrepreneurial (`projet/`)

Ce dossier contient **tout le travail de fond sur votre startup**, organisé dans l'ordre chronologique du programme Startech. Il reste totalement modulable : vous pouvez enrichir chaque étape au fil de vos découvertes terrain.

```mermaid
flowchart LR
    D1["01 Idéation"] --> D2["02 Équipe & Identité"]
    D2 --> D3["03 Terrain & Clients (RGPD)"]
    D3 --> D4["04 BMC v1..vN & VPC"]
    D4 --> D5["05 Concurrence & Chaîne"]
    D5 --> D6["06 Finance (YAML) & Budget"]
    D6 --> D7["07 Pistes & Améliorations"]
```

| Dossier | Contenu | Point d'entrée |
| :--- | :--- | :--- |
| **`01-ideation/`** | Filtrage des pistes (10 critères YC, anti-pièges SISP/Tar Pit, Désirable/Faisable/Viable, Raison d'Être), étude technologique & architecture interne. | [`01-ideation/README.md`](01-ideation/README.md) |
| **`02-equipe-et-identite/`** | Rôles des membres, email de contact, choix et justification du nom et du logo. | [`02-equipe-et-identite/equipe-et-identite.md`](02-equipe-et-identite/equipe-et-identite.md) |
| **`03-terrain-et-clients/`** | Guides *Mom Test* / SPIN, personas et comptes-rendus d'interviews **anonymisés** (contacts privés en `*.local.csv`). | [`03-terrain-et-clients/README.md`](03-terrain-et-clients/README.md) |
| **`04-bmc-et-vpc/`** | Value Proposition Canvas et **historique immuable** des versions du BMC (`v1`, `v2`, `v3`…) + journal des pivots. | [`04-bmc-et-vpc/README.md`](04-bmc-et-vpc/README.md) |
| **`05-concurrence-et-marche/`** | Matrice concurrentielle, segment *beachhead*, DMU et chaîne de valeur. | [`05-concurrence-et-marche/README.md`](05-concurrence-et-marche/README.md) |
| **`06-finance-et-entonnoirs/`** | Source de vérité financière (`hypotheses-financieres.yaml`) lue par `code/`, plus le budget prototype finale. | [`06-finance-et-entonnoirs/README.md`](06-finance-et-entonnoirs/README.md) |
| **`07-pistes-amelioration/`** | Backlog structuré « À étudier » : sécurité antivol (faille retrait tige de selle), améliorations futures du site web prétotype et choix technologiques de commande/déclenchement à arrêter. | [`07-pistes-amelioration/README.md`](07-pistes-amelioration/README.md) |
