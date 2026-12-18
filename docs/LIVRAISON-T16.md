# T16 · porte « Les pièces »

Piste 02 de la planche générée demandée par Bart. Choix écrit dans le fil : « les pièces ». Aperçu séparé avant toute nouvelle publication de la porte.

Trois blocs : matière existante, signature et accès. Archivo local étendu, noir/ivoire, masques tirés du système V1. La matière est un scan MOSS déjà publié ; aucune nouvelle image de projet. Le champ conserve le même contrôle d'accès et mène au même accueil. Formulaire au clavier, label visible, état d'erreur annoncé. Aucun halo, morphing, grain animé ou boucle au repos.

Source de la porte avant retouche conservée dans la sauvegarde V1 avant T15. La planche générée est une proposition ; elle n'est pas injectée comme image dans la page. Contrôles de rendu et de formulaire consignés dans la description de PR et le suivi local. Coût non mesuré.


## Correction et publication autorisées · 18 décembre

Bart demande explicitement de corriger les quatre points Claude et de remplacer la landing en production. L'ancienne porte est sauvegardée dans `codex/backup-before-gate-20261218`, base 57ff0fe, et localement dans le suivi CREA.

- Paysage bas : signature et matière à gauche, formulaire complet à droite.
- Portable 1280 × 720 : largeur, proportions et espaces verticaux contenus pour tenir à l'écran.
- Zones sûres : padding calculé avec les quatre `safe-area-inset-*`.
- `bv-wipe` nettoyé à l'arrivée et avant l'entrée ; pas de rideau hérité après le mot de passe.
- Erreur : région live initialement vide, texte renseigné à l'échec, `aria-invalid`, remise à zéro sur saisie.
- Espacement des trois blocs augmenté. Contours CSS organiques, sans ressource de découpe SVG dans un calque mobile.
- Arrivée de 620 ms, léger décalage au survol / focus, aucune boucle au repos. `prefers-reduced-motion` coupe ces mouvements.

La retouche remplace la proposition Codex précédente. Source MOSS, Archivo et contrôle d'accès existants conservés. Aucun appel Claude ni génération d'image dans cette correction. Work / Studies PR34 reste un lot séparé.

Contrôles Chrome sur l’aperçu : 1280 × 720, 844 × 390, 390 × 844, 320 × 568, 568 × 320, 1259 × 624, 1440 × 900. Aucun débordement horizontal ou vertical. ENTER reste visible : bas à 549 px sur le portable et 242 px en paysage. Erreur, focus, reprise de saisie et entrée au clavier contrôlés. L’accueil montre ses trois blocs sans classe `bv-enter`. Survol puis sortie : déplacement −4 px puis retour à 0, sans masque perdu. Itération d’arrivée unique de 620 ms ; réduction du mouvement et zones sûres contrôlées dans le CSS. Les insets d’un vrai iPhone et son clavier ne sont pas simulés par un simple viewport. Aucune mesure FPS ni conclusion iPhone physique. Safari sera distingué selon le contrôle réellement effectué après publication. Coût non mesuré.
