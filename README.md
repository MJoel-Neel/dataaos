## `README.md`

```markdown
# 🎬 Démo AOS — Animations au scroll

> Démonstration interactive et pédagogique de la bibliothèque [AOS (Animate On Scroll)](https://michalsnik.github.io/aos/) : galerie d'animations, panneau de contrôle en direct, exemple de code et documentation.

<p align="center">
  <img src="favicon.svg" alt="Logo Démo AOS" width="80" height="80">
</p>

---

## 📖 Sommaire

- [Présentation](#-présentation)
- [Aperçu](#-aperçu)
- [Fonctionnalités](#-fonctionnalités)
- [Technologies](#-technologies)
- [Structure du projet](#-structure-du-projet)
- [Installation](#-installation)
- [Utilisation](#-utilisation)
- [Personnalisation](#-personnalisation)
- [Accessibilité](#-accessibilité)
- [Documentation](#-documentation)
- [Pistes d'évolution](#-pistes-dévolution)
- [Licence](#-licence)
- [Auteur](#-auteur)

---

## 🎯 Présentation

**Démo AOS** est une page web statique qui met en scène les animations au défilement proposées par la bibliothèque **AOS**. Elle a été conçue comme un **bac à sable pédagogique** : chaque animation est présentée dans une carte, et un **panneau de contrôle** permet de rejouer les animations, de les désactiver, ou d'ajuster leur durée en temps réel.

L'objectif est double :

1. **Découvrir** AOS de manière concrète et visuelle.
2. **Servir d'exemple** réutilisable pour intégrer AOS dans un projet réel.

---

## 🖼 Aperçu

> *Ajoutez ici une capture d'écran ou un GIF de la page.*
>
> ```
> ![Aperçu de la démo](docs/apercu.png)
> ```

---

## ✨ Fonctionnalités

- **Galerie d'animations** : 16 animations AOS couvrant les familles `fade`, `flip`, `zoom` et `slide`.
- **Panneau de contrôle interactif** :
  - 🔁 **Rejouer** toutes les animations.
  - ⏸️ **Désactiver / Activer** les animations (utile pour les tests ou l'accessibilité).
  - ⏱️ **Régler la durée** des animations (400, 800 ou 1200 ms).
- **Section « Comment utiliser AOS »** avec un exemple de code coloré et le lien vers la documentation officielle.
- **Design responsive** : la grille s'adapte de 1 à 4 colonnes selon la taille de l'écran.
- **Accessibilité** : structure HTML sémantique, focus visibles, respect de `prefers-reduced-motion`.
- **SEO de base** : balises `title`, `description`, Open Graph et Twitter Card.
- **Favicon SVG temporaire** facilement remplaçable.

---

## 🛠 Technologies

| Technologie | Rôle |
|---|---|
| **HTML5** | Structure sémantique de la page |
| **CSS3** | Mise en page (CSS Grid), variables CSS, responsive, animations |
| **JavaScript (vanilla)** | Initialisation d'AOS et logique des contrôles |
| **[AOS 2.3.4](https://michalsnik.github.io/aos/)** | Bibliothèque d'animations au scroll (via CDN) |

**Aucun build, aucun framework.** L'ensemble tient dans 3 fichiers source (`index.html`, `css/style.css`, `js/main.js`).

---

## 📁 Structure du projet

```
dataaos/
├── index.html                  # Page principale
├── favicon.svg                 # Favicon temporaire (remplaçable)
├── css/
│   └── style.css               # Styles de la page
├── js/
│   └── main.js                 # Initialisation AOS + contrôles
├── docs/
│   ├── GUIDE_UTILISATION.md    # Guide d'installation et d'utilisation
│   ├── DESCRIPTION_PROJET.md   # Présentation et objectif du projet
│   └── ARCHITECTURE.md         # Organisation technique
├── .gitignore
└── README.md
```

---

## 🚀 Installation

### Méthode 1 — Ouvrir directement le fichier

Aucune installation n'est nécessaire. Clonez le dépôt puis ouvrez `index.html` dans votre navigateur.

```bash
git clone https://github.com/MJoel-Neel/dataaos.git
cd dataaos
```

Puis double-cliquez sur `index.html`, ou faites un clic droit → « Ouvrir avec » → votre navigateur.

> ⚠️ Certains navigateurs peuvent bloquer le chargement de ressources locales via `file://`. Dans ce cas, préférez la méthode 2.

### Méthode 2 — Serveur local (recommandé)

```bash
# Avec Python 3 (installé par défaut sur macOS et la plupart des distributions Linux)
python -m http.server 8000

# Ou avec Node.js
npx serve .

# Ou avec PHP
php -S localhost:8000
```

Puis ouvrez 👉 <http://localhost:8000>.

---

## 🎮 Utilisation

Une fois la page ouverte :

1. **Faites défiler** la page pour voir chaque carte s'animer à son apparition.
2. Utilisez le **panneau de contrôle** :
   - **🔁 Rejouer les animations** : remonte en haut et rejoue toutes les animations.
   - **⏸️ Désactiver les animations** : fige la page (les éléments restent visibles sans transition).
   - **Durée** : change la durée des animations pour les suivantes.
3. La section **« Comment utiliser AOS »** vous montre un exemple de code prêt à copier.

---

## 🎨 Personnalisation

### Ajouter une nouvelle animation

Ajoutez simplement une carte dans la grille (`index.html`) :

```html
<li class="card" data-aos="fade-up"><span class="card-label">fade-up</span></li>
```

La liste complète des animations disponibles se trouve dans la [documentation AOS](https://michalsnik.github.io/aos/).

### Modifier la palette de couleurs

Toutes les couleurs sont centralisées dans les variables CSS de `css/style.css` :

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

Changez ces valeurs pour adapter instantanément l'ensemble du thème.

### Modifier la configuration d'AOS

Les paramètres par défaut sont définis dans `js/main.js` :

```js
const config = {
  duration: 800,
  offset: 120,
  once: false,
  easing: 'ease-out-cubic'
};
```

### Remplacer le favicon

Remplacez le fichier `favicon.svg` par votre propre icône (SVG, PNG ou ICO), puis mettez à jour la balise `<link rel="icon">` dans `index.html` si le format change.

---

## ♿ Accessibilité

Le projet met un point d'honneur à rester accessible :

- Structure HTML sémantique (`<header>`, `<main>`, `<section>`, `<footer>`).
- Contraste de couleurs conforme aux recommandations WCAG AA.
- Focus visibles sur les éléments interactifs.
- Prise en charge de **`prefers-reduced-motion`** : les animations sont neutralisées si l'utilisateur a activé cette préférence système.
- Bouton de désactivation manuelle des animations.

---

## 📚 Documentation

Une documentation détaillée est disponible dans le dossier [`docs/`](docs/) :

- 📘 [**Guide d'utilisation**](docs/GUIDE_UTILISATION.md) — installation, lancement et prise en main.
- 📗 [**Description du projet**](docs/DESCRIPTION_PROJET.md) — présentation, objectif et public visé.
- 📙 [**Architecture**](docs/ARCHITECTURE.md) — organisation technique et flux d'exécution.

---

## 🧭 Pistes d'évolution

Le projet est volontairement minimaliste. Voici quelques directions possibles pour aller plus loin :

- 🔀 **Sélecteur d'animation** pour tester chaque effet individuellement.
- 🎨 **Thème clair / sombre** commutable.
- 🌐 **Internationalisation** (FR / EN).
- 📦 **Version locale d'AOS** pour fonctionner hors-ligne.
- 🧪 **Tests d'intégration** (Playwright, par exemple) vérifiant que les animations se déclenchent bien.
- 🚀 **Déploiement automatique** (GitHub Pages) via une GitHub Action.

---

## 📄 Licence

Projet pédagogique, libre d'utilisation et de modification.

---

## 👤 Auteur

**MJoel-Neel**

- GitHub : [@MJoel-Neel](https://github.com/MJoel-Neel)
- Dépôt : [github.com/MJoel-Neel/dataaos](https://github.com/MJoel-Neel/dataaos)

---

<p align="center">
  <sub>Fait avec ❤️ et <a href="https://michalsnik.github.io/aos/">AOS</a></sub>
</p>
```

---
