// Copie 1:1 des pages du vrai site Coheld (version de démonstration construite) vers la maquette.
// Usage : node coheld/maquette-copie.cjs coheld  (serveur de démo sur http://localhost:4179)
const { chromium } = require('playwright')
const fs = require('fs'), path = require('path')
const BASE = 'http://localhost:4179', OUT = process.argv[2] || 'coheld'

// Chemins du site → pages de la maquette (les requêtes `?lang=…` sont ignorées).
const LINKS = [
  [/^\/app\/?$/, 'dashboard.html'],
  [/^\/projects\/[^/?#]+\/fichiers$/, 'project-files.html'],
  [/^\/projects\/[^/?#]+$/, 'project.html'],
  [/^\/projects\/?$/, 'projects.html'],
  [/^\/artifacts\/[^/?#]+$/, 'artifact.html'],
  [/^\/team\/gerer$/, 'team-manage.html'],
  [/^\/team\/?$/, 'team.html'],
  [/^\/memory\/?$/, 'memory.html'],
  [/^\/connections\/?$/, 'connections.html'],
  [/^\/inbox\/?$/, 'inbox.html'],
  [/^\/shares\/?$/, 'shares.html'],
  [/^\/search\/?$/, 'search.html'],
  [/^\/exports\/?$/, 'exports.html'],
  [/^\/importer\/?$/, 'importer.html'],
  [/^\/trash\/?$/, 'trash.html'],
  [/^\/settings\/?$/, 'settings.html'],
  [/^\/metrics\/?$/, 'metrics.html'],
  [/^\/login\/?$/, 'login.html'],
  [/^\/marque\/?$/, 'marque.html'],
  [/^\/faq\/?$/, 'faq.html'],
  [/^\/demarrage\/?$/, 'guide.html'],
  [/^\/getting-started\/?$/, 'guide.html'],
  [/^\/vos-donnees\/?$/, 'your-data.html'],
  [/^\/your-data\/?$/, 'your-data.html'],
  [/^\/recherche\/?$/, 'research.html'],
  [/^\/research\/?$/, 'research.html'],
  [/^\/mentions-legales\/?$/, 'legal.html'],
  [/^\/legal\/?$/, 'legal.html'],
  [/^\/confidentialite\/?$/, 'privacy.html'],
  [/^\/privacy\/?$/, 'privacy.html'],
  [/^\/(\?.*)?$/, 'home.html'],
]

// Une entrée par écran : [nom de fichier, chemin, action (optionnel)].
// Les pages publiques sont capturées en français (?lang=fr) pour rester cohérentes avec la maquette.
const PAGES = [
  ['home', '/?lang=fr'],
  ['login', '/login?lang=fr'],
  ['marque', '/marque?lang=fr'],
  ['faq', '/faq?lang=fr'],
  ['guide', '/demarrage?lang=fr'],
  ['your-data', '/vos-donnees?lang=fr'],
  ['research', '/recherche?lang=fr'],
  ['legal', '/mentions-legales?lang=fr'],
  ['privacy', '/confidentialite?lang=fr'],

  ['dashboard', '/app'],
  ['projects', '/projects'],
  ['projects-list', '/projects', async (p) => { await p.click('[aria-label="Liste"]') }],
  ['project', '/projects/p1'],
  ['project-files', '/projects/p1/fichiers'],
  ['project-brief', '/projects/p1/fichiers?view=brief'],
  ['project-decisions', '/projects/p1/fichiers?view=decision'],
  ['project-docs', '/projects/p1/fichiers?view=document'],
  ['artifact', '/artifacts/a1'],
  ['memory', '/memory'],
  ['team', '/team'],
  ['team-manage', '/team/gerer'],
  ['connections', '/connections'],
  ['connections-add', '/connections', async (p) => { await p.click('.cx-head .btn') }],
  ['inbox', '/inbox', async (p) => { await p.click('.ib-row') }],
  ['shares', '/shares'],
  ['shares-with-me', '/shares', async (p) => { await p.click('text=Partagés avec moi') }],
  ['propose', '/shares', async (p) => { await p.click('.cx-head .btn') }],
  ['search', '/search?q=brief'],
  ['exports', '/exports'],
  ['importer', '/importer'],
  ['trash', '/trash'],
  ['settings', '/settings'],
  ['metrics', '/metrics'],

  // Fenêtres ouvertes par un clic.
  ['project-access', '/projects/p1/fichiers', async (p) => { await p.click('.es-head-actions button:has-text("Accès")'); await p.waitForTimeout(350); await p.click('.menu-item:has-text("Qui a accès")') }],
  ['project-add', '/projects/p1/fichiers', async (p) => { await p.click('.es-head-actions button.btn.primary') }],
]

const mapHref = (h) => {
  if (!h || !h.startsWith('/')) return h
  const path = h.split(/[?#]/)[0]
  for (const [re, f] of LINKS) if (re.test(path)) return f
  return '#'
}

// Réécrit les ressources statiques vers site-assets/, sans y inclure les scripts.
const rewriteUrl = (u) => {
  if (/^\/(assets|agents|img|fonts|recherche|brand|video)\//.test(u)) return 'site-assets' + u
  if (/^\/(favicon\.ico|favicon\.svg|apple-touch-icon\.png|llms\.txt)$/.test(u)) return 'site-assets' + u
  return null
}

;(async () => {
  const b = await chromium.launch()
  let failures = 0
  for (const [name, url, act] of PAGES) {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' })
    const p = await ctx.newPage()
    try {
      await p.goto(BASE + url, { waitUntil: 'networkidle', timeout: 45000 })
      await p.waitForTimeout(1200)
      if (act) { await act(p); await p.waitForTimeout(1200) }
      let html = await p.evaluate(() => {
        document.querySelectorAll('script, link[rel=modulepreload]').forEach((e) => e.remove())
        document.querySelectorAll('[data-radix-focus-guard]').forEach((e) => e.remove())
        return '<!doctype html>\n' + document.documentElement.outerHTML
      })
      html = html.replace(/(href|src|poster)="(\/[^"]*)"/g, (m, attr, u) => {
        const rewritten = rewriteUrl(u)
        if (rewritten) return `${attr}="${rewritten}"`
        return attr === 'href' ? `href="${mapHref(u)}"` : m
      })
      html = html.replace('<head>', '<head><meta name="coheld-maquette" content="copie 1:1 du site, générée automatiquement">')
      fs.writeFileSync(path.join(OUT, name + '.html'), html)
      console.log('ok   ', name.padEnd(16), html.length, 'octets')
    } catch (e) {
      failures++
      console.error('ECHEC', name, '→', e.message)
    } finally {
      await ctx.close()
    }
  }
  await b.close()
  if (failures) { console.error(failures, 'page(s) en échec'); process.exit(1) }
})().catch((e) => { console.error(e); process.exit(1) })
