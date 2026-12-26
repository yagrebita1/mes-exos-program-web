// La variable contient la vraie valeur ; le span sert à l'afficher.
let compteur = 0;
const valeur = document.getElementById("valeur");
const message = document.getElementById("message");
const champPas = document.getElementById("pas");
const boutonMoins = document.getElementById("btn-moins");
const boutonPlus = document.getElementById("btn-plus");

function miseAJour() {
    valeur.textContent = compteur;
    valeur.classList.remove("positif", "negatif", "nul");
    if (compteur > 0) {
        valeur.classList.add("positif");
    } else if (compteur < 0) {
        valeur.classList.add("negatif");
    } else {
        valeur.classList.add("nul");
    }
}

// Bonus : convertir la valeur du champ en nombre entier valide.
function lirePas() {
    const pas = Number(champPas.value);
    if (!Number.isInteger(pas) || pas < 1 || pas > 10) {
        message.textContent = "Choisis un pas entier entre 1 et 10.";
        return null;
    }
    return pas;
}

// Tester la prochaine valeur AVANT de changer le compteur.
function modifierCompteur(delta) {
    const nouvelleValeur = compteur + delta;
    if (nouvelleValeur < -10 || nouvelleValeur > 10) {
        message.textContent = "Le compteur doit rester entre −10 et +10.";
        return;
    }
    compteur = nouvelleValeur;
    message.textContent = "";
    miseAJour();
}

function incrementer() {
    const pas = lirePas();
    if (pas !== null) modifierCompteur(pas);
}

function decrementer() {
    const pas = lirePas();
    if (pas !== null) modifierCompteur(-pas);
}

function reinitialiser() {
    compteur = 0;
    message.textContent = "";
    miseAJour();
}

boutonPlus.addEventListener("click", incrementer);
boutonMoins.addEventListener("click", decrementer);
document.getElementById("btn-reset").addEventListener("click", reinitialiser);

// Bonus : les textes des boutons indiquent la valeur du pas.
champPas.addEventListener("input", function () {
    const pas = lirePas();
    if (pas !== null) {
        boutonPlus.textContent = "+" + pas;
        boutonMoins.textContent = "−" + pas;
        message.textContent = "";
    }
});
miseAJour();
