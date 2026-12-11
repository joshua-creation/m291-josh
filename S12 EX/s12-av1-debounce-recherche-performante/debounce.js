// S12-AV1 — Anti-rebond (debounce)
//
// debounce(action, attenteMs) renvoie une NOUVELLE fonction.
// Chaque appel relance un minuteur : clearTimeout annule le précédent,
// setTimeout en démarre un nouveau. L'action ne s'exécute donc qu'une fois,
// attenteMs millisecondes après le DERNIER appel.
//
// Exemple : l'utilisateur tape "lausanne" (8 lettres) en 1 seconde.
//   Sans debounce : le filtre tourne 8 fois.
//   Avec debounce(…, 300) : le filtre tourne 1 fois, 300 ms après le "e".

function debounce(action, attenteMs) {
  let minuteur = null;

  return function (...args) {
    clearTimeout(minuteur);            // on oublie la frappe précédente
    minuteur = setTimeout(() => {
      action.apply(this, args);        // on exécute avec les derniers arguments
    }, attenteMs);
  };
}
