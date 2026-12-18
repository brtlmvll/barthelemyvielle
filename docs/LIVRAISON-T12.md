# T12 · V1, mouvements légers et publication

18 décembre 2026. Bart autorise la mise en ligne après amélioration des animations et sauvegarde de la V1 actuelle. L’échelle, la position et une faible rotation sont conservées ; la fluidité est prioritaire.

## Résultat

- Survol : échelle jusqu’à 1,022, soulèvement de 5 px, réponse directionnelle latérale jusqu’à 3 px et rotation jusqu’à 0,85°. Retour amorti, sans rebond artificiel.
- Scroll : translation verticale de quelques pixels et très faible inertie angulaire ; légendes et zones de liens fixes.
- La composition, les silhouettes, les médias et les liens de la V1 sont conservés. Aucun contenu de la V2 n’est repris.

## Travail de performance

- Les masques SVG sont fixes une fois l’entrée terminée : aucun recalcul de contour permanent.
- Les mesures de géométrie sont regroupées après scroll, resize ou changement de contenu ; aucun calcul de mise en page dans pointermove.
- Les interpolations ne traitent que les surfaces visibles. La boucle requestAnimationFrame s’arrête au repos, en pause et dans un onglet masqué ; un seul timer attend le prochain visuel du diaporama.
- La promotion de composition est limitée aux surfaces en mouvement ou survolées, puis libérée.
- Le lissage est une transition native de la transformation composée : le survol demande une mise à jour de cible, pas une boucle JavaScript image par image. Au scroll, les événements sont regroupés par frame et le retour est délégué à la même transition.
- Les visuels déjà préchargés ne sont pas préchargés à nouveau ; les réponses tardives ne remplacent pas la sélection courante.
- Le diaporama reste stable pendant le survol, le focus et le défilement amorti ; il reprend au repos à une cadence réduite, pour éviter de décoder/changer un visuel au milieu du geste.
- Motion off et la préférence système de réduction du mouvement neutralisent toutes les transformations.

## Sauvegarde

V1 complète avant publication : `b90686fb2a8aaed36c979820eaf9e27e141bf579`, branche `codex/backup-v1-before-motion-20261218`. Les deux fichiers d’origine sont également conservés dans le dossier local `site-monetize-me/sauvegardes/2026-12-18-v1-avant-animations/`.

## Validation

`node --check assets/living-surfaces.js` et `node docs/tests/motion.test.cjs` : amplitudes, retour au repos, géométrie en cache, masques statiques, arrêt au repos, pause, réduction du mouvement, onglet masqué, amortissement du scroll et timer unique.

L’aperçu puis la production font l’objet d’un contrôle navigateur séparé : survol, déplacement du pointeur, retour au repos, scroll, clic projet, pause et rendu mobile. Le diagnostic optionnel `?motion-debug=1` expose uniquement des compteurs locaux de travail par frame et d’activité ; aucune donnée n’est transmise.

Coût : non mesuré. Aucune génération d’image. Aucun changement de confidentialité ni de domaine.
