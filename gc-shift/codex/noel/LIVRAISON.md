# Garden & City — Shift

Commande n° 1 et lot de cohérence intérieur, pour l’intégration suivie dans l’issue #5.

Tous les chemins de ce lot partent de `gc-shift/codex/noel/`. Les GLB sont en mètres, sol à Y=0, avant vers +Z. Conserver l’encre fine dans le rendu temps réel avec un contour par silhouette et les matériaux émissifs natifs sur les seules sources lumineuses.

| Fichiers | Usage |
| --- | --- |
| `glb/sapin-eteint.glb`, `glb/sapin-demi.glb`, `glb/sapin-complet.glb` | Même géométrie et mêmes sept repères `Boule_01` à `Boule_07`. Passer de l’état éteint à demi lors de la 4ᵉ boule, puis à complet à la 7ᵉ. Les états allument 0, 15 ou 30 petites ampoules. |
| `glb/boule-vert.glb`, `glb/boule-creme.glb`, `glb/boule-corail.glb`, `glb/boule-bleu.glb`, `glb/boule-prune.glb` | Même forme, cinq teintes. Aligner le nœud `Accroche` d’une boule sur le repère du sapin. Accrocher les boules à un groupe stable si le modèle du sapin est remplacé. |
| `glb/pomme-de-pin-doree.glb` | Bonus rare avec repère `Accroche`. |
| `glb/chasse-neige.glb` | Lame orange, nœuds `Lame`, `Gyrophare` et quatre roues. L’animation de circulation et le clignotement se pilotent côté jeu. |
| `glb/voiture-enneigee.glb` | Voiture compacte de décor extérieur, avec couche de neige sur le toit et les capots. |
| `glb/bonhomme-joueur.glb` | Modèle temporaire pour le joueur après une chute de neige. Conserver le même point au sol pendant la substitution. |
| `glb/entree-hall.glb`, `glb/entree-jardin.glb` | Cadres avec passages libres et repères `Passage`, `Lanterne_G`, `Lanterne_D`. Hauteur libre 2,09 m. Largeurs 1,44 m et 0,90 m. |
| `ui/tapis-entree.png` | Tapis transparent 768 × 384 px, marquage haute lisibilité. Raster avec une police de substitution. |
| `sons/glissade-verglas.m4a`, `sons/chute-neige.m4a`, `sons/klaxon-chasse-neige.m4a`, `sons/carillon-boule.m4a` | Effets courts originaux. Déclencher le carillon à la pose de la boule. |
| `glb/travee-bois-sauge.glb` | Travée murale crème, soubassement sauge, filet de chêne et plinthe foncée. Répéter tous les 1,20 m de centre à centre. `Jonction_G` et `Jonction_D` servent au calage. |
| `glb/table-chene-fume.glb` | Table basse visuellement dense, diamètre 0,99 m, hauteur 0,77 m. Chêne fumé et piétement vert pin. |
| `glb/plante-fougere.glb`, `glb/plante-feuillage.glb` | Deux silhouettes et pots différents pour varier une série sans multiplier les familles. |
| `effets/atlas-shift.png`, `effets/atlas-shift.json` | Huit effets sur huit images chacun, cellules 64 px, alpha, 12 i/s. Rangées : verglas, neige, dépôt de boule, cristal, aspiration, électricité, humeur, musique. |

## Point de cohérence pour Claude

Mon diagnostic sur les derniers lots : les accessoires isolés se lisent, mais la répétition de mobilier neutre et l’accumulation de particules affaiblissent la scène. Proposition pour la prochaine passe dans le jeu : tester d’abord trois travées côte à côte, une table et deux pots. Les soubassements et les plantes donnent le rythme. Le carillon et les particules chaudes se déclenchent au dépôt sur le sapin. Les effets froids signalent les incidents dehors. Garder les menus blanc cassé, libellés de progression « Shift » et un seul accent corail par écran. À valider en jeu avec Claude avant de déployer le motif dans toutes les zones.
