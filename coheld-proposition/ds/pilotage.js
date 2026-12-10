/* Pages du propriétaire : bulle d'information au survol ou au focus d'une barre (data-tip).
   La colonne entière est la zone de survol, plus grande que la barre. */
(function () {
  var tip = document.createElement('div');
  tip.className = 'pl-tip';
  tip.setAttribute('role', 'tooltip');
  tip.hidden = true;
  document.addEventListener('DOMContentLoaded', function () { document.body.appendChild(tip); });
  function show(col) {
    var r = col.getBoundingClientRect();
    var bar = col.querySelector('i');
    var top = bar && bar.offsetHeight ? bar.getBoundingClientRect().top : r.bottom;
    tip.textContent = col.getAttribute('data-tip');
    tip.hidden = false;
    var x = Math.max(130, Math.min(window.innerWidth - 130, r.left + r.width / 2));
    tip.style.left = x + 'px';
    tip.style.top = Math.max(48, top - (col.querySelector('b') ? 18 : 0)) + 'px';
  }
  function hide() { tip.hidden = true; }
  document.addEventListener('pointerover', function (e) { var c = e.target.closest && e.target.closest('.pl-col[data-tip]'); if (c) show(c); });
  document.addEventListener('pointerout', function (e) { var c = e.target.closest && e.target.closest('.pl-col[data-tip]'); if (c && !c.contains(e.relatedTarget)) hide(); });
  document.addEventListener('focusin', function (e) { var c = e.target.closest && e.target.closest('.pl-col[data-tip]'); if (c) show(c); else hide(); });
  document.addEventListener('focusout', hide);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });
  window.addEventListener('scroll', hide, { passive: true });
})();
