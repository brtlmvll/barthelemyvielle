# T32 · galerie et séquence spatiale des lodges

Demande de Bart : consulter MASTER RÈGLES et avancer de façon autonome sans dériver. Relecture ciblée du socle, de C1 et de la méthode ; priorité conservée à la page réelle. Base T31 : `4229988685096547409d6e62016e52a27748ff47`. Aucun autre travail remplacé.

## Changements visibles

- Visionneuse : les quatre vues défilent sans fermer l’image. Boutons précédent/suivant, flèches clavier, compteur et retour au déclencheur. Les détails ouvrent leur source dans cette même galerie ; pas de multiplication artificielle des vues.
- Schéma d’un lodge après la vue du patio : bains privés à gauche, cour d’entrée centrale, habitat à droite. Légende lisible hors du dessin ; ses trois zones ouvrent la vue correspondante dans la galerie. Schéma de relations, sans cotes et sans certification des rendus.
- Note technique retirée du parcours visuel ; statut de concept non réalisé conservé. Lien de contact existant du studio ajouté, sans envoi de message.
- Correction des trois cadres : la flèche d’agrandissement était positionnée depuis un span sans boîte ; le conteneur est désormais un bloc. Retour de ligne du titre de schéma conservé sur mobile. Défilement de fond bloqué lorsque le dialogue est ouvert.

## Contrôle local

Source régénérée à l’identique ; quatre sources uniques. JavaScript vérifié par `node --check`. Accueil, catalogue public, en-têtes et redirections inchangés.

IAB desktop : ouvert au patio 02/04, flèche droite vers séjour 03/04 puis bains 04/04, bouton suivant vers paysage 01/04 ; précédent et Escape contrôlés. Focus rendu au patio.

IAB 390 × 844 : détail bains ouvre 04/04 avec mention de source, suivant retourne à 01/04. Séjour ouvert à03/04 ; scroll de fond hidden puis visible après fermeture ; tabulation vers précédent puis suivant. Quatre images chargées, pas de débordement ; les trois marques de zoom sont dans leurs images. Page mobile entière examinée après correction, schéma et légendes compris. Aucune erreur console observée. Schéma et page entière examinés à1280px ; trois liens de zones vérifiés (bains04/04, patio02/04, habitat03/04). En390px, cible bains44px et retour au bon bouton vérifiés.

## Limites

Le geste tactile est implémenté mais n’a pas été essayé sur téléphone physique. Le contrôle final du domaine reste à effectuer après déploiement. Images de T31 conservées, nom encore proposé, faisabilité non validée. Aucun nouveau lot IA ni nouveau style déduit de l’autonomie.

Coût non mesuré ; zéro appel de génération d’image.
