# Kart Biscarrosse à l'envers

Jeu de kart 3D et fiche de mémorisation du circuit du Kart Center Biscarrosse parcouru en sens inverse (kart 270cc).

- `index.html` : le jeu (chrono, aides qui s'effacent, entraînement par virage, course contre 3 adversaires)
- `fiche.html` : carte inversée, fiches virage, tour mental, quiz

## Mise en ligne avec GitHub Pages

1. Crée un dépôt **public** sur GitHub, par exemple `kart-bisca`.
2. Dans le dépôt : **Add file › Upload files**, dépose tous les fichiers de ce dossier (pas le dossier lui-même), puis **Commit changes**.
3. **Settings › Pages** : Source = **Deploy from a branch**, branche **main**, dossier **/ (root)**, puis **Save**.
4. Une à deux minutes plus tard, le site est en ligne à l'adresse `https://TON-PSEUDO.github.io/kart-bisca/`.

## Sur iPhone

1. Ouvre l'adresse dans **Safari**.
2. Bouton **Partager › Sur l'écran d'accueil**. L'icône lance le jeu en plein écran, sans les barres de Safari.
3. Ouvre une fois le jeu **et** la fiche avec du réseau : ensuite ils marchent hors ligne, au karting compris.
4. Désactive le mode silencieux pour entendre le moteur. La voix utilise la voix française de l'iPhone.

Les meilleurs temps et les repères notés dans la fiche restent sur le téléphone. L'app de l'écran d'accueil et Safari gardent chacun les leurs.

## Mettre à jour

Remplace les fichiers dans le dépôt, puis change `kart-bisca-v1` en `kart-bisca-v2` dans `sw.js`. Le téléphone prend la nouvelle version au deuxième lancement.

## Licences

three.js (MIT), voir `LICENSE-three.txt`. Tracé d'après le plan officiel du Kart Center Biscarrosse.
