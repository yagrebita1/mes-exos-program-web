// Récupérer le formulaire et les quatre champs.
const formulaire = document.getElementById("inscription");
const nom = document.getElementById("nom");
const email = document.getElementById("email");
const motDePasse = document.getElementById("mot-de-passe");
const confirmation = document.getElementById("confirmation");
const bienvenue = document.getElementById("bienvenue");

// Cette fonction traite à la fois la couleur et le texte d'erreur.
function verifierChamp(champ, condition, texteErreur) {
    const zoneErreur = document.getElementById("erreur-" + champ.id);
    champ.classList.toggle("valide", condition);
    champ.classList.toggle("invalide", !condition);
    champ.setAttribute("aria-invalid", String(!condition));
    zoneErreur.textContent = condition ? "" : texteErreur;
    return condition;
}

formulaire.addEventListener("submit", function (evenement) {
    // Empêcher le rechargement pour effectuer notre propre validation.
    evenement.preventDefault();

    const nomValide = verifierChamp(nom, nom.value.trim().length >= 3,
        "Le nom doit contenir au moins 3 caractères.");
    const emailValide = verifierChamp(email,
        email.value.includes("@") && email.value.includes(".") && email.validity.valid,
        "Saisis une adresse email valide contenant @ et un point.");
    const motDePasseValide = verifierChamp(motDePasse,
        motDePasse.value.length >= 8 && /[0-9]/.test(motDePasse.value),
        "Au moins 8 caractères, dont un chiffre.");
    const confirmationValide = verifierChamp(confirmation,
        confirmation.value !== "" && confirmation.value === motDePasse.value,
        "Les mots de passe doivent être identiques.");

    // Tous les champs doivent être corrects pour continuer.
    if (nomValide && emailValide && motDePasseValide && confirmationValide) {
        bienvenue.textContent = "Bienvenue, " + nom.value.trim() + " !";
        formulaire.remove();
    }
});

// Bonus : afficher / masquer les deux mots de passe.
const boutonAffichage = document.getElementById("afficher-mot-de-passe");
boutonAffichage.addEventListener("click", function () {
    const afficher = motDePasse.type === "password";
    motDePasse.type = afficher ? "text" : "password";
    confirmation.type = motDePasse.type;
    boutonAffichage.textContent = afficher
        ? "Masquer les mots de passe"
        : "Afficher les mots de passe";
});
