# Grille d'Évaluation & de Sélection d'Idées — Dispositif Arrière Vélo

> Références : [`Comment trouver une idée.pdf`](../../ressources/ideation-et-outils/Comment%20trouver%20une%20idée.pdf), [`Idée de Startup.md`](../../ressources/ideation-et-outils/Idée%20de%20Startup.md), [`Formation Startech - 1-2.pdf`](../../ressources/cours/Formation%20Startech%20-%201-2.pdf) et [`synthese-sondage-v1.md`](../03-terrain-et-clients/synthese-sondage-v1.md).

## 1. Vérification Anti-Pièges (Avant Notation)

| Variante du concept | Origine du problème | Risque *SISP* ? | Risque *Tar Pit* ? | Statut |
| :--- | :--- | :---: | :---: | :---: |
| **Variante A : Plateforme arrière vélo modulaire** *(Feu stop IMU + Clignotants + Module sacoche clippable + Option GPS Pro)* | Visibilité insuffisante au freinage/virage, empilement d'accessoires sous selle (sacoche qui cache le feu), vol de vélos chers | Faible *(problème sécurité & praticité confirmé : 7,47/10 sur 17 répondants)* | Moyen *(concurrence forte Garmin/Cosmo/Sigma → angle tout-en-un modulaire requis)* | ✅ **Retenue (piste principale)** |
| **Variante B : Bloc monobloc tout-en-un imposé** *(tout obligatoire d'office)* | Idem | Moyen *(risque de sur-ingénierie « couteau suisse »)* | Élevé *(prix/poids trop élevés pour les cyclistes route)* | ⚠️ Écartée au profit du modulaire |

---

## 2. Grille des 10 Critères Y Combinator (Note indicative /5 — à débattre en équipe)

| Critère | Évaluation sur notre dispositif vélo modulaire | Note |
| :--- | :--- | :---: |
| 1. **Founder-Market Fit** | Équipe d'ingénieurs industriels en automatisation (électronique embarquée, IMU/filtrage, mécatronique, impression 3D) | **5/5** |
| 2. **Taille du marché** | Marché européen du vélo & VAE en forte expansion (vélotaf, mobilité douce, accessoires sécurité) | **4/5** |
| 3. **Acuité du problème** | Sécurité vitale face aux voitures (freinages, angles morts) + fléau du vol de vélos/VAE | **4/5** |
| 4. **Concurrence** | Concurrents forts (Cosmo, Sigma, Garmin, Invoxia), mais **fragmentés** (aucun ne réunit feu stop + clignotants + rangement rigide + GPS) | **3/5** |
| 5. **Besoin personnel** | Problème concret vécu par les cyclistes de l'équipe et de l'entourage | **4/5** |
| 6. **Pourquoi maintenant ?** | Essor massif des VAE/vélotaf, baisse coût IMU 6 axes & LTE-M, prise de conscience sécurité usagers faibles | **4/5** |
| 7. **Modèles analogues** | Succès prouvés sur chaque brique séparée (Cosmo Ride, Garmin Varia, Invoxia, Topeak) | **4/5** |
| 8. **Engagement** | Projet concret, prototyable physiquement pour la finale Startech | **4/5** |
| 9. **Scalabilité** | Produit hardware standardisé + **option abonnement GPS récurrent** (logiciel/service) | **4/5** |
| 10. **Idea Space** | Clients très accessibles pour le terrain (*GOTB* : clubs vélo, vélotafeurs, vélocistes locaux en Belgique) | **5/5** |
| **Total** | | **41/50** |

---

## 3. Filtre Startech : Désirable / Faisable / Viable

- **Désirable (pour qui ?) :** Vélotafeurs/VAE (sécurité trafic + antivol GPS + dépannage) et cyclistes route/gravel (feu stop peloton + rangement compact + option batterie AXS). Intérêt initial **7,47 / 10** sur N = 17.
- **Faisable (avec quoi ?) :** Prototype démontrable en électronique embarquée (ESP32/nRF52 + IMU 6 axes + LED haute puissance + télécommande sans fil + boîtier imprimé 3D sur collier tige de selle). Détails dans [`etude-technologie-et-produit.md`](etude-technologie-et-produit.md).
- **Viable (comment ?) :** Tarification **modulaire progressive** (« **À partir de 49 € TTC** » pour la base feu stop IMU → modules à la carte : `+25 €` clignotants, `+20 €` pochette, `+15 €` dock AXS, `+45 €` GPS → **Pack Complet Pro groupé à 139 € TTC** vs 154 € à la carte, économie 15 €) + **abonnement GPS optionnel 29 €/an** (1re année incluse) permettant de sécuriser `LTV > 3 × CAC`. En canal vélociste, la marge détaillant (35 %) et le suivi par **clients mystères** (retour coach) évitent que le produit ne serve de simple « produit vitrine ». Source chiffrée unique : [`projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml`](../06-finance-et-entonnoirs/hypotheses-financieres.yaml).

## 4. Raison d'Être & Positionnement Triple Impact (*BMC for Change*)

- **Raison d'Être :** *Rendre la pratique du vélo plus sûre, plus sereine et plus accessible au quotidien afin d'accélérer la transition vers la mobilité douce.*
- **Impact Économique :** Positif — réduit le coût cumulé par rapport à l'achat de 3–4 accessoires séparés et limite le risque financier lié au vol de vélo.
- **Impact Environnemental :** Positif si écoconçu — favorise le report modal voiture → vélo ; batterie remplaçable/réparable (lutter contre les feux vélo jetables scellés) et boîtier durable.
- **Impact Sociétal :** Positif — meilleure communication cycliste ↔ automobiliste (feu stop + clignotants), réduction de l'accidentologie des usagers faibles.
