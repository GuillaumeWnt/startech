# Site Web & Studio Prétotype 3D (`code/web/`)

Ce dossier héberge la **landing page et le configurateur 3D temps réel** du projet Startech (**Signal R1 — Plateforme Arrière Modulaire pour Vélo**), conçu pour les tests marché face-à-face (**Devoir 2 / GOTB Vague 2**) sans aucune installation Node/build requise.

---

## 1. Architecture de `prototype-landing/`

| Fichier | Rôle |
| :--- | :--- |
| [`prototype-landing/index.html`](prototype-landing/index.html) | Structure sémantique HTML5, `<script type="importmap">` Three.js ESM, configurateur modulaire, tableau comparatif, sondage Vague 2 et modale native `<dialog>` fiche technique. |
| [`prototype-landing/styles.css`](prototype-landing/styles.css) | Design system studio sombre (`@layer`, tokens CSS 4 niveaux, `color-scheme`, container queries `@container`, sélecteurs `:has()`, validation `:user-invalid`, transitions top-layer `@starting-style`, scroll-driven animations avec fallbacks et support Forced Colors Mode). |
| [`prototype-landing/config.js`](prototype-landing/config.js) | Catalogue modulaire unique côté front-end (aligné sur [`projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml`](../../projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml)) : Base **49 € TTC** + 4 modules à la carte + détection automatique de la remise **Pack Pro Complet (139 € TTC au lieu de 154 €)**. |
| [`prototype-landing/scene3d.js`](prototype-landing/scene3d.js) | Moteur 3D temps réel Three.js (`OrbitControls`, environnement studio PMREM procédural, tige de selle carbone inclinée 73° + selle, montage/démontage animé de chaque module, vue intérieure transparente X-Ray de la pochette, vue éclatée CAO, bascule Studio Nuit / Clair) + **fallback vectoriel 2.5D synchronisé** en cas d'absence de WebGL ou d'accès hors-ligne. |
| [`prototype-landing/app.js`](prototype-landing/app.js) | Orchestration du configurateur, compteurs en direct (prix TTC, poids g, autonomie h, économie vs achat séparé ~210 €), pré-remplissage automatique du sondage Vague 2, validation accessible ARIA, stockage local (`localStorage`) et export `.local.csv` conforme RGPD. |

---

## 2. Comment lancer le site localement ?

### Méthode A — Avec le terminal Python (`uv`, recommandée)

Depuis la racine du dépôt (`c:\Users\guill\dev\M1\startech`) :

```powershell
uv run python -m http.server 8000 --bind 127.0.0.1 --directory code/web/prototype-landing
```

- Ouvre ensuite **`http://127.0.0.1:8000/`** dans Chrome, Edge ou Firefox.
- Le terminal reste volontairement actif tant que le serveur tourne ; appuie sur **`Ctrl + C`** pour l'arrêter.

### Méthode B — Dans VS Code avec Live Preview

1. Assure-toi que l'extension **Live Preview** (`ms-vscode.live-server`) est installée.
2. Fais un clic droit sur `code/web/prototype-landing/index.html` → **Show Preview**.

> **Note importante :** ne pas ouvrir `index.html` en double-cliquant directement en `file://`, car les modules JavaScript ES (`<script type="module">`) exigent un serveur HTTP local (`http://127.0.0.1:...` ou Live Preview).

---

## 3. Fonctionnalités du configurateur 3D temps réel

- **Prix d'appel clair (« À partir de 49 € TTC ») & poids en direct :** démarre sur la **Base Signal R1** (`75 g`, `24 h` : feu stop IMU 6 axes + collier alu CNC + témoin 4 LED + USB-C) avec suivi temps réel du poids dans le **HUD 3D** (`Base 49 € · 75 g` → `Pack Pro 139 € · 225 g`), les cartes paliers, le tableau comparatif et la modale **Fiche technique** (distinction poids à vide vs chargé `~395 g` quand la pochette est montée + impact physique calculé sur côte 7 % / 10 km amateur vs pro, aligné sur [`projet/01-ideation/impact-poids-cycliste.md`](../../projet/01-ideation/impact-poids-cycliste.md)).
- **Assemblage animé à la carte :**
  - **+ Clignotants & télécommande (+25 € / +35 g)** : ailettes chevrons ambre G/D + télécommande guidon sans fil.
  - **+ Pochette étanche clippable (+20 € / +70 g)** : sacoche Cordura 0,5 L sous le boîtier avec **Vue intérieure transparente** révélant chambre à air enroulée, démonte-pneus et cartouche CO2.
  - **+ Adaptateur batterie SRAM AXS (+15 € / +20 g)** : dock supérieur verrouillé + cartouche AXS secours mutuel (+6 h).
  - **+ Module GPS antivol (+45 € / +25 g)** : module GNSS/LTE-M + alarme 85 dB + halo radar cyan (1re année incluse puis 29 €/an).
- **Remise Pack Pro automatique :** lorsque les 4 modules sont cochés, le prix passe automatiquement de **154 €** (barré) à **139 € TTC** (-15 € bundle, soit -71 € vs ~210 € d'achat séparé).
- **Commandes de démonstration en direct :** rotation 360° souris/tactile, **Freiner (STOP)**, **Clignotant G / D**, **Vue intérieure pochette**, **Vue éclatée CAO**, **Studio Nuit / Clair**, **Réinitialiser vue** et **Pause animations**.

---

## 4. Remplacer le modèle 3D procédural par un export Blender `.glb` (Évolution future)

Lorsque le modèle définitif sera exporté dans `code/3d/exports/velo-stop-modele.glb` (avec sous-objets nommés par module selon `code/3d/brief-blender.md`), il pourra être chargé directement dans `scene3d.js` via `GLTFLoader` (`three/addons/loaders/GLTFLoader.js`) en réutilisant la même interface `updateState(appState)`.

---

## 5. Publication en ligne (Non activée à ce stade)

Aucun déploiement en ligne (Spacefast ou autre hébergeur) n'est effectué pour le moment : le site reste 100 % local pour les revues équipe et les entretiens terrain.
