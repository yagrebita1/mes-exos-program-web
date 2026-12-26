# Exercice 2 — Compteur interactif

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

Comprendre comment une variable numérique pilote l'affichage et comment les conditions imposent des limites.

## 1. HTML

La classe `compteur` désigne le conteneur, le span `#valeur` affiche le nombre, trois boutons modifient la variable, et le paragraphe `#message` affiche les avertissements. Le champ numérique `#pas` est le bonus ; il vaut 1 par défaut.

## 2. CSS

Flexbox centre les éléments : `display: flex`, `flex-direction: column` et `align-items: center`. Les classes `positif`, `negatif` et `nul` déterminent la couleur du nombre selon son signe. Le message d'avertissement est rouge sans recourir à alert().

## 3. JavaScript : du clic à l'affichage

- `let compteur = 0` crée une variable modifiable. `const` sert, ici, aux références DOM qui ne sont pas réaffectées.
- `incrementer()` appelle `modifierCompteur(pas)` et `decrementer()` appelle `modifierCompteur(-pas)`. La fonction commune évite de répéter le contrôle.
- `modifierCompteur(delta)` calcule d'abord la valeur candidate. Si elle sort de [-10, 10], le message est affiché et `return` quitte la fonction sans modifier la variable.
- Si la valeur est autorisée, `compteur = nouvelleValeur` la mémorise puis `miseAJour()` reporte ce nombre dans le span.
- `miseAJour()` retire les trois anciennes classes avant de choisir la bonne avec if/else if/else ; ainsi, une valeur ne reçoit jamais deux couleurs concurrentes.
- `reinitialiser()` fixe le compteur à zéro, efface le message et met à jour l'affichage.
- `addEventListener("click", incrementer)` transmet la fonction, sans parenthèses, pour qu'elle soit exécutée au clic.

### Exemple : dépasser la limite

Si compteur vaut 9 et pas vaut 2, la valeur candidate vaut 11. La condition `nouvelleValeur > 10` est vraie : 9 reste affiché et le message rouge apparaît.

### Bonus : choisir un pas

Un champ HTML renvoie une chaîne via `value`, même si son type est number. `Number(...)` la transforme en nombre. `Number.isInteger()` vérifie qu'il s'agit d'un entier ; le code vérifie aussi l'intervalle 1 à 10. Si la saisie est invalide, `null` signale à incrementer/decrementer d'abandonner l'opération. Les libellés s'adaptent au pas valide.

## 4. Tests à réaliser

| Action | Résultat attendu |
| --- | --- |
| Cliquer sur +1 depuis 0 | 1 en vert. |
| Réinitialiser puis cliquer −1 | −1 en rouge. |
| Réinitialiser | 0 en gris. |
| Cliquer sur +1 jusqu'à 10, puis encore une fois | 10 reste affiché, avertissement rouge. |
| Atteindre −10 puis cliquer −1 | −10 reste affiché, avertissement rouge. |
| Choisir un pas de 3 puis réinitialiser et cliquer +3 | 3 en vert. |
| Saisir un pas vide puis cliquer | Message ; valeur inchangée. |

**À retenir :** garde une seule source de vérité (la variable compteur), puis actualise l'affichage depuis cette variable.
