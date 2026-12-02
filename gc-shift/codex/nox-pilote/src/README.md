# Reconstruire le pilote

Python 3.9 ou ultérieur. Installer les dépendances de `requirements.txt`, puis lancer `python src/build_nox_green.py` depuis le dossier du lot. Le script écrit `nox.glb` et `manifest.json` dans ce dossier.

`noam-base.glb` est la base de rig déjà livrée dans `gc-shift/codex/duo/glb/noam.glb` sur `codex-assets`, commit `598aa34e608fc86aa57dbb870c551dd1238ff0a6`. Les volumes d'origine du corps sont réutilisés ; la veste, les poches, les éléments de cheveux et les chaussures sont construits en géométrie. `motions.json` contient les six nouveaux clips. `Idle` et `Walk` sont repris de la base.

Modifier les dimensions et matériaux dans le générateur, reconstruire, vérifier le GLB puis contrôler les vues et animations avant de remplacer la version du jeu.
