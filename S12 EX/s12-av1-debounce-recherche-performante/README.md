# S12-AV1 — Anti-rebond (debounce) sur la recherche

Livrable : [debounce.js](debounce.js). Démo : [index.html](index.html) + [js/app.js](js/app.js) (l'app e3-4 avec le debounce branché). Consigne : [consigne/](consigne).

## Le problème

L'événement `input` se déclenche à chaque touche. Taper `lausanne` = 8 filtrages et 8 re-rendus du DOM en une seconde : ça peut saccader sur smartphone.

## La solution

```js
function debounce(action, attenteMs) {
  let minuteur = null;
  return function (...args) {
    clearTimeout(minuteur);                     // annule la frappe précédente
    minuteur = setTimeout(() => action.apply(this, args), attenteMs);
  };
}

const filtrerApresPause = debounce(appliquerFiltres, 300);
champRecherche.addEventListener("input", filtrerApresPause);
```

- `setTimeout` programme le filtre dans 300 ms.
- Si une nouvelle touche arrive avant, `clearTimeout` annule ce rendez-vous et en crée un nouveau.
- Le filtre ne tourne donc qu'**une fois**, 300 ms après la **dernière** frappe.

## Contre-épreuve

La page affiche « Frappes » et « Filtrages exécutés ».

| Test | Frappes | Filtrages |
| --- | --- | --- |
| Taper `lausanne` d'un trait | 8 | 1 (+1 au chargement) |
| Taper `la`, attendre 1 s, taper `u` | 3 | 2 (+1 au chargement) |

Les filtres thématiques (boutons) restent instantanés : un clic est une action unique, pas besoin de debounce.
