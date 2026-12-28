/* Coheld · application : les seuls gestes actifs de la maquette (copier une phrase, trier une liste, passer à l’écran suivant). */
document.addEventListener('click', function (e) {
  var p = e.target.closest('.phrase, [data-copier]');
  if (p) {
    var texte = p.dataset.copier || p.textContent.trim(), avant = p.dataset.avant || p.textContent;
    p.dataset.avant = avant;
    if (navigator.clipboard) navigator.clipboard.writeText(texte).catch(function () {});
    var annonce = document.getElementById('annonce');
    if (annonce) annonce.textContent = 'Copié';
    p.style.minWidth = p.offsetWidth + 'px'; p.textContent = 'Copié';
    setTimeout(function () { p.textContent = avant; p.style.minWidth = ''; if (annonce) annonce.textContent = ''; }, 1200);
  }
  /* La planche bloque l'envoi des formulaires : le bouton ouvre lui-même l'écran suivant, une fois le champ rempli. */
  var b = e.target.closest('form[action] button:not([type])');
  if (b) { e.preventDefault(); if (b.form.reportValidity()) location.href = b.form.getAttribute('action'); }
  var f = e.target.closest('.filtre button');
  if (f) {
    f.parentNode.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b === f)); });
    var genre = f.dataset.genre, table = document.querySelector('.liste');
    table.querySelectorAll('tr[data-genre]').forEach(function (r) { r.hidden = !!genre && r.dataset.genre.split(' ').indexOf(genre) < 0; });
    table.querySelectorAll('tbody').forEach(function (g) { var t = g.querySelector('th'); if (t) t.parentNode.hidden = !g.querySelector('tr[data-genre]:not([hidden])'); });
  }
});
/* Le nom du fichier choisi prend la place du bouton. */
document.addEventListener('change', function (e) {
  if (e.target.type === 'file' && e.target.files[0]) e.target.parentNode.firstChild.nodeValue = e.target.files[0].name;
});
