# Coheld : copie 1:1 du vrai site

Les pages de ce dossier sont **générées depuis l'application Coheld** (dépôt `goythom/coheld`),
avec ses données de démonstration : même HTML, mêmes styles, mêmes polices, mêmes icônes que le site.
Elles servent à travailler une direction artistique homogène entre les pages.

- `*.html` : une page par écran (et par fenêtre : `connections-add`, `propose`, `project-access`, `project-add`), ainsi que les pages du connecteur (`mcp-*.html`).
- `site-assets/` : les feuilles de style, polices, logos, illustrations, captures de recherche et vidéo du site, et `site-assets/connecteur/` les polices/icônes du connecteur MCP.
- `board.js` : la planche (onglet « Coheld » de la maquette), avec la liste des pages.
- `maquette-copie.cjs` : le script de copie, à exécuter avec le serveur de démonstration sur le port 4179.
- `maquette-connecteur.mjs` : le script qui génère les pages figées du connecteur MCP.

Pages copiées :

- Présentation : `home`, `login`, `marque`, `faq`, `guide` (démarrage), `your-data`, `research` (« Ce qu’on entend »), `legal`, `privacy`.
- Application : `dashboard`, `projects` (grille), `projects-list` (liste), `team` (équipe et accès), `team-manage` (gérer l’équipe), `memory`, `connections`, `inbox`, `shares`, `shares-with-me`, `search`, `exports`, `importer`, `trash`, `settings`, `metrics`.
- Projet « Refonte du site » : `project` (mémoire du projet), `project-files` (fichiers), `project-brief`, `project-decisions`, `project-docs` (vues `?view=…`), `artifact` (un document).
- Fenêtres : `connections-add` (connecter un agent), `propose` (proposer des documents), `project-access` (inviter sur un projet), `project-add` (importer du contexte).

Pages du connecteur (serveur MCP), générées depuis `/home/user/coheld/mcp/src/pages.js` (code **lecture seule** du connecteur) :

- `mcp-home.html` : accueil du connecteur, adresse MCP à copier.
- `mcp-login.html` / `mcp-login-error.html` : connexion au site pour autoriser son agent (mot de passe incorrect).
- `mcp-demo-login.html` : connexion de l’instance de démonstration (comptes fictifs).
- `mcp-consent-claude.html` / `mcp-consent-chatgpt.html` / `mcp-consent-local.html` : pages d’autorisation (Claude, ChatGPT en lecture seule, application locale en loopback).

Elles sont figées : mêmes styles inline et mêmes polices que le connecteur, formulaires inertes (`action="#"`, `onsubmit="return false"`), liens réécrits vers `home.html`, `connections.html`, `privacy.html` et `legal.html`.

```bash
# Régénérer les pages du connecteur (polices et icônes décodées dans site-assets/connecteur/).
npx tsx coheld/maquette-connecteur.mjs
```

Les propositions faites à la main (`refonte-*.html`, `refonte.css`, `accueil-intersection.html`, `accueil-loft.html`) ne sont pas régénérées.

On peut retoucher ces fichiers pour essayer une idée ; pour la mettre dans le vrai site, la reporter
dans `goythom/coheld` (dossier `app/src`), puis régénérer la copie :

```bash
# 1. Servir la version de démonstration construite du site (données fictives, sans connexion).
cd /home/user/coheld/app
nohup npx vite preview --outDir /tmp/claude-0/-home-user/482f9a9a-6b40-57e9-9202-be8f414277a8/scratchpad/cm --port 4179 --strictPort &

# 2. Copier les pages dans la maquette (dossier courant = racine de la maquette).
node coheld/maquette-copie.cjs coheld

# 3. Recopier les ressources (sans les .js) et corriger les chemins des CSS.
SRC=/tmp/claude-0/-home-user/482f9a9a-6b40-57e9-9202-be8f414277a8/scratchpad/cm
cp -r "$SRC"/{assets,agents,img,fonts,recherche,brand,video} coheld/site-assets/
cp -f "$SRC"/favicon.ico "$SRC"/favicon.svg "$SRC"/apple-touch-icon.png "$SRC"/llms.txt coheld/site-assets/
find coheld/site-assets -name '*.js' -type f -delete
sed -i 's#url(/assets/#url(./#g' coheld/site-assets/assets/*.css
# Puis supprimer de coheld/site-assets/assets les anciens CSS qui ne sont plus référencés par aucune page.
```

La copie est une maquette **visuelle** : les scripts du site sont retirés, les pages sont figées.
