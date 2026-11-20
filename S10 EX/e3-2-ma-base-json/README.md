# e3-2 — Ma base de données JSON

Fichier produit : [data.json](data.json)

- Fiches 1 à 5 : saisies à la main (modèle de la fiche d'atelier).
- Fiches 6 à 30 : extension assistée par IA, relue entrée par entrée (lieux réels de Suisse romande, aucun doublon).
- Prix et horaires indicatifs : données de démo, à ne pas citer comme source.

## Structure d'une fiche

| Clé | Type | Exemple |
| --- | --- | --- |
| `id` | nombre entier | `1` |
| `titre` | texte | `"Les Bains des Pâquis"` |
| `commune` | texte | `"Genève"` |
| `description` | texte | `"Lieu de vie et de baignade…"` |
| `prixMoyen` | nombre (CHF) | `2.00` |
| `estOuvert` | booléen | `true` |
| `tags` | tableau de textes | `["baignade", "terrasse"]` |
| `image` | texte (chemin) | `"images/paquis.jpg"` |

## Vérification

- Aucun soulignement rouge dans VS Code.
- `JSON.parse` passe sans erreur `Unexpected token` (vérifié avec Node).
