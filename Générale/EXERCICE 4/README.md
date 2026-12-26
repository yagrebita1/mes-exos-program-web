# Exercice 4 — Liste de tâches (To-do list)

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

Apprendre à créer, insérer et retirer des nœuds du DOM, tout en comprenant la propagation des événements.

## 1. HTML

Le formulaire contient un champ texte et un bouton submit Ajouter. La liste `ul#liste` est vide au départ : les futurs li seront construits en JavaScript. Le paragraphe `#restantes` compte les tâches non terminées. Un autre paragraphe reçoit les messages d'erreur. Le bouton du bas correspond au bonus de suppression groupée.

## 2. CSS

Chaque li est une carte Flexbox. `justify-content: space-between` distribue l'espace entre le texte et le bouton Supprimer ; `box-shadow` produit l'ombre et `:hover` s'applique quand le pointeur survole la carte. `.terminee .texte-tache` barre uniquement le texte des cartes terminées. Le bouton Supprimer est rouge. Le texte de tâche est un bouton d'apparence neutre afin qu'on puisse aussi l'activer au clavier.

## 3. JavaScript

### Ajouter une tâche

Le gestionnaire submit appelle preventDefault(), lit value et applique trim() pour rejeter une chaîne vide ou composée d'espaces. Si elle est valide, il appelle ajouterTache(texte), puis vide le champ et y remet le focus.

```js
const tache = document.createElement("li");
const libelle = document.createElement("button");
// ... définition du texte et du bouton supprimer ...
tache.append(libelle, supprimer);
liste.appendChild(tache);
```

createElement fabrique un nœud qui n'est pas encore dans la page. append place plusieurs éléments enfants dans le li ; appendChild insère ensuite le li dans la liste. textContent traite le texte comme du texte normal, même s'il contient des chevrons.

### Terminer, réactiver et supprimer

Le gestionnaire click du li utilise `classList.toggle("terminee")` pour basculer l'état. Il met aussi à jour `aria-pressed` sur le bouton texte (utile aux technologies d'assistance).

Le clic sur Supprimer a normalement tendance à remonter du bouton vers son li parent : c'est la **propagation**. Avec `evenement.stopPropagation()`, on empêche ce clic de déclencher en plus le basculement du li. `tache.remove()` retire ce li de la page.

### Compter les tâches restantes

`liste.querySelectorAll("li:not(.terminee)")` sélectionne les li sans classe terminee. Leur nombre est donné par length. miseAJourRestantes() est appelée après chaque ajout, suppression ou basculement ; le compteur reste donc synchronisé.

### Bonus

Le gestionnaire submit du formulaire fonctionne aussi lorsque l'utilisateur appuie sur Entrée dans le champ. Le bouton Supprimer les tâches terminées sélectionne `li.terminee`, parcourt les résultats avec forEach() et retire chacun d'eux.

## 4. Tests à réaliser

| Action | Résultat attendu |
| --- | --- |
| Ajouter un texte vide | Avertissement, aucune carte. |
| Ajouter A puis B | Deux tâches restantes. |
| Cliquer sur A | A barrée, une tâche restante. |
| Cliquer encore sur A | Deux tâches restantes. |
| Cliquer sur Supprimer de B | Une tâche restante. |
| Terminer A puis supprimer les terminées | Liste vide et compteur à 0. |
| Appuyer sur Entrée avec une saisie valide | La tâche est ajoutée. |

**À retenir :** un objet DOM peut être créé en JS, recevoir des événements et être inséré ou supprimé. Les tâches ne sont pas sauvegardées après rechargement (le TD ne le demande pas).
