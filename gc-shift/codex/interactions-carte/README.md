# Missions, interactions et interface

Le passe et les autres étapes de services appelaient une fonction `charAnim` absente avant d’ouvrir leur dialogue. Ce blocage est supprimé : l’action utilise le repos disponible du rig, sans supposer la présence d’un clip Work. Le passe se contrôle désormais à l’entrée de la cuisine, hors de la table ; le palier se contrôle devant le local technique, sans exiger d’ouvrir ce local.

Une étape de mission active à portée prend la priorité sur un collègue voisin. Les portes sont enregistrées dès leur ouverture. La réception conserve les clients déjà installés, l’état de la chambre 07 et les débris déjà aspirés. La validation d’une mission ne peut plus attribuer deux fois sa récompense.

## Utilisation

- Clic direct sur un objet, marqueur, porte ou point de ronde à proximité ; E et le bouton Action restent disponibles. La consigne contextuelle est également cliquable. Les glissements et pincements ne déclenchent pas une action.
- Carte via le bouton Carte ou M. La partie se met en pause ; Échap ferme la carte. Zoom, recentrage, pièces nommées et liste d’objectifs sont disponibles. La carte indique la porte à ouvrir avant un objectif enfermé. La mini-carte permanente et son rendu à chaque image sont supprimés.
- Portraits d’approche, de dialogue et de duel agrandis et rapprochés du centre.
- Annonces de réussite sur un aplat vert foncé transparent avec texte clair, sans halo blanc.

Les répliques du staff, des voyageurs, des services et des missions ont été réécrites autour d’un humour de métier sec ; les objectifs restent explicites. Le corpus révisé est archivé dans `dialogues.json`. Le son reste activé par défaut.

## Vérification

Tests automatisés : état de réception et sauvegardes partielles ; porte enregistrée immédiatement ; récompense unique ; pont d’animation réel utilisé par les missions ; priorité d’un objectif sur un PNJ voisin ; clic 3D, murs, portée, cible obsolète, glissements/pincements/annulations ; carte à la demande ; cinq quêtes et reprise de leur progression.

Parcours navigateur avec sauvegardes locales de test isolées : clic sur le marqueur du passe, validation du palier avec E, passage à « retourner voir Gonzalo », porte de la chambre 12 puis rechargement, récupération de l’objet et annonce « Mission accomplie », achat d’une compétence et annonce verte. Carte consultée, zoomée et fermée au clavier ; interface vérifiée à 390 × 844 et 320 × 568. Le parcours de la chambre 12 n’a produit aucune erreur console. Pas de test sur téléphone physique ni de parcours intégral des neuf missions principales dans cette passe.
