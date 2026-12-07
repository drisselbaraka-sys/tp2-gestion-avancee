// Recherche d'un apprenant par son nom
function ajouterapprenant() {
  const champ = document.getElementById("nom");
  const nom = champ.value.trim();

    if (nom.length < 2) {
    alert("Le nom doit contenir au moins deux caractères.");
    return;
    }

  if (nom === "") {
    alert("Veuillez saisir un nom.");
    return;
  }

  const element = document.createElement("li");
  element.textContent = nom;

  // --- AJOUT PARTIE 2 : Création du bouton Supprimer ---
  const bouton = document.createElement("button");
  bouton.textContent = "Supprimer";
  bouton.onclick = function () {
    supprimerapprenant(bouton);
  };
  element.appendChild(bouton);
  // -----------------------------------------------------

  document.getElementById("liste").appendChild(element);
  champ.value = "";
}

// --- AJOUT PARTIE 2 : Nouvelle fonction de suppression ---
function supprimerapprenant(bouton) {
  bouton.parentElement.remove();
}
// ---------------------------------------------------------