/* Coheld · application : les gestes de la maquette. Chaque geste répond là où il a été fait, et se défait.
   Dans le HTML, sans écrire de script :
   data-copier="…"            copie ce texte (une .phrase se copie toute seule)
   data-fait="…"              dit ce qui s'est passé à la place du bouton, avec « Annuler » (data-sans : sans annuler)
   data-sur="…" data-oui="…"  demande avant de faire, pour ce qui coûte cher
   data-dit="…"               ouvre l'écran suivant et y dit ce qui s'est passé, avec « Annuler »
   data-erreur="…"            ce que dit un champ vide ; data-exact="…" : le mot à taper
   {} dans une phrase         le premier champ rempli */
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
    if (f && un('main.telliste') && f.offsetParent === null) un('.textes').prepend(f); /* téléphone : le message passe au-dessus de la liste */
    if (!m) return;
    var d = decodeURIComponent(m[1]).split('|'), lieu = un('.corps');
    if (!f) { f = creer('p', 'fait'); f.append(creer('span')); if (lieu.offsetParent === null) lieu = un('.textes'); var r = un('.retour', lieu); if (r) r.after(f); else lieu.prepend(f); }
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
      l.hidden = !ok; if (ok) n++;
    });
    tous('[data-groupe]').forEach(function (g) { g.hidden = !un('[data-genre]:not([hidden])', g); });
    var bilan = un('.bilan'); if (bilan) { bilan.textContent = !mot ? '' : n ? '« ' + mot + ' » se trouve dans ' + n + (n > 1 ? ' textes.' : ' texte.') : 'Aucun texte ne contient « ' + mot + ' »' + (s.value ? ' dans ce que vous montrez.' : '.'); un('.rien').hidden = !!n; }
  }
  function chercher() { trier(); }

  /* Une page qui contient plusieurs textes montre celui de l'adresse ; la liste le marque. */
  function ouvrir() {
    var t = tous('[data-texte]'); if (!t.length) return; var id = location.hash.slice(1), v = t.filter(function (x) { return x.dataset.texte === id; })[0] || t[0];
    t.forEach(function (x) { x.hidden = x !== v; }); tous('.textes .txt').forEach(function (a) { if (a.hash === '#' + v.dataset.texte && nom(a.pathname) === ici) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    document.title = un('h1', v).textContent + ' · Coheld'; scrollTo(0, 0);
  }
  addEventListener('hashchange', ouvrir);

  /* La liste reste où on l'avait laissée. */
  var liste = un('.textes');
  if (liste) { try { liste.scrollTop = +sessionStorage.getItem('liste') || 0; addEventListener('pagehide', function () { sessionStorage.setItem('liste', liste.scrollTop); }); } catch (e) {} }
  var c = location.hash.match(/^#cherche=(.*)$/), champ = un('[data-cherche] input'); if (champ) { if (c) champ.value = decodeURIComponent(c[1]); champ.addEventListener('input', trier); if (champ.value) trier(); }
  arrivee(); ouvrir();
  var marque = liste && un('[aria-current]', liste); if (marque && (marque.offsetTop < liste.scrollTop || marque.offsetTop > liste.scrollTop + liste.clientHeight - 60)) liste.scrollTop = marque.offsetTop - liste.clientHeight / 3;
})();
