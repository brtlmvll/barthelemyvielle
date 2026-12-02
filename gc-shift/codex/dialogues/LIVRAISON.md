# Dialogues, rencontres et accueil mobile

## Comportement

Les illustrations apparaissent au-dessus du bloc de texte. Les sept équipiers présents dans la planche d’expressions fournie par Bart utilisent ses six vues de visage directement, par cadrage CSS du fichier source. Gonzalo dispose de six expressions dédiées. Les clients réutilisent les illustrations fournies et les portraits existants ; leurs portraits restent fixes lorsqu’aucune variante d’expression n’est disponible. Les autres équipiers conservent leurs portraits existants.

On peut reparler aux PNJ humains avec E ou le bouton d’action : prendre des nouvelles, accepter une mission, demander un rappel, rendre compte puis continuer à discuter. Les PNJ marcheurs s’arrêtent pendant leur conversation. Les dialogues disposent de choix, d’un bouton de fermeture et d’une navigation au clavier.

## Missions facultatives

- Perrine : prendre le linge au chariot, le déposer près du bassin, revenir la voir ; 3 points.
- Gonzalo : contrôler le passe du restaurant et le palier technique, faire le compte rendu ; 4 points.
- Mme Laborde : retrouver son écharpe au salon ; 2 points.
- Voyageur à valise : vérifier son bon de départ à l’accueil ; 2 points.
- Randonneuse : consulter le panneau de la galerie ; 2 points.

Ces missions sont suivies dans le HUD et dans la sauvegarde `gcshift.side`. Elles n’ajoutent aucune condition à la fin du shift principal. Les récompenses sont versées une seule fois après retour au donneur de quête. Les anciennes sauvegardes restent lisibles. Perrine est un donneur de quête lorsque le joueur contrôle un autre équipier.

Gonzalo est un nouveau PNJ 3D construit avec le système de personnages du jeu : grand, brun, palette charbon/olive et tenue croisée. Son illustration conserve la même simplicité que le menu : aplats, trait sombre, ombrage limité, cordon corail et petit accessoire utilitaire. Le personnage est en kimono contemporain minimal, sans veste de costume.

## Mobile

L’accueil compose les six équipiers existants sur deux rangées de trois au lieu de recadrer le visuel sur un seul personnage. La sélection passe en deux colonnes avec défilement vertical. Les cartes conservent la hauteur nécessaire à leur contenu et ne se chevauchent pas. Les boutons restent séparés de l’illustration, y compris en 320 × 568. Le monde 3D n’est plus rendu derrière les menus opaques.

## Vérification

`verification.json` : cinq quêtes, reprise des conversations, sauvegarde, progression ordonnée, protection contre les doubles interactions et doubles récompenses, sélection des expressions.

`verification-mobile.json` : contrôle navigateur en 390 × 844 et 320 × 568, portraits et choix, six personnages à l’accueil, deux colonnes à la sélection, aucun débordement horizontal. Aucune erreur console relevée pendant ces contrôles. Le test des mécanismes de Nox avec GLTFLoader/AnimationMixer r128 passe également après ces changements. Le parcours des cinq quêtes dans le monde 3D n’a pas été effectué intégralement au navigateur ; leurs transitions et sauvegardes ont été vérifiées par script.

## Images

`m/expressions-equipe.png` et `m/voyageurs-atlas.png` sont les planches remises par Bart, utilisées sans redessiner le casting. `m/gonzalo-expressions.png` est le seul nouvel artwork, produit avec l’outil intégré imagegen. La première tenue de Gonzalo a été corrigée en tenue croisée suivant sa demande. Le prompt final figure dans `creation-gonzalo.txt`.
