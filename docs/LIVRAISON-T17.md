# T17 — Recentrer Work et Studies

Demande de Bart, 18 décembre : retirer Stonefield et améliorer Work / Studies.

- Navigation ramenée à Work, Studies, Information sur l'accueil, les pages et le modèle d'archive. Stonefield sort du sitemap. Ses anciennes URL et quatre redirections historiques vont directement à Studies. Sources et médias conservés. Sauvegarde : `codex/backup-v1-before-t17-20261218`, commit 339638c. La publication concurrente Information 57ff0fe est conservée dans la branche d’aperçu.
- Work : six projets en images (De Saint Aise, TRENDT, U-Exist, Golem, Terrarivm Generalis, Medivm), puis quinze autres en index. Les filtres donnent accès aux 21 projets. Ce choix de mise en avant est une proposition, sans retrait du corpus.
- Studies : huit liens et leurs cadrages conservés, deux colonnes sur ordinateur, images plus lisibles sur mobile, légendes courtes. Le SVG Fathaer garde son viewBox. Pas d'ajout de l'archive Stonefield.
- Couvertures fixes, mouvement V1 conservé. HTML Work rendu en source, aucun remplacement des cartes après chargement. Aucune nouvelle bibliothèque ni boucle d'animation.
- Source de la sélection : `assets/work-selection.json`. Reconstruction de Work seul : `python3 tools/build_work_index.py`. Ne pas exécuter le générateur historique global pour ce chantier : il reconstruit un ancien corpus.
- Porte T16 / PR32 et Information / PR33 restent séparées. Pas de publication en production.

## Contrelecture réelle de Claude

Une demande unique, réponse reçue dans le fil SITE PERSO+ le 18 décembre à 13:39. Claude a lu le code de main, sans accès au site public. Il a conseillé la hiérarchie six cartes / index, le retrait global de la navigation et des chaînes de redirections. Il a signalé que Studies dépend des images `assets/stonefield/` : elles sont conservées. Pas de génération ni autre écriture demandée à Claude.

## Vérification

Contrôle source : 21 projets Work, huit Studies, destinations conservées, aucune navigation Stonefield restante, retrait unique du sitemap, SVG Fathaer inchangé. JavaScript analysé avec `node --check`, générateur exécuté et vérifié reproductible. Les preuves visuelles et fonctionnelles de l'aperçu complètent ce document après déploiement.

Défaut rencontré : certaines vignettes Studies chargées restaient invisibles dans Chrome au scroll avec leur masque SVG. Une première tentative de placement des médias au-dessus du fond ne suffisait pas. Les huit masques de collection sont remplacés par des contours CSS arrondis ; leurs SVG de découpe ne sont plus construits. Les cadrages internes, dont Fathaer, restent inchangés. Le haut et le bas mobile ont été réexaminés après cette correction.

Limites : Safari non validé. L’aperçu distant exige sa connexion Netlify ; une copie locale a été ouverte, mais l’outil natif refuse ensuite les interactions malgré une fenêtre visible. La première capture locale avec médias manquants ne constitue pas un contrôle. Aucun test iPhone physique, aucune mesure FPS ni garantie de fluidité sur téléphone réel. Le moteur d’animation partagé n’a pas changé ; aucune boucle ajoutée, moins de surfaces Work et plus de défilement automatique des couvertures de ces deux index. Coût non mesuré.


## Correction après refus des arrondis et retrait resté en aperçu

Bart signale les blocs arrondis puis Stonefield encore public. Le contournement technique ne valait pas accord pour changer les silhouettes. La demande Stonefield n'était pas terminée dans un aperçu. Relecture paginée des échanges, planche et aperçu initial examinés.

La landing récupère exactement ses trois tracés d'origine. Les fonds vectoriels et le masque local à l'image évitent les identifiants SVG sur le conteneur animé. Studies retrouve les huit tracés de son dessin initial, sans border-radius de remplacement. Cadrages, typographie et correctifs fonctionnels gardés. Le retrait de Stonefield et le recentrage Work/Studies passent dans ce même contrôle public. Médias et pages sources d'archive conservés.

La sélection de six Work reste un choix de mise en avant, pas une validation attribuée à Bart. Tous les 21 projets restent accessibles. Aucun nouvel appel Claude ni génération d'image. Voir `docs/DEMANDES-SITE.json` : source / critère / aperçu / production, états séparés. Les anciennes affirmations de proximité des contours CSS sont infirmées par le refus de Bart.


Contrôle de la correction : Chrome desktop et 390 × 844, arrivée par mot de passe, navigation à trois entrées, filtres 8/3/7/2/1, huit Studies, galerie et visionneuse Fathaer, six logos Information. Fenêtre Chrome mise au premier plan pour le contrôle visuel. Une capture de l'onglet en arrière-plan montrait des médias absents alors qu'ils étaient chargés ; le rendu au premier plan les montre. La cause précédente attribuée au seul SVG n'est donc pas établie. Le contournement ne justifiait pas le redesign arrondi. Les tracés restaurés sont contrôlés dans le vrai rendu. Safari sera contrôlé sur le domaine public après publication. iPhone physique et FPS non mesurés.
