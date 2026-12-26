# Exercice 1 — Interrupteur de thème clair / sombre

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

Apprendre à sélectionner un élément du DOM, écouter un clic et changer une classe CSS sans modifier directement les couleurs en JavaScript.

## 1. HTML : préparer les éléments

- `h1` est le titre principal et `p` contient le texte.
- `button` est un bouton cliquable. Son identifiant unique `btn-theme` permet de le retrouver dans le DOM.
- `type="button"` signifie que ce bouton déclenche une action, pas la soumission d'un formulaire.

## 2. CSS : définir les deux apparences

Le style de `body` est clair au départ. Le sélecteur `body.sombre` cible uniquement un body qui porte la classe sombre (sans espace entre body et .sombre). Il remplace les couleurs du thème clair. La transition de 0,4 seconde anime les propriétés `background-color` et `color`. Le bouton a des marges internes, des coins arrondis et un curseur en forme de main grâce à `padding`, `border-radius` et `cursor`.

## 3. JavaScript : comprendre la logique

1. `const boutonTheme = document.getElementById("btn-theme")` conserve une référence vers le bouton, et `document.body` représente la page.
2. `addEventListener("click", ...)` enregistre une fonction à exécuter lors d'un clic ; elle ne s'exécute pas immédiatement.
3. `page.classList.toggle("sombre")` ajoute la classe si elle est absente, ou la retire si elle existe. Sa valeur de retour est un booléen : true si la classe est présente après l'action.
4. La fonction `actualiserBouton()` utilise `classList.contains()` pour connaître le thème, puis `textContent` pour afficher le texte approprié.

### Exemple de l'opérateur ternaire

```js
themeSombre ? "Passer au mode clair" : "Passer au mode sombre"
```

Cela signifie : « si themeSombre est vrai, prendre le premier texte ; sinon prendre le second ». C'est un raccourci de if/else.

### Bonus : mémoriser le choix

`localStorage.setItem("theme", ...)` enregistre une chaîne dans le navigateur ; `getItem("theme")` la récupère au prochain chargement. Les blocs try/catch évitent de bloquer l'exercice si le stockage est interdit. Avec Live Server, la mémorisation est plus fiable qu'en ouvrant un fichier local.

## 4. Tests à réaliser

| Action | Résultat attendu |
| --- | --- |
| Ouvrir la page sans choix mémorisé | Fond clair, bouton « Passer au mode sombre ». |
| Cliquer une fois | Fond sombre #1E1E2E et bouton « Passer au mode clair ». |
| Cliquer à nouveau | Retour au thème clair. |
| Recharger après activation du mode sombre | Le mode sombre est restauré si le stockage est disponible. |

**À retenir :** CSS décrit les apparences ; JavaScript décide quand une classe est active. Essaie de changer la couleur du thème sombre dans le CSS sans toucher au JS.
