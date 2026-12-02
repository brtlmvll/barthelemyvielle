# Parcours du réveillon

Les chemins de ce lot partent de `gc-shift/codex/parcours/`. Priorité d’intégration : le trajet entre le comptoir, le hall et le jardin, avec check-in, chambre 07 et sapin. Vérifier ce trajet à la caméra de jeu avant la duplication du décor.

## GLB et collisions

Les trois scènes utilisent les coordonnées de la carte actuelle de `gc-shift/index.html`. Charger à l’origine du monde, sans l’échelle ×1,5 des petits accessoires. Elles remplacent les éléments ciblés des trois zones. Les autres pièces restent celles de la carte actuelle.

| Fichier | Câblage |
| --- | --- |
| `glb/hall.glb` | Salon, deux canapés, table, banquette, pots et soubassements. Remplacer les meubles du salon aux environs de X=0,5 à 5,5 et Z=9, puis les segments de façade Z=18 entre X=8–12,5 et X=17,5–24, ainsi que le mur du salon Z=3 de X=−3 à 8. Préserver les baies X=12,5–17,5 et X=2–4. `ANCRAGE_SAPIN` est à (11,1 ; 0 ; 15,8). |
| `glb/accueil.glb` | Remplace le comptoir actuel en (21,6 ; 0 ; 14,2), le meuble et le mur Est à X=24 de Z=10,5 à 18. Le mobile et le poste sont inclus visuellement. Brancher leur interaction à `ANCRAGE_INTERACTION`. |
| `glb/jardin.glb` | Remplace le chemin, les deux bancs et les quatre lampadaires du trajet vers la rue. Inclut conifères, bacs, `ANCRAGE_ENTREE_JARDIN` et `ANCRAGE_GLISSADE`. La largeur libre du chemin est de 4 unités sur X=13–17. |
| `glb/sapin-00.glb`, `glb/sapin-33.glb`, `glb/sapin-66.glb`, `glb/sapin-100.glb` | Même taille et sept accroches identiques. Quatre paliers à 0, 3, 5 et 7 boules. Garder les boules dans un groupe stable à côté du sapin pour conserver les poses lors d’un changement d’état. |

Les nœuds `COL_*` sont des maillages de boîtes dédiés. Mettre à jour la matrice monde, relever leur `Box3` pour alimenter les collisions, puis masquer les nœuds. Retirer les anciens colliders des éléments remplacés. Aucune collision à déduire du décor. Les couleurs et les émissifs sont intégrés aux GLB. Appliquer le matériau Toon à deux tons et le contour fin du moteur aux seuls maillages visibles. Les GLB ne contiennent pas le shader maison.

## Matières, effets et fin

- `textures/enduit-mineral.webp`, `boiserie-sauge.webp`, `chene-fume.webp`, `moquette-epicea.webp`, `paves-gres-hiver.webp`, `neige-mate.webp` sont des cartes couleur sRGB répétables de 256 px. Affecter la moquette à `SURF_Moquette_Hall` et les pavés à `SURF_Pierre_Parvis` via les UV en unités monde. Les textures séparées permettent de doser leur contraste dans le moteur.
- `fx/parcours.png` et `fx/parcours.json` donnent les six effets transparents du trajet. En ordre vertical : verglas, neige du toit, boule déposée, débris aspiré, signal de porte, phares du chasse-neige. Huit cellules de 96 px à 12 i/s par ligne. Jouer une fois par événement. Attacher le verglas au sol et les phares au véhicule.
- `fin/fond-aube.png` garde la moitié gauche libre pour le score. Les trois tampons PNG alpha sont `tampon-employe-du-mois.png`, `tampon-verglas.png` et `tampon-sapin.png`. Les tampons utilisent une police de substitution. Remplacer les libellés par Avenir côté interface si du texte vivant est préféré.
- `sons/porte.m4a`, `pas-neige.m4a`, `pas-moquette.m4a`, `orbe-ramassee.m4a` complètent les trois dangers et le carillon du dossier `../noel/sons/`. Le ramassage et le dépôt ont deux sons différents.
- `sons/avant-aube-64s.m4a` est une composition synthétisée originale de 64 s, 90 BPM, 24 mesures. La source PCM est composée circulairement. Utiliser un décodage Web Audio pour boucler précisément à 64 s. Les bruitages de ce lot sont synthétisés, pas enregistrés sur place.

Le score, l’objectif de réveillon et le déclenchement des effets sur les interactions relèvent de l’intégration. `index.html` reste sous le contrôle de Claude.
