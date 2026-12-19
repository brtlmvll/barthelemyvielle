# T31 · page masquée des lodges

Demande : commencer le projet des lodges dans le site, masqué du parcours public. Base vérifiée : main `5dc7bf85702fc3211d424163e592563c409e74ce`. Branche : `codex/t31-lodges-unlisted`.

## Livré

- `/projects/en-creux.html` : ouverture paysage, patio, détails, séjour, bains et identité proposée. Le nom reste provisoire ; le projet est présenté comme une étude non réalisée.
- Quatre images existantes compressées en WebP, sans recadrage des masters ni nouvelle génération. Détails et vignette en fenêtres SVG non destructives.
- Navigation par chapitres et agrandissement natif des images, Escape et fermeture au bouton.
- Page absente de main, des index Work / Studies, du catalogue public et du sitemap. Meta robots et en-têtes noindex prévus pour la page et les médias. Une page non répertoriée reste accessible par son lien : aucune authentification serveur ajoutée.
- Source dédiée `assets/project-drafts/en-creux.json`. Régénération ciblée : `python3 tools/build_projects.py --draft en-creux`. Cette commande ne régénère pas les index publics existants.

## Vérification

Régénération identique, onze ressources locales présentes, six ancres résolues, quatre images chargées après parcours. Examen desktop 1280 px et page entière à 390 × 844 sans débordement. Visionneuse patio desktop ouverte/fermée par Escape ; bains mobile ouverts/fermés par bouton, focus rendu au déclencheur. Pas d’erreur console observée. Le titre d’ouverture a été réduit et relevé, puis réexaminé : les trois lodges restent visibles. Page complète desktop également examinée. L’aperçu Netlify est construit avec succès mais réclame un compte invité (protection observée).

## Limites

Pas de nouvelle validation architecturale, de client ou d’exploitation inventés. Les images gardent leurs limites de réalisme et de résolution (environ 1600 px). Pas de contrôle sur téléphone physique ni Safari. Pas de remplacement du travail d’un autre agent ; aucun changement d’accueil, de catalogue ou d’autre page projet. Publication limitée à cette page non répertoriée, selon la demande actuelle de Bart « un projet masqué sur le site ». Le domaine sera contrôlé après déploiement. Aucun ajout aux index publics.

Coût non mesuré. Zéro appel de génération d’image.
