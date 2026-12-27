# Stratégie réseau et revenus — V1 (11 décembre 2026)

Objectif de Bart : le site sert d'abord le réseau, puis l'argent. Document de référence complet (avec les cibles et les questions ouvertes) : document Claude « Stratégie réseau et revenus — V1 », à demander à Bart. Ce fichier en garde l'essentiel pour les agents.

## Positionnement

Trois choses que presque personne n'a ensemble : des identités tirées de la matière (scans de lichen, mousse, roche), un ancrage montagne et hôtellerie dans les Pyrénées, et un jeu 3D jouable dans le navigateur (GC Shift) construit par un directeur artistique avec deux IA.

## Les paris

0. **Poste de DA chez Garden & City** (prioritaire) : Codex prépare le dossier de décision (réalisations réelles, concepts séparés des réalisations déployées). Les autres paris deviennent des compléments. À régler avant : droits de réutilisation de GC Shift hors de l'hôtellerie concurrente, clause d'activité indépendante hors secteur, accord pour diffuser publiquement le travail Garden & City.
1. **Le jeu de l'hôtel** (dépend du pari 0) : GC Shift devient un format vendable, un jeu d'accueil pour les saisonniers des hôtels et stations de montagne.
2. **Bibliothèque de matières** : licence des scans pour le textile et les surfaces, packs de textures en vente, Stonefield comme vitrine.
3. **Construire en public avec deux IA** : journal de bord public, ateliers « DA + agents IA » pour agences et écoles.
4. **Le mot de passe devient une invitation** : un code par prospect, page d'accueil adaptée, mesure de qui est venu.
5. **Pochette en abonnement** pour les labels indépendants (99 Cts Records, Smthg Smthg Rcrds…).

## Chantiers techniques

Statut : `à faire` tant que Bart n'a pas validé le chantier. Les décisions ouvertes bloquent les chantiers marqués (D).

| N° | Chantier | Pari | Statut |
| --- | --- | --- | --- |
| T1 | `robots.txt` et `sitemap.xml` (pages publiques seulement, jeu exclu tant qu'il est noindex) | base | fait (PR 22, mergée le 11/12) |
| T2 | Images de partage 1200 × 630 avec dimensions sur l'accueil, `stonefield.html` et le jeu ; canonical sur `main.html` | base | fait (PR 22) |
| T3 | Mesure d'audience sans cookies (Plausible ou équivalent) | base | en attente : GoatCounter branché, inactif tant que le nom de compte n'est pas renseigné (PR 22) |
| T4 | Accueil public ; la porte à mot de passe ne garde que les pages ciblées | 4 | à faire (D : public ou privé) |
| T5 | Codes d'invitation `?pour=<code>` : page d'accueil adaptée (3 projets choisis, message), code transmis à la mesure d'audience | 4 | à faire |
| T6 | Page « Shift » : le jeu, une bande-annonce, comment il a été fait | 1, 3 | à faire (D : accord Garden & City) |
| T7 | Page d'offre « Le jeu de votre hôtel » avec un exemple jouable | 1 | à faire |
| T8 | Page « Shift log » : journal de bord à partir des `LIVRAISON.md` | 3 | à faire |
| T9 | Stonefield en vitrine de la bibliothèque de matières (lien vers la vente) | 2 | à faire |
| T10 | Inscription à la lettre « Field note » | partage | à faire (D : outil d'envoi) |

## Point d'avancement (11 décembre 2026, 18 h)

- Mergé : PR 22 (T1, T2, T3 en attente du compte GoatCounter), PR 23 (composition de l'accueil, horloge retirée), PR 24 (une seule typographie, site en anglais, page Information avec une ligne de disponibilité et sans téléphone, rôles sur les pages projets).
- Manque encore : lien LinkedIn, années des projets, nom de compte GoatCounter.
- Ouvert : PR 21 (ce fichier et `AGENTS.md`).
- Dossier de décision « poste de DA Garden & City » : préparé par Codex hors du repo (dossier GC Présentations sur le Mac de Bart). Statut à confirmer par Codex.

## Décisions ouvertes (à Bart)

- Garden & City (employeur) : le jeu peut-il être montré publiquement sous ce nom ? Qui détient les droits de GC Shift ?
- Le site devient-il public ?
- Quel revenu visé, et à quelle échéance ?

## Direction actuelle · 18 décembre 2026

Bart demande le recentrage Work / Studies / Information et le retrait de Stonefield du parcours public. Le T9 historique ci-dessus ne vaut pas instruction de réintroduire cette rubrique. Les médias et sources d’archive restent conservés. La V2 physique est arrêtée ; les contours V1 et les liens directs sont la référence. La porte Les pièces est autorisée en production, avec les quatre correctifs et des mouvements légers. Le refus des arrondis corrige leur substitution technique : conserver les tracés, pas les remplacer par des boîtes à coins ronds.

## T31 · page masquée des lodges (19 décembre 2026)

Demande explicite de Bart dans GC CLONE : commencer un projet masqué sur le site. Page dédiée `/projects/en-creux.html`, nom de travail et statut d’étude non réalisée. Absente des index Work / Studies, du catalogue public et du sitemap ; noindex dans la page et les en-têtes. Branche `codex/t31-lodges-unlisted`, livraison et aperçu distincts de la production. Source : `assets/project-drafts/en-creux.json` ; génération ciblée : `python3 tools/build_projects.py --draft en-creux`. Aucun autre projet ou prototype remplacé.

## T32 · affiner la page des lodges

Passe autonome demandée par Bart après relecture MASTER : galerie continue des quatre vues, schéma de relations spatiales d’un lodge, texte allégé, lien de contact et corrections de cadres/mobile. Images, nom de travail, exclusion des index et source dédiée conservés. Branche `codex/t32-lodges-gallery-sequence`. Le schéma reste une étude de principe ; pas de nouvelle génération IA.


## T34 · direction web des lodges

Refonte de la mise en scène de la page masquée : ouverture paysage, chapitres visuels, six recadrages, signe et pictogrammes SVG, applications d’identité natives. Architecture, quatre sources photo et exclusion des index conservées. Branche codex/t34-lodges-art-direction.

## T35 · architecture récente et scènes habitées des lodges

Demande actuelle de Bart : sélectionner les récents et les intégrer à la page masquée. Architecture38 et master47 découpé en deux images ; portraits refusés exclus, titre de travail et statut non réalisé conservés. Branche codex/t35-lodges-recent-scenes.


## T36 · lodges plein cadre

Correction demandée par Bart : flux photographique dense, crops paysage/portrait, texte compact et étude spatiale/identité dans un volet. Sources38/47/48 conservées ; aucune génération IA. Branche codex/t36-lodges-fullbleed-flow.


## T37 · patio visible et trois vues complémentaires

Bart demande plus d’images et une planche de trois vues, puis signale le patio absent. Vue49 dédiée et trois découpes natives intégrées, architecture et scènes précédentes conservées ; dix sources dans le lecteur. Branche codex/t37-lodges-dedicated-courtyard.


## T38 · deux accès verrouillés

Demande explicite de Bart : lodge visible dans Work, champ de code dans sa vignette ; Rockaedron en section verrouillée. Réemploi du code Rock, porte éditoriale navigateur et session. Nouvelle source assets/private-entries.json, génération ciblée --private-entries. L’ancienne exclusion de Work est remplacée dans ce périmètre. La grande ouverture alternative48 est conservée dans le volet d’étude. Branche codex/t38-private-work-entries.

## T39 · détails MJ intégrés aux vues existantes

Trois détails sélectionnés dans les derniers rendus personnalisés : seuil A3, contact pierre/verre B4, assise de sauna C4. Recadrages mécaniques ; aucune génération IA. Seuil et échange en regard, diptyque pierre/bois après les bains. Cadrages adaptés à 390 × 844 et 1280 × 900 ; lecteur à treize sources. Les vues principales et les accès T38 sont conservés. Branche codex/t39-lodges-mj-details.

## T40 · lieu prioritaire, répétitions retirées

Bart refuse la répétition de deux scènes d’échange, les visages trop présents et les légendes. Les trois vues dominées par les visages sortent du parcours et du lecteur ; sources conservées. Patio et seuil, bains et sauna, détails puis logement sans personne. Seules les présences de dos et le détail du bras restent dans le parcours principal. Aucun texte posé sur les photos ; lecteur à neuf images, dans l’ordre du récit. Branche codex/t40-lodges-editorial-selection.


## T41 · maison de groupe et vignette animée

Demande explicite de Bart : commencer la page du nouveau bâtiment unique pour groupes, actualiser la vignette Work en GIF et publier. Page En creux remplacée par cette étude ; version T40 des lodges conservée dans projects/en-creux-lodges.html et sa source dans docs/archives/en-creux-t40.json. Façade12, patio06, hammams13A/13B, sauna03 et identité native provisoire. Code et contours des cartes conservés ; GIF arrêté hors écran ou mouvement désactivé. Aucun portrait ni cuisine08 rejetée. Le séjour accepté, les trois chambres et le raccord du hammam secondaire au plan restent à résoudre. Branche codex/t41-group-house-gif.


## T42 · sous-menu des deux projets d’hospitalité

Bart demande Work → choix des deux projets → retour au choix. Nouvelle page hospitality.html derrière le même accès existant ; cartes vers les lodges conservés et la maison de groupe. Liens de retour en tête des deux pages. Correction du décorateur de porte : prendre aussi les balises body avec classe. Vérificateur et portée d’accès conservés. Aucun nouveau lot d’images dans ce lot web.


## T43 · vues16 intégrées

Bart demande de pousser intelligemment les deux nouvelles vues. Patio16B et hammam16A remplacent06/13A dans le parcours, avec cadrages paysage et ancien corpus conservé. Détail de dalle issu16A, ouvrant sa propre source dans le lecteur ; ordre spatial et lecteur alignés, sauna entre les deux hammams. GIF Work actualisé avec façade et patio. Les écarts de menuiserie/filtre extérieur sont indiqués dans le volet d’étude ; aucune continuité métrique revendiquée. Sous-menu T42, codes et ancienne page lodges conservés. Branche codex/t43-group-house-photo-upgrade.


## T44 · retour aux matières

Bart refuse les éléments vectoriels de bas de page et demande une passe sur la méthode et le rendu artificiel. Planche, monogramme et cartouche retirés du parcours maison de groupe ; fichiers conservés. Trois détails photographiques sourcés : dalle du hammam16A, frise du patio16B, banc d’un essai objets04. Le banc reste une étude séparée, la marque reste à concevoir. Lecteur relié à la bonne source et limité par la résolution native. Aucune nouvelle génération ; architecture principale, navigation et GIF inchangés. Branche codex/t44-material-editorial.


## T45 · maison complète en images

Bart demande une autre vue extérieure, une chambre, un séjour avec grande fenêtre et la reprise de la façade d’introduction. Quatre images19A–D générées depuis une organisation commune proposée ; cadrage des pièces et des ouvertures contrôlé, sans continuité métrique certifiée. Nouvelle séquence : façade, séjour, patio/chambre, hammam/sauna, retour extérieur, détails. Le petit hammam antérieur reste accessible dans le volet d’étude ; sources conservées. Work, sous-menu et partage suivent la nouvelle façade. Branche codex/t45-complete-house-views.


## T47 · détails MJ existants

Trois sources MJ de Bart relues et intégrées : pluie/ardoise en bande après patio/chambre, verre embué et joint bois/lin après les bains. Les sources restent des études de matières et d’atmosphère ; leurs écarts de plan ne deviennent pas la géométrie du bâtiment. Recadrages mécaniques seulement, aucun appel IA. Navigation, accès, vignette et vues principales conservés.


## T48 · façades et arrivée

Le refus de Bart vise le parement et le sol. Les deux extérieurs22 reprennent les faces diagonales en assises horizontales et dessinent un palier/approche en pierre. Le gravier généré trop répétitif est écarté ; sol forestier conservé hors chemin. Tous les dérivés d’entrée sont raccordés aux nouvelles vues, sans modifier la structure de pageT47.


## T49 · vues23 demandées par Bart

23B remplace l’ouverture et ses dérivés ;23A est la seconde vue extérieure. Raccords variables déclarés, sources22 conservées. Reprise distincte de deux identités : lodges indépendants et maison de groupe ; aucun nom/logo publié comme choix acquis.


## T51 · hospitalité raccordée au portfolio

Bart demande de publier les retouches27A/27B, de reprendre les menus et de supprimer le vert sombre. Façade, bain, partage et vignette animée actualisés ; ancien corpus conservé. Les deux projets ont le même bandeau Work / Studies / Information / Rockaedron, un retour au choix et deux liens de projet avec état courant. Porte papier/noir, sans voile vert. Rockaedron mène à sa porte existante, sans second formulaire dans le menu. Sources et générateurs dédiés modifiés ; aucune nouvelle image IA dans cette passe web.



## T56 · Nikoichi et trois accès privés

Demande directe de Bart : publier Nikoichi avec la porte clvstr comme Hospitalité, et proposer Hospitalité / Rockaedron / Nikoichi. Nouvelle page de fiction personnelle issue de PR74 ; logos natifs existants et carte de travailR7 datée, pas de nouveau canon ni renduIA. Trois accès directs sur la porte principale, accueil, Work, Studies et pages d’entrée privées ; sessions distinctes et vérificateur existant conservés. Les pages Hospitalité en cours restent inchangées ; leur menu partagé reçoit les trois liens via le script d’accès. Base692ef17 et retouches Lodges préservées. Porte côté navigateur, pas confidentialité serveur.


## T63 · navigation des fiches projets et Studies · aperçu

Cycle d’amélioration autorisé : les trois destinations existantes Hospitality / Rockaedron / Nikoichi sont proposées dans les29fiches qui les omettaient (21projets et8Studies). Les index, Sucre Glace et portes existantes sont conservés. Une source commune tools/portfolio_navigation.py applique uniquement l’en-tête et ses ressources ; commande ciblée python3 tools/build_projects.py --navigation-only. Le générateur générique réutilise le même décorateur. Aucun contenu de page, sélection, rôle, image ou mécanisme d’accès modifié.

La hauteur réelle de l’en-tête règle le décalage d’ancre, pour éviter de cacher le début des galeries sur mobile. Mesure initiale et ResizeObserver, aucun gestionnaire de défilement ni boucle d’animation. Branche codex/t63-project-navigation ; brouillon uniquement, sans publication autorisée. PR93 est une proposition d’images TRENDT distincte : préserver ce menu lors de sa future intégration et relancer la commande ciblée après génération.



## T62 · TRENDT, originaux Bark retrouvés · aperçu

Cycle d’amélioration autorisé du portfolio. La photo éditoriale Bark utilise l’original984×1504 sans le cadre noir de l’ancienne présentation ; un détail natif2000×1600 termine la séquence. Les autres vues, rôles, texte et vignette Work sont conservés. Source dédiée assets/project-drafts/trendt.json et génération ciblée python3 tools/build_trendt.py. Branche codex/t62-trendt-bark, aperçu seulement ; aucun accord de publication déduit. Aucun rendu IA.




## T64 · lisibilité et arrivée Boutique Sucre Glace · brouillon

Suite au cycle UX demandé par Bart : sous-titre Terrazzo subordonné aux chapitres, planche murale mobile sur toute la largeur utile et centrée, un seul décalage d’ancre calculé depuis le menu réel. Sources et générateur ciblés conservés. Images, mosaïque3×2, ordre et galerie16images inchangés. Branche codex/t64-human-ux. Contrôle syntaxique effectué ; contrôle visuel final desktop/mobile encore à faire, navigateur indisponible dans cette session. Aucune publication autorisée/déduite pour ce nouveau lot.

Raccord networking : lien Save contact dans Information, fichier VCF issu du kit Branding actuel, avec nom/métier/email/site déjà publics. Signature mail et support partageable restent des fichiers Branding, pas une nouvelle page concurrente. Aucun numéro de téléphone ajouté.



## T65 · Sucre Glace : stylescape HD et affiche entière · aperçu

Relais direct MASTER/Bart : composite PSD original13149×3555 exporté sans recadrage ; vue entière2560px et détail natif HD à la demande. Agrandir cible l’ID stylescape plutôt qu’un index fixe ; zoom et retour à la vue entière. Affiche proportionnée à la hauteur réelle du menu et du viewport. Ordre/cadrages v4 conservés depuis la coordination, PR96 et galerie/ancres préservés. Aucun analytics activé. Branche codex/t65-sg-hd ; aperçu uniquement, pas de publication déduite.



## T66 · Kit corrigé publié et relié à Information

Demande directe de Bart : mettre le kit corrigé en ligne, liens projets réels et contact téléchargeable. Page /contact/ issue du témoin kit-da-v2 après correction RB-0134 : images à fond perdu sans bandes, ratio des sacs et anses conservés. Réemploi des actifs publics TRENDT/Sucre Glace et de la police ; seule photo De Saint Aise extraite sans transformation de son SVG source. Information reçoit un lien Présentation. Même VCF public existant, aucun nouveau formulaire, script ou tracking. Les projets et la sélection Work restent intacts. Branche codex/t66-kit-live.


## T67 · aperçu de partage dédié au kit · brouillon

Le kit public utilisait og-cover.jpg, illustration générique sans nom ni les trois projets présentés. Nouvelle composition native1200×630 reprenant la DA et les trois actifs corrigés ; aucune nouvelle image IA. Complète Open Graph et les balises de carte avec URL canonique, taille et alternative. Corps visible de /contact/ inchangé ; portée limitée aux métadonnées et au nouvel actif. Aperçu local examiné1280×900 et390×844, résultat des messageries/réseaux non testé. Branche codex/t67-kit-share, pas de publication autorisée/déduite.
