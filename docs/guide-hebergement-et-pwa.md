# Guide Pratique : Hébergement Gratuit (Étudiant) & PWA pour `SIGNAL R1`

Le site dans [`code/web/prototype-landing/`](../code/web/prototype-landing/) est **100 % statique** (HTML, CSS, JS, modèles `.glb` et photos `.webp`, ~1,5 Mo au total, sans serveur backend). Il peut donc être hébergé **gratuitement** avec HTTPS automatique.

---

## 1. Comparatif des solutions les plus simples et gratuites

| Solution | Mise en ligne | Coût & bonus étudiant | Points forts / Limites |
| :--- | :--- | :--- | :--- |
| **1. GitHub Pages** *(recommandé si dépôt sur GitHub)* | Automatique à chaque `git push` via un workflow GitHub Actions publiant uniquement `code/web/prototype-landing/` | **Gratuit** + avec le **GitHub Student Developer Pack** (`@henallux.be`), **GitHub Pages fonctionne même sur un dépôt privé** + **1 nom de domaine offert 1 an** (`.me` / `.tech`) | Zéro nouveau compte, URL stable, HTTPS auto, seul le dossier du site est publié (vos fichiers `projet/` et `livrables/` restent privés). |
| **2. Cloudflare Pages** | Glisser-déposer du dossier `prototype-landing/` (30 s) ou lié à GitHub | **Gratuit** (bande passante illimitée) | Ultra-rapide mondialement, idéal pour déployer un dossier en 30 secondes et obtenir une URL `https://...pages.dev` partageable par QR code. |
| **3. Netlify Drop** | Glisser-déposer sur `app.netlify.com/drop` (30 s) | **Gratuit** (plan Starter) | Le plus immédiat pour un premier test ponctuel sans même toucher à Git. |
| **4. Vercel** | Connecté à GitHub (Root Directory = `code/web/prototype-landing`) | **Gratuit** (plan Hobby) | Déploiement continu en 20 s. |

### Activation du workflow GitHub Pages déjà prêt dans ce dépôt
Le workflow [`.github/workflows/deploy-pages.yml`](../.github/workflows/deploy-pages.yml) est configuré pour publier **uniquement** `code/web/prototype-landing/` (vos dossiers `projet/`, `ressources/` et `livrables/` ne sont jamais inclus dans le site publié) :

1. **Commiter et pousser** le workflow + le dossier `code/web/prototype-landing/` sur `main` (`git push origin main`).
2. Sur GitHub, ouvrir **`GuillaumeWnt/startech` → Settings → Pages**.
   - *Important (dépôt privé) :* GitHub Pages sur un dépôt **privé** nécessite **GitHub Pro**, inclus gratuitement avec le **[GitHub Student Developer Pack](https://education.github.com/pack)** (adresse `@henallux.be`). Sans GitHub Pro, GitHub demandera soit d'activer le Student Pack, soit de passer par Cloudflare Pages (qui supporte gratuitement les dépôts privés).
3. Dans **Build and deployment → Source**, sélectionner **`GitHub Actions`** (et non *Deploy from a branch*).
4. Dans l'onglet **Actions**, cliquer sur **`Déployer le site Signal R1 sur GitHub Pages`** → **Run workflow** pour lancer le premier déploiement immédiatement (les suivants se feront automatiquement dès que `code/web/prototype-landing/` change sur `main`).
5. Le site sera accessible à l'adresse : `https://guillaumewnt.github.io/startech/` (ou votre futur nom de domaine étudiant gratuit).

### Bonus étudiant à activer (gratuit avec adresse HENALLUX)
Le **[GitHub Student Developer Pack](https://education.github.com/pack)** donne accès gratuitement à :
- **GitHub Pro** : permet de garder le dépôt `startech` **privé** tout en publiant publiquement le site sur GitHub Pages ;
- **Un nom de domaine gratuit pendant 1 an** (Namecheap `.me`, `.TECH`, etc.) à pointer vers GitHub Pages ou Cloudflare Pages pour un rendu « vraie startup » devant le jury.

### Point d'attention sur le Sondage V2 en ligne
- **En entretien face à face (sur ton PC/téléphone) :** le stockage local actuel (`localStorage` + export `.local.csv`) fonctionne déjà très bien.
- **Si tu partages le lien public à distance :** les réponses `localStorage` resteraient sur le navigateur du visiteur ; il faudra alors brancher un collecteur gratuit (ex. **Formspree**, **Web3Forms** ou un lien **Microsoft Forms**) en quelques lignes dans `app.js`.

---

## 2. Application PWA (*Progressive Web App*) : téléphone uniquement ou aussi PC ?

**Non, une PWA n'est pas réservée aux téléphones.** Elle fonctionne sur **PC et mobile** :

| Plateforme | Ce que la PWA apporte |
| :--- | :--- |
| **PC (Windows / macOS / Linux — Chrome & Edge)** | Bouton *Installer* dans la barre d'adresse → s'ouvre comme une **application native autonome** (sans barre d'URL ni onglets), avec icône dans le menu Démarrer / barre des tâches. Idéal pour la **démo devant le jury** ! |
| **Android (Chrome)** | Installation native sur l'écran d'accueil en plein écran. |
| **iPhone / iPad (Safari)** | Ajout sur l'écran d'accueil (*Partager → Sur l'écran d'accueil*) en plein écran. |
| **Mode hors-ligne (tous supports)** | Grâce à un **Service Worker**, le modèle `.glb` (`491 Ko`), les photos `.webp` et le code peuvent être mis en cache local → **zéro risque de coupure Wi-Fi le jour de la finale** *(nécessite de copier aussi Three.js + le décodeur Draco en local dans `assets/vendor/` pour un 100 % hors-ligne)*. |

### Ce qui manque actuellement pour activer la PWA
Le site actuel est déjà responsive (PC + mobile), mais pas encore une PWA installable. Pour l'activer plus tard, il suffira d'ajouter :
1. Un fichier `manifest.webmanifest` + icônes d'application (`192×192` et `512×512`) ;
2. Un Service Worker (`sw.js`) enregistrant les assets en cache ;
3. Un hébergement **HTTPS** (fourni d'office par GitHub Pages / Cloudflare Pages / Netlify) ;
4. *(Pour le 100 % hors-ligne)* Copier Three.js et le décodeur Draco en local au lieu du CDN `jsdelivr`.
