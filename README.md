# SouthTV

Interface de visionnage SouthTV avec profils, reprise locale, favoris, recherche, saisons et lecture de l’épisode suivant.

## Contenu

- 29 saisons et 337 fiches d’épisodes dans `catalog.json`.
- Les vidéos restent servies depuis `southtv.fr/southpark/`; ce dépôt ne copie pas les fichiers vidéo.
- Les profils, favoris et positions de lecture sont stockés dans le navigateur de chaque appareil.
- Site statique en HTML, CSS et JavaScript. GitHub Pages ne sert pas le wrapper PHP.

## Publication GitHub Pages

Dans **Settings → Pages**, choisis **Deploy from a branch**, puis la branche `main` et le dossier `/`. Le site sera alors disponible à l’adresse `https://giannilebg.github.io/SouthTV/`.

Les fiches du catalogue sont embarquées pour fonctionner depuis GitHub Pages. Les liens de lecture et les pages de détails continuent de pointer vers `southtv.fr`.
