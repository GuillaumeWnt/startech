# Synthèse Anonymisée — Questionnaire Terrain V1 (N = 17 répondants)

> **Source brute (anonymisée RGPD) :** [`ressources/Copie de Questionnaire sur un feu stop intelligent pour vélo(1-17).xlsx`](../../ressources/Copie%20de%20Questionnaire%20sur%20un%20feu%20stop%20intelligent%20pour%20vélo%281-17%29.xlsx) *(17 répondants valides, collectés du 14 au 16 novembre 2026 ; **fichier source définitivement anonymisé** — colonnes `Adresse de messagerie`, `Nom`, `Nom2`, `Prénom` et leurs colonnes `Points`/`Feedback` supprimées, zéro nom/prénom/`@` résiduel, formules de moyenne préservées)*.

---

## 1. Profil des Répondants (Biais d'Échantillon à Noter)

| Indicateur | Résultat constaté (N = 17) | Enseignement Startech |
| :--- | :--- | :--- |
| **Âge** | Moyenne **45,4 ans** · Médiane **45 ans** (min. 19 – max. 65) | Public adulte à pouvoir d'achat établi |
| **Cadre de pratique** *(choix multiple)* | **Loisir : 17/17 (100 %)** · Vélotaf / école : 3/17 (18 %) · Pro : 1/17 | **⚠️ Biais fort :** échantillon très orienté cyclisme loisir/route ; il faudra mener une vague spécifique auprès des **vélotafeurs / VAE urbains** |
| **Fréquence** | Plusieurs fois/sem. : 7 (41 %) · 1×/sem. : 7 (41 %) · Occasionnel : 3 (18 %) | **82 % roulent chaque semaine** (pratique régulière) |
| **Types de vélos** *(choix multiple)* | **Vélo de route : 15/17 (88 %)** · VTT : 8 (47 %) · VAE : 4 (24 %) · Gravel : 3 (18 %) · VTC : 1 | Multi-équipement fréquent → intérêt d'une **fixation transférable** d'un vélo à l'autre |
| **Déjà équipé d'un système similaire ?** | **Non : 10** (67 % des réponses) · Oui : 5 (33 %) · Sans réponse : 2 | Marché encore largement sous-équipé |
| **Note d'intérêt (/10)** | Moyenne **7,47 / 10** · Médiane **7 / 10** · **15/17 mettent ≥ 7/10** (min. 3, max. 10) | Signal d'intérêt très positif, mais attention au biais de politesse (à valider par **prétotype / intention d'achat chiffrée**) |

---

## 2. Classement des Fonctionnalités Plébiscitées

| Rang | Option proposée | Votes (/17) | Part (%) | Interprétation produit |
| :-: | :--- | :---: | :---: | :--- |
| **1** | **Feu de freinage intelligent (feu stop)** | **12** | **71 %** | **Cœur de valeur confirmé** (indispensable dans toutes les versions) |
| **2** | **Témoin de niveau de batterie** | **10** | **59 %** | Exigence de simplicité et d'usage sans stress (coût BOM très faible) |
| **3** | **Clignotants directionnels + commande sans fil guidon** | **10** *(9+1)* | **59 %** | Très forte attente, particulièrement en milieu urbain / vélotaf |
| **4** | **Puce GPS antivol** | **6** | **35 %** | Forte valeur pour vélos chers (route carbone, VAE) ; levier d'**abonnement récurrent** |
| **5** | **Sacoche de rangement (chambre à air, batterie de secours…)** | **5** | **29 %** | Intéressant en **module clippable amovible** (ne pas l'imposer à ceux qui veulent léger) |
| **6** | **Alimentation via batterie de dérailleur électrique (SRAM AXS)** | **3** | **18 %** | Niche premium cyclistes équipés SRAM AXS / Di2 → à garder en **option / adaptateur** |

---

## 3. Verbatims Anonymisés & Pistes d'Amélioration Directes

1. **Segmentation Route vs Vélotaf :** *« Le stop de freinage et les clignotants sont très intéressants pour les vélos tafs ! Pour les vélos de route, les clignotants sont un peu moins vitaux… »*  
   → Confirme l'intérêt d'interroger davantage de **vélotafeurs/VAE** lors de la Vague 2 (*GOTB*) et de proposer une **architecture modulaire**.
2. **Concurrence exigeante :** *« Le plus dur est de se démarquer ou améliorer ce qui existe déjà dans les marques comme Abus / Garmin / Wahoo / BBB… »*  
   → Voir [`projet/05-concurrence-et-marche/matrice-concurrence.md`](../05-concurrence-et-marche/matrice-concurrence.md).
3. **Ergonomie :** *« Il doit être très simple d'utilisation. »* + *« Autonomie un peu faible »* (crainte classique des feux connectés).
4. **Idée bonus terrain :** *« Projeter un message lumineux (ex. SLOW ou symbole au sol) derrière le vélo lors du freinage pour attirer l'attention de l'automobiliste. »*

## 4. Prochaines Questions Indispensables (Vague 2 — Prétotypage)
Ce questionnaire V1 n'a pas encore mesuré **le consentement à payer (prix)** ni testé le **poids/encombrement accepté**. La Vague 2 devra :
- interroger au moins **8 à 10 vélotafeurs / utilisateurs de VAE** en face à face ;
- présenter les concepts visuels ([`../../ressources/929939451_1127892043475870_666130925859017241_n.jpg`](../../ressources/929939451_1127892043475870_666130925859017241_n.jpg), [`../../ressources/931777778_1621071972633548_4967931427364776232_n.jpg`](../../ressources/931777778_1621071972633548_4967931427364776232_n.jpg)) et le configurateur modulaire (`code/web/prototype-landing/index.html`) pour tester la tarification progressive réelle (**Base 49 €**, **+Clignotants 74 €**, **Pack Urbain 94 €**, **Pack Complet Pro 139 €** vs 154 € à la carte + abonnement GPS **29 €/an** après 1re année incluse).
