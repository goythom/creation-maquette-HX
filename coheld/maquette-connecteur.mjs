#!/usr/bin/env node
/* Génère les pages HTML figées du connecteur Coheld (serveur MCP) dans la maquette.
 *
 * Le code du connecteur est LECTURE SEULE : ce script importe ses fonctions de page
 * et appelle exactement les mêmes pour produire un rendu identique (styles inline,
 * polices et icônes décodées). Les pages produites sont inertes : formulaires sans
 * envoi, liens réécrits vers les pages de la maquette, ressources en chemins relatifs.
 *
 * Usage :
 *   npx tsx coheld/maquette-connecteur.mjs
 *
 * Variables d'environnement (optionnelles) :
 *   COHELD_MCP_PAGES  chemin vers pages.js  (défaut /home/user/coheld/mcp/src/pages.js)
 *   COHELD_MCP_BRAND  chemin vers brand-assets.js (défaut /home/user/coheld/mcp/src/brand-assets.js)
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const assetsDir = join(here, 'site-assets', 'connecteur')

const PAGES_SRC = process.env.COHELD_MCP_PAGES || '/home/user/coheld/mcp/src/pages.js'
const BRAND_SRC = process.env.COHELD_MCP_BRAND || '/home/user/coheld/mcp/src/brand-assets.js'

const { homePage, loginPage, demoLoginPage, consentPage } = await import(PAGES_SRC)
const { FONTS, ICON_PNG, APPLE_ICON_PNG, FAVICON_ICO, FAVICON_SVG } = await import(BRAND_SRC)

/* 1. Ressources décodées (polices + icônes), exactement comme les sert le worker. */
mkdirSync(assetsDir, { recursive: true })
const b64 = (s) => Buffer.from(s, 'base64')
const files = {
  'sg.woff2': b64(FONTS.sg),
  'is400.woff2': b64(FONTS.is400),
  'is600.woff2': b64(FONTS.is600),
  'favicon.ico': b64(FAVICON_ICO),
  'favicon.svg': Buffer.from(FAVICON_SVG, 'utf8'),
  'apple-touch-icon.png': b64(APPLE_ICON_PNG),
  'coheld-icon.png': b64(ICON_PNG),
}
for (const [name, data] of Object.entries(files)) writeFileSync(join(assetsDir, name), data)

/* 2. Pages générées avec les mêmes données fictives que la démo. */
const RETURN_TO = 'https://coheld-mcp.louis-lemperle.workers.dev/mcp'
const pages = {
  'mcp-home.html': homePage({ mcpUrl: RETURN_TO, demo: false }),
  'mcp-login.html': loginPage({ returnTo: RETURN_TO, appUrl: 'https://coheld.pages.dev' }),
  'mcp-login-error.html': loginPage({ returnTo: RETURN_TO, appUrl: 'https://coheld.pages.dev', error: true, email: 'camille@exemple.fr' }),
  'mcp-demo-login.html': demoLoginPage({
    users: [
      { name: 'Camille Martin', email: 'camille@exemple.fr' },
      { name: 'Karim Benali', email: 'karim@exemple.fr' },
      { name: 'Sam Dubois', email: 'sam@exemple.fr' },
    ],
    returnTo: RETURN_TO,
  }),
  'mcp-consent-claude.html': consentPage({
    clientName: 'Claude',
    clientDomain: 'claude.ai',
    redirectHost: 'claude.ai',
    user: { name: 'Camille Martin', email: 'camille@exemple.fr' },
    wantsWrite: true,
    requested: ['mcp:read', 'mcp:write'],
    switchUrl: '#',
    handle: 'demo-claude',
  }),
  'mcp-consent-chatgpt.html': consentPage({
    clientName: 'ChatGPT',
    clientDomain: 'chatgpt.com',
    redirectHost: 'chatgpt.com',
    user: { name: 'Camille Martin', email: 'camille@exemple.fr' },
    wantsWrite: false,
    requested: ['mcp:read'],
    switchUrl: '#',
    handle: 'demo-chatgpt',
  }),
  'mcp-consent-local.html': consentPage({
    clientName: 'Claude Code',
    clientDomain: '',
    redirectHost: 'localhost',
    loopback: true,
    user: { name: 'Camille Martin', email: 'camille@exemple.fr' },
    wantsWrite: true,
    requested: ['mcp:read', 'mcp:write'],
    switchUrl: '#',
    handle: 'demo-claude-code',
  }),
}

/* 3. Réécriture des chemins absolus du worker vers des chemins relatifs de la maquette. */
const finalize = (html) => {
  let out = html
  // Polices servies par le worker : /assets/*.woff2 -> site-assets/connecteur/*.woff2
  out = out.replaceAll('url(/assets/', 'url(site-assets/connecteur/')
  // Icônes de la page
  out = out.replaceAll('href="/favicon.ico"', 'href="site-assets/connecteur/favicon.ico"')
  out = out.replaceAll('href="/favicon.svg"', 'href="site-assets/connecteur/favicon.svg"')
  out = out.replaceAll('href="/apple-touch-icon.png"', 'href="site-assets/connecteur/apple-touch-icon.png"')
  // Le manifest n'apporte rien à une page figée : on le retire.
  out = out.replace(/<link rel="manifest" href="\/site\.webmanifest">\s*/g, '')
  // Logos d'agents hébergés sur le site
  out = out.replaceAll('https://coheld.pages.dev/agents/', 'site-assets/agents/')
  // Liens vers les pages du site (les plus précis d'abord)
  out = out.replaceAll('https://coheld.pages.dev/connections', 'connections.html')
  out = out.replaceAll('https://coheld.pages.dev/confidentialite', 'privacy.html')
  out = out.replaceAll('https://coheld.pages.dev/mentions-legales', 'legal.html')
  out = out.replaceAll('https://coheld.pages.dev/login?signup=1', 'login.html')
  out = out.replaceAll('https://coheld.pages.dev/login?forgot=1', 'login.html')
  out = out.replaceAll('https://coheld.pages.dev', 'home.html')
  // Formulaires inertes : rien ne part, rien n'est envoyé.
  out = out.replace(/<form method="post" action="[^"]*"/g, '<form method="post" action="#" onsubmit="return false"')
  // Le bouton « Continuer avec Google » est aussi inerte dans la maquette.
  out = out.replace(/<a class="btn" href="\/auth\/google\/start[^"]*"/g, '<a class="btn" href="#"')
  return out
}

for (const [file, html] of Object.entries(pages)) writeFileSync(join(here, file), finalize(html))

console.log(`Généré ${Object.keys(pages).length} pages dans coheld/ et ${Object.keys(files).length} ressources dans coheld/site-assets/connecteur/`)
