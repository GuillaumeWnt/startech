# Business Model Canvas for Change — Version `v1` *(Premier Jet — Devoir 1)*

- **Date :** 2026-11-12 *(Phase Idéation & Devoir 1 — avant sondage Facebook `N = 17` et avant pivot modulaire)*
- **Schéma visuel associé :** [`bmc-v1.drawio.svg`](bmc-v1.drawio.svg)
- **Statut dans l'historique immuable :** Version fondatrice conservée intacte conformément à [`devoir3.txt`](../../../ressources/devoirs/devoir3.txt) et tracée dans [`journal-pivots.md`](../journal-pivots.md).
- **Portée de la `v1` (`devoir1.txt` point 4) :** Premier jet centré sur les blocs **Proposition de Valeur** et **Segments de Clientèle**, complété d'**hypothèses initiales exploratoires** sur les autres cases du *BMC for Change* (VentureLab) avant les validations terrain Vague 2 et finance Séance 5.

![Business Model Canvas for Change — Version v1](bmc-v1.drawio.svg)

---

## Cadrage Stratégique (*VentureLab*)

- **Raison d'Être :** *Rendre la pratique du vélo plus sûre, plus sereine et plus accessible au quotidien afin d'accélérer la transition vers la mobilité douce.*
- **Mon Positionnement (Économique · Environnemental · Social) :**
  - **Économique *(positif)* :** Regrouper plusieurs accessoires vélo coûteux en un seul dispositif afin de réduire la dépense totale et le risque financier lié au vol de vélo.
  - **Environnemental *(positif si écoconçu)* :** Encourager le report modal voiture → vélo ; ambition d'éviter les lampes jetables scellées (batterie remplaçable).
  - **Social *(positif)* :** Réduire l'accidentologie des usagers faibles en rendant les freinages et changements de direction lisibles pour les automobilistes.

---

## Les 9 Blocs du BMC *(Version `v1` — Hypothèses Initiales)*

### 1. Segments de Clientèle (*Désirable — Bloc prioritaire `devoir1.txt`*)
- **Hypothèse initiale de marché :** Cyclistes réguliers en Belgique / Europe confrontés au trafic routier et au risque de vol, regroupant deux grandes familles à arbitrer sur le terrain :
  - **Vélotafeurs quotidiens & propriétaires de VAE** *(première validation terrain face à face en Vague 1 : **Monsieur Christian Capelle**, professeur à HENALLUX roulant à vélo tous les jours aller-retour école, très enthousiaste et volontaire pour tester — voir [`E01-christian-capelle-velotaf.md`](../../03-terrain-et-clients/interviews/E01-christian-capelle-velotaf.md))*.
  - **Cyclistes loisir / route / gravel réguliers** recherchant une meilleure visibilité en peloton et sur routes secondaires.
- **DMU initial *(hypothèse à affiner)* :** En achat direct, le cycliste est à la fois utilisateur, décideur et payeur ; influence des pairs, clubs vélo et vélocistes locaux. Voir la segmentation détaillée dans [`personas-v1.md`](../../03-terrain-et-clients/personas-v1.md).

### 2. Proposition de Valeur (*Désirable & Faisable — Bloc prioritaire `devoir1.txt`*)
- **Hypothèse produit initiale (`v1`, avant pivot modulaire) :** Un **dispositif arrière intelligent tout-en-un** monté sous la selle réunissant dans un bloc unique :
  - un **feu stop automatique** déclenché par capteur de décélération sans fil sur les freins ;
  - des **clignotants directionnels** commandés au guidon ;
  - un **rangement compact étanche** (chambre à air, outils, batterie de secours / piste compatibilité batterie SRAM AXS) ;
  - une **puce GPS antivol** intégrée.
- **3 bénéfices clés initiaux** *(détaillés dans [`vpc-v1.md`](../vpc/vpc-v1.md))* :
  1. **Sécurité active renforcée** (freinages et virages immédiatement compréhensibles par les automobilistes).
  2. **Fin de l'empilement sous la selle** (un seul boîtier et une seule recharge au lieu de 3 à 4 accessoires qui se masquent).
  3. **Sérénité antivol & dépannage** (protection du vélo et kit crevaison toujours prêt).
- **Point de vigilance déjà identifié en `v1` :** Risque « couteau suisse » — un bloc tout-en-un unique pourrait être jugé trop lourd ou trop cher (~120–150 € TTC estimés en premier jet) par les cyclistes qui ne souhaitent que le feu stop.

### 3. Canaux de Distribution (*Désirable · Hypothèse initiale*)
- **Hypothèse exploratoire :** Vente directe en ligne (site e-commerce / précommandes) et/ou distribution en magasins de vélos (vélocistes, enseignes sport).
- **Arbitrage à mener :** Déterminer l'impact réel des marges intermédiaires et du comportement des vendeurs avant de fixer le canal principal.

### 4. Relations avec les Clients (*Désirable · Hypothèse initiale*)
- **Acquisition initiale :** Bouche-à-oreille local (campus HENALLUX, clubs cyclistes, groupes Facebook vélo), démonstrations physiques sur vélo.
- **Fidélisation envisagée :** Application mobile associée (alertes vol/chute, niveau de batterie) et SAV réactif (pièces de rechange).

### 5. Flux de Revenus (*Viable · Hypothèse initiale non encore chiffrée*)
- **Vente unique matériel :** Hypothèse indicative de prix public pour le bloc tout-en-un autour de **120–150 € TTC** *(à valider par les 3 méthodes de pricing et l'étude de consentement à payer)*.
- **Piste récurrente :** Abonnement annuel pour la connectivité cellulaire du traceur GPS (tarif à calibrer sur la concurrence).

### 6. Ressources Clés (*Faisable · Hypothèse initiale*)
- **Humaines :** Équipe d'étudiants ingénieurs industriels en automatisation (HENALLUX Arlon) — électronique embarquée, programmation, mécatronique, modélisation 3D.
- **Physiques :** Laboratoires HENALLUX (impression 3D, bancs électroniques), premiers visuels concepts IA (`Concept A` rails de selle / `Concept B` collier rigide / `Concept C` vertical urbain).
- **Intellectuelles :** Algorithme de détection de freinage IMU et design industriel propriétaire.

### 7. Activités Clés (*Faisable · Hypothèse initiale*)
- Enquêtes terrain exploratoires (*Mom Test* / *SPIN*, sans dévoiler la solution).
- Étude technologique comparative (accéléromètre vs IMU 6 axes, batteries, GPS) et prototypage électronique/3D.
- Veille concurrentielle et conception du modèle économique.

### 8. Partenaires Clés (*Faisable · Hypothèse initiale*)
- **Académiques & accompagnement :** HENALLUX Arlon, coachs Startech / VentureLab.
- **Testeurs précoces :** Premiers vélotafeurs volontaires (dont M. Christian Capelle) et clubs vélo locaux.
- **Industriels pressentis :** Fournisseurs de composants électroniques, imprimeurs 3D / sous-traitants PCB, potentiels magasins cycle.

### 9. Structure des Coûts (*Viable · Hypothèse initiale*)
- **Coûts de développement (phase école) :** Composants électroniques, PCB, impression 3D pour le prototype de démonstration.
- **Coûts industriels pressentis :** BOM composants (électronique + LED + batterie + GPS + boîtier étanche), outillage, certification CE/RED, marketing lancement *(non encore chiffrés en `v1`)*.

---

## Extensions Durables (*VentureLab*)

- **Réaffectation des Bénéfices *(intention initiale)* :** Réinvestissement prioritaire dans l'amélioration sécurité/écoconception (réparabilité, batterie non scellée) et la R&D produit.
- **Gouvernance *(intention initiale)* :** Gestion collégiale par l'équipe fondatrice étudiante avec charte Startech (Respect de Soi, des Autres, de l'Environnement) et implication des premiers utilisateurs bêta-testeurs dans les choix d'ergonomie.

---

## Questions Ouvertes & Déclencheurs de l'Itération `v2`
1. Quelles fonctionnalités les cyclistes priorisent-ils **vraiment** (enquête quantitative) ?
2. Un bloc tout-en-un imposé résiste-t-il à la comparaison concurrentielle (Sigma, Cosmo, Garmin, Invoxia) ?
3. Comment valider l'intérêt sans biais de politesse (maquette / prétotype) et tester le canal vélociste ?
