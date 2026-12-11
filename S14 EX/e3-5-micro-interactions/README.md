# e3-5 — Micro-interactions & mouvement accessible (s13)

Fichiers : [index.html](index.html), [style.css](style.css) (toute l'animation est à la fin du fichier), [js/app.js](js/app.js), [data.json](data.json). Consignes : [consigne/](consigne).

Base : l'app e3-4 (recherche, filtres, formulaire). Règles suivies : 150–300 ms, `ease-out`, uniquement `transform` et `opacity` (et la couleur des boutons).

## Les 3 micro-interactions (cahier des charges)

| # | Micro-interaction | À quoi ça sert | Où |
| --- | --- | --- | --- |
| 1 | **Hover** : la carte monte de 4 px avec une ombre plus forte, les boutons changent de couleur en 0,2 s | « je suis cliquable » | cartes, filtres, bouton Envoyer |
| 2 | **Fondu des cartes** : opacité 0 → 1 et légère montée, en petite cascade (30 ms par carte, max ~250 ms) | la liste n'apparaît pas d'un coup | après le fetch et à chaque filtrage |
| 3 | **Feedback clic** : le bouton s'enfonce (`scale(0.96)`) et le message « ✅ Merci… » apparaît en fondu | « c'est pris en compte » | filtres, envoi du formulaire |

Test « enlever le mouvement » : sans ces trois-là, on ne sait plus ce qui est cliquable et on ne voit pas quand la liste a changé. Ils sont donc utiles, pas décoratifs.

## Bonus « Pour les rapides »

- **Skeleton** : à la place de « Chargement… », 6 cartes grises qui pulsent. Le texte reste présent pour les lecteurs d'écran (`.sr-only`, `aria-busy`).
- **`prefers-reduced-motion`** : toutes les transitions et animations sont coupées si la personne a activé « Réduire les animations » (WCAG 2.3.3).

## Contre-épreuve

1. DevTools → panneau **Rendering** → *Emulate CSS media feature prefers-reduced-motion* → `reduce`.
2. Survoler une carte : elle change d'état directement, sans mouvement (vérifié : `animation-name: none`, `transition-duration: 0s`).
3. Console (F12) vide.
