# Perrine et Noam

Deux maillages originaux articulés de Garden & City — Shift. Perrine tient l’accueil des bains. Noam est une proposition de personnage pour la logistique, tunique vert cendre et cheveux ardoise.

- `glb/perrine.glb` — tunique ivoire croisée, pantalon sauge, yeux bleu glacier et cheveux blancs longs, plats sur le crâne et dans le dos.
- `glb/noam.glb` — tunique vert cendre, pantalon ardoise et cheveux courts plaqués. Même base de proportions et d’articulation.
- `refs/perrine-6-vues.webp`, `refs/noam-6-vues.webp` — rendus générés depuis les GLB, en pied puis cadrage visage. Face, profil gauche, dos, profil droit, trois-quarts avant et trois-quarts arrière. Les rendus montrent les volumes de la base jouable. L’encrage et le cel shading finaux sont à appliquer dans le moteur.

Les maillages rigides sont parentés aux mêmes 17 articulations que le rig d’Iris. Les pistes `Idle` et `Walk` conservent leurs noms et leur animation. Détection via `GLTFLoader` et pilotage via `AnimationMixer`. Les helpers qui filtrent seulement les `SkinnedMesh` doivent aussi accepter les `Mesh` enfants. Avant +Z, unités mètres et origine au sol. Échelle 1 au chargement, puis la même échelle globale que l’équipe. Les clips de combat constituent une étape séparée.
