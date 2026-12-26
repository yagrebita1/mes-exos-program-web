# Exercice 5 — Horloge numérique et chronomètre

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

Comprendre l'objet Date, les appels répétés avec setInterval, l'arrêt avec clearInterval et la gestion du temps écoulé.

## 1. HTML et CSS

Deux sections séparent l'heure actuelle et le chronomètre. Les div `#horloge` et `#chrono` sont les zones d'affichage. Les boutons déclenchent démarrage, pause et remise à zéro. La police monospace conserve des chiffres de largeur régulière ; le fond est sombre, l'affichage est vert lumineux et `#chrono.actif` devient orange en fonctionnement. Flexbox dispose les boutons.

## 2. Horloge : comprendre Date

`new Date()` construit un objet représentant la date et l'heure du système de l'utilisateur. getHours(), getMinutes() et getSeconds() renvoient les trois composantes. `String(nombre).padStart(2, "0")` transforme par exemple 7 en "07". map applique cette fonction à chacun des trois nombres et join(":") les rassemble.

`setInterval(afficherHorloge, 1000)` demande au navigateur d'appeler la fonction environ une fois par seconde (1000 millisecondes). On appelle aussi la fonction immédiatement pour ne pas attendre une seconde avant le premier affichage.

Le bonus `toLocaleDateString("fr-FR", {...})` donne une date lisible en français, avec le jour de la semaine, le mois et l'année.

## 3. Chronomètre : comprendre les variables

| Variable | Rôle |
| --- | --- |
| tempsEcoule | Millisecondes accumulées lors des périodes terminées. |
| instantDepart | Instant du dernier démarrage ou de la reprise. |
| minuteur | Identifiant de l'intervalle actif ; null signifie arrêté. |

### Démarrer

Si minuteur n'est pas null, `return` quitte la fonction : plusieurs clics sur Démarrer ne créent jamais plusieurs minuteurs. Le code mémorise l'instant avec performance.now(), programme un rafraîchissement toutes les 100 ms et ajoute la classe actif. L'affichage reste en heures, minutes, secondes.

### Afficher le temps

Contrairement à un simple compteur qui ferait +1 à chaque seconde, performance.now() mesure le temps écoulé et permet de limiter les erreurs liées aux intervalles qui ne s'exécutent pas toujours exactement à l'heure. On additionne la durée déjà accumulée et la durée depuis l'instantDepart si le chronomètre tourne.

`Math.floor(tempsTotal / 1000)` convertit les millisecondes en secondes entières. Ensuite :

- heures = partie entière de secondes / 3600 ;
- minutes = partie entière du reste après division par 3600, divisé par 60 ;
- secondes = reste après division par 60.

Le symbole % est l'opérateur modulo, qui retourne le reste d'une division.

Exemple : 3665 secondes donnent 1 heure, 1 minute et 5 secondes, soit 01:01:05.

### Pause et remise à zéro

mettreEnPause() accumule la durée de la dernière période, annule le minuteur grâce à clearInterval(minuteur), remet son identifiant à null et enlève la classe actif. Au prochain démarrage, le temps déjà accumulé est conservé. reinitialiser() appelle la pause puis met tempsEcoule à 0.

## 4. Tests à réaliser

- Au chargement, l'horloge affiche l'heure locale et change toutes les secondes ; le chrono affiche 00:00:00.
- Cliquer Démarrer plusieurs fois, attendre 3 secondes : le chrono est orange et avance normalement, sans accélération.
- Cliquer Pause, attendre : la durée ne change plus et l'affichage redevient vert.
- Cliquer Démarrer : le compteur repart depuis la durée conservée.
- Cliquer Remise à zéro pendant le fonctionnement : retour à 00:00:00 et arrêt effectif.

**À retenir :** setInterval et clearInterval gèrent la fréquence de mise à jour ; les variables et la mesure du temps gèrent la durée réelle.
