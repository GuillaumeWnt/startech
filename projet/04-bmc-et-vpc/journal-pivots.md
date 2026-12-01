# Journal des Itérations & Pivots (BMC for Change / VPC)

> **Règle d'or Startech ([`devoir3.txt`](../../ressources/devoirs/devoir3.txt), point 6) :** Toujours conserver l'historique immuable de chaque version du Business Model Canvas (`v1`, `v2`, `v3`…). Ce journal documente chaque évolution (hypothèse initiale, déclencheur terrain/coach/finance, décision et preuve chiffrée) pour le **chapitre 3** et les **annexes** du travail écrit HENALLUX.

---

## 1. Synthèse Chronologique des Versions (`v1` → `v2` → `v3`)

| Version | Date | Hypothèse initiale remise en cause | Déclencheur (Terrain / Coach / Finance) | Décision / Pivot retenu | Blocs BMC modifiés | Preuve ou justification chiffrée | Artefacts conservés |
| :---: | :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| **`v1`** | 2026-11-12 | Concept brut d'un boîtier arrière vélo tout-en-un monobloc (`~120–150 €` estimés) pour cyclistes réguliers | **Devoir 1 + Vague 1 terrain** : 1er entretien face à face avec M. Christian Capelle (vélotafeur quotidien HENALLUX, `E01`) + grille idéation YC (`41/50`) | Formalisation des **3 bénéfices clés**, du **VPC** et du **1er jet BMC** centré sur *Proposition de valeur* & *Segments clients* ; identification du risque « couteau suisse » à tester | Proposition de valeur, Segments clients, Raison d'Être, Positionnement *(autres blocs en hypothèses initiales)* | Fort enthousiasme terrain (`E01`, volontaire bêta-testeur) ; problème sécurité & empilement confirmé ; 4 segments posés dans [`personas-v1.md`](../03-terrain-et-clients/personas-v1.md) | [`bmc-v1.md`](bmc/bmc-v1.md) · [`bmc-v1.drawio.svg`](bmc/bmc-v1.drawio.svg) · [`vpc-v1.md`](vpc/vpc-v1.md) |
| **`v2`** | 2026-11-26 | **1)** Bloc tout-en-un imposé à prix unique.<br>**2)** Sangles souples sous selle (Concept A).<br>**3)** Hypothèse naïve que les vélocistes pousseront spontanément le produit. | **Devoir 2 + Sondage Facebook (`N = 17`) + Veille 10 concurrents + Étude physique poids + Retour Coach Startech (« produit vitrine »)** | **Pivot 1 :** Plateforme **modulaire progressive « À partir de 49 € TTC » (`SIGNAL R1`)** (Base `75 g` + 4 modules à la carte sur queue d'aronde 60° & pogo-pins axiaux jusqu'au Pack Pro `139 €`).<br>**Pivot 2 :** Collier rigide alu `6 cm` (Concept B) + tiroir bi-batterie extractible `2 × 803048` + verrouillage maître Torx.<br>**Pivot 3 :** Recentrage *Beachhead* Vélotaf/VAE + prétotype web 3D + **protocole « Clients Mystères »** (alerte si redirection > 30 %). | Proposition de valeur, Segments clients (*Beachhead*), Canaux, Relations clients, Flux de revenus, Ressources clés, Activités clés, Positionnement Env. | Sondage `N = 17` : **7,47/10** d'intérêt, Feu stop **71 %**, Témoin batterie **59 %**, Clignotants **59 %** (verbatim route vs vélotaf), GPS **35 %**, Pochette **29 %**, AXS **18 %**. Concurrence séparée = **~210 € TTC**. Physique : Base `75 g` = `+2,13 s` (sportif 10 km 7 %) & couple danseuse `÷5,3×` vs chargé (`395 g`). | [`bmc-v2.md`](bmc/bmc-v2.md) · [`bmc-v2.drawio.svg`](bmc/bmc-v2.drawio.svg) |
| **`v3`** | 2026-12-01 | Prix, marges par canal, coûts fixes, CAC/LTV et budget prototype non encore consolidés dans un modèle unique | **Devoir 3 + Séance 5 Finance** (`hypotheses-financieres.yaml` + `startech_tools.finance` + `budget-prototype-finale.md`) | **Consolidation financière :** suppression du maillon grossiste (`15 %`) au profit de la vente directe aux vélocistes (**marge 35 %**, prix prod. **`75,00 € HTVA`** croisant les 3 méthodes), validation **LTV > 3 × CAC** en B2B2C (`7,35×`) et en Plan B D2C (`4,57×`), quantification du **double entonnoir** (`180 → 15` vélocistes/an) et du **budget prototype finale**. | Flux de revenus, Structure des coûts, Canaux (Entonnoir 1), Relations clients (Entonnoir 2), Ressources clés, Partenaires clés, Réaffectation bénéfices, Gouvernance | 3 méthodes Pack Pro : Coût+marge **`75,25 €`**, Chaîne **`74,67 €`**, Valeur perçue **`82,00 €`** → retenu **`75,00 € HTVA`** (BOM **`43,00 €`**). B2B : CAC `600 €`, LTV `4 410 €` (**`7,35×`**), PM **`750 u./an`** (`56 250 €`). D2C : CAC `35 €`, LTV `159,87 €` (**`4,57×`**), PM **`368 u./an`** (`42 170,69 €`). Budget proto : **`618,70 € TVAC`** (`497,95 €` labo). | [`bmc-v3.md`](bmc/bmc-v3.md) · [`bmc-v3.drawio.svg`](bmc/bmc-v3.drawio.svg) · [`budget-prototype-finale.md`](../06-finance-et-entonnoirs/budget-prototype-finale.md) |

---

## 2. Trajectoire Visuelle des Pivots

```mermaid
flowchart LR
    V1["BMC v1 (12 nov. 2026)<br/>Bloc tout-en-un initial<br/>E01 M. Capelle · VPC · Personas"] -->|"Sondage FB N=17 (7,47/10)<br/>Concurrence (~210 €)<br/>Retour Coach (produit vitrine)"| V2["BMC v2 (26 nov. 2026)<br/>Pivot Modulaire dès 49 €<br/>Collier 6 cm · Bi-LiPo · Web 3D<br/>Protocole Clients Mystères"]
    V2 -->|"Séance 5 Finance (3 prix)<br/>CAC / LTV > 3x · Double entonnoir<br/>Budget prototype 618,70 €"| V3["BMC v3 (1er déc. 2026)<br/>Prod. 75 € HTVA · B2B 7,35x<br/>Plan B D2C 4,57x · PM 750/368 u.<br/>Catalogue 49 € -> 139 € validé"]
```

---

## 3. Prochaine Itération Prévue (`v4` — Après Terrain Vague 2 & Prototype Physique)

La future version **`bmc-v4.md` / `bmc-v4.drawio.svg`** (prévue après exécution des points 1 et 1bis du Devoir 2, actuellement `[ ]` à faire) devra trancher sur la base de preuves terrain réelles :
1. **Arbitrage définitif du canal principal (B2B2C Vélocistes vs D2C E-commerce) :** selon le taux de redirection mesuré lors des **4 à 6 tests « Clients Mystères »** (`< 20 %` → déploiement B2B2C confirmé ; `> 30 %` → pivot prioritaire D2C + flottes B2B).
2. **Calibration du mix des paliers vendus :** selon les choix enregistrés sur le configurateur web 3D et les **8–10 interviews Vague 2 vélotafeurs/VAE** (proportion réelle Base `49 €` vs Urbain `94 €` vs Pack Pro `139 €` + renouvellement GPS `29 €/an`).
3. **Retours d'endurance du prototype physique** (dont essai réel de 1–2 semaines sur le vélo quotidien de M. Christian Capelle) et affinage des devis fournisseurs série (PCB, injection, CNC, certification CE/RED).
