# Coheld · proposition (copie de travail du design)

Copie de la maquette Coheld (`coheld/`) faite le 2026-12-10. **Toutes les propositions de design se font ici** ; la maquette d’origine `coheld/` reste figée (1:1 avec le site, plus le système de design v4). Méthode : workflow itératif du Drive (« Coheld Design System / v4 - Claude », fichier 04) : audit, références, petites modifications, retour de Louis, on recommence.

Adresse : https://creation-maquette-hx.pages.dev/#coheld-proposition

---

_Ce qui suit vient de la maquette d’origine et vaut aussi pour la copie (chemins relatifs à `coheld-proposition/`)._


Chaque page `coheld/<nom>.html` est une copie statique d'une page du vrai site Coheld : même structure, mêmes classes, mêmes feuilles de style. Elle ne contient aucun script de l'application, donc elle ne fait rien quand on clique (formulaires et boutons inertes, liens vers les autres pages de la maquette).

Le menu de gauche de la planche est dans `board.js` (`const groups = [...]`).

## L’application une fois connecté (`app-*.html`, 28 décembre 2026)

50 écrans, en tête du menu de la planche. Ils remplacent les 42 copies `live-*` de l’application en ligne, retirées le même jour (elles restent dans l’historique, commit `e55d66a`). Les groupes « Avant : … » montrent les propositions plus anciennes.

| Pour changer… | Modifier |
|---|---|
| une couleur, un espace, une hauteur de bouton | `ds/tokens.css` (`--composant`, `--a-decider`, `--sp-*`, `--h-court/normal/grand`) |
| une taille ou un style de texte | `ds/css/typo.css` |
| la place ou la forme d’une pièce | `ds/css/application.css` |
| un geste : copier, dire ce qui s’est passé, annuler, demander avant, corriger un champ, filtrer, chercher | `ds/application.js` (la liste des attributs `data-…` est en haut du fichier) |

Les pièces sont montrées dans `app-systeme.html`. Les règles complètes et la liste de contrôle sont dans `REGLES-ECRANS.md`. En résumé :

- Fond blanc pour le travail, noir pour le menu. Le gris clair est réservé à ce qui se touche : bouton, mot réglable, champ, phrase à copier.
- Le rouge veut dire « à vous de décider » (et, une seule fois, « effacer pour de bon »). Bouton, petite étiquette ou dossier d’équipe, jamais un bandeau.
- Une seule action forte par écran. Boutons de 36, 44 ou 52 px. Aucun texte sous 14 px.
- On lit la chose avant d’en décider : le texte est là, les boutons sont au pied de la feuille.
- Un projet montre tous ses textes à gauche et celui qu’on lit à droite : on passe de l’un à l’autre en un clic. Là où l’on est, la ligne est noire. Sur téléphone (moins de 700 px), la liste d’abord, puis le texte seul.
- Quand plusieurs choses attendent, répondre affiche la suivante. Seules les notes qu’on a écrites soi-même se valident ensemble.
- Tout geste répond là où il a été fait, avec « Annuler ». Ce qui ne se défait pas demande avant.
- Un champ a un contour gris bien visible. À corriger, il a un contour noir et une phrase qui dit quoi faire, juste en dessous. Pas de rouge.
- Un état n’a qu’un nom : validé, en cours, à décider, refusé, dépassé.
- Un réglage est une phrase dont on change un mot. Un compteur à zéro ne s’affiche pas.

Où est passé le contenu des anciens écrans : la réception et ses décisions sont sur l’accueil ; la page des fichiers d’un projet est la liste du projet lui-même ; la mémoire et la recherche rapide sont dans Recherche ; « Mon équipe » et « Mes connexions IA » sont dans Équipe et accès ; le menu du compte est dans Réglages ; les indicateurs sont dans Administration ; les fenêtres sont devenues des pages.

Limite : Karim et Léa ont leur accueil, leur projet et leurs textes. Équipe, Recherche et Réglages montrent encore ceux de Camille.

## Où changer quoi

| Pour changer… | Modifier | Effet |
|---|---|---|
| une couleur | `ds/tokens.css`, palette `--c-*` | toutes les pages : les 23 feuilles et les styles écrits dans les pages n'utilisent que ces jetons |
| fonds, encres, filets, ombres, arrondis, espacements, polices | `ds/tokens.css`, jetons d'usage (`--paper`, `--ink`, `--radius`, `--shadow-panel`…) | toutes les pages |
| le style d'un composant | `ds/css/<feuille>.css` (copies de `app/src` du site) | toutes les pages qui chargent cette feuille |
| la palette industrielle (rouge métal, rouge et orange verriers, anthracite), les dégradés métal/verre, le prix | `ds/tokens.css` (`--c-red-metal`, `--c-red-glass`, `--c-orange-glass`, `--c-anthracite`, `--*-gradient`, `--price`) | dossiers en verre de toutes les pages, prix de l'accueil, rendus `.mat-*` |
| une icône ou un petit dessin | `ds/icons.js` | partout où `<svg data-i="nom">` l'utilise |
| la barre du haut de l'application | `ds/kit.js` (`TOP`) | toutes les pages de l'application |
| le connecteur pour agents IA | `ds/connecteur.css` | les 9 pages `mcp-*` |

`ds-overview.html` (« Jetons et composants ») montre la palette, la palette industrielle, les jetons, les polices, les formes et toutes les icônes, lus en direct dans ces fichiers.

### Système de design v4 (Drive « Coheld Design System », dossiers v4 - Maquette et v4 - Claude)

- Palette principale réduite à 10 jetons. Bleu, vert, violet et ambre sont retirés comme couleurs Coheld ; ils restent définis seulement pour les logos et quelques états du site réel.
- Palette industrielle : matière, jamais de grand aplat plat, au plus un rouge métal ou verre par vue, toujours avec le mot du statut.
- Dossiers : verre noir (personnel), verre rouge (équipe), verre orange (archivé), dos anthracite. Leurs dégradés sont partagés (`window.COHELD_DEFS` dans `ds/icons.js`, posés une fois par `ds/kit.js`).
- Prix de l'accueil en orange verrier : jeton `--price`, classe `.price-grad` (`ds/css/materials.css`).
- Icônes redessinées : `cb-file-src`, `dessin`, `es-status-deduite`, `lp-panel-icon`, `lp-pop`, `unplug`, nouvelle icône `file` ; fichiers `vf-file-4/6/8` recolorés sans bleu, vert ni violet.

## Fichiers

- `ds/app.css` : feuille commune, dans l'ordre du site (polices, jetons, puis `base`, `components`, `styles`, `shell`, `memory`, `home`, `brand`, `login`, `errorBoundary`). Chaque page ajoute ensuite ses feuilles propres, comme le site.
- `ds/fonts.css`, `ds/fonts/` : Space Grotesk, Instrument Sans, Geist, Geist Mono.
- `ds/img/` : logos des agents, images de la page « Ce qu'on entend », vidéo de démonstration.
- `ds/css/materials.css` : rendus métal et verre (`.mat-*`) et prix (`.price-grad`), à partir des jetons.
- `ds/kit.js` : dessine les icônes, pose les dégradés partagés des dossiers, construit la barre du haut (`<header data-part="app-top" data-on="/projects" data-badge="12" data-avatar="C">`), ouvre une page déjà défilée (`<body data-scroll>`), rend la maquette inerte.

## Vérification

Les 79 pages ont été comparées pixel par pixel aux captures du vrai site (1280 px de large). Différences restantes : moins de 0,1 % des pixels sur chaque page, sauf les animations en boucle (vidéo de démonstration de l'accueil, reflet du bouton de connexion).
