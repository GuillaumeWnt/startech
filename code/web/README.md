# Site Web & Prétotype (`code/web/`)

Ce dossier sert à créer une **page web de présentation ou de test marché (prétotype)** pour montrer votre idée à de vrais clients (notamment pour le **Devoir 2** : sonder le marché à partir d'une maquette).

---

## 1. Ce qui est déjà prêt : `prototype-landing/`

Le sous-dossier [`prototype-landing/`](prototype-landing/) contient un site web complet **sans aucune installation supplémentaire** :
- `index.html` : la structure et les textes de la page (titre, problème, 3 bénéfices, zone visuel 3D, formulaire de sondage).
- `styles.css` : la mise en page, les couleurs et les boutons.
- `app.js` : le comportement du formulaire (enregistre les réponses localement dans le navigateur et permet de les exporter en fichier `.csv`).

---

## 2. Comment voir la page web dans ton navigateur ?

### Méthode A — La plus simple dans VS Code (recommandée, sans terminal)
1. Vérifie que l'extension **Live Preview** (`ms-vscode.live-server`) est installée.
2. Fais un clic droit sur `code/web/prototype-landing/index.html` → **Show Preview**.
3. La page s'affiche directement dans un onglet VS Code et se met à jour dès que tu sauvegardes.

### Méthode B — Avec le terminal Python (`http.server`)
Lance cette commande depuis la racine du projet :

```powershell
uv run python -m http.server 8000 --bind 127.0.0.1 --directory code/web/prototype-landing
```

**Comportement normal à connaître :**
- Le terminal affiche `Serving HTTP on 127.0.0.1 port 8000 (http://127.0.0.1:8000/) ...` **et reste bloqué en attente**.
- **Ce n'est pas un bug et le programme n'a pas échoué !** Un serveur web reste volontairement actif en permanence pour répondre au navigateur.
- Pour voir le site : fais **`Ctrl + Clic`** sur `http://127.0.0.1:8000/` (ou tape cette adresse dans Chrome/Edge/Firefox).
- Quand tu as fini de tester : clique dans le terminal et appuie sur **`Ctrl + C`** pour arrêter le serveur et récupérer la main.

---

## 3. Intégrer un visuel ou un modèle 3D

- **Image simple (PNG/JPG) :** place le rendu dans `code/web/prototype-landing/assets/` puis ajoute `<img src="assets/mon-produit.png" alt="Mon produit">` dans `index.html`.
- **Modèle 3D interactif (`.glb`) :** place le fichier `.glb` exporté depuis Blender dans `assets/` et utilise la balise `<model-viewer>` ou Three.js pour permettre à l'utilisateur de faire tourner le produit à la souris.

---

## 4. Et si plus tard le site devient une vraie application complexe ? (Optionnel)

Pour une simple page vitrine ou un sondage prétotype, **tu n'as pas besoin de cette section**.

Si plus tard l'équipe décide de développer une véritable application web interactive (plusieurs écrans, tableaux de bord en temps réel, composants React/Vue/TypeScript…), il existe un outil appelé **Vite** (fourni via Node.js / `npm`).

Voici ce que font ces deux commandes (à n'utiliser **que** si vous voulez passer à un framework JS moderne) :
```powershell
cd code/web                 # 1. Se placer dans le dossier code/web
npm create vite@latest app  # 2. Demander à npm de générer un nouveau projet web moderne dans code/web/app/
```
- `npm` est le gestionnaire de paquets JavaScript (l'équivalent de `uv` pour Python).
- `create vite@latest app` lance un assistant interactif qui crée un sous-dossier `app/` prêt à coder avec rechargement instantané, sans rien casser dans `prototype-landing/`.
