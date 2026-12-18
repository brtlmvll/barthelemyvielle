# T12 · V1, mouvements discrets

18 décembre 2026. Bart arrête l’exploration V2 et demande de conserver la V1, avec une légère animation des blocs au survol et au scroll.

## Changement

Deux fichiers partagés seulement : `assets/living-surfaces.js` et `assets/window-system.css`. La composition, les silhouettes, les médias, les titres et les liens de la V1 sont conservés. Aucun contenu de la V2 n’est repris.

- Au survol avec une souris : soulèvement de 4 px, angle maximal de 0,5°, déplacement latéral maximal de 1,5 px, échelle maximale de 1,012. Réponse amortie, retour au repos au départ du pointeur.
- Sur les listes qui défilent : décalage vertical léger selon la position dans le viewport et inertie brève, bornée. Aucun masquage d’image ni effet de révélation qui retarde la lecture.
- Seule la surface visuelle bouge ; les légendes et la zone du lien restent en place. Le clic vers les projets conserve son comportement.
- Le bouton Motion et la préférence système de réduction du mouvement ramènent les surfaces à leur état neutre. Pas de survol artificiel sur écran tactile.
- Le moteur existant est réutilisé : interpolation fluide des mouvements, silhouettes à leur cadence précédente, traitement limité aux éléments visibles.

## Périmètre et état

Branche isolée `codex/t12-v1-subtle-motion`, depuis `b90686fb2a8aaed36c979820eaf9e27e141bf579`. La production reste inchangée ; cette livraison vise un aperçu Netlify de la V1 animée.

Syntaxe JavaScript et contrôles du calcul de mouvement : amplitude, retour au repos, pause, réduction du mouvement et déplacement de scroll borné. Contrôle navigateur consigné séparément après déploiement.

Coût : non mesuré. Aucune génération d’image.
