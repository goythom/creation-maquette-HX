/* Coheld · application : les gestes de la maquette. Chaque geste répond là où il a été fait, et se défait.
   Dans le HTML, sans écrire de script :
   data-copier="…"            copie ce texte (une .phrase se copie toute seule)
   data-fait="…"              dit ce qui s'est passé à la place du bouton, avec « Annuler » (data-sans : sans annuler)
   data-sur="…" data-oui="…"  demande avant de faire, pour ce qui coûte cher
   data-dit="…"               ouvre l'écran suivant et y dit ce qui s'est passé, avec « Annuler »
   data-erreur="…"            ce que dit un champ vide ; data-exact="…" : le mot à taper
   {} dans une phrase         le premier champ rempli
   data-menu="texte|dossier"  le bouton « … » d'une ligne : renommer, déplacer, archiver
   data-deplacer              choisir un autre dossier pour le texte ouvert */
(function () {
  var un = function (s, r) { return (r || document).querySelector(s); }, tous = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var voix = un('#annonce');
  /* En ligne, l'hébergeur retire « .html » des adresses : on compare toujours les noms complets. */
  function nom(chemin) { return chemin.split('/').pop().replace(/\.html$/, '') + '.html'; }
  var ici = nom(location.pathname);
  function annoncer(t) { voix.textContent = ''; setTimeout(function () { voix.textContent = t; }, 40); }
  function creer(tag, classe, texte) { var e = document.createElement(tag); if (classe) e.className = classe; if (texte) e.textContent = texte; return e; }
  function bouton(texte, classe, faire) { var b = creer('button', 'act court ' + (classe || ''), texte); b.type = 'button'; b.onclick = faire; return b; }

  /* Dire ce qui s'est passé, à la place du bouton. */
  function fait(b, texte, defaire) {
    var f = creer('span', 'fait'); f.tabIndex = -1; f.append(creer('span', '', texte));
    if (defaire) f.append(bouton('Annuler', '', function () { f.remove(); defaire(); }));
    b.hidden = true; b.after(f); f.focus(); annoncer(texte); return f;
  }
  function rendre(b) { return function () { b.hidden = false; b.focus(); annoncer('Annulé'); }; }

  /* L'écran suivant dit ce qui vient de se passer. */
  function partir(href, texte) { location.href = href + (texte ? '#fait=' + encodeURIComponent(texte + '|' + ici + (/^#[\w-]+$/.test(location.hash) ? location.hash : '')) : ''); }
  function arrivee() {
    var m = location.hash.match(/^#fait=(.*)$/), f = un('p.fait:not(.change)');
    if (!m) return;
    var d = decodeURIComponent(m[1]).split('|'), lieu = un('.corps');
    if (!f) { f = creer('p', 'fait'); f.append(creer('span')); var r = un('.chemin', lieu); if (r) r.after(f); else lieu.prepend(f); }
    f.firstElementChild.textContent = d[0]; var a = un('a', f);
    if (/^app-[a-z0-9-]+\.html(#[\w-]+)?$/.test(d[1])) { if (!a) { a = creer('a', 'act court', 'Annuler'); f.append(a); } a.href = d[1]; }
    try { history.replaceState(null, '', location.pathname); } catch (e) {}
    annoncer(d[0]);
  }

  /* Les champs : une phrase claire sous celui qui manque. Une adresse mal écrite se dit dès qu'on quitte le champ, jamais pendant qu'on écrit. */
  function forme(c) {
    var v = c.value.trim(); if (!v) return '';
    if (c.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Cette adresse n’est pas complète. Elle s’écrit comme prenom@exemple.fr.';
    if (c.type === 'url' && !/^https:\/\/\S+\.\S+/.test(v)) return 'Cette adresse doit commencer par https://';
    return '';
  }
  document.addEventListener('focusout', function (e) {
    var c = e.target; if (!c.matches('input[type=email], input[type=url]')) return;
    setTimeout(function () { var dit = forme(c); if (!dit || c.hasAttribute('aria-invalid') || document.activeElement === c || !c.isConnected) return; montrer(c, dit); annoncer(dit); }, 200); /* après le clic éventuel sur le bouton */
  });
  function verifier(form) {
    var faux = null;
    tous('input, textarea', form).forEach(function (c) {
      var v = c.type === 'file' ? c.value : c.value.trim(), dit = forme(c);
      if (c.required && !v) dit = c.dataset.erreur || 'Ce champ est vide.';
      else if (c.dataset.exact && v !== c.dataset.exact) dit = c.dataset.erreur;
      effacer(c); if (dit) { montrer(c, dit); faux = faux || c; }
    });
    if (faux) { faux.focus(); annoncer(un('#' + faux.getAttribute('aria-describedby')).textContent); } return !faux;
  }
  function montrer(c, dit) { var e = creer('small', 'erreur', dit); e.id = 'err-' + Math.random().toString(36).slice(2, 7); c.setAttribute('aria-invalid', 'true'); c.setAttribute('aria-describedby', e.id); (c.type === 'file' ? c.closest('.depot') : c).after(e); }
  function effacer(c) { if (!c.hasAttribute('aria-invalid')) return; var e = un('#' + c.getAttribute('aria-describedby')); if (e) e.remove(); c.removeAttribute('aria-invalid'); c.removeAttribute('aria-describedby'); }
  tous('form').forEach(function (f) { f.noValidate = true; });
  document.addEventListener('input', function (e) { if (e.target.matches('input, textarea')) effacer(e.target); });

  /* La planche bloque l'envoi des formulaires : le bouton fait lui-même la suite. */
  function envoyer(form, b) {
    if (form.hasAttribute('data-cherche')) { chercher(); return; }
    if (!verifier(form)) return;
    var c = un('input:not([type=file]), textarea', form), v = c ? c.value.trim() : '', texte = (form.dataset.dit || form.dataset.fait || '').replace('{}', v);
    if (c && c.name === 'cherche') { location.href = form.getAttribute('action') + '#cherche=' + encodeURIComponent(v); return; }
    if (form.dataset.fait) { fait(b, texte, form.hasAttribute('data-sans') ? null : rendre(b)); return; }
    if (form.getAttribute('action')) partir(form.getAttribute('action'), texte);
  }

  document.addEventListener('click', function (e) {
    var p = e.target.closest('.phrase, [data-copier]');
    if (p) {
      var texte = p.dataset.copier || p.textContent.trim(), avant = p.dataset.avant || p.textContent; p.dataset.avant = avant;
      if (navigator.clipboard) navigator.clipboard.writeText(texte).catch(function () {});
      annoncer('Copié. Collez-le dans votre agent.'); p.style.minWidth = p.offsetWidth + 'px'; p.textContent = 'Copié'; setTimeout(function () { p.textContent = avant; p.style.minWidth = ''; }, 2000); return;
    }
    var b = e.target.closest('button, a'); if (!b) return;
    if (b.dataset.menu) { ouvrirMenu(b); return; }
    if (b.hasAttribute('data-deplacer')) { choisir(un('.textes'), un('[data-texte]:not([hidden]) .entete .fichier, .entete .fichier').textContent, null, function (lieu) { fait(b, 'Rangé dans « ' + lieu + ' ».', rendre(b)); }, b); return; }
    if (b.dataset.remettre) { fait(b, 'Remis dans la liste.', rendre(b)); return; }
    if (b.dataset.sur) {
      var q = creer('span', 'sur'), l = creer('span', 'actes'); q.append(creer('span', '', b.dataset.sur), l);
      var fermer = function () { q.remove(); b.hidden = false; };
      l.append(bouton(b.dataset.oui, 'noir', function () { fermer(); fait(b, b.dataset.fait, b.hasAttribute('data-sans') ? null : rendre(b)); }), bouton('Ne rien changer', '', function () { fermer(); b.focus(); }));
      b.hidden = true; b.after(q); l.lastChild.focus(); annoncer(b.dataset.sur); return;
    }
    if (b.dataset.fait) { fait(b, b.dataset.fait, b.hasAttribute('data-sans') ? null : rendre(b)); return; }
    if (b.dataset.dit) { e.preventDefault(); partir(b.getAttribute('href'), b.dataset.dit); return; }
    if (b.dataset.voir) { voir(b.dataset.voir, true); return; }
    if (b.dataset.reponse) { repondre([un('[data-voir="' + b.closest('[data-carte]').dataset.carte + '"]')], b.dataset.reponse); return; }
    if (b.hasAttribute('data-lot')) { repondre(tous('.txt', b.closest('section')).filter(function (x) { return !x.closest('li').hidden; }), 'validé'); return; }
    if (b.form && b.type === 'submit') { e.preventDefault(); envoyer(b.form, b); }
  });
  document.addEventListener('submit', function (e) { e.preventDefault(); });

  /* La file : répondre fait passer à la suivante, « Annuler » ramène la dernière. */
  function voir(n, doigt) {
    tous('[data-carte]').forEach(function (c) { c.hidden = c.dataset.carte !== String(n); }); tous('[data-voir]').forEach(function (x) { if (x.dataset.voir === String(n)) x.setAttribute('aria-current', 'true'); else x.removeAttribute('aria-current'); });
    if (doigt) { var f = un('.cartes > .fait'); if (f) f.remove(); if (innerWidth < 700) un('.cartes').scrollIntoView(); }
  }
  function compter() {
    var reste = tous('[data-voir]').filter(function (x) { return !x.closest('li').hidden; }).length;
    un('[data-reste]').textContent = reste; un('[data-reste]').nextSibling.data = reste > 1 ? '\u00a0choses à décider' : '\u00a0chose à décider'; var m = un('.cote .attente'); if (m) m.textContent = reste + '\u00a0à décider';
    tous('.attentes section').forEach(function (s) { s.hidden = !un('li:not([hidden])', s); }); return reste;
  }
  function repondre(quoi, mot) {
    var noms = quoi.map(function (x) { return x.textContent; }), texte = quoi.length > 1 ? quoi.length + ' textes validés.' : '« ' + noms[0] + ' » : ' + mot + '.';
    quoi.forEach(function (x) { x.closest('li').hidden = true; });
    if (!compter()) { partir('app-accueil-calme.html', 'Tout est décidé. La dernière réponse : ' + texte); return; }
    var suite = tous('[data-voir]').filter(function (x) { return !x.closest('li').hidden; }), apres = suite.filter(function (x) { return +x.dataset.voir > +quoi[0].dataset.voir; })[0] || suite[0]; voir(apres.dataset.voir, true);
    var f = creer('p', 'fait'); f.tabIndex = -1; f.append(creer('span', '', texte), bouton('Annuler', '', function () { quoi.forEach(function (x) { x.closest('li').hidden = false; }); compter(); voir(quoi[0].dataset.voir, true); annoncer('Annulé'); }));
    un('.cartes').prepend(f); f.focus({ preventScroll: true }); annoncer(texte + ' Ensuite : ' + apres.textContent);
  }

  /* Un mot changé dans une phrase s'applique tout de suite, et se défait. */
  tous('select').forEach(function (s) { s.dataset.avant = s.value; });
  document.addEventListener('change', function (e) {
    var s = e.target;
    if (s.type === 'file' && s.dataset.ajout && s.files[0]) { var l = s.closest('.depot'), n = s.files[0].name; s.value = ''; fait(l, '« ' + n + ' » ' + s.dataset.ajout, function () { l.hidden = false; s.focus(); annoncer('Annulé'); }); return; }
    if (s.type === 'file') { if (s.files[0]) { s.parentNode.firstChild.nodeValue = s.files[0].name; effacer(s); } return; }
    if (!s.matches('select')) return;
    if (s.hasAttribute('data-filtre')) { trier(); return; }
    if (s.hasAttribute('data-ordre')) { ordonner(s); return; }
    if (s.form || s.hasAttribute('data-muet') || s.closest('[data-carte]')) return;
    var lieu = s.closest('.etat, .agent, p'), vieux = lieu.nextElementSibling; if (vieux && vieux.classList.contains('change')) vieux.remove();
    if (s.value === s.dataset.avant) return;
    var f = creer('p', 'fait change'); f.append(creer('span', '', 'C’est changé.'), bouton('Annuler', '', function () { s.value = s.dataset.avant; f.remove(); s.focus(); annoncer('Annulé'); })); lieu.after(f); annoncer('C’est changé.');
  });

  /* Montrer une partie de la liste, et chercher dans les noms et dans les textes. */
  function net(t) { return t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
  function trier() {
    var s = un('[data-filtre]'), champ = un('[data-cherche] input'), mot = champ ? champ.value.trim() : '', n = 0;
    tous('[data-genre]').forEach(function (l) {
      var x = un('.extrait', l); if (x) x.remove();
      var nom = l.cells ? l.cells[0].textContent + ' ' + l.cells[l.cells.length - 1].textContent : l.textContent, dedans = l.dataset.dedans || '', ok = !s.value || l.dataset.genre.split(' ').indexOf(s.value) >= 0;
      if (ok && mot) {
        var i = net(dedans).indexOf(net(mot)), dansNom = net(nom).indexOf(net(mot)) >= 0; ok = dansNom || i >= 0;
        if (i >= 0 && dedans.length === net(dedans).length) { x = creer('span', 'extrait'); var de = Math.max(0, dedans.lastIndexOf(' ', Math.max(0, i - 40))); x.append((de ? '… ' : '') + dedans.slice(de, i), creer('mark', '', dedans.slice(i, i + mot.length)), dedans.slice(i + mot.length, i + mot.length + 70) + (dedans.length > i + mot.length + 70 ? ' …' : '')); l.cells[0].append(x); }
      }
      if (l.hasAttribute('data-range') && !s.value) ok = false; /* ce qui est dans un dossier ne sort que si on le demande */
      l.hidden = !ok; if (ok) n++;
    });
    tous('[data-groupe]').forEach(function (g) { g.hidden = !un('[data-genre]:not([hidden])', g); });
    tous('[data-tous-dossiers]').forEach(function (g) { g.hidden = !!s.value; });
    var bilan = un('.bilan'); if (bilan) { bilan.textContent = !mot ? '' : n ? '« ' + mot + ' » se trouve dans ' + n + (n > 1 ? ' textes.' : ' texte.') : 'Aucun texte ne contient « ' + mot + ' »' + (s.value ? ' dans ce que vous montrez.' : '.'); un('.rien').hidden = !!n; }
  }
  function chercher() { trier(); }

  /* Une page qui contient plusieurs textes montre celui de l'adresse ; la liste le marque. */
  function ouvrir() {
    var t = tous('[data-texte]'); if (!t.length) return; var id = location.hash.slice(1), v = t.filter(function (x) { return x.dataset.texte === id; })[0] || t[0];
    t.forEach(function (x) { x.hidden = x !== v; });
    /* À gauche : le dossier du texte ouvert. */
    tous('[data-lieu]').forEach(function (l) { l.hidden = !tous('.txt', l).some(function (a) { return a.hash === '#' + v.dataset.texte && nom(a.pathname) === ici; }); }); tous('.textes .txt').forEach(function (a) { if (a.hash === '#' + v.dataset.texte && nom(a.pathname) === ici) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    document.title = un('h1', v).textContent + ' · Coheld'; scrollTo(0, 0);
  }
  addEventListener('hashchange', ouvrir);

  /* Ranger une liste : les dossiers restent devant, les textes derrière. */
  function ordonner(s) {
    var lieu = s.closest('[data-texte]') || document;
    tous('.fichiers:not(.archives *) tbody', lieu).forEach(function (g) {
      var l = tous('tr[data-jour]', g), poids = function (x) { return x.dataset.genre ? 1 : 0; }, mot = function (x) { return net(x.cells[0].textContent); };
      l.sort(function (a, b) { return poids(a) - poids(b) || (s.value === 'nom' ? mot(a).localeCompare(mot(b), 'fr', { numeric: true }) : b.dataset.jour - a.dataset.jour); }).forEach(function (x) { g.append(x); });
    });
    annoncer(s.value === 'nom' ? 'Rangé par nom' : 'Rangé du plus récent au plus ancien');
  }

  /* Le bouton « … » d'une ligne. Il s'ouvre au clic, se parcourt avec les flèches, se ferme avec Échap. */
  var CHOIX = { texte: [['Renommer', renommer], ['Déplacer', deplacer], ['Partager', 'app-doc-partager.html'], ['Épingler', epingler], ['Archiver', archiver]], dossier: [['Renommer', renommer], ['Déplacer', deplacer], ['Ajouter dedans', 'app-ajouter.html'], ['Créer un lien de dépôt', deposer], ['Archiver', archiver]] }, menu;
  function fermerMenu(rendreLeDoigt) { if (!menu) return; var b = menu.bouton; menu.remove(); menu = null; b.setAttribute('aria-expanded', 'false'); if (rendreLeDoigt) b.focus(); }
  function ouvrirMenu(b) {
    if (menu) { var meme = menu.bouton === b; fermerMenu(true); if (meme) return; }
    menu = creer('div', 'menu'); menu.setAttribute('role', 'menu'); menu.bouton = b; menu.setAttribute('aria-label', b.getAttribute('aria-label'));
    CHOIX[b.dataset.menu].forEach(function (c) {
      var x = creer(typeof c[1] === 'string' ? 'a' : 'button', '', c[0]); x.setAttribute('role', 'menuitem'); x.tabIndex = -1;
      if (typeof c[1] === 'string') x.href = c[1]; else { x.type = 'button'; x.onclick = function (ev) { ev.stopPropagation(); var l = b.closest('tr'); fermerMenu(true); c[1](l, b); }; }
      menu.append(x);
    });
    b.after(menu); b.setAttribute('aria-expanded', 'true');
    if (menu.getBoundingClientRect().bottom > innerHeight - (innerWidth < 901 ? 72 : 8)) menu.classList.add('haut');
    menu.firstChild.focus({ preventScroll: true });
  }
  document.addEventListener('pointerdown', function (e) { if (menu && !menu.contains(e.target) && !menu.bouton.contains(e.target)) fermerMenu(); });
  document.addEventListener('keydown', function (e) {
    if (!menu) return; var l = tous('[role=menuitem]', menu), i = l.indexOf(document.activeElement);
    if (e.key === 'Escape' || e.key === 'Tab') { e.preventDefault(); fermerMenu(true); return; }
    var vers = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: l.length - 1 }[e.key]; if (vers === undefined) return; e.preventDefault(); l[(vers + l.length) % l.length].focus();
  });
  function nomDe(l) { return un('a > span', l).textContent; }
  /* Ce qui vient de se passer prend la place de la ligne, ou se met juste dessous. */
  function dire(l, texte, defaire, garder) {
    tous('.fichiers .message').forEach(function (x) { x.remove(); });
    var m = creer('tr', 'message'), c = creer('td'), p = creer('p', 'fait'); c.colSpan = 4; m.append(c); c.append(p); p.tabIndex = -1;
    p.append(creer('span', '', texte)); if (defaire) p.append(bouton('Annuler', '', function () { m.remove(); l.hidden = false; defaire(); un('.plus', l).focus(); annoncer('Annulé'); }));
    l.after(m); l.hidden = !garder; p.focus({ preventScroll: true }); annoncer(texte);
  }
  function rien() {}
  function archiver(l) { dire(l, '« ' + nomDe(l) + ' » est archivé. Rien n’est effacé.', rien); }
  function epingler(l) { var suite = l.nextElementSibling, g = l.parentNode, premier = un('tr[data-jour]', g); if (premier !== l) premier.before(l); dire(l, 'Épinglé : il reste en haut, pour tout le projet.', function () { g.insertBefore(l, suite); }, true); }
  function deposer(l) { dire(l, 'Le lien est copié. Ce qu’on y dépose arrivera dans « ' + nomDe(l) + ' ».', null, true); }
  function deplacer(l, b) { choisir(l.closest('.fichiers'), nomDe(l), l.dataset.genre ? null : nomDe(l), function (lieu) { dire(l, '« ' + nomDe(l) + ' » est maintenant dans « ' + lieu + ' ».', rien); }, b); }
  function renommer(l, b) {
    var a = un('a', l), s = un('a > span', l), vieux = s.textContent, f = creer('form'), c = creer('input'), ok = creer('button', 'act noir court', 'Garder ce nom');
    c.value = vieux; c.setAttribute('aria-label', 'Nouveau nom'); f.noValidate = true; f.append(c, ok, bouton('Annuler', '', finir)); a.hidden = true; a.after(f); c.focus(); c.setSelectionRange(0, /\.md$/.test(vieux) ? vieux.length - 3 : vieux.length);
    function finir() { f.remove(); a.hidden = false; b.focus(); }
    ok.type = 'button'; ok.onclick = function () { var v = c.value.trim(); if (!v || v === vieux) { finir(); return; } finir(); mettre(v); dire(l, 'Renommé.', function () { mettre(vieux); }, true); };
    c.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); ok.click(); } if (e.key === 'Escape') finir(); };
    function mettre(v) { s.textContent = v; a.title = v; b.setAttribute('aria-label', 'Ranger ou modifier : ' + v); }
  }
  /* Choisir un dossier : tous les dossiers du projet, chacun décalé sous le sien. On peut aussi en créer un. */
  function choisir(source, quoi, sauf, faire, b) {
    var d = creer('dialog', 'fenetre'), f = creer('form'), liste = creer('div', 'choix'), noms = (source.dataset.dossiers || '').split('|').filter(function (n) { return n && (!sauf || n.split(' / ').indexOf(sauf) < 0); }), dessin = un('.fichiers a[href*=dossier] svg, .txt.dossier svg');
    var page = un('[data-lieu]:not([hidden]) .nomprojet span') || un('[data-texte]:not([hidden]) h1'), place = page ? page.textContent : source.dataset.projet; /* là où il est rangé maintenant */
    if (b.closest('tr[data-range]')) place = b.closest('tr').cells[1].textContent;
    var h = creer('h2', '', 'Déplacer « ' + quoi + ' »'); h.id = 'titre-fenetre'; d.setAttribute('aria-labelledby', h.id); liste.setAttribute('role', 'radiogroup'); liste.setAttribute('aria-labelledby', h.id);
    function ajouter(texte, valeur, niveau, sans) { var l = creer('label'), r = creer('input'); r.type = 'radio'; r.name = 'lieu'; r.value = valeur; l.style.paddingLeft = 8 + niveau * 24 + 'px'; l.append(r); if (dessin && !sans) l.append(dessin.cloneNode(true)); l.append(creer('span', '', texte)); if (valeur && valeur === place) { l.append(creer('small', '', 'il est ici')); r.checked = true; } liste.append(l); return r; }
    ajouter(source.dataset.projet + ', sans dossier', source.dataset.projet, 0, true);
    noms.forEach(function (n) { var p = n.split(' / '); ajouter(p[p.length - 1], p[p.length - 1], p.length - 1); });
    ajouter('Un nouveau dossier', '', 0, true);
    var champ = creer('label', 'champ large'), nomNeuf = creer('input'); champ.append(creer('span', '', 'Son nom'), nomNeuf); champ.hidden = true;
    liste.onchange = function () { champ.hidden = !!f.elements.lieu.value; if (!champ.hidden) nomNeuf.focus(); };
    var actes = creer('p', 'actes'), oui = creer('button', 'act noir', 'Déplacer ici'), non = creer('button', 'act', 'Annuler'); oui.type = non.type = 'button'; actes.append(oui, non); f.append(h, liste, champ, actes); d.append(f); document.body.append(d);
    non.onclick = function () { d.close(); }; d.onclose = function () { d.remove(); if (b.isConnected && !b.hidden && document.activeElement === document.body) b.focus(); };
    oui.onclick = function (e) { e.stopPropagation(); var lieu = f.elements.lieu.value || nomNeuf.value.trim(); if (!lieu) { effacer(nomNeuf); montrer(nomNeuf, 'Donnez un nom au dossier.'); nomNeuf.focus(); return; } d.close(); if (lieu !== place) faire(lieu); };
    d.showModal();
  }

  /* La liste reste où on l'avait laissée. */
  var liste = un('.textes');
  if (liste) { try { liste.scrollTop = +sessionStorage.getItem('liste') || 0; addEventListener('pagehide', function () { sessionStorage.setItem('liste', liste.scrollTop); }); } catch (e) {} }
  var c = location.hash.match(/^#cherche=(.*)$/), champ = un('[data-cherche] input'); if (champ) { if (c) champ.value = decodeURIComponent(c[1]); champ.addEventListener('input', trier); if (champ.value) trier(); }
  arrivee(); ouvrir();
  var marque = liste && un('[aria-current]', liste); if (marque && (marque.offsetTop < liste.scrollTop || marque.offsetTop > liste.scrollTop + liste.clientHeight - 60)) liste.scrollTop = marque.offsetTop - liste.clientHeight / 3;
})();
