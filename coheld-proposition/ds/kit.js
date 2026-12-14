/* Coheld · kit de la maquette (visuel seulement, aucune fonction réelle).
   1. Icônes : chaque <svg data-i="nom"> reçoit son dessin depuis ds/icons.js.
   2. Barre du haut de l'application, écrite une seule fois ici :
      <header class="mm-top" data-part="app-top" data-on="/projects" data-badge="12" data-avatar="C" data-who="karim"></header>
      data-on : onglet actif (/app, /projects, /team, /settings) ; data-badge : pastille de l'accueil ;
      data-avatar : initiale du compte ; data-who : karim, lea ou sacha (liens vers leurs pages).
   3. <body data-scroll="699"> : la page s'ouvre déjà défilée (fenêtre ouverte en bas de page).
   4. La maquette est inerte : aucun formulaire ne s'envoie, les liens « # » ne bougent pas.
   5. Dégradés partagés des dossiers en verre (window.COHELD_DEFS de ds/icons.js), posés une fois par page.
   6. Aperçu d'un autre jeu de polices sur n'importe quelle page : ?jeu=b (ou c, d, avant). Voir ds/css/typo.css. */
(function () {
  try { var jeu = new URLSearchParams(location.search).get('jeu'); if (/^(a|b|c|d|avant)$/.test(jeu || '')) document.documentElement.setAttribute('data-jeu', jeu); } catch (e) {}
  var ICONS = window.COHELD_ICONS || {};
  var LUCIDE = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
  var uid = 0;

  /* Pages de la maquette derrière chaque adresse de la barre du haut. */
  var ROUTES = { '/app': 'proposition-dashboard-3', '/projects': 'proposition-projects-2', '/team': 'proposition-team-2', '/settings': 'proposition-settings-1' };
  var WHO = {
    karim: { '/app': 'proposition-karim-dashboard-2', '/projects': 'proposition-karim-projects-1' },
    lea: { '/app': 'proposition-lea-dashboard-1', '/projects': 'proposition-lea-project-2' },
    sacha: { '/app': 'proposition-sacha-first-steps-1', '/projects': 'proposition-sacha-projects-1' }
  };
  var TOP = '<div class="mm-top-in"><a class="mm-brand" href="{{/app}}" data-r="/app"><svg data-i="logo" height="24" width="24"></svg><span>Coheld</span></a><nav class="mm-nav" aria-label="Navigation principale"><a href="{{/app}}" data-r="/app"><span class="mm-long">Depuis votre visite</span><span class="mm-short">Accueil</span>{{badge}}</a><a href="{{/projects}}" data-r="/projects"><span class="mm-long">Projets</span><span class="mm-short">Projets</span></a><a href="{{/team}}" data-r="/team"><span class="mm-long">Équipe et accès</span><span class="mm-short">Équipe</span></a><a class="mm-wide-only" href="{{/settings}}" data-r="/settings"><span class="mm-long">Réglages</span><span class="mm-short">Réglages</span></a></nav><button class="mm-iconbtn" type="button" aria-label="Rechercher (⌘K)"{{go-search}}><svg class="lucide lucide-search" data-i="search" height="18" width="18"></svg></button><button class="app-topbar-account" data-state="closed" type="button" aria-label="Compte"{{go-account}}><span class="app-avatar">{{avatar}}</span></button></div>';

  function appTop(h) {
    var who = WHO[h.getAttribute('data-who')] || {};
    var badge = h.getAttribute('data-badge');
    var html = TOP
      .replace(/\{\{(\/[^}]*)\}\}/g, function (_, r) { return (who[r] || ROUTES[r] || 'proposition-dashboard-3') + '.html'; })
      .replace('{{badge}}', badge ? '<span class="mm-b">' + badge + '</span>' : '')
      .replace('{{avatar}}', h.getAttribute('data-avatar') || 'C')
      /* Recherche et menu du compte : pages de Camille seulement (les autres comptes n'ont pas ces pages). */
      .replace('{{go-search}}', h.hasAttribute('data-who') ? '' : ' data-go="proposition-ui-command-palette-1"')
      .replace('{{go-account}}', h.hasAttribute('data-who') ? '' : ' data-go="proposition-ui-account-menu-1"');
    h.innerHTML = html;
    var on = h.getAttribute('data-on');
    var a = on && h.querySelector('.mm-nav a[data-r="' + on + '"]');
    if (a) { a.classList.add('mm-on'); a.setAttribute('aria-current', 'page'); }
  }

  function draw(root) {
    root.querySelectorAll('svg[data-i]').forEach(function (s) {
      var d = ICONS[s.getAttribute('data-i')];
      if (!d) return;
      var a = d.a || LUCIDE;
      for (var k in a) if (!s.hasAttribute(k)) s.setAttribute(k, a[k]);
      var h = d.h;
      if (h.indexOf('{{') > -1) {
        uid++;
        h = h.replace(/\{\{(\d+)\}\}/g, function (_, i) { return 'i' + uid + '-' + i; });
      }
      s.innerHTML = h;
    });
  }

  /* Dégradés partagés (dossiers en verre) : un seul bloc <defs> caché par page. */
  if (window.COHELD_DEFS && !document.getElementById('coheld-defs')) {
    var defs = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    defs.id = 'coheld-defs';
    defs.setAttribute('width', '0'); defs.setAttribute('height', '0'); defs.setAttribute('aria-hidden', 'true');
    defs.setAttribute('focusable', 'false'); defs.style.position = 'absolute';
    defs.innerHTML = window.COHELD_DEFS;
    document.body.insertBefore(defs, document.body.firstChild);
  }

  window.COHELD_DRAW = draw; /* pour une page qui ajoute des icônes après coup (ds-overview.html) */
  document.querySelectorAll('[data-part="app-top"]').forEach(appTop);
  draw(document);
  /* Boîte de réception sur petit écran : comme le vrai site, aucune proposition n'est ouverte d'office. */
  if (window.innerWidth <= 900) document.querySelectorAll('.ib-layout.has-detail').forEach(function (l) {
    l.classList.remove('has-detail');
    l.querySelectorAll('.ib-row.is-active').forEach(function (r) { r.classList.remove('is-active'); r.removeAttribute('aria-current'); });
  });
  /* Page vue défilée (fenêtre ouverte depuis le bas de la page) : <body data-scroll="699"> */
  var y = document.body.getAttribute('data-scroll');
  if (y) document.documentElement.scrollTop = +y;
  document.addEventListener('submit', function (e) { e.preventDefault(); }, true);
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href="#"]');
    if (a) e.preventDefault();
  }, true);
  /* 7. Parcours cliquables : data-go="page" (sans .html) sur un bouton ouvre la page suivante ;
        data-swap : remplace la page (onglets d'une même fenêtre) ; data-go="back" revient à la page précédente (fenêtres : Annuler, Fermer, Compris).
        Sur un champ de recherche, Entrée ouvre la page indiquée. */
  function go(t, swap) {
    if (t === 'back') {
      /* Retour seulement si l'on vient d'une autre page de la maquette ; sinon la page montrée sous la fenêtre. */
      if (document.referrer.indexOf('/coheld-proposition/') > -1 && history.length > 1) { history.back(); return; }
      var bg = document.querySelector('iframe.dl-bg');
      location.href = bg ? bg.getAttribute('src') : 'proposition-dashboard-3.html'; return;
    }
    if (swap) location.replace(t + '.html'); else location.href = t + '.html';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-go]');
    if (b && b.tagName !== 'INPUT') { e.preventDefault(); go(b.getAttribute('data-go'), b.hasAttribute('data-swap')); }
  });
  /* Fenêtre, menu du compte ou palette : Échap ou un clic à côté referme, comme dans le produit. */
  var ov = document.querySelector('.dl-ov, .am-ov, .cp-ov');
  if (ov) {
    ov.addEventListener('click', function (e) { if (e.target === ov) go('back'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') go('back'); });
  }
  document.addEventListener('keydown', function (e) {
    var i = e.target;
    if (e.key === 'Enter' && i && i.tagName === 'INPUT' && i.hasAttribute('data-go')) { e.preventDefault(); go(i.getAttribute('data-go')); }
  });
})();
