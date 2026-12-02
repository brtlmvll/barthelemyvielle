# Coiffures validées : Nox et Jade

Le choix A, contours noirs, est retenu. Les nouveaux volumes de cheveux et le raccord du cou sont intégrés dans les GLB de Nox et Jade. Leur visage, leur texture UV, leur tenue et leurs animations Idle / Walk sont conservés.

- Nox : mèches courbes superposées, silhouette asymétrique et nuque en volume. Les deux verres de ses lunettes restent visibles.
- Jade : raie latérale, sections de cheveux épaisses, raccord aux épaules et pointes moins effilées.
- Cou : l’ancien ovale est remplacé par un volume légèrement conique raccordé sous la mâchoire, sans modifier la géométrie du visage.

[Comparatif interactif](index.html) : avant/après, vues de face/profil/dos, buste/corps entier, animation et trois rendus de contours. Le rendu A est sélectionné par défaut.

Le jeu charge désormais `m/characters/nox-cheveux-v3.glb` et `m/characters/jade-cheveux-v3.glb`. Les anciens GLB restent disponibles pour le comparatif. Le rendu A est conservé sur desktop et activé pour ces deux modèles sur mobile, sans ajouter de post-traitement.

Les nouveaux maillages de cheveux contiennent 4 432 et 4 032 triangles. Aucun service externe de génération et aucune nouvelle image de personnage n’ont été utilisés. Les fichiers sont de vrais volumes 3D articulés sur le rig existant ; aucune simulation physique de cheveux ni nouveau clip squelettique n’a été ajouté.

Les deux GLB passent le validateur Khronos sans erreur ni avertissement. La vérification compare les données des visages, les matériaux et les animations aux versions précédentes. Les octets de leur tampon d’origine restent intacts ; seules de nouvelles données de cheveux/cou sont utilisées. Aperçu contrôlé dans le navigateur, notamment de profil pour Jade.
