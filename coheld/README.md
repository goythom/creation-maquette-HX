# Coheld : maquette visuelle de toutes les pages

Maquette **visuelle uniquement** : rien n'est fonctionnel (pas de formulaires actifs, pas de données réelles).
Elle couvre les 66 pages et fenêtres du site, de l'application et du connecteur MCP.
Elle s'ouvre dans l'onglet « Coheld » de la planche : https://creation-maquette-hx.pages.dev/#coheld

## Où changer quoi

| Pour changer… | Modifier | Effet |
|---|---|---|
| une couleur, un rayon, une ombre, une police, un espacement | `ds/tokens.css` | toutes les pages |
| l'allure d'un composant (bouton, carte, étiquette, champ, fenêtre…) | `ds/ui.css` | toutes les pages qui l'utilisent |
| l'en-tête, le menu de l'application, le pied de page, le panneau de connexion, les icônes | `ds/kit.js` | toutes les pages du même type |
| le contenu d'une page | `<page>.html` | cette page seule |
| le menu de gauche de la planche | `board.js` (liste `groups`) | la planche |

`ds/ui.css` n'utilise que des `var(--…)` définies dans `ds/tokens.css` : aucune couleur n'est écrite en dur
dans les composants. La page « Système de design » (`ds-overview.html`) montre tous les jetons et composants.

## Structure d'une page

```html
<link rel="stylesheet" href="ds/ui.css">
<script src="ds/kit.js" defer></script>
<body data-shell="app" data-nav="projects"> … contenu … </body>
```

- `data-shell` : `site` (site public), `app` (application), `auth` (connexion), `mcp` (connecteur).
- `data-nav` (application) : `home`, `projects`, `team`, `settings` : l'onglet allumé dans la barre du haut.
- Icônes : `<i data-i="search"></i>` (la liste est en haut de `ds/kit.js`).
- Logos des agents : `ds/agents/*.svg`. Polices : `ds/fonts/`.

## Groupes de pages (menu de gauche)

1. Système de design · 2. Site public · 3. Pages légales · 4. Compte et connexion · 5. Au quotidien ·
6. Projets · 7. Documents · 8. Équipe et agents · 9. Réglages et compte · 10. Fenêtres · 11. Connecteur MCP · 12. États
