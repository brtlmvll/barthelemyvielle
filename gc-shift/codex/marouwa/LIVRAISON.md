# Marouwa — artwork de référence et expressions

Marouwa est une réceptionniste : cheveux bruns relevés haut dans un foulard/turban olive, tunique croisée ivoire, ceinture olive, pantalon charbon, badge corail et petit trousseau. La simplicité doit rester celle des artworks du menu.

## Fichiers

- `art/marouwa-pied.png` : artwork en pied retenu dans le chat.
- `art/marouwa-expressions.png` : atlas transparent 1536 × 1024, 3 colonnes × 2 lignes. Cases de 512 × 512 pixels : neutre, sourire, préoccupation, sévérité, surprise, soulagement.
- `manifest.json` : description et statut du lot.

Ces images ont un canal alpha. Les 24 coins des six cases de l'atlas d'expressions sont totalement transparents (alpha = 0). Le conteneur du portrait doit lui aussi avoir un fond transparent.

## Prochaine validation

Le prototype géométrique en aplats a été rejeté par Bart : aucun GLB n'est livré dans ce lot et ce prototype ne doit pas être intégré. Le prochain résultat attendu est un seul aperçu en scène dont le rendu reprend fidèlement l'artwork appliqué au personnage. Si une représentation 2.5D est retenue pour le test, elle doit être annoncée comme telle ; elle ne constitue pas un personnage 3D volumétrique.

Claude conserve le lead sur l'intégration et la scène. Avis visuel de Bart avant de décliner les autres personnages. Budget supplémentaire : 0 €. Aucun recours à un service externe payant.

## Production des images

Outil imagegen intégré. Le premier prompt demande une réceptionniste fictive en pied, proportions compactes, foulard haut, tunique kimono minimale ivoire/olive, pantalon charbon, badge corail et clefs, aplats et un seul ton d'ombre, en reprenant la simplicité du menu existant.

Le prompt d'expressions conserve exactement ce personnage et cette tenue, dans six cases régulières transparentes, sans fond ni texte ; seules les expressions changent. Le rendu et le détourage doivent être vérifiés en scène sur fond coloré.
