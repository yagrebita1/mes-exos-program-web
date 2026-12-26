const formulaire = document.getElementById("formulaire-tache");
const champTache = document.getElementById("nouvelle-tache");
const liste = document.getElementById("liste");
const affichageRestantes = document.getElementById("restantes");
const message = document.getElementById("message");

// Compter les li qui ne possèdent pas la classe terminee.
function miseAJourRestantes() {
    const nombre = liste.querySelectorAll("li:not(.terminee)").length;
    affichageRestantes.textContent = nombre + (nombre > 1 ? " tâches restantes" : " tâche restante");
}

function ajouterTache(texte) {
    // Fabriquer les éléments en mémoire avant de les insérer.
    const tache = document.createElement("li");
    const libelle = document.createElement("button");
    const supprimer = document.createElement("button");

    libelle.type = "button";
    libelle.classList.add("texte-tache");
    libelle.textContent = texte;
    libelle.setAttribute("aria-pressed", "false");
    supprimer.type = "button";
    supprimer.textContent = "Supprimer";
    supprimer.classList.add("supprimer");

    // Cliquer sur la carte (ou sur le texte) change son état.
    tache.addEventListener("click", function () {
        const terminee = tache.classList.toggle("terminee");
        libelle.setAttribute("aria-pressed", String(terminee));
        miseAJourRestantes();
    });

    supprimer.addEventListener("click", function (evenement) {
        // Éviter que ce clic remonte au li.
        evenement.stopPropagation();
        tache.remove();
        miseAJourRestantes();
    });

    tache.append(libelle, supprimer);
    liste.appendChild(tache);
    miseAJourRestantes();
}

// Le formulaire gère le clic sur Ajouter et le bonus de la touche Entrée.
formulaire.addEventListener("submit", function (evenement) {
    evenement.preventDefault();
    const texte = champTache.value.trim();

    if (texte === "") {
        message.textContent = "Écris une tâche avant de l'ajouter.";
        return;
    }

    ajouterTache(texte);
    champTache.value = "";
    message.textContent = "";
    champTache.focus();
});

// Bonus : retirer uniquement les tâches terminées.
document.getElementById("supprimer-terminees").addEventListener("click", function () {
    liste.querySelectorAll("li.terminee").forEach(function (tache) {
        tache.remove();
    });
    miseAJourRestantes();
});
miseAJourRestantes();
