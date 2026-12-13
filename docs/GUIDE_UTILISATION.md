## `docs/GUIDE_UTILISATION.md`

```markdown
# 📘 Guide d'utilisation

Ce guide explique comment installer, lancer, utiliser et personnaliser le projet **Démo AOS — Animations au scroll**.

---

## 📖 Sommaire

- [Prérequis](#-prérequis)
- [Installation](#-installation)
- [Lancement](#-lancement)
- [Prise en main](#-prise-en-main)
- [Le panneau de contrôle](#-le-panneau-de-contrôle)
- [Personnalisation](#-personnalisation)
- [Dépannage](#-dépannage)
- [Bonnes pratiques](#-bonnes-pratiques)

---

## ✅ Prérequis

### Pour consulter la démo

- Un **navigateur web récent** : Chrome, Firefox, Safari ou Edge (versions datant de moins de 2 ans).
- Une **connexion Internet**, nécessaire pour charger AOS depuis le CDN (sauf si vous passez en mode local, voir [Personnalisation](#-personnalisation)).

### Pour modifier le projet

- Un **éditeur de code** : [VS Code](https://code.visualstudio.com/), [Sublime Text](https://www.sublimetext.com/), [WebStorm](https://www.jetbrains.com/webstorm/), etc.
- **Optionnel** — un serveur local pour éviter certains blocages liés au protocole `file://` :
  - **Python 3** (souvent préinstallé sur macOS et Linux),
  - ou **Node.js** (pour `npx serve`),
  - ou **PHP** (pour `php -S`).

Aucune dépendance à installer : **pas de `npm install`, pas de build**.

---

## 📥 Installation

### Étape 1 — Récupérer le projet

**Option A — Cloner avec Git** (recommandé) :

```bash
git clone https://github.com/MJoel-Neel/dataaos.git
cd dataaos
```

**Option B — Télécharger l'archive ZIP** :

1. Ouvrez <https://github.com/MJoel-Neel/dataaos>.
2. Cliquez sur **Code** → **Download ZIP**.
3. Décompressez l'archive dans le dossier de votre choix.

### Étape 2 — Vérifier l'arborescence

Une fois installé, vous devez voir cette structure :

```
dataaos/
├── index.html
├── favicon.svg
├── css/
│   └── style.css
├── js/
│   └── main.js
├── docs/
│   ├── GUIDE_UTILISATION.md
│   ├── DESCRIPTION_PROJET.md
│   └── ARCHITECTURE.md
├── .gitignore
└── README.md
```

Si un fichier manque, reclonez le dépôt ou vérifiez votre archive ZIP.

---

## ▶️ Lancement

### Méthode 1 — Ouvrir directement dans le navigateur

1. Ouvrez le dossier `dataaos/`.
2. Double-cliquez sur **`index.html`**, ou faites un clic droit → **Ouvrir avec** → votre navigateur.

La page s'affiche immédiatement. **Cette méthode fonctionne dans la majorité des cas**, mais peut poser problème avec certains navigateurs qui restreignent les ressources locales via `file://`.

### Méthode 2 — Serveur local (recommandé)

Lancer un petit serveur local évite tous les problèmes liés au protocole `file://` et reproduit les conditions réelles d'un site en ligne.

**Avec Python 3 :**

```bash
python -m http.server 8000
```

**Avec Node.js :**

```bash
npx serve .
```

**Avec PHP :**

```bash
php -S localhost:8000
```

Puis ouvrez votre navigateur à l'adresse :

👉 <http://localhost:8000>

Pour arrêter le serveur, revenez au terminal et appuyez sur `Ctrl + C`.

---

## 🎮 Prise en main

Une fois la page ouverte, voici ce que vous voyez (de haut en bas) :

### 1. En-tête (hero)

- Le titre **« Démo AOS »**.
- Une phrase d'introduction.
- Un bouton **« Voir les animations »** qui fait défiler la page jusqu'à la galerie.

### 2. Galerie d'animations

Une grille de **16 cartes**. Chaque carte est animée avec une animation AOS différente :

| Famille | Animations |
|---|---|
| **Fade** | `fade-up`, `fade-down`, `fade-left`, `fade-right`, `fade-up-left`, `fade-up-right`, `fade-down-left`, `fade-down-right` |
| **Flip** | `flip-up`, `flip-down`, `flip-left`, `flip-right` |
| **Zoom** | `zoom-in`, `zoom-out` |
| **Slide** | `slide-up`, `slide-down` |

👉 **Faites simplement défiler la page** : chaque carte s'anime au moment où elle entre dans la zone visible de l'écran.

### 3. Section « Comment utiliser AOS »

- Un exemple de code **HTML + JS** prêt à copier, avec coloration syntaxique.
- Un lien direct vers la [documentation officielle d'AOS](https://michalsnik.github.io/aos/).

### 4. Pied de page

Un rappel et un lien vers ce guide.

---

## 🎛 Le panneau de contrôle

Situé au-dessus de la galerie, il propose trois outils.

### 🔁 Rejouer les animations

**Bouton : « Rejouer les animations »**

Remonte automatiquement en haut de la page et réinitialise toutes les cartes pour que les animations se déclenchent à nouveau.

> **Utile pour** : refaire une démonstration à un public, ou vérifier le rendu d'une animation spécifique.

### ⏸️ Désactiver / Activer les animations

**Bouton : « Désactiver les animations » → « Activer les animations »**

Bascule entre deux états :

- **Animations actives** (par défaut) : le comportement normal.
- **Animations désactivées** : les cartes sont visibles immédiatement, sans transition.

> **Utile pour** : tester le rendu final sans animation, ou rendre la page plus confortable en cas de sensibilité au mouvement.

### ⏱️ Régler la durée

**Sélecteur : « Durée »**

Trois valeurs disponibles :

| Durée | Usage |
|---|---|
| **400 ms** | Réactif, adapté aux interactions rapides |
| **800 ms** (par défaut) | Équilibré, lisible |
| **1200 ms** | Posé, dramatique |

Changer la valeur **réinitialise la galerie** et applique la nouvelle durée aux animations suivantes.

---

## 🎨 Personnalisation

### Ajouter une nouvelle animation

1. Ouvrez `index.html`.
2. Repérez la liste `<ul class="grid">`.
3. Ajoutez une carte en respectant le modèle :

```html
<li class="card" data-aos="fade-up"><span class="card-label">fade-up</span></li>
```

La liste complète des animations disponibles se trouve dans la [documentation d'AOS](https://michalsnik.github.io/aos/).

> ⚠️ Attention à bien utiliser un nom **valide** d'animation AOS (par exemple `zoom-down` n'existe pas ; utilisez `zoom-out`).

### Changer la palette de couleurs

Toutes les couleurs sont centralisées dans les variables CSS au début de `css/style.css` :

```css
:root {
  --color-bg: #0f172a;
  --color-surface: #1e293b;
  --color-text: #e2e8f0;
  --color-muted: #94a3b8;
  --color-accent: #14b8a6;
  --color-accent-dark: #0d9488;
}
```

Modifiez ces valeurs pour transformer instantanément tout le thème. Aucune autre modification n'est nécessaire.

### Modifier la configuration d'AOS

Dans `js/main.js`, ajustez l'objet `config` :

```js
const config = {
  duration: 800,       // durée en ms
  offset: 120,         // déclenchement avant/après l'apparition
  once: false,         // true = animer une seule fois
  easing: 'ease-out-cubic'
};
```

Les paramètres possibles d'AOS sont documentés [ici](https://michalsnik.github.io/aos/).

### Remplacer le favicon

Deux options :

1. **Garder le format SVG** : remplacez directement `favicon.svg` par votre propre fichier SVG.
2. **Changer de format** (PNG, ICO…) : placez votre fichier à la racine, puis modifiez dans `index.html` :

```html
<link rel="icon" type="image/png" href="favicon.png">
```

### Passer en mode local (hors-ligne)

Si vous souhaitez que la démo fonctionne sans connexion Internet :

1. Téléchargez `aos.css` et `aos.js` depuis le CDN :
   - <https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.css>
   - <https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.js>
2. Placez-les respectivement dans `css/` et `js/`.
3. Modifiez les balises dans `index.html` :

```html
<!-- Avant -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.css">
<script src="https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.js" defer></script>

<!-- Après -->
<link rel="stylesheet" href="css/aos.css">
<script src="js/aos.js" defer></script>
```

La page fonctionne alors **entièrement hors-ligne**.

---

## 🩺 Dépannage

### ❌ Les animations ne se déclenchent pas

**Cause probable** : AOS n'a pas pu être chargé (CDN inaccessible, blocage réseau).

**Solution** :
1. Ouvrez la console du navigateur (`F12` → onglet **Console**).
2. Vérifiez la présence d'un message `[dataaos] AOS n'a pas pu être chargé.`
3. Si oui, passez la démo en **mode local** (voir section précédente).

### ❌ La page s'affiche sans styles

**Cause probable** : le fichier `css/style.css` n'a pas été trouvé.

**Solution** :
1. Vérifiez que le fichier existe bien dans le dossier `css/`.
2. Vérifiez que vous l'ouvrez depuis la **racine** du projet (pas depuis l'intérieur d'un sous-dossier).

### ❌ Rien ne s'affiche (page blanche)

**Cause probable** : ouverture directe via `file://` bloquée par le navigateur.

**Solution** : lancez un serveur local (voir section [Lancement](#-lancement), méthode 2).

### ❌ Les animations se rejouent sans arrêt au défilement

**Cause** : `once: false` est configuré dans `js/main.js`.

**Solution** : passez la valeur à `true` si vous préférez qu'elles ne s'exécutent qu'une seule fois :

```js
once: true
```

### ❌ L'utilisateur ne voit aucune animation

**Cause probable** : le système d'exploitation a activé **« Réduire les animations »** (accessibilité).

**Explication** : c'est un comportement **volontaire** du projet, pour respecter les préférences d'accessibilité. Les cartes restent visibles, sans transition.

---

## 🧭 Bonnes pratiques

### Pour consulter la démo

- **Redimensionnez la fenêtre** pour observer le comportement responsive (de 1 à 4 colonnes selon la largeur).
- Testez sur **mobile** pour valider l'ergonomie tactile.
- Activez **« Réduire les animations »** dans votre système pour vérifier l'accessibilité.

### Pour modifier le projet

- **Ne modifiez pas les fichiers AOS** (CSS/JS de la bibliothèque) directement. Surchargez toujours les styles depuis `css/style.css`.
- **Centralisez les couleurs** dans les variables `:root` — évitez les valeurs codées en dur.
- **Utilisez `defer`** sur les `<script>` non critiques (déjà en place).
- **Testez sur plusieurs navigateurs** avant de pousser vos changements.
- **Validez votre HTML** avec <https://validator.w3.org/>.

### Pour publier en ligne

Le projet est un site statique : il se déploie **gratuitement** en quelques clics.

- **GitHub Pages** : dans les paramètres du dépôt → **Pages** → source = branche `main`, dossier `/ (root)`.
- **Netlify** : glissez-déposez le dossier sur <https://app.netlify.com/drop>.
- **Vercel** : importez le dépôt GitHub, aucune configuration nécessaire.

---

## 📚 Pour aller plus loin

- 📗 [Description du projet](DESCRIPTION_PROJET.md) — objectif et public visé.
- 📙 [Architecture](ARCHITECTURE.md) — organisation technique et flux d'exécution.
- 📖 [README principal](../README.md) — vue d'ensemble du dépôt.
- 🌐 [Documentation officielle d'AOS](https://michalsnik.github.io/aos/).
```