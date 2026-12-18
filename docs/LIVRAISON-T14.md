# T14 · couverture du mouvement V1

Studies et Stonefield utilisaient des scripts séparés ; les images des pages projets n'étaient pas enregistrées non plus. Le contrôle précédent d'accueil/Work ne justifiait pas une conclusion sur Studies.

Le moteur V1 existant couvre désormais `.study-window`, `.study-image` et `.image-open`, en plus de l'accueil et de Work. Ces conteneurs gardent leurs images, leurs SVG, leurs masques et leurs cadrages. Les titres restent fixes et les liens ouvrent directement les projets. Stonefield garde sa répartition et sa rotation initiale ; la réponse est portée par son bouton image intérieur.

Studies conserve ses silhouettes, dessinées une fois. Son ancienne boucle de déformation permanente est remplacée par le scheduler partagé : cibles de transformation mises à jour sur événement, interpolation CSS, aucun RAF au repos, images stables pendant le contact et le scroll. Le bouton Motion et la préférence de session sont partagés ; la réduction système prime.

Sources prises sur main `d1a2837b68339c6b5847985e38beeb8cbc02c86f`, après T13 (logos Information), qui est conservé. Aucun HTML généré ni corpus modifié ; les points d'entrée JS existants importent le moteur partagé. Sauvegardes : V1 avant animations `codex/backup-v1-before-motion-20261218`, puis état avant cette correction `codex/backup-v1-before-coverage-20261218`.

Technique : syntaxe des trois JS, tests du mouvement/scheduler et tests d'enregistrement SVG, conservation de masque, focus du lien parent, source différée pendant contact/pause. Inventaire de 47 sources HTML (dont le modèle Stonefield) et identification des redirections, sans réintroduire de projet retiré.

Contrôle navigateur avant publication : accueil, Work, Studies (y compris Fathaer SVG), page projet Studies, page projet Work, Stonefield et Logo Bank. Survol/retour, scroll dans les deux sens, pause/reprise et navigation. Mobile 390 × 844. Les résultats effectivement observés sont consignés dans la description de PR et le suivi local, sans assimiler lecture de source et examen visuel.

Limites : Safari/iPhone physique, préférence système simulée dans le navigateur et fréquence d'affichage matérielle non contrôlés. Les tests de garde JS/CSS ne remplacent pas ces contrôles. Aucune image générée ; coût non mesuré.
