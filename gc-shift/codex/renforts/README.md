# Jade, Thomas et Océane intégrés

Jade est au restaurant (13,6 ; 1,6), Thomas en cuisine (22 ; −9) et Océane au bar (2,9 ; −3,6). Leurs portraits apparaissent à proximité ; un toucher ouvre une conversation réengageable ou un duel amical. Les six expressions de chaque personnage utilisent un atlas détouré de trois colonnes et deux lignes.

Le combat et la grille conservent leurs fonds vert foncé et leurs textes clairs. Six techniques complètent les six techniques déjà publiées. Les coordonnées des compétences de Perrine, Gonzalo et Marouwa sont conservées pour les sauvegardes.

## Livrables

- [Aperçu des trois modèles](apercu.html)
- [Jade GLB](../../m/characters/jade-artwork.glb), [Thomas GLB](../../m/characters/thomas-artwork.glb), [Océane GLB](../../m/characters/oceane-artwork.glb)
- Expressions : `m/expressions-jade.png`, `m/expressions-thomas.png`, `m/expressions-oceane.png` depuis la racine du jeu.
- Cinq vues de référence dessinées par personnage : `m/crew/*-turnaround.png`.

Les modèles sont volumétriques, avec peinture UV sur le visage, cheveux et accessoires de métier en maillages. Ils réutilisent le rig à articulations rigides et les deux clips Idle / Walk existants. Ils ne comportent pas encore de nouveaux clips squelettiques de travail ou d’attaque : le duel utilise les mouvements du système de combat existant.

## Corrections de jeu

Le panneau Missions s’ouvre déplié, sous les commandes mobiles ; la jauge et le portrait de proximité s’effacent pendant sa lecture. Une perte de focus relâche les touches et le joystick. Un double démarrage est ignoré ; une ancienne sauvegarde contenant une porte ou une case retirée reste exploitable.

Le bouton Son du menu coupe temporairement musique, ambiances et bruitages. Le son reste activé par défaut à chaque ouverture ; les voix à proximité sont conservées.

## Vérification

Les trois GLB passent le validateur Khronos sans erreur ni avertissement. Tests déterministes : douze cases uniques, conservation des anciennes coordonnées, soins/garde/dégâts, sortie de duel, récompense unique, anciens combats de marmottes, cinq quêtes et sauvegardes, tous les canaux audio et relâchement des entrées.

Contrôle navigateur : modèles de face/profil/dos et marche ; partie reprise ; grille étendue ; portrait, conversation et duel de Jade ; portrait et conversation d’Océane ; panneau Missions à 390 × 844. Pas de mesure sur téléphone physique et pas de parcours complet de la quête principale dans cette passe.

Les images ont été produites avec l’outil image_gen intégré ; les prompts sont archivés dans `prompts.json`. Les fichiers `src` conservent le générateur et les vérifications. Le générateur utilise NumPy/trimesh, avec `build_character_head.py` et `nox-current.gltf` placés dans un dossier `work` à la racine d’un espace de travail, et la texture `staff-face-atlas.png` dans `outputs/renforts-declinaisons/textures`. Les GLB livrés intègrent cette texture et sont autonomes.
