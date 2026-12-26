# Exercice 3 — Formulaire d'inscription avec validation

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

Valider un formulaire côté client, signaler précisément les erreurs et afficher un message de succès.

## 1. HTML

`form` rassemble les champs. Chaque `label for="..."` est relié à l'identifiant du champ correspondant : cliquer sur le label donne le focus au champ. `input type="password"` masque la saisie et `type="email"` fournit les fonctionnalités natives liées aux adresses email. Sous chaque input, un `small.erreur` vide attend le message JS. Le bouton submit soumet le formulaire ; le bouton d'affichage est de type button pour ne pas le soumettre. `novalidate` empêche les messages automatiques du navigateur afin de montrer nos propres messages.

## 2. CSS

Le formulaire a une largeur maximale de 400 px et des marges horizontales automatiques. Les sélecteurs `form input.valide` et `form input.invalide` ciblent les champs portant la classe respective. Les bordures sont vertes ou rouges ; les messages utilisent 0,8 em, soit 80 % de la taille de référence de la police.

## 3. JavaScript : valider la saisie

1. On écoute l'événement **submit**, et non simplement click, afin de prendre aussi en charge Entrée.
2. `evenement.preventDefault()` annule le comportement de soumission du navigateur.
3. Chaque condition est calculée indépendamment ; passer le résultat à `verifierChamp()` permet d'afficher toutes les erreurs d'un coup.
4. `verifierChamp(champ, condition, texteErreur)` retrouve le small grâce à son ID (par exemple erreur-nom). `toggle("valide", condition)` force la présence de la classe lorsque condition est vraie ; `!condition` inverse le booléen. `textContent` affiche le message sans interpréter de HTML et la fonction renvoie le résultat.
5. L'opérateur logique `&&` signifie ET : les quatre résultats doivent être vrais. Le message de bienvenue récupère le nom saisi et `formulaire.remove()` retire le formulaire de la page.

### Détail des conditions

| Champ | Expression | Explication |
| --- | --- | --- |
| Nom | `nom.value.trim().length >= 3` | Retire les espaces extérieurs, compte les caractères et exige au moins 3. |
| Email | `includes("@") && includes(".") && email.validity.valid` | Exige les deux caractères demandés et utilise aussi la validité du type email. |
| Mot de passe | `length >= 8 && /[0-9]/.test(...)` | La syntaxe /[0-9]/ est une expression régulière recherchant un chiffre. |
| Confirmation | `value !== "" && value === motDePasse.value` | Vérifie une saisie non vide et l'égalité stricte. |

### Bonus : afficher le mot de passe

Le type passe de password à text et inversement. Cela ne change pas la valeur du champ ; seul son affichage change. Les deux champs sont synchronisés.

## 4. Tests à réaliser

- Soumettre tous les champs vides : quatre messages rouges.
- Saisir un nom de 2 lettres, une adresse sans point et un mot de passe sans chiffre : erreurs appropriées.
- Saisir deux mots de passe différents : erreur de confirmation.
- Utiliser le bouton d'affichage : les caractères apparaissent, puis redeviennent masqués.
- Pour un test fictif, saisir Ali, ali@example.com, Test1234 dans les deux champs de mot de passe : « Bienvenue, Ali ! ».

**Attention :** ceci est un exercice local de validation, pas un vrai système d'inscription. Aucun compte n'est créé et rien n'est envoyé à un serveur. Une vraie application doit aussi valider et sécuriser les données côté serveur.
