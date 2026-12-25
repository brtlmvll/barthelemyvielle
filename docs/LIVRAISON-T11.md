# T11 · Accueil V2 physique

Demande de Bart, 17 décembre 2026 : tester un accueil plus libre avec ses visuels existants, des blocs thumbnails physiques et des sons simples de galets. Conserver la V1.

## Livraison

Accueil indépendant dans `/v2/`, branche `codex/t11-home-v2-physics`. Aucun remplacement de `index.html`, `main.html`, des pages projets, de leurs générateurs ou de leurs médias. Aucun nouveau projet ajouté au portfolio, aucune image générée. Le lien V1 renvoie vers l’accueil actuel dans un autre onglet.

- Neuf fragments issus du catalogue existant, avec leurs noms et catégories. Les cadrages de détail des blocs s’ouvrent en images complètes dans une boîte de dialogue.
- Corps convexes, inertie, rotations, collisions, saisie et lancer au pointeur. Moteur Matter.js 0.20.0 conservé localement avec sa licence MIT.
- Scatter, gravité optionnelle, pause. La préférence de réduction des animations présente une grille fixe ; une reprise explicite reste possible.
- Sons procéduraux courts par Web Audio : bruit filtré et résonances amorties selon l’intensité du choc. Son éteint au chargement ; activation explicite, niveau limité et cadence plafonnée. Aucune modification du volume système.
- Navigation clavier, Escape et retour du focus, index texte, liens vers les projets existants et contact. Pas de suivi d’audience dans la V2.

## Vérifications faites

- Syntaxe JavaScript ; neuf images chargées dans Chrome ; aucun message console d’erreur lors de la première passe.
- Examen visuel desktop 1272 × 661 et mobile 390 × 844 ; pas de débordement horizontal constaté.
- Déplacement et lancer réels au pointeur, y compris au format mobile : déplacement compté, lancer compté, aucune ouverture accidentelle de dialogue.
- Gravité et empilement observés sur plusieurs états ; pause vérifiée par comparaison des transformations entre deux observations.
- Ouverture clavier d’un projet, Escape et reprise de la scène vérifiés.
- Activation du son et déclenchements Web Audio lors des collisions vérifiés. **Le timbre n’a pas été écouté** : la capture audio n’est pas disponible pour ce modèle.

Non vérifié : Safari, iPhone physique, gestes tactiles sur appareil réel, réduction des animations au niveau système, coût Netlify. Les pages projets complètes restent celles de la V1.

## V1 conservée

Référence source de départ : `b90686fb2a8aaed36c979820eaf9e27e141bf579` (`main` du 11 décembre). Aucun merge vers `main` et aucun déploiement de production autorisé par cette demande. La publication éventuelle de ce lot se limite à un aperçu séparé.

Coût de ce travail : non mesuré.
