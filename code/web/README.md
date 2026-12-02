# Site Web Scrollytelling 3D (`code/web/`)

Ce dossier héberge la **page vitrine éditoriale & configurateur 3D temps réel** du projet Startech (**cycle'hop — Feu Arrière Modulaire pour Vélo**), exploitant directement les **vrais modèles Blender `.glb` (Draco)** et les **photographies terrain WebP** sans aucune étape de build Node requise.

---

## 1. Architecture de `prototype-landing/`

| Chemin | Rôle |
| :--- | :--- |
| [`prototype-landing/index.html`](prototype-landing/index.html) | Structure éditoriale scrollytelling (7 chapitres + galerie photo plein cadre + triptyque 3 colonnes + sondage Vague 2 + modale native `<dialog>`), `<script type="importmap">` Three.js ESM. |
| [`prototype-landing/styles.css`](prototype-landing/styles.css) | Direction artistique industrielle épurée : noir mat pur (`#111111`), display crème (`#F0ECE3`), accent signal unique (`#FF421A`), zéro carte/bordure dashboard, `@layer`, `color-scheme`, progression CSS `scroll()`, transitions top-layer `@starting-style`, validation `:user-invalid` et Forced Colors Mode. |
| [`prototype-landing/scene3d.js`](prototype-landing/scene3d.js) | Canvas WebGL fixe plein écran (`alpha: true`) chargeant [`assets/models/velo-stop-modele.glb`](prototype-landing/assets/models/velo-stop-modele.glb) via `GLTFLoader` + `DRACOLoader` + `RoomEnvironment`. Gère l'interpolation continue 60 FPS des 7 chapitres (porte arrière articulée, tiroir batterie LiPo, séparation pochette/kit crevaison, capot AXS, caches affleurants, LED émissives), le **drag-to-spin libre** sans bloquer le scroll, les **6 callouts 2D projetés en temps réel** et le fallback photo studio WebP. |
| [`prototype-landing/config.js`](prototype-landing/config.js) | Source front-end unique du catalogue modulaire (alignée sur [`projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml`](../../projet/06-finance-et-entonnoirs/hypotheses-financieres.yaml)) et des coefficients physiques côte 7 % (alignés sur [`projet/01-ideation/impact-poids-cycliste.md`](../../projet/01-ideation/impact-poids-cycliste.md)). |
| [`prototype-landing/app.js`](prototype-landing/app.js) | Moteur de progression de scroll, synchronisation du configurateur libre minimaliste (`49 €` → `139 €` Pack Pro, `75 g` → `225 g` / `~395 g` chargé), démos live (`STOP`, clignotants G/D, ouverture kit pochette), modale datasheet `<dialog>` et sondage Vague 2 (`localStorage` + export `.local.csv` RGPD). |
| [`prototype-landing/assets/`](prototype-landing/assets/) | Modèles `.glb` Draco (`assets/models/`) et photographies/rendus optimisés WebP + JPG (`assets/photos/`). |

---

## 2. Lancer le site localement

Depuis la racine du dépôt (`c:\Users\guill\dev\M1\startech`) :

```powershell
uv run python -m http.server 8000 --bind 127.0.0.1 --directory code/web/prototype-landing
```

- Ouvrir **`http://127.0.0.1:8000/`** dans Chrome, Edge ou Firefox (`Ctrl + C` pour arrêter).
- Ou clic droit sur `code/web/prototype-landing/index.html` → **Show Preview** (extension VS Code Live Preview).

> **Important :** les modules ES et le chargement HTTP des `.glb` exigent un serveur HTTP local (`127.0.0.1`), pas une ouverture directe `file://`.

---

## 3. Séquence de scrollytelling 3D

1. **Hero (`0 %`) :** wordmark géant `SIGNAL` derrière le Pack Pro assemblé centré + specs mono en pied de page ; glisser librement à la souris ou au doigt pour tourner le modèle à tout moment.
2. **01 · Intérieur :** explosion fluide de la géométrie Blender (porte arrière ouverte, tiroir LiPo sorti, pochette scindée révélant chambre à air / CO2 / démonte-pneus, capot AXS ouvert) avec **6 callouts numérotés (`01` à `06`)** projetés depuis la 3D.
3. **02 · La Base (`49 € TTC · 75 g`) :** repli sur `mod_base` seul + test **Freiner (STOP)** en live sur le matériau LED rouge.
4. **03 · Clignotants (`+25 €`) :** glissement latéral des ailettes chevrons ambre + télécommande guidon avec tests **◄ Gauche / Droite ►**.
5. **04 · Pochette (`+20 €`) :** clipsage de la sacoche Cordura 0,5 L sous le boîtier + bouton d'ouverture du kit intérieur.
6. **05 · AXS & GPS (`+15 € / +45 €`) :** verrouillage supérieur du dock SRAM AXS et du module GNSS 85 dB (Pack Pro **139 € TTC** au lieu de 154 €).
7. **06 · Configurer :** pastilles minimalistes pour assembler librement les modules en direct, avec prix, poids à vide/chargé, impact côte 7 % et accès à la modale Fiche technique complète.
8. **Galerie photo & Sondage V2 :** effacement doux du canvas 3D vers la photo plein cadre nocturne, le triptyque 3 colonnes et le sondage local RGPD pré-rempli.

---

## 4. Publication en ligne

Aucun déploiement en ligne (Spacefast ou autre) n'est déclenché : le prétotype reste 100 % local pour les entretiens terrain et les revues équipe.
