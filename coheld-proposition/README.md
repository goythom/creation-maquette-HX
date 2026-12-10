# Coheld · proposition (copie de travail du design)

Copie de la maquette Coheld (`coheld/`) faite le 2026-12-10. **Toutes les propositions de design se font ici** ; la maquette d’origine `coheld/` reste figée (1:1 avec le site, plus le système de design v4). Méthode : workflow itératif du Drive (« Coheld Design System / v4 - Claude », fichier 04) : audit, références, petites modifications, retour de Louis, on recommence.

Adresse : https://creation-maquette-hx.pages.dev/#coheld-proposition

---

_Ce qui suit vient de la maquette d’origine et vaut aussi pour la copie (chemins relatifs à `coheld-proposition/`)._


Chaque page `coheld/<nom>.html` est une copie statique d'une page du vrai site Coheld : même structure, mêmes classes, mêmes feuilles de style. Elle ne contient aucun script de l'application, donc elle ne fait rien quand on clique (formulaires et boutons inertes, liens vers les autres pages de la maquette).

Le menu de gauche de la planche est dans `board.js` (`const groups = [...]`).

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
