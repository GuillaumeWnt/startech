# Synthèse Méthodologique du Programme Startech

Cette fiche réunit l'ensemble des concepts et grilles méthodologiques extraits des 12 documents officiels de [`ressources/`](../ressources/README.md).

---

## 1. De l'Idée au Problème Réel (Éviter les Pièges)

D'après [`Comment trouver une idée.pdf`](../ressources/ideation-et-outils/Comment%20trouver%20une%20idée.pdf) et [`Idée de Startup.md`](../ressources/ideation-et-outils/Idée%20de%20Startup.md) (Startup School — Y Combinator) :

- **4 erreurs fatales à éviter :**
  1. **SISP (*Solution In Search of a Problem*) :** partir d'une technologie séduisante avant d'avoir identifié une douleur client réelle.
  2. **Tar Pit (*Piège de goudron*) :** fausse bonne idée séduisante où des dizaines d'équipes ont déjà échoué à cause d'un verrou structurel caché.
  3. Se précipiter sur la toute première idée sans analyse économique.
  4. Attendre l'idée parfaite au lieu de confronter rapidement le marché.
- **10 critères de filtrage YC :** *Founder-Market Fit*, taille de marché (ou croissance), acuité du problème, concurrence (signe de demande mais exige un angle neuf), besoin personnel, *Pourquoi maintenant ?*, modèles analogues (*proxies*), engagement long terme, scalabilité et fertilité de l'espace d'idées.
- **Règle d'or du cours (`Formation Startech - 1-2.pdf`) :** *Problème → Produit → **Désirable ? / Faisable ? / Viable ?***

---

## 2. Business Model Canvas & *BMC for Change* (VentureLab)

Le cours combine le **BMC classique Strategyzer** (9 blocs) et le **BMC for Change (VentureLab)** qui ajoute 4 dimensions stratégiques :

```mermaid
flowchart TB
    RE["Raison d'Être (Pourquoi le projet existe)"]
    POS["Mon Positionnement (Impact Économique · Environnemental · Social)"]
    FAIS["Faisable (Partenaires · Activités · Ressources)"]
    DES["Désirable (Proposition de Valeur · Relations · Canaux · Segments)"]
    VIAB["Viable (Structure des Coûts · Flux de Revenus · Réaffectation des Bénéfices)"]
    GOV["Gouvernance (Implication des parties prenantes)"]

    RE --> POS
    POS --> FAIS
    POS --> DES
    FAIS --> VIAB
    DES --> VIAB
    VIAB --> GOV
```

> **Exigence de `devoir3.txt` :** chaque itération du BMC (`v1`, `v2`, `v3`…) doit être **conservée** afin de montrer l'évolution du modèle au fil des retours terrain et coachs.

---

## 3. Value Proposition Canvas (VPC) & Personas

1. **Personas (1 à 3 maximum) :** fiche concrète (profil, contexte, buts, freins, parcours d'acheteur) pour éviter le client abstrait.
2. **Profil client (cercle) :**
   - **Aspirations (*Jobs*) :** ce que le client essaie d'accomplir (fonctionnel, social, émotionnel).
   - **Cailloux dans la chaussure (*Pains*) :** coûts, pertes de temps, risques, frustrations, erreurs courantes.
   - **Espérances (*Gains*) :** économies attendues, qualité requise, bénéfices désirés.
3. **Carte de valeur (carré) :**
   - **Produits & Services** → **Pain Relievers** (comment vous supprimez les cailloux) → **Gain Creators** (comment vous dépassez les attentes).
   - Traduire le tout en **3 bénéfices concrets et mesurables** (`devoir1.txt`).

---

## 4. Validation Terrain (*GOTB*), Mom Test, SPIN & Prétotypage

| Étape | Méthode imposée | Règle impérative |
| :--- | :--- | :--- |
| **Vague 1 (Problème)** | *Le Mom Test* + face à face (2 personnes/membre) | **Interdiction absolue de dévoiler votre solution** ou d'envoyer un simple email. Parler de la vie et des problèmes passés du client. |
| **Structure d'entretien** | **Méthode SPIN** | Enchaîner **S**ituation → **P**roblème → **I**mplication (coût/gravité du problème) → **N**eed (valeur d'une résolution). |
| **Vague 2 (Solution)** | **Prétotypage** (1 à 3 cartes sur 52 + maquette IA) | *Prétendre prototyper* pour mesurer un engagement réel à moindre coût, puis comparer avec la concurrence. |

---

## 5. Modèle Financier Chiffré (Séance 5 — *Disciplined Entrepreneurship*)

1. **Chaîne de valeur & piège du prix producteur :**
   - Exemple du cours : une trappiste vendue **4,50 €** en café ne rapporte que **~1,10 € HTVA** au brasseur ; une foreuse affichée **107,69 € TTC** (89 € HTVA) en magasin est vendue **~40 €** par le fabricant.
   - **Règle absolue :** tout votre plan financier (CA, LTV, point mort) se calcule sur **VOTRE prix producteur HTVA** facturé à **votre client direct**, jamais sur le prix payé par l'utilisateur final.
2. **DMU (*Decision Making Unit*) & Beachhead :**
   - Identifier séparément *Qui paie ?*, *Qui décide ?*, *Qui utilise ?*, *Qui influence ?* et définir le premier segment d'entrée (*beachhead*).
3. **3 façons de fixer le prix (à croiser) :**
   - *Coût + marge* (plancher défendable) ;
   - *Remonter la chaîne* (ancré marché réel en déduisant TVA + marges des intermédiaires) ;
   - *Valeur perçue* (plafond justifié par le VPC).
4. **CAC, LTV et Double Entonnoir :**
   - `CAC = Dépenses marketing & ventes / Nombre de clients directs acquis` (se compte en acquisition de distributeurs si vous vendez via distributeurs !).
   - `LTV = Revenu producteur par client × Fréquence × Durée de vie (+ revenus récurrents : SAV, pièces, maintenance, abonnements)`.
   - **Seuil de survie :** **`LTV > 3 × CAC`**.

```mermaid
flowchart LR
    subgraph E1["Entonnoir 1 : Acquérir (dépense le CAC)"]
        A1["Prospects touchés"] --> A2["Intéressés"] --> A3["Devis / essais"] --> A4["Clients directs acquis"]
    end
    subgraph E2["Entonnoir 2 : Fidéliser (multiplie la LTV)"]
        A4 --> B1["Rachète / recommande"] --> B2["Services récurrents (SAV, pièces, abo)"] --> B3["LTV > 3 x CAC"]
    end
```
