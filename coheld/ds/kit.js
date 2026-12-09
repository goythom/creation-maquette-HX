/* ============================================================
   Coheld · maquette visuelle · ÉLÉMENTS COMMUNS
   Les en-têtes, menus, pieds de page et icônes sont écrits UNE fois ici
   et posés sur chaque page selon <body data-shell="…">.
     data-shell="site"  : site public (en-tête + pied de page)
     data-shell="app"   : application (barre du haut), data-nav = home | projects | team | settings
     data-shell="auth"  : connexion (formulaire à gauche, panneau sombre à droite)
     data-shell="mcp"   : pages du connecteur (carte centrée)
   Icônes : <i data-i="search"></i> (liste dans ICONS ci-dessous).
   Rien n'est fonctionnel : c'est une maquette visuelle.
   ============================================================ */
(function () {
  const P = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
    inbox: '<path d="M3 13h5l2 3h4l2-3h5"/><path d="M5 5h14l2 8v6H3v-6z"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    download: '<path d="M12 4v12M7 11l5 5 5-5M5 20h14"/>',
    upload: '<path d="M12 20V8M7 13l5-5 5 5M5 4h14"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    pencil: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    unplug: '<path d="m19 5-3 3M5 19l3-3M9 7l8 8M7 9l-2 2a4 4 0 0 0 5.7 5.7l2-2M17 15l2-2a4 4 0 0 0-5.7-5.7l-2 2"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
    pin: '<path d="M12 17v4M8 3h8l-1 6 3 3v2H6v-2l3-3z"/>',
    archive: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10h14V9M10 13h4"/>',
    send: '<path d="M21 3 3 10l7 3 3 7z"/><path d="m10 13 11-10"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    more: '<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
    refresh: '<path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>',
    out: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
    question: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01"/>',
    book: '<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3"/><path d="M20 4v14h-7"/>',
    history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2"/>',
  }
  const svg = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k] || ''}</svg>`
  const LOGO = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="10" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="15" cy="14" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.4 7.5a6.5 6.5 0 0 1-6.8 9A6.5 6.5 0 0 1 15.4 7.5z" fill="currentColor"/></svg>'
  const logo = (dark) => `<a class="logo" href="#"${dark ? ' style="color:var(--c-on-dark)"' : ''}>${LOGO}<span class="word">Coheld</span></a>`
  window.COHELD_LOGO = LOGO

  function app(b) {
    const on = b.dataset.nav || ''
    // [clé, libellé, libellé court (téléphone), compteur]
    const nav = [['home', 'Depuis votre visite', 'Accueil', '<span class="count">12</span>'], ['projects', 'Projets', 'Projets', ''], ['team', 'Équipe et accès', 'Équipe', ''], ['settings', 'Réglages', '', '']]
    const who = b.dataset.who || 'C'
    const bar = document.createElement('header')
    bar.className = 'appbar'
    bar.innerHTML = `<div class="appbar-in">${logo()}<nav>${nav.map(([k, t, short, x]) => `<a href="#" class="${k === on ? 'on' : ''}${short ? '' : ' hide-sm'}"><span class="lbl-long">${t}</span>${short ? `<span class="lbl-short">${short}</span>` : ''}${b.dataset.badge === '0' ? '' : x}</a>`).join('')}</nav><div class="right"><span class="icon-btn hide-sm"><i data-i="search"></i></span><span class="avatar">${who}</span></div></div>`
    b.prepend(bar)
    if (b.dataset.guest) { const g = document.createElement('div'); g.className = 'guest-bar'; g.textContent = b.dataset.guest; bar.after(g) }
  }

  function site(b) {
    const bar = document.createElement('header')
    bar.className = 'sitebar'
    bar.innerHTML = `<div class="sitebar-in">${logo()}<nav><a href="#">Démo</a><a href="#">Formats</a><a href="#">Équipes</a><a href="#">Vos données</a><a href="#">Tarifs</a><a href="#">Ce qu’on entend</a><a href="#">FAQ</a></nav><div class="right"><a class="btn ghost" href="#">Se connecter</a><a class="btn accent" href="#">Commencer</a></div></div>`
    b.prepend(bar)
    const f = document.createElement('footer')
    f.className = 'sitefoot'
    f.innerHTML = `<div class="sitefoot-in"><div class="stack s3">${logo(true)}<p class="small" style="opacity:.7">La mémoire de travail partagée de votre équipe et de tous ses agents IA.</p></div><div><h4>Produit</h4><a href="#">Guide de démarrage</a><a href="#">Tarifs</a><a href="#">FAQ</a><a href="#">Ce qu’on entend</a></div><div><h4>Confiance</h4><a href="#">Vos données</a><a href="#">Sous-traitants</a><a href="#">Accord de traitement</a></div><div><h4>Légal</h4><a href="#">Mentions légales</a><a href="#">Confidentialité</a><a href="#">Conditions générales</a></div></div>`
    b.append(f)
  }

  function auth(b) {
    const form = document.createElement('div')
    form.className = 'auth-form'
    form.append(...b.childNodes)
    const wrap = document.createElement('div')
    wrap.className = 'auth'
    wrap.innerHTML = `<div class="auth-main">${logo()}</div><aside class="auth-aside"><h2>Le contexte de l’équipe,<br>pour tous vos agents.</h2><p style="opacity:.7">Chacun garde son agent habituel. Les documents passent de l’un à l’autre sans tout réexpliquer.</p><div class="bubble">« Sam m’a partagé 2 documents : brief.md v4 et plan-accueil.md. Je les ajoute au projet Refonte du site ? »</div><div class="row small" style="opacity:.7"><span class="agent sm"><img src="ds/agents/claude.svg" alt=""></span>Claude · Mémoire Coheld de Camille</div></aside>`
    wrap.firstChild.append(form)
    const foot = document.createElement('p')
    foot.className = 'auth-foot'
    foot.innerHTML = 'Coheld · <a href="#">Conditions</a> · <a href="#">Confidentialité</a> · <a href="#">Mentions légales</a>'
    wrap.firstChild.append(foot)
    b.append(wrap)
  }

  function mcp(b) {
    const card = document.createElement('main')
    card.className = 'mcp-card'
    card.append(...b.childNodes)
    const wrap = document.createElement('div')
    wrap.className = 'mcp'
    wrap.innerHTML = `<div class="mcp-top">${logo()}</div>`
    wrap.append(card)
    const foot = document.createElement('p')
    foot.className = 'mcp-foot'
    foot.innerHTML = 'Coheld · la mémoire de travail partagée de votre équipe · <a href="#">Confidentialité</a> · <a href="#">Mentions légales</a>'
    wrap.append(foot)
    b.append(wrap)
  }

  function run() {
    const b = document.body
    ;({ app, site, auth, mcp })[b.dataset.shell]?.(b)
    document.querySelectorAll('i[data-i]').forEach((el) => { el.innerHTML = svg(el.dataset.i) })
    document.querySelectorAll('[data-logo]').forEach((el) => { el.innerHTML = LOGO })
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run)
  else run()
})()
