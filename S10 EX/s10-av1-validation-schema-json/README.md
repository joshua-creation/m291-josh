# S10-AV1 — Validation stricte via JSON Schema

Livrables : [data/schema.json](data/schema.json) + cette documentation. [data/data.json](data/data.json) est la base e3-2 validée par le schéma.

## Pourquoi

Dans une base de 30 à 50 fiches (en partie générée par IA), une faute de clé (`prix` au lieu de `prixMoyen`) ou un mauvais type (`"gratuit"` au lieu de `0`) fait planter l'affichage sans message clair. Le schéma bloque ces erreurs **avant** qu'elles n'arrivent dans l'app.

## Règles du schéma (draft-07)

- La racine est un **tableau** d'au moins 1 fiche.
- **Champs obligatoires** : `id`, `titre`, `commune`, `prixMoyen`.
- `id` : entier ≥ 1.
- `titre`, `commune`, `description` : texte non vide (description ≤ 200 caractères).
- `prixMoyen` : nombre **≥ 0** (0 = gratuit).
- `estOuvert` : booléen.
- `tags` : tableau d'au moins 1 mot-clé, sans doublon, en minuscules sans accent (`^[a-z0-9-]+$`).
- `image` : chemin `images/…` en `.jpg`, `.jpeg`, `.png` ou `.webp`.
- `additionalProperties: false` : toute clé inconnue (ex. `prix`) est refusée.

## Comment valider

**Dans VS Code** : `data.json` est un tableau, on ne peut donc pas y écrire de clé `"$schema"`. On associe le schéma dans les réglages du workspace (`.vscode/settings.json` à la racine du repo) :

```json
{
  "json.schemas": [
    {
      "fileMatch": ["**/s10-av1-validation-schema-json/data/data.json"],
      "url": "./S10 EX/s10-av1-validation-schema-json/data/schema.json"
    }
  ]
}
```

VS Code souligne alors en rouge chaque fiche non conforme.

**En ligne** : coller `schema.json` et `data.json` sur <https://www.jsonschemavalidator.net/>.

**En ligne de commande** (Node) :

```bash
npx ajv-cli validate -s data/schema.json -d data/data.json
```

## Contre-épreuve

| Test | Résultat |
| --- | --- |
| `data.json` tel quel (30 fiches) | ✅ valide |
| Fiche 1 : `prixMoyen` renommé en `prix` | ❌ `must have required property 'prixMoyen'` + `must NOT have additional properties` |
| Fiche 2 : `"prixMoyen": "gratuit"` | ❌ `/1/prixMoyen must be number` |
