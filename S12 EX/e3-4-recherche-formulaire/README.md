# e3-4 — Recherche instantanée & formulaires réactifs

Fichiers : [index.html](index.html), [js/app.js](js/app.js), [style.css](style.css), [data.json](data.json) (base e3-2). Consigne : [consigne/](consigne).

> Ouvrir avec **Live Server** (`http://127.0.0.1…`, pas `file://`).

## Ce qui a été ajouté à e3-3

- **Recherche en direct** : `addEventListener("input")` sur `<input type="search" id="recherche">`. Cherche dans le titre, la commune et les tags.
- **Filtres thématiques** : boutons Tout / Lac / Famille / Terrasse / Gratuit, combinables avec la recherche (`aria-pressed` pour les lecteurs d'écran).
- **`.filter()`** : `tousLesLieux` n'est jamais modifié, chaque filtrage crée une nouvelle liste.
- **Formulaire** : `submit` + `event.preventDefault()`, puis message « ✅ Merci… ».
- Les 4 états de e3-3 sont conservés (chargement, succès, vide, erreur).

## Contre-épreuve

| Test | Résultat |
| --- | --- |
| Taper 3 lettres d'un titre (`cha`) | Seules les cartes concernées restent |
| Taper `xyz999` | « Aucun lieu ne correspond à votre recherche. », console vide |
| Effacer le texte | La liste complète revient |
| Cliquer « Envoyer » (champs remplis) | Pas de rechargement, message de confirmation |
