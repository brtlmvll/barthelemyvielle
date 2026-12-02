# Nox — premier lot 3D et intégration

Pilote du 2 décembre 2026. Bart a choisi la veste verte de la planche dans `GC-Shift-Atelier.html`. Le GLB ancien contenu dans cet atelier montrait une autre tenue : cette planche est donc utilisée comme référence d'apparence, avec une reconstruction en volumes rigides sur le rig de Noam.

## Livré

- `nox.glb` : 19 maillages rigides, 17 articulations nommées comme Noam, unités mètres, avant +Z. Veste olive, poches cargo, cheveux foncés, chevron corail et chaussures sable.
- `Idle`, `Walk`, `Run`, `Work`, `Attack`, `Hit`, `Victory`, `Skill`. Les deux premiers proviennent du rig existant ; six clips ajoutés. Déplacement géré par le jeu, sans translation de la racine dans les clips.
- Six vues et aperçu des huit clips, calculés depuis le GLB livré. Le rendu de contrôle ajoute deux tons et un contour ; ces effets sont appliqués par le moteur en jeu.
- Sources de génération dans `src/`, référence d'apparence et rapports de vérification.

## Intégration dans le jeu

`gc-shift/index.html` charge ce GLB pour `cx-nox`, en personnage joué comme en équipier présent dans le monde. Même identifiant de personnage et mêmes sauvegardes. Marche/course suivent le déplacement et le sprint. Une interaction de service autorisée déclenche `Work`. Attaque, technique, coup reçu et victoire déclenchent les clips correspondants. Les clips ponctuels reviennent au repos ; le déplacement interrompt le geste de travail. Les autres personnages conservent leurs modèles ; leur animation se replie sur `Walk` si `Run` est absent.

Le contour rigide et les matériaux Toon sont appliqués par le pipeline existant. Les accessoires de forme recherchent désormais aussi une articulation nommée dans un modèle rigide.

## Vérification

- Validateur Khronos glTF : zéro erreur, zéro avertissement. Quatre informations concernent des anciens nœuds auxiliaires vides, conservés pour la compatibilité des indices.
- Chargement avec le `GLTFLoader` Three.js r128 utilisé par le jeu ; huit clips reconnus et dimensions finies sur les huit poses.
- Contrôles automatisés : syntaxe JavaScript, transitions Idle/Walk/Run, priorité et fin des clips ponctuels, interruption de Work, compatibilité des anciens personnages et repère Head.
- Menu du jeu ouvert dans le navigateur, sans erreur console relevée à ce stade. Le navigateur de contrôle est devenu peu réactif au lancement de la partie : le parcours visuel complet en jeu reste à confirmer.

## Limites du pilote

Les volumes, mains, cheveux et détails vestimentaires restent simplifiés. Le modèle permet de juger la chaîne de production et l'animation ; sa fidélité artistique finale à la planche n'est pas déclarée acquise. `Work` est un geste générique, à décliner avec les véritables postes et objets. Les portraits de menus restent ceux déjà intégrés. Cuisine, autres pièces et autres personnages ne font pas partie de ce lot.

Le relevé des crédits figure dans `consommation.json`. Il mesure l'écart du compteur partagé du compte, incluant la recherche de contexte et les contrôles effectués après la première lecture ; il ne donne pas un coût isolé par GLB.
