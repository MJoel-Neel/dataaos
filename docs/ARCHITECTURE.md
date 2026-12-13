# Architecture

## Vue d'ensemble

Le projet est une page statique unique, sans build ni framework. L'organisation se veut simple et lisible.


dataaos/
├── index.html # Page principale
├── favicon.svg # Favicon temporaire
├── css/
│ └── style.css # Styles de la page
├── js/
│ └── main.js # Initialisation AOS + contrôles
├── docs/
│ ├── GUIDE_UTILISATION.md
│ ├── DESCRIPTION_PROJET.md
│ └── ARCHITECTURE.md
├── .gitignore
└── README.md




## Technologies

- **HTML** : structure sémantique (`<header>`, `<main>`, `<section>`, `<footer>`, `<ul>`).
- **CSS** : variables CSS pour la palette, CSS Grid pour la galerie, media queries pour le responsive, prise en charge de `prefers-reduced-motion`.
- **JavaScript** : `main.js` chargé en `defer`, initialise AOS et câble les contrôles (rejouer, désactiver, durée).

## Bibliothèque externe

**AOS 2.3.4** est chargée via CDN (CSS + JS). Elle gère les animations au scroll à partir des attributs `data-aos` présents sur les cartes.

## Flux d'exécution

1. Le navigateur charge `index.html` et les feuilles de styles.
2. `aos.js` (defer) puis `main.js` (defer) s'exécutent dans l'ordre.
3. `main.js` initialise AOS puis attache les écouteurs des boutons et du sélecteur.
4. Au scroll, AOS ajoute la classe `aos-animate` aux éléments visibles, déclenchant la transition CSS.

## Points d'extension

- Remplacer `favicon.svg` par le favicon définitif.
- Ajouter de nouvelles cartes en insérant un `<li class="card" data-aos="...">` dans la grille.
- Adapter la palette en modifiant les variables CSS dans `:root`.