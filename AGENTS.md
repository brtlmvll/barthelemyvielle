# AGENTS.md — règles communes (Codex, Claude, et tout autre agent)

Ce fichier est lu automatiquement par Codex. Claude le suit aussi. Il fixe les règles de travail sur le dépôt de barthelemyvielle.com. Bart (propriétaire) écrit en français : réponds-lui en français.

## Le site

- HTML/CSS/JS faits main, sans framework ni étape de build. Hébergé sur Netlify, publié depuis la racine du dépôt (`_headers`, `_redirects`).
- `index.html` : porte d'entrée à mot de passe (côté client, ce n'est pas une vraie protection). `main.html` : accueil animé CLVSTR.
- `projects/*.html` : pages projets générées par `tools/build_projects.py` à partir des données de `main.html` et de `assets/project-catalogue.json`. Modifier la source puis régénérer, plutôt qu'éditer les pages à la main. Voir `PROJECTS-HANDOFF.md`.
- `gc-shift/` : le jeu 3D « Garden & City — Shift » (noindex). Les livraisons Codex vont dans `gc-shift/codex/<sujet>/` avec un `LIVRAISON.md`.

## Règles

1. **Aucune publication en production sans l'autorisation explicite de Bart.** Pas de merge dans `main` ni de déploiement Netlify de ta propre initiative. En cas de doute, ajoute `[skip netlify]` au message de commit.
2. **Un chantier = une branche = une livraison.** Chaque livraison a un fichier `LIVRAISON.md` (ou une description de PR) : ce qui a changé, comment c'est vérifié, ce qui n'a pas été vérifié.
3. **Ne pas défaire le travail de l'autre agent sans le dire.** Si tu remplaces une version produite par Codex ou par Claude, écris-le dans le message de commit.
4. **Ne retirer ni ajouter un projet au portfolio sans l'accord de Bart.** Certains travaux ne sont pas les siens (ex. TOWN / Paraltar) et ont été retirés exprès.
5. **Pas de secrets ni de données personnelles nouvelles dans le dépôt.** Tout fichier à la racine est publié sur le site.
6. **Mobile d'abord.** Le site et le jeu doivent rester fluides sur téléphone ; vérifier à 390 × 844 au minimum.
7. **Fichiers internes.** Les fichiers de travail (`AGENTS.md`, `docs/`, `PROJECTS-HANDOFF.md`) sont redirigés hors du site public par `_redirects`. Tout nouveau dossier interne doit y être ajouté.

## Feuille de route

La stratégie en cours et la liste des chantiers numérotés sont dans `docs/STRATEGIE.md`. Avant de commencer un chantier, vérifie qu'aucune branche ouverte ne le traite déjà, et indique son numéro dans le nom de la branche et dans la livraison.

## Contrôles transversaux

Pour une correction touchant plusieurs pages, appliquer `docs/QA-SITE.md` : carte routes/scripts/sélecteurs, témoin par famille, cas SVG/galerie, cycle complet desktop et mobile, puis contrôle de la page signalée après publication. Ne pas étendre le résultat d'une page à une famille non examinée.

