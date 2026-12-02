# Écrans de l’auberge et roster

## Accueil et sélection

- `fonds/titre-auberge.webp` — nouvelle entrée basse sous la neige. Les montagnes gardent le repère de Cauterets. Laisser la zone vide à gauche pour le logo et les contrôles.
- `fonds/selection-auberge.webp` — enduit crème, bois sombre, verre dépoli et banque de clés. Fond réservé à la sélection des équipiers.
- `ui/ecrans.css` — couche optionnelle après le style actuel. Appliquer la classe `gc-auberge` aux deux écrans. Le CSS conserve les éléments DOM et contrôles existants. Le fond titre est aplati. L’animation de révélation du logo peut rester pilotée par le jeu.
- `roster/*-pied.png` et `roster/*-buste.png` — 18 PNG alpha. Cadre pied 244 × 456, ancre commune au sol. Cadre buste 332 × 324, ancre au bas. Correspondances historiques `nox → orme`, `alba → iris`, `mila → neve`, `rico → solal`, `teo → silas`. Les autres fichiers sont `saia`, `elio`, `seve` et `perrine`. Garder les identifiants de sauvegarde existants. Les PNG de buste restent des portraits, à ne pas plaquer sur les GLB.
- Le fichier `../duo/glb/noam.glb` est une proposition supplémentaire. Les neuf PNG couvrent les équipiers confirmés de la planche.

Ces fonds sont une direction stylisée pour les menus. Le plan du jeu et `index.html` ne sont pas dans ce lot.
