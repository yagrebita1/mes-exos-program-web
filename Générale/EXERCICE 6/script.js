// Chaque objet contient une question, ses choix et l'indice de la bonne réponse.
const questions = [
    {
        question: "Quel langage structure une page web ?",
        choix: ["CSS", "HTML", "JavaScript"],
        bonneReponse: 1
    },
    {
        question: "Quelle propriété CSS change la couleur du texte ?",
        choix: ["color", "font-size", "background-color"],
        bonneReponse: 0
    },
    {
        question: "Quelle méthode permet d'écouter un clic en JavaScript ?",
        choix: ["createElement", "querySelector", "addEventListener"],
        bonneReponse: 2
    },
    {
        question: "Quel attribut identifie un élément HTML de manière unique ?",
        choix: ["class", "id", "href"],
        bonneReponse: 1
    },
    {
        question: "Quelle méthode ajoute ou retire une classe CSS ?",
        choix: ["classList.toggle()", "textContent", "setInterval()"],
        bonneReponse: 0
    }
];

const question = document.getElementById("question");
const reponses = document.getElementById("reponses");
const suivante = document.getElementById("suivante");
const progression = document.getElementById("progression");
const barre = document.getElementById("barre");
const numero = document.getElementById("numero");
const affichageScore = document.getElementById("score");
const retour = document.getElementById("retour");
const rejouer = document.getElementById("rejouer");
const affichageTemps = document.getElementById("temps");

let partie = [];
let indexQuestion = 0;
let score = 0;
let repondu = false;
let minuteur = null;

// Bonus : mélanger une copie des questions (algorithme de Fisher-Yates).
function melangerQuestions() {
    const copie = [...questions];
    for (let i = copie.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copie[i], copie[j]] = [copie[j], copie[i]];
    }
    return copie;
}

function miseAJourProgression(nombreTraite) {
    const pourcentage = nombreTraite / partie.length * 100;
    // Exception demandée par le TD : ajuster la largeur de la barre via JS.
    barre.style.width = pourcentage + "%";
    progression.setAttribute("aria-valuenow", nombreTraite);
}

function arreterMinuteur() {
    clearInterval(minuteur);
    minuteur = null;
}

// Bonus : 15 secondes par question, calculées depuis l'instant de départ.
function lancerMinuteur() {
    arreterMinuteur();
    const fin = performance.now() + 15000;
    affichageTemps.textContent = "Temps restant : 15 s";
    minuteur = setInterval(function () {
        const restant = Math.max(0, Math.ceil((fin - performance.now()) / 1000));
        affichageTemps.textContent = "Temps restant : " + restant + " s";
        if (restant === 0) choisirReponse(null);
    }, 100);
}

function afficherQuestion() {
    repondu = false;
    suivante.disabled = true;
    retour.textContent = "";
    reponses.replaceChildren();
    const courante = partie[indexQuestion];
    numero.textContent = "Question " + (indexQuestion + 1) + " / " + partie.length;
    question.textContent = courante.question;
    affichageScore.textContent = "Score : " + score;

    courante.choix.forEach(function (texte, indexChoix) {
        const bouton = document.createElement("button");
        bouton.type = "button";
        bouton.textContent = texte;
        bouton.addEventListener("click", function () {
            choisirReponse(indexChoix);
        });
        reponses.appendChild(bouton);
    });
    suivante.textContent = indexQuestion === partie.length - 1 ? "Voir le résultat" : "Question suivante";
    miseAJourProgression(indexQuestion);
    lancerMinuteur();
}

function choisirReponse(indexChoix) {
    if (repondu) return; // Une question ne rapporte jamais deux points.
    repondu = true;
    arreterMinuteur();
    const bonneReponse = partie[indexQuestion].bonneReponse;
    const boutons = reponses.querySelectorAll("button");

    boutons[bonneReponse].classList.add("correct");
    if (indexChoix === bonneReponse) {
        score++;
        retour.textContent = "Bonne réponse !";
    } else if (indexChoix === null) {
        retour.textContent = "Temps écoulé ! Voici la bonne réponse.";
    } else {
        boutons[indexChoix].classList.add("incorrect");
        retour.textContent = "Réponse incorrecte. La bonne réponse est en vert.";
    }

    boutons.forEach(function (bouton) {
        bouton.disabled = true;
    });
    affichageScore.textContent = "Score : " + score;
    miseAJourProgression(indexQuestion + 1);
    suivante.disabled = false;
}

function afficherResultat() {
    arreterMinuteur();
    numero.textContent = "";
    affichageTemps.textContent = "";
    question.textContent = "Quiz terminé !";
    reponses.replaceChildren();
    suivante.hidden = true;
    suivante.disabled = true;
    affichageScore.textContent = "Vous avez obtenu " + score + " / " + partie.length;
    if (score === partie.length) {
        retour.textContent = "Excellent, toutes tes réponses sont justes !";
    } else if (score >= 3) {
        retour.textContent = "Bien joué ! Continue à t'entraîner.";
    } else {
        retour.textContent = "Relis ton cours et réessaie !";
    }
    rejouer.hidden = false;
}

suivante.addEventListener("click", function () {
    if (!repondu) return;
    indexQuestion++;
    if (indexQuestion < partie.length) {
        afficherQuestion();
    } else {
        afficherResultat();
    }
});

function commencerPartie() {
    arreterMinuteur();
    partie = melangerQuestions();
    indexQuestion = 0;
    score = 0;
    rejouer.hidden = true;
    suivante.hidden = false;
    afficherQuestion();
}

rejouer.addEventListener("click", commencerPartie);
commencerPartie();
