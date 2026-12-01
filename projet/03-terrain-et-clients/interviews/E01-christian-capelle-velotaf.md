# Entretien E01 — Vélotafeur Quotidien (Monsieur Christian Capelle — HENALLUX)

> **Cadre méthodologique :** Vague 1 — Enquête terrain en face à face ([`devoir1.txt`](../../../ressources/devoirs/devoir1.txt), point 1 · [`guide-entretien-mom-test-spin.md`](../guide-entretien-mom-test-spin.md)).  
> **Statut RGPD :** **Non anonymisé avec l'accord explicite de Monsieur Christian Capelle** (professeur à HENALLUX Arlon). Par bonne pratique de confidentialité sur un dépôt Git, aucune donnée de contact personnelle (adresse email privée ou numéro de téléphone) n'est publiée ici : les coordonnées de recontact exigées par le devoir sont connues de l'équipe et consignées localement dans `projet/03-terrain-et-clients/contacts-prives.local.csv` *(fichier exclu de Git)*.

---

## 1. Fiche d'Identification & Contexte de l'Échange

| Champ | Information |
| :--- | :--- |
| **Identifiant entretien** | `E01` *(Vague 1 — Terrain face à face)* |
| **Personne rencontrée** | **Monsieur Christian Capelle** *(accord explicite pour citation nominative)* |
| **Statut / Contexte** | Professeur à la Haute École de Namur-Liège-Luxembourg (**HENALLUX** — implantation d'Arlon) |
| **Mode d'entretien** | Face à face sur le campus *(pas par email, conformément à `devoir1.txt`)* |
| **Segment / Persona associé** | **Segment Beachhead — Vélotafeur quotidien** ([`personas-v1.md`](../personas-v1.md), Persona 1) |
| **Rôle dans le DMU** | ☑ Utilisateur final · ☑ Décideur · ☑ Payeur *(canal B2C / boutique)* · ☑ Prescripteur / Bêta-testeur précoce |

---

## 2. Faits Observés & Retours Recueillis (Strictement Fidèles)

- **Usage quotidien avéré (*Situation*) :** Monsieur Christian Capelle **fait du vélo tous les jours** pour venir à l'école (HENALLUX) et en repartir. Il incarne directement le cœur de notre segment *Beachhead* : un vélotafeur assidu exposé quotidiennement aux enjeux de visibilité, de circulation partagée avec les automobilistes et de praticité sur ses trajets aller-retour (y compris en période automne/hiver à faible luminosité).
- **Réaction face au domaine & au projet :** Monsieur Capelle s'est montré **très enthousiaste pour le projet**.
- **Engagement concret (*Signal fort de traction précoce*) :** Il a exprimé **avoir hâte de tester le dispositif** sur son vélo dès qu'un prototype fonctionnel sera prêt, se positionnant ainsi comme **bêta-testeur terrain volontaire** sur des trajets quotidiens réels domicile–HENALLUX.

> **Rigueur documentaire :** Conformément aux exigences d'intégrité terrain, seuls les faits réellement constatés lors de l'échange sont consignés ci-dessus (aucun verbatim inventé ni chiffre extrapolé).

---

## 3. Analyse *Mom Test* & Enseignements sur nos Hypothèses (VPC / BMC / DMU)

### Ce que cet entretien confirme dès la Vague 1
1. **Pertinence du segment *Beachhead* (Vélotaf quotidien) :** Le questionnaire V1 diffusé sur Facebook ([`synthese-sondage-v1.md`](../synthese-sondage-v1.md), `N = 17`) souffrait d'un biais fort vers les cyclistes de loisir/route (`100 %` loisir, `88 %` route, seulement `18 %` vélotaf). La rencontre face à face avec Monsieur Capelle confirme sur le terrain local (Arlon / HENALLUX) qu'un **vélotafeur quotidien** se reconnaît immédiatement dans le problème de sécurité et de visibilité arrière.
2. **Accès direct à un terrain de validation réel :** Disposer d'un utilisateur quotidien enthousiaste sur le campus permet d'envisager un **test d'endurance réel** (pluie, pavés, nuit, vibrations, recharge régulière) avant la finale Startech, sans coût de recrutement.

### Point de vigilance méthodologique (*Le Mom Test*)
- **Attention au biais de politesse / d'enthousiasme :** Selon *Le Mom Test* (`Formation Startech - 1-2.pdf`), l'enthousiasme sincère d'un interlocuteur proche (ici un enseignant de l'école) est un **excellent point de départ**, mais ne constitue pas à lui seul une preuve de consentement à payer.
- **Vérification indispensable :** lors de la phase de suivi (Vague 2 et bêta-test), il faudra observer des **faits mesurables** (fréquence de recharge actuelle, accessoires déjà achetés, prix réellement accepté par palier `49 €` / `74 €` / `94 €` / `139 €`, et retours critiques après 1 à 2 semaines d'essai réel sur son trajet quotidien).

---

## 4. Grille SPIN — Points à Approfondir lors du Prochain Échange & Protocole de Bêta-Test

| Temps SPIN | Questions factuelles à poser lors du suivi / avant remise du prototype | Utilité pour le projet |
| :--- | :--- | :--- |
| **S — Situation** | Quel vélo utilise-t-il au quotidien (diamètre/forme de tige de selle : `27,2` / `30,9` / `31,6 mm` ou aéro) ? Quel éclairage arrière et quelle sacoche utilise-t-il actuellement ? Où recharge-t-il ses lampes ? | Vérifier la compatibilité mécanique du collier rigide et l'utilité réelle du tiroir bi-batterie extractible USB-C (`2 × 803048`). |
| **P — Problème** | Quelle a été la dernière situation dangereuse ou pénible sur son trajet domicile–école (freinage non vu, carrefour/virage de nuit, lampe déchargée, vol ou crainte du vol) ? | Hiérarchiser objectivement les *Pains* prioritaires du VPC ([`vpc-v1.md`](../../04-bmc-et-vpc/vpc/vpc-v1.md)). |
| **I — Implication** | Qu'est-ce qui le gêne le plus aujourd'hui (oubli de charge, peur d'un accrochage, devoir démonter ses lampes à l'école) ? | Valider la valeur concrète de la vis Torx antivol maître et de l'alerte/témoin 4 LED. |
| **N — Need & Prix** | Parmi nos paliers modulaires (**Base 49 €**, **+Clignotants 74 €**, **Pack Urbain 94 €**, **Pack Pro 139 € + GPS 29 €/an**), quelle configuration choisirait-il réellement avec son propre budget ? | Mesurer la propension à payer réelle et affiner le mix produit de [`hypotheses-financieres.yaml`](../../06-finance-et-entonnoirs/hypotheses-financieres.yaml). |

### Prochaines étapes convenues
1. Présenter à Monsieur Capelle le **configurateur web 3D** ([`code/web/prototype-landing/index.html`](../../../code/web/prototype-landing/index.html)) pour recueillir ses remarques d'ergonomie (clignotants avec gants d'hiver, extraction du tiroir bi-batterie, fixation antivol).
2. Planifier un **essai terrain de 7 à 14 jours** sur son trajet quotidien dès assemblage du premier prototype fonctionnel ([`budget-prototype-finale.md`](../../06-finance-et-entonnoirs/budget-prototype-finale.md)) afin de collecter un retour critique documenté pour le rapport écrit (Février 2027) et la finale Startech.
3. Compléter le dossier `interviews/` avec les autres entretiens Vague 1 (objectif `2` personnes par membre de l'équipe) et la Vague 2 ciblée vélotafeurs/VAE + tests « Clients Mystères ».
