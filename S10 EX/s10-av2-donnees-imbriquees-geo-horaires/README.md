# S10-AV2 — Objets imbriqués, géolocalisation & horaires

Livrable : [data/data-avance.json](data/data-avance.json) — échantillon de 8 fiches de la base e3-2 (mêmes `id`), enrichies avec deux sous-objets.

## `coordonnees`

```json
"coordonnees": { "lat": 46.4142, "lng": 6.9275 }
```

- `lat` / `lng` en degrés décimaux (WGS84), prêts pour une future carte (Leaflet, Google Maps…).
- Toutes les valeurs restent en Suisse romande : lat entre 46.1 et 47.2, lng entre 6.0 et 7.2.

## `horaires`

Un objet avec les 7 jours ; chaque jour est un **tableau de plages** :

```json
"mardi": [
  { "ouverture": "11:30", "fermeture": "14:00" },
  { "ouverture": "18:00", "fermeture": "23:00" }
],
"lundi": []
```

- Heures au format `"HH:MM"` (24 h).
- Plusieurs plages = coupure à midi (ex. Café des Artisans).
- Tableau vide `[]` = fermé ce jour-là.

## Lire ces données en JavaScript

```js
const lieu = donnees[0];
lieu.coordonnees.lat;               // 46.2104
lieu.horaires.mardi[0].ouverture;   // "08:00"
lieu.horaires.lundi.length === 0;   // true si fermé le lundi
```

## Vérification

- Syntaxe valide (`JSON.parse` sans erreur, aucun soulignement rouge dans VS Code).
- Chaque fiche a bien les 7 jours, des heures `HH:MM` et des coordonnées dans la zone romande (vérifié par script).
- Horaires et coordonnées : données de démo, à vérifier avant usage réel.
