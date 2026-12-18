# T15 · arrivée stable et survol léger

Bart signale une ancienne version visible une frame sur l'accueil Chrome. Il ne voit pas le glitch sur Safari. La porte à mot de passe possède une autre typographie ; trois pistes générées sont livrées séparément, sans imposer leur publication.

Cause technique retrouvée : le script inline construisait encore les anciennes silhouettes SVG, leurs filtres et leurs visuels. Le moteur V1 les remplaçait ensuite. Une seconde entrée en flou et un halo canvas étaient montés par terrain-transitions.js. Le halo recalculait et dessinait des milliers de glyphes au survol ; ce travail échappait aux diagnostics du moteur V1.

Correction : les trois emplacements initiaux ne contiennent plus d'ancien visuel. Ils restent invisibles jusqu'au tracé V1. La silhouette V1 est stable dès son montage. Le halo et l'entrée en flou concurrente sont retirés. La réponse légère position/angle/échelle, les titres fixes, les liens, Motion et le rideau de navigation sont conservés. La police locale est préchargée en tête ; son affichage ne passe plus d'abord par une police de remplacement.

Vérifications techniques : syntaxe ; exécution du vrai constructeur initial avant les scripts différés ; absence d'ancien SVG/image/filtre ; tests du mouvement, du scheduler, des galeries SVG et des sources différées pendant contact/pause. Contrôle navigateur de l'aperçu puis du domaine public avant de conclure à la livraison.

Safari natif : porte, accueil et Studies ouverts ; scroll Studies aller/retour, pause/reprise examinés. Bart confirme que Safari n'a pas le flash. Les captures ne constituent pas une mesure de FPS. iPhone physique non disponible. La couverture mobile et les résultats de l'aperçu sont consignés dans la description de PR et le suivi local.

Sources : main 09713608a9745b2384d33a0baa39770356ff209b. Corpus et six logos Information conservés. Sauvegardes antérieures maintenues. Aucune nouvelle image de projet générée ; une planche de propositions de porte est générée sur demande explicite. Coût non mesuré.
