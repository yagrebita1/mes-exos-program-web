// 1. Récupérer les éléments à manipuler dans le DOM.
const boutonTheme = document.getElementById("btn-theme");
const page = document.body;

// 2. Synchroniser le texte du bouton avec la classe active.
function actualiserBouton() {
    const themeSombre = page.classList.contains("sombre");
    boutonTheme.textContent = themeSombre
        ? "Passer au mode clair"
        : "Passer au mode sombre";
}

// Bonus : restaurer le thème mémorisé (si le navigateur autorise le stockage).
try {
    if (localStorage.getItem("theme") === "sombre") {
        page.classList.add("sombre");
    }
} catch (erreur) {
    // Le thème fonctionne même si localStorage est indisponible.
}
actualiserBouton();

// 3. Le navigateur appelle cette fonction à chaque clic.
boutonTheme.addEventListener("click", function () {
    const themeSombre = page.classList.toggle("sombre");
    actualiserBouton();

    // Bonus : conserver le choix entre deux visites.
    try {
        localStorage.setItem("theme", themeSombre ? "sombre" : "clair");
    } catch (erreur) {
        // Le stockage est facultatif.
    }
});
