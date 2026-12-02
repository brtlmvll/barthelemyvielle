# GC Shift — personnages et interface épurée

Lot intégré : Nox, Gonzalo et Marouwa en GLB volumétriques avec visage UV peint, rig et clips Idle/Walk conservés. Une texture neuve par visage, issue des références validées ; vêtements et hiérarchie du rig existant conservés/adaptés. Marouwa : foulard olive, cheveux attachés en hauteur, kimono ivoire. Gonzalo : kimono anthracite, ceinture olive, cheveux bruns.

Le module `gc-shift/m/characters-v2.js` conserve les textures, adapte leur encodage au renderer existant, normalise la hauteur et le pivot au sol sans écraser les pistes animées. Hauteurs de jeu : Nox 2.55, Gonzalo 2.68, Marouwa 2.65. Les autres humains bénéficient aussi de la politique de matériaux/proportions ; les animaux conservent leur taille source.

Interface : accueil à sept portraits, commandes zoom 54×50, HUD mobile compact, pas de bulles automatiques ni de doublon compteur. Flou tilt-shift et backdrop blur supprimés. Pas de vent/neige synthétique continu, pas d'échantillon de pas dans la neige ou de chute de neige ; ambiances de pièces baissées. Dialogues et missions conservés.

Contrôles : 3 GLB avec 0 erreur/0 avertissement Khronos, proportions/pivots/textures, conservation du transform animé, 5 quêtes et sauvegarde. Contrôle visuel en jeu : déplacement de Nox, comparaison de taille avec Gonzalo, offre de quête et portrait de Gonzalo ; contrôle final à 390×844, console sans erreur. Accueil également contrôlé à 320×568.

Limites : textures 3D de visage neutres, les six expressions restent celles des portraits de dialogue. Le casting entier n'est pas remodélisé dans ce lot ; ces trois modèles réutilisent le corps articulé existant. Pas de mesure de FPS sur un téléphone physique.

Génération raster : outil imagegen intégré, pas d'API externe. Prompts archivés dans PROMPTS.txt. Les GLB contiennent les textures ; aucun chargement d'image distante pour ces visages.
