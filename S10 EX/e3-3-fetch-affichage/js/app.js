// e3-3 — Rendu dynamique & requêtes asynchrones avec fetch()
// index.html contient la liaison <script src="js/app.js"></script> avant </body>.
// Le script pilote les 4 états de l'interface : Chargement, Succès, Vide, Erreur.
// Pas de framework : DOM pur et asynchrone.

async function chargerLieux() {
  const conteneur = document.getElementById("liste-cartes");
  if (!conteneur) return;

  // État 1 — Chargement (Loading)
  conteneur.innerHTML = "<p class='etat-chargement'>Chargement des données en cours...</p>";

  try {
    // Test « Erreur » : remplacer temporairement par "./data-inexistant.json"
    const reponse = await fetch("./data.json");
    if (!reponse.ok) {
      throw new Error("Erreur réseau : code HTTP " + reponse.status);
    }
    const donnees = await reponse.json();

    // État 3 — Vide (Empty)
    if (!Array.isArray(donnees) || donnees.length === 0) {
      conteneur.innerHTML = "<p class='etat-vide'>Aucun lieu enregistré pour le moment.</p>";
      return;
    }

    // État 2 — Succès (Success)
    afficherLieux(donnees);
  } catch (erreur) {
    // État 4 — Erreur (Error)
    console.error("Détail technique :", erreur);
    conteneur.innerHTML = "<p class='etat-erreur'>⚠️ Impossible de charger les données. Veuillez vérifier votre connexion et rafraîchir la page.</p>";
  }
}

function afficherLieux(lieux) {
  const conteneur = document.getElementById("liste-cartes");
  if (!conteneur) return;

  conteneur.innerHTML = lieux.map(function (item) {
    const statut = item.estOuvert
      ? "<span class='badge ouvert'>Ouvert</span>"
      : "<span class='badge ferme'>Fermé</span>";
    const prix = item.prixMoyen === 0 ? "Gratuit" : item.prixMoyen.toFixed(2) + " CHF";
    return `
      <article class="carte">
        <h3>${item.titre}</h3>
        <p class="commune">${item.commune}</p>
        <p class="description">${item.description}</p>
        <div class="meta">
          <span class="prix">${prix}</span>
          ${statut}
        </div>
      </article>
    `;
  }).join("");
}

// Lancement automatique au chargement du script
chargerLieux();
