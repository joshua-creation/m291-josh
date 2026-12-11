// e3-5 — Micro-interactions & mouvement accessible
// Base : e3-4. Le mouvement est dans style.css ; ici, deux changements :
//  - l'état Chargement affiche un skeleton (cartes grises qui pulsent) au lieu du texte ;
//  - chaque carte reçoit un petit délai (--i) pour un fondu en cascade.

// La collection complète reste en mémoire : on ne la modifie jamais,
// .filter() renvoie toujours une nouvelle liste.
let tousLesLieux = [];
let tagActif = "tout";

const conteneur = document.getElementById("liste-cartes");
const champRecherche = document.getElementById("recherche");
const compteur = document.getElementById("compteur");
const boutonsFiltre = document.querySelectorAll(".filtre");

// ---------- 1. Chargement des données (4 états de e3-3) ----------
async function chargerLieux() {
  // État Chargement : skeleton (6 cartes grises) + texte pour les lecteurs d'écran
  conteneur.setAttribute("aria-busy", "true");
  conteneur.innerHTML = "<p class='sr-only'>Chargement des données en cours...</p>" +
    "<div class='carte squelette' aria-hidden='true'></div>".repeat(6);

  try {
    const reponse = await fetch("./data.json");
    if (!reponse.ok) {
      throw new Error("Erreur réseau : code HTTP " + reponse.status);
    }
    const donnees = await reponse.json();

    conteneur.setAttribute("aria-busy", "false");

    // État Vide (base vide)
    if (!Array.isArray(donnees) || donnees.length === 0) {
      conteneur.innerHTML = "<p class='etat-vide'>Aucun lieu enregistré pour le moment.</p>";
      return;
    }

    // État Succès
    tousLesLieux = donnees;
    appliquerFiltres();
  } catch (erreur) {
    // État Erreur
    conteneur.setAttribute("aria-busy", "false");
    console.error("Détail technique :", erreur);
    conteneur.innerHTML = "<p class='etat-erreur'>⚠️ Impossible de charger les données. Veuillez vérifier votre connexion et rafraîchir la page.</p>";
  }
}

// ---------- 2. Affichage ----------
function afficherLieux(liste) {
  compteur.textContent = liste.length + (liste.length > 1 ? " lieux affichés" : " lieu affiché");

  if (liste.length === 0) {
    conteneur.innerHTML = "<p class='etat-vide'>Aucun lieu ne correspond à votre recherche.</p>";
    return;
  }

  conteneur.innerHTML = liste.map(function (item, index) {
    const statut = item.estOuvert
      ? "<span class='badge ouvert'>Ouvert</span>"
      : "<span class='badge ferme'>Fermé</span>";
    const prix = item.prixMoyen === 0 ? "Gratuit" : item.prixMoyen.toFixed(2) + " CHF";
    return `
      <article class="carte" style="--i: ${Math.min(index, 8)}">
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

// ---------- 3. Filtrage : mot-clé + thème ----------
function correspondAuMotCle(lieu, motCle) {
  // .includes("") renvoie true : champ vide = toute la liste revient
  return lieu.titre.toLowerCase().includes(motCle) ||
    lieu.commune.toLowerCase().includes(motCle) ||
    lieu.tags.some(function (tag) { return tag.includes(motCle); });
}

function correspondAuTheme(lieu) {
  if (tagActif === "tout") return true;
  if (tagActif === "gratuit") return lieu.prixMoyen === 0;
  return lieu.tags.includes(tagActif);
}

function appliquerFiltres() {
  const motCle = champRecherche.value.toLowerCase().trim();
  const resultats = tousLesLieux.filter(function (lieu) {
    return correspondAuMotCle(lieu, motCle) && correspondAuTheme(lieu);
  });
  afficherLieux(resultats);
}

// Recherche en direct : à chaque lettre tapée
champRecherche.addEventListener("input", appliquerFiltres);

// Boutons de filtre thématiques
boutonsFiltre.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    tagActif = bouton.dataset.tag;
    boutonsFiltre.forEach(function (b) {
      const estActif = b === bouton;
      b.classList.toggle("actif", estActif);
      b.setAttribute("aria-pressed", estActif ? "true" : "false");
    });
    appliquerFiltres();
  });
});

// ---------- 4. Formulaire de contact ----------
const formulaire = document.getElementById("form-contact");
formulaire.addEventListener("submit", function (event) {
  event.preventDefault(); // pas de rechargement de la page

  const nom = document.getElementById("champ-nom").value.trim();
  const message = document.getElementById("champ-message").value.trim();

  if (nom.length === 0 || message.length === 0) {
    return; // champs "required" : le navigateur prévient déjà
  }

  // Feedback clic : le message réapparaît avec son animation à chaque envoi
  const confirmation = document.getElementById("confirmation");
  confirmation.hidden = true;
  void confirmation.offsetWidth; // relance l'animation
  confirmation.hidden = false;
  formulaire.reset();
});

chargerLieux();
