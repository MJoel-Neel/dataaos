# 📗 Description du projet

Ce document présente le projet **Démo AOS — Animations au scroll** : son objectif, son public, son périmètre fonctionnel et ses contraintes.

---

## 📖 Sommaire

- [Résumé exécutif](#-résumé-exécutif)
- [Contexte et motivation](#-contexte-et-motivation)
- [Objectifs](#-objectifs)
- [Public visé](#-public-visé)
- [Périmètre fonctionnel](#-périmètre-fonctionnel)
- [Hors périmètre](#-hors-périmètre)
- [Contraintes techniques](#-contraintes-techniques)
- [Indicateurs de réussite](#-indicateurs-de-réussite)
- [Pistes d'évolution](#-pistes-dévolution)

---

## 🧭 Résumé exécutif

**Démo AOS** est une page web statique qui démontre, de manière interactive et pédagogique, les animations au défilement proposées par la bibliothèque [AOS (Animate On Scroll)](https://michalsnik.github.io/aos/).

Elle combine :

- une **galerie visuelle** de 16 animations couvrant les familles `fade`, `flip`, `zoom` et `slide` ;
- un **panneau de contrôle** permettant de rejouer, désactiver ou ajuster la durée des animations ;
- une **section pédagogique** avec un exemple de code prêt à réutiliser.

Le projet est **volontairement minimaliste** : aucune dépendance, aucun build, aucun framework. Trois fichiers source (`index.html`, `css/style.css`, `js/main.js`) suffisent.

---

## 💡 Contexte et motivation

### Le point de départ

Le dépôt d'origine contenait une **page de test incomplète** pour la bibliothèque AOS : des `<div>` vides avec des attributs `data-aos`, mais **aucun script AOS chargé**. La page ne produisait donc **aucune animation** — elle ne remplissait pas sa promesse.

### La motivation

Transformer cette ébauche en **démonstration réelle et professionnelle**, qui :

1. **fonctionne** : les animations se déclenchent vraiment au scroll ;
2. **démontre** : chaque animation est identifiable par son nom ;
3. **explique** : un exemple de code montre comment reproduire l'effet ;
4. **se teste** : un panneau de contrôle permet d'expérimenter ;
5. **respecte les bonnes pratiques** : sémantique, accessibilité, responsive, SEO.

L'ambition n'est pas de construire une application complexe, mais de livrer un **exemple propre, moderne et réutilisable**.

---

## 🎯 Objectifs

### Objectif principal

Offrir une **démonstration fonctionnelle, pédagogique et professionnelle** de la bibliothèque AOS.

### Objectifs secondaires

| # | Objectif | Indicateur concret |
|---|---|---|
| **O1** | Corriger le bug de base (AOS non chargé) | Les 16 cartes s'animent au scroll |
| **O2** | Rendre la démo lisible et compréhensible | Chaque carte affiche le nom de l'animation |
| **O3** | Permettre l'expérimentation | 3 contrôles fonctionnels (rejouer, désactiver, durée) |
| **O4** | Illustrer l'utilisation d'AOS | Exemple de code coloré + lien vers la doc officielle |
| **O5** | Adopter un design responsive | Grille fluide de 1 à 4 colonnes |
| **O6** | Respecter l'accessibilité | `prefers-reduced-motion`, focus visibles, structure sémantique |
| **O7** | Poser les bases du SEO | `title`, `description`, Open Graph, Twitter Card |
| **O8** | Documenter le projet | README + dossier `docs/` complet |

---

## 👥 Public visé

### Publics principaux

**1. Développeurs débutants ou curieux**

- Veulent découvrir AOS sans lire toute la documentation.
- Ont besoin d'un **exemple concret** qu'ils peuvent copier.
- Apprécient une démo **interactive** qui répond immédiatement à leurs essais.

**2. Étudiants en développement web**

- Peuvent analyser la structure HTML/CSS/JS d'un projet propre et bien organisé.
- Peuvent s'en servir comme **base de travail** pour un TP ou un mini-projet.

**3. Développeurs intermédiaires**

- Cherchent une **référence rapide** des animations disponibles.
- Peuvent réutiliser le code du panneau de contrôle.

### Publics secondaires

- **Enseignants / formateurs** à la recherche d'un support de cours simple.
- **Designers** qui veulent tester rapidement des animations sans écrire de code.

### Profil technique supposé

- Connaît les bases du **HTML** et du **CSS**.
- A déjà entendu parler du **JavaScript** (pas nécessaire de maîtriser).
- **Aucune connaissance préalable d'AOS** n'est requise.

---

## 📦 Périmètre fonctionnel

### Ce que le projet fait

#### 1. Galerie d'animations

- Affiche **16 cartes**, chacune illustrant une animation AOS différente.
- Chaque carte affiche le **nom de son animation** (`fade-up`, `flip-left`, etc.).
- Les animations se déclenchent **au défilement**, quand la carte devient visible.

#### 2. Panneau de contrôle

| Contrôle | Comportement |
|---|---|
| **🔁 Rejouer** | Remonte en haut et réinitialise toutes les animations |
| **⏸️ Désactiver / Activer** | Fige ou réactive les animations (bascule d'état) |
| **⏱️ Durée** | Change la durée (400 / 800 / 1200 ms) et réinitialise la galerie |

#### 3. Section pédagogique

- Explique **en une phrase** ce qu'est AOS et comment l'utiliser.
- Affiche un **exemple de code** (HTML + JS) avec coloration syntaxique.
- Renvoie vers la **documentation officielle**.

#### 4. Finitions

- Design responsive (mobile → desktop).
- Accessibilité (structure sémantique, focus, `prefers-reduced-motion`).
- SEO de base (title, description, Open Graph, Twitter Card).
- Favicon SVG remplaçable.

---

## 🚫 Hors périmètre

Pour rester proportionné, le projet **ne cherche PAS à** :

- Devenir un **site vitrine** d'AOS (il existe déjà la doc officielle).
- Implémenter **toutes** les options d'AOS (seules les plus courantes sont montrées).
- Fonctionner comme **bibliothèque** ou package npm.
- Offrir un **éditeur de configuration** avancé.
- Gérer un **back-office**, une **base de données** ou une **authentification**.
- Supporter **plusieurs langues** (le projet est en français uniquement).
- Afficher des **statistiques d'utilisation** ou du tracking.

Ces fonctionnalités pourraient être envisagées comme **évolutions futures**, mais ne relèvent pas du périmètre actuel.

---

## ⚙️ Contraintes techniques

### Choix technologiques

| Contrainte | Décision |
|---|---|
| **Simplicité** | HTML + CSS + JS vanilla. Pas de framework, pas de build. |
| **Dépendance unique** | AOS 2.3.4 via CDN. |
| **Portabilité** | Fonctionne sur tout serveur statique (GitHub Pages, Netlify, etc.). |
| **Poids** | Page totale < 15 Ko (hors AOS). |

### Contraintes de qualité

- **Aucune dépendance inutile** : chaque ligne de code doit avoir une raison d'être.
- **CSS centralisé** : variables `:root`, pas de valeurs codées en dur.
- **JS en `defer`** : aucune interaction bloquante.
- **HTML sémantique** : `<header>`, `<main>`, `<section>`, `<footer>`.

### Contraintes d'accessibilité

- Structure lisible par un lecteur d'écran.
- Contraste conforme WCAG AA.
- Focus visibles sur tous les éléments interactifs.
- Respect de `prefers-reduced-motion`.

### Contraintes de compatibilité

- Navigateurs modernes (Chrome, Firefox, Safari, Edge — < 2 ans).
- **Pas de support d'Internet Explorer** (volontairement abandonné).
- Fonctionne en **mobile** et **desktop**.

---

## 📊 Indicateurs de réussite

Le projet est considéré comme **réussi** si :

| # | Indicateur | Vérification |
|---|---|---|
| **1** | Les 16 animations se déclenchent au scroll | Test manuel |
| **2** | Le panneau de contrôle fonctionne dans les 3 modes | Test manuel |
| **3** | La page est responsive de 320 px à 1920 px | Test DevTools |
| **4** | Le HTML valide sans erreur | <https://validator.w3.org/> |
| **5** | Score Lighthouse ≥ 90 (Performance, A11y, Best Practices, SEO) | Lighthouse |
| **6** | Les animations sont neutralisées avec `prefers-reduced-motion` | Test DevTools |
| **7** | La documentation est complète (README + 3 docs) | Inspection manuelle |
| **8** | Aucune erreur dans la console | Test manuel |

---

## 🧭 Pistes d'évolution

Le projet est stable mais peut être enrichi. Voici des évolutions **pertinentes** (proportionnées à sa taille) :

### Évolutions fonctionnelles

- 🔀 **Sélecteur d'animation** : tester une animation spécifique via un menu déroulant.
- 🎨 **Thème clair / sombre** commutable, persisté en `localStorage`.
- 🌐 **Internationalisation** (FR / EN) via un simple switch.
- 📋 **Bouton « Copier le code »** sur l'exemple de code.

### Évolutions techniques

- 📦 **Version locale d'AOS** pour un fonctionnement hors-ligne complet.
- 🧪 **Tests automatisés** (Playwright) vérifiant que les animations se déclenchent.
- 🚀 **GitHub Action** pour un déploiement automatique sur GitHub Pages.
- 🔍 **Lighthouse CI** pour surveiller la qualité à chaque commit.

### Évolutions de contenu

- 📸 **Captures d'écran / GIF** dans le README pour illustrer visuellement.
- 📝 **Section FAQ** répondant aux questions fréquentes sur AOS.
- 📚 **Exemples supplémentaires** (utilisation avec React, Vue, etc.).

### Ce qui ne sera probablement pas ajouté

Pour rester fidèle à sa philosophie minimaliste :

- ❌ Framework front (React, Vue…).
- ❌ Back-end.
- ❌ Base de données.
- ❌ Authentification.

---

## 📌 Résumé

**Démo AOS** est un projet **volontairement modeste** mais **soigné** : il corrige une ébauche cassée, la transforme en démonstration interactive, et pose les bases d'un projet **moderne, accessible et maintenable**. Il illustre qu'on peut livrer un résultat professionnel sans complexité inutile.

---

## 📚 Voir aussi

- 📘 [Guide d'utilisation](GUIDE_UTILISATION.md) — installation, lancement, prise en main.
- 📙 [Architecture](ARCHITECTURE.md) — organisation technique du projet.
- 📖 [README principal](../README.md) — vue d'ensemble du dépôt.