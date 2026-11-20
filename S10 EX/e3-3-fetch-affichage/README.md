# e3-3 — Rendu dynamique avec `fetch()`

Fichiers : [index.html](index.html), [js/app.js](js/app.js), [style.css](style.css), [data.json](data.json) (copie de la base e3-2).

> Ouvrir avec **Live Server** (clic droit sur `index.html` → *Open with Live Server*). L'adresse doit commencer par `http://127.0.0.1`, pas `file://`, sinon `fetch()` est bloqué.

## Les 4 états testés

| État | Comment le tester | Résultat attendu |
| --- | --- | --- |
| Succès | `fetch("./data.json")` normal | Les 30 cartes s'affichent |
| Vide | Remplacer temporairement le contenu de `data.json` par `[]` | « Aucun lieu enregistré pour le moment. » |
| Erreur | Changer le chemin en `"./data-inexistant.json"` dans `app.js` | Message d'erreur rouge, l'app ne plante pas |
| Chargement | DevTools → Network → *Slow 3G* | « Chargement des données en cours... » |

Après chaque test, remettre le fichier normal. En cas de succès, la console (F12) reste vide.
