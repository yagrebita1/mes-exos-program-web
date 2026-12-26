# Exercice 6 — Quiz interactif

[Retour aux exercices](../README.md)

## Comment lancer la correction ?

Ouvre `index.html` dans ton navigateur (ou utilise Live Server dans VS Code). Aucun framework ni installation n'est nécessaire. Les quatre fichiers doivent rester dans le même dossier.

| Fichier | Rôle |
| --- | --- |
| [index.html](index.html) | Structure et contenu de la page. |
| [style.css](style.css) | Mise en forme et états visuels. |
| [script.js](script.js) | Logique et interactions. |
| README.md | Explication de la correction. |

Le navigateur lit le HTML et construit le DOM (la représentation des éléments de la page). `<link>` charge le CSS ; `<script src="script.js" defer>` charge le JavaScript puis l'exécute lorsque le HTML est analysé.

## Objectif

Combiner tableaux, objets, fonctions, DOM, événements, conditions et états visuels pour construire un mini-projet complet.

## 1. HTML et CSS

La carte contient le titre, une barre de progression, le numéro de la question, le temps restant (bonus), un h2 question, une div réponses, les messages, les boutons Question suivante et Rejouer, et le score. La zone réponses est vide dans le HTML : JavaScript créera les boutons. Le bouton Suivante est désactivé au départ et Rejouer est masqué avec hidden.

Le CSS centre la carte, définit son ombre et ses coins arrondis. Les boutons de réponse occupent toute la largeur. `.correct` colore la réponse correcte en vert ; `.incorrect` colore le mauvais choix en rouge. La barre possède un fond et une partie intérieure #barre dont la largeur est actualisée par JS, comme le demande explicitement le sujet.

## 2. Les données

Le tableau questions contient cinq objets. Exemple :

```js
{
    question: "Quel langage structure une page web ?",
    choix: ["CSS", "HTML", "JavaScript"],
    bonneReponse: 1
}
```

Un objet rassemble des propriétés nommées. Le tableau choix stocke plusieurs chaînes. JavaScript compte les indices à partir de 0 : CSS = 0, HTML = 1, JavaScript = 2. bonneReponse vaut 1 car HTML est correct.

## 3. L'état du quiz

| Variable | Signification |
| --- | --- |
| partie | Copie éventuellement mélangée des questions. |
| indexQuestion | Indice de la question actuellement affichée (0 à 4). |
| score | Nombre de bonnes réponses. |
| repondu | Booléen empêchant de répondre plusieurs fois. |
| minuteur | Identifiant de l'intervalle du bonus. |

## 4. Les fonctions pas à pas

**commencerPartie()** arrête un éventuel ancien minuteur, remet score et indexQuestion à zéro, masque Rejouer et appelle afficherQuestion().

**afficherQuestion()** récupère `partie[indexQuestion]`, réinitialise l'état de réponse et efface les anciens boutons avec replaceChildren(). forEach parcourt les choix ; createElement("button") crée chaque bouton, textContent indique son texte et addEventListener conserve son indice dans la fonction appelée au clic. appendChild insère ce bouton dans la zone réponses. La fonction lance aussi le minuteur et bloque Suivante jusqu'à la réponse.

**choisirReponse(indexChoix)** vérifie d'abord repondu. Ensuite :
1. Marque la question comme traitée et stoppe le minuteur.
2. Compare l'indice choisi à bonneReponse avec ===.
3. Colore toujours la réponse correcte en vert ; si un mauvais choix a été cliqué, il devient rouge.
4. Ajoute un point seulement si le choix est correct.
5. Désactive tous les boutons de réponse (disabled), actualise le score et autorise Suivante.

**miseAJourProgression(nombreTraite)** divise le nombre de questions traitées par le total, puis le multiplie par 100. Après la 2e réponse, 2 / 5 × 100 = 40 %. `barre.style.width = pourcentage + "%"` agrandit la barre ; c'est l'exception de style dynamique explicitement demandée pour cet exercice.

**Suivante** incrémente indexQuestion. S'il reste des questions, afficherQuestion() affiche la suivante. Sinon afficherResultat() montre la note sur 5, un message adapté, et le bouton Rejouer. Le dernier bouton indique Voir le résultat.

### Bonus : ordre aléatoire et compte à rebours

melangerQuestions() réalise une copie avec [...questions] puis utilise Fisher-Yates : pour chaque indice i en partant de la fin, on tire un indice j entre 0 et i, et on échange les deux éléments. Chaque question apparaît exactement une fois par partie.

lancerMinuteur() fixe une échéance à 15 secondes. Un setInterval actualise le temps restant ; Math.ceil arrondit à la seconde supérieure et Math.max évite une valeur négative. À zéro, choisirReponse(null) révèle la bonne réponse sans attribuer de point. L'utilisateur peut ensuite passer à la suivante. arreterMinuteur() annule l'ancien intervalle après toute réponse, avant une nouvelle question ou à la fin.

## 5. Tests à réaliser

- Vérifier que 5 questions sont proposées, sans répétition, et que Suivante est initialement désactivée.
- Donner une bonne réponse : vert, score +1, réponses désactivées.
- Donner une mauvaise réponse : choix rouge, bonne réponse verte, score inchangé.
- Attendre 15 secondes : bonne réponse révélée, aucun point ajouté, Suivante activée.
- Après chaque question traitée, la barre avance de 20 %. Après la cinquième, elle est à 100 %.
- Cliquer Voir le résultat : note sur 5 et message adapté ; cliquer Rejouer : score et progression à 0, une nouvelle partie commence.

**À retenir :** un tableau d'objets représente les données, et des fonctions séparées contrôlent l'affichage, les réponses, le score et le changement de question.
