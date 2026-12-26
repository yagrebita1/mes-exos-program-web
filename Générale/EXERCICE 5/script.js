const horloge = document.getElementById("horloge");
const date = document.getElementById("date");
const chrono = document.getElementById("chrono");

// Convertir un nombre en texte de deux caractères au minimum.
function deuxChiffres(nombre) {
    return String(nombre).padStart(2, "0");
}

function afficherHorloge() {
    const maintenant = new Date();
    horloge.textContent = [
        maintenant.getHours(),
        maintenant.getMinutes(),
        maintenant.getSeconds()
    ].map(deuxChiffres).join(":");

    // Bonus : afficher la date en français.
    date.textContent = maintenant.toLocaleDateString("fr-FR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

afficherHorloge(); // Affichage immédiat.
setInterval(afficherHorloge, 1000);

// État du chronomètre : temps accumulé en ms et identifiant du minuteur.
let tempsEcoule = 0;
let instantDepart = 0;
let minuteur = null;

function afficherChrono() {
    // Utiliser une horloge monotone pour limiter la dérive des minuteurs.
    const tempsTotal = tempsEcoule + (minuteur !== null ? performance.now() - instantDepart : 0);
    const totalSecondes = Math.floor(tempsTotal / 1000);
    const heures = Math.floor(totalSecondes / 3600);
    const minutes = Math.floor((totalSecondes % 3600) / 60);
    const secondes = totalSecondes % 60;
    chrono.textContent = [heures, minutes, secondes].map(deuxChiffres).join(":");
}

function demarrer() {
    if (minuteur !== null) return; // Interdire un deuxième intervalle.
    instantDepart = performance.now();
    minuteur = setInterval(afficherChrono, 100);
    chrono.classList.add("actif");
    afficherChrono();
}

function mettreEnPause() {
    if (minuteur !== null) {
        tempsEcoule += performance.now() - instantDepart;
        clearInterval(minuteur);
        minuteur = null;
    }
    chrono.classList.remove("actif");
    afficherChrono();
}

function reinitialiser() {
    mettreEnPause();
    tempsEcoule = 0;
    afficherChrono();
}

document.getElementById("demarrer").addEventListener("click", demarrer);
document.getElementById("pause").addEventListener("click", mettreEnPause);
document.getElementById("reset").addEventListener("click", reinitialiser);
afficherChrono();
