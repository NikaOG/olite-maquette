/* Olite : icônes, apparition au défilement, compteurs. Aucune dépendance. */
(function () {
  var P = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    layers: '<path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    up: '<path d="M7 17 17 7"/><path d="M7 7h10v10"/>',
    book: '<path d="M2 4h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2Z"/><path d="M22 4h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7Z"/>',
    health: '<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z"/>',
    sprout: '<path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.1 2.8-.5 4.4 0 5.5.7Z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2Z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    drop: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7Z"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z"/>',
    landmark: '<path d="M3 21h18"/><path d="M5 21V10"/><path d="M9 21V10"/><path d="M15 21V10"/><path d="M19 21V10"/><path d="m2 10 10-7 10 7Z"/>',
    work: '<rect x="2" y="7" width="20" height="14"/><path d="M16 7V3H8v4"/><path d="M2 13h20"/>',
    building: '<rect x="4" y="2" width="16" height="20"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
    compass: '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36Z"/>',
    cal: '<rect x="3" y="4" width="18" height="18"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    badge: '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    chart: '<path d="M12 20V10M18 20V4M6 20v-4"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
    mail: '<rect x="2" y="4" width="20" height="16"/><path d="m22 7-10 7L2 7"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    dl: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    mark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    plus: '<path d="M12 5v14M5 12h14"/>'
  };
  window.icon = function (n, c) { return '<svg class="ic ' + (c || '') + '" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; };
  var s = '<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true">';
  for (var k in P) s += '<symbol id="i-' + k + '" viewBox="0 0 24 24">' + P[k] + '</symbol>';
  document.body.insertAdjacentHTML('afterbegin', s + '</svg>');

  document.documentElement.classList.add('js');
  var reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* icônes automatiques : secteurs, liens fléchés, états */
  var sec = { 'santé': 'health', 'éducation': 'book', 'environnement': 'leaf', 'agriculture': 'sprout', 'emploi': 'work', 'protection': 'shield', 'gouvernance': 'landmark', 'genre': 'users', 'paix': 'globe', 'eau et hygiène': 'drop', 'humanitaire': 'heart', 'citoyenneté': 'landmark', 'droits des femmes': 'users' };
  document.querySelectorAll('.tag').forEach(function (t) { var i = sec[t.textContent.trim().toLowerCase()]; if (i && !t.querySelector('.ic')) t.insertAdjacentHTML('afterbegin', icon(i, 'sm')); });
  document.querySelectorAll('.link').forEach(function (a) { var x = a.textContent; if (/→\s*$/.test(x) && !a.querySelector('.ic')) { a.textContent = x.replace(/\s*→\s*$/, ''); a.insertAdjacentHTML('beforeend', icon('arrow', 'sm')); } });
  document.querySelectorAll('.done').forEach(function (d) { if (!d.querySelector('.ic')) d.insertAdjacentHTML('afterbegin', icon('check', 'sm')); });
  document.querySelectorAll('.crumb a').forEach(function (a) { a.textContent = a.textContent.replace(/^←\s*/, ''); a.insertAdjacentHTML('afterbegin', icon('arrow', 'sm back')); });

  /* en-tête : ombre au défilement */
  var h = document.querySelector('header');
  if (h) { var f = function () { h.classList.toggle('sc', scrollY > 8); }; f(); addEventListener('scroll', f, { passive: true }); }

  /* apparition au défilement */
  var sel = '.rv, .head, .b, .path, .steps .card, .ap, .org, .faq details, .cta, .stats > div, .list .card, .fiche .card, .flow > *';
  var els = document.querySelectorAll(sel);
  var seen = function (e) { e.classList.add('in'); setTimeout(function () { e.classList.remove('rv', 'in'); e.style.removeProperty('--d'); }, 1000); };
  if (reduce || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.remove('rv'); }); }
  else {
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { seen(x.target); io.unobserve(x.target); } }); }, { threshold: .12 });
    els.forEach(function (e, i) { if (!e.classList.contains('rv')) e.classList.add('rv'); var sib = Array.prototype.indexOf.call(e.parentNode.children, e); e.style.setProperty('--d', Math.min(sib, 5) * 70 + 'ms'); io.observe(e); });
  }

  /* compteurs */
  document.querySelectorAll('[data-count]').forEach(function (e) {
    var n = +e.dataset.count; if (reduce) return;
    var go = function () { var t0 = performance.now(); (function step(t) { var p = Math.min(1, (t - t0) / 1300), v = Math.round(n * (1 - Math.pow(1 - p, 3))); e.textContent = v.toLocaleString('fr-FR'); if (p < 1) requestAnimationFrame(step); })(t0); };
    if ('IntersectionObserver' in window) { var o = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { go(); o.disconnect(); } }, { threshold: .4 }); o.observe(e); } else go();
  });
})();
/* pages intérieures : icônes sur les titres de blocs et les boutons */
(function () {
  var hm = { 'mission': 'compass', 'projets': 'file', 'identité légale': 'badge', 'contacter': 'mail', 'vous travaillez': 'badge', 'appels': 'cal' };
  document.querySelectorAll('.card h2').forEach(function (h) { var t = h.textContent.trim().toLowerCase(); for (var k in hm) if (t.indexOf(k) === 0 && !h.querySelector('.ic')) { h.insertAdjacentHTML('afterbegin', icon(hm[k], 'sm')); break; } });
  var bm = { 'envoyer': 'send', 'garder': 'mark', "c'est mon": 'badge', 'comparer': 'layers', 'chercher': 'search', 'continuer': 'arrow', 'retour': 'arrow', 'créer': 'arrow', 'demander': 'arrow', 'postuler': 'up' };
  document.querySelectorAll('.btn:not(:has(.ic))').forEach(function (b) { var t = b.textContent.trim().toLowerCase(); for (var k in bm) if (t.indexOf(k) === 0) { b.insertAdjacentHTML(k === 'garder' ? 'afterbegin' : 'beforeend', icon(bm[k])); if (k === 'garder') b.lastChild; break; } });
})();
/* lueur qui suit le curseur sur les tuiles */
document.querySelectorAll('.gl').forEach(function (e) { e.addEventListener('pointermove', function (ev) { var r = e.getBoundingClientRect(); e.style.setProperty('--mx', (ev.clientX - r.left) + 'px'); e.style.setProperty('--my', (ev.clientY - r.top) + 'px'); }); });
/* palette mémorisée (maquette) */
(function () {
  var t = localStorage.getItem('olite-theme'); if (t && t !== 'encre') document.documentElement.setAttribute('data-theme', t);
  var sw = document.getElementById('tsw'); if (!sw) return;
  var set = function (n) { if (n === 'encre') document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', n); localStorage.setItem('olite-theme', n); sw.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b.dataset.t === n); }); };
  sw.querySelectorAll('button').forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.t); }); });
  set(t || 'encre');
})();
/* méthode : étapes, trait qui se remplit, texte manuscrit qui s'écrit */
(function () {
  var box = document.getElementById('msteps'); if (!box) return;
  var steps = box.querySelectorAll('.ms'), panels = document.querySelectorAll('.mpanel'), fill = document.getElementById('mfill'), hw = document.getElementById('hw'), url = document.getElementById('murl');
  var notes = ['commencez par chercher', 'votre fiche, votre vérité', 'un appel, un seul clic', 'plus un e-mail perdu'];
  var urls = ['olite.org/repertoire', 'olite.org/revendiquer', 'olite.org/mon-espace', 'olite.org/inbox'];
  var cur = 0, timer, paused = false, shown = false;
  function go(i) {
    cur = i;
    steps.forEach(function (s, k) { s.classList.toggle('on', k === i); s.classList.toggle('past', k < i); });
    panels.forEach(function (p, k) { p.classList.toggle('on', k === i); });
    var a = steps[0].offsetTop + steps[0].offsetHeight / 2, b = steps[i].offsetTop + steps[i].offsetHeight / 2;
    fill.style.height = (b - a) + 'px';
    url.textContent = urls[i];
    var w = hw.cloneNode(false); w.id = 'hw'; w.textContent = notes[i]; w.style.setProperty('--n', notes[i].length); w.style.setProperty('--t', (notes[i].length * 0.07) + 's');
    hw.parentNode.replaceChild(w, hw); hw = w;
    var ar = document.querySelector('#hnote .hand-arrow'); var c = ar.cloneNode(true); ar.parentNode.replaceChild(c, ar);
  }
  function loop() { clearInterval(timer); timer = setInterval(function () { if (!paused && shown) go((cur + 1) % steps.length); }, 4500); }
  steps.forEach(function (s, k) { s.addEventListener('click', function () { go(k); loop(); }); s.addEventListener('mouseenter', function () { paused = true; go(k); }); s.addEventListener('mouseleave', function () { paused = false; loop(); }); });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { shown = en[0].isIntersecting; if (shown) go(cur); }, { threshold: .3 }).observe(box); else shown = true;
  go(0); loop();
})();
